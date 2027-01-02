import { onMap } from './model'
import { bands, corners, sideGap, streetApproaches } from './edges'
import {
  type Item,
  type Point,
  type Project,
  type Route,
  clamp,
  dist,
  height,
  lerp,
  nearest,
} from './model'
import { type Junction, type Track, shift, atDistance, isBridge, crossingBands, sidewalkLift } from './network'
import { pathProfile } from './paths'
import { footprint, isBuilding } from './planning'
import { frontageLip, parkingAccess, parkingHeight, parkingMouthHalf, asphaltLift, type Lip, type ParkingMouth } from './connections'

export type GroundPoint = Point & { y: number }
export type WalkSpan = {
  a: GroundPoint
  b: GroundPoint
  width: number
  route: Route
  crossing?: boolean
  stairs?: boolean
  elevated?: boolean
}
export type Entrance = {
  door: GroundPoint
  angle: number
  offset: number
  face: Item['face']
  step: GroundPoint
  approach?: GroundPoint[]
  link?: GroundPoint
  route?: Route
  length: number
}
export type Access = { doors: Map<Item, Entrance>; spans: WalkSpan[]; frontages:Map<Item,Lip>; parkingMouths: Map<Route, ParkingMouth[]> }
export const facade = (o: Item) => ['shop', 'tower', 'house'].includes(o.kind)
const wallAngles = { front: 0, right: -Math.PI / 2, back: Math.PI, left: Math.PI / 2 }
function entry(m: Project, o: Item, face: keyof typeof wallAngles, percent = o.doorOffset ?? 0): Entrance {
  const side = face === 'left' || face === 'right'
  const angle = o.angle + wallAngles[face],
    dx = -Math.sin(angle),
    dz = Math.cos(angle)
  const offset = ((percent / 100) * (side ? o.d : o.w)) / 2
  const depth = (side ? o.w : o.d) / 2
  const y =
    height(m, o.x, o.z) + (o.offset ?? 0) + (['stop', 'station', 'plaza'].includes(o.kind) ? 1.05 : facade(o)?.22:.63)
  const door = { x: o.x + dx * depth + dz * offset, z: o.z + dz * depth - dx * offset, y }
  return { door, angle, face, offset: percent, step: { x: door.x + dx, z: door.z + dz, y }, length: 0 }
}

export function walkAccess(
  m: Project,
  tracks: Map<Route, Track>,
  junctions: Junction[],
  graded = m,
  paths?: Map<Route, ReturnType<typeof pathProfile>['profile']>,
): Access {
  const doors = new Map<Item, Entrance>(),
    frontages = new Map<Item,Lip>(),
    parkingMouths = new Map<Route, ParkingMouth[]>(),
    spans: WalkSpan[] = []
  for (const route of m.routes) {
    if (route.kind === 'foot' || route.kind === 'pier') {
      const path = route.kind === 'foot' ? paths?.get(route) ?? pathProfile(graded, route, tracks, m).profile : tracks.get(route)!
      for (let j = 1; j < path.length; j++) {
        const a = path[j - 1],
          b = path[j]
        spans.push({ route, a, b, width: route.w, stairs: 'steps' in b && !!b.steps })
      }
    }
    if (route.kind !== 'road' && route.kind !== 'rail') continue
    const t = tracks.get(route)!
    const nodes = junctions.filter((j) => j.links.some((l) => l.route === route))
    const crossings = crossingBands(route, nodes)
    const offsets: number[] = []
    for (const side of [-1, 1]) {
      const lane = bands(route, side).find((l) => l.kind === 'foot')
      if (!lane) continue
      const u = side * (lane.offset + 1.5)
      offsets.push(u)
      const points = t.map(p => ({ ...shift(p, u), y: p.y + sidewalkLift(route, crossings, p.length) }))
      for (let i = 1; i < t.length; i++) {
        if (nodes.some((j) => sideGap(tracks, j, route, t[i - 1], t[i], side))) continue
        spans.push({ a: points[i - 1], b: points[i], width: 3, route, elevated: isBridge(route, t[i - 1]) || isBridge(route, t[i]) })
      }
    }
    for (const { d, zebra } of streetApproaches(graded, route, t, nodes)) {
      if (!zebra) continue
      const base = atDistance(t, d)
      base.y += 0.18
      spans.push({ a: shift(base, offsets[0]), b: shift(base, offsets[1]), width: 2.4, route, crossing: true })
    }
  }

  for (const c of corners(tracks, junctions))
    if (c.kind === 'foot') {
      const pts = c.points.map((p) => ({ ...p, y: p.y + 0.18 }))
      for (let i = 1; i < pts.length; i++)
        spans.push({ route: c.route, a: pts[i - 1], b: pts[i], width: 3 })
    }
  // Limit candidates to nearby sidewalks. A road centreline, bike lane or
  // zebra crossing cannot serve as the endpoint of a private entrance.
  const lots = m.objects.filter(isBuilding)
  const roads = m.routes.filter((r) => r.kind === 'road' || r.kind === 'rail')
  for (const o of lots) {
    const driveway=o.kind==='parking'||o.kind==='konbini'
    const carAccess=driveway?parkingAccess(graded,o,tracks,junctions):undefined
    if (carAccess||o.kind==='parking'||(o.kind==='stop'&&o.attached)) {
      const lip=driveway?carAccess:frontageLip(o,tracks,junctions)
      if(!lip)continue
      frontages.set(o,lip)
      if (driveway) {
        const mouths = parkingMouths.get(lip.road) ?? []
        mouths.push({ at: lip.at, side: lip.side, half: parkingMouthHalf(o, 1000 / m.settings.size) })
        parkingMouths.set(lip.road, mouths)
      }
      const walk=bands(lip.road,lip.side).find(b=>b.kind==='foot')
      if(!walk)continue
      const center=shift(atDistance(tracks.get(lip.road)!,lip.at),lip.side*(walk.offset+1.5))
      const link={x:center.x,z:center.z,y:lip.y}
      const ent=entry(graded,o,'front',0)
      if(o.kind==='konbini'){
        ent.door.x=o.x-Math.sin(o.angle)*o.d*.073
        ent.door.z=o.z+Math.cos(o.angle)*o.d*.073
      }
      ent.door.y=driveway?parkingHeight(graded,o,lip,0,o.d/2):lip.y
      const step={x:lip.x,z:lip.z,y:lip.y+(driveway?asphaltLift:0)}
      doors.set(o,{...ent,step,link,route:lip.road,length:dist(ent.door,step)+dist(step,link)})
      continue
    }
    const limit = (o.kind==='station'?65:42) + Math.hypot(o.w, o.d) / 2
    const nearby = spans.filter(
      (s) => !s.crossing && !s.elevated && !s.stairs && Math.abs(o.x - s.a.x) < limit && Math.abs(o.z - s.a.z) < limit,
    )
    const obstacles = lots.filter((t) => t !== o && dist(o, t) < limit + Math.hypot(t.w, t.d) / 2)
    const avoid = roads.filter((r) => nearest(o, r).d < limit + r.w / 2)
    const choices =
      o.face && o.face !== 'auto' ? [o.face] : o.kind==='station' ? (['back','left','right'] as const) : (Object.keys(wallAngles) as (keyof typeof wallAngles)[])
    let best = Infinity,
      chosen = entry(facade(o)?graded:m, o, choices[0])
    // Keep centred entrances where possible. If the centre is obstructed,
    // try other positions on the facade unless the user pinned the door.
    const offsets = o.doorOffset === undefined ? [0, -35, 35, -65, 65] : [o.doorOffset]
    for (const offset of offsets) {
      if (offset !== 0 && chosen.link && chosen.offset === 0) break
      for (const f of choices) {
        const door = entry(facade(o)?graded:m, o, f, offset),
          p = door.step
        for (const s of nearby) {
          const { a, b } = s,
            dx = b.x - a.x,
            dz = b.z - a.z
          const t = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1))
          const link = { x: a.x + t * dx, z: a.z + t * dz, y: lerp(a.y, b.y, t) }
          const len = dist(p, link)
          const score =
            len +
            (s.route.accessFor && s.route.accessFor===o.id ? -12 : 0) +
            (f === (o.kind==='station'?'back':'front') ? 0 : 1.75) +
            ((o.source || o.attached) && s.route.id !== (o.source ?? o.attached) ? 6 : 0)
          if (score >= best || len > (o.kind==='station'?56:36) || Math.abs(link.y - p.y) > 0.75 + len * 0.34) continue
          const outward = -(link.x - p.x) * Math.sin(door.angle) + (link.z - p.z) * Math.cos(door.angle)
          if (outward + .001 < len * 0.28) continue
          let valid = true
          const n = Math.max(1, Math.ceil(len/1.3)), approach: GroundPoint[] = []
          const arm = Math.min(4,len*.35)
          const step = { ...p, y: lerp(p.y, link.y, 1 / (1 + len)) }
          let length = 1, prev = step
          for (let i = 0; i <= n; i++) {
            // Ease out along the wall normal before turning toward the sidewalk.
            const u=i/n, v=1-u, t=u*u*(2-u), lead=3*u*v*v*arm
            const x = lerp(p.x, link.x,t) - Math.sin(door.angle)*lead,
              z = lerp(p.z, link.z,t) + Math.cos(door.angle)*lead,
              q = { x, z },
              h = height(graded, x, z), y=lerp(step.y,link.y,u)
            if (
              !onMap(m,x,z) ||
              h < 0.1 ||
              h > y + (i===0||i===n?.12:1.6) ||
              obstacles.some((lot) => footprint(lot, q, 0.95)) ||
              avoid.some((r) => nearest(q, r).d < r.w / 2 + 0.38)
            ) {
              valid = false
              break
            }
            if (i>0 && i<n) approach.push({x,z,y:Math.max(h+.11,y)})
            length += dist(prev,q)
            prev={x,z,y}
          }
          if (!valid) continue
          best = score
          chosen = { ...door, step, approach, link, route: s.route, length }
        }
      }
    }
    doors.set(o, chosen)
  }
  return { doors, spans, frontages, parkingMouths }
}
