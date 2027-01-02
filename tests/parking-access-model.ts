import assert from 'node:assert/strict'
import { Color, type Mesh } from 'three'
import { parkingRamp, parkingStallRows } from '../src/connections'
import { bands, corners, streetSeams } from '../src/edges'
import { siteTown } from '../src/frontage'
import { build } from '../src/geometry'
import { develop, edgeWidth, generate, initial, type Item, type Project, type Route } from '../src/model'
import { parkingBays } from '../src/network'
import { unrealScene } from '../src/unreal'

const m = generate({ ...initial, land: 'flat', town: false, density: 0, size: 1000 })
m.heights.fill(12)
const street: Route = {
  id: 'street', kind: 'road', w: 12, left: 'foot', right: 'both', parking: 'right', line: 'double', arrows: true,
  points: [{ x: -140, z: 0 }, { x: 140, z: 0 }],
}
const branch: Route = {
  id: 'branch', kind: 'road', w: 9, left: 'foot', right: 'foot',
  points: [{ x: 0, z: -6 }, { x: 0, z: 110 }],
}
const curb = edgeWidth(street, 1) + .7
const parking: Item = {
  id: 'lot', kind: 'parking', x: -72, z: curb + 9 + 3.3, w: 26, d: 18, h: 1, angle: Math.PI, style: 0, attached: street.id,
}
const close = { ...parking, id: 'too-near', x: 24 }
const blocked = { ...parking, id: 'blocked', x: 75, z: parking.z + 3 }
const wall: Item = { ...parking, id: 'house', kind: 'house', attached: undefined, x: blocked.x, z: curb + 3.5, w: 4, d: 3 }
m.routes = [street, branch]
m.objects = [parking, close, blocked, wall]

const rows = parkingStallRows(parking)
assert.deepEqual(rows.map(row => row.count), [9, 3, 3])
assert(rows.every(row => row.depth === 5 && (row.right - row.left) / row.count >= 2.55))
assert(parking.d - 2 * (rows[0].depth + .45) >= 6)
assert.equal(parkingStallRows({ ...parking, d: 10 }).length, 0)
assert.equal(parkingStallRows({ ...parking, d: 13 }).length, 1)

const world = build(m)
const { frontages, doors, parkingMouths, spans } = world.access
const lip = frontages.get(parking)
assert(lip, 'the unobstructed lot must receive a driveway and a walking connection')
assert.equal(frontages.has(close), false, 'the parcel beside the junction cannot open across its approach')
assert.equal(frontages.has(blocked), false, 'the driveway cannot pass through another building')
assert.equal(doors.get(parking)?.route, street)
assert.equal(parkingMouths.get(street)?.length, 1)
const ramp = parkingRamp(world.graded, parking, lip)
assert(ramp.flat().every(p => p.z >= curb - 1e-6), 'the apron must end at the outer edge of the sidewalk')
for (let i = 1; i < ramp.length; i++) {
  for (let side = 0; side < 2; side++) {
    const a = ramp[i - 1][side], b = ramp[i][side]
    assert(Math.abs(a.y - b.y) <= .15 * Math.hypot(a.x - b.x, a.z - b.z) + .012)
  }
}

const mesh = world.root.getObjectByName('buildings') as Mesh
const range = world.ownership.get(mesh)!.find(r => r.entity === parking)!
const { color, position } = mesh.geometry.attributes
const tint = new Color()
let apron = 0
for (let i = 0; i < range.end * 3; i++) {
  assert(position.getZ(i) >= curb - 1e-5, 'parking mesh crosses the sidewalk or carriageway')
  if (tint.fromBufferAttribute(color, i).getHex() === 0xb2afa3) apron++
}
assert(apron > 0)

const profile = world.tracks.get(street)!
const bays = parkingBays(street, profile, world.junctions)
const clearBays = parkingBays(street, profile, world.junctions, parkingMouths.get(street))
assert(bays.length > clearBays.length)
assert(clearBays.every(bay => Math.abs(bay.length - lip.at) > 5.2))
const ue = unrealScene(m, world)
const sockets = ue.Sockets.filter(socket => socket.OwnerIndex === 0)
assert.equal(sockets.filter(socket => socket.SocketName === 'Parking').length, clearBays.length)
assert(sockets.some(socket => socket.SocketName === 'WalkConnection' && socket.ObjectId === parking.id))

// The six-metre branch stub is inside the junction, so the far sidewalk stays through.
const offset = -(bands(street, -1)[0].offset + 1.5)
assert(spans.some(span => span.route === street && !span.crossing && span.a.x <= 0 && span.b.x >= 0 && Math.abs(span.a.z - offset) < 1e-6))
assert.equal(spans.filter(span => span.crossing).length, 3)
assert.equal(corners(world.tracks, streetSeams(world.tracks, world.junctions)).filter(c => c.kind === 'foot').length, 2)

const development: Project = { ...m, objects: [], routes: [street] }
develop(development, street, () => .25, 'shop')
siteTown(development)
const lots = development.objects.filter(o => o.kind === 'parking')
assert(lots.length > 0)
assert(lots.every(o => o.w === 26 && o.d === 18 && parkingStallRows(o).length === 3))
const developed = build(development)
assert(lots.every(o => developed.access.frontages.has(o)), 'every generated parking lot needs a reachable driveway')

console.log('Parking rows, sidewalk apron, obstructed and junction setbacks, street bays, UE sockets, T-junction seams and generated lots OK')
