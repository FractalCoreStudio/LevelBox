import { strict as assert } from 'node:assert'
import { writeFileSync } from 'node:fs'
import { generate, initial, type Item } from '../src/model'
import { WalkMap, person, atWork, reconcilePeople } from '../src/people'
import { build } from '../src/geometry'
import { Figures } from '../src/figure'
import { Group, InstancedMesh, Mesh, Box3, Matrix4 } from 'three'
import { unrealScene } from '../src/unreal'
import { readProject } from '../src/files'
import { composeRivers, reduceRiver } from '../src/rivers'
import { initKnots } from '../src/planning'
const m = generate({ ...initial, land: 'flat', town: false, density: 0 })
const home: Item = {
  id: 'h1',
  kind: 'house',
  x: -50,
  z: -12,
  w: 16,
  d: 14,
  h: 10,
  angle: 0,
  style: 0,
  role: 'home',
}
const goal: Item = { ...home, id: 's1', kind: 'shop', role: 'shop', x: 50 }
m.objects = [home, goal]
const n = person(m, home)
n.avatar = 'BP_Mika'
m.people = [n]
assert(n.home === 'h1' && n.goal === 's1')
assert(atWork(n, 10) && !atWork(n, 22))
assert(atWork({ ...n, start: 22, end: 5 }, 2))
assert.deepEqual(readProject(JSON.stringify(m)).people, m.people)
assert.throws(() => readProject(JSON.stringify({ ...m, people: [{ ...n, avatar: '<img>' }] })))
m.routes = [{ kind: 'river', w: 26, points: [], bank: 12, depth: 10 }]
initKnots(
  m.routes[0],
  Array.from({ length: 21 }, (_, i) => ({ x: 0, z: -500 + i * 50 })),
  true,
)
assert.equal(reduceRiver(m.routes[0]), 19)
composeRivers(m)
assert.equal(new WalkMap(m, new Map()).trip(n).path.length, 0)
m.routes.push({
  kind: 'foot',
  w: 5,
  points: [
    { x: -64, z: 2 },
    { x: 64, z: 2 },
  ],
})
assert.equal(new WalkMap(m, new Map()).trip(n).issue, 'Gehwege getrennt')
m.routes[0].bank = 26
composeRivers(m)
const world = build(m)
const trip = new WalkMap(m, world.tracks).trip(n)
const access = world.access.doors.get(home)!
assert.equal(access.route, m.routes[1])
assert.equal(access.face, 'front')
assert.equal(access.door.z, -5)
assert.equal(access.link?.z, 2)
assert.equal(trip.path[0].z, -4)
home.face = 'back'
assert.equal(new WalkMap(m, world.tracks).trip(n).issue, 'Gehweg am Haus fehlt')
home.face = 'auto'
assert(trip.length > 100)
assert(trip.path.some((p) => p.x === 0 && Math.abs(p.z - 2) < 3 && p.y > 0))
const scene = unrealScene(m, world),
  record = scene.Characters[0]
assert.equal(record.Spawn!.X, -5000)
const socket = scene.Sockets.find((s) => s.SocketName === 'WalkConnection' && s.ObjectId === home.id)!
assert.deepEqual(socket.Links, [1])
assert.equal(socket.Position.Y, 200)
for (const name of ['Entrance', 'Doorstep', 'WalkConnection'])
  assert.equal(scene.Sockets.filter((s) => s.SocketName === name).length, 2)
assert(record.PreviewPath.length > 45 && record.Avatar === n.avatar)
writeFileSync('test-results/people.json', JSON.stringify(scene))
home.doorOffset = 50
assert.equal(build(m).access.doors.get(home)?.door.x, -46)
delete home.doorOffset
m.objects.pop()
reconcilePeople(m)
assert.equal(n.goal, '')
for (const land of ['coast', 'valley'] as const) {
  const g = generate({ ...initial, land, density: 0 })
  const river = g.routes.find((r) => r.kind === 'river')!
  const count = river.knots!.length
  // The coastal generator also models the widening mouth. Keep the same
  // editable-knot budget upstream and check that the mouth remains intact.
  const mouth = land==='coast' && (river.knots!.at(-1)!.width??0)>river.w+40
  assert(count <= 12 + Number(mouth))
  const editable=structuredClone(river)
  reduceRiver(editable)
  assert(editable.knots!.length<=12)
  const scene = build(g)
  const graph = new WalkMap(g, scene.tracks, scene.junctions)
  g.people = []
  for (let i = 0; i < 5; i++) g.people.push(person(g, undefined, graph))
  const lengths = g.people.map((p) => Math.round(graph.trip(p).length))
  console.log(land, count, 'river knots, route lengths', lengths)
  assert.equal(lengths.filter(Boolean).length, 5)
}
console.log('NPC planning, river barriers, pedestrian bridge, schedules, packet and validation OK')

// Both sidewalks must face up, including the side with a negative lateral offset.
const street = generate({ ...initial, land: 'flat', town: false, density: 0 })
street.routes = [
  {
    kind: 'road',
    points: [
      { x: -90, z: 0 },
      { x: 90, z: 0 },
    ],
    id: 'main',
    left: 'foot',
    right: 'foot',
    w: 14,
  },
]
const block = build(street)
const paths = block.root.getObjectByName('paths') as Mesh
const { normal, position } = paths.geometry.attributes
const sides = new Set<number>()
for (let i = 0; i < normal.count; i++) {
  if (Math.abs(normal.getY(i)) > 0.98) {
    assert(normal.getY(i) > 0)
    sides.add(Math.sign(position.getZ(i)))
  }
}
assert.equal(sides.size, 2)
// Two connected doorsteps on opposite sides still need a marked crossing.
street.objects = [
  { ...home, x: 0, z: -23, face: 'front' },
  { ...goal, x: 0, z: 23, face: 'back' },
]
const streetTrip = () => {
  const world = build(street)
  return new WalkMap(street, world.tracks, world.junctions, world.access).trip({ ...n, goal: goal.id! })
}
assert.equal(streetTrip().issue, 'Gehwege getrennt')
street.routes.push({
  kind: 'road',
  points: [
    { x: 42, z: -90 },
    { x: 42, z: 90 },
  ],
  id: 'side',
  left: 'foot',
  right: 'foot',
  w: 14,
})
const crossing = streetTrip()
assert(crossing.length > 65 && crossing.path.some((p) => Math.abs(p.z) < 2 && Math.abs(p.x - (42 - 13.5 - 1.6)) < 2))
street.routes[0].crosswalk = false
street.routes[1].crosswalk = false
assert.equal(streetTrip().issue, 'Gehwege getrennt')

const body = new Group(),
  figures = new Figures(body)
const pose = (i: number) => figures.add({ x: i, y: 0, z: 0 }, 1.75, 0, i * 0.352, i > 0, 0x3377dd)
figures.begin()
pose(0)
figures.finish()
const bounds = new Box3()
for (const part of body.children as InstancedMesh[]) {
  if (part.material.transparent) continue
  part.computeBoundingBox()
  bounds.union(part.boundingBox!)
}
assert(Math.abs(bounds.max.y - 1.75) < 0.001 && Math.abs(bounds.min.y) < 0.001)
figures.begin()
for (let i = 0; i < 129; i++) pose(i)
figures.finish()
assert.equal(body.children.length, 7)
for (const part of body.children as InstancedMesh[]) {
  assert.equal(part.count, part.instanceMatrix.count)
  const matrix = new Matrix4()
  for (let i = 0; i < part.count; i++) {
    part.getMatrixAt(i, matrix)
    assert(matrix.determinant() > 0)
  }
}
console.log('Sidewalk normals, crossings, 175 cm model and shared geometry for 128 NPCs plus reference OK')
