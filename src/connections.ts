import { type Item, type Point, type Project, type Route, clamp, edgeWidth, dist, height, lerp, nearest, onMap } from './model'
import { footprint, isBuilding } from './planning'
import type { Junction, Track } from './network'

// Project onto the same offset segments used by the kerb mesh, including
// their smoothed orientation on bends and their longitudinal slope.
export type Lip = Point & {
  road: Route
  side: number
  y: number
  angle: number
  slope: number
  width: number
  gap: number
  at: number
  bridge: boolean
}
export type ParkingMouth = { at: number; side: number; half: number }
export function streetLip(road: Route, track: Track, p: Point, from?: Point): Lip | undefined {
  const n = nearest(p, road)
  const lateral = (q: Point) => (q.z - n.point.z) * Math.cos(n.angle) - (q.x - n.point.x) * Math.sin(n.angle)
  const side = Math.sign(Math.abs(lateral(p)) < .01 && from ? lateral(from) : lateral(p)) || 1
  const width = edgeWidth(road, side) + .7
  let best: Lip | undefined
  let x = 0, z = 0
  for (let i = 0; i < track.length; i++) {
    const b = track[i], a = track[i - 1]
    const X = b.x - side * width * Math.sin(b.angle), Z = b.z + side * width * Math.cos(b.angle)
    if (i) {
      const dx = X - x, dz = Z - z, len = Math.hypot(dx, dz)
      const t = clamp(((p.x - x) * dx + (p.z - z) * dz) / (len * len || 1))
      const q = { x: lerp(x, X, t), z: lerp(z, Z, t) }, gap = dist(p, q)
      if (len > .001 && (!best || gap < best.gap)) {
        best = { ...q, road, side, width, gap, at:lerp(a.length,b.length,t), angle: Math.atan2(dz, dx), slope: (b.y - a.y) / len,
          y: lerp(a.y, b.y, t) + .18, bridge: road.base === 'bridge' || !!a.bridge || !!b.bridge }
      }
    }
    x = X; z = Z
  }
  return best
}
// Use the centre of the actual front edge, even for an oblique lot.
// Leave space for the whole shelter and the marked pedestrian crossings.
export function frontageLip(o:Item,tracks:Map<Route,Track>,junctions:Junction[],unit=1){
  if(o.kind==='stop'&&!o.attached)return
  const q=parkingLip(o,tracks)
  if(!q)return
  const stop=o.kind==='stop', half=stop?o.w/2:parkingMouthHalf(o,unit)
  const along=q.at, length=tracks.get(q.road)!.at(-1)!.length
  if(stop&&(q.gap>4||Math.cos(o.angle-q.angle)*q.side>-.97))return
  if(along<half||length-along<half)return
  if(junctions.some(j=>(!stop||!j.continuation)&&j.links.some(l=>l.route===q.road&&Math.abs(l.at-along)<j.radius+half+3)))return
  return q
}
export const asphaltLift=.035
export const parkingMouthHalf = (o: Item, unit = 1) => o.kind==='konbini'?Math.min(5.2*unit,o.w*.28):Math.min(2.6 * unit, o.w * .22)
export function shopRows(o:Item,unit:number){
  const width=o.w*.32,depth=Math.min(5*unit,o.d*.30)
  return [-1,1].map(side=>({center:side*o.w*.277,width,depth,count:Math.max(1,Math.floor(width/(3.2*unit))),v:o.d*.3}))
}
export const parkingPoint = (o: Item, u: number, v: number): Point => ({
  x: o.x + Math.cos(o.angle) * u - Math.sin(o.angle) * v,
  z: o.z + Math.sin(o.angle) * u + Math.cos(o.angle) * v,
})

export function parkingStallRows(o: Item, unit = 1) {
  const rows: { left: number; right: number; edge: number; face: number; depth: number; count: number }[] = []
  const depth = 5 * unit, aisle = 6 * unit, margin = .45 * unit
  const add = (left: number, right: number, face: number) => {
    const count = Math.floor((right - left) / (2.55 * unit))
    if (count > 0) rows.push({ left, right, edge: face * (o.d / 2 - margin), face, depth, count })
  }
  const edge = o.w / 2 - margin
  if (o.d >= depth + aisle + 2 * margin) add(-edge, edge, -1)
  if (o.d >= 2 * depth + aisle + 2 * margin) {
    const neck = parkingMouthHalf(o, unit) + margin
    add(-edge, -neck, 1)
    add(neck, edge, 1)
  }
  return rows
}

export function parkingRamp(m: Project, o: Item, lip: Lip) {
  const half = parkingMouthHalf(o, 1000 / m.settings.size)
  const c = Math.cos(lip.angle), s = Math.sin(lip.angle)
  const edges = [-half, half].map(u => {
    const along = -lip.side * u
    return {
      from: { x: lip.x + c * along, z: lip.z + s * along, y: lip.y + lip.slope * along + asphaltLift },
      to: { ...parkingPoint(o, u, o.d / 2), y: parkingHeight(m, o, lip, u, o.d / 2) },
    }
  })
  const steps = Math.max(2, Math.ceil(Math.max(...edges.map(e => dist(e.from, e.to))) / 1.2))
  return Array.from({ length: steps + 1 }, (_, i) => edges.map(({ from, to }) => {
    const t = i / steps, x = lerp(from.x, to.x, t), z = lerp(from.z, to.z, t)
    return { x, z, y: i === 0 || i === steps ? lerp(from.y, to.y, t) : Math.max(lerp(from.y, to.y, t), height(m, x, z) + .085) }
  }))
}

export function parkingAccess(m: Project, o: Item, tracks: Map<Route, Track>, junctions: Junction[]) {
  const lip = frontageLip(o, tracks, junctions, 1000 / m.settings.size)
  if (!lip || lip.gap < .15 || Math.abs(lip.slope) > .14) return
  const normal = outward(lip), nx = Math.cos(normal), nz = Math.sin(normal)
  const row = parkingRamp(m, o, lip)
  if (row.at(-1)!.some(p => (p.x - lip.x) * nx + (p.z - lip.z) * nz < .12)) return
  const obstacles = m.objects.filter(other => other !== o && isBuilding(other) && dist(other, lip) < Math.hypot(other.w, other.d) / 2 + lip.gap + 5)
  for (let i = 0; i < row.length; i++) {
    for (let j = 0; j < 2; j++) {
      const p = row[i][j], prev = row[i - 1]?.[j]
      if (prev && Math.abs(p.y - prev.y) > .15 * dist(p, prev) + .012) return
    }
    for (const t of [0, .25, .5, .75, 1]) {
      const p = { x: lerp(row[i][0].x, row[i][1].x, t), z: lerp(row[i][0].z, row[i][1].z, t) }
      if (!onMap(m, p.x, p.z) || height(m, p.x, p.z) < .1 || obstacles.some(other => footprint(other, p, .3))) return
    }
  }
  return lip
}
// Bring the centre aisle up gradually inside the lot before the short
// setback. Paint and walking sockets must follow that same surface.
export function parkingHeight(m:Project,o:Item,lip:Lip|undefined,u:number,v:number){
  if(o.kind==='konbini')return height(m,o.x,o.z)+(o.offset??0)+.54
  const { x, z } = parkingPoint(o, u, v)
  const floor=height(m,x,z)+.085
  if(!lip)return floor
  const lateral=Math.max(0,Math.abs(u)-parkingMouthHalf(o,1000/m.settings.size))
  const run=Math.hypot(lip.gap+o.d/2-v,lateral)
  const aim=lip.y+asphaltLift-lip.side*u*lip.slope
  return Math.max(floor,aim-.08*run)
}
// Generation and rendering use the identical curb, setback and orientation tests.
export function parkingLip(o:Item,tracks:Map<Route,Track>){
  const { x, z } = parkingPoint(o, 0, o.d / 2)
  const owner=o.attached??o.source
  let best:Lip|undefined
  for(const [road,t] of tracks){
    if(road.kind!=='road'||(owner&&owner!==road.id))continue
    const q=streetLip(road,t,{x,z})
    if(!q||q.bridge||q.side*Math.cos(o.angle-q.angle)>-.70||q.gap>(owner?22:14))continue
    const normal = outward(q)
    if ((x - q.x) * Math.cos(normal) + (z - q.z) * Math.sin(normal) < -.001) continue
    if(!best||best.gap>q.gap)best=q
  }
  return best
}
export const outward = (q: Lip) => q.angle + q.side * Math.PI / 2
export function pathLip(tracks: Map<Route, Track>, p: Point, from: Point, reach = 1.25) {
  let best: Lip | undefined
  for (const [road, t] of tracks) {
    if (road.kind !== 'road' || nearest(p, road).d > road.w / 2 + 14 + reach) continue
    const q = streetLip(road, t, p, from)
    if (!q || q.bridge || (best && q.gap >= best.gap)) continue
    const normal = outward(q)
    const beyond = (v: Point) => (v.x - q.x) * Math.cos(normal) + (v.z - q.z) * Math.sin(normal)
    if (beyond(p) > reach || q.gap > Math.max(reach, q.width + .25)) continue
    if (beyond(from) <= Math.max(.15, dist(from,p) * .14)) continue
    best = q
  }
  return best
}
