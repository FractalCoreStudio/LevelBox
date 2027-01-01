import { type Item, type Point, type Project, type Route, clamp, edgeWidth, dist, height, lerp, nearest } from './model'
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
export function frontageLip(o:Item,tracks:Map<Route,Track>,junctions:Junction[]){
  if(o.kind==='stop'&&!o.attached)return
  const q=parkingLip(o,tracks)
  if(!q)return
  const stop=o.kind==='stop', half=stop?o.w/2:Math.min(2.6,o.w*.14)
  const along=q.at, length=tracks.get(q.road)!.at(-1)!.length
  if(stop&&(q.gap>4||Math.cos(o.angle-q.angle)*q.side>-.97))return
  if(along<half||length-along<half)return
  if(junctions.some(j=>!j.continuation&&j.links.some(l=>l.route===q.road&&Math.abs(l.at-along)<j.radius+half+3)))return
  return q
}
export const asphaltLift=.035
// Bring the centre aisle up gradually inside the lot before the short
// setback. Paint and walking sockets must follow that same surface.
export function parkingHeight(m:Project,o:Item,lip:Lip|undefined,u:number,v:number){
  const x=o.x+Math.cos(o.angle)*u-Math.sin(o.angle)*v
  const z=o.z+Math.sin(o.angle)*u+Math.cos(o.angle)*v
  const floor=height(m,x,z)+.085
  if(!lip)return floor
  const lateral=Math.max(0,Math.abs(u)-Math.min(2.6,o.w*.14))
  const run=Math.hypot(lip.gap+o.d/2-v,lateral)
  const aim=lip.y+asphaltLift-lip.side*u*lip.slope
  return Math.max(floor,aim-.08*run)
}
// Generation and rendering use the identical curb, setback and orientation tests.
export function parkingLip(o:Item,tracks:Map<Route,Track>){
  const x=o.x-Math.sin(o.angle)*o.d/2,z=o.z+Math.cos(o.angle)*o.d/2
  const owner=o.attached??o.source
  let best:Lip|undefined
  for(const [road,t] of tracks){
    if(road.kind!=='road'||(owner&&owner!==road.id))continue
    const q=streetLip(road,t,{x,z})
    if(!q||q.bridge||q.side*Math.cos(o.angle-q.angle)>-.70||q.gap>(owner?22:14))continue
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
