import assert from 'node:assert/strict'
import { generate, initial, type Route, N, STEP, roadside, roadDistance } from '../src/model'
import { pathProfile } from '../src/paths'
import { build } from '../src/geometry'
import { readProject } from '../src/files'

const m = generate({ ...initial, land: 'flat', density: 0, town: false })
const route: Route = {
  kind: 'foot',
  grade:15,
  w: 4,
  points: [
    { x: 0, z: 0 },
    { x: 20, z: 0 },
  ],
}
function incline(grade: number) {
  m.heights = m.heights.map((_, i) => 80 + (grade / 100) * ((i % (N + 1)) * STEP - 500))
}
incline(15)
// New paths allow continuous ramps. Explicit thresholds in old projects still apply.
assert.equal(pathProfile(m,{...route,grade:undefined}).steps,0)
const profile = pathProfile(m, route)
assert(profile.steps > 0 && Math.abs(profile.maxGrade - 15) < 0.00001)
assert.equal(pathProfile(m, { ...route, grade: 16 }).steps, 0)
assert.equal(pathProfile(m, { ...route, stairs: 'off' }).steps, 0)
assert.equal(pathProfile(m, { ...route, kind: 'bike' }).steps, 0)
assert.equal(pathProfile(m, { ...route, points: [...route.points].reverse() }).steps, profile.steps)
incline(0)
assert.equal(pathProfile(m, route).steps, 0)
assert(pathProfile(m, { ...route, stairs: 'manual', lift: 3 }).steps > 0)
const road: Route = { ...route, kind: 'road', w: 16, right: 'foot', left: 'both' }
m.routes.push(road)
for (const side of [-1, 1]) {
  const lot = roadside(m, { x: 10, z: side * 15 }, 20, 0)
  assert(Math.abs(roadDistance(road, lot) - 11.5) < 0.001)
  assert.equal(Math.round(Math.cos(lot.angle)), -side)
}
incline(20)
m.routes = [route]
const scene = build(m)
const mesh = scene.root.getObjectByName('paths') as import('three').Mesh
const positions = mesh.geometry.getAttribute('position')
const steps = pathProfile(m, route).steps
let treadFaces = 0,
  risers = 0
for (let i = 0; i < positions.count; i += 3) {
  const a = positions.getY(i),
    b = positions.getY(i + 1),
    c = positions.getY(i + 2)
  if (a === b && b === c) treadFaces++
  if (positions.getX(i) === positions.getX(i + 1) && positions.getX(i + 1) === positions.getX(i + 2))
    risers++
}
assert.equal(treadFaces, steps * 4) // two surface triangles and two for the edge marking
assert.equal(risers, steps * 2)
assert.deepEqual(readProject(JSON.stringify(m)), m)
assert.throws(() => readProject(JSON.stringify({ ...m, routes: [{ ...route, grade: -1 }] })))
assert.throws(() => readProject(JSON.stringify({ ...m, routes: [{ ...route, stairs: 'random' }] })))
console.log('Grade boundary, downhill stairs, manual rise, step geometry, lots and validation passed')
