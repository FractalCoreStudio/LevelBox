import assert from 'node:assert/strict'
import {generate,initial,dist,edgeWidth,type Route,type Item} from '../src/model'
import {roadProfile,atDistance,shift,analyzeNetwork,type Track} from '../src/network'
import {lines,Shuttle} from '../src/transit'

const m=generate({...initial,land:'flat',town:false,density:0,size:1000})
m.heights.fill(10)
const halt=(r:Route,t:Track,at:number,label:string,side:number):Item=>{
  const {x,z}=shift(atDistance(t,at),side*(edgeWidth(r,side)+4))
  return {kind:'stop',attached:r.id,x,z,label,w:14,d:5,h:4,angle:0,style:0}
}

// Wide road with footpaths and parking. Both platforms are over 32 units
// from the centreline. Use sub-sample positions and both travel directions.
for(const traffic of ['left','right'] as const){
  const r:Route={id:'bend',kind:'road',lanes:8,traffic,w:48,left:'both',right:'both',parking:'both',
    points:Array.from({length:31},(_,i)=>({x:220*Math.sin(i/24),z:220*(1-Math.cos(i/24))}))}
  const t=roadProfile(m,r)
  const marks=[{at:50.678,side:1,label:'Start'},{at:221.512,side:-1,label:'End'}]
  m.routes=[r]
  m.objects=marks.map(o=>halt(r,t,o.at,o.label,o.side))
  const [bus]=lines(m,new Map([[r,t]]),[])
  assert.equal(bus.visits.length,2)
  for(const {at,stop,curb} of bus.visits){
    const mark=marks.find(q=>q.label===stop.name)!
    assert(mark&&stop.explicit,'wide roadside stop retained')
    const p=atDistance(t,mark.at),v=atDistance(bus.track,at)
    assert(dist(shift(p,mark.side*(edgeWidth(r,mark.side)-.6)),curb)<.05,'kerb projection')
    assert(dist(shift(p,mark.side*21),v)<.05,'vehicle on adjacent lane')
    assert(Math.cos(v.angle-p.angle)*mark.side*(traffic==='left'?-1:1)>.999,'tangent heading at stop')
  }
}

const a:Route={id:'road',kind:'road',lanes:2,w:16,points:[{x:-140,z:0},{x:140,z:0}]}
const wide:Route={...a,id:'wide',lanes:8,w:48}
m.routes=[wide]
m.objects=[]
const [generated]=lines(m,new Map([[wide,roadProfile(m,wide)]]),[])
assert(generated.track.every(p=>Math.abs(p.x)<140),'turnaround stays on the road')
assert(!m.objects.length,'temporary stops never modify the project')
const b:Route={...a,id:'overpass',startHeight:9,endHeight:9,points:[{x:0,z:-140},{x:0,z:140}]}
const rail:Route={id:'rail',kind:'rail',w:5.5,points:[{x:0,z:-35},{x:0,z:35}]}
const t=roadProfile(m,a),u=roadProfile(m,b)
m.routes=[a,b]
m.objects=[halt(a,t,40,'A',1),halt(a,t,240,'B',-1),halt(b,u,40,'C',1),halt(b,u,240,'D',-1)]
const tracks=new Map([[a,t],[b,u]])
const buses=lines(m,tracks,analyzeNetwork(tracks,1).junctions).filter(l=>!l.taxi)
assert.deepEqual(buses.map(bus=>bus.visits.map(v=>v.stop.name).sort()),[['A','B'],['C','D']])

// A nearby barrier can only hold a bus that actually traverses that crossing.
m.routes=[a,rail]
m.objects=m.objects.slice(0,2)
const flat=new Map([[a,t],[rail,roadProfile(m,rail)]])
const junctions=analyzeNetwork(flat,1).junctions
const [line]=lines(m,flat,junctions)
const shuttle=new Shuttle(line,1),other=new Shuttle(line,1)
assert.equal(line.gates.length,2)
assert.equal(junctions[0].kind,'crossing')
const nearby=[{...junctions[0],z:4,links:[{route:b,at:140}]}]
for(let i=0;i<60*23;i++){
  shuttle.tick(1/60,junctions)
  other.tick(1/60,nearby)
}
assert(shuttle.pose.x < -junctions[0].radius-7,'bus clears lowered barrier')
assert(shuttle.speed<.01)
assert(other.pose.x>0,'unconnected crossing ignored')
for(let i=0;i<60*10;i++)shuttle.tick(1/60,[])
assert(shuttle.pose.x>0,'bus continues after gate opens')
console.log('OK: curved stops, wide roads, left/right traffic, grade separation and crossing barriers')
