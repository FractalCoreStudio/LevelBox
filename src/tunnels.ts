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
// A portal joins a real end node, never an arbitrary point on the running line.
// Return a copy so pulling a draft handle cannot modify an existing route.
export function portalSnap(m: Project, p: Point, interior: Route['interior'], limit: number,
  skip?: Route, visible: (r: Route) => boolean = () => true) {
  let best: Point | undefined
  for (const host of m.routes) {
    if (host.kind !== (interior ?? 'road') || host.base === 'bridge' || host.yard ||
        host.points.length < 2 || !visible(host) || (skip?.id && host.approach === skip.id)) continue
    for (const end of [host.points[0],host.points.at(-1)!]) {
      const gap = dist(end,p)
      if (gap >= limit || height(m,end.x,end.z)<0) continue
      limit=gap
      best={x:end.x,z:end.z}
    }
  }
  return best
}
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
  for(let i=1;i<r.points.length-1;i++){
    const p=r.points[i], before=r.points[i-1], after=r.points[i+1]
    const dx=p.x-before.x, dz=p.z-before.z, ex=after.x-p.x, ez=after.z-p.z
    const span=Math.hypot(dx,dz)*Math.hypot(ex,ez)
    if(span<1e-8)continue
    if(dx*ex+dz*ez < 0 || dist(before,after)*span < Math.abs(dx*ez-dz*ex)*r.w*1.1)
      return 'Der Bogen ist für diese Tunnelbreite zu eng. Ziehe die Griffe weiter auseinander.'
  }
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
      // Neighbouring sections meet on a shared bisector. Perpendicular cuts on
      // each chord would leave terrain wedges at the outside of every bend.
      const bisector = (a:Point,b:Point) => {
        const l=dist(a,b)
        if(!l)return 0
        const dx=(b.x-a.x)/l, dz=(b.z-a.z)/l
        return clamp((ux*dz-uz*dx)/Math.max(.001,1+ux*dx+uz*dz),-1,1)
      }
      const fromSlope=i>1?bisector(r.points[i-2],start):0
      const toSlope=i+1<r.points.length?bisector(end,r.points[i+1]):0
      const planes: Plane[] = [
        p=>along(p)+fromSlope*lateral(p),
        p=>len-along(p)-toSlope*lateral(p),
        (p) => above(p) + 0.14,
      ]
      const d = .52*r.w*Math.hypot(1,Math.max(Math.abs(fromSlope),Math.abs(toSlope)))
      if(r.openCuts){
        // Daylight slots remove terrain above the bore only over the open sections.
        const travelled=distance;distance+=len
        const reach=r.w*.51
        for(const [a,b] of daylightRuns(total)){
          const from=a-travelled,to=b-travelled
          if(to<=0||from>=len)continue
          const daylight:Plane[]=[...planes,p=>reach-lateral(p),p=>reach+lateral(p)]
          if(from>0)daylight.push(p=>along(p)-from)
          if(to<len)daylight.push(p=>to-along(p))
          list.push({planes:daylight,
            minX:Math.min(start.x,end.x)-d,maxX:Math.max(start.x,end.x)+d,
            minZ:Math.min(start.z,end.z)-d,maxZ:Math.max(start.z,end.z)+d})
        }
      }
      const section = arch(r.w)
      for (let j = 1; j < section.length; j++) {
        const [u, h] = section[j - 1],
          [v, k] = section[j]
        planes.push((p) => (v - u) * (h - above(p)) + (k - h) * (lateral(p) - u))
      }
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
  let best=Infinity, result:number|undefined
  for (const [route, t] of tracks) {
    if (route.kind !== 'tunnel') continue
    // The overlap of successive sample radii used to pick an earlier segment,
    // even on straight grades. Use the closest projection on each bore.
    let nearest=route.w*.48, projected:number|undefined
    for (let i = 1; i < t.length; i++) {
      const a = t[i - 1],
        b = t[i],
        dx = b.x - a.x,
        dz = b.z - a.z
      const fraction = ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1)
      const u=clamp(fraction)
      const gap=Math.hypot(x-a.x-u*dx,z-a.z-u*dz)
      if(gap>=nearest)continue
      nearest=gap
      const outside=(i===1&&fraction< -1e-6)||(i===t.length-1&&fraction>1+1e-6)
      projected=outside?undefined:lerp(a.y,b.y,u)
    }
    if(projected===undefined)continue
    const rise=Math.abs(projected-feet)
    if(rise<=1.45 && !(ground>projected && Math.abs(feet-ground)<rise) && rise<best){
      best=rise
      result=projected
    }
  }
  return result
}
