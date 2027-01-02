import {cutouts,forZone,inside} from './landscape'
import { parkingHeight, parkingMouthHalf, parkingPoint, parkingRamp, parkingStallRows, shopRows, type Lip, type ParkingMouth } from './connections'
import { bays } from './hubs'
import { fraction as routeFraction } from './planning'
import { railSide, levelPlatforms } from './railway'
import { planting } from './planting'
import { isPlot } from './model'
import {riverCells} from './rivers'
import {faceLamps,type Fixture} from './fixtures'
import { boundsOf, onMap, plotsOf } from './model'
import { biomePalette, tileProfile } from './tiles'
import {climateField} from './ecology'
import { asphaltEdge, bands, corners, streetApproaches, streetRims, streetSeams, sideGap } from './edges'
import { gradedSurface } from './grading'
import { bridgeStructure, carriesBridge } from './bridges'
import { arch, cuts, cutFace,daylightRuns } from './tunnels'
import { walkAccess, facade, type Entrance } from './access'
import { lanePlan, laneOffset } from './lanes'
import { railJoins, railLane, railCount, railDimensions, railHeadHeight, railCrossings, type RailJoin } from './railway'
import {
  atDistance,
  roadProfile,
  analyzeNetwork,
  parkingBays,
  shift,
  isBridge,
  crossingSpan,
  crossingBands,
  crossingCurb,
  levelCrossingApproaches,
  sidewalkLift,
  deckStrip,
  clipDeck,
  type Node3,
  type Track,
  type Junction,
  type ClearSpan,
} from './network'
export { roadProfile, type Track } from './network'
import { pathEdge, roadCapSegments, type CycleCap, type Section } from './paths'
import * as T from 'three'
import {
  type Channel,
  type Entity,
  type Item,
  type Point,
  type Project,
  type Route,
  edgeWidth,roadDistance,
  hasParking,
  N,
  STEP,
  height,
  noise,
  rand,
  clamp,
  lerp,
  dist,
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
  road: 'Straßen',
  harbor: 'Hafen & Stege',
  paths: 'Geh- & Radwege',
  rail: 'Bahnstrecken',
  buildings: 'Bebauung',
  forest: 'Vegetation',
}
export type Layer = keyof typeof layers
export const layerOf = (e: Entity): Layer =>
  'points' in e && e.shape ? (e.shape==='ridge'||e.shape==='beach'?'terrain':e.shape==='pond'?'water':
    e.shape==='district'?'buildings':e.shape==='court'?'paths':'forest') :
  e.kind==='pier'?'harbor':e.kind === 'river'
    ? 'water'
    : e.kind === 'foot' || e.kind === 'bike'
      ? 'paths'
      : e.kind === 'tree' || isPlot(e.kind)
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
  mesh(planting=false) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(this.rgb, 3))
    if (this.uv.length) geo.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    geo.computeVertexNormals()
    // Smooth only the top grid, leaving the cut edges of the terrain crisp.
    if (this.name === 'terrain' || (this.name === 'forest' && !planting)) {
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
import {beachCells} from './beach'
import {coastalMesh} from './coastal-mesh'
function terrain(m: Project, land: Batch, water: Batch, survey=m, stations=new Map<Item,Landing[]>()) {
  const seed = m.settings.seed,
    rng = rand(seed)
  const verts: V[] = [],
    wv: V[] = [],
    cols: T.Color[] = [],
    wc: T.Color[] = []
  // Soft contact darkening near trunks and buildings.
  const {min,nx,north,nz}=boundsOf(m)
  const climate=m.tiles?.settings&&Object.values(m.tiles.settings).some(o=>o.biome||o.landscape)
    ?climateField(m,plot=>{
      const options=m.tiles?.settings?.[plot.join(',')]
      return options&&(options.biome||options.landscape)?tileProfile(options).biome:'temperate'
    }):undefined
  const biomeTint=color(0)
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
  const holes=cutouts(m)
  for(const r of m.shapes??[]){
    if(!['grassland','woods','park','court'].includes(r.shape??''))continue
    forZone(m,r,(p,i)=>{
      if(holes.some(h=>inside(p,h)))return
      tint[i]=r.shape==='court'?0xb8b3a5:r.shape==='woods'?0x4c7846:r.shape==='park'?0x91b85f:0xb1c86a
      sand[i]=r.shape==='court'?1:(r.cover??75)/100
    })
  }
  for(const r of survey.shapes??[])if(r.shape==='beach'){
    beachCells(survey,r,(i,f)=>{if(f>=sand[i]){sand[i]=f;tint[i]=0xf1ca81}})
  }
  const ao = new Float32Array((nz + 1)*(nx+1))
  for (const o of m.objects) {
    if(isPlot(o.kind))continue
    const r = o.kind === 'tree' ? o.h * 0.52 : Math.hypot(o.w, o.d) * 0.65
    for (
      let j = Math.max(0, Math.floor((o.z - north - r) / STEP));
      j <= Math.min(nz, (o.z - north + r) / STEP);
      j++
    )
      for (
        let i = Math.max(0, Math.floor((o.x - min - r) / STEP));
        i <= Math.min(nx, (o.x - min + r) / STEP);
        i++
      ) {
        const d = Math.hypot(i * STEP + min - o.x, j * STEP + north - o.z)
        if (d < r) ao[j * (nx + 1) + i] += 0.56 * (1 - d / r)
      }
  }
  for (let j = 0; j <= nz; j++)
    for (let i = 0; i <= nx; i++) {
      const x = i * STEP + min,
        z = j * STEP + north,
        k = j * (nx + 1) + i,
        y = m.heights[k]
      if(m.tiles?.plots && !onMap(m,x,z)){
        // Keep grid addressing dense without allocating geometry for empty plots.
        verts.length++;cols.length++;wv.length++;wc.length++
        continue
      }
      const n = noise(x, z, 60, seed + 20),
        q = noise(x, z, 17, seed + 3)
      const slope =
        (Math.abs(y - m.heights[i === nx ? k - 1 : k + 1]) +
          Math.abs(y - m.heights[j === nz ? k - nx - 1 : k + nx + 1])) /
        STEP
      const high = clamp((y + n * 14 - 27) / 80)
      const rock = clamp((slope - 0.8) * 0.82 + (y - 90) / 93 + n * 0.46)
      const {low,light,high:upland,rock:stone}=biomePalette.temperate
      const mottling=clamp(0.27+0.6*n+0.18*q), highland=clamp(high+q*.14+n*.4)
      const c = color(low).lerp(ink(light),mottling).lerp(ink(upland),highland).lerp(ink(stone),rock)
      if(climate){
        c.setRGB(0,0,0)
        climate(x,z,(name,weight)=>{
          const palette=biomePalette[name]
          biomeTint.copy(ink(palette.low)).lerp(ink(palette.light),mottling)
            .lerp(ink(palette.high),highland).lerp(ink(palette.rock),rock)
          c.add(biomeTint.multiplyScalar(weight))
        })
      }
      c.lerp(ink(0xd0cec0), clamp((y + q * 12 - 85) / 108))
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
  const tunnels = cuts(survey)
  for(const ends of stations.values())if(ends.length>1)for(const t of ends)tunnels.push(stairWell(t).cut)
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
  const coast=coastalMesh(survey,m,(a,b,c,u,v,x,z,y,sand)=>{
    const id=verts.length
    const blend=(colors:T.Color[])=>colors[a].clone().lerp(colors[b],v===1?0:u/(1-v)).lerp(colors[c],v)
    verts.push([x,y,z]);wv.push([x,0,z])
    const ground=blend(cols)
    if(y>=0&&sand)ground.lerp(ink(0xf1ca81),sand*.92)
    cols.push(ground);wc.push(blend(wc))
    return id
  },face)
  const side=(a:number,b:number)=>coast?coast.along(a,b,wall):wall(a,b)
  for(const [tx,tz] of plotsOf(m)){
    const x=tx*1000,z=tz*1000
    const l=!onMap(m,x-1000,z),r=!onMap(m,x+1000,z),up=!onMap(m,x,z-1000),down=!onMap(m,x,z+1000)
    const start=(tx+(m.tiles?.left??0))*N+(tz+(m.tiles?.top??0))*N*(nx+1)
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){
      const a=start+j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1
      if(coast)coast.draw(a)
      else {face(a,c,b);face(c,d,b)}
      if(!i && l)side(a,c)
      if(!j && up)side(b,a)
      if(i===N-1 && r)side(d,b)
      if(j===N-1 && down)side(c,d)
    }
    land.quad([x-500,-49,z-500],[x+500,-49,z-500],[x+500,-49,z+500],[x-500,-49,z+500],0x443d35)
  }


}

// Instanced fan of curved fronds. Eight rings taper into a slightly leaning trunk.
function palmTree(b:Batch,t:Item,y:number){
  const h=t.h,w=t.w,lean=w*(.065+.11*t.style),cx=(f:number)=>t.x+lean*f*f
  const rim=(f:number,i:number):V=>{
    const a=2*Math.PI*i/7,r=w*(.032-.015*f+.008*Math.exp(-f*22))
    return [cx(f)+r*Math.cos(a),y+h*f,t.z+r*Math.sin(a)]
  }
  for(let j=0;j<8;j++){
    const a=(j===0?-.035:j*.103),d=(j+1)*.103
    for(let i=0;i<7;i++)b.quad(rim(a,i),rim(d,i),rim(d,i+1),rim(a,i+1),j%2?0xa58055:0x97724c)
  }
  for(let i=0;i<14;i++){
    const angle=i*2.39996,dx=Math.cos(angle),dz=Math.sin(angle)
    const age=i/13,length=w*(.24+.29*Math.sin(.53+age*2.4))
    const leaf=(f:number,s:number):V=>{
      const lateral=s*w*.055*Math.sin(.16+f*2.95)*(1-.28*f)
      const reach=length*f
      return [cx(.824)+dx*reach-dz*lateral,y+h*(.822+(.36-.17*age)*f-(.19+.144*age)*f*f)-Math.abs(lateral)*.65,t.z+dz*reach+dx*lateral]
    }
    for(let j=0;j<5;j++)for(const side of [-1,1]){
      const a=j/5,d=(j+1)/5
      const color=age<.34?(side===1?0x89b64d:0x75a745):age<.76?(side===1?0x4b9442:0x34793c):(side===1?0x38683a:0x467c38)
      const u=leaf(a,0),v=leaf(d,0),l=leaf(Math.min(1,d+.02),side),r=leaf(a+.06,side)
      if(side>0)b.quad(r,l,v,u,color);else b.quad(u,v,l,r,color)
    }
  }
}
function tree(b: Batch, t: Item, y: number) {
  if(t.palm)return palmTree(b,t,y)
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
  // regenerates the crown. Each tree in a preview shares a species mesh.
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
  const spine = [door,step,...(e.approach??[]),link]
  const edges = spine.map((p,i)=>{
    const a=spine[Math.max(0,i-1)], c=spine[Math.min(spine.length-1,i+1)]
    const angle=i<2||dist(a,c)<.001?e.angle+Math.PI/2:Math.atan2(c.z-a.z,c.x-a.x)
    return {x:-Math.sin(angle),z:Math.cos(angle)}
  })
  const slab = (a: typeof step, b: typeof step,index:number) => {
    const l = dist(a, b)
    if (l < 0.001) return
    const point = (p: typeof a, side: number): V => {
      const edge=edges[p===a?index-1:index]
      return [p.x+side*edge.x,p.y+.024,p.z+side*edge.z]
    }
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
  for(let i=1;i<spine.length;i++)slab(spine[i-1],spine[i],i)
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
type Landing=Item & {
  floor:number; apron:number; hall:boolean; unit:number; bottom:number; headroom:number
  exit?:{run:number;rise:number;steps:number;width:number}
}
function stationLandings(m:Project,o:Item,tracks:Map<Route,Track>):Landing[]{
  const rail=m.routes.find(r=>r.id===o.attached&&r.kind==='rail')
  const profile=rail&&tracks.get(rail)
  const scale=m.settings.size/1000,unit=1/scale
  const common={unit,bottom:0,headroom:2.55*unit}
  const edge=(r:Route,side:number,gap:number,y:number)=>{
    const lane=side===1?r.right:r.left
    // At a path, join the actual outer lip. Otherwise meet the train body
    // with the same physical clearance on legacy and scaled maps.
    if(lane&&lane!=='none')return {apron:Math.max(0,gap-.7),floor:y+.18}
    const pitch=r.w/railCount(r),body=railDimensions(r,scale).carWidth
    return {apron:Math.max(0,gap+(pitch-body)/2-.16*unit),floor:y+.39}
  }
  let face={floor:height(m,o.x,o.z)+(o.offset??0)+1.04,apron:0}
  if(rail&&profile){
    const p=atDistance(profile,routeFraction(rail,o)*profile.at(-1)!.length)
    face=edge(rail,railSide(rail,o),1.5,p.y)
  }
  const ends:Landing[]=[{...o,...face,...common,hall:true}]
  for(const {route,side,...q} of bays(m,o,tracks)){
    const lane=side===1?route.right:route.left
    ends.push({...o,...q,...common,...edge(route,side,lane&&lane!=='none'?.7:.18,q.y),
      w:q.length,d:q.depth,h:Math.max(4.6,o.h*.82),hall:!!q.hall})
  }
  ends.sort((a,b)=>dist(o,a)-dist(o,b))
  return ends
}
function stairWell(t:Landing){
  const half=Math.min(1.15*t.unit,t.d*(t.hall?.18:.28),t.w*.12)
  const run=Math.min(half+(t.floor-t.bottom)*1.62,t.w*.42),v=t.hall?t.d*.2:0
  const c=Math.cos(t.angle),s=Math.sin(t.angle)
  const point=(u:number,z:number)=>({x:t.x+u*c-z*s,z:t.z+u*s+z*c})
  const center=point(0,v)
  const u=([x,,z]:V)=>(x-center.x)*c+(z-center.z)*s
  const depth=([x,,z]:V)=>(z-center.z)*c-(x-center.x)*s
  const reach=run+half
  const cut={minX:center.x-reach,maxX:center.x+reach,minZ:center.z-reach,maxZ:center.z+reach,
    planes:[(p:V)=>u(p)+half,(p:V)=>run-u(p),(p:V)=>half-depth(p),(p:V)=>half+depth(p)]}
  return {run,v,point,center,cut,half}
}
// Use the very same landing, stair and passage dimensions for the walk camera.
// At a crossing the current floor distinguishes the passage from the rail deck.
export function stationFloor(stations:Map<Item,Landing[]>,p:Point,foot:number){
  for(const ends of stations.values()){
    const {bottom,unit}=ends[0]
    let prev:Point|undefined
    for(const t of ends){
      const {center,run,half}=stairWell(t)
      if(prev&&foot<bottom+1.25*unit){
        const dx=center.x-prev.x,dz=center.z-prev.z
        const u=clamp(((p.x-prev.x)*dx+(p.z-prev.z)*dz)/(dx*dx+dz*dz||1))
        if(dist(p,{x:prev.x+u*dx,z:prev.z+u*dz})<half)return bottom
      }
      prev=center
      const c=Math.cos(t.angle),s=Math.sin(t.angle)
      const u=(p.x-center.x)*c+(p.z-center.z)*s
      const v=(p.z-center.z)*c-(p.x-center.x)*s
      if(ends.length>1&&Math.abs(v)<half&&u>=-half&&u<=run)
        return lerp(bottom,t.floor,clamp((u-half)/(run-half)))
      const z=(p.z-t.z)*c-(p.x-t.x)*s
      if(t.exit&&Math.abs(u)<t.exit.width/2&&z< -t.d/2&&z>=-t.d/2-t.exit.run)
        return t.floor-t.exit.rise*(-z-t.d/2)/t.exit.run
      if(Math.abs(u)<=t.w/2&&z>=-t.d/2&&z<=t.d/2+t.apron&&foot>t.floor-2*unit)return t.floor
    }
  }
}

function gradeStations(m:Project,stations:Map<Item,Landing[]>){
  const {min,north,nx,nz}=boundsOf(m)
  for(const ends of stations.values())for(const t of ends){
    const c=Math.cos(t.angle),s=Math.sin(t.angle),r=Math.hypot(t.w,t.d+2*t.apron)*.5+2*STEP
    for(let j=Math.max(0,Math.floor((t.z-north-r)/STEP));j<=Math.min(nz,(t.z-north+r)/STEP);j++)
    for(let i=Math.max(0,Math.floor((t.x-min-r)/STEP));i<=Math.min(nx,(t.x-min+r)/STEP);i++){
      const x=min+i*STEP-t.x,z=north+j*STEP-t.z,k=j*(nx+1)+i
      const gap=Math.max(Math.abs(x*c+z*s)-t.w*.5,Math.abs(z*c-x*s-t.apron/2)-(t.d+t.apron)*.5)
      if(gap>2*STEP||m.heights[k]<=0)continue
      const target=clamp(m.heights[k],t.floor-1.45,t.floor-.44)
      // Let the rail bed own its approach. Only remove high ground along that edge.
      const level=z*c-x*s>t.d*.5+t.apron?Math.min(m.heights[k],target):target
      m.heights[k]=lerp(level,m.heights[k],clamp((gap-STEP)/STEP))
    }
  }
  // Sample the finished terrain along each passage, including spaces between
  // the lines. Set one common invert with enough cover below the lowest point.
  for(const ends of stations.values()){
    const {unit,headroom}=ends[0]
    let ceiling=Infinity,prev:Point|undefined
    for(const t of ends){
      const {center,point}=stairWell(t)
      ceiling=Math.min(ceiling,t.floor-1.85)
      if(prev){
        const n=Math.max(1,Math.ceil(dist(prev,center)/(STEP*.5)))
        for(let i=0;i<=n;i++)ceiling=Math.min(ceiling,
          height(m,lerp(prev.x,center.x,i/n),lerp(prev.z,center.z,i/n))-.5*unit)
      }
      if(t.hall){
        let run=1,rise=0
        for(let i=0;i<3;i++){
          const end=point(0,-t.d/2-run)
          rise=clamp(t.floor-height(m,end.x,end.z),0,3)
          run=Math.max(.6,rise*1.7)
        }
        if(rise>.08)t.exit={run,rise,steps:Math.ceil(rise/(.18*unit)),width:Math.min(t.w*.38,3.8*unit)}
      }
      prev=center
    }
    for(const t of ends)t.bottom=ceiling-headroom
  }
}
function interchange(b:Batch,ends:Landing[]){
  const steel=0x304656,roof=0x26818a,light=0xffefb5
  const {bottom,unit,headroom}=ends[0]
  const wall=.12*unit,guard=.98*unit
  let prev:Point|undefined
  let prevHalf=0
  for(const t of ends){
    const {w,d,angle:a,floor:y,apron}=t
    const {point,center,run,v,half}=stairWell(t)
    const block=(u:number,z:number,base:number,W:number,H:number,D:number,col:number)=>{
      const p=point(u,z)
      b.box(p.x,base,p.z,W,H,D,a,col)
    }
    const slab=(u0:number,u1:number,v0:number,v1:number)=>{
      if(u1<=u0||v1<=v0)return
      block((u0+u1)/2,(v0+v1)/2,y-1.6,u1-u0,1.6,v1-v0,0xdeddd4)
    }
    const left=-w/2,right=w/2,back=-d/2,front=d/2+apron
    if(ends.length>1){
      // Leave a real opening in both terrain and platform at every entrance.
      slab(left,-half,back,front);slab(run,right,back,front)
      slab(-half,run,back,v-half);slab(-half,run,v+half,front)
      const rise=y-bottom,n=Math.ceil(rise/(.18*unit))
      const flight=run-half
      for(let j=0;j<n;j++)
        block(half+(j+.5)*flight/n,v,bottom-.1,flight/n,(j+1)*rise/n+.1,2*half,0xadb5b8)
      for(const sign of [-1,1]){
        block(half+flight/2,v+sign*half,bottom,flight,rise,wall,0x9ca9ad)
        block(0,v+sign*half,bottom+headroom,2*half,rise-headroom,wall,0x9ca9ad)
        const n=Math.max(2,Math.ceil((run+half)/(1.65*unit)))
        for(let i=0;i<=n;i++)block(-half+i*(run+half)/n,v+sign*half,y,wall,guard,wall,steel)
        block(flight/2,v+sign*half,y+guard,run+half,wall,wall,0xf2bb46)
        block(flight/2,v+sign*half,y+guard*.48,run+half,wall*.6,wall*.6,steel)
      }
      block(-half,v,bottom,wall,rise+guard,2*half,steel)
      block(0,v,bottom-.25,2*half,.25,2*half,0xb7bdbe)
      block(run+.18*unit,v,y,.26*unit,.022,2*half,0xf2bb46)
      if(prev){
        const len=dist(prev,center),a=Math.atan2(center.z-prev.z,center.x-prev.x)
        const passage=len-prevHalf-half,span=Math.min(prevHalf,half)
        const x=prev.x+(prevHalf+passage/2)*Math.cos(a),z=prev.z+(prevHalf+passage/2)*Math.sin(a)
        if(passage>0){
          b.box(x,bottom-.25,z,passage,.25,2*span,a,0xb2b7bb)
          b.box(x,bottom+headroom,z,passage,wall,2*span+wall,a,steel)
          b.box(x,bottom+headroom-wall*.5,z,passage*.92,wall*.5,.18*unit,a,light)
          for(const sign of [-1,1]){
            const wx=x-sign*span*Math.sin(a),wz=z+sign*span*Math.cos(a)
            b.box(wx,bottom,wz,passage,headroom,wall,a,0xc0caca)
            b.box(wx,bottom+1.3*unit,wz,passage,.18*unit,wall+.02,a,roof)
          }
        }
      }
      prev=center;prevHalf=half
    }else slab(left,right,back,front)
    if(t.exit){
      const {steps,rise,width,run}=t.exit
      for(let j=0;j<steps;j++){
        const h=rise*(1-j/steps)
        block(0,back-run*(j+.5)/steps,y-rise-.2,width,h+.2,run/steps,0xbac2c1)
        for(const sign of [-1,1]){
          const x=sign*(width/2-.06)
          if(j===0||j===steps-1||j%4===0)block(x,back-run*(j+.5)/steps,y-rise+h,wall,guard,wall,steel)
          block(x,back-run*(j+.5)/steps,y-rise+h+guard,wall,wall,run/steps+.03,steel)
        }
      }
    }
    if(t.hall)building(b,{...t,h:Math.max(t.h,2.1+2.35*unit)},y-1.04,undefined,apron)
    else{
      block(0,front-.3,y,w,.03,.19,0xffcb49)
      const roofY=y+Math.max(3.8,2.65*unit)
      block(0,apron/2,roofY,w*.96,.24,d+apron,roof)
      const count=Math.max(2,Math.ceil(w/8))
      for(let j=0;j<=count;j++){
        const x=w*.9*(j/count-.5)
        block(x,back+.4,y,.24,roofY-y,.24,steel)
        block(x,apron/2,roofY-.27,.16,.27,d+apron-.25,steel)
      }
      for(const sign of [-1,1]){
        block(0,apron/2+sign*(d+apron)*.49,roofY-.12,w*.96,.14,.12,steel)
        block(0,apron/2+sign*(d+apron)*.37,roofY-.09,w*.9,.09,.13,light)
      }
    }
  }
}
function parkingLot(b: Batch, m: Project, o: Item, lip?: Lip) {
  const { w, d } = o
  const unit = 1000 / m.settings.size
  const cs = Math.cos(o.angle), sn = Math.sin(o.angle)
  const point = (u: number, v: number, lift: number): V => {
    const { x, z } = parkingPoint(o, u, v)
    return [x, parkingHeight(m,o,lip,u,v)+lift-.085, z]
  }
  const asphalt = 0x596165, paint = 0xf3ebd7
  const strip = (u: number, v: number, width: number, depth: number, lift: number, col: number, base?: number) => {
    const nx = Math.ceil(width / 1.8), nz = Math.ceil(depth / 1.8)
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = u - width / 2 + i * width / nx, end = x + width / nx
      const z = v - depth / 2 + j * depth / nz, last = z + depth / nz
      b.quad(point(x, z, lift), point(x, last, lift), point(end, last, lift), point(end, z, lift), col)
      if (base === undefined) continue
      const wall = (u0: number, v0: number, u1: number, v1: number) =>
        b.quad(point(u1, v1, base), point(u0, v0, base), point(u0, v0, lift), point(u1, v1, lift), 0x9c9b91)
      if (i === 0) wall(x, last, x, z)
      if (i === nx - 1) wall(end, z, end, last)
      if (j === 0) wall(x, z, end, z)
      if (j === nz - 1) wall(end, last, x, last)
    }
  }
  strip(0, 0, w, d, .085, asphalt)
  for (const { left, right, edge, face, depth, count } of parkingStallRows(o, unit)) {
    strip((left + right) / 2, edge, right - left, .13 * unit, .115, paint)
    for (let i = 0; i <= count; i++) {
      const x = lerp(left, right, i / count)
      strip(x, edge - face * depth / 2, .13 * unit, depth, .115, paint)
    }
  }
  const curbWidth = Math.min(.25 * unit, w / 12, d / 12)
  const border = 0xb9b8ac
  const half = lip ? parkingMouthHalf(o, unit) : 0
  for (const side of [-1, 1]) {
    strip(side * (w - curbWidth) / 2, 0, curbWidth, d, .19, border, .02)
    const width = w / 2 - half - curbWidth
    strip(side * (half + width / 2), (d - curbWidth) / 2, width, curbWidth, .19, border, .02)
  }
  strip(0, -(d - curbWidth) / 2, w - 2 * curbWidth, curbWidth, .19, border, .02)
  const [sx, sy, sz] = point(-w * .44, d * .43, .08)
  b.box(sx, sy, sz, .23, 2.8, .23, o.angle, 0x555c60)
  b.box(sx, sy + 2.06, sz, 1.76, 1.59, .24, o.angle, 0x2269ae)
  const mark = (u: number, y: number, W: number, H: number) =>
    b.box(sx + cs * u - sn * .135, sy + y, sz + sn * u + cs * .135, W, H, .06, o.angle, paint)
  mark(-.33, 2.32, .19, 1.08)
  mark(.02, 3.22, .61, .18)
  mark(.02, 2.75, .61, .17)
  mark(.28, 2.75, .18, .64)

  if (!lip) return
  parkingApron(b,m,o,lip)
}
function parkingApron(b:Batch,m:Project,o:Item,lip:Lip){
  // The roadside paving, cycle lane and curb already span the entrance.
  // Form the private apron from the outer edge to the lot's open throat.
  const rows = parkingRamp(m, o, lip).map(row => row.map(({ x, y, z }): V => [x, y, z]))
  for (let i = 1; i < rows.length; i++) {
    const [a, c] = rows[i - 1], [e, f] = rows[i]
    b.quad(a, c, f, e, 0xb2afa3)
    for (const [p,q] of [[a,e],[c,f]]) {
      const base=([x,y,z]:V):V=>[x,Math.min(y,height(m,x,z)-.06),z]
      b.quad(p,q,base(q),base(p),0x9c988e)
    }
  }
}

// Shared stationing with the access graph. The shelter remains level,
// while the full-width waiting area meets the sloped sidewalk exactly.
function stopApron(b:Batch,m:Project,o:Item,lip:Lip) {
  const c=Math.cos(o.angle),s=Math.sin(o.angle),n=Math.max(2,Math.ceil(o.w/1.5))
  const row=(i:number):[V,V]=>{
    const u=o.w*(i/n-.5),x=o.x+c*u-s*o.d/2,z=o.z+s*u+c*o.d/2
    const q=mouthPoint(lip,0,-lip.side*u,0)
    return [[x,lip.y,z],q]
  }
  const base=([x,y,z]:V):V=>[x,Math.min(y-.1,height(m,x,z)-.1),z]
  for(let i=1;i<=n;i++){
    const [a,c]=row(i-1),[d,e]=row(i)
    b.quad(a,c,e,d,0xcac8bd)
    if(i===1)b.quad(a,c,base(c),base(a),0x99978e)
    if(i===n)b.quad(d,e,base(e),base(d),0x99978e)
  }
}

function building(b: Batch, t: Item, y: number, entry?: Entrance, apron = 0, unit=1) {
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
  if (kind === 'lamp' || kind === 'bench' || kind === 'signpost') {
    // Props originally used fixed measurements for the hardware. Scale the
    // complete assembly around its ground pivot, including the small details.
    const sx=w/(kind==='bench'?3:kind==='signpost'?2:1),sz=d,sy=h/(kind==='lamp'?7.2:kind==='signpost'?3:1.24)
    const part=(x:number,y:number,z:number,X:number,Y:number,Z:number,col:number)=>
      block(x*sx,y*sy,z*sz,X*sx,Y*sy,Z*sz,col)
    if(kind==='lamp'){
      part(0,0,0,.24,7,.24,0x40505a)
      part(0,7,1,.28,.2,2.2,0x40505a)
      part(0,6.77,2,.8,.25,1.3,0xffdc92)
    }else if(kind==='bench'){
      for(const u of [-1.05,1.05])part(u,0,0,.2,.54,.7,0x34424b)
      for(let i=-1;i<=1;i++)part(0,.53,i*.32,3,.12,.28,0xae7850)
      part(0,.76,-.48,3,.48,.12,0x956246)
    }else{
      part(0,0,0,.15,3,.15,0x68707a)
      part(0,1.5,0,1,.45,.16,0xedece7)
      part(0,1.65,.1,.89,.4,.05,0x226a88)
      part(0,2.16,.14,.58,.07,.07,0xf4f3e8)
    }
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
  if (kind === 'fuel' || kind === 'konbini') {
    // Local front is +Z. All details remain part of the same selectable lot.
    block(0, -3, 0, w, 3.54, d, 0x939995, 0x646e77)
    const paint = 0xf6efda,
      glass = 0x456479,
      white = 0xeeeade
    for (const dir of [-1, 1]) block(dir * (w * 0.5 - 0.2), 0.54, 0, 0.4, 0.18, d, 0xd1d2c8)
    block(0, 0.54, -d * 0.5 + 0.2, w, 0.18, 0.4, 0xd1d2c8)
    const stalls = (cx: number, cz: number, width: number, depth: number, dir: number,count=Math.max(1, Math.floor(width / 3.2))) => {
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
    if (kind === 'fuel') {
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
      for(const row of shopRows(t,unit))stalls(row.center,row.v,row.width,row.depth,-1,row.count)
    }
    return
  }

  if (kind === 'station') {
    // Local +Z faces the track. Keep the platform edge free along its full length.
    const steel=0x304656, trim=0x167b85, glass=0x61929d
    const lip=d*.5+apron
    const canopy=d+apron-.5
    block(0,1.04,lip-.62,w,.025,.42,0xffc241)
    block(0,1.04,lip-1.08,w,.02,.15,0xfdf6e5)
    const bays=Math.max(2,Math.round(w/7))
    for(let i=0;i<=bays;i++) {
      const u=w*.85*(i/bays-.5)
        if(Math.abs(u)>1.65)block(u,1.04,-d*.085,.32,h-1.04,.32,steel)
        block(u,h-.4,apron/2,.24,.4,canopy-.3,steel)
      block(u,h-.48,d*.2,.2,.08,d*.22,0xffedb5)
      if(i>0 && i<bays && (u< -1.3||u>8.5)) block(u,1.04,d*.2,.04,.016,d*.5,0xa0aaa8)
    }
      block(0,h,apron/2,w*.96,.25,canopy,steel,0x82959c)
    for(const side of [-1,1]) {
        block(0,h-.05,apron/2+side*canopy*.5,w*.96,.36,.15,trim)
        block(0,h+.25,apron/2+side*canopy*.28,w*.92,.065,canopy*.25,0x385265)
      for(let j=0;j<bays;j++)
          block(w*.92*(j/bays-.5),h+.315,apron/2+side*canopy*.28,.08,.04,canopy*.25,0xb5c6cb)
    }
    block(-w*.24,1.04,-d*.19,w*.34,h-1.12,d*.39,0xdedbcf)
    for(let j=0;j<4;j++) {
      const u=w*(-.36+j*.08)
      block(u,1.32,.08,w*.073,(h-1.5)*.62,.16,glass)
      block(u,h-.94,.09,w*.075,.46,.18,steel)
    }
    for (const x of [.09,.32]) {
      block(w*x,1.04,-d*.18,w*.13,.5,1.1,steel)
      for(let j=0;j<3;j++) block(w*x,1.55,-d*.18+j*.32,w*.15,.12,.27,0xb1794d)
      block(w*x,1.6,-d*.19,w*.15,.8,.15,0xb1794d)
    }
    for(const side of [-1,1]) {
      const u=side*w*.32
      block(u,h-1.7,d*.22,w*.18,1.12,.22,0x142e46)
      for(const s of [-1,1]) block(u+s*w*.055,h-.6,d*.22,.08,.6,.08,steel)
      block(u,h-1.34,d*.22+.12,w*.13,.22,.05,0xffc870)
    }
    return
  }
  if (kind === 'stop') {
    block(0, -1, apron/2, w, 2, d+apron, 0xcac8bd)
    if(t.taxi){
      for(const sign of [-1,1]){
        block(w*.36*sign,1,0,.2,3.2,.2,0x2d3f4a)
        block(w*.36*sign,3.5,0,2,.82,.16,0xffcb37)
        for(let i=0;i<4;i++)block(w*.36*sign-.75+i*.5,3.54,.09,.25,.24,.05,0x292f33)
      }
      block(0,1.01,d*.41,w*.92,.035,.23,0xffcb37)
      return
    }
    block(0, 1, -d * 0.38, w * 0.9, h * 0.75, 0.6, 0x679394)
    for (const dir of [-1, 1]) block(w * 0.4 * dir, 1, d * 0.33, 0.5, h * 0.75, 0.5, 0x495867)
    block(0, h * 0.75 + 1, 0, w, 1, d, 0xe39c4f)
  } else if (kind === 'plaza') {
    block(0, -3, 0, w, 3+h, d, 0xc7c1af, 0xe3dece)
    block(0, h, 0, w * 0.85, 0.12*h, d * 0.85, 0xc7c1ae)
    for (const dir of [-1, 1])
      for (const side of [-1, 1]) block(w * 0.34 * dir, h, d * 0.34 * side, w * 0.14, 0.8*h, 1.3*h, 0x92755c)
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
    const floorH = (h - 0.2) / floors
    const wood = style === 'japan' || style === 'alpine'
    const tower = kind === 'tower'
    const fascia = wood ? 0x694e40 : style === 'brick' ? 0xbda993 : 0xe9e6da
    // Recessed plinth, rainscreen and coping. Use small reveals instead of
    // overlapping coplanar faces at the floor lines.
    block(0, -4, 0, w + 0.3, 4.12, d + 0.3, 0x96948a, 0xc0baae)
    block(0, 0.1, 0, w + 0.16, 0.16, d + 0.16, 0x88877e)
    block(0, 0.22, 0, w, Math.max(0.15, h - 0.22), d, col)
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
          const base = 0.21 + floorH * f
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
function pathRailings(b:Batch,r:Route,track:Section[]){
  if(!r.railings||r.railings==='none'||track.length<2)return
  const metal=0x46525b
  for(const side of [-1,1]){
    if(r.railings!=='both'&&r.railings!==(side<0?'left':'right'))continue
    const u=side*(r.w/2-.09)
    const point=(p:Node3,h:number,offset:number):V=>{
      const v=shift(p,u+offset)
      return [v.x,v.y+h,v.z]
    }
    const length=track.at(-1)!.length
    const posts=Math.max(1,Math.ceil(length/2.2))
    for(let i=0;i<=posts;i++){
      const p=shift(atDistance(track,length*i/posts),u)
      b.box(p.x,p.y-.04,p.z,.087,1.12,.087,p.angle,metal)
    }
    for(let i=1;i<track.length;i++){
      const a=track[i-1],z=track[i]
      for(const h of [.55,1.08]){
        const face=(p:Node3)=>[point(p,h,-.04),point(p,h,.04),point(p,h-.08,.04),point(p,h-.08,-.04)]
        const start=face(a),end=face(z)
        for(let j=0;j<4;j++){
          const k=(j+1)%4
          b.quad(start[j],start[k],end[k],end[j],metal)
        }
      }
    }
  }
}
function cycleSurface(b: Batch, m: Project, r: Route, track: Section[]) {
  const w = r.w / 2
  const base = (v: V): V => [v[0], Math.min(v[1] - .12, Math.max(-.25, height(m, v[0], v[2]) - .18)), v[2]]
  const section = (p: Section, offset: number): V => {
    const { x, y, z } = pathEdge(p, offset)
    return [x, y, z]
  }
  const deck = (quad: [V, V, V, V], dash: boolean) => {
    // Clip the paint to each existing deck triangle. A separately
    // triangulated stripe can disappear into a banked, twisted quad.
    for (const indices of [[0, 1, 2], [2, 3, 0]]) {
      const face = indices.map(i => ({ p: quad[i], u: i === 1 || i === 2 ? 1 : -1 }))
      const up = (face[1].p[2] - face[0].p[2]) * (face[2].p[0] - face[0].p[0]) -
        (face[1].p[0] - face[0].p[0]) * (face[2].p[2] - face[0].p[2])
      if (Math.abs(up) < 1e-8) continue
      if (up < 0) face.reverse()
      b.tri(face[0].p, face[1].p, face[2].p, 0xaf5042)
      const mark = (lo: number, hi: number, color: number) => {
        let poly = face
        for (const [cut, direction] of [[lo, 1], [hi, -1]]) {
          const clipped: typeof face = []
          for (const [i, a] of poly.entries()) {
            const c = poly[(i + 1) % poly.length]
            const x = (a.u - cut) * direction, y = (c.u - cut) * direction
            if (x >= 0) clipped.push(a)
            if (x * y < 0) {
              const t = x / (x - y)
              clipped.push({ u: cut, p: [lerp(a.p[0], c.p[0], t), lerp(a.p[1], c.p[1], t), lerp(a.p[2], c.p[2], t)] })
            }
          }
          poly = clipped
        }
        const raised = ({ p }: typeof face[number]): V => [p[0], p[1] + .035, p[2]]
        for (let i = 2; i < poly.length; i++) b.tri(raised(poly[0]), raised(poly[i - 1]), raised(poly[i]), color)
      }
      mark(-.92, -.85, 0xf5ebd7)
      mark(.85, .92, 0xf5ebd7)
      if (dash) {
        const half = Math.min(.25, .075 / w)
        mark(-half, half, 0xffefcf)
      }
    }
  }
  for (let i = 1; i < track.length; i++) {
    const a = track[i - 1], c = track[i]
    const leftA = section(a, -w), rightA = section(a, w)
    const leftC = section(c, -w), rightC = section(c, w)
    deck([leftA, rightA, rightC, leftC], i % 3 !== 0)
    b.quad(leftA, leftC, base(leftC), base(leftA), 0x858780)
    b.quad(rightC, rightA, base(rightA), base(rightC), 0x858780)
  }
  for (const [p, first] of [[track[0], true], [track.at(-1)!, false]] as const) {
    const lip = p.lip
    if (!lip) {
      const left = section(p, first ? w : -w), right = section(p, first ? -w : w)
      b.quad(left, right, base(right), base(left), 0x858780)
      continue
    }
    // Run over the sidewalk to the cycle lane, or as far as the asphalt
    // on a road with no cycle lane or a rounded terminus.
    const lane = lip.cap ? undefined : bands(lip.road, lip.side).find(v => v.kind === 'bike')
    const curb = lip.width - (lip.cap ? lip.road.w * .5 : asphaltEdge(lip.road, lip.side))
    const depth = lane ? lip.width - lane.offset - 1.5 : curb + .35
    const rows = [...new Set([0, ...[.2, curb - .7, curb, depth].map(d => clamp(d, 0, depth))])].sort((a, c) => a - c)
    const pt = (d: number, u: number): V => {
      const width = w * (p.widthFactor ?? 1) + Math.min(1, d * .33)
      if (!d) return section(p, (first ? -lip.side : lip.side) * u * w)
      if (!lip.cap) return mouthPoint(lip, d, u * width, .04)
      return [lip.x + Math.sin(lip.angle) * d + Math.cos(lip.angle) * u * width,
        lip.y - .18 * clamp((d - curb + .7) / .7) + .04,
        lip.z - Math.cos(lip.angle) * d + Math.sin(lip.angle) * u * width]
    }
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], c = rows[i]
      deck([pt(a, -1), pt(a, 1), pt(c, 1), pt(c, -1)], false)
    }
  }
}

function pathSurface(b: Batch, m: Project, r: Route, track: Section[]) {
  if (r.kind === 'bike') return cycleSurface(b, m, r, track)
  const w = r.w / 2
  for (let i = 1; i < track.length; i++) {
    const a = track[i - 1],
      c = track[i]
    const edge = (t: number, u: number, y: number): V => {
      const start = pathEdge(a, u), end = pathEdge(c, u)
      return [lerp(start.x, end.x, t), y + lerp(start.y - a.y, end.y - c.y, t), lerp(start.z, end.z, t)]
    }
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
      strip(-w, w, 0, r.trail?(r.trail==='dirt'?0xba9465:0xb39c77):c.steps ? 0xe5dac1 : 0xd9c8a9)
      for (const dir of [-1, 1]) {
        const u = w * dir
        const foot = (v: number, y: number) => {
          const [x, top, z] = edge(v, u, y)
          const bottom = Math.min(top - .12, Math.max(-.25, height(m, x, z) - .18))
          return y + bottom - top
        }
        b.quad(edge(s, u, y0), edge(t, u, y1), edge(t, u, foot(t, y1)), edge(s, u, foot(s, y0)), 0x858780)
      }
      if(r.trail==='dirt')for(const dir of [-1,1])strip(dir*w*.43,dir*w*.69,.012,0x99774f)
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
    }
  }
}

function mouthPoint(lip:Lip,depth:number,u:number,lift:number):V {
  const c=Math.cos(lip.angle),s=Math.sin(lip.angle)
  const curb=lip.width-asphaltEdge(lip.road,lip.side)
  return [lip.x+s*depth*lip.side+c*u,lip.y+lip.slope*u-.18*clamp((depth-curb+.7)/.7)+lift,
          lip.z-c*depth*lip.side+s*u]
}

// Continue the apron over the walk and fan it out over the sloped curb.
// The cycle surface and its markings have priority over the driveway.
function driveway(b:Batch,lip:Lip,half:number){
  const curb=lip.width-asphaltEdge(lip.road,lip.side)
  const mouth=(depth:number,u:number,lift:number):V=>mouthPoint(lip,depth,lip.side*u,lift)
  const strip=(a:number,c:number,from:number,to:number,color:number,lift:number)=>{
    b.quad(mouth(a,-from,lift),mouth(a,from,lift),mouth(c,to,lift),mouth(c,-to,lift),color)
  }
  const foot=bands(lip.road,lip.side).find(row=>row.kind==='foot')
  if(foot){
    strip(0,3,half,half+.32,0xb2afa3,.035)
    for(const dir of [-1,1]){
      const u=dir*half,v=dir*(half+.32)
      b.quad(mouth(0,u-.06,.045),mouth(0,u+.06,.045),mouth(3,v+.06,.045),mouth(3,v-.06,.045),0xe6e1d3)
    }
  }
  strip(curb-.7,curb,half+.32,half+.85,0x95948c,.035)
  strip(curb,curb+.28,half+.85,half+.9,0x727674,.025)
}

function sidePaths(b: Batch, r: Route, t: Track, joints: Junction[], tracks: Map<Route, Track>) {
  const crossings = crossingBands(r, joints)
  for (const side of [-1, 1]) {
    for (const { kind, offset } of bands(r, side)) {
      for (let i = 1; i < t.length; i++) {
        const a = t[i - 1],
          c = t[i]
        if (joints.some((j) => sideGap(tracks, j, r, a, c, side))) continue
        const curb = (p: Node3) => crossingCurb(crossings, p.length)
        const flush=curb(a)===0&&curb(c)===0
        const pt = (p: typeof a, u: number, y: number): V => [
          p.x - side * (offset + u) * Math.sin(p.angle),
          p.y + (y > 0 ? sidewalkLift(r, crossings, p.length, y) : y),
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
        if(flush)continue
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
        if (!carriesBridge(r, a, c)) band(3, 0.18, 3, -1.7, 0x93918a)
        band(2.82, 0.2, 3, 0.2, 0xf8ebd3)
        if (kind === 'bike' && i % 3) band(1.43, 0.22, 1.57, 0.22, 0xffedde)
      }
    }
  }
}

function inSection(r:Route,d:number,length:number){
  const u=d*100/(length||1), a=r.lightFrom??0,b=r.lightTo??100
  return u>=Math.min(a,b)&&u<=Math.max(a,b)
}
function lightPost(b:Batch,r:Route,p:Node3,lights:Fixture[]){
  b.box(p.x,p.y-.22,p.z,.19,7.22,.19,p.angle,0x485760)
  const head=shift(p,-1.23),tip=shift(p,-2.16)
  b.box(head.x,p.y+6.85,head.z,.4,.19,2.62,p.angle,0x455362)
  b.box(tip.x,p.y+6.65,tip.z,.56,.2,1.1,p.angle,0xffde9a)
  lights.push({x:tip.x,y:p.y+6.58,z:tip.z,angle:p.angle+Math.PI,id:r.id??'',layer:'road'})
}
function signal(b:Batch,p:Node3,dir:number){
  b.box(p.x,p.y-.22,p.z,.16,3.8,.16,p.angle,0x444c54)
  b.box(p.x,p.y+2.42,p.z,.34,1.23,.49,p.angle,0x262b30)
  const x=p.x+dir*.187*Math.cos(p.angle),z=p.z+dir*.187*Math.sin(p.angle)
  for(const [i,tint] of [0x205245,0x765523,0xff4025].entries())
    b.box(x,p.y+2.52+i*.375,z,.07,.29,.29,p.angle,tint)
}
function roundEnds(m:Project,b:Batch,r:Route,t:Track,joints:Junction[],switches:RailJoin[],all:Map<Route,Track>,cycleCaps:CycleCap[]){
  const rail=r.kind==='rail'
  if(dist(t[0],t.at(-1)!)<.1)return
  for(const dir of [-1,1]){
    const p=dir<0?t[0]:t.at(-1)!
    if([...all].some(([bore,line])=>bore.kind==='tunnel'&&(bore.interior??'road')===r.kind&&[line[0],line.at(-1)!].some(q=>dist(p,q)<.1)))continue
    if(isBridge(r,p)||switches.some(s=>Math.abs(s.at-p.length)<.5)||
      joints.some(j=>j.links.some(l=>l.route===r&&Math.abs(l.at-p.length)<j.radius)))continue
    if(rail)for(let lane=0;lane<railCount(r);lane++){
      const end=railLane(r,p,lane)
      const scale=m.settings.size/1000
      const dims=railDimensions(r,scale)
      const unit=dims.carWidth/3
      const block=(d:number,u:number,y:number,w:number,h:number,depth:number,color:number)=>{
        const q=shift(end,u*unit)
        b.box(q.x+dir*d*Math.cos(p.angle)/scale,p.y+y/scale,q.z+dir*d*Math.sin(p.angle)/scale,w/scale,h/scale,depth*unit,p.angle,color)
      }
      for(const side of [-1,1]){
        const u=side*dims.offset/unit
        block(.68,u,0,1.9,.26,.4,0x353c42)
        block(.48,u,.25,.36,1.22,.38,0x3c4650)
        block(.18,u,1.02,.37,.45,.5,0x20262b)
      }
      block(.48,0,1,.34,.62,2.82,0xc34036)
      for(const u of [-1.15,0,1.15])block(.48,u,1,.36,.63,.36,0xf5ebcf)
    }
    const radius=r.w*.5, outer=(side:number)=>edgeWidth(r,side)+.7
    const firstLane=bands(r,-dir).find(lane=>lane.kind==='bike')
    const lastLane=bands(r,dir).find(lane=>lane.kind==='bike')
    const cycleRuns=cycleCaps.filter(cap=>cap.direction===dir).flatMap(({position})=>{
      const first=firstLane&&(!lastLane||position<=.5)
      const lane=first?firstLane:lastLane
      return lane?[{from:first?0:position,to:first?position:1,offset:lane.offset}]:[]
    })
    const runEdges=cycleRuns.flatMap(run=>[run.from,run.to])
    const outset=(u:number)=>lerp(outer(-dir),outer(dir),u)
    const vertex=(i:number,u:number,h:number):V=>{
      const a=p.angle+(i/roadCapSegments-.5)*Math.PI+(dir<0?Math.PI:0)
      const x=p.x+u*Math.cos(a),z=p.z+u*Math.sin(a)
      return [x,Number.isFinite(h)?p.y+h:Math.min(p.y-.3,height(m,x,z)-.1),z]
    }
    for(let i=0;i<roadCapSegments;i++){
      const start=i/roadCapSegments,end=(i+1)/roadCapSegments
      const left=outset(start),right=outset(end)
      const a=vertex(i,radius,0),c=vertex(i+1,radius,0)
      const q=vertex(i,radius+.7,.18),u=vertex(i+1,radius+.7,.18)
      const e=vertex(i,left,.18),f=vertex(i+1,right,.18)
      b.tri([p.x,p.y,p.z],c,a,rail?0x858585:0x525b60)
      b.quad(a,c,u,q,0xb9b8ac)
      if(left>radius+.701||right>radius+.701){
        // Split the existing sidewalk surface at the bike band instead of
        // covering it with a coplanar strip. Stay on the same cap chords as the path landing.
        const cuts=[...new Set([start,...runEdges.filter(edge=>edge>start&&edge<end),end])].sort((a,b)=>a-b)
        const point=(at:number,width:number):V=>{
          const mix=(at-start)/(end-start)
          const innerX=lerp(q[0],u[0],mix),innerZ=lerp(q[2],u[2],mix)
          const across=clamp((width-radius-.7)/(outset(at)-radius-.7||1))
          return [lerp(innerX,lerp(e[0],f[0],mix),across),p.y+.18,lerp(innerZ,lerp(e[2],f[2],mix),across)]
        }
        for(let j=1;j<cuts.length;j++){
          const lo=cuts[j-1],hi=cuts[j],mid=(lo+hi)/2
          const run=cycleRuns.find(run=>mid>=run.from&&mid<=run.to)
          const band=(inner:number,outer:number,col:number)=>{
            if(Math.min(outer,outset(mid))>Math.max(inner,radius+.7))
              b.quad(point(lo,inner),point(hi,inner),point(hi,outer),point(lo,outer),col)
          }
          if(run){
            band(radius+.7,run.offset,0xc9c5b7)
            band(run.offset,run.offset+3,0xa55547)
            band(run.offset+3,Infinity,0xc9c5b7)
          }else band(radius+.7,Infinity,0xc9c5b7)
        }
      }
      b.quad(e,f,vertex(i+1,right,NaN),vertex(i,left,NaN),0x93918a)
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
  switches: RailJoin[] = [],
  parkingMouths: ParkingMouth[] = [],
  cycleCaps: CycleCap[] = [],
) {
  const { w, kind } = r,
    rail = kind === 'rail',
    pier = kind === 'pier',
    tunnel = kind === 'tunnel'
  const scale = m.settings.size / 1000
  const local = joints.filter((j) => j.links.some((l) => l.route === r))
  const approaches=streetApproaches(m,r,t,local)
  const zebras=approaches.filter(a=>a.zebra)
  // Never remove the deck of a short continuation unless both rims exist.
  const elbows=new Set(local.filter(j=>j.continuation&&r.kind==='road'&&streetRims(all,j).length===2))
  const trackProfile=rail||(tunnel&&r.interior==='rail')?railDimensions(r,scale):undefined
  const crossings=rail?railCrossings(r,local):[]
  const levelCrossings = local.flatMap(node => {
    const link = node.kind === 'crossing' && node.links.find(l => l.route === r)
    return link ? [{ node, ...crossingSpan(node, link) }] : []
  })
  const crossingRoads = rail ? levelCrossings.map(crossing => ({ ...crossing,
    strips: crossing.node.links.flatMap(link => {
      const { route } = link
      if (route.kind !== 'road') return []
      const road = all.get(route)!, range = crossingSpan(crossing.node, link)
      return road.flatMap((p, i) => i && p.length > range.from && road[i - 1].length < range.to ?
        [deckStrip(road[i - 1], p, asphaltEdge(route, -1) + .7, asphaltEdge(route, 1) + .7)] : [])
    }),
  })) : []
  const nearbyPiers = pier ? [] : [...all].filter(([route]) => route.kind === 'pier')
  const bridgeGaps = new Map<number, number>()
  const openings=tunnel&&r.openCuts?daylightRuns(t.at(-1)!.length):[]
  const portal = arch(w, 1.18),
    lining = arch(w),
    outer = arch(w, 0.54)
  let post = 0
  for (let i = 1; i < t.length; i++) {
    const a = t[i - 1],
      c = t[i],
      bridge = carriesBridge(r, a, c)
    const middle = (a.length + c.length) * .5
    const crossing = levelCrossings.some(({ from, to }) => middle > from && middle < to)
    const joint = local.find(
      (j) => j.kind !== 'crossing' && Math.abs(j.links.find((l) => l.route === r)!.at - middle) < j.radius,
    )
    // Both arms of an elbow are replaced by one continuous strip below.
    if(joint&&elbows.has(joint)){
      if (bridge) bridgeGaps.set(i, 3)
      continue
    }
    const v = (p: Node3, u: number, h: number): V => [
      p.x - Math.sin(p.angle) * u,
      p.y + h,
      p.z + Math.cos(p.angle) * u,
    ]
    const strip = (u: number, z: number, h: number, k: number, col: Paint) =>
      u <= z
        ? b.quad(v(a, u, h), v(a, z, k), v(c, z, k), v(c, u, h), col)
        : b.quad(v(a, z, k), v(a, u, h), v(c, u, h), v(c, z, k), col)
    const pierSteps=pier&&!r.harbor&&Math.abs(c.y-a.y)>.24*(c.length-a.length)
    if(pierSteps){
      const n=Math.max(1,Math.ceil(Math.abs(c.y-a.y)/.18))
      const corner=(u:number,z:number,y:number):V=>{
        const q=atDistance(t,lerp(a.length,c.length,u))
        const x=shift(q,z)
        return [x.x,y,x.z]
      }
      for(let j=0;j<n;j++){
        const s=j/n,e=(j+1)/n,y0=lerp(a.y,c.y,s),y1=lerp(a.y,c.y,e)
        const y=Math.max(y0,y1),f=y0>y1?e:s
        b.quad(corner(s,-w/2,y),corner(s,w/2,y),corner(e,w/2,y),corner(e,-w/2,y),0xbb9569)
        b.quad(corner(f,-w/2,y0),corner(f,w/2,y0),corner(f,w/2,y1),corner(f,-w/2,y1),0x926946)
      }
    }else if (rail || pier) {
      const bed = (p: Node3) => rail ? -.018 * (1 - crossingCurb(crossings, p.length)) : 0
      strip(-w / 2, w / 2, bed(a), bed(c), rail ? 0x858585 : r.harbor==='breakwater'?0x777e85:r.harbor==='quay'?0xc5c5b9:0xc09465)
      if (crossing && rail) {
        const ballast = deckStrip(a, c, w / 2, w / 2)
        for (const { from, to, node, strips } of crossingRoads) {
          if (middle <= from || middle >= to) continue
          for (const road of strips) {
            const overlap = clipDeck(ballast, road)
            const vertex = ({ x, z }: Point): V => [x, node.y + .016, z]
            for (let k = 1; k < overlap.length - 1; k++) {
              const p = overlap[0], q = overlap[k], s = overlap[k + 1]
              if (Math.abs((q.x - p.x) * (s.z - p.z) - (q.z - p.z) * (s.x - p.x)) > 1e-8)
                b.tri(vertex(p), vertex(s), vertex(q), 0x656e70)
            }
          }
        }
      }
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
      const gap = crossing || (joint && sideGap(all, joint, r, a, c, side))
      const shoulder = side * asphaltEdge(r, side)
      if (crossing && !rail) strip(shoulder, shoulder + side * .7, 0, .008, 0x555d61)
      if ((!gap && !bridge) || pier) strip(shoulder, shoulder, 0, pier ? -.32 : -1.7, 0x949591)
      if (!gap && !rail && !pier) strip(shoulder, shoulder + side * .7, 0, .18, 0xb9b8ac)
      if ((!gap || crossing) && hasParking(r, side)) {
        strip(u, shoulder, 0, 0, 0x595f62)
      }
      if (bridge && gap) bridgeGaps.set(i, (bridgeGaps.get(i) ?? 0) | (side < 0 ? 1 : 2))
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
    if (trackProfile) {
      const lines=railCount(r)
      const {head,offset,tieLength,tieSpacing,tieWidth}=trackProfile
      const h0=railHeadHeight(crossings,a.length,scale),h1=railHeadHeight(crossings,c.length,scale)
      for (let j = 0; j < lines; j++) {
        if (!crossing) {
          // Sleepers are embedded in ballast. Only emit their exposed face, following the grade.
          for(let n=Math.ceil((a.length+tieSpacing/2)/tieSpacing);(n-.5)*tieSpacing<c.length;n++){
            const d=(n-.5)*tieSpacing
            const s=railLane(r,atDistance(t,d-tieWidth*.5),j,switches)
            const e=railLane(r,atDistance(t,d+tieWidth*.5),j,switches)
            const l=tieLength/2,h=(tunnel?.018:0)+.034/scale
            b.quad(v(s,-l,h),v(s,l,h),v(e,l,h),v(e,-l,h),0x65594e)
          }
        }
        const start = railLane(r, a, j, switches), end = railLane(r, c, j, switches)
        for (const dir of [-1, 1]) {
          const x=dir*offset,u=x-head/2,k=x+head/2
          if(crossing){
            b.quad(v(start,u-head,.023),v(start,k+head,.023),v(end,k+head,.023),v(end,u-head,.023),0x212b32)
          }
          b.quad(v(start,u,h0),v(start,k,h0),v(end,k,h1),v(end,u,h1),tunnel||crossing?0xa6b1b8:0x39454a)
          for (const d of [u, k])
            b.quad(v(start,d,h0),v(start,d,0),v(end,d,0),v(end,d,h1),0x4c5355)
        }
      }
    } else if(pier) {
      if(!pierSteps)b.box(a.x,a.y-.06,a.z,.15,.07,w*.94,a.angle,r.harbor==='breakwater'?0x777c81:r.harbor==='quay'?0xaaa99c:0xa07952)
      if(r.harbor && i%3===1)for(const dir of [-1,1]){
        const v=shift(a,w*.4*dir)
        b.box(v.x,a.y+.15,v.z,.38,.7,.38,a.angle,0x26373e)
        b.box(v.x,a.y+.85,v.z,.56,.14,.56,a.angle,0xf5c15b)
      }
    }
    else if (!joint && !crossing && !tunnel && r.line !== 'off') {
      const { count, divider } = lanePlan(r)
      for (let n = 1; n < count; n++) {
        const ofs = w * (n / count - 0.5)
        const middle = n === divider,
          solid = middle && (r.line === 'solid' || r.line === 'double')
        // Clip dashes at exact distances, independent of how the curve was sampled.
        const dash = 10 * Math.floor((a.length + 5) / 10)
        let from = solid ? a.length : Math.max(a.length, dash)
        let to = solid ? c.length : Math.min(c.length, dash + 5)
        // The crossing starts at the split between the junction and the arm.
        // Keep a clear margin even for double lines and textured crossings.
        for(const {d,dir} of zebras){
          if(to<=d-1.6||from>=d+1.6)continue
          if(dir>0)from=d+1.6
          else to=d-1.6
        }
        if (to <= from) continue
        const stripe = (d: number, x: number): V => {
          const u = (d - a.length) / (c.length - a.length)
          const start = v(a, x, 0.022),
            end = v(c, x, 0.022)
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
      pier &&
      (a.length >= post || (i === t.length - 1 && a.length > post - ((r.spacing ?? 24) * 0.6) / scale))
    ) {
      post = a.length + (r.spacing ?? 13) / scale
      for (const sign of [-1, 1]) {
        const [x, y, z] = v(a, sign * w * 0.33, 0)
        const floor = Math.min(y - 1, height(m, x, z) - 1)
        if (y - floor > .35) b.box(x, floor, z, .34, y - floor - .16, .34, a.angle, 0x755445)
      }
    }
    if(r.lamps&&!joint&&!crossing&&Math.floor((a.length+16)/32)!==Math.floor((c.length+16)/32)&&inSection(r,c.length,t.at(-1)!.length)
      &&!parkingMouths.some(p=>p.side>0&&Math.abs(c.length-p.at)<p.half+1))
      lightPost(b,r,shift(c,edgeWidth(r,1)+.26),lights)
    if (tunnel) {
      const foot=r.tunnelWays==='foot'||r.tunnelWays==='both'
      const bike=r.tunnelWays==='bike'||r.tunnelWays==='both'
      const left=-w*.5+(foot?3.5:1),right=w*.5-(bike?3.5:1),center=(left+right)*.5
      const isOpen=openings.some(([lo,hi])=>(a.length+c.length)*.5>=lo&&(a.length+c.length)*.5<hi)
      if(r.interior==='rail'){
        strip(left,right,.018,.018,0x67696b)
      }else{
        if(Math.floor(a.length/4)%2===0)strip(center-.12,center+.12,.045,.045,0xffefd0)
        for(const u of [left+.28,right-.28])strip(u-.09,u+.09,.045,.045,0xf5eddb)
      }
      if(foot){strip(-w*.5,left,.2,.2,0xcac6b9);strip(left,left,0,.2,0x98958a)}
      if(bike){strip(right,w*.5,.2,.2,0xb56851);strip(right,right,0,.2,0x92725c);strip(right+.2,right+.3,.23,.23,0xffebce)}
      const end = (p: Node3, u: number, h: number, along: number): V => {
        const q = v(p, u, h)
        return [q[0] + Math.cos(p.angle) * along, q[1], q[2] + Math.sin(p.angle) * along]
      }
      for (let j = 1; j < lining.length; j++) {
        const [u, h] = lining[j - 1],
          [k, g] = lining[j]
        const [U, H] = outer[j - 1],
          [K, G] = outer[j]
        if(isOpen)continue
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
        if(isOpen){
          const e=side*w*.506
          const high=(p:Node3):V=>{
            const q=v(p,e,0);q[1]=Math.max(p.y+.7,height(m,q[0],q[2])+.18);return q
          }
          b.quad(v(a,e,0),v(c,e,0),high(c),high(a),0x8c949d)
          continue
        }
        const wall = side * w * 0.506
        strip(wall, wall, 0, w * 0.155, 0x899398)
        strip(wall, wall, w * 0.155, w * 0.17, 0xe4b562)
        if(side<0?!foot:!bike){
          strip(side*(w*.5-.92),side*w*.51,.17,.17,0x9ca6aa)
          strip(side*(w*.5-.92),side*(w*.5-.92),0,.17,0x626e76)
        }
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
  if ((kind === 'road' || rail) && t.some(p => isBridge(r, p)))
    bridgeStructure(b, r, t, scale, (x, z) => height(m, x, z), spans,
      (i, side) => !((bridgeGaps.get(i) ?? 0) & (side < 0 ? 1 : 2)),
      (p, half) => nearbyPiers.some(([route, profile]) => profile.some(q =>
        q.y < p.y && dist(p, q) < half + route.w / 2 + .75)))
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
  if(r.kind==='road'||rail)roundEnds(m,b,r,t,local,switches,all,cycleCaps)
  for (const p of parkingBays(r, t, local, parkingMouths)) {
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
  for (const {node,dir,d,zebra,arrows} of approaches) {
        const p = atDistance(t, d)
        if(node.links.some(l=>l.route.kind==='road'&&l.route.signals&&inSection(l.route,l.at,all.get(l.route)!.at(-1)!.length))){
          const side=r.traffic==='left'?dir:-dir
          signal(b,shift(p,side*(r.w/2+1.23)),dir)
        }
        const paint = (
          key: Channel,
          origin: Node3,
          u: number,
          width: number,
          len: number,
          angle: number,
        ) => {
          const center = atDistance(t, origin.length)
          const vertex = (l: number, v: number): V => {
            const x = origin.x + l * Math.cos(angle) - v * Math.sin(angle)
            const z = origin.z + l * Math.sin(angle) + v * Math.cos(angle)
            const at = center.length + (x - center.x) * Math.cos(center.angle) + (z - center.z) * Math.sin(center.angle)
            return [x, atDistance(t, at).y + .022, z]
          }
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
        if (zebra) {
          if (r.textures?.crosswalk) paint('crosswalk', p, 0, w * 0.86, 2.4, p.angle)
          else {
            const n = Math.max(4, Math.round(w * 0.7))
            for (let k = 0; k < n; k++)
              paint('crosswalk', p, ((k + 0.5) / n - 0.5) * w * 0.88, (w * 0.43) / n, 2.1, p.angle)
          }
        }
        if (arrows !== undefined && (r.arrows || r.textures?.sign)) {
          const base = atDistance(t, arrows),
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
  // One owner per junction so selection and erasure stay deterministic.
  for (const j of local) {
    if (j.links[0].route !== r) continue
    if (j.kind === 'crossing') {
      for (const road of j.links.filter(l => l.route.kind === 'road')) {
        for (const { post: { x, y, z, angle } } of levelCrossingApproaches(j, road, all.get(road.route)!)) {
          b.box(x, y - 1, z, 0.23, 4.6, 0.23, angle, 0x384043)
          for (const slope of [-1, 1]) {
            const v = (u: number, h: number): V => [
              x - u * Math.sin(angle),
              y + 3 + h + slope * u * 0.75,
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
      }
    } else if (j.kind !== 'switch' && j.kind !== 'railcross') {
      // Rail diamonds already carry both continuous sets of rails at the running height.
      const rims=streetRims(all,j)
      const center: V = [j.x, j.y + .018, j.z]
      const vertex=(p:Node3,y=0):V=>[p.x,p.y+y,p.z]
      for (const {asphalt:points,curb} of rims) {
        for (let k = 1; k < points.length; k++) {
          const p = points[k - 1], q = points[k]
          if(j.continuation&&rims.length===2){
            if(points===rims[0].asphalt){
              const other=rims[1].asphalt,n=points.length-k
              b.paint(r,'surface',vertex(p),vertex(other[n]),vertex(other[n-1]),vertex(q),0x525b60,(k-1)/8,k/8)
            }
          }else b.tri(center,vertex(q,.012),vertex(p,.012),0x525b60)
          b.quad(vertex(p),vertex(q),vertex(curb[k],.18),vertex(curb[k-1],.18),0xb9b8ac)
        }
      }
    }
  }
}

// Shared tree templates. GLB intentionally bakes them for older importers.
const prototypes = new Map<number, T.Mesh<T.BufferGeometry, T.MeshLambertMaterial>>()
export function sharedTreeGeometry(o: T.Mesh) {
  for (const p of prototypes.values()) if (p.geometry === o.geometry) return true
  return false
}
function instanceForest(root: T.Group, ownership: Map<T.Object3D, Batch['ranges']>, m: Project) {
  const groups = new Map<number, Item[]>()
  for (const o of m.objects)
    if (o.kind === 'tree') {
      const k = o.palm?8+Number(o.style>.5):o.style < 0.79 ? Math.floor((o.style / 0.79) * 6) : o.style < 0.9 ? 6 : 7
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
          palm:key>=8,style: [0.045, 0.18, 0.3, 0.44, 0.56, 0.73, 0.85, 0.96,.14,.94][key],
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
  levelPlatforms(m,tracks,junctions)
  const switches = railJoins(tracks, junctions)
  const seams=streetSeams(tracks,junctions)
  const turns = corners(tracks, seams)
  const paths = new Map<Route, Section[]>()
  const graded = gradedSurface(m, tracks, paths)
  const cycleCaps = new Map<Route, CycleCap[]>()
  for (const [route, track] of paths) if (route.kind === 'bike' && track.length > 1) {
    for (const p of [track[0], track.at(-1)!]) if (p.lip?.cap) {
      const { road, cap } = p.lip
      const ends = cycleCaps.get(road)
      if (ends) ends.push(cap)
      else cycleCaps.set(road, [cap])
    }
  }
  const stations=new Map<Item,Landing[]>()
  for(const o of m.objects)if(o.kind==='station')stations.set(o,stationLandings(m,o,tracks))
  gradeStations(graded,stations)
  terrain(graded, batches.terrain, batches.water,m,stations)
  const access = walkAccess(m, tracks, seams, graded, paths)
  for (const r of m.routes) {
    if (r.kind === 'river') continue
    if (r.kind === 'foot' || r.kind === 'bike') {
      const profile = paths.get(r)!
      pathSurface(batches.paths, graded, r, profile)
      pathRailings(batches.paths,r,profile)
      if(r.lamps||r.signals){
        const end=profile.at(-1)!.length
        for(let d=Math.min(12,end/2);d<end;d+=25)if(r.lamps&&inSection(r,d,end))
          lightPost(batches.paths,r,shift(atDistance(profile,d),r.w*.5+.35),lights)
        if(r.signals){
          let last=-20
          for(const p of profile){
            if(p.length-last<14||!inSection(r,p.length,end))continue
            if(junctions.some(j=>dist(j,p)<j.radius+2)||m.routes.some(q=>q.kind==='road'&&Math.abs(roadDistance(q,p))<1.6)){
              signal(batches.paths,shift(p,r.w*.5+.35),1)
              last=p.length
            }
          }
        }
      }
      batches.paths.end(r)
      continue
    }
    const b = batches[layerOf(r)],
      profile = tracks.get(r)!
    if ((r.kind === 'road' || r.kind === 'rail') && (r.left || r.right)) {
      for (const corner of turns)
        if (corner.route === r) {
          for (let i = 1; i < corner.points.length; i++) {
            const xy = (k:number, u: number, rise=.18): V => {
              const p=corner.inner[k],q=corner.outer[k]
              return [lerp(p.x,q.x,u),p.y+rise,lerp(p.z,q.z,u)]
            }
            const a=i-1,b=i
            const foot=(k:number)=>{
              const q=xy(k,1)
              q[1]=Math.min(corner.outer[k].y-.12,height(graded,q[0],q[2])-.12)
              return q
            }
            const band=(l:number,h:number,y:number,color:number)=>
              batches.paths.quad(xy(a,l,y),xy(b,l,y),xy(b,h,y),xy(a,h,y),color)
            if(corner.crossing){
              const approach = (k:number, side:number):V => {
                const width = dist(corner.inner[k],corner.outer[k])
                const ramp = Math.min(1,k,corner.points.length-1-k) * .75 / width
                return xy(k,side ? 1+ramp : -ramp,.015)
              }
              batches.paths.quad(approach(a,0),approach(b,0),xy(b,0,.19),xy(a,0,.19),0x726d65)
              batches.paths.quad(xy(a,1,.19),xy(b,1,.19),approach(b,1),approach(a,1),0x726d65)
              band(0,1,.19,0xa55547)
              if(i%2){
                band(.07,.17,.21,0xffedde)
                band(.83,.93,.21,0xffedde)
              }
              continue
            }
            batches.paths.quad(xy(a,1),xy(b,1),foot(b),foot(a),0x99978e)
            band(0,1,.18,corner.kind==='bike'?0xa55547:0xc9c5b7)
            if(corner.kind!=='verge')band(.94,1,.2,0xf8ebd3)
            if(corner.kind==='bike'&&i%3)band(1.43/3,1.57/3,.22,0xffedde)
          }
        }
      sidePaths(batches.paths, r, profile, seams, tracks)
      batches.paths.end(r)
    }
    roadway(lights,graded, b, r, profile, seams, tracks, clearances.get(r), switches.get(r), access.parkingMouths.get(r), cycleCaps.get(r))
    if(access.parkingMouths.has(r))for(const [o,lip] of access.frontages){
      if(lip.road===r&&(o.kind==='parking'||o.kind==='konbini'))driveway(b,lip,parkingMouthHalf(o,1000/m.settings.size))
    }
    b.end(r)
  }
  for(const r of m.shapes??[])if(r.shape==='grassland'||r.shape==='park'||r.shape==='court'){
    const batch=r.shape==='court'?batches.paths:batches.forest
    const random=rand(r.seed??1),holes=cutouts(m)
    forZone(graded,r,(p,i)=>{
      if(graded.heights[i]<.5||holes.some(h=>inside(p,h)))return
      if(r.shape==='court'){
        if(!onMap(m,p.x+STEP,p.z+STEP))return
        const corners=[[0,0],[0,STEP],[STEP,STEP],[STEP,0]].map(([x,z])=>({x:p.x+x,z:p.z+z}))
        if(!corners.every(q=>inside(q,r)))return
        const pt=(j:number):V=>{const q=corners[j];return [q.x,height(graded,q.x,q.z)+.058,q.z]}
        batch.tri(pt(0),pt(1),pt(3),0xc0baac);batch.tri(pt(3),pt(1),pt(2),0xc0baac)
        return
      }
      for(let n=0;n<6;n++){
        const x=p.x+(random()-.5)*STEP,z=p.z+(random()-.5)*STEP
        if(random()>(r.cover??75)*.01||!inside({x,z},r)||holes.some(h=>inside({x,z},h))||!onMap(m,x,z))continue
        const y=height(graded,x,z)
        if(y<=.2)continue
        const h=.2+random()*.42
        batch.tri([x-.25,y-.06,z],[x+.25,y-.06,z],[x+.12,y+h,z],random()<.12?0xffdda1:0x709748)
      }
    })
    batch.end(r)
  }
  const vegetation=m.objects.some(o=>isPlot(o.kind)) ? planting(graded) : undefined
  for (const o of m.objects) {
    if (vegetation && isPlot(o.kind)) {
      const b=batches.forest
      vegetation(o,(a,c,d,color)=>b.tri(a,c,d,color))
      b.end(o)
      continue
    }
    const frontage=access.frontages.get(o)
    if (o.kind === 'stop' && (frontage?frontage.y-height(graded,o.x,o.z)>1.95:(o.offset??0)>1.5)) {
      const base = batches.road
      const top = frontage?frontage.y-1:height(m, o.x, o.z) + (o.offset ?? 0)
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
    if (o.kind === 'parking') {
      parkingLot(b, graded, o, frontage)
      b.end(o)
      continue
    }
    {
      const door = access.doors.get(o)
      const base=o.kind==='lamp'||facade(o)||o.kind==='bench'||o.kind==='signpost'?height(graded,o.x,o.z)+(o.offset??0):y
      if(o.kind==='lamp')lights.push({x:o.x-Math.sin(o.angle)*2*o.d,y:base+o.h*.96,z:o.z+Math.cos(o.angle)*2*o.d,angle:o.angle,id:o.id??'',layer:'buildings'})
      if(o.kind==='station'){
        const ends=stations.get(o)!
        if(door){
          const shift=ends[0].floor-door.door.y
          door.door.y=ends[0].floor
          door.step.y+=shift*(door.link?1-1/Math.max(1,door.length):1)
          if(door.link&&door.face==='back')delete ends[0].exit
        }
        interchange(b,ends)
      }
      else if(o.kind==='stop'&&frontage){
        building(b,o,frontage.y-1,door)
        stopApron(b,graded,o,frontage)
      }else if(o.kind==='konbini'){
        building(b,o,frontage?parkingHeight(graded,o,frontage,0,0)-.54:base,door,0,1000/m.settings.size)
        if(frontage)parkingApron(b,graded,o,frontage)
      }else building(b,o,base,door)
      if (door&&!frontage) entryMesh(graded, b, batches.paths, o, door)
      batches.paths.end(o)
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
    const mesh = b.mesh(b.name==='forest')
    if(mesh.name==='forest')mesh.userData.planting=true
    root.add(mesh)
    ownership.set(mesh, b.ranges)
  }
  instanceForest(root, ownership, graded)
  if (bake) bakeForest(root)
  return { root, ownership, tracks, paths,junctions, access, graded,lights,stations }
}

export const railcarInterior = {
  floorY: 1.2, standingEyeY: 3.14, seatedEyeY: 2.59,
  seatX: 0, seatZ: 1.54, doorX: 5.06, doorZ: 2.2, aisleHalfWidth: .62, endX: 6.3,
} as const

const railcarDoorHalfWidth = .94
const railcarDoors = new WeakMap<T.Mesh, { mesh: T.Mesh; side: number; direction: number }[]>()

export function setRailcarDoors(car: T.Mesh, side: -1 | 0 | 1, openness: number) {
  const travel = clamp(openness, 0, 1) * (railcarDoorHalfWidth + .02)
  for (const door of railcarDoors.get(car) ?? []) {
    door.mesh.position.x = door.side === side ? door.direction * travel : 0
  }
}

// The shell and furnishings share a mesh. Only the sliding door leaves move separately.
export function railcar(front:boolean, rear:boolean, accent:number, wheelOffset=1.12875) {
  const b=new Batch('train')
  const shell=0xf0f0eb, frame=0x192a38, glass=0x30546a
  const { floorY, seatX, seatZ, doorX, doorZ, aisleHalfWidth, endX } = railcarInterior
  const sectionEnd = 6.72, sideTop = 3.69, doorTop = 3.63
  const doorLeaves: { mesh: T.Mesh; side: number; direction: number }[] = []
  const seatRows = [-3.02, -1.51, seatX, 1.51, 3.02]
  const openings = [
    ...seatRows.map(x => ({ from: x - .67, to: x + .67, low: 2.18, high: 3.35 })),
    ...[-doorX, doorX].map(x => ({ from: x - railcarDoorHalfWidth, to: x + railcarDoorHalfWidth, low: floorY, high: doorTop })),
  ].sort((a, b) => a.from - b.from)
  const rows=[[-7.68,.78,3.35],[-7.43,.93,3.9],[-6.72,1,4.27],
    [6.72,1,4.27],[7.43,.93,3.9],[7.68,.78,3.35]]
  const section=(x:number,width:number,top:number):V[]=>{
    const cab=x>0?front:rear
    if(!cab){width=1;top=4.27}
    const u=width*2.15
    const nose=cab?Math.sign(x)*Math.max(0,Math.abs(x)-6.72):0
    return [[x,.84,-u*.87],[x,1.16,-u],[x,2.1,-u],[x-nose*.52,top-.58,-u*.96],
      [x-nose*.69,top-.18,-u*.85],[x-nose*.72,top,-u*.58],[x-nose*.72,top,u*.58],
      [x-nose*.69,top-.18,u*.85],[x-nose*.52,top-.58,u*.96],[x,2.1,u],[x,1.16,u],[x,.84,u*.87]]
  }
  const rings=rows.map(([x,w,h])=>section(x,w,h))
  for(let i=1;i<rings.length;i++) {
    const a=rings[i-1], c=rings[i]
    for(let j=0;j<a.length;j++){
      if (i === 3 && (j === 1 || j === 2 || j === 8 || j === 9)) continue
      const n=(j+1)%a.length
      b.quad(a[j],a[n],c[n],c[j], j===2||j===8?frame:j===0||j===10?accent:j===11?frame:shell)
    }
  }
  for(const s of [-1,1]){
    const cab=s>0?front:rear, a=s>0?rings.at(-1)!:rings[0]
    for(let i=0;i<5;i++)b.quad(a[i],a[i+1],a[10-i],a[11-i],cab?(i===2?glass:i===1?accent:shell):frame)
    if(cab) {
      for(const z of [-1,1])b.box(7.7*s,1.53,z, .08,.23,.7,0,s>0?0xfff3c4:0xf74335)
      b.box(7.14*s,2.58,0,.09,.16,1.42,0,0xffcc63)
    } else b.box(7.74*s,1,0,.5,2.6,2.72,0,frame)
    const sidePoint = (x: number, y: number): V =>
      [x, y, s * 2.15 * (1 - .04 * Math.max(0, y - 2.1) / (sideTop - 2.1))]
    const sidePanel = (from: number, to: number, low: number, high: number) => {
      for (const [bottom, top, tint] of [[1.16, 1.73, shell], [1.73, 1.94, accent],
        [1.94, 2.1, shell], [2.1, 3.43, frame], [3.43, sideTop, shell]]) {
        const bottomY = Math.max(low, bottom), topY = Math.min(high, top)
        if (topY <= bottomY) continue
        const p = sidePoint(from, bottomY), q = sidePoint(to, bottomY)
        const r = sidePoint(to, topY), t = sidePoint(from, topY)
        if (s > 0) b.quad(p, q, r, t, tint)
        else b.quad(q, p, t, r, tint)
      }
    }
    let start = -sectionEnd
    for (const { from, to, low, high } of openings) {
      sidePanel(start, from, 1.16, sideTop)
      sidePanel(from, to, 1.16, low)
      sidePanel(from, to, high, sideTop)
      start = to
    }
    sidePanel(start, sectionEnd, 1.16, sideTop)

    for (const x of seatRows) {
      b.box(x, 2.13, s * 2.08, 1.42, .05, .13, 0, 0x879a9e)
      for (const z of [seatZ - .61, seatZ]) {
        b.box(x - .22, floorY, s * z, .43, .40, .15, 0, frame)
        b.box(x, 1.57, s * z, .78, .16, .55, 0, 0x327489)
        b.box(x - .36, 1.69, s * z, .17, .82, .55, 0, 0x295970, 0x4794a4)
      }
    }
    b.box(0, 3.76, s * .75, 12.02, .04, .13, 0, 0xfff6d8)

    for(const k of [-1,1]) {
      b.box(k * doorX, floorY - .045, s * (doorZ - .13), 1.92, .045, .28, 0, 0xb9c6c5)
      for (const jamb of [-1, 1]) {
        b.box(k * doorX + jamb * (railcarDoorHalfWidth + .044), floorY, s * 2.09, .088, doorTop - floorY, .135, 0, frame)
        b.box(k * doorX + jamb * (railcarDoorHalfWidth + .17), floorY, s * 1.81, .044, 2.54, .044, 0, 0xb8c9ca)
      }
      b.box(k * doorX, doorTop, s * 2.03, 1.95, .06, .15, 0, frame)
      b.box(k*4.8,.26,0,3.52,.68,3.38,0,frame)
      for(const ax of [-1,1])b.box(k*4.8+ax*1.06,0,s*wheelOffset,.85,.85,.22,0,0x303636)
    }

    for (const direction of [-1, 1]) {
      const leaf = new Batch('train-door')
      const seam = .014, width = railcarDoorHalfWidth - seam
      for (const k of [-1, 1]) {
        const x = k * doorX + direction * (railcarDoorHalfWidth + seam) / 2
        const z = s * 2.005
        leaf.box(x, floorY, z, width, .95, .09, 0, accent)
        leaf.box(x, 3.25, z, width, doorTop - 3.25, .09, 0, accent)
        for (const edge of [-1, 1]) {
          leaf.box(x + edge * (width - .105) / 2, 2.15, z, .105, 1.1, .09, 0, frame)
        }
        leaf.box(x - direction * .29, 1.83, z, .045, .14, .13, 0, 0xdbd6bc)
      }
      const mesh = leaf.mesh()
      mesh.castShadow = false
      doorLeaves.push({ mesh, side: s, direction })
    }
  }
  b.box(0, floorY - .15, 0, 13.42, .15, 4.26, 0, 0x49636a)
  b.box(0, floorY, 0, 2 * endX, .006, 2 * aisleHalfWidth, 0, 0x7d8c8a)
  b.box(0, 3.80, 0, 13.42, .10, 3.71, 0, 0xd7dfdb)
  for (const s of [-1, 1]) {
    b.box(s * (endX + .06), floorY, 0, .12, 2.60, 3.99, 0, 0xc9d4d0)
    b.box(s * (endX - .012), floorY, 0, .024, 2.52, 1.02, 0, 0x5e7d85)
  }
  b.box(0,.42,0,6,.47,3,0,0x3e4e53)
  b.box(0,4.27,0,7.8,.29,2.5,0,0x9ca7a9)
  for(let j=-4;j<=4;j++)b.box(j*.75,4.56,0,.4,.06,2.17,0,0x59676d)
  const car=b.mesh()
  car.castShadow=false
  car.add(...doorLeaves.map(door => door.mesh))
  railcarDoors.set(car, doorLeaves)
  return car
}
