import {type Point,type Route,type Project,height,clamp,dist,onMap} from './model'
import {atDistance,shift,type Track} from './network'
import {railLane,railJoins,railCount} from './railway'
import {pathProfile} from './paths'
import type {View} from './view'

export const travelNames={walk:'Gehen',fly:'Freiflug',car:'Auto',bus:'Bus',bike:'Fahrrad',train:'Zug',ship:'Schiff'}
export type Vehicle=keyof typeof travelNames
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
  enter(v:View,mode:Vehicle,p:Point){
    const map=v.project, unit=1000/map.settings.size
    this.speed=0;this.side=0;this.line=undefined;this.paths=[];this.dir=1
    let floor=v.groundAt(p.x,p.z)
    if(mode==='ship'){
      if(height(map,p.x,p.z)>-.2)return 'Wähle die offene Wasserfläche.'
      floor=.08
    }else if(mode==='fly')floor+=30*unit
    else if(mode!=='walk'){
      let best=Infinity
      const routes=map.routes.filter(r=>!r.yard&&(
        mode==='train'?r.kind==='rail'||(r.kind==='tunnel'&&r.interior==='rail'):
        mode==='bike'?r.kind==='bike'||r.kind==='foot'||r.kind==='road':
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
          const d=dist(q,p)+(mode==='bike'&&r.kind==='road'?4:0)
          if(d>=best)continue
          best=d;this.line=track;this.offset=q.length
          this.limit=Math.max(.35,r.w/2-(mode==='bike'?.42:1.55))
          this.side=mode==='bike'?0:r.w/4
        }
      }
      if(!this.line||best>42)return mode==='train'?'Klicke auf ein Gleis.':mode==='bike'?'Klicke auf einen Radweg oder eine Straße.':'Klicke auf eine Straße.'
      const q=atDistance(this.line,this.offset)
      p=q;floor=q.y;this.angle=-Math.PI/2-q.angle
    }else if(floor<0)return 'Wähle festen Boden.'
    this.mode=mode
    v.walk(p,floor)
    if(this.line){v.aim=this.angle;this.tick(v,0)}
    const help=document.querySelector<HTMLElement>('#walk-help')
    if(help)help.innerHTML='<span>'+travelNames[mode]+' · '+(mode==='fly'?'WASD horizontal · Q/E Höhe':mode==='walk'?'WASD · Shift zum Laufen':mode==='ship'?'W/S Fahrt · A/D Ruder':mode==='train'?'W/S Fahrt · Gleisführung':'W/S Fahrt · A/D Spur')+' · Ziehen für Blick</span> <b id="ride-speed"></b> <button data-a="exitwalk">Zurück · Esc</button>'
    return ''
  }
  tick(v:View,dt:number){
    const held=(s:string)=>Number(v.held.has(s)),forward=held('w')-held('s'),turn=held('d')-held('a')
    const p=v.eye.position,map=v.project,unit=1000/map.settings.size
    const speed={car:18,bus:13,train:28,bike:7,ship:11,fly:28,walk:2.6}[this.mode]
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
      p.set(q.x,q.y+unit*(this.mode==='bus'?2.35:this.mode==='train'?3.15:this.mode==='bike'?1.66:1.34),q.z)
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
