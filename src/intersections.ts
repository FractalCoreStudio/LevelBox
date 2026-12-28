import {type Knot,type Point,type Route,dist,clamp} from './model'
import {type Junction,type Track,atDistance} from './network'
import {cubic,knots,resample,split} from './planning'

export type CrossingGrip={node:Junction,p:Point,y:number,arm?:Route}
export type CrossingEdit={route:Route,knot:Knot}[]

// Road/rail crossings and grade-separated spans have different ownership.
export function crossingGrips(nodes:Junction[], tracks:Map<Route,Track>, selected?:Route){
  const handles:CrossingGrip[]=[]
  for(const node of nodes){
    if(node.continuation||node.links.some(l=>l.route.kind!=='road')||
      selected&&!node.links.some(l=>l.route===selected))continue
    handles.push({node,p:node,y:node.y})
    if(!selected)continue
    for(const {route,at} of node.links){
      const t=tracks.get(route)!
      for(const dir of [-1,1]){
        let room=dir>0?t.at(-1)!.length-at:at
        for(const other of nodes)if(other!==node){
          const l=other.links.find(l=>l.route===route)
          if(l&&(l.at-at)*dir>0)room=Math.min(room,(l.at-at)*dir*.8)
        }
        const offset=Math.min(room*.52,Math.max(node.radius+6,21))
        if(offset<node.radius*.9)continue
        const tip=atDistance(t,at+dir*offset)
        handles.push({node,p:tip,y:tip.y,arm:route})
      }
    }
  }
  return handles
}

// Insert a Bézier anchor on the nearest segment by de Casteljau subdivision.
// Refine the closest parameter only once, on drag start. Keep unrelated spans intact.
function pin(route:Route,point:Point,tolerance:number){
  const k=route.knots??=structuredClone(knots(route))
  const closest=k.reduce((a,b)=>dist(a,point)<dist(b,point)?a:b)
  if(dist(closest,point)<tolerance)return closest
  let best=Infinity,index=0,u=0
  for(let i=0;i<k.length-1;i++)for(let n=0;n<=32;n++){
    const d=dist(point,cubic(k,i,n/32,route.smooth))
    if(d<best){best=d;index=i;u=n/32}
  }
  let lo=clamp(u-1/32),hi=clamp(u+1/32)
  for(let n=0;n<24;n++){
    const a=lo+(hi-lo)/3,b=hi-(hi-lo)/3
    if(dist(point,cubic(k,index,a,route.smooth))<dist(point,cubic(k,index,b,route.smooth)))hi=b
    else lo=a
  }
  split(route,index,(hi+lo)/2)
  return k[index+1]
}
export function beginCrossing({node,arm,p}:CrossingGrip,tracks:Map<Route,Track>,nodes:Junction[]):CrossingEdit{
  const list=node.links.filter(l=>!arm||arm===l.route)
  if(list.some(l=>knots(l.route).length>507))return []
  const edit:CrossingEdit=[]
  for(const {route,at} of list){
    // Put an outer anchor on long uninterrupted roads to localize the deformation.
    const t=tracks.get(route)!
    for(const dir of [-1,1]){
      const limit=Math.max(52,node.radius*3.2)
      let span=dir>0?t.at(-1)!.length-at:at
      for(const other of nodes)if(other!==node){
        const l=other.links.find(l=>l.route===route)
        if(l&&(l.at-at)*dir>0)span=Math.min(span,(l.at-at)*dir)
      }
      const q=atDistance(t,at+dir*Math.min(limit,span))
      if(span>node.radius*1.1&&!knots(route).some(k=>dist(k,q)<(span>limit?6:.75)))pin(route,q,1)
    }
    const center=pin(route,node,.8)
    center.x=node.x;center.z=node.z
    const knot=arm?pin(route,p,2):center
    edit.push({route,knot})
  }
  return edit
}
export function moveCrossing(edit:CrossingEdit,p:Point){
  for(const {route,knot} of edit){
    knot.x=p.x;knot.z=p.z
    resample(route)
  }
}
