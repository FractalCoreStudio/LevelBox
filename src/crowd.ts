import {hull,type Motion} from './motion'
import { Figures } from './figure'
import * as T from 'three'
import { type Citizen, type Project, clamp, lerp, dist } from './model'
import { WalkMap, atWork, type WalkPoint, type Trip } from './people'
import type { View } from './view'

type Walker = { npc: Citizen; trip: Trip; at: number; p: WalkPoint; angle: number; phase: number }
const palette = [0xff9465, 0x71dacc, 0xa5adff, 0xf6d16c, 0x97cd6a]
export class Crowd {
  readonly overlay = document.createElement('canvas')
  readonly group = new T.Group()
  private figures = new Figures(this.group)
  private graph?: WalkMap
  private walkers: Walker[] = []
  private ref?: WalkPoint
  private glb?: T.Group
  private dirty = true
  asset = ''
  mode: 'off' | 'people' | 'reference' = 'off'
  selected = ''
  markers: { id: string; x: number; y: number }[] = []
  speed = 1
  constructor(private view: View) {
    this.overlay.id = 'citizens'
    view.guides.after(this.overlay)
    view.scene.add(this.group)
  }
  get navigation() {
    return (this.graph ??= new WalkMap(
      this.view.project,
      this.view.world.tracks,
      this.view.world.junctions,
      this.view.world.access,
    ))
  }
  trip(n: Citizen) {
    return this.navigation.trip(n)
  }
  current(id: string) {
    return this.walkers.find((w) => w.npc.id === id)?.p
  }
  get reference() {
    return this.ref
  }
  refresh(worldChanged = true) {
    if (worldChanged) this.graph = undefined
    const m = this.view.project
    const previous = this.walkers
    this.walkers = []
    for (const n of m.people ?? []) {
      if (!n.enabled) continue
      const t = this.trip(n)
      if (!t.home) continue
      const existing = previous.find((w) => w.npc === n && w.trip === t)
      this.walkers.push(existing ?? { npc: n, trip: t, at: 0, p: t.home, angle: 0, phase: 0 })
    }
    const r = m.reference
    this.ref = r ? { x: r.x, z: r.z, y: this.view.groundAt(r.x, r.z) } : undefined
    if (this.ref && this.ref.y < 0) this.ref = undefined
    if (this.glb) {
      this.glb.visible = !!this.ref
      if (this.ref && r) {
        this.glb.scale.setScalar((r.cm * 10) / m.settings.size)
        this.glb.position.set(r.x, this.ref.y, r.z)
        this.glb.rotation.y = (r.yaw * Math.PI) / 180
      }
    }
    this.dirty = true
    this.view.draw()
  }
  async model(file?: File) {
    let group: T.Group | undefined
    if (file) {
      if (file.size > 64 * 1024 * 1024) throw Error('64 MB')
      const buffer = await file.arrayBuffer()
      const loader = new T.LoadingManager()
      loader.setURLModifier((url) => {
        if (!/^(blob:|data:)/.test(url)) throw Error('external')
        return url
      })
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
      const gltf = await new GLTFLoader(loader).parseAsync(buffer, '')
      const model = gltf.scene
      model.traverse((o) => {
        if (o instanceof T.Light) o.visible = false
      })
      const box = new T.Box3().setFromObject(model, true),
        h = box.max.y - box.min.y
      if (!(h > 0 && Number.isFinite(h))) throw Error('mesh')
      model.position.sub(new T.Vector3((box.min.x + box.max.x) / 2, box.min.y, (box.min.z + box.max.z) / 2))
      const inner = new T.Group()
      inner.add(model)
      inner.scale.setScalar(1 / h)
      group = new T.Group()
      group.add(inner)
    }
    if (this.glb) {
      this.group.remove(this.glb)
      this.glb.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose()
          for (const mat of [o.material].flat()) {
            for (const prop of Object.values(mat)) if (prop instanceof T.Texture) prop.dispose()
            mat.dispose()
          }
        }
        if (o instanceof T.SkinnedMesh) o.skeleton.dispose()
      })
    }
    this.glb = group
    this.asset = file?.name ?? ''
    if (group) this.group.add(group)
    this.refresh(false)
  }
  reserve(motion:Motion){
    for(const w of this.walkers)motion.put(hull(w,{...w.p,angle:w.angle},.3*motion.unit,.28*motion.unit,'walker'))
  }
  tick(dt: number) {
    const v = this.view,
      m = v.project
    if (this.dirty || (v.running && this.walkers.length)) {
      this.figures.begin()
      if (this.ref && m.reference && !this.glb)
        this.figures.add(
          this.ref,
          (m.reference.cm * 10) / m.settings.size,
          (-m.reference.yaw * Math.PI) / 180,
          0,
          false,
          0x218b83,
        )
      this.walkers.forEach((w, i) => {
        const { npc: n, trip: t } = w
        const dir = atWork(n, v.hour) ? 1 : -1
        let travel = v.running ? ((dt * n.speed * 10) / m.settings.size) * this.speed : 0
        let moving = false
        while (travel > 1e-5 && t.path.length) {
          const j = dir > 0 ? Math.floor(w.at) + 1 : Math.ceil(w.at) - 1
          const next = t.path[j]
          if (!next) break
          const len = Math.hypot(dist(w.p, next), w.p.y - next.y)
          const u = Math.min(1, travel / (len || 1))
          w.angle = Math.atan2(next.z - w.p.z, next.x - w.p.x)
          const p = { x: lerp(w.p.x, next.x, u), z: lerp(w.p.z, next.z, u), y: lerp(w.p.y, next.y, u) }
          const motion=v.mobility?.motion
          if(motion&&!motion.traverse(w,{...w.p,angle:w.angle},{...p,angle:w.angle},.3*motion.unit,.28*motion.unit))break
          w.phase += Math.min(travel, len) * m.settings.size * 0.004
          moving = true
          w.p = p
          w.at = u === 1 ? j : lerp(w.at, j, u)
          travel -= len
        }
        this.figures.add(
          w.p,
          (n.cm * 10) / m.settings.size,
          w.angle,
          w.phase,
          moving,
          palette[i % palette.length],
        )
      })
      this.figures.finish()
      this.dirty = false
    }
    this.labels(m)
  }
  private labels(m: Project) {
    const v = this.view,
      c = this.overlay
    this.markers = []
    c.hidden = this.mode === 'off' || v.walking
    if (c.hidden) return
    if (c.width !== v.guides.width || c.height !== v.guides.height) {
      c.width = v.guides.width
      c.height = v.guides.height
    }
    const ctx = c.getContext('2d')!,
      w = v.canvas.clientWidth,
      h = v.canvas.clientHeight,
      ratio = c.width / w
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const pixel = (p: WalkPoint, dy = 0) => {
      const pt = new T.Vector3(p.x, p.y + dy, p.z).project(v.camera)
      return [((1 + pt.x) * w) / 2, ((1 - pt.y) * h) / 2] as const
    }
    const pin = (p: WalkPoint, msg: string, bg: string, lift: number) => {
      const [x, y] = pixel(p, lift)
      ctx.font = '600 12px Inter, sans-serif'
      const width = ctx.measureText(msg).width + 18
      ctx.fillStyle = bg
      ctx.beginPath()
      ctx.roundRect(x - width / 2, y - 36, width, 24, 7)
      ctx.fill()
      ctx.fillStyle = '#13202a'
      ctx.textAlign = 'center'
      ctx.fillText(msg, x, y - 20)
      ctx.fillStyle = bg
      ctx.beginPath()
      ctx.moveTo(x - 5, y - 13)
      ctx.lineTo(x + 5, y - 13)
      ctx.lineTo(x, y - 7)
      ctx.fill()
    }
    if (this.mode === 'reference') {
      if (this.ref && m.reference) {
        const cm = m.reference.cm,
          unit = 10 / m.settings.size
        const [x, y] = pixel(this.ref),
          top = pixel(this.ref, cm * unit)[1]
        if (y - top > 48) {
          const left = x - (y - top) * 0.28 - 12
          ctx.beginPath()
          ctx.moveTo(left, y)
          ctx.lineTo(left, top)
          for (let h = 0; h < cm; h += 10) {
            const dy = lerp(y, top, h / cm)
            ctx.moveTo(left, dy)
            ctx.lineTo(left + (h % 50 === 0 ? 10 : 4), dy)
          }
          ctx.moveTo(left, top)
          ctx.lineTo(left + 10, top)
          ctx.lineWidth = 3
          ctx.strokeStyle = '#17222be0'
          ctx.stroke()
          ctx.lineWidth = 1.2
          ctx.strokeStyle = '#edffdb'
          ctx.stroke()
        }
        pin(this.ref, cm + ' cm', '#b7f66a', cm * unit)
      }
      return
    }
    const chosen = this.walkers.find((a) => a.npc.id === this.selected)
    if (chosen && (v.plan || v.scale < 36)) {
      ctx.beginPath()
      chosen.trip.path.forEach((p, i) => {
        const a = pixel(p, 0.18)
        if (i) ctx.lineTo(...a)
        else ctx.moveTo(...a)
      })
      ctx.lineWidth = 5
      ctx.strokeStyle = '#122432aa'
      ctx.lineJoin = 'round'
      ctx.stroke()
      ctx.lineWidth = 2.5
      ctx.strokeStyle = '#81f4e3'
      ctx.setLineDash([6, 3])
      ctx.stroke()
      ctx.setLineDash([])
      if (chosen.trip.goal) {
        const a = pixel(chosen.trip.goal, 0.4),
          b = pixel(chosen.p, (chosen.npc.cm * 10) / m.settings.size)
        if (Math.abs(a[0] - b[0]) > 52 + chosen.npc.name.length * 3 || Math.abs(a[1] - b[1]) > 32)
          pin(chosen.trip.goal, 'Ziel', '#81f4e3', 0.4)
        else {
          ctx.beginPath()
          ctx.arc(...a, 4, 0, Math.PI * 2)
          ctx.fillStyle = '#81f4e3'
          ctx.fill()
        }
      }
    }
    for (const a of this.walkers) {
      const [x, y] = pixel(a.p)
      this.markers.push({ id: a.npc.id, x, y: y + v.canvas.getBoundingClientRect().top })
      if (!v.plan && v.scale >= 36) continue
      ctx.beginPath()
      ctx.arc(x, y, 5, 0, Math.PI * 2)
      ctx.strokeStyle = '#111921'
      ctx.lineWidth = 2
      ctx.fillStyle = a === chosen ? '#b7f66a' : '#fff'
      ctx.fill()
      ctx.stroke()
    }
    if (chosen) pin(chosen.p, chosen.npc.name, '#b7f66a', (chosen.npc.cm * 10) / m.settings.size)
  }
}
