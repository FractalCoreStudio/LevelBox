import assert from 'node:assert/strict'
import type { Mesh } from 'three'
import { bridgeStructure } from '../src/bridges'
import { build } from '../src/geometry'
import { generate, initial, height, edgeWidth, type Route } from '../src/model'
import { analyzeNetwork, atDistance, roadProfile } from '../src/network'
import { unrealScene } from '../src/unreal'

type Vertex = [number, number, number]
const vertices: Vertex[] = []
const output = {
  tri(a: Vertex, b: Vertex, c: Vertex) {
    const ab = b.map((v, i) => v - a[i]), ac = c.map((v, i) => v - a[i])
    assert(Math.hypot(ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2],
      ab[0] * ac[1] - ab[1] * ac[0]) > 1e-8, 'bridge emitted a degenerate triangle')
    vertices.push(a, b, c)
  },
  quad(a: Vertex, b: Vertex, c: Vertex, d: Vertex) {
    this.tri(a, b, c)
    this.tri(a, c, d)
  },
}
const m = generate({ ...initial, land: 'flat', town: false, density: 0, size: 1000 })
m.heights.fill(12)
const ramp: Route = { id: 'flyover', kind: 'road', w: 12, left: 'both', spacing: 9,
  startHeight: 6, endHeight: 6, points: [{ x: -110, z: 0 }, { x: 110, z: 0 }] }
const below: Route = { id: 'underpass', kind: 'road', w: 14, left: 'foot',
  points: [{ x: 0, z: -64 }, { x: 0, z: 58 }] }
m.routes = [ramp, below]
const routes = new Map(m.routes.map(r => [r, roadProfile(m, r)]))
const { junctions, clearances } = analyzeNetwork(routes, 1)
assert.equal(junctions.length, 0)
const deck = routes.get(ramp)!
const crossing = clearances.get(ramp)![0]
assert.equal(deck[0].bridge, false)
assert.equal(deck.at(-1)!.bridge, false)
assert.equal(atDistance(deck, crossing.at).bridge, true)
assert(crossing.radius > edgeWidth(below, -1))
const level = atDistance(deck, crossing.at).y
bridgeStructure(output, ramp, deck, 1, () => 12, [crossing], () => true, () => false)
assert(vertices.length < 6500, 'short span uses too many vertices')
assert(vertices.some(([x, y]) => Math.abs(x) > crossing.radius && y < 12), 'bridge has no buried foundations')
assert(vertices.filter(([x]) => Math.abs(x) < crossing.radius - 1).every(([, y]) => y > level - 2),
  'abutment or pier obstructs the lower road')
assert(vertices.some(([x, y, z]) => Math.abs(x) < 3 && Math.abs(z) < 3 && y < level - .63),
  'no longitudinal girder at the crossing')
assert(vertices.some(([x, y, z]) => Math.abs(x) < 3 && z < -12 && y > level + 1.24),
  'side paths require a pedestrian-height bridge railing')
assert(vertices.some(([x, y, z]) => Math.abs(x) < 3 && z > 6 && y > level + .97 && y < level + 1.1),
  'the side without a sidewalk requires a guardrail')

const world = build(m)
assert(height(world.graded, 0, 0) < atDistance(world.tracks.get(below)!, 64).y,
  'flyover grading obstructs its underpass')
const mesh = world.root.getObjectByName('road') as Mesh
const pos = mesh.geometry.getAttribute('position')
const packet = unrealScene(m, world)
const surface = packet.Surfaces.find(s => s.Layer === 'road' && s.MaterialKey === 'road')!
const bytes = Buffer.from(surface.Buffer, 'base64')
assert.equal(bytes.length, pos.count * 16)
const ownership = world.ownership.get(mesh)!
const index = ownership.findIndex(r => r.entity === ramp)
assert(index >= 0)
const start = index ? ownership[index - 1].end * 3 : 0
const end = ownership[index].end * 3
const location = Array.from({ length: end - start }, (_, i) => i + start).find(i =>
  Math.abs(pos.getX(i)) < 3 && pos.getZ(i) < -12 && pos.getY(i) > level + 1.24)
assert(location !== undefined, 'bridge details are absent from the editable browser mesh')
assert(Math.abs(bytes.readFloatLE(location * 16 + 8) * .01 - pos.getY(location)) < .00001,
  'the same bridge vertex must be present in the Unreal packet')

vertices.length = 0
const rail: Route = { kind: 'rail', w: 10, base: 'bridge', spacing: 24,
  points: [{ x: -86, z: 0 }, { x: -40, z: -12 }, { x: 26, z: -18 }, { x: 88, z: -6 }] }
const bank = (x: number) => Math.abs(x) > 68 ? 12 : -4
const railDeck = roadProfile(m, rail)
bridgeStructure(output, rail, railDeck, 1, bank, [], () => true, p => Math.abs(p.x) < 15)
assert(vertices.some(([x, y]) => Math.abs(x) > 19 && Math.abs(x) < 62 && y < -4),
  'rail bridge needs founded piers off both banks')
assert(vertices.filter(([x]) => Math.abs(x) < 12).every(([, y]) => y > 9),
  'pier footprint must respect a waterfront landing underneath')
for (const tip of [railDeck[0], railDeck.at(-1)!]) {
  assert(vertices.some(([x, y]) => Math.abs(x - tip.x) < 2 && y < 12),
    'bridge end has no abutment')
}
assert(vertices.some(([x, y, z]) => Math.abs(x) < 8 && y > 13.8 && z < -21),
  'rail bridge railing does not follow the bend')

m.heights.fill(1.05)
const bridge: Route = { ...ramp, base: 'bridge', startHeight: 0, endHeight: 0,
  points: [{ x: -35, z: 0 }, { x: 35, z: 0 }] }
const approach: Route = { ...bridge, base: 'auto', points: [{ x: 35, z: 0 }, { x: 110, z: 0 }] }
const bankTracks = new Map([bridge, approach].map(r => [r, roadProfile(m, r)]))
const bankJoin = analyzeNetwork(bankTracks, 1).junctions
assert.equal(bankJoin.length, 1)
assert.equal(bankTracks.get(bridge)!.at(-1)!.y, bankTracks.get(approach)![0].y)
console.log('Bridge geometry, open underpasses, curved railway supports, dry bank joins and Unreal vertices passed')
