import assert from 'node:assert/strict'
import * as T from 'three'
import { generate, initial, rand } from '../src/model'
import { build } from '../src/geometry'
import { Driver } from '../src/flow'
import { Motion } from '../src/motion'
import { StreetFleet } from '../src/street-fleet'
import { surfaceBelow } from '../src/walk-surface'
import { View } from '../src/view'

function reference(objects: T.Object3D[], x: number, z: number, from: number) {
  const ray = new T.Raycaster(new T.Vector3(x,from,z), new T.Vector3(0,-1,0))
  const hits = ray.intersectObjects(objects.filter(o => o.visible && ['road','harbor','paths','rail'].includes(o.name)),false)
  return hits[0]?.point.y ?? -100
}
function platform(y:number) {
  const geo=new T.PlaneGeometry(48,48).rotateX(-Math.PI/2).translate(0,y,0).toNonIndexed()
  const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}))
  mesh.name='road'
  return mesh
}
const low=platform(1), high=platform(8)
assert.equal(surfaceBelow([platform(-140)],0,0,9),-140)
assert.equal(surfaceBelow([low,high],0,0,9),8)
assert.equal(surfaceBelow([low,high],0,0,7),1)
high.visible=false
assert.equal(surfaceBelow([low,high],0,0,9),1)
high.visible=true
high.geometry.translate(100,0,0)
assert.equal(surfaceBelow([low,high],0,0,9),1)
assert.equal(surfaceBelow([low,high],100,0,9),8)
high.position.y=3; high.updateMatrixWorld()
assert.equal(surfaceBelow([low,high],100,0,12),11)
assert.equal(surfaceBelow([low,high],24,-12,8),reference([low,high],24,-12,8))

// Layer masks, front/back culling and very large triangles must behave like Three.
const floating=platform(4)
floating.layers.set(4)
assert.equal(surfaceBelow([floating],0,0,9),-100)
floating.layers.enable(0)
floating.geometry.scale(30,1,30)
for(const side of [T.FrontSide,T.BackSide,T.DoubleSide]){
  floating.material.side=side
  assert.equal(surfaceBelow([floating],264,-84,9),reference([floating],264,-84,9))
}
const indexedPlane=new T.Mesh(new T.PlaneGeometry(24,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial())
indexedPlane.name='paths'
assert.equal(surfaceBelow([indexedPlane],3,6,9),reference([indexedPlane],3,6,9))

const project=generate({...initial, land:'coast',density:0,seed:28471})
// Exercise the real orthographic camera in a docked, offset viewport.
// Both 2D and 3D should redraw guides once and preserve the cursor target.
const canvas={clientWidth:1270,clientHeight:808,getBoundingClientRect:()=>({left:123,top:82})}
const oldDocument=Object.getOwnPropertyDescriptor(globalThis,'document')
try {
  Object.defineProperty(globalThis,'document',{configurable:true,value:{querySelector:()=>({offsetWidth:274})}})
  for(const plan of [true,false]){
    let redraws=0
    const view=Object.assign(Object.create(View.prototype),{
      camera:new T.OrthographicCamera(-1,1,1,-1,.1,6000),project,plan,canvas,zoom:1,
      tilt:.67,azimuth:.5,focus:new T.Vector3(),drawGuides(){redraws++},updateHUD(){},draw(){}
    }) as View
    view.position()
    const point=new T.Vector3(111,0,-88)
    for(const factor of [2,.9,1.3]){
      const before=point.clone().project(view.camera)
      const rect=canvas.getBoundingClientRect()
      redraws=0
      view.magnify(factor,rect.left+(1+before.x)*canvas.clientWidth/2,rect.top+(1-before.y)*canvas.clientHeight/2)
      const after=point.clone().project(view.camera)
      assert(Math.hypot(after.x-before.x,after.y-before.y)<1e-8)
      assert.equal(redraws,1)
    }
  }
} finally {
  if(oldDocument)Object.defineProperty(globalThis,'document',oldDocument)
  else Reflect.deleteProperty(globalThis,'document')
}
const world=build(project)
world.root.updateMatrixWorld()
const objects=world.root.children, rnd=rand(771)
const samples:[number,number,number][]=[]
const tracks=[...world.tracks.values()].filter(t=>t.length>1)
for(let i=0;i<96;i++){
  const t=tracks[i%tracks.length],p=t[Math.floor(t.length*rnd())]
  samples.push([p.x+rnd()*14-7,p.z+rnd()*14-7,i%3===0?2000:p.y+1.7])
}
const t0=performance.now()
surfaceBelow(objects,...samples[0])
const cold=performance.now()-t0
const timed=(fn:typeof reference)=>{
  const t=performance.now(), results=samples.map(p=>fn(objects,...p))
  return {ms:performance.now()-t,results}
}
const baseline=timed(reference)
const indexed=timed(surfaceBelow)
assert.deepEqual(indexed.results,baseline.results)
assert(indexed.results.filter(y=>y!==-100).length>20)
console.log('96 ground picks in ms (full raycasts / indexed / one-time setup):',
  baseline.ms.toFixed(2),indexed.ms.toFixed(2),cold.toFixed(2))

const fleet=new StreetFleet()
fleet.setup(world.tracks,world.junctions,1)
const drivers:{driver:Driver;scale:number}[]=[]
for(const [r,t] of world.tracks){
  if(r.kind!=='road'||t.length<2)continue
  const n=Math.max(2,r.lanes??2,t.at(-1)!.length/124*Math.max(1,(r.lanes??2)/2))
  for(let i=0;i<n;i++)drivers.push({driver:new Driver(r,world.tracks,world.junctions,drivers.length+1,i),scale:Math.min(1,r.w/((r.lanes??2)*2.1))})
}
const camera=new T.OrthographicCamera(-800,800,800,-800,.1,3000)
camera.position.set(0,1000,0);camera.lookAt(0,0,0)
const batches=fleet.root.children as T.InstancedMesh[]
const visible=()=>batches.reduce((n,b)=>n+b.count,0)
for(const dt of [.01,.1,.04]){
  fleet.tick(dt,[])
  fleet.prepare(camera)
  assert.equal(visible(),drivers.length)
  assert.equal(batches.length,4)
  drivers.forEach(({driver,scale},i)=>{
    const p=driver.tick(dt)
    const expected=new T.Group()
    expected.scale.setScalar(scale)
    expected.position.set(p.x,p.y+.04,p.z)
    expected.rotation.y=-p.angle
    expected.updateMatrix()
    const actual=new T.Matrix4()
    batches[i%4].getMatrixAt(Math.floor(i/4),actual)
    expected.matrix.elements.forEach((v,j)=>assert(Math.abs(actual.elements[j]-v)<.0001))
  })
}
console.log('Traffic mesh submissions (all visible)',drivers.length,'->',batches.length)
camera.zoom=20; camera.updateProjectionMatrix(); fleet.prepare(camera)
assert(visible()<drivers.length)
camera.zoom=1; camera.updateProjectionMatrix(); fleet.prepare(camera)
assert.equal(visible(),drivers.length)
// The normal simulation uses Motion and may wait for a free spawn.
fleet.setup(world.tracks,world.junctions,1)
const motion=new Motion(1)
const samplesMs:number[]=[]
for(let frame=0;frame<180;frame++){
  const t0=performance.now()
  motion.clear()
  fleet.reserve(motion)
  motion.prepare(world.junctions,1/60)
  fleet.tick(1/60,[],[],motion)
  fleet.prepare(camera)
  if(frame>=60)samplesMs.push(performance.now()-t0)
  assert(visible()>0 && visible()<=drivers.length)
}
samplesMs.sort((a,b)=>a-b)
console.log('120 frames of vehicle CPU updates incl. collision and instance prep, ms per frame p50 / p95:',
  samplesMs[60].toFixed(3),samplesMs[113].toFixed(3))
fleet.reset()
assert.equal(batches.length,0)
console.log('Ground hit parity, decks, visibility, culling, transforms and cleanup OK')
