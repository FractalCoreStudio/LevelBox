import { boundsOf } from './model'
import {
  type Project,
  type Point,
  STEP,
  N,
  noise,
  dist,
  lerp,
  clamp,
  rand,
  treeSite,
  addTree,
  edgeWidth,
  samplePath,
  nearRoad,
} from './model'
import { composeRivers } from './rivers'

export type IslandShape = 'free' | 'ellipse' | 'rectangle'
export type IslandRecipe = {
  seed: number
  variation: number
  peak: number
  beach: number
  trees: number
  outline: Point[]
}
export type IslandPreview = { project: Project; area: number; protected: boolean; count: number }
export const defaults = { seed: 42716, variation: 64, peak: 46, beach: 16, trees: 32 }
const ease = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}
export function boundary(shape: IslandShape, points: Point[]) {
  if (shape === 'free' || points.length < 2) return points.slice()
  const a = points[0],
    b = points.at(-1)!
  if (shape === 'rectangle') return [a, { x: b.x, z: a.z }, b, { x: a.x, z: b.z }]
  const x = (a.x + b.x) / 2,
    z = (a.z + b.z) / 2
  return Array.from({ length: 64 }, (_, i) => ({
    x: x + (a.x - x) * Math.cos((i * Math.PI) / 32),
    z: z + (a.z - z) * Math.sin((i * Math.PI) / 32),
  }))
}

// Distance to the nearest edge with an even-odd test for concave coastlines.
function field(p: Point[], x: number, z: number) {
  let inside = false,
    best = Infinity
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const a = p[j],
      b = p[i],
      dx = b.x - a.x,
      dz = b.z - a.z
    if (a.z > z !== b.z > z && x < a.x + (dx * (z - a.z)) / dz) inside = !inside
    const u = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1))
    best = Math.min(best, (x - a.x - dx * u) ** 2 + (z - a.z - dz * u) ** 2)
  }
  return (inside ? 1 : -1) * Math.sqrt(best)
}
function rounded(p: Point[], amount: number) {
  if (!amount || p.length > 160) return p
  const result: Point[] = []
  for (let i = 0; i < p.length; i++) {
    const a = p[i],
      b = p[(i + 1) % p.length]
    for (const t of [amount, 1 - amount]) result.push({ x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t) })
  }
  return result
}
const index = (x: number) => clamp(Math.round((x + 500) / STEP), 0, N)
const world = (i: number) => i * STEP - 500
const grid=(m:Project)=>{const {min,nx}=boundsOf(m),col=(x:number)=>clamp(Math.round((x-min)/STEP),0,nx),wx=(i:number)=>i*STEP+min;return {nx,col,wx,cell:(x:number,z:number)=>index(z)*(nx+1)+col(x)}}

// Pin existing lots and infrastructure to their original elevations. Soften
// the mask beyond the footprint to avoid a vertical seam against new terrain.
function protection(m: Project) {
  const {nx,col,wx}=grid(m)
  const keep = new Float32Array(m.heights.length)
  function pin(p: Point, r: number) {
    const margin = r + STEP * 4
    for (let j = index(p.z - margin); j <= index(p.z + margin); j++)
      for (let i = col(p.x - margin); i <= col(p.x + margin); i++) {
        const d = Math.hypot(wx(i) - p.x, world(j) - p.z)
        const k = j * (nx + 1) + i
        keep[k] = Math.max(keep[k], ease((margin - d) / (2 * STEP)))
      }
  }
  for (const o of m.objects) if (o.kind !== 'tree') pin(o, Math.hypot(o.w, o.d) * 0.5)
  for (const r of m.routes) {
    if (r.kind === 'river') continue
    for (const p of samplePath(r.points, STEP)) pin(p, Math.max(edgeWidth(r, 1), edgeWidth(r, -1)))
  }
  return keep
}

// Always start from the committed dry terrain. Repeated seed changes in
// preview therefore neither accumulate relief nor fill an existing river.
export function makeIsland(source: Project, recipe: IslandRecipe): IslandPreview | undefined {
  const { seed, peak, trees, beach, outline } = recipe
  if (outline.length < 3 || outline.length > 512) return
  const xs = outline.map((p) => p.x),
    zs = outline.map((p) => p.z)
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    z0 = Math.min(...zs),
    z1 = Math.max(...zs)
  const size = Math.min(x1 - x0, z1 - z0)
  if (size < STEP * 3) return
  const variation = recipe.variation / 100,
    amp = Math.min(58, size * 0.22) * variation
  const poly = rounded(rounded(outline, 0.24 * variation), 0.19 * variation)
  const shore = Math.min(beach, size * 0.2)
  const apron = clamp(size * 0.17, STEP * 4, 55)
  const pad = apron + amp + STEP
  const m = structuredClone(source),
    ground = m.ground ?? m.heights
  const {nx,col,wx,cell}=grid(m)
  const keep = protection(m),
    zone = new Uint8Array(ground.length)
  let core = 0,
    protectedArea = false
  const land: number[] = []
  for (let j = index(z0 - pad); j <= index(z1 + pad); j++)
    for (let i = col(x0 - pad); i <= col(x1 + pad); i++) {
      const x = wx(i),
        z = world(j),
        k = j * (nx + 1) + i
      const f = Math.max(24, size * 0.3)
      const n = (scale: number, key: number) => noise(x, z, f * scale, seed + key)
      const coast =
        field(poly, x, z) +
        amp * (n(1, 1) * 0.64 + n(0.46, 2) * 0.34 + n(0.23, 3) * 0.17 + n(0.11, 4) * 0.08)
      if (coast <= -apron) continue
      if (keep[k] > 0.01) protectedArea = true
      if (keep[k] === 1) continue
      // A band of water separates an island from pre-existing land even on
      // an empty flat map. In open water blend back to the original seabed.
      const blend = ease((coast + apron) / (apron * 0.53)) * (1 - keep[k])
      const ridge = 0.74 + 0.35 * n(1.3, 25) + 0.24 * n(0.71, 28) + 0.12 * n(0.37, 31) + 0.052 * n(0.16, 32)
      const inland = ease((coast - shore * 0.48) / Math.max(12, size * 0.34))
      const y =
        coast < 0
          ? Math.min(0, -12 * ease(-coast / 18) + coast * 0.28)
          : Math.min(
              peak,
              Math.min(1, coast / shore) * 4.4 + Math.max(0, peak - 4.4) * inland * Math.max(0.14, ridge),
            )
      ground[k] = +clamp(lerp(ground[k], y, blend), -36, 390).toFixed(2)
      zone[k] = 1
      if (coast > 0 && keep[k] < 0.1) {
        land.push(k)
        core = Math.max(core, coast)
      }
    }
  if (core < STEP || land.length < 7) return
  composeRivers(m)
  const dry = land.filter((k) => m.heights[k] > 0)
  if (dry.length < 7) return
  m.objects = m.objects.filter((o) => o.kind !== 'tree' || (!zone[cell(o.x, o.z)] && treeSite(m, o, o.w)))
  const before = m.objects.length
  const rng = rand(seed + 1793)
  for (const k of dry) {
    if (m.objects.length >= 15000) break
    const x = wx(k % (nx + 1)),
      z = world(Math.floor(k / (nx + 1)))
    if (m.heights[k] < 4 || rng() > (trees / 100) * 0.24 || noise(x, z, 38, seed + 64) < 0.24 - trees / 140)
      continue
    const p = { x: x + (rng() - 0.5) * STEP, z: z + (rng() - 0.5) * STEP }
    if (!nearRoad(m, p, 6) && !m.objects.some((o) => dist(o, p) < 6)) addTree(m, p, rng)
  }
  m.islandRecipe = structuredClone(recipe)
  return {
    project: m,
    area: dry.length * ((STEP * m.settings.size) / 1000) ** 2,
    protected: protectedArea,
    count: m.objects.length - before,
  }
}
