import {clamp, edgeWidth, height, lerp, onMap, type Point, type Route} from './model'
import {isBridge, type Node3} from './network'
import {footprint, isBuilding} from './planning'
import {vehicleModel} from './vehicle-model'
import type {View} from './view'

type Span = {a:Node3; b:Node3; r:Route}
type Contact = Point & {y:number; road?:Route; angle?:number; side?:number}
const cell = (n:number)=>Math.floor(n/16)
const key = (x:number,z:number)=>x+z*65536

// The route profiles locate the pavement, not the player. A height window keeps
// the tyres on their own level where bridges, tunnels and streets overlap.
export class DrivingSurface {
  private grid = new Map<number,Span[]>()
  private solids
  readonly unit
  constructor(private view:View) {
    this.unit=1000/view.project.settings.size
    this.solids=view.project.objects.filter(o=>isBuilding(o)&&!['stop','station','parking','plaza'].includes(o.kind))
    for (const [r,track] of [...view.world.tracks,...view.world.paths]) {
      if (r.kind==='rail'||r.kind==='pier'||r.interior==='rail') continue
      const w=Math.max(edgeWidth(r,1),edgeWidth(r,-1))+.7
      for (let i=1;i<track.length;i++) {
        const a=track[i-1], b=track[i], span={a,b,r}
        for(let x=cell(Math.min(a.x,b.x)-w);x<=cell(Math.max(a.x,b.x)+w);x++)
          for(let z=cell(Math.min(a.z,b.z)-w);z<=cell(Math.max(a.z,b.z)+w);z++) {
            const id=key(x,z), bucket=this.grid.get(id)
            if(bucket)bucket.push(span)
            else this.grid.set(id,[span])
          }
      }
    }
  }
  sample(x:number,z:number,y:number,radius=0):Contact|undefined {
    const m=this.view.world.graded
    if(!onMap(m,x,z))return
    const ground=height(m,x,z), step=Math.max(.36,.52*this.unit)
    let best:Contact|undefined, score=Infinity, wall=false
    for (const {a,b,r} of this.grid.get(key(cell(x),cell(z)))??[]) {
      const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)
      if(len<.00001)continue
      const along=((x-a.x)*dx+(z-a.z)*dz)/len
      const side=((z-a.z)*dx-(x-a.x)*dz)/len
      const u=clamp(along/len)
      const d=Math.hypot(side,along-u*len)
      const width=r.kind==='road'?edgeWidth(r,side<0?-1:1)+.55:r.w/2
      if(d>width||Math.abs(along-u*len)>Math.min(width*.4,Math.abs(side)*.35+.02))continue
      const deck=lerp(a.y,b.y,u), rise=Math.abs(deck-y)
      if(rise>step)continue
      if(r.kind==='tunnel'||isBridge(r,a)||isBridge(r,b)){
        if(Math.abs(side)+radius>width){wall=true;continue}
      }
      const cost=rise+d*.001
      if(cost>=score)continue
      score=cost
      best={x,z,y:deck,road:r,angle:Math.atan2(dz,dx),side}
    }
    if(wall&&!best)return
    const p=best??{x,z,y:ground}
    if(p.y<0||Math.abs(p.y-y)>step)return
    if(p.road?.kind!=='tunnel' && this.solids.some(o=>footprint(o,p,radius)&&
      p.y<height(m,o.x,o.z)+(o.offset??0)+o.h && p.y+1.6*this.unit>height(m,o.x,o.z)+(o.offset??0)))return
    return p
  }
}

export class RoadVehicle {
  speed=0
  private steer=0
  private distance=0
  private pitch=0
  private roll=0
  private model
  private unit
  private wheelbase
  constructor(private surface:DrivingSurface, readonly bike:boolean, public position:Contact, public yaw:number) {
    this.unit=surface.unit
    this.wheelbase=bike?1.1:2.62
    this.model=vehicleModel(bike)
    this.model.root.scale.setScalar(this.unit)
  }
  dispose(){this.model.dispose()}
  mount(v:View) {
    v.scene.add(this.model.root)
    v.pitch=this.bike?-.21:-.105
    v.aim=this.yaw
    this.tick(v,0)
  }
  private contacts(p:Contact,yaw:number) {
    const reach=this.wheelbase*.5*this.unit, radius=(this.bike?.34:.88)*this.unit
    const dx=-Math.sin(yaw)*reach,dz=-Math.cos(yaw)*reach
    const front=this.surface.sample(p.x+dx,p.z+dz,p.y,radius)
    const back=this.surface.sample(p.x-dx,p.z-dz,p.y,radius)
    if(front&&back)return Math.atan2(front.y-back.y,reach*2)
  }
  fits(){return this.contacts(this.position,this.yaw)!==undefined}
  tick(v:View,dt:number) {
    const held=(s:string)=>Number(v.held.has(s))
    const throttle=held('w')-held('s'), turn=held('d')-held('a')
    const bike=this.bike
    // Substeps bound both the steering response and distance between obstacle checks.
    const count=Math.max(1,Math.ceil(dt*90)), h=dt/count
    for(let n=0;n<count;n++){
      const speed=Math.abs(this.speed)
      const lock=(bike?.65:.59)/(1+speed*speed*(bike?.045:.018))
      this.steer+=(turn*lock-this.steer)*(1-Math.exp(-h*(turn?8:12)))
      const braking=held(' ')||throttle*this.speed<0
      const paved=!!this.position.road
      const top=(bike?8:21)*(held('shift')?1.4:1)*(paved?1:.54)
      const force=throttle*(bike?2.9:5.7)*(paved?1:.72)
      const gravity=9.81*Math.sin(this.pitch)
      const drag=(paved?.27:1.04)+speed*speed*(bike?.018:.005)
      const resistance=braking?(bike?7:11):drag
      if(!braking&&(speed>.05||throttle))this.speed+=(force-gravity)*h
      this.speed-=clamp(this.speed,-resistance*h,resistance*h)
      if(this.speed>top)this.speed=Math.max(top,this.speed-5*h)
      this.speed=Math.max(this.speed,bike?-1.9:-5)
      if(!this.speed)continue
      const step=this.speed*h
      // Single-track steering with a lateral acceleration limit for fast turns.
      const curve=clamp(Math.tan(this.steer)/this.wheelbase,-10/(speed*speed+.01),10/(speed*speed+.01))
      const turnAngle=-step*curve, heading=this.yaw+turnAngle/2
      const p=this.position
      const next=this.surface.sample(p.x-Math.sin(heading)*step*this.unit,p.z-Math.cos(heading)*step*this.unit,p.y,(bike?.34:.88)*this.unit)
      const incline=next&&this.contacts(next,this.yaw+turnAngle)
      if(!next||incline===undefined||Math.abs(incline)>.57) {this.speed=0;break}
      const motion=v.mobility?.motion
      if(motion&&!motion.traverse(motion.player,
        {...p,angle:-Math.PI/2-this.yaw},{...next,angle:-Math.PI/2-this.yaw-turnAngle},
        (bike?.95:2.22)*this.unit,(bike?.37:.94)*this.unit,'vehicle')) {
        this.speed=0
        break
      }
      this.position=next
      this.distance+=step
      this.yaw+=turnAngle
      v.aim+=turnAngle
      this.pitch+=(incline-this.pitch)*(1-Math.exp(-h*12))
    }
    const lean=(bike?-.42:.036)*clamp(this.speed*this.speed*Math.tan(this.steer)/(9.81*this.wheelbase),-1,1)
    this.roll+=(lean-this.roll)*(1-Math.exp(-dt*7))
    const root=this.model.root,p=this.position
    root.position.set(p.x,p.y,p.z)
    root.rotation.set(this.pitch,this.yaw,this.roll,'YXZ')
    this.model.update(this.steer,this.distance)
    if(held('r')){v.aim=this.yaw;v.pitch=bike?-.21:-.105}
    v.eye.position.set(bike?0:-.34,bike?1.48:1.28,bike?.09:0)
    root.localToWorld(v.eye.position)
    v.eye.rotation.set(v.pitch+this.pitch,v.aim,this.roll*.64,'YXZ')
  }
}
