// Level Box | Offline generator entry for the UE editor.
// Bundle from the Web 0.7 repository root with esbuild as documented.
import {generate, initial, height, rand,boundsOf,isPlot,onMap} from './src/model'
import {build} from './src/geometry'
import {alignPlatforms,syncHubs} from './src/hubs'
import {roadProfile,analyzeNetwork} from './src/network'
import {planting} from './src/planting'
import {unrealScene} from './src/unreal'
import {composeRivers} from './src/rivers'
import {arrange, resample, knots} from './src/planning'
import {readProject} from './src/files'
import {writeFileSync,readFileSync,existsSync} from 'node:fs'
import {deflateSync} from 'node:zlib'

function preview(m, scene) {
  const N=512,{min,north,cols,rows}=boundsOf(m),W=N*cols,H=N*rows, stride=W*3+1, pixels=Buffer.alloc(stride*H)
  const put=(x,y,r,g,b)=>{
    if(x<0||y<0||x>=W||y>=H)return
    const i=y*stride+1+3*x
    pixels[i]=Math.max(0,Math.min(r,255))
    pixels[i+1]=Math.max(0,Math.min(g,255))
    pixels[i+2]=Math.max(0,Math.min(b,255))
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const a=1000*x/N+min,b=1000*y/N+north
    if(!onMap(m,a,b)){put(x,y,28,34,41);continue}
    const h=height(m,a,b)
    const sun=Math.max(-36,Math.min(42,(h-height(m,a-4,b-4))*5))
    const k=Math.min(1,h/90), rock=Math.max(0,Math.min(1,(h-70)/80))
    const contour=Math.floor(h/16)!==Math.floor(height(m,a-1,b-1)/16)?-16:0
    const t=sun+contour
    if(h<=0) put(x,y,30,Math.max(70,132+h*2),Math.max(108,158+h*2))
    else if(h<2.1)put(x,y,200,192,145)
    else put(x,y,98+60*k+45*rock+t,138+9*k+48*rock+t,95+25*k+65*rock+t)
  }
  const toPx=c=>Math.round((c/m.settings.size/100-north/1000)*N)
  const toX=c=>Math.round((c/m.settings.size/100-min/1000)*N)
  // Rasterize the same clipped plot triangles used in the editor and export.
  if(m.objects.some(o=>isPlot(o.kind))){
    const draw=planting(m)
    const xy=([x,,z])=>[(x-min)*N/1000,(z-north)*N/1000]
    for(const o of m.objects)if(isPlot(o.kind))draw(o,(a,b,c,color)=>{
      const [x0,y0]=xy(a), [x1,y1]=xy(b), [x2,y2]=xy(c)
      const u=x1-x0,v=y1-y0,s=x2-x0,t=y2-y0,det=u*t-v*s
      if(Math.abs(det)<.00001)return
      for(let y=Math.ceil(Math.min(y0,y1,y2));y<=Math.max(y0,y1,y2);y++)
        for(let x=Math.ceil(Math.min(x0,x1,x2));x<=Math.max(x0,x1,x2);x++){
          const l=((x-x0)*t-(y-y0)*s)/det,k=(u*(y-y0)-v*(x-x0))/det
          if(l>=0&&k>=0&&l+k<=1)put(x,y,color>>16,(color>>8)&255,color&255)
        }
    })
  }
  const dot=(x,y,r,c)=>{for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++) put(x+i,y+j,...c)}
  for(const s of scene.Sockets)if(s.SocketName==='Base'){
    const tree=s.Slot==='tree'||s.Slot==='palm'
    dot(toX(s.Position.X),toPx(s.Position.Y),tree?1:2,tree?[47,95,72]:[244,193,118])
  }
  for(const r of scene.Routes)if(r.Kind!=='river'){
    for(let i=1;i<r.Points.length;i++){
      const a=r.Points[i-1],b=r.Points[i], x=toX(a.X),y=toPx(a.Y),dx=toX(b.X)-x,dy=toPx(b.Y)-y,n=Math.max(1,Math.abs(dx),Math.abs(dy))
      for(let j=0;j<=n;j++)dot(Math.round(x+j*dx/n),Math.round(y+j*dy/n),1,[239,241,222])
    }
  }
  const uint=n=>{let b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b}
  const chunk=(tag,body)=>{
    let crc=-1
    const buf=Buffer.concat([Buffer.from(tag),body])
    for(const n of buf){crc^=n;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
    return Buffer.concat([uint(body.length),buf,uint(~crc)])
  }
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([uint(W),uint(H),Buffer.from([8,2,0,0,0])])),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))])
}
const dir=process.argv[2]
const settings={...initial,...JSON.parse(readFileSync(dir+'/settings.json','utf8').replace(/^\uFEFF/,''))}
if(!['coast','valley','mountains','flat'].includes(settings.land)||![500,1000,2000,4000].includes(settings.size))throw Error('Invalid terrain or size')
for(const key of ['seed','relief','water','density','maxSlope'])if(!Number.isInteger(settings[key])||settings[key]<0||settings[key]>(key==='seed'?999999:100))throw Error('Invalid '+key)
Math.random=rand(settings.seed ^ 0x4c42)
const m=existsSync(dir+'/source.json') ? readProject(readFileSync(dir+'/source.json','utf8')) : generate(settings, 'Level Box · '+settings.land+' '+settings.seed)
if(existsSync(dir+'/edits.json')){
  const old=structuredClone(m)
  const edits=JSON.parse(readFileSync(dir+'/edits.json','utf8'))
  for (const edit of edits) {
    const route=m.routes.find(r=>r.id===edit.id)
    if(!route || !['river','road','rail','foot','bike','pier'].includes(route.kind)) throw Error('Route nicht gefunden')
    const original=knots(route)
    const points=edit.points
    if(points.length<2||points.length>2048)throw Error('Ungültige Spline')
    // UE sends positions only. Keep the pen handles when moving existing anchors.
    const sameCount = original.length === points.length
    route.knots=points.map(({x,z},i)=>{
      if(!Number.isFinite(x)||!Number.isFinite(z)||x<boundsOf(m).min-.01||x>boundsOf(m).max+.01||z<boundsOf(m).north-.01||z>boundsOf(m).south+.01)throw Error('Kontrollpunkt außerhalb der Karte')
      if(i && Math.hypot(x-points[i-1].x,z-points[i-1].z)<0.02)throw Error('Doppelte Kontrollpunkte')
      const a=original[Math.round(i*(original.length-1)/(points.length-1))]
      return {x,z,...(sameCount ? {incoming:a.incoming,outgoing:a.outgoing} : {}),
        ...(route.kind==='river'?{width:a.width??route.w}:{})}
    })
    if (!sameCount) route.smooth=true
    resample(route)
  }
  composeRivers(m)
  m.routes=m.routes.filter(r=>!r.yard)
  const trackMap=new Map(m.routes.filter(r=>r.kind==='road'||r.kind==='rail').map(r=>[r,roadProfile(m,r)]))
  alignPlatforms(m,analyzeNetwork(trackMap,m.settings.size/1000).junctions)
  if(arrange(m,old)<0)throw Error('Kein freier Bauplatz nach Spline-Änderung')
  const problem=syncHubs(m,old)
  if(problem)throw Error(problem)
  readProject(JSON.stringify(m))
}
if(process.argv.includes('--preview')) {
 const cm=m.settings.size/10
 const routes=m.routes.map(r=>({Kind:r.kind,Points:r.points.map(p=>({X:p.x*cm,Y:p.z*cm}))}))
 const sockets=m.objects.filter(o=>!isPlot(o.kind)).map(o=>({Slot:o.kind,SocketName:'Base',Position:{X:o.x*cm,Y:o.z*cm}}))
 writeFileSync(dir+'/Map.levelbox.json',JSON.stringify(m))
 writeFileSync(dir+'/Preview.png',preview(m,{Routes:routes,Sockets:sockets}))
 const trees=m.objects.filter(o=>o.kind==='tree').length
 writeFileSync(dir+'/Summary.json',JSON.stringify({trees,buildings:sockets.length-trees,plots:m.objects.length-sockets.length,routes:routes.length}))
 process.exit(0)
}
const world=build(m)
const packet=unrealScene(m,world)
packet.LevelBoxGenerator={version:2,settings:m.settings}
const unit=m.settings.size/10
for(const [i,r] of m.routes.entries()){
 const out=packet.Routes[i]
 const controls=knots(r)
 out.Controls=controls.map(p=>{
   let q=out.Points[0],best=Infinity
   for(const a of out.Points){
     const dist=Math.hypot(a.X-p.x*unit,a.Y-p.z*unit)
     if(dist<best){best=dist;q=a}
   }
   return {X:p.x*unit,Y:p.z*unit,Z:r.kind==='river'?0:q.Z}
 })
}
for (const s of packet.Sockets) {
 if(s.SocketName!=='Base')continue
 const o=m.objects[s.OwnerIndex]
 if(!o || o.kind==='station' || Math.abs(o.offset??0)>.001)continue
 if(o.kind==='lamp'){s.Size.X=.38*unit*o.w;s.Size.Y=o.h*.225*unit;continue}
 if(o.kind==='tree'){s.Position.Z=height(world.graded,o.x,o.z)*unit-3;continue}
 if(!['house','shop','tower','station','stop','fuel','konbini'].includes(o.kind))continue
 let lo=Infinity,hi=-Infinity
 const steps=Math.min(32,Math.max(6,Math.ceil(Math.max(o.w,o.d)/2)))
 for(let i=0;i<=steps;i++)for(let j=0;j<=steps;j++){
   const a=o.w*(i/steps-.5),b=o.d*(j/steps-.5)
   const z=height(world.graded,o.x+a*Math.cos(o.angle)-b*Math.sin(o.angle),o.z+b*Math.cos(o.angle)+a*Math.sin(o.angle))*unit
   lo=Math.min(lo,z);hi=Math.max(hi,z)
 }
 const base=Math.max(lo,Math.min(hi, height(world.graded,o.x,o.z)*unit+32))
 const dz=base+1-s.Position.Z
 s.Position.Z=base+1
 s.FoundationZ=lo-Math.max(18,unit*.4)
 for(const point of packet.Sockets)if(point.ObjectId===s.ObjectId && ['Entrance','Roof'].includes(point.SocketName))point.Position.Z+=dz
}
const counts={tiles:boundsOf(m).count,lights:packet.Lights.length,plots:m.objects.filter(o=>isPlot(o.kind)).length,trees:0,buildings:0,routes:m.routes.length,triangles:0}
for(const s of packet.Sockets) {
  if(s.SocketName==='WalkConnection')s.Size={X:0,Y:0,Z:0}
  if(s.SocketName==='Base')counts[s.Slot==='tree'||s.Slot==='palm'?'trees':'buildings']++
}
for(const layer of packet.Surfaces)counts.triangles+=Buffer.from(layer.Buffer,'base64').length/48
writeFileSync(dir+'/Map.levelbox.json',JSON.stringify(m))
writeFileSync(dir+'/Map.levelbox.ue.json',JSON.stringify(packet))
writeFileSync(dir+'/Preview.png',preview(m,packet))
writeFileSync(dir+'/Summary.json',JSON.stringify(counts))
