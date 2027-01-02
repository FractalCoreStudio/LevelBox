import assert from 'node:assert/strict'
import { type Mesh } from 'three'
import { boundsOf, generate, height, initial, STEP, surfacePatches } from '../src/model'
import { drawBeach } from '../src/beach'
import { coastalMesh } from '../src/coastal-mesh'
import { applyLandscape } from '../src/landscape'
import { build } from '../src/geometry'
import { unrealScene } from '../src/unreal'
import { readProject } from '../src/files'

function coast(size:number,tiles=false){
  const m=generate({...initial,land:'flat',water:0,town:false,density:0,size})
  if(tiles)m.tiles={left:1,right:0,top:0,bottom:0,plots:[[-1,0],[0,0]]}
  const {nx,north,nz}=boundsOf(m),unit=size/1000
  m.objects=[];m.routes=[];m.ground=undefined;m.landDelta=[]
  const z=STEP*.47,x=tiles?-500:0
  m.heights=Array.from({length:(nx+1)*(nz+1)},(_,k)=>
    Math.max(-28,Math.min(25,(north+Math.floor(k/(nx+1))*STEP-z)*.85)))
  const original=m.heights.slice()
  m.shapes=[drawBeach([{x:x-44,z},{x:x+44,z}],{width:4/unit,shelf:6/unit,drop:3/unit})]
  applyLandscape(m)
  return {m,x,z,unit,original}
}
const mesh=(w:ReturnType<typeof build>,name:string)=>w.root.getObjectByName(name) as Mesh
for(const size of [500,1000,2000,4000]){
  const {m,x,z,unit,original}=coast(size)
  const before=JSON.stringify(m),world=build(m)
  assert.equal(JSON.stringify(m),before,'mesh build must not modify the source')
  assert(!surfacePatches.has(m))
  assert(surfacePatches.has(world.graded))
  const dry=height(world.graded,x,z+2/unit)*unit,wet=height(world.graded,x,z-3/unit)*unit
  assert(Math.abs(dry-.28)<.04,`${size} m: dry ${dry}`)
  assert(Math.abs(wet+1.5)<.05,`${size} m: wet ${wet}`)
  assert.equal(height(world.graded,x+150,z),height(m,x+150,z))
  const pos=mesh(world,'terrain').geometry.attributes.position
  console.log(size,'m:',pos.count/3,'triangles, profile',dry,wet)
  assert(pos.count/3<90000)
  if(size===4000){
    const loaded=readProject(before),reloaded=build(loaded)
    assert.deepEqual(mesh(reloaded,'terrain').geometry.attributes.position.array,pos.array)
    const scene=unrealScene(m,world)
    for(const layer of ['terrain','water']){
      const position=mesh(world,layer).geometry.attributes.position
      const packed=Buffer.from(scene.Surfaces.find(s=>s.Layer===layer)!.Buffer,'base64')
      assert.equal(packed.length,position.count*16)
      for(let i=0;i<position.count;i++){
        assert.equal(packed.readFloatLE(i*16),Math.fround(position.getX(i)*400))
        assert.equal(packed.readFloatLE(i*16+4),Math.fround(position.getZ(i)*400))
        assert.equal(packed.readFloatLE(i*16+8),Math.fround(position.getY(i)*400))
      }
    }
  }
  m.shapes=[];applyLandscape(m)
  assert(m.heights.every((h,i)=>Math.abs(h-original[i])<1e-8))
}

// Every interior edge, including the coarse/fine transition, must have two
// incident faces. Check all refined triangle centroids against the walking
// height lookup. Both tile owners must use the same normals along the seam.
{
  const {m,x,z}=coast(4000,true),world=build(m)
  const {position:p,normal:n}=mesh(world,'terrain').geometry.attributes
  const edges=new Map<string,number>(),seam=new Map<number,string>()
  const key=(i:number)=>[p.getX(i),p.getY(i),p.getZ(i)].join(',')
  for(let i=0;i<p.count;i+=3){
    const cx=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,cz=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3
    if(Math.abs(cx-x)>100||Math.abs(cz-z)>50||p.getY(i)<-40)continue
    const cy=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3
    assert(Math.abs(height(world.graded,cx,cz)-cy)<.00015,'mesh and walking surface diverge')
    for(let k=i;k<i+3;k++){
      const l=k===i+2?i:k+1
      if(Math.abs(p.getX(k)-x)>85||Math.abs(p.getZ(k)-z)>33)continue
      if(Math.abs(p.getX(l)-x)>85||Math.abs(p.getZ(l)-z)>33)continue
      const edge=[key(k),key(l)].sort().join('/')
      edges.set(edge,(edges.get(edge)??0)+1)
      if(p.getX(k)===x){
        const value=[p.getY(k),n.getX(k),n.getY(k),n.getZ(k)].join(',')
        assert.equal(seam.get(p.getZ(k))??value,value)
        seam.set(p.getZ(k),value)
      }
    }
  }
  assert(seam.size>20)
  for(const [edge,count] of edges)assert.equal(count,2,'open edge '+edge)
  console.log('Shared tile seam:',seam.size,'vertices;',edges.size,'paired edges')
}

// Both curves affect the same point although only the narrow curve passes
// close enough to trigger refinement of that cell.
{
  const {m}=coast(1000)
  m.heights.fill(-10);m.landDelta=[]
  const narrow=drawBeach([{x:-30,z:0},{x:30,z:0}],{width:1.5,shelf:1.5,drop:3})
  const wide=drawBeach([{x:-30,z:15},{x:30,z:15}],{width:25,shelf:25,drop:5})
  m.shapes=[narrow,wide];applyLandscape(m)
  assert(Math.abs(height(build(m).graded,0,.8)+2.84)<.04)
  m.shapes=[wide,narrow];applyLandscape(m)
  assert(Math.abs(height(build(m).graded,0,.8)+1.6)<.04)
}

// The exposed perimeter follows the profile at the outside bounds and where
// a missing tile would otherwise own the height lookup.
{
  const {m,z}=coast(1000)
  m.tiles={left:0,right:1,top:0,bottom:1,plots:[[0,0],[0,1],[1,1]]}
  const {nx,nz}=boundsOf(m)
  m.heights=Array((nx+1)*(nz+1)).fill(-10);m.landDelta=[]
  const profile={width:1.5,shelf:1.5,drop:3}
  m.shapes=[drawBeach([{x:-500,z},{x:-450,z}],profile),drawBeach([{x:450,z},{x:500,z}],profile)]
  applyLandscape(m)
  const world=build(m),p=mesh(world,'terrain').geometry.attributes.position
  for(const x of [-500,500]){
    const edgeHeight=height(world.graded,x,z)
    assert(edgeHeight>-.65,`exposed edge at ${x}: ${edgeHeight}`)
    let matching=0
    for(let i=0;i<p.count;i++)if(p.getX(i)===x&&Math.abs(z-p.getZ(i))<1&&p.getY(i)>-2){
      assert(Math.abs(height(world.graded,x,p.getZ(i))-p.getY(i))<.00002)
      matching++
    }
    assert(matching>4,'the perimeter must contain fine profile vertices')
  }
}

// A long narrow coast can keep its minimum grid when the scene has room. A
// nine-tile water surface that already exceeds the limit adds no fine faces.
for(const tileCount of [5,9]){
  const {m}=coast(4000),z=0
  const extent=(tileCount-1)/2
  m.tiles={left:extent,right:extent,top:0,bottom:0}
  const {min,max,nx,nz}=boundsOf(m)
  m.heights=Array((nx+1)*(nz+1)).fill(tileCount===5?10:-10);m.landDelta=[]
  m.shapes=[drawBeach([{x:min,z},{x:max,z}],{width:1,shelf:1.5,drop:.75})]
  applyLandscape(m)
  const graded={...m,heights:m.heights.slice()}
  let vertex=m.heights.length
  const mesh=coastalMesh(m,graded,()=>vertex++,()=>{})
  if(tileCount===5){
    assert(mesh)
    assert(surfacePatches.get(graded)!.size>3000)
  }else{
    assert.equal(mesh,undefined)
    assert.equal(vertex,m.heights.length)
  }
}
