import {riverCells} from './rivers'
import {faceLamps,type Fixture} from './fixtures'
import { boundsOf } from './model'
import { bands, corners, sideGap } from './edges'
import { gradedSurface } from './grading'
import { arch, cuts, cutFace } from './tunnels'
import { walkAccess, facade, type Entrance } from './access'
import { lanePlan, laneOffset } from './lanes'
import {
  atDistance,
  roadProfile,
  analyzeNetwork,
  parkingBays,
  shift,
  isBridge,
  type Node3,
  type Track,
  type Junction,
  type ClearSpan,
} from './network'
export { roadProfile, type Track } from './network'
import { pathProfile, type Section } from './paths'
import * as T from 'three'
import {
  type Channel,
  type Entity,
  type Item,
  type Point,
  type Project,
  type Route,
  edgeWidth,
  hasParking,
  N,
  STEP,
  height,
  noise,
  rand,
  clamp,
  lerp,
  dist,
  samplePath,
} from './model'

type V = [number, number, number]
type Paint = T.Color | number
const color = (n: number) => new T.Color(n)
const shades = new Map<number, T.Color>()
function ink(c: Paint) {
  if (typeof c !== 'number') return c
  if (!shades.has(c)) shades.set(c, color(c))
  return shades.get(c)!
}
export const layers = {
  terrain: 'Gelände',
  water: 'Gewässer',
  road: 'Straßen & Stege',
  paths: 'Geh- & Radwege',
  rail: 'Bahnstrecken',
  buildings: 'Bebauung',
  forest: 'Vegetation',
}
export type Layer = keyof typeof layers
export const layerOf = (e: Entity): Layer =>
  e.kind === 'river'
    ? 'water'
    : e.kind === 'foot' || e.kind === 'bike'
      ? 'paths'
      : e.kind === 'tree'
        ? 'forest'
        : e.kind === 'rail'
          ? 'rail'
          : 'points' in e
            ? 'road'
            : 'buildings'

/** One vertex-coloured buffer per layer, plus face ranges for picking editable entities. */
class Batch {
  uv: number[] = []
  textures = new Map<string, Batch>()
  tex(r: Route, key: Channel) {
    const ref = r.textures?.[key]
    if (!ref) return this
    const id = key + '_' + ref
    if (!this.textures.has(id)) this.textures.set(id, new Batch(this.name))
    return this.textures.get(id)!
  }
  paint(r: Route, key: Channel, a: V, b: V, c: V, d: V, col: Paint, start = 0, end = 1) {
    const batch = this.tex(r, key)
    if (batch === this) {
      this.quad(a, b, c, d, col)
      return
    }
    batch.quad(a, b, c, d, 0xffffff)
    batch.uv.push(0, start, 1, start, 1, end, 1, end, 0, end, 0, start)
  }
  pos: number[] = []
  rgb: number[] = []
  ranges: { end: number; entity: Entity }[] = []
  constructor(public name: string) {}
  vertex(v: V, c: Paint) {
    this.pos.push(...v)
    const col = ink(c)
    this.rgb.push(clamp(col.r), clamp(col.g), clamp(col.b))
  }
  tri(a: V, b: V, c: V, ca: Paint, cb: Paint = ca, cc: Paint = ca) {
    this.vertex(a, ca)
    this.vertex(b, cb)
    this.vertex(c, cc)
  }
  quad(a: V, b: V, c: V, d: V, col: Paint) {
    this.tri(a, b, c, col)
    this.tri(c, d, a, col)
  }
  end(entity: Entity) {
    for (const batch of this.textures.values()) batch.end(entity)
    this.ranges.push({ end: this.pos.length / 9, entity })
  }
  mesh() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(this.rgb, 3))
    if (this.uv.length) geo.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    geo.computeVertexNormals()
    // Smooth only the top grid, leaving the cut edges of the terrain crisp.
    if (this.name === 'terrain' || this.name === 'forest') {
      const normals = geo.getAttribute('normal'),
        pos = geo.getAttribute('position')
      const sums = new Map<number, T.Vector3>(),
        key = (i: number) =>
          this.name === 'terrain'
            ? Math.round(pos.getX(i) * 10000) * 2e7 + Math.round(pos.getZ(i) * 10000)
            : Math.round(pos.getX(i) * 5000) * 1e9 +
              Math.round(pos.getZ(i) * 5000) * 30000 +
              Math.round(pos.getY(i) * 5000)
      for (let i = 0; i < pos.count; i++) {
        if (this.name === 'terrain' && normals.getY(i) <= 0.001) continue
        const k = key(i),
          n = sums.get(k) ?? new T.Vector3()
        n.x += normals.getX(i)
        n.y += normals.getY(i)
        n.z += normals.getZ(i)
        sums.set(k, n)
      }
      for (const v of sums.values()) v.normalize()
      for (let i = 0; i < pos.count; i++) {
        if (this.name === 'terrain' && normals.getY(i) <= 0.001) continue
        const n = sums.get(key(i))!
        normals.setXYZ(i, n.x, n.y, n.z)
      }
    }
    const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
    const mesh = new T.Mesh(geo, mat)
    mesh.name = this.name
    mesh.receiveShadow = true
    mesh.castShadow = this.name !== 'water'
    return mesh
  }
  box(x: number, y: number, z: number, w: number, h: number, d: number, a: number, col: Paint, roof = col) {
    const cos = Math.cos(a),
      sin = Math.sin(a)
    const corner = (u: number, v: number, t: number): V => [
      x + cos * u - sin * v,
      y + t,
      z + sin * u + cos * v,
    ]
    const b = [
      corner(-w / 2, -d / 2, 0),
      corner(-w / 2, d / 2, 0),
      corner(w / 2, d / 2, 0),
      corner(w / 2, -d / 2, 0),
    ]
    const t = b.map(([x, y, z]): V => [x, y + h, z])
    this.quad(t[0], t[1], t[2], t[3], roof)
    this.quad(b[3], b[2], b[1], b[0], col)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      this.quad(b[i], b[j], t[j], t[i], col)
    }
  }
}
function terrain(m: Project, land: Batch, water: Batch) {
  const seed = m.settings.seed,
    rng = rand(seed)
  const verts: V[] = [],
    wv: V[] = [],
    cols: T.Color[] = [],
    wc: T.Color[] = []
  // Soft contact darkening near trunks and buildings.
  const {min,nx,max}=boundsOf(m)
  const sand=new Float32Array(m.heights.length), tint=new Uint32Array(m.heights.length)
  for(const r of m.routes)if(r.kind==='river'&&r.shore&&r.shore!=='natural'){
    riverCells(m,r,(idx,offset)=>{
      const w=r.shore==='sand'?r.beach??12:r.bank??18
      const blend=clamp((w-offset)/STEP)
      if(blend>sand[idx]){
        sand[idx]=blend
        tint[idx]=r.shore==='sand'?0xeac88c:r.shore==='rock'?0x777976:0x79a264
      }
    })
  }
  const ao = new Float32Array((N + 1)*(nx+1))
  for (const o of m.objects) {
    const r = o.kind === 'tree' ? o.h * 0.52 : Math.hypot(o.w, o.d) * 0.65
    for (
      let j = Math.max(0, Math.floor((o.z + 500 - r) / STEP));
      j <= Math.min(N, (o.z + 500 + r) / STEP);
      j++
    )
      for (
        let i = Math.max(0, Math.floor((o.x - min - r) / STEP));
        i <= Math.min(nx, (o.x - min + r) / STEP);
        i++
      ) {
        const d = Math.hypot(i * STEP + min - o.x, j * STEP - 500 - o.z)
        if (d < r) ao[j * (nx + 1) + i] += 0.56 * (1 - d / r)
      }
  }
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= nx; i++) {
      const x = i * STEP + min,
        z = j * STEP - 500,
        k = j * (nx + 1) + i,
        y = m.heights[k]
      const n = noise(x, z, 60, seed + 20),
        q = noise(x, z, 17, seed + 3)
      const slope =
        (Math.abs(y - m.heights[i === nx ? k - 1 : k + 1]) +
          Math.abs(y - m.heights[j === N ? k - nx - 1 : k + nx + 1])) /
        STEP
      const high = clamp((y + n * 14 - 27) / 80)
      const rock = clamp((slope - 0.8) * 0.82 + (y - 90) / 93 + n * 0.46)
      const c = color(0x88a277)
        .lerp(ink(0xc2c592), clamp(0.27 + 0.6 * n + 0.18 * q))
        .lerp(ink(0x547966), clamp(high + q * 0.14 + n * 0.4))
        .lerp(ink(0x858986), rock)
        .lerp(ink(0xd0cec0), clamp((y + q * 12 - 85) / 108))
        .lerp(ink(0xfaf8ed), clamp((y + n * 20 - 160) / 35))
      c.lerp(ink(0xe5d399), clamp((5.5 + q * 1.1 - y) / 3))
      c.lerp(ink(0xffedc3), clamp((2 - y) / 1.8))
      if(sand[k] && y>=0)c.lerp(ink(tint[k]),sand[k]*.92)
      c.multiplyScalar((0.985 + 0.018 * rng() + q * 0.045) * (1 - Math.min(0.53, ao[k])))
      verts.push([x, y, z])
      cols.push(c)
      wv.push([x, 0, z])
      wc.push(
        color(0x21617f)
          .lerp(ink(0x348e9b), clamp(1 + y / 25))
          .lerp(ink(0x75bdb7), clamp(1 + y / 9))
          .lerp(ink(0xb9dccc), clamp((y + 1.6) / 2.6))
          .multiplyScalar(0.95 + n * 0.06 + q * 0.05 + rng() * 0.06),
      )
    }
  const tunnels = cuts(m)
  const emit: Parameters<typeof cutFace>[7] = (a, b, c) => land.tri(a.p, b.p, c.p, a.c, b.c, c.c)
  function face(a: number, b: number, c: number) {
    if (!tunnels.length || !cutFace(tunnels, verts[a], verts[b], verts[c], cols[a], cols[b], cols[c], emit))
      land.tri(verts[a], verts[b], verts[c], cols[a], cols[b], cols[c])
    const ring=[a,b,c],surface: V[]=[],colors:T.Color[]=[]
    for(let i=0;i<3;i++){
      const s=ring[i],e=ring[(i+1)%3]
      const p=verts[s],q=verts[e]
      const z0=p[1],z1=q[1]
      if(z0<0){surface.push([p[0],.025,p[2]]);colors.push(wc[s])}
      if((z0<0)!==(z1<0)){
        const t=z0/(z0-z1)
        surface.push([lerp(p[0],q[0],t),.025,lerp(p[2],q[2],t)])
        colors.push(wc[s].clone().lerp(wc[e],t))
      }
    }
    for(let k=2;k<surface.length;k++)
      water.tri(surface[0],surface[k-1],surface[k],colors[0],colors[k-1],colors[k])
  }
  function wall(i: number, j: number) {
    const a = verts[i],
      b = verts[j]
    const point = (v: V, y: number): V => [v[0], y, v[2]]
    const band = (v: V, d: number) => point(v, Math.max(-41, v[1] - d))
    land.quad(a, b, band(b, 4), band(a, 4), a[1] > 5 ? 0x71834d : 0xc2aa76)
    land.quad(band(a, 4), band(b, 4), band(b, 10), band(a, 10), 0x89765a)
    land.quad(band(a, 10), band(b, 10), point(b, -44), point(a, -44), 0x645748)
    land.quad(point(a, -44), point(b, -44), point(b, -49), point(a, -49), 0x463f39)
    if (a[1] < 0 || b[1] < 0) {
      const v = point(a, a[1]),
        w = point(b, b[1])
      if (a[1] > 0 || b[1] > 0) {
        const edge: V = [lerp(a[0], b[0], a[1] / (a[1] - b[1])), 0, lerp(a[2], b[2], a[1] / (a[1] - b[1]))]
        if (a[1] < 0) water.tri(wv[i], edge, v, 0x208dae)
        else water.tri(edge, wv[j], w, 0x208dae)
      } else {
        water.tri(wv[i], wv[j], w, 0x268eae, 0x268eae, 0x185c79)
        water.tri(w, v, wv[i], 0x185c79, 0x185c79, 0x268eae)
      }
    }
  }
  for (let j = 0; j < N; j++)
    for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i,
        b = a + 1,
        c = a + nx + 1,
        d = c + 1
      face(a, c, b)
      face(c, d, b)
      if (!i) wall(a, c)
      if (!j) wall(b, a)
      if (i === nx - 1) wall(d, b)
      if (j === N - 1) wall(c, d)
    }
  land.quad([min, -49, -500], [max, -49, -500], [max, -49, 500], [min, -49, 500], 0x443d35)

}

function tree(b: Batch, t: Item, y: number) {
  const { x, z, h, style: s, angle: a } = t
  const pine = s < 0.79,
    rad = t.w * (pine ? 0.52 : 0.69)
  const base = color(pine ? 0x163f36 : 0x49744e).lerp(
    color(pine ? 0x578168 : 0x93a95d),
    pine ? s * 1.21 : (s - 0.79) * 4.65,
  )
  const ring = (r: number, f: number, n: number) =>
    Array.from(
      { length: n },
      (_, i): V => [
        x + Math.cos(a + (i * 2 * Math.PI) / n) * r,
        y + h * f,
        z + Math.sin(a + (i * 2 * Math.PI) / n) * r,
      ],
    )
  const stem = ring(t.w * 0.047, -0.21, 7),
    top = ring(t.w * 0.022, 0.65, 7)
  for (let i = 0; i < 7; i++) {
    const j = (i + 1) % 7
    b.quad(stem[i], top[i], top[j], stem[j], 0x604932)
  }
  // Randomness is local to the species so reordering or moving trees never
  // regenerates the crown. Each tree in a preview shares one of eight meshes.
  const rng = rand(123 + Math.floor(s * 10000))
  if (pine) {
    // Sloping needle fans with alternating branch tips and darker undersides.
    const n = 14
    for (let k = 0; k < 6; k++) {
      const radius = rad * (1 - k * 0.148),
        phase = a + k * 2.39,
        floor = 0.16 + k * 0.126
      const tip: V = [x, y + h * Math.min(1, floor + 0.29 - k * 0.016), z]
      const centre: V = [x, y + h * (floor + 0.026), z]
      const skirt: V[] = [],
        shoulder: V[] = []
      for (let i = 0; i < n; i++) {
        const f = (i % 2 ? 0.61 : 1) * (0.87 + 0.25 * rng())
        const u = ((i + rng() * 0.23) * 2 * Math.PI) / n + phase
        const dx = radius * f * Math.cos(u),
          dz = radius * f * Math.sin(u)
        skirt.push([x + dx, y + h * (floor + 0.038 * (1 - f) + rng() * 0.05), z + dz])
        shoulder.push([x + dx * 0.61, y + h * (floor + 0.13 - 0.008 * k + rng() * 0.024), z + dz * 0.61])
      }
      const c = base.clone().multiplyScalar(0.67 + k * 0.107),
        low = c.clone().multiplyScalar(0.46)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n,
          mid = c.clone().multiplyScalar(0.85 + 0.42 * rng())
        b.tri(skirt[j], centre, skirt[i], low)
        b.tri(skirt[i], shoulder[i], skirt[j], c, mid, c)
        b.tri(skirt[j], shoulder[i], shoulder[j], c, mid, mid)
        b.tri(shoulder[i], tip, shoulder[j], mid, c, mid)
      }
    }
  } else {
    for (let k = 0; k < 8; k++) {
      const angle = a + k * 2.4,
        r = k === 7 ? 0 : rad * (0.47 + 0.13 * rng())
      const X = x + Math.sin(angle) * r,
        Z = z + Math.cos(angle) * r
      const Y = y + h * (k === 7 ? 0.794 : 0.49 + k * 0.041 + 0.05 * rng())
      const H = h * (k === 7 ? 0.206 : 0.17 + rng() * 0.07),
        R = rad * (k === 7 ? 0.68 : 0.48 + 0.11 * rng())
      const n = 8
      const rows = [-0.62, 0.07, 0.72].map((v) =>
        Array.from({ length: n }, (_, i): V => {
          const u = angle + ((i + v * 0.45) * 2 * Math.PI) / n
          const d = R * Math.sqrt(1 - v * v) * (0.89 + 0.2 * rng())
          return [X + Math.cos(u) * d, Y + (v + 0.14 * rng() - 0.07) * H, Z + Math.sin(u) * d]
        }),
      )
      const c = base.clone().multiplyScalar(0.69 + 0.063 * k)
      const low = c.clone().multiplyScalar(0.55),
        high = c.clone().multiplyScalar(1.27)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        b.tri(rows[0][i], rows[0][j], [X, Y - H, Z], low)
        for (let q = 0; q < 2; q++) {
          const l = rows[q],
            u = rows[q + 1],
            A = q ? c : low,
            B = q ? high : c
          b.tri(l[i], u[i], l[j], A, B, A)
          b.tri(l[j], u[i], u[j], A, B, B)
        }
        b.tri(rows[2][i], [X, Y + H, Z], rows[2][j], high)
      }
    }
  }
}

function entryMesh(m: Project, b: Batch, paths: Batch, t: Item, e: Entrance) {
  const { door, angle, step, link } = e
  if (facade(t)) {
    const normalX = -Math.sin(angle),
      normalZ = Math.cos(angle)
    const panel = (
      u: number,
      h: number,
      v: number,
      w: number,
      rise: number,
      d: number,
      c: Paint,
      top: Paint = c,
    ) =>
      b.box(
        door.x + normalZ * u + normalX * v,
        door.y + h,
        door.z - normalX * u + normalZ * v,
        w,
        rise,
        d,
        angle,
        c,
        top,
      )
    const store = t.kind === 'shop'
    const w = Math.min(t.w, t.d, store ? 2.45 : 1.75)
    const trim = 0x30414a
    panel(0, 0, 0.045, w, 2.44, 0.24, 0x243038)
    panel(0, 0.09, 0.18, w - 0.22, 2.22, 0.05, store ? 0x527686 : 0x906147)
    panel(0, 1.99, 0.211, w - 0.28, 0.25, 0.04, 0xa5c6cf)
    panel(0, 0.12, 0.222, 0.065, 1.87, 0.036, trim)
    for (const s of [-1, 1]) {
      panel(s * w * 0.22, store ? 0.24 : 0.74, 0.214, w * 0.37, store ? 1.67 : 1.17, 0.03, 0x415b68)
      panel(s * w * 0.22, 1.53, 0.237, w * 0.37, 0.38, 0.015, 0x73949e)
      panel(s * 0.12, 0.85, 0.29, 0.036, 0.47, 0.055, 0xf6d9a1)
      panel(s * w * 0.55, 1.76, 0.083, 0.15, 0.4, 0.15, trim)
      panel(s * w * 0.55, 1.84, 0.17, 0.1, 0.24, 0.051, 0xffdc92)
    }
    const width = w + (store ? 1.75 : 0.93)
    panel(0, 2.47, 0.66, width, 0.15, 1.52, trim, 0x60757b)
    panel(0, 2.4, 0.63, width - 0.18, 0.065, 1.36, 0xc29462)
    if (store) panel(0, 2.3, 1.45, width, 0.31, 0.11, 0xac5336)
    panel(0, -0.045, 0.39, w + 0.35, 0.065, 0.66, 0x9a9284, 0xbbb2a1)
  }
  if (!link) return
  // A shared mitre prevents a wedge opening between the landing and a diagonal path.
  const length = dist(step, link)
  const nx = door.z - step.z,
    nz = step.x - door.x
  const mx = length > 0.001 ? (step.z - link.z) / length : nx,
    mz = length > 0.001 ? (link.x - step.x) / length : nz
  const factor = 1 / (1 + mx * nx + mz * nz)
  const slab = (a: typeof step, b: typeof step) => {
    const l = dist(a, b)
    if (l < 0.001) return
    const point = (p: typeof a, side: number): V => [
      p.x + side * (p === step ? (nx + mx) * factor : (a.z - b.z) / l),
      p.y + 0.032,
      p.z + side * (p === step ? (nz + mz) * factor : (b.x - a.x) / l),
    ]
    paths.quad(point(a, -1), point(a, 1), point(b, 1), point(b, -1), 0xd6cdb9)
    // Close the edges down to terrain even when the sidewalk is raised.
    for (const s of [-1, 1]) {
      const start = point(a, s),
        end = point(b, s)
      const floor = (u: number): V => {
        const x = lerp(start[0], end[0], u),
          z = lerp(start[2], end[2], u)
        return [x, Math.min(lerp(start[1], end[1], u) - 0.3, height(m, x, z) - 0.48), z]
      }
      const segments = Math.max(1, Math.ceil(l / 3))
      for (let i = 0; i < segments; i++) {
        const edge = (u: number): V => [
          lerp(start[0], end[0], u),
          lerp(start[1], end[1], u),
          lerp(start[2], end[2], u),
        ]
        const u = i / segments,
          v = (i + 1) / segments
        paths.quad(edge(u), edge(v), floor(v), floor(u), 0xa49d90)
      }
    }
  }
  slab(door, step)
  slab(step, link)
  paths.end(t)
}
export function roofProfile(t: Item) {
  const style = t.architecture ?? 'modern'
  if (
    !facade(t) ||
    !(
      t.roof === 'gable' ||
      (t.roof !== 'flat' &&
        t.kind === 'house' &&
        (style === 'modern' ? t.style < 0.39 : style === 'japan' ? t.style < 0.82 : true))
    )
  )
    return
  const eave = style === 'japan' ? 0.84 : 0.46
  const L = t.w / 2 + eave,
    D = t.d / 2 + eave
  return {
    L,
    D,
    peak: t.h + D * (style === 'japan' ? 0.38 : 0.5),
    inset: style === 'japan' ? Math.min(L * 0.58, D * 0.75) : 0,
  }
}
function building(b: Batch, t: Item, y: number, entry?: Entrance) {
  const { x, z, w, h, d, kind, angle: a, style: s } = t
  const block = (
    u: number,
    l: number,
    v: number,
    W: number,
    H: number,
    D: number,
    col: Paint,
    roof = col,
  ) =>
    b.box(
      x + Math.cos(a) * u - Math.sin(a) * v,
      y + l,
      z + Math.sin(a) * u + Math.cos(a) * v,
      W,
      H,
      D,
      a,
      col,
      roof,
    )
  if (kind === 'lamp') {
    block(0, 0, 0, 0.24, h, 0.24, 0x40505a)
    block(0, h, 1, 0.28, 0.2, 2.2, 0x40505a)
    block(0, h - 0.23, 2, 0.8, 0.25, 1.3, 0xffdc92)
    return
  }
  if (kind === 'bench') {
    for (const u of [-0.35, 0.35]) block(w * u, 0, 0, 0.2, h * 0.54, d * 0.7, 0x34424b)
    for (let i = -1; i <= 1; i++) block(0, h * 0.53, i * d * 0.32, w, 0.12, d * 0.28, 0xae7850)
    block(0, h * 0.76, -d * 0.48, w, h * 0.48, 0.12, 0x956246)
    return
  }
  if (kind === 'signpost') {
    block(0, 0, 0, 0.15, h, 0.15, 0x68707a)
    block(0, h * 0.5, 0, w, h * 0.5, 0.16, 0xedece7)
    block(0, h * 0.55, 0.1, w * 0.89, h * 0.4, 0.05, 0x226a88)
    block(0, h * 0.72, 0.14, w * 0.58, 0.07, 0.07, 0xf4f3e8)
    return
  }
  if (kind === 'rock') {
    for (let i = 0; i < 8; i++) {
      const v = (j: number, t: number): V => [
        x + Math.cos(a + (j * Math.PI) / 4) * w * t,
        y + h * (t === 0.5 ? -0.22 : 0.59 + 0.15 * Math.sin(j * 3)),
        z + Math.sin(a + (j * Math.PI) / 4) * d * t,
      ]
      b.quad(v(i, 0.5), v(i, 0.34), v(i + 1, 0.34), v(i + 1, 0.5), 0x7d817c)
      b.tri(v(i, 0.34), [x, y + h, z], v(i + 1, 0.34), 0x939591)
    }
    return
  }
  if (kind === 'parking' || kind === 'fuel' || kind === 'konbini') {
    // Local front is +Z. All details remain part of the same selectable lot.
    block(0, -3, 0, w, 3.54, d, 0x939995, 0x646e77)
    const paint = 0xf6efda,
      glass = 0x456479,
      white = 0xeeeade
    for (const dir of [-1, 1]) block(dir * (w * 0.5 - 0.2), 0.54, 0, 0.4, 0.18, d, 0xd1d2c8)
    block(0, 0.54, -d * 0.5 + 0.2, w, 0.18, 0.4, 0xd1d2c8)
    const stalls = (cx: number, cz: number, width: number, depth: number, dir: number) => {
      const count = Math.max(1, Math.floor(width / 3.2))
      for (let j = 0; j <= count; j++)
        block(cx - width / 2 + (width * j) / count, 0.55, cz, 0.15, 0.06, depth, paint)
      block(cx, 0.55, cz + dir * depth * 0.5, width, 0.06, 0.17, paint)
      for (let j = 0; j < count; j++)
        block(
          cx - width / 2 + (width * (j + 0.5)) / count,
          0.56,
          cz + dir * depth * 0.35,
          (width / count) * 0.56,
          0.21,
          0.33,
          0xf5c354,
        )
    }
    const sign = (u: number, v: number, tint: number) => {
      block(u, 0.54, v, 0.28, 3, 0.28, 0x555c60)
      block(u, 2.4, v, 2.8, 2.8, 0.4, tint)
      // Parking pictogram.
      for (const [x, y, width, height] of [
        [-0.55, 3.8, 0.32, 1.9],
        [0.05, 4.6, 1.23, 0.3],
        [0.05, 3.7, 1.23, 0.3],
        [0.56, 4.15, 0.3, 1],
      ])
        block(u + x, y - height / 2, v + 0.22, width, height, 0.07, white)
    }
    if (kind === 'parking') {
      const depth = Math.min(5.5, d * 0.31)
      stalls(0, -d * 0.46 + depth / 2, w * 0.9, depth, -1)
      if (d > 14 && w >= 18)
        for (const dir of [-1, 1]) stalls(dir * w * 0.3, d * 0.46 - depth / 2, w * 0.3, depth, 1)
      sign(-w * 0.43, d * 0.44, 0x2269ae)
    } else if (kind === 'fuel') {
      block(0, 0.56, -d * 0.36, w * 0.54, h * 0.48, d * 0.21, white)
      block(0, h * 0.14, -d * 0.25, w * 0.46, h * 0.28, 0.23, glass)
      block(0, h * 0.48, -d * 0.36, w * 0.58, 0.5, d * 0.24, 0xd65c38)
      for (const dir of [-1, 1]) {
        const u = dir * w * 0.235
        block(u, 0.55, d * 0.1, 2.7, 0.3, d * 0.33, white)
        block(u, 0.8, d * 0.1, 0.85, h - 0.8, 0.85, 0xbcc4bd)
        for (const row of [-1, 1]) {
          const v = d * (0.1 + row * 0.118)
          block(u, 0.85, v, 1.3, 1.9, 1, 0xe26237)
          block(u, 1.7, v, 1.4, 0.7, 1.05, 0x344653)
        }
      }
      block(0, h - 0.8, d * 0.1, w * 0.78, 0.84, d * 0.5, 0xf5efe4)
      block(0, h - 0.57, d * 0.1, w * 0.795, 0.38, d * 0.512, 0xed6736)
      block(-w * 0.415, 0.54, d * 0.39, 1, h * 0.74, 0.8, 0x53626b)
      block(-w * 0.415, h * 0.57, d * 0.39, 3, h * 0.35, 0.96, 0xee6734)
      for (const f of [0.64, 0.73, 0.82]) block(-w * 0.415, h * f, d * 0.39, 2.15, 0.22, 1, white)
    } else {
      block(0, 0.54, -d * 0.2, w * 0.87, h - 0.65, d * 0.48, white)
      block(0, h * 0.17, d * 0.04, w * 0.78, h * 0.5, 0.34, glass)
      for (let i = -3; i <= 3; i++) block(i * w * 0.11, h * 0.16, d * 0.05, 0.23, h * 0.52, 0.28, white)
      block(0, 0.56, d * 0.055, w * 0.14, h * 0.61, 0.48, 0x89bec6)
      block(0, h * 0.68, -d * 0.19, w * 0.93, h * 0.22, d * 0.58, white)
      for (const [i, tint] of [0x139985, 0xf9aa41, 0xe95a36].entries())
        block(0, h * (0.7 + 0.058 * i), d * 0.106, w * 0.93, h * 0.05, 0.26, tint)
      block(0, h - 0.14, -d * 0.2, w * 0.93, 0.25, d * 0.54, white)
      block(w * 0.22, h + 0.11, -d * 0.22, w * 0.18, 0.75, d * 0.13, 0xa6b2b1)
      for (const dir of [-1, 1]) stalls(dir * w * 0.277, d * 0.3, w * 0.32, Math.min(5, d * 0.3), -1)
    }
    return
  }

  if (kind === 'station') {
    block(0, -1, 0, w, 2, d, 0xc0beba, 0xdfd8c6)
    block(0, 1, d * 0.43, w, 0.1, 0.6, 0xffcb45)
    block(-w * 0.26, 1, -d * 0.13, w * 0.35, h * 0.68, d * 0.54, 0xe9e3d3)
    block(-w * 0.26, h * 0.25, d * 0.15, w * 0.3, h * 0.32, 0.4, 0x457087)
    for (let i = 0; i < 5; i++) block(w * (i * 0.126 - 0.03), 1, 0.4, 0.6, h - 0.95, 0.6, 0x555f60)
    block(0, h, 0, w * 0.99, 0.64, d * 0.75, 0x537888)
    block(0, h + 0.64, 0, w * 0.99, 0.12, d * 0.62, 0x89aeb2)
    for (let i = 0; i < 3; i++) block(w * (i * 0.14 + 0.06), 1, -d * 0.18, w * 0.085, 0.92, 1.3, 0x996c49)
    return
  }
  if (kind === 'stop') {
    block(0, -1, 0, w, 2, d, 0xcac8bd)
    block(0, 1, -d * 0.38, w * 0.9, h * 0.75, 0.6, 0x679394)
    for (const dir of [-1, 1]) block(w * 0.4 * dir, 1, d * 0.33, 0.5, h * 0.75, 0.5, 0x495867)
    block(0, h * 0.75 + 1, 0, w, 1, d, 0xe39c4f)
  } else if (kind === 'plaza') {
    block(0, -3, 0, w, 4, d, 0xc7c1af, 0xe3dece)
    block(0, 1, 0, w * 0.85, 0.12, d * 0.85, 0xc7c1ae)
    for (const dir of [-1, 1])
      for (const side of [-1, 1]) block(w * 0.34 * dir, 1, d * 0.34 * side, w * 0.14, 0.8, 1.3, 0x92755c)
  } else {
    const style = t.architecture ?? 'modern'
    const [facade, tile, trim] = {
      modern: [0xdedfd9, 0x66757d, 0x6a8087],
      alpine: [0xe8dbc4, 0x78544b, 0x92674b],
      japan: [0xdad7ca, 0x424e59, 0x544238],
      med: [0xf2e5ce, 0xbd6d4e, 0x527275],
      brick: [0xb27762, 0x545861, 0xddd4c4],
    }[style]
    const col = color(facade).multiplyScalar(0.9 + s * 0.13)
    const floors = clamp(Math.round(h / 3.65), 1, 24)
    const floorH = (h - 0.6) / floors
    const wood = style === 'japan' || style === 'alpine'
    const tower = kind === 'tower'
    const fascia = wood ? 0x694e40 : style === 'brick' ? 0xbda993 : 0xe9e6da
    // Recessed plinth, rainscreen and coping. Use small reveals instead of
    // overlapping coplanar faces at the floor lines.
    block(0, -4, 0, w + 0.54, 4.52, d + 0.54, 0x96948a, 0xc0baae)
    block(0, 0.49, 0, w + 0.16, 0.32, d + 0.16, 0x88877e)
    block(0, 0.74, 0, w, Math.max(0.15, h - 0.74), d, col)
    if (t.windows !== false) {
      for (const [side, face] of ['front', 'left', 'back', 'right'].entries()) {
        const rad = a + (side * Math.PI) / 2,
          cs = Math.cos(rad),
          sn = Math.sin(rad)
        const span = side % 2 ? d : w,
          depth = (side % 2 ? w : d) / 2
        const local = (u: number, Y: number, v: number): V => [
          x + cs * u - sn * (depth + v),
          y + Y,
          z + sn * u + cs * (depth + v),
        ]
        const trimBlock = (
          u: number,
          Y: number,
          v: number,
          W: number,
          H: number,
          D: number,
          c: Paint,
          top: Paint = c,
        ) => {
          const [X, l, Z] = local(u, Y, v)
          b.box(X, l, Z, W, H, D, rad, c, top)
        }
        const plane = (
          u: number,
          Y: number,
          v: number,
          W: number,
          H: number,
          lower: Paint,
          upper: Paint = lower,
        ) => {
          const l = local(u - W / 2, Y, v),
            r = local(u + W / 2, Y, v),
            tl = local(u - W / 2, Y + H, v),
            tr = local(u + W / 2, Y + H, v)
          b.tri(l, r, tr, lower, lower, upper)
          b.tri(l, tr, tl, lower, upper, upper)
        }
        const entrance = entry?.face === face
        const pos = ((entry?.offset ?? 0) * span) / 200
        const bays = clamp(Math.floor(span / (tower ? 3.7 : 4.7)), 2, 6)
        const pitch = (span - 0.75) / bays
        const framed = style === 'modern' && s > 0.34
        if (framed && span > 6) {
          const flank = side % 2 === 0 ? 1 : -1
          trimBlock(flank * (span / 2 - 0.29), 0.8, 0.075, 0.52, h - 0.8, 0.22, fascia)
        }
        for (let f = 0; f < floors; f++) {
          const base = 0.61 + floorH * f
          const store = kind === 'shop' && !f
          const bottom = base + floorH * (store ? 0.092 : 0.246)
          const H = floorH * (store ? 0.62 : tower ? 0.65 : 0.54)
          for (let i = 0; i < bays; i++) {
            const mid = (i - (bays - 1) / 2) * pitch
            const W = pitch * (store ? 0.88 : tower ? 0.81 : wood ? 0.64 : 0.68)
            if (!f && entrance && Math.abs(mid - pos) < W / 2 + (store ? 1.28 : 1.03)) continue
            const lit = (i * 41 + f * 7 + side + Math.floor(s * 101)) % 9 === 1
            const glass = lit ? 0xc0ad8e : 0x344c5a
            const sky = lit ? 0xc0ad8e : (i + f) % 3 === 1 ? 0x7794a1 : 0x92acb2
            // Frame, shaded glass, transom and projecting sill per bay.
            plane(mid, bottom, 0.026, W, H, 0x1e2d36)
            plane(mid, bottom + 0.092, 0.044, W - 0.16, H - 0.19, glass, sky)
            plane(mid, bottom + 0.077, 0.061, 0.071, H - 0.132, 0x3c474b)
            if (W > 2.25) plane(mid, bottom + H * 0.69, 0.07, W - 0.12, 0.056, 0x32424a)
            if (!tower) {
              const lip = bottom - 0.045,
                L = W / 2 + 0.088
              b.quad(
                local(mid + L, lip, 0.02),
                local(mid - L, lip, 0.02),
                local(mid - L, lip, 0.27),
                local(mid + L, lip, 0.27),
                fascia,
              )
              plane(mid, lip - 0.085, 0.27, L * 2, 0.09, wood ? trim : 0xaca99f)
            }
          }
          if (f && (wood || tower))
            trimBlock(0, base - 0.17, 0.13, span + 0.27, 0.19, 0.32, wood ? trim : 0x84919a)
          if (
            f &&
            side % 2 === 0 &&
            span >= 9 &&
            (wood || style === 'med' || (framed && s > 0.53)) &&
            (!tower || f % 3 === 0)
          ) {
            const length = wood ? span * 0.83 : pitch * 1.39
            const u = wood ? 0 : (s > 0.7 ? 1 : -1) * (span / 2 - length / 2 - 0.7)
            trimBlock(u, base - 0.12, 0.66, length, 0.16, 1.48, fascia, 0xc3b9a3)
            trimBlock(u, base + 0.09, 1.28, length - 0.16, 0.72, 0.072, wood ? 0x896955 : 0x779297)
            for (const sign of [-1, 1])
              trimBlock(u + sign * (length / 2 - 0.1), base + 0.04, 0.68, 0.085, 0.87, 1.25, fascia)
            trimBlock(u, base + 0.91, 1.28, length, 0.08, 0.105, trim)
            for (let j = 1; j < 4; j++) plane(u + (j / 4 - 0.5) * length, base, 1.331, 0.066, 0.94, trim)
          }
        }
      }
    }
    const profile = roofProfile(t)
    if (profile) {
      const v = (u: number, l: number, p: number): V => [
        x + Math.cos(a) * u - Math.sin(a) * p,
        y + l,
        z + Math.sin(a) * u + Math.cos(a) * p,
      ]
      const { L, D, peak, inset } = profile
      const l = v(-L + inset, peak, 0),
        r = v(L - inset, peak, 0)
      for (const sign of [-1, 1]) {
        const left = v(-L, h, sign * D),
          right = v(L, h, sign * D)
        if (sign > 0) b.quad(right, r, l, left, tile)
        else b.quad(left, l, r, right, tile)
        block(0, h - 0.19, sign * D, 2 * L, 0.19, 0.22, trim)
        if (inset) b.tri(v(sign * L, h, D), sign > 0 ? r : l, v(sign * L, h, -D), tile)
        else b.tri(v((sign * w) / 2, h, D), v((sign * w) / 2, peak, 0), v((sign * w) / 2, h, -D), col)
      }
      block(0, peak - 0.08, 0, (L - inset) * 2 + 0.14, 0.21, 0.32, trim)
      if (s < 0.28) {
        block(w * 0.26, h, -d * 0.21, 0.98, peak - h + 0.52, 0.95, 0xb8937c)
        block(w * 0.26, peak + 0.51, -d * 0.21, 1.2, 0.19, 1.16, 0x3e484d)
      }
    } else {
      block(0, h - 0.26, 0, w + 0.48, 0.35, d + 0.48, fascia, 0x848885)
      for (const sign of [-1, 1]) {
        block(0, h + 0.08, (sign * d) / 2, w + 0.32, 0.42, 0.29, fascia)
        block((sign * w) / 2, h + 0.08, 0, 0.29, 0.42, d - 0.29, fascia)
      }
      if (s > 0.47 && w > 5 && d > 5) {
        block(w * 0.13, h + 0.09, d * 0.18, w * 0.32, 1.92, d * 0.26, 0xd7d8d1)
        block(w * 0.13, h + 2, d * 0.18, w * 0.32 + 0.36, 0.19, d * 0.26 + 0.36, trim, 0x869295)
        block(w * 0.13, h + 0.24, d * 0.31, 1, 1.58, 0.1, trim)
      }
      if (s < 0.72 && w > 7 && d > 7) {
        for (const z of [-0.22, -0.06]) {
          block(-w * 0.18, h + 0.2, d * z, w * 0.4, 0.26, d * 0.14, 0x394554, 0x546d80)
          for (let j = -1; j <= 1; j++)
            block(w * (-0.18 + j * 0.1), h + 0.46, d * z, 0.055, 0.045, d * 0.14, 0xacb9bc)
        }
      }
    }
  }
}
// Interpolate both edges so adjoining sections share their cross-section even on bends.
function pathSurface(b: Batch, r: Route, track: Section[]) {
  const bike = r.kind === 'bike',
    w = r.w / 2
  for (let i = 1; i < track.length; i++) {
    const a = track[i - 1],
      c = track[i]
    const edge = (t: number, u: number, y: number): V => [
      lerp(a.x - Math.sin(a.angle) * u, c.x - Math.sin(c.angle) * u, t),
      y,
      lerp(a.z + Math.cos(a.angle) * u, c.z + Math.cos(c.angle) * u, t),
    ]
    const count = c.steps || 1
    for (let j = 0; j < count; j++) {
      const s = j / count,
        t = (j + 1) / count
      const h0 = lerp(a.y, c.y, s),
        h1 = lerp(a.y, c.y, t)
      const y0 = c.steps ? Math.max(h0, h1) : h0,
        y1 = c.steps ? y0 : h1
      const strip = (u: number, v: number, h: number, col: number) =>
        b.quad(edge(s, u, y0 + h), edge(s, v, y0 + h), edge(t, v, y1 + h), edge(t, u, y1 + h), col)
      strip(-w, w, 0, bike ? 0xaf5042 : c.steps ? 0xe5dac1 : 0xd9c8a9)
      for (const dir of [-1, 1]) {
        const u = w * dir
        const foot = (v: number) => Math.max(-0.25, lerp(a.ground, c.ground, v) - 0.35)
        b.quad(edge(s, u, y0), edge(t, u, y1), edge(t, u, foot(t)), edge(s, u, foot(s)), 0x858780)
        if (bike) strip(u * 0.85, u * 0.92, 0.035, 0xf5ebd7)
      }
      if (c.steps) {
        const u = h1 > h0 ? s : t
        b.quad(edge(u, -w, h0), edge(u, w, h0), edge(u, w, h1), edge(u, -w, h1), 0x897e70)
        const end = lerp(u, h1 > h0 ? t : s, 0.16)
        b.quad(
          edge(u, -w, y0 + 0.012),
          edge(u, w, y0 + 0.012),
          edge(end, w, y0 + 0.012),
          edge(end, -w, y0 + 0.012),
          0xb5a98e,
        )
      }
      if (bike && i % 3 !== 0) strip(-0.075, 0.075, 0.035, 0xffefcf)
    }
  }
}

function sidePaths(b: Batch, r: Route, t: Track, joints: Junction[]) {
  for (const side of [-1, 1]) {
    for (const { kind, offset } of bands(r, side)) {
      for (let i = 1; i < t.length; i++) {
        const a = t[i - 1],
          c = t[i]
        if (joints.some((j) => sideGap(j, r, a, c, side))) continue
        const pt = (p: typeof a, u: number, y: number): V => [
          p.x - side * (offset + u) * Math.sin(p.angle),
          p.y + y,
          p.z + side * (offset + u) * Math.cos(p.angle),
        ]
        const band = (l: number, h: number, v: number, k: number, col: number) =>
          side > 0
            ? b.quad(pt(a, l, h), pt(a, v, k), pt(c, v, k), pt(c, l, h), col)
            : b.quad(pt(a, v, k), pt(a, l, h), pt(c, l, h), pt(c, v, k), col)
        if (kind === 'foot')
          b.paint(
            r,
            'walk',
            pt(a, side > 0 ? 0 : 3, 0.18),
            pt(a, side > 0 ? 3 : 0, 0.18),
            pt(c, side > 0 ? 3 : 0, 0.18),
            pt(c, side > 0 ? 0 : 3, 0.18),
            0xc9c5b7,
            a.length / 3,
            c.length / 3,
          )
        else band(0, 0.18, 3, 0.18, 0xa55547)
        if (kind === 'foot' && !r.textures?.walk) {
          // Expansion joints on a fixed spacing, independent of spline samples.
          for (let d = Math.ceil(a.length / 2) * 2; d < c.length; d += 2) {
            const seam = (distance: number, edge: number): V => {
              const t = (distance - a.length) / (c.length - a.length)
              const start = pt(a, edge, 0.186),
                end = pt(c, edge, 0.186)
              return [lerp(start[0], end[0], t), lerp(start[1], end[1], t), lerp(start[2], end[2], t)]
            }
            const end = Math.min(d + 0.024, c.length)
            const l = side > 0 ? 0 : 2.82,
              r = 2.82 - l
            b.quad(seam(d, l), seam(d, r), seam(end, r), seam(end, l), 0xaba99e)
          }
          band(1.38, 0.187, 1.403, 0.187, 0xaba99e)
        }
        if (offset === r.w * 0.5 + 0.7 + (hasParking(r, side) ? 6.5 : 0)) band(0, 0.18, 0, -0.52, 0xa39e92)
        band(3, 0.18, 3, -1.7, 0x93918a)
        band(2.82, 0.2, 3, 0.2, 0xf8ebd3)
        if (kind === 'bike' && i % 3) band(1.43, 0.22, 1.57, 0.22, 0xffedde)
      }
    }
  }
}

function roadway(
  lights:Fixture[],
  m: Project,
  b: Batch,
  r: Route,
  t: Track,
  joints: Junction[],
  all: Map<Route, Track>,
  spans: ClearSpan[] = [],
) {
  const { w, kind } = r,
    rail = kind === 'rail',
    pier = kind === 'pier',
    tunnel = kind === 'tunnel'
  const scale = m.settings.size / 1000
  const local = joints.filter((j) => j.links.some((l) => l.route === r))
  const portal = arch(w, 1.18),
    lining = arch(w),
    outer = arch(w, 0.54)
  let post = 0
  for (let i = 1; i < t.length; i++) {
    const a = t[i - 1],
      c = t[i],
      bridge = (isBridge(r, a) || isBridge(r, c)) && !tunnel
    const joint = local.find(
      (j) => Math.abs(j.links.find((l) => l.route === r)!.at - (a.length + c.length) * 0.5) < j.radius,
    )
    const v = (p: Node3, u: number, h: number): V => [
      p.x - Math.sin(p.angle) * u,
      p.y + h,
      p.z + Math.cos(p.angle) * u,
    ]
    const strip = (u: number, z: number, h: number, k: number, col: Paint) =>
      u <= z
        ? b.quad(v(a, u, h), v(a, z, k), v(c, z, k), v(c, u, h), col)
        : b.quad(v(a, z, k), v(a, u, h), v(c, u, h), v(c, z, k), col)
    if (rail || pier) {
      const bed = joint?.kind === 'crossing' ? -0.06 : 0
      strip(-w / 2, w / 2, bed, bed, rail ? 0xa09588 : 0xc09465)
    } else
      b.paint(
        r,
        'surface',
        v(a, -w / 2, 0),
        v(a, w / 2, 0),
        v(c, w / 2, 0),
        v(c, -w / 2, 0),
        0x525b60,
        a.length / w,
        c.length / w,
      )
    for (const side of [-1, 1]) {
      const u = (side * w) / 2,
        edge = side * (edgeWidth(r, side) + 0.7)
      if (!joint) strip(u, u, 0, -1.7, 0x949591)
      if (!joint) strip(u, u + side * 0.7, 0, 0.18, 0xb9b8ac)
      if (!joint && hasParking(r, side)) {
        strip(u + side * 0.35, u + side * 7.2, 0.09, 0.09, 0x777e81)
        strip(u + side * 7.2, u + side * 7.2, 0.1, -1.7, 0x848682)
      }
      if (bridge && !pier && !joint) {
        strip(edge, edge, -1.66, 0.16, 0x939fa5)
        strip(edge, edge, 0.15, 1.55, 0xdad7c8)
        strip(edge, edge - side * 0.65, 1.55, 1.55, 0xf8f2de)
      }
      if (r.base === 'solid' || r.base === 'slope') {
        const bottom = (p: Node3): V => {
          const h = Math.max(0, p.y - p.ground)
          const [x, , z] = v(p, edge + (r.base === 'slope' ? side * h * 1.25 : 0), 0)
          return [x, height(m, x, z) - 0.35, z]
        }
        b.quad(
          v(a, edge, 0.04),
          v(c, edge, 0.04),
          bottom(c),
          bottom(a),
          r.base === 'solid' ? 0x99978c : 0x86a951,
        )
      }
    }
    if (bridge) {
      strip(-edgeWidth(r, -1) - 0.65, edgeWidth(r, 1) + 0.65, -1.65, -1.65, 0xacb0ac)
    }
    if (rail) {
      const lines = r.tracks ?? 1
      const gap = w / lines
      for (let j = 0; j < lines; j++) {
        const center = -w / 2 + gap * (j + 0.5)
        if (joint?.kind !== 'crossing') {
          for (let d = Math.ceil(a.length / 2.5) * 2.5; d < c.length; d += 2.5) {
            const s = shift(atDistance(t, d), center)
            b.box(s.x, s.y, s.z, 0.76, 0.22, gap * 0.83, s.angle, 0x65594e)
          }
        }
        for (const dir of [-1, 1]) {
          const x = center + dir * gap * 0.22
          const crown = (p: Node3) => {
            const crossing = local.find((j) => j.kind === 'crossing' && dist(j, p) < j.radius + 5)
            if (!crossing) return 0.35
            return 0.045 + 0.305 * clamp((dist(crossing, p) - crossing.radius) / 5)
          }
          const u = x - gap * 0.035,
            k = x + gap * 0.035
          b.quad(v(a, u, crown(a)), v(a, k, crown(a)), v(c, k, crown(c)), v(c, u, crown(c)), 0x39454a)
          for (const d of [u, k])
            b.quad(v(a, d, crown(a)), v(a, d, 0), v(c, d, 0), v(c, d, crown(c)), 0x4c5355)
        }
      }
    } else if (pier) b.box(a.x, a.y, a.z, 1, 0.25, w * 0.94, a.angle, 0xa07952)
    else if (!joint && r.line !== 'off') {
      const { count, divider } = lanePlan(r)
      for (let n = 1; n < count; n++) {
        const ofs = w * (n / count - 0.5)
        const middle = n === divider,
          solid = middle && (r.line === 'solid' || r.line === 'double')
        // Clip dashes at exact distances, independent of how the curve was sampled.
        const dash = 10 * Math.floor((a.length + 5) / 10)
        const from = solid ? a.length : Math.max(a.length, dash)
        const to = solid ? c.length : Math.min(c.length, dash + 5)
        if (to <= from) continue
        const stripe = (d: number, x: number): V => {
          const u = (d - a.length) / (c.length - a.length)
          const start = v(a, x, 0.09),
            end = v(c, x, 0.09)
          return [lerp(start[0], end[0], u), lerp(start[1], end[1], u), lerp(start[2], end[2], u)]
        }
        const half = middle && r.line !== 'double' ? 0.18 : 0.12
        for (const offset of middle && r.line === 'double' ? [-0.28, 0.28] : [0]) {
          const x = ofs + offset
          b.paint(
            r,
            'stripe',
            stripe(from, x - half),
            stripe(from, x + half),
            stripe(to, x + half),
            stripe(to, x - half),
            solid && r.region !== 'gb' ? 0xeeba60 : 0xf4f1d8,
            from / 5,
            to / 5,
          )
        }
      }
    }
    if (
      bridge &&
      !spans.some((s) => Math.abs(a.length - s.at) <= s.radius) &&
      (a.length >= post || (i === t.length - 1 && a.length > post - ((r.spacing ?? 24) * 0.6) / scale))
    ) {
      post = a.length + (r.spacing ?? (pier ? 13 : 24)) / scale
      for (const sign of [-1, 1]) {
        const [x, y, z] = v(a, sign * w * 0.33, 0)
        const floor = Math.min(y - 1, height(m, x, z) - 1)
        if (y - floor > 1.65)
          b.box(x, floor, z, 2.4, y - floor - 1.42, 2.4, a.angle, pier ? 0x755445 : 0xc5c6bf)
      }
    }
    if (r.lamps && !joint && Math.floor(a.length / 32) !== Math.floor(c.length / 32)) {
      const p = shift(a, edgeWidth(r, 1) + 0.3)
      b.box(p.x, p.y, p.z, 0.24, 7, 0.24, p.angle, 0x485760)
      const head=shift(p,-1.6)
      b.box(head.x, p.y + 6.85, head.z, 0.62, 0.22, 3.4, p.angle, 0x455362)
      const tip=shift(p,-2.62)
      b.box(tip.x,p.y+6.65,tip.z,0.64,.2,1.3,p.angle,0xffde9a)
      lights.push({x:tip.x,y:p.y+6.58,z:tip.z,angle:p.angle+Math.PI,id:r.id??'',layer:'road'})
    }
    if (tunnel) {
      const end = (p: Node3, u: number, h: number, along: number): V => {
        const q = v(p, u, h)
        return [q[0] + Math.cos(p.angle) * along, q[1], q[2] + Math.sin(p.angle) * along]
      }
      for (let j = 1; j < lining.length; j++) {
        const [u, h] = lining[j - 1],
          [k, g] = lining[j]
        const [U, H] = outer[j - 1],
          [K, G] = outer[j]
        strip(u, k, h, g, j === 1 || j === lining.length - 1 ? 0x4a525b : 0x303a44)
        strip(U, K, H, G, 0x89949a)
        for (const [p, sign] of [
          [a, -1],
          [c, 1],
        ] as const) {
          if (sign < 0 ? i !== 1 : i !== t.length - 1) continue
          const [l, y] = portal[j - 1],
            [r, z] = portal[j]
          const d = sign * 1.35
          b.quad(
            end(p, u, h, d),
            end(p, k, g, d),
            end(p, r, z, d),
            end(p, l, y, d),
            j % 3 === 0 ? 0xcbd1ce : 0xb3bdbe,
          )
          b.quad(end(p, u, h, d), v(p, u, h), v(p, k, g), end(p, k, g, d), 0x54636b)
          b.quad(end(p, l, y, d), end(p, r, z, d), v(p, r, z), v(p, l, y), 0x929e9f)
          b.quad(v(p, l, y), v(p, r, z), v(p, K, G), v(p, U, H), 0x839091)
        }
      }
      for (const side of [-1, 1]) {
        const wall = side * w * 0.506
        strip(wall, wall, 0, w * 0.155, 0x899398)
        strip(wall, wall, w * 0.155, w * 0.17, 0xe4b562)
        strip(w * 0.425 * side, w * 0.425 * side, 0, 0.2, 0x626e76)
        strip(w * 0.425 * side, w * 0.51 * side, 0.2, 0.2, 0x9ca6aa)
        strip(w * 0.385 * side, w * 0.396 * side, 0.061, 0.061, 0xf6ebd0)
        // The luminaire follows the facet immediately below the vault.
        const arc = (angle: number) => [
          w * 0.503 * side * Math.cos(angle),
          w * (0.25 + 0.394 * Math.sin(angle)),
        ]
        const [x, y] = arc(Math.PI / 4),
          [q, z] = arc(Math.PI / 3)
        strip(x, q, y, z, 0x222e37)
        if (i % 3 === 1) {
          strip(
            lerp(x, q, 0.32) - side * 0.02,
            lerp(x, q, 0.68) - side * 0.02,
            lerp(y, z, 0.32) - 0.04,
            lerp(y, z, 0.68) - 0.04,
            0xffefc6,
          )
        }
      }
    }
  }
  if (r.base === 'solid' || r.base === 'slope') {
    for (const p of [t[0], t.at(-1)!]) {
      const hi = [-1, 1].map((s) => shift(p, s * (edgeWidth(r, s) + 0.7)))
      const lo = [-1, 1].map((s) =>
        shift(p, s * (edgeWidth(r, s) + 0.7 + (r.base === 'slope' ? (p.y - p.ground) * 1.25 : 0))),
      )
      b.quad(
        [hi[0].x, p.y, hi[0].z],
        [hi[1].x, p.y, hi[1].z],
        [lo[1].x, height(m, lo[1].x, lo[1].z) - 0.35, lo[1].z],
        [lo[0].x, height(m, lo[0].x, lo[0].z) - 0.35, lo[0].z],
        0x989789,
      )
    }
  }
  for (const p of parkingBays(r, t, local)) {
    const line = p.divider
    b.box(line.x, line.y + 0.1, line.z, 5.6, 0.07, 0.19, line.angle, 0xfff4cd)
    b.box(
      p.x + 2.25 * Math.cos(p.angle),
      p.y + 0.13,
      p.z + 2.25 * Math.sin(p.angle),
      0.32,
      0.18,
      1.55,
      p.angle,
      0xf6c662,
    )
  }
  // Paint per approaching arm. A through road has two approaches and a terminating road only one.
  if (r.kind === 'road')
    for (const node of local) {
      const link = node.links.find((l) => l.route === r)!
      if (node.kind === 'crossing' || node.continuation) continue
      for (const dir of [-1, 1]) {
        const d = link.at + dir * (node.radius + 1.6)
        if (d < 1.6 || d > t.at(-1)!.length - 1.6) continue
        const p = atDistance(t, d)
        const paint = (
          key: Channel,
          origin: Node3,
          u: number,
          width: number,
          len: number,
          angle: number,
        ) => {
          const vertex = (l: number, v: number): V => [
            origin.x + l * Math.cos(angle) - v * Math.sin(angle),
            origin.y + 0.18,
            origin.z + l * Math.sin(angle) + v * Math.cos(angle),
          ]
          b.paint(
            r,
            key,
            vertex(-len / 2, u - width / 2),
            vertex(-len / 2, u + width / 2),
            vertex(len / 2, u + width / 2),
            vertex(len / 2, u - width / 2),
            0xeeeede,
          )
        }
        if (r.crosswalk !== false) {
          if (r.textures?.crosswalk) paint('crosswalk', p, 0, w * 0.86, 2.4, p.angle)
          else {
            const n = Math.max(4, Math.round(w * 0.7))
            for (let k = 0; k < n; k++)
              paint('crosswalk', p, ((k + 0.5) / n - 0.5) * w * 0.88, (w * 0.43) / n, 2.1, p.angle)
          }
        }
        if (r.arrows || r.textures?.sign) {
          const along = d + dir * 4.5
          if (along < 2 || along > t.at(-1)!.length - 2) continue
          const base = atDistance(t, along),
            angle = base.angle + (dir > 0 ? Math.PI : 0)
          const { forward, back, count } = lanePlan(r)
          for (let lane = 0; lane < (dir > 0 ? back : forward); lane++) {
            const x = shift(base, laneOffset(r, -dir, lane))
            if (r.textures?.sign) paint('sign', x, 0, Math.min(2.6, (w / count) * 0.85), 3.8, angle)
            else {
              paint('sign', x, 0, 0.32, 2.9, angle)
              for (const s of [-1, 1]) {
                const v = shift({ ...x, angle }, s * 0.39)
                paint(
                  'sign',
                  { ...v, x: v.x + Math.cos(angle), z: v.z + Math.sin(angle) },
                  0,
                  0.3,
                  1.26,
                  angle - s * 0.78,
                )
              }
            }
          }
        }
      }
    }
  // One owner per junction so selection and erasure stay deterministic.
  for (const j of local) {
    if (j.links[0].route !== r) continue
    if (j.kind === 'crossing') {
      const road = j.links.find((l) => l.route.kind === 'road')!
      const angle = atDistance(all.get(road.route)!, road.at).angle
      for (const side of [-1, 1]) {
        const u = (edgeWidth(road.route, side) + 1.4) * side,
          d = -side * (j.radius + 2)
        const x = j.x + d * Math.cos(angle) - u * Math.sin(angle),
          z = j.z + d * Math.sin(angle) + u * Math.cos(angle)
        b.box(x, j.y - 1, z, 0.23, 4.6, 0.23, angle, 0x384043)
        for (const slope of [-1, 1]) {
          const v = (u: number, h: number): V => [
            x - u * Math.sin(angle),
            j.y + 3 + h + slope * u * 0.75,
            z + u * Math.cos(angle),
          ]
          b.quad(
            v(-0.76, -0.105),
            v(0.76, -0.105),
            v(0.76, 0.105),
            v(-0.76, 0.105),
            slope === 1 ? 0xf9f6ec : 0xe35341,
          )
        }
      }
    } else if (j.kind === 'switch' || j.kind === 'railcross') {
      b.box(j.x, j.y + 0.38, j.z, 3, 0.24, 0.9, j.angle, 0x373f44)
    } else {
      // Shared circular fillet seals the seam without a square block on top of the crossing.
      const rad = Math.max(...j.links.map((l) => l.route.w)) * 0.505
      const edge = (a: number): V => [j.x + Math.cos(a) * rad, j.y + 0.035, j.z + Math.sin(a) * rad]
      for (let i = 0; i < 24; i++)
        b.tri([j.x, j.y + 0.035, j.z], edge(((i + 1) * Math.PI) / 12), edge((i * Math.PI) / 12), 0x525b60)
    }
  }
}

// Eight shared tree templates. GLB intentionally bakes them for older importers.
const prototypes = new Map<number, T.Mesh<T.BufferGeometry, T.MeshLambertMaterial>>()
export function sharedTreeGeometry(o: T.Mesh) {
  for (const p of prototypes.values()) if (p.geometry === o.geometry) return true
  return false
}
function instanceForest(root: T.Group, ownership: Map<T.Object3D, Batch['ranges']>, m: Project) {
  const groups = new Map<number, Item[]>()
  for (const o of m.objects)
    if (o.kind === 'tree') {
      const k = o.style < 0.79 ? Math.floor((o.style / 0.79) * 6) : o.style < 0.9 ? 6 : 7
      if (!groups.has(k)) groups.set(k, [])
      groups.get(k)!.push(o)
    }
  for (const [key, items] of groups) {
    if (!prototypes.has(key)) {
      const b = new Batch('forest')
      tree(
        b,
        {
          kind: 'tree',
          x: 0,
          z: 0,
          w: 10,
          d: 10,
          h: 20,
          angle: 0,
          style: [0.045, 0.18, 0.3, 0.44, 0.56, 0.73, 0.85, 0.96][key],
        },
        0,
      )
      prototypes.set(key, b.mesh())
    }
    const shape = prototypes.get(key)!
    const mesh = new T.InstancedMesh(shape.geometry, shape.material, items.length)
    mesh.name = 'forest'
    mesh.castShadow = mesh.receiveShadow = true
    const matrix = new T.Matrix4(),
      size = new T.Vector3()
    items.forEach((o, i) => {
      matrix.makeRotationY(-o.angle).scale(size.set(o.w / 10, o.h / 20, o.w / 10))
      matrix.setPosition(o.x, height(m, o.x, o.z), o.z)
      mesh.setMatrixAt(i, matrix)
    })
    root.add(mesh)
    ownership.set(
      mesh,
      items.map((entity, i) => ({ entity, end: i + 1 })),
    )
  }
}

// Bake exactly the eight preview variants for static GLB import. Preallocate
// once instead of generating and smoothing every tree separately.
function bakeForest(root: T.Group) {
  const trees = root.children.filter(
    (mesh): mesh is T.InstancedMesh => mesh instanceof T.InstancedMesh && mesh.name === 'forest',
  )
  const count = trees.reduce((v, m) => v + m.geometry.getAttribute('position').count * m.count, 0)
  if (!count) return
  const pos = new Float32Array(count * 3),
    normal = new Float32Array(count * 3),
    rgb = new Float32Array(count * 3)
  let offset = 0
  const transform = new T.Matrix4(),
    basis = new T.Matrix3(),
    point = new T.Vector3()
  for (const mesh of trees) {
    const g = mesh.geometry.attributes
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, transform)
      basis.getNormalMatrix(transform)
      rgb.set(g.color.array, offset)
      for (let j = 0; j < g.position.count; j++) {
        point.fromBufferAttribute(g.position, j).applyMatrix4(transform).toArray(pos, offset)
        point.fromBufferAttribute(g.normal, j).applyNormalMatrix(basis).toArray(normal, offset)
      }
    }
    root.remove(mesh)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(pos, 3))
  geo.setAttribute('normal', new T.BufferAttribute(normal, 3))
  geo.setAttribute('color', new T.BufferAttribute(rgb, 3))
  const forest = new T.Mesh(geo, trees[0].material)
  forest.name = 'forest'
  root.add(forest)
}

export function build(m: Project, bake = false) {
  faceLamps(m)
  const lights:Fixture[]=[]
  const root = new T.Group(),
    ownership = new Map<T.Object3D, Batch['ranges']>(),
    tracks = new Map<Route, Track>()
  const batches = Object.fromEntries(Object.keys(layers).map((k) => [k, new Batch(k)])) as Record<
    Layer,
    Batch
  >
  for (const r of m.routes)
    if (r.kind !== 'river' && r.kind !== 'foot' && r.kind !== 'bike') tracks.set(r, roadProfile(m, r))
  const { junctions, clearances } = analyzeNetwork(tracks, m.settings.size / 1000)
  const turns = corners(tracks, junctions)
  const graded = gradedSurface(m, tracks)
  terrain(graded, batches.terrain, batches.water)
  const access = walkAccess(m, tracks, junctions, graded)
  for (const r of m.routes) {
    if (r.kind === 'river') continue
    if (r.kind === 'foot' || r.kind === 'bike') {
      const { profile } = pathProfile(m, r)
      pathSurface(batches.paths, r, profile)
      batches.paths.end(r)
      continue
    }
    const b = batches[layerOf(r)],
      profile = tracks.get(r)!
    if ((r.kind === 'road' || r.kind === 'rail') && (r.left || r.right)) {
      for (const corner of turns)
        if (corner.route === r) {
          for (let i = 1; i < corner.points.length; i++) {
            const a = corner.points[i - 1],
              b = corner.points[i]
            const xy = (p: Node3, u: number): V => {
              const q = shift(p, u)
              return [q.x, q.y + 0.18, q.z]
            }
            if (corner.inner) {
              const o = corner.origin
              const edge = (p: Node3): V => {
                const q = shift(p, 1.52)
                return [q.x, p.y - 0.055, q.z]
              }
              batches.road.tri([o.x, o.y - 0.055, o.z], edge(b), edge(a), 0x525b60)
            }
            batches.paths.quad(
              xy(a, -1.5),
              xy(a, 1.5),
              xy(b, 1.5),
              xy(b, -1.5),
              corner.kind === 'bike' ? 0xa55547 : 0xc9c5b7,
            )
          }
        }
      sidePaths(batches.paths, r, profile, junctions)
      batches.paths.end(r)
    }
    roadway(lights,graded, b, r, profile, junctions, tracks, clearances.get(r))
    b.end(r)
  }
  for (const o of m.objects) {
    if ((o.kind === 'station' || o.kind === 'stop') && (o.offset ?? 0) > 1.5) {
      const base = o.kind === 'station' ? batches.rail : batches.road
      const top = height(m, o.x, o.z) + (o.offset ?? 0)
      const rows = Math.max(2, Math.ceil(o.w / 18))
      for (let j = 0; j < rows; j++)
        for (const side of [-1, 1]) {
          const u = (j / (rows - 1) - 0.5) * o.w * 0.8,
            v = side * o.d * 0.31
          const x = o.x + u * Math.cos(o.angle) - v * Math.sin(o.angle),
            z = o.z + u * Math.sin(o.angle) + v * Math.cos(o.angle)
          const floor = Math.min(top - 0.1, height(m, x, z) - 0.35)
          base.box(x, floor, z, 1.5, top - floor, 1.5, o.angle, 0xa9aea9)
        }
      base.box(o.x, top - 1.6, o.z, o.w, 1.6, o.d, o.angle, 0xb8b8b0)
      base.end(o)
    }
    const b = batches[layerOf(o)],
      y = height(m, o.x, o.z) + (o.offset ?? 0)
    if (o.kind === 'tree') continue
    {
      const door = access.doors.get(o)
      const base=o.kind==='lamp'?height(graded,o.x,o.z)+(o.offset??0):y
      if(o.kind==='lamp')lights.push({x:o.x-Math.sin(o.angle)*2,y:base+o.h-.28,z:o.z+Math.cos(o.angle)*2,angle:o.angle,id:o.id??'',layer:'buildings'})
      building(b, o, base, door)
      if (door) entryMesh(graded, b, batches.paths, o, door)
    }
    b.end(o)
  }
  for (const b of Object.values(batches)) {
    for (const [id, part] of b.textures) {
      if (!part.pos.length) continue
      const piece = part.mesh()
      piece.userData.paint = id
      root.add(piece)
      ownership.set(piece, part.ranges)
    }
    if (!b.pos.length) continue
    const mesh = b.mesh()
    root.add(mesh)
    ownership.set(mesh, b.ranges)
  }
  instanceForest(root, ownership, graded)
  if (bake) bakeForest(root)
  return { root, ownership, tracks, junctions, access, graded,lights }
}
