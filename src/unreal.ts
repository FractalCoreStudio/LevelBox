import {platforms,railCount} from './railway'
import {lightData} from './fixtures'
import { boundsOf, isPlot } from './model'
import { WalkMap, type WalkPoint } from './people'
import { Matrix4, Vector3, type Mesh, type InstancedMesh } from 'three'
import { lanePlan } from './lanes'
import { height, type Project, type Route, edgeWidth } from './model'
import { atDistance, shift, parkingBays } from './network'
import type { build } from './geometry'
import { pathProfile } from './paths'

// The UE importer reads triangle soup in cm (X,Y,Z up), float32 LE positions and linear RGBA8.
function pack(mesh: Mesh, cm: number, start = 0, end = mesh.geometry.getAttribute('position').count, transform?: Matrix4) {
  const pos = mesh.geometry.getAttribute('position'),
    col = mesh.userData.original ?? mesh.geometry.getAttribute('color')
  const bytes = new Uint8Array((end-start) * 16),
    data = new DataView(bytes.buffer), point = new Vector3()
  for (let i = start; i < end; i++) {
    const k = (i-start) * 16
    point.set(pos.getX(i),pos.getY(i),pos.getZ(i))
    if(transform)point.applyMatrix4(transform)
    data.setFloat32(k, point.x * cm, true)
    data.setFloat32(k + 4, point.z * cm, true)
    data.setFloat32(k + 8, point.y * cm, true)
    bytes[k + 12] = Math.round(col.getX(i) * 255)
    bytes[k + 13] = Math.round(col.getY(i) * 255)
    bytes[k + 14] = Math.round(col.getZ(i) * 255)
    bytes[k + 15] = 255
  }
  let binary = ''
  for (let i = 0; i < bytes.length; i += 16384)
    binary += String.fromCharCode(...bytes.subarray(i, i + 16384))
  const tex = mesh.geometry.getAttribute('uv')
  const UVs = tex
    ? Array.from({ length: end-start }, (_, i) => ({ X: tex.getX(start+i), Y: tex.getY(start+i) }))
    : undefined
  return { Layer: mesh.name, Buffer: btoa(binary), MaterialKey: mesh.userData.paint ?? mesh.name, UVs }
}
export function unrealScene(m: Project, world: ReturnType<typeof build>) {
  const cm = m.settings.size / 10
  const xyz = (x: number, z: number, y: number) => ({ X: x * cm, Y: z * cm, Z: y * cm })
  const sockets = []
  const indices = new Map<Route, number>(m.routes.map((r, i) => [r, i]))
  const socket = (
    Slot: string,
    x: number,
    z: number,
    y: number,
    angle: number,
    SocketName: string,
    OwnerIndex: number,
    dims = [0, 0, 0],
    links: number[] = [],
    style = 0,
  ) => {
    const Seed =
      (Math.imul(Math.round(x * 1000), 2654435761) ^
        Math.imul(Math.round(z * 1000), 1597334677) ^
        Math.round(style * 99991) ^
        m.settings.seed) >>>
      1
    const owner =
      OwnerIndex >= 0
        ? SocketName === 'Base' ||
          SocketName === 'Entrance' ||
          SocketName === 'Doorstep' ||
          SocketName === 'WalkConnection' ||
          SocketName === 'Roof'
          ? m.objects[OwnerIndex]
          : m.routes[OwnerIndex]
        : undefined
    const item = owner && 'x' in owner ? owner : undefined
    return {
      ObjectId: owner?.id ?? '',
      Label: item?.label ?? '',
      Usage: item?.role ?? '',
      Architecture: item?.architecture ?? '',
      Roof: item?.roof ?? 'auto',
      Slot,
      SocketName,
      OwnerIndex,
      Seed,
      Position: xyz(x, z, y),
      Yaw: (angle * 180) / Math.PI,
      Size: xyz(dims[0], dims[1], dims[2]),
      Links: links,
    }
  }
  for (const [i, o] of m.objects.entries()) {
    if(isPlot(o.kind))continue
    const y = height(['tree','lamp','bench','signpost','parking','house','shop','tower'].includes(o.kind)?world.graded:m, o.x, o.z) + (o.offset ?? 0)
    sockets.push(socket(o.palm?'palm':o.kind, o.x, o.z, y, o.angle, 'Base', i, [o.w, o.d, o.h], [], o.style))
    const entry = world.access.doors.get(o)
    if (!entry) continue
    const { door, step, link, angle } = entry
    sockets.push(socket('doorstep', step.x, step.z, step.y, angle, 'Doorstep', i))
    if (link)
      sockets.push(
        socket(
          'walkConnection',
          link.x,
          link.z,
          link.y,
          angle,
          'WalkConnection',
          i,
          [],
          [indices.get(entry.route!)!],
        ),
      )
    sockets.push(socket('entrance', door.x, door.z, door.y, angle, 'Entrance', i))
    sockets.push(socket('roof', o.x, o.z, y + o.h, o.angle, 'Roof', i))
  }
  for (const j of world.junctions) {
    sockets.push({
      ...socket(
        j.kind,
        j.x,
        j.z,
        j.y,
        j.angle,
        'Junction',
        -1,
        [0, 0, 0],
        j.links.map((l) => indices.get(l.route)!),
      ),
      Distances: j.links.map((l) => l.at * cm),
    })
  }
  const Routes = m.routes.map((r, i) => {
    const t =
      r.kind === 'river'
        ? r.points.map((p, j) => {
            const a = r.points[Math.max(j - 1, 0)],
              b = r.points[Math.min(j + 1, r.points.length - 1)]
            return {
              x: p.x,
              z: p.z,
              y: 0,
              ground: height(m, p.x, p.z),
              angle: Math.atan2(b.z - a.z, b.x - a.x),
              length: 0,
            }
          })
        : (world.tracks.get(r) ?? world.paths.get(r) ?? pathProfile(m, r).profile)
    for (const name of ['Start', 'End']) {
      const v = name === 'Start' ? t[0] : t.at(-1)!
      sockets.push(
        socket(r.kind + 'End', v.x, v.z, v.y, v.angle + (name === 'Start' ? Math.PI : 0), name, i),
      )
    }
    if (r.kind === 'road' || r.kind === 'rail') {
      for (const bay of parkingBays(r, t, world.junctions, world.access.parkingMouths.get(r)))
        sockets.push(socket('parkingBay', bay.x, bay.z, bay.y + 0.18, bay.angle, 'Parking', i))
      const gap = (r.kind === 'road' ? 2800 : 4200) / cm
      if(r.kind==='rail')for (let d = gap / 2; d < t.at(-1)!.length; d += gap) {
        if (
          world.junctions.some((j) =>
            j.links.some((l) => l.route === r && Math.abs(l.at - d) < j.radius + 3),
          )
        )
          continue
        const v = shift(atDistance(t, d), edgeWidth(r, 1) + 0.45)
        sockets.push(
          socket('catenary', v.x, v.z, v.y + 0.2, v.angle, 'Side', i),
        )
      }
    }
    if(r.lamps&&r.id)for(const f of world.lights){
      if(f.id!==r.id)continue
      const angle=f.angle-Math.PI
      sockets.push(socket('streetlight',f.x-2.16*Math.sin(angle),f.z+2.16*Math.cos(angle),f.y-6.58,angle,'Side',i))
    }
    return {
      RouteId: r.id ?? '',
      ...(r.yard?{StationOwner:r.yard}:{}),
      ...(r.accessFor?{AccessFor:r.accessFor}:{}),
      ...(r.harbor?{HarborPart:r.harbor,DeckHeightCm:(r.deck??0)*cm}:{}),
      Region: r.region ?? m.settings.country ?? 'de',
      Traffic: r.traffic ?? 'right',
      Limit: r.limit ?? (r.kind==='rail'?80:50),
      ...(r.kind==='rail'?{
        TrainCars:r.cars??3,
        Stations:platforms(m,r).map(({o,f,lane})=>({
          ObjectId:o.id,Label:o.label??'',Track:lane+1,
          DistanceCm:f*t.at(-1)!.length*cm,DwellSeconds:o.dwell??8,
        }))
      }:{}),
      Marking: r.line ?? 'dash',
      Crosswalk: r.crosswalk !== false,
      Arrows: r.arrows !== false,
      Lamps: !!r.lamps, Signals: !!r.signals, FixtureRange:[r.lightFrom??0,r.lightTo??100],
      ...(r.trail?{Trail:r.trail,TrailSeed:r.seed}:{}),
      ...(r.kind==='tunnel'?{Interior:r.interior??'road',BoreTracks:r.interior==='rail'?railCount(r):0,Ways:r.tunnelWays??'none',OpenSections:!!r.openCuts}:{}),
      Kind: r.kind,
      Width: r.w * cm,
      PointWidths: r.kind === 'river' ? r.points.map((p) => (p.width ?? r.w) * cm) : [],
      Depth: (r.depth ?? 0) * cm,
      Shore:r.shore??'natural', BeachWidth:(r.beach??12)*cm,
      BankWidth: (r.bank ?? 0) * cm,
      ForwardLines: r.kind === 'road' ? lanePlan(r).forward : 0,
      Lines: r.kind === 'rail' ? (r.tracks ?? 1) : r.kind === 'road' ? (r.lanes ?? 2) : 1,
      Support: r.base ?? 'auto',
      Branch: !!r.branch,
      Left: r.left ?? 'none',
      Right: r.right ?? 'none',
      Parking: r.parking ?? 'none',
      ParkingAngle: r.parkAngle ?? 45,
      Points: t.map((p) => xyz(p.x, p.z, p.y)),
    }
  })
  const graph = m.people?.length ? new WalkMap(m, world.tracks, world.junctions, world.access) : undefined
  const toUE = (p: WalkPoint) => xyz(p.x, p.z, p.y)
  const Characters = (m.people ?? []).map((n) => {
    const t = graph!.trip(n)
    return {
      CharacterId: n.id,
      Label: n.name,
      Role: n.role,
      Avatar: n.avatar,
      HomeId: n.home,
      GoalId: n.goal,
      HeightCm: n.cm,
      SpeedCm: n.speed,
      StartHour: n.start,
      EndHour: n.end,
      Enabled: n.enabled,
      HasSpawn: !!t.home,
      HasGoal: !!t.goal && !!t.path.length,
      Spawn: t.home ? toUE(t.home) : undefined,
      Destination: t.goal ? toUE(t.goal) : undefined,
      PreviewPath: t.path.map(toUE),
    }
  })
  // Per-object fallbacks preserve authored façades when there is no replacement mesh.
  // Reserve the fixed geometry first so a crowded tile can still use instancing.
  const Surfaces = world.root.children
    .filter((o) => o.userData.planting || !['buildings', 'forest'].includes(o.name))
    .map((o) => pack(o as Mesh, cm))
  const stations = []
  const buildings = []
  for (const mesh of world.root.children) {
    if (mesh.name!=='buildings') continue
    let start=0
    for (const {end,entity} of world.ownership.get(mesh)??[]) {
      const {id,kind}=entity
      if(id&&end>start){
        if(['station','parking','bench','lamp','signpost','stop'].includes(kind))
          stations.push({...pack(mesh as Mesh,cm,start*3,end*3),Layer:kind,MaterialKey:kind,OwnerId:id})
        else if(['house','shop','tower','konbini','fuel','plaza'].includes(kind))
          buildings.push({mesh:mesh as Mesh,start,end,id,kind})
      }
      start=end
    }
  }
  const fixedTriangles=[...Surfaces,...stations].reduce((n,s)=>n+s.Buffer.length/64,0)
  if(fixedTriangles>1_000_000)
    throw new Error('Das Unreal-Paket überschreitet eine Million Dreiecke. Bitte die Karte in kleinere Bereiche aufteilen.')
  let budget=965000-fixedTriangles
  for(const {mesh,start,end,id,kind} of buildings){
    if(end-start>budget)continue
    budget-=end-start
    stations.push({...pack(mesh,cm,start*3,end*3),Layer:kind,MaterialKey:kind,OwnerId:id})
  }
  // Provide the preview palm as an overridable fallback. Preserve the existing
  // importer budget and use native tree instances for any remaining plants.
  const matrix=new Matrix4()
  for(const child of world.root.children){
    const mesh=child as InstancedMesh
    if(child.name!=='forest'||!mesh.isInstancedMesh)continue
    const owners=world.ownership.get(mesh)
    const count=mesh.geometry.getAttribute('position').count
    if(!owners||count/3>budget)continue
    for(const {entity,end} of owners){
      if(entity.kind!=='tree'||!entity.palm||!entity.id)continue
      if(count/3>budget)break
      mesh.getMatrixAt(end-1,matrix)
      stations.push({...pack(mesh,cm,0,count,matrix),Layer:'palm',MaterialKey:'forest',OwnerId:entity.id})
      budget-=count/3
    }
  }
  return {
    Format: 'levelbox-ue-1',
    MapName: m.name,
    Hour:m.hour??14,
    Tiles:{...boundsOf(m),left:m.tiles?.left??0,right:m.tiles?.right??0,top:m.tiles?.top??0,bottom:m.tiles?.bottom??0,plots:m.tiles?.plots},
    Lights:lightData(m,world.lights),
    Characters,
    Images: m.images ?? {},
    Quests: (m.quests ?? []).map((q) => ({ QuestId: q.id, Label: q.name, Steps: q.steps, Objectives:q.notes??[], Description:q.description??'' })),
    Seed: m.settings.seed,
    Routes,
    Sockets: sockets,
    Surfaces: [...Surfaces,...stations],
  }
}
