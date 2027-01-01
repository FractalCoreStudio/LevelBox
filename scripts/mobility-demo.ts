import {writeFileSync,readFileSync} from 'node:fs'
import {generate,initial,STEP,N,type Route,type Item,dist,height,rand,roadDistance} from '../src/model'
import {initKnots,identify,footprint} from '../src/planning'
import {syncHubs,amenity} from '../src/hubs'
import {build,stationFloor} from '../src/geometry'
import {readProject} from '../src/files'
import {lines} from '../src/transit'
import assert from 'node:assert/strict'

const m=generate({...initial,land:'flat',town:false,density:0,size:1000,seed:207},'Lindenhafen · Verkehrstest')
const rng=rand(217)
m.heights=m.heights.map((_,i)=>{
  const x=i%(N+1)*STEP-500,z=Math.floor(i/(N+1))*STEP-500
  const shore=182+14*Math.sin(x/54)+8*Math.cos(x/30)
  const hills=Math.max(0,Math.abs(x)-290,-z-200)
  return +Math.max(-15,Math.min(11,(shore-z)*.19)+hills*(.3+.09*Math.sin(x/45)+.12*Math.cos(z/48))).toFixed(2)
})
m.objects=[];m.routes=[]
function line(id:string,kind:Route['kind'],w:number,xz:number[][],extras:Partial<Route>={}){
  const r:Route={id,kind,w,points:[],...extras}
  if(kind==='road')Object.assign(r,{left:'foot',right:'both',lamps:true,lanes:2,limit:40})
  initKnots(r,xz.map(([x,z])=>({x,z})),xz.length>2)
  m.routes.push(r)
  return r
}
line('bahn','rail',11,[[-305,-75],[-236,-54],[198,-54],[298,-21]],{tracks:2,cars:2,limit:50})
line('ufer','road',14,[[-242,32],[265,32]])
line('markt','road',14,[[100,-172],[100,119]],{signals:true,lightFrom:40,lightTo:90})
line('kai','road',14,[[-242,119],[220,119]])
line('ring','road',14,[[-235,32],[-235,119]])
line('west','road',14,[[-236,-156],[100,-156]])
line('weg','foot',3,[[18,45.7],[31,74],[18,108.3]],{railings:'both',stairs:'auto'})
line('rad','bike',4,[[168,132.7],[195,148],[254,145],[290,62],[265,32]])
line('steg','pier',4,[[-61,132.7],[-61,242]])
const station:Item={id:'hbf',kind:'station',label:'Lindenhafen Hbf',w:53,d:14,h:8,x:-78,z:-39,angle:Math.PI,style:.3,attached:'bahn',dwell:8}
m.objects.push(station)
assert.equal(syncHubs(m),'')
assert(station.opposite)
for(const name of ['walk','parking','bus','taxi'] as const)assert(amenity(m,station,name),name)
m.objects.push({id:'store',kind:'konbini',x:182,z:6,angle:0,w:33,h:8,d:21,style:.4,attached:'ufer',label:'Markt'})
m.objects.push({id:'haven',kind:'stop',attached:'kai',label:'Seebrücke',x:-28,z:135.5,w:14,d:5,h:5,angle:Math.PI,style:.5})
m.objects.push({id:'square',kind:'stop',attached:'west',label:'Rathaus',x:-54,z:-172,w:14,d:5,h:5,angle:0,style:.5})
for(const x of [-189,-154,3,44,138,181,218])for(const [z,angle] of [[61,Math.PI],[93,0]]){
  if(x===3||x===44)continue
  m.objects.push({kind:'house',x,z,angle,w:21,d:16,h:9+Math.floor(rng()*6)*3,style:rng()})
}
for(const x of [-197,-158,-109,-56,8,47,218])for(const [z,angle] of [[-126,Math.PI],[-94,0]]){
  if(x>65)continue
  m.objects.push({kind:'shop',x,z,angle,w:22,d:17,h:9+rng()*12,style:rng()})
}
for(let i=0;i<1650;i++){
  const x=rng()*960-480,z=rng()*700-490
  if(height(m,x,z)<7||m.routes.some(r=>roadDistance(r,{x,z})<6)||m.objects.some(o=>footprint(o,{x,z},4)))continue
  if(Math.abs(x)<240&&Math.abs(z)<160&&rng()<.66)continue
  m.objects.push({kind:'tree',x,z,angle:rng()*6.28,style:rng(),w:6,d:6,h:7+rng()*11})
}
identify(m)
const data=JSON.stringify(m)
const saved=readProject(data)
const w=build(saved)
const circuits=lines(saved,w.tracks,w.junctions)
assert(circuits.some(c=>!c.taxi&&c.visits.some(v=>v.stop.name.includes('Hbf'))))
assert(circuits.some(c=>c.taxi))
assert(w.junctions.some(j=>j.kind==='crossing'))
const landings=[...w.stations.values()][0]
assert.equal(landings.length,2)
assert(w.access.doors.get(saved.objects[0])?.link)
const platform=landings[0],x=platform.x-Math.sin(platform.angle)*platform.d*.2,z=platform.z+Math.cos(platform.angle)*platform.d*.2
assert(stationFloor(w.stations,{x,z},platform.floor)!<platform.floor-4)
const html=readFileSync('LevelBox.html','utf8')
const script='<script>window.__lbDemo='+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>'
writeFileSync('LevelBox-Verkehrstest.html',html.replace('<script type="module">',()=>script+'<script type="module">'))
writeFileSync('Lindenhafen.levelbox.json',data)
console.log(circuits.map(c=>[c.taxi?'Taxi':'Bus',...c.visits.map(v=>v.stop.name)]))
