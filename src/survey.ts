import type { Grip } from './view'
import { type Point, type Route, type Entity, type Project, height, samplePath, clamp } from './model'
import { roadProfile, type Track } from './network'
import { portalY, tunnelIssue } from './tunnels'

type XY = readonly [number, number]
type ProjectPoint = (p: Point, y: number) => XY

// Draw in screen space, independent of the depth buffer. Keep picking on the
// very same projected profile so buried segments remain selectable in 3D.
export class Survey {
  xray = false
  island?: { outline: Point[]; ready: boolean }
  tunnel?: Route
  private hits: { r: Route; a: XY; b: XY }[] = []
  pick(x: number, y: number) {
    let best = 10,
      route: Route | undefined
    for (const { a, b, r } of this.hits) {
      const dx = b[0] - a[0],
        dy = b[1] - a[1]
      const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))
      const d = Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t)
      if (d <= best) {
        best = d
        route = r
      }
    }
    return route
  }
  draw(
    ctx: CanvasRenderingContext2D,
    m: Project,
    tracks: Map<Route, Track>,
    project: ProjectPoint,
    selected: Entity | null,
    top: number,
    grips: Grip[],
    roads: boolean,
  ) {
    this.hits = []
    ctx.save()
    const stroke = (color: string, width: number, dash: number[] = []) => {
      ctx.lineWidth = width
      ctx.strokeStyle = color
      ctx.setLineDash(dash)
      ctx.stroke()
    }
    const dot = ([x, y]: XY, r: number, fill: string) => {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = fill
      ctx.fill()
      stroke('#0c2434', 1.8)
    }
    const drawRoute = (r: Route, live: boolean) => {
      const active = live || r === selected
      const ok = r.points.length === 1 ? height(m, r.points[0].x, r.points[0].z) >= 0 : !tunnelIssue(m, r)
      const accent = !ok ? '#ff8b79' : '#62edff'
      const t = active ? roadProfile(m, r) : tracks.get(r)!
      const line = t.map((p) => project(p, p.y))
      if (line.length > 1 && (this.xray || live)) {
        ctx.beginPath()
        line.forEach(([x, y], i) => {
          if (i) ctx.lineTo(x, y)
          else ctx.moveTo(x, y)
          if (!live && i) this.hits.push({ r, a: line[i - 1], b: line[i] })
        })
        stroke('#071d2add', active ? 10 : 7)
        stroke(accent, active ? 6 : 4)
        stroke('#0b4253', active ? 3 : 2, [7, 6])
      }
      for (const i of line.length === 1 ? [0] : [0, line.length - 1]) {
        const [x, y] = line[i]
        if (!active) {
          dot([x, y], 4, accent)
          continue
        }
        dot([x, y], 11, accent)
        ctx.textBaseline = 'middle'
        ctx.textAlign = 'center'
        ctx.font = 'bold 12px Inter, sans-serif'
        ctx.fillStyle = '#061d2a'
        ctx.fillText(i ? 'B' : 'A', x, y + 0.6)
        const index = i ? r.points.length - 1 : 0
        if (!live) grips.push({ kind: 'anchor', i: index, p: r.points[index], x, y: y + top })
      }
    }
    if (roads && this.xray)
      for (const r of tracks.keys()) if (r.kind === 'tunnel' && r !== selected) drawRoute(r, false)
    if (roads && selected?.kind === 'tunnel') drawRoute(selected, false)
    if (this.tunnel?.points.length) drawRoute(this.tunnel, true)
    if (this.island?.outline.length) {
      const { outline, ready } = this.island
      const at = (p: Point) => project(p, Math.max(0, height(m, p.x, p.z)) + 0.4)
      ctx.beginPath()
      for (const p of samplePath(outline.length > 2 ? [...outline, outline[0]] : outline, 5))
        ctx.lineTo(...at(p))
      if (!ready) {
        ctx.fillStyle = '#4ce8d72a'
        ctx.fill()
      }
      stroke(ready ? '#02273466' : '#022734cc', ready ? 2.5 : 4, [7, 5])
      stroke(ready ? '#ffffffbd' : '#affff4', ready ? 1.2 : 2, [7, 5])
      if (!ready) {
        if (outline.length < 24) for (const p of outline.slice(1)) dot(at(p), 3.7, '#fff')
        dot(at(outline[0]), 6, '#a5fff2')
      }
    }
    ctx.restore()
  }
}
