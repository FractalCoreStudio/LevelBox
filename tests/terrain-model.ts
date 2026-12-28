import assert from 'node:assert/strict'
import {generate,initial,height,type Route} from '../src/model'
import {applyLandscape,makeShape,enclosed,refreshRegions,inside} from '../src/landscape'
import {generateTrails,trailBenches} from '../src/trails'
import {build} from '../src/geometry'
import {readProject} from '../src/files'
import {resample} from '../src/planning'
const coast=generate({...initial,density:0})
assert(coast.shapes?.length)
assert(readProject(JSON.stringify(coast)).landDelta?.length)
const m=generate({...initial,land:'flat',water:0,town:false,density:0})
const r=makeShape('ridge',[{x:-90,z:0},{x:90,z:0}],51,60,101)
m.shapes=[r];applyLandscape(m)
const before=height(m,0,0)
for(const v of r.knots!)v.z+=150
resample(r);applyLandscape(m)
assert(height(m,0,0)<before-90)
const corners=[{x:-110,z:-110},{x:110,z:-110},{x:110,z:110},{x:-110,z:110}]
m.routes=corners.map((a,i)=>({id:'s'+i,kind:'road',points:[a,corners[(i+1)%4]],w:10,lamps:true,signals:true}))
const p=enclosed(m,{x:0,z:0},'park',31)!
assert(p&&inside({x:0,z:0},p)&&!enclosed(m,{x:350,z:0},'park',1))
m.shapes.push(p);refreshRegions(m)
assert(m.objects.some(o=>o.zone===p.id))
const prev=structuredClone(m),hole=makeShape('clearing',corners.map(v=>({x:v.x*.55,z:v.z*.55})),12)
m.shapes.push(hole);refreshRegions(m,prev)
assert(!m.objects.some(o=>inside(o,hole)))
const spec={stops:[{x:-90,z:-77},{x:0,z:44},{x:80,z:-43}],seed:251,trail:'hike' as const,w:2,benches:true,branches:2}
const routes=generateTrails(m,spec)
assert(routes.length>1);assert.deepEqual(routes.map(r=>r.knots),generateTrails(m,spec).map(r=>r.knots))
m.routes.push(...routes)
trailBenches(m,routes[0])
assert(m.objects.some(o=>o.zone===routes[0].id))
const w=build(m)
assert(w.lights.length>0)
assert(readProject(JSON.stringify(m)).shapes?.length===3)
console.log('OK zones, peaks, generated coastline, forest subtraction, benches, street fixtures and trail seeds')
