import assert from 'node:assert/strict'
import { Box3, Mesh, Raycaster, Vector3 } from 'three'
import { railcar, railcarInterior, setRailcarDoors } from '../src/geometry'

const car = railcar(true, true, 0x039da8)
const { floorY, standingEyeY, seatedEyeY, seatX, seatZ, doorX, doorZ, aisleHalfWidth, endX } = railcarInterior
const vector = (x: number, y: number, z: number) => new Vector3(x, y, z)
const sight = (x: number, y: number, side: -1 | 1) =>
  new Raycaster(vector(x, y, 0), vector(0, 0, side), 0, 3).intersectObject(car, true)
const floor = (x: number, z: number) =>
  new Raycaster(vector(x, standingEyeY, z), vector(0, -1, 0), 0, 3).intersectObject(car, true)[0]?.point.y
car.updateMatrixWorld(true)

const bounds = new Box3().setFromObject(car)
assert(bounds.max.x > 7.7 && bounds.max.x < 7.8, 'cab length changed')
assert(bounds.max.y > 4.6 && bounds.max.y < 4.7, 'roof height changed')
assert(Math.abs(bounds.max.z - doorZ) < .04, 'side doors do not reach the platform edge')
assert(car.children.length <= 4, 'sliding doors require more than four extra meshes')
const carParts = [car, ...car.children] as Mesh[]
assert(carParts.every(part => part instanceof Mesh && !part.castShadow), 'car parts must be disposable meshes without shadow passes')
assert(new Set(carParts.map(part => part.geometry)).size === carParts.length, 'car parts share disposable geometry')
assert(new Set(carParts.map(part => part.material)).size === carParts.length, 'car parts share disposable materials')
const vertices = carParts.reduce((total, part) => total + part.geometry.getAttribute('position').count, 0)
assert(vertices < 7500, `furnished car uses too many vertices: ${vertices}`)

for (const x of [-endX + .2, -doorX, seatX, doorX, endX - .2]) {
  for (const z of [-aisleHalfWidth, 0, aisleHalfWidth]) {
    assert(Math.abs(floor(x, z) - floorY) < .01, 'central aisle is obstructed')
  }
}
for (const side of [-1, 1] as const) {
  const cushion = floor(seatX, side * seatZ)
  assert(cushion > floorY + .4 && cushion < seatedEyeY, 'passenger seat has no cushion under the seated eye')
  assert.equal(sight(seatX, seatedEyeY, side).length, 0, 'seated passenger cannot see out of the side window')
  assert.equal(sight(seatX, standingEyeY, side).length, 0, 'standing passenger cannot see out of the side window')

  setRailcarDoors(car, side, 1.5)
  car.updateMatrixWorld(true)
  for (const x of [-doorX, doorX]) {
    for (const centerOffset of [-.65, 0, .65]) {
      assert.equal(sight(x + centerOffset, floorY + .7, side).length, 0, 'open door is obstructed')
      assert.equal(sight(x + centerOffset, standingEyeY, side).length, 0, 'door opening is below passenger eye height')
      assert(sight(x + centerOffset + .04, floorY + .7, side === 1 ? -1 : 1).length > 0,
        'door opened on the other side of the car')
    }
  }
  setRailcarDoors(car, side, .5)
  car.updateMatrixWorld(true)
  assert.equal(sight(doorX, floorY + .7, side).length, 0, 'partially open door has no gap')
  assert(sight(doorX + .75, floorY + .7, side).length > 0, 'partially open door leaf is missing')
}

for (const [side, open] of [[1, -1], [0, 1]] as const) {
  setRailcarDoors(car, side, open)
  car.updateMatrixWorld(true)
  for (const leafSide of [-1, 1] as const) {
    for (const x of [-doorX, doorX]) {
      assert(sight(x + .35, floorY + .7, leafSide).length > 0, 'a door failed to close')
    }
  }
}
console.log('Railcar clearance, side windows, seat positions, resource budget and sliding doors passed')
