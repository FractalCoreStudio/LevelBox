import {crossingGrips,type CrossingGrip,type CrossingEdit} from './intersections'
import {Drive} from './rides'
import {RailPassenger} from './rail-passenger'
import {activeTravel,railControls} from './ride-hud'
import { SnapChoice, drawSnap } from './snapping'
import {Mobility} from './mobility'
import { previewLine,coast as closedPath,ring } from './curves'
import type { Knot } from './model'
import {Glow} from './fixtures'
import { boundsOf, isPlot, onMap } from './model'
import { Survey } from './survey'
import { boreFloor } from './tunnels'
import { pickRiver, bankNormal } from './rivers'
import { Crowd } from './crowd'
import { RailSignals, services, stationName, type Train } from './railway'
import { railcar, stationFloor } from './geometry'
import {platformEnd,type PlatformEnd,type PlatformResizePreview} from './hubs'
import { StreetFleet } from './street-fleet'
import { surfaceBelow } from './walk-surface'
import { styleWorld, type Look } from './display'
import { roadProfile, type Junction } from './network'
import { knots, routeType, cubic, lever, footprint, isBuilding } from './planning'
import { pathProfile } from './paths'
import * as T from 'three'
import { layerOf,build, roofProfile, sharedTreeGeometry, type Layer, type Track } from './geometry'
import { type Project, type Entity, type Point, type Route, clamp, height, lerp, dist } from './model'

import {inland} from './beach'
export type Grip = {
  beachSide?:'width'|'shelf'
  i: number
  kind: 'anchor' | 'incoming' | 'outgoing' | 'plus' | 'width'
  normal?: Point
  width?: number
  p: Point
  x: number
  y: number
}
function free(group: T.Object3D) {
  group.traverse((o) => {
    if (o instanceof T.Mesh || o instanceof T.Line) {
      if (o instanceof T.InstancedMesh) {
        o.dispose()
        if (sharedTreeGeometry(o)) return
      }
      o.geometry.dispose()
      o.material.dispose()
    }
  })
  group.clear()
}
const PI = Math.PI
export class View {
  crowd: Crowd
  scene = new T.Scene()
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 14000)
  renderer: T.WebGLRenderer
  grid = new T.GridHelper(18000, 360, 0x646e79, 0x646e79)
  world: ReturnType<typeof build>
  private pathPoints: Map<Route, Point[]>
  guides = document.createElement('canvas')
  readonly streetFleet = new StreetFleet()
  cars = this.streetFleet.root
  hidden = new Set<Layer>()
  azimuth = 0.5
  tilt = 0.67
  zoom = 1
  focus = new T.Vector3()
  plan = false
  running = false
  mobility?:Mobility
  trains: {train:Train; cars:T.Mesh[]}[]=[]
  trainIndex=0
  followTrain=false
  hideTrainHUD=false
  railRate=1
  private rollingStock=new T.Group()
  private simReady=false
  private lastRailUpdate=0
  private crossings:Junction[]=[]
  private signals=new RailSignals([],1)
  ray = new T.Raycaster()
  scale = 1
  updateHUD = () => {}
  private lamp = new T.DirectionalLight(0xfff3dc, 2.21)
  private pending = false
  survey = new Survey()
  crossingMode=false
  intersections:(CrossingGrip & {x:number;yScreen:number})[]=[]
  movingCross?:CrossingEdit
  hitCross(x:number,y:number){
    return this.intersections.find(g=>Math.hypot(g.x-x,g.yScreen-y)<(g.arm?8:10))
  }
  grips: Grip[] = []
  harborDraft:import('./model').Route[]=[]
  islandOutline:Point[]=[]
  canConfirmIsland=false
  handles:{x:number;y:number;cx:number;cy:number;axis:'w'|'h'|'d'|'all'|'yaw';u:number;v:number}[]=[]
  grab(x:number,y:number){return this.handles.find(g=>Math.hypot(g.x-x,g.y-y)<11)}
  platformEnds:{x:number;y:number;end:PlatformEnd;u:number;v:number;pixelsPerUnit:number}[]=[]
  platformResize?:PlatformResizePreview & {end:PlatformEnd}
  hitPlatformEnd(x:number,y:number){return this.platformEnds.find(g=>Math.hypot(g.x-x,g.y-y)<14)}
  endTips: {x:number;y:number;i:number}[] = []
  section?: number
  sectionHover?: number
  active = 0
  highlight=new Set<string>()
  hits:{x:number;y:number;entity:Entity;i:number}[]=[]
  readonly snaps = new SnapChoice()
  snapEdit = false
  private simpleTarget?:Point
  set snapTarget(p:Point|undefined){
    this.simpleTarget=p
    this.snaps.reset()
    this.snapEdit=false
  }
  get snapTarget(){return this.simpleTarget}
  questStops:(Entity|undefined)[]=[]
  hitGuide(x:number,y:number){
    const top=this.canvas.getBoundingClientRect().top
    let best=10, hit:typeof this.hits[number]|undefined
    for(const v of this.hits){
      const d=Math.hypot(x-v.x,y-top-v.y)
      if(d<best){best=d;hit=v}
    }
    return hit
  }
  sky = new T.HemisphereLight(0xe4f0ff, 0xded3ce, 1.92)
  eye = new T.PerspectiveCamera(69, 1, 0.05, 2800)
  drive=new Drive()
  passenger=new RailPassenger(this)
  walking = false
  aim = 0
  pitch = 0
  held = new Set<string>()
  look: Look = 'contour'
  glow=new Glow()
  hour = 14
  night = { value: 0 }
  cycle = false
  clock = 0
  lastShadow = -10
  onTime = () => {}
  // Keep the sun direction fixed while fitting the shadow texels to the
  // inspected neighbourhood. Snap changes so panning doesn't shimmer.
  private fitShadows() {
    const shadow = this.lamp.shadow,
      camera = shadow.camera
    const radius = this.walking
      ? 140
      : this.zoom < 4
        ? 790
        : this.zoom < 10
          ? 490
          : this.zoom < 23
            ? 228
            : this.zoom < 60
              ? 108
              : 48
    const target = this.lamp.target.position
    const p = this.walking ? this.eye.position : this.focus
    const x = radius === 790 ? 0 : p.x,
      z = radius === 790 ? 0 : p.z
    const y = radius === 790 ? 0 : Math.max(p.y, height(this.project, x, z))
    if (camera.right === radius && Math.hypot(target.x - x, target.z - z, target.y - y) < radius * 0.2)
      return
    this.lamp.position.sub(target)
    target.set(x, y, z)
    this.lamp.position.add(target)
    Object.assign(camera, { left: -radius, right: radius, top: radius, bottom: -radius })
    camera.updateProjectionMatrix()
    shadow.normalBias = radius * 0.0009
    shadow.bias = -radius * 0.00000062
    this.renderer.shadowMap.needsUpdate = true
  }
  style(look = this.look) {
    this.look = look
    styleWorld(this.project, this.world, look, () => this.draw(), this.night)
    this.draw()
  }
  light(hour: number) {
    this.project.hour=hour
    this.hour = hour
    const a = ((hour - 6) * Math.PI) / 12,
      sun = Math.sin(a),
      day = clamp(sun * 2.7 + 0.23)
    this.night.value = 1 - day
    this.sky.intensity = 0.52 + day * 0.93
    this.sky.color.setHex(0x7796d6).lerp(new T.Color(0xd3e5ff), day)
    this.sky.groundColor.setHex(0x606f91).lerp(new T.Color(0xded3ce), day)
    this.lamp.intensity = 0.38 + day * 2.45
    this.lamp.color.setHex(sun < -0.12 ? 0x9ebdff : 0xff9f64).lerp(new T.Color(0xfff5e1), clamp(sun * 1.6))
    this.lamp.position
      .set(1050 * Math.cos(a), Math.max(240, 990 * Math.abs(sun)), 390)
      .add(this.lamp.target.position)
    if (!this.cycle || Math.abs(this.lastShadow - hour) > 0.25) {
      this.renderer.shadowMap.needsUpdate = true
      this.lastShadow = hour
    }
    if (this.walking) {
      const bg = new T.Color(0x15233b).lerp(new T.Color(0xc0d9e8), day)
      this.scene.background = bg
      this.scene.fog = new T.FogExp2(bg, 0.00145)
    }
    this.onTime()
    this.draw()
  }
  // In an orthographic close-up a neighbouring facade can hide the entire
  // subject. Check the line of sight from the subject before moving the camera.
  clearSight() {
    const buildings = this.world.root.children.filter((o) => o.visible && o.name === 'buildings')
    const ray = new T.Raycaster()
    const origin = this.focus.clone()
    origin.y -= (0.4 * 1000) / this.project.settings.size
    for (const tilt of [this.tilt, 0.62, 0.9, 1.15]) {
      for (const i of [0, 1, -1, 2, -2, 3, -3, 4]) {
        const yaw = this.azimuth + (i * PI) / 4
        const dir = new T.Vector3(
          Math.sin(yaw) * Math.cos(tilt),
          Math.sin(tilt),
          Math.cos(yaw) * Math.cos(tilt),
        )
        ray.set(origin.clone().addScaledVector(dir, 2600), dir.negate())
        ray.far = 2599.98
        if (!ray.intersectObjects(buildings, false).length) {
          this.azimuth = yaw
          this.tilt = tilt
          return
        }
      }
    }
  }
  groundAt(x: number, z: number, from = 2000) {
    // Downward cast against walkable surfaces only. Avoid teleporting to a deck overhead.
    const floor=stationFloor(this.world.stations,{x,z},from-1700/this.project.settings.size)
    return floor??Math.max(height(this.world.graded, x, z), surfaceBelow(this.world.root.children,x,z,from))
  }
  walk(p?: Point, alt?: number) {
    this.walking = !!p
    activeTravel(p?this.drive.mode:undefined)
    if(!p)this.passenger.leave()
    if(!p){this.drive.leave();if(this.mobility){this.mobility.riding?.shuttle.leave();this.mobility.riding=undefined}}
    this.held.clear()
    if (p) {
      this.aim = this.plan ? 0 : this.azimuth
      this.pitch = -0.1
      this.eye.position.set(p.x, (alt ?? this.groundAt(p.x, p.z)) + 1700 / this.project.settings.size, p.z)
      this.eye.aspect = this.canvas.clientWidth / this.canvas.clientHeight
      this.eye.updateProjectionMatrix()
      this.light(this.hour)
    } else {
      this.scene.background = null
      this.scene.fog = null
    }
    document.body.classList.toggle('walking', !!p)
    this.grid.visible = !p && !!document.querySelector('[data-a="grid"].on')
    this.draw()
  }
  stride(dt: number) {
    if(this.drive.mode!=='walk'){this.drive.tick(this,dt);return}
    const held = (s: string) => Number(this.held.has(s)),
      forward = held('w') - held('s'),
      side = held('d') - held('a')
    this.aim += (held('arrowleft') - held('arrowright')) * dt * 1.7
    this.pitch = clamp(this.pitch + (held('arrowup') - held('arrowdown')) * dt, -1.47, 1.47)
    this.eye.rotation.set(this.pitch, this.aim, 0, 'YXZ')
    if (!forward && !side) return
    const a = this.aim,
      unit = 1000 / this.project.settings.size,
      step = (dt * unit * (held('shift') ? 12 : 4.8)) / Math.hypot(forward, side)
    const p = this.eye.position,
      x = clamp(p.x + step * (side * Math.cos(a) - forward * Math.sin(a)), boundsOf(this.project).min+1,boundsOf(this.project).max-1),
      z = clamp(p.z - step * (side * Math.sin(a) + forward * Math.cos(a)), boundsOf(this.project).north+1,boundsOf(this.project).south-1)
    const deck = stationFloor(this.world.stations,{x,z},p.y-1.7*unit) ?? boreFloor(this.world.tracks, x, z, p.y - 1.7 * unit, height(this.project, x, z))
    if (
      deck === undefined &&
      this.project.objects.some(
        (o) =>
          isBuilding(o) &&
          !['stop', 'station', 'parking', 'plaza'].includes(o.kind) &&
          footprint(o, { x, z }, 1.2) &&
          (!footprint(o, p, 1.2) || dist({ x, z }, o) <= dist(p, o)),
      )
    )
      return
    const y = (deck ?? this.groundAt(x, z, p.y)) + 1.7 * unit
    if ((deck === undefined && y < unit * 1.68) || Math.abs(y - p.y) > unit * 1.4) return
    const motion=this.mobility?.motion
    if(motion&&!motion.traverse(motion.player,{x:p.x,y:p.y-1.7*unit,z:p.z,angle:0},{x,y:y-1.7*unit,z,angle:0},.29*unit,.29*unit))return
    p.set(x, y, z)
  }
  constructor(
    public canvas: HTMLCanvasElement,
    public project: Project,
  ) {
    this.focus.x=boundsOf(project).center
    this.focus.z=boundsOf(project).centerZ
    this.hour=project.hour??14
    this.renderer = new T.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    })
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.shadowMap.type = T.PCFSoftShadowMap
    this.lamp.position.set(-620, 880, 370)
    this.lamp.castShadow = true
    Object.assign(this.lamp.shadow.camera, {
      left: -750,
      right: 750,
      bottom: -750,
      top: 750,
      near: 50,
      far: 2400,
    })
    this.lamp.shadow.mapSize.set(2048, 2048)
    this.lamp.shadow.radius = 2
    this.scene.add(this.lamp, this.lamp.target, this.sky)
    this.grid.position.y = -55
    this.grid.material.transparent = true
    this.grid.material.opacity = 0.19
    this.scene.add(this.grid, this.cars, this.rollingStock)
    this.guides.id = 'guides'
    canvas.after(this.guides)
    this.world = build(project)
    this.pathPoints = new Map([...this.world.paths.keys()].map(r => [r, r.points]))
    this.glow.reset(this.scene,this.world.lights,this.night)
    this.crowd = new Crowd(this)
    this.crowd.refresh()
    this.scene.add(this.world.root)
    this.renderer.shadowMap.needsUpdate = true
    window.addEventListener('resize', () => this.resize())
    canvas.addEventListener('webglcontextrestored', () => this.refresh())
    this.resize()
    this.style()
    this.light(this.hour)
  }
  refresh(m = this.project) {
    this.project = m
    this.scene.remove(this.world.root)
    free(this.world.root)
    this.world = build(m)
    this.pathPoints = new Map([...this.world.paths.keys()].map(r => [r, r.points]))
    this.glow.reset(this.scene,this.world.lights,this.night)
    this.scene.add(this.world.root)
    this.style()
    this.visibility()
    this.crowd.refresh()
    this.simReady=false
    if(this.passenger.riding)this.walk()
    this.passenger.reset()
    this.trains=[]
    if(this.mobility){this.scene.remove(this.mobility.root);free(this.mobility.root);this.mobility=undefined}
    this.streetFleet.reset()
    free(this.rollingStock)
    this.crossings=this.world.junctions.filter(j=>j.kind==='crossing')
    if (this.running) this.traffic(true)
    else this.trainHUD()
  }
  visibility() {
    for (const obj of this.world.root.children) obj.visible = !this.hidden.has(obj.name as Layer)
    this.mobility?.visible()
    this.cars.visible = !this.hidden.has('road')
    this.rollingStock.visible = !this.hidden.has('rail')
    this.trainHUD()
    this.renderer.shadowMap.needsUpdate = true
    this.draw()
  }
  resize() {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight
    this.renderer.setPixelRatio(Math.min(2, Math.max(1.25, devicePixelRatio)))
    this.renderer.setSize(w, h, false)
    this.eye.aspect = w / h
    this.eye.updateProjectionMatrix()
    this.guides.width = w * this.renderer.getPixelRatio()
    this.guides.height = h * this.renderer.getPixelRatio()
    this.position()
  }
  position() {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight
    const panel = document.querySelector<HTMLElement>('#inspector')!
    const dock = panel && panel.offsetWidth && w >= 860 ? panel.offsetWidth + 20 : 0
    const right = dock + 14,
      left = w >= 700 ? 81 : 14
    const width = w - left - right
    const elev = this.plan ? PI / 2 - 0.00001 : this.tilt
    const yaw = this.plan ? 0 : this.azimuth
    const bounds=boundsOf(this.project)
    const projectedWidth=this.plan?bounds.cols:Math.abs(Math.cos(yaw))*bounds.cols+Math.abs(Math.sin(yaw))*bounds.rows
    const projectedHeight=this.plan?bounds.rows:(Math.abs(Math.cos(yaw))*bounds.rows+Math.abs(Math.sin(yaw))*bounds.cols)*Math.sin(elev)
    const scale=this.zoom*Math.min(width/(70+1000*projectedWidth),(h-(w<700?146:70))/(this.plan?70+1000*projectedHeight:270+1000*projectedHeight))
    this.scale = scale
    const cx = (w + left - right) / 2,
      cy = h * 0.5 + (w < 700 ? -18 : this.plan ? -19 : -5)
    Object.assign(this.camera, {
      left: -cx / scale,
      right: (w - cx) / scale,
      top: cy / scale,
      bottom: -(h - cy) / scale,
    })
    this.camera.position
      .set(Math.sin(yaw) * Math.cos(elev), Math.sin(elev), Math.cos(yaw) * Math.cos(elev))
      .multiplyScalar(2600+350*(boundsOf(this.project).count-1))
      .add(this.focus)
    this.camera.lookAt(this.focus)
    this.camera.updateProjectionMatrix()
    this.camera.updateMatrixWorld()
    this.drawGuides()
    this.updateHUD()
    this.draw()
  }
  pan(dx: number, dy: number) {
    if(this.followTrain){this.followTrain=false;this.trainHUD()}
    const t = this.plan ? 0 : this.azimuth
    const u = -dx / this.scale,
      v = -dy / this.scale / (this.plan ? 1 : Math.sin(this.tilt))
    this.focus.x = clamp(this.focus.x + u * Math.cos(t) + v * Math.sin(t), boundsOf(this.project).min-150,boundsOf(this.project).max+150)
    this.focus.z = clamp(this.focus.z - u * Math.sin(t) + v * Math.cos(t), boundsOf(this.project).north-150,boundsOf(this.project).south+150)
    this.position()
  }
  reset() {
    this.followTrain=false
    this.trainHUD()
    this.focus.set(boundsOf(this.project).center,0,boundsOf(this.project).centerZ)
    this.azimuth = 0.5
    this.tilt = 0.67
    this.zoom = 1
    this.position()
  }
  magnify(factor: number, x?: number, y?: number) {
    const old = this.zoom
    this.zoom = clamp(this.zoom * factor, 0.48, 380)
    if (x === undefined || y === undefined) {
      this.position()
      return
    }
    // Pan once in old-scale pixels. The viewport centre is invariant under
    // zoom. This avoids drawing every guide at an intermediate camera pose.
    const c = this.camera, shift = old / this.zoom - 1, rect = this.canvas.getBoundingClientRect()
    this.pan(
      (x - rect.left + c.left * this.scale) * shift,
      (y - rect.top - c.top * this.scale) * shift,
    )
  }
  pick(x: number, y: number, objects = false) {
    const rect = this.canvas.getBoundingClientRect()
    this.ray.setFromCamera(
      new T.Vector2(((x - rect.left) / rect.width) * 2 - 1, 1 - ((y - rect.top) / rect.height) * 2),
      this.camera,
    )
    if (!objects) {
      // Walk the height field along the orthographic ray, then refine the first crossing.
      const { origin, direction } = this.ray.ray
      const position = (y: number) => {
        const t = (y - origin.y) / direction.y
        return { x: origin.x + t * direction.x, z: origin.z + t * direction.z }
      }
      const floor = this.hidden.has('water') ? -36 : 0
      const step = Math.abs(direction.y) * 4
      for (let y = 391; y >= floor - step; y -= step) {
        const p = position(y)
        if (
          !onMap(this.project,p.x,p.z) ||
          y > Math.max(floor, height(this.project, p.x, p.z))
        )
          continue
        let a = y,
          b = y + step
        for (let i = 0; i < 8; i++) {
          const mid = (a + b) / 2,
            { x, z } = position(mid)
          if (mid > Math.max(floor, height(this.project, x, z))) b = mid
          else a = mid
        }
        const pt = position(a)
        return { p: { x: clamp(pt.x,boundsOf(this.project).min,boundsOf(this.project).max), z: clamp(pt.z,boundsOf(this.project).north,boundsOf(this.project).south) }, entity: undefined, y: a }
      }
      return
    }
    const targets = this.world.root.children.filter((o) => o.visible)
    const hit = this.ray.intersectObjects(targets, false)[0]
    if (!hit) return
    const ranges = this.world.ownership.get(hit.object)
    const entity =
      hit.instanceId !== undefined
        ? ranges?.[hit.instanceId]?.entity
        : ranges?.find((it) => it.end > hit.faceIndex!)?.entity
    const p = { x: hit.point.x, z: hit.point.z }
    const river =
      !entity && !this.hidden.has('water') && Math.abs(hit.point.y) < 1
        ? pickRiver(this.project, p, 3 / this.scale)
        : undefined
    return { p, entity: entity ?? river, y: hit.point.y }
  }
  snapScreen(x:number,y:number) {
    const rect=this.canvas.getBoundingClientRect()
    const p={x:x-rect.left,z:y-rect.top}
    const origin=new T.Vector3(2*p.x/rect.width-1,1-2*p.z/rect.height,0).unproject(this.camera)
    const direction=this.camera.getWorldDirection(new T.Vector3())
    const pos=new T.Vector3()
    return {
      p,
      project:(target:Point,height:number)=>{
        pos.set(target.x,height,target.z).project(this.camera)
        return {x:(1+pos.x)*rect.width*.5,z:(1-pos.y)*rect.height*.5}
      },
      atHeight:(height:number)=>{
        const step=(height-origin.y)/direction.y
        return {x:origin.x+step*direction.x,z:origin.z+step*direction.z}
      },
    }
  }
  // Guides are projected separately so cursor movement doesn't redraw the entire map.
  private guide: { pen?: { k: Knot[]; smooth: boolean; active: number;band?:number;closed?:boolean;river?:boolean;stops?:boolean }; object: Entity | null; points: Point[]; radius: number } = {
    object: null,
    points: [],
    radius: 0,
  }
  outline(object: Entity | null, points: Point[] = [], radius = 0, pen?: { k: Knot[]; smooth: boolean; active: number;band?:number;closed?:boolean;river?:boolean;stops?:boolean }) {
    this.guide = { object, points, radius, pen }
    this.drawGuides()
  }
  private drawGuides() {
    const ctx = this.guides.getContext('2d')!
    const { object, points, radius, pen } = this.guide
    const width = this.canvas.clientWidth,
      h = this.canvas.clientHeight
    const ratio = this.guides.width / width
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.clearRect(0, 0, width, h)
    this.intersections=[]
    this.grips = []
    this.handles=[]
    this.platformEnds=[]
    this.endTips = []
    const pos = new T.Vector3()
    const project = (p: Point, y = Math.max(0, height(this.project, p.x, p.z)) + 1.8) => {
      pos.set(p.x, y, p.z).project(this.camera)
      return [(1 + pos.x) * width * 0.5, (1 - pos.y) * h * 0.5] as const
    }
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    this.hits=[]
    ctx.save()
    const mark=(entity:Entity,xy:readonly [number,number],i:number,r:number)=>{
      const [x,y]=xy
      if(x<-10||x>width+10||y<-10||y>h+10)return
      this.hits.push({x,y,entity,i})
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#19241b';ctx.fill()
      ctx.strokeStyle='#c1ff7f';ctx.lineWidth=1.6;ctx.stroke()
    }
    for(const route of [...this.project.routes,...(this.project.shapes??[])]){
      if(route.shape?(route===object||!(this.highlight.has(route.shape)||this.highlight.has('block')&&['park','court','pond','district'].includes(route.shape))):route.yard || route===object||!(this.highlight.has(route.kind)||(route.harbor&&this.highlight.has('harbor')))||this.hidden.has(layerOf(route)))continue
      const path=this.world.tracks.get(route)
      const pixel=(p:Point)=>{
        if(route.kind==='river')return project(p,.25)
        if(!path?.length)return project(p)
        let q=path[0]
        for(const v of path)if(dist(p,v)<dist(p,q))q=v
        return project(p,q.y+.25)
      }
      ctx.beginPath()
      const line=path?.length?path:route.points
      line.forEach((v,i)=>{
        const [x,y]=project(v,'y' in v?v.y as number:route.kind==='river'?.25:undefined)
        if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)
      })
      ctx.lineWidth=4.8;ctx.strokeStyle='rgba(15,26,21,.58)';ctx.stroke()
      ctx.lineWidth=2;ctx.strokeStyle=route.kind==='river'?'#6df0ff':'#bcfa71';ctx.stroke()
      const controls=knots(route)
      controls.forEach((v,i)=>mark(route,pixel(v),i,i===0||i===controls.length-1?4.6:2.7))
    }
    for(const item of this.project.objects){
      if(!this.highlight.has(item.kind)||this.hidden.has(layerOf(item))||item===object)continue
      const altitude=height(this.project,item.x,item.z)+(item.offset??0)
      mark(item,project(item,altitude+item.h*.75),0,item.kind==='tree'?2.4:4.7)
    }
    if (!this.hidden.has('rail') && (this.highlight.has('rail') || this.trains.length || object?.kind==='station' || object?.kind==='rail')) {
      ctx.font='600 12px "Inter Variable", sans-serif'
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      for (const o of this.project.objects) {
        if(o.kind!=='station' || this.hidden.has('buildings'))continue
        const [x,y]=project(o,height(this.project,o.x,o.z)+(o.offset??0)+o.h)
        const label=stationName(o)
        const w=Math.min(158,ctx.measureText(label).width+18)
        const top=y-26-Math.min(this.scale*o.d*.5,36)
        ctx.beginPath()
        ctx.roundRect(x-w/2,top,w,21,5)
        ctx.fillStyle=o.attached?'#103952ed':'#442c1ded'
        ctx.fill()
        ctx.fillStyle=o.attached?'#b4efff':'#ffc27a'
        ctx.fillText(label,x,top+11,w-10)
        this.hits.push({x,y:top+10,entity:o,i:0})
      }
    }
    let previous:readonly [number,number]|undefined
    this.questStops.forEach((o,i)=>{
      if(!o||!('x' in o)){previous=undefined;return}
      const pt=project(o,height(this.project,o.x,o.z)+o.h+2)
      if(previous){
        ctx.beginPath();ctx.moveTo(...previous);ctx.lineTo(...pt)
        ctx.setLineDash([6,4]);ctx.strokeStyle='#ffda7c';ctx.lineWidth=2.8;ctx.stroke();ctx.setLineDash([])
      }
      previous=pt
      ctx.beginPath();ctx.arc(...pt,12,0,Math.PI*2);ctx.fillStyle='#ffda7c';ctx.fill()
      ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.fillStyle='#152118';ctx.fillText(String(i+1),...pt)
    })
    if(this.snapTarget){
      const pt=project(this.snapTarget)
      ctx.beginPath();ctx.arc(...pt,11,0,Math.PI*2);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke()
      ctx.strokeStyle='#328b25';ctx.lineWidth=2;ctx.stroke()
    }
    ctx.restore()
    this.survey.draw(
      ctx,
      this.project,
      this.world.tracks,
      project,
      object,
      this.canvas.getBoundingClientRect().top,
      this.grips,
      !this.hidden.has('road'),
    )
    if(this.harborDraft.length) {
      ctx.save()
      for(const r of this.harborDraft){
        ctx.beginPath()
        for(const p of r.points)ctx.lineTo(...project(p,r.deck))
        ctx.lineWidth=Math.max(3,r.w*this.scale)
        ctx.strokeStyle=r.harbor==='breakwater'?'#ffcb74':'#9dffd8'
        ctx.stroke()
      }
      ctx.restore()
    }
    const confirm=document.getElementById('island-ok')
    if(confirm) {
      const coast=this.survey.island && this.islandOutline
      confirm.hidden=!(coast?.length && this.canConfirmIsland && !this.walking)
      if(!confirm.hidden && coast) {
        const xy=coast.map(p=>project(p))
        const xs=xy.map(v=>v[0]),ys=xy.map(v=>v[1])
        const middle=(Math.min(...xs)+Math.max(...xs))/2
        confirm.style.left=clamp(middle,92,width-(width>860?408:92))+'px'
        confirm.style.top=clamp(Math.max(...ys)+23+this.canvas.getBoundingClientRect().top,82,innerHeight-100)+'px'
      }
    }
    if (pen) {
      const { k, smooth, active } = pen
      ctx.save()
      ctx.beginPath()
      const curve=pen.closed?closedPath(k):pen.stops?k:previewLine(k,smooth)
      if(pen.band&&curve.length>1){
        const edge=(side:number)=>curve.map((p,i)=>{
          const n=bankNormal(curve,i)
          return project({x:p.x+side*n.x*pen.band!/2,z:p.z+side*n.z*pen.band!/2})
        })
        for(const p of [...edge(1),...edge(-1).reverse()])ctx.lineTo(...p)
        ctx.closePath();ctx.fillStyle=pen.river?'#27c4f657':'#fed29440';ctx.fill()
        ctx.strokeStyle=pen.river?'#79f5ff':'#fed294';ctx.lineWidth=1.5;ctx.stroke()
        ctx.beginPath()
      }
      for(const p of curve)ctx.lineTo(...project(p))
      if(pen.closed){ctx.closePath();ctx.fillStyle='#beff623b';ctx.fill()}
      if(pen.river||pen.stops)ctx.setLineDash([8,4])
      ctx.strokeStyle = '#13232b'
      ctx.lineWidth = 5
      ctx.stroke()
      ctx.strokeStyle = '#c1ff62'
      ctx.lineWidth = 2.4
      ctx.stroke()
      const dot = (p: Point, size: number, color: string) => {
        ctx.beginPath()
        ctx.arc(...project(p), size, 0, PI * 2)
        ctx.fillStyle = color
        ctx.fill()
        ctx.strokeStyle = '#12202a'
        ctx.lineWidth = 1.6
        ctx.stroke()
      }
      ctx.setLineDash([])
      const anchor = k[active]
      if (anchor&&!pen.stops) for (const side of ['incoming', 'outgoing'] as const) {
        if (!anchor[side]) continue
        const p = lever(k, active, side, smooth)
        ctx.beginPath()
        ctx.moveTo(...project(anchor))
        ctx.lineTo(...project(p))
        ctx.strokeStyle = '#86deff'
        ctx.lineWidth = 1.8
        ctx.stroke()
        dot(p, 4.8, '#86deff')
      }
      k.forEach((p,i)=>{
        const numbered=pen.river||pen.stops
        dot(p,numbered?9:5,i===active?'#beff62':i>active?'#83eaff':'#fff')
        if(numbered){
          const [x,y]=project(p)
          ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillStyle='#102029'
          ctx.fillText(i>active?'+':String(i+1),x,y+3.6)
          if(!i){ctx.strokeStyle='#13242d';ctx.lineWidth=3;const text=pen.river?'Quelle':'Start'
            ctx.strokeText(text,x,y-14);ctx.fillStyle='#fff';ctx.fillText(text,x,y-14)}
        }
      })
      ctx.restore()
    }
    const marker=()=>drawSnap(ctx,this.snaps,project,width,h,this.snapEdit)
    if ((!points.length && !object && !this.crossingMode) || object?.kind === 'tunnel') return marker()
    ctx.beginPath()
    function line(pts: Point[], loop = false) {
      pts.forEach((v, i) => {
        const [x, y] = project(v)
        if (!i) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      if (loop) ctx.closePath()
    }
    // The line and its controls must agree on height, including stairs and raised bike paths.
    let guideTrack:readonly (Point & {y:number})[]=[]
    if (object && 'points' in object) {
      if (object.kind === 'river') {
        // Draw both proposed banks while editing, even before the mesh refresh on release.
        for (const side of [-1, 1]) {
          ctx.beginPath()
          object.points.forEach((v, i) => {
            const n = bankNormal(object.points, i),
              r = (side * (v.width ?? object.w)) / 2
            const xy = project({ x: v.x + n.x * r, z: v.z + n.z * r }, 0.25)
            if (!i) ctx.moveTo(...xy)
            else ctx.lineTo(...xy)
          })
          ctx.strokeStyle = '#083e4baa'
          ctx.lineWidth = 3.4
          ctx.stroke()
          ctx.strokeStyle = '#81fff2'
          ctx.lineWidth = 1.6
          ctx.stroke()
        }
        ctx.beginPath()
        object.points.forEach((v, i) => {
          const a = project(v, 0.25)
          if (i) ctx.lineTo(...a)
          else ctx.moveTo(...a)
        })
      } else if(object.shape){
        line(object.points,object.shape!=='ridge'&&object.shape!=='beach')
        if(object.shape!=='ridge'&&object.shape!=='beach'){ctx.fillStyle=object.shape==='clearing'?'#ffbf6a40':'#baff5935';ctx.fill()}
      } else if (object.kind === 'foot' || object.kind === 'bike') {
        // The stored profile includes road joins and earthwork underneath the visible deck.
        // During a drag, the editor replaces the sampled points before rebuilding the mesh.
        guideTrack = this.pathPoints.get(object) === object.points
          ? this.world.paths.get(object)!
          : pathProfile(this.project, object, this.world.tracks).profile
        guideTrack.forEach((v, i) => {
          const [x, y] = project(v, v.y + 0.1)
          if (!i) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        })
      } else {
        const track =
          routeType(object) && object.points.length > 1
            ? roadProfile(this.project, object)
            : this.world.tracks.get(object)
        if (track && track.length && dist(track[0], object.points[0]) < 0.001) {
          guideTrack=track
          track.forEach((v, i) => {
            const [x, y] = project(v, v.y + 0.2)
            if (!i) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          })
        } else line(object.points)
      }
    } else if (object && isPlot(object.kind)) {
      const c=Math.cos(object.angle), s=Math.sin(object.angle)
      const local=(u:number,v:number)=>({x:object.x+c*u-s*v,z:object.z+s*u+c*v})
      const {w,d}=object
      const edge=(u:number,v:number,a:number,b:number) => {
        const n=Math.ceil(Math.hypot(a-u,b-v)/5)
        return Array.from({length:n+1},(_,i)=>local(u+(a-u)*i/n,v+(b-v)*i/n))
      }
      if(object.kind==='meadow') line(Array.from({length:64},(_,i)=>
        local(w*Math.cos(i*PI/32)/2,d*Math.sin(i*PI/32)/2)),true)
      else {
        for(const sign of [-1,1]) {
          line(edge(-w/2,sign*d/2,w/2,sign*d/2))
          line(edge(sign*w/2,-d/2,sign*w/2,d/2))
        }
        if(object.kind==='field' && object.crop!=='soil' && !this.project.objects.includes(object)){
          const gap=d/Math.max(1,Math.round(d/(object.rowGap??4)))
          for(let v=-d/2+gap/2;v<d/2;v+=gap*Math.max(1,Math.ceil(14/(gap*this.scale)))) line(edge(-w/2,v,w/2,v))
        }
      }
    } else if (object) {
      const o = object.kind==='station' ? this.platformResize?.site ?? object : object,
        cos = Math.cos(o.angle),
        sin = Math.sin(o.angle),
        alt = height(this.project, o.x, o.z) + (o.offset ?? 0)
      const corners = [
        [-1, -1],
        [-1, 1],
        [1, 1],
        [1, -1],
      ].map(([u, v]) => ({
        x: o.x + (cos * u * o.w - sin * v * o.d) / 2,
        z: o.z + (sin * u * o.w + cos * v * o.d) / 2,
      }))
      // Only outline the projected silhouette. Back edges used to cut
      // straight through the selected facade and its doorway.
      const cloud = corners.flatMap((c) => [project(c, alt), project(c, alt + o.h)])
      const roof = roofProfile(o)
      if (roof) {
        for (const s of [-1, 1]) {
          const u = s * (roof.L - roof.inset)
          cloud.push(project({ x: o.x + cos * u, z: o.z + sin * u }, alt + roof.peak))
        }
      }
      cloud.sort((a, b) => a[0] - b[0] || a[1] - b[1])
      const chain = (points: typeof cloud) => {
        const out: typeof cloud = []
        for (const p of points) {
          while (out.length >= 2) {
            const a = out.at(-2)!,
              b = out.at(-1)!
            if ((b[0] - a[0]) * (p[1] - a[1]) > (b[1] - a[1]) * (p[0] - a[0])) break
            out.pop()
          }
          out.push(p)
        }
        out.pop()
        return out
      }
      const outline = [...chain(cloud), ...chain(cloud.reverse())]
      outline.forEach((v, i) => (i ? ctx.lineTo(...v) : ctx.moveTo(...v)))
      ctx.closePath()
    }
    if (points.length) {
      if (points.length > 1) line(points)
      if (radius) {
        const p = points.at(-1)!
        line(
          Array.from({ length: 64 }, (_, i) => ({
            x: p.x + Math.sin((i * PI) / 32) * radius,
            z: p.z + Math.cos((i * PI) / 32) * radius,
          })),
          true,
        )
      } else
        for (const p of points) {
          const [x, y] = project(p)
          ctx.moveTo(x + 3.5, y)
          ctx.arc(x, y, 3.5, 0, PI * 2)
        }
    }
    ctx.strokeStyle = '#12200dcc'
    ctx.lineWidth = 3.7
    ctx.stroke()
    ctx.strokeStyle = '#c1ff62'
    ctx.lineWidth = 1.8
    ctx.stroke()
    if (object && 'x' in object) {
      const [cx,cy] = project(object,height(this.project,object.x,object.z)+(object.offset??0)+object.h*.5)
      const radius=clamp(Math.max(object.w,object.d)*this.scale*.56,50,118)
      const bearing=object.angle+(this.plan?0:this.azimuth)
      ctx.save()
      if(this.project.objects.includes(object)){
        const top=this.canvas.getBoundingClientRect().top
        ctx.lineWidth=1.5
        ctx.beginPath();ctx.arc(cx,cy,radius+19,0,2*PI)
        ctx.strokeStyle='#152122bb';ctx.lineWidth=4;ctx.stroke()
        ctx.strokeStyle='#beff62';ctx.lineWidth=1.6;ctx.stroke()
        const handle=(axis:'w'|'h'|'d'|'all'|'yaw',a:number,d:number,col:string,label:string)=>{
          const u=Math.cos(a),v=Math.sin(a),x=cx+d*u,y=cy+d*v
          this.handles.push({axis,x,y:y+top,cx,cy:cy+top,u,v})
          if(axis!=='yaw'&&axis!=='all'){
            ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(x,y)
            ctx.strokeStyle='#142327';ctx.lineWidth=4;ctx.stroke()
            ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke()
          }
          ctx.fillStyle=col;ctx.lineWidth=1.5;ctx.strokeStyle='#142327';ctx.beginPath()
          if(axis==='yaw'||axis==='all')ctx.arc(x,y,10,0,PI*2)
          else ctx.roundRect(x-9,y-9,18,18,4)
          ctx.fill();ctx.stroke()
          ctx.fillStyle='#102029';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
          ctx.fillText(label,x,y+.5)
        }
        handle('w',bearing,radius,'#ff9783','X')
        handle('d',bearing+PI*.5,radius,'#bcff72','Y')
        const up=[-PI/2,-PI*.75,-PI*.25,PI].find(a=>Math.cos(a-bearing)<.82&&Math.sin(a-bearing)<.82)??bearing+PI
        handle('h',up,radius,'#81d6ff','Z')
        handle('yaw',bearing-PI*.25,radius+19,'#bcff72','↻')
        handle('all',0,0,'#ffffff','⤢')
      }
      ctx.restore()
      if (object.kind==='station' && this.project.objects.includes(object) && !this.hidden.has('buildings')) {
        const o=this.platformResize?.site ?? object
        const altitude=height(this.project,o.x,o.z)+(o.offset??0)+1.04
        const a=project(platformEnd(o,-1),altitude), b=project(platformEnd(o,1),altitude)
        const span=Math.hypot(b[0]-a[0],b[1]-a[1])
        const top=this.canvas.getBoundingClientRect().top
        for (const end of span>.001?[-1,1] as const:[]) {
          const [px,py]=end<0?a:b
          const u=end*(b[0]-a[0])/span, v=end*(b[1]-a[1])/span
          let reach=Math.max(14,32-span/2)
          while(this.handles.some(g=>Math.hypot(g.x-px-u*reach,g.y-top-py-v*reach)<24))reach+=22
          const x=px+u*reach,y=py+v*reach
          const active=this.platformResize?.end===end?this.platformResize:undefined
          const color=active?.limit?'#ffcd79':'#83f8ff'
          this.platformEnds.push({x,y:y+top,end,u,v,pixelsPerUnit:span/o.w})
          ctx.save()
          ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y)
          ctx.strokeStyle='#13262f';ctx.lineWidth=5;ctx.stroke()
          ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke()
          ctx.translate(x,y);ctx.rotate(Math.atan2(v,u))
          ctx.beginPath();ctx.roundRect(-11,-9,22,18,5)
          ctx.fillStyle=active?color:'#142d35';ctx.fill()
          ctx.strokeStyle=color;ctx.stroke()
          ctx.beginPath();ctx.moveTo(-2,-4);ctx.lineTo(3,0);ctx.lineTo(-2,4)
          ctx.strokeStyle=active?'#142d35':color;ctx.stroke()
          ctx.restore()
          if (active) {
            const length=(o.w*this.project.settings.size/1000).toLocaleString('de-DE',{maximumFractionDigits:1})
            const hint=active.limit==='track'?' · Gleisende':active.limit==='size'?' · Längengrenze':active.limit==='blocked'?' · Abschnitt blockiert':''
            const label=length+' m'+hint
            ctx.save()
            ctx.font='600 12px "Inter Variable", sans-serif'
            const w=ctx.measureText(label).width+14
            const tx=clamp(x-w/2,4,width-w-4), ty=y<45?y+15:y-37
            ctx.beginPath();ctx.roundRect(tx,ty,w,22,5);ctx.fillStyle='#142d35';ctx.fill()
            ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(label,tx+w/2,ty+11)
            ctx.restore()
          }
        }
      }
      const e = this.world.access.doors.get(object)
      if (e) {
        const color = e.link ? '#7bfff0' : '#ffb06e'
        const coords = [e.door, e.step, ...(e.approach??[]), ...(e.link ? [e.link] : [])].map((p) => project(p, p.y + 0.14))
        ctx.beginPath()
        coords.forEach(([x, y], i) => {
          if (i) ctx.lineTo(x, y)
          else ctx.moveTo(x, y)
        })
        ctx.strokeStyle = '#182a2e'
        ctx.lineWidth = 5
        ctx.stroke()
        ctx.strokeStyle = color
        ctx.lineWidth = 2.4
        ctx.stroke()
        for (const [x, y] of [coords[0], coords.at(-1)!]) {
          ctx.beginPath()
          ctx.arc(x, y, 5, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.fill()
          ctx.strokeStyle = '#182a2e'
          ctx.lineWidth = 1.7
          ctx.stroke()
        }
      }
    }
    if (
      object &&
      'points' in object &&
      object.points.length >= 2
    ) {
      const k = knots(object),
        t = guideTrack
      const pixel = (p: Point) => {
        if (!t.length) return project(p,object.kind==='river'?.25:undefined)
        let closest = t[0]
        for (const v of t) if (dist(p, v) < dist(p, closest)) closest = v
        return project(p, closest.y + 0.25)
      }
      const dot = (p: Point, i: number, kind: Grip['kind']) => {
        const [x, y] = pixel(p),
          anchor = kind === 'anchor',
          plus = kind === 'plus',
          r = anchor ? 5.8 : 4.7
        this.grips.push({ x, y: y + this.canvas.getBoundingClientRect().top, p, i, kind })
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fillStyle = anchor ? (i === (this.section ?? this.active) ? '#bef861' : '#fff') : plus ? '#23272e' : '#8de0fc'
        ctx.fill()
        ctx.strokeStyle = plus ? '#c5fc77' : '#18231c'
        ctx.lineWidth = 1.6
        ctx.stroke()
        if (plus) {
          ctx.fillStyle = '#cef98d'
          ctx.fillRect(x - 2.6, y - 0.6, 5.2, 1.2)
          ctx.fillRect(x - 0.6, y - 2.6, 1.2, 5.2)
        }
      }
      if (this.section !== undefined) {
        const start = this.section
        const end = this.sectionHover ?? start
        if (start >= 0 && end >= 0 && Math.max(start, end) < k.length) {
          ctx.beginPath()
          for (let j = Math.min(start, end); j < Math.max(start, end); j++)
            for (let n = 0; n <= 24; n++) ctx.lineTo(...pixel(cubic(k, j, n / 24, object.smooth)))
          ctx.lineWidth = 6
          ctx.strokeStyle = '#60e1ff'
          ctx.stroke()
        }
        k.forEach((v, i) => dot(v, i, 'anchor'))
        return
      }
      const closed=object.shape&&object.shape!=='ridge'&&object.shape!=='beach'
      const controls=closed?ring(k):k,offset=closed?1:0
      k.forEach((v, i) => {
        if (!closed && i === k.length - 1) return
        const a=pixel(v),b=pixel(controls[i+offset+1])
        if(Math.hypot(a[0]-b[0],a[1]-b[1])>32)dot(cubic(controls,i+offset,.5,object.smooth),i,'plus')
      })
      const i = clamp(this.active, 0, k.length - 1)
      for (const side of ['incoming', 'outgoing'] as const) {
        if (!controls[i+offset + (side === 'incoming' ? -1 : 1)]) continue
        const p = lever(controls, i+offset, side, object.smooth)
        ctx.beginPath()
        ctx.moveTo(...pixel(k[i]))
        ctx.lineTo(...pixel(p))
        ctx.strokeStyle = '#7ed9fd'
        ctx.lineWidth = 1.65
        ctx.setLineDash([4, 3])
        ctx.stroke()
        ctx.setLineDash([])
        dot(p, i, side)
      }
      if(object.shape==='beach'){
        const v=k[i],n=inland(this.project,v),a=pixel(v),top=this.canvas.getBoundingClientRect().top
        for(const side of ['width','shelf'] as const){
          const sign=side==='width'?1:-1,normal={x:n.x*sign,z:n.z*sign},width=v[side]!
          const b=pixel({x:v.x+normal.x*width,z:v.z+normal.z*width})
          const dx=b[0]-a[0],dy=b[1]-a[1],f=Math.max(1,24/Math.max(.01,Math.hypot(dx,dy)))
          const x=a[0]+dx*f,y=a[1]+dy*f,color=sign>0?'#ffcd68':'#5bebff'
          ctx.save();ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(x,y)
          ctx.lineWidth=4;ctx.strokeStyle='#122739';ctx.stroke()
          ctx.lineWidth=2;ctx.strokeStyle=color;ctx.stroke()
          ctx.fillStyle=color;ctx.fillRect(x-6,y-6,12,12);ctx.strokeStyle='#122739';ctx.strokeRect(x-6,y-6,12,12)
          ctx.font='600 12px Inter, sans-serif';ctx.textAlign='center'
          ctx.fillStyle='#122739';ctx.beginPath();const labelY=y+(dy>=0?11:-31);ctx.roundRect(x-24,labelY,48,20,5);ctx.fill()
          ctx.fillStyle=color;ctx.fillText(Math.round(width*this.project.settings.size/1000)+' m',x,labelY+14);ctx.restore()
          this.grips.push({kind:'width',beachSide:side,normal,width,i,p:v,x,y:y+top})
        }
      }
      if (object.kind === 'river') {
        const top = this.canvas.getBoundingClientRect().top
        k.forEach((v, j) => {
          const a = pixel(v),
            w = v.width ?? object.w
          const incoming = j ? lever(k, j, 'incoming', object.smooth) : v
          const outgoing = j < k.length - 1 ? lever(k, j, 'outgoing', object.smooth) : v
          const n = bankNormal([incoming, v, outgoing], 1)
          const b = pixel({ x: v.x + (n.x * w) / 2, z: v.z + (n.z * w) / 2 })
          const dx = b[0] - a[0],
            dy = b[1] - a[1],
            size = Math.max(0.001, Math.hypot(dx, dy))
          if (j !== i) return
          const mult = Math.max(1, 19 / size)
          for (const side of [-1, 1]) {
            const x = a[0] + side * dx * mult,
              y = a[1] + side * dy * mult
            ctx.beginPath()
            ctx.moveTo(...a)
            ctx.lineTo(x, y)
            ctx.strokeStyle = '#0a3549aa'
            ctx.lineWidth = 3.5
            ctx.stroke()
            ctx.lineWidth = 1.5
            ctx.strokeStyle = '#80fff9'
            ctx.stroke()
            ctx.save()
            ctx.translate(x, y)
            ctx.rotate(Math.PI / 4)
            const s = j === i ? 5.7 : 4.7
            ctx.fillStyle = '#56f2e5'
            ctx.fillRect(-s, -s, 2 * s, 2 * s)
            ctx.strokeStyle = '#123c47'
            ctx.lineWidth = 1.7
            ctx.strokeRect(-s, -s, 2 * s, 2 * s)
            ctx.restore()
            this.grips.push({
              kind: 'width',
              i: j,
              p: v,
              x,
              y: y + top,
              normal: { x: n.x * side, z: n.z * side },
              width: w,
            })
            if (j === i && side === (dy > 0 ? -1 : 1)) {
              const text = +((w * this.project.settings.size) / 1000).toFixed(1) + ' m'
              ctx.save()
              ctx.font = '600 12px Inter, sans-serif'
              const box = ctx.measureText(text).width + 18
              ctx.fillStyle = '#102029f2'
              ctx.beginPath()
              ctx.roundRect(x - box / 2, y - 35, box, 22, 6)
              ctx.fill()
              ctx.textAlign = 'center'
              ctx.fillStyle = '#91fff6'
              ctx.fillText(text, x, y - 20)
              ctx.restore()
            }
          }
        })
      }
      k.forEach((v, i) => dot(v, i, 'anchor'))
      // Keep the extension target separate from the draggable knot and its handles.
      if (!object.shape&&dist(k[0],k.at(-1)!)>.5){
        const top=this.canvas.getBoundingClientRect().top
        const dock=document.querySelector<HTMLElement>('#inspector')?.getBoundingClientRect()
        const right=width>=860 && dock?.width ? dock.left : width
        for(const i of [0,k.length-1]){
        const [ax,ay]=pixel(k[i]), [bx,by]=pixel(k[i===0?1:i-1])
        if(ax<0||ax>width||ay<0||ay>h)continue
        const direction=Math.atan2(ay-by,ax-bx)
        // Try the outward direction first. At the edges turn the + away from the
        // inspector or nearby controls, never covering another draggable knot.
        let theta=direction, x=0, y=0, score=-Infinity
        for(const turn of [0,1,-1,2,-2,3,-3,4]){
          const a=direction+turn*PI/4, u=ax+29*Math.cos(a), v=ay+29*Math.sin(a)
          const clear=u>=15 && u<=right-15 && v>=15 && v<h-15 && !(u<128&&v<535)
          const clash=this.grips.some(g=>Math.hypot(u-g.x,v+top-g.y)<23)||this.endTips.some(g=>Math.hypot(u-g.x,v+top-g.y)<27)
          const priority=(clear?20:0)-(clash?40:0)-Math.abs(turn)
          if(priority>score){theta=a;x=u;y=v;score=priority}
          if(priority===20)break
        }
        if(score<0)continue
        this.endTips.push({x,y:y+top,i})
        ctx.save()
        ctx.beginPath()
        ctx.moveTo(ax+7*Math.cos(theta),ay+7*Math.sin(theta))
        ctx.lineTo(x,y)
        ctx.lineWidth=2
        ctx.strokeStyle='#c1ff62'
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(x,y,10.5,0,PI*2)
        ctx.fillStyle='#c1ff62'
        ctx.fill()
        ctx.strokeStyle='#13222b'
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(x-4.5,y)
        ctx.lineTo(x+4.5,y)
        ctx.moveTo(x,y-4.5)
        ctx.lineTo(x,y+4.5)
        ctx.stroke()
        ctx.restore()
        }
      }
    }
    const road=object?.kind==='road'?object:undefined
    if(!this.hidden.has('road')&&(road||(!object&&this.crossingMode&&!pen&&points.length<=1))){
      ctx.save()
      const top=this.canvas.getBoundingClientRect().top
      if(this.movingCross?.length){
        for(const {route,knot} of this.movingCross){
          ctx.beginPath()
          route.points.forEach((v,i)=>{const a=project(v);if(i)ctx.lineTo(...a);else ctx.moveTo(...a)})
          ctx.strokeStyle='#13222b';ctx.lineWidth=5;ctx.stroke()
          ctx.strokeStyle='#55f4e3';ctx.lineWidth=2.2;ctx.stroke()
          ctx.beginPath();ctx.arc(...project(knot),6,0,Math.PI*2);ctx.fillStyle='#55f4e3';ctx.fill()
        }
      } else for(const grip of crossingGrips(this.world.junctions,this.world.tracks,road)){
        const [x,y]=project(grip.p,grip.y+.35)
        if(x<0||x>width||y<0||y>h)continue
        const [cx,cy]=project(grip.node,grip.node.y+.35)
        if(grip.arm){
          if(Math.hypot(x-cx,y-cy)<21)continue
          if(this.grips.some(g=>(g.kind==='incoming'||g.kind==='outgoing')&&Math.hypot(g.x-x,g.y-top-y)<13))continue
          ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(x,y)
          ctx.lineWidth=1.6;ctx.strokeStyle='#68f3da';ctx.setLineDash([3,3]);ctx.stroke();ctx.setLineDash([])
        }
        ctx.save();ctx.translate(x,y)
        if(!grip.arm)ctx.rotate(Math.PI/4)
        const r=grip.arm?4.6:6.4
        ctx.fillStyle=grip.arm?'#142d35':'#69f1d8'
        ctx.strokeStyle=grip.arm?'#69f1d8':'#142d35'
        ctx.lineWidth=1.8
        ctx.beginPath();ctx.roundRect(-r,-r,r*2,r*2,2);ctx.fill();ctx.stroke()
        ctx.restore()
        this.intersections.push({...grip,x,yScreen:y+top})
      }
      ctx.restore()
    }
    marker()
  }

  trainHUD() {
    const hud=document.getElementById('train-hud')
    if(!hud)return
    const t=this.trains[this.trainIndex]?.train
    hud.hidden=!t || this.hidden.has('rail') || this.hideTrainHUD
    if(!t)return
    const status=!this.running?'Pausiert':t.signal?'Signal · Kreuzung belegt':t.waiting>0?
      (t.current?stationName(t.current):'Wende')+' · '+Math.ceil(t.waiting)+' s':
      t.next?'→ '+stationName(t.next):'Unterwegs'
    hud.querySelector('strong')!.textContent='Zug '+(this.trainIndex+1)+' · Gleis '+(t.lane+1)+' · '+t.kmh+' km/h'
    hud.querySelector('small')!.textContent=status
    hud.querySelector('[data-a="train-rate"]')!.textContent=this.railRate+'×'
    hud.querySelector('[data-a="train-follow"]')!.classList.toggle('on',this.followTrain)
    hud.querySelector<HTMLButtonElement>('[data-a="train-next"]')!.hidden=this.trains.length<2
  }
  private moveTrains(dt:number) {
    const limits=this.signals.limits(this.trains.map(s=>s.train))
    for(const {train,cars} of this.trains) {
      if(dt)train.tick(dt*this.railRate,limits.get(train))
      for(const [i,car] of cars.entries()) {
        const d=((cars.length-1)/2-i)*train.pitch
        const a=train.sample(d-train.pitch*.31), b=train.sample(d+train.pitch*.31)
        const p=train.sample(d)
        car.position.set((a.x+b.x)/2,Math.max(p.y,(a.y+b.y)/2)+p.railTop,(a.z+b.z)/2)
        car.rotation.set(0,-Math.atan2(b.z-a.z,b.x-a.x),Math.atan2(b.y-a.y,dist(a,b)),'YXZ')
        car.scale.set(train.pitch/16,train.height/4.62,train.width/4.5)
      }
    }
    this.passenger.tick(dt*this.railRate)
    if(this.followTrain && !this.walking && this.rollingStock.visible && this.trains.length) {
      const p=this.trains[this.trainIndex].train.sample()
      this.focus.set(p.x,p.y,p.z)
      this.position()
    }
  }
  traffic(on: boolean) {
    this.running = on
    if (on && !this.simReady) {
      this.mobility=new Mobility(this)
      this.scene.add(this.mobility.root)
      this.simReady=true
      this.crossings=this.world.junctions.filter(j=>j.kind==='crossing')
      this.signals=new RailSignals(this.world.junctions,this.project.settings.size/1000)
      this.trains=services(this.project,this.world.tracks,this.world.junctions).map((train,i)=>{
        const cars=Array.from({length:train.count},(_,j)=>railcar(j===0,j===train.count-1,
          [0xe3472f,0x039da8,0x3761c6,0xe59227][i%4],train.wheelOffset))
        this.rollingStock.add(...cars)
        return {train,cars}
      })
      if(this.trainIndex>=this.trains.length)this.trainIndex=0
      if(!this.trains.length)this.followTrain=false
      this.moveTrains(0)
      this.streetFleet.setup(this.world.tracks,this.world.junctions,1000/this.project.settings.size,this.world.graded,this.world.access.frontages)
    }
    this.trainHUD()
    this.drawGuides()
    this.draw()
  }
  draw() {
    if (this.pending) return
    this.pending = true
    requestAnimationFrame((time) => {
      this.pending = false
      const dt = clamp((time - this.clock) / 1000, 0, 0.12)
      this.clock = time
      if (this.running) {
        this.moveTrains(dt)
        if(this.trains.length && time-this.lastRailUpdate>150) {
          this.lastRailUpdate=time
          this.trainHUD()
        }
        const blocked=this.crossings.filter(j=>this.trains.some(({train})=>
          train.approach(j)<train.half+j.radius+train.speed*2700/this.project.settings.size))
        this.mobility?.tick(dt,blocked)
        this.streetFleet.tick((dt*1000)/this.project.settings.size,blocked,this.mobility?.services,this.mobility?.motion)
      }
      if (this.cycle) this.light((this.hour + dt * 0.4) % 24)
      if(this.walking){
        if(!this.mobility?.riding&&!this.passenger.riding)this.stride(dt)
        this.mobility?.passenger(dt)
        if(this.trains.length)railControls(this)
      }
      else if(this.held.size){
        const speed=(this.held.has('shift')?880:385)*dt
        const across=Number(this.held.has('a'))-Number(this.held.has('d'))
        const forward=Number(this.held.has('w'))-Number(this.held.has('s'))
        if(forward||across)this.pan(across*speed,forward*speed*(this.plan?1:Math.sin(this.tilt)))
      }
      if (this.cycle || this.running || this.walking || this.held.size) this.draw()
      this.fitShadows()
      this.crowd.tick(dt)
      this.glow.update(this.hidden,this.scale)
      const camera = this.walking ? this.eye : this.camera
      this.streetFleet.prepare(camera)
      this.renderer.render(this.scene,camera)
    })
  }
}
