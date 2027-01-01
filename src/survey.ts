import type { Knot } from './model'
import { ring } from './curves'
import { cubic, lever, knots } from './planning'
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
  showIslands = false
  islandHits: XY[] = []
  island?: { outline: Point[]; ready: boolean; k?: Knot[]; active: number; section?: number; hover?: number }
  tunnel?: Route
  tunnelActive = () => 0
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
      if (line.length > 1 && (this.xray || active)) {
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
      const anchors=knots(r)
      if(active && (anchors.length>1 || anchors[0]?.outgoing)){
        // The sampled tunnel profile contains the source anchors in order.
        // Walk it once instead of performing a closest-segment search per grip.
        let j=0
        const levels=anchors.map((p,i)=>{
          if(!i)return t[0].y
          if(i===anchors.length-1)return t.at(-1)!.y
          while(j+1<t.length && Math.hypot(p.x-t[j].x,p.z-t[j].z)>.005)j++
          return t[j].y
        })
        const focus=clamp(this.tunnelActive(),0,anchors.length-1)
        for(let i=0;i<anchors.length;i++){
          const anchor=anchors[i], y0=levels[i], [x,y]=project(anchor,y0)
          if(!live && i<anchors.length-1){
            const mid=cubic(anchors,i,.5,r.smooth)
            const [mx,my]=project(mid,(y0+levels[i+1])*.5)
            const [ex,ey]=project(anchors[i+1],levels[i+1])
            if(Math.min(Math.hypot(mx-x,my-y),Math.hypot(mx-ex,my-ey))>19){
              dot([mx,my],6,'#a8f4ff')
              ctx.beginPath();ctx.moveTo(mx-3,my);ctx.lineTo(mx+3,my);ctx.moveTo(mx,my-3);ctx.lineTo(mx,my+3)
              stroke('#123744',1.5)
              grips.push({kind:'plus',i,p:mid,x:mx,y:my+top})
            }
          }
          if(i===focus)for(const side of ['incoming','outgoing'] as const){
            if(side==='incoming'?!i:i===anchors.length-1&&(!live||!anchor.outgoing))continue
            const p=lever(anchors,i,side,r.smooth), [hx,hy]=project(p,y0)
            if(Math.hypot(hx-x,hy-y)<13)continue
            ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(hx,hy)
            stroke('#153349',3);stroke('#80d8ff',1.5)
            dot([hx,hy],5,'#80d8ff')
            if(!live)grips.push({kind:side,i,p,x:hx,y:hy+top})
          }
          if(i && i<anchors.length-1){
            dot([x,y],i===focus?7:5,i===focus?'#b7f66a':'white')
            if(!live)grips.push({kind:'anchor',i,p:anchor,x,y:y+top})
          }
        }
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
        const index = i ? anchors.length - 1 : 0
        if (!live) grips.push({ kind: 'anchor', i: index, p: anchors[index], x, y: y + top })
      }
    }
    if (roads && this.xray)
      for (const r of tracks.keys()) if (r.kind === 'tunnel' && r !== selected) drawRoute(r, false)
    if (roads && selected?.kind === 'tunnel') drawRoute(selected, false)
    if (this.tunnel?.points.length) drawRoute(this.tunnel, true)
    this.islandHits = []
    if (this.showIslands) {
      for (const [i, layer] of (m.islands ?? []).entries()) {
        const { outline } = layer.recipe
        const at = (p: Point) => project(p, Math.max(0, height(m,p.x,p.z)) + .4)
        ctx.beginPath()
        for (const p of outline) ctx.lineTo(...at(p))
        ctx.closePath()
        stroke('#10212cbc', 3.5, [6, 5])
        stroke('#9ff5dc', 1.6, [6, 5])
        const center = { x: 0, z: 0 }
        for (const p of outline) {
          center.x += p.x / outline.length
          center.z += p.z / outline.length
        }
        const [x,y] = at(center)
        this.islandHits.push([x, y + top])
        dot([x,y], 12, '#aaffd7')
        ctx.font = 'bold 12px Inter, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = '#12262d'
        ctx.fillText(String(i + 1),x,y)
      }
    }
    if (this.island?.outline.length) {
      const { outline, ready, k, active, section, hover } = this.island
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
      if (k?.length) {
        const loop = ring(k)
        const grip = (p: Point, i: number, kind: Grip['kind']) => {
          const [x, y] = at(p)
          grips.push({ x, y: y + top, p, i, kind })
          if (kind === 'plus') {
            dot([x,y], 6.5, '#183239')
            ctx.fillStyle = '#beff68'
            ctx.fillRect(x-3.5, y-.7, 7, 1.4)
            ctx.fillRect(x-.7, y-3.5, 1.4, 7)
          } else if (kind === 'anchor') dot([x,y], 5.8, i === (section ?? active) ? '#beff68' : '#fff')
          else dot([x,y], 4.7, '#82dcfa')
        }
        if (section !== undefined && section >= 0 && hover !== undefined && hover < k.length && section < k.length) {
          ctx.beginPath()
          const count = (hover - section + k.length) % k.length
          for (let j = 0; j < count; j++)
            for (let t = 0; t <= 24; t++) ctx.lineTo(...at(cubic(loop, 1 + (section + j) % k.length, t / 24)))
          stroke('#60e1ff', 5)
        }
        if (section === undefined) {
          if (ready && k.length < 512) k.forEach((p,i) => {
            const a = at(p), b = at(k[(i+1)%k.length])
            if (Math.hypot(a[0]-b[0], a[1]-b[1]) > 34) grip(cubic(loop, i+1, .5), i, 'plus')
          })
          if (k[active]) for (const side of ['incoming','outgoing'] as const) {
            if (!ready && !k[active][side]) continue
            const p = lever(loop, active+1, side)
            ctx.beginPath()
            ctx.moveTo(...at(k[active]))
            ctx.lineTo(...at(p))
            stroke('#85ddff', 1.8, [4,3])
            grip(p, active, side)
          }
        }
        k.forEach((p,i) => grip(p, i, 'anchor'))
      } else if (!ready) {
        if (outline.length < 24) for (const p of outline.slice(1)) dot(at(p), 3.7, '#fff')
        dot(at(outline[0]), 6, '#a5fff2')
      }
    }
    ctx.restore()
  }
}
