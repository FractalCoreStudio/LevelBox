import assert from 'node:assert/strict'
import {lindenhafen} from './lindenhafen.mjs'
import {Color,type Mesh} from 'three'
import {readProject} from '../src/files'
import {build} from '../src/geometry'
import {corners,streetRims,streetSeams} from '../src/edges'
import {dist,generate,initial,type Point,type Route} from '../src/model'
import {sidewalkRuns} from '../src/sidewalks'

// Use the shipped geometry. The three road ends that protrude into a bend
// are intentional features of the fixture and must not be edited away.
const map=readProject(lindenhafen)
const original=JSON.stringify(map.routes)
const world=build(map)
assert.equal(JSON.stringify(map.routes),original)
const seams=streetSeams(world.tracks,world.junctions)
const bends=seams.filter(j=>j.continuation&&j.links.every(l=>l.route.kind==='road'))
assert.equal(bends.length,3)
const areas=(p:Point,q:Point,r:Point)=>(q.z-p.z)*(r.x-p.x)-(r.z-p.z)*(q.x-p.x)
for(const bend of bends){
  const rims=streetRims(world.tracks,bend)
  assert.equal(rims.length,2,'inner and outer elbow')
  const left=rims[0].asphalt,right=rims[1].asphalt.slice().reverse()
  for(let i=1;i<left.length;i++){
    assert(areas(left[i-1],right[i-1],right[i])>0)
    assert(areas(right[i],left[i],left[i-1])>0)
  }
}
const paths=corners(world.tracks,seams)
assert.equal(paths.filter(c=>c.kind==='foot').length,12)
assert.equal(paths.filter(c=>c.kind==='bike').length,7)
assert.equal(paths.filter(c=>c.kind==='verge').length,2)
for(const c of paths){
  if((c.kind==='bike'&&!c.crossing)||c.kind==='verge')
    assert(paths.some(p=>p.kind==='foot'&&p.inner===c.outer),'shared edge')
  for(let i=1;i<c.points.length;i++){
    const a=c.inner[i-1],b=c.inner[i],p=c.outer[i-1],q=c.outer[i]
    // At a taper one triangle can have zero area, but neither may be inverted.
    assert(areas(a,b,q)>=-1e-6&&areas(q,p,a)>=-1e-6,'folded sidewalk or cycle lane')
    assert(dist(a,b)>0&&dist(p,q)>0)
  }
}

const crossing=bends.find(j=>j.x===-235&&j.z===32)!
const crossingCorners=corners(world.tracks,[crossing])
const cycle=crossingCorners.find(c=>c.crossing)!
assert.deepEqual(crossingCorners.filter(c=>c.kind==='bike'),[cycle])
for(let i=0;i<cycle.points.length;i++)
  assert(Math.abs(dist(cycle.inner[i],cycle.outer[i])-3)<1e-6,'full crossing width')
const verges=crossingCorners.filter(c=>c.kind==='verge')
for(const end of [0,-1])
  assert(verges.some(v=>[0,-1].some(k=>
    dist(v.inner.at(k)!,cycle.inner.at(end)!)<1e-6&&dist(v.outer.at(k)!,cycle.outer.at(end)!)<1e-6||
    dist(v.inner.at(k)!,cycle.outer.at(end)!)<1e-6&&dist(v.outer.at(k)!,cycle.inner.at(end)!)<1e-6
  )),'crossing meets both edges of the approach lane')
assert(sidewalkRuns(world.tracks,world.junctions).some(run=>run.bike&&
  cycle.points.every(p=>run.track.some(q=>dist(p,q)<1e-6))
),'cycling route follows the crossing')
const sameSide=corners(world.tracks,[bends.find(j=>j.x===-235&&j.z===119)!]).filter(c=>c.kind==='bike')
assert.equal(sameSide.length,1)
assert(!sameSide[0].crossing)
for(const end of [0,-1])assert(Math.abs(dist(sameSide[0].inner.at(end)!,sameSide[0].outer.at(end)!)-3)<1e-6)

const cycleMesh=world.root.getObjectByName('paths') as Mesh
const cycleAttributes=cycleMesh.geometry.attributes
const rgb=new Color()
function painted(p:Point,ink:number){
  for(let i=0;i<cycleAttributes.position.count;i+=3){
    if(rgb.fromBufferAttribute(cycleAttributes.color,i).getHex()!==ink)continue
    const vertex=(k:number)=>({x:cycleAttributes.position.getX(i+k),z:cycleAttributes.position.getZ(i+k)})
    const a=vertex(0),b=vertex(1),c=vertex(2)
    if(Math.abs(areas(a,b,c))<1e-6)continue
    const parts=[areas(a,b,p),areas(b,c,p),areas(c,a,p)]
    if(parts.every(v=>v>=-1e-4)||parts.every(v=>v<=1e-4))return true
  }
  return false
}
for(const p of cycle.points)assert(painted(p,0xa55547),'uninterrupted red crossing surface')
const midpoint=(a:Point,b:Point)=>({x:(a.x+b.x)/2,z:(a.z+b.z)/2})
const left=midpoint(cycle.inner[4],cycle.inner[5]),right=midpoint(cycle.outer[4],cycle.outer[5])
for(const u of [.12,.88])
  assert(painted({x:left.x+(right.x-left.x)*u,z:left.z+(right.z-left.z)*u},0xffedde),'marked crossing edges')

// Check actual coloured road triangles. No stripe may overlap an active
// pedestrian crossing, including when a dash straddles the arm boundary.
function checkPaint(w:ReturnType<typeof build>,expected:number){
  const spans=w.access.spans.filter(s=>s.crossing)
  assert.equal(spans.length,expected)
  const mesh=w.root.getObjectByName('road') as Mesh
  const {color,position}=mesh.geometry.attributes
  let stripes=0,zebra=0
  const tint=new Color()
  for(let i=0;i<position.count;i+=3){
    const ink=tint.fromBufferAttribute(color,i).getHex()
    if(ink===0xeeeede)zebra++
    if(ink!==0xf4f1d8&&ink!==0xeeba60)continue
    stripes++
    for(const {a,b} of spans){
      const length=dist(a,b),ux=(b.x-a.x)/length,uz=(b.z-a.z)/length
      let lo=Infinity,hi=-Infinity,minU=Infinity,maxU=-Infinity
      for(let k=i;k<i+3;k++){
        const x=position.getX(k)-a.x,z=position.getZ(k)-a.z
        const u=x*ux+z*uz,d=x*uz-z*ux
        lo=Math.min(lo,d);hi=Math.max(hi,d)
        minU=Math.min(minU,u);maxU=Math.max(maxU,u)
      }
      if(maxU<0||minU>length)continue
      assert(lo>=1.55||hi<=-1.55,'stripe drawn across zebra')
    }
  }
  assert(stripes>0)
  assert(expected?zebra>=expected*8:zebra===0)
}
checkPaint(world,7)
const flat=generate({...initial,land:'flat',town:false,density:0})
flat.heights.fill(12)
const through:Route={kind:'road',w:14,lanes:2,left:'foot',right:'both',line:'double',points:[{x:-90,z:0},{x:90,z:0}]}
const branch:Route={...through,line:'solid',points:[{x:0,z:0},{x:0,z:90}]}
flat.routes=[through,branch]
checkPaint(build(flat),3)
through.crosswalk=branch.crosswalk=false
checkPaint(build(flat),0)
console.log('Lindenhafen elbows, cycle crossing and curves, 7 zebras and solid/double line clipping OK')
