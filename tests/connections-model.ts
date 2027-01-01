import assert from 'node:assert/strict'
import {lindenhafen} from './lindenhafen.mjs'
import {readProject} from '../src/files'
import {frontageLip} from '../src/connections'
import { type Route, generate, initial, edgeWidth, height, STEP, N, dist } from '../src/model'
import { build } from '../src/geometry'
import { amenity } from '../src/hubs'
import { pathProfile } from '../src/paths'

const m=generate({...initial,land:'flat',town:false,density:0,size:1000})
m.heights.fill(12)
const road: Route={id:'street',kind:'road',w:14,points:[{x:-90,z:0},{x:90,z:0}],left:'both',right:'foot',startHeight:4,endHeight:4}
const lip=edgeWidth(road,1)+.7
const bike: Route={kind:'bike',w:4,points:[{x:0,z:0},{x:18,z:55}]}
const pier: Route={kind:'pier',w:4,points:[{x:-42,z:lip-.08},{x:-42,z:65}]}
const foot: Route={kind:'foot',w:3,points:[{x:0,z:-54},{x:22,z:0}]}
m.routes=[road,bike,pier,foot]
const world=build(m)
for(const p of [world.paths.get(bike)![0],world.paths.get(foot)!.at(-1)!,world.tracks.get(pier)![0]]){
  assert(Math.abs(Math.cos(p.angle))<.001)
  assert(Math.abs(p.y-(world.tracks.get(road)![0].y+.18))<.001)
  assert(Math.abs(Math.abs(p.z)-edgeWidth(road,Math.sign(p.z))-.7)<.001)
}
assert.equal(world.paths.get(bike)!.some(p=>p.steps),false)
assert.equal(bike.points[0].z,0)
const mesh=world.root.getObjectByName('paths') as import('three').Mesh
const pos=mesh.geometry.attributes.position
assert(Array.from({length:pos.count},(_,i)=>i).some(i=>Math.abs(pos.getX(i))<4&&pos.getZ(i)<7&&pos.getZ(i)>6.5))

const house={id:'home',kind:'house' as const,x:35,z:58,angle:Math.PI+.35,w:18,d:12,h:6,style:0}
m.objects=[house]
m.routes=[road]
assert(amenity(m,house,'walk'))
const doorWorld=build(m), door=doorWorld.access.doors.get(house)!
assert(door.link && door.route?.accessFor===house.id)
const end=doorWorld.paths.get(door.route!)!.at(-1)!
assert(dist(door.step,end)<.01)
assert(Math.abs(door.door.y-end.y)<.01)
assert(Math.abs(Math.cos(end.angle-door.angle))<.01)
console.log('Road joins, cycle mouth, high pier landing and square doorway passed')

m.objects=[]
m.routes=[bike]
m.heights=m.heights.map((_,i)=>25+3*Math.sin((i%(N+1))*STEP/9)+3*Math.cos(Math.floor(i/(N+1))*STEP/8))
const hilly=build(m)
let clip=0, gap=0
for(const p of hilly.paths.get(bike)!)for(const u of [-2,0,2]){
  const delta=p.y-height(hilly.graded,p.x-u*Math.sin(p.angle),p.z+u*Math.cos(p.angle))
  clip=Math.max(clip,-delta)
  gap=Math.max(gap,delta)
}
console.log({clip,gap})
assert(clip<.01&&gap<.4)
assert.equal(pathProfile(m,bike).steps,0)

const city=readProject(lindenhafen), site=build(city)
const positions=(site.root.getObjectByName('buildings') as import('three').Mesh).geometry.attributes.position
function vertex(x:number,y:number,z:number){
  for(let i=0;i<positions.count;i++)if(Math.hypot(positions.getX(i)-x,positions.getY(i)-y,positions.getZ(i)-z)<.001)return true
  return false
}
for(const o of city.objects.filter(o=>o.kind==='stop'||o.id==='ov1znqmx5zh')){
  const entrance=site.access.doors.get(o)!,q=site.access.frontages.get(o)!
  assert(entrance.link&&q&&entrance.face==='front'&&entrance.route?.id===o.attached)
  assert.equal(entrance.link.y,q.y)
  assert(dist(entrance.step,q)<.001)
  if(o.kind==='stop'){
    assert.equal(entrance.door.y,q.y)
    if(o.id==='haven')assert(Math.abs(q.y-10.95621)<.001)
    if(o.id==='square')assert(Math.abs(q.gap-2.8)<.001)
    assert(vertex(q.x,q.y,q.z),'missing stop apron at '+o.label)
  }else{
    const slope=Math.abs(entrance.step.y-entrance.door.y)/q.gap
    assert(slope<.081)
    assert(vertex(q.x+2.6,q.y+.035,q.z)&&vertex(q.x+2.6,entrance.door.y,entrance.door.z))
    console.log('Hbf driveway',slope*100,'%')
  }
}
const nearCrossing={...city.objects.find(o=>o.id==='haven')!,x:100}
assert(!frontageLip(nearCrossing,site.tracks,site.junctions))
console.log('Lindenhafen stop plates, parking aisle, pedestrian sockets and junction clearance OK')
