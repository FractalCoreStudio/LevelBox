import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Color, Vector3, type Mesh } from 'three'
import { bands } from '../src/edges'
import { build } from '../src/geometry'
import { readProject } from '../src/files'
import { boundsOf, generate, height, initial, STEP, type Route } from '../src/model'
import { atDistance, shift } from '../src/network'
import { pathEdge, pathProfile } from '../src/paths'
import { unrealScene } from '../src/unreal'

const m = generate({ ...initial, land: 'flat', town: false, density: 0, size: 1000 })
const { min, north, nx } = boundsOf(m)
m.heights = m.heights.map((_, i) => {
  const x = min + (i % (nx + 1)) * STEP, z = north + Math.floor(i / (nx + 1)) * STEP
  return Math.max(12, 72 + .28 * x + .56 * z + 14 * Math.sin(x / 8) + 10 * Math.cos((x + z) / 11))
})
const bike: Route = {
  id: 'hillside', kind: 'bike', w: 4, points: [
    { x: -82, z: -13 }, { x: -48, z: -11 }, { x: -31, z: 12 }, { x: -10, z: 14 },
    { x: 8, z: 6 }, { x: 29, z: 8 }, { x: 74, z: 34 },
  ],
}
m.routes = [bike]
const original = m.heights.slice()
const world = build(m)
const track = world.paths.get(bike)!
assert.deepEqual(m.heights, original, 'earthworks are derived from the route')
assert.equal(world.graded.heights[0], original[0], 'do not grade away from the corridor')
const forwardGrade = Math.max(...track.map(p => p.grade))
const reverseGrade = pathProfile(m, { ...bike, points: [...bike.points].reverse() }).maxGrade
assert(forwardGrade < 65 && track.every(p => p.steps === 0), `cycle deck followed short cliffs: ${forwardGrade}`)
assert(Math.abs(forwardGrade - reverseGrade) < 1e-8, 'reversing the route retains its grade')

const mesh = world.root.getObjectByName('paths') as Mesh
const { position, color } = mesh.geometry.attributes
const tint = new Color()
let faces = 0, skirts = 0, maxGap = 0
for (let i = 0; i < position.count; i += 3) {
  const paint = tint.fromBufferAttribute(color, i).getHex()
  if (paint === 0x858780) {
    skirts++
    // Both triangles of a side wall have a bottom corner buried in the terrain.
    assert([i, i + 1, i + 2].some(j =>
      position.getY(j) <= height(world.graded, position.getX(j), position.getZ(j)) - .17))
  }
  if (paint !== 0xaf5042) continue
  faces++
  const sample = (a: number, b: number, c: number, get: (index: number) => number) =>
    a * get.call(position, i) + b * get.call(position, i + 1) + c * get.call(position, i + 2)
  const x = position.getX(i), z = position.getZ(i)
  const winding = (position.getZ(i + 1) - z) * (position.getX(i + 2) - x) -
    (position.getX(i + 1) - x) * (position.getZ(i + 2) - z)
  assert(winding > 0, 'folded cycle surface')
  for (let u = 0; u <= 8; u++) for (let v = 0; v <= 8 - u; v++) {
    const b = u / 8, c = v / 8, a = 1 - b - c
    const x = sample(a, b, c, position.getX), y = sample(a, b, c, position.getY), z = sample(a, b, c, position.getZ)
    const gap = y - height(world.graded, x, z)
    assert(gap >= .09, `buried cycle deck at ${x}, ${z}: ${gap}`)
    maxGap = Math.max(maxGap, gap)
  }
}
assert.equal(faces, (track.length - 1) * 2, 'each section has both deck triangles')
assert.equal(skirts, faces * 2 + 4, 'both sides and the two free ends have supported walls')
assert(maxGap < 2, `hillside falls too far below cycle deck: ${maxGap}`)
const packet = unrealScene(m, world)
assert.deepEqual(packet.Routes[0].Points, track.map(p => ({ X: p.x * 100, Y: p.z * 100, Z: p.y * 100 })))
const bytes = Buffer.from(packet.Surfaces.find(s => s.Layer === 'paths')!.Buffer, 'base64')
assert.equal(bytes.length, position.count * 16)
for (let i = 0; i < position.count; i++) {
  assert.equal(bytes.readFloatLE(i * 16 + 8), Math.fround(position.getY(i) * 100))
}

// Road joins keep their actual graded height even when the path cuts a hillside.
const road: Route = { kind: 'road', w: 12, right: 'both', startHeight: 4, endHeight: 4,
  points: [{ x: -90, z: -80 }, { x: 90, z: -80 }] }
const connector: Route = { ...bike, points: [{ x: 14, z: -80 }, { x: 15, z: -52 }, { x: 32, z: 3 }] }
m.routes = [road, connector]
const connected = build(m).paths.get(connector)!
assert(connected[0].lip)
assert.equal(connected[0].y, connected[0].lip.y)

const climb: Route = { ...bike, points: [{ x: -125, z: 0 }, { x: 125, z: 0 }] }
m.heights = m.heights.map((_, i) => 100 + .5 * Math.max(-155, Math.min(155, min + (i % (nx + 1)) * STEP)))
m.routes = [climb]
const uphill = build(m)
for (const [i, p] of uphill.paths.get(climb)!.entries()) {
  if (i) assert(Math.abs(p.grade - 50) < 1e-8, 'a sustained hillside can be steeper than a local ramp')
  assert(p.y - p.ground > .17 && p.y - p.ground < .19, 'do not excavate a constant hillside to reduce grade')
  assert(Math.abs(height(uphill.graded, p.x, p.z) - p.ground) < .02,
    'terrain follows the unchanged incline through a free end')
}

type Face = [Vector3, Vector3, Vector3]

function deckHeight([a, b, c]: Face, x: number, z: number, tolerance = .001) {
  const bx = b.x - a.x, bz = b.z - a.z, cx = c.x - a.x, cz = c.z - a.z
  const area = bx * cz - bz * cx
  const u = ((x - a.x) * cz - (z - a.z) * cx) / area
  const v = (bx * (z - a.z) - bz * (x - a.x)) / area
  if (u >= -tolerance && v >= -tolerance && u + v <= 1 + tolerance) return a.y + u * (b.y - a.y) + v * (c.y - a.y)
}

function checkCycleMesh(scene: ReturnType<typeof build>, route: Route) {
  const mesh = scene.root.getObjectByName('paths') as Mesh
  const ranges = scene.ownership.get(mesh)!
  const range = ranges.findIndex(entry => entry.entity === route)
  assert(range >= 0)
  const { position, normal, color } = mesh.geometry.attributes
  const deck: Face[] = [], paint: Face[] = []
  const tint = new Color(), sample = new Vector3()
  let clearance = Infinity, highest = 0, sides = 0, dashes = 0
  for (let i = (ranges[range - 1]?.end ?? 0) * 3; i < ranges[range].end * 3; i += 3) {
    const material = tint.fromBufferAttribute(color, i).getHex()
    if (material !== 0xaf5042 && material !== 0xf5ebd7 && material !== 0xffefcf) continue
    assert(normal.getY(i) > 0, 'every deck and paint face points upward')
    const face: Face = [new Vector3().fromBufferAttribute(position, i), new Vector3().fromBufferAttribute(position, i + 1),
      new Vector3().fromBufferAttribute(position, i + 2)]
    if (material === 0xaf5042) deck.push(face)
    else {
      paint.push(face)
      if (material === 0xf5ebd7) sides++
      else dashes++
    }
    for (let u = 0; u <= 8; u++) for (let v = 0; v <= 8 - u; v++) {
      sample.copy(face[0]).multiplyScalar(1 - (u + v) / 8).addScaledVector(face[1], u / 8).addScaledVector(face[2], v / 8)
      const gap = sample.y - height(scene.graded, sample.x, sample.z)
      clearance = Math.min(clearance, gap)
      highest = Math.max(highest, gap)
    }
  }
  assert(deck.length && sides && dashes, 'the route has a deck, side lines and centre dashes')
  assert(clearance > .09, `deck or paint approaches terrain within ${clearance} m`)
  for (const stripe of paint) {
    assert(deck.some(face => stripe.every(p => {
      const base = deckHeight(face, p.x, p.z)
      return base !== undefined && Math.abs(p.y - base - .035) < .002
    })), 'each marking stays on one deck face, including through a twisted bend')
  }
  return { deck, highest }
}

const thin: Route = { kind: 'bike', w: 1, points: [
  { x: -18, z: -6 }, { x: -1.1, z: -6 }, { x: -1, z: -5.9 },
  { x: -.98, z: -5.8 }, { x: -.9, z: -5.69 }, { x: 8, z: -5 },
] }
m.routes = [thin]
const thinScene = build(m)
const thinSections = thinScene.paths.get(thin)!
const thinMesh = checkCycleMesh(thinScene, thin)
assert.equal(thinMesh.deck.length, (thinSections.length - 1) * 2, 'the tight bend has a complete deck')
assert(thinMesh.highest < 1, 'a one-metre bend does not gouge the hillside')
for (let i = 1; i < thinSections.length; i++) {
  const a = thinSections[i - 1], b = thinSections[i]
  const leftA = pathEdge(a, -.5), rightA = pathEdge(a, .5), leftB = pathEdge(b, -.5), rightB = pathEdge(b, .5)
  const area = (p: typeof leftA, q: typeof p, r: typeof p) => (q.z - p.z) * (r.x - p.x) - (q.x - p.x) * (r.z - p.z)
  assert(area(leftA, rightA, rightB) > 0 && area(rightB, leftB, leftA) > 0, 'offset edges stay in order through the tight bend')
}

const linden = readProject(readFileSync('Unreal/UE59/LevelBox/Examples/Lindenhafen.levelbox.json', 'utf8'))
const cycle = linden.routes.find(r => r.id === 'rad')!
const town = build(linden)
const cycleSections = town.paths.get(cycle)!
const kai = cycleSections[0].lip!, ufer = cycleSections.at(-1)!.lip!
assert.equal(kai.road.id, 'kai')
assert.equal(ufer.road.id, 'ufer')
assert(ufer.cap, 'the old centre-point snap attaches to the visible road end')
const { deck: lindenDeck, highest: lindenGap } = checkCycleMesh(town, cycle)
assert(lindenGap < 1.3, 'the deck stays near the finished terrain at both Lindenhafen joins')
const lane = bands(kai.road, kai.side).find(band => band.kind === 'bike')!
const lanePoint = shift(atDistance(town.tracks.get(kai.road)!, kai.at), kai.side * (lane.offset + 1.7))
assert(lindenDeck.some(face => {
  const y = deckHeight(face, lanePoint.x, lanePoint.z)
  return y !== undefined && y > lanePoint.y + .18 && y < lanePoint.y + .25
}), 'the deck reaches the cycle lane on the Kai at curb height')
const cap = atDistance(town.tracks.get(ufer.road)!, ufer.at)
const capDepth = ufer.width - ufer.road.w / 2 + .15
const capX = ufer.x + Math.sin(ufer.angle) * capDepth, capZ = ufer.z - Math.cos(ufer.angle) * capDepth
assert(lindenDeck.some(face => {
  const y = deckHeight(face, capX, capZ)
  return y !== undefined && y > cap.y && y < cap.y + .07
}), 'the deck reaches the asphalt at the rounded Uferstraße end')

function uferFaces(layer: string) {
  const mesh = town.root.getObjectByName(layer) as Mesh
  const ranges = town.ownership.get(mesh)!
  const range = ranges.findIndex(entry => entry.entity === ufer.road)
  assert(range >= 0)
  const faces: { face: Face; material: number }[] = []
  const { position, color } = mesh.geometry.attributes
  for (let i = (ranges[range - 1]?.end ?? 0) * 3; i < ranges[range].end * 3; i += 3) {
    faces.push({
      face: [new Vector3().fromBufferAttribute(position, i), new Vector3().fromBufferAttribute(position, i + 1),
        new Vector3().fromBufferAttribute(position, i + 2)],
      material: tint.fromBufferAttribute(color, i).getHex(),
    })
  }
  return faces
}
const roadFaces = uferFaces('road')
const capLane = bands(ufer.road, 1).find(band => band.kind === 'bike')!
const capPoint = (fraction: number, radius: number) => {
  const a = cap.angle + (fraction - .5) * Math.PI
  return { x: cap.x + radius * Math.cos(a), z: cap.z + radius * Math.sin(a) }
}
function capSurface(q: { x: number; z: number }, material: number) {
  const surfaces = roadFaces.filter(({ face }) => {
    const y = deckHeight(face, q.x, q.z, .00001)
    return y !== undefined && Math.abs(y - cap.y - .18) < .002
  })
  assert.equal(surfaces.length, 1, 'the round cap has exactly one surface at curb height')
  assert.equal(surfaces[0].material, material, 'the cap continues the red cycle lane with a sidewalk outside it')
}
const red = 0xa55547, foot = 0xc9c5b7
for (let i = 0; i < 32; i++) {
  const t = ufer.cap.position + (1 - ufer.cap.position) * (i + .4) / 32
  capSurface(capPoint(t, capLane.offset + 1.35), red)
  capSurface(capPoint(t, capLane.offset + 4.05), foot)
}
const beforeCap = shift(atDistance(town.tracks.get(ufer.road)!, ufer.at - .05), capLane.offset + 1.35)
assert(uferFaces('paths').some(({ face, material }) => {
  const y = deckHeight(face, beforeCap.x, beforeCap.z)
  return material === red && y !== undefined && Math.abs(y - cap.y - .18) < .002
}), 'the straight lane reaches the start of the red cap at the same height')
const atMouth = capPoint(ufer.cap.position + .012, capLane.offset + 1.35)
capSurface(atMouth, red)
assert(lindenDeck.some(face => {
  const y = deckHeight(face, atMouth.x, atMouth.z)
  return y !== undefined && y > cap.y + .2 && y < cap.y + .25
}), 'the mouth meets the red cap at a distinct height without coplanar faces')
console.log('Hillside grade, narrow bend, Lindenhafen road joins, deck paint and Unreal export passed')
