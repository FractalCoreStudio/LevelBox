import { type Point, type Project, type Route, height, dist, samplePath, defaultGrade, clamp, lerp } from './model'
import { smoothProfile } from './profiles'
import { type Lip, pathLip, outward } from './connections'
import type { Track } from './network'

export type Section = Point & {
  y: number
  ground: number
  angle: number
  length: number
  grade: number
  steps: number
  lip?: Lip
  bank?: number
}

// Shared by the mesh builder and the inspector. Use horizontal distance for grade,
// so changing the map scale never changes the threshold for a given section.
export function pathProfile(m: Project, r: Route, tracks?: Map<Route, Track>, original = m) {
  const points = samplePath(r.points, r.kind==='bike'?1.8:2.5)
  const source=r.accessFor && m.objects.find(o=>o.id===r.accessFor)
  const ends = new Map<Point, Lip>()
  if (tracks && r.stairs !== 'manual') for (const reverse of [false, true]) {
    if (reverse) points.reverse()
    const from = points.find(p => dist(p, points[0]) > 20) ?? points.at(-1)!
    const door = reverse && source
    const lip = door ? undefined : pathLip(tracks, points[0], from)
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
    const angle = lip ? outward(lip) + (i ? Math.PI : 0) : Math.atan2(b.z - a.z, b.x - a.x)
    const dx = (Math.sin(angle) * r.w) / 2,
      dz = (Math.cos(angle) * r.w) / 2
    const ground = height(m, p.x, p.z)
    const aGround = height(m, p.x + dx, p.z - dz)
    const bGround = height(m, p.x - dx, p.z + dz)
    const y = Math.max(0.6, lerp(ground, (aGround + bGround) / 2, 0.35)) + 0.18
    const length = i ? profile[i - 1].length + dist(points[i - 1], p) : 0
    profile.push({ ...p, y, ground, length, angle, grade: 0, steps: 0, ...(lip ? { lip } : {}) })
  }
  const length = profile.at(-1)!.length
  const manual = r.kind === 'foot' && r.stairs === 'manual'
  if (!manual && length > 0) {
    const radius = r.kind === 'bike' ? 29 : 18
    const values = smoothProfile(profile, profile.map(p => p.y), radius)
    for (const [i, p] of profile.entries()) {
      // Take small cuts and fills over local bumps, while keeping the route
      // close to the surveyed terrain on a sustained climb.
      p.y += clamp(values[i] - p.y, -2.2, 2.2)
    }
  }
  const first = profile[0], last = profile.at(-1)!
  for (const end of [first, last]) {
    const goal = end.lip?.y ?? (end === last && source ?
      height(['house','shop','tower'].includes(source.kind)?m:original,source.x,source.z)+(source.offset??0)+(source.kind==='station'||source.kind==='stop'?1.05:['house','shop','tower'].includes(source.kind)?.22:.63) : undefined)
    if (goal === undefined || !length) continue
    const reach = Math.min(length, Math.max(r.kind === 'bike' ? 16 : 10, Math.abs(goal-end.y) * 7))
    for (const p of profile) {
      const f = clamp(Math.abs(p.length - end.length) / reach), blend = f*f*(3-2*f)
      p.y = lerp(goal,p.y,blend)
      if (end.lip && f < 1) p.bank = (end === first ? -1 : 1)*end.lip.side*end.lip.slope*(1-blend)
    }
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
