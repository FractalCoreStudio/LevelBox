import assert from 'node:assert/strict'
import {generate,initial,height,boundsOf,extendWorld,onMap,sculpt,type Route,type Item} from '../src/model'
import {build} from '../src/geometry'
import {unrealScene} from '../src/unreal'
import {amenity,syncHubs,bays} from '../src/hubs'
import {harbor,createHarbor} from '../src/harbor'
import {readProject} from '../src/files'
import {rawHeightmap} from '../src/heightmap'
import {services,platforms} from '../src/railway'
import {initKnots} from '../src/planning'
import {composeRivers} from '../src/rivers'
const m=generate({...initial,land:'flat',town:false,density:0,seed:42,size:1000})
m.heights.fill(10)
const line=(id:string,z:number,kind:'rail'|'road'='rail'):Route=>({kind,id,w:kind==='rail'?5.5:16,points:[{x:-360,z},{x:360,z}],...(kind==='rail'?{tracks:1}:{lanes:2,left:'foot',right:'foot'})})
const station:Item={id:'hb',kind:'station',style:.5,w:60,d:14,h:8,angle:0,x:0,z:13,attached:'east',lines:['west'],extra:2}
m.routes=[line('east',0),line('west',-60),line('ave',80,'road')]
m.objects=[station]
assert.equal(syncHubs(m),'')
assert.equal(syncHubs(m),'')
assert.equal(m.routes.length,5)
assert.equal(platforms(m,m.routes[1])[0].o,station)
assert.equal(station.angle,Math.PI)
for(const type of ['walk','parking','bus'] as const)assert(amenity(m,station,type),type)
const saved=readProject(JSON.stringify(m))
assert.equal(saved.routes.filter(r=>r.yard).length,2)
const world=build(saved)
const p=unrealScene(saved,world)
assert.equal(p.Routes.filter(r=>r.Stations?.length).length,4)
assert.equal(bays(saved,saved.objects[0],world.tracks).length,3)
const trains=services(saved,world.tracks,world.junctions)
assert(trains.length>=2)
for(let i=0;i<500;i++)for(const t of trains){t.tick(.05);assert(Number.isFinite(t.sample().x))}
console.log('Station, 2 lines, 2 sidings, services, amenities, UE packet OK')
const ocean=structuredClone(m)
ocean.routes=[];ocean.objects=[]
ocean.heights=ocean.heights.map((_,i)=>i%181>90?-6:3)
const parts=harbor(ocean,{x:-5,z:0},{x:90,z:0},{pierLength:75,berths:4,breakwater:true})
assert(parts.length>=8)
createHarbor(ocean,parts)
assert.equal(readProject(JSON.stringify(ocean)).routes.length,parts.length)
assert.equal(unrealScene(ocean,build(ocean)).Routes.length,parts.length)
console.log('Harbor OK')
const grid=structuredClone(m)
grid.objects=[];grid.routes=[]
const heights=grid.heights.slice()
extendWorld(grid,'top')
extendWorld(grid,'right')
assert(!onMap(grid,700,-700))
const surface=build(grid).root.children.find(mesh=>mesh.name==='terrain') as any
const vertices=surface.geometry.getAttribute('position')
for(let i=0;i<vertices.count;i+=31)assert(onMap(grid,vertices.getX(i),vertices.getZ(i)))
assert(onMap(grid,0,-700))
for(let j=0;j<=180;j++)for(let i=0;i<=180;i++)assert.equal(grid.heights[(j+180)*361+i],heights[j*181+i])
sculpt(grid,{x:10,z:-800},30,'raise',5,60,34,10)
assert(height(grid,10,-800)>10)
const river:Route={kind:'river',id:'n',w:40,points:[{x:-210,z:-1080},{x:0,z:-700},{x:0,z:-390}]}
initKnots(river,river.points,true)
grid.routes.push(river)
composeRivers(grid)
assert(height(grid,0,-700)<0)
extendWorld(grid,[1,-1])
extendWorld(grid,'bottom')
extendWorld(grid,'left')
assert.equal(boundsOf(grid).count,6)
assert.equal(rawHeightmap(grid).byteLength,3025**2*2)
assert.equal(readProject(JSON.stringify(grid)).tiles?.top,1)
console.log('Tile seams, sparse footprint, terrain, rivers and R16 OK')
