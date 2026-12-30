import assert from 'node:assert/strict'
import {generate,initial,type Route,type Item,dist} from '../src/model'
import {build} from '../src/geometry'
import {lines,Shuttle,sailing} from '../src/transit'
import {atDistance} from '../src/network'
import {readProject} from '../src/files'
import {amenity} from '../src/hubs'
const m=generate({...initial,land:'flat',town:false,density:0,size:1000})
m.heights.fill(10)
const r:Route={id:'a',kind:'road',lanes:2,w:16,points:[{x:-160,z:0},{x:160,z:0}],left:'foot',right:'both'}
const q:Route={id:'b',kind:'road',lanes:2,w:16,points:[{x:0,z:0},{x:0,z:150}]}
const foot:Route={kind:'foot',id:'f',w:3,points:[{x:40,z:13},{x:40,z:86}],railings:'both'}
m.routes=[r,q,foot]
const stop=(x:number,z:number,attached:string,label:string):Item=>({kind:'stop',attached,x,z,w:10,d:4,h:4,angle:0,style:0,id:"stop"+attached,label})
m.objects=[stop(-110,15,'a','West'),stop(12,120,'b','Süd')]
const world=build(m)
const circuits=lines(m,world.tracks,world.junctions)
assert.equal(circuits.length,2)
const bus=circuits.find(q=>!q.taxi)!
assert.deepEqual(bus.visits.map(q=>q.stop.name).sort(),['Süd','West'])
const shuttle=new Shuttle(bus,1)
let prev=shuttle.pose,count=0
shuttle.requested=true
for(let i=0;i<60*200;i++){
  const index=shuttle.index
  shuttle.tick(1/60,[])
  assert(dist(prev,shuttle.pose)<.23,'continuous motion')
  prev=shuttle.pose
  if(shuttle.index!==index){
    count++
    assert(!shuttle.requested)
    assert.equal(shuttle.wait,count===1?10:6)
    assert.equal(shuttle.speed,0)
  }
}
assert(count>=4)
assert.equal(readProject(JSON.stringify(m)).routes[2].railings,'both')
m.objects=[]
const tunnel:Route={kind:'tunnel',id:'tun',interior:'road',w:16,points:[{x:90,z:60},{x:90,z:210}]}
const ramp:Route={kind:'road',id:'ramp',approach:'tun',w:14,points:[{x:90,z:60},{x:90,z:0}]}
r.startHeight=6;r.endHeight=6
m.routes=[r,tunnel,ramp]
const w=build(m),rampTrack=w.tracks.get(ramp)!
const surface=w.junctions.find(j=>j.links.some(l=>l.route===ramp))!
assert(surface)
assert(Math.abs(surface.y-rampTrack.at(-1)!.y)<.001)
assert(Math.abs(rampTrack[0].y-w.tracks.get(tunnel)![0].y)<.001)
assert.equal(sailing(m).length,0)
m.heights.fill(-12)
assert(sailing(m).length)
console.log('OK: bus and taxi, two roads, stops, boarding time, continuous return, railings roundtrip, portal elevations and water')
import {routeCycle} from '../src/trails'
import {initKnots,footprint} from '../src/planning'
m.heights.fill(10)
m.routes=[]
const home:Item={id:'house',kind:'house',x:0,z:0,w:24,d:20,angle:0,h:8,style:0}
m.objects=[home]
const bike:Route={id:'cycle',kind:'bike',points:[],w:4}
const anchors=[{x:-60,z:0},{x:60,z:0}]
initKnots(bike,anchors,false)
assert(routeCycle(m,bike,anchors))
assert(bike.knots!.length>2)
assert(!bike.points.some(p=>footprint(home,p,2)))
assert.deepEqual(bike.knots![0],anchors[0])
assert.deepEqual(bike.knots!.at(-1),anchors[1])
console.log('OK: bicycle detour around house, editable anchors')
import {alignPlatforms,syncHubs,stationFit} from '../src/hubs'
import {roadProfile} from '../src/network'
const bend:Route={id:'bend',kind:'rail',w:11,tracks:2,points:[],left:'foot'}
initKnots(bend,[{x:-145,z:10},{x:0,z:-5},{x:145,z:10}],true)
m.objects=[]
m.routes=[bend]
const site=stationFit(m,bend,roadProfile(m,bend),{x:0,z:10},52,12,1,[])
assert(site)
const hall:Item={...site,id:'main',kind:'station',style:.4,h:7,d:12}
m.objects=[hall]
const before=JSON.stringify(bend.points)
alignPlatforms(m,[])
assert.notEqual(JSON.stringify(bend.points),before)
assert.equal(syncHubs(m),'')
assert(hall.opposite)
const saved=readProject(JSON.stringify(m))
const rendered=build(saved)
const floors=[...rendered.stations.values()][0]
assert.equal(floors.length,2)
assert(floors.every(q=>q.hall))
const repeat=JSON.stringify(bend.points)
alignPlatforms(m,[])
assert.equal(JSON.stringify(bend.points),repeat,'no creep after a second alignment')
console.log('OK: curved station, arrival and opposite halls, save/reload and stable rebuild')
