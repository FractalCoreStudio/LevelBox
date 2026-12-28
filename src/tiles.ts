import { N, STEP, type Plot, type Point, type Project, type Route, type Settings, type TileSettings, boundsOf, clamp, dist, extendWorld, generateHeight, height, onMap, plotsOf, rand, addTree, nearObject, nearRoad, develop } from './model'
import { uid } from './planning'
import { applyLandscape,inside } from './landscape'
import { composeRivers } from './rivers'

const keyOf = ([x,z]:Plot) => `${x},${z}`
const hasPlot = (m:Project,p:Plot) => plotsOf(m).some(q=>q[0]===p[0]&&q[1]===p[1])

/** Create or regenerate one 1000-unit tile. Generated tile content is tagged with its plot key. */
export function generateTile(m:Project, plot:Plot, settings:TileSettings={}):Project {
  if(!m.tiles)m.tiles={left:0,right:0,top:0,bottom:0,plots:[[0,0]],settings:{}}
  const existing=m.tiles.settings
  if(!hasPlot(m,plot))extendWorld(m,plot)
  m.tiles.settings=existing
  const base=m.ground??m.heights
  for(const [i,d] of m.landDelta??[])base[i]=clamp(base[i]-d,-36,390)
  m.landDelta=[]
  const key=keyOf(plot), store=m.tiles!.settings??(m.tiles!.settings={})
  const local:TileSettings={...store[key],...settings}
  local.seed=Math.abs(local.seed??((m.settings.seed+104729*plot[0]+130363*plot[1])>>>0))%1000000
  store[key]=local
  const s:Settings={...m.settings,...local,seed:local.seed}
  const id=('tile'+plot[0]+'x'+plot[1]).replaceAll('-','n')
  // Replace only untouched automatic features. Once reshaped by the artist a ridge is independent.
  const ranges:Route[]=[]
  const generated=generateHeight(s,false,ranges)
  m.shapes=(m.shapes??[]).filter(r=>!r.generatedPlot||keyOf(r.generatedPlot)!==key)
  const legacy=key==='0,0'&&m.shapes.some(r=>r.id?.startsWith('range'+m.settings.seed+'a'))
  if(!legacy)ranges.forEach((r,i)=>{
    r.generatedPlot=[...plot]
    r.tileFade=true
    r.id=id+'ridge'+i
    if(m.shapes!.some(q=>q.id===r.id))r.id='ridge'+uid()
    for(const k of r.knots!){k.x+=plot[0]*1000;k.z+=plot[1]*1000}
    m.shapes!.push(r)
  })
  const {nx}=boundsOf(m),stride=nx+1,baseI=(plot[0]+(m.tiles?.left??0))*N,baseJ=(plot[1]+(m.tiles?.top??0))*N
  const occupied=plotsOf(m).filter(([x,z])=>x!==plot[0]||z!==plot[1])
  const ground=m.ground??m.heights
  // Keep shared vertices owned by existing tiles; the new interior eases toward their edge.
  for(let j=0;j<=N;j++) for(let i=0;i<=N;i++){
    const gx=baseI+i,gz=baseJ+j,idx=gz*stride+gx
    if((i===0||i===N)&&(j===0||j===N)&&occupied.some(([x,z])=>x===plot[0]+(i===0?-1:1)&&z===plot[1]+(j===0?-1:1)))continue
    const edges:[number,number,number,number,number][]=[]
    if(occupied.some(p=>p[0]===plot[0]-1&&p[1]===plot[1]))edges.push([plot[0]-1,plot[1],N,j,i*STEP])
    if(occupied.some(p=>p[0]===plot[0]+1&&p[1]===plot[1]))edges.push([plot[0]+1,plot[1],0,j,(N-i)*STEP])
    if(occupied.some(p=>p[0]===plot[0]&&p[1]===plot[1]-1))edges.push([plot[0],plot[1]-1,i,N,j*STEP])
    if(occupied.some(p=>p[0]===plot[0]&&p[1]===plot[1]+1))edges.push([plot[0],plot[1]+1,i,0,(N-j)*STEP])
    const exact=edges.find(e=>e[4]===0)
    if(exact){const [x,z,ei,ej]=exact,ni=(x+(m.tiles?.left??0))*N+ei,nj=(z+(m.tiles?.top??0))*N+ej;ground[idx]=ground[nj*stride+ni];continue}
    let y=generated[j*(N+1)+i]
    // Soften the last 40 m to each occupied neighbor using the existing seam profile.
    let acc=0,w=0
    for(const [x,z,ei,ej,d] of edges){
      if(d>40)continue
      const nI=(x+ (m.tiles?.left??0))*N+ei,nJ=(z+(m.tiles?.top??0))*N+ej
      const t=clamp(1-d/40),ww=t*t*(3-2*t)
      acc+=ground[nJ*stride+nI]*ww;w+=ww
    }
    if(w)y=y*(1-Math.min(1,w))+acc/Math.max(1,w)
    ground[idx]=+y.toFixed(3)
  }
  if(m.ground)m.ground=ground
  m.heights=ground.slice()
  applyLandscape(m)
  composeRivers(m)
  const tileBounds=(p:Point)=>Math.abs(p.x-plot[0]*1000)<=500&&Math.abs(p.z-plot[1]*1000)<=500
  m.maskedTrees=m.maskedTrees?.filter(o=>o.zone!==id+'tree')
  m.objects=m.objects.filter(o=>{
    if(o.zone===id+'tree')return false
    if(o.source!==id+'road')return true
    if(!o.id||!(o.role||m.quests?.some(q=>q.steps.includes(o.id!))||m.people?.some(p=>p.home===o.id||p.goal===o.id)))return false
    delete o.source
    return true
  })
  m.routes=m.routes.filter(r=>r.id!==`${id}road`)
  const rng=rand((s.seed^0x5f3759df)>>>0)
  if(local.roads && m.routes.length<1000){
    const road:Route={id:`${id}road`,kind:'road',w:12,points:[{x:plot[0]*1000-420,z:plot[1]*1000},{x:plot[0]*1000+420,z:plot[1]*1000}],frontage:'mixed',architecture:s.styleSet}
    const q=road.points
    if(q.every(p=>height(m,p.x,p.z)>.7))m.routes.push(road)
    if(m.routes.includes(road)&&local.houses!==false){const before=m.objects.length;develop(m,road,rng,'mixed');for(const [i,o] of m.objects.slice(before).entries()){o.source=`${id}road`;o.id??=m.objects.some(q=>q.id===id+'b'+i)?'lot'+uid():id+'b'+i}}
  }
  if(local.trees!==false){
    const count=Math.max(0,Math.min(14900-m.objects.length,Math.round((local.density??m.settings.density)*6)))
    const excluded=m.shapes.filter(r=>['woods','grassland','clearing','park','court','pond'].includes(r.shape??''))
    const initialCount=m.objects.length
    for(let i=0;i<count*8&&m.objects.length-initialCount<count;i++){
      const p={x:plot[0]*1000-485+rng()*970,z:plot[1]*1000-485+rng()*970}
      if(!tileBounds(p)||excluded.some(r=>inside(p,r))||height(m,p.x,p.z)<2||nearRoad(m,p,7)||nearObject(m,p,5))continue
      const n=m.objects.length;addTree(m,p,rng);if(m.objects.length>n){m.objects.at(-1)!.zone=`${id}tree`;m.objects.at(-1)!.id??=m.objects.some(q=>q.id===id+'t'+i)?'tree'+uid():id+'t'+i}
    }
  }
  return m
}

/** Place houses or shops along nearby roads; optionally create a short access street first. */
export function paintLots(m:Project,p:Point,radius:number,kind:'mixed'|'house'|'shop',addStreet:boolean):number {
  const start=m.objects.length,rng=rand((m.settings.seed+Math.floor(p.x*17+p.z*31))>>>0),limit=clamp(radius,0,500)
  if(addStreet){
    const a=height(m,p.x,p.z); if(a>1&&onMap(m,p.x,p.z)){
      const angle=Math.PI/4+Math.floor(rng()*4)*Math.PI/2, len=Math.max(35,Math.min(radius*1.25,180))
      const dx=Math.cos(angle)*len/2,dz=Math.sin(angle)*len/2
      m.routes.push({id:`p${uid()}`,kind:'road',w:8,points:[{x:p.x-dx,z:p.z-dz},{x:p.x+dx,z:p.z+dz}],frontage:kind,architecture:m.settings.styleSet})
    }
  }
  const roads=m.routes.filter(r=>r.kind==='road'&&r.points.length>1)
  for(const road of roads)for(let i=1;i<road.points.length;i++){
    const a=road.points[i-1],b=road.points[i],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)
    if(len<1)continue
    const angle=Math.atan2(dz,dx), count=Math.max(1,Math.floor(len/30))
    for(let n=0;n<=count;n++)for(const side of [-1,1]){
      if(m.objects.length-start>=150||m.objects.length>=14900)break
      const t=n/count,x=a.x+dx*t,z=a.z+dz*t
      const w=12+rng()*6,depth=11+rng()*5,offset=road.w/2+6+depth/2
      const lot={x:x-Math.sin(angle)*side*offset,z:z+Math.cos(angle)*side*offset}
      if(dist(lot,p)>limit||height(m,lot.x,lot.z)<1||nearRoad(m,lot,Math.max(w,depth)*.48+1)||nearObject(m,lot,Math.max(w,depth)*.52))continue
      const c=Math.cos(angle),s=Math.sin(angle),corners=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([u,v])=>({x:lot.x+(u*w*c-v*depth*s)/2,z:lot.z+(u*w*s+v*depth*c)/2}))
      if(corners.some(q=>!onMap(m,q.x,q.z)||height(m,q.x,q.z)<0.4))continue
      const kindAt=kind==='mixed'?(rng()<.22?'shop':'house'):kind
      m.objects.push({...lot,kind:kindAt,w,d:depth,h:kindAt==='shop'?9:8+rng()*9,angle:angle+(side>0?Math.PI:0),style:rng(),architecture:m.settings.styleSet,source:road.id})
    }
  }
  // Avoid duplicate lots where road segments meet or parallel frontages overlap.
  const added=m.objects.slice(start),drop=new Set<object>()
  for(let i=0;i<added.length;i++)for(let j=i+1;j<added.length;j++)if(!drop.has(added[i])&&!drop.has(added[j])&&dist(added[i],added[j])<Math.max(added[i].w,added[i].d,added[j].w,added[j].d)*.72)drop.add(added[j])
  m.objects=m.objects.filter(o=>!drop.has(o))
  for(const o of added)if(!drop.has(o))o.id??=`p${uid()}`
  return m.objects.length-start
}
