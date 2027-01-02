import assert from 'node:assert/strict'
import { edgeWidth, dist, generate, initial, type Route, type Point } from '../src/model'
import { analyzeNetwork, roadProfile } from '../src/network'
import { initKnots, attach } from '../src/planning'
import { build } from '../src/geometry'
import { candidates, SnapChoice } from '../src/snapping'

const map=generate({...initial,land:'flat',size:1000,town:false,density:0})
map.heights.fill(12)
map.objects=[]
const road=(id:string,z:number):Route=>({id,kind:'road',w:10,points:[{x:-90,z},{x:90,z}]})
const line=road('main',0), parallel=road('parallel',10)
const p={x:11,z:4}
function query(routes:Route[],at:Point=p) {
  map.routes=routes
  const tracks=new Map(routes.map(r=>[r,roadProfile(map,r)]))
  const {junctions}=analyzeNetwork(tracks,map.settings.size/1000)
  return {map,tracks,junctions,p:at,zoom:1,kind:'road',visible:(_r:Route)=>true}
}
const pair=query([parallel,line])
const before=JSON.stringify(map)
const choice=new SnapChoice()
assert.equal(choice.update(candidates(pair),p,1)?.point.z,0)
assert.equal(choice.cycle()?.point.z,10)
const shifted={x:12,z:4.2}
assert.equal(choice.update(candidates({...pair,p:shifted}),shifted,1)?.point.z,10)
assert.equal(choice.update(candidates(pair),p,1)?.point.z,10)
choice.reset()
assert.equal(choice.update(candidates(pair),p,1)?.point.z,0)
assert.equal(candidates({...pair,zoom:4}).length,0)
assert.equal(candidates({...pair,skip:line})[0].point.z,10)
assert.equal(candidates({...pair,visible:r=>r!==line})[0].point.z,10)
assert.equal(candidates({...pair,kind:'rail'}).length,0)
assert.equal(candidates({...pair,grid:true,p:{x:14,z:4}}).at(-1)?.kind,'grid')
assert.equal(candidates({...pair,p:{x:-87,z:0}})[0].kind,'end')
assert.equal(candidates({...pair,p:{x:-77,z:0}})[0].kind,'axis')
const byEndpoint={x:-87,z:0}, closer={x:-89,z:0}
const endpointChoice=new SnapChoice()
endpointChoice.update(candidates({...pair,p:byEndpoint}),byEndpoint,1)
assert.equal(endpointChoice.cycle()?.key,'main:axis')
const kept=candidates({...pair,p:closer,keep:endpointChoice.pinnedKey(closer,1)})
assert.equal(endpointChoice.update(kept,closer,1)?.key,'main:axis','Keep a Tab choice as it nears an equivalent endpoint')
assert.equal(JSON.stringify(map),before,'Hover and Tab must not mutate project data')

const bridge:Route={...line,id:'bridge',base:'bridge',startHeight:9,endHeight:9}
const deck=query([bridge])
assert.match(candidates(deck)[0].blocked!,/Höhe/)
assert.match(candidates({...deck,kind:'foot'})[0].blocked!,/Brücke/)
const blockedWithGrid=candidates({...deck,grid:true,p:{x:10,z:0}})
assert.match(blockedWithGrid[0].blocked!,/Höhe/)
assert.equal(blockedWithGrid[1].kind,'grid')
const gridChoice=new SnapChoice()
const raw={x:10.1,z:.2}
gridChoice.update(blockedWithGrid,raw,1)
assert.deepEqual(gridChoice.placement,raw)
assert.equal(gridChoice.cycle()?.kind,'grid')
assert.deepEqual(gridChoice.placement,blockedWithGrid[1].point)
gridChoice.cycle()
assert.deepEqual(gridChoice.placement,raw)
assert.equal(candidates({...deck,p:{x:90,z:0},lift:9})[0].blocked,undefined)
const project=(v:Point,y:number)=>({x:v.x,z:v.z*.4-y*2})
const screenPoint=project({x:90,z:0},deck.tracks.get(bridge)!.at(-1)!.y)
const atHeight=(y:number)=>({x:screenPoint.x,z:(screenPoint.z+y*2)/.4})
const projected={...deck,p:atHeight(12),lift:9,screen:{p:screenPoint,project,atHeight}}
assert.equal(candidates({...projected,screen:undefined}).length,0)
assert.equal(candidates(projected)[0].kind,'end','An elevated endpoint snaps at its visible position')
assert.equal(candidates(query([bridge,parallel]))[0].point.z,10)
const edgeQuery={...query([line],{x:12,z:7}),kind:'foot'}
assert.match(candidates({...edgeQuery,manualStairs:true})[0].blocked!,/Manuelle Treppe/)
assert.equal(candidates({...edgeQuery,endpoint:false}).length,0)
const stairs:Route={...line,id:'stairs',kind:'foot',stairs:'manual',lift:8}
const stairsQuery=query([stairs],{x:90,z:0})
const stairsWorld=build(map)
const stairsEnd={...stairsQuery,kind:'foot',tracks:stairsWorld.tracks,paths:stairsWorld.paths}
assert.match(candidates(stairsEnd)[0].blocked!,/Höhe/)
assert.equal(candidates({...stairsEnd,manualStairs:true,lift:8})[0].blocked,undefined)
const portal:Route={...line,kind:'tunnel',interior:'rail'}
assert.equal(candidates(query([portal],{x:-89,z:1})).length,0)
assert.equal(candidates({...query([portal],{x:-89,z:1}),kind:'rail'})[0].kind,'portal')
assert.equal(candidates({...query([portal],{x:-89,z:1}),kind:'rail',endpoint:false}).length,0)
assert.equal(candidates({...query([portal]),kind:'rail'}).length,0)
const crossing:Route={...road('crossing',0),points:[{x:0,z:-60},{x:0,z:60}]}
assert.equal(candidates(query([line,crossing],{x:1,z:1}))[0].kind,'node')
const branchChoice=new SnapChoice()
const branchPoint={x:0,z:0}
const branchQuery={...query([line,crossing],branchPoint),branch:true}
assert.equal(branchChoice.update(candidates(branchQuery),branchPoint,1)?.route,line)
assert.equal(branchChoice.cycle()?.route,crossing)
const offset:Route={...crossing,id:'offset',points:[{x:.4,z:-60},{x:.4,z:60}]}
const merged=query([line,crossing,offset],branchPoint)
assert.equal(merged.junctions.length,1)
const visibleNode=candidates({...merged,visible:r=>r===offset})[0]
assert.equal(visibleNode.kind,'node')
assert(Math.abs(visibleNode.point.x-.4)<.001,'A merged junction must snap to the visible route centerline')

for (const size of [500,1000,2000,4000]) {
  map.settings.size=size
  const curve=road('curve',0)
  initKnots(curve,[curve.points[0],{x:0,z:12},curve.points[1]],true)
  const target=candidates(query([curve],{x:8,z:14}))[0]
  assert.equal(target.kind,'axis')
  const branch=road('T',0)
  initKnots(branch,[{x:8,z:70},target.point],true)
  const joined=query([curve,branch])
  assert(joined.junctions.some(n=>dist(n,target.point)<.001&&n.links.length===2),'Missing real T-junction')
  for (const kind of ['foot','bike'] as const) {
    const from={x:-12,z:65}
    const edge=candidates({...query([line],{x:-12,z:6}),kind,from})[0]
    assert.equal(edge.point.z,edgeWidth(line,1)+.7)
    assert.equal(edge.blocked,undefined)
    const path:Route={kind,w:3,points:[from,edge.point]}
    map.routes.push(path)
    const world=build(map)
    const end=world.paths.get(path)!.at(-1)!
    assert(dist(end,edge.point)<.001)
    assert(Math.abs(end.y-edge.y!)<.001,'Path must join the actual curb height')
    const follow=candidates({...query([line,path],{x:-12,z:65}),tracks:world.tracks,paths:world.paths,kind})
    assert.equal(follow[0].kind,'end')
    assert.equal(follow[0].y,world.paths.get(path)![0].y)
  }
}
for (const overpass of [true,false]) {
  const host=road('host',0), branch=road('side',0)
  branch.points=[{x:0,z:0},{x:0,z:65}]
  if(overpass)Object.assign(host,{base:'bridge',startHeight:9,endHeight:9})
  const previous=query([host,branch]).junctions
  const original=structuredClone(host)
  host.points.forEach(v=>v.z-=10)
  attach(map,host,original,0,previous)
  assert.equal(branch.points[0].z,overpass?0:-10,'Move only joined roads')
}
console.log('Snap choices, curved junctions, bridges, tunnel portals and curb heights passed')
