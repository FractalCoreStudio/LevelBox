import {writeFileSync,existsSync} from 'node:fs'
import {generate,initial,height,clamp,rand,addTree,nearObject,nearRoad,noise,type Route,type Item} from '../src/model'
import {initKnots,identify,arrange} from '../src/planning'
import {amenity,syncHubs} from '../src/hubs'
import {createHarbor,harbor} from '../src/harbor'
import {readProject} from '../src/files'
import {build} from '../src/geometry'
import {unrealScene} from '../src/unreal'
const rng=rand(713)
Math.random=rng
const m=generate({...initial,land:'coast',water:0,town:false,density:0,seed:713},'Nordhafen')
m.hour=16
m.heights=m.heights.map((_,i)=>{
  const x=i%181*1000/180-500,z=Math.floor(i/181)*1000/180-500
  const shore=241+Math.sin(z/88)*21+Math.sin(z/35)*6
  const hills=clamp((-z-140)/300)+clamp((z-260)/240)
  return +Math.min(7+hills*(33+noise(x,z,107,33)*24),Math.max(-24,(shore-x)*.24)).toFixed(3)
})
function route(kind:Route['kind'],id:string,coords:number[][],w:number){
  const r:Route={kind,id,w,points:coords.map(([x,z])=>({x,z}))}
  if(kind==='rail')Object.assign(r,{tracks:1,cars:3,limit:65})
  if(kind==='road')Object.assign(r,{lanes:2,left:'foot',right:'foot',lamps:true})
  initKnots(r,r.points,true)
  m.routes.push(r)
}
route('rail','hafenbahn',[[-470,-130],[-240,-30],[-110,-30],[105,-30],[204,-86]],5.5)
route('rail','nordbahn',[[-450,-230],[-260,-96],[-145,-96],[100,-96],[193,-185]],5.5)
route('road','allee',[[-470,56],[198,56]],16)
route('road','markt',[[-387,204],[196,204]],16)
route('road','west',[[-282,56],[-282,269]],16)
route('road','ost',[[124,56],[124,204]],16)
route('foot','kaiweg',[[198,56],[216,81],[218,130],[196,204]],4)
const hall:Item={kind:'station',id:'nordhafen',label:'Nordhafen Hbf',x:-40,z:-18,attached:'hafenbahn',lines:['nordbahn'],extra:2,w:78,d:15,h:8,dwell:8,style:.3,angle:Math.PI}
m.objects.push(hall)
const error=syncHubs(m)
if(error)throw Error(error)
for(const part of ['walk','parking','bus'] as const)if(!amenity(m,hall,part))throw Error(part)
const parts=harbor(m,{x:239,z:90},{x:360,z:90},{berths:5,breakwater:true,pierLength:120})
if(parts.length<6)throw Error('shore')
createHarbor(m,parts)
for(const [x,z] of [[-210,85],[-147,85],[8,84],[77,85],[-196,175],[-125,175],[18,175],[79,175],[-236,235],[-92,235],[57,235]]){
  m.objects.push({kind:x===8?'shop':'house',w:18,d:16,h:9+8*rng(),style:rng(),x,z,angle:z===85||z===84||z===235?Math.PI:0,architecture:'brick'})
}
for(let i=0;i<4;i++)m.objects.push({kind:i===3?'meadow':'field',crop:i===0?'lavender':i===1?'grain':'greens',
  x:-382+i*152,z:332,w:136,d:80,h:1,angle:0,style:rng(),cover:65})
for(let i=0;i<800;i++){
  const p={x:rng()*940-480,z:rng()*940-480}
  if(height(m,p.x,p.z)>5 && (p.z<-170 || p.z>390 || (p.x<-315 && p.z>97 && p.z<190)) && !nearRoad(m,p,12)&&!nearObject(m,p,7))addTree(m,p,rng)
}
identify(m)
if(arrange(m)<0)throw Error('arrange')
const file=JSON.stringify(m)
const fresh=readProject(file)
const packet=unrealScene(fresh,build(fresh))
if(packet.Routes.filter(r=>r.Stations?.length).length!==4||!packet.Surfaces.some(s=>s.Layer==='harbor'))throw Error('export')
writeFileSync((existsSync('Unreal/UE59')?'Unreal/UE59/LevelBox':'..')+'/Examples/Nordhafen.levelbox.json',file)
console.log(fresh.name,fresh.routes.length,'routes',parts.length,'harbor parts',fresh.objects.length,'objects')
