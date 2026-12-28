import {type Item,type Point,type Project,type Route,clamp,dist,edgeWidth,height,nearest,onMap} from './model'
import {atDistance,isBridge,roadProfile,shift,type Junction,type Track} from './network'
import {conflicts,footprint,fraction,initKnots,isBuilding,uid} from './planning'
import {platform,platformBerth,railSide} from './railway'
import {railWidths} from './lanes'

export const stationOwner=(m:Project,o:Item)=>m.routes.find(r=>r.kind==='rail' && !r.yard && r.id && r.id===o.attached)
export const connections=(m:Project,o:Item)=>m.routes.filter(r=>r.kind==='rail' && !r.yard && r.id && r.id!==o.attached && nearest(o,r).d<115)
export function overlaps(a:Item,b:Item,margin=.5) {
  return [a.angle,b.angle].every(angle=>[angle,angle+Math.PI/2].every(t=>{
    const proj=(v:Item)=>(v.w*Math.abs(Math.cos(t-v.angle))+v.d*Math.abs(Math.sin(t-v.angle)))/2
    return Math.abs(Math.cos(t)*(a.x-b.x)+Math.sin(t)*(a.z-b.z))<proj(a)+proj(b)+margin
  }))
}
export function stationGround(m: Project, site: Pick<Item, 'x' | 'z' | 'angle' | 'w' | 'd'>) {
  const c = Math.cos(site.angle), s = Math.sin(site.angle)
  const cols = Math.max(2, Math.ceil(site.w / 5)), rows = Math.max(2, Math.ceil(site.d / 5))
  for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) {
    const u = (i / cols - .5) * site.w, v = (j / rows - .5) * site.d
    const x = site.x + u * c - v * s, z = site.z + u * s + v * c
    if (!onMap(m, x, z) || height(m, x, z) < .45) return false
  }
  return true
}

function stationSpan(r: Route, t: Track, center: number, width: number, nodes: Junction[]) {
  const a = atDistance(t, center)
  if (nodes.some(j => (j.kind === 'switch' || j.kind === 'railcross' || j.kind === 'crossing') &&
    j.links.some(l => l.route === r && Math.abs(center - l.at) < width / 2 + j.radius + 3))) return false
  const first = center - width / 2, last = center + width / 2
  return ![atDistance(t, first), ...t.filter(p => p.length > first && p.length < last), atDistance(t, last)].some(b => {
    const drift = (b.z - a.z) * Math.cos(a.angle) - (b.x - a.x) * Math.sin(a.angle)
    return isBridge(r, b) || Math.abs(drift) > .84 || Math.abs(b.y - a.y) > 1.25
  })
}

function fit(m:Project,r:Route,t:Track,p:Point,w:number,d:number,side:number, nodes?: Junction[]) {
  // A straight hall may shorten on curves, but never cut the inside rail.
  for(let width=Math.min(w,t.at(-1)!.length-4);width>=12;width-=2){
    const site=platform(m,r,t,p,width,d,side)
    const center=clamp(fraction(r,p)*t.at(-1)!.length,width/2+2,t.at(-1)!.length-width/2-2)
    if (nodes) {
      if (stationSpan(r, t, center, width, nodes) && stationGround(m, {...site, w: width, d})) return {...site, w: width}
      continue
    }
    const a=atDistance(t,center)
    if([-1,-.5,.5,1].some(v=>{
      const b=atDistance(t,center+v*width/2)
      const drift=(b.z-a.z)*Math.cos(a.angle)-(b.x-a.x)*Math.sin(a.angle)
      return Math.abs(drift)>.84 || Math.abs(b.y-a.y)>1.25
    }))continue
    return {...site,w:width}
  }
}
export function stationFit(m:Project,r:Route,t:Track,p:Point,w:number,d:number,side:number,nodes:Junction[]=[]) {
  return fit(m,r,t,p,w,d,side,nodes)
}
// Auxiliary rails are ordinary network edges. The station owns their stable IDs,
// so rebuilding the fan never duplicates a route in the project or export.
function siding(m:Project,o:Item,r:Route,t:Track,index:number):Route|undefined {
  const sign=-railSide(r,o),len=t.at(-1)!.length, center=len*fraction(r,o)
  const offset=edgeWidth(r,sign)+7+index*11
  const shoulder=o.w/2+4,run=Math.max(26,offset*1.65)
  const left=Math.max(0,center-shoulder-run),right=Math.min(len,center+shoulder+run)
  if(center-shoulder-left<14 || right-center-shoulder<14)return
  const points:Point[]=[]
  const n=Math.ceil((right-left)/3)
  for(let i=0;i<=n;i++){
    const s=left+(right-left)*i/n
    const f=clamp(Math.min((s-left)/(center-shoulder-left),(right-s)/(right-center-shoulder)))
    const q=atDistance(t,s),p=shift(q,sign*offset*f*f*(3-2*f))
    if(!onMap(m,p.x,p.z)||height(m,p.x,p.z)<.5 || Math.abs(height(m,p.x,p.z)-q.ground)>3)return
    if(m.routes.some(other=>other!==r&&!other.yard&&['rail','road','river'].includes(other.kind)&&
      nearest(p,other).d<other.w/2+3))return
    points.push({x:p.x,z:p.z})
  }
  const route:Route={id:'y'+o.id+index,kind:'rail',w:railWidths[1],tracks:1,branch:true,limit:40,cars:r.cars,points,yard:o.id,
    startHeight:(r.startHeight??0)*(1-left/len)+(r.endHeight??0)*left/len,
    endHeight:(r.startHeight??0)*(1-right/len)+(r.endHeight??0)*right/len}
  if(m.objects.some(b=>isBuilding(b)&&conflicts(b,route,m)))return
  return route
}

export function endpointStations(m: Project, r: Route, t: Track, first: boolean, nodes: Junction[]) {
  const length = t.at(-1)!.length
  const atEnd = (distance: number) => first ? distance : length - distance
  const fits = (o: Item) => stationGround(m, o) && !m.routes.some(q => conflicts(o, q, m)) &&
    !m.objects.some(q => isBuilding(q) && overlaps(o, q, .4))
  const findSite = (w: number, d: number, h: number, minimum: number, extra?: number) => {
    if (m.objects.length >= 15000 || length < minimum + 4 || (extra && m.routes.length >= 1000)) return
    for (const inward of extra ? [20, 28, 38] : [0, 7, 16, 25]) {
      const at = atEnd(Math.min(length / 2, Math.min(w, length - 4) / 2 + 2 + inward))
      const p = atDistance(t, at)
      for (const side of [1, -1]) {
        const site = stationFit(m, r, t, p, w, d, side, nodes)
        if (!site || site.w < minimum) continue
        const o: Item = {...site, kind: 'station', d, h, style: 0, extra}
        if (!fits(o)) continue
        if (extra) {
          const route = siding(m, o, r, t, 0)
          if (!route || nodes.some(j => j.links.some(l => l.route === r) &&
            [route.points[0], route.points.at(-1)!].some(end => dist(j, end) < j.radius + 3))) continue
        }
        return o
      }
    }
  }
  const halt = findSite(22, 7, 4, 16)
  const station = findSite(54, 14, 8, 32)
  const multi = findSite(54, 14, 8, 32, 1)
  const existing = m.objects.filter(o => o.kind === 'station' && o.id && o.attached &&
    o.attached !== r.id && !o.lines?.includes(r.id!) && (o.lines?.length ?? 0) < 6 && nearest(o, r).d < 80)
    .sort((a, b) => dist(a, t[first ? 0 : t.length - 1]) - dist(b, t[first ? 0 : t.length - 1]))
    .find(o => {
      const [bay] = bays(m, {...o, lines: [...o.lines ?? [], r.id!]}, new Map([[r, t]]))
      if (!bay || bay.length < 16 || dist(o, bay) > 65) return false
      const {center} = platformBerth(r,length,o)
      if (Math.abs(center - atEnd(0)) > bay.length / 2 + 24 || !stationSpan(r, t, center, bay.length, nodes)) return false
      const platform: Item = {...bay, kind: 'station', w: bay.length, d: bay.depth, h: 4, style: 0}
      return stationGround(m, platform) && !m.routes.some(q => q !== r && conflicts(platform, q, m)) &&
        !m.objects.some(q => isBuilding(q) && overlaps(platform, q, .4))
    })
  return {halt, station, multi, existing}
}
export function syncHubs(m:Project,prev?:Project) {
  m.routes=m.routes.filter(r=>!r.yard)
  const rails=m.routes.filter(r=>r.kind==='rail')
  for(const o of m.objects) {
    if(o.kind!=='station')continue
    let r=stationOwner(m,o)
    if(!r) {
      r=rails.filter(a=>nearest(o,a).d<=45).sort((a,b)=>nearest(o,a).d-nearest(o,b).d)[0]
      if(!r)continue // Keep orphaned legacy buildings recoverable.
    }
    const t=roadProfile(m,r)
    if(t.length<2)return 'Das Gleis ist zu kurz.'
    const site=fit(m,r,t,o,o.w,o.d,railSide(r,o))
    if(!site)return 'Zu wenig gerades Gleis für den Bahnhof.'
    Object.assign(o,site)
    delete o.yawOffset
    const allowed=connections(m,o)
    if(o.lines?.some(id=>!allowed.some(a=>a.id===id)))return 'Anschluss zu weit entfernt. Löse zuerst die Streckenverbindung.'
    for(let i=0;i<(o.extra??0);i++){
      const branch=siding(m,o,r,t,i)
      if(!branch || m.routes.length>=1000)return 'Kein freier Platz für das Zusatzgleis. Mehr Anlauf an beiden Enden oder seitlichen Abstand lassen.'
      m.routes.push(branch)
    }
  }
  if(prev)for(const route of m.routes.filter(r=>r.accessFor)){
    const o=m.objects.find(v=>v.id===route.accessFor)
    const old=prev.objects.find(v=>v.id===route.accessFor)
    if(!o || !old || (dist(o,old)<.05 && Math.abs(o.angle-old.angle)<.001 && o.d===old.d && o.w===old.w))continue
    m.routes=m.routes.filter(r=>r!==route)
    if(!amenity(m,o,'walk')){
      // Keep user geometry if no alternative can be fitted. Release the height link.
      delete route.accessFor
      m.routes.push(route)
    }else m.routes.at(-1)!.id=route.id
  }
  return ''
}

export type Bay={x:number;z:number;y:number;angle:number;length:number;depth:number}
// The outside edge of each connected line gets a separate boarding platform.
export function bays(m:Project,o:Item,tracks:Map<Route,Track>) {
  const result:Bay[]=[]
  for(const [r,t] of tracks) {
    if(r.kind!=='rail' || !(r.yard===o.id && o.id || o.lines?.includes(r.id!)))continue
    const {width:length,center}=platformBerth(r,t.at(-1)!.length,o)
    if(length<8)continue
    const p=atDistance(t,center)
    const side=r.yard?-railSide(r,o):railSide(r,o)
    const q=shift(p,side*(r.w/2+2.25))
    result.push({...q,length,depth:4.1})
  }
  return result
}
function freeLot(m:Project,o:Item) {
  if(!onMap(m,o.x,o.z)||height(m,o.x,o.z)<1)return false
  for(const u of [-1,1])for(const v of [-1,1]){
    const x=o.x+(u*o.w*Math.cos(o.angle)-v*o.d*Math.sin(o.angle))/2
    const z=o.z+(u*o.w*Math.sin(o.angle)+v*o.d*Math.cos(o.angle))/2
    if(!onMap(m,x,z)||height(m,x,z)<1||Math.abs(height(m,x,z)-height(m,o.x,o.z))>3)return false
  }
  return !m.routes.some(r=>conflicts(o,r,m) || (r.kind==='foot'&&nearest(o,r).d<o.d*.5+r.w*.5))
    && !m.objects.some(b=>isBuilding(b)&&overlaps(o,b,1.5))
}
export type Amenity='parking'|'bus'|'walk'
export function amenity(m:Project,o:Item,type:Amenity) {
  if(!o.id || m.objects.length>=15000 || m.routes.length>=1000)return false
  if(m.objects.some(v=>v.parent===o.id&&v.kind===(type==='bus'?'stop':type))||
      (type==='walk' && m.routes.some(v=>v.accessFor===o.id)))return true
  const targets=m.routes.filter(r=>r.kind==='road'||(type==='walk' && r.kind==='foot' && !r.accessFor))
    .filter(r=>nearest(o,r).d<150).sort((a,b)=>nearest(o,a).d-nearest(o,b).d)
  for(const r of targets){
    const t=roadProfile(m,r),len=t.at(-1)!.length
    const side=railSide(r,o),origin=fraction(r,o)*len
    const w=type==='bus'?14:clamp(o.w*.8,18,38),d=type==='bus'?5:15
    for(const delta of [0,1,-1,2,-2,3,-3,4,-4]){
      const at=origin+delta*(type==='walk'?8:w*.68)
      if(at<0||at>len)continue
      const p=atDistance(t,at)
      if(type==='walk'){
        const q=shift(p,side*(r.kind==='foot'?0:edgeWidth(r,side)+.7))
        const v=o.kind==='station'?o.angle+Math.PI:Math.atan2(o.x-q.x,q.z-o.z)
        const a=v-o.angle
        const reach=Math.min(o.w/Math.max(.001,Math.abs(2*Math.sin(a))),o.d/Math.max(.001,Math.abs(2*Math.cos(a))))+1.25
        const start={x:o.x-Math.sin(v)*reach,z:o.z+Math.cos(v)*reach}
        const span=dist(start,q)
        if(span<2 || span>145)continue
        let valid=true
        for(let i=0;i<=Math.ceil(span);i++){
          const f=i/Math.ceil(span),b={x:start.x+(q.x-start.x)*f,z:start.z+(q.z-start.z)*f}
          if(!onMap(m,b.x,b.z)||height(m,b.x,b.z)<.35 || m.objects.some(l=>isBuilding(l)&&footprint(l,b,.65))||
            m.routes.some(l=>['road','rail'].includes(l.kind)&&nearest(b,l).d<l.w/2+.3)){valid=false;break}
        }
        if(!valid)continue
        const path:Route={kind:'foot',w:3,id:'r'+uid(),stairs:'auto',grade:8,points:[{x:q.x,z:q.z},start],accessFor:o.id}
        initKnots(path,path.points,false)
        m.routes.push(path)
        return true
      }
      if(at<w/2||len-at<w/2)continue
      const {x,z}=shift(p,side*(edgeWidth(r,side)+d/2+1.5))
      const lot:Item={id:'o'+uid(),kind:type==='bus'?'stop':'parking',angle:p.angle+(side>0?Math.PI:0),
        x,z,w,d,h:type==='bus'?5:1,attached:r.id,style:.5,parent:o.id}
      if(!freeLot(m,lot))continue
      m.objects.push(lot)
      return true
    }
  }
  return false
}
