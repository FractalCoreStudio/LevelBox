import assert from 'node:assert/strict'
import {generate,initial,type Route,dist} from '../src/model'
import {roadProfile,analyzeNetwork} from '../src/network'
import {services,railJoins,railLane} from '../src/railway'
import {boreMinimum} from '../src/tunnels'
import {readProject} from '../src/files'
import {build} from '../src/geometry'
import {unrealScene} from '../src/unreal'
const m=generate({...initial,land:'flat',density:0,town:false})
m.heights.fill(12)
for(const n of [1,2,4]){
 const a:Route={id:'a',kind:'rail',w:5.5*n,tracks:n,points:[{x:-300,z:0},{x:-90,z:0}]}
 const b:Route={id:'b',kind:'rail',w:5.5*n,tracks:n,points:[{x:90,z:0},{x:280,z:0}]}
 const bore:Route={id:'t',kind:'tunnel',interior:'rail',tunnelWays:'foot',w:16,boreTracks:n,points:[{x:-90,z:0},{x:90,z:0}]}
 bore.w=boreMinimum(bore)
 m.routes=[a,bore,b]
 readProject(JSON.stringify(m))
 const tracks=new Map(m.routes.map(r=>[r,roadProfile(m,r)]))
 const nodes=analyzeNetwork(tracks,1).junctions
 const joins=railJoins(tracks,nodes)
 const trains=services(m,tracks,nodes)
 assert.equal(trains.length,n)
 for(let i=0;i<n;i++){
   const start=railLane(a,tracks.get(a)!.at(-1)!,i,joins.get(a))
   const portal=railLane(bore,tracks.get(bore)![0],i)
   assert(dist(start,portal)<.001&&Math.abs(start.y-portal.y)<.001)
   let low=Infinity,high=-Infinity
   for(let j=0;j<3200;j++){
     trains[i].tick(.04)
     const p=trains[i].sample()
     low=Math.min(low,p.x);high=Math.max(high,p.x)
   }
   assert(low<-120&&high>120,'trains must traverse both portals')
 }
 if(n===2){
   const packet=unrealScene(m,build(m))
   assert.equal(packet.Routes[1].BoreTracks,2)
 }
 bore.interior='road'
 assert.equal(services(m,tracks,nodes).length,n*2)
}
console.log('Trains cross both rail portals on 1, 2 and 4 tracks. No service through a road bore.')
