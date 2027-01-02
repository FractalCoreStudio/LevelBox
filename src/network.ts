import { layGrade, approachGrades } from './grading'
import { pathLip, outward, type ParkingMouth } from './connections'
import { portalY } from './tunnels'
import {
  type Route,
  type Point,
  type Project,
  height,
  lerp,
  clamp,
  dist,
  samplePath,
  edgeWidth,
  hasParking,
} from './model'
export type Node3 = Point & { y: number; angle: number; ground: number; length: number; bridge?: boolean }
export type Track = Node3[]
export type CrossingSpan = { from: number; to: number }
export type Junction = Point & {
  y: number
  kind: 'junction' | 'fork' | 'exit' | 'switch' | 'railcross' | 'crossing'
  links: { route: Route; at: number }[]
  radius: number
  angle: number
  continuation?: boolean
  crossingSpans?: Map<Route, CrossingSpan>
}
export function roadProfile(m: Project, r: Route): Track {
  const trackRoute = r.kind === 'road' || r.kind === 'rail'
  const path = samplePath(r.points, trackRoute ? 2.45 : 3.8),
    scale = m.settings.size / 1000
  const track: Track = []
  for (let i = 0; i < path.length; i++) {
    const p = path[i],
      a = path[Math.max(0, i - 1)],
      c = path[Math.min(i + 1, path.length - 1)]
    const d1 = dist(a, p) || 1,
      d2 = dist(p, c) || 1
    const angle = Math.atan2((c.z - p.z) / d2 + (p.z - a.z) / d1, (c.x - p.x) / d2 + (p.x - a.x) / d1)
    const ground = height(m, p.x, p.z)
    const y = Math.max(ground + 1, 5)
    track.push({ ...p, ground, angle, y, length: i ? track[i - 1].length + dist(a, p) : 0 })
  }
  const first = track[0],
    last = track.at(-1)!
  for (const node of track) {
    const u = node.length / (last.length || 1)
    if (r.kind === 'tunnel') node.y = lerp(portalY(m, first), portalY(m, last), u)
    else if (r.kind === 'pier') node.y = r.deck!==undefined ? Math.max(r.deck,node.ground+.45) : Math.max(node.ground + .23, 1.15)
  }
  if (trackRoute) {
    // Filter the *orientation* over a physical distance, retaining spline
    // positions at snapped junctions. Limit twist before an offset folds over.
    const width = Math.max(edgeWidth(r, -1), edgeWidth(r, 1)) + 0.8
    const angles = track.map((p, i) => {
      let a = i,
        b = i
      const window = Math.min(width * 0.55, 9)
      while (a > 0 && p.length - track[a].length < window) a--
      while (b < track.length - 1 && track[b].length - p.length < window) b++
      return Math.atan2(track[b].z - track[a].z, track[b].x - track[a].x)
    })
    for (let i = 1; i < angles.length; i++) {
      const delta = angles[i] - angles[i - 1]
      angles[i] = angles[i - 1] + Math.atan2(Math.sin(delta), Math.cos(delta))
    }
    for (let pass = 0; pass < 8; pass++)
      for (let i = 1; i < angles.length; i++) {
        const cap = ((track[i].length - track[i - 1].length) * 0.9) / width
        const d = angles[i] - angles[i - 1],
          move = (d - Math.max(-cap, Math.min(cap, d))) / 2
        angles[i] -= move
        angles[i - 1] += move
      }
    track.forEach((v, i) => (v.angle = angles[i]))
    layGrade(track, r, scale)
  }
  return track
}
export function atDistance(track: Track, d: number): Node3 {
  let low = 0,
    high = track.length - 1
  while (low + 1 < high) {
    const mid = (low + high) >> 1
    if (track[mid].length < d) low = mid
    else high = mid
  }
  const a = track[low],
    b = track[high],
    t = (d - a.length) / (b.length - a.length || 1)
  return {
    x: lerp(a.x, b.x, t),
    z: lerp(a.z, b.z, t),
    y: lerp(a.y, b.y, t),
    ground: lerp(a.ground, b.ground, t),
    length: d,
    angle: a.angle + t * Math.atan2(Math.sin(b.angle - a.angle), Math.cos(b.angle - a.angle)),
    bridge: t < 0.5 ? a.bridge : b.bridge,
  }
}
export function shift(p: Node3, u: number): Node3 {
  return { ...p, x: p.x - Math.sin(p.angle) * u, z: p.z + Math.cos(p.angle) * u }
}

export function deckStrip(a: Node3, b: Node3, left: number, right: number): Point[] {
  return [shift(a, -left), shift(b, -left), shift(b, right), shift(a, right)]
}

// Deck samples follow the same offset cross-sections as the rendered surfaces.
export function clipDeck(subject: Point[], clip: Point[]): Point[] {
  let polygon = subject
  for (let i = 0; i < clip.length && polygon.length; i++) {
    const a = clip[i], b = clip[(i + 1) % clip.length]
    const signed = (p: Point) => (b.x - a.x) * (p.z - a.z) - (b.z - a.z) * (p.x - a.x)
    const source = polygon
    polygon = []
    for (let k = 0; k < source.length; k++) {
      const p = source[k], q = source[(k + 1) % source.length], u = signed(p), v = signed(q)
      if (u >= 0) polygon.push(p)
      if ((u < 0 && v > 0) || (u > 0 && v < 0)) {
        const f = u / (u - v)
        polygon.push({ x: lerp(p.x, q.x, f), z: lerp(p.z, q.z, f) })
      }
    }
  }
  return polygon
}

type CrossingLink = Junction['links'][number]

function crossingSpans(node: Junction, tracks: Map<Route, Track>) {
  const spans = new Map<Route, CrossingSpan>()
  const include = (route: Route, a: Node3, b: Node3) => {
    const range = spans.get(route)
    spans.set(route, { from: Math.min(range?.from ?? Infinity, a.length), to: Math.max(range?.to ?? -Infinity, b.length) })
  }
  const index = (t: Track, at: number) => Math.max(1, t.findIndex(p => p.length >= at - 1e-6))
  for (const road of node.links.filter(l => l.route.kind === 'road')) {
    const rt = tracks.get(road.route)!
    for (const rail of node.links.filter(l => l.route.kind === 'rail')) {
      const tt = tracks.get(rail.route)!
      const pending = [[index(rt, road.at), index(tt, rail.at)]]
      const seen = new Set<number>()
      // Explore the connected overlap from the route intersection, even when
      // a curve turns inside the crossing or the roads meet at a shallow angle.
      while (pending.length) {
        const [i, k] = pending.pop()!
        if (i < 1 || i >= rt.length || k < 1 || k >= tt.length) continue
        const key = i * tt.length + k
        if (seen.has(key)) continue
        seen.add(key)
        const roadway = deckStrip(rt[i - 1], rt[i], edgeWidth(road.route, -1) + .7, edgeWidth(road.route, 1) + .7)
        const ballast = deckStrip(tt[k - 1], tt[k], rail.route.w / 2, rail.route.w / 2)
        if (clipDeck(roadway, ballast).length < 3) continue
        include(road.route, rt[i - 1], rt[i])
        include(rail.route, tt[k - 1], tt[k])
        for (const dx of [-1, 0, 1]) for (const dz of [-1, 0, 1]) pending.push([i + dx, k + dz])
      }
    }
  }
  return spans
}

export function crossingSpan(node: Junction, link: CrossingLink): CrossingSpan {
  return node.crossingSpans?.get(link.route) ?? { from: link.at - node.radius, to: link.at + node.radius }
}

export function levelCrossingApproaches(node: Junction, road: CrossingLink, track: Track) {
  const { from, to } = crossingSpan(node, road)
  return [-1, 1].flatMap(dir => {
    const at = dir > 0 ? from - 2 : to + 2
    if (at < 0 || at > track.at(-1)!.length) return []
    const center = atDistance(track, at)
    const side = road.route.traffic === 'left' ? -dir : dir
    const width = edgeWidth(road.route, side) + 1.4
    return [{ center, side, width, post: shift(center, side * width) }]
  })
}

export function crossingBands(route: Route, nodes: Junction[]): CrossingSpan[] {
  return nodes.flatMap(node => node.kind === 'crossing' ?
    node.links.filter(link => link.route === route).map(link => crossingSpan(node, link)) : [])
}

export function crossingCurb(bounds: CrossingSpan[], at: number) {
  return bounds.reduce((h, { from, to }) => Math.min(h, clamp(Math.max(from - at, at - to) / 3)), 1)
}

export function sidewalkLift(route: Route, crossings: CrossingSpan[], at: number, curbHeight = .18) {
  return lerp(route.kind === 'road' ? .008 : .012, curbHeight, crossingCurb(crossings, at))
}
export const isBridge = (r: Route, p: Node3) =>
  r.kind === 'pier' || r.base === 'bridge' || (!!p.bridge && (!r.base || r.base === 'auto'))

export function crossingApproach(m: Project, r: Route, t: Track, d: number) {
  if ([d - 1.4, d, d + 1.4].some(at => isBridge(r, atDistance(t, at)))) return false
  const p = atDistance(t, d)
  return [-1, 1].every(side => {
    const q = shift(p, side * (edgeWidth(r, side) + 2.4))
    const ground = height(m, q.x, q.z)
    return ground > .25 && p.y - ground < 1.8
  })
}

export type ClearSpan = { at: number; radius: number; clearance?: number }
// A grade-separated crossing reserves a span for the lower route instead of adding a node.
export function analyzeNetwork(tracks: Map<Route, Track>, scale: number) {
  type Span = { route: Route; a: Node3; b: Node3 }
  const clearances = new Map<Route, ClearSpan[]>()
  const grid = new Map<number, Span[]>(),
    nodes: Junction[] = []
  const cross = (a: Point, b: Point) => a.x * b.z - a.z * b.x
  const minus = (a: Point, b: Point) => ({ x: a.x - b.x, z: a.z - b.z })
  for (const [route, t] of tracks) {
    if (route.kind !== 'rail' && route.kind !== 'road') continue
    for (let i = 1; i < t.length; i++) {
      const a = t[i - 1],
        b = t[i],
        span = { a, b, route },
        v = minus(b, a)
      const seen = new Set<Span>()
      for (
        let ix = Math.floor((Math.min(a.x, b.x) - 0.01) / 16);
        ix <= Math.floor((Math.max(a.x, b.x) + 0.01) / 16);
        ix++
      )
        for (
          let iz = Math.floor((Math.min(a.z, b.z) - 0.01) / 16);
          iz <= Math.floor((Math.max(a.z, b.z) + 0.01) / 16);
          iz++
        ) {
          const key = ix + iz * 128,
            bucket = grid.get(key) ?? []
          for (const other of bucket) {
            if (other.route === route || seen.has(other)) continue
            seen.add(other)
            const w = minus(other.b, other.a),
              gap = minus(other.a, a),
              det = cross(v, w)
            let f: number, g: number
            if (Math.abs(det) < 1e-7) {
              if (route.kind !== other.route.kind) continue
              f = a === t[0] ? 0 : b === t.at(-1) ? 1 : -1
              const ot = tracks.get(other.route)!
              g = other.a === ot[0] ? 0 : other.b === ot.at(-1) ? 1 : -1
              const dot = (p: Point, q: Point) => p.x * q.x + p.z * q.z
              const ab = f === 0 ? a : b, cd = g === 0 ? other.a : other.b
              if (f >= 0 && g >= 0 && dist(ab, cd) < .001 && dot(v, w) * (f === g ? 1 : -1) < 0) {
                // A straight continuation meets at the two endpoints.
              } else if (route.kind === 'rail' && route.branch && f >= 0 && dist(a, b) > .001 && dot(w, w) > .001) {
                g = dot(minus(ab, other.a), w) / dot(w, w)
                if (Math.abs(cross(minus(ab, other.a), w)) > .001 * Math.sqrt(dot(w, w))) continue
              } else if (other.route.kind === 'rail' && other.route.branch && g >= 0 && dist(other.a, other.b) > .001 && dot(v, v) > .001) {
                f = dot(minus(cd, a), v) / dot(v, v)
                if (Math.abs(cross(minus(cd, a), v)) > .001 * Math.sqrt(dot(v, v))) continue
              } else continue
            } else {
              f = cross(gap, w) / det
              g = cross(gap, v) / det
            }
            if (f < -0.00001 || f > 1.00001 || g < -0.00001 || g > 1.00001) continue
            const ha = lerp(a.y, b.y, f),
              hb = lerp(other.a.y, other.b.y, g)
            const links = [
              { route, at: lerp(a.length, b.length, f) },
              { route: other.route, at: lerp(other.a.length, other.b.length, g) },
            ]
            const lift = (r: Route, d: number) =>
              lerp(r.startHeight ?? 0, r.endHeight ?? 0, d / (tracks.get(r)!.at(-1)!.length || 1))
            // A generated approach ends at grade, even if the preliminary
            // terrain filter classified the final few metres as a span.
            const landing=links.find(l=>l.route.approach&&tracks.get(l.route)!.at(-1)!.length-l.at<.02)
            const raised = Math.abs(lift(route, links[0].at) - lift(other.route, links[1].at)) > 1.8
            const bankJoin = !raised && links.every(({route, at}) => {
              const profile = tracks.get(route)!
              const end = at < .01 ? profile[0] : profile.at(-1)!
              return Math.abs(at - end.length) < .01 && end.ground > .18
            })
            if (
              !landing && !bankJoin && Math.abs(ha - hb) * scale > 1.8 &&
              (raised || isBridge(route, atDistance(t, links[0].at)) ||
                isBridge(other.route, atDistance(tracks.get(other.route)!, links[1].at)))
            ) {
              if (Math.abs(det) < 1e-7) continue
              const upper = links[ha > hb ? 0 : 1]
              const lower = links[ha > hb ? 1 : 0].route
              const sin = Math.abs(det) / (dist(a, b) * dist(other.a, other.b))
              const cos = Math.sqrt(Math.max(0, 1 - sin * sin))
              const margin = Math.max(edgeWidth(lower, -1), edgeWidth(lower, 1)) + 2.5
              const half = Math.max(edgeWidth(upper.route, -1), edgeWidth(upper.route, 1))
              const radius = (margin + half * cos) / Math.max(sin, .1)
              const clearance = Math.abs(ha - hb)
              const reserved = clearances.get(upper.route) ?? []
              const prev = reserved.find((s) => Math.abs(s.at - upper.at) < 0.01)
              if (prev) {
                prev.radius = Math.max(prev.radius, radius)
                prev.clearance = Math.min(prev.clearance!, clearance)
              } else reserved.push({ at: upper.at, radius, clearance })
              clearances.set(upper.route, reserved)
              continue
            }
            const p = { x: lerp(a.x, b.x, f), z: lerp(a.z, b.z, f) }
            const y = Math.max(ha, hb)
            const prev = nodes.find((n) => dist(n, p) < 0.65 && Math.abs(n.y - y) * scale < 1.8)
            if (prev) {
              for (const link of links)
                if (!prev.links.some((l) => l.route === link.route)) prev.links.push(link)
              continue
            }
            const radius =
              Math.max(...links.flatMap(({ route: r }) => [edgeWidth(r, -1), edgeWidth(r, 1)])) + 3.5
            nodes.push({ ...p, y, radius, links, angle: Math.atan2(w.z, w.x), kind: 'junction' })
          }
          bucket.push(span)
          grid.set(key, bucket)
        }
    }
  }
  // A spline can follow the existing tangent before peeling away. Merge the
  // line only at its endpoint, even if the overlap also produced intersections.
  for (const node of [...nodes]) {
    if (node.links.length !== 2) continue
    const branch = node.links.find(({ route, at }) => route.kind === 'rail' && route.branch &&
      Math.min(at, tracks.get(route)!.at(-1)!.length - at) < .1)
    if (!branch) continue
    const other = node.links.find(l => l !== branch)!
    if (other.route.kind !== 'rail') continue
    for (let i = nodes.length - 1; i >= 0; i--) {
      const overlap = nodes[i]
      if (overlap === node || overlap.links.length !== 2) continue
      const link = overlap.links.find(l => l.route === branch.route)
      const host = overlap.links.find(l => l.route === other.route)
      if (!link || !host || Math.abs(link.at - branch.at) > 30 || Math.abs(host.at - other.at) > 30) continue
      const a = atDistance(tracks.get(link.route)!, link.at), b = atDistance(tracks.get(host.route)!, host.at)
      if (Math.abs(Math.cos(a.angle - b.angle)) >= .97) nodes.splice(i, 1)
    }
  }
  for (const node of nodes) {
    const rail = node.links.filter((l) => l.route.kind === 'rail').length
    const arms = node.links.reduce(
      (sum, l) => sum + (Math.min(l.at, tracks.get(l.route)!.at(-1)!.length - l.at) < 0.5 ? 1 : 2),
      0,
    )
    if (arms === 2 && rail !== 1) node.continuation = true
    // Reserve room for the innermost turn between oblique arms.
    if (!rail && node.links.length === 2 && !node.continuation) {
      const theta = node.links.map((l) => atDistance(tracks.get(l.route)!, l.at).angle)
      const half = Math.acos(Math.min(1, Math.abs(Math.cos(theta[0] - theta[1])))) * 0.5
      const outer = node.radius - 3.5
      node.radius = Math.max(node.radius, Math.min(node.radius * 2.35, outer / Math.tan(half) + 3.5))
    }
    node.kind =
      rail && rail < node.links.length
        ? 'crossing'
        : rail
          ? arms < 4
            ? 'switch'
            : 'railcross'
          : arms >= 4
            ? 'junction'
            : node.links.some((l) => l.route.branch)
              ? 'exit'
              : 'fork'
    if (node.kind === 'crossing') {
      node.crossingSpans = crossingSpans(node, tracks)
      for (const link of node.links) {
        const { from, to } = crossingSpan(node, link)
        node.radius = Math.max(node.radius, link.at - from, to - link.at)
      }
    }
  }
  approachGrades(tracks, nodes)
  // Pin both ends of a connector after the shared junction heights are known.
  // Leave the actual intersection flat and taper back to the surveyed grade.
  for(const [bore,line] of tracks){
    if(bore.kind!=='tunnel'||line.length<2)continue
    for(const portal of [line[0],line.at(-1)!]){
      for(const [road,t] of tracks){
        if(road.kind!==(bore.interior??'road')||t.length<2)continue
        for(const tip of [t[0],t.at(-1)!]){
          if(dist(tip,portal)>.03)continue
          const length=t.at(-1)!.length
          const stop=nodes.flatMap(j=>j.links.filter(l=>l.route===road).map(l=>({j,d:Math.abs(l.at-tip.length)}))).sort((a,b)=>a.d-b.d)[0]
          const room=stop?Math.max(stop.d*.55,stop.d-stop.j.radius):length*.5
          const run=Math.min(room,Math.max(14,Math.abs(portal.y-tip.y)*12))
          if(run<.001)continue
          const correction=portal.y-tip.y
          for(const p of t){
            const d=Math.abs(p.length-tip.length),f=clamp(d/run)
            if(road.approach&&stop&&d<=stop.d){
              const u=clamp(d/room)
              p.y=lerp(portal.y,stop.j.y,u*u*(3-2*u))
              p.bridge=p.ground<0||p.y-p.ground>5
            }else p.y+=correction*(1-f*f*(3-2*f))
          }
          if(road.approach)tip.angle=portal.angle+(Math.cos(tip.angle-portal.angle)<0?Math.PI:0)
        }
      }
    }
  }
  for(const [pier,t] of tracks)if(pier.kind==='pier'&&!pier.harbor){
    for(const end of [t[0],t.at(-1)!]){
      const near = end===t[0]? t[1] : t.at(-2)
      if (!near) continue
      const lip = pathLip(tracks, end, near, 2)
      if (!lip || lip.gap > 2) continue
      const {x,z,y}=lip
      Object.assign(end,{x,z,angle:outward(lip)+(end===t[0]?0:Math.PI)})
      const run=Math.min(t.at(-1)!.length,Math.max(9,Math.abs(y-t[Math.floor(t.length/2)].y)*6))
      for(const p of t){
        if(!run)continue
        const f=Math.min(1,Math.abs(p.length-end.length)/run)
        p.y=lerp(y,p.y,f*f*(3-2*f))
      }
    }
  }
  // An automatic ramp must keep its crossing open even when the approach
  // is low enough to be classified as embankment away from the crossing.
  for (const [r, spans] of clearances) if (!r.base || r.base === 'auto')
    for (const p of tracks.get(r)!)
      if (spans.some(s => Math.abs(s.at - p.length) <= s.radius + 3.8 / scale)) p.bridge = true
  // Split precisely at the sidewalk seams, keeping splines and chainages intact.
  for (const node of nodes)
    for (const { route, at } of node.links) {
      const t = tracks.get(route)!
      const crossing = node.kind === 'crossing' ? crossingSpan(node, { route, at }) : undefined
      for (const d of crossing ? [crossing.from - 3, crossing.from, crossing.to, crossing.to + 3] : [at - node.radius, at + node.radius]) {
        if (d <= 0 || d >= t.at(-1)!.length) continue
        const i = t.findIndex((p) => p.length >= d)
        if (i > 0 && Math.min(t[i].length - d, d - t[i - 1].length) > 0.001)
          t.splice(i, 0, atDistance(t, d))
      }
      if (crossing) for (const p of t) if (p.length >= crossing.from && p.length <= crossing.to) p.y = node.y
    }
  return { junctions: nodes, clearances }
}
export function parkingBays(r: Route, t: Track, joints: Junction[], mouths: ParkingMouth[] = []) {
  const bays: (Node3 & { divider: Node3 })[] = []
  const angle = ((r.parkAngle ?? 45) * Math.PI) / 180
  const spacing = 3.1 / Math.sin(angle)
  for (const side of [-1, 1]) {
    if (!hasParking(r, side)) continue
    for (let d = 5; d < t.at(-1)!.length - 5; d += spacing) {
      if (joints.some((j) => j.links.some((l) => l.route === r && Math.abs(l.at - d) < j.radius + 5)))
        continue
      if (mouths.some(mouth => mouth.side === side && Math.abs(mouth.at - d) < mouth.half + spacing / 2 + 2.8 * Math.abs(Math.cos(angle))))
        continue
      const base = atDistance(t, d)
      if (isBridge(r, base)) continue
      const p = shift(base, side * (r.w / 2 + 3.75))
      const divider = shift(atDistance(t, d + spacing / 2), side * (r.w / 2 + 3.75))
      divider.angle += side * angle
      bays.push({ ...p, divider, angle: p.angle + side * angle })
    }
  }
  return bays
}
