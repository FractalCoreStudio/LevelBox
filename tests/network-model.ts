import assert from 'node:assert/strict'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { generate, initial, type Route, type RouteKind, edgeWidth } from '../src/model'
import { readProject } from '../src/files'
import { build } from '../src/geometry'
import { roadProfile, analyzeNetwork, parkingBays } from '../src/network'
import { unrealScene } from '../src/unreal'
const m = generate({ ...initial, land: 'flat', density: 0, town: false })
const route = (
  kind: RouteKind,
  x: number,
  z: number,
  X: number,
  Z: number,
  opts: Partial<Route> = {},
): Route => ({
  kind,
  points: [
    { x, z },
    { x: X, z: Z },
  ],
  w: 12,
  ...opts,
})
const road = route('road', -120, 0, 120, 0, { parking: 'both', parkAngle: 45, lanes: 4 })
const tee = route('road', 0, 0, 0, 75)
const cross = route('road', 35, -70, 35, 70)
const rail = route('rail', -70, -100, -70, 100, { tracks: 2 })
const branch = route('rail', -70, -53, 35, -115, { branch: true })
const network = (...routes: Route[]) =>
  analyzeNetwork(new Map(routes.map((r) => [r, roadProfile(m, r)])), 1)
const join = (...routes: Route[]) => network(...routes).junctions
assert.equal(join(road, tee)[0].kind, 'fork')
assert.equal(join(road, { ...tee, branch: true })[0].kind, 'exit')
assert.equal(join(road, cross)[0].kind, 'junction')
assert.equal(join(rail, road)[0].kind, 'crossing')
assert.equal(join(rail, branch)[0].kind, 'switch')
const bridge: Route = { ...cross, startHeight: 6, endHeight: 6, base: 'bridge', spacing: 5 }
for (const result of [network(road, bridge), network(bridge, road)]) {
  assert.equal(result.junctions.length, 0)
  assert.equal(result.clearances.size, 1)
  const spans = result.clearances.get(bridge)!
  assert.equal(spans.length, 1)
  assert(Math.abs(spans[0].at - 70) < 0.001)
  assert(spans[0].radius > edgeWidth(road, 1))
}
assert.equal(edgeWidth(road, 1), 12.5)
const ramp = route('rail', 0, 55, 90, 90, { base: 'slope', endHeight: 9 })
const t = roadProfile(m, ramp)
assert(Math.abs(t.at(-1)!.y-t[0].y-9)<1e-8)
const j = join(road, tee)
const bays = parkingBays(road, roadProfile(m, road), j)
assert(bays.length > 20)
for (const bay of bays) {
  assert(Math.abs(bay.x) > j[0].radius)
  assert(Math.abs(Math.abs(bay.angle) - Math.PI / 4) < 0.001)
  const sideGap = Math.abs((bay.divider.x - bay.x) * Math.sin(bay.angle))
  assert(Math.abs(sideGap - 1.55) < 0.001)
}
m.routes = [
  road,
  tee,
  cross,
  rail,
  branch,
  ramp,
  route('road', 40, 100, 98, 185, { base: 'solid', endHeight: 12 }),
  route('rail', -140, 235, 180, 235, { base: 'bridge', startHeight: 9, endHeight: 9 }),
]
m.objects = [{ kind: 'station', x: -87, z: 30, w: 42, h: 9, d: 14, style: 0.42, angle: -Math.PI / 2 }]
const world = build(m)
const packet = unrealScene(m, world)
assert(
  packet.Sockets.some(
    (s) => s.Slot === 'station' && s.SocketName === 'Base' && s.Position.X === -8700 && s.Size.Z === 900,
  ),
)
assert(packet.Sockets.some((s) => s.Slot === 'switch' && s.Links.join(',') === '4,3'))
for (const socket of packet.Sockets) {
  if (socket.SocketName !== 'Junction') continue
  assert('Distances' in socket && socket.Distances.length === socket.Links.length)
  for (const [i, id] of socket.Links.entries()) {
    assert(packet.Routes[id])
    assert(socket.Distances[i] >= -0.001)
  }
}
assert(packet.Sockets.some((s) => s.Slot === 'parkingBay'))
// 12 m terrain + 0.58 m ballast + 9 m end offset. Export is in centimetres.
assert(Math.abs(packet.Routes[5].Points.at(-1)!.Z-2158)<1e-6)
for (const layer of packet.Surfaces) {
  const buf = Buffer.from(layer.Buffer, 'base64')
  assert(buf.length > 0 && buf.length % 48 === 0)
  for (let i = 0; i < buf.length; i += 16) {
    for (let d = 0; d < 12; d += 4) assert(Number.isFinite(buf.readFloatLE(i + d)))
    assert.equal(buf[i + 15], 255)
  }
}
assert.deepEqual(m, readProject(JSON.stringify(m)))
assert.throws(() => readProject(JSON.stringify({ ...m, routes: [{ ...road, parkAngle: 15 }] })))
const legacy = { ...m, format: 'mapform-1' }
assert.equal(readProject(JSON.stringify(legacy)).format, 'levelbox-1')
if (process.argv[2]) {
  const old = JSON.parse(readFileSync(process.argv[2], 'utf8'))
  assert.equal(old.format, 'mapform-1')
  const converted = readProject(JSON.stringify(old))
  assert.deepEqual(converted, { ...old, format: 'levelbox-1' })
  assert(build(converted).root.children.length)
}
const town = generate(initial)
const townScene = build(town)
const forest = townScene.root.children.filter((c) => c.name === 'forest')
assert(forest.length <= 8 && forest.length > 0)
assert.equal(
  forest.reduce((n, obj) => n + (obj as any).count, 0),
  town.objects.filter((o) => o.kind === 'tree').length,
)
mkdirSync('test-results', { recursive: true })
writeFileSync('test-results/network.levelbox.ue.json', JSON.stringify(packet))
console.log(
  'Network, supports, instancing, project migration and Unreal packet passed',
  forest.length,
  'tree batches',
)

// A straight extension is a connection even when the determinant vanishes.
const continuation = network(route('road', -120, 0, 0, 0), route('road', 0, 0, 120, 0))
assert.equal(continuation.junctions.length, 1)
assert(continuation.junctions[0].continuation)
// Abutments control the entire deck, including above a noisy valley.
const rugged = generate({ ...initial, land: 'flat', density: 0, town: false })
rugged.heights = rugged.heights.map((_, i) => 10 + 5 * Math.sin((i % 181) * 1.67))
for (const kind of ['road', 'rail'] as const) {
  const r = route(kind, -350, 0, 350, 0, { left: 'both', right: 'both' })
  for (const base of ['auto', 'bridge'] as const) {
    const t = roadProfile(rugged, { ...r, base })
    for (let i = 1; i < t.length - 1; i++) {
      const slope = (j: number) => (t[j].y - t[j - 1].y) / (t[j].length - t[j - 1].length)
      assert(Math.abs(slope(i + 1) - slope(i)) < (base === 'bridge' ? 1e-8 : 0.04))
    }
  }
}
