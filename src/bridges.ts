import { asphaltEdge } from './edges'
import { clamp, dist, edgeWidth, lerp, type Route } from './model'
import { atDistance, isBridge, shift, type ClearSpan, type Node3, type Track } from './network'

type Vertex = [number, number, number]
type Profile = [across: number, rise: number]
type Mesh = {
  tri(a: Vertex, b: Vertex, c: Vertex, color: number): void
  quad(a: Vertex, b: Vertex, c: Vertex, d: Vertex, color: number): void
}
type Ground = (x: number, z: number) => number

const concrete = 0xb5b3a5
const fascia = 0xc5c3b4
const shadow = 0x92948d
const steel = 0x58656a
const galvanized = 0x839295
const kerb = .18

export const carriesBridge = (r: Route, a: Node3, b: Node3) =>
  (r.kind === 'road' || r.kind === 'rail') && (isBridge(r, a) || isBridge(r, b))

function point(p: Node3, u: number, h: number, d = 0): Vertex {
  const c = Math.cos(p.angle), s = Math.sin(p.angle)
  return [p.x + d * c - u * s, p.y + h, p.z + d * s + u * c]
}

function skin(out: Mesh, track: Track, outline: Profile[], colors: number[], caps = false) {
  const rows = track.map(p => outline.map(([u, h]) => point(p, u, h)))
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], b = rows[i]
    for (let j = 0; j < colors.length; j++) {
      const k = (j + 1) % outline.length
      out.quad(a[j], b[j], b[k], a[k], colors[j])
    }
  }
  if (!caps) return
  const a = rows[0], b = rows.at(-1)!
  for (let j = 1; j < outline.length - 1; j++) {
    out.tri(a[0], a[j], a[j + 1], shadow)
    out.tri(b[0], b[j + 1], b[j], shadow)
  }
}

function pad(p: Node3, u: number, y: number, d: number, w: number, chamfer: number): Vertex[] {
  return [
    [-d, -w + chamfer], [-d + chamfer, -w], [d - chamfer, -w], [d, -w + chamfer],
    [d, w - chamfer], [d - chamfer, w], [-d + chamfer, w], [-d, w - chamfer],
  ].map(([x, z]) => point(p, u + z, y - p.y, x))
}

// Two chamfered sections give the concrete a visible edge in grazing light.
function pierBlock(out: Mesh, p: Node3, u: number, low: number, high: number, d: number, w: number,
  topD: number, topW: number, color: number, top = false, bottom = false,
) {
  const a = pad(p, u, low, d, w, Math.min(d, w) * .32)
  const b = pad(p, u, high, topD, topW, Math.min(topD, topW) * .32)
  for (let i = 0; i < a.length; i++) {
    const j = (i + 1) % a.length
    out.quad(a[i], b[i], b[j], a[j], i % 2 ? color : shadow)
  }
  if (top) for (let i = 1; i < b.length - 1; i++) out.tri(b[0], b[i + 1], b[i], color)
  if (bottom) for (let i = 1; i < a.length - 1; i++) out.tri(a[0], a[i], a[i + 1], color)
}

function girderTrack(track: Track, max: number) {
  const rows = [track[0]]
  for (let i = 1; i < track.length - 1; i++) {
    const a = rows.at(-1)!, b = track[i], c = track[i + 1]
    if (c.length - a.length > max || Math.abs(c.angle - a.angle) > .086 ||
      Math.abs(b.y - lerp(a.y, c.y, (b.length - a.length) / (c.length - a.length))) > .035)
      rows.push(b)
  }
  rows.push(track.at(-1)!)
  return rows
}

function guardrail(out: Mesh, track: Track, u: number, side: number, walk: boolean, unit: number) {
  const center = u - side * Math.min(.25 * unit, .26)
  const railHeight = (walk ? 1.12 : .80) * unit
  const concreteTop = kerb + .11 * unit
  const inner = u - side * Math.min(.42 * unit, .48)
  const inset = Math.min(inner, u), edge = Math.max(inner, u)
  // The concrete upstand covers the deck edge and leaves a drip lip below.
  skin(out, track, [[inset, -.045], [edge, -.045], [edge, concreteTop], [inset, concreteTop]],
    [shadow, concrete, fascia, concrete], true)
  const low = track[0].length, high = track.at(-1)!.length
  const from = low + Math.min(.16 * unit, (high - low) * .2)
  const to = high - Math.min(.16 * unit, (high - low) * .2)
  const bars = girderTrack(track, 6 * unit).filter(p => p.length > from && p.length < to)
  bars.unshift(atDistance(track, from))
  bars.push(atDistance(track, to))
  const bar = (h: number, halfWidth: number, halfHeight: number, color: number) => {
    const cap = h + railHeight
    skin(out, bars, [
      [center - halfWidth, cap + halfHeight], [center - halfWidth, cap - halfHeight],
      [center + halfWidth, cap - halfHeight], [center + halfWidth, cap + halfHeight],
    ], [color, steel, color, galvanized], true)
  }
  bar(kerb, .055 * unit, .042 * unit, steel)
  bar(kerb - (walk ? .42 : .22) * unit, .036 * unit, (walk ? .026 : .063) * unit, galvanized)
  const bays = Math.max(1, Math.ceil((to - from) / (3.15 * unit)))
  for (let i = 0; i <= bays; i++) {
    const p = atDistance(track, lerp(from, to, i / bays)), width = (i === 0 || i === bays ? .093 : .055) * unit
    // The top rail closes the top of the post.
    const a = { ...p, x: p.x - Math.cos(p.angle) * width, z: p.z - Math.sin(p.angle) * width }
    const b = { ...p, x: p.x + Math.cos(p.angle) * width, z: p.z + Math.sin(p.angle) * width }
    skin(out, [a, b], [
      [center - width, kerb + railHeight], [center - width, concreteTop - .02],
      [center + width, concreteTop - .02], [center + width, kerb + railHeight],
    ], [steel, steel, steel, steel])
  }
}

function supportPositions(start: number, end: number, spacing: number, margin: number, spans: ClearSpan[],
  available: (d: number) => boolean, startSeat: boolean, endSeat: boolean,
) {
  const length = end - start
  const bounds = [start + Math.min(margin, length / 4), end - Math.min(margin, length / 4)]
  const endBearings = Number(startSeat) + Number(endSeat)
  const minPiers = Math.min(2 - endBearings, length < spacing * .62 ? 1 : 2)
  const count = Math.max(minPiers, Math.round(length / spacing) - 1)
  const supports: number[] = []
  for (let i = 0; i < count; i++) {
    const fraction = count === 1 && startSeat !== endSeat ? startSeat ? .74 : .26 : (i + 1) / (count + 1)
    const d = lerp(start, end, fraction)
    // A wide clearance corridor can eat a whole bay. Search toward either bank
    // before omitting the pier, and keep the surviving piers clear of one another.
    let best: number | undefined
    for (let n = 0; n <= 12 && best === undefined; n++) {
      for (const sign of [-1, 1]) {
        const x = d + sign * n * spacing / 16
        if (x < bounds[0] || x > bounds[1] ||
          supports.some(p => Math.abs(p - x) < Math.min(spacing * .59, length * .35)) ||
          spans.some(s => Math.abs(s.at - x) <= s.radius + margin) || !available(x)) continue
        best = x
        break
      }
    }
    if (best !== undefined) supports.push(best)
  }
  return supports.sort((a, b) => a - b)
}

function abutment(out: Mesh, p: Node3, direction: number, left: number, right: number, unit: number,
  soffit: number, ground: Ground, wing: boolean,
) {
  const span = right - left
  const center = (left + right) * .5
  const at = (u: number, y: number, d: number): Vertex => point(p, u, y - p.y, d * direction)
  const foundation = (v: Vertex) => Math.min(v[1] - .1, ground(v[0], v[2]) - .46 * unit)
  const face = (a: Vertex, b: Vertex, c: Vertex, d: Vertex, color: number) =>
    direction < 0 ? out.quad(a, b, c, d, color) : out.quad(d, c, b, a, color)
  const seat = p.y - soffit
  const near = { ...p, x: p.x + Math.cos(p.angle) * direction * .53 * unit,
    z: p.z + Math.sin(p.angle) * direction * .53 * unit }
  const blockD = 1.04 * unit, blockW = span * .47
  const floor = Math.min(...pad(near, center, seat, blockD, blockW, .14 * unit).map(foundation))
  pierBlock(out, near, center, floor, seat - .29 * unit, blockD, blockW, blockD * .88, blockW * .97, concrete)
  pierBlock(out, near, center, seat - .29 * unit, p.y - .24 * unit, blockD * .94, blockW,
    blockD, blockW, fascia, true)
  if (!wing) return
  for (const side of [-1, 1]) {
    const u = side < 0 ? left : right
    const run = clamp((seat - floor) * 1.24, 2.45 * unit, 8.5 * unit)
    const a = at(u - side * .14 * unit, p.y + .15, .16 * unit)
    const c = at(u + side * run * .28, p.y, run)
    c[1] = Math.min(p.y - .15, ground(c[0], c[2]) + .24 * unit)
    const trim = (v: Vertex, delta: number): Vertex =>
      [v[0] + Math.sin(p.angle) * delta, v[1], v[2] - Math.cos(p.angle) * delta]
    const base = (v: Vertex): Vertex => [v[0], foundation(v), v[2]]
    const A = trim(a, side * .39 * unit), C = trim(c, side * .31 * unit)
    const points: [Vertex, Vertex, Vertex, Vertex] = side < 0 ? [a, c, C, A] : [A, C, c, a]
    face(...points, fascia)
    const [l, k, v, w] = points
    face(k, l, base(l), base(k), concrete)
    face(w, v, base(v), base(w), shadow)
    face(v, k, base(k), base(v), concrete)
    face(l, w, base(w), base(l), concrete)
  }
}

export function bridgeStructure(out: Mesh, r: Route, track: Track, scale: number, ground: Ground,
  spans: ClearSpan[], openSide: (i: number, side: number) => boolean,
  onPier: (p: Node3, halfWidth: number) => boolean,
) {
  const left = -edgeWidth(r, -1) - .7, right = edgeWidth(r, 1) + .7
  const width = right - left, center = (right + left) * .5
  const unit = 1 / scale
  const spacing = Math.max(5, r.spacing ?? 24) * unit
  const deckHalf = Math.min(.48 * unit, width * .046)
  const slab = Math.min(.38 * unit, width * .041)
  const supportHalf = Math.min(1.19 * unit, spacing * .19)
  const soffitLimit = Math.min(2.45 * unit, width * .21)
  const closed = dist(track[0], track.at(-1)!) < .1
  for (let i = 1; i < track.length; i++) {
    if (!carriesBridge(r, track[i - 1], track[i])) continue
    const first = i - 1
    while (i + 1 < track.length && carriesBridge(r, track[i], track[i + 1])) i++
    const rows = track.slice(first, i + 1)
    const a = rows[0], b = rows.at(-1)!
    if (b.length - a.length < .0001) continue
    const reserved = spans.filter(s => s.at + s.radius > a.length && s.at - s.radius < b.length)
    const bank = (p: Node3) => {
      const here = ground(p.x, p.z)
      return here > .18 && p.y - here < 6.35 * unit &&
        !reserved.some(s => Math.abs(s.at - p.length) <= s.radius + supportHalf) && !onPier(p, width * .48)
    }
    const startSeat = !(closed && first === 0) && bank(a)
    const endSeat = !(closed && i === track.length - 1) && bank(b)
    const enoughSpace = (d: number) => {
      const p = atDistance(rows, d)
      return p.y - ground(p.x, p.z) > slab + .78 * unit && !onPier(p, width * .45)
    }
    const supports = supportPositions(a.length, b.length, spacing, supportHalf * 1.38, reserved,
      enoughSpace, startSeat, endSeat)
    const joints = [a.length, ...supports, b.length]
    const bay = Math.max(...joints.slice(1).map((d, j) => d - joints[j]))
    const room = reserved.reduce((max, s) => Math.min(max, s.clearance === undefined ? max :
      Math.max(slab + .29 * unit, s.clearance - 1.23 * unit)), soffitLimit)
    const soffit = clamp(.45 * unit + bay / 28, slab + .29 * unit, Math.min(soffitLimit, room))
    skin(out, rows, [[left, 0], [left + deckHalf * .22, -slab * .42],
      [left + deckHalf, -slab], [right - deckHalf, -slab],
      [right - deckHalf * .22, -slab * .42], [right, 0]], [fascia, concrete, shadow, concrete, fascia], true)
    const beams = clamp(Math.ceil(width / (4.8 * unit)), 2, 6)
    const beamCenters = Array.from({ length: beams }, (_, j) => center + width * .71 * (j / (beams - 1) - .5))
    const web = Math.min(.33 * unit, width * .038)
    const beamRows = girderTrack(rows, 7.3 * unit)
    for (const u of beamCenters)
      skin(out, beamRows, [[u - web * 1.40, -slab + .022], [u - web * .91, -soffit + web * .42],
        [u - web * .55, -soffit], [u + web * .55, -soffit], [u + web * .91, -soffit + web * .42],
        [u + web * 1.40, -slab + .022]], [concrete, fascia, shadow, fascia, concrete], true)
    if (startSeat) abutment(out, a, -1, left, right, unit, soffit, ground, first > 0)
    if (endSeat) abutment(out, b, 1, left, right, unit, soffit, ground, i < track.length - 1)
    for (const d of supports) {
      const p = atDistance(rows, d)
      const top = p.y - soffit - .14 * unit
      const cap = Math.min(.7 * unit, (top - ground(p.x, p.z)) * .26)
      const columns = width * scale >= 12 ? [center - width * .24, center + width * .24] : [center]
      if (cap <= 0) continue
      for (const u of columns) {
        const q = shift(p, u)
        const land = ground(q.x, q.z), base = Math.min(land + .19 * unit, top - cap - .25 * unit)
        const h = top - cap - base
        const column = Math.min(1.66 * unit, .79 * unit + h * .027)
        pierBlock(out, p, u, base - .56 * unit, base, column * 1.4, column * 1.7,
          column * 1.4, column * 1.7, shadow, true)
        pierBlock(out, p, u, base, top - cap, column, column * 1.1, column * .84, column, concrete)
      }
      pierBlock(out, p, center, top - cap, top, supportHalf * .74, width * .31,
        supportHalf, width * .415, fascia, true, true)
      for (const u of beamCenters)
        pierBlock(out, p, u, top, p.y - soffit + .014, .31 * unit, web * 1.03,
          .31 * unit, web * 1.03, steel)
    }
    if (r.kind === 'road') for (const [p, seat] of [[a, startSeat], [b, endSeat]] as const) {
      if (!seat || p.length < .12 || p.length > track.at(-1)!.length - .12) continue
      const l = -asphaltEdge(r, -1), v = asphaltEdge(r, 1)
      out.quad(point(p, l, .019, -.048 * unit), point(p, v, .019, -.048 * unit),
        point(p, v, .019, .048 * unit), point(p, l, .019, .048 * unit), steel)
    }
    for (const side of [-1, 1]) {
      const edge = side < 0 ? left : right
      const walk = edgeWidth(r, side) > asphaltEdge(r, side)
      for (let j = first + 1; j <= i; j++) {
        if (!openSide(j, side)) continue
        const start = j - 1
        while (j < i && openSide(j + 1, side)) j++
        const guard = track.slice(start, j + 1)
        if (r.kind === 'rail' && !walk) {
          const a = Math.min(edge, side * r.w / 2), b = Math.max(edge, side * r.w / 2)
          skin(out, guard, side < 0 ? [[b, 0], [a, kerb]] : [[b, kerb], [a, 0]], [concrete])
        }
        guardrail(out, guard, edge, side, walk || r.kind === 'rail', unit)
      }
    }
  }
}
