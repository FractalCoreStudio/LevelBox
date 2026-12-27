import { strict as assert } from 'node:assert'
import { writeFileSync } from 'node:fs'
import {
  generateHeight,
  recoverRiver,
  generate,
  initial,
  height,
  treeSite,
  N,
  STEP,
  sculpt,
  type Route,
} from '../src/model'
import { composeRivers, pickRiver } from '../src/rivers'
import { initKnots, split, resample, arrange } from '../src/planning'
import { laneOffset, lanePlan } from '../src/lanes'
import { readProject } from '../src/files'
import { unrealScene } from '../src/unreal'
import { build } from '../src/geometry'

const flat = () => generate({ ...initial, land: 'flat', density: 0, town: false })
const center = { x: 0, z: 0 },
  idx = ((N + 1) * N) / 2 + N / 2
const old = flat()
old.settings = { ...initial }
old.heights = generateHeight(old.settings, true)
old.heights[idx] = -27
const recovered = recoverRiver(old)!
assert(recovered.river.kind === 'river' && recovered.ground[idx] === -27)
assert(!recoverRiver({ ...old, heights: recovered.ground }))
const terrain = flat()
assert(treeSite(terrain, center, 12))
terrain.heights[idx + 1] = -5
assert(!treeSite(terrain, center, 12), 'reject the tree on the edge')
terrain.heights[idx + 1] = 12
sculpt(terrain, center, 48, 'level', 32, 25)
assert.equal(terrain.heights[idx], 17)
sculpt(terrain, center, 48, 'terrace', 0, 100, 60, 10)
assert.equal(terrain.heights[idx], 20)
terrain.heights[idx] = 63
sculpt(terrain, center, 60, 'soften', 0, 100)
assert(terrain.heights[idx] > 19 && terrain.heights[idx] < 40)
const rough = flat()
sculpt(rough, center, 64, 'rough', 0, 80)
assert(Math.max(...rough.heights) > 12 && Math.min(...rough.heights) < 12)
for (const land of ['coast', 'valley', 'mountains'] as const) {
  const m = generate({ ...initial, land, density: 30 })
  const trees = m.objects.filter((o) => o.kind === 'tree')
  assert(trees.length > 100 && trees.every((t) => treeSite(m, t, t.w)))
  assert.equal(!!m.ground, land !== 'mountains')
  const before = m.heights.slice()
  composeRivers(m)
  assert.deepEqual(m.heights, before)
  console.log(land, trees.length, 'trees, stable height field')
}
const m = flat(),
  dry = m.heights.slice()
const river: Route = { kind: 'river', w: 40, points: [], depth: 12, bank: 20 }
initKnots(river, [{ x: -160, z: 0 }, center, { x: 160, z: 0 }], true)
river.knots![1].width = 100
resample(river)
m.routes.push(river)
composeRivers(m)
assert(height(m, 0, 45) < 0 && height(m, 0, 55) > 0)
assert(height(m, -160, 25) > 0 && height(m, 160, 15) < 0)
assert(pickRiver(m, { x: 0, z: 40 }) === river)
assert(!pickRiver(m, { x: 0, z: 52 }))
split(river, 0)
resample(river)
assert.equal(river.knots![1].width, 70)
const second: Route = { kind: 'river', w: 26, depth: 22, bank: 24, points: [] }
initKnots(
  second,
  [
    { x: 0, z: -160 },
    { x: 0, z: 160 },
  ],
  true,
)
m.routes.push(second)
composeRivers(m)
const first = m.heights.slice()
m.routes.reverse()
composeRivers(m)
assert.deepEqual(m.heights, first)
m.routes.pop()
composeRivers(m)
assert(height(m, 100, 0) === 12 && height(m, 0, 0) < -21)
sculpt(m, { x: 0, z: 80 }, 40, 'raise', 0, 25)
composeRivers(m)
m.routes = []
composeRivers(m)
assert(height(m, 0, 80) > 20 && height(m, 0, 0) === 12 && !m.ground)
assert.deepEqual(dry, flat().heights)
for (const traffic of ['left', 'right'] as const)
  for (let lanes = 2; lanes <= 8; lanes++)
    for (let f = 1; f < lanes; f++) {
      const r: Route = { kind: 'road', lanes, forwardLanes: f, w: lanes * 5, traffic, points: [] }
      const { forward, back, divider } = lanePlan(r)
      const offsets = new Set<number>()
      for (const d of [1, -1])
        for (let i = 0; i < (d > 0 ? forward : back); i++) {
          const offset = laneOffset(r, d, i)
          assert.equal(offset < 5 * divider - r.w / 2, d > 0 === (traffic === 'left'))
          offsets.add(Math.round(offset * 2))
        }
      assert.equal(offsets.size, lanes)
    }
const road: Route = {
  kind: 'road',
  id: 'rroad',
  lanes: 7,
  forwardLanes: 3,
  w: 42,
  traffic: 'left',
  points: [
    { x: 0, z: -230 },
    { x: 0, z: 230 },
  ],
}
m.routes = [road, river]
composeRivers(m)
assert.equal(arrange(m), 0)
const saved = JSON.parse(JSON.stringify(m))
assert.deepEqual(readProject(JSON.stringify(m)), saved)
const packet = unrealScene(m, build(m))
assert.equal(packet.Routes[0].ForwardLines, 3)
const bed = packet.Routes[1]
assert.equal(bed.Points.length, bed.PointWidths.length)
assert.equal(Math.max(...bed.PointWidths), 10000)
assert(bed.Points.every((p) => p.Z === 0))
writeFileSync('test-results/river.json', JSON.stringify(packet))
saved.routes[0].forwardLanes = 7
assert.throws(() => readProject(JSON.stringify(saved)))
saved.routes[0].forwardLanes = 3
saved.routes[1].knots[0].width = 500
assert.throws(() => readProject(JSON.stringify(saved)))
console.log(
  'Variable river widths, edits, ground restoration, trees, lane layouts, packet and validation OK',
)
