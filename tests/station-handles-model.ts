import assert from 'node:assert/strict'
import {readProject} from '../src/files'
import {build} from '../src/geometry'
import {beginPlatformResize,platformEnd,stationFit,syncHubs} from '../src/hubs'
import {dist,generate,initial,type Item,type Route} from '../src/model'
import {analyzeNetwork,roadProfile,type Junction} from '../src/network'
import {unrealScene} from '../src/unreal'

const m=generate({...initial,land:'flat',town:false,density:0,size:1000})
m.heights.fill(10)
const rail:Route={id:'main',kind:'rail',w:9,tracks:1,points:[{x:-135,z:0},{x:75,z:0}]}
m.routes=[rail]
const track=roadProfile(m,rail)
const makeStation=(side:number):Item=>({
  ...stationFit(m,rail,track,{x:0,z:0},40,12,side)!, kind:'station', id:'hub', label:'Testbahnhof',
  d:12,h:8,style:0,dwell:11,
})
const station=makeStation(-1)
m.objects=[station]
const before=JSON.stringify(m)
const right=beginPlatformResize(m,station,1)
const left=beginPlatformResize(m,station,-1)
const close=(actual:number,expected:number,precision=1e-6)=>assert(Math.abs(actual-expected)<precision,`${actual} ≈ ${expected}`)
const fixed=(end:-1|1,site:Item,base=station)=>close(dist(platformEnd(site,end),platformEnd(base,end)),0)

const extended=right(24).site
assert.equal(extended.w,64)
close(extended.x,12)
fixed(-1,extended)
const shortened=left(-16).site
assert.equal(shortened.w,24)
close(shortened.x,8)
fixed(1,shortened)
assert.equal(JSON.stringify(m),before,'preview leaves the project untouched')

const reversed=makeStation(1)
m.objects=[reversed]
const reversedEnd=beginPlatformResize(m,reversed,1)(20).site
close(reversedEnd.x,-10)
fixed(-1,reversedEnd,reversed)
m.objects=[station]

const trackEnd=right(200)
assert.equal(trackEnd.limit,'track')
close(platformEnd(trackEnd.site,1).x,73)
fixed(-1,trackEnd.site)
const minimum=right(-200)
assert.equal(minimum.limit,'size')
assert.equal(minimum.site.w,12)
fixed(-1,minimum.site)
assert.equal(left(200).site.w,100)
assert.equal(left(200).limit,'size')

const house:Item={...station,id:'house',kind:'house',x:61,w:20,attached:undefined}
m.objects.push(house)
const obstacle=right(37)
assert.equal(obstacle.limit,'blocked')
close(platformEnd(obstacle.site,1).x,50.6,.03)
fixed(-1,obstacle.site)
m.objects.pop()

const crossing:Junction={kind:'switch',x:54,z:0,angle:0,y:11,radius:5,links:[{route:rail,at:189}]}
const switchLimit=beginPlatformResize(m,station,1,[crossing])(37)
assert.equal(switchLimit.limit,'blocked')
close(platformEnd(switchLimit.site,1).x,46,.03)
fixed(-1,switchLimit.site)

const free:Item={...station,attached:undefined,angle:.72,x:-80,z:70,offset:undefined}
m.objects=[free]
const freeEnd=beginPlatformResize(m,free,-1)(14)
assert.equal(freeEnd.site.w,54)
fixed(1,freeEnd.site,free)

m.objects=[station]
Object.assign(station,extended)
station.extra=1
assert.equal(syncHubs(m),'')
const sidingId=m.routes.find(r=>r.yard==='hub')!.id
const junctions=analyzeNetwork(new Map(m.routes.map(r=>[r,roadProfile(m,r)])),1).junctions
const linked=beginPlatformResize(m,station,-1,junctions)(8)
assert.equal(linked.site.w,72)
fixed(1,linked.site)
Object.assign(station,linked.site)
assert.equal(syncHubs(m),'')
assert.equal(m.routes.find(r=>r.yard==='hub')?.id,sidingId)

const saved=readProject(JSON.stringify(m))
const savedStation=saved.objects.find(o=>o.id==='hub')!
assert.equal(savedStation.w,72)
assert.equal(savedStation.attached,'main')
assert.equal(savedStation.dwell,11)
const world=build(saved)
assert.equal(world.stations.get(savedStation)?.[0].w,72)
const exported=unrealScene(saved,world)
assert(exported.Surfaces.some(s=>s.Layer==='station'&&s.OwnerId==='hub'))
const stop=exported.Routes.find(r=>r.RouteId==='main')!.Stations![0]
assert.equal(stop.DwellSeconds,11)
close(stop.DistanceCm,(savedStation.x+135)*100)
console.log('Station end resize, limits, siding, project round-trip and Unreal export OK')
