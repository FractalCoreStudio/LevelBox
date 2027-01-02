import { N, STEP, type Plot, type Point, type Project, type Route, type Settings, type TileBiome, type TileLandscape, type TileSettings, boundsOf, clamp, dist, extendWorld, generateHeight, height, lerp, noise, onMap, plotsOf, rand, addTree, nearObject, nearRoad, develop } from './model'
import { uid } from './planning'
import {climateField} from './ecology'
import { applyLandscape,inside } from './landscape'
import { composeRivers } from './rivers'

const keyOf = ([x,z]:Plot) => `${x},${z}`
const hasPlot = (m:Project,p:Plot) => plotsOf(m).some(q=>q[0]===p[0]&&q[1]===p[1])

type Landscape = Exclude<TileLandscape, 'auto'>
type Biome = Exclude<TileBiome, 'auto'>
type TileOptions = Settings & TileSettings

const landscapes: Landscape[] = ['coast', 'mountains', 'valley', 'hills', 'basin', 'flat']
export const biomePalette = {
  temperate: {low:0x88a277, light:0xc2c592, high:0x547966, rock:0x858986},
  alpine: {low:0x718366, light:0xa3a879, high:0x536965, rock:0x989d9a},
  tropical: {low:0x6a9c5e, light:0xafc974, high:0x385f54, rock:0x7d8c85},
  dry: {low:0xc6a37a, light:0xe0bf8c, high:0xa48563, rock:0x9b8272},
} as const

export function newTileSeed(previous?:number) {
  const next = Math.floor(Math.random()*1000000)
  return next === previous ? (next+1)%1000000 : next
}

export function tileOptions(m:Project, plot:Plot, settings:TileSettings={}):TileOptions {
  const stored = m.tiles?.settings?.[keyOf(plot)]
  const local = {...stored,...settings}
  return {
    ...m.settings, ...local,
    seed:Math.floor(clamp(local.seed??newTileSeed(),0,999999)),
    landscape:local.landscape??local.land??'auto',
    biome:local.biome??'auto',
  }
}

export function tileProfile(settings:TileSettings) {
  const rng = rand(Math.imul((settings.seed??0)+1,0x9e3779b1)>>>0)
  const wanted = settings.landscape??settings.land??'auto'
  const roll = rng()
  const landscape = wanted === 'auto' ? landscapes[Math.floor(roll*landscapes.length)] : wanted
  const climate = rng()
  const biome:Biome = settings.biome&&settings.biome!=='auto' ? settings.biome :
    landscape==='mountains' ? 'alpine' :
    landscape==='coast' ? (climate<.64?'tropical':'temperate') :
    landscape==='flat' || landscape==='hills' ? (climate<.4?'dry':'temperate') : 'temperate'
  return {landscape,biome,rng}
}

/** Shape the tile in a seeded frame so the same landscape can face any direction. */
export function tileTerrain(s:TileOptions) {
  const {landscape,rng}=tileProfile(s), angle=rng()*Math.PI*2
  const c=Math.cos(angle), sin=Math.sin(angle)
  const centerX=(rng()-.5)*250, centerZ=(rng()-.5)*250
  const phase=rng()*Math.PI*2, width=.7+rng()*.65
  const summits=Array.from({length:5+Math.floor(rng()*4)},()=>({
    x:(rng()-.5)*790, z:(rng()-.5)*810, reach:140+rng()*245, rise:90+rng()*180,
  }))
  const datum=s.datum??12, relief=s.relief/65, wet=(35-s.water)*.48
  return (x:number,z:number) => {
    const u=x*c-z*sin-centerX, v=x*sin+z*c-centerZ
    const broad=noise(u,v,182,s.seed), rolling=noise(u,v,76,s.seed+17)
    const detail=noise(u,v,25,s.seed+83)*2.1+noise(u,v,12,s.seed+127)*.7
    const base=datum+(5*broad+3*rolling+detail)*relief
    let y=base
    switch(landscape){
      case 'flat':
        y=datum+(broad+detail*.27)*relief
        break
      case 'hills':
        y+=relief*(28+31*broad+12*rolling+15*Math.sin((u+v*.55)/113+phase))
        break
      case 'mountains': {
        let summit=0
        for(const p of summits)
          summit=Math.max(summit,p.rise*clamp(1-Math.hypot(u-p.x,v-p.z)/p.reach)**1.35)
        y+=relief*(8+summit*(1+.24*rolling)+detail*1.6)
        break
      }
      case 'valley': {
        const ridge=smooth((Math.abs(u-(65+v*.075)*Math.sin(v/161+phase))-(73*width))/243)
        y+=relief*ridge*(75+55*broad+22*rolling)
        break
      }
      case 'coast': {
        const inland=u+69*Math.sin(v/162+phase)+54*broad+15*rolling
        const beach=53*width
        y=lerp(-17+detail,2,smooth((inland+beach)/beach))+
          (Math.max(1,base-2)+relief*(15+31*clamp(1+broad)))*smooth(inland/(beach+86))
        break
      }
      case 'basin': {
        const lake=Math.abs(u+(80+broad*67)*Math.sin(v/208+phase))+Math.abs(v*.32)
        const shore=lake-117*width+rolling*57
        y=lerp(-17+detail,base+relief*(9+14*broad),smooth((shore+26)/82))
        break
      }
    }
    return clamp(y+wet,-36,360)
  }
}

function smooth(t:number) {
  t=clamp(t)
  return t*t*(3-2*t)
}

type TerrainSampler = (x:number,z:number)=>number
type EdgeSample = { height:number; near:number; trend:number; width:number; wet:number }
type TileEdge = { dx:number; dz:number; levels:EdgeSample[][] }

// Extrapolating one raster cell for hundreds of metres creates long needles
// at the coast. Widen the footprint along the boundary with distance inland.
// The first two rows still use the original height and normal exactly.
const reaches=[2*STEP,48,96,192,384]
function edgeLevels(profile:EdgeSample[]){
  if(profile.length===1)return [profile]
  return reaches.map((distance,level)=>{
    if(!level)return profile
    const sigma=.22*distance/STEP,r=Math.ceil(sigma*3)
    const weights=Array.from({length:2*r+1},(_,i)=>Math.exp(-.5*((i-r)/sigma)**2))
    const sum=weights.reduce((a,b)=>a+b,0)
    return profile.map((_,i)=>{
      let height=0,near=0,trend=0,width=0,wet=0
      for(let j=-r;j<=r;j++){
        const q=profile[clamp(i+j,0,N)],w=weights[j+r]/sum
        height+=w*q.height;near+=w*q.near;trend+=w*q.trend;width+=w*q.width;wet+=w*q.wet
      }
      return {height,near,trend,width,wet}
    })
  })
}

function smoother(t:number) {
  t=clamp(t)
  return t*t*t*(t*(t*6-15)+10)
}

function tileTransitions(m:Project,plot:Plot,core:TerrainSampler,seed:number){
  const {min,north,nx}=boundsOf(m),stride=nx+1
  const originX=Math.round((plot[0]*1000-500-min)/STEP)
  const originZ=Math.round((plot[1]*1000-500-north)/STEP)
  const occupied=plotsOf(m).filter(([x,z])=>
    (x!==plot[0]||z!==plot[1])&&Math.abs(x-plot[0])<=1&&Math.abs(z-plot[1])<=1)
  const landDelta=new Map(m.landDelta)
  const bare=m.ground??m.heights
  function makeEdges(visible:boolean):TileEdge[]{
    return occupied.map(([x,z])=>[x-plot[0],z-plot[1]]).filter(([dx,dz])=>
      !dx||!dz||!occupied.some(([x,z])=>
        (x===plot[0]+dx&&z===plot[1])||(x===plot[0]&&z===plot[1]+dz)))
      .map(([dx,dz])=>{
        const corner=dx!==0&&dz!==0
        const profile=Array.from({length:corner?1:N+1},(_,i)=>{
          const x=dx===0?i:dx>0?N:0, z=dz===0?i:dz>0?N:0
          const step=Math.hypot(dx,dz)*STEP
          const read=(k:number)=>{
            const index=(originZ+z+k*dz)*stride+originX+x+k*dx
            return visible?m.heights[index]:bare[index]-(landDelta.get(index)??0)
          }
          const h=read(0)
          const near=clamp((h-read(1))/step,-3,3)
          const front=(h-read(4))/(4*step)
          const back=(read(2)-read(14))/(12*step)
          const trend=clamp(.65*front+.35*back,-1.15,1.15)
          const interior=core(x*STEP-500-dx*245,z*STEP-500-dz*245)
          const relief=Math.abs(interior-h)
          const wet=Math.max(clamp((2-h)/22),clamp(1-Math.abs(h)/12))
          const variation=noise(x*STEP,z*STEP,173,seed+341)
          const width=clamp(232+relief*.95+Math.abs(trend)*102+wet*210+variation*44,190,490)
          return {height:h,near,trend,width:corner?width*.78:width,wet}
        })
        return {dx,dz,levels:edgeLevels(profile)}
      })
  }
  const hasLayers=landDelta.size>0||!!m.ground
  const visibleEdges=makeEdges(true)
  const bareEdges=hasLayers?makeEdges(false):visibleEdges
  function sample(edges:TileEdge[],x:number,z:number){
    x=clamp(x,-500,500);z=clamp(z,-500,500)
    if(!edges.length)return core(x,z)
    let predicted=0,influence=0,uncovered=1
    for(const {dx,dz,levels} of edges){
      const corner=dx!==0&&dz!==0
      const a=dx?500-dx*x:0,b=dz?500-dz*z:0
      const d=corner?Math.hypot(a,b):a+b
      if(d>=490)continue
      const t=dx?z:x
      // Warp along the seam as the terrain moves inward. At the seam the
      // displacement and its derivative are zero.
      const warp=corner||d===0?0:noise(plot[0]*1000+x,plot[1]*1000+z,211,seed+821)*46*smooth(d/210)
      const i=corner?0:clamp((t+warp+500)/STEP,0,N)
      let level=0
      while(level+1<levels.length&&d>=reaches[level+1])level++
      const next=Math.min(level+1,levels.length-1)
      const mix=level===next?0:smoother((d-reaches[level])/(reaches[next]-reaches[level]))
      const k=Math.floor(i), f=i-k, p=levels[level][k],q=levels[level][k+1]??p
      const a1=levels[next][k],b1=levels[next][k+1]??a1
      const value=(key:keyof EdgeSample)=>lerp(lerp(p[key],q[key],f),lerp(a1[key],b1[key],f),mix)
      const h=value('height')
      if(d<1e-8)return h
      const width=value('width')
      if(d>=width)continue
      const near=value('near'),trend=value('trend'),wet=value('wet')
      const reach=108+wet*72,hold=wet*96
      const elevation=h+trend*reach*(1-Math.exp(-d/reach))+(near-trend)*17*(1-Math.exp(-d/17))
      const blend=1-smoother((d-hold)/(width-hold))
      // At multi-tile corners favor the nearest constraint without a hard
      // dividing line or a doubled contribution from the overlapping blends.
      const weight=blend/(d*d)
      predicted+=clamp(elevation,-36,390)*weight
      influence+=weight
      uncovered*=1-blend
    }
    return influence?lerp(predicted/influence,core(x,z),uncovered):core(x,z)
  }
  return {
    visible:(x:number,z:number)=>sample(visibleEdges,x,z),
    bare:(x:number,z:number)=>sample(bareEdges,x,z),
    hasLayers,
  }
}

/** Preview the adapted height field in tile-local coordinates. */
export function tileSampler(m:Project,plot:Plot,settings:TileSettings={}):TerrainSampler {
  const options=tileOptions(m,plot,settings)
  return tileTransitions(m,plot,tileTerrain(options),options.seed).visible
}

/** Create or regenerate one 1000-unit tile. Generated tile content is tagged with its plot key. */
export function generateTile(m:Project, plot:Plot, settings:TileSettings={}):Project {
  const key=keyOf(plot),local:TileSettings={...m.tiles?.settings?.[key],...settings}
  const s=tileOptions(m,plot,local)
  const legacyTerrain=local.land!==undefined&&local.landscape===undefined
  const ranges:Route[]=[]
  const generated=legacyTerrain?generateHeight(s,false,ranges):undefined
  const modern=tileTerrain(s)
  const core:TerrainSampler=generated?(x,z)=>{
    const i=Math.round(clamp((x+500)/STEP,0,N)),j=Math.round(clamp((z+500)/STEP,0,N))
    return generated[j*(N+1)+i]
  }:modern
  const transition=tileTransitions(m,plot,core,s.seed)
  const existing=hasPlot(m,plot)
  const previous=boundsOf(m),previousStride=previous.nx+1
  const retained=plotsOf(m).filter(([x,z])=>x!==plot[0]||z!==plot[1])
  const oldDelta=m.landDelta
  const previousGround=m.ground??m.heights
  const savedGround=existing&&retained.length?previousGround.slice():previousGround
  const savedHeight=existing&&retained.length?m.heights.slice():m.heights
  if(!m.tiles)m.tiles={left:0,right:0,top:0,bottom:0,plots:[[0,0]],settings:{}}
  if(!existing)extendWorld(m,plot)
  const base=m.ground??m.heights
  for(const [i,d] of m.landDelta??[])base[i]=clamp(base[i]-d,-36,390)
  m.landDelta=[]
  const store=m.tiles!.settings??(m.tiles!.settings={})
  Object.assign(local,{seed:s.seed,relief:s.relief,water:s.water,density:s.density,datum:s.datum})
  if(!legacyTerrain)Object.assign(local,{landscape:s.landscape,biome:s.biome})
  store[key]=local
  const {biome}=tileProfile(s)
  const id=('tile'+plot[0]+'x'+plot[1]).replaceAll('-','n')
  // Replace only untouched automatic features. Once reshaped by the artist a ridge is independent.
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
  const {min,north,nx}=boundsOf(m),stride=nx+1
  const baseI=(plot[0]+(m.tiles?.left??0))*N,baseJ=(plot[1]+(m.tiles?.top??0))*N
  const di=Math.round((previous.min-min)/STEP),dj=Math.round((previous.north-north)/STEP)
  const remap=(i:number)=>(Math.floor(i/previousStride)+dj)*stride+i%previousStride+di
  const locked=new Uint8Array(base.length)
  const visitRetained=(visit:(index:number,oldIndex:number)=>void)=>{
    for(const [x,z] of retained){
      const i0=Math.round((x*1000-500-previous.min)/STEP)
      const j0=Math.round((z*1000-500-previous.north)/STEP)
      for(let j=0;j<=N;j++){
        const oldRow=(j0+j)*previousStride+i0,newRow=(j0+j+dj)*stride+i0+di
        for(let i=0;i<=N;i++)visit(newRow+i,oldRow+i)
      }
    }
  }
  visitRetained(index=>{locked[index]=1})
  const ground=m.ground??m.heights
  const visibleTarget=transition.hasLayers?new Float32Array((N+1)*(N+1)):undefined
  const bareTarget=visibleTarget?new Float32Array(visibleTarget.length):undefined
  for(let j=0;j<=N;j++) for(let i=0;i<=N;i++){
    const idx=(baseJ+j)*stride+baseI+i
    if(locked[idx])continue
    const x=i*STEP-500,z=j*STEP-500
    const y=transition.bare(x,z)
    ground[idx]=+y.toFixed(3)
    if(visibleTarget&&bareTarget){
      const localIndex=j*(N+1)+i
      visibleTarget[localIndex]=transition.visible(x,z)
      bareTarget[localIndex]=ground[idx]
    }
  }
  m.heights=ground.slice()
  applyLandscape(m)
  composeRivers(m)
  if(visibleTarget&&bareTarget){
    // Keep editable landforms and channels on their own layers. Continue the
    // measured terrain where those layers stop without applying either twice.
    const substrate=m.ground??m.heights
    let updated=false
    for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
      const idx=(baseJ+j)*stride+baseI+i
      if(locked[idx])continue
      const k=j*(N+1)+i,inherited=visibleTarget[k]-bareTarget[k]
      const applied=m.heights[idx]-bareTarget[k]
      const overlap=inherited*applied>0?Math.sign(inherited)*Math.min(Math.abs(inherited),Math.abs(applied)):0
      const adjustment=inherited-overlap
      if(Math.abs(adjustment)<.001)continue
      substrate[idx]+=adjustment
      updated=true
    }
    if(updated){
      applyLandscape(m)
      composeRivers(m)
    }
  }
  visitRetained((i,old)=>{
    m.heights[i]=savedHeight[old]
    if(m.ground)m.ground[i]=savedGround[old]
  })
  m.landDelta=m.landDelta.filter(([i])=>!locked[i])
  for(const [i,delta] of oldDelta??[]){
    const index=remap(i)
    if(locked[index])m.landDelta.push([index,delta])
  }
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
    const plantFactor=legacyTerrain?1:{temperate:1,alpine:.66,tropical:1.35,dry:.22}[biome]
    const count=Math.max(0,Math.min(14900-m.objects.length,Math.round(s.density*6*plantFactor)))
    const excluded=m.shapes.filter(r=>['woods','grassland','clearing','park','court','pond'].includes(r.shape??''))
    const climate=climateField(m,cell=>{
      const options=store[keyOf(cell)]
      return options?.landscape||options?.biome?tileProfile(options).biome:'temperate'
    })
    const initialCount=m.objects.length
    for(let i=0;i<count*8&&m.objects.length-initialCount<count;i++){
      const reach=legacyTerrain?485:499
      const p={x:plot[0]*1000-reach+rng()*reach*2,z:plot[1]*1000-reach+rng()*reach*2}
      if(!tileBounds(p)||excluded.some(r=>inside(p,r))||height(m,p.x,p.z)<2||nearRoad(m,p,7)||nearObject(m,p,5))continue
      const n=m.objects.length
      let growth=1
      if(!legacyTerrain){
        let humidity=0
        climate(p.x,p.z,(name,w)=>{humidity+=w*({tropical:1,temperate:.76,alpine:.54,dry:.17}[name])})
        const grove=noise(p.x,p.z,87,m.settings.seed+349)
        const altitude=height(m,p.x,p.z)
        growth=clamp(humidity+.22+grove*.48-Math.max(0,altitude-105)/94,.035,1)
        if(rng()>growth)continue
      }
      addTree(m,p,rng,!legacyTerrain&&biome==='tropical'&&rng()<.72*growth)
      if(m.objects.length>n){
        const tree=m.objects.at(-1)!
        tree.zone=`${id}tree`
        tree.id??=m.objects.some(q=>q.id===id+'t'+i)?'tree'+uid():id+'t'+i
        if(!legacyTerrain&&biome==='alpine')tree.style=.79+tree.style*.21
      }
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
