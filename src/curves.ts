import { type Knot, type Point, type Route, clamp, dist } from './model'
import { cubic, lever, resample, simple, split } from './planning'

export function pull(k: Knot, dx: number, dz: number, reverse = false) {
  const scale = (reverse ? -1 : 1) * Math.min(1, 1000 / (Math.hypot(dx, dz) || 1))
  k.outgoing = { x: dx * scale, z: dz * scale }
  k.incoming = { x: -dx * scale, z: -dz * scale }
}

export function previewLine(k: Knot[], smooth: boolean) {
  if (k.length < 2) return k
  const r: Route = { kind: 'foot', w: 1, points: [], knots: k, smooth }
  resample(r)
  return r.points
}

// Explicit tangents keep the closed seam independent of the array's first index.
export function ring(k: Knot[]) {
  return [k.at(-1)!, ...k, k[0], k[1]]
}

export function coast(k: Knot[]) {
  if (k.length < 3) return previewLine(k, false)
  const loop = ring(k)
  const steps = clamp(Math.floor(512 / k.length), 1, 24)
  return k.flatMap((_, i) => Array.from({ length: steps }, (_, j) => cubic(loop, i + 1, j / steps)))
}

export function simplifyOutline(points: Knot[]) {
  if (points.length <= 12 || points.some(k => k.incoming || k.outgoing)) return structuredClone(points)
  let eps = 3, k: Knot[]
  do {
    k = simple([...points, points[0]], eps).slice(0, -1)
    eps *= 1.5
  } while (k.length > 24)
  return k.length >= 3 ? k : structuredClone(points)
}

export function splitCoast(k: Knot[], index: number) {
  const loop = ring(k)
  split({ kind: 'foot', w: 1, points: [], knots: loop }, index + 1)
  return loop.slice(1, -2)
}

// Only write handles facing into the selection. Match the untouched curve
// at either end and scale each handle to its own span for uneven spacing.
export function smoothSection(k: Knot[], from: number, to: number, smooth = true, closed = false) {
  if (from === to) return
  if (closed && from > to) {
    // Rotate references so the chosen coast can span the ring's closing edge.
    smoothSection([...k.slice(from), ...k.slice(0,from)], 0, k.length-from+to, smooth, true)
    return
  }
  const a = Math.min(from, to), b = Math.max(from, to)
  const path = closed ? ring(k) : k
  const offset = closed ? 1 : 0
  for (let i = a; i <= b; i++) {
    const j = i + offset, p = path[j], prev = path[j - 1], next = path[j + 1]
    let left: Point = prev ?? p, right: Point = next ?? p
    if (i === a && prev) {
      left = lever(path, j, 'incoming', smooth)
      right = p
    } else if (i === b && next) {
      left = p
      right = lever(path, j, 'outgoing', smooth)
    } else if (prev && next) {
      const l = dist(prev, p) || 1, r = dist(p, next) || 1
      left = { x: (prev.x - p.x) / l, z: (prev.z - p.z) / l }
      right = { x: (next.x - p.x) / r, z: (next.z - p.z) / r }
    }
    const length = dist(left, right) || 1
    const handle = (sign: number, q: Point) => {
      const t = sign * Math.min(1000, dist(p, q) / 3) / length
      return { x: (right.x - left.x) * t, z: (right.z - left.z) * t }
    }
    if (i > a) p.incoming = handle(-1, prev)
    if (i < b) p.outgoing = handle(1, next)
  }
}
