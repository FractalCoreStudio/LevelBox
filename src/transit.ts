import {type Project,type BusLine,type Route,dist,clamp,lerp,edgeWidth} from './model'
import {type Track,type Node3,type Junction,atDistance,isBridge,shift} from './network'
import {laneOffset} from './lanes'
import type {ParkingMouth} from './connections'

type Place={id?:string;side?:number;name:string;dwell:number;bus:boolean;taxi:boolean;explicit:boolean}
type Vertex={p:Node3; edges:Edge[]; stop?:Place; gate?:Junction}
type Edge={from:Vertex;to:Vertex;r:Route;t:Track;a:number;b:number}
type Visit={at:number; stop:Place; curb:Node3;returning:boolean;doorSide:1|-1}
type Candidate={p:Node3;r:Route}
type Waypoint={v:Vertex;stop:Place}
type Span={lo:number;hi:number}
export type Circuit={
  id?:string;name:string;track:Track;visits:Visit[];taxi:boolean
  gates:{at:number;j:Junction}[]
  zones:Span[]
}

// Project every same-level crossing onto the actual lane, including turn
// curves. Use a spatial index so nearby junctions on a different road are
// covered without comparing every sample with the whole city's network.
function junctionAreas(junctions:Junction[],unit:number){
  const cells=new Map<number,Junction[]>()
  const key=(x:number,z:number)=>Math.floor(x/64)+Math.floor(z/64)*65536
  const margin=Math.max(8,6*unit+2)
  for(const j of junctions){
    if(j.continuation||!j.links.some(l=>l.route.kind==='road'))continue
    const r=j.radius+margin+6
    for(let x=Math.floor((j.x-r)/64);x<=Math.floor((j.x+r)/64);x++)
      for(let z=Math.floor((j.z-r)/64);z<=Math.floor((j.z+r)/64);z++){
        const k=x+z*65536
        if(!cells.has(k))cells.set(k,[])
        cells.get(k)!.push(j)
      }
  }
  const unsafe=(p:Node3)=>cells.get(key(p.x,p.z))?.some(j=>
    Math.abs(j.y-p.y)<2*unit&&dist(j,p)<j.radius+margin)??false
  function zones(track:Track,taxi:boolean){
    const buffer=(taxi?2.6:5.6)*unit+.5
    const spans:Span[]=[]
    for(let i=1;i<track.length;i++){
      const a=track[i-1],b=track[i],length=b.length-a.length
      const near=cells.get(key((a.x+b.x)/2,(a.z+b.z)/2))
      if(!near)continue
      const dx=(b.x-a.x)/length,dz=(b.z-a.z)/length
      for(const j of near){
        const along=(j.x-a.x)*dx+(j.z-a.z)*dz
        const lateral=(j.z-a.z)*dx-(j.x-a.x)*dz
        const radius=j.radius+buffer
        if(Math.abs(lateral)>=radius||Math.abs(j.y-lerp(a.y,b.y,clamp(along/length)))>=2*unit)continue
        const half=Math.sqrt(radius*radius-lateral*lateral)
        const lo=Math.max(0,along-half),hi=Math.min(length,along+half)
        if(hi>lo)spans.push({lo:a.length+lo,hi:a.length+hi})
      }
    }
    const merged:Span[]=[]
    for(const s of spans.sort((a,b)=>a.lo-b.lo)){
      const last=merged.at(-1)
      if(last&&s.lo<=last.hi+.01)last.hi=Math.max(last.hi,s.hi)
      else merged.push(s)
    }
    return merged
  }
  return {unsafe,zones,margin}
}

export function lines(m:Project,tracks:Map<Route,Track>,junctions:Junction[],mouths?:Map<Route,ParkingMouth[]>){
  const unit=1000/m.settings.size,areas=junctionAreas(junctions,unit)
  // Test lines can stop in either direction. Keep their longest vehicle
  // clear of the flared apron, without relocating manually placed stops.
  const acrossDrive=(r:Route,p:Node3)=>mouths?.get(r)?.some(a=>Math.abs(p.length-a.at)<a.half+1+5.6*unit)
  const plans=m.busLines??[]
  const roads=[...tracks].filter(([r,t])=>(r.kind==='road'||r.kind==='tunnel'&&r.interior!=='rail')&&t.length>=2)
  const splits=new Map<Route,Map<number,Vertex>>()
  const make=(p:Node3):Vertex=>({p,edges:[]})
  const ends=new Map<string,Vertex>()
  const key=(p:Node3)=>[p.x,p.z,p.y].map(n=>n.toFixed(2)).join('/')
  for(const [r,t] of roads){
    const cuts=new Map<number,Vertex>()
    for(const p of [t[0],t.at(-1)!]){
      const k=key(p)
      if(!ends.has(k))ends.set(k,make(p))
      cuts.set(p.length,ends.get(k)!)
    }
    splits.set(r,cuts)
  }
  const excluded=new Map<Route,Span[]>()
  for(const j of junctions){
    const links=j.links.filter(l=>splits.has(l.route))
    for(const {route,at} of links){
      if(!excluded.has(route))excluded.set(route,[])
      const radius=j.radius+areas.margin
      excluded.get(route)!.push({lo:at-radius,hi:at+radius})
    }
    if(!links.length||links.length<2&&j.kind!=='crossing')continue
    const first=links[0]
    const node=splits.get(first.route)!.get(first.at)??make(atDistance(tracks.get(first.route)!,first.at))
    if(j.kind==='crossing')node.gate=j
    for(const l of links)splits.get(l.route)!.set(l.at,node)
  }
  // Sweep only this road's junction spans, even on large multi-tile maps.
  const byRoad=new Map<Route,Candidate[]>(),byId=new Map<string,Candidate[]>()
  const unsafe=(r:Route,p:Node3)=>{
    if(areas.unsafe(p))return true
    for(const dir of [-1,1]){
      const side=r.traffic==='left'?-dir:dir
      if(areas.unsafe(shift(p,laneOffset(r,dir,0)))||areas.unsafe(shift(p,side*edgeWidth(r,side))))return true
    }
    return false
  }
  for(const [r,t] of roads){
    if(r.kind!=='road'||r.approach)continue
    const spans=(excluded.get(r)??[]).sort((a,b)=>a.lo-b.lo)
    let i=0,until=-Infinity
    const local:Candidate[]=[]
    for(const p of t){
      while(i<spans.length&&spans[i].lo<p.length)until=Math.max(until,spans[i++].hi)
      if(p.length<areas.margin||t.at(-1)!.length-p.length<areas.margin||p.length<until||isBridge(r,p)||unsafe(r,p))continue
      local.push({r,p})
    }
    byRoad.set(r,local)
    if(r.id)byId.set(r.id,local)
  }
  const candidates=[...byRoad.values()].flat()
  const named=new Map<string,Waypoint>()
  function place(r:Route,p:Node3,stop:Place){
    if(unsafe(r,p))return
    const cuts=splits.get(r)!
    // Keep distinct named platforms addressable even when very close.
    const tolerance=stop.explicit ? .01 : 16
    const old=[...cuts.values()].find(v=>v.stop&&Math.abs(v.p.length-p.length)<tolerance)
    if(old?.stop){
      if(stop.id&&stop.bus)named.set(stop.id,{v:old,stop})
      if(old.stop.explicit&&!stop.explicit&&old.stop.bus)return
      old.stop.bus ||= stop.bus;old.stop.taxi ||=stop.taxi
      return
    }
    const v={...make(p),stop}
    cuts.set(p.length,v)
    if(stop.id&&stop.bus)named.set(stop.id,{v,stop})
  }
  const targets=m.objects.filter(o=>['station','konbini','stop'].includes(o.kind)).sort((a,b)=>Number(b.kind==='stop')-Number(a.kind==='stop'))
  const parents=new Set(targets.filter(o=>o.kind==='stop'&&!o.taxi).map(o=>o.parent))
  for(const o of targets){
    const explicit=o.kind==='stop',taxi=explicit&&!!o.taxi
    if(!explicit&&o.id&&parents.has(o.id))continue
    const choices=explicit&&o.attached?byId.get(o.attached)??[]:candidates
    let best=explicit?o.d/2+12:75,near:Candidate|undefined
    for(const c of choices){
      const {r,p}=c
      if(!explicit&&acrossDrive(r,p))continue
      let d=dist(o,p)
      // Prefer a downstream stop so queues don't form in the turning lane.
      if(o.kind==='konbini'){
        const side=Math.sign((o.z-p.z)*Math.cos(p.angle)-(o.x-p.x)*Math.sin(p.angle))
        const along=(o.x-p.x)*Math.cos(p.angle)+(o.z-p.z)*Math.sin(p.angle)
        if(along*side*(r.traffic==='left'?-1:1)>0)d+=3*unit
      }
      if(explicit){
        const side=Math.sign((o.z-p.z)*Math.cos(p.angle)-(o.x-p.x)*Math.sin(p.angle))||1
        const width=edgeWidth(r,side)+.7
        if(d>width+best)continue
        d=dist(o,shift(p,side*width))
      }
      if(d<best){best=d;near=c}
    }
    // Project the platform onto the offset kerb, not onto the centre of a
    // bend. Never interpolate across a junction, a bridge or a missing span.
    if(explicit&&near){
      const {r,p}=near,t=tracks.get(r)!,i=t.indexOf(p)
      const side=Math.sign((o.z-p.z)*Math.cos(p.angle)-(o.x-p.x)*Math.sin(p.angle))||1
      const offset=side*(edgeWidth(r,side)+.7),a=shift(p,offset)
      for(const q of [t[i-1],t[i+1]]){
        if(!q||isBridge(r,q)||q.length<areas.margin||t.at(-1)!.length-q.length<areas.margin)continue
        if(excluded.get(r)?.some(s=>s.lo<Math.max(p.length,q.length)&&s.hi>Math.min(p.length,q.length)))continue
        const b=shift(q,offset),dx=b.x-a.x,dz=b.z-a.z
        const u=clamp(((o.x-a.x)*dx+(o.z-a.z)*dz)/(dx*dx+dz*dz||1))
        const d=Math.hypot(a.x+dx*u-o.x,a.z+dz*u-o.z)
        if(d<best){best=d;near={r,p:atDistance(t,lerp(p.length,q.length,u))}}
      }
    }
    if(!near)continue
    const {r,p}=near
    if(explicit&&Math.abs((o.x-p.x)*Math.cos(p.angle)+(o.z-p.z)*Math.sin(p.angle))>Math.max(3,o.w/2))continue
    place(r,p,{
      id:o.id,side:Math.sign((o.z-p.z)*Math.cos(p.angle)-(o.x-p.x)*Math.sin(p.angle)),
      name:o.label||(explicit?taxi?'Taxistand':'Haltestelle':o.kind==='station'?'Bahnhof':'Konbini'),
      bus:!taxi,taxi:taxi||!explicit,explicit,dwell:clamp(explicit?o.dwell??6:6,4,30)
    })
    // Keep saved routes working when a station receives its own platform.
    if(explicit&&!taxi&&o.parent&&o.id&&!named.has(o.parent)){
      const platform=named.get(o.id)
      if(platform)named.set(o.parent,platform)
    }
  }
  for(const [r,t] of roads){
    const cuts=[...splits.get(r)!].sort(([a],[b])=>a-b)
    for(let i=1;i<cuts.length;i++){
      const [a,from]=cuts[i-1],[b,to]=cuts[i]
      from.edges.push({from,to,r,t,a,b})
      to.edges.push({from:to,to:from,r,t,a:b,b:a})
    }
  }
  const circuits:Circuit[]=[]
  // A managed line is all-or-nothing. Never substitute a different stop or
  // silently omit an unreachable leg of a saved timetable.
  for(const plan of plans){
    if(plan.enabled===false||plan.stops.length<2||plan.stops.length>40||
      new Set(plan.stops).size!==plan.stops.length||!plan.stops.every(id=>named.has(id)))continue
    const ordered=plan.stops.map(id=>named.get(id)!)
    const line=itinerary(ordered,false,unit,areas,plan.name,plan)
    if(line)circuits.push(line)
    if(circuits.length===8)break
  }
  const seen=new Set<Vertex>()
  for(const cuts of splits.values())for(const start of cuts.values()){
    if(seen.has(start))continue
    const group=new Set([start])
    for(const v of group){
      seen.add(v)
      for(const e of v.edges)group.add(e.to)
    }
    const stops=[...group].filter(v=>v.stop)
    // Provide a test line on a bare road network. Only add stops at dry,
    // straight sections away from junctions, never across disconnected roads.
    const needed=2-stops.filter(s=>s.stop!.bus).length
    const roadsHere=new Set<Route>()
    if(needed>0)for(const v of group)for(const e of v.edges)roadsHere.add(e.r)
    const local=[...roadsHere].flatMap(r=>byRoad.get(r)??[]).filter(({r,p})=>{
      if(p.ground<=0||acrossDrive(r,p))return false
      const half=Math.max(5.5*unit,4),t=tracks.get(r)!
      for(const sign of [-1,1]){
        const q=atDistance(t,p.length+sign*half)
        const drift=(q.z-p.z)*Math.cos(p.angle)-(q.x-p.x)*Math.sin(p.angle)
        if(q.ground<=0||isBridge(r,q)||Math.abs(drift)>.75*unit||Math.abs(q.y-p.y)>half*.12)return false
      }
      return true
    })
    for(let i=0;i<needed;i++){
      let best=32
      let extra:typeof local[number]|undefined
      for(const c of local){
        let score=tracks.get(c.r)!.at(-1)!.length
        if(stops.length){
          score=Infinity
          for(const s of stops){
            score=Math.min(score,dist(s.p,c.p))
            if(score<=best)break
          }
        }
        if(score>best){extra=c;best=score}
      }
      if(!extra)break
      const {r,p}=extra,t=tracks.get(r)!
      const edge=[...group].flatMap(v=>v.edges).find(e=>e.r===r&&e.a<p.length&&e.b>p.length)
      if(!edge)break
      const v=make(p)
      v.stop={bus:true,taxi:true,explicit:false,dwell:6,name:'Linie '+(circuits.length/2+1).toFixed(0)+' · Halt '+(stops.length+1)}
      const {from,to,a,b}=edge
      from.edges=from.edges.filter(e=>e!==edge)
      to.edges=to.edges.filter(e=>!(e.to===from&&e.r===r&&e.b===a))
      for(const [end,at] of [[from,a],[to,b]] as const){
        end.edges.push({r,t,from:end,to:v,a:at,b:p.length})
        v.edges.push({r,t,from:v,to:end,a:p.length,b:at})
      }
      stops.push(v);group.add(v)
    }
    for(const taxi of [false,true]){
      if(!taxi&&plans.length)continue
      const served=stops.filter(v=>taxi?v.stop!.taxi:v.stop!.bus)
      if(taxi&&served.length<2)for(const v of stops)if(!served.includes(v))served.push(v)
      if(served.length<2)continue
      const name=(taxi?'Taxi ':'Linie ')+(circuits.filter(l=>l.taxi===taxi).length+1)
      const line=itinerary(served.slice(0,40).map(v=>({v,stop:v.stop!})),taxi,unit,areas,name)
      if(line)circuits.push(line)
    }
    if(circuits.length>=16)return circuits
  }
  return circuits
}

// Dijkstra over actual editor links. A crossing at a different elevation never
// provides a transfer. The nearest eligible destination is used for auto lines.
function leg(start:Vertex,target:(v:Vertex)=>boolean){
  const cost=new Map([[start,0]]),previous=new Map<Vertex,Edge>()
  const open=[{v:start,d:0}]
  while(open.length){
    const {v,d}=open[0],last=open.pop()!
    if(open.length){
      let i=0
      while(2*i+1<open.length){
        let c=2*i+1
        if(c+1<open.length&&open[c+1].d<open[c].d)c++
        if(last.d<=open[c].d)break
        open[i]=open[c]
        i=c
      }
      open[i]=last
    }
    if(cost.get(v)!<d)continue
    if(target(v)){
      const path:Edge[]=[]
      for(let node=v;node!==start;){
        const edge=previous.get(node)!
        path.push(edge)
        node=edge.from
      }
      return {end:v,path:path.reverse()}
    }
    for(const edge of v.edges){
      const distance=d+Math.abs(edge.b-edge.a)
      if(distance>=(cost.get(edge.to)??Infinity))continue
      cost.set(edge.to,distance)
      previous.set(edge.to,edge)
      let i=open.length
      while(i>0){
        const parent=(i-1)>>1
        if(open[parent].d<=distance)break
        open[i]=open[parent]
        i=parent
      }
      open[i]={v:edge.to,d:distance}
    }
  }
}

function itinerary(stops:Waypoint[],taxi:boolean,unit:number,areas:ReturnType<typeof junctionAreas>,name:string,plan?:BusLine):Circuit|undefined{
  let current=stops[0].v
  const remaining=new Map(stops.slice(1).map(s=>[s.v,s.stop]))
  const out:Edge[]=[],scheduled=new Map([[0,stops[0].stop]])
  for(let i=1;i<stops.length;i++){
    const result=leg(current,plan?v=>v===stops[i].v:v=>remaining.has(v))
    if(!result?.path.length)return
    for(const edge of result.path)out.push(edge)
    current=result.end
    scheduled.set(out.length,plan?stops[i].stop:remaining.get(current)!)
    remaining.delete(current)
  }
  const loop=[...out,...out.slice().reverse().map(e=>({...e,a:e.b,b:e.a,from:e.to,to:e.from}))]
  const track:Track=[],visits:Visit[]=[],gates:Circuit['gates']=[]
  const headings=new Map<Node3,number>()
  function append(p:Node3){
    const prev=track.at(-1)
    if(prev&&dist(p,prev)<.001)return
    track.push({...p,length:prev?prev.length+dist(p,prev):0})
  }
  for(const [i,e] of loop.entries()){
    const dir=Math.sign(e.b-e.a),len=Math.abs(e.b-e.a)
    if(len<.01)continue
    const prior=loop.at(i-1)!
    const reverse=prior.r===e.r&&prior.a===e.b&&prior.b===e.a
    const side=(e.r.traffic==='left'?-1:1)*dir
    // Keep a small lateral separation even on a shared single lane so the
    // turnaround has a finite radius and the vehicle faces along the road.
    const offset=laneOffset(e.r,dir,0)||side*Math.min(1.5,e.r.w*.18)
    const lane=(d:number)=>shift(atDistance(e.t,e.a+dir*d),offset)
    const trim=(other:Edge)=>other.r===e.r?0:Math.min(len*.35,Math.abs(other.a-other.b)*.35,Math.max(e.r.w,other.r.w)*.7)
    const start=trim(prior),end=len-trim(loop[(i+1)%loop.length])
    const b=lane(start)
    const a=track.at(-1)??shift(atDistance(e.t,e.a),-offset)
    // The leg boundary determines service. A stop passed on the way to a
    // requested destination is not served early or twice on the same leg.
    const stop=scheduled.get(Math.min(i,loop.length-i))
    const arrival=reverse&&stop?.side===-side
    function visit(stop:Place,s:number,travel:number){
      const p=atDistance(e.t,e.a)
      const curb=shift(p,s*(edgeWidth(e.r,s)-.6))
      const point=track.at(-1)!
      visits.push({stop,at:point.length,curb,returning:i>=out.length,doorSide:s*travel<0?-1:1})
      headings.set(point,p.angle+(travel<0?Math.PI:0))
    }
    if(arrival){
      append(a)
      visit(stop,-side,-dir)
    }
    if(reverse){
      // Follow the surveyed profile beyond the stop, shortening the arc at
      // a dead end so a wide road's outer lane cannot carry us past its cap.
      const space=dir>0?e.a:e.t.at(-1)!.length-e.a
      const reach=Math.min(Math.abs(offset),Math.max(1,space-(taxi?2.4:5.3)*unit))
      for(let j=0;j<=12;j++){
        const angle=Math.PI*j/12
        const p=atDistance(e.t,e.a-dir*reach*Math.sin(angle))
        append(shift(p,-offset*Math.cos(angle)))
      }
    }else if(start>0){
      // Tangents to the two lanes meet away from the centre of a junction.
      // A cubic also handles straight continuations between different widths.
      const span=dist(a,b)*.4,sign=Math.sign(prior.b-prior.a)
      const c={x:a.x+span*sign*Math.cos(a.angle),z:a.z+span*sign*Math.sin(a.angle)}
      const d={x:b.x-span*dir*Math.cos(b.angle),z:b.z-span*dir*Math.sin(b.angle)}
      for(let j=1;j<10;j++){
        const u=j/10,v=1-u
        const bez=(k:'x'|'z')=>v*v*v*a[k]+3*v*v*u*c[k]+3*v*u*u*d[k]+u*u*u*b[k]
        append({...b,x:bez('x'),z:bez('z'),y:lerp(lerp(a.y,e.from.p.y,u),lerp(e.from.p.y,b.y,u),u)})
      }
    }
    append(b)
    if(e.from.gate)gates.push({at:track.at(-1)!.length,j:e.from.gate})
    if(!arrival&&stop){
      visit(stop.side===-side?{...stop,explicit:false}:stop,side,dir)
    }
    const parts=Math.ceil((end-start)/2)
    for(let j=1;j<=parts;j++)append(lane(lerp(start,end,j/parts)))
  }
  if(track.length<3||visits.length!==2*stops.length-2)return
  for(let i=0;i<track.length;i++){
    const a=track[i-1]??track.at(-2)!,b=track[i+1]??track[1]
    track[i].angle=headings.get(track[i])??Math.atan2(b.z-a.z,b.x-a.x)
  }
  track.at(-1)!.angle=track[0].angle
  const zones=areas.zones(track,taxi)
  if(visits.some(v=>zones.some(z=>v.at>=z.lo&&v.at<=z.hi)))return
  return {id:plan?.id,name,track,visits,taxi,gates,zones}
}

export class Shuttle{
  speed=0
  index=0
  at:number
  wait:number
  requested=false
  private passenger=false
  private sitting=false
  private elapsed=.65
  private speeds:Float32Array
  private segment=0
  constructor(public line:Circuit,public unit:number){
    this.at=this.current.at
    this.wait=line.taxi?3:this.current.stop.dwell
    // Limit lateral acceleration on bends, including the terminal turns.
    // Propagate braking distances backwards once across the loop seam.
    const t=line.track,n=t.length-1
    this.speeds=new Float32Array(n)
    for(let i=0;i<n;i++){
      const a=t[i],b=t[i+1],angle=b.angle-a.angle
      const turn=Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)))
      const radius=(b.length-a.length)/(unit*Math.max(turn,.0001))
      this.speeds[i]=Math.min(line.taxi?13:10,Math.max(1.2,Math.sqrt(2.4*radius)))
    }
    for(let k=2*n-1;k>=0;k--){
      const i=k%n,ds=(t[i+1].length-t[i].length)/unit
      this.speeds[i]=Math.min(this.speeds[i],Math.sqrt(this.speeds[(i+1)%n]**2+4*ds))
    }
  }
  get current(){return this.line.visits[this.index]}
  get next(){return this.line.visits[(this.index+1)%this.line.visits.length]}
  get pose(){return atDistance(this.line.track,this.at)}
  get door(){return this.line.taxi?0:clamp(Math.min(this.elapsed,this.wait)/.65)}
  get canBoard(){return this.wait>0&&this.speed===0&&(this.line.taxi||this.door>=1)}
  get seated(){return this.sitting}
  board(preview=false){
    if(!preview&&!this.canBoard)return false
    this.passenger=true
    this.sitting=this.line.taxi
    if(!preview)this.wait=Math.max(this.wait,1.5)
    return true
  }
  sit(seated=true){
    if(!this.passenger||this.line.taxi&&!seated)return false
    this.sitting=seated
    return true
  }
  alight(){
    if(!this.passenger||!this.canBoard)return false
    this.leave()
    return true
  }
  leave(){
    this.passenger=false
    this.sitting=false
  }
  ahead(distance:number){
    const t=this.line.track,len=t.at(-1)!.length
    return atDistance(t,((this.at+distance)%len+len)%len)
  }
  // First occupied span whose end is beyond the requested chainage.
  private zoneAt(at:number){
    const zones=this.line.zones
    let lo=0,hi=zones.length
    while(lo<hi){
      const mid=(lo+hi)>>1
      if(zones[mid].hi<=at)lo=mid+1
      else hi=mid
    }
    return lo
  }
  get inJunction(){
    const span=this.line.zones[this.zoneAt(this.at)]
    return !!span&&this.at>span.lo
  }
  // The caller should check for traffic through the exit, not merely up
  // to the entry line. Include enough room to brake before a blocked box.
  get clearance(){
    const len=this.line.track.at(-1)!.length,zones=this.line.zones
    const gap=(this.next.at-this.at+len)%len
    let sight=Math.max(16,this.speed*this.speed/4+5)*this.unit
    const first=this.zoneAt(this.at)
    for(let i=first;i<first+zones.length&&sight<gap;i++){
      const zone=zones[i%zones.length],offset=(i>=zones.length?len:0)-this.at
      if(zone.lo+offset>sight)break
      sight=Math.max(sight,zone.hi+offset+2*this.unit)
    }
    return Math.min(gap,sight)
  }
  // clearance is free travel of the centre of this vehicle, in map units.
  tick(dt:number,blocked:Junction[],clearance=Infinity){
    if(this.wait>0){
      this.elapsed+=dt
      this.wait=Math.max(0,this.wait-dt)
      return
    }
    const track=this.line.track,len=track.at(-1)!.length
    const gap=(this.next.at-this.at+len)%len
    // Measure along the route. A closed gate on a nearby or stacked road
    // must not stop this vehicle. Leave the crossing clear once inside it.
    let signal=Math.max(0,clearance)
    if(blocked.length)for(const {j,at} of this.line.gates){
      if(!blocked.includes(j))continue
      const ahead=(at-this.at+len)%len-j.radius
      if(ahead>0)signal=Math.min(signal,Math.max(0,ahead-2-(this.line.taxi?2.2:5.1)*this.unit))
    }
    if(signal<gap){
      const at=(this.at+signal)%len,zone=this.line.zones[this.zoneAt(at)]
      if(zone&&zone.lo<=at){
        const entry=(zone.lo-this.at+len)%len
        // A queue beyond the intersection must not strand the bus in it.
        // Preserve emergency braking if a hazard appears after entry.
        if(entry<=signal+.001)signal=Math.max(0,entry-.25*this.unit)
      }
    }
    if(track[this.segment].length>this.at)this.segment=0
    while(this.segment+1<this.speeds.length&&track[this.segment+1].length<=this.at)this.segment++
    const target=Math.min(this.speeds[this.segment],Math.sqrt(4*Math.min(gap,signal)/this.unit))
    this.speed+=clamp(target-this.speed,-dt*3,dt*1.9)
    const step=this.speed*dt*this.unit
    if(signal<gap&&step>=signal){this.at=(this.at+signal)%len;this.speed=0;return}
    if(step+.01<gap){this.at=(this.at+step)%len;return}
    this.index=(this.index+1)%this.line.visits.length
    this.at=this.current.at;this.speed=0
    this.elapsed=0
    this.wait=this.line.taxi?3:this.current.stop.dwell+(this.requested?4:0)
    this.requested=false
  }
}

export {sailing} from './sailing'
