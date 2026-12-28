import { boundsOf, clamp, dist, height, isPlot, onMap, rand, STEP, type Item, type Point, type Project } from './model'
import { footprint, isBuilding } from './planning'

type Vertex = [number,number,number]
type Tri = (a:Vertex,b:Vertex,c:Vertex,color:number)=>void
type Local = {u:number;v:number;y:number}

export function stretchPlot(o:Item,a:Point,b:Point):Item {
  const x=b.x-a.x,z=b.z-a.z
  const c=Math.cos(o.angle),s=Math.sin(o.angle)
  if(o.kind==='hedge'){
    const w=clamp(dist(a,b),5,320),angle=Math.atan2(z,x)
    return {...o,angle,w,x:a.x+w*Math.cos(angle)/2,z:a.z+w*Math.sin(angle)/2,assetScale:1}
  }
  const span=(v:number)=>clamp(Math.abs(v),5,320)*(v<0?-1:1)
  const u=span(c*x+s*z),v=span(c*z-s*x)
  return {...o,x:a.x+(u*c-v*s)/2,z:a.z+(u*s+v*c)/2,w:Math.abs(u),d:Math.abs(v),assetScale:1}
}

// Clip planar terrain triangles in the local coordinate system of a plot.
// Every intersection interpolates the original elevation, including along seams.
function clip(poly:Local[], signed:(p:Local)=>number) {
  const out:Local[]=[]
  if(!poly.length)return out
  let a=poly.at(-1)!,f=signed(a)
  for(const b of poly){
    const g=signed(b)
    if((f<0)!==(g<0)){
      const k=f/(f-g)
      out.push({u:a.u+(b.u-a.u)*k,v:a.v+(b.v-a.v)*k,y:a.y+(b.y-a.y)*k})
    }
    if(g>=0)out.push(b)
    a=b; f=g
  }
  return out
}

export const palette = {
  grain:[0xb39046,0xe5bd5a,0xffdb83],
  greens:[0x825c40,0x679544,0x9db948],
  lavender:[0x655b46,0x755497,0xbb92d6],
  soil:[0x6a4833,0x986849,0xae7e57],
  wild:[0x68a049,0x77ae58,0xbad36c],
  grass:[0x589345,0x74a94f,0x9ccb68],
  dry:[0x9eaa57,0xbeb759,0xf2d78a],
}

// Build a sparse obstacle mask once for all fields on a map.
export function planting(m:Project) {
  const {min,nx,north,nz}=boundsOf(m)
  const blocked=new Set<number>()
  const size=2
  const key=(x:number,z:number)=>Math.round(x/size)+8192*Math.round(z/size)
  function mask(a:Point,b:Point,r:number){
    const dx=b.x-a.x,dz=b.z-a.z,len=dx*dx+dz*dz||1
    const n=Math.max(1,Math.ceil(Math.sqrt(len)/24))
    for(let i=0;i<n;i++){
      const x0=a.x+dx*i/n,z0=a.z+dz*i/n,x1=x0+dx/n,z1=z0+dz/n
      for(let x=Math.floor((Math.min(x0,x1)-r)/size)*size;x<=Math.max(x0,x1)+r;x+=size)
        for(let z=Math.floor((Math.min(z0,z1)-r)/size)*size;z<=Math.max(z0,z1)+r;z+=size){
          const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/len)
          if((x-a.x-t*dx)**2+(z-a.z-t*dz)**2<r*r)blocked.add(key(x,z))
        }
    }
  }
  for(const r of m.routes) {
    if(r.kind==='tunnel')continue
    for(let i=1;i<r.points.length;i++){
      const a=r.points[i-1],b=r.points[i]
      mask(a,b,Math.max(a.width??r.w,b.width??r.w)/2+2)
    }
  }
  for(const t of m.objects)if(isBuilding(t)){
    const radius=Math.hypot(t.w,t.d)/2+2
    for(let x=t.x-radius;x<=t.x+radius;x+=size)
      for(let z=t.z-radius;z<=t.z+radius;z+=size)
        if(footprint(t,{x,z},1.6))blocked.add(key(x,z))
  }
  const free=(x:number,z:number)=>onMap(m,x,z) && !blocked.has(key(x,z))

  return (o:Item,tri:Tri)=>{
    if(!isPlot(o.kind))return
    const c=Math.cos(o.angle),s=Math.sin(o.angle)
    const rng=rand((o.style*2147483647)>>>0)
    const vertex=(u:number,v:number,y:number):Vertex=>[o.x+c*u-s*v,y,o.z+s*u+c*v]
    function local(x:number,z:number):Local {
      return {u:(x-o.x)*c+(z-o.z)*s,v:(z-o.z)*c-(x-o.x)*s,y:height(m,x,z)}
    }
    const field=o.kind==='field', hedge=o.kind==='hedge'
    const density=(o.cover??75)/100
    const [ground,mid,tip]=palette[field?o.crop??'grain':o.meadow??'wild']
    const gap=o.rowGap??4
    const rows=Math.max(1,Math.round(o.d/gap)), pitch=o.d/rows
    const radius=Math.hypot(o.w,o.d)/2+STEP
    const slope=Math.tan((m.settings.maxSlope??32)*Math.PI/180)
    const inside=(u:number,v:number)=>field||hedge||Math.hypot(u/o.w,v/o.d)<=.5
    function fill(poly:Local[],shade:number,rise:number){
      const pts=poly.map(p=>vertex(p.u,p.v,p.y+rise))
      for(let i=2;i<pts.length;i++)tri(pts[0],pts[i-1],pts[i],shade)
    }
    function face(a:Local,b:Local,d:Local){
      if(Math.min(a.y,b.y,d.y)<.2 || Math.max(a.y,b.y,d.y)-Math.min(a.y,b.y,d.y)>STEP*slope*1.25)return
      let poly=[a,b,d]
      for(const side of [-1,1]){
        poly=clip(poly,p=>o.w/2-side*p.u)
        poly=clip(poly,p=>o.d/2-side*p.v)
      }
      if(poly.length<3)return
      if(!field&&!hedge)for(let i=0;i<24 && poly.length;i++){
        const angle=i*Math.PI/12
        poly=clip(poly,p=>.495-Math.cos(angle)*p.u/o.w-Math.sin(angle)*p.v/o.d)
      }
      if(poly.length<3)return
      const u=poly.reduce((sum,p)=>sum+p.u,0)/poly.length
      const v=poly.reduce((sum,p)=>sum+p.v,0)/poly.length
      const [x,,z]=vertex(u,v,0)
      if(!free(x,z))return
      fill(poly,hedge?0x365734:field?ground:rng()<.8?ground:mid,.055)
      if(!field)return
      const start=Math.floor((Math.min(...poly.map(p=>p.v))+o.d/2)/pitch)
      const end=Math.floor((Math.max(...poly.map(p=>p.v))+o.d/2)/pitch)
      for(let j=start;j<=end;j++){
        const v=(j+.5)*pitch-o.d/2,w=pitch*(.1+density*.32)
        const band=clip(clip(poly,p=>p.v-v+w),p=>v+w-p.v)
        if(band.length<3)continue
        fill(band,mid,.115)
        fill(clip(band,p=>p.v-v-w*.56),tip,.155)
      }
    }
    for(let j=Math.max(0,Math.floor((o.z-radius-north)/STEP));j<Math.min(nz,(o.z+radius-north)/STEP);j++)
      for(let i=Math.max(0,Math.floor((o.x-radius-min)/STEP));i<Math.min(nx,(o.x+radius-min)/STEP);i++){
        const x=i*STEP+min,z=j*STEP+north
        const a=local(x,z),b=local(x+STEP,z),cc=local(x,z+STEP),d=local(x+STEP,z+STEP)
        face(a,cc,b);face(cc,d,b)
      }
    if(field && o.crop==='soil')return
    const count=hedge?Math.ceil(o.w/Math.max(.7,o.d*.35)):
      Math.min(3000,Math.round(o.w*o.d*density/(field?5:7)))
    for(let i=0;i<count;i++){
      const u=((hedge?(i+.5)/count:rng())-.5)*o.w
      const v=field?((Math.floor(rng()*rows)+.5)*pitch-o.d/2):hedge?0:(rng()-.5)*o.d
      if(!inside(u,v))continue
      const [x,,z]=vertex(u,v,0),y=height(m,x,z)
      if(!free(x,z)||y<.45||Math.max(Math.abs(height(m,x+1,z)-y),Math.abs(height(m,x,z+1)-y))>slope)continue
      const h=o.h*(.67+.33*rng())
      if(hedge) {
        const radius=o.d*(.42+.08*rng())
        const ring=(j:number,t:number,l:number)=>vertex(u+Math.cos(j*Math.PI/4)*radius*t,v+Math.sin(j*Math.PI/4)*radius*t,y+l)
        for(let j=0;j<8;j++){
          const a=ring(j,.84,-.4),b=ring(j+1,.84,-.4),d=ring(j,1,h*.61),e=ring(j+1,1,h*.61)
          tri(a,d,b,0x355d39);tri(b,d,e,0x467341)
          tri(d,vertex(u,v,y+h),e,rng()<.55?0x639142:0x719e4f)
        }
      } else {
        const w=Math.min(.68,.24+h*.24)
        const top=vertex(u+.18,v,y+h+.12)
        tri(vertex(u-w,v,y),top,vertex(u+w,v,y),mid)
        tri(vertex(u,v-w,y),top,vertex(u,v+w,y),tip)
        const flower=!field && (o.meadow??'wild')==='wild' && rng()<.22
        const tone=flower?[0xfff5dd,0xf4cb44,0xe17455,0xb19ddd][Math.floor(rng()*4)]:tip
        const r=flower?.45:.24
        tri(vertex(u+.18-r,v-r,y+h),vertex(u+.18,v+r,y+h+.17),vertex(u+.18+r,v-r,y+h),tone)
      }
    }
  }
}
