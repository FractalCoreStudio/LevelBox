// Level Box | Offline generator entry for the UE editor.
// Bundle from the Web 0.7 repository root with esbuild as documented.
import {generate, initial, height, rand,boundsOf} from './src/model'
import {build} from './src/geometry'
import {unrealScene} from './src/unreal'
import {composeRivers} from './src/rivers'
import {arrange, resample, knots} from './src/planning'
import {readProject} from './src/files'
import {writeFileSync,readFileSync,existsSync} from 'node:fs'
import {deflateSync} from 'node:zlib'

function preview(m, scene) {
  const N=512,{min,count}=boundsOf(m),W=N*count, stride=W*3+1, pixels=Buffer.alloc(stride*N)
  const put=(x,y,r,g,b)=>{
    if(x<0||y<0||x>=W||y>=N)return
    const i=y*stride+1+3*x
    pixels[i]=Math.max(0,Math.min(r,255))
    pixels[i+1]=Math.max(0,Math.min(g,255))
    pixels[i+2]=Math.max(0,Math.min(b,255))
  }
  for(let y=0;y<N;y++)for(let x=0;x<W;x++){
    const a=1000*x/N+min,b=1000*y/N-500
    const h=height(m,a,b)
    const sun=Math.max(-36,Math.min(42,(h-height(m,a-4,b-4))*5))
    const k=Math.min(1,h/90), rock=Math.max(0,Math.min(1,(h-70)/80))
    const contour=Math.floor(h/16)!==Math.floor(height(m,a-1,b-1)/16)?-16:0
    const t=sun+contour
    if(h<=0) put(x,y,30,Math.max(70,132+h*2),Math.max(108,158+h*2))
    else if(h<2.1)put(x,y,200,192,145)
    else put(x,y,98+60*k+45*rock+t,138+9*k+48*rock+t,95+25*k+65*rock+t)
  }
  const toPx=c=>Math.round((c/m.settings.size/100+0.5)*(N-1))
  const toX=c=>Math.round((c/m.settings.size/100-min/1000)*N)
  const dot=(x,y,r,c)=>{for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++) put(x+i,y+j,...c)}
  for(const s of scene.Sockets)if(s.SocketName==='Base'){
    const tree=s.Slot==='tree'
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
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([uint(W),uint(N),Buffer.from([8,2,0,0,0])])),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))])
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
    route.knots=points.map(({x,z},i)=>{
      if(!Number.isFinite(x)||!Number.isFinite(z)||x<boundsOf(m).min-.01||x>boundsOf(m).max+.01||Math.abs(z)>500.01)throw Error('Kontrollpunkt außerhalb der Karte')
      if(i && Math.hypot(x-points[i-1].x,z-points[i-1].z)<0.02)throw Error('Doppelte Kontrollpunkte')
      const a=original[Math.round(i*(original.length-1)/(points.length-1))]
      return {x,z,...(route.kind==='river'?{width:a.width??route.w}:{})}
    })
    route.smooth=true
    resample(route)
  }
  composeRivers(m)
  if(arrange(m,old)<0)throw Error('Kein freier Bauplatz nach Spline-Änderung')
  readProject(JSON.stringify(m))
}
if(process.argv.includes('--preview')) {
 const cm=m.settings.size/10
 const routes=m.routes.map(r=>({Kind:r.kind,Points:r.points.map(p=>({X:p.x*cm,Y:p.z*cm}))}))
 const sockets=m.objects.map(o=>({Slot:o.kind,SocketName:'Base',Position:{X:o.x*cm,Y:o.z*cm}}))
 writeFileSync(dir+'/Map.levelbox.json',JSON.stringify(m))
 writeFileSync(dir+'/Preview.png',preview(m,{Routes:routes,Sockets:sockets}))
 const trees=m.objects.filter(o=>o.kind==='tree').length
 writeFileSync(dir+'/Summary.json',JSON.stringify({trees,buildings:m.objects.length-trees,routes:routes.length}))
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
 if(!o || Math.abs(o.offset??0)>.001)continue
 if(o.kind==='lamp'){s.Size.X=.38*unit;s.Size.Y=o.h*.225*unit;continue}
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
const counts={tiles:boundsOf(m).count,lights:packet.Lights.length,trees:0,buildings:0,routes:m.routes.length,triangles:0}
for(const s of packet.Sockets) {
  if(s.SocketName==='WalkConnection')s.Size={X:0,Y:0,Z:0}
  if(s.SocketName==='Base')counts[s.Slot==='tree'?'trees':'buildings']++
}
for(const layer of packet.Surfaces)counts.triangles+=Buffer.from(layer.Buffer,'base64').length/48
writeFileSync(dir+'/Map.levelbox.json',JSON.stringify(m))
writeFileSync(dir+'/Map.levelbox.ue.json',JSON.stringify(packet))
writeFileSync(dir+'/Preview.png',preview(m,packet))
writeFileSync(dir+'/Summary.json',JSON.stringify(counts))
