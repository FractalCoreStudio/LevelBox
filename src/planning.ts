import { boundsOf,onMap } from './model'
import { portalY } from './tunnels'
import { roadProfile, atDistance, type Junction } from './network'
import {
  type Item,
  type Route,
  type Point,
  type Project,
  type Region,
  type Profile,
  type Knot,
  type Sample,
  lerp,
  treeSite,
  STEP,
  clamp,
  dist,
  samplePath,
  edgeWidth,
  height,
  nearest,
  roadDistance,
} from './model'
export const routeType = (r: Route) => r.kind === 'road' || r.kind === 'rail'
export const isBuilding = (o: Item) =>
  ['shop', 'house', 'tower', 'konbini', 'fuel', 'station', 'parking', 'stop', 'plaza'].includes(o.kind)
export function preset(region: Region): Profile & Partial<Route> {
  return {
    region,
    traffic: ['jp', 'gb'].includes(region) ? 'left' : 'right',
    limit: region === 'jp' ? 40 : region === 'gb' ? 48 : region === 'us' ? 56 : 50,
    w: region === 'jp' ? 10 : region === 'us' ? 18 : region === 'gb' ? 12 : 14,
    lanes: 2,
    forwardLanes: 1,
    left: 'foot',
    right: 'foot',
    parking: 'none',
    parkAngle: 45,
    line: region === 'us' ? 'double' : region === 'jp' ? 'solid' : 'dash',
    arrows: true,
    crosswalk: true,
    lamps: false,
  }
}
export const uid = () => Math.random().toString(36).slice(2, 12)
export function identify(m: Project) {
  for (const r of m.routes) r.id ??= 'r' + uid()
  for (const o of m.objects) {
    o.id ??= 'o' + uid()
    if (isBuilding(o))
      o.role ??=
        o.kind === 'shop' || o.kind === 'konbini'
          ? 'shop'
          : o.kind === 'house' || o.kind === 'tower'
            ? 'home'
            : 'service'
  }
}
export function simple(p: Point[], eps = 2.2): Knot[] {
  if (p.length <= 2) return p.map(({ x, z }) => ({ x, z }))
  const keep = new Set([0, p.length - 1]),
    work = [[0, p.length - 1]]
  while (work.length) {
    const [a, b] = work.pop()!
    let best = eps,
      split = 0
    const line: Route = { kind: 'road', points: [p[a], p[b]], w: 1 }
    for (let i = a + 1; i < b; i++) {
      const d = nearest(p[i], line).d
      if (d > best) {
        best = d
        split = i
      }
    }
    if (split) {
      keep.add(split)
      work.push([a, split], [split, b])
    }
  }
  return p.filter((_, i) => keep.has(i)).map(({ x, z }) => ({ x, z }))
}
export function knots(r: Route) {
  return r.knots ?? simple(r.points)
}
export function lever(k: Knot[], i: number, side: 'incoming' | 'outgoing', smooth = true) {
  const a = k[i],
    sign = side === 'incoming' ? -1 : 1,
    b = k[i + sign] ?? a,
    c = smooth ? (k[i - sign] ?? a) : a
  const factor = dist(a, b) / Math.max(0.001, 3 * dist(c, b))
  const v = a[side] ?? { x: (b.x - c.x) * factor, z: (b.z - c.z) * factor }
  return { x: a.x + v.x, z: a.z + v.z }
}
export function cubic(k: Knot[], i: number, u: number, smooth = true): Point {
  const a = k[i],
    d = k[i + 1],
    b = lever(k, i, 'outgoing', smooth),
    c = lever(k, i + 1, 'incoming', smooth),
    v = 1 - u
  // Handles may bow past the anchors, including on an added tile.
  const left = -500 - Math.ceil(Math.max(0, -500 - Math.min(a.x, d.x)) / 1000) * 1000
  const right = 500 + Math.ceil(Math.max(0, Math.max(a.x, d.x) - 500) / 1000) * 1000
  const north=-500-Math.ceil(Math.max(0,-500-Math.min(a.z,d.z))/1000)*1000
  const south=500+Math.ceil(Math.max(0,Math.max(a.z,d.z)-500)/1000)*1000
  const val = (s: 'x' | 'z') =>
    clamp(a[s] * v ** 3 + 3 * b[s] * u * v * v + 3 * c[s] * u * u * v + d[s] * u ** 3,
      s === 'x' ? left : north, s === 'x' ? right : south)
  return { x: val('x'), z: val('z') }
}
export function split(r: Route, i: number, t = .5) {
  const k = r.knots!,
    a = k[i],
    d = k[i + 1],
    b = lever(k, i, 'outgoing', r.smooth),
    c = lever(k, i + 1, 'incoming', r.smooth)
  const half = (p: Point, q: Point) => ({ x: lerp(p.x,q.x,t), z: lerp(p.z,q.z,t) })
  const sub = (p: Point, q: Point) => ({ x: p.x - q.x, z: p.z - q.z })
  const l = half(a, b),
    mid = half(b, c),
    right = half(c, d),
    m = half(l, mid),
    n = half(mid, right),
    h = half(m, n)
  if (i) a.incoming = sub(lever(k, i, 'incoming', r.smooth), a)
  if (i + 2 < k.length) d.outgoing = sub(lever(k, i + 1, 'outgoing', r.smooth), d)
  a.outgoing = sub(l, a)
  d.incoming = sub(right, d)
  const extra = r.kind === 'river' ? { width: lerp(a.width??r.w,d.width??r.w,t) } : {}
  k.splice(i + 1, 0, { ...h, ...extra,...(r.shape==='beach'?mixBeach(a,d,t):{}),...(r.shape==='ridge'?{peak:lerp(a.peak??r.rise??60,d.peak??r.rise??60,t)}:{}), incoming: sub(m, h), outgoing: sub(n, h) })
}
import {mixBeach,beachProfile} from './beach'
export function resample(r: Route) {
  const k = r.knots!
  if(r.shape&&r.shape!=='ridge'&&r.shape!=='beach'&&k.length>=3){
    const loop=[k.at(-1)!,...k,k[0],k[1]]
    const step=clamp(Math.floor(600/k.length),2,18)
    r.points=k.flatMap((_,i)=>Array.from({length:step},(_,j)=>cubic(loop,i+1,j/step,r.smooth)))
    r.points.push({...r.points[0]})
    return
  }
  const p: Sample[] = [{ x: k[0].x, z: k[0].z }]
  if(r.shape==='beach')Object.assign(p[0],beachProfile(k[0]))
  if(r.shape==='ridge')p[0].peak=k[0].peak??r.rise??60
  if (r.kind === 'river') p[0].width = k[0].width ?? r.w
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i],
      b = k[i + 1]
    const len =
      dist(a, b) +
      dist(a, lever(k, i, 'outgoing', r.smooth)) +
      dist(b, lever(k, i + 1, 'incoming', r.smooth))
    const count =
      a.outgoing || b.incoming || (r.smooth !== false && (k.length > 2 || r.kind === 'river'))
        ? clamp(Math.ceil(len / 7), 6, 128)
        : 1
    for (let j = 1; j <= count; j++) {
      const q: Sample = cubic(k, i, j / count, r.smooth)
      if(r.shape==='beach')Object.assign(q,mixBeach(a,b,j/count))
      if (r.kind === 'river') {
        const t = j / count
        q.width = lerp(a.width ?? r.w, b.width ?? r.w, r.smooth === false ? t : t * t * (3 - 2 * t))
      }
      if(r.shape==='ridge'){
        const t=j/count
        q.peak=lerp(a.peak??r.rise??60,b.peak??r.rise??60,t*t*(3-2*t))
      }
      if (dist(p.at(-1)!, q) > 0.003) p.push(q)
    }
  }
  r.points = p
}
export function initKnots(r: Route, pts: Knot[], smooth: boolean, reduce = false) {
  r.knots = reduce ? simple(pts) : structuredClone(pts)
  r.smooth = smooth
  resample(r)
}
export function landing(m: Project, r: Route, index: number) {
  const a = r.points.at(index)!,
    b = r.points.at(index === 0 ? 1 : -2)!
  if (!a || !b) return false
  const angle = Math.atan2(a.z - b.z, a.x - b.x)
  const side = index === 0 ? -1 : 1
  const center = height(m, a.x, a.z)
  if (center < 2) return false
  for (const n of [-1, 1]) {
    const v = n * (edgeWidth(r, side * n) + 1)
    const floor = height(m, a.x - v * Math.sin(angle), a.z + v * Math.cos(angle))
    if (floor < 0.7 || Math.abs(center - floor) > Math.max(4, Math.abs(v) * 0.48)) return false
  }
  return true
}
export function trim(m: Project, r: Route) {
  if (r.points.length < 2) return false
  if (!landing(m, r, 0) || !landing(m, r, -1)) {
    const p = samplePath(r.points, 3)
    let a = 0,
      b = p.length - 1
    const ok = (i: number, j: number) => landing(m, { ...r, points: [p[i], p[j]] }, 0)
    while (a < b && !ok(a, a + 1)) a++
    while (b > a && !landing(m, { ...r, points: [p[b - 1], p[b]] }, -1)) b--
    if (b <= a || dist(p[a], p[b]) < 4) return false
    r.points = p.slice(a, b + 1)
    delete r.knots
  }
  return true
}
function length(r: Route) {
  return r.points.reduce((n, p, i) => (i ? n + dist(p, r.points[i - 1]) : 0), 0)
}
export function fraction(r: Route, p: Point) {
  let l = 0,
    at = 0,
    best = Infinity
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1],
      b = r.points[i],
      q = nearest(p, { ...r, points: [a, b] })
    if (q.d < best) {
      at = l + dist(a, q.point)
      best = q.d
    }
    l += dist(a, b)
  }
  return at / (l || 1)
}
function sample(r: Route, t: number) {
  let d = t * length(r)
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1],
      b = r.points[i],
      len = dist(a, b)
    if (d <= len || i === r.points.length - 1) {
      return {
        x: a.x + ((b.x - a.x) * d) / (len || 1),
        z: a.z + ((b.z - a.z) * d) / (len || 1),
        angle: Math.atan2(b.z - a.z, b.x - a.x),
      }
    }
    d -= len
  }
  throw Error('Strecke ist zu kurz')
}
// Preserve connections at both ends even if a parent street is moved or reshaped.
export function attach(m: Project, r: Route, old?: Route, reach = 10, previous?: Junction[]) {
  if (!routeType(r)) return
  const setEnd = (route: Route, index: number, p: Point) => {
    const point = { x: p.x, z: p.z }
    route.points[index === 0 ? 0 : route.points.length - 1] = point
    if (route.knots) {
      Object.assign(route.knots.at(index)!, point)
      resample(route)
    }
  }
  // Interactive tools already chose an exact point. A second proximity
  // pass here could move a deliberately free, blocked or hidden target.
  if (reach > 0) for (const i of [0, -1]) {
    const p = r.points.at(i)!
    let best = reach,
      target: Point | undefined
    for (const other of m.routes) {
      if (r === other || r.kind !== other.kind) continue
      const n = nearest(p, other)
      if (n.d < best && (!old || nearest(p, old).d > 0.01 || n.d < 0.01)) {
        best = n.d
        target = n.point
      }
    }
    if (target && best > 0.0001) setEnd(r, i, target)
  }
  if (!old || r.points.length < 2) return
  for (const other of m.routes) {
    if (r === other || r.kind !== other.kind) continue
    for (const i of [0, -1]) {
      const p = other.points.at(i)!
      if (nearest(p, old).d >= .02 || nearest(p,r).d<=.02) continue
      // An overpass and a road below it can share X/Z. Only move neighbours
      // if the old, grade-aware network actually contained this connection.
      if(previous&&!previous.some(node=>dist(node,p)<.7&&
        node.links.some(l=>l.route===r)&&node.links.some(l=>l.route===other)))continue
      setEnd(other, i, sample(r, fraction(old, p)))
    }
  }
}
// Small isolated water patches under generated road corridors are reclaimed. Open rivers stay intact.
function drain(m: Project) {
  const {nx,nz,min,north}=boundsOf(m)
  const stride = nx + 1,
    seen = new Set<number>()
  m.heights.forEach((y, k) => {
    if (y > 0 || seen.has(k)) return
    const pocket = [k]
    seen.add(k)
    let edge = false
    for (const a of pocket) {
      if (a % stride === 0 || a % stride === nx || a < stride || a >= nz * stride) edge = true
      for (const b of [a - 1, a + 1, a - stride, a + stride]) {
        if (!seen.has(b) && m.heights[b] <= 0) {
          seen.add(b)
          pocket.push(b)
        }
      }
    }
    if (
      !edge &&
      pocket.length < 165 &&
      pocket.some((i) =>
        m.routes.some(
          (r) =>
            roadDistance(r, { x: (i % stride) * STEP + min, z: Math.floor(i / stride) * STEP + north }) <
            STEP,
        ),
      )
    ) {
      for (const i of pocket) m.heights[i] = 2.5
    }
  })
}
export function prepareTown(m: Project) {
  m.routes.forEach((r, i) => {
    r.id = 'r' + m.settings.seed + 'a' + i
  })
  drain(m)
  m.routes = m.routes.filter((r) => {
    if (!routeType(r)) return true
    if (r.kind === 'road') {
      r.left = 'foot'
      r.right = 'foot'
    }
    if (!trim(m, r)) return false
    const original = r.points
    initKnots(r, original, true, true)
    if (!landing(m, r, 0) || !landing(m, r, -1)) {
      r.points = original
      delete r.knots
    }
    const { w, left, right, parking, ...profile } = preset(m.settings.country ?? 'de')
    Object.assign(r, profile, { frontage: 'mixed', architecture: m.settings.styleSet })
    return length(r) > 16
  })
  for (const r of m.routes) {
    if (!routeType(r)) continue
    const backup = structuredClone(r)
    attach(m, r, undefined, 18)
    if (!landing(m, r, 0) || !landing(m, r, -1)) Object.assign(r, backup)
  }
}
export function footprint(o: Item, p: Point, margin = 0) {
  const c = Math.cos(o.angle),
    s = Math.sin(o.angle),
    x = p.x - o.x,
    z = p.z - o.z
  return Math.abs(x * c + z * s) < o.w / 2 + margin && Math.abs(z * c - x * s) < o.d / 2 + margin
}
// Segment vs oriented lot expanded by the road envelope. A narrow, rotated corner also counts.
export function conflicts(o: Item, r: Route, m?: Project) {
  if (!routeType(r) && r.kind !== 'tunnel') return false
  const boreLength = m && r.kind==='tunnel' ? length(r) : 0
  let along=0
  const c = Math.cos(o.angle),
    s = Math.sin(o.angle)
  const U = (p: Point) => (p.x - o.x) * c + (p.z - o.z) * s,
    V = (p: Point) => (p.z - o.z) * c - (p.x - o.x) * s
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1],
      b = r.points[i],
      dx = b.x - a.x,
      dz = b.z - a.z
    const span=boreLength?Math.hypot(dx,dz):0
    along+=span
    const sign = (o.z - a.z) * dx - (o.x - a.x) * dz < 0 ? -1 : 1
    const pad = edgeWidth(r, sign) + (o.source ? 1.7 : 0.65)
    const u = U(a),
      v = V(a),
      du = U(b) - u,
      dv = V(b) - v,
      w = o.w / 2 + pad,
      d = o.d / 2 + pad
    if (Math.abs(u + du / 2) > w + Math.abs(du) / 2 || Math.abs(v + dv / 2) > d + Math.abs(dv) / 2) continue
    if (Math.abs(u * dv - v * du) > w * Math.abs(dv) + d * Math.abs(du)) continue
    if (m && boreLength) {
      const buried = (x: number, z: number) => {
        const t = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1))
        const progress=(along-span+t*span)/boreLength
        return height(m, x, z) > lerp(portalY(m,r.points[0]),portalY(m,r.points.at(-1)!),progress) + 0.65 * r.w + 1
      }
      if (
        buried(o.x, o.z) &&
        [-1, 1].every((l) =>
          [-1, 1].every((k) =>
            buried(o.x + (l * o.w * c - k * o.d * s) / 2, o.z + (l * o.w * s + k * o.d * c) / 2),
          ),
        )
      )
        continue
    }
    return true
  }
  return false
}
export function clear(m: Project, o: Item) {
  const elevated = !!o.attached && (o.offset ?? 0) > 1
  if (!onMap(m,o.x,o.z) || (!elevated && height(m, o.x, o.z) < 1)) return false
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const x = o.x + (a * o.w * Math.cos(o.angle) - b * o.d * Math.sin(o.angle)) / 2
      const z = o.z + (b * o.d * Math.cos(o.angle) + a * o.w * Math.sin(o.angle)) / 2
      if (!onMap(m,x,z) || (!elevated && height(m, x, z) < 0.4)) return false
    }
  return !m.routes.some((r) => conflicts(o, r, m))
}
export function arrange(m: Project, prev?: Project) {
  const old = new Map(prev?.routes.map((r) => [r.id, r]))
  const changed = new Set(
    m.routes.filter((r) => {
      const ref = old.get(r.id)
      return (
        ref &&
        (JSON.stringify(r.points) !== JSON.stringify(ref.points) ||
          edgeWidth(ref, -1) !== edgeWidth(r, -1) ||
          edgeWidth(ref, 1) !== edgeWidth(r, 1) ||
          r.base !== ref.base ||
          r.startHeight !== ref.startHeight ||
          r.endHeight !== ref.endHeight)
      )
    }),
  )
  const kept: Item[] = [],
    removed = new Set<Item>()
  let moved = 0
  for (const o of [...m.objects].sort((a, b) => Number(!!a.source) - Number(!!b.source))) {
    if (!isBuilding(o)) continue
    const source = o.source ?? o.attached
    const owner = source ? m.routes.find((r) => r.id === source) : undefined
    const ref = owner ? old.get(owner.id) : undefined
    const original = { ...o }
    if (owner && ref && (changed.has(owner) || (o.kind === 'station' &&
      prev?.objects.find(v => v.id === o.id)?.d !== o.d))) {
      const n = nearest(o, ref),
        side = (o.z - n.point.z) * Math.cos(n.angle) - (o.x - n.point.x) * Math.sin(n.angle) > 0 ? 1 : -1
      const f = fraction(ref, o),
        center = sample(owner, f),
        offset = side * (edgeWidth(owner, side) + o.d / 2 + (o.attached ? 1.5 : 4))
      Object.assign(o, {
        x: center.x - offset * Math.sin(center.angle),
        z: center.z + offset * Math.cos(center.angle),
        angle: center.angle + (side > 0 ? Math.PI : 0) + (o.yawOffset??0),
      })
    }
    if (owner && o.attached && (o.kind === 'station' || o.kind === 'stop')) {
      const profile = roadProfile(m, owner)
      o.offset =
        atDistance(profile, fraction(owner, o) * profile.at(-1)!.length).y - height(m, o.x, o.z) - 0.65
    }
    const valid = () =>
      clear(m, o) && !kept.some((q) => dist(o, q) < (Math.max(o.w, o.d) + Math.max(q.w, q.d)) * 0.49)
    // A platform must stay beside its track. Never relocate it to a random lot.
    if (owner && o.kind === 'station' && !clear(m, o)) return -1
    if (!clear(m, o) || (o.source && !valid())) {
      let success = false
      for (let ring = 1; ring <= 10 && !success; ring++)
        for (let i = 0; i < 16; i++) {
          const a = (i * Math.PI) / 8
          const candidate = { ...o, x: o.x + ring * 6 * Math.cos(a), z: o.z + ring * 6 * Math.sin(a) }
          if (
            !clear(m, candidate) ||
            kept.some(
              (q) => dist(candidate, q) < (Math.max(candidate.w, candidate.d) + Math.max(q.w, q.d)) * 0.55,
            )
          )
            continue
          Object.assign(o, candidate)
          success = true
          break
        }
      if (!success) {
        if (
          !o.source ||
          o.label ||
          m.quests?.some((q) => q.steps.includes(o.id!)) ||
          m.people?.some((n) => n.home === o.id || n.goal === o.id)
        )
          return -1
        removed.add(o)
        continue
      }
    }
    if (dist(o, original) > 0.05) moved++
    kept.push(o)
  }
  m.objects = m.objects.filter(
    (o) =>
      !removed.has(o) &&
      (o.kind !== 'tree' ||
        (treeSite(m, o, o.w) &&
          !kept.some((q) => footprint(q, o, o.w * 0.22)) &&
          !m.routes.some(
            (r) =>
              (routeType(r) && roadDistance(r, o) < o.w * 0.24) ||
              (r.kind === 'tunnel' && conflicts(o, r, m)),
          ))),
  )
  // Retain missing destinations with their objectives for explicit reassignment.
  return moved
}
