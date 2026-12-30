import {type Project,type Route,type Point,dist,clamp,height,lerp,boundsOf,edgeWidth,onMap,nearest} from './model'
import {type Track,type Node3,type Junction,atDistance,isBridge,shift} from './network'
import {laneOffset} from './lanes'

type Place={side?:number;name:string;dwell:number;bus:boolean;taxi:boolean;explicit:boolean}
type Vertex={p:Node3; edges:Edge[]; stop?:Place; gate?:Junction}
type Edge={from:Vertex;to:Vertex;r:Route;t:Track;a:number;b:number}
type Visit={at:number; stop:Place; curb:Node3}
type Candidate={p:Node3;r:Route}
export type Circuit={track:Track;visits:Visit[];taxi:boolean;gates:{at:number;j:Junction}[]}

export function lines(m:Project,tracks:Map<Route,Track>,junctions:Junction[]){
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
  const excluded=new Map<Route,{lo:number;hi:number}[]>()
  for(const j of junctions){
    const links=j.links.filter(l=>splits.has(l.route))
    for(const {route,at} of links){
      if(!excluded.has(route))excluded.set(route,[])
      excluded.get(route)!.push({lo:at-j.radius-5,hi:at+j.radius+5})
    }
    if(!links.length||links.length<2&&j.kind!=='crossing')continue
    const first=links[0]
    const node=splits.get(first.route)!.get(first.at)??make(atDistance(tracks.get(first.route)!,first.at))
    if(j.kind==='crossing')node.gate=j
    for(const l of links)splits.get(l.route)!.set(l.at,node)
  }
  // Sweep only this road's junction spans, even on large multi-tile maps.
  const byRoad=new Map<Route,Candidate[]>(),byId=new Map<string,Candidate[]>()
  for(const [r,t] of roads){
    if(r.kind!=='road'||r.approach)continue
    const spans=(excluded.get(r)??[]).sort((a,b)=>a.lo-b.lo)
    let i=0,until=-Infinity
    const local:Candidate[]=[]
    for(const p of t){
      while(i<spans.length&&spans[i].lo<p.length)until=Math.max(until,spans[i++].hi)
      if(p.length<8||t.at(-1)!.length-p.length<8||p.length<until||isBridge(r,p))continue
      local.push({r,p})
    }
    byRoad.set(r,local)
    if(r.id)byId.set(r.id,local)
  }
  const candidates=[...byRoad.values()].flat()
  function place(r:Route,p:Node3,stop:Place){
    const cuts=splits.get(r)!
    const old=[...cuts.values()].find(v=>v.stop&&Math.abs(v.p.length-p.length)<16)
    if(old?.stop){
      if(old.stop.explicit&&!stop.explicit)return
      old.stop.bus ||= stop.bus;old.stop.taxi ||=stop.taxi
      return
    }
    cuts.set(p.length,{...make(p),stop})
  }
  const targets=m.objects.filter(o=>['station','konbini','stop'].includes(o.kind)).sort((a,b)=>Number(b.kind==='stop')-Number(a.kind==='stop'))
  const parents=new Set(targets.filter(o=>o.kind==='stop').map(o=>o.parent))
  for(const o of targets){
    const explicit=o.kind==='stop',taxi=explicit&&!!o.taxi
    if(!explicit&&o.id&&parents.has(o.id))continue
    const choices=explicit&&o.attached?byId.get(o.attached)??[]:candidates
    let best=explicit?o.d/2+12:75,near:Candidate|undefined
    for(const c of choices){
      const {r,p}=c
      let d=dist(o,p)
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
        if(!q||isBridge(r,q)||q.length<8||t.at(-1)!.length-q.length<8)continue
        if(excluded.get(r)?.some(s=>s.lo<Math.max(p.length,q.length)&&s.hi>Math.min(p.length,q.length)))continue
        const b=shift(q,offset),dx=b.x-a.x,dz=b.z-a.z
        const u=clamp(((o.x-a.x)*dx+(o.z-a.z)*dz)/(dx*dx+dz*dz||1))
        const d=Math.hypot(a.x+dx*u-o.x,a.z+dz*u-o.z)
        if(d<best){best=d;near={r,p:atDistance(t,lerp(p.length,q.length,u))}}
      }
    }
    if(near)place(near.r,near.p,{side:Math.sign((o.z-near.p.z)*Math.cos(near.p.angle)-(o.x-near.p.x)*Math.sin(near.p.angle)),name:o.label||(explicit?taxi?'Taxistand':'Haltestelle':o.kind==='station'?'Bahnhof':'Konbini'),bus:!taxi,taxi:taxi||!explicit,explicit,dwell:clamp(o.kind==='stop'?o.dwell??6:6,4,30)})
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
    const local=[...roadsHere].flatMap(r=>byRoad.get(r)??[])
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
      const served=stops.filter(v=>taxi?v.stop!.taxi:v.stop!.bus)
      if(taxi&&served.length<2)for(const v of stops)if(!served.includes(v))served.push(v)
      if(served.length<2)continue
      const line=itinerary(served.slice(0,40),taxi,1000/m.settings.size)
      if(line)circuits.push(line)
    }
    if(circuits.length>=16)return circuits
  }
  return circuits
}

// Dijkstra on the editor's actual junction links. Crossings at different levels
// never create a transfer. Alternate directions use opposite curb lanes.
function itinerary(stops:Vertex[],taxi:boolean,unit:number){
  let current=stops[0]
  const remaining=new Set(stops.slice(1))
  const out:Edge[]=[]
  while(remaining.size){
    const costs=new Map([[current,0]]),previous=new Map<Vertex,Edge>(),open=new Set([current])
    let next:Vertex|undefined
    while(open.size){
      let v=open.values().next().value!
      for(const q of open)if(costs.get(q)!<costs.get(v)!)v=q
      open.delete(v)
      if(remaining.has(v)){next=v;break}
      for(const e of v.edges){
        const d=costs.get(v)!+Math.abs(e.b-e.a)
        if(d>=(costs.get(e.to)??Infinity))continue
        open.add(e.to);costs.set(e.to,d);previous.set(e.to,e)
      }
    }
    if(!next)break
    const path:Edge[]=[]
    for(let v=next;v!==current;){
      const e=previous.get(v)!
      path.unshift(e);v=e.from
    }
    out.push(...path);current=next;remaining.delete(next)
  }
  if(!out.length)return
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
    const stop=e.from.stop
    const arrival=reverse&&stop?.side===-side
    function visit(stop:Place,s:number,travel:number){
      const p=atDistance(e.t,e.a)
      const curb=shift(p,s*(edgeWidth(e.r,s)-.6))
      const point=track.at(-1)!
      visits.push({stop,at:point.length,curb})
      headings.set(point,p.angle+(travel<0?Math.PI:0))
    }
    if(arrival&&stops.includes(e.from)){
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
    if(!arrival&&stop&&stops.includes(e.from)){
      visit(stop.side===-side?{...stop,explicit:false}:stop,side,dir)
    }
    const parts=Math.ceil((end-start)/2)
    for(let j=1;j<=parts;j++)append(lane(lerp(start,end,j/parts)))
  }
  if(track.length<3||visits.length<2)return
  for(let i=0;i<track.length;i++){
    const a=track[i-1]??track.at(-2)!,b=track[i+1]??track[1]
    track[i].angle=headings.get(track[i])??Math.atan2(b.z-a.z,b.x-a.x)
  }
  track.at(-1)!.angle=track[0].angle
  return {track,visits,taxi,gates}
}

export class Shuttle{
  speed=0
  index=0
  at:number
  wait:number
  requested=false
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
  tick(dt:number,blocked:Junction[]){
    if(this.wait>0){this.wait=Math.max(0,this.wait-dt);return}
    const track=this.line.track,len=track.at(-1)!.length
    const gap=(this.next.at-this.at+len)%len
    // Measure along the route. A closed gate on a nearby or stacked road
    // must not stop this vehicle. Leave the crossing clear once inside it.
    let signal=Infinity
    if(blocked.length)for(const {j,at} of this.line.gates){
      if(!blocked.includes(j))continue
      const ahead=(at-this.at+len)%len-j.radius
      if(ahead>0)signal=Math.min(signal,Math.max(0,ahead-2-(this.line.taxi?2.2:5.1)*this.unit))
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
    this.wait=this.line.taxi?3:this.current.stop.dwell+(this.requested?4:0)
    this.requested=false
  }
}

// Find navigable straight reaches in sea or river water with room for the hull.
export function sailing(m:Project){
  const {min,max,north,south}=boundsOf(m)
  const routes:Track[]=[]
  if(!m.heights.some(h=>h<-.9))return routes
  const docks=m.routes.filter(r=>r.kind==='pier'||r.kind==='rail'||r.kind==='road').map(r=>({
    r,x0:Math.min(...r.points.map(p=>p.x))-r.w/2-5,x1:Math.max(...r.points.map(p=>p.x))+r.w/2+5,
    z0:Math.min(...r.points.map(p=>p.z))-r.w/2-5,z1:Math.max(...r.points.map(p=>p.z))+r.w/2+5
  }))
  const step=Math.max(14,(max-min)/80,(south-north)/80)
  for(const vertical of [true,false]){
    let best:Track=[],score=0
    for(let j=(vertical?min:north)+step;j<(vertical?max:south)-step;j+=step){
      let run:Track=[]
      for(let d=(vertical?north:min)+6;d<(vertical?south:max)-6;d+=3){
        const x=vertical?j:d,z=vertical?d:j
        if(!onMap(m,x,z)||height(m,x,z)>-.9||docks.some(d=>x>d.x0&&x<d.x1&&z>d.z0&&z<d.z1&&nearest({x,z},d.r).d<d.r.w/2+5)||[[-3,0],[3,0],[0,-3],[0,3]].some(([a,b])=>height(m,x+a,z+b)>-.35)){
          run=[];continue
        }
        run.push({x,z,ground:-1,y:0,angle:vertical?Math.PI/2:0,length:run.length*3})
        if(run.length>score){best=run;score=run.length}
      }
    }
    if(best.length>25&&!routes.some(r=>r[0].x>=best[0].x-10&&r[0].x<=best.at(-1)!.x+10&&best[0].z>=r[0].z-10&&best[0].z<=r.at(-1)!.z+10))routes.push(best)
  }
  return routes
}
