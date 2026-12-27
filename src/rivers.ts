import {
  type Project,
  type Point,
  type Route,
  type Settings,
  STEP,
  N,
  clamp,
  initial,
  lerp,
  noise,
  rand,
} from './model'
import { resample } from './planning'

export const minWidth = 12,
  maxWidth = 180
export function generatedRiver(s: Settings): Route | undefined {
  if (!['coast', 'valley'].includes(s.land) || s.water < 8) return
  const phase = s.seed === initial.seed ? 0 : rand(s.seed)() * 6.28
  const w = Math.round(clamp(53 + (s.water - 35) * 0.95, minWidth, 100))
  const r: Route = {
    id: 'river' + s.seed,
    kind: 'river',
    w,
    depth: 13,
    bank: 26,
    smooth: true,
    knots: [],
    points: [],
  }
  for (let z = -500; z <= (s.land === 'coast' ? 400 : 500); z += 50) {
    let x = 20 + Math.sin(z / 89 + phase) * 75 + Math.sin(z / 44 + 0.5 * phase) * 18
    x += 27 * noise(x, z, 121, s.seed)
    const reach = s.land === 'coast' ? clamp((z - 140) / 222) : 0
    const width = Math.round(
      clamp(w + 12 * noise(x, z, 96, s.seed) + 110 * reach * reach * (3 - 2 * reach), minWidth, maxWidth),
    )
    r.knots!.push({ x, z, width })
  }
  if (!reduceRiver(r, 14)) resample(r)
  return r
}

// Closest point on a segment and the bank radius at that position.
function edge(r: Route, i: number, x: number, z: number) {
  const a = r.points[i - 1],
    b = r.points[i],
    dx = b.x - a.x,
    dz = b.z - a.z
  const u = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1))
  const radius = lerp(a.width ?? r.w, b.width ?? r.w, u) * 0.5
  return { radius, d: Math.hypot(x - a.x - u * dx, z - a.z - u * dz) }
}

export function pickRiver(m: Project, p: Point, margin = 0) {
  let result: Route | undefined,
    best = Infinity
  for (const r of m.routes) {
    if (r.kind !== 'river') continue
    for (let i = 1; i < r.points.length; i++) {
      const { d, radius } = edge(r, i, p.x, p.z)
      if (d < best && d <= radius + margin) {
        best = d
        result = r
      }
    }
  }
  return result
}

// Rebuild from dry ground, never from a previous cut. Overlaps always use the
// lower bed, so changing route order cannot leave holes or refill a tributary.
export function composeRivers(m: Project) {
  const rivers = m.routes.filter((r) => r.kind === 'river')
  if (!rivers.length) {
    if (m.ground) {
      m.heights = m.ground
      delete m.ground
    }
    return
  }
  const ground = (m.ground ??= m.heights.slice())
  const out = (m.heights = ground.slice())
  for (const r of rivers) {
    const bank = r.bank ?? 18,
      depth = r.depth ?? 12
    for (let i = 1; i < r.points.length; i++) {
      const a = r.points[i - 1],
        b = r.points[i]
      const margin = Math.max(a.width ?? r.w, b.width ?? r.w) * 0.5 + bank
      const start = (u: number, v: number) => Math.max(0, Math.ceil((Math.min(u, v) - margin + 500) / STEP))
      const end = (u: number, v: number) => Math.min(N, Math.floor((Math.max(u, v) + margin + 500) / STEP))
      const x0 = start(a.x, b.x),
        x1 = end(a.x, b.x),
        z0 = start(a.z, b.z),
        z1 = end(a.z, b.z)
      for (let j = z0; j <= z1; j++)
        for (let k = x0; k <= x1; k++) {
          const idx = j * (N + 1) + k,
            h = ground[idx]
          const { d, radius } = edge(r, i, k * STEP - 500, j * STEP - 500)
          if (d >= radius + bank) continue
          const t = clamp((d - radius) / bank)
          const y = d <= radius ? -depth * (1 - (d / radius) ** 2) : h * t * (2 - t)
          if (y < out[idx]) out[idx] = Math.round(y * 100) / 100
        }
    }
  }
}

export function bankNormal(points: Point[], i: number) {
  const p = points[i],
    a = points[i - 1] ?? p,
    b = points[i + 1] ?? p
  const angle = Math.atan2(b.z - a.z, b.x - a.x)
  return { x: -Math.sin(angle), z: Math.cos(angle) }
}

// Preserve meaningful bends and changes of bank radius, even on straight reaches.
// Work on control points only. Mesh sampling stays dense and independent.
export function reduceRiver(r: Route, tolerance = 12) {
  const k = r.knots!
  if (k.length < 3) return 0
  const keep = new Set([0, k.length - 1]),
    work = [[0, k.length - 1]]
  while (work.length) {
    const [a, b] = work.pop()!,
      start = k[a],
      end = k[b],
      dx = end.x - start.x,
      dz = end.z - start.z
    let best = tolerance,
      cut = -1
    for (let i = a + 1; i < b; i++) {
      const v = k[i],
        u = clamp(((v.x - start.x) * dx + (v.z - start.z) * dz) / (dx * dx + dz * dz || 1))
      const deviation = Math.hypot(v.x - start.x - u * dx, v.z - start.z - u * dz)
      const widthError = Math.abs((v.width ?? r.w) - lerp(start.width ?? r.w, end.width ?? r.w, u)) / 2
      const error = deviation + widthError
      if (error > best) {
        best = error
        cut = i
      }
    }
    if (cut > 0) {
      keep.add(cut)
      work.push([a, cut], [cut, b])
    }
  }
  if (keep.size === k.length) return 0
  r.knots = k.filter((_, i) => keep.has(i))
  for (let i = 0; i < k.length; i++)
    if (keep.has(i)) {
      if (!keep.has(i - 1)) delete k[i].incoming
      if (!keep.has(i + 1)) delete k[i].outgoing
    }
  resample(r)
  return k.length - keep.size
}
