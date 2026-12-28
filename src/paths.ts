import { type Point, type Project, type Route, height, dist, samplePath, defaultGrade, clamp, lerp } from './model'
import { smoothProfile } from './profiles'

export type Section = Point & {
  y: number
  ground: number
  angle: number
  length: number
  grade: number
  steps: number
}

// Shared by the mesh builder and the inspector. Use horizontal distance for grade,
// so changing the map scale never changes the threshold for a given section.
export function pathProfile(m: Project, r: Route) {
  const points = samplePath(r.points, 2.5)
  const profile: Section[] = []
  const metres = m.settings.size / 1000
  for (let i = 0; i < points.length; i++) {
    const p = points[i],
      a = points[Math.max(0, i - 1)],
      b = points[Math.min(points.length - 1, i + 1)]
    const angle = Math.atan2(b.z - a.z, b.x - a.x)
    const dx = (Math.sin(angle) * r.w) / 2,
      dz = (Math.cos(angle) * r.w) / 2
    const ground = height(m, p.x, p.z)
    const aGround = height(m, p.x + dx, p.z - dz)
    const bGround = height(m, p.x - dx, p.z + dz)
    const y = Math.max(0.6, lerp(ground, (aGround + bGround) / 2, 0.35)) + 0.26
    const length = i ? profile[i - 1].length + dist(points[i - 1], p) : 0
    profile.push({ ...p, y, ground, length, angle, grade: 0, steps: 0 })
  }
  const length = profile.at(-1)!.length
  const manual = r.kind === 'foot' && r.stairs === 'manual'
  if (!manual && length > 0) {
    const radius = r.kind === 'bike' ? 24 : 18
    const values = smoothProfile(profile, profile.map(p => p.y), radius)
    for (const [i, p] of profile.entries()) {
      // Take small cuts and fills over local bumps, while keeping the route
      // close to the surveyed terrain on a sustained climb.
      p.y += clamp(values[i] - p.y, -2.2, 2.2)
    }
  }
  const source=r.accessFor && m.objects.find(o=>o.id===r.accessFor)
  if(source && length>0) {
    const end=height(m,source.x,source.z)+(source.offset??0)+(source.kind==='station'?1.04:['house','shop','tower'].includes(source.kind)?.22:.63)
    const run=Math.min(length,Math.max(3,Math.abs(end-profile.at(-1)!.y)*2.2))
    for(const p of profile)if(p.length>length-run) {
      const t=(p.length-length+run)/run
      p.y=p.y*(1-t)+end*t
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
      if (manual || profile[end - 1].length - profile[start - 1].length >= 8) {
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
