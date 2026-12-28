import type { Route } from './model'
import { clamp } from './model'

export const roadWidths = [0, 8, 16, 20, 24, 30, 36, 42, 48]
export const railWidths = [0, 5.5, 11, 16.5, 22]

export function lanePlan(r: Partial<Route>) {
  const count = r.lanes ?? 2
  const forward = count === 1 ? 1 : clamp(r.forwardLanes ?? Math.ceil(count / 2), 1, count - 1)
  const back = count === 1 ? 1 : count - forward
  const left = r.traffic === 'left'
  return { count, forward, back, divider: left ? forward : back }
}

// Signed offsets in drawing direction. Lane zero is next to the outer curb.
export function laneOffset(r: Route, dir: number, index: number) {
  const { count, forward, back } = lanePlan(r)
  const side = (r.traffic === 'left' ? -1 : 1) * dir
  return side * r.w * (0.5 - ((index % (dir > 0 ? forward : back)) + 0.5) / count)
}
