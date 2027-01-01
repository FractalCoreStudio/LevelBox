import assert from 'node:assert/strict'
import {generate,initial,dist,type Route,type Item,type BusLine} from '../src/model'
import {roadProfile,atDistance,analyzeNetwork} from '../src/network'
import {lines,Shuttle} from '../src/transit'

const m=generate({...initial,land:'flat',town:false,density:0,size:1000})
m.heights.fill(10)
const east:Route={id:'east',kind:'road',lanes:2,w:16,points:[{x:-200,z:0},{x:200,z:0}]}
const north:Route={...east,id:'north',points:[{x:0,z:-160},{x:0,z:160}]}
const island:Route={...east,id:'island',points:[{x:-100,z:250},{x:100,z:250}]}
const halt=(id:string,x:number,z:number,attached='east'):Item=>({
  id,label:'Halt '+id,kind:'stop',attached,x,z,w:14,d:5,h:4,angle:0,style:0,dwell:5
})
m.routes=[east,north,island]
m.objects=[
  halt('A',-155,12),halt('B',145,-12),halt('C',-75,12),
  halt('D',12,-115,'north'),halt('X',0,12),halt('I',0,262,'island'),
  {...halt('T',75,12),taxi:true}
]
const plan:BusLine={id:'L1',name:'Markt',stops:['A','B','C']}
const tracks=new Map(m.routes.map(r=>[r,roadProfile(m,r)]))
const {junctions}=analyzeNetwork(tracks,1)
assert.equal(junctions.length,1)
const route=(busLines:BusLine[])=>lines({...m,busLines},tracks,junctions)
const before=JSON.stringify(m)
const circuits=route([plan])
assert.equal(JSON.stringify(m),before,'transit projection never modifies the project')
const [bus]=circuits.filter(l=>!l.taxi)
assert(circuits.some(l=>l.taxi),'custom buses coexist with taxis')
assert.equal(bus.id,plan.id)
assert.equal(bus.name,plan.name)
assert.deepEqual(bus.visits.map(v=>v.stop.id),['A','B','C','B'],'skip C until it is scheduled')
assert.deepEqual(bus.visits.map(v=>v.returning),[false,false,true,true])
assert(bus.visits.every(v=>v.doorSide===1))
assert(bus.visits.every(v=>!bus.zones.some(s=>s.lo<=v.at&&v.at<=s.hi)))
assert.equal(bus.zones.length,4)
for(const stops of [['A','I'],['A','T'],['A','X'],['A','unknown'],['A','A'],['A']]){
  assert(!route([{...plan,stops}]).some(l=>!l.taxi),'invalid or unreachable stop '+stops.join(','))
}
assert(!route([{...plan,enabled:false}]).some(l=>!l.taxi),'disabled line stays disabled')
assert(route([]).some(l=>!l.taxi),'removing all plans restores automatic buses')
const second={id:'L2',name:'Nord',stops:['D','A']}
const more=route([plan,second]).filter(l=>!l.taxi)
assert.equal(more.length,2)
assert.deepEqual(more[1].visits.map(v=>v.stop.id),second.stops)
assert.equal(more[1].zones.length,2,'junction turn on both trips')

// Doors only open at scheduled stops. Board, sit, stand and alight across
// a complete door cycle, and test the optional direct ride preview.
const s=new Shuttle(bus,1)
assert(!s.sit())
assert(s.canBoard&&s.board())
assert(s.sit()&&s.seated)
assert(s.sit(false)&&!s.seated)
assert(s.sit())
s.tick(4.7,[])
assert(s.door>0&&s.door<1&&!s.canBoard&&!s.alight())
s.tick(.3,[])
assert.equal(s.door,0)
assert(!s.board())
assert(!s.alight())
s.requested=true
let trips=0
for(let i=0;i<60*200&&trips<4;i++){
  const old=s.index,prev=s.pose
  s.tick(1/60,[])
  if(s.speed>0)assert.equal(s.door,0)
  assert(dist(prev,s.pose)<.23,'no position jumps between route legs')
  if(s.inJunction)assert(s.speed>0&&!s.canBoard)
  if(s.index===old)continue
  trips++
  assert.equal(s.wait,trips===1?9:5)
  assert.equal(s.door,0)
  assert(!s.canBoard)
  s.tick(.25,[])
  assert(s.door>0&&s.door<1&&!s.canBoard)
  s.tick(.5,[])
  assert(s.canBoard)
  if(trips===1){
    assert(s.alight()&&!s.seated)
    assert(!s.alight())
  }
}
assert.equal(trips,4)
assert.equal(s.current.stop.id,'A')
s.tick(6,[])
s.tick(.1,[])
assert(!s.board()&&s.board(true))
assert(s.sit())
s.leave()
assert(!s.seated&&!s.sit())

// Simulate tailbacks at both the near and far edge. The traffic detector
// checks only the advertised sight distance; the bus must still stop short.
for(const size of [500,1000,2000,4000]){
  const unit=1000/size
  const project={...m,settings:{...m.settings,size},busLines:[plan]}
  const [line]=lines(project,tracks,junctions)
  const zone=line.zones[0]
  for(const stopAt of [zone.lo+1,zone.hi-.01]){
    const vehicle=new Shuttle(line,unit)
    for(let i=0;i<20*(25+80/unit);i++){
      const gap=stopAt-vehicle.at
      vehicle.tick(.05,[],gap<=vehicle.clearance?gap:Infinity)
      assert(!vehicle.inJunction,'blocked exit on map '+size)
    }
    assert(Math.abs(vehicle.at-zone.lo)<unit,'queue stops at entry')
    assert(vehicle.speed<.01&&!vehicle.canBoard&&!vehicle.door)
    for(let i=0;i<20*(8+20/unit);i++){
      vehicle.tick(.05,[])
      if(vehicle.inJunction)assert(vehicle.speed>0)
    }
    assert(vehicle.at>zone.hi,'can depart when clear')
  }
  for(const v of line.visits){
    const min=junctions[0].radius+unit*5.2
    assert(dist(atDistance(line.track,v.at),junctions[0])>min&&dist(v.curb,junctions[0])>min)
  }
}

// A nearby same-level junction can overlap a short road without a link.
// The high bridge above the same location must remain independent.
const near={...junctions[0],x:-155,z:4,links:[{route:north,at:12}]}
assert(!lines({...m,busLines:[plan]},tracks,[near]).some(l=>!l.taxi))
assert(lines({...m,busLines:[plan]},tracks,[{...near,y:near.y+8}]).some(l=>!l.taxi))
east.traffic='left'
assert(route([plan])[0].visits.every(v=>v.doorSide===-1))
console.log('OK: ordered bus lines, automatic return, doors, seating, queue protection and map scales')
