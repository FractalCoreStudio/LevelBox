import {type Item,type Project,type Route,clamp,dist,lerp} from './model'
import {type Lip,parkingHeight,parkingPoint,parkingStallRows,shopRows} from './connections'
import {type Driver} from './flow'
import {hull,type Motion,type Pose} from './motion'
import {type Track,atDistance,shift} from './network'
import {laneOffset} from './lanes'

type Bay={u:number;v:number}
type Site={lot:Item;lip:Lip;dir:number;slots:Bay[];index:number;busy:boolean;cooldown:number}
type DriverState={driver:Driver;scale:number;position?:Pose;speed?:number}
type Stage='enter'|'park'|'walk'|'shopping'|'return'|'reverse'|'merge'
type Visit={site:Site;slot:Bay;stage:Stage;distance:number;wait:number;entry:Pose[];exit:Pose[];passenger?:Pose;path:Pose[];resume:number}
const samples=28
const wrap=(a:number)=>Math.atan2(Math.sin(a),Math.cos(a))
const mix=(a:Pose,b:Pose,t:number):Pose=>({x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),z:lerp(a.z,b.z,t),angle:a.angle+wrap(b.angle-a.angle)*t})
function route(a:Pose,b:Pose,c:Pose,end:Pose){
  const n=samples
  const path:Pose[]=[]
  for(let i=0;i<=n;i++){
    const t=i/n,f=1-t
    const cubic=(axis:'x'|'y'|'z')=>a[axis]*f*f*f+3*b[axis]*f*f*t+3*c[axis]*f*t*t+end[axis]*t*t*t
    const tangent=(k:'x'|'z')=>f*f*(b[k]-a[k])+2*f*t*(c[k]-b[k])+t*t*(end[k]-c[k])
    path.push({x:cubic('x'),y:cubic('y'),z:cubic('z'),angle:Math.atan2(tangent('z'),tangent('x'))})
  }
  return path
}
function advance(path:Pose[],offset:number,step:number){
  let i=Math.floor(offset),part=offset-i
  while(i<path.length-1){
    const len=Math.max(.001,dist(path[i],path[i+1]))
    if((1-part)*len>step){
      part+=step/len
      return {pose:mix(path[i],path[i+1],part),offset:i+part,end:false}
    }
    step-=(1-part)*len;i++;part=0
  }
  return {pose:{...path.at(-1)!},offset:path.length-1,end:true}
}
export class ParkingTraffic{
  readonly visits=new Map<DriverState,Visit>()
  private byRoad=new Map<Route,Site[]>()
  readonly sites:Site[]=[]
  purchases=0
  departures=0
  constructor(private ground:Project,frontages:Map<Item,Lip>,private unit:number){
    for(const [lot,lip] of frontages){
      if(lot.kind!=='parking'&&lot.kind!=='konbini')continue
      const shop=lot.kind==='konbini'
      const slots:Bay[]=[]
      if(shop){
        for(const row of shopRows(lot,unit)){
          if(row.depth<4.6*unit||row.width/row.count<2.5*unit)continue
          const u=row.center-Math.sign(row.center)*row.width*(.5-.5/row.count)
          if(Math.abs(u)<=.91*(lip.gap+lot.d/2-row.v))slots.push({u,v:row.v+.26*unit})
        }
      }else{
        const row=parkingStallRows(lot,unit)[0]
        if(row)for(let k=0;k<row.count;k++){
          const u=lerp(row.left,row.right,(k+.5)/row.count)
          if(Math.abs(u)<Math.min(4*unit,(lot.d-row.depth)*.48))slots.push({u,v:row.edge+row.depth*.5})
        }
        slots.sort((a,b)=>Math.abs(a.u)-Math.abs(b.u))
      }
      if(!slots.length)continue
      const dir=lip.side*(lip.road.traffic==='left'?-1:1)
      const site={lot,lip,dir,slots,index:0,busy:false,cooldown:0}
      const list=this.byRoad.get(lip.road)??[]
      list.push(site);this.byRoad.set(lip.road,list);this.sites.push(site)
    }
  }
  // Start a few ordinary through-drivers upstream, before their first reservation.
  seed(cars:DriverState[]){
    const used=new Set<DriverState>()
    for(const s of this.sites){
      const car=cars.find(c=>!used.has(c)&&this.matches(c.driver,s))
      if(!car)continue
      const at=s.lip.at-s.dir*15*this.unit
      if(at<=0||at>=car.driver.track.at(-1)!.length)continue
      car.driver.at=at;used.add(car)
    }
  }
  private matches(d:Driver,s:Site){
    return d.route===s.lip.road&&!d.turn&&d.dir===s.dir&&d.laneIndex===0
  }
  private plan(site:Site,car:DriverState):Visit{
    const {lot,lip,dir}=site,u=this.unit,shop=lot.kind==='konbini'
    const slot=site.slots[site.index++%site.slots.length]
    const local=(x:number,z:number):Pose=>({...parkingPoint(lot,x,z),angle:lot.angle-Math.PI/2,y:parkingHeight(this.ground,lot,lip,x,z)})
    const road=(at:number,track:Track)=>{
      const p=shift(atDistance(track,at),laneOffset(lip.road,dir,0))
      return {...p,angle:p.angle+(dir<0?Math.PI:0)}
    }
    const resume=clamp(lip.at-dir*6*u,0,car.driver.track.at(-1)!.length)
    const lane=road(resume,car.driver.track),start=car.position!
    const point=(p:Pose,d:number)=>({...p,x:p.x+Math.cos(p.angle)*d,z:p.z+Math.sin(p.angle)*d})
    const gate:Pose={...lip,angle:lip.angle+lip.side*Math.PI/2}
    const target=local(slot.u,slot.v)
    const toGate=route(start,point(start,3.8*u),point(gate,-3.4*u),gate)
    const length=dist(gate,target)
    const inside=route(gate,point(gate,length*.39),point(target,-length*.42),target)
    const entry=toGate.concat(inside.slice(1))
    // Reverse into the driveway, then turn out towards the original outer lane.
    const back=inside.slice().reverse()
    const out=route(gate,point(gate,-4*u),point(lane,3.7*u),lane)
    // Keep the car facing into the lot while it backs onto the road.
    const exit=back.concat(out.slice(1).map(p=>({...p,angle:p.angle+Math.PI})))
    const door=local(0,lot.d*.073),step=local(slot.u-Math.sign(slot.u)*1.48*u,slot.v)
    const via=local(0,slot.v)
    step.angle=via.angle=lot.angle+(slot.u>0?Math.PI:0)
    const path=shop?[step,via,door]:[]
    return {site,slot,stage:'enter',distance:0,wait:0,entry,exit,path,resume}
  }
  update(dt:number){
    for(const site of this.sites)site.cooldown=Math.max(0,site.cooldown-dt)
  }
  // Brake on the lane before the turn (3 m/s²) instead of instantly
  // changing from full road speed to parking speed at the driveway.
  approachSpeed(d:Driver,speed:number){
    for(const s of this.byRoad.get(d.route)??[]){
      if(s.busy||s.cooldown>0||!this.matches(d,s))continue
      const gap=(s.lip.at-d.at)*s.dir/this.unit
      if(gap>6.5)speed=Math.min(speed,Math.sqrt(3.4**2+6*(gap-6.5)))
    }
    return speed
  }
  tick(car:DriverState,motion:Motion,dt:number){
    if(!car.position)return false
    const {driver,scale}=car,u=this.unit
    let v=this.visits.get(car)
    if(!v){
      const site=this.byRoad.get(driver.route)?.find(s=>{
        if(s.busy||s.cooldown>0||!this.matches(driver,s))return false
        const reach=(s.lip.at-driver.at)*s.dir
        return reach>=2.2*u&&reach<=6.5*u
      })
      if(!site)return false
      site.busy=true
      v=this.plan(site,car);this.visits.set(car,v)
    }
    const {site,stage}=v
    const next=(stage:Stage,wait=0)=>{v!.stage=stage;v!.distance=0;v!.wait=wait}
    if(v.wait>0){car.speed=0;v.wait-=dt;return true}
    if(stage==='park'){
      if(v.path.length){v.passenger=v.path[0];next('walk')}
      else next('reverse')
    }else if(stage==='walk'||stage==='return'){
      const path=stage==='walk'?v.path:v.path.slice().reverse()
      const a=advance(path,v.distance,dt*u*1.52)
      const b=path[Math.min(Math.floor(v.distance)+1,path.length-1)]
      const prev=v.passenger!
      a.pose.angle=Math.atan2(b.z-prev.z,b.x-prev.x)
      if(!motion.traverse(v,prev,a.pose,.27*u,.25*u,'walker'))return true
      v.passenger=a.pose;v.distance=a.offset
      if(a.end){
        v.passenger=undefined
        if(stage==='walk')next('shopping',5.5)
        else next('reverse',1.25)
      }
    }else if(stage==='shopping'){
      v.passenger=v.path.at(-1);this.purchases++;next('return')
    }else{
      const entering=stage==='enter',path=entering?v.entry:v.exit
      // Wait off the sidewalk for a gap across the entire reverse turn.
      if(stage==='reverse'&&dist(car.position,path[samples])<=3*u){
        if(motion.blocked(this.yieldLine(v))||path.slice(samples).some(p=>motion.blocked(hull(car,p,2.4*scale,1.04*scale)))){
          car.speed=0
          return true
        }
        v.stage='merge'
        motion.put(this.yieldLine(v))
      }
      const remaining=dist(car.position,path.at(-1)!)/u
      const speed=Math.min(entering?3.4:2.1,(car.speed??0)+dt*2,Math.sqrt(4*remaining))
      const a=advance(path,v.distance,dt*u*speed)
      if(!motion.traverse(car,car.position,a.pose,2.25*scale,.98*scale,'vehicle')){
        car.speed=0
        return true
      }
      car.speed=a.end?0:speed
      car.position=a.pose;v.distance=a.offset
      if(a.end){
        if(entering)next('park',v.path.length?1.1:12)
        else{
          driver.at=v.resume
          car.position=driver.lane()
          site.busy=false;site.cooldown=5;this.departures++
          this.visits.delete(car)
        }
      }
    }
    return true
  }
  // Hold a short gap behind the target while the reversing vehicle occupies
  // only the sidewalk. Ordinary following distance takes over on the road.
  private yieldLine(v:Visit){
    const p=v.exit.at(-1)!,u=this.unit
    return hull(v,{...p,x:p.x-3.1*u*Math.cos(p.angle),z:p.z-3.1*u*Math.sin(p.angle),angle:p.angle+Math.PI/2},1.05*u,.35*u,'light')
  }
  reserve(motion:Motion){
    for(const v of this.visits.values()){
      if(v.passenger)motion.put(hull(v,v.passenger,.27*this.unit,.25*this.unit,'walker'))
      else if(v.stage==='merge')motion.put(this.yieldLine(v))
    }
  }
}
