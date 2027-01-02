import assert from 'node:assert/strict'
import { Color, Mesh, Raycaster, Vector3 } from 'three'
import { lindenhafen } from './lindenhafen.mjs'
import { readProject } from '../src/files'
import { build } from '../src/geometry'
import { atDistance, crossingSpan, isBridge, shift } from '../src/network'
import { dist, edgeWidth, generate, initial, nearest, type Point, type Route } from '../src/model'
import { asphaltEdge, bands } from '../src/edges'
import { railCrossings, railHeadHeight } from '../src/railway'
import { Mobility } from '../src/mobility'
import { sidewalkRuns } from '../src/sidewalks'
import type { View } from '../src/view'

const sample = readProject(lindenhafen)
const city = build(sample)
const crossings = city.junctions.filter(j => j.kind === 'crossing')
assert.equal(crossings.length, 1)
const [site] = crossings
const cityRoad = site.links.find(l => l.route.id === 'markt')!
const cityRail = site.links.find(l => l.route.id === 'bahn')!
assert(cityRoad && cityRail)
const roadProfile = city.tracks.get(cityRoad.route)!
const roadSpan = crossingSpan(site, cityRoad)
const railSpan = crossingSpan(site, cityRail)
assert(roadSpan.to - roadSpan.from < 17 && railSpan.to - railSpan.from < 30, 'crossing uses a generic radius')
assert(Math.abs(railSpan.to - cityRail.at - (cityRail.at - railSpan.from)) > 1, 'asymmetric road cross-section was ignored')

const hit = (mesh: Mesh, p: Point) => new Raycaster(new Vector3(p.x, 100, p.z), new Vector3(0, -1, 0), 0, 200)
  .intersectObject(mesh)[0]?.point.y
const walk = city.root.getObjectByName('paths') as Mesh
for (const offset of [-9, 9, 12]) {
  const inside = atDistance(roadProfile, cityRoad.at + .5)
  const outside = atDistance(roadProfile, cityRoad.at + 12)
  assert(Math.abs(hit(walk, shift(inside, offset))! - inside.y - .008) < .02, 'walk or cycle band is raised across the rails')
  assert(Math.abs(hit(walk, shift(outside, offset))! - outside.y - .18) < .04, 'curb ends too far from the rails')
}

const runs = sidewalkRuns(city.tracks, city.junctions)
const walkPoints = city.access.spans.filter(span => span.route === cityRoad.route && !span.crossing).map(span => span.a)
for (const at of [roadSpan.from - 3, roadSpan.from, roadSpan.to, roadSpan.to + 3]) {
  const p = roadProfile.find(p => Math.abs(p.length - at) < 1e-6)!
  for (const side of [-1, 1]) for (const band of bands(cityRoad.route, side)) {
    const center = shift(p, side * (band.offset + 1.5))
    const y = hit(walk, shift(p, side * (band.offset + 1.85)))!
    const mover = runs.filter(run => run.bike === (band.kind === 'bike'))
      .flatMap(run => run.track).find(p => dist(p, center) < 1e-6)
    assert(mover && Math.abs(mover.y - y) < .02,
      `${band.kind} mover at ${at} on side ${side}: ${mover?.y} differs from rendered surface ${y}`)
    if (band.kind === 'foot') {
      const access = walkPoints.find(p => dist(p, center) < 1e-6)
      assert(access && Math.abs(access.y - y) < .02, 'pedestrian navigation does not follow the crossing curb')
    }
  }
}

function gates(project: typeof sample, world: ReturnType<typeof build>, site: typeof crossings[number]) {
  const mobility = new Mobility({ world, project, hidden: new Set() } as unknown as View)
  const arms = mobility.root.getObjectsByProperty('name', 'crossing-gate')
  assert.equal(arms.length, 2)
  const road = site.links.find(l => l.route.kind === 'road')!
  const { from, to } = crossingSpan(site, road)
  const signs = world.root.getObjectByName(site.links[0].route.kind) as Mesh
  for (const dir of [-1, 1]) {
    const center = atDistance(world.tracks.get(road.route)!, dir > 0 ? from - 2 : to + 2)
    const side = road.route.traffic === 'left' ? -dir : dir
    const expected = shift(center, side * (edgeWidth(road.route, side) + 1.4))
    const arm = arms.find(arm => dist(arm.position, expected) < 1e-6)
    assert(arm && Math.abs(arm.position.y - expected.y - 1.14) < 1e-6, 'gate is outside the expected approach')
    assert(Math.abs(hit(signs, expected)! - expected.y - 3.6) < .02, 'gate and warning sign use different posts')
  }
  mobility.tick(1, [site])
  assert(arms.every(arm => arm.rotation.z === 0), 'crossing does not close with an approaching train')
  mobility.tick(1, [])
  assert(arms.every(arm => arm.rotation.z > 1.4), 'crossing does not reopen')
}
gates(sample, city, site)

function inserts(world: ReturnType<typeof build>) {
  const mesh = world.root.getObjectByName('rail') as Mesh
  const { position, color } = mesh.geometry.attributes
  const tint = new Color(0x656e70)
  const points: Point[] = []
  for (let i = 0; i < position.count; i++) {
    if (Math.abs(color.getX(i) - tint.r) < 1e-6 && Math.abs(color.getY(i) - tint.g) < 1e-6 &&
      Math.abs(color.getZ(i) - tint.b) < 1e-6) points.push({ x: position.getX(i), z: position.getZ(i) })
  }
  return points
}

const cityPanel = inserts(city)
assert(cityPanel.length > 10)
for (const p of cityPanel) assert(nearest(p, cityRoad.route).d <= asphaltEdge(cityRoad.route, 1) + .71,
  'rail insert extends across the sidewalk or beside the road')

const m = generate({ ...initial, land: 'flat', town: false, density: 0 })
m.heights.fill(12)
const road: Route = { kind: 'road', w: 17, left: 'foot', right: 'both', traffic: 'left',
  points: [{ x: -180, z: -6 }, { x: -42, z: -2 }, { x: 0, z: 0 }, { x: 51, z: -3 }, { x: 180, z: -9 }] }
const rail: Route = { kind: 'rail', w: 17, tracks: 3,
  points: [{ x: -145, z: -60 }, { x: -41, z: -11 }, { x: 0, z: 0 }, { x: 63, z: 12 }, { x: 155, z: 42 }] }
m.routes = [road, rail]
const skewed = build(m)
const [joint] = skewed.junctions
assert.equal(joint.kind, 'crossing')
for (const link of joint.links) {
  const profile = skewed.tracks.get(link.route)!, { from, to } = crossingSpan(joint, link)
  assert(to - from > 60, 'shallow curved overlap was truncated')
  for (const p of profile.filter(p => p.length >= from && p.length <= to)) {
    assert(Math.abs(p.y - joint.y) < .00001, 'profiles disagree across the crossing')
    assert(!isBridge(link.route, p), 'level crossing classified as a bridge')
  }
}
const embedded = railCrossings(rail, skewed.junctions)
assert.equal(railHeadHeight(embedded, embedded[0].from + 1, 1), .045)
assert.equal(railHeadHeight(embedded, embedded[0].to - 1, 1), .045)
const curvePanel = inserts(skewed)
assert(curvePanel.length > 500, 'curved crossing has too little clipped surface')
assert(curvePanel.every(p => nearest(p, road).d < asphaltEdge(road, 1) + 1.1), 'curved insert leaves the roadway')
assert(curvePanel.every(p => nearest(p, rail).d < edgeWidth(rail, 1) + .4), 'curved insert leaves the railway')
gates(m, skewed, joint)

const flyover = build({ ...m, routes: [road, { ...rail, base: 'bridge', startHeight: 8, endHeight: 8 }] })
assert.equal(flyover.junctions.filter(j => j.kind === 'crossing').length, 0)
assert.equal(inserts(flyover).length, 0)
console.log('Lindenhafen and skewed rail-road crossings, walking surfaces, warning signs, gates and grade separation passed')
