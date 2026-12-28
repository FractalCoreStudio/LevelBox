import assert from 'node:assert/strict'
import { generate, initial, dist, type Route, type Item } from '../src/model'
import { roadProfile, analyzeNetwork } from '../src/network'
import { RailSignals,services,platform,platforms } from '../src/railway'
import { readProject } from '../src/files'
import { build } from '../src/geometry'
import { unrealScene } from '../src/unreal'

const m=generate({...initial,land:'flat',town:false,density:0})
const line:Route={id:'a',kind:'rail',w:9,tracks:1,cars:3,limit:64,points:[{x:-300,z:0},{x:300,z:0}]}
m.routes=[line]
m.objects=[]
const simulate=()=>{
  const tracks=new Map(m.routes.map(r=>[r,roadProfile(m,r)]))
  return services(m,tracks,analyzeNetwork(tracks,m.settings.size/1000).junctions)
}
const stop=(x:number,side:number,id:string):Item=>({
  ...platform(m,line,roadProfile(m,line),{x,z:0},60,14,side),kind:'station',style:0,id,label:id,
  w:60,d:14,h:8,dwell:3,
})
m.objects=[stop(-268,1,'West'),stop(0,1,'Mitte'),stop(268,1,'Ost')]
const t=simulate()[0]
const names:string[]=[]
for(let i=0;i<8000;i++){
  const prev=t.sample(),waiting=t.waiting
  t.tick(.05)
  if(t.waiting && !waiting)names.push(t.current?.label??'turn')
  if(waiting)assert(dist(prev,t.sample())<1e-4)
  assert(t.kmh<=64 && Number.isFinite(t.sample().x))
}
assert.deepEqual(names.slice(0,6),['West','Mitte','Ost','Mitte','West','Mitte'])
assert.equal(readProject(JSON.stringify(m)).objects[0].dwell,3)
const packet=unrealScene(m,build(m))
assert.equal(packet.Surfaces.filter(s=>s.Layer==='station' && s.OwnerId).length,3)
assert.equal(packet.Routes[0].Stations?.[1].Track,1)
line.tracks=2;line.w=16
m.objects=[stop(-100,1,'Süd'),stop(100,-1,'Nord')]
assert.deepEqual(platforms(m,line).map(s=>s.lane),[1,0])
const double=simulate()
assert.equal(double.length,2)
assert.notEqual(double[0].sample().z,double[1].sample().z)
assert.notEqual(double[0].next,double[1].next)
line.tracks=1;line.w=9
m.objects=[]
const branch:Route={...line,id:'b',points:[{x:0,z:0},{x:160,z:160}]}
m.routes.push(branch)
const runs=simulate()
assert.equal(runs.length,1)
let entered=false
for(let i=0;i<12000;i++){
  runs[0].tick(.05)
  if(runs[0].sample().z>60)entered=true
}
assert(entered,'switch unused')
branch.points=[{x:0,z:-160},{x:0,z:160}]
assert.equal(simulate().length,2,'diamond crossing must not create a switch')
branch.points=[{x:0,z:-300},{x:0,z:300}]
const crossingTracks=new Map(m.routes.map(r=>[r,roadProfile(m,r)]))
const nodes=analyzeNetwork(crossingTracks,m.settings.size/1000).junctions
const signals=new RailSignals(nodes,m.settings.size/1000)
const trains=services(m,crossingTracks,nodes)
let yielded=false
for(let i=0;i<1900;i++) {
  const limits=signals.limits(trains)
  for(const train of trains)train.tick(.05,limits.get(train))
  if(limits.size && Math.abs(trains[0].speed-trains[1].speed)>1)yielded=true
  assert(trains.filter(t=>Math.abs(t.approach(nodes[0]))<t.half).length<=1)
}
assert(yielded)
console.log('Railway stops, turnaround, parallel tracks, branch, diamond and export OK')
