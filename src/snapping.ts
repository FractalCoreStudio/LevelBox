import { clamp, dist, height, lerp, nearest, onMap, type Point, type Project, type Route } from './model'
import { streetLip, outward } from './connections'
import { atDistance, type Junction, type Track } from './network'

type Target = 'end' | 'axis' | 'edge' | 'portal' | 'node' | 'grid' | 'loop'
export type Snap = {
  key: string
  point: Point
  kind: Target
  y?: number
  title: string
  route?: Route
  detail?: string
  blocked?: string
  distance: number
}
type Screen = {
  p: Point
  project: (p:Point,y:number)=>Point
  atHeight: (y:number)=>Point
}
type Query = {
  map: Project
  tracks: Map<Route, Track>
  paths?: ReadonlyMap<Route, Track>
  junctions: Junction[]
  visible: (r: Route) => boolean
  kind: string
  p: Point
  zoom: number
  screen?: Screen
  keep?: string
  skip?: Route
  from?: Point
  loop?: Point
  lift?: number
  fromLift?: number
  manualStairs?: boolean
  endpoint?: boolean
  branch?: boolean
  bridge?: boolean
  grid?: boolean
}
export const snapRadius = (zoom: number) => Math.min(25, 15 / zoom)
const names: Record<string,string> = { road:'Straße', rail:'Gleis', foot:'Gehweg', bike:'Radweg' }
const signed = (n: number) => (n >= .05 ? '+' : '') + (Math.abs(n) < .05 ? 0 : n).toFixed(1).replace('.',',')

// Use the nearest sampled span, not just its closest vertex. The resulting
// point must lie on the centreline used by analyzeNetwork, even on a bend.
function surface(track: Track, p: Point, screen?: Screen) {
  const cursor=screen?.p??p
  let best = Infinity, at = 0, y = track[0].y, bridge = false
  let point:Point=track[0]
  let a=screen?.project(track[0],y)??track[0]
  for (let i=1; i<track.length; i++) {
    const start=track[i-1], end=track[i], b=screen?.project(end,end.y)??end
    const dx=b.x-a.x, dz=b.z-a.z
    const t=clamp(((cursor.x-a.x)*dx+(cursor.z-a.z)*dz)/(dx*dx+dz*dz||1))
    const d=(a.x+t*dx-cursor.x)**2+(a.z+t*dz-cursor.z)**2
    a=b
    if (d>=best) continue
    best=d
    point={x:lerp(start.x,end.x,t),z:lerp(start.z,end.z,t)}
    at=lerp(start.length,end.length,t)
    y=lerp(start.y,end.y,t)
    bridge=!!(t<.5?start.bridge:end.bridge)
    if (d<1e-12) break
  }
  return { point, y, bridge, u:at/(track.at(-1)!.length||1) }
}

export function candidates(q: Query) {
  const {map, p, zoom, screen, from, kind, skip, tracks}=q
  const walk=kind==='foot'||kind==='bike', unit=map.settings.size/1000
  const limit=snapRadius(zoom)
  const result:Snap[]=[]
  const nominal=(v:Point,lift=0)=>{
    const ground=height(map,v.x,v.z)
    return (walk?Math.max(.6,ground)+.18:ground+(kind==='rail'?.58:.16))+lift/unit
  }
  const eligible=(r:Route)=>r!==skip&&!r.yard&&r.points.length>=2&&q.visible(r)
  function add(tag: Target, point: Point, key: string, title: string, r?: Route, blocked?: string, y?: number,
    sample?: Pick<ReturnType<typeof surface>,'y'|'u'|'bridge'>) {
    if (!onMap(map,point.x,point.z) || (from && dist(from,point)<.001)) return
    if (!screen&&tag!=='grid'&&dist(point,p)>limit) return
    let detail: string|undefined
    const track=r&&(tracks.get(r)??q.paths?.get(r))
    if (r && track?.length && tag!=='edge') {
      sample??=surface(track,point)
      y=sample.y
      const delta=(y-nominal(point,q.lift))*unit
      const lift=lerp(r.startHeight??0,r.endHeight??0,sample.u)
      const onBridge=r.base==='bridge'||((!r.base||r.base==='auto')&&sample.bridge)
      const onSpan=sample.u>1e-5&&sample.u<1-1e-5
      if ((tag==='axis'||(tag==='node'&&onSpan)) && onBridge) blocked='Brücke · am Ende anschließen'
      if (!walk && !q.branch && Math.abs(delta)>1.8 &&
          (Math.abs(lift-(q.lift??0))>1.8||q.bridge||onBridge)) {
        blocked='Andere Höhe · Δ '+signed(delta)+' m'
      }
      if (walk && Math.abs(delta)>1.8 && (q.manualStairs || r.stairs==='manual'))
        blocked='Andere Höhe · Δ '+signed(delta)+' m'
    }
    const distance=screen?dist(screen.project(point,y??Math.max(0,height(map,point.x,point.z))+1.8),screen.p):dist(point,p)*zoom
    if (screen&&tag!=='grid'&&distance>limit*zoom) return
    if (y!==undefined && from && dist(from,point)>.1) {
      const rise=y-nominal(from,q.fromLift)
      detail='≈ Δ '+signed(rise*unit)+' m · '+signed(100*rise/dist(from,point))+' %'
    }
    result.push({key,point:{x:point.x,z:point.z},kind:tag,title,route:r,y,distance,blocked,detail})
  }
  if(q.loop) add('loop',q.loop,'loop','Kurve schließen')
  if(!walk) for(const [i,node] of q.junctions.entries()){
    if((!screen&&dist(p,node)>limit+1) || node.links.some(l=>l.route===skip)) continue
    const hosts=node.links.filter(l=>l.route.kind===kind&&eligible(l.route))
    for (const host of hosts) {
      const track=tracks.get(host.route)
      if(!track?.length)continue
      const position=atDistance(track,host.at)
      add('node',position,'node'+i+':'+map.routes.indexOf(host.route),kind==='rail'?'Gleisknoten':'Kreuzung',host.route,undefined,undefined,
        {y:position.y,bridge:!!position.bridge,u:host.at/(track.at(-1)!.length||1)})
    }
  }
  for (const [i,r] of map.routes.entries()) {
    const portal=q.endpoint!==false&&!walk&&r.kind==='tunnel'&&(r.interior??'road')===kind
    const edge=q.endpoint!==false&&walk&&r.kind==='road'
    if((!portal&&!edge&&r.kind!==kind)||!eligible(r))continue
    const key=(r.id??i)+':'
    const track=tracks.get(r)??q.paths?.get(r)
    if(edge) {
      if(!track?.length)continue
      const target=screen?screen.atHeight(surface(track,p,screen).y+.18):p
      if(nearest(target,r).d>r.w/2+14+limit) continue
      const lip=streetLip(r,track,target,from)
      if(!lip)continue
      const normal=outward(lip)
      const approach=from && (from.x-lip.x)*Math.cos(normal)+(from.z-lip.z)*Math.sin(normal)
      const issue=q.manualStairs?'Manuelle Treppe · kein Bordsteinanschluss':lip.bridge?'Brücke · am Land anschließen':approach!==undefined&&approach<=Math.max(.15,dist(from!,lip)*.14)?'Vom Gehwegrand nach außen führen':undefined
      add('edge',lip,key+'edge'+lip.side,'Straßenrand',r,issue,lip.y)
      continue
    }
    // The path renderer curves its final metres into the curb. Target that
    // visible line, which can be different from the ungraded input knots.
    const path=walk?q.paths?.get(r):undefined
    const centre=path&&path.length>1?{...r,points:path}:r
    for (const index of [0,-1]) {
      const end=centre.points.at(index)!
      const profileEnd=track?.at(index)
      add(portal?'portal':'end',end,key+index,portal?'Tunnelportal':names[kind]+' · Ende',r,undefined,undefined,
        profileEnd&&{y:profileEnd.y,bridge:!!profileEnd.bridge,u:index===0?0:1})
    }
    if(portal)continue
    const sample=screen&&track?.length?surface(track,p,screen):undefined
    const point=sample?.point??nearest(p,centre).point
    add('axis',point,key+'axis',names[kind]+' · Verlauf',r,undefined,undefined,sample)
  }
  if(q.grid) {
    const point={x:Math.round(p.x/10)*10,z:Math.round(p.z/10)*10}
    add('grid',point,'grid','Raster')
  }
  // Give endpoints and junctions a small capture advantage without pulling
  // an exact hit off an unrelated segment near the edge of the radius.
  const priority={loop:0,node:0,end:1,portal:1,edge:2,axis:2,grid:3}
  const rank=(c:Snap)=>c.kind==='grid'?2:Number(!!c.blocked)
  const score=(c:Snap)=>c.distance+priority[c.kind]*5
  result.sort((a,b)=>rank(a)-rank(b)||score(a)-score(b)||priority[a.kind]-priority[b.kind]||a.key.localeCompare(b.key))
  const unique:Snap[]=[]
  for (const hit of result) {
    if(hit.blocked&&unique.length)continue
    const duplicate=unique.findIndex(c=>c.blocked===hit.blocked&&dist(c.point,hit.point)*zoom<1.5&&
      (c.y===undefined||hit.y===undefined||Math.abs(c.y-hit.y)*unit<1.8)&&
      (!q.branch||c.route===hit.route))
    if(duplicate<0)unique.push(hit)
    else if(hit.key===q.keep)unique[duplicate]=hit
  }
  return unique
}

// The pointer-down pass performs the same query as hover. Keep an explicit
// Tab choice across tiny mouse movements and changes to the distance order.
export class SnapChoice {
  list:Snap[]=[]
  index=0
  private pinned?: {p:Point; key:string}
  private cursor?: Point
  private raw?: Point
  get active(){return this.list[this.index] as Snap|undefined}
  get placement(){return this.active&&!this.active.blocked?this.active.point:this.raw}
  pinnedKey(p:Point,zoom:number) {
    return this.pinned&&dist(this.pinned.p,p)*zoom<6?this.pinned.key:undefined
  }
  update(list:Snap[],p:Point,zoom:number,raw=p) {
    this.list=list
    this.cursor={...p}
    this.raw={...raw}
    const key=this.pinnedKey(p,zoom)
    const index=key?list.findIndex(c=>c.key===key):-1
    if(index<0)this.pinned=undefined
    this.index=Math.max(0,index)
    return this.active
  }
  cycle() {
    if(this.list.length<2||!this.cursor)return
    this.index=(this.index+1)%this.list.length
    this.pinned={p:this.cursor,key:this.active!.key}
    return this.active
  }
  reset(){this.list=[];this.index=0;this.pinned=this.cursor=this.raw=undefined}
}

export function drawSnap(ctx:CanvasRenderingContext2D, choice:SnapChoice,
  project:(p:Point,y?:number)=>readonly [number,number], width:number, height:number, edit=false) {
  const hit=choice.active
  if(!hit)return
  ctx.save()
  ctx.setLineDash([])
  const [x,y]=project(hit.point,hit.y)
  const ink='#10242a', color=hit.blocked?'#ffbf81':hit.kind==='grid'?'#d8dcff':'#8ff5d7'
  for(const item of choice.list){
    if(item===hit)continue
    const [u,v]=project(item.point,item.y)
    ctx.beginPath();ctx.arc(u,v,4,0,Math.PI*2)
    ctx.fillStyle=ink;ctx.fill();ctx.strokeStyle='#d5fff3';ctx.lineWidth=1.5;ctx.stroke()
  }
  ctx.beginPath()
  if(hit.blocked) {
    ctx.moveTo(x-7,y-7);ctx.lineTo(x+7,y+7);ctx.moveTo(x+7,y-7);ctx.lineTo(x-7,y+7)
  } else if(hit.kind==='grid')ctx.rect(x-8,y-8,16,16)
  else if(['edge','node','axis'].includes(hit.kind)){
    ctx.moveTo(x,y-11);ctx.lineTo(x+11,y);ctx.lineTo(x,y+11);ctx.lineTo(x-11,y);ctx.closePath()
  } else ctx.arc(x,y,11,0,Math.PI*2)
  ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke()
  ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.stroke()
  const cycle=choice.list.length>1?'   Tab '+(choice.index+1)+'/'+choice.list.length:''
  const title=(hit.blocked||hit.title)+cycle
  const sub=hit.blocked?'Kein Fang':edit?'Strg + Klick zum Zeichnen':hit.detail
  ctx.font='600 12px "Inter Variable", sans-serif'
  ctx.textAlign='left';ctx.textBaseline='middle'
  const w=Math.min(width-12,Math.ceil(Math.max(ctx.measureText(title).width,ctx.measureText(sub??'').width))+20)
  const h=sub?43:27
  const left=clamp(x+20+w>width||x>width*.52?x-w-20:x+20,6,width-w-6)
  const top=clamp(y-h-12,6,height-h-6)
  ctx.fillStyle='#10242af5'
  ctx.beginPath();ctx.roundRect(left,top,w,h,7);ctx.fill()
  ctx.fillStyle=color;ctx.fillText(title,left+10,top+14,w-20)
  if(sub) {
    ctx.font='500 11px "Inter Variable", sans-serif';ctx.fillStyle='#edf6f5'
    ctx.fillText(sub,left+10,top+30,w-20)
  }
  ctx.restore()
}
