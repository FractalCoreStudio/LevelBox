import {dist,edgeWidth,height,type Item,type Project,type Route} from './model'
import {analyzeNetwork,roadProfile,shift,type Track} from './network'
import {gradedSurface} from './grading'
import {clear,isBuilding} from './planning'
import {facade,walkAccess} from './access'
import {parkingLip} from './connections'

// Called once on new town candidates, before trees and stable object IDs.
// Never resite user buildings, saved projects or hand-painted streets.
export function siteTown(m:Project){
  const parcels=m.objects.filter(o=>o.source&&(facade(o)||o.kind==='parking'))
  if(!parcels.length)return
  const tracks=new Map<Route,Track>()
  for(const r of m.routes)if(r.kind==='road'||r.kind==='rail'||r.kind==='pier')tracks.set(r,roadProfile(m,r))
  const {junctions}=analyzeNetwork(tracks,m.settings.size/1000)
  function check(){
    const ground=gradedSurface(m,tracks)
    const {doors}=walkAccess(m,tracks,junctions,ground)
    return parcels.filter(o=>{
      if(o.kind!=='parking')return !doors.get(o)?.link
      const lip=parkingLip(o,tracks)
      if(!lip)return true
      const x=o.x-Math.sin(o.angle)*o.d/2,z=o.z+Math.cos(o.angle)*o.d/2
      return Math.abs(height(ground,x,z)-lip.y)>.65+lip.gap*.23
    })
  }
  const pending=new Set(check())
  if(!pending.size)return
  const taken=m.objects.filter(o=>isBuilding(o)&&!pending.has(o))
  // Search actual sidewalks on both sides of a street. Prefer a short move
  // on the source street. Avoid bridge decks and junction approaches.
  const fronts=[]
  for(const [road,t] of tracks)if(road.kind==='road'){
    const nodes=junctions.filter(j=>j.links.some(l=>l.route===road))
    let next=9
    for(const p of t){
      if(p.length<next||p.length>t.at(-1)!.length-9||p.bridge)continue
      next=p.length+4
      if(nodes.some(j=>dist(p,j)<j.radius+10))continue
      for(const side of [-1,1]){
        const way=side<0?road.left:road.right
        if(way==='foot'||way==='both')fronts.push({p,road,side})
      }
    }
  }
  for(const o of pending){
    const choices=fronts.filter(f=>dist(o,f.p)<165)
      .map(f=>({...f,cost:dist(o,f.p)+(f.road.id===o.source?0:26)}))
      .sort((a,b)=>a.cost-b.cost)
    for(const {road,side,p} of choices){
      const site=shift(p,side*(edgeWidth(road,side)+4+o.d/2))
      const q:Item={...o,x:site.x,z:site.z,angle:p.angle+(side>0?Math.PI:0),source:road.id}
      if(Math.abs(height(m,q.x,q.z)-p.y)>1.65||
         taken.some(b=>dist(q,b)<.51*(Math.hypot(q.w,q.d)+Math.hypot(b.w,b.d)))||!clear(m,q))continue
      Object.assign(o,q)
      taken.push(o)
      break
    }
  }
  // Recheck the finished pads, as a neighbour can change the terrain.
  const unreachable=new Set(check())
  m.objects=m.objects.filter(o=>!unreachable.has(o))
}
