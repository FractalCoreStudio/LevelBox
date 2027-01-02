import { boundsOf } from './model'
import {
  type Project,
  type Point,
  type Route,
  type Settings,
  STEP,
  clamp,
  initial,
  lerp,
  noise,
  rand,
} from './model'
import { resample } from './planning'

export const minWidth = 12,
  maxWidth = 180
export function generatedRiver(s: Settings): Route | undefined {
  if (!['coast', 'valley'].includes(s.land) || (s.riverWidth===undefined ? s.water < 8 : !s.riverWidth)) return
  const phase = s.seed === initial.seed ? 0 : rand(s.seed)() * 6.28
  const w = Math.round(clamp(s.riverWidth??(53 + (s.water - 35) * 0.95), minWidth, 100))
  const r: Route = {
    id: 'river' + s.seed,
    kind: 'river',
    w,
    depth: 13,
    bank: 26,
    smooth: true,
    knots: [],
    points: [],
  }
  for (let z = -500; z <= (s.land === 'coast' ? 400 : 500); z += 50) {
    const mouth=s.land==='coast'?clamp((z-80)/240):0
    const drift= Math.sin(z / 121 + phase)*61+Math.sin(z/79+phase*.6)*11
    const x=20+(drift+10*noise(0,z,185,s.seed))*(1-mouth*mouth*.64)*((s.riverWinding??100)/100)
    const reach = s.land === 'coast' ? clamp((z - 140) / 222) : 0
    const width = Math.round(
      clamp(w*(.78+.22*(z+500)/1000) + 6 * noise(x, z, 155, s.seed) + 64 * reach * reach * (3 - 2 * reach), minWidth, maxWidth),
    )
    r.knots!.push({ x, z, width })
  }
  if (!reduceRiver(r, 5)) resample(r)
  return r
}

// Closest point on a segment and the bank radius at that position.
function edge(r: Route, i: number, x: number, z: number) {
  const a = r.points[i - 1],
    b = r.points[i],
    dx = b.x - a.x,
    dz = b.z - a.z
  const u = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1))
  const radius = lerp(a.width ?? r.w, b.width ?? r.w, u) * 0.5
  return { radius, d: Math.hypot(x - a.x - u * dx, z - a.z - u * dz) }
}

export function pickRiver(m: Project, p: Point, margin = 0) {
  let result: Route | undefined,
    best = Infinity
  for (const r of m.routes) {
    if (r.kind !== 'river') continue
    for (let i = 1; i < r.points.length; i++) {
      const { d, radius } = edge(r, i, p.x, p.z)
      if (d < best && d <= radius + margin) {
        best = d
        result = r
      }
    }
  }
  return result
}

// Rebuild from dry ground, never from a previous cut. Overlaps always use the
// lower bed, so changing route order cannot leave holes or refill a tributary.
export function composeRivers(m: Project) {
  const rivers = m.routes.filter((r) => r.kind === 'river')
  if (!rivers.length) {
    if (m.ground) {
      m.heights = m.ground
      delete m.ground
    }
    return
  }
  const ground = (m.ground ??= m.heights.slice())
  const out = (m.heights = ground.slice())
  for(const r of rivers)riverCells(m,r,(idx,offset,radius)=>{
    const h=ground[idx],bank=r.bank??18,depth=r.depth??12
    const beach=r.shore==='sand'?r.beach??12:0
    const t=clamp((offset-beach)/bank)
    const shelf=Math.min(h,.35+Math.max(0,offset)*.09)
    const y=offset<=0 ? -depth*(1-((offset+radius)/radius)**2)
      : beach>0 ? lerp(shelf,h,t*t*(3-2*t))
      : r.shore==='rock'?h*Math.sqrt(t):h*t*(2-t)
    let shaped=y
    if(offset>0&&r.shore&&r.shore!=='natural'){
      const {nx,min,north}=boundsOf(m),x=min+idx%(nx+1)*STEP,z=Math.floor(idx/(nx+1))*STEP+north
      const natural=clamp(offset/bank)
      let blend=1
      for(const path of m.routes)if(path.kind==='road'||path.kind==='rail'){
        for(const v of [path.points[0],path.points.at(-1)!]){
          blend=Math.min(blend,clamp((Math.hypot(v.x-x,v.z-z)-path.w-28)/15))
        }
      }
      shaped=lerp(h*natural*(2-natural),y,blend)
    }
    if(shaped<out[idx])out[idx]=Math.round(shaped*100)/100
  })
}
export function riverCells(m:Project,r:Route,visit:(idx:number,offset:number,radius:number)=>void){
  const {min,nx,north,nz}=boundsOf(m),bank=(r.bank??18)+(r.shore==='sand'?r.beach??12:0)
    for (let i = 1; i < r.points.length; i++) {
      const a = r.points[i - 1],
        b = r.points[i]
      const margin = Math.max(a.width ?? r.w, b.width ?? r.w) * 0.5 + bank
      const start = (u: number, v: number) => Math.max(0, Math.ceil((Math.min(u, v) - margin - north) / STEP))
      const end = (u: number, v: number) => Math.min(nz, Math.floor((Math.max(u, v) + margin - north) / STEP))
      const x0 = Math.max(0, Math.ceil((Math.min(a.x,b.x)-margin-min)/STEP)),
        x1 = Math.min(nx,Math.floor((Math.max(a.x,b.x)+margin-min)/STEP)),
        z0 = start(a.z, b.z),
        z1 = end(a.z, b.z)
      for (let j = z0; j <= z1; j++)
        for (let k = x0; k <= x1; k++) {
          const idx = j * (nx + 1) + k
          const { d, radius } = edge(r, i, k * STEP + min, j * STEP + north)
          if(d<radius+bank)visit(idx,d-radius,radius)
        }
    }
}

export function bankNormal(points: Point[], i: number) {
  const p = points[i],
    a = points[i - 1] ?? p,
    b = points[i + 1] ?? p
  const angle = Math.atan2(b.z - a.z, b.x - a.x)
  return { x: -Math.sin(angle), z: Math.cos(angle) }
}

// Preserve meaningful bends and changes of bank radius, even on straight reaches.
// Work on control points only. Mesh sampling stays dense and independent.
export function reduceRiver(r: Route, tolerance = 12) {
  const k = r.knots!
  if (k.length < 3) return 0
  const keep = new Set([0, k.length - 1]),
    work = [[0, k.length - 1]]
  while (work.length) {
    const [a, b] = work.pop()!,
      start = k[a],
      end = k[b],
      dx = end.x - start.x,
      dz = end.z - start.z
    let best = tolerance,
      cut = -1
    for (let i = a + 1; i < b; i++) {
      const v = k[i],
        u = clamp(((v.x - start.x) * dx + (v.z - start.z) * dz) / (dx * dx + dz * dz || 1))
      const deviation = Math.hypot(v.x - start.x - u * dx, v.z - start.z - u * dz)
      const widthError = Math.abs((v.width ?? r.w) - lerp(start.width ?? r.w, end.width ?? r.w, u)) / 2
      const error = deviation + widthError
      if (error > best) {
        best = error
        cut = i
      }
    }
    if (cut > 0) {
      keep.add(cut)
      work.push([a, cut], [cut, b])
    }
  }
  if (keep.size === k.length) return 0
  r.knots = k.filter((_, i) => keep.has(i))
  for (let i = 0; i < k.length; i++)
    if (keep.has(i)) {
      if (!keep.has(i - 1)) delete k[i].incoming
      if (!keep.has(i + 1)) delete k[i].outgoing
    }
  resample(r)
  return k.length - keep.size
}
