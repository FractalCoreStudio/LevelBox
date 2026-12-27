// node LevelBox/Tests/studio.cjs [Map.levelbox.json]
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {execFileSync}=require('node:child_process'),assert=require('node:assert/strict')
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'LevelBox-test-'))
const write=(k,data)=>fs.writeFileSync(path.join(folder,k+'.json'),JSON.stringify(data))
const read=k=>JSON.parse(fs.readFileSync(path.join(folder,k+'.json'),'utf8'))
const input=process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2],'utf8')):null
const build=()=>{execFileSync(process.execPath,[path.join(__dirname,'../Generator/levelbox-next.cjs'),folder]);return read('Map.levelbox.ue')}
const cfg=input?.settings||{land:'coast',seed:28471,size:500,relief:65,water:35,density:55,maxSlope:32,town:true,country:'us',styleSet:'japan'}
write('settings',cfg)
if(input)write('source',input)
let packet=build(),m=read('Map.levelbox')
const controls=packet.Routes.reduce((n,r)=>n+r.Controls.length,0)
const points=packet.Routes.reduce((n,r)=>n+r.Points.length,0)
assert(controls<points)
const lots=packet.Sockets.filter(s=>s.FoundationZ!=null)
assert(lots.length&&lots.every(s=>s.Position.Z>s.FoundationZ))
const hs=lots.map(s=>s.Position.Z-s.FoundationZ).sort((a,b)=>a-b)
console.log('Route samples',points,'knots',controls,'foundations',lots.length,'median/max cm',Math.round(hs[Math.floor(hs.length/2)]),Math.round(hs.at(-1)))
const water=packet.Surfaces.find(s=>s.Layer==='water')
const data=Buffer.from(water.Buffer,'base64')
let top=0
for(let i=0;i<data.length;i+=16){
 const x=data.readFloatLE(i),y=data.readFloatLE(i+4),z=data.readFloatLE(i+8)
 const edge=Math.abs(Math.max(Math.abs(x),Math.abs(y))-cfg.size*50)<.05
 if(Math.abs(z-.025*cfg.size/10)<.01)top++
 else assert(edge && z<=0,'Only border faces may extend below sea level')
}
assert(top>0)
write('source',m)
const edits=['river','road'].map(kind=>{
 const r=packet.Routes.find(r=>r.Kind===kind)
 const points=r.Controls.map(p=>({x:p.X/(cfg.size/10),z:p.Y/(cfg.size/10)}))
 points[Math.floor(points.length/2)].x+=1
 return {id:r.RouteId,points}
})
write('edits',edits)
const edited=build()
for(const e of edits){
 const idx=Math.floor(e.points.length/2)
 const r=edited.Routes.find(r=>r.RouteId===e.id)
 assert(Math.abs(r.Controls[idx].X-e.points[idx].x*cfg.size/10)<.01)
}
console.log('River and road edits passed. Water elevation verified for',data.length/48,'triangles')
fs.unlinkSync(path.join(folder,'edits.json'))
fs.unlinkSync(path.join(folder,'source.json'))
for(const land of ['flat','mountains','valley']){
 write('settings',{...cfg,land,town:land!=='flat',density:land==='flat'?0:35,size:land==='flat'?1000:500})
 const p=build()
 assert(p.Surfaces.length>0)
 console.log(land,read('Summary'))
}
for(const f of fs.readdirSync(folder))if(['settings.json','Map.levelbox.ue.json','Map.levelbox.json','Preview.png','Summary.json'].includes(f))fs.unlinkSync(path.join(folder,f))
fs.rmdirSync(folder)
