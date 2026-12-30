import {type Point,height,clamp,dist,onMap} from './model'
import {DrivingSurface,RoadVehicle} from './driving'
import {atDistance,shift,type Track} from './network'
import {railLane,railJoins,railCount} from './railway'
import {pathProfile} from './paths'
import type {View} from './view'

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
  leave(){
    this.vehicle?.dispose()
    this.vehicle=undefined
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
      if(help)help.innerHTML=switches+'<span>'+(next?'W/S Fahrt · A/D Lenken · Leertaste Bremse · Shift schneller · R Blick zurücksetzen':'WASD · Shift sprinten')+' · Ziehen für Blick</span>'+(next?'<b id="ride-speed">0 km/h</b>':'')+'<button data-a="exitwalk">Zurück · Esc</button>'
      return ''
    }
    this.speed=0;this.side=0;this.line=undefined;this.paths=[];this.dir=1
    if(mode==='ship'){
      if(height(map,p.x,p.z)>-.2)return 'Wähle die offene Wasserfläche.'
      floor=.08
    }else if(mode==='fly')floor+=30*unit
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
    if(help)help.innerHTML='<span>'+travelNames[mode]+' · '+(mode==='fly'?'WASD horizontal · Q/E Höhe':mode==='ship'?'W/S Fahrt · A/D Ruder':mode==='train'?'W/S Fahrt · Gleisführung':'W/S Fahrt · A/D Spur')+' · Ziehen für Blick</span> <b id="ride-speed"></b> <button data-a="exitwalk">Zurück · Esc</button>'
    return ''
  }
  tick(v:View,dt:number){
    if(this.vehicle){
      this.vehicle.tick(v,dt)
      this.speed=this.vehicle.speed
      const b=document.getElementById('ride-speed')
      if(b)b.textContent=(this.speed<0?'R ':'')+Math.round(Math.abs(this.speed)*3.6)+' km/h'
      return
    }
    const held=(s:string)=>Number(v.held.has(s)),forward=held('w')-held('s'),turn=held('d')-held('a')
    const p=v.eye.position,map=v.project,unit=1000/map.settings.size
    const speed={car:18,bus:13,taxi:13,train:28,bike:7,ship:11,fly:28,walk:2.6}[this.mode]
    const target=forward*speed*(held('shift')?1.8:1)
    this.speed+=clamp(target-this.speed,-dt*speed*1.25,dt*speed*.8)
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
      p.set(q.x,q.y+unit*(this.mode==='bus'?2.35:this.mode==='train'?3.15:1.34),q.z)
    }else{
      const fly=this.mode==='fly'
      if(!fly)v.aim-=turn*dt*.94
      const side=fly?turn*speed*(held('shift')?1.8:1):0
      const x=p.x+(side*Math.cos(v.aim)-this.speed*Math.sin(v.aim))*unit*dt
      const z=p.z-(side*Math.sin(v.aim)+this.speed*Math.cos(v.aim))*unit*dt
      if(fly)p.y=clamp(p.y+(held('e')-held('q'))*unit*dt*speed,.5,1200)
      if(onMap(map,x,z)&&(fly||height(map,x,z)<-.15))p.set(x,p.y,z)
      else this.speed=0
    }
    v.eye.rotation.set(v.pitch,v.aim,0,'YXZ')
  }
}
