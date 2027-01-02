import { type Project, type Route, hasParking, dist, lerp } from './model'
import { type Node3, type Track, type Junction, atDistance, crossingApproach, shift } from './network'

export function bands(r: Route, side: number) {
  const lane = side < 0 ? r.left : r.right
  const kinds = lane === 'both' ? ['bike', 'foot'] : lane && lane !== 'none' ? [lane] : []
  return kinds.map((kind, i) => ({ kind, offset: r.w / 2 + 0.7 + (hasParking(r, side) ? 6.5 : 0) + i * 3 }))
}
export function sideGap(tracks: Map<Route, Track>, j: Junction, r: Route, a: Node3, b: Node3, side: number) {
  const l = j.links.find((l) => l.route === r)
  if (!l || Math.abs((a.length + b.length) / 2 - l.at) >= j.radius) return false
  if (j.kind === 'crossing' || j.kind === 'switch' || j.kind === 'railcross') return false
  if (j.continuation) return true
  // The same exposed arms provide both the fillets and the cut in the curb.
  // An endpoint inside the junction footprint does not interrupt the far sidewalk.
  const { angle } = atDistance(tracks.get(r)!, l.at)
  return junctionArms(tracks, j).some(({ route, p }) => route !== r &&
    side * ((p.z - j.z) * Math.cos(angle) - (p.x - j.x) * Math.sin(angle)) > .01)
}
export type Corner = { route: Route; kind: 'bike' | 'foot' | 'verge'; points: Track; inner: Track; outer: Track; crossing?: true }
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

export function streetApproaches(m: Project, r: Route, t: Track, junctions: Junction[]) {
  if (r.kind !== 'road') return []
  const length = t.at(-1)!.length
  const nodes = junctions.flatMap(node => node.links.filter(l => l.route === r).map(link => ({ node, link })))
  const foot = (side: number) => bands(r, side).some(b => b.kind === 'foot')
  const crossings = r.crosswalk !== false && foot(-1) && foot(1)
  return nodes.flatMap(({ node, link }) => {
    if (node.kind === 'crossing' || node.continuation) return []
    return [-1, 1].flatMap(dir => {
      const d = link.at + dir * (node.radius + 1.6)
      const clear = (at: number, half: number) => at - half >= 0 && at + half <= length &&
        !nodes.some(other => other.node !== node && Math.abs(other.link.at - at) < other.node.radius + half)
      if (!clear(d, 1.6)) return []
      const arrows = d + dir * 4.5
      return [{ node, dir, d, zebra: crossings && crossingApproach(m, r, t, d), arrows: clear(arrows, 3) ? arrows : undefined }]
    })
  })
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
    const rims = streetRims(tracks, j).map(rim => ({
      ...rim, first: bands(rim.a.route, rim.a.dir), last: bands(rim.b.route, -rim.b.dir),
    }))
    const hasBike = (lanes: ReturnType<typeof bands>) => lanes.some(b => b.kind === 'bike')
    const changesSide = j.continuation && rims.length === 2 &&
      rims.every(({ first, last }) => hasBike(first) !== hasBike(last)) &&
      hasBike(rims[0].first) === hasBike(rims[1].first)
    const verges: Track[] = []
    for (const {a,b,curb,boundary,first,last} of rims) {
      let inner=curb,from=.7,to=.7
      for(const kind of ['bike','foot'] as const){
        const left=first.some(v=>v.kind===kind),right=last.some(v=>v.kind===kind)
        if(!left&&!right)continue
        if(left)from+=3
        if(right)to+=3
        const outer=boundary(from,to)
        const points=inner.map((p,k)=>({...p,x:(p.x+outer[k].x)/2,z:(p.z+outer[k].z)/2}))
        const verge = changesSide && kind === 'bike'
        if (verge) verges.push(outer)
        curves.push({route:left?a.route:b.route,kind:verge?'verge':kind,points,inner,outer})
        inner=outer
      }
    }
    if (changesSide) {
      // Use the same paired sections as the elbow deck. The strip changes
      // sides smoothly and takes the exact lane edges at both approach seams.
      const start = hasBike(rims[0].first)
      const inner: Track = [], outer: Track = [], points: Track = []
      for (const [i, a] of verges[0].entries()) {
        const b = verges[1][verges[1].length - 1 - i]
        const t = i / (verges[0].length - 1)
        const f = t * t * (3 - 2 * t)
        const width = Math.min(1, 3 / dist(a, b))
        const offset = (1 - width) * (start ? f : 1 - f)
        const point = (u: number) => ({ ...a, x: lerp(a.x, b.x, u), z: lerp(a.z, b.z, u) })
        outer.push(point(offset))
        inner.push(point(offset + width))
        points.push(point(offset + width / 2))
      }
      curves.push({ route: rims[0].a.route, kind: 'bike', points, inner, outer, crossing: true })
    }
  }
  return curves
}
