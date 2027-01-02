import {lindenhafen} from './lindenhafen.mjs'
import {hull,type Pose} from '../src/motion'
import assert from 'node:assert/strict'
import {readProject} from '../src/files'
import {build} from '../src/geometry'
import {StreetFleet} from '../src/street-fleet'
import {Mobility} from '../src/mobility'
import type {View} from '../src/view'
import {dist} from '../src/model'
import {parkingPoint} from '../src/connections'

const project=readProject(lindenhafen),world=build(project)
const streetFleet=new StreetFleet()
streetFleet.setup(world.tracks,world.junctions,1,world.graded,world.access.frontages)
const mobility=new Mobility({world,project,streetFleet,hidden:new Set()} as unknown as View)
const traffic=streetFleet.parking!
assert.equal(traffic.sites.length,2)
const shop=traffic.sites.find(s=>s.lot.kind==='konbini')!
const stops=mobility.services.flatMap(s=>s.shuttle.line.visits.filter(v=>v.stop.id===shop.lot.id))
assert(stops.length>0,'store must remain reachable by public transport')
for(const v of stops)assert(dist(shop.lip,v.curb)>11,'vehicle and sign must clear the driveway')
const states=new Map<string,string[]>()
let bag=false,waited=0,reverseStart=-1
const obstruction={}
const previous=new Map<{position?:Pose},Pose>()
for(let i=0;i<1200;i++){
  mobility.tick(.05,[])
  if(reverseStart<0&&[...traffic.visits.values()].some(v=>v.stage==='reverse'&&v.site.lot.kind==='parking'))reverseStart=i
  const blocked=reverseStart>=0&&i-reverseStart<200
  for(const [car,v] of traffic.visits){
    if(blocked&&v.site.lot.kind==='parking'){
      mobility.motion.put(hull(obstruction,v.exit.at(-1)!,2.25,.98))
      assert.equal(v.stage,'reverse','occupied lane must prevent merging')
    }
    previous.set(car,car.position!)
  }
  streetFleet.tick(.05,[],mobility.services,mobility.motion)
  for(const [car,p] of previous){
    const q=car.position!
    assert(dist(p,q)<=.18,'no teleport at handoff')
    assert(Math.cos(p.angle-q.angle)>.96,'no 180 degree flip after reversing')
  }
  for(const [car,v] of traffic.visits){
    const id=v.site.lot.kind
    if(!states.has(id))states.set(id,[])
    const route=states.get(id)!
    if(route.at(-1)!==v.stage)route.push(v.stage)
    if(v.stage==='park')assert(dist(car.position!,parkingPoint(v.site.lot,v.slot.u,v.slot.v))<.01)
    if(v.stage==='return'&&v.passenger&&mobility['bags']?.count===1)bag=true
    if(id==='parking'&&blocked&&previous.get(car)===car.position)waited++
  }
  previous.clear()
  if(traffic.departures>=2&&traffic.purchases)break
}
assert.deepEqual(states.get('parking'),['enter','park','reverse','merge'])
assert.deepEqual(states.get('konbini'),['enter','park','walk','shopping','return','reverse','merge'])
assert(waited>50,'must wait for a gap')
assert(bag)
assert.equal(traffic.departures,2)
assert.equal(traffic.purchases,1)
assert.equal(traffic.visits.size,0)
streetFleet.reset()
assert.equal(streetFleet.parking,undefined)
console.log('Lindenhafen parking, blocked merge, Konbini shopper, return with bag and both departures OK')
