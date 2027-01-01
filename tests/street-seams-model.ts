import assert from 'node:assert/strict'
import {lindenhafen} from './lindenhafen.mjs'
import {Color,type Mesh} from 'three'
import {readProject} from '../src/files'
import {build} from '../src/geometry'
import {corners,streetRims,streetSeams} from '../src/edges'
import {dist,generate,initial,type Point,type Route} from '../src/model'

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
assert.equal(paths.filter(c=>c.kind==='bike').length,8)
for(const c of paths){
  if(c.kind==='bike')assert(paths.some(p=>p.kind==='foot'&&p.inner===c.outer),'shared edge')
  for(let i=1;i<c.points.length;i++){
    const a=c.inner[i-1],b=c.inner[i],p=c.outer[i-1],q=c.outer[i]
    // At a taper one triangle can have zero area, but neither may be inverted.
    assert(areas(a,b,q)>=-1e-6&&areas(q,p,a)>=-1e-6,'folded sidewalk or cycle lane')
    assert(dist(a,b)>0&&dist(p,q)>0)
  }
}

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
console.log('Lindenhafen elbows, 20 path corners, 7 crossings and solid/double line clipping OK')
