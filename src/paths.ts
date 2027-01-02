import { type Point, type Project, type Route, height, dist, samplePath, defaultGrade, clamp, lerp, edgeWidth, nearest } from './model'
import { smoothProfile } from './profiles'
import { type Lip, pathLip, outward } from './connections'
import type { Track } from './network'

export const roadCapSegments = 20
export type CycleCap = { direction: -1 | 1; position: number }

export type Section = Point & {
  y: number
  ground: number
  angle: number
  length: number
  grade: number
  steps: number
  lip?: Lip & { cap?: CycleCap }
  bank?: number
  widthFactor?: number
}

export function pathEdge(p: Section, offset: number) {
  offset *= p.widthFactor ?? 1
  return {
    x: p.x - Math.sin(p.angle) * offset,
    y: p.y + (p.bank ?? 0) * offset,
    z: p.z + Math.cos(p.angle) * offset,
  }
}

function cycleCap(tracks: Map<Route, Track>, start: Point, from: Point): Section['lip'] {
  let best: Section['lip']
  for (const [road, track] of tracks) {
    if (road.kind !== 'road' || road.base === 'bridge') continue
    for (const dir of [-1, 1] as const) {
      const tip = dir < 0 ? track[0] : track.at(-1)!
      const outer = (side: number) => edgeWidth(road, side) + .7
      if (tip.bridge || dist(start, tip) > Math.max(outer(-1), outer(1)) + 1.25) continue
      const angle = tip.angle + (dir < 0 ? Math.PI : 0)
      const forward = (from.x - tip.x) * Math.cos(angle) + (from.z - tip.z) * Math.sin(angle)
      if (forward <= .15) continue
      // Round ends hidden inside a junction do not supply a landing.
      if ([...tracks].some(([other]) => other !== road && (other.kind === 'road' || other.kind === 'tunnel') &&
        nearest(tip, other).d < other.w / 2 + .7)) continue
      const aim = Math.atan2(from.z - tip.z, from.x - tip.x) - angle
      const position = .5 + Math.atan2(Math.sin(aim), Math.cos(aim)) / Math.PI
      const at = position * roadCapSegments
      const k = Math.min(roadCapSegments - 1, Math.floor(at))
      const point = (i: number) => {
        const u = i / roadCapSegments, a = angle + (u - .5) * Math.PI
        const width = lerp(outer(-dir), outer(dir), u)
        return { x: tip.x + width * Math.cos(a), z: tip.z + width * Math.sin(a) }
      }
      const a = point(k), b = point(k + 1)
      const q = { x: lerp(a.x, b.x, at - k), z: lerp(a.z, b.z, at - k) }
      const tangent = Math.atan2(a.z - b.z, a.x - b.x)
      const nx = -Math.sin(tangent), nz = Math.cos(tangent)
      const width = (q.x - tip.x) * nx + (q.z - tip.z) * nz
      const gap = dist(q, start)
      if (gap > width + 1.25 || (from.x - q.x) * nx + (from.z - q.z) * nz <= .15 ||
          (best && gap >= best.gap)) continue
      best = { ...q, road, side: 1, angle: tangent, slope: 0, cap: { direction: dir, position }, bridge: false,
        y: tip.y + .18, width, gap, at: tip.length }
    }
  }
  return best
}

function fitCycleWidth(profile: Section[], half: number) {
  // Keep the cross sections in order even when their inner offsets would
  // cross on a tight corner. Leave ordinary turns at their full width.
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1], b = profile[i]
    const dx = b.x - a.x, dz = b.z - a.z
    const leverage = Math.abs(Math.sin(a.angle - b.angle)) * half
    if (leverage < 1e-8) continue
    a.widthFactor = Math.min(a.widthFactor ?? 1, .98 * Math.max(.0001, dx * Math.cos(b.angle) + dz * Math.sin(b.angle)) / leverage)
    b.widthFactor = Math.min(b.widthFactor ?? 1, .98 * Math.max(.0001, dx * Math.cos(a.angle) + dz * Math.sin(a.angle)) / leverage)
  }
}

function gradeCycle(profile: Section[], fixed: Section[]) {
  const length = profile.at(-1)!.length
  // Joined decks dictate the minimum possible grade on a short connector.
  const minimum = fixed.length === 2 ? Math.max(.18, Math.abs(fixed[1].y - fixed[0].y) / length) : .18
  // Follow the long climb without copying the steep faces of individual terrain cells.
  const span = Math.min(56, length), allowed = [0]
  const elevationAt = (at: number, index: number) => {
    while (index < profile.length - 2 && profile[index + 1].length < at) index++
    const a = profile[index], b = profile[index + 1]
    return { index, y: lerp(a.y, b.y, (at - a.length) / (b.length - a.length || 1)) }
  }
  let startIndex = 0, endIndex = 0
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1].length, b = profile[i].length
    const at = clamp((a + b - span) / 2, 0, length - span)
    const start = elevationAt(at, startIndex), end = elevationAt(at + span, endIndex)
    startIndex = start.index
    endIndex = end.index
    allowed[i] = allowed[i - 1] + (b - a) * Math.max(minimum, Math.abs(end.y - start.y) / span)
  }
  const high = profile.map(p => p.y), low = high.slice()
  for (const dir of [1, -1]) {
    for (let i = dir > 0 ? 1 : profile.length - 2; i >= 0 && i < profile.length; i += dir) {
      const rise = Math.abs(allowed[i] - allowed[i - dir])
      high[i] = Math.max(high[i], high[i - dir] - rise)
      low[i] = Math.min(low[i], low[i - dir] + rise)
    }
  }
  const levels = fixed.map(p => ({ rise: p.length ? allowed.at(-1)! : 0, y: p.y }))
  const even = profile.map((_, i) => {
    let y = (low[i] + high[i]) / 2
    for (const end of levels) {
      const rise = Math.abs(allowed[i] - end.rise)
      y = clamp(y, end.y - rise, end.y + rise)
    }
    return y
  })
  // Round the changes of grade left where a cut or fill meets the bed.
  const fair = smoothProfile(profile, even, 16)
  for (const [i, p] of profile.entries()) p.y = fair[i]
}

// Shared by the mesh builder and the inspector. Use horizontal distance for grade,
// so changing the map scale never changes the threshold for a given section.
export function pathProfile(m: Project, r: Route, tracks?: Map<Route, Track>, original = m) {
  const bike = r.kind === 'bike'
  const points = samplePath(r.points, bike ? 1.8 : 2.5)
  const source=r.accessFor && m.objects.find(o=>o.id===r.accessFor)
  const ends = new Map<Point, NonNullable<Section['lip']>>()
  if (tracks && r.stairs !== 'manual') for (const reverse of [false, true]) {
    if (reverse) points.reverse()
    const from = points.find(p => dist(p, points[0]) > 20) ?? points.at(-1)!
    const door = reverse && source
    const lip = door ? undefined : pathLip(tracks, points[0], from) ??
      (bike ? cycleCap(tracks, points[0], from) : undefined)
    const anchor = lip ?? points[0]
    if (lip || door) {
      const normal = door ? door.angle + Math.round((Math.atan2(anchor.z-door.z,anchor.x-door.x)-door.angle)/(Math.PI/2))*Math.PI/2 : outward(lip!)
      const nx = Math.cos(normal), nz = Math.sin(normal)
      const reach = Math.min(Math.max(5, r.w * 1.7), dist(points[0],points.at(-1)!) * .4)
      // Remove old centreline snaps and ease a diagonal approach into a square end.
      const i = points.findIndex((p, k) => k > 0 && ((p.x-anchor.x)*nx + (p.z-anchor.z)*nz >= reach || k === points.length-1))
      if (i > 0 && (points[i].x-anchor.x)*nx + (points[i].z-anchor.z)*nz > .15) {
        const to = points[i], len = dist(anchor, to), n = Math.max(2, Math.ceil(len / 1.8))
        const arm = Math.min(reach, len) * .55
        const join = Array.from({length:n}, (_, j) => {
          const u = j/n, v = 1-u
          return {x: lerp(anchor.x,to.x,u*u) + 2*u*v*nx*arm, z: lerp(anchor.z,to.z,u*u) + 2*u*v*nz*arm}
        })
        points.splice(0, i, ...join)
        if (lip) ends.set(points[0], lip)
        else points[1]={x:anchor.x+nx*dist(anchor,points[1]),z:anchor.z+nz*dist(anchor,points[1])}
      }
    }
    if (reverse) points.reverse()
  }
  const profile: Section[] = []
  const metres = m.settings.size / 1000
  for (let i = 0; i < points.length; i++) {
    const p = points[i],
      a = points[Math.max(0, i - 1)],
      b = points[Math.min(points.length - 1, i + 1)]
    const lip = ends.get(p)
    const before = dist(a, p), after = dist(p, b)
    const angle = lip ? outward(lip) + (i ? Math.PI : 0) : bike && before > 0 && after > 0
      ? Math.atan2((p.z - a.z) / before + (b.z - p.z) / after, (p.x - a.x) / before + (b.x - p.x) / after)
      : Math.atan2(b.z - a.z, b.x - a.x)
    const dx = (Math.sin(angle) * r.w) / 2,
      dz = (Math.cos(angle) * r.w) / 2
    const ground = height(m, p.x, p.z)
    const aGround = height(m, p.x + dx, p.z - dz)
    const bGround = height(m, p.x - dx, p.z + dz)
    const y = Math.max(0.6, lerp(ground, (aGround + bGround) / 2, 0.35)) + 0.18
    const length = i ? profile[i - 1].length + dist(points[i - 1], p) : 0
    profile.push({ ...p, y, ground, length, angle, grade: 0, steps: 0, ...(lip ? { lip } : {}) })
  }
  if (bike) fitCycleWidth(profile, r.w / 2)
  const length = profile.at(-1)!.length
  const manual = r.kind === 'foot' && r.stairs === 'manual'
  if (!manual && length > 0) {
    const radius = r.kind === 'bike' ? 29 : 18
    const values = smoothProfile(profile, profile.map(p => p.y), radius)
    for (const [i, p] of profile.entries()) {
      // Take small cuts and fills over local bumps, while keeping the route
      // close to the surveyed terrain on a sustained climb.
      p.y = r.kind === 'bike' ? values[i] : p.y + clamp(values[i] - p.y, -2.2, 2.2)
    }
  }
  const first = profile[0], last = profile.at(-1)!
  const fixed: Section[] = []
  const endLevels: number[] = []
  for (const end of [first, last]) {
    const goal = end.lip?.y ?? (end === last && source ?
      height(['house','shop','tower'].includes(source.kind)?m:original,source.x,source.z)+(source.offset??0)+(source.kind==='station'||source.kind==='stop'?1.05:['house','shop','tower'].includes(source.kind)?.22:.63) : undefined)
    if (goal === undefined || !length) continue
    fixed.push(end)
    endLevels.push(goal)
    const reach = Math.min(length, Math.max(r.kind === 'bike' ? 16 : 10, Math.abs(goal-end.y) * 7))
    for (const p of profile) {
      const f = clamp(Math.abs(p.length - end.length) / reach), blend = f*f*(3-2*f)
      p.y = lerp(goal,p.y,blend)
      if (end.lip && f < 1) p.bank = (end === first ? -1 : 1)*end.lip.side*end.lip.slope*(1-blend)
    }
  }
  if (bike && length > 0) {
    for (const [i, end] of fixed.entries()) {
      end.y = endLevels[i]
      if (end.lip) end.bank = (end === first ? -1 : 1) * end.lip.side * end.lip.slope
    }
    gradeCycle(profile, fixed)
  }
  if (manual && length > 0) {
    for (const p of profile) p.y += ((r.lift ?? 0) * p.length) / (length * metres)
  }
  let maxGrade = 0
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1],
      b = profile[i],
      run = b.length - a.length
    if (run < 1e-6) continue
    const rise = Math.abs(b.y - a.y) * metres
    b.grade = (100 * rise) / (run * metres)
    maxGrade = Math.max(maxGrade, b.grade)
  }
  let steps = 0
  if (r.kind === 'foot' && r.stairs !== 'off') {
    // A flight starts on a continuous incline. Individual slope spikes and
    // crests should not become isolated steps pointing in alternating directions.
    const steep = (i: number) => profile[i].grade + 1e-6 >= (r.grade ?? defaultGrade)
    for (let start = 1; start < profile.length;) {
      if (!manual && !steep(start)) { start++; continue }
      const direction = Math.sign(profile[start].y - profile[start - 1].y)
      let end = start + 1
      while (end < profile.length && (manual || (steep(end) && direction === Math.sign(profile[end].y - profile[end - 1].y)))) end++
      const runLength = profile[end - 1].length - profile[start - 1].length
      const riseMetres = Math.abs(profile[end - 1].y-profile[start - 1].y)*metres
      if (manual || (runLength >= 8 && riseMetres >= .68)) {
        for (let i = start; i < end; i++) {
          const a = profile[i - 1], b = profile[i]
          const rise = Math.abs(b.y - a.y) * metres
          const run = (b.length - a.length) * metres
          if (rise < 1e-5) continue
          b.steps = Math.max(1, Math.min(Math.round(rise / 0.17), Math.floor(run / 0.2)))
          steps += b.steps
        }
      }
      start = end
    }
  }
  return { profile, length: length * metres, maxGrade, steps }
}
