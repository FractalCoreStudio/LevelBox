import {STEP,boundsOf,clamp,dist,height,lerp,nearRoad,onMap,type Project,type Knot,type Route,type Point,type Sample} from './model'
import {footprint,isBuilding,initKnots,simple,uid} from './planning'

export type BeachProfile={width:number;shelf:number;drop:number}
export const beachProfile=(p:Sample):BeachProfile=>({width:p.width??28,shelf:p.shelf??24,drop:p.drop??3})
export function mixBeach(a:Sample,b:Sample,t:number):BeachProfile{
  const left=beachProfile(a),right=beachProfile(b)
  return {width:lerp(left.width,right.width,t),shelf:lerp(left.shelf,right.shelf,t),drop:lerp(left.drop,right.drop,t)}
}
// Intersect both triangles of each nearby grid square with water level. Work on
// the pre-river surface, so a nearby river cannot steal a coastal snap.
export function shoreline(m:Project,p:Point,reach=40){
  const {min,north,nx,nz}=boundsOf(m),h=m.ground??m.heights
  const x=(p.x-min)/STEP,z=(p.z-north)/STEP,r=reach/STEP
  let best:Point|undefined,bestD=reach*reach
  for(let j=Math.max(0,Math.floor(z-r));j<=Math.min(nz-1,z+r);j++)
    for(let i=Math.max(0,Math.floor(x-r));i<=Math.min(nx-1,x+r);i++){
      const n=j*(nx+1)+i,a=h[n],b=h[n+1],c=h[n+nx+1],d=h[n+nx+2]
      if(Math.min(a,b,c,d)>=0||Math.max(a,b,c,d)<0)continue
      const u=min+i*STEP,v=north+j*STEP
      if(!onMap(m,u+STEP/2,v+STEP/2))continue
      const tri=(A:number,B:number,C:number,U:number,V:number,s:number)=>{
        if((A<0)===(B<0)&&(B<0)===(C<0))return
        const hits:Point[]=[]
        if((A<0)!==(B<0))hits.push({x:U+s*A/(A-B),z:V})
        if((A<0)!==(C<0))hits.push({x:U,z:V+s*A/(A-C)})
        if((B<0)!==(C<0))hits.push({x:U+s*(1-B/(B-C)),z:V+s*B/(B-C)})
        const [l,h]=hits,dx=h.x-l.x,dz=h.z-l.z
        const t=clamp(((p.x-l.x)*dx+(p.z-l.z)*dz)/(dx*dx+dz*dz||1))
        const px=l.x+dx*t,pz=l.z+dz*t,D=(px-p.x)**2+(pz-p.z)**2
        if(D<bestD){bestD=D;best={x:px,z:pz}}
      }
      tri(a,b,c,u,v,STEP);tri(d,c,b,u+STEP,v+STEP,-STEP)
    }
  return best
}
export function inland(m:Project,p:Point){
  const ground=m.ground?{...m,heights:m.ground}:m
  const h=(dx:number,dz:number)=>height(ground,p.x+dx,p.z+dz)
  const dx=h(STEP,0)-h(-STEP,0),dz=h(0,STEP)-h(0,-STEP),l=Math.hypot(dx,dz)
  return l>.00001?{x:dx/l,z:dz/l}:{x:0,z:1}
}
export function drawBeach(k:Knot[],profile:BeachProfile){
  const r:Route={id:'sea'+uid(),shape:'beach',kind:'foot',w:profile.width,points:[]}
  initKnots(r,k.map(p=>({...profile,...p})),true)
  return r
}
export function paintBeach(m:Project,stroke:Point[],profile:BeachProfile,radius:number){
  const p=stroke[0]
  if(!p)return
  let anchors=simple(stroke,STEP*.48)
  if(anchors.length<2||dist(anchors[0],anchors.at(-1)!)<STEP){
    const n=inland(m,p)
    anchors=[]
    for(let i=-4;i<=4;i++){
      const a=i*radius/4
      const q=shoreline(m,{x:p.x+n.z*a,z:p.z-n.x*a},Math.max(radius*.48,STEP*2))
      if(q&&(!anchors.length||dist(q,anchors.at(-1)!)>STEP*.6))anchors.push(q)
    }
    anchors=simple(anchors,STEP*.4)
  }
  if(anchors.length>=2)return drawBeach(anchors.slice(0,512),profile)
}

// Rasterize only the strip touched by a segment. A grid vertex is written
// once, even at a tight bend or when the input contains short segments.
export function beachCells(m:Project,r:Route,visit:(index:number,mix:number,target:number)=>void){
  const {min,north,nx,nz}=boundsOf(m),unit=m.settings.size/1000
  const ground=m.ground??m.heights
  const occupied=m.objects.filter(o=>isBuilding(o))
  const closest=new Map<number,{distance:number;mix:number;target:number}>()
  for(let s=1;s<r.points.length;s++){
    const a=r.points[s-1],b=r.points[s],dx=b.x-a.x,dz=b.z-a.z,ll=dx*dx+dz*dz
    const pad=Math.max(a.width!,b.width!,a.shelf!,b.shelf!)*1.32+STEP
    if(!ll||!Number.isFinite(pad))continue
    for(let j=Math.max(0,Math.ceil((Math.min(a.z,b.z)-pad-north)/STEP));j<=Math.min(nz,(Math.max(a.z,b.z)+pad-north)/STEP);j++){
      const z=north+j*STEP
      for(let i=Math.max(0,Math.ceil((Math.min(a.x,b.x)-pad-min)/STEP));i<=Math.min(nx,(Math.max(a.x,b.x)+pad-min)/STEP);i++){
        const x=min+i*STEP,k=j*(nx+1)+i,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/ll)
        const distance=Math.hypot(x-a.x-t*dx,z-a.z-t*dz)
        if(distance>pad||distance>=(closest.get(k)?.distance??Infinity))continue
        const wet=ground[k]<0,span=wet?lerp(a.shelf!,b.shelf!,t):lerp(a.width!,b.width!,t)
        const u=distance/span,blend=clamp(1-(distance-span)/Math.max(span*.32,STEP))
        if(!blend||!onMap(m,x,z))continue
        const target=wet?-Math.max(.06/unit,lerp(a.drop!,b.drop!,t)*Math.min(u,1.3)) :
          Math.min(ground[k],(.14+Math.min(3.2,distance*unit*.07))/unit)
        closest.set(k,{distance,target,mix:blend*blend*(3-2*blend)})
      }
    }
  }
  let affected=0
  for(const [k,v] of closest){
    const p={x:min+k%(nx+1)*STEP,z:north+Math.floor(k/(nx+1))*STEP}
    if(nearRoad(m,p,2)||occupied.some(o=>footprint(o,p,2)))continue
    visit(k,v.mix,v.target);affected++
  }
  return affected
}
