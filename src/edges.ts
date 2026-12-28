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
export type Corner = { route: Route; kind: string; points: Track }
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

export function corners(tracks: Map<Route, Track>, junctions: Junction[]) {
  const curves: Corner[] = []
  for (const j of junctions) {
    if (!['junction', 'fork', 'exit'].includes(j.kind)) continue
    const arms = junctionArms(tracks, j)
    for (let i = 0; i < arms.length; i++) {
      const a = arms[i],
        b = arms[(i + 1) % arms.length]
      if (a.route === b.route && !j.continuation) continue
      const theta = (b.angle - a.angle + 2 * Math.PI) % (2 * Math.PI)
      if (theta < 0.68 || theta > (j.continuation?Math.PI*2-.68:Math.PI+.2)) continue
      const start = shift(a.p, a.dir * asphaltEdge(a.route, a.dir))
      const end = shift(b.p, -b.dir * asphaltEdge(b.route, -b.dir))
      const len = dist(start, end)
      if (len < 0.1 || len > j.radius * 2.7) continue
      const rim = fillet(start, end, a.angle, b.angle, Math.min(len * .43, j.radius * .65))
      for (const lane of bands(a.route, a.dir)) {
        const match = bands(b.route, -b.dir).find((v) => v.kind === lane.kind)
        if (!match) continue
        const from = lane.offset + 1.5 - asphaltEdge(a.route, a.dir)
        const to = match.offset + 1.5 - asphaltEdge(b.route, -b.dir)
        const points = rim.map((p, k) => shift(p, -lerp(from, to, k / (rim.length - 1))))
        curves.push({
          route: a.route,
          kind: lane.kind,
          points,
        })
      }
    }
  }
  return curves
}
