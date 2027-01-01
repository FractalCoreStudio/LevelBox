import assert from 'node:assert/strict'
import * as T from 'three'
import {DrivingSurface,RoadVehicle} from '../src/driving'
import {generate,initial,type Route} from '../src/model'
import {build} from '../src/geometry'
import {Motion,hull} from '../src/motion'
import {Drive} from '../src/rides'
import type {View} from '../src/view'

const map=generate({...initial,land:'flat',size:1000,town:false,density:0})
map.heights.fill(10)
const street={kind:'road',lanes:2,w:16,points:[{x:-200,z:0},{x:200,z:0}]} as Route
const bridge={...street,base:'bridge',startHeight:9,endHeight:9,points:[{x:0,z:-100},{x:0,z:100}]} as Route
const hill={...street,startHeight:0,endHeight:16,points:[{x:-80,z:150},{x:80,z:150}]} as Route
const tunnel={...street,kind:'tunnel',interior:'road',points:[{x:-80,z:210},{x:80,z:210}]} as Route
map.routes=[street,bridge,hill,tunnel]
map.objects=[{x:65,z:0,kind:'house',angle:0,w:8,d:6,h:8,style:0}]
const v={project:map,world:build(map),held:new Set<string>(),eye:new T.PerspectiveCamera(),scene:new T.Scene()} as View
const surface=new DrivingSurface(v)
const road=surface.sample(0,0,10)!, upper=surface.sample(0,0,19)!
assert.equal(road.road,street)
assert.equal(upper.road,bridge)
assert.equal(surface.sample(8,0,upper.y,.9),undefined,'bridge rail')
assert.equal(surface.sample(501,0,10),undefined,'map boundary')
function run(vehicle:RoadVehicle,keys:string,frames:number){
  v.held=new Set(keys)
  for(let i=0;i<frames;i++)vehicle.tick(v,1/60)
}
for(const bike of [true,false]){
  for(const [key,sign] of [['a',-1],['d',1]] as const){
    const vehicle=new RoadVehicle(surface,bike,surface.sample(-80,0,10)!,-Math.PI/2)
    vehicle.mount(v)
    run(vehicle,'w',60)
    run(vehicle,'w'+key,60)
    assert(vehicle.position.z*sign>1,'turn from a straight route')
    assert(vehicle.speed>1)
    const yaw=vehicle.yaw
    run(vehicle,' ',100)
    assert.equal(vehicle.speed,0)
    run(vehicle,'s',90)
    assert(vehicle.speed<0)
    assert(Math.abs(vehicle.yaw-yaw)<.6,'steering returns to neutral')
    vehicle.dispose()
    assert.equal(v.scene.children.length,0)
  }
  const across=new RoadVehicle(surface,bike,surface.sample(-24,0,10)!,-Math.PI/2)
  across.mount(v)
  run(across,'w',1000)
  assert(across.position.x>58&&across.position.x<61,'pass under bridge and stop before building')
  assert.equal(across.speed,0)
  across.dispose()
  const over=new RoadVehicle(surface,bike,surface.sample(0,-20,19)!,Math.PI)
  over.mount(v)
  run(over,'w',285)
  assert(over.position.z>0&&over.position.y>18,'stay on bridge')
  over.dispose()
  const hillBase=v.world.tracks.get(hill)!.find(n=>n.x>=0)!
  const hillStart=surface.sample(hillBase.x,hillBase.z,hillBase.y)!
  const up=new RoadVehicle(surface,bike,hillStart,-Math.PI/2)
  const down=new RoadVehicle(surface,bike,hillStart,Math.PI/2)
  run(up,'w',125)
  run(down,'w',125)
  assert(up.position.y>hillStart.y&&down.position.y<hillStart.y&&up.speed<down.speed,'grade changes acceleration')
  up.dispose()
  down.dispose()
  const bore=new RoadVehicle(surface,bike,surface.sample(0,210,10.2)!,Math.PI)
  // Approach the wall head-on. A bicycle can make a complete turn inside this tunnel.
  run(bore,'w',180)
  assert(bore.position.z<218&&bore.position.z>210&&bore.speed===0,'tunnel wall')
  bore.dispose()
}

// Use a minimal viewport for the real mode transitions (including camera offsets).
Object.assign(globalThis,{document:{querySelector:()=>null,getElementById:()=>null}})
const drive=new Drive()
Object.assign(v,{plan:true,walk:(p:{x:number;z:number},alt:number)=>{
  v.walking=true
  v.aim=0
  v.held.clear()
  v.eye.position.set(p.x,alt+1.7,p.z)
}})
const motion=new Motion(1)
Object.assign(v,{mobility:{motion}})
for (const mode of ['car','bike'] as const) {
  motion.clear()
  motion.put(hull({}, {x:-10,z:0,y:road.y,angle:0},.32,.32,'walker'))
  assert.equal(drive.enter(v,mode,{x:-20,z:0},road.y),'')
  assert.equal(drive.playerPose()!.bike,mode==='bike')
  v.held.add('w')
  for(let n=0;n<200;n++)drive.tick(v,.05)
  const pose=drive.playerPose()!
  const gap=-10-pose.x
  assert(gap>(mode==='bike'?1.26:2.53)&&gap<2.8,'stop before pedestrian with correct hull length')
  assert.equal(drive.speed,0)
  assert.equal(drive.switchMode(v,'walk'),'')
  assert.equal(v.scene.children.length,0)
  assert.equal(drive.playerPose(),undefined)
  assert.equal(v.eye.position.x,pose.x,'camera offset does not move player on exit')
}

const sea=generate({...initial,land:'flat',size:1000,town:false,density:0})
sea.heights.fill(-16)
sea.objects=[]
sea.routes=[{kind:'pier',w:6,points:[{x:-90,z:0},{x:90,z:0}]} as Route]
v.world=build(sea)
v.project=sea
assert(drive.enter(v,'ship',{x:0,z:0},0),'cannot spawn on pier')
assert.equal(v.scene.children.length,0)
assert.equal(drive.enter(v,'ship',{x:0,z:40},0),'')
const boat=v.scene.children[0]
assert(boat&&v.eye.position.z<boat.position.z,'foredeck viewpoint')
v.held.add('w')
for(let n=0;n<200;n++)drive.tick(v,.05)
assert(boat.position.z>5&&boat.position.z<30,'stop before pier')
assert.equal(drive.speed,0)
v.held=new Set(['s','d'])
for(let n=0;n<20;n++)drive.tick(v,.05)
assert(drive.speed<0&&v.aim<0,'reverse and steer away')
drive.leave()
assert.equal(v.scene.children.length,0)
console.log('OK: car and bike, turning, braking, reverse, grade, bridge, underpass, building, tunnel, pedestrians, mode switches, ship and pier')
