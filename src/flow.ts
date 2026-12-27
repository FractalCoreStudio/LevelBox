import { laneOffset, lanePlan } from './lanes'
import type { Route } from './model'
import { atDistance, shift, type Junction, type Track } from './network'
import { lerp, clamp } from './model'
type Link = { route: Route; at: number }
type Leg = Link & { dir: number }
export class Driver {
  dir = 1
  readonly laneIndex: number
  at: number
  last?: Junction
  turn?: { from: ReturnType<typeof atDistance>; to: ReturnType<typeof atDistance>; j: Junction; f: number }
  constructor(
    public route: Route,
    public tracks: Map<Route, Track>,
    public junctions: Junction[],
    public seed: number,
    localIndex = seed,
  ) {
    const { forward, back } = lanePlan(route)
    const lane = localIndex % (forward + back)
    this.dir = lane < forward ? 1 : -1
    this.laneIndex = this.dir === 1 ? lane : lane - forward
    this.at = (seed * 63) % this.track.at(-1)!.length
  }
  get track() {
    return this.tracks.get(this.route)!
  }
  lane() {
    const p = atDistance(this.track, this.at),
      r = this.route
    const vehicle = shift(p, laneOffset(r, this.dir, this.laneIndex))
    vehicle.angle += this.dir < 0 ? Math.PI : 0
    return vehicle
  }
  tick(dt: number) {
    const delta = (dt * (this.route.limit ?? 50)) / 3.6
    if (this.turn) {
      const t = this.turn
      t.f = clamp(t.f + delta / (2 * t.j.radius + 2))
      const f = t.f,
        a = t.from,
        b = t.to,
        c = t.j
      const val = (s: 'x' | 'z' | 'y') => (1 - f) ** 2 * a[s] + 2 * f * (1 - f) * c[s] + f * f * b[s]
      const angle = Math.atan2(lerp(c.z - a.z, b.z - c.z, f), lerp(c.x - a.x, b.x - c.x, f))
      if (f >= 1) this.turn = undefined
      return { x: val('x'), y: val('y'), z: val('z'), angle }
    }
    const end = this.track.at(-1)!.length
    this.at = clamp(this.at + delta * this.dir, 0, end)
    if (
      this.last &&
      !this.last.links.some(
        (l) => l.route === this.route && Math.abs(l.at - this.at) < this.last!.radius + 4,
      )
    )
      this.last = undefined
    for (const j of this.junctions) {
      if (j === this.last || j.kind === 'crossing') continue
      const l = j.links.find((l) => l.route === this.route)
      if (!l || (l.at - this.at) * this.dir > j.radius + 1 || (l.at - this.at) * this.dir < 0) continue
      const choices: Leg[] = []
      for (const link of j.links)
        for (const dir of [-1, 1]) {
          if (link.route.kind !== 'road' || (link.route === this.route && dir !== this.dir)) continue
          const at = link.at + dir * (j.radius + 1)
          if (at >= 0 && at <= this.tracks.get(link.route)!.at(-1)!.length)
            choices.push({ route: link.route, dir, at })
        }
      this.last = j
      if (!choices.length) break
      const choice = choices[this.seed++ % choices.length]
      if (choice.route === this.route) break
      const from = this.lane()
      this.route = choice.route
      this.dir = choice.dir
      this.at = choice.at
      this.turn = { from, to: this.lane(), j, f: 0 }
      return from
    }
    if (this.at <= 0 || this.at >= end) this.dir = this.at <= 0 ? 1 : -1
    return this.lane()
  }
}
