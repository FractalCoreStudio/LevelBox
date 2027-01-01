import * as T from 'three'

// Movement only needs the nearest point directly below the eye. Index the
// static, non-indexed map batches in XZ and keep Three's triangle test, so
// sloping streets, overlapping decks and the underside of bridges still work.
const span = 12
const cell = (v: number) => Math.floor(v / span)
const key = (x: number, z: number) => x + z * 65536
type Surface = {
  position: T.BufferAttribute
  version: number
  cells: Map<number, number[]>
  wide: number[]
}
const surfaces = new WeakMap<T.BufferGeometry, Surface>()
const identity = new T.Matrix4()

function index(geometry: T.BufferGeometry, position: T.BufferAttribute) {
  const cached = surfaces.get(geometry)
  if (cached?.position === position && cached.version === position.version) return cached
  const cells = new Map<number, number[]>(), wide: number[] = []
  const a = position.array
  for (let i = 0; i + 8 < a.length; i += 9) {
    const x0 = cell(Math.min(a[i], a[i+3], a[i+6]))
    const x1 = cell(Math.max(a[i], a[i+3], a[i+6]))
    const z0 = cell(Math.min(a[i+2], a[i+5], a[i+8]))
    const z1 = cell(Math.max(a[i+2], a[i+5], a[i+8]))
    // Never replicate an unusually large triangle across thousands of cells.
    if (!Number.isSafeInteger(x0) || !Number.isSafeInteger(x1) ||
        !Number.isSafeInteger(z0) || !Number.isSafeInteger(z1) ||
        (x1-x0+1)*(z1-z0+1) > 64) { wide.push(i); continue }
    for (let z=z0; z<=z1; z++) for (let x=x0; x<=x1; x++) {
      const k = key(x,z)
      const list = cells.get(k)
      if (list) list.push(i)
      else cells.set(k, [i])
    }
  }
  const surface = { position, version: position.version, cells, wide }
  surfaces.set(geometry, surface)
  return surface
}

const layers = new Set(['road', 'harbor', 'paths', 'rail'])
// The fast path is synchronous. Keep scratch vectors out of the movement
// loop, and let custom pick implementations use their own Raycaster.
const ray = new T.Ray(new T.Vector3(), new T.Vector3(0, -1, 0))
const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), hit = new T.Vector3()
function nearestHeight(surface: Surface, offsets: number[] | undefined, side: T.Side, top: number) {
  if (!offsets) return top
  const p = surface.position.array
  for (const i of offsets) {
    a.fromArray(p,i); b.fromArray(p,i+3); c.fromArray(p,i+6)
    const ok = side === T.BackSide ? ray.intersectTriangle(c,b,a,true,hit)
      : ray.intersectTriangle(a,b,c,side === T.FrontSide,hit)
    if (ok && hit.y > top) top = hit.y
  }
  return top
}

export function surfaceBelow(objects: T.Object3D[], x: number, z: number, from: number) {
  const k = key(cell(x), cell(z))
  let top = -Infinity
  for (const mesh of objects) {
    if (!mesh.visible || !layers.has(mesh.name) || !mesh.layers.isEnabled(0)) continue
    const geo = mesh instanceof T.Mesh ? mesh.geometry as T.BufferGeometry : undefined
    const p = geo?.attributes.position
    if (!geo || !(mesh instanceof T.Mesh) || mesh.raycast !== T.Mesh.prototype.raycast ||
        geo.index || !(p instanceof T.BufferAttribute) || p.itemSize !== 3 || p.normalized ||
        !(p.array instanceof Float32Array || p.array instanceof Float64Array) ||
        geo.morphAttributes.position || geo.drawRange.start || geo.drawRange.count < p.count ||
        Array.isArray(mesh.material) || !mesh.matrixWorld.equals(identity)) {
      // Preserve the standard pick behaviour for plugin-provided geometry.
      const cast = new T.Raycaster(new T.Vector3(x,from,z), new T.Vector3(0,-1,0))
      const first = cast.intersectObject(mesh, false)[0]
      if (first) top = Math.max(top, first.point.y)
      continue
    }
    const surface = index(geo, p)
    ray.origin.set(x,from,z)
    top = nearestHeight(surface,surface.cells.get(k),mesh.material.side,top)
    top = nearestHeight(surface,surface.wide,mesh.material.side,top)
  }
  return top === -Infinity ? -100 : top
}
