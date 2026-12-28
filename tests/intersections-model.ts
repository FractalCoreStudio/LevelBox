import assert from 'node:assert/strict'
import {generate,initial,type Route,dist} from '../src/model'
import {initKnots} from '../src/planning'
import {analyzeNetwork,roadProfile} from '../src/network'
import {beginCrossing,moveCrossing,crossingGrips} from '../src/intersections'
import {readProject} from '../src/files'
for(const tee of [false,true]){
 const m=generate({...initial,land:'flat',town:false,density:0})
 const a:Route={id:'a',kind:'road',points:[],w:10}
 const b:Route={id:'b',kind:'road',points:[],w:11}
 initKnots(a,[{x:-310,z:0},{x:310,z:0}],true)
 initKnots(b,[{x:0,z:tee?0:-350},{x:0,z:320}],true)
 m.routes=[a,b]
 const analyze=()=>{
   const t=new Map(m.routes.map(r=>[r,roadProfile(m,r)]))
   const nodes=analyzeNetwork(t,1).junctions
   return {t,nodes,grips:crossingGrips(nodes,t,a)}
 }
 const original=analyze()
 assert.equal(original.grips.length,tee?4:5)
 const c=beginCrossing(original.grips[0],original.t,original.nodes)
 moveCrossing(c,{x:10,z:7})
 const after=analyze()
 assert.equal(after.nodes.length,1)
 assert(dist(after.nodes[0],{x:10,z:7})<.01)
 const grip=after.grips.find(g=>g.arm===a)!
 const e=beginCrossing(grip,after.t,after.nodes)
 moveCrossing(e,{x:grip.p.x,z:grip.p.z-5})
 assert(dist(analyze().nodes[0],{x:10,z:7})<.01)
 assert.deepEqual(readProject(JSON.stringify(m)).routes,m.routes)
}
console.log('Shared road node and individual arm on T and X junctions OK')
