import { siteTown } from './frontage'
import {applyLandscape,makeShape} from './landscape'
import { composeRivers, generatedRiver } from './rivers'
import { prepareTown, arrange, identify } from './planning'
export type Sample = Point & { width?: number; peak?:number; shelf?:number; drop?:number }
export type Knot = Sample & { incoming?: Point; outgoing?: Point }
export const regions = { de: 'Deutschland', jp: 'Japan', gb: 'Großbritannien', us: 'USA', fr: 'Frankreich' }
export type Region = keyof typeof regions
export const styles = {
  modern: 'Modern',
  alpine: 'Alpin',
  japan: 'Japan',
  med: 'Mediterran',
  brick: 'Backstein',
}
export type Style = keyof typeof styles
export const roles = {
  decor: 'Kulisse',
  home: 'Bewohnbar',
  npc: 'NPC-Gebäude',
  shop: 'Geschäft',
  quest: 'Questort',
  service: 'Infrastruktur',
}
export type Role = keyof typeof roles
export const channels = {
  surface: 'Fahrbahn',
  stripe: 'Fahrstreifen',
  sign: 'Pfeile & Zeichen',
  crosswalk: 'Zebrastreifen',
  walk: 'Gehweg',
}
export type Channel = keyof typeof channels
export type Quest = { id: string; name: string; steps: string[]; notes?: string[]; description?: string }
export type Profile = {
  region?: Region
  traffic?: 'left' | 'right'
  line?: 'dash' | 'double' | 'solid' | 'off'
  crosswalk?: boolean
  arrows?: boolean
  lamps?: boolean
  signals?: boolean
  lightFrom?:number
  lightTo?:number
  limit?: number
  textures?: Partial<Record<Channel, string>>
}
// Canonical map space is 1000 units square. The project size chooses the scale in metres.
export const N = 180,
  STEP = 1000 / N
export type Point = { x: number; z: number }
export const bases = { auto: 'Automatisch', bridge: 'Brücke', solid: 'Fundament', slope: 'Böschung' }
export type Base = keyof typeof bases
export const parkingSides = { none: 'Keine', left: 'Links', right: 'Rechts', both: 'Beidseitig' }
export type ParkingSide = keyof typeof parkingSides
export type RouteKind = 'road' | 'rail' | 'tunnel' | 'pier' | 'foot' | 'bike' | 'river'
export const lanes = { none: 'Keine', foot: 'Gehweg', bike: 'Radweg', both: 'Rad + Gehweg' }
export type Lane = keyof typeof lanes
export const stairModes = { auto: 'Automatisch', manual: 'Treppe', off: 'Stufenlos' }
export type Stairs = keyof typeof stairModes
export const defaultGrade = 22
export const laneWidth = (lane?: Lane) => (lane === 'both' ? 6 : lane === 'foot' || lane === 'bike' ? 3 : 0)
export const hasParking = (r: Route, side: number) =>
  r.parking === 'both' || r.parking === (side < 0 ? 'left' : 'right')
export const curbWidth = (r: Route, side: number) => r.w / 2 + laneWidth(side < 0 ? r.left : r.right)
export const edgeWidth = (r: Route, side: number) => curbWidth(r, side) + (hasParking(r, side) ? 6.5 : 0)
export const plotKinds = ['field', 'meadow', 'hedge'] as const
export const isPlot = (kind: string) => (plotKinds as readonly string[]).includes(kind)
export const crops = { grain:'Getreide', greens:'Gemüse', lavender:'Lavendel', soil:'Ackerboden' }
export const meadows = { wild:'Blumenwiese', grass:'Grasland', dry:'Sommerwiese' }
export type ObjectKind =
  | (typeof plotKinds)[number]
  | 'house'
  | 'shop'
  | 'tower'
  | 'stop'
  | 'station'
  | 'plaza'
  | 'tree'
  | 'parking'
  | 'fuel'
  | 'konbini'
  | 'lamp'
  | 'bench'
  | 'signpost'
  | 'rock'
export type LandKind='beach'|'ridge'|'woods'|'grassland'|'clearing'|'park'|'district'|'court'|'pond'
export type TrailPlan={stops:Point[];seed:number;branches:number;benches:boolean;trail:'dirt'|'hike';w:number}
export type Route = Profile & {
  interior?:'road'|'rail'
  boreTracks?:number
  tunnelWays?:'none'|'foot'|'bike'|'both'
  openCuts?:boolean
  approach?:string
  palms?:boolean
  shape?:LandKind
  generatedPlot?:Plot
  tileFade?:boolean
  seed?:number
  rise?:number
  flank?:number
  ruggedness?:number
  cover?:number
  trail?:TrailPlan['trail']
  recipe?:TrailPlan
  group?:string
  yard?:string
  accessFor?:string
  harbor?:'quay'|'pier'|'finger'|'breakwater'
  deck?:number
  id?: string
  knots?: Knot[]
  smooth?: boolean
  frontage?: 'mixed' | 'house' | 'shop'
  architecture?: Style
  kind: RouteKind
  points: Sample[]
  depth?: number
  bank?: number
  shore?: 'natural' | 'sand' | 'rock' | 'meadow'
  beach?: number
  w: number
  left?: Lane
  right?: Lane
  railings?: ParkingSide
  stairs?: Stairs
  grade?: number
  lift?: number
  base?: Base
  startHeight?: number
  endHeight?: number
  spacing?: number
  parking?: ParkingSide
  parkAngle?: number
  lanes?: number
  forwardLanes?: number
  cars?: number
  tracks?: number
  branch?: boolean
}
export const faces = { auto: 'Automatisch', front: 'Vorne', right: 'Rechts', back: 'Hinten', left: 'Links' }
export type Item = Point & {
  palm?:boolean
  taxi?:boolean
  opposite?:boolean
  zone?:string
  extra?:number
  lines?:string[]
  parent?:string
  assetScale?: number
  yawOffset?: number
  crop?: keyof typeof crops
  meadow?: keyof typeof meadows
  cover?: number
  rowGap?: number
  dwell?: number
  face?: keyof typeof faces
  doorOffset?: number
  id?: string
  source?: string
  attached?: string
  role?: Role
  label?: string
  architecture?: Style
  roof?: 'auto' | 'flat' | 'gable'
  windows?: boolean
  kind: ObjectKind
  w: number
  d: number
  h: number
  angle: number
  style: number
  offset?: number
}
export type Entity = Route | Item
export type Settings = {
  rangeWidth?:number
  rolling?:number
  riverWidth?:number
  riverWinding?:number
  coastWidth?:number
  cliffs?:number
  datum?:number
  ranges?:boolean
  land: 'coast' | 'valley' | 'mountains' | 'flat'
  seed: number
  size: number
  relief: number
  water: number
  density: number
  maxSlope?: number
  town: boolean
  autoLots?:boolean
  country?: Region
  styleSet?: Style
}
export type Citizen = {
  id: string
  name: string
  role: string
  avatar: string
  home: string
  goal: string
  start: number
  end: number
  cm: number
  speed: number
  enabled: boolean
}
export const busTarget=(o:Item)=>o.kind==='stop'&&!o.taxi||o.kind==='station'||o.kind==='konbini'
export type BusLine={id:string;name:string;stops:string[];enabled?:boolean}
export type Project = {
  busLines?:BusLine[]
  shapes?:Route[]
  landDelta?:[number,number][]
  maskedTrees?:Item[]
  tiles?: {left:number;right:number;top?:number;bottom?:number;plots?:Plot[];settings?:Record<string,TileSettings>}
  hour?: number
  islands?: import('./island').IslandLayer[]
  islandRecipe?: import('./island').IslandRecipe
  people?: Citizen[]
  reference?: Point & { cm: number; yaw: number }
  format: 'levelbox-1'
  name: string
  settings: Settings
  quests?: Quest[]
  images?: Record<string, string>
  profiles?: Record<string, Profile & Partial<Route>>
  // With editable rivers this is the uncut bedrock, including other brush strokes.
  ground?: number[]
  heights: number[]
  routes: Route[]
  objects: Item[]
}
/** Per-tile generation overrides, persisted in Project.tiles.settings under "x,z" keys. */
export const tileLandscapes = {auto:'Zufällig', coast:'Küste', mountains:'Gebirge', valley:'Tal', hills:'Hügelland', basin:'Seenplatte', flat:'Ebene'} as const
export const tileBiomes = {auto:'Passend', temperate:'Gemäßigt', alpine:'Alpin', tropical:'Tropisch', dry:'Trocken'} as const
export type TileLandscape = keyof typeof tileLandscapes
export type TileBiome = keyof typeof tileBiomes
export type TileSettings = Partial<Settings> & {
  landscape?:TileLandscape; biome?:TileBiome; trees?:boolean; roads?:boolean; houses?:boolean
}
export const initial: Settings = {
  land: 'coast',
  seed: 28471,
  size: 1000,
  relief: 65,
  coastWidth:52,cliffs:18,datum:12,ranges:true,
  water: 35,
  density: 55,
  maxSlope: 32,
  town: true,
  autoLots:true,
  country: 'de',
  styleSet: 'modern',
}
export const presets = { coast: 'Küste', valley: 'Tal', mountains: 'Berge', flat: 'Ebene' }
export const clamp = (n: number, lo = 0, hi = 1) => Math.max(lo, Math.min(n, hi))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z)
export function rand(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
function hash(x: number, y: number, seed: number) {
  let h = Math.imul(x, 1836311903) ^ Math.imul(y, 2971215073) ^ Math.imul(seed, 1234567)
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b)
  return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1
}
function smooth(q: number) {
  const t = clamp(q)
  return t * t * (3 - 2 * t)
}
export function noise(x: number, z: number, scale: number, seed: number) {
  x /= scale
  z /= scale
  const i = Math.floor(x),
    j = Math.floor(z),
    u = smooth(x - i),
    v = smooth(z - j)
  return lerp(
    lerp(hash(i, j, seed), hash(i + 1, j, seed), u),
    lerp(hash(i, j + 1, seed), hash(i + 1, j + 1, seed), u),
    v,
  )
}

export type Plot=[number,number]
export function boundsOf(p:Project) {
  const {left=0,right=0,top=0,bottom=0,plots}=p.tiles??{}
  const cols=1+left+right,rows=1+top+bottom
  return {min:-500-left*1000,max:500+right*1000,north:-500-top*1000,south:500+bottom*1000,
    nx:N*cols,nz:N*rows,cols,rows,count:plots?.length??cols*rows,center:(right-left)*500,centerZ:(bottom-top)*500}
}
export function plotsOf(p:Project):Plot[] {
  const {cols,rows}=boundsOf(p)
  return p.tiles?.plots??Array.from({length:cols*rows},(_,i)=>[i%cols-(p.tiles?.left??0),Math.floor(i/cols)-(p.tiles?.top??0)] as Plot)
}
export function onMap(m:Project,x:number,z:number) {
  if(!m.tiles?.plots){
    const {min,max,north,south}=boundsOf(m)
    return x>=min && x<=max && z>=north && z<=south
  }
  for(const [i,j] of m.tiles.plots)if(Math.abs(x-i*1000)<=500.000001 && Math.abs(z-j*1000)<=500.000001)return true
  return false
}
export function neighbors(m:Project):Plot[] {
  const plots=plotsOf(m),out:Plot[]=[]
  if(plots.length>=9)return out
  for(const [x,z] of plots)for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const a=x+dx,b=z+dz
    if([...plots,...out].some(([i,j])=>i===a&&j===b))continue
    const xx=plots.map(p=>p[0]),zz=plots.map(p=>p[1])
    if((1+Math.max(a,...xx)-Math.min(a,...xx))*(1+Math.max(b,...zz)-Math.min(b,...zz))<=25)out.push([a,b])
  }
  return out
}
export function extendWorld(m:Project,side:'left'|'right'|'top'|'bottom'|Plot) {
  const {nx}=boundsOf(m), plots=plotsOf(m)
  const {left=0,right=0,top=0,bottom=0}=m.tiles??{}
  const [x,z]=Array.isArray(side)?side:side==='left'?[-left-1,0]:side==='right'?[right+1,0]:side==='top'?[0,-top-1]:[0,bottom+1]
  if(!neighbors(m).some(([i,j])=>i===x && j===z))throw Error('Keine freie Nachbarkachel')
  const tiles={...m.tiles,left:Math.max(left,-x),right:Math.max(right,x),top:Math.max(top,-z),bottom:Math.max(bottom,z),plots:[...plots,[x,z] as Plot]}
  const stride=(tiles.left+tiles.right+1)*N+1
  const dx=(tiles.left-left)*N,dz=(tiles.top-top)*N
  const old=m.ground??m.heights
  const merged=Array(stride*((tiles.top+tiles.bottom+1)*N+1)).fill(-36)
  const remap=(idx:number)=>(Math.floor(idx/(nx+1))+dz)*stride+dx+idx%(nx+1)
  for(let i=0;i<old.length;i++)merged[remap(i)]=old[i]
  if(m.landDelta)m.landDelta=m.landDelta.map(([i,h])=>[remap(i),h])
  const terrain=generateHeight({...m.settings,seed:(m.settings.seed+104729*x+130363*z)>>>0})
  const base=(tiles.top+z)*N*stride+(tiles.left+x)*N
  // Only previously occupied cells can constrain the new tile, including diagonals.
  const surrounding=plots.filter(([u,v])=>Math.abs(u-x)<=1&&Math.abs(v-z)<=1)
  for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
    const idx=base+j*stride+i
    let weight=0,total=0,nearest=Infinity
    for(const [u,v] of surrounding){
      const a=u<x?0:u>x?N:i,b=v<z?0:v>z?N:j
      const d=Math.hypot(i-a,j-b)
      if(!d){nearest=0;break}
      if(d>33)continue
      nearest=Math.min(nearest,d)
      const edge=base+b*stride+a, y=merged[edge]
      const slope=clamp(y-merged[edge+Math.sign(a-i)+Math.sign(b-j)*stride],-6,6)
      const w=1/(d*d)
      weight+=w
      total+=(y+slope*d*Math.exp((1-d)/5))*w
    }
    if(!nearest)continue
    const t=terrain[j*(N+1)+i]
    merged[idx]=+clamp(weight?lerp(total/weight,t,smooth((nearest-1)/32)):t,-36,390).toFixed(3)
  }
  for(const layer of m.islands??[])for(let i=0;i<layer.cells.length;i+=3)layer.cells[i]=remap(layer.cells[i])
  m.tiles=tiles
  if(m.ground)m.ground=merged
  m.heights=merged
  composeRivers(m)
}
// Fine patches belong only to the derived, graded surface. Keep them out of
// project JSON, history and the source grid used for grading the next build.
export const surfacePatches = new WeakMap<Project, Map<number, Float64Array>>()
export function height(p: Project, x: number, z: number) {
  const {min,nx,north,nz}=boundsOf(p)
  const u=clamp((x-min)/STEP,0,nx),v=clamp((z-north)/STEP,0,nz)
  const i=Math.min(Math.floor(u),nx-1),j=Math.min(Math.floor(v),nz-1)
  const t=j*(nx+1)+i
  let a=u-i,b=v-j
  const patches=surfacePatches.get(p)
  let patch=patches?.get(t)
  if(patches&&!patch){
    // At an exposed edge of a sparse map, the default cell can be a hole.
    if(i>0&&a<1e-10&&(patch=patches.get(t-1)))a=1
    else if(j>0&&b<1e-10&&(patch=patches.get(t-nx-1)))b=1
  }
  if(patch){
    const stride=Math.sqrt(patch.length), n=stride-1
    const u=a*n,v=b*n,i=Math.min(Math.floor(u),n-1),j=Math.min(Math.floor(v),n-1)
    return triangleHeight(patch,j*stride+i,stride,u-i,v-j)
  }
  return triangleHeight(p.heights,t,nx+1,u-i,v-j)
}
export function triangleHeight(H:ArrayLike<number>,t:number,stride:number,a:number,b:number) {
  // Same diagonal as the triangles rendered by the terrain mesh.
  return a + b <= 1
    ? H[t] + (H[t + 1] - H[t]) * a + (H[t + stride] - H[t]) * b
    : H[t + stride + 1] + (H[t + stride] - H[t + stride + 1]) * (1 - a) + (H[t + 1] - H[t + stride + 1]) * (1 - b)
}
export function generateHeight(s: Settings, legacyRiver = false,shapes?:Route[]) {
  const { seed, land } = s,
    random = rand(seed),
    phase = seed === initial.seed ? 0 : random() * 6.28
  const peaks: number[][] = []
  const peak = (x: number, z: number, r: number, h: number) =>
    peaks.push([x + (random() - 0.5) * 95, z + (random() - 0.5) * 85, r, h * (0.86 + 0.25 * random())])
  if (land === 'coast') {
    peak(-388, -318, 306, 150)
    peak(-220, -398, 271, 211)
    peak(-90, -330, 185, 118)
    peak(283, -419, 275, 138)
    peak(452, -277, 188, 78)
    peak(-487, 34, 201, 57)
    peak(-356, 339, 139, 32)
  } else if (land === 'valley') {
    for (let i = 0; i < 5; i++)
      for (const sign of [-1, 1])
        peak(sign * (383 + random() * 80), i * 223 - 441, 250 + random() * 100, 94 + random() * 105)
  } else if (land === 'mountains') {
    for (let i = 0; i < 17; i++) {
      const t = (i / 17) * Math.PI * 2
      peak(Math.cos(t) * 431, Math.sin(t) * 429, 207 + random() * 155, 123 + random() * 166)
    }
  }
  if(shapes&&s.ranges!==false&&peaks.length&&s.relief>0){
    const groups=land==='coast'?[[0,1,2],[3,4],[5,6]]:land==='valley'?[[0,2,4,6,8],[1,3,5,7,9]]:
      [[0,1,2,3,4],[4,5,6,7,8],[8,9,10,11,12],[12,13,14,15,16,0]]
    groups.forEach((g,i)=>{
      const anchors=g.map(idx=>{
        const [x,z,,h]=peaks[idx]
        return {x:clamp(x,-490,490),z:clamp(z,-490,490),peak:Math.round(h*s.relief/65)}
      })
      const width=clamp(Math.round(g.reduce((v,k)=>v+peaks[k][2],0)/g.length*.82*((s.rangeWidth??100)/100)),15,350)
      const r=makeShape('ridge',anchors,seed+i,width,anchors[0].peak)
      r.id='range'+seed+'a'+i
      r.generatedPlot=[0,0]
      shapes.push(r)
    })
    peaks.length=0
  }
  const heights = []
  for (let j = 0; j <= N; j++)
    for (let i = 0; i <= N; i++) {
      const x = i * STEP - 500,
        z = j * STEP - 500
      const n = (scale: number) => noise(x, z, scale, seed)
      const detail = n(26) * 0.55 + n(13) * 0.3 + n(7) * 0.15
      const f = n(145) * 0.55 + n(65) * 0.32 + detail * 0.32
      let m = 0
      for (const [a, b, r, h] of peaks) {
        const k = clamp(1 - Math.hypot(x - a, z - b) / r)
        m = Math.max(m, k ** 1.45 * h)
      }
      const ridge = m * (1 + 0.53 * f + 0.11 * detail) + smooth(m / 48) * (17 * n(62) + 6 * detail)
      const floor = (s.datum??12) + (f * 10 + 5 * n(234) + detail * 1.1)*((s.rolling??100)/100)
      let y = floor + ((ridge + 5 * f) * s.relief) / 65
      if (land === 'flat') y = s.datum??12
      else if (land === 'mountains') {
        const d = Math.hypot((x - 100) * 1.12, z + 133) - 113 + n(63) * 15 + f * 23
        y = lerp(-17, y, smooth((d + 62) / 113))
      } else {
        // Used only when recovering an old, baked generator channel by seed.
        if (legacyRiver) {
          const stream =
            20 + Math.sin(z / 89 + phase) * 75 + Math.sin(z / 44 + 0.5 * phase) * 18 + 27 * n(121)
          const reach = land === 'coast' ? smooth((z - 140) / 222) : 0
          const d = Math.abs(x - stream) - 27 - 7 * f - 63 * reach
          y = lerp(-13, y, smooth((d + 21) / 52))
        }
        if (land === 'coast') {
          const beach = Math.min(
            293 - z + 65 * Math.sin(x / 107 + 0.35 + phase) + 42 * n(125) + detail * 11,
            423 - x + 62 * Math.sin(z / 137 + phase) + 26 * f,
          )
          const cliff=smooth(((s.cliffs??18)*.018-1+.95*n(160)+.28*f)*1.8)
          const width=s.coastWidth??52
          const sandy=lerp(-17+f*3,3,smooth((beach+74)/77))+Math.max(0,y-3)*smooth((beach-2)/(width+9))
          y=lerp(sandy,lerp(-22,y+16,smooth((beach+19)/24)),cliff)
        }
      }
      heights.push(+clamp(y + (35 - s.water) * 0.48, -36, 360).toFixed(2))
    }
  return heights
}
export function recoverRiver(m: Project) {
  const river = generatedRiver(m.settings)
  if (!river || m.routes.some((r) => r.id === river.id)) return
  const actual = m.ground ?? m.heights
  const old = generateHeight(m.settings, true),
    dry = generateHeight(m.settings)
  let matches = 0
  const ground = actual.map((y, i) => {
    if (y === old[i] && old[i] !== dry[i]) {
      matches++
      return dry[i]
    }
    return y
  })
  // An unrelated height map or a river intentionally deleted from a new project
  // has no matching generator fingerprint. Leave every hand-edited cell intact.
  if (matches < 150) return
  return { river, ground }
}

export function nearest(p: Point, r: Route) {
  let best = Infinity,
    point = r.points[0],
    angle = 0
  for (let i = 1; i < r.points.length; i++) {
    const a = r.points[i - 1],
      b = r.points[i],
      dx = b.x - a.x,
      dz = b.z - a.z
    const t = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1))
    const x = a.x + dx * t,
      z = a.z + dz * t,
      d = (x - p.x) ** 2 + (z - p.z) ** 2
    if (d < best) {
      point = { x, z }
      best = d
      angle = Math.atan2(dz, dx)
    }
  }
  return { point, d: Math.sqrt(best), angle }
}
export function pierLanding(m:Project,p:Point,limit=9){
  let best: {point:Point;route:Route;side:number}|undefined
  for(const route of m.routes){
    if(route.kind!=='road'&&route.kind!=='foot')continue
    const n=nearest(p,route),s=Math.sin(n.angle),c=Math.cos(n.angle)
    const side=(p.z-n.point.z)*c-(p.x-n.point.x)*s<0?-1:1
    const offset=side*(edgeWidth(route,side)+(route.kind==='road'?.62:-.08))
    const point={x:n.point.x-s*offset,z:n.point.z+c*offset}
    const d=dist(point,p)
    if(d<limit&&onMap(m,point.x,point.z)){best={point,route,side};limit=d}
  }
  return best
}
export function roadDistance(r: Route, p: Point) {
  const n = nearest(p, r)
  const side = (p.z - n.point.z) * Math.cos(n.angle) - (p.x - n.point.x) * Math.sin(n.angle)
  return n.d - edgeWidth(r, side)
}
// The front of a roadside lot faces local +Z, pointing back towards the street.
export function roadside(
  m: Project,
  p: Point,
  depth: number,
  angle: number,
  target: 'road' | 'rail' = 'road',
) {
  let best = Infinity,
    res = { ...p, angle }
  for (const r of m.routes) {
    if (r.kind !== target) continue
    const n = nearest(p, r)
    const dx = Math.cos(n.angle),
      dz = Math.sin(n.angle)
    const side = (p.z - n.point.z) * dx - (p.x - n.point.x) * dz < 0 ? -1 : 1
    const offset = edgeWidth(r, side) + depth / 2 + 1.5
    if (n.d > offset + 14 || n.d >= best) continue
    const x = n.point.x - dz * offset * side,
      z = n.point.z + dx * offset * side
    if (!onMap(m,x,z)) continue
    res = { x, z, angle: n.angle + (side > 0 ? Math.PI : 0) }
    best = n.d
  }
  return res
}
export const nearRoad = (m: Project, p: Point, margin: number) =>
  m.routes.some((r) => r.kind !== 'river' && roadDistance(r, p) < margin)
export const nearObject = (m: Project, p: Point, margin: number) =>
  m.objects.some(
    (o) =>
      o.kind !== 'tree' && !isPlot(o.kind) && (o.x - p.x) ** 2 + (o.z - p.z) ** 2 < (Math.max(o.d, o.w) * 0.56 + margin) ** 2,
  )
export function samplePath(points: Point[], gap = 4) {
  const out = [points[0]]
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      n = Math.ceil(dist(a, b) / gap)
    for (let j = 1; j <= n; j++) out.push({ x: lerp(a.x, b.x, j / n), z: lerp(a.z, b.z, j / n) })
  }
  return out
}
export function curve(points: Point[]) {
  let out = points
  for (let i = 0; i < 3; i++) {
    const next = [out[0]]
    for (let j = 1; j < out.length; j++) {
      const a = out[j - 1],
        b = out[j]
      for (const q of [0.25, 0.75]) next.push({ x: lerp(a.x, b.x, q), z: lerp(a.z, b.z, q) })
    }
    next.push(out[out.length - 1])
    out = next
  }
  return out
}
// Sample the root plate as well as a wider ring so a flat triangle at a cliff lip
// cannot mask the steep face immediately beside the trunk.
export function treeSite(m: Project, p: Point, width: number) {
  const y = height(m, p.x, p.z)
  const unit=1000/m.settings.size
  const reach = clamp(width * 0.46, 3.8*unit, 10*unit)
  const limit = Math.tan(((m.settings.maxSlope ?? 32) * Math.PI) / 180)
  if (y <= 0.45*unit || !onMap(m,p.x-reach,p.z)||!onMap(m,p.x+reach,p.z)||!onMap(m,p.x,p.z-reach)||!onMap(m,p.x,p.z+reach)) return false
  for (const radius of [reach * 0.38, reach]) {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      const h = height(m, p.x + Math.cos(a) * radius, p.z + Math.sin(a) * radius)
      if (h <= 0.18*unit || Math.abs(h - y) > limit * radius) return false
    }
  }
  return true
}
export function addTree(m: Project, p: Point, rng: () => number,palm=false,zone?:string) {
  const h = (palm?9+rng()*6:9 + rng() * 17)*1000/m.settings.size
  if (!treeSite(m, p, h * 0.5)) return
  m.objects.push({ ...p,...(palm?{palm:true}:{}),...(zone?{zone}:{}), kind: 'tree', w: h * 0.5, d: h * 0.5, h, angle: rng() * 6.28, style: rng() })
}
export function develop(
  m: Project,
  r: Route,
  rng: () => number,
  kind: 'mixed' | 'house' | 'shop' = 'mixed',
  center?: Point,
  maxElevation=31,
) {
  const samples = samplePath(r.points, 3)
  for (const side of [1, -1]) {
    let left = 12
    for (let j = 1; j < samples.length; j++) {
      const a = samples[j - 1],
        b = samples[j]
      left -= dist(a, b)
      if (left > 0) continue
      const angle = Math.atan2(b.z - a.z, b.x - a.x)
      const w = 11 + rng() * 10,
        d = 12 + rng() * 8,
        offset = edgeWidth(r, side) + 4 + d * 0.5
      const x = b.x - Math.sin(angle) * side * offset,
        z = b.z + Math.cos(angle) * side * offset
      const t = center ? dist({ x, z }, center) : 180
      left = w + 3 + 3 * rng()
      if (
        !onMap(m,x-22,z-22) || !onMap(m,x+22,z+22) ||
        height(m, x, z) < 6 ||
        height(m, x, z) > maxElevation ||
        (center && t > 238) ||
        nearRoad(m, { x, z }, Math.max(w, d) * 0.51 + 1) ||
        nearObject(m, { x, z }, w * 0.46) ||
        rng() < 0.06
      )
        continue
      const high = t < 104 && rng() < 0.32
      m.objects.push({
        kind: kind === 'mixed' ? (high ? 'tower' : rng() < 0.14 ? 'shop' : 'house') : kind,
        source: r.id,
        architecture: r.architecture ?? m.settings.styleSet,
        x,
        z,
        w,
        d,
        h: high ? 30 + rng() * 30 : kind === 'shop' ? 10 : 9 + rng() * (t < 131 ? 20 : 11),
        style: rng(),
        angle: angle + (side > 0 ? Math.PI : 0),
      })
      const owner=m.objects.at(-1)!
      if(m.settings.autoLots!==false && ['tower','shop'].includes(owner.kind) && r.kind==='road'){
        const unit=1000/m.settings.size, width=26*unit, depth=18*unit
        const at=w/2+width/2+3, setback=edgeWidth(r,side)+4+depth/2
        const lot={x:b.x+Math.cos(angle)*at-Math.sin(angle)*side*setback,z:b.z+Math.sin(angle)*at+Math.cos(angle)*side*setback}
        if(onMap(m,lot.x,lot.z) && height(m,lot.x,lot.z)>2 && Math.abs(height(m,lot.x,lot.z)-height(m,x,z))<2 &&
           !nearRoad(m,lot,depth*.5+2) && !nearObject(m,lot,width*.47)){
          m.objects.push({...lot,kind:'parking',w:width,d:depth,h:1,angle:owner.angle,style:owner.style,source:r.id})
          left+=width+3
        }
      }
    }
  }
}
function settlement(m: Project) {
  const rng = rand(m.settings.seed),
    coast = m.settings.land === 'coast',
    flat = m.settings.land === 'flat'
  const path = (p: number[][], w = 14, bend = true, kind: RouteKind = 'road') => {
    const pts = p.map(([x, z]) => ({ x, z }))
    let points = bend ? curve(pts) : pts
    if (kind === 'road') {
      if (height(m, points[0].x, points[0].z) < 3 || height(m, points.at(-1)!.x, points.at(-1)!.z) < 3) {
        points = samplePath(points, 5)
        for (let i = 0; i < 2; i++) {
          while (points.length && height(m, points[0].x, points[0].z) < 3) points.shift()
          points.reverse()
        }
      }
      if (points.length < 2) return
    }
    m.routes.push({ kind, w, points })
  }
  if (coast) {
    path(
      [
        [-500, 240],
        [-371, 174],
        [-328, 109],
        [-292, 47],
        [-205, 27],
        [-76, 27],
        [63, 27],
        [143, 27],
        [236, 72],
        [312, 34],
        [340, -67],
        [280, -188],
        [320, -278],
        [500, -312],
      ],
      18,
    )
    path(
      [
        [-214, 27],
        [-214, -137],
        [-200, -199],
        [-80, -228],
        [40, -287],
        [87, -400],
        [58, -500],
      ],
      14,
    )
    path(
      [
        [-303, 52],
        [-316, -38],
        [-246, -122],
        [-148, -119],
        [-48, -114],
        [74, -115],
        [207, -132],
        [292, -155],
      ],
      13,
    )
    path(
      [
        [-372, 174],
        [-226, 181],
        [-91, 193],
        [24, 138],
        [174, 139],
        [237, 162],
        [276, 251],
        [257, 354],
      ],
      13,
    )
    path(
      [
        [142, 139],
        [142, 27],
        [142, -66],
        [183, -128],
        [239, -239],
        [246, -339],
      ],
      14,
    )
    path(
      [
        [236, 72],
        [236, -52],
        [266, -145],
      ],
      11,
    )
    path(
      [
        [151, -43],
        [332, -43],
      ],
      10,
      false,
    )
    path(
      [
        [-214, 27],
        [-214, 181],
      ],
      13,
      false,
    )
    path(
      [
        [-130, -116],
        [-130, 186],
      ],
      12,
      false,
    )
    path(
      [
        [-298, 104],
        [-43, 104],
      ],
      11,
      false,
    )
    path(
      [
        [-297, -47],
        [-130, -47],
      ],
      11,
      false,
    )
    path(
      [
        [-77, 27],
        [-77, 104],
      ],
      11,
      false,
    )
    path(
      [
        [-213, 181],
        [-217, 245],
        [-260, 302],
      ],
      3,
      true,
      'pier',
    )
  } else {
    path(
      [
        [-80, -500],
        [-114, -331],
        [-240, -193],
        [-176, -57],
        [-176, 168],
        [-59, 262],
        [-109, 393],
        [-60, 500],
      ],
      17,
    )
    path(
      [
        [-405, 224],
        [-289, 110],
        [-185, 75],
        [288, 75],
        [322, 0],
        [263, -323],
      ],
      16,
    )
    path(
      [
        [-212, -126],
        [-96, -143],
        [69, -56],
        [204, -36],
        [203, 173],
        [129, 213],
        [-175, 169],
      ],
      13,
    )
    for (const x of [-96, -23, 121])
      path(
        [
          [x, x === 121 ? -43 : x === -96 ? -130 : -100],
          [x, x < 0 ? 180 : 206],
        ],
        12,
        false,
      )
    path(
      [
        [-181, -9],
        [201, -9],
      ],
      12,
      false,
    )
    if (flat)
      path(
        [
          [-500, -245],
          [500, -245],
        ],
        12,
        false,
      )
  }
  for(const r of m.routes)if(r.kind==='pier'&&!r.harbor){
    const landing=pierLanding(m,r.points[0],26)
    if(landing) {
      const p=landing.point, q=r.points.at(-1)!
      const f=Math.min(1,63/dist(p,q))
      const end={x:lerp(p.x,q.x,f),z:lerp(p.z,q.z,f)}
      r.points=[p,{x:lerp(p.x,end.x,.54),z:lerp(p.z,end.z,.54)},end]
      delete r.knots
    }
  }
  prepareTown(m)
  for (const r of m.routes) if (r.kind === 'road') develop(m, r, rng, 'mixed', { x: -148, z: 35 })
  if (coast) for (const r of m.routes.slice(0, 7)) develop(m, r, rng, 'mixed', { x: 233, z: -19 })
}
export function generate(settings: Settings, name = 'Unbenannte Karte'): Project {
  const shapes:Route[]=[]
  const m: Project = {
    format: 'levelbox-1',
    settings: { ...settings },
    name,
    heights: generateHeight(settings,false,shapes), shapes,
    routes: [],
    objects: [],
  }
  applyLandscape(m)
  const river = generatedRiver(settings)
  if (river) {
    m.routes.push(river)
    composeRivers(m)
    // Keep the existing town's road indices stable during generation.
    m.routes.pop()
  }
  if (settings.town) {
    const before = m.ground ? m.heights.slice() : undefined
    settlement(m)
    if (before && m.ground)
      m.heights.forEach((v, i) => {
        if (v !== before[i]) m.ground![i] = v
      })
    arrange(m)
  }
  if (river) m.routes.push(river)
  if(settings.town)siteTown(m)
  const rng = rand(settings.seed),
    { density, seed } = settings
  for (let i = 0; i < density * 119; i++) {
    const x = rng() * 990 - 495,
      z = rng() * 990 - 495,
      y = height(m, x, z)
    if (y < 5 || y > 115 + rng() * 28) continue
    const patch =
      noise(x, z, 87, seed + 7) + noise(x, z, 34, seed + 8) * 0.62 + noise(x, z, 14, seed + 9) * 0.28
    if (patch < 0.38 - density * 0.005 - (y > 24 ? 0.18 : 0) && rng() > 0.05) continue
    if (nearRoad(m, { x, z }, 6) || nearObject(m, { x, z }, 6)) continue
    addTree(m, { x, z }, rng)
  }
  m.objects.forEach((o, i) => {
    o.id = 'o' + seed + 'a' + i
    if(o.kind==='tree')o.zone='tile0x0tree'
  })
  identify(m)
  return m
}

export const brushes = {
  raise: [48, 25, 100],
  lower: [48, 25, 100],
  level: [48, 100, 50],
  soften: [55, 60, 85],
  rough: [40, 30, 85],
  terrace: [65, 85, 55],
  lake: [48, 100, 55],
  shore: [48, 55, 100],
  coastIn: [48, 100, 65],
  coastOut: [48, 100, 65],
} as const
export type SculptMode = keyof typeof brushes

export function sculpt(
  m: Project,
  p: Point,
  radius: number,
  mode: SculptMode,
  target = 0,
  power: number = brushes[mode][1],
  softness: number = brushes[mode][2],
  stepHeight = 8,
) {
  const H = m.ground ?? m.heights
  // Smooth the previous surface, so processing order cannot tilt a hillside.
  const input = mode === 'soften' ? H.slice() : H
  const strength = clamp(power / 100)
  const {min,nx,nz,north}=boundsOf(m)
  const bounds = (x:number,max=N)=>[Math.max(0,Math.ceil((x-radius+500)/STEP)),Math.min(max,Math.floor((x+radius+500)/STEP))]
  const [i0,i1]=bounds(p.x-min-500,nx), [j0,j1]=bounds(p.z-north-500,nz)
  const routes = m.routes.filter((r) => r.kind === 'road' || r.kind === 'rail')
  for (let j = j0; j <= j1; j++)
    for (let i = i0; i <= i1; i++) {
      const x = i * STEP + min,
        z = j * STEP + north
      const t = 1 - Math.hypot(x - p.x, z - p.z) / radius
      if (t <= 0) continue
      const k = j * (nx + 1) + i,
        y = input[k],
        f = strength * smooth(t / Math.max(0.01, softness / 100))
      let goal = y
      switch (mode) {
        case 'raise':
          goal = y + 48
          break
        case 'lower':
          goal = y - 48
          break
        case 'level':
          goal = target
          break
        case 'lake':
          goal = Math.min(y, -14)
          break
        case 'coastIn':
          goal = Math.min(y, -6)
          break
        case 'coastOut':
          goal = Math.max(y, 5)
          break
        case 'shore':
          if (Math.abs(y) < 18) goal = 0
          break
        case 'rough':
          goal = y + 18 * noise(x, z, 10, m.settings.seed + 19)
          break
        case 'terrace':
          goal = Math.round(y / stepHeight) * stepHeight
          break
        case 'soften': {
          let sum = 0,
            weight = 0
          for (let v = -2; v <= 2; v++)
            for (let u = -2; u <= 2; u++) {
              if (i + u < 0 || j + v < 0 || i + u > nx || j + v > nz) continue
              const w = (3 - Math.abs(u)) * (3 - Math.abs(v))
              sum += input[k + v * (nx + 1) + u] * w
              weight += w
            }
          goal = sum / weight
        }
      }
      const h = lerp(y, goal, f)
      if (
        (h < 2 || mode === 'lower' || mode === 'lake' || mode === 'coastIn' || mode === 'shore') &&
        routes.some((r) => roadDistance(r, { x, z }) < STEP * 1.35)
      )
        continue
      H[k] = +clamp(h, -36, 390).toFixed(2)
    }
}
