import { boundsOf } from './model'
import { type Project, height } from './model'

// Unreal Landscape uses signed levels biased by 32768 and 128 samples per cm at Z scale 1.
// With Z scale 200 per km this encoding covers about +/-512 map units.
export const resolution = 1009
export function unrealScale(size: number) {
  return { xy: +((size * 100) / (resolution - 1)).toFixed(5), z: size * 0.2 }
}
export function rawHeightmap(map: Project) {
  const {min,count}=boundsOf(map),cols=(resolution-1)*count+1
  const bytes = new ArrayBuffer(cols * resolution * 2)
  const view = new DataView(bytes)
  for (let row = 0; row < resolution; row++) {
    const z = (row * 1000) / (resolution - 1) - 500
    for (let col = 0; col < cols; col++) {
      const x = (col * 1000) / (resolution - 1) + min
      view.setUint16(2 * (row * cols + col), Math.round(32768 + height(map, x, z) * 64), true)
    }
  }
  return bytes
}
