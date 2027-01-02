import {type Point,type Project,type Knot,type Route,type LandKind,STEP,boundsOf,onMap,height,clamp,dist,lerp,rand,noise,nearest,nearRoad,nearObject,roadside,addTree,edgeWidth} from './model'
import {initKnots,resample,uid,simple,isBuilding} from './planning'

import {beachCells,inland} from './beach'
export const zoneLabels={beach:'Strand',ridge:'Gebirge',woods:'Waldgebiet',grassland:'Wiesenfläche',clearing:'Lichtung',park:'Park',district:'Viertel',court:'Platz',pond:'See'}
export function makeShape(shape:LandKind,anchors:Knot[],seed:number,w=100,rise=70,cover=75){
  const r:Route={id:'area'+uid(),kind:'foot',shape,points:[],seed,w,rise,cover}
  initKnots(r,anchors,true)
  return r
}
export function inside(p:Point,r:Route){
  let hit=false
  const pts=r.points
  for(let i=0,j=pts.length-1;i<pts.length;j=i++){
    const a=pts[j],b=pts[i]
    if((a.z>p.z)!==(b.z>p.z)&&p.x<(b.x-a.x)*(p.z-a.z)/(b.z-a.z)+a.x)hit=!hit
  }
  return hit
}
function box(r:Route){
  let x=Infinity,z=Infinity,u=-Infinity,v=-Infinity
  for(const p of r.points){x=Math.min(x,p.x);z=Math.min(z,p.z);u=Math.max(u,p.x);v=Math.max(v,p.z)}
  return {x,z,u,v}
}
export function forZone(m:Project,r:Route,visit:(p:Point,i:number)=>void){
  const {min,north,nx,nz}=boundsOf(m),b=box(r),pad=r.shape==='ridge'?r.w:0
  for(let j=Math.max(0,Math.ceil((b.z-pad-north)/STEP));j<=Math.min(nz,(b.v+pad-north)/STEP);j++)
    for(let i=Math.max(0,Math.ceil((b.x-pad-min)/STEP));i<=Math.min(nx,(b.u+pad-min)/STEP);i++){
      const p={x:i*STEP+min,z:j*STEP+north}
      if(onMap(m,p.x,p.z)&&(pad||inside(p,r)))visit(p,j*(nx+1)+i)
    }
}
// Store only the applied elevation, so other terrain strokes and tile additions survive a move.
export function applyLandscape(m:Project){
  const base=m.ground??m.heights
  for(const [i,d] of m.landDelta??[])base[i]=clamp(base[i]-d,-36,390)
  const delta=new Map<number,number>()
  for(const r of m.shapes??[]){
    if(r.shape!=='ridge'&&r.shape!=='pond')continue
    resample(r)
    forZone(m,r,(p,i)=>{
      if(r.shape==='pond'){
        if(nearRoad(m,p,5)||nearObject(m,p,3))return
        const f=clamp(nearest(p,r).d/(r.bank??9))
        delta.set(i,lerp(base[i],-(r.depth??7),f*(2-f))-base[i])
        return
      }
      if(base[i]<=0)return
      let nearestD=Infinity,h=0
      for(let j=1;j<r.points.length;j++){
        const a=r.points[j-1],b=r.points[j],dx=b.x-a.x,dz=b.z-a.z
        const t=clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1))
        const d=(p.x-a.x-t*dx)**2+(p.z-a.z-t*dz)**2
        if(d<nearestD){nearestD=d;h=lerp(a.peak??70,b.peak??70,t)}
      }
      const n=(scale:number)=>noise(p.x,p.z,scale,r.seed??0)
      const k=clamp(1-Math.sqrt(nearestD)/r.w)
      if(!k)return
      const rough=1+(.31*n(79)+.14*n(29)+.075*n(12))*clamp(h/60)*(r.ruggedness??100)/100
      const margin=r.tileFade&&r.generatedPlot?
        clamp((500-Math.max(Math.abs(p.x-r.generatedPlot[0]*1000),Math.abs(p.z-r.generatedPlot[1]*1000)))/70):1
      const amount=h*k**((r.flank??165)/100)*rough*clamp(base[i]/6)*margin*margin*(3-2*margin)
      const other=delta.get(i)??0
      if(other>=0&&amount>other)delta.set(i,amount)
    })
  }
  for(const r of m.shapes??[])if(r.shape==='beach'){
    resample(r)
    beachCells(m,r,(i,mix,target)=>{
      const h=base[i]+(delta.get(i)??0)
      delta.set(i,lerp(h,target,mix)-base[i])
    })
  }
  m.landDelta=[]
  for(const [i,d] of delta){
    const y=clamp(+(base[i]+d).toFixed(3),-36,390)
    if(y!==base[i])m.landDelta.push([i,y-base[i]])
    base[i]=y
  }
}
export function cutouts(m:Project){return (m.shapes??[]).filter(s=>s.shape==='clearing')}
export function populate(m:Project,r:Route){
  const kind=r.shape!,rng=rand(r.seed??1),b=box(r),holes=cutouts(m)
  if(kind==='beach'&&r.palms){
    // Use arclength, not sample count. Changing a handle keeps the planting density.
    const unit=1000/m.settings.size
    let at=(3+rng()*4)*unit
    for(let i=1;i<r.points.length&&m.objects.length<15000;i++){
      const a=r.points[i-1],b=r.points[i],len=dist(a,b)
      if(len<.001)continue
      for(;at<=len;at+=(8+rng()*7)*unit){
        const f=at/len,q={x:lerp(a.x,b.x,f),z:lerp(a.z,b.z,f)},n=inland(m,q)
        const width=lerp(a.width!,b.width!,f)
        if(width<6*unit)continue
        const reach=Math.max(5.5*unit,width*(.58+rng()*.34))
        const p={x:q.x+n.x*reach,z:q.z+n.z*reach}
        if(!onMap(m,p.x,p.z)||nearRoad(m,p,3.8*unit)||nearObject(m,p,3.1*unit)||holes.some(h=>inside(p,h)))continue
        addTree(m,p,rng,true,r.id)
      }
      at-=len
    }
    return
  }
  if(!['woods','park','court','district'].includes(kind))return
  const spacing=kind==='district'?21:kind==='court'?24:kind==='park'?12:8
  const rate=kind==='district'?.94:kind==='court'?.45:(r.cover??75)/100
  let count=0
  for(let x=b.x+spacing*.45;x<b.u;x+=spacing)for(let z=b.z+spacing*.45;z<b.v;z+=spacing){
    if(m.objects.length>=14900||count>=2300)return
    const p={x:x+(rng()-.5)*spacing*.7,z:z+(rng()-.5)*spacing*.7}
    if(rng()>rate||!onMap(m,p.x,p.z)||height(m,p.x,p.z)<1||!inside(p,r)||holes.some(h=>inside(p,h)))continue
    const old=m.objects.length
    if(kind==='district'){
      const v=roadside(m,p,12,0)
      if(!inside(v,r)||nearest(v,r).d<6||nearRoad(m,v,5)||nearObject(m,v,10)||height(m,v.x,v.z)<1)continue
      m.objects.push({...v,kind:rng()<.22?'shop':'house',w:12,d:12,h:9+4*Math.floor(rng()*4),style:rng(),architecture:m.settings.styleSet})
    }else{
      if(nearRoad(m,p,3)||nearObject(m,p,3))continue
      if(kind==='court'||kind==='park'&&count%6===0)
        m.objects.push({...p,kind:'bench',w:3,d:1,h:1,angle:nearest(p,r).angle,style:rng()})
      else addTree(m,p,rng)
    }
    if(m.objects.length>old)Object.assign(m.objects.at(-1)!,{zone:r.id,id:r.id+'g'+count++})
  }
}
export function refreshRegions(m:Project,prev?:Project){
  const shapes=m.shapes??[],old=prev?.shapes??[]
  const changed=(r:Route)=>JSON.stringify(old.find(q=>q.id===r.id))!==JSON.stringify(r)
  const diff=[...shapes.filter(changed),...old.filter(r=>!shapes.some(q=>q.id===r.id))]
  if(!diff.length)return
  const holes=diff.some(r=>r.shape==='clearing')
  const ids=new Set(diff.map(r=>r.id))
  if(holes)for(const r of shapes)if(r.shape==='woods'||r.shape==='park'||r.shape==='beach')ids.add(r.id)
  m.objects=m.objects.filter(o=>!o.zone||!ids.has(o.zone)||m.quests?.some(q=>q.steps.includes(o.id!))||m.people?.some(p=>p.home===o.id||p.goal===o.id))
  const areas=shapes.filter(r=>['woods','grassland','clearing','pond'].includes(r.shape??''))
  const trees=m.maskedTrees??[]
  m.maskedTrees=[]
  m.objects.push(...trees)
  m.objects=m.objects.filter(o=>{
    if(o.kind!=='tree'||(o.zone&&!o.zone.startsWith('tile'))||!areas.some(r=>inside(o,r)))return true
    m.maskedTrees!.push(o)
    return false
  })
  for(const r of shapes)if(ids.has(r.id))populate(m,r)
}

// Rasterize road footprints at 2 m, flood the clicked block, then trace its directed perimeter.
// Only the connected, bounded face is kept. Open streets and missing tiles are rejected.
export function enclosed(m:Project,start:Point,kind:LandKind,seed:number){
  const {min,north,nx,nz}=boundsOf(m),cell=2,W=Math.round(nx*STEP/cell),H=Math.round(nz*STEP/cell)
  const flags=new Uint8Array(W*H),col=(x:number)=>Math.floor((x-min)/cell),row=(z:number)=>Math.floor((z-north)/cell)
  const pos=(i:number,j:number)=>({x:min+cell*i,z:north+cell*j})
  for(const r of m.routes)if(r.kind==='road'){
    const rad=Math.max(edgeWidth(r,1),edgeWidth(r,-1))+2.4
    for(let k=1;k<r.points.length;k++){
      const a=r.points[k-1],b=r.points[k],dx=b.x-a.x,dz=b.z-a.z
      for(let j=Math.max(0,row(Math.min(a.z,b.z)-rad));j<=Math.min(H-1,row(Math.max(a.z,b.z)+rad));j++)
        for(let i=Math.max(0,col(Math.min(a.x,b.x)-rad));i<=Math.min(W-1,col(Math.max(a.x,b.x)+rad));i++){
          const p=pos(i+.5,j+.5),x=p.x-a.x,z=p.z-a.z
          const t=clamp((x*dx+z*dz)/(dx*dx+dz*dz||1))
          if((x-dx*t)**2+(z-dz*t)**2<(edgeWidth(r,z*dx-x*dz)+2.4)**2)flags[j*W+i]=1
        }
    }
  }
  const first=row(start.z)*W+col(start.x)
  if(flags[first]!==0)return
  const queue=[first],next=new Map<number,number>(),stride=W+1
  flags[first]=2
  for(let h=0;h<queue.length;h++){
    const id=queue[h],i=id%W,j=Math.floor(id/W),p=pos(i+.5,j+.5)
    if(!i||!j||i===W-1||j===H-1||!onMap(m,p.x,p.z)||h>220000)return
    const a=j*stride+i,vertices=[a,a+1,a+1+stride,a+stride,a]
    for(const [k,q] of [id-W,id+1,id+W,id-1].entries()){
      if(flags[q]===1)next.set(vertices[k],vertices[k+1])
      else if(!flags[q]){flags[q]=2;queue.push(q)}
    }
  }
  if(queue.length<32)return
  while(next.size){
    const key=next.keys().next().value!,pts:Point[]=[]
    let v=key
    while(next.has(v)){
      pts.push(pos(v%stride,Math.floor(v/stride)))
      const q=next.get(v)!
      next.delete(v);v=q
    }
    if(v!==key||pts.length<4)continue
    const k=simple([...pts,pts[0]],2.25).slice(0,-1)
    if(k.length<3)continue
    const r=makeShape(kind,k,seed,1)
    r.smooth=false;resample(r)
    if(inside(start,r))return r
  }
}
export function prepareBlock(m:Project,r:Route,replace:boolean){
  if(!r.shape)return
  m.objects=m.objects.filter(o=>{
    if(!inside(o,r)||m.quests?.some(q=>q.steps.includes(o.id!))||m.people?.some(p=>p.home===o.id||p.goal===o.id))return true
    if(o.kind==='tree')return false
    return !(replace&&o.source&&isBuilding(o)&&!o.parent&&['house','shop','tower'].includes(o.kind))
  })
}
