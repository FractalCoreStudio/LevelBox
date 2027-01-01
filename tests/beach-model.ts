import assert from 'node:assert/strict'
import {generate,initial,height,boundsOf,STEP} from '../src/model'
import {unrealScene} from '../src/unreal'
import {build} from '../src/geometry'
import {applyLandscape} from '../src/landscape'
import {readProject} from '../src/files'
import {shoreline,drawBeach,paintBeach} from '../src/beach'
import {resample,split} from '../src/planning'
for(const size of [500,1000,2000,4000]){
 const m=generate({...initial,land:'flat',water:0,town:false,density:0,size})
 const {nx,north}=boundsOf(m),s=size/1000
 m.ground=undefined;m.routes=[];m.objects=[];m.shapes=[]
 m.heights=m.heights.map((_,k)=>Math.max(-25,Math.min(20,(north+Math.floor(k/(nx+1))*STEP)*.68)))
 const raw=m.heights.slice()
 if(size===1000){
   const palm={id:'p1',kind:'tree' as const,palm:true,angle:.4,x:72,z:26,h:12,w:7,d:7,style:.42}
   m.objects=[palm,{...palm,id:'p2',x:-100,angle:-.9}]
   const scene=unrealScene(m,build(m))
   assert.equal(scene.Sockets.filter(o=>o.Slot==='palm').length,2)
   for(const o of m.objects){
     const layer=scene.Surfaces.find(a=>a.Layer==='palm'&&'OwnerId' in a&&a.OwnerId===o.id)
     assert(layer)
     const raw=Buffer.from(layer.Buffer,'base64')
     assert(raw.length>48*100&&raw.length%48===0)
     for(let i=0;i<raw.length;i+=16){
       assert(Math.abs(raw.readFloatLE(i)/100-o.x)<o.w)
       assert(Math.abs(raw.readFloatLE(i+4)/100-o.z)<o.d)
     }
   }
   m.objects=[]
 }
 const a=shoreline(m,{x:-120,z:8})!,b=shoreline(m,{x:120,z:-10})!
 assert(Math.abs(a.z)<1e-4&&!shoreline(m,{x:0,z:100}))
 const profile={width:42/s,shelf:40/s,drop:3/s}
 const r=drawBeach([a,b],profile)
 r.knots![1].width=60/s;split(r,0);resample(r)
 assert(Math.abs(r.knots![1].width!-51/s)<.01)
 m.shapes=[r];applyLandscape(m)
 assert(height(m,0,STEP)<STEP*.6&&height(m,0,-STEP)>-STEP*.5)
 const loaded=readProject(JSON.stringify(m))
 assert.equal(loaded.shapes![0].knots![1].shelf,40/s)
 const h=height(m,0,-STEP)
 m.shapes[0].knots![1].drop=9/s;applyLandscape(m)
 assert(height(m,0,-STEP)<h)
 m.shapes=[];applyLandscape(m)
 assert(m.heights.every((v,k)=>Math.abs(v-raw[k])<.00001))
 const dab=paintBeach(m,[a],profile,32)
 assert(dab&&dab.points.length>1)
}
console.log('Strand · Küstenfang, Pinsel, Profil, Tiefe, Teilen, Laden, Rückbau für 500–4000 m OK')
