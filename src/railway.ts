import { type Route, type Item, type Project, type Point, clamp, dist, nearest, edgeWidth, height } from './model'
import { type Track, type Junction, atDistance, shift } from './network'
import { fraction } from './planning'
import {boreRailSpan} from './tunnels'

export const stationName = (o: Item) => o.label?.trim() || 'Bahnhof'
export const railSide = (r: Route, p: Point) => {
  const n = nearest(p,r)
  return (p.z-n.point.z)*Math.cos(n.angle) - (p.x-n.point.x)*Math.sin(n.angle) < 0 ? -1 : 1
}
export function platform(m: Project, r: Route, t: Track, p: Point, w: number, d: number, side = railSide(r,p)) {
  const len = t.at(-1)!.length
  const pad = Math.min(len/2,w/2+2)
  const center = atDistance(t,clamp(fraction(r,p)*len,pad,len-pad))
  const {x,z} = shift(center,side*(edgeWidth(r,side)+d/2+1.5))
  return {x,z,angle:center.angle+(side>0?Math.PI:0),attached:r.id,offset:center.y-height(m,x,z)-.65}
}
export function platformBerth(r: Route, length: number, o: Item) {
  const width = Math.min(o.w * .85, length - 3)
  const pad = width / 2 + 1
  return { width, center: clamp(fraction(r, o) * length, pad, length - pad) }
}
export function platforms(m: Project, r: Route) {
  if (!r.id) return []
  const length = r.points.reduce((sum, p, i) => i ? sum + dist(p, r.points[i - 1]) : sum, 0)
  return m.objects.filter(o=>o.kind==='station' && (o.attached===r.id || o.lines?.includes(r.id!) || (r.yard && r.yard===o.id))).flatMap(o=>{
    let f = fraction(r,o)
    const side = r.yard ? -railSide(r,o) : railSide(r,o)
    if (o.attached!==r.id && length>=11) f = platformBerth(r, length, o).center / length
    const lane = side<0 ? 0 : (r.tracks??1)-1
    const stops=[{o,f,lane}]
    if(o.attached===r.id && o.opposite && (r.tracks??1)>1)
      stops.push({o,f,lane: (r.tracks??1)-1-lane})
    return stops
  }).sort((a,b)=>a.f-b.f)
}

export type RailJoin = {
  at: number; lane: number; host: Route; hostLane: number; run: number
  source: ReturnType<typeof atDistance>; target: ReturnType<typeof atDistance>
}
const carriesRail=(r:Route)=>r.kind==='rail'||(r.kind==='tunnel'&&r.interior==='rail')
export const railCount=(r:Route)=>r.kind==='tunnel'?boreRailSpan(r).count:r.tracks??1
// The route stores the ballast width. Its lane centres stay fixed, even on legacy maps.
// The 1.435 m gauge is the distance between inner faces, not rail centrelines.
export function railDimensions(r:Route,scale:number){
  const pitch=r.kind==='tunnel'?boreRailSpan(r).pitch:r.w/railCount(r)
  const unit=Math.min(1/scale,pitch/1.76)
  return {
    head:.07*unit, offset:(1.435+.07)*.5*unit,
    tieLength:Math.min(2.6/scale,pitch*.94), tieWidth:.26/scale, tieSpacing:.62/scale,
    carWidth:Math.min(3/scale,pitch*.9)
  }
}
// Work on the derived profile only. Junction elevations and portal endpoints
// have already been resolved. Make every boarding edge level and blend the
// approaches back into the existing grades before the next fixed point.
export function levelPlatforms(m:Project,tracks:Map<Route,Track>,nodes:Junction[]){
  for(const [r,t] of tracks){
    if(r.kind!=='rail'||!r.id||t.length<2)continue
    const len=t.at(-1)!.length
    const seen=new Set<Item>()
    const platformsHere=platforms(m,r).flatMap(({o,f})=>{
      if(seen.has(o))return []
      seen.add(o)
      const center=f*len
      const half=(r.id===o.attached?o.w:platformBerth(r,len,o).width)/2+.05
      return [{start:Math.max(0,center-half),end:Math.min(len,center+half),y:atDistance(t,center).y}]
    })
    if(!platformsHere.length)continue
    const limits=nodes.flatMap(node=>node.links.filter(l=>l.route===r)
      .map(l=>({start:l.at-node.radius,end:l.at+node.radius})))
    for(const [i,section] of platformsHere.entries()){
      const {start,end}=section
      let left=platformsHere[i-1]?.end??0,right=platformsHere[i+1]?.start??len
      for(const q of limits){
        if(q.end<=start)left=Math.max(left,q.end)
        if(q.start>=end)right=Math.min(right,q.start)
      }
      if(limits.some(q=>q.start<end&&q.end>start))continue
      // Include the exact limits in the mesh so interpolation cannot lift
      // the last segment of the platform towards the adjoining slope.
      for(const at of [start,end]){
        const i=t.findIndex(p=>p.length>=at)
        if(i>0&&Math.min(t[i].length-at,at-t[i-1].length)>.001)t.splice(i,0,atDistance(t,at))
      }
      const ease=(v:number)=>{const u=clamp(v);return u*u*(3-2*u)}
      const reach=clamp((end-start)*1.25,22,82)
      for(const p of t){
        const d=p.length
        if(d<left||d>right)continue
        const weight=d<start?ease((start-d)/Math.min(reach,start-left)):
          d>end?ease((d-end)/Math.min(reach,right-end)):0
        p.y=section.y+(p.y-section.y)*weight
      }
    }
  }
}
export function railCrossings(r:Route,nodes:Junction[]){
  return nodes.flatMap(j=>{
    const link=j.kind==='crossing'&&j.links.find(l=>l.route===r)
    return link?[{at:link.at,radius:j.radius}]:[]
  })
}
export function railHeadHeight(crossings:ReturnType<typeof railCrossings>,at:number,scale:number){
  let k=1
  for(const c of crossings)k=Math.min(k,clamp((Math.abs(c.at-at)-c.radius)*scale/5))
  // The crossing's embedded metal insert uses the same fixed deck lift as the road.
  return .045+(.23/scale-.045)*k
}
export function laneOffset(r:Route,lane:number){
  if(r.kind==='tunnel'){
    const {count,pitch,center}=boreRailSpan(r)
    return center+pitch*(lane-(count-1)/2)
  }
  return r.w*((lane+.5)/railCount(r)-.5)
}

// Connect at actual portals only. An overlying surface track cannot become a switch.
function portalNetwork(tracks:Map<Route,Track>,nodes:Junction[]){
  const portals:Junction[]=[]
  for(const [tunnel,bore] of tracks){
    if(tunnel.kind!=='tunnel'||!carriesRail(tunnel)||bore.length<2)continue
    for(const p of [bore[0],bore.at(-1)!]){
      const links=[{route:tunnel,at:p.length}]
      for(const [route,t] of tracks){
        if(route.kind!=='rail'||!t.length)continue
        for(const q of [t[0],t.at(-1)!]){
          if(dist(p,q)>.45||Math.abs(q.y-p.y)>1.5)continue
          const orientation=(p===bore[0])===(q===t[0])?-1:1
          if(orientation*Math.cos(p.angle-q.angle)<.25)continue
          links.push({route,at:q.length})
        }
      }
      if(links.length>1)portals.push({x:p.x,z:p.z,y:p.y,angle:p.angle,kind:'switch',links,radius:tunnel.w*.5})
    }
  }
  return portals.length?[...nodes,...portals]:nodes
}

export function railJoins(tracks: Map<Route, Track>, nodes: Junction[]) {
  const joins = new Map<Route, RailJoin[]>()
  for (const node of portalNetwork(tracks,nodes)) {
    if (node.kind !== 'switch' || node.continuation) continue
    const links = node.links.filter(l => carriesRail(l.route))
    const host = links.find(l=>l.route.kind==='tunnel') ?? links.find(l => Math.min(l.at, tracks.get(l.route)!.at(-1)!.length - l.at) >= .5)
    if (!host) continue
    const center = atDistance(tracks.get(host.route)!, host.at)
    for (const link of links) {
      if (link === host) continue
      const { route, at } = link, track = tracks.get(route)!, length = track.at(-1)!.length
      if (Math.min(at, length - at) >= .5) continue
      const dir = at < length / 2 ? 1 : -1
      const run = Math.min(length * .45, 28)
      const p = atDistance(track, at), out = atDistance(track, clamp(at + dir * run, 0, length))
      const cos = Math.cos(p.angle - center.angle)
      const count = railCount(route), hostCount = railCount(host.route)
      const nearestSide = (out.z - center.z) * Math.cos(center.angle) - (out.x - center.x) * Math.sin(center.angle)
      const sameOrientation = cos >= 0
      const entries = joins.get(route) ?? []
      for (let lane = 0; lane < count; lane++) {
        const aligned = sameOrientation ? lane : count - 1 - lane
        const hostLane = count < hostCount && nearestSide >= 0
          ? hostCount - count + aligned : Math.min(hostCount - 1, aligned)
        const target = shift(center, laneOffset(host.route, hostLane))
        if (!sameOrientation) target.angle += Math.PI
        entries.push({ at, lane, host: host.route, hostLane, run, source: shift(p, laneOffset(route, lane)), target })
      }
      joins.set(route, entries)
    }
  }
  return joins
}

export function railLane(r: Route, p: ReturnType<typeof atDistance>, lane: number, joins: RailJoin[] = []) {
  const q = shift(p, laneOffset(r, lane))
  for (const joint of joins) {
    if (joint.lane !== lane) continue
    const progress = clamp(Math.abs(p.length - joint.at) / joint.run)
    const mix = 1 - progress * progress * (3 - 2 * progress)
    const { source, target } = joint
    q.x += (target.x - source.x) * mix
    q.z += (target.z - source.z) * mix
    q.y += (target.y - source.y) * mix
    const delta = target.angle - source.angle
    q.angle += Math.atan2(Math.sin(delta), Math.cos(delta)) * mix
  }
  return q
}

type Stop = { o: Item; at: number }
type Edge = {
  route: Route; track: Track; lane: number; joins: RailJoin[]; from: number; to: number
  length: number; stops: Stop[]; reverse: Edge; next: Edge[]
  crossings:ReturnType<typeof railCrossings>
}
type Leg = { edge: Edge; start: number }
const direction = (e: Edge) => Math.sign(e.to-e.from)
const bearing = (e: Edge, end: boolean) =>
  atDistance(e.track,end?e.to:e.from).angle + (direction(e)<0?Math.PI:0)
const turn = (e: Edge, q: Edge) => Math.cos(bearing(e,true)-bearing(q,false))
const endOf = (l: Leg) => l.start + l.edge.length

// Split only at turnouts. A diamond crossing, bridge or road crossing does
// not connect the two lines. Pair running tracks relative to travel direction.
function network(m: Project, tracks: Map<Route,Track>, nodes: Junction[]) {
  const joins = railJoins(tracks, nodes)
  const connections=portalNetwork(tracks,nodes)
  const ports = new Map<object,Edge[]>()
  function add(key: object, e: Edge) {
    if (!ports.has(key)) ports.set(key,[])
    ports.get(key)!.push(e)
  }
  const edges: Edge[] = []
  for (const [route, track] of tracks) {
    if (!carriesRail(route) || track.length<2) continue
    const length = track.at(-1)!.length
    const ends = [{at:0,key:{}},{at:length,key:{}}]
    if (dist(track[0],track.at(-1)!)<.1) ends[1].key=ends[0].key
    for (const n of connections) {
      const rail = n.links.filter(l=>carriesRail(l.route))
      const link = rail.find(l=>l.route===route)
      if (!link || rail.length<2 || !rail.some(l=>Math.min(l.at,tracks.get(l.route)!.at(-1)!.length-l.at)<.1)) continue
      const end = ends.find(p=>Math.abs(p.at-link.at)<.1)
      if (end) end.key=n
      else ends.push({at:link.at,key:n})
    }
    ends.sort((a,b)=>a.at-b.at)
    const stations = platforms(m,route)
    const crossings=railCrossings(route,nodes)
    const count = railCount(route)
    for (let lane=0; lane<count; lane++) for (let i=1;i<ends.length;i++) {
      const a=ends[i-1], b=ends[i]
      if (b.at-a.at<.1) continue
      const stops = stations.filter(s=>s.lane===lane && (s.o.dwell??8)>0 && s.f*length>=a.at &&
          (s.f*length<b.at || i===ends.length-1)).map(s=>({o:s.o,at:s.f*length}))
      const span = {route,track,lane,joins:joins.get(route) ?? [],length:b.at-a.at,stops,crossings}
      const f = {...span,from:a.at,to:b.at,next:[]} as unknown as Edge
      const r: Edge = {...span,from:b.at,to:a.at,next:[],reverse:f}
      f.reverse=r
      add(a.key,f)
      add(b.key,r)
      edges.push(f,r)
    }
  }
  const sameLane = (e:Edge,q:Edge) => {
    const merge = (a: Edge, at: number, b: Edge) => a.joins.find(j => j.host === b.route && j.lane === a.lane && Math.abs(j.at - at) < .1)
    const arriving = merge(e, e.to, q)
    const leaving = merge(q, q.from, e)
    if (arriving) return arriving.hostLane === q.lane
    if (leaving) return leaving.hostLane === e.lane
    return direction(e) === direction(q) ? e.lane === q.lane :
      e.lane + q.lane === Math.min(railCount(e.route),railCount(q.route)) - 1
  }
  for (const group of ports.values()) for (const back of group) {
    const e=back.reverse
    e.next = group.filter(q=>q!==back && sameLane(e,q) && turn(e,q)>-.1)
      .sort((a,b)=>turn(e,b)-turn(e,a))
  }
  return edges
}

export class Train {
  private legs: Leg[]=[]
  private visits = new Map<Edge,number>()
  private terminal = false
  private center = 0
  private reversing = false
  private served = -Infinity
  private scale: number
  readonly pitch: number
  readonly count: number
  readonly half: number
  readonly width: number
  readonly height: number
  readonly wheelOffset: number
  speed = 0
  waiting = 0
  current?: Item
  next?: Item
  constructor(first: Edge, scale: number) {
    this.scale=scale
    this.legs=[{edge:first,start:0}]
    this.plan(150/scale)
    const available=endOf(this.legs.at(-1)!)
    const dims=railDimensions(first.route,scale)
    this.width=dims.carWidth
    this.height=3.9/scale
    this.wheelOffset=dims.offset*4.5/this.width
    this.pitch=Math.min(16/scale,available*.65)
    this.count=Math.max(1,Math.min(first.route.cars??3,Math.floor(available*.85/this.pitch)))
    this.half=this.count*this.pitch/2
    this.center=this.half
    const firstStop=this.target()
    if (!first.reverse.next.length && this.next && firstStop.at<=this.next.w/2+3/scale) this.center=firstStop.at
  }
  get lane(){return this.at(this.center).edge.lane}
  get kmh(){return Math.round(this.speed*3.6)}
  private plan(until: number) {
    while (!this.terminal && endOf(this.legs.at(-1)!)<until) {
      const last=this.legs.at(-1)!, e=last.edge
      if (!e.next.length) { this.terminal=true; break }
      const n=this.visits.get(e)??0
      this.visits.set(e,n+1)
      this.legs.push({edge:e.next[n%e.next.length],start:endOf(last)})
    }
  }
  private at(d:number) {
    return this.legs.find(l=>endOf(l)>=d) ?? this.legs.at(-1)!
  }
  private target() {
    this.plan(this.center+this.half+1100/this.scale)
    const last=endOf(this.legs.at(-1)!)
    const end=this.terminal ? last-this.half : Infinity
    let at=end
    this.next=undefined
    for(const l of this.legs) {
      if(l.start>at+this.half)break
      for(const stop of l.edge.stops) {
        const d=clamp(l.start+Math.abs(stop.at-l.edge.from),this.half,end)
        if(d>this.served+.01 && d>=this.center-.001 && d<=at) {
          this.next=stop.o
          at=d
        }
      }
    }
    // Turn at the platform itself instead of stopping a second time at the buffer.
    return {at,reverse:this.terminal && (at===end || (!!this.next && last-at<=this.next.w/2+3/this.scale))}
  }
  private reverse() {
    // Keep the entire occupied span. Reversing swaps cabs without shifting cars.
    const last=endOf(this.legs.at(-1)!)
    this.legs=this.legs.filter(l=>endOf(l)>this.center-this.half+.001).reverse()
      .map(l=>({edge:l.edge.reverse,start:last-endOf(l)}))
    this.center=last-this.center
    this.served=this.center
    this.terminal=this.reversing=false
  }
  signal=false
  // Distance along the planned journey. Negative while the rear is clearing.
  approach(j:Junction) {
    for(const l of this.legs) {
      const link=j.links.find(v=>v.route===l.edge.route)
      if(!link || (link.at-l.edge.from)*(link.at-l.edge.to)>.001)continue
      const gap=l.start+Math.abs(link.at-l.edge.from)-this.center
      if(gap> -this.half-j.radius-2/this.scale)return gap
    }
    return Infinity
  }
  tick(dt:number,clearance=Infinity) {
    this.signal=false
    if(this.waiting>0) {
      this.waiting=Math.max(0,this.waiting-dt)
      if(!this.waiting){
        if(this.reversing)this.reverse()
        this.current=undefined
        this.target()
      }
      return
    }
    const {at,reverse}=this.target()
    const restricted=clearance<at-this.center
    const remaining=Math.max(0,Math.min(clearance,at-this.center)*this.scale)
    const limit=(this.at(this.center).edge.route.limit??80)/3.6
    const desired=Math.min(limit,Math.sqrt(2*1.25*remaining))
    this.speed=clamp(desired,Math.max(0,this.speed-dt*1.5),this.speed+dt*1.12)
    if(remaining<=this.speed*dt+.001) {
      if(restricted) {
        this.speed=0
        this.signal=true
        return
      }
      this.center=at
      this.served=at
      this.speed=0
      this.current=this.next
      this.waiting=this.current?.dwell??(this.current?8:2)
      this.reversing=reverse
    } else this.center+=this.speed*dt/this.scale
    while(this.legs.length>1 && endOf(this.legs[0])<this.center-this.half-1/this.scale)this.legs.shift()
  }
  sample(relative=0) {
    const d=this.center+relative
    const l=this.at(d), e=l.edge
    const at=e.from+direction(e)*clamp(d-l.start,0,e.length)
    const p=atDistance(e.track,at)
    const v=railLane(e.route,p,e.lane,e.joins)
    // Blend offsets across a switch where the two track beds differ in width.
    const i=this.legs.indexOf(l)
    for (const side of [-1,1]) {
      const neighbor=this.legs[i+side]?.edge
      if (!neighbor || neighbor.route===e.route) continue
      const gap=side<0 ? d-l.start : endOf(l)-d
      const mix=.5*clamp(1-gap/Math.min(16/this.scale,e.length/2))
      if(!mix)continue
      const a=railLane(e.route,atDistance(e.track,side<0?e.from:e.to),e.lane,e.joins)
      const b=railLane(neighbor.route,atDistance(neighbor.track,side<0?neighbor.to:neighbor.from),neighbor.lane,neighbor.joins)
      v.x+=(b.x-a.x)*mix
      v.z+=(b.z-a.z)*mix
      v.y+=(b.y-a.y)*mix
    }
    return {...v,railTop:railHeadHeight(e.crossings,at,this.scale)}
  }
}

export function services(m: Project, tracks: Map<Route,Track>, nodes:Junction[]) {
  const edges=network(m,tracks,nodes)
  const seen=new Set<Edge>(), trains:Train[]=[]
  for(const first of edges) {
    if(seen.has(first))continue
    const queue=[first], component:Edge[]=[]
    while(queue.length) {
      const e=queue.pop()!
      if(seen.has(e))continue
      seen.add(e)
      component.push(e)
      queue.push(e.reverse,...e.next)
    }
    const terminals=component.filter(e=>!e.reverse.next.length)
    const starts=terminals.length?terminals:component
    const start=starts.sort((a,b)=>b.length-a.length).find(e=>direction(e)===(e.lane%2?-1:1))??starts[0]
    const scale=m.settings.size/1000
    if(component.some(e=>e.length*scale>=8)) trains.push(new Train(start,scale))
  }
  return trains
}


// Exclusive occupancy at level rail diamonds. Keep the reservation until
// the last carriage clears, including while a train waits at a nearby stop.
export class RailSignals {
  private owners=new Map<Junction,Train>()
  constructor(private nodes:Junction[],private scale:number) {}
  limits(trains:Train[]) {
    const limits=new Map<Train,number>()
    for(const j of this.nodes) {
      if(j.kind!=='railcross')continue
      const near=trains.map(train=>({train,d:train.approach(j)-train.half-j.radius-3/this.scale}))
        .filter(({d})=>d<1100/this.scale).sort((a,b)=>a.d-b.d)
      const owner=near.find(v=>v.train===this.owners.get(j))??near[0]
      if(!owner){this.owners.delete(j);continue}
      this.owners.set(j,owner.train)
      for(const {train,d} of near)
        if(train!==owner.train && d>=0)limits.set(train,Math.min(limits.get(train)??Infinity,d))
    }
    return limits
  }
}
