import assert from 'node:assert/strict'
import { N, boundsOf, generate, initial, plotsOf, tileLandscapes } from '../src/model'
import { generateTile, newTileSeed, paintLots, tileOptions, tileTerrain } from '../src/tiles'
import { readProject } from '../src/files'

const m=generate({...initial,land:'flat',town:false,density:0,seed:77})
const base=m.heights.slice()
generateTile(m,[1,0],{land:'mountains',relief:30,seed:912,trees:false,roads:true,houses:true})
assert(plotsOf(m).some(([x,z])=>x===1&&z===0))
assert.equal(m.tiles?.settings?.['1,0']?.seed,912)
assert(m.routes.some(r=>r.id==='tile1x0road'))
assert(m.objects.some(o=>o.source==='tile1x0road'))
assert.deepEqual(m.heights.slice(0,181),base.slice(0,181))
const kept=m.objects.filter(o=>o.source==='tile1x0road').length
generateTile(m,[1,0],{trees:false,roads:true,houses:true})
assert.equal(m.objects.filter(o=>o.source==='tile1x0road').length,kept)
assert.equal(m.routes.filter(r=>r.id==='tile1x0road').length,1)
assert.equal(readProject(JSON.stringify(m)).tiles?.settings?.['1,0']?.land,'mountains')

const blank=()=>generate({...initial,land:'flat',town:false,density:0,seed:77})
const terrain=blank()
const origin=terrain.heights.slice()
generateTile(terrain,[-1,0],{landscape:'coast',biome:'tropical',seed:2614,trees:false})
let stride=boundsOf(terrain).nx+1
for(let j=0;j<=N;j++)
  assert.deepEqual(terrain.heights.slice(j*stride+N,(j+1)*stride),origin.slice(j*(N+1),(j+1)*(N+1)))
const coast=terrain.heights.slice()
generateTile(terrain,[-1,0],{seed:2614})
assert.deepEqual(terrain.heights,coast)
generateTile(terrain,[-1,0],{seed:8717})
assert.notEqual(terrain.heights[(N/2)*stride+N/2],coast[(N/2)*stride+N/2])
generateTile(terrain,[0,-1],{landscape:'mountains',biome:'alpine',seed:5381,trees:false})
stride=boundsOf(terrain).nx+1
const neighborSeams=terrain.heights.slice()
generateTile(terrain,[-1,-1],{landscape:'basin',biome:'dry',seed:2081,trees:false})
for(let i=0;i<=N;i++){
  assert.equal(terrain.heights[N*stride+i],neighborSeams[N*stride+i])
  assert.equal(terrain.heights[i*stride+N],neighborSeams[i*stride+N])
}
assert.equal(terrain.heights[N*stride+N],origin[0])
const loaded=readProject(JSON.stringify(terrain))
assert.equal(loaded.tiles?.settings?.['-1,-1']?.landscape,'basin')
assert.equal(loaded.tiles?.settings?.['-1,-1']?.biome,'dry')
assert.throws(()=>readProject(JSON.stringify({...terrain,tiles:{...terrain.tiles,settings:{'-1,-1':{biome:'constructor'}}}})))

const settings={seed:5160,water:35,relief:65}
const samplePoints=Array.from({length:64},(_,i)=>[(i%8)*140-490,Math.floor(i/8)*140-490] as const)
const fingerprints=Object.keys(tileLandscapes).filter(value=>value!=='auto').map(landscape=>{
  const sample=tileTerrain(tileOptions(terrain,[0,0],{...settings,landscape:landscape as keyof typeof tileLandscapes}))
  return samplePoints.map(([x,z])=>Math.round(sample(x,z)))
})
assert.equal(new Set(fingerprints.map(values=>values.toString())).size,fingerprints.length)
const worldBiome=blank()
generateTile(worldBiome,[1,0],{...settings,landscape:'hills',biome:'tropical',density:25})
assert(worldBiome.objects.some(item=>item.zone==='tile1x0tree'&&item.palm))
generateTile(worldBiome,[1,0],{biome:'alpine'})
const forest=worldBiome.objects.filter(item=>item.zone==='tile1x0tree')
assert(forest.length>0&&forest.every(item=>!item.palm&&item.style>=.79))
assert.notEqual(newTileSeed(worldBiome.tiles?.settings?.['1,0']?.seed),worldBiome.tiles?.settings?.['1,0']?.seed)

const painted=generate({...initial,land:'flat',town:false,density:0,seed:88})
painted.heights.fill(12)
painted.routes.push({kind:'road',id:'main',w:12,points:[{x:-300,z:0},{x:300,z:0}]})
const count=paintLots(painted,{x:0,z:30},110,'house',false)
assert(count>0)
assert(painted.objects.every(o=>o.kind==='house'))
const added=paintLots(painted,{x:0,z:30},100,'shop',true)
assert(added>0)
assert.equal(painted.routes.length,2)
console.log('Tile seeds, landscape variation, biome planting, shared boundaries, project compatibility and lots OK')
