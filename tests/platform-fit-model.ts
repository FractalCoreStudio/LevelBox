import assert from 'node:assert/strict'
import {generate,initial,height,type Route,type Item} from '../src/model'
import {alignPlatforms,stationFit,syncHubs} from '../src/hubs'
import {railDimensions} from '../src/railway'
import {initKnots,fraction} from '../src/planning'
import {roadProfile,atDistance} from '../src/network'
import {build,stationFloor} from '../src/geometry'

const m=generate({...initial,land:'flat',town:false,density:0,size:1000})
m.heights=m.heights.map((_,i)=>10+.024*((i%181)-90)*1000/180)
const rail=(id:string,z:number,n:number):Route=>{
  const r:Route={id,kind:'rail',w:5.5*n,tracks:n,points:[]}
  initKnots(r,[{x:-160,z:z+11},{x:0,z},{x:160,z:z+11}],true)
  return r
}
const main=rail('main',0,2),link=rail('link',-58,1)
m.routes=[main,link]
const site=stationFit(m,main,roadProfile(m,main),{x:0,z:13},50,12,1)!
assert(site&&site.w===50)
const hall:Item={...site,id:'hub',kind:'station',style:0,h:8,d:12,lines:['link']}
m.objects=[hall]
const before=JSON.stringify(link.points)
alignPlatforms(m,[])
assert.notEqual(before,JSON.stringify(link.points))
assert.equal(syncHubs(m),'')
const stable=JSON.stringify(m.routes)
alignPlatforms(m,[])
assert.equal(JSON.stringify(m.routes),stable)
const world=build(m)
const ends=world.stations.get(hall)!
assert.equal(ends.length,3)
assert(ends[1].hall&&ends[1].exit)
for(const [i,t] of ends.entries()){
  const r=i===2?link:main
  const profile=world.tracks.get(r)!
  const mid=atDistance(profile,fraction(r,t)*profile.at(-1)!.length)
  for(const p of profile.filter(q=>Math.abs(q.length-mid.length)<t.w*.5)){
    assert(Math.abs(p.y-mid.y)<1e-5,'flat track through platform')
    assert(Math.abs(p.z-mid.z)<.05,'straight track through platform')
  }
  const edge=Math.abs(t.z-mid.z)-t.d/2-t.apron-(r.w-r.w/r.tracks!)/2
  assert(Math.abs(edge-railDimensions(r,1).carWidth/2-.16)<.02,'correct boarding clearance')
  const lead=t.hall?t.d*.2:0
  const center={x:t.x-lead*Math.sin(t.angle),z:t.z+lead*Math.cos(t.angle)}
  assert.equal(stationFloor(world.stations,center,t.bottom),t.bottom)
  assert(height(world.graded,center.x,center.z)>t.bottom+t.headroom)
}
const middle={x:hall.x,z:0}
assert.equal(stationFloor(world.stations,middle,ends[0].bottom),ends[0].bottom)
assert.equal(stationFloor(world.stations,middle,ends[0].floor),undefined)
console.log('OK: curved linked tracks, slope correction, platform clearance, hall exits and accessible underpass')
