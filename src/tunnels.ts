import { type Point, type Route, type Project, dist, height, lerp, clamp } from './model'
import type { Track } from './network'
import type { Color } from 'three'

// One section shared by the lining, portal collars and the terrain cut.
// Cross-section coordinates are measured from the road centre at deck height.
export function arch(width: number, extra = 0) {
  const half = width * 0.51 + extra,
    shoulder = width * 0.25
  const p = [[-half, -0.28]]
  for (let i = 0; i <= 12; i++) {
    const angle = (Math.PI * i) / 12
    p.push([-half * Math.cos(angle), shoulder + (width * 0.4 + extra) * Math.sin(angle)])
  }
  p.push([half, -0.28])
  return p
}
export const portalY = (m: Project, p: Point) => Math.max(0, height(m, p.x, p.z)) + .2
export const boreMinimum=(v:Partial<Route>)=>
  (v.interior==='rail'?6+5*((v.boreTracks??1)-1):8)+(v.tunnelWays==='both'?6:v.tunnelWays&&v.tunnelWays!=='none'?3:0)+2
// One cross-section drives sleepers, rolling stock and the ride camera.
export function boreRailSpan(r:Partial<Route>){
  const half=(r.w??16)*.5
  const left=-half+(r.tunnelWays==='both'||r.tunnelWays==='foot'?3.5:1)
  const right=half-(r.tunnelWays==='both'||r.tunnelWays==='bike'?3.5:1)
  const count=r.boreTracks??clamp(Math.floor((right-left)/5),1,4)
  return {count,pitch:Math.min(5.5,(right-left)/count),center:(left+right)*.5}
}
export function daylightRuns(length:number){
  const count=Math.floor(length/42)
  return Array.from({length:count},(_,i)=>{
    const d=(i+1)*length/(count+1)
    return [d-5,d+5]
  })
}
export const tunnelIssue = (m: Project, r: Route) => {
  const a = r.points[0],
    b = r.points.at(-1)!
  if (!a || !b || dist(a, b) < Math.max(5, r.w * 0.65)) return 'Setze die Portale weiter auseinander.'
  if ([a, b].some((p) => height(m, p.x, p.z) < 0)) return 'Beide Portale müssen an Land liegen.'
  return ''
}

type V = [number, number, number]
type Vertex = { p: V; c: Color }
type Plane = (p: V) => number
type Cut = { planes: Plane[]; minX: number; maxX: number; minZ: number; maxZ: number }

export function cuts(m: Project) {
  const list: Cut[] = []
  for (const r of m.routes) {
    if (r.kind !== 'tunnel') continue
    const a = r.points[0],
      b = r.points.at(-1)!
    const total = r.points.reduce((n, p, i) => (i ? n + dist(p, r.points[i - 1]) : 0), 0)
    if (!total) continue
    const grade = (portalY(m, b) - portalY(m, a)) / total
    let y = portalY(m, a),distance=0
    for (let i = 1; i < r.points.length; i++) {
      const start = r.points[i - 1],
        end = r.points[i],
        len = dist(start, end)
      if (!len) continue
      const ux = (end.x - start.x) / len,
        uz = (end.z - start.z) / len
      const along = ([x, , z]: V) => (x - start.x) * ux + (z - start.z) * uz
      const lateral = ([x, , z]: V) => (z - start.z) * ux - (x - start.x) * uz
      const base = y
      const above = (p: V) => p[1] - base - grade * along(p)
      y += len * grade
      const planes: Plane[] = [along, (p) => len - along(p), (p) => above(p) + 0.14]
      if(r.openCuts){
        // Daylight slots remove terrain above the bore only over the open sections.
        const travelled=distance;distance+=len
        const reach=r.w*.51
        for(const [a,b] of daylightRuns(total)){
          const from=a-travelled,to=b-travelled
          if(to<=0||from>=len)continue
          list.push({planes:[...planes,p=>along(p)-from,p=>to-along(p),p=>reach-lateral(p),p=>reach+lateral(p)],
            minX:Math.min(start.x,end.x)-reach,maxX:Math.max(start.x,end.x)+reach,
            minZ:Math.min(start.z,end.z)-reach,maxZ:Math.max(start.z,end.z)+reach})
        }
      }
      const section = arch(r.w)
      for (let j = 1; j < section.length; j++) {
        const [u, h] = section[j - 1],
          [v, k] = section[j]
        planes.push((p) => (v - u) * (h - above(p)) + (k - h) * (lateral(p) - u))
      }
      const d = 0.52 * r.w
      list.push({
        planes,
        minX: Math.min(start.x, end.x) - d,
        maxX: Math.max(start.x, end.x) + d,
        minZ: Math.min(start.z, end.z) - d,
        maxZ: Math.max(start.z, end.z) + d,
      })
    }
  }
  return list
}

// Subtract the convex bore from intersecting terrain triangles, retaining
// everything above the vault. The editable height field is never flattened.
function subtract(poly: Vertex[], planes: Plane[]) {
  if (planes.some((test) => poly.every((v) => test(v.p) < 0))) return [poly]
  const kept: Vertex[][] = []
  for (const test of planes) {
    const outside: Vertex[] = [],
      inside: Vertex[] = []
    for (let j = 0; j < poly.length; j++) {
      const a = poly[j],
        b = poly[(j + 1) % poly.length],
        u = test(a.p),
        v = test(b.p)
      if (u <= 0) outside.push(a)
      if (u >= 0) inside.push(a)
      if (u * v < 0) {
        const t = u / (u - v)
        const hit = { p: a.p.map((q, k) => lerp(q, b.p[k], t)) as V, c: a.c.clone().lerp(b.c, t) }
        outside.push(hit)
        inside.push(hit)
      }
    }
    if (outside.length >= 3) kept.push(outside)
    if (inside.length < 3) break
    poly = inside
  }
  return kept
}
export function cutFace(
  solids: Cut[],
  a: V,
  b: V,
  c: V,
  ca: Color,
  cb: Color,
  cc: Color,
  emit: (u: Vertex, v: Vertex, w: Vertex) => void,
) {
  const minX = Math.min(a[0], b[0], c[0]),
    maxX = Math.max(a[0], b[0], c[0])
  const minZ = Math.min(a[2], b[2], c[2]),
    maxZ = Math.max(a[2], b[2], c[2])
  let pieces: Vertex[][] | undefined
  for (const cut of solids) {
    if (maxX < cut.minX || minX > cut.maxX || maxZ < cut.minZ || minZ > cut.maxZ) continue
    pieces ??= [
      [
        { p: a, c: ca },
        { p: b, c: cb },
        { p: c, c: cc },
      ],
    ]
    pieces = pieces.flatMap((poly) => subtract(poly, cut.planes))
  }
  if (!pieces) return false
  for (const poly of pieces)
    for (let j = 2; j < poly.length; j++) {
      const [u, v, w] = [poly[0], poly[j - 1], poly[j]]
      if (Math.abs((v.p[0] - u.p[0]) * (w.p[2] - u.p[2]) - (v.p[2] - u.p[2]) * (w.p[0] - u.p[0])) > 1e-8)
        emit(u, v, w)
    }
  return true
}

export function boreFloor(tracks: Map<Route, Track>, x: number, z: number, feet: number, ground: number) {
  for (const [route, t] of tracks) {
    if (route.kind !== 'tunnel') continue
    for (let i = 1; i < t.length; i++) {
      const a = t[i - 1],
        b = t[i],
        dx = b.x - a.x,
        dz = b.z - a.z
      const u = ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1)
      if (u < -1e-6 || u > 1 + 1e-6) continue
      const floor = lerp(a.y, b.y, u)
      if (
        Math.abs(floor - feet) > 1.45 ||
        (ground > floor && Math.abs(feet - ground) < Math.abs(feet - floor))
      )
        continue
      if (Math.hypot(x - a.x - u * dx, z - a.z - u * dz) < route.w * 0.48) return floor
    }
  }
}
