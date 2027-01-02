import { boundsOf } from './model'
import { type Route, type Project, STEP, lerp, clamp, edgeWidth } from './model'
import type { Track, Node3, Junction } from './network'
import { pathEdge, pathProfile, type Section } from './paths'
import { smoothProfile } from './profiles'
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
  const clearance=r.kind==='rail'? .58 : .16
  const raw = t.map((p) => Math.max(p.ground<.4 || r.base==='bridge'?3.2:.55, p.ground + clearance))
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
  const upper = smoothProfile(t, raw, radius),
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
  const profile = smoothProfile(
    t,
    upper.map((y, i) => Math.max(t[i].ground<=0 ? 2.4 : .55, lerp(lower[i], y, 0.32))),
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
    if (p.ground > 0 && p.y - p.ground < (r.kind === 'rail' ? 8 : 10)) continue
    let start = i,
      wet = false
    while (start > 0 && t[start - 1].y - t[start - 1].ground > 2.7) start--
    while (i < t.length && (t[i].ground <= 0 || t[i].y - t[i].ground > 2.7)) {
      if (t[i].ground <= 0) wet = true
      i++
    }
    if (!wet && t[i - 1].length - t[start].length < 27) continue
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
    const fair = smoothProfile(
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
export function gradedSurface(m: Project, tracks: Map<Route, Track>, paths?: Map<Route, Section[]>) {
  const surface = { ...m, heights: m.heights.slice() }
  const top = new Float64Array(m.heights.length).fill(Infinity)
  const {min:xMin,nx,north,nz}=boundsOf(m)
  const col=(v:number)=>clamp(Math.round((v-xMin)/STEP),0,nx)
  const index = (v: number) => clamp(Math.round((v - north) / STEP), 0, nz)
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
            z = j * STEP + north - a.z
          const d = (x * dx + z * dz) / len
          if (d < -STEP * 1.55 || d > len + STEP * 1.55) continue
          const u = (z * dx - x * dz) / len
          const beyond = Math.max(0, Math.abs(u) - (u < 0 ? left : right))
          const margin = Math.hypot(beyond, d - clamp(d, 0, len))
          if (margin > STEP * 1.55) continue
          const y = lerp(a.y, b.y, clamp(d / len))
          const weight = ease((margin - STEP * 1.27) / (STEP * 0.28))
          // Project along the local grade to keep uphill grid corners close to the deck.
          const slope = (b.y-a.y)/len
          const pad = r.kind==='rail'?.46:.125
          const atEnd = (i===1 && d<0) || (i===t.length-1 && d>len)
          const profileY=y+(atEnd?0:slope*(d-clamp(d,0,len)))
          const under = lerp(profileY-pad, h, weight)
          if (under >= top[id]) continue
          top[id] = under
          const bridge = a.bridge || b.bridge || r.base === 'bridge'
          const target = bridge ? Math.min(h, under) : clamp(h, lerp(profileY-pad-.14, h, weight), under)
          surface.heights[id] = target
        }
    }
  }
  // At a bend protect all four corners of each crossed grid cell.
  for (const [r, t] of tracks)
    if (r.kind === 'road' || r.kind === 'rail')
      for (const [i,p] of t.entries()) {
        const a=t[Math.max(0,i-1)], b=t[Math.min(i+1,t.length-1)]
        const slope=(b.y-a.y)/(b.length-a.length||1)
        const max = edgeWidth(r, 1) + 0.8,
          min = -edgeWidth(r, -1) - 0.8
        const steps = Math.ceil((max - min) / 2)
        for (let k = 0; k <= steps; k++) {
          const v = lerp(min, max, k / steps)
          const ix = clamp(Math.floor((p.x - v * Math.sin(p.angle) - xMin) / STEP), 0, nx - 1)
          const iz = clamp(Math.floor((p.z + v * Math.cos(p.angle) - north) / STEP), 0, nz - 1)
          for (const offset of [0, 1, nx + 1, nx + 2]) {
            const cell = iz * (nx + 1) + ix + offset
            const dx=xMin+STEP*(cell%(nx+1))-p.x,dz=north+STEP*Math.floor(cell/(nx+1))-p.z
            const tangent=dx*Math.cos(p.angle)+dz*Math.sin(p.angle)
            const boundary=ix===0||ix===nx-1||iz===0||iz===nz-1
            const limit=p.y+(boundary?Math.min(0,slope*tangent):slope*tangent)-.105
            surface.heights[cell] = Math.min(surface.heights[cell], limit)
          }
        }
      }
  // Protect semicircular caps and the curb wrapping the tip.
  for(const [r,t] of tracks)if(r.kind==='road')for(const [p,dir] of [[t[0],-1],[t.at(-1)!,1]] as const){
    const R=Math.max(edgeWidth(r,1),edgeWidth(r,-1))+.7+STEP*Math.SQRT2
    for(let j=index(p.z-R);j<=index(p.z+R);j++)for(let i=col(p.x-R);i<=col(p.x+R);i++){
      const dx=xMin+i*STEP-p.x,dz=north+j*STEP-p.z,id=j*(nx+1)+i
      if(Math.hypot(dx,dz)>R||dir*(dx*Math.cos(p.angle)+dz*Math.sin(p.angle))< -STEP)continue
      top[id]=Math.min(top[id],p.y-.11)
      surface.heights[id]=Math.min(surface.heights[id],top[id])
    }
  }
  // Cut and fill individual lots on dry ground only. Respect road and path ceilings.
  const padHeights=surface.heights.slice()
  const best=new Float64Array(padHeights.length).fill(Infinity)
  for(const o of m.objects){
    if(!['house','tower','shop','konbini','fuel','station','stop','parking'].includes(o.kind)||Math.abs(o.offset??0)>.001)continue
    const radius=Math.hypot(o.w,o.d)*.5+3*STEP, c=Math.cos(o.angle), s=Math.sin(o.angle)
    const cells=[], heights=[]
    for(let j=index(o.z-radius);j<=index(o.z+radius);j++)for(let i=col(o.x-radius);i<=col(o.x+radius);i++){
      const x=i*STEP+xMin-o.x,z=j*STEP+north-o.z,id=j*(nx+1)+i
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
      padHeights[id]=Number.isFinite(top[id]) ? h : graded
    }
  }
  surface.heights=padHeights
  const walkways = paths ? m.routes.filter(r => r.kind === 'foot' || r.kind === 'bike') : []
  if (paths && walkways.length) {
    const adjusted = padHeights.slice()
    const touched = new Float64Array(padHeights.length).fill(Infinity)
    const protectDeck = (a: ReturnType<typeof pathEdge>, b: typeof a, c: typeof a, cycle: boolean) => {
      const dx = b.x - a.x, dz = b.z - a.z, ex = c.x - a.x, ez = c.z - a.z
      const area = dx * ez - dz * ex
      if (Math.abs(area) < 1e-8) return
      const gx = ((b.y - a.y) * ez - (c.y - a.y) * dz) / area
      const gz = (dx * (c.y - a.y) - ex * (b.y - a.y)) / area
      const left = clamp(Math.floor((Math.min(a.x, b.x, c.x) - xMin) / STEP), 0, nx - 1)
      const right = clamp(Math.floor((Math.max(a.x, b.x, c.x) - xMin) / STEP), 0, nx - 1)
      const northRow = clamp(Math.floor((Math.min(a.z, b.z, c.z) - north) / STEP), 0, nz - 1)
      const southRow = clamp(Math.floor((Math.max(a.z, b.z, c.z) - north) / STEP), 0, nz - 1)
      for (let j = northRow; j <= southRow; j++) for (let k = left; k <= right; k++) {
        const x = xMin + k * STEP, z = north + j * STEP
        const id = j * (nx + 1) + k, stride = nx + 1
        for (const reverse of [false, true]) {
          const x0 = reverse ? x + STEP : x, z0 = reverse ? z + STEP : z, step = reverse ? -STEP : STEP
          const corners = reverse ? [id + stride + 1, id + stride, id + 1] : [id, id + 1, id + stride]
          const movable = corners.map(i => padHeights[i] > 0 && top[i] === Infinity && best[i] > STEP)
          if (!cycle && !movable.some(Boolean)) continue
          const ceiling = (u: number, v: number) => a.y + gx * (x0 + u * step - a.x) + gz * (z0 + v * step - a.z) - .12
          if (adjusted[corners[0]] <= ceiling(0, 0) && adjusted[corners[1]] <= ceiling(1, 0) && adjusted[corners[2]] <= ceiling(0, 1)) continue
          // Clip the two planar surfaces in XZ. Any high point in their overlap
          // is at a vertex of this polygon, regardless of the terrain diagonal.
          let poly = [a, b, c].map(p => ({ u: (p.x - x0) / step, v: (p.z - z0) / step }))
          const edges: ((p: { u: number; v: number }) => number)[] = [p => p.u, p => p.v, p => 1 - p.u - p.v]
          for (const edge of edges) {
            const input = poly
            poly = []
            for (const [i, p] of input.entries()) {
              const q = input[i + 1] ?? input[0], f = edge(p), g = edge(q)
              if (f >= 0) poly.push(p)
              if ((f < 0 && g > 0) || (f > 0 && g < 0)) {
                const t = f / (f - g)
                poly.push({ u: lerp(p.u, q.u, t), v: lerp(p.v, q.v, t) })
              }
            }
          }
          for (const {u, v} of poly) {
            const weights = [Math.max(0, 1 - u - v), Math.max(0, u), Math.max(0, v)]
            const ground = corners.reduce((sum, i, n) => sum + weights[n] * adjusted[i], 0)
            const cut = ground - ceiling(u, v)
            if (cut <= 0) continue
            const free = weights.reduce((sum, w, n) => sum + (movable[n] ? w * w : 0), 0)
            // A narrow path may share a cell with the road apron. Shave the
            // high corner there too, rather than excavating a remote corner
            // that contributes almost nothing at this point on the deck.
            const share = cycle && free < .5
            const canCut = (n: number) => movable[n] || share && padHeights[corners[n]] > 0
            const total = share ? weights.reduce((sum, w, n) => sum + (canCut(n) ? w * w : 0), 0) : free
            if (total < .025) continue
            for (const [n, i] of corners.entries()) if (canCut(n))
              adjusted[i] = cycle ? Math.max(.01, adjusted[i] - cut * weights[n] / total) : adjusted[i] - cut * weights[n] / total
          }
        }
      }
    }
    for (const r of walkways) {
      const { profile } = pathProfile(surface, r, tracks, m)
      paths.set(r, profile)
      if (r.stairs === 'manual') continue
      const radius = r.w / 2 + STEP * 1.65
      for (let i = 1; i < profile.length; i++) {
        const a = profile[i - 1], b = profile[i]
        const dx = b.x - a.x, dz = b.z - a.z, run = b.length - a.length
        if (run < .001) continue
        for (let j = index(Math.min(a.z, b.z) - radius); j <= index(Math.max(a.z, b.z) + radius); j++) {
          for (let k = col(Math.min(a.x, b.x) - radius); k <= col(Math.max(a.x, b.x) + radius); k++) {
            const id = j * (nx + 1) + k
            const h = padHeights[id]
            if (h <= 0 || top[id] < Infinity || best[id] <= STEP) continue
            const x = k * STEP + xMin - a.x, z = j * STEP + north - a.z
            const along = (x * dx + z * dz) / run
            const across = (z * dx - x * dz) / run
            const margin = Math.hypot(Math.max(0, Math.abs(across) - r.w / 2), along - clamp(along, 0, run))
            if (margin >= radius - r.w / 2 || margin >= touched[id]) continue
            touched[id] = margin
            const weight = ease((margin - STEP * 1.28) / (STEP * .37))
            const slope = (b.y-a.y) / run
            const endpoint = r.kind === 'bike' && (i === 1 && a.lip && along < 0 ||
              i === profile.length - 1 && b.lip && along > run)
            const level = a.y + slope * (endpoint ? clamp(along, 0, run) : along) +
              lerp(a.bank??0,b.bank??0,clamp(along/run))*across - .17
            adjusted[id] = lerp(level,h,weight)
          }
        }
      }
    }
    for (const [r, profile] of paths) {
      if (r.stairs === 'manual') continue
      for (let i = 1; i < profile.length; i++) {
        const a = profile[i - 1], b = profile[i]
        const leftA = pathEdge(a, -r.w / 2), rightA = pathEdge(a, r.w / 2)
        const leftB = pathEdge(b, -r.w / 2), rightB = pathEdge(b, r.w / 2)
        protectDeck(leftA, rightA, rightB, r.kind === 'bike')
        protectDeck(rightB, leftB, leftA, r.kind === 'bike')
      }
    }
    surface.heights = adjusted
  }
  return surface
}
