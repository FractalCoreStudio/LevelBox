import * as T from 'three'
import {type Point,clamp,dist,edgeWidth} from './model'
import {atDistance,shift,type Junction,type Track} from './network'
import type {View} from './view'
import {Figures} from './figure'
import {lines,sailing,Shuttle} from './transit'
import * as fleet from './fleet'

type Walker={track:Track;offset:number;at:number;dir:number;speed:number;phase:number;model?:T.Mesh}
type Service={model:T.Mesh; shuttle:Shuttle}
const wrap=(a:number)=>Math.atan2(Math.sin(a),Math.cos(a))
const paint=[0xf68b47,0x68b4c6,0xffdb72,0x6989be,0x913e49]

export class Mobility {
  readonly root=new T.Group()
  private street=new T.Group()
  private water=new T.Group()
  private paths=new T.Group()
  private figures=new Figures(this.paths)
  private people:Walker[]=[]
  private vessels:Walker[]=[]
  private gates:{j:Junction;arm:T.Mesh}[]=[]
  services:Service[]=[]
  private yaw=0
  private along=0
  private across=0
  private unit:number
  riding?:Service
  constructor(private v:View){
    this.unit=1000/v.project.settings.size
    this.root.add(this.street,this.water,this.paths)
    const {tracks,junctions,paths,graded}=v.world
    for(const line of lines(v.project,tracks,junctions)){
      const model=line.taxi?fleet.taxi():fleet.bus()
      model.scale.setScalar(this.unit)
      this.street.add(model)
      const shuttle=new Shuttle(line,this.unit)
      if(line.taxi){
        shuttle.index=Math.floor(line.visits.length/2)
        shuttle.at=shuttle.current.at
      }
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
      if(j.kind!=='crossing')continue
      const road=j.links.find(l=>l.route.kind==='road')
      if(!road)continue
      const t=tracks.get(road.route)!
      for(const dir of [-1,1]){
        const d=road.at-dir*(j.radius+2)
        if(d<0||d>t.at(-1)!.length)continue
        const side=road.route.traffic==='left'?-dir:dir
        const w=edgeWidth(road.route,side)+1.4
        const p=shift(atDistance(t,d),side*w)
        const arm=fleet.barrier(w)
        arm.position.set(p.x,p.y+1.14,p.z)
        arm.rotation.set(0,side*Math.PI/2-p.angle,1.48,'YXZ')
        this.gates.push({arm,j})
        this.street.add(arm)
      }
    }
    const populate=(track:Track,bike:boolean,offset=0)=>{
      const length=track.at(-1)?.length??0
      if(length<9)return
      const n=Math.min(6,Math.ceil(length/(bike?145:83)))
      for(let i=0;i<n&&this.people.length<92;i++){
        const model=bike?fleet.rider():undefined
        if(model){model.scale.setScalar(this.unit);this.paths.add(model)}
        this.people.push({track,offset,at:length*(i+.33)/n,dir:i%2?-1:1,speed:bike?4.7:1.32,phase:i,model})
      }
    }
    for(const [r,t] of paths)populate(t,r.kind==='bike')
    for(const [r,t] of tracks){
      if(r.kind!=='road')continue
      for(const side of [-1,1]){
        const way=side<0?r.left:r.right
        if(way==='foot'||way==='both')populate(t,false,side*(r.w/2+(way==='both'?4.5:1.5)))
        if(way==='bike'||way==='both')populate(t,true,side*(r.w/2+1.5))
      }
    }
    for(const track of sailing(graded)){
      const model=fleet.ship()
      model.scale.setScalar(Math.min(1,this.unit))
      this.water.add(model)
      this.vessels.push({model,track,offset:0,at:track.at(-1)!.length*.36,dir:1,speed:4,phase:0})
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
  tick(dt:number,blocked:Junction[]){
    this.visible()
    for(const {arm,j} of this.gates)arm.rotation.z+=clamp((blocked.includes(j)?0:1.48)-arm.rotation.z,-dt*1.6,dt*1.6)
    for(const {shuttle:s,model} of this.services){
      s.tick(dt,blocked)
      const p=s.pose
      model.position.set(p.x,p.y+.05,p.z)
      const yaw=-p.angle
      const track=s.line.track,len=track.at(-1)!.length
      const half=(s.line.taxi?1.4:3)*this.unit
      const incline=Math.atan2(atDistance(track,(s.at+half)%len).y-atDistance(track,(s.at-half+len)%len).y,2*half)
      model.rotation.order='YXZ'
      const ease=dt?1-Math.exp(-dt*13):1
      model.rotation.y+=wrap(yaw-model.rotation.y)*ease
      model.rotation.z+=(incline-model.rotation.z)*ease
      if(model.children[0])model.children[0].visible=s.wait<=0
    }
    this.figures.begin()
    for(const [i,w] of [...this.people,...this.vessels].entries()){
      const end=w.track.at(-1)!.length
      w.at+=dt*w.speed*w.dir*this.unit
      if(w.at<=0||w.at>=end){w.dir=-w.dir;w.at=clamp(w.at,0,end)}
      const q=atDistance(w.track,w.at),p=shift(q,w.offset)
      if(w.offset)p.y+=.18
      const angle=p.angle+(w.dir<0?Math.PI:0)
      w.phase+=dt*6.2
      if(w.model){
        const boat=i>=this.people.length
        w.model.position.set(p.x,p.y+(boat?.05*Math.sin(w.phase*.25):.02),p.z)
        w.model.rotation.y+=wrap(-angle-w.model.rotation.y)*(dt?Math.min(1,dt*(boat?1.8:12)):1)
      }else this.figures.add(p,1.74*this.unit,angle,w.phase,true,paint[i%paint.length])
    }
    this.figures.finish()
  }
  private near(p:Point){
    return this.services.find(s=>!s.shuttle.line.taxi&&s.shuttle.wait>0&&
      (dist(p,s.shuttle.current.curb)<5*this.unit||dist(p,s.shuttle.pose)<6*this.unit)&&
      Math.abs(this.v.eye.position.y-s.shuttle.pose.y)<4*this.unit)
  }
  board(p:Point,atStop=false,taxi=false){
    const choices=this.services.filter(s=>s.shuttle.line.taxi===taxi)
    if(!choices.length)return 'Keine Linie verfügbar. Zwei erreichbare Halte oder eine längere Straße anlegen.'
    const gap=(s:Service)=>{
      let best=dist(p,s.shuttle.pose)
      for(const q of s.shuttle.line.track)best=Math.min(best,dist(q,p))
      return best
    }
    const service=atStop?this.near(p):choices.sort((a,b)=>gap(a)-gap(b))[0]
    if(!service)return 'Zum Einsteigen an der Haltestelle auf den Bus warten.'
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
      (taxi?'':'<span>WASD im Gang</span><button data-a="request-stop">Haltewunsch · H</button>')+
      '<button data-a="alight">Aussteigen · E</button><button data-a="exitwalk">Zurück · Esc</button>'
    this.passenger(0)
    return ''
  }
  request(){
    const s=this.riding?.shuttle
    if(s&&!s.line.taxi)s.requested=true
  }
  alight(){
    const s=this.riding?.shuttle
    if(!s||!s.wait)return 'Aussteigen ist am nächsten Halt möglich.'
    const p=s.current.curb
    const message=this.v.drive.enter(this.v,'walk',p,p.y+.18,-p.angle-Math.PI/2)
    if(!message)this.riding=undefined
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
    if(!s.line.taxi){
      const axis=(a:string,b:string)=>Number(v.held.has(a))-Number(v.held.has(b))
      const x=axis('w','s'),z=axis('d','a'),a=v.aim-yaw
      this.along=clamp(this.along+dt*1.8*(x*Math.cos(a)+z*Math.sin(a)),-3.35,3.8)
      this.across=clamp(this.across+dt*1.8*(z*Math.cos(a)-x*Math.sin(a)),-.34,.34)
    }
    v.eye.position.set(this.along,s.line.taxi?1.29:2.17,this.across)
    model.localToWorld(v.eye.position)
    v.eye.rotation.set(v.pitch+model.rotation.z*Math.cos(v.aim-yaw),v.aim,0,'YXZ')
    const status=document.getElementById('journey')
    const text=s.wait?s.current.stop.name+' · '+Math.ceil(s.wait)+' s':'Nächster Halt · '+s.next.stop.name
    if(status&&status.textContent!==text)status.textContent=text
    const exit=document.querySelector<HTMLButtonElement>('[data-a="alight"]')
    if(exit)exit.disabled=!s.wait
    const stop=document.querySelector<HTMLButtonElement>('[data-a="request-stop"]')
    if(stop&&stop.disabled!==s.requested){
      stop.disabled=s.requested
      stop.textContent=s.requested?'Halt vorgemerkt':'Haltewunsch · H'
    }
  }
}
