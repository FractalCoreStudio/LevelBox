import * as T from 'three'
import type { WalkPoint } from './people'

// Local dimensions in cm for a 175 cm model. +X faces forward.
// Each contour has height, front/back radius, half-width and optional centre offsets.
type Ring = [number, number, number, number?, number?]
const skin = 0xd69b74,
  hair = 0x342b2c,
  navy = 0x243448,
  cloth = 0x33465a,
  ivory = 0xf5ebd6
class Form {
  points: number[] = []
  colors: number[] = []
  indices: number[] = []
  tint: number[] = []
  loft(c: number, rings: Ring[], dye = 0, n = 16) {
    const color = new T.Color(c),
      start = this.points.length / 3
    for (const [y, rx, rz, x = 0, z = 0] of rings) {
      for (let j = 0; j < n; j++) {
        const a = (j * 2 * Math.PI) / n
        this.points.push(x + Math.cos(a) * rx, y, z + Math.sin(a) * rz)
        this.colors.push(color.r, color.g, color.b)
        this.tint.push(dye)
      }
    }
    for (let i = 0; i < rings.length - 1; i++)
      for (let j = 0; j < n; j++) {
        const a = start + n * i + j,
          b = start + n * i + ((j + 1) % n)
        this.indices.push(a, a + n, b, b, a + n, b + n)
      }
    const last = start + n * (rings.length - 1)
    for (let j = 1; j < n - 1; j++)
      this.indices.push(start, start + j, start + j + 1, last, last + j + 1, last + j)
    return this
  }
  oval(c: number, x: number, y: number, z: number, rx: number, ry: number, rz: number) {
    const rings: Ring[] = []
    for (let i = 0; i <= 7; i++) {
      const a = (i / 7 - 0.5) * 3.08
      rings.push([y + ry * Math.sin(a), rx * Math.cos(a), rz * Math.cos(a), x, z])
    }
    this.loft(c, rings, 0, 10)
  }
  geometry() {
    const geo = new T.BufferGeometry()
    geo.setIndex(this.indices)
    geo.setAttribute('position', new T.Float32BufferAttribute(this.points, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    geo.setAttribute('dye', new T.Float32BufferAttribute(this.tint, 1))
    geo.computeVertexNormals()
    return geo
  }
}
function jacket() {
  const f = new Form()
  f.loft(navy, [
    [83, 5, 11],
    [87, 10, 15],
    [98, 11, 16],
    [102, 9, 14],
  ])
  f.loft(
    0xa6a6a6,
    [
      [95, 11, 16],
      [95.4, 11.8, 16.3],
      [99, 11.8, 16.3],
    ],
    1,
  )
  f.loft(
    0xffffff,
    [
      [98.5, 12, 16.5],
      [100, 13, 17],
      [106, 12, 16.6],
      [116, 11.5, 16],
      [128, 13, 18, 0.6],
      [136, 12, 20],
      [141, 10, 19],
      [145, 8, 11],
      [146, 6, 6],
    ],
    1,
    24,
  )
  f.loft(
    0x243346,
    [
      [98, 1, 1, 11.6],
      [100, 1, 1, 12.6],
      [116, 1, 1, 11],
      [128, 1, 1, 13.2],
      [136, 1, 1, 11.5],
      [142, 1, 1, 9],
    ],
    0,
    8,
  )
  f.loft(skin, [
    [141, 5, 6],
    [150, 5.6, 5.6],
    [155, 6, 5],
  ])
  // Hood, collar and backpack straps
  f.loft(
    0xd4d4d4,
    [
      [130, 3, 7, -11],
      [137, 7, 14, -10],
      [144, 9, 14, -6],
      [148, 8, 11, -4],
      [149, 6, 9, -4],
    ],
    1,
  )
  f.loft(0x283644, [
    [102, 3, 10, -16],
    [105, 7, 14, -16],
    [128, 7, 14, -16],
    [136, 5, 12, -15],
    [139, 2, 8, -14],
  ])
  f.loft(0x425969, [
    [104, 2, 10, -22],
    [106, 3, 11, -22],
    [117, 3, 11, -22],
    [118, 2, 10, -22],
  ])
  for (const s of [-1, 1]) {
    f.loft(0x283644, [
      [110, 1, 1, 3, 16 * s],
      [124, 1.3, 1.9, 8, 14 * s],
      [136, 1.3, 2, 10, 11 * s],
      [142, 1.6, 2, 7, 11 * s],
      [145, 2, 2, 0, 12 * s],
      [143, 1, 2, -9, 11 * s],
    ])
    f.loft(0xe5bd73, [
      [128, 0.55, 1.9, 10, 13 * s],
      [130, 0.55, 1.9, 10, 13 * s],
    ])
  }
  // Chin, cheekbones, brow and sculpted hairline.
  f.loft(
    skin,
    [
      [151, 2.7, 3, 6],
      [152, 5.5, 5, 4],
      [155, 8, 7.2, 2],
      [160, 9.5, 8, 1],
      [165, 9.6, 8.1, 0.7],
      [171, 7, 6],
      [173, 4, 4],
    ],
    0,
    24,
  )
  f.loft(
    hair,
    [
      [154, 2, 5, -6],
      [160, 5.2, 8.1, -4.7],
      [165, 8, 8.7, -2.1],
      [167, 10.7, 9.2, 0],
      [171, 10.4, 9, 1, -0.5],
      [174.5, 7.5, 6, 2, -1],
      [175, 4, 3, 2, -1],
    ],
    0,
    24,
  )
  f.oval(hair, 8.1, 168, 2, 4.2, 3, 5.5)
  f.oval(0x503b34, 7.8, 170, -2, 4.2, 3.8, 5.6)
  f.loft(0xcb8860, [
    [157.5, 1.3, 1.5, 10.2],
    [158.5, 1.6, 1.35, 10.7],
    [162, 0.6, 1, 10],
  ])
  f.oval(0x8e5142, 10, 155.7, 0, 0.35, 0.24, 1.85)
  for (const s of [-1, 1]) {
    f.oval(skin, -0.6, 159.6, s * 8, 1.6, 2.1, 1)
    f.oval(hair, 9.65, 161, s * 3.1, 0.59, 0.9, 0.68)
    f.oval(hair, 9.5, 163.2, s * 3, 0.66, 0.42, 1.7)
    f.oval(0xffedce, 10.15, 161.3, s * 3, 0.18, 0.18, 0.18)
  }
  return f
}
function sleeve() {
  const f = new Form()
  f.loft(
    0xe6e6e6,
    [
      [-32, 4.3, 4],
      [-28, 5.5, 5.3],
      [-24, 5.7, 5.7],
      [-12, 6.6, 6.3],
      [-2, 7.2, 6.6],
      [2, 6.8, 6],
      [5, 4.8, 4],
      [6, 2, 2],
    ],
    1,
  )
  return f
}
function hand() {
  const f = new Form()
  f.loft(skin, [
    [-38, 1.2, 1.4, 2],
    [-36, 3.4, 2.2, 1],
    [-29, 3.5, 2.3],
    [-24, 2.5, 2.4],
    [-20, 3.4, 3],
  ])
  f.oval(skin, 3.1, -30, 0, 1.3, 3.4, 1.6)
  f.loft(
    0xc5c5c5,
    [
      [-24, 3.6, 3.6],
      [-20, 4.2, 4.2],
    ],
    1,
  )
  f.loft(
    0xfafafa,
    [
      [-21, 4.2, 4.3],
      [-19, 5.3, 5.1],
      [-14, 5, 5],
      [0, 5.6, 5.4],
      [4, 4, 4],
    ],
    1,
  )
  return f
}
function thigh() {
  const f = new Form()
  f.loft(cloth, [
    [-44, 4, 4],
    [-42, 6.8, 6.5],
    [-38, 7.1, 6.6],
    [-31, 7, 7],
    [-15, 9.5, 8.6],
    [-5, 10, 8.9],
    [3, 9.8, 8],
    [9, 7.7, 6],
  ])
  return f
}
function shin() {
  const f = new Form()
  f.loft(navy, [
    [-38, 4.5, 4.7],
    [-36, 5.7, 5.4],
    [-32, 5.7, 5.5],
    [-29, 5.1, 5],
    [-13, 7.2, 6.5, -1],
    [-4, 6.8, 6.4],
    [2, 6.6, 6],
    [5, 4, 4],
  ])
  f.loft(0x4a6171, [
    [-38, 5.6, 5.6],
    [-35, 6.1, 5.9],
  ])
  return f
}
function sneaker() {
  const f = new Form()
  f.loft(ivory, [
    [-7, 12, 5, 5],
    [-6.5, 13, 5.6, 5],
    [-4, 13.1, 5.7, 5],
  ])
  f.loft(0x233141, [
    [-4, 13, 5.6, 5],
    [-1, 12.5, 5.4, 5],
    [1, 8, 5.1, 2],
    [5, 5.8, 4.9],
    [6, 5, 4.7],
  ])
  for (let i = 0; i < 3; i++) f.oval(ivory, 6 + i * 1.6, 3 - i * 0.8, 0, 0.65, 0.52, 3.5)
  return f
}

// One instanced draw per articulated part, independent of the number of people.
export class Figures {
  private parts: T.InstancedMesh[]
  private shadow: T.InstancedMesh
  private count = 0
  private matrix = new T.Matrix4()
  private root = new T.Matrix4()
  private tint = new T.Color()
  private scale = new T.Vector3()
  constructor(group: T.Group) {
    const mat = new T.MeshStandardMaterial({ roughness: 0.82, vertexColors: true })
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader =
        'attribute float dye;\n' +
        shader.vertexShader.replace(
          '#include <color_vertex>',
          'vColor.xyz = color * mix(vec3(1.),instanceColor.rgb,dye);',
        )
    }
    this.parts = [jacket(), sleeve(), hand(), thigh(), shin(), sneaker()].map((form, i) => {
      const mesh = new T.InstancedMesh(form.geometry(), mat, i ? 258 : 129)
      mesh.setColorAt(0, this.tint)
      mesh.receiveShadow = true
      group.add(mesh)
      return mesh
    })
    const plane = new T.PlaneGeometry(73, 49).rotateX(-Math.PI / 2)
    const ao = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 vUv; void main(){float r=length(vUv-.5); gl_FragColor=vec4(.05,.06,.09,.46*(1.-smoothstep(.0,.5,r)));}',
    })
    this.shadow = new T.InstancedMesh(plane, ao, 129)
    group.add(this.shadow)
    this.finish()
  }
  begin() {
    this.count = 0
  }
  add(p: WalkPoint, height: number, angle: number, phase: number, walking: boolean, jacketColor: number) {
    const scale = height / 175
    this.root.makeRotationY(-angle).scale(this.scale.setScalar(scale)).setPosition(p.x, p.y, p.z)
    this.tint.setHex(jacketColor)
    const pose = (part: number, index: number, x: number, y: number, z: number, rotation = 0) => {
      const m = this.parts[part]
      this.matrix.makeRotationZ(rotation).setPosition(x, y, z).premultiply(this.root)
      m.setMatrixAt(index, this.matrix)
      m.setColorAt(index, this.tint)
    }
    const i = this.count++
    this.shadow.setMatrixAt(i, this.matrix.makeTranslation(1, 1, 0).premultiply(this.root))
    const cycle = walking ? Math.sin(phase) : 0
    const bob = walking ? -3.2 * cycle * cycle : 0
    pose(0, i, 0, bob, 0)
    for (const s of [-1, 1]) {
      const index = i * 2 + (s + 1) / 2
      const upper = -0.1 - cycle * s * 0.29
      pose(1, index, 0, 137 + bob, s * 20, upper)
      pose(2, index, 28 * Math.sin(upper), 137 + bob - 28 * Math.cos(upper), s * 21, upper + 0.27)
      // Two-link inverse kinematics keeps the stance foot at ground height.
      const lift = walking ? Math.max(0, s * Math.cos(phase)) : 0
      const x = cycle * s * 25,
        y = 7 + lift * 9
      const hip = 89 + bob,
        drop = hip - y
      const bend = Math.acos(Math.min(1, Math.hypot(x, drop) / 82))
      const leg = Math.atan2(x, drop) + bend
      pose(3, index, 0, hip, s * 8.6, leg)
      pose(4, index, 41 * Math.sin(leg), hip - 41 * Math.cos(leg), s * 8.6, leg - 2 * bend)
      pose(5, index, x, y, s * 8.6, -lift * 0.18)
    }
  }
  finish() {
    for (const [i, mesh] of [...this.parts, this.shadow].entries()) {
      mesh.frustumCulled = false
      mesh.count = this.count * (i > 0 && i < this.parts.length ? 2 : 1)
      mesh.visible = mesh.count > 0
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }
}
