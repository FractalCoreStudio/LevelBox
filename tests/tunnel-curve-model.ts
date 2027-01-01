import {strict as assert} from 'node:assert'
import {generate, initial, dist, N, type Route, type Item} from '../src/model'
import {build} from '../src/geometry'
import {readProject} from '../src/files'
import {unrealScene} from '../src/unreal'
import {conflicts, initKnots, split, resample, cubic} from '../src/planning'
import {portalSnap, tunnelIssue, cuts, boreFloor} from '../src/tunnels'

for (const kind of ['road','rail'] as const) {
  const m=generate({...initial, land:'flat', town:false, density:0, size:1000})
  const heights=Array.from({length:(N+1)**2},(_,i)=>{
    const x=(i%(N+1))*1000/N-500
    return 12+x*.02+42*Math.max(0,1-Math.abs(x)/110)
  })
  m.heights=heights
  delete m.ground
  m.objects=[]
  const a:Route={kind,id:'a',w:11,points:[{x:-240,z:0},{x:-120,z:0}]}
  const b:Route={kind,id:'b',w:11,points:[{x:120,z:0},{x:240,z:0}]}
  if(kind==='rail')a.tracks=b.tracks=2
  const t:Route={kind:'tunnel',id:'t',interior:kind,w:18,points:[],boreTracks:2}
  m.routes=[a,b,t]
  assert(!portalSnap(m,{x:-120,z:1},kind==='rail'?'road':'rail',12))
  assert(!portalSnap(m,{x:-180,z:0},kind,12))
  assert(!portalSnap(m,{x:-120,z:1},kind,12,undefined,()=>false))
  a.base='bridge'
  assert(!portalSnap(m,{x:-120,z:1},kind,12))
  delete a.base
  const start=portalSnap(m,{x:-119,z:2},kind,12)!
  const finish=portalSnap(m,{x:120,z:5},kind,12)!
  assert.deepEqual(start,a.points[1])
  assert.deepEqual(finish,b.points[0])
  assert.notEqual(start,a.points[1])
  initKnots(t,[{...start,outgoing:{x:50,z:0}},{x:0,z:30},{...finish,incoming:{x:-50,z:0}}],true)
  assert.equal(tunnelIssue(m,t),'')
  const quarter=cubic(t.knots!,0,.25,true)
  split(t,0)
  resample(t)
  assert(dist(quarter,cubic(t.knots!,0,.5,true))<1e-6)
  const house:Item={kind:'house',x:0,z:30,w:9,d:8,h:10,style:0,angle:0}
  assert.equal(conflicts(house,t,m),false)
  assert.equal(conflicts({...house,x:-120,z:0},t,m),true)
  const world=build(m)
  const line=world.tracks.get(t)!
  assert.equal(line[0].y,world.tracks.get(a)!.at(-1)!.y)
  assert.equal(line.at(-1)!.y,world.tracks.get(b)![0].y)
  assert(Math.abs(line[0].angle)<.05 && Math.abs(line.at(-1)!.angle)<.05)
  assert(line.every(p=>Number.isFinite(p.y)))
  const apex=line.reduce((p,q)=>p.z>q.z?p:q)
  assert(Math.abs(boreFloor(world.tracks,apex.x,apex.z,apex.y,apex.ground)!-apex.y)<.2)
  const scene=unrealScene(m,world)
  const exported=scene.Routes.find(q=>q.RouteId==='t')!
  assert.equal(exported.Interior,kind)
  assert.equal(exported.Points.length,line.length)
  assert(Math.max(...exported.Points.map(p=>p.Y))>=2999)
  assert.deepEqual(exported.Points[0],scene.Routes[0].Points.at(-1))
  assert.deepEqual(exported.Points.at(-1),scene.Routes[1].Points[0])
  const saved=readProject(JSON.stringify(m)).routes[2]
  resample(saved)
  assert.deepEqual(saved.points,t.points)
  const closed=cuts(m).length
  t.openCuts=true
  assert(cuts(m).length>closed)
}
console.log('Tunnel curves: endpoint filters, split, grade, cover, floor, openings, save and Unreal samples passed')
