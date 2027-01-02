import {type Point, type Route, type Project, type Region, type Style, type Item, boundsOf, onMap, height,
  dist, rand, develop, roadDistance, nearest, samplePath} from './model'
import {preset, initKnots, identify, clear} from './planning'
import {siteTown} from './frontage'

export const plans={grid:'Raster',spine:'Straßendorf',organic:'Gewachsen'}
export type CityPlan={layout:keyof typeof plans; seed:number; rings:number; spacing:number; rotation:number;
  fill:number; variation:number; slope:number; country:Region; style:Style; lots:boolean; center?:Point}
export function cityDefaults(m:Project):CityPlan{
  return {layout:'organic',seed:5723,rings:2,spacing:86,rotation:0,fill:80,variation:54,slope:16,
    country:m.settings.country??'de',style:m.settings.styleSet??'modern',lots:m.settings.autoLots!==false}
}
const autoTree=(o:Item)=>o.kind==='tree'&&o.zone?.startsWith('tile')
function site(m:Project,c:CityPlan, fixed:Item[]){
  const b=boundsOf(m)
  let result={x:b.center,z:b.centerZ},score=-Infinity
  const test=(p:Point)=>{
    if(!onMap(m,p.x,p.z))return -10
    const h=height(m,p.x,p.z)
    if(h<4||h>150||m.routes.some(r=>roadDistance(r,p)<24)||fixed.some(o=>dist(o,p)<Math.max(o.w,o.d)*.6+20))return -3
    return 1-Math.min(.85,Math.abs(h-(m.settings.datum??12))/35)
  }
  for(let i=0;i<13;i++)for(let j=0;j<13;j++){
    const x=b.min+(i+.5)*(b.max-b.min)/13,z=b.north+(j+.5)*(b.south-b.north)/13
    let s=test({x,z})*6-.001*Math.hypot(x-b.center,z-b.centerZ)
    if(s<0)continue
    for(let a=-1;a<=1;a++)for(let d=-1;d<=1;d++)s+=test({x:x+a*c.spacing,z:z+d*c.spacing})
    if(s>score){result={x,z};score=s}
  }
  return result
}

// The input is immutable. Every candidate starts from the same region, including its original roads.
export function previewCity(base:Project,c:CityPlan){
  const m=structuredClone(base)
  const fixed=m.objects.filter(o=>!autoTree(o))
  const center=c.center??site(m,c,fixed)
  const rng=rand(c.seed),theta=c.rotation*Math.PI/180,cos=Math.cos(theta),sin=Math.sin(theta)
  const radius=c.rings, profile=preset(c.country)
  const grid:Point[][]=[]
  const n=2*radius+1
  const offset=(i:number)=> i?i+(rng()-.5)*c.variation*.004:0
  const xs=Array.from({length:n},(_,i)=>offset(i-radius)),zs=Array.from({length:n},(_,i)=>offset(i-radius))
  for(let j=0;j<n;j++){
    const row:Point[]=[]
    for(let i=0;i<n;i++){
      const bend=c.layout==='grid'||(i===radius&&j===radius)?0:c.variation*.0028
      const x=c.spacing*(xs[i]+(rng()-.5)*bend),z=c.spacing*(zs[j]+(rng()-.5)*bend)
      row.push({x:center.x+cos*x-sin*z,z:center.z+sin*x+cos*z})
    }
    grid.push(row)
  }
  const lines:Point[][]=[]
  if(c.layout==='spine'){
    lines.push(grid[radius])
    for(let i=1;i<n-1;i++){
      const d=(i+ (c.seed%2))%2?1:-1
      lines.push([grid[radius][i],grid[radius+d][i]])
    }
  }else for(let i=0;i<n;i++){
    lines.push(grid[i],grid.map(row=>row[i]))
  }
  const occupied=new Set([...m.routes,...m.objects,...m.shapes??[]].map(o=>o.id))
  let serial=0
  const id=()=>{let s:string;do{s='pcg'+c.seed+'a'+serial++}while(occupied.has(s));occupied.add(s);return s}
  const good=new Map<Point,Set<Point>>()
  const link=(a:Point,b:Point)=>{
    if(!good.has(a))good.set(a,new Set())
    good.get(a)!.add(b)
  }
  let blocked=0
  const allowed=(a:Point,b:Point)=>{
    const segment:Route={kind:'road',points:[a,b],w:profile.w!}
    if(fixed.some(o=>nearest(o,segment).d<14+Math.hypot(o.w,o.d)/2))return false
    const samples=samplePath([a,b],6)
    const y=height(base,a.x,a.z),dy=height(base,b.x,b.z)-y,length=dist(a,b)
    if(Math.abs(dy)>length*c.slope/100)return false
    for(const p of samples){
      const h=height(base,p.x,p.z)
      if(h<3||h>150||!onMap(base,p.x-12,p.z-12)||!onMap(base,p.x+12,p.z+12)||
        Math.abs(h-y-dy*dist(p,a)/length)>5||
        base.routes.some(r=>roadDistance(r,p)<14))return false
    }
    return true
  }
  for(const line of lines)for(let i=1;i<line.length;i++){
    const a=line[i-1],b=line[i]
    if(!allowed(a,b)){blocked++;continue}
    link(a,b);link(b,a)
  }
  // Discard detached fragments beyond water, existing buildings or steep slopes.
  const connected=new Set([grid[radius][radius]])
  for(const p of connected)for(const q of good.get(p)??[])connected.add(q)
  const roads:Route[]=[]
  for(const line of lines){
    let chain:Point[]=[]
    const flush=()=>{
      if(chain.length>1){
        const road:Route={...profile,kind:'road',w:profile.w!,points:[],id:id(),architecture:c.style}
        initKnots(road,chain,false)
        roads.push(road)
      }
      chain=[]
    }
    for(const p of line){
      if(!connected.has(p)){flush();continue}
      if(chain.length&&!good.get(chain.at(-1)!)?.has(p))flush()
      chain.push(p)
    }
    flush()
  }
  if(!roads.length)return {map:m,roads,buildings:[],center,blocked,trees:0}
  m.routes.push(...roads)
  // Existing frontage is read-only. Only site the new parcels, then merge into the source copy.
  const lots:Project={...m,settings:{...m.settings,autoLots:c.lots},objects:fixed.map(o=>({...o,source:undefined}))}
  const protectedItems=new Set(lots.objects)
  if(c.fill){
    for(const r of roads)develop(lots,r,rng,'mixed',undefined,150)
    lots.objects=lots.objects.filter(o=>protectedItems.has(o)||(rng()*100<c.fill&&clear(lots,o)))
    siteTown(lots)
  }
  const buildings=lots.objects.filter(o=>!protectedItems.has(o)&&o.source&&roads.some(r=>r.id===o.source)&&
    !fixed.some(p=>dist(p,o)<(Math.hypot(p.w,p.d)+Math.hypot(o.w,o.d))*.5))
  for(const o of buildings)o.id=id()
  const total=m.objects.length
  m.objects=m.objects.filter(o=>!autoTree(o)||(!roads.some(r=>roadDistance(r,o)<4)&&!buildings.some(b=>dist(b,o)<Math.hypot(b.w,b.d)*.5+3)))
  const trees=total-m.objects.length
  m.objects.push(...buildings)
  m.settings.town=true
  identify(m)
  return {map:m,roads,buildings,center,blocked,trees}
}
