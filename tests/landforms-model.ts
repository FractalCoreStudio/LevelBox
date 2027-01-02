import { strict as assert } from 'node:assert'
import { Raycaster, Vector3 } from 'three'
import { generate, initial, N, STEP, type Route, type Item, height, treeSite } from '../src/model'
import { readProject } from '../src/files'
import { conflicts, initKnots } from '../src/planning'
import { composeRivers } from '../src/rivers'
import { build } from '../src/geometry'
import { unrealScene } from '../src/unreal'
import { boreFloor, tunnelIssue } from '../src/tunnels'
import { makeIsland, defaults, boundary } from '../src/island'

const blank = () => generate({ ...initial, land: 'flat', town: false, density: 0 })
const m = blank()
const index = (x: number, z: number) =>
  Math.round((z + 500) / STEP) * (N + 1) + Math.round((x + 500) / STEP)
m.heights = m.heights.map((_, k) => {
  const x = (k % (N + 1)) * STEP - 500,
    z = Math.floor(k / (N + 1)) * STEP - 500
  return 16 + 0.02 * x + Math.max(0, 142 - Math.hypot(x, z) * 0.82)
})
const saved = m.heights.slice()
const tunnel: Route = {
  kind: 'tunnel',
  id: 't1',
  w: 16,
  points: [
    { x: -200, z: 0 },
    { x: 200, z: 0 },
  ],
}
assert.equal(tunnelIssue(m, tunnel), '')
assert(tunnelIssue(m, { ...tunnel, points: [tunnel.points[0], tunnel.points[0]] }))
m.routes.push(tunnel)
const world = build(m)
const track = world.tracks.get(tunnel)!
// Both portals sit 0.2 above the unmodified approach. The ridge must not
// affect the intervening grade, the mesh hit or the walkable floor.
const centerFloor = 16.2
assert(track.every((v) => Math.abs(v.y - centerFloor - 0.02 * v.x) < 1e-5))
assert.deepEqual(saved, m.heights)
const meshes = world.root.children.filter((o) => ['road', 'terrain'].includes(o.name))
for (const offset of [-6.4, 0, 6.4]) {
  const ray = new Raycaster(new Vector3(-201, 15, offset), new Vector3(1, 0.02, 0).normalize(), 0, 402)
  const hits = ray.intersectObjects(meshes)
  assert.equal(hits.length, 0, JSON.stringify(hits.map((h) => [h.point, h.object.name])))
}
const top = new Raycaster(new Vector3(0, 300, 0), new Vector3(0, -1, 0)).intersectObjects(meshes)
assert(Math.abs(top[0].point.y - 158) < 0.001)
assert(top.some((hit) => Math.abs(hit.point.y - centerFloor) < 0.001))
assert(Math.abs(boreFloor(world.tracks, 0, 0, centerFloor, 158)! - centerFloor) < 0.01)
for(const x of [-198.3,-17,0,96.2,199.9]){
  const expected=centerFloor+0.02*x
  for(const vertices of [track,[...track].reverse()]){
    const network=new Map([[tunnel,vertices]])
    assert(Math.abs(boreFloor(network,x,1,expected,158)!-expected)<1e-5)
    assert.equal(boreFloor(network,-201,0,12.2,12),undefined)
    assert.equal(boreFloor(network,201,0,20.2,20),undefined)
  }
}
assert.equal(boreFloor(world.tracks, 0, 0, 158, 158), undefined)
const lot: Item = { kind: 'house', x: 0, z: 0, w: 14, h: 8, d: 10, style: 0, angle: 0 }
assert(!conflicts(lot, tunnel, m))
assert(conflicts({ ...lot, x: 199 }, tunnel, m))
const data = unrealScene(m, world)
assert(data.Surfaces.some((s) => s.Layer === 'terrain'))
assert(data.Surfaces.some((s) => s.Layer === 'road'))
assert.deepEqual(readProject(JSON.stringify(m)).routes, m.routes)
console.log('Tunnel geometry, roof, walkway, height and project OK')

const sea = blank()
sea.heights.fill(-16)
assert(tunnelIssue(sea, tunnel))
const corners = [
  { x: -180, z: -130 },
  { x: 180, z: 130 },
]
const recipe = { ...defaults, outline: boundary('ellipse', corners) }
assert(!makeIsland(sea, { ...recipe, outline: corners }))
const one = makeIsland(sea, recipe)!,
  two = makeIsland(sea, recipe)!
assert(one.area > 55000 && one.area < 95000)
assert(one.count > 0)
assert.deepEqual(one.project, two.project)
assert(sea.heights.every((v) => v === -16))
assert.equal(sea.settings.seed, one.project.settings.seed)
assert.equal(one.project.heights[0], -16)
assert(one.project.objects.every((o) => treeSite(one.project, o, o.w)))
assert.deepEqual(readProject(JSON.stringify(one.project)).islandRecipe, recipe)
assert.throws(() =>
  readProject(JSON.stringify({ ...one.project, islandRecipe: { ...recipe, variation: 101 } })),
)
const mask = (h: number[]) => h.map((y) => y > 0)
const next = makeIsland(sea, { ...recipe, seed: 800 })!
assert.notDeepEqual(mask(next.project.heights), mask(one.project.heights))
const rect = { ...recipe, outline: boundary('rectangle', corners), variation: 0, trees: 0 }
const regular = makeIsland(sea, rect)!
assert.equal(regular.count, 0)
assert.deepEqual(
  mask(regular.project.heights),
  mask(makeIsland(sea, { ...rect, seed: 624 })!.project.heights),
)
const filled = blank()
assert(height(makeIsland(filled, rect)!.project, 195, 0) < 0)
filled.objects.push(lot)
filled.routes.push({
  kind: 'road',
  points: [
    { x: 0, z: 40 },
    { x: 190, z: 40 },
  ],
  w: 12,
})
const safe = makeIsland(filled, recipe)!
assert(safe.protected)
for (const [x, z] of [
  [0, 0],
  [150, 40],
  [100, 40],
  [190, 40],
])
  assert.equal(filled.heights[index(x, z)], safe.project.heights[index(x, z)])
const river: Route = { kind: 'river', w: 20, points: [] }
initKnots(
  river,
  [
    { x: -400, z: -66 },
    { x: 400, z: -66 },
  ],
  true,
)
filled.routes.push(river)
composeRivers(filled)
const crossing = makeIsland(filled, recipe)!
assert(height(crossing.project, 0, -66) < 0)
assert(crossing.project.ground![index(0, -66)] > 0)
assert.deepEqual(crossing.project.routes, filled.routes)
console.log('Island seeds, coastlines, trees, water, protection and persistence OK')
