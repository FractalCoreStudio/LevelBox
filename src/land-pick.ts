import {type Point,type Project,type Route,dist,nearest,height,clamp} from './model'
import {inside} from './landscape'
import {pickRiver} from './rivers'
import {inland} from './beach'

export type LandHit={route:Route;index:number}|{island:number}
export function landHit(m:Project,p:Point,scale:number,hidden:ReadonlySet<string>=new Set()):LandHit|undefined{
  const tolerance=clamp(7/scale,1,14)
  const at=(route:Route):LandHit=>{
    const nodes=route.knots??route.points
    return {route,index:nodes.reduce((best,k,i)=>dist(p,k)<dist(p,nodes[best])?i:best,0)}
  }
  let ridge:Route|undefined,weight=-1
  for(let i=(m.shapes?.length??0)-1;i>=0;i--){
    const r=m.shapes![i]
    if(r.shape==='ridge'){
      if(hidden.has('terrain'))continue
      const {d,point}=nearest(p,r)
      if(d>Math.max(tolerance,r.w*.84)||d>tolerance&&height(m,p.x,p.z)<=0)continue
      let nearestPoint=r.points[0]
      for(const q of r.points)if(dist(q,point)<dist(nearestPoint,point))nearestPoint=q
      const influence=(1-clamp(d/r.w))**((r.flank??165)/100)*(nearestPoint.peak??r.rise??70)
      const score=d<tolerance?1000-d:influence
      if(score>weight){ridge=r;weight=score}
    }else if(r.shape==='beach'){
      if(hidden.has('terrain'))continue
      const {d,point}=nearest(p,r)
      if(d<=tolerance)return at(r)
      const n=inland(m,point),land=(p.x-point.x)*n.x+(p.z-point.z)*n.z>0
      const q=r.points.reduce((a,b)=>dist(a,point)<dist(b,point)?a:b)
      if(d<=(land?q.width??0:q.shelf??0))return at(r)
    }else if(!hidden.has(r.shape==='pond'?'water':r.shape==='district'?'buildings':r.shape==='court'?'paths':'forest')&&
      (inside(p,r)||nearest(p,r).d<=tolerance))return at(r)
  }
  if(!hidden.has('water')){
    const river=pickRiver(m,p,tolerance)
    if(river)return at(river)
  }
  if(!hidden.has('terrain'))for(let i=(m.islands?.length??0)-1;i>=0;i--){
    if(inside(p,{kind:'foot',w:1,points:m.islands![i].recipe.outline}))return {island:i}
  }
  if(ridge)return at(ridge)
}
