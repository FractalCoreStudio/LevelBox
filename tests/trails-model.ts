import assert from 'node:assert/strict'
import { generate, initial, nearest, type TrailPlan } from '../src/model'
import {resample} from '../src/planning'
import { generateTrails, syncTrails } from '../src/trails'

const m=generate({...initial,land:'flat',town:false,density:0,seed:231})
m.heights.fill(12)
const plan:TrailPlan={seed:912,stops:[{x:-360,z:-90},{x:0,z:100},{x:360,z:-90}],trail:'hike',w:3,branches:3,benches:false}
const routes=generateTrails(m,plan)
assert(routes.length>=1)
const main=routes[0]
assert.deepEqual(main.recipe?.stops,plan.stops)
assert.equal(main.group,routes[1]?.group??main.group)
for(const branch of routes.slice(1)){
  assert.equal(branch.group,main.group)
  assert(nearest(branch.points[0],main).d<12,'branch start should join main path')
  assert(nearest(branch.points.at(-1)!,main).d<12,'branch return should join main path')
}
assert(routes.length>1)
m.routes=routes
const old=structuredClone(m)
main.knots![0].z+=25
main.knots![1].z-=18
resample(main)
syncTrails(m,old)
for(const branch of routes.slice(1)){
 assert(nearest(branch.points[0],main).d<1.5)
 assert(nearest(branch.points.at(-1)!,main).d<1.5)
}
assert.equal(main.recipe!.stops[0].z,main.knots![0].z)
console.log('Trail recipe and generated branch connections OK')
