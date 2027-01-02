import assert from 'node:assert/strict'
import { Color } from 'three'
import { build } from '../src/geometry'
import { generate, initial, boundsOf, height, STEP, type Route, dist } from '../src/model'
import { analyzeNetwork, atDistance, crossingApproach, roadProfile } from '../src/network'
import { railJoins, railLane, services } from '../src/railway'
import { pathProfile } from '../src/paths'

const m = generate({ ...initial, land: 'flat', town: false, density: 0 })
const host: Route = { kind: 'rail', tracks: 2, w: 15, points: [{ x: -120, z: 0 }, { x: 120, z: 0 }] }
const branch: Route = { kind: 'rail', branch: true, tracks: 1, w: 9,
  points: [{ x: 0, z: 0 }, { x: 6, z: 0 }, { x: 26, z: 5 }, { x: 72, z: 38 }] }
const tracks = new Map([host, branch].map(r => [r, roadProfile(m, r)]))
const { junctions } = analyzeNetwork(tracks, 1)
assert.equal(junctions.length, 1)
assert.equal(junctions[0].kind, 'switch')
const [join] = railJoins(tracks, junctions).get(branch)!
assert.equal(join.at, 0)
assert.equal(join.hostLane, 1)
assert(dist(railLane(branch, tracks.get(branch)![0], 0, [join]),
  railLane(host, atDistance(tracks.get(host)!, 120), 1)) < .001)
assert.equal(services(m, tracks, junctions).length, 2)

const bridge: Route = { ...host, kind: 'road', base: 'bridge' }
const deck = roadProfile(m, bridge)
assert(!crossingApproach(m, bridge, deck, 120))

const { nx, min, north } = boundsOf(m)
m.heights = m.heights.map((_, i) => {
  const x = min + i % (nx + 1) * STEP, z = north + Math.floor(i / (nx + 1)) * STEP
  return 30 + .16 * z + 1.5 * Math.sin(x / 4)
})
const foot: Route = { kind: 'foot', w: 4, points: [{ x: -65, z: 0 }, { x: 65, z: 0 }] }
const gradedPath = pathProfile(m, foot)
assert(gradedPath.steps < 25, 'repeated short bumps should not become flights of stairs')
m.objects = [{ kind: 'parking', x: 25, z: 45, angle: .4, w: 32, d: 24, h: 1, style: 0 }]
const world = build(m)
const lot = world.root.getObjectByName('buildings') as import('three').Mesh
const coords = lot.geometry.getAttribute('position')
const colors = lot.geometry.getAttribute('color'), tint = new Color()
let paving = 0, curbWalls = 0
for (let i = 0; i < coords.count; i++) {
  const delta = coords.getY(i) - height(world.graded, coords.getX(i), coords.getZ(i))
  assert(delta >= -.005, 'parking lot vertices must lie on or above the local surface')
  const color = tint.fromBufferAttribute(colors, i).getHex()
  if (color === 0x596165) {
    assert(delta < .14, 'the parking asphalt must stay close to the terrain')
    paving++
  }
  if (color === 0x9c9b91 && delta < .085) curbWalls++
}
assert(paving > 0 && curbWalls > 0, 'the lot has a paved surface and curb walls reaching below it')
assert(!world.access.doors.has(m.objects[0]))
console.log('Switch alignment, safe crossings, continuous path grade and grounded parking passed')
