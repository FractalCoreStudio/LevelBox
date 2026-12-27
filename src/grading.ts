import { boundsOf } from './model'
import { type Route, type Project, STEP, N, lerp, clamp, edgeWidth } from './model'
import type { Track, Node3, Junction } from './network'

// Distance-based filtering preserves a plane and ignores the density of spline
// control points. Reflect the gradient at each boundary, keeping the endpoints.
function smooth(t: Track, values: number[], radius: number) {
  const n = t.length - 1
  return t.map((p, i) => {
    if (i === 0 || i === n) return values[i]
    let sum = 0,
      total = 0
    const add = (y: number, x: number, ds: number) => {
      const w = ds * Math.max(0, 1 - ((x - p.length) / radius) ** 2) ** 3
      total += w
      sum += y * w
    }
    for (let j = i; j >= 0 && p.length - t[j].length < radius; j--) sample(j)
    for (let j = i + 1; j <= n && t[j].length - p.length < radius; j++) sample(j)
    function sample(j: number) {
      const ds = (t[Math.min(n, j + 1)].length - t[Math.max(0, j - 1)].length) / 2
      add(values[j], t[j].length, ds)
      if (p.length < radius) add(2 * values[0] - values[j], -t[j].length, ds)
      if (t[n].length - p.length < radius) add(2 * values[n] - values[j], 2 * t[n].length - t[j].length, ds)
    }
    return total ? sum / total : values[i]
  })
}
const ease = (v: number) => {
  const u = clamp(v)
  return u * u * (3 - 2 * u)
}
const grade = (r: Route) => (r.kind === 'rail' ? 0.093 : 0.185)

// A pair of envelopes allows both cuts and fills. An isolated ridge no longer
// lifts an entire neighbourhood and a gully need not drag down the approaches.
export function layGrade(t: Track, r: Route, scale: number) {
  if (t.length < 2) return
  const n = t.length - 1,
    len = t[n].length
  const limit = grade(r)
  const raw = t.map((p) => Math.max(3.2, p.ground + 1))
  const ramp = (d: number) => lerp(r.startHeight ?? 0, r.endHeight ?? 0, d / len) / scale
  if (r.base === 'bridge') {
    for (const p of t) {
      p.y = lerp(raw[0], raw[n], p.length / len) + ramp(p.length)
      p.bridge = true
    }
    return
  }
  // Straight chords between banks, independent of underwater samples.
  for (let i = 1; i < n; i++) {
    if (t[i].ground >= 2) continue
    const j = i - 1
    while (i < n && t[i].ground < 2) i++
    for (let k = j + 1; k < i; k++)
      raw[k] = lerp(raw[j], raw[i], (t[k].length - t[j].length) / (t[i].length - t[j].length))
  }
  const radius = r.kind === 'rail' ? 54 : 32
  const upper = smooth(t, raw, radius),
    lower = upper.slice()
  for (const dir of [1, -1]) {
    for (let i = dir === 1 ? 1 : n - 1; i >= 0 && i <= n; i += dir) {
      const ds = Math.abs(t[i].length - t[i - dir].length) * limit
      upper[i] = Math.max(upper[i], upper[i - dir] - ds)
      lower[i] = Math.min(lower[i], lower[i - dir] + ds)
    }
  }
  // Stay close to habitable ground. High peaks are excavated and the bottom
  // envelope carries slightly more weight than the top in mountainous terrain.
  const profile = smooth(
    t,
    upper.map((y, i) => Math.max(3.2, lerp(lower[i], y, 0.32))),
    radius,
  )
  t.forEach((v, i) => {
    v.y = profile[i] + ramp(v.length)
  })
  classify(t, r)
}

function classify(t: Track, r: Route) {
  if (r.base === 'bridge' || r.base === 'solid' || r.base === 'slope') return
  // Only a sustained gap warrants a viaduct. Continue a span until the
  // abutment is close to grade, and join gaps shorter than one pier bay.
  let last = -1
  for (const p of t) p.bridge = false
  for (let i = 0; i < t.length; i++) {
    const p = t[i]
    if (p.ground > 0 && p.y - p.ground < 6) continue
    let start = i,
      wet = false
    while (start > 0 && t[start - 1].y - t[start - 1].ground > 2.7) start--
    while (i < t.length && (t[i].ground <= 0 || t[i].y - t[i].ground > 2.7)) {
      if (t[i].ground <= 0) wet = true
      i++
    }
    if (!wet && t[i - 1].length - t[start].length < 18) continue
    if (last >= 0 && t[start].length - t[last].length < 15) start = last
    for (let j = start; j < i; j++) t[j].bridge = true
    last = i - 1
  }
}

export function approachGrades(tracks: Map<Route, Track>, nodes: Junction[]) {
  type Stop = { node: Junction; at: number; run: number }
  const stops = new Map<Route, Stop[]>()
  for (const node of nodes) {
    let total = 0,
      weight = 0
    for (const { route, at } of node.links) {
      const t = tracks.get(route)!
      const run = node.radius + 3
      if (!stops.has(route)) stops.set(route, [])
      stops.get(route)!.push({ node, at, run })
      const w = route.base === 'bridge' ? 8 : route.kind === 'rail' ? 2 : 1
      for (const p of t)
        if (Math.abs(p.length - at) < run) {
          total += p.y * w
          weight += w
        }
    }
    if (weight) node.y = total / weight
  }
  // Fit nearby junctions together. Each transition needs room for a zero
  // tangent at both ends, including rows of tightly spaced intersections.
  for (const list of stops.values()) list.sort((a, b) => a.at - b.at)
  for (let k = 0; k < 64; k++) {
    let largest = 0
    for (const [r, list] of stops)
      for (let i = 1; i < list.length; i++) {
        const a = list[i - 1],
          b = list[i]
        const limit = Math.max(0, b.at - a.at - a.run - b.run) * grade(r) * 0.64
        const d = b.node.y - a.node.y,
          delta = (d - clamp(d, -limit, limit)) / 2
        largest = Math.max(largest, Math.abs(delta))
        a.node.y += delta
        b.node.y -= delta
      }
    if (largest < 0.00001) break
  }
  for (const [r, list] of stops) {
    const t = tracks.get(r)!
    const original = t.map((p) => p.y)
    const radius = r.kind === 'rail' ? 82 : 51
    let i = 0
    for (const [k, p] of t.entries()) {
      while (i < list.length && list[i].at < p.length) i++
      const a = list[i - 1],
        b = list[i]
      const u = a ? p.length - a.at - a.run : Infinity,
        v = b ? b.at - p.length - b.run : Infinity
      if (u <= 0 || v <= 0) {
        p.y = u < v ? a.node.y : b.node.y
        continue
      }
      const blend = (s: Stop, d: number) =>
        ease(d / Math.max(radius, (Math.abs(original[k] - s.node.y) * 1.6) / grade(r)))
      if (a && b) {
        const base = lerp(a.node.y, b.node.y, ease(u / (u + v)))
        p.y = lerp(base, original[k], blend(a, u) * blend(b, v))
      } else {
        const s = a ?? b
        const travel = a ? t.at(-1)!.length - a.at - a.run : b.at - b.run
        const f = Math.min(u, v)
        const fixed = a ? r.endHeight : r.startHeight
        p.y = lerp(s.node.y, original[k], fixed ? Math.max(blend(s, f), ease(f / travel)) : blend(s, f))
      }
    }
    const fair = smooth(
      t,
      t.map((p) => p.y),
      r.kind === 'rail' ? 29 : 23,
    )
    t.forEach((p, k) => {
      p.y = fair[k]
    })
    classify(t, r)
  }
}

// Earthwork is a derived render surface. Editing or removing a route never
// bakes its excavation into the user's heightmap. Water and lower decks win.
export function gradedSurface(m: Project, tracks: Map<Route, Track>) {
  const surface = { ...m, heights: m.heights.slice() }
  const top = new Float64Array(m.heights.length).fill(Infinity)
  const {min:xMin,nx}=boundsOf(m)
  const col=(v:number)=>clamp(Math.round((v-xMin)/STEP),0,nx)
  const index = (v: number) => clamp(Math.round((v + 500) / STEP), 0, N)
  for (const [r, t] of tracks) {
    if (r.kind !== 'road' && r.kind !== 'rail') continue
    const left = edgeWidth(r, -1) + 0.7,
      right = edgeWidth(r, 1) + 0.7
    const radius = Math.max(left, right) + STEP * 1.56
    for (let i = 1; i < t.length; i++) {
      const a = t[i - 1],
        b = t[i],
        dx = b.x - a.x,
        dz = b.z - a.z
      const len = Math.hypot(dx, dz)
      if (!len) continue
      for (let j = index(a.z - radius); j <= index(a.z + radius); j++)
        for (let k = col(a.x - radius); k <= col(a.x + radius); k++) {
          const id = j * (nx + 1) + k,
            h = m.heights[id]
          if (h <= 0) continue
          const x = k * STEP + xMin - a.x,
            z = j * STEP - 500 - a.z
          const d = (x * dx + z * dz) / len
          if (d < -STEP * 1.55 || d > len + STEP * 1.55) continue
          const u = (z * dx - x * dz) / len
          const beyond = Math.max(0, Math.abs(u) - (u < 0 ? left : right))
          const margin = Math.hypot(beyond, d - clamp(d, 0, len))
          if (margin > STEP * 1.55) continue
          const y = lerp(a.y, b.y, clamp(d / len))
          const weight = ease((margin - STEP * 1.27) / (STEP * 0.28))
          const under = lerp(y - 0.92, h, weight)
          if (under >= top[id]) continue
          top[id] = under
          const bridge = a.bridge || b.bridge || r.base === 'bridge'
          const target = bridge ? Math.min(h, under) : clamp(h, lerp(y - 1.35, h, weight), under)
          surface.heights[id] = target
        }
    }
  }
  // At a bend protect all four corners of each crossed grid cell.
  for (const [r, t] of tracks)
    if (r.kind === 'road' || r.kind === 'rail')
      for (const p of t) {
        const max = edgeWidth(r, 1) + 0.8,
          min = -edgeWidth(r, -1) - 0.8
        const steps = Math.ceil((max - min) / 2)
        for (let k = 0; k <= steps; k++) {
          const v = lerp(min, max, k / steps)
          const ix = clamp(Math.floor((p.x - v * Math.sin(p.angle) - xMin) / STEP), 0, nx - 1)
          const iz = clamp(Math.floor((p.z + v * Math.cos(p.angle) + 500) / STEP), 0, N - 1)
          for (const offset of [0, 1, nx + 1, nx + 2]) {
            const cell = iz * (nx + 1) + ix + offset
            surface.heights[cell] = Math.min(surface.heights[cell], p.y - 0.45)
          }
        }
      }
  // Cut and fill individual lots on dry ground only. Respect road and path ceilings.
  const padHeights=surface.heights.slice()
  const best=new Float64Array(padHeights.length).fill(Infinity)
  for(const o of m.objects){
    if(!['house','tower','shop','konbini','fuel','station','stop'].includes(o.kind)||Math.abs(o.offset??0)>.001)continue
    const radius=Math.hypot(o.w,o.d)*.5+3*STEP, c=Math.cos(o.angle), s=Math.sin(o.angle)
    const cells=[], heights=[]
    for(let j=index(o.z-radius);j<=index(o.z+radius);j++)for(let i=col(o.x-radius);i<=col(o.x+radius);i++){
      const x=i*STEP+xMin-o.x,z=j*STEP-500-o.z,id=j*(nx+1)+i
      const u=Math.abs(c*x+s*z)-o.w/2,v=Math.abs(c*z-s*x)-o.d/2
      const d=Math.hypot(Math.max(0,u),Math.max(0,v))+Math.min(0,Math.max(u,v))
      if(d>STEP*2.35||surface.heights[id]<=0)continue
      if(d<=STEP*.8)heights.push(surface.heights[id])
      cells.push({id,d})
    }
    if(!heights.length)continue
    heights.sort((a,b)=>a-b)
    const floor=heights[Math.floor((heights.length-1)*.36)]
    for(const {id,d} of cells){
      if(d>=best[id])continue
      best[id]=d
      const h=surface.heights[id]
      const blend=ease((d-STEP*1.12)/(STEP*1.23))
      const graded=lerp(floor,h,blend)
      padHeights[id]=Number.isFinite(top[id]) ? Math.min(h,graded) : graded
    }
  }
  surface.heights=padHeights
  return surface
}
