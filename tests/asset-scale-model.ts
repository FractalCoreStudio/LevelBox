import * as T from 'three'
import { assetDefaults } from '../src/metrics'
import { generate, initial, type Route } from '../src/model'
import { readProject } from '../src/files'
import { build, railcar } from '../src/geometry'
import { services, laneOffset, railDimensions } from '../src/railway'
import { person } from '../src/people'
import { Figures } from '../src/figure'
import { unrealScene } from '../src/unreal'
import { DrivingSurface, RoadVehicle } from '../src/driving'
import type { View } from '../src/view'

function assert(ok:unknown,what:string):asserts ok{
  if(!ok)throw new Error(what)
}
function near(actual:number,expected:number,what:string,tolerance=.001){
  assert(Math.abs(actual-expected)<tolerance,what+' expected '+expected+', got '+actual)
}
function metres(object:T.Object3D,scale:number){
  return new T.Box3().setFromObject(object).getSize(new T.Vector3()).multiplyScalar(scale)
}
assert(!assetDefaults(0,'house'),'zero-sized map')
assert(!assetDefaults(1000,'unsupported'),'unknown asset')
let carSize:T.Vector3|undefined
for(const size of [500,1000,2000,4000]){
  const scale=size/1000
  const map=generate({...initial,land:'flat',size,town:false,density:0})
  map.heights.fill(10)
  const line:Route={id:'line',kind:'rail',w:5.5/scale,tracks:1,cars:3,limit:72,
    points:[{x:-400,z:0},{x:400,z:0}]}
  const road:Route={id:'road',kind:'road',w:7/scale,lanes:2,
    points:[{x:-300,z:100},{x:300,z:100}]}
  map.routes=[line,road]
  const assets={house:[12,10,8],bench:[1.8,.62,.9],lamp:[.6,.6,6],shop:[20,15,7]} as const
  map.objects=(Object.keys(assets) as (keyof typeof assets)[]).map((kind,i)=>({
    ...assetDefaults(size,kind)!,kind,id:kind,x:i*50-75,z:140,angle:0,style:0
  }))
  map.people=[person(map,map.objects[0])]
  const m=readProject(JSON.stringify(map))
  const world=build(m), scene=unrealScene(m,world)
  for(const [id,dims] of Object.entries(assets)){
    const obj=scene.Sockets.find(s=>s.ObjectId===id && s.SocketName==='Base')!
    assert(obj,id+' base socket missing')
    for(const [i,v] of [obj.Size.X,obj.Size.Y,obj.Size.Z].entries())near(v,dims[i]*100,id+' cm')
  }
  near(scene.Routes.find(r=>r.RouteId==='road')!.Width,700,'two-lane road cm')
  near(scene.Routes.find(r=>r.RouteId==='line')!.Width,550,'ballast cm')
  near(scene.Characters[0].HeightCm,175,'character cm')
  const body=new T.Group(),figures=new Figures(body)
  figures.begin()
  figures.add({x:0,y:0,z:0},scene.Characters[0].HeightCm/(100*scale),0,0,false,0x3377dd)
  figures.finish()
  near(metres(body,scale).y,1.75,'standing character')
  const view={project:m,world,held:new Set<string>(),eye:new T.PerspectiveCamera(),scene:new T.Scene()} as View
  const surface=new DrivingSurface(view)
  const driver=new RoadVehicle(surface,false,surface.sample(0,100,10)!,-Math.PI/2)
  driver.mount(view)
  const car=metres(view.scene,scale)
  driver.dispose()
  carSize??=car
  near(car.distanceTo(carSize),0,'car across map sizes')
  assert(Math.max(car.x,car.z)>3.5 && Math.max(car.x,car.z)<5.5,'car length')
  assert(Math.min(car.x,car.z)>1.5 && Math.min(car.x,car.z)<2.4,'car width')

  const train=services(m,world.tracks,world.junctions)[0]
  assert(train.count===3,'expected three carriages')
  near(train.pitch*scale,16,'carriage pitch')
  const coach=railcar(true,true,0xe3472f,train.wheelOffset)
  coach.scale.set(train.pitch/16,train.height/4.62,train.width/4.5)
  const bounds=metres(coach,scale)
  near(bounds.z,2.96,'carriage width',.02)
  near(bounds.y,3.9,'carriage height')
  near(bounds.x,15.48,'carriage length')
  near(train.wheelOffset*coach.scale.z*scale,.7525,'wheel centre')
  // Read actual UE vertices in centimetres, independent of the rail profile function.
  const rail=scene.Surfaces.find(s=>s.Layer==='rail')!
  const buffer=new DataView(Uint8Array.from(atob(rail.Buffer),c=>c.charCodeAt(0)).buffer)
  const deck=world.tracks.get(m.routes[0])![0].y*scale
  const railEdges=new Set<number>(), tieEdges=new Set<number>()
  for(let i=0;i<buffer.byteLength;i+=16){
    const x=buffer.getFloat32(i,true)/100,z=buffer.getFloat32(i+4,true)/100,y=buffer.getFloat32(i+8,true)/100-deck
    if(Math.abs(x)>100)continue
    if(Math.abs(y-.23)<.0001)railEdges.add(z)
    if(Math.abs(y-.034)<.0001 && Math.abs(z-1.3)<.0001)tieEdges.add(x)
  }
  const edges=[...railEdges].sort((a,b)=>a-b), ties=[...tieEdges].sort((a,b)=>a-b)
  assert(edges.length===4,'two rail heads with four edges')
  near(edges[2]-edges[1],1.435,'inner gauge')
  near(edges[1]-edges[0],.07,'rail head')
  near(ties[2]-ties[0],.62,'sleeper spacing')
  near(train.sample().railTop*scale,.23,'wheels contact rail')
  const origin=train.sample().x
  for(let i=0;i<600;i++)train.tick(1/60)
  near(train.speed,11.2,'speed m/s')
  near((train.sample().x-origin)*scale,56.09333,'distance after 10 s')

  for(const tracks of [1,2,3,4]){
    const r={...line,tracks,w:tracks*5.5}
    for(let i=0;i<tracks;i++)near(laneOffset(r,i),5.5*(i+.5-tracks/2),'existing track centre')
    for(const route of [r,{...r,kind:'tunnel',interior:'rail',boreTracks:tracks,w:5.5*tracks+2} as Route]){
      const {offset,head}=railDimensions(route,scale)
      near((2*offset-head)*scale,1.435,'surface and bore gauge')
    }
  }
  console.log(size+' m map · assets, person, road, car, rails, rolling stock and UE scale OK')
}
