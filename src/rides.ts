import {type Point,clamp,dist,onMap} from './model'
import {ship} from './fleet'
import {Waterway,vessels} from './sailing'
import {DrivingSurface,RoadVehicle} from './driving'
import {atDistance,shift,type Track} from './network'
import {railLane,railJoins,railCount} from './railway'
import {pathProfile} from './paths'
import type {View} from './view'
import {driverHUD,walkingHUD} from './ride-hud'

export const travelNames={walk:'Gehen',fly:'Freiflug',car:'Auto',bus:'Bus',taxi:'Taxi',bike:'Fahrrad',train:'Zug',ship:'Schiff'}
export type Vehicle=keyof typeof travelNames
export const landModes=['walk','bike','car'] as const
type LandMode=typeof landModes[number]
export class Drive {
  mode:Vehicle='walk'
  speed=0
  private line?:Track
  private offset=0
  private dir=1
  private side=0
  private limit=0
  private angle=0
  private paths:Track[]=[]
  private vehicle?:RoadVehicle
  private boat?:{water:Waterway;model:ReturnType<typeof ship>;yaw:number;phase:number}
  playerPose(){
    if(!this.vehicle)return
    const {position:{x,y,z},yaw,bike}=this.vehicle
    return {x,y,z,angle:-Math.PI/2-yaw,bike}
  }
  leave(){
    this.vehicle?.dispose()
    this.vehicle=undefined
    if(this.boat){
      const {model}=this.boat
      model.removeFromParent()
      model.geometry.dispose()
      model.material.dispose()
      this.boat=undefined
    }
    this.line=undefined
    this.paths=[]
    this.speed=0
    this.mode='walk'
  }
  switchMode(v:View,mode:LandMode){
    if(!v.walking||this.mode===mode||!landModes.some(m=>m===this.mode))return ''
    const p=this.vehicle?.position??v.eye.position
    return this.enter(v,mode,p,this.vehicle?.position.y??p.y-1700/v.project.settings.size,v.aim)
  }
  enter(v:View,mode:Vehicle,p:Point,alt?:number,yaw?:number){
    const map=v.project, unit=1000/map.settings.size
    let floor=alt??v.groundAt(p.x,p.z)
    if(mode==='bike'||mode==='car'||mode==='walk'){
      if(floor<0)return 'Wähle festen Boden.'
      let next:RoadVehicle|undefined
      if(mode!=='walk'){
        const surface=new DrivingSurface(v)
        const contact=surface.sample(p.x,p.z,floor,(mode==='bike'?.34:.88)*unit)
        if(!contact)return 'Hier ist kein Platz zum Fahren.'
        let heading=v.plan?0:v.azimuth
        if(contact.angle!==undefined){
          const reverse=(contact.side??0)*(contact.road?.traffic==='left'?-1:1)<-.35
          heading=-Math.PI/2-contact.angle+(reverse?Math.PI:0)
        }
        next=new RoadVehicle(surface,mode==='bike',contact,yaw??heading)
        if(!next.fits()){
          next.dispose()
          return 'Hier ist zu wenig Platz. Versuche es auf einer freien Fläche.'
        }
        floor=contact.y
      }
      this.leave()
      this.mode=mode
      this.vehicle=next
      v.walk(p,floor)
      if(yaw!==undefined)v.aim=yaw
      next?.mount(v)
      const help=document.querySelector<HTMLElement>('#walk-help')
      const switches=landModes.map((m,i)=>'<button data-a="change-'+m+'" aria-pressed="'+(mode===m)+'">'+(i+1)+' '+travelNames[m]+'</button>').join('')
      if(help)help.innerHTML=next?switches+'<span>W/S Fahrt · A/D Lenken · Leertaste Bremse · Shift schneller · R Blick zurücksetzen · Ziehen für Blick</span><b id="ride-speed">0 km/h</b><button data-a="exitwalk">Zurück · Esc</button>':walkingHUD()
      if(!next)help?.querySelector('[data-a="change-walk"]')?.setAttribute('aria-pressed','true')
      return ''
    }
    if(mode==='ship'){
      const water=new Waterway(v.world.graded)
      if(!water.clear(p))return 'Wähle tieferes, offenes Wasser mit Abstand zum Ufer und zu Stegen.'
      this.leave()
      const model=ship('small')
      model.position.set(p.x,0,p.z)
      model.scale.setScalar(unit)
      v.scene.add(model)
      this.mode=mode
      v.walk(p,0)
      this.boat={water,model,yaw:v.aim,phase:0}
      v.pitch=-.2
      this.tick(v,0)
      const help=document.querySelector<HTMLElement>('#walk-help')
      if(help)help.innerHTML='<span>Schiff · W/S Fahrt · A/D Ruder · Shift schneller · Ziehen für Blick · R Blick zurücksetzen</span> <b id="ride-speed">0 km/h</b> <button data-a="exitwalk">Zurück · Esc</button>'
      return ''
    }
    this.leave()
    this.side=0;this.dir=1
    if(mode==='fly')floor+=30*unit
    else {
      let best=Infinity
      const routes=map.routes.filter(r=>!r.yard&&(
        mode==='train'?r.kind==='rail'||(r.kind==='tunnel'&&r.interior==='rail'):
        r.kind==='road'||(r.kind==='tunnel'&&r.interior!=='rail')))
      const joins=mode==='train'?railJoins(v.world.tracks,v.world.junctions):undefined
      for(const r of routes){
        const track=v.world.tracks.get(r)??v.world.paths.get(r)??pathProfile(v.world.graded,r).profile
        if(track.length<2)continue
        if(mode==='train'){
          for(let lane=0;lane<railCount(r);lane++){
            const line=track.map(q=>railLane(r,q,lane,joins?.get(r)))
            this.paths.push(line)
            for(const q of line){
              const d=dist(q,p)
              if(d>=best)continue
              best=d;this.line=line;this.offset=q.length
              this.limit=this.side=0
            }
          }
          continue
        }
        this.paths.push(track)
        for(const q of track){
          const d=dist(q,p)
          if(d>=best)continue
          best=d;this.line=track;this.offset=q.length
          this.limit=Math.max(.35,r.w/2-1.55)
          this.side=r.w/4
        }
      }
      if(!this.line||best>42)return mode==='train'?'Klicke auf ein Gleis.':'Klicke auf eine Straße.'
      const q=atDistance(this.line,this.offset)
      p=q;floor=q.y;this.angle=-Math.PI/2-q.angle
    }
    this.mode=mode
    v.walk(p,floor)
    if(this.line){v.aim=this.angle;this.tick(v,0)}
    const help=document.querySelector<HTMLElement>('#walk-help')
    if(help)help.innerHTML=mode==='train'?driverHUD():'<span>'+travelNames[mode]+' · '+(mode==='fly'?'WASD horizontal · Q/E Höhe':'W/S Fahrt · A/D Spur')+' · Ziehen für Blick</span> <b id="ride-speed"></b> <button data-a="exitwalk">Zurück · Esc</button>'
    return ''
  }
  tick(v:View,dt:number){
    const held=(s:string)=>Number(v.held.has(s)),forward=held('w')-held('s'),turn=held('d')-held('a')
    if(this.boat){
      const boat=this.boat,{water,model}=boat,p=model.position
      const target=forward*vessels.small.speed*(forward<0?.45:held('shift')?1.65:1)
      const response=dt*(forward?2.45:1.55)
      this.speed+=clamp(target-this.speed,-response,response)
      const rudder=-turn*dt*(.33+.36*clamp(Math.abs(this.speed)/5))
      boat.yaw+=rudder
      v.aim+=rudder
      const d=this.speed*water.unit*dt
      const next={x:p.x-d*Math.sin(boat.yaw),z:p.z-d*Math.cos(boat.yaw)}
      if(water.passage(p,next)){p.x=next.x;p.z=next.z}
      else this.speed=0
      boat.phase+=dt*1.48
      p.y=.065*water.unit*Math.sin(boat.phase)
      model.rotation.set(.02*Math.sin(boat.phase*.83),boat.yaw+Math.PI/2,.012*Math.cos(boat.phase),'YXZ')
      if(held('r')){v.aim=boat.yaw;v.pitch=-.2}
      // The small boat's foredeck starts just beyond the wheelhouse at x=1.61 m.
      model.localToWorld(v.eye.position.set(1.7,1.94,0))
      v.eye.rotation.set(v.pitch,v.aim,0,'YXZ')
    }else if(this.vehicle){
      this.vehicle.tick(v,dt)
      this.speed=this.vehicle.speed
    }
    if(this.boat||this.vehicle){
      const b=document.getElementById('ride-speed')
      if(b)b.textContent=(this.speed<0?'R ':'')+Math.round(Math.abs(this.speed)*3.6)+' km/h'
      return
    }
    const p=v.eye.position,map=v.project,unit=1000/map.settings.size
    const speed=this.mode==='fly'||this.mode==='train'?28:13
    const target=forward*speed*(held('shift')?1.8:1)
    this.speed+=clamp(target-this.speed,-dt*speed*1.25,dt*speed*.8)
    if(this.mode==='train'&&held(' '))this.speed=0
    const b=document.getElementById('ride-speed')
    if(b)b.textContent=Math.round(Math.abs(this.speed)*3.6)+' km/h'
    if(this.line){
      const t=this.line,len=t.at(-1)!.length
      this.offset+=dt*unit*this.speed*this.dir
      if(this.offset>len||this.offset<0){
        const end=this.offset>len?t.at(-1)!:t[0]
        const choices=this.paths.flatMap(line=>line===t?[]:[line[0],line.at(-1)!].filter(q=>dist(q,end)<1.4&&Math.abs(q.y-end.y)<1.6).map(q=>({q,line})))
        const next=choices.at(turn<0?-1:0)
        if(!next){this.offset=clamp(this.offset,0,len);this.speed=0}
        else{
          this.dir=(next.q===next.line[0]?1:-1)*Math.sign(this.speed)
          this.line=next.line;this.offset=next.q.length
        }
      }
      if(this.mode!=='train')this.side=clamp(this.side+turn*dt*3*this.dir,-this.limit,this.limit)
      const q=shift(atDistance(this.line,this.offset),this.side)
      const yaw=-Math.PI/2-q.angle+(this.dir<0?Math.PI:0)
      v.aim+=Math.atan2(Math.sin(yaw-this.angle),Math.cos(yaw-this.angle))
      this.angle=yaw
      if(this.mode==='train'&&held('r')){v.aim=yaw;v.pitch=-.1}
      p.set(q.x,q.y+unit*(this.mode==='bus'?2.35:this.mode==='train'?3.15:1.34),q.z)
    }else{
      const side=turn*speed*(held('shift')?1.8:1)
      const x=p.x+(side*Math.cos(v.aim)-this.speed*Math.sin(v.aim))*unit*dt
      const z=p.z-(side*Math.sin(v.aim)+this.speed*Math.cos(v.aim))*unit*dt
      p.y=clamp(p.y+(held('e')-held('q'))*unit*dt*speed,.5,1200)
      if(onMap(map,x,z))p.set(x,p.y,z)
      else this.speed=0
    }
    v.eye.rotation.set(v.pitch,v.aim,0,'YXZ')
  }
}
