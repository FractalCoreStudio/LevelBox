import {lindenhafen} from './lindenhafen.mjs'
import assert from 'node:assert/strict'
import {readProject} from '../src/files'
import {build} from '../src/geometry'
import {Motion,hull,phase,overlap} from '../src/motion'
import {Mobility} from '../src/mobility'
import {StreetFleet} from '../src/street-fleet'
import type {View} from '../src/view'
for(const unit of [2,1,.5,.25]){
 const space=new Motion(unit)
 const pose=(x:number,y=0,z=0,angle=0)=>({x:x*unit,y:y*unit,z:z*unit,angle})
 const bar=hull({},pose(0,0,0,Math.PI/2),11*unit,.15*unit,'gate')
 space.put(bar)
 for(const size of [.28,.96,2.25])assert(!space.traverse(space.player,pose(-5),pose(5),unit*size,unit*.31))
 assert(space.traverse(space.player,pose(-5,7),pose(5,7),unit*.28,unit*.28))
 space.clear()
 space.put(hull({},pose(3),2*unit,.9*unit))
 assert(!space.traverse({},pose(-3),pose(3),unit*.3,unit*.3))
 assert(!overlap(hull({},pose(0),unit,unit),hull({},pose(0,6),unit,unit),unit))
 const light=hull({},pose(0,0,0,Math.PI/2),4*unit,.15*unit,'light')
 space.clear();space.put(light)
 assert(!space.traverse({},pose(-5),pose(5),unit,unit,'vehicle'))
 assert(space.traverse({},pose(5,0,0,Math.PI),pose(-5,0,0,Math.PI),unit,unit,'vehicle'))
}
for(let t=0;t<45;t+=.25)assert(!(phase(t,0,2)==='green'&&phase(t,1,2)==='green'))
const project=readProject(lindenhafen),world=build(project)
const shared={...project,busLines:Array.from({length:3},(_,i)=>({id:'bus'+i,name:'Linie '+i,stops:['store','haven']}))}
const together=new Mobility({world,project:shared,hidden:new Set()} as unknown as View)
const active=together.services.filter(s=>!s.shuttle.line.taxi&&s.model.visible)
assert.equal(active.length,2,'two platforms available, the third bus must wait')
const busBody=(i:number)=>hull({},active[i].shuttle.pose,5.09,1.26)
assert(!overlap(busBody(0),busBody(1),1))
const streetFleet=new StreetFleet()
streetFleet.setup(world.tracks,world.junctions,1)
const mobility=new Mobility({world,project,streetFleet,hidden:new Set()} as unknown as View)
const bus=mobility.services.find(s=>!s.shuttle.line.taxi)!.shuttle
const calls=new Set<string>()
let jam=0
for(let i=0;i<3500;i++){
 mobility.tick(.1,[])
 streetFleet.tick(.1,[],mobility.services,mobility.motion)
 if(bus.wait>0){assert(!bus.inJunction);calls.add(bus.current.stop.name)}
 if(!bus.wait&&bus.speed===0)jam++
}
console.log('Lindenhafen', [...calls],jam,'stopped frames out of 3500')
assert(calls.size===4,'A scheduled stop was skipped or gridlocked')
