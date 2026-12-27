import { type Point, type Project, type Route, height, dist, samplePath, defaultGrade } from './model'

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
    const y = Math.max(0.6, ground, height(m, p.x + dx, p.z - dz), height(m, p.x - dx, p.z + dz)) + 0.26
    const length = i ? profile[i - 1].length + dist(points[i - 1], p) : 0
    profile.push({ ...p, y, ground, length, angle, grade: 0, steps: 0 })
  }
  const length = profile.at(-1)!.length
  const manual = r.kind === 'foot' && r.stairs === 'manual'
  let steps = 0,
    maxGrade = 0
  for (let i = 1; i < profile.length; i++) {
    const a = profile[i - 1],
      b = profile[i],
      run = b.length - a.length
    if (run < 1e-6) continue
    if (manual) b.y += ((r.lift ?? 0) * b.length) / (length * metres)
    const rise = Math.abs(b.y - a.y) * metres
    b.grade = (100 * rise) / (run * metres)
    maxGrade = Math.max(maxGrade, b.grade)
    if (
      r.kind === 'foot' &&
      rise > 1e-5 &&
      (manual || (r.stairs !== 'off' && b.grade + 1e-6 >= (r.grade ?? defaultGrade)))
    ) {
      // Aim for a 17 cm riser. Limit subdivision on cliff faces.
      b.steps = Math.max(1, Math.min(Math.round(rise / 0.17), Math.floor((run * metres) / 0.2)))
      steps += b.steps
    }
  }
  return { profile, length: length * metres, maxGrade, steps }
}
