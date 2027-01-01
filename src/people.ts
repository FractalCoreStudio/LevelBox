import { boundsOf } from './model'
import { walkAccess, type Access } from './access'
import {
  type Citizen,
  type Route,
  type Project,
  type Item,
  type Point,
  dist,
  height,
  clamp,
  lerp,
} from './model'
import { footprint, isBuilding, uid } from './planning'
import { type Junction, type Track } from './network'

export const jobs = {
  resident: 'Bewohner',
  staff: 'Angestellte',
  vendor: 'Verkauf',
  quest: 'Questgeber',
  visitor: 'Besuch',
}
export const dwelling = (o: Item) => isBuilding(o) && (o.role === 'home' || o.role === 'npc')
export const destination = (o: Item) => isBuilding(o) && o.role !== 'decor'
export const atWork = (n: Citizen, h: number) =>
  n.start < n.end ? h >= n.start && h < n.end : n.start > n.end && (h >= n.start || h < n.end)
export function person(m: Project, home?: Item, graph?: WalkMap): Citizen {
  const names = [
    'Aki',
    'Mika',
    'Noah',
    'Lina',
    'Kai',
    'Amira',
    'Alex',
    'Robin',
    'Sam',
    'Nora',
    'Ben',
    'Yuna',
  ]
  const i = m.people?.length ?? 0
  const vacant = m.objects.filter((o) => dwelling(o) && !m.people?.some((n) => n.home === o.id))
  const targets = m.objects.filter(destination)
  const reachable = (o: Item, t: Item) => t !== o && (!graph || graph.connected(o, t))
  home ??=
    vacant.find((o) => targets.some((t) => reachable(o, t))) ??
    vacant.find((o) => graph?.connected(o, o)) ??
    vacant[0]
  const origin = home
  const goals = origin
    ? targets
        .filter((t) => reachable(origin, t))
        .sort(
          (a, b) => dist(origin, a) + (dwelling(a) ? 120 : 0) - dist(origin, b) - (dwelling(b) ? 120 : 0),
        )
    : []
  return {
    id: 'n' + uid(),
    name: names[i % names.length] + (i >= names.length ? ' ' + (1 + Math.floor(i / names.length)) : ''),
    role: 'resident',
    avatar: 'Default',
    home: home?.id ?? '',
    goal: goals[0]?.id ?? '',
    start: 8,
    end: 18,
    cm: 175,
    speed: 140,
    enabled: true,
  }
}
export function reconcilePeople(m: Project) {
  if (!m.people?.length) return
  const items = new Map(m.objects.map((o) => [o.id, o]))
  for (const n of m.people) {
    if (!items.has(n.home) || !dwelling(items.get(n.home)!)) n.home = ''
    if (!items.has(n.goal) || !destination(items.get(n.goal)!)) n.goal = ''
  }
}
export type WalkPoint = Point & { y: number }
export type Trip = { home?: WalkPoint; goal?: WalkPoint; path: WalkPoint[]; length: number; issue: string }
const unit=2
// One navigation raster per built world. Roadside paths and bridge decks
// use their final network elevation, with blocked cells for water and lots.
export class WalkMap {
  private north:number
  private rows:number
  private zCell=(z:number)=>clamp(Math.round((z-this.north)/unit),0,this.rows-1)
  private zCoord=(i:number)=>i*unit+this.north
  private cols:number
  private count:number
  private offset:number
  private steps:number[]
  private xCell=(x:number)=>clamp(Math.round((x-this.offset)/unit),0,this.cols-1)
  private xCoord=(i:number)=>i*unit+this.offset
  floor: Float32Array
  cost: Float32Array
  private items = new Map<string | undefined, Item>()
  private trips = new Map<string, Trip>()
  private stairs: Uint8Array
  constructor(
    m: Project,
    tracks: Map<Route, Track>,
    junctions: Junction[] = [],
    private access: Access = walkAccess(m, tracks, junctions),
  ) {
    this.offset=boundsOf(m).min
    this.north=boundsOf(m).north
    const n=this.cols=500*boundsOf(m).cols+1
    this.rows=500*boundsOf(m).rows+1
    this.count=n*this.rows
    this.steps=[1,-1,n,-n,n+1,n-1,-n+1,-n-1]
    this.floor=new Float32Array(this.count)
    this.cost=new Float32Array(this.count)
    this.stairs=new Uint8Array(this.count)
    this.components=new Int32Array(this.count)
    for (let i = 0; i < this.count; i++) {
      const y = (this.floor[i] = height(m, this.xCoord(i % this.cols), this.zCoord(Math.floor(i / this.cols))))
      this.cost[i] = 0
    }
    const paint = (p: Point, r: number, draw: (i: number, x: number, z: number) => void) => {
      const x0 = this.xCell(p.x - r),
        x1 = this.xCell(p.x + r),
        z0 = this.zCell(p.z - r),
        z1 = this.zCell(p.z + r)
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) draw(z * this.cols + x, this.xCoord(x), this.zCoord(z))
    }
    // A round cap from the neighbouring segment must not paint a shortcut
    // across an impassable bank. Prefer the actual interior of the span.
    const steepCells = new Set<number>()
    for (const { a, b, width, stairs, crossing, route } of access.spans) {
      const dx = b.x - a.x,
        dz = b.z - a.z,
        len = Math.hypot(dx, dz)
      if (!len) continue
      const radius = Math.max(1.7, width * 0.5)
      // Automatic stairways need space for a 25 cm tread per 17 cm rise.
      // Explicitly designed stairways and dedicated bridge decks keep their profile.
      const tooSteep = route.kind==='foot' && route.stairs!=='manual' &&
        Math.abs(b.y-a.y) > len * .17/.25
      paint(a, len + radius, (i, x, z) => {
        const fraction = ((x - a.x) * dx + (z - a.z) * dz) / (len * len)
        const u = clamp(fraction)
        if (Math.hypot(x - a.x - u * dx, z - a.z - u * dz) > radius) return
        if (fraction !== u && steepCells.has(i)) return
        if (tooSteep) {
          if (fraction === u) {
            steepCells.add(i)
            this.cost[i]=0
          }
          return
        }
        const y = lerp(a.y, b.y, u)
        if (this.cost[i] && (fraction < 0 || fraction > 1 || this.floor[i] > y + 0.6)) return
        this.stairs[i] = stairs ? 1 : 0
        this.floor[i] = y
        this.cost[i] = crossing ? 1.15 : 1
      })
    }
    for (const o of m.objects) {
      this.items.set(o.id, o)
      if (!isBuilding(o) || ['plaza', 'parking', 'stop'].includes(o.kind)) continue
      paint(o, Math.hypot(o.w, o.d) * 0.5 + 2, (i, x, z) => {
        if (footprint(o, { x, z }, 0.9)) this.cost[i] = 0
      })
    }
  }
  point(i: number): WalkPoint {
    return { x: this.xCoord(i % this.cols), z: this.zCoord(Math.floor(i / this.cols)), y: this.floor[i] }
  }
  private entrance(o: Item) {
    const q = this.access.doors.get(o)?.link
    if (!q) return -1
    const { x, z } = q
    let id = -1,
      best = 2.4
    for (let j = this.zCell(z - 3); j <= this.zCell(z + 3); j++)
      for (let k = this.xCell(x - 3); k <= this.xCell(x + 3); k++) {
        const i = j * this.cols + k
        const d = Math.hypot(this.xCoord(k) - x, this.zCoord(j) - z)
        if (this.cost[i] && d < best && Math.abs(q.y - this.floor[i]) < 1.8) {
          best = d
          id = i
        }
      }
    return id
  }
  private components: Int32Array
  private componentCount = 0
  private labels = new Map<Item, number>()
  private component(o: Item) {
    if (this.labels.has(o)) return this.labels.get(o)!
    const start = this.entrance(o)
    if (start >= 0 && !this.components[start]) {
      const group = ++this.componentCount,
        stack = [start]
      this.components[start] = group
      while (stack.length) {
        const i = stack.pop()!
        for (const s of this.steps) {
          const j = i + s
          if (!this.components[j] && this.stepDistance(i, j)) {
            this.components[j] = group
            stack.push(j)
          }
        }
      }
    }
    const label = start < 0 ? 0 : this.components[start]
    this.labels.set(o, label)
    return label
  }
  connected(a: Item, b: Item) {
    return !!this.component(a) && this.component(a) === this.component(b)
  }
  private stepDistance(i: number, j: number) {
    if (!this.cost[j] || Math.abs((i % this.cols) - (j % this.cols)) > 1) return 0
    const diagonal = Math.abs(i - j) !== this.cols && Math.abs(i - j) !== 1
    if (diagonal && (!this.cost[i - (i % this.cols) + (j % this.cols)] || !this.cost[j - (j % this.cols) + (i % this.cols)]))
      return 0
    const d = diagonal ? Math.SQRT2 : 1,
      dy = Math.abs(this.floor[i] - this.floor[j])
    return dy > (this.stairs[i] && this.stairs[j] ? 2.3 : 1.55) * d ? 0 : d
  }
  trip(n: Citizen): Trip {
    const key = n.home + '/' + n.goal
    const saved = this.trips.get(key)
    if (saved) return saved
    const home = this.items.get(n.home),
      goal = this.items.get(n.goal)
    const a = home && dwelling(home) ? this.entrance(home) : -1
    const b = goal && destination(goal) ? this.entrance(goal) : -1
    const start = home && this.access.doors.get(home),
      end = goal && this.access.doors.get(goal)
    const path = a >= 0 && b >= 0 && home !== goal ? this.route(a, b) : []
    if (path.length && start?.link && end?.link) {
      path.unshift(start.step, ...(start.approach??[]), start.link)
      path.push(end.link, ...(end.approach??[]).slice().reverse(), end.step)
      for (let j = path.length - 1; j > 0; j--)
        if (dist(path[j], path[j - 1]) < 0.001 && Math.abs(path[j].y - path[j - 1].y) < 0.001)
          path.splice(j, 1)
    }
    let length = 0
    for (let i = 1; i < path.length; i++)
      length += Math.hypot(dist(path[i], path[i - 1]), path[i].y - path[i - 1].y)
    const result = {
      home: a >= 0 ? start?.step : undefined,
      goal: b >= 0 ? end?.step : undefined,
      path,
      length,
      issue: !home
        ? 'Zuhause zuweisen'
        : a < 0
          ? 'Gehweg am Haus fehlt'
          : !goal
            ? 'Ziel zuweisen'
            : b < 0
              ? 'Gehweg am Ziel fehlt'
              : home === goal
                ? 'Anderes Ziel wählen'
                : path.length
                  ? ''
                  : 'Gehwege getrennt',
    }
    if (this.trips.size >= 256) this.trips.clear()
    this.trips.set(key, result)
    return result
  }
  private route(a: number, b: number) {
    const g = new Float32Array(this.count).fill(Infinity),
      prev = new Int32Array(this.count),
      closed = new Uint8Array(this.count)
    const heap: [number, number][] = []
    const push = (id: number, priority: number) => {
      let k = heap.length
      while (k) {
        const parent = (k - 1) >> 1
        if (heap[parent][1] <= priority) break
        heap[k] = heap[parent]
        k = parent
      }
      heap[k] = [id, priority]
    }
    const pop = () => {
      const [id] = heap[0],
        last = heap.pop()!
      if (heap.length) {
        let k = 0
        while (k * 2 + 1 < heap.length) {
          let c = k * 2 + 1
          if (c + 1 < heap.length && heap[c + 1][1] < heap[c][1]) c++
          if (heap[c][1] >= last[1]) break
          heap[k] = heap[c]
          k = c
        }
        heap[k] = last
      }
      return id
    }
    g[a] = 0
    push(a, 0)
    while (heap.length) {
      const i = pop()
      if (closed[i]) continue
      closed[i] = 1
      if (i === b) {
        const path = [this.point(b)]
        for (let j = b; j !== a; ) {
          j = prev[j]
          path.push(this.point(j))
        }
        return path.reverse()
      }
      for (const s of this.steps) {
        const j = i + s
        const d = this.stepDistance(i, j)
        if (!d || closed[j]) continue
        const dy = Math.abs(this.floor[i] - this.floor[j])
        const cost = g[i] + d * (this.cost[i] + this.cost[j]) * 0.5 + dy * 0.6
        if (cost >= g[j]) continue
        prev[j] = i
        g[j] = cost
        push(j, cost + Math.hypot((j % this.cols) - (b % this.cols), Math.floor(j / this.cols) - Math.floor(b / this.cols)))
      }
    }
    return []
  }
}
