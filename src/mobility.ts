import * as T from 'three'
import {type Point,clamp,dist,edgeWidth} from './model'
import {atDistance,levelCrossingApproaches,shift,type Junction,type Track} from './network'
import type {View} from './view'
import {hull,Motion,lightsAt,phase} from './motion'
import {sidewalkRuns} from './sidewalks'
import {Figures} from './figure'
import {lines,sailing,Shuttle} from './transit'
import * as fleet from './fleet'

type Walker={waited?:number;limit?:number;deviation?:number;track:Track;offset:number;at:number;dir:number;speed:number;phase:number;model?:T.Mesh}
type Service={model:T.Mesh; shuttle:Shuttle}
const wrap=(a:number)=>Math.atan2(Math.sin(a),Math.cos(a))
const paint=[0xf68b47,0x68b4c6,0xffdb72,0x6989be,0x913e49]

export class Mobility {
  readonly root=new T.Group()
  readonly motion:Motion
  private time=0
  private lights:{arm:ReturnType<typeof lightsAt>[number];lamps:T.Mesh[]}[]=[]
  private street=new T.Group()
  private water=new T.Group()
  private paths=new T.Group()
  private figures=new Figures(this.paths)
  private bags?:T.InstancedMesh
  private bagPose=new T.Matrix4()
  private people:Walker[]=[]
  private vessels:Walker[]=[]
  private gates:{j:Junction;arm:T.Mesh;center:ReturnType<typeof atDistance>;width:number}[]=[]
  services:Service[]=[]
  private yaw=0
  private along=0
  private across=0
  private unit:number
  riding?:Service
  constructor(private v:View){
    this.unit=1000/v.project.settings.size
    this.motion=new Motion(this.unit)
    this.root.add(this.street,this.water,this.paths)
    const {tracks,junctions,paths,graded}=v.world
    for(const line of lines(v.project,tracks,junctions,v.world.access?.parkingMouths)){
      const model=line.taxi?fleet.taxi():fleet.bus()
      model.scale.setScalar(this.unit)
      this.street.add(model)
      const shuttle=new Shuttle(line,this.unit)
      if(line.taxi){
        shuttle.index=Math.floor(line.visits.length/2)
        shuttle.at=shuttle.current.at
      }
      // Only show a new service once a whole vehicle fits at its platform.
      model.visible=false
      this.services.push({model,shuttle})
      for(const {curb,stop} of line.visits){
        if(stop.explicit||line.taxi&&stop.bus)continue
        const marker=fleet.sign(line.taxi)
        marker.position.set(curb.x,curb.y+.18,curb.z)
        marker.rotation.y=Math.PI/2-curb.angle
        marker.scale.setScalar(this.unit)
        this.street.add(marker)
      }
    }
    for(const j of junctions){
      for(const arm of lightsAt(j,tracks)){
        const {p,route,side,dir}=arm
        const base=shift(p,side*(route.w/2+1.23))
        const lamps=[0x37fc80,0xffbb27,0xff3021].map((tint,i)=>{
          const lens=new T.Mesh(new T.BoxGeometry(.106,.32,.32),new T.MeshBasicMaterial({color:tint}))
          lens.rotation.y=-p.angle
          lens.position.set(base.x+.218*dir*Math.cos(p.angle),base.y+2.665+i*.375,base.z+.218*dir*Math.sin(p.angle))
          this.street.add(lens);return lens
        })
        this.lights.push({arm,lamps})
      }
      if(j.kind!=='crossing')continue
      for(const road of j.links.filter(l=>l.route.kind==='road')){
        for(const {center,post,side,width} of levelCrossingApproaches(j,road,tracks.get(road.route)!)){
          const arm=fleet.barrier(width)
          arm.name='crossing-gate'
          arm.position.set(post.x,post.y+1.14,post.z)
          arm.rotation.set(0,side*Math.PI/2-post.angle,1.48,'YXZ')
          this.gates.push({arm,j,center,width:Math.max(width,edgeWidth(road.route,-side)+1.4)})
          this.street.add(arm)
        }
      }
    }
    const populate=(track:Track,bike:boolean,offset=0,width=3)=>{
      const length=track.at(-1)?.length??0
      if(length<9)return
      const n=Math.min(6,Math.ceil(length/(bike?145:83)))
      for(let i=0;i<n&&this.people.length<92;i++){
        const model=bike?fleet.rider():undefined
        if(model){model.scale.setScalar(this.unit);this.paths.add(model)}
        this.people.push({track,offset,limit:Math.max(0,Math.min(.59*this.unit,width/2-(bike?.44:.36)*this.unit)),at:length*(i+.33)/n,dir:i%2?-1:1,speed:bike?4.7:1.32,phase:i,model})
      }
    }
    for(const [r,t] of paths)populate(t,r.kind==='bike',0,r.w)
    for(const {track,bike} of sidewalkRuns(tracks,junctions))populate(track,bike)
    for(const track of sailing(graded)){
      const model=fleet.ship(track.kind)
      model.scale.setScalar(this.unit)
      this.water.add(model)
      this.vessels.push({model,track,offset:0,at:0,dir:1,speed:track.speed,phase:this.vessels.length*1.7})
    }
    this.tick(0,[])
  }
  get summary(){
    const buses=this.services.filter(s=>!s.shuttle.line.taxi).length
    const bikes=this.people.filter(p=>p.model).length
    return [[buses,buses===1?'Bus':'Busse'],[this.services.length-buses,this.services.length-buses===1?'Taxi':'Taxis'],[this.people.length-bikes,'zu Fuß'],[bikes,bikes===1?'Rad':'Räder'],[this.vessels.length,this.vessels.length===1?'Schiff':'Schiffe']].filter(([n])=>n).map(([n,k])=>n+' '+k).join(' · ')
  }
  visible(){
    this.street.visible=!this.v.hidden.has('road')
    this.paths.visible=!this.v.hidden.has('paths')
    this.water.visible=!this.v.hidden.has('water')
  }
  private at(w:Walker,at=w.at,offset=w.deviation??0){
    const p=shift(atDistance(w.track,at),w.offset+offset)
    if(w.offset)p.y+=.18
    if(w.dir<0)p.angle+=Math.PI
    return p
  }
  private advance(w:Walker,dt:number){
    const u=this.unit,old=this.at(w),end=w.track.at(-1)!.length
    const next=clamp(w.at+w.speed*w.dir*u*dt,0,end)
    const limit=w.limit??0,side=w.deviation??0
    const len=(w.model?.98:.32)*u,width=(w.model?.4:.29)*u
    // Approach the right edge on an encounter. Never leave the band's usable width.
    const ahead=this.at(w,clamp(w.at+w.dir*(w.model?5:2.5)*u,0,end),0)
    const avoid=this.motion.blocked(hull(w,ahead,len+1.1*u,width+.21*u,'walker'))
    const desired=avoid?w.dir*limit:w.dir*limit*.66
    for(const target of [desired,w.dir*limit,-w.dir*limit]){
      const lateral=side+clamp(target-side,-dt*1.6*u,dt*1.6*u)
      const p=this.at(w,next,lateral)
      if(!this.motion.traverse(w,old,p,len,width))continue
      w.waited=0;w.at=next;w.deviation=lateral;w.phase+=dt*6.2
      if(next<=0||next>=end)w.dir*=-1
      return {p,moving:true}
    }
    w.waited=(w.waited??0)+dt
    if(w.waited>2&&w.at>0&&w.at<end){w.dir*=-1;w.waited=0}
    return {p:old,moving:false}
  }
  tick(dt:number,blocked:Junction[]){
    this.visible()
    const {motion,unit:u}=this
    this.time+=dt
    motion.clear()
    if(this.v.walking&&!this.riding){
      const road=this.v.drive.playerPose()
      if(road)motion.put(hull(motion.player,road,(road.bike?.95:2.22)*u,(road.bike?.37:.94)*u))
      else if(this.v.drive.mode==='walk'){
        const {x,y,z}=this.v.eye.position
        motion.put(hull(motion.player,{x,y:y-1.7*u,z,angle:0},.29*u,.29*u,'walker'))
      }
    }
    for(const {arm,j,center,width} of this.gates){
      const closed=blocked.includes(j)
      arm.rotation.z+=clamp((closed?0:1.48)-arm.rotation.z,-dt*1.6,dt*1.6)
      if(closed||arm.rotation.z<1.17)motion.put(hull(arm,{...center,angle:center.angle+Math.PI/2},width,.22*u,'gate'))
    }
    for(const {arm,lamps} of this.lights){
      const state=phase(this.time,arm.group,arm.count)
      lamps.forEach((lamp,i)=>{(lamp.material as T.MeshBasicMaterial).color.setHex(i===(state==='green'?0:state==='amber'?1:2)?[0x37fc80,0xffbb27,0xff3021][i]:0x212a2d)})
      if(state!=='green'){
        const {p,route,dir}=arm
        motion.put(hull(arm,{...p,x:p.x+dir*1.3*Math.cos(p.angle),z:p.z+dir*1.3*Math.sin(p.angle),angle:p.angle-dir*Math.PI/2},route.w/2,.27*u,'light'))
      }
    }
    for(const w of this.people)motion.put(hull(w,this.at(w),(w.model?.98:.32)*u,(w.model?.4:.29)*u,'walker'))
    for(const {shuttle:s,model} of this.services)if(model.visible)motion.put(hull(s,s.pose,(s.line.taxi?2.23:5.09)*u,(s.line.taxi?.97:1.26)*u))
    this.v.crowd?.reserve(motion)
    if(this.time>0)this.v.streetFleet?.reserve(motion)
    for(const {shuttle:s,model} of this.services)if(!model.visible){
      const first=s.index
      for(let i=0;i<s.line.visits.length;i++){
        s.index=(first+i)%s.line.visits.length
        s.at=s.current.at
        const space=hull(s,s.pose,(s.line.taxi?2.23:5.09)*u,(s.line.taxi?.97:1.26)*u)
        if(motion.blocked(space))continue
        model.visible=true
        s.wait=s.line.taxi?3:s.current.stop.dwell
        motion.put(space)
        break
      }
    }
    if(this.time===0)this.v.streetFleet?.reserve(motion)
    motion.prepare(this.v.world.junctions,dt)
    for(const {shuttle:s,model} of this.services){
      if(!model.visible)continue
      const len=(s.line.taxi?2.23:5.09)*u,wide=(s.line.taxi?.97:1.26)*u
      const gap=s.wait?Infinity:motion.gap(s,len+.4*u,wide,s.clearance,d=>s.ahead(d))
      s.tick(dt,blocked,s.wait?Infinity:motion.entry(s,s.pose,len,s.clearance,gap))
      motion.put(hull(s,s.pose,len,wide))
      const p=s.pose
      model.position.set(p.x,p.y+.05,p.z)
      const yaw=-p.angle
      const track=s.line.track,total=track.at(-1)!.length
      const half=(s.line.taxi?1.4:3)*this.unit
      const incline=Math.atan2(atDistance(track,(s.at+half)%total).y-atDistance(track,(s.at-half+total)%total).y,2*half)
      model.rotation.order='YXZ'
      const ease=dt?1-Math.exp(-dt*13):1
      model.rotation.y+=wrap(yaw-model.rotation.y)*ease
      model.rotation.z+=(incline-model.rotation.z)*ease
      if(!s.line.taxi)fleet.setDoors(model,s.current.doorSide,s.door)
    }
    this.figures.begin()
    for(const [i,w] of [...this.people,...this.vessels].entries()){
      if(i>=this.people.length&&w.model){
        const voyage=w.track as ReturnType<typeof sailing>[number]
        const p=voyage.advance(dt)
        w.at=p.length
        w.phase+=dt*1.48
        const swell=voyage.kind==='cargo'?.025:.065
        w.model.position.set(p.x,swell*this.unit*Math.sin(w.phase),p.z)
        w.model.rotation.set(swell*.32*Math.sin(w.phase*.83),-p.angle,swell*.18*Math.cos(w.phase),'YXZ')
        continue
      }
      const {p,moving}=this.advance(w,dt),angle=p.angle
      if(w.model){
        w.model.position.set(p.x,p.y+.02,p.z)
        w.model.rotation.y+=wrap(-angle-w.model.rotation.y)*(dt?Math.min(1,dt*12):1)
      }else this.figures.add(p,1.74*this.unit,angle,w.phase,moving,paint[i%paint.length])
    }
    let shoppers=0,bags=0
    for(const visit of this.v.streetFleet?.parking?.visits.values()??[]){
      const p=visit.passenger
      if(!p||shoppers>=32)continue
      this.figures.add(p,1.74*u,p.angle,this.time*7,true,0xe68c42)
      shoppers++
      if(visit.stage!=='return')continue
      if(!this.bags){
        this.bags=new T.InstancedMesh(new T.BoxGeometry(.32*u,.4*u,.19*u),new T.MeshStandardMaterial({color:0xf6d697}),32)
        this.bags.frustumCulled=false
        this.paths.add(this.bags)
      }
      this.bags.setMatrixAt(bags++,this.bagPose.makeRotationY(-p.angle).setPosition(
        p.x-.34*u*Math.sin(p.angle),p.y+.65*u,p.z+.34*u*Math.cos(p.angle)))
    }
    if(this.bags){
      this.bags.count=bags
      if(bags)this.bags.instanceMatrix.needsUpdate=true
    }
    this.figures.finish()
  }
  private near(p:Point){
    return this.services.find(s=>s.model.visible&&!s.shuttle.line.taxi&&s.shuttle.canBoard&&
      (dist(p,s.shuttle.current.curb)<5*this.unit||dist(p,s.shuttle.pose)<6*this.unit)&&
      Math.abs(this.v.eye.position.y-s.shuttle.pose.y)<4*this.unit)
  }
  board(p:Point,atStop=false,taxi=false){
    const choices=this.services.filter(s=>s.model.visible&&s.shuttle.line.taxi===taxi)
    if(!choices.length)return 'Keine Linie verfügbar. Zwei erreichbare Halte oder eine längere Straße anlegen.'
    const gap=(s:Service)=>{
      let best=dist(p,s.shuttle.pose)
      for(const q of s.shuttle.line.track)best=Math.min(best,dist(q,p))
      return best
    }
    const service=atStop?this.near(p):choices.sort((a,b)=>gap(a)-gap(b))[0]
    if(!service)return 'Zum Einsteigen an der Haltestelle auf den Bus warten.'
    if(!service.shuttle.board(!atStop))return 'Warte, bis die Türen geöffnet sind.'
    this.riding=service
    const v=this.v,s=service.shuttle
    v.drive.leave()
    v.drive.mode=taxi?'taxi':'bus'
    v.walk(s.pose,s.pose.y)
    this.along=taxi?-.64:0;this.across=taxi?.32:0
    this.yaw=v.aim=service.model.rotation.y-Math.PI/2
    v.pitch=-.1
    const help=document.getElementById('walk-help')!
    help.innerHTML='<strong>'+(taxi?'Taxi':'Bus')+'</strong><span id="journey"></span>'+
      (taxi?'':'<button data-a="bus-seat">Hinsetzen · F</button><button data-a="request-stop">Haltewunsch · H</button>')+
      '<button data-a="alight">Aussteigen · E</button><button data-a="exitwalk">Zurück · Esc</button>'
    this.passenger(0)
    return ''
  }
  seat(){
    const s=this.riding?.shuttle
    if(!s||s.line.taxi||!s.sit(!s.seated))return
    const seats=[-4.1,-3,-1.9,-.8,1.4,2.5]
    if(s.seated){
      this.along=seats.reduce((a,b)=>Math.abs(a-this.along)<Math.abs(b-this.along)?a:b)
      this.across=this.across<0?-.84:.84
      this.v.aim=this.yaw
      this.v.pitch=-.09
    }else this.across=0
    const button=document.querySelector('[data-a="bus-seat"]')
    if(button)button.textContent=s.seated?'Aufstehen · F':'Hinsetzen · F'
  }
  request(){
    const s=this.riding?.shuttle
    if(s&&!s.line.taxi)s.requested=true
  }
  alight(){
    const s=this.riding?.shuttle
    if(!s||!s.canBoard)return 'Aussteigen ist am nächsten Halt möglich.'
    const p=s.current.curb
    const message=this.v.drive.enter(this.v,'walk',p,p.y+.18,-p.angle-Math.PI/2)
    if(!message){s.alight();this.riding=undefined}
    return message
  }
  passenger(dt:number){
    const v=this.v
    if(!this.riding){
      if(v.drive.mode!=='walk')return
      const help=document.getElementById('walk-help')!
      let button=help.querySelector<HTMLButtonElement>('[data-a="board"]')
      if(this.near(v.eye.position)&&v.running){
        if(!button){
          button=document.createElement('button')
          button.dataset.a='board'
          button.textContent='Einsteigen · E'
          help.prepend(button)
        }
      }else button?.remove()
      return
    }
    const {model,shuttle:s}=this.riding
    const yaw=model.rotation.y-Math.PI/2
    v.aim+=wrap(yaw-this.yaw);this.yaw=yaw
    if(!s.line.taxi&&!s.seated){
      const axis=(a:string,b:string)=>Number(v.held.has(a))-Number(v.held.has(b))
      const x=axis('w','s'),z=axis('d','a'),a=v.aim-yaw
      this.along=clamp(this.along+dt*1.8*(x*Math.cos(a)+z*Math.sin(a)),-3.35,3.8)
      this.across=clamp(this.across+dt*1.8*(z*Math.cos(a)-x*Math.sin(a)),-.34,.34)
    }
    v.eye.position.set(this.along,s.line.taxi?1.29:s.seated?1.82:2.17,this.across)
    model.localToWorld(v.eye.position)
    v.eye.rotation.set(v.pitch+model.rotation.z*Math.cos(v.aim-yaw),v.aim,0,'YXZ')
    const status=document.getElementById('journey')
    const text=(s.line.taxi?'':s.line.name+(s.current.returning?' ↩ · ':' → · '))+(s.wait?s.current.stop.name+' · '+Math.ceil(s.wait)+' s':'Nächster Halt · '+s.next.stop.name)
    if(status&&status.textContent!==text)status.textContent=text
    const exit=document.querySelector<HTMLButtonElement>('[data-a="alight"]')
    if(exit)exit.disabled=!s.canBoard
    const stop=document.querySelector<HTMLButtonElement>('[data-a="request-stop"]')
    if(stop&&stop.disabled!==s.requested){
      stop.disabled=s.requested
      stop.textContent=s.requested?'Halt vorgemerkt':'Haltewunsch · H'
    }
  }
}
