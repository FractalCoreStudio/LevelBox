import {type Item,type Point,type Project,type Route,clamp,dist,edgeWidth,height,nearest,onMap} from './model'
import {atDistance,isBridge,roadProfile,shift,type Junction,type Track} from './network'
import {clear,conflicts,footprint,fraction,initKnots,isBuilding,uid} from './planning'
import {platform,platformBerth,railSide} from './railway'
import {railWidths} from './lanes'
import {sizeLimits} from './transform'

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
    return isBridge(r, b) || Math.abs(drift) > .11 || Math.abs(b.y - a.y) > Math.max(1.25,width*.052)
  })
}

// Flatten only the boarding section. Use a smooth lateral transition and leave
// the original control handles editable. A later spline edit reapplies the fit.
function boardingTrack(m:Project,r:Route,t:Track,p:Point,width:number,nodes:Junction[]) {
  const len=t.at(-1)!.length, pad=width/2+2
  if(len<width+2)return
  const at=clamp(fraction(r,p)*len,pad,len-pad)
  const reach=pad+Math.max(7,r.w*.45)
  const left=Math.max(0,at-reach),right=Math.min(len,at+reach)
  const a=atDistance(t,left),b=atDistance(t,right),span=dist(a,b)
  if(span<(right-left)*.9)return
  const dx=(b.x-a.x)/span,dz=(b.z-a.z)/span
  const drift=(q:Point)=>(q.z-a.z)*dx-(q.x-a.x)*dz
  if(t.every(q=>q.length<left||q.length>right||Math.abs(drift(q))<.035))return r
  const blend=Math.max(16,r.w*1.6)
  if(nodes.some(j=>!j.links.some(l=>l.route.yard)&&j.links.some(l=>l.route===r&&l.at>left-blend&&l.at<right+blend)))return
  const points:Point[]=[]
  let inserted=false,original=0
  const add=(q:Point)=>{
    if(!points.length||dist(q,points.at(-1)!)>.002)points.push({x:q.x,z:q.z})
  }
  for(const q of t){
    const vertex=original<r.points.length&&dist(q,r.points[original])<.001
    if(vertex)original++
    if(q.length>=left&&q.length<=right){
      if(Math.abs(drift(q))>Math.min(11,width*.32)||isBridge(r,q))return
      continue
    }
    if(q.length>right&&!inserted){add(a);add(b);inserted=true}
    const run=Math.min(blend,q.length<left?left:len-right)
    const f=clamp(1-Math.max(left-q.length,q.length-right)/run)
    if(!vertex&&!f)continue
    const shift=drift(q)*f*f*(3-2*f)
    if(q.length===0||q.length===len)add(q)
    else add({x:q.x+shift*dz,z:q.z-shift*dx})
  }
  if(right===len){add(a);add(b)}
  const candidate={...r,points}
  if(points.some(q=>!onMap(m,q.x,q.z)) || m.objects.some(o=>isBuilding(o)&&o.attached!==r.id&&
      conflicts(o,candidate,m)&&!conflicts(o,r,m)))return
  return candidate
}

export function alignPlatforms(m:Project,nodes:Junction[]) {
  for(const o of m.objects){
    if(o.kind!=='station')continue
    for(const r of m.routes){
      if(r.kind!=='rail'||!r.id||r.yard||!(o.attached===r.id||o.lines?.includes(r.id)))continue
      const t=roadProfile(m,r),len=t.at(-1)!.length
      if(t.length<2||len<11)continue
      const width=o.attached===r.id?Math.min(o.w,len-4):platformBerth(r,len,o).width
      const next=boardingTrack(m,r,t,o,width,nodes)
      if(next&&next!==r)r.points=next.points
    }
  }
}

function fit(m:Project,r:Route,t:Track,p:Point,w:number,d:number,side:number, nodes?: Junction[]) {
  // Preview on a copy. Nothing touches the track until committing the edit.
  for(let width=Math.min(w,t.at(-1)!.length-4);width>=12;width-=2){
    const line=nodes?boardingTrack(m,r,t,p,width,nodes):r
    if(!line)continue
    const profile=line===r?t:roadProfile(m,line)
    const len=profile.at(-1)!.length
    if(len<width+3.99)continue
    const site=platform(m,line,profile,p,width,d,side)
    const center=clamp(fraction(line,p)*len,width/2+2,len-width/2-2)
    if (nodes) {
      if (stationSpan(r, profile, center, width, nodes) && stationGround(m, {...site, w: width, d})) return {...site, w: width}
      continue
    }
    const a=atDistance(t,center)
    if([-1,-.5,.5,1].some(v=>{
      const b=atDistance(t,center+v*width/2)
      const drift=(b.z-a.z)*Math.cos(a.angle)-(b.x-a.x)*Math.sin(a.angle)
      return Math.abs(drift)>.11 || Math.abs(b.y-a.y)>Math.max(1.25,width*.052)
    }))continue
    return {...site,w:width}
  }
}
export function stationFit(m:Project,r:Route,t:Track,p:Point,w:number,d:number,side:number,nodes:Junction[]=[]) {
  return fit(m,r,t,p,w,d,side,nodes)
}

export type PlatformEnd = -1 | 1
type PlatformLimit = 'size' | 'track' | 'blocked'
export type PlatformResizePreview = {site: Item; limit?: PlatformLimit}

export function platformEnd(o: Item, end: PlatformEnd): Point {
  return {x:o.x+Math.cos(o.angle)*o.w/2*end, z:o.z+Math.sin(o.angle)*o.w/2*end}
}

export function beginPlatformResize(m: Project, station: Item, end: PlatformEnd, nodes: Junction[] = []) {
  const original = {...station}
  const rail = stationOwner(m, original)
  const track = rail && roadProfile(m, rail)
  const length = track?.at(-1)?.length ?? 0
  const side = rail ? railSide(rail, original) : 1
  const direction = side > 0 ? -end : end
  const center = rail ? fraction(rail, original) * length : 0
  const fixed = center - direction * original.w / 2
  const anchor = platformEnd(original, end === 1 ? -1 : 1)
  const ownYard = (r: Route) => !!original.id && r.yard === original.id
  const crossings = nodes.filter(j => !j.links.some(l => ownYard(l.route)) ||
    j.links.some(l => l.route !== rail && !ownYard(l.route)))
  const {min, max} = sizeLimits('station')
  const minimum = Math.min(original.w, min[0])
  const maximum = Math.max(original.w, max[0])
  const capacity = rail ? Math.max(original.w, direction > 0 ? length - 2 - fixed : fixed - 2) : Infinity
  const mapWithoutYard = original.extra ? {...m, routes:m.routes.filter(r => !ownYard(r))} : m

  function candidate(width: number): Item | undefined {
    const midpoint = fixed + direction * width / 2
    let site: Item
    if (rail && track) {
      if (track.length < 2 || midpoint-width/2 < 2-1e-6 || midpoint+width/2 > length-2+1e-6 ||
          !stationSpan(rail, track, midpoint, width, crossings)) return
      site = {...original, ...platform(m, rail, track, atDistance(track, midpoint), width, original.d, side), w:width}
      // Small variations are possible on the initially fitted approaches.
      if (dist(anchor, platformEnd(site, end === 1 ? -1 : 1)) > .35) return
    } else {
      site = {...original, w:width, x:anchor.x+Math.cos(original.angle)*width/2*end,
        z:anchor.z+Math.sin(original.angle)*width/2*end}
    }
    if (!stationGround(m, site) || !clear(mapWithoutYard, site) ||
        m.objects.some(o => o !== station && isBuilding(o) && overlaps(site, o, .4)) || stationLinesIssue(m, site)) return
    if (original.extra && rail && track) {
      const trial = {...mapWithoutYard, objects:m.objects.map(o => o === station ? site : o)}
      if (trial.routes.length + original.extra > 1000) return
      for (let i=0; i<original.extra; i++) if (!siding(trial, site, rail, track, i)) return
    }
    return site
  }

  return (delta: number): PlatformResizePreview => {
    const requested = original.w + delta
    const width = clamp(requested, minimum, Math.min(maximum, capacity))
    const limit = requested < minimum || requested > maximum && maximum <= capacity ? 'size' : requested > capacity ? 'track' : undefined
    if (!Number.isFinite(delta) || Math.abs(width - original.w) < .005) return {site:original, limit}
    const site = candidate(width)
    if (site) return {site, limit}

    let valid = original.w, blocked = width, best = original
    while (Math.abs(blocked - valid) > .02) {
      const next = (valid + blocked) / 2
      const fit = candidate(next)
      if (fit) {valid = next; best = fit} else blocked = next
    }
    return {site:best, limit:'blocked'}
  }
}

// Auxiliary rails are ordinary network edges. The station owns their stable IDs,
// so rebuilding the fan never duplicates a route in the project or export.
function siding(m:Project,o:Item,r:Route,t:Track,index:number):Route|undefined {
  const sign=-railSide(r,o),len=t.at(-1)!.length, center=len*fraction(r,o)
  const offset=edgeWidth(r,sign)+((r.tracks??1)>1?9:7)+index*11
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

function stationLinesIssue(m: Project, station: Item) {
  if (!station.lines?.length) return ''
  const allowed = connections(m, station)
  if (station.lines.some(id => !allowed.some(r => r.id === id)))
    return 'Anschluss zu weit entfernt. Löse zuerst die Streckenverbindung.'
  for (const line of allowed.filter(r => station.lines!.includes(r.id!))) {
    const profile = roadProfile(m, line)
    const {width,center} = platformBerth(line, profile.at(-1)!.length, station)
    if (width < 8 || !stationSpan(line, profile, center, width, []))
      return 'Die angeschlossene Strecke braucht am Bahnsteig einen freien Abschnitt an Land.'
  }
  return ''
}

export function endpointStations(m: Project, r: Route, t: Track, first: boolean, nodes: Junction[]) {
  const length = t.at(-1)!.length
  const atEnd = (distance: number) => first ? distance : length - distance
  const fits = (o: Item) => stationGround(m, o) && !m.routes.some(q => q!==r&&conflicts(o, q, m)) &&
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
    const far=-railSide(r,o)
    const opposite={...o,...platform(m,r,t,o,o.w,5,far),d:5}
    o.opposite=(r.tracks??1)>1&&stationGround(m,opposite)&&
      !m.routes.some(q=>q!==r&&!q.yard&&conflicts(opposite,q,m))&&
      !m.objects.some(q=>q!==o&&isBuilding(q)&&overlaps(q,opposite))
    const issue=stationLinesIssue(m,o)
    if(issue)return issue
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

export type Bay={x:number;z:number;y:number;angle:number;length:number;depth:number;hall?:boolean;route:Route;side:number}
// The outside edge of each connected line gets a separate boarding platform.
export function bays(m:Project,o:Item,tracks:Map<Route,Track>) {
  const result:Bay[]=[]
  for(const [r,t] of tracks) {
    if(r.kind!=='rail')continue
    const opposite=r.id===o.attached&&o.opposite
    if(!(opposite || r.yard===o.id && o.id || o.lines?.includes(r.id!)))continue
    const {width:length,center}=platformBerth(r,t.at(-1)!.length,o)
    if(length<8)continue
    const p=atDistance(t,opposite?fraction(r,o)*t.at(-1)!.length:center)
    const side=r.yard||opposite?-railSide(r,o):railSide(r,o)
    const outside=r.yard&&r.id==='y'+o.id+((o.extra??1)-1)
    const hall=!!(outside||(opposite&&!o.extra))
    const depth=hall?6.5:4.1
    const lane=side===1?r.right:r.left
    const q=shift(p,side*(edgeWidth(r,side)+depth/2+(lane&&lane!=='none'?.7:.18)))
    const bay={x:q.x,z:q.z,y:q.y,angle:q.angle+(side>0?Math.PI:0),length,depth,hall,route:r,side}
    const lot:Item={...bay,w:length,d:depth,h:4,kind:'station',style:0}
    if(!stationGround(m,lot)||m.objects.some(v=>v!==o&&isBuilding(v)&&overlaps(v,lot,.1))||
      m.routes.some(v=>v!==r&&conflicts(lot,v,m)))continue
    result.push(bay)
  }
  return result
}
import {frontageLip} from './connections'
import {analyzeNetwork} from './network'
function freeLot(m:Project,o:Item) {
  if(!onMap(m,o.x,o.z)||height(m,o.x,o.z)<1)return false
  for(const u of [-1,1])for(const v of [-1,1]){
    const x=o.x+(u*o.w*Math.cos(o.angle)-v*o.d*Math.sin(o.angle))/2
    const z=o.z+(u*o.w*Math.sin(o.angle)+v*o.d*Math.cos(o.angle))/2
    if(!onMap(m,x,z)||height(m,x,z)<1||Math.abs(height(m,x,z)-height(m,o.x,o.z))>3)return false
  }
  return !m.routes.some(r=>conflicts(o,r,m) || (r.kind==='foot'&&roadProfile(m,r).some(p=>footprint(o,p,r.w*.5))))
    && !m.objects.some(b=>isBuilding(b)&&overlaps(o,b,1.5))
}
export type Amenity='parking'|'bus'|'taxi'|'walk'
export function amenity(m:Project,o:Item,type:Amenity) {
  if(!o.id || m.objects.length>=15000 || m.routes.length>=1000)return false
  const halt=type==='bus'||type==='taxi'
  if(m.objects.some(v=>v.parent===o.id&&v.kind===(halt?'stop':type)&&!!v.taxi===(type==='taxi')&&
      m.routes.some(r=>r.kind==='road'&&r.id===v.attached))||
      (type==='walk' && m.routes.some(v=>v.accessFor===o.id)))return true
  const targets=m.routes.filter(r=>r.kind==='road'||(type==='walk' && r.kind==='foot' && !r.accessFor))
    .filter(r=>nearest(o,r).d<150).sort((a,b)=>nearest(o,a).d-nearest(o,b).d)
  const tracks=new Map<Route,Track>()
  if(type!=='walk')for(const r of m.routes)if(r.kind==='road'||r.kind==='rail')tracks.set(r,roadProfile(m,r))
  const nodes=tracks.size?analyzeNetwork(tracks,m.settings.size/1000).junctions:[]
  for(const r of targets){
    const t=tracks.get(r)??roadProfile(m,r),len=t.at(-1)!.length
    const side=railSide(r,o),origin=fraction(r,o)*len
    const unit=1000/m.settings.size
    const w=halt?14:clamp(o.w*.8,24*unit,38*unit),d=halt?5:18*unit
    for(const delta of [0,1,-1,2,-2,3,-3,4,-4]){
      const at=origin+delta*(type==='walk'?8:w*.68)
      if(at<0||at>len)continue
      const p=atDistance(t,at)
      if(isBridge(r,p))continue
      if(type==='walk'){
        const q=shift(p,side*(r.kind==='foot'?0:edgeWidth(r,side)+.7))
        const faces={front:0,right:-Math.PI/2,back:Math.PI,left:Math.PI/2}
        const ray=Math.atan2(o.x-q.x,q.z-o.z)-o.angle
        const turn=o.face&&o.face!=='auto'?faces[o.face]:o.kind==='station'?Math.PI:Math.round(ray*2/Math.PI)*Math.PI/2
        const v=o.angle+turn,sideWall=Math.abs(Math.sin(turn))>.5
        const reach=(sideWall?o.w:o.d)/2+1,offset=(o.doorOffset??0)*(sideWall?o.d:o.w)/200
        const start={x:o.x-Math.sin(v)*reach+Math.cos(v)*offset,z:o.z+Math.cos(v)*reach+Math.sin(v)*offset}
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
      if([-1,1].some(sign=>{
        const end=atDistance(t,at+sign*w/2)
        const drift=(end.z-p.z)*Math.cos(p.angle)-(end.x-p.x)*Math.sin(p.angle)
        return isBridge(r,end)||Math.abs(drift)>.6||Math.abs(end.y-p.y)>.75
      }))continue
      const {x,z}=shift(p,side*(edgeWidth(r,side)+d/2+1.5))
      const lot:Item={id:'o'+uid(),kind:halt?'stop':'parking',angle:p.angle+(side>0?Math.PI:0),
        taxi:type==='taxi'||undefined,offset:halt?p.y-height(m,x,z)-.82:undefined,
        label:halt?(type==='taxi'?'Taxistand':'Bushalt')+' · '+(o.label??'Bahnhof'):undefined,
        x,z,w,d,h:type==='bus'?5:1,attached:r.id,style:.5,parent:o.id}
      const lip=frontageLip(lot,tracks,nodes,unit)
      if(!lip||!freeLot(m,lot))continue
      if(halt)lot.offset=lip.y-1-height(m,x,z)
      m.objects.push(lot)
      return true
    }
  }
  return false
}
