import {Vector3, type Mesh} from 'three'
import {clamp,dist,type Item,type Point} from './model'
import {railcarInterior as cab,setRailcarDoors,stationFloor} from './geometry'
import {stationName} from './railway'
import type {View} from './view'

type Service=View['trains'][number]
type Landing=View['world']['stations'] extends Map<unknown,(infer T)[]>?T:never
type Stop={landing:Landing; point:Vector3; side:1|-1; x:number; car:Mesh; service:Service}
const wrap=(a:number)=>Math.atan2(Math.sin(a),Math.cos(a))

// Match an actual door to the nearest platform face. In particular, do not
// let an interchange, tunnel or opposite track act as a second entrance.
function platformDoor(v:View,service:Service,car:Mesh):Stop|undefined{
  const {train}=service,station=train.current
  if(!station||!train.waiting||train.speed)return
  const ends=v.world.stations.get(station)
  if(!ends)return
  let best:Stop|undefined,score=Infinity
  for(const t of ends){
    const c=Math.cos(t.angle),s=Math.sin(t.angle)
    if(Math.abs(Math.cos(t.angle+car.rotation.y))<.8)continue
    for(const x of [-cab.doorX,cab.doorX]){
      const door=car.localToWorld(new Vector3(x,0,0))
      if(Math.abs(door.y-t.floor)>1.65*t.unit)continue
      const u=(door.x-t.x)*c+(door.z-t.z)*s
      if(Math.abs(u)>t.w/2-.2*t.unit)continue
      const z=t.d/2+t.apron-Math.min(.94*t.unit,t.d*.33)
      const point=new Vector3(t.x+u*c-z*s,t.floor,t.z+u*s+z*c)
      const gap=dist(point,door)-train.width/2
      if(gap<-.2*t.unit||gap>3*t.unit||gap>=score)continue
      if(stationFloor(v.world.stations,point,t.floor)!==t.floor)continue
      const side=car.worldToLocal(point.clone()).z<0?-1:1
      best={landing:t,point,side,x,car,service}
      score=gap
    }
  }
  return best
}
export class RailPassenger{
  riding?:Service
  seated=false
  private car?:Mesh
  private yaw=0
  private along=0
  private across=0
  private stops=new Map<Mesh,Stop>()
  private open=new Map<Mesh,number>()
  private previous=new Vector3()
  constructor(private v:View){}
  leave(){
    this.riding=undefined;this.car=undefined;this.seated=false
  }
  reset(){
    this.leave();this.stops.clear();this.open.clear()
  }
  private arrival(service?:Service){
    let choice:Stop|undefined,score=Infinity
    const eye=this.v.eye.position
    for(const stop of this.stops.values()){
      if((this.open.get(stop.car)??0)<.85)continue
      if(service){
        if(service!==stop.service)continue
      }else{
        const t=stop.landing,c=Math.cos(t.angle),s=Math.sin(t.angle)
        const x=eye.x-t.x,z=eye.z-t.z
        if(Math.abs(eye.y-1.7*t.unit-t.floor)>1.1*t.unit||Math.abs(x*c+z*s)>t.w/2+t.unit||
          x*(-s)+z*c< -t.d/2-t.unit||x*(-s)+z*c>t.d/2+t.apron+.45*t.unit)continue
      }
      const d=dist(stop.point,eye)
      if(d<score){score=d;choice=stop}
    }
    return choice
  }
  canBoard(){return this.v.running&&!this.v.hidden.has('rail')&&!!this.arrival()}
  canExit(){return !!this.riding&&!!this.arrival(this.riding)}
  waitAt(station:Item){
    const v=this.v,t=v.world.stations.get(station)?.[0]
    if(!t||!v.trains.length||station.dwell===0)return 'Hier hält aktuell kein Zug.'
    // Stand on the apron clear of the stairwell. Local +Z faces the track.
    const u=t.w*.22,z=t.d/2+t.apron-Math.min(.94*t.unit,t.d*.33)
    const c=Math.cos(t.angle),s=Math.sin(t.angle)
    const p={x:t.x+u*c-z*s,z:t.z+u*s+z*c}
    if(stationFloor(v.world.stations,p,t.floor)!==t.floor)return 'Kein freier Platz am Bahnsteig.'
    v.followTrain=false
    return v.drive.enter(v,'walk',p,t.floor,Math.PI-t.angle)
  }
  board(p:Point,atStop:boolean,index?:number){
    const v=this.v
    if(!v.running||v.hidden.has('rail')||v.mobility?.riding||this.riding)return 'Die Zugfahrt ist gerade nicht verfügbar.'
    const stop=atStop?this.arrival():undefined
    if(atStop&&!stop)return 'Warte am Bahnsteig auf die offenen Türen.'
    const service=stop?.service??(index===undefined?[...v.trains].sort((a,b)=>dist(p,a.train.sample())-dist(p,b.train.sample()))[0]:v.trains[index])
    if(!service)return 'Für die Mitfahrt braucht es ein längeres Streckengleis.'
    const car=stop?.car??service.cars[Math.floor(service.cars.length/2)]
    if(!car)return 'Kein Wagen verfügbar.'
    v.drive.leave();v.drive.mode='train';v.trainIndex=v.trains.indexOf(service)
    v.followTrain=false
    this.riding=service;this.car=car;this.seated=false
    this.along=stop?.x??0;this.across=0
    v.walk(car.position,car.position.y)
    this.previous.copy(car.position)
    this.yaw=car.rotation.y-Math.PI/2
    v.aim=this.yaw+(this.along>0?Math.PI:0);v.pitch=-.1
    this.camera(0)
    return ''
  }
  seat(){
    if(!this.car)return
    this.seated=!this.seated
    if(this.seated){
      this.along=cab.seatX
      this.across=this.across<0?-cab.seatZ:cab.seatZ
      this.v.aim=this.yaw-Math.sign(this.across)*.63
      this.v.pitch=-.09
    }else this.across=0
    this.camera(0)
  }
  alight(){
    const stop=this.riding&&this.arrival(this.riding)
    if(!stop)return 'Aussteigen ist am Bahnsteig bei geöffneten Türen möglich.'
    const yaw=Math.PI-stop.landing.angle
    const issue=this.v.drive.enter(this.v,'walk',stop.point,stop.point.y,yaw)
    if(!issue)this.leave()
    return issue
  }
  status(){
    const t=this.riding?.train
    if(!t)return ''
    if(t.current)return stationName(t.current)+' · '+Math.ceil(t.waiting)+' s'
    if(t.signal)return 'Warten am Signal'
    if(t.waiting)return 'Wende'
    return t.next?'→ '+stationName(t.next):'Unterwegs'
  }
  tick(dt:number){
    for(const service of this.v.trains){
      const t=service.train
      for(const car of service.cars){
        if(!t.current&&!this.stops.has(car))continue
        let stop=this.stops.get(car)
        if(!t.current||!t.waiting){
          setRailcarDoors(car,0,0);this.stops.delete(car);this.open.delete(car);continue
        }
        if(!stop){
          stop=platformDoor(this.v,service,car)
          if(!stop)continue
          this.stops.set(car,stop)
        }
        const duration=Math.min(.55,(t.current.dwell??8)*.25)
        const openness=Math.min(1,(this.open.get(car)??0)+dt/Math.max(.05,duration),t.waiting/Math.max(.05,duration))
        if(openness!==this.open.get(car)){this.open.set(car,openness);setRailcarDoors(car,stop.side,openness)}
      }
    }
    if(this.riding)this.camera(dt/this.v.railRate)
  }
  private camera(dt:number){
    const v=this.v
    let car=this.car!
    let yaw=car.rotation.y-Math.PI/2
    let rotation=wrap(yaw-this.yaw)
    // The simulation swaps cabs and reverses the order of car meshes at termini.
    if(Math.abs(rotation)>2.6){
      const cars=this.riding!.cars
      car=this.car=cars.reduce((a,b)=>a.position.distanceToSquared(this.previous)<b.position.distanceToSquared(this.previous)?a:b)
      this.along*=-1;this.across*=-1
      yaw=car.rotation.y-Math.PI/2
      rotation=wrap(yaw-this.yaw+Math.PI)
    }
    this.previous.copy(car.position)
    v.aim+=rotation;this.yaw=yaw
    if(!this.seated){
      const axis=(a:string,b:string)=>Number(v.held.has(a))-Number(v.held.has(b))
      const x=axis('w','s'),z=axis('d','a'),a=v.aim-yaw
      this.along=clamp(this.along+dt*1.9*(x*Math.cos(a)+z*Math.sin(a)),-cab.endX,cab.endX)
      this.across=clamp(this.across+dt*2.7*(z*Math.cos(a)-x*Math.sin(a)),-cab.aisleHalfWidth,cab.aisleHalfWidth)
    }
    car.localToWorld(v.eye.position.set(this.along,this.seated?cab.seatedEyeY:cab.standingEyeY,this.across))
    v.eye.rotation.set(v.pitch+car.rotation.z*Math.cos(v.aim-yaw),v.aim,0,'YXZ')
  }
}
