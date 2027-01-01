import assert from 'node:assert/strict'
import {generate,initial,N,STEP,dist,height,type Point} from '../src/model'
import {sailing,Waterway,vessels} from '../src/sailing'
import {ship} from '../src/fleet'
const m=generate({...initial,land:'flat',town:false,density:0,size:1000})
m.routes=[]
m.objects=[]
m.heights.fill(-16)
const west={x:-320,z:0},east={x:320,z:0}
for(let z=0;z<=N;z++)for(let x=0;x<=N;x++){
  if(Math.hypot(x-N/2,z-N/2)*STEP<85)m.heights[z*(N+1)+x]=9
}
m.routes.push({kind:'pier',id:'quay',w:6,points:[{x:210,z:-210},{x:210,z:45}]})
const sea=new Waterway(m)
assert(!sea.passage(west,east))
assert(!sea.clear({x:210,z:20}))
assert(!sea.clear({x:0,z:0}))
assert(!sea.route(west,{x:0,z:0}))
const route=sea.route(west,east)!
assert(route.length>2)
assert(route.at(-1)!.length>640)
assert.deepEqual(route,sea.route(west,east),'deterministic routing')
function check(p:Point){assert(height(m,p.x,p.z)<-.55&&sea.clear(p))}
for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i]
  assert(b.length>a.length&&b.length-a.length<=4.001)
  assert(sea.passage(a,b))
  for(let k=0;k<=8;k++)check({x:a.x+(b.x-a.x)*k/8,z:a.z+(b.z-a.z)*k/8})
}
const fleet=sailing(m)
assert.deepEqual(fleet.map(r=>r.kind),['small','fishing','ferry','cargo'])
for(const a of fleet)for(const b of fleet)if(a!==b)
  assert(dist(a[0],b[0])>vessels[a.kind].radius+vessels[b.kind].radius,'separate berths')
for(const course of fleet){
  const model=ship(course.kind)
  model.geometry.computeBoundingBox()
  const {min,max}=model.geometry.boundingBox!
  assert(Math.hypot(Math.max(-min.x,max.x),Math.max(-min.z,max.z))<vessels[course.kind].radius)
  const home=course[0],goal=course.at(-1)!
  let prev=course.advance(0)
  for(let i=0;i<10000&&!course.trips;i++){
    const p=course.advance(.1)
    assert(dist(prev,p)<=course.speed*.101,'no jump')
    assert(sea.clear(p,course.kind))
    prev=p
  }
  assert.equal(course.trips,1)
  assert(dist(prev,home)<.001,'returns to berth')
  assert.equal(dist(goal,course.at(-1)!)>1,course.kind==='fishing')
}
m.routes=[{kind:'pier',points:[{x:0,z:-500},{x:0,z:500}],w:3}]
assert(!new Waterway(m).route(west,east),'no crossing a solid barrier')
m.routes=[]
m.heights.fill(-.9)
assert.deepEqual(sailing(m).map(r=>r.kind),['small'])
m.heights.fill(-16)
for(const size of [500,1000,2000,4000]){
  const unit=1000/size
  m.settings.size=size
  const t=new Waterway(m).route({x:0,z:0},{x:200*unit,z:0})!
  assert.equal(t.length,51)
  assert(Math.abs(t.at(-1)!.length/unit-200)<.001)
}
console.log('OK: islands, piers, closed passages, keel depth, hull models, fishing trips, meter spacing')
