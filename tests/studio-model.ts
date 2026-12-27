import { strict as assert } from 'node:assert'
import {
  type Route,
  type Item,
  initial,
  generate,
  height,
  sculpt,
  rand,
  develop,
  dist,
  nearest,
} from '../src/model'
import {
  arrange,
  identify,
  conflicts,
  landing,
  resample,
  split,
  initKnots,
  preset,
  isBuilding,
  attach,
} from '../src/planning'
import { roadProfile, analyzeNetwork, atDistance } from '../src/network'
import { Driver } from '../src/flow'
import { readProject } from '../src/files'
import { unrealScene } from '../src/unreal'
import { build } from '../src/geometry'
import { readFileSync, writeFileSync } from 'node:fs'
for (const seed of [initial.seed, 34567, 20265])
  for (const land of ['coast', 'valley', 'mountains'] as const) {
    const m = generate({ ...initial, land, seed, density: 0 })
    for (const r of m.routes.filter((r) => r.kind === 'road')) {
      assert(
        landing(m, r, 0) && landing(m, r, -1),
        'Wet or steep endpoint ' + land + ' ' + seed + ' ' + r.id,
      )
      assert(
        !m.objects.some((o) => isBuilding(o) && conflicts(o, r)),
        'Overlapping road ' + land + ' ' + seed + ' ' + r.id,
      )
    }
    const profiles = new Map(m.routes.map((r) => [r, roadProfile(m, r)]))
    const { junctions } = analyzeNetwork(profiles, 1)
    for (const j of junctions)
      for (const l of j.links) {
        const t = profiles.get(l.route)!
        assert(
          Math.abs(atDistance(t, l.at).y - j.y) < 0.8,
          'Height gap at junction ' +
            land +
            ' ' +
            seed +
            ' ' +
            Math.abs(atDistance(t, l.at).y - j.y).toFixed(2),
        )
      }
    console.log(seed, land, m.routes.length, 'routes', junctions.length, 'nodes', m.objects.length, 'lots')
  }
const m = generate({ ...initial, land: 'flat', density: 0, town: false })
const road: Route = { kind: 'road', points: [], w: 16, ...preset('jp'), frontage: 'house' }
initKnots(
  road,
  [
    { x: -160, z: 0 },
    { x: 160, z: 0 },
  ],
  true,
)
m.routes.push(road)
identify(m)
develop(m, road, rand(400), 'house')
identify(m)
arrange(m)
const before = structuredClone(m)
assert(before.objects.length > 1)
split(road, 0)
resample(road)
assert(road.points.every((p) => Math.abs(p.z) < 0.00001))
road.knots![1].z = 42
resample(road)
assert(arrange(m, before) > 0)
assert(!m.objects.some((o) => conflicts(o, road)))
const side: Route = {
  points: [
    { x: 0, z: 42 },
    { x: 0, z: 160 },
  ],
  kind: 'road',
  w: 11,
}
m.routes.push(side)
const old = structuredClone(road)
road.knots![1].z = 55
resample(road)
attach(m, road, old)
assert(nearest(side.points[0], road).d < 0.01)
sculpt(m, { x: 0, z: 55 }, 60, 'lake')
assert(height(m, 0, 55) > 0 && height(m, 33, 83) < 1)
sculpt(m, { x: 33, z: 83 }, 26, 'coastOut')
assert(height(m, 33, 83) > 0)
sculpt(m, { x: 33, z: 83 }, 26, 'coastIn')
assert(height(m, 33, 83) < 0)
const track = roadProfile(m, road)
const driver = new Driver(road, new Map([[road, track]]), [], 0)
assert(driver.lane().z < track[0].z)
road.traffic = 'right'
assert(driver.lane().z > track[0].z)
m.quests = [{ id: 'q123', name: 'Test', steps: [m.objects[0].id!] }]
identify(m)
assert.deepEqual(readProject(JSON.stringify(m)), JSON.parse(JSON.stringify(m)))
road.textures = { surface: 'test' }
m.images = { test: 'data:image/webp;base64,' + readFileSync('public/coast.webp').toString('base64') }
const data = unrealScene(m, build(m))
assert(data.Surfaces.find((s) => s.MaterialKey === 'surface_test')?.UVs?.length)
assert(data.Sockets.some((s) => s.ObjectId === m.quests![0].steps[0]))
writeFileSync('test-results/fixtures.json', JSON.stringify(data))
console.log('Editing, links, shore, lane rules, quests and materials passed')
