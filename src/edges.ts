import { type Route, hasParking, dist, lerp } from './model'
import { type Node3, type Track, type Junction, atDistance, shift } from './network'

export function bands(r: Route, side: number) {
  const lane = side < 0 ? r.left : r.right
  const kinds = lane === 'both' ? ['bike', 'foot'] : lane && lane !== 'none' ? [lane] : []
  return kinds.map((kind, i) => ({ kind, offset: r.w / 2 + 0.7 + (hasParking(r, side) ? 6.5 : 0) + i * 3 }))
}
export function sideGap(j: Junction, r: Route, a: Node3, b: Node3, side: number) {
  const l = j.links.find((l) => l.route === r)
  if (!l || Math.abs((a.length + b.length) / 2 - l.at) >= j.radius) return false
  if (j.kind === 'crossing' || j.kind === 'switch' || j.kind === 'railcross') return false
  if (j.continuation) return true
  // Preserve the far sidewalk of a T connection.
  return j.links.some((other) => {
    if (other === l) return false
    const pts = other.route.points
    const start = dist(pts[0], j) < 0.75,
      end = dist(pts.at(-1)!, j) < 0.75
    if (!start && !end) return true
    const q = start ? pts[1] : pts.at(-2)!
    return side * ((q.z - j.z) * Math.cos(a.angle) - (q.x - j.x) * Math.sin(a.angle)) > 0
  })
}
export type Corner = { route: Route; kind: string; points: Track; inner: Track; outer: Track }
export function junctionArms(tracks: Map<Route, Track>, j: Junction) {
  return j.links.flatMap(({ route, at }) => {
    const t = tracks.get(route)!
    return [-1, 1].flatMap(dir => {
      const d = at + dir * j.radius
      if (d < 0 || d > t.at(-1)!.length) return []
      const p = atDistance(t, d)
      const angle = (p.angle + (dir < 0 ? Math.PI : 0) + 2 * Math.PI) % (2 * Math.PI)
      return [{ route, p, dir, angle }]
    })
  }).sort((a, b) => a.angle - b.angle)
}

export function fillet(start: Node3, end: Node3, a: number, b: number, reach: number): Track {
  const points: Track = []
  for (let u = 0; u <= 8; u++) {
    const f = u / 8, v = 1 - f
    const axis = (k: 'x' | 'z', trig: (a: number) => number) =>
      lerp(start[k], end[k], f * f * (3 - 2 * f)) - 3 * f * v * reach * (v * trig(a) + f * trig(b))
    points.push({ ...start, x: axis('x', Math.cos), z: axis('z', Math.sin), y: lerp(start.y, end.y, f), angle: 0 })
  }
  points.forEach((p, k) => {
    const q = points[Math.max(0, k - 1)], e = points[Math.min(8, k + 1)]
    p.angle = k === 0 ? a + Math.PI : k === 8 ? b : Math.atan2(e.z - q.z, e.x - q.x)
  })
  return points
}

export const asphaltEdge = (r: Route, side: number) => r.w / 2 + (hasParking(r, side) ? 6.5 : 0)

// A stub wholly inside a junction is not an extra approach. Preserve the editable
// road graph and its chainages, but close both sides of the visible elbow.
export function streetSeams(tracks:Map<Route,Track>,junctions:Junction[]){
  return junctions.map(j=>{
    if(j.continuation||j.links.length!==2||j.links.some(l=>l.route.kind!=='road'))return j
    const arms=junctionArms(tracks,j)
    if(arms.length!==2||arms[0].route===arms[1].route)return j
    if(Math.cos(arms[0].angle-arms[1].angle)>.75)return j
    return {...j,continuation:true}
  })
}

// Generate each boundary from its own endpoints. Offsetting a centre curve
// by a fixed width can invert the inner edge of a tight radius.
export function streetRims(tracks:Map<Route,Track>,j:Junction){
  const arms=junctionArms(tracks,j)
  return arms.flatMap((a,i)=>{
    const b=arms[(i+1)%arms.length]
    if(a.route===b.route&&!j.continuation)return []
    const theta=(b.angle-a.angle+2*Math.PI)%(2*Math.PI)
    if(theta<.01||theta>(j.continuation?2*Math.PI-.01:Math.PI+.32))return []
    function boundary(from:number,to:number){
      const start=shift(a.p,a.dir*(asphaltEdge(a.route,a.dir)+from))
      const end=shift(b.p,-b.dir*(asphaltEdge(b.route,-b.dir)+to))
      return fillet(start,end,a.angle,b.angle,Math.min(dist(start,end)*.43,j.radius*.65))
    }
    return [{a,b,asphalt:boundary(0,0),curb:boundary(.7,.7),boundary}]
  })
}

export function corners(tracks: Map<Route, Track>, junctions: Junction[]) {
  const curves: Corner[] = []
  for (const j of junctions) {
    if (!['junction', 'fork', 'exit'].includes(j.kind)) continue
    for (const {a,b,curb,boundary} of streetRims(tracks,j)) {
      const first=bands(a.route,a.dir),last=bands(b.route,-b.dir)
      let inner=curb,from=.7,to=.7
      // The bike lane is always next to the kerb. If only one arm carries
      // it, taper it into that same kerb. The footway shares the exact seam.
      for(const kind of ['bike','foot']){
        const left=first.some(v=>v.kind===kind),right=last.some(v=>v.kind===kind)
        if(!left&&!right)continue
        if(left)from+=3
        if(right)to+=3
        const outer=boundary(from,to)
        const points=inner.map((p,k)=>({...p,x:(p.x+outer[k].x)/2,z:(p.z+outer[k].z)/2}))
        curves.push({route:left?a.route:b.route,kind,points,inner,outer})
        inner=outer
      }
    }
  }
  return curves
}
