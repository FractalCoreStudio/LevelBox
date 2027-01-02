import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readProject } from '../src/files'
import { applyLandscape, makeShape } from '../src/landscape'
import { N, STEP, type Plot, type Project, boundsOf, clamp, generate, height, initial, plotsOf } from '../src/model'
import { generateTile, tileSampler } from '../src/tiles'

const settings={landscape:'flat',biome:'temperate',seed:46397,relief:0,water:35,trees:false} as const
const blank=()=>generate({...initial,land:'flat',seed:71,town:false,density:0})

function reshape(map:Project,surface:(x:number,z:number)=>number){
  const {min,north,nx}=boundsOf(map)
  map.heights=map.heights.map((_,i)=>surface(min+(i%(nx+1))*STEP,north+Math.floor(i/(nx+1))*STEP))
}

function verifyRetained(previous:Project,extended:Project,except?:Plot){
  const a=boundsOf(previous),b=boundsOf(extended)
  for(const [x,z] of plotsOf(previous)){
    if(x===except?.[0]&&z===except[1])continue
    const ia=Math.round((x*1000-500-a.min)/STEP),ja=Math.round((z*1000-500-a.north)/STEP)
    const ib=Math.round((x*1000-500-b.min)/STEP),jb=Math.round((z*1000-500-b.north)/STEP)
    for(let j=0;j<=N;j++){
      const old=(ja+j)*(a.nx+1)+ia,now=(jb+j)*(b.nx+1)+ib
      assert.deepEqual(extended.heights.slice(now,now+N+1),previous.heights.slice(old,old+N+1))
      if(previous.ground)assert.deepEqual(extended.ground?.slice(now,now+N+1),previous.ground.slice(old,old+N+1))
    }
  }
}

const slope=blank()
reshape(slope,(x,z)=>clamp(70+(x-500)*.78+.04*z,-36,360))
const previousSlope=structuredClone(slope)
const preview=tileSampler(slope,[1,0],settings)
generateTile(slope,[1,0],settings)
verifyRetained(previousSlope,slope)
const shortSlope=(height(slope,500+STEP,0)-height(slope,500,0))/STEP
assert(Math.abs(shortSlope-.78)<.04, `rise across seam: ${shortSlope}`)
assert(height(slope,550,0)>98,`steep bank continues past the old boundary: ${height(slope,550,0)}`)
assert(height(slope,1000,0)===12,'new terrain returns to its selected landscape')
for(const z of [-200,0,200])for(const x of [500,520,560,610,680,790,900,1000])
  assert(Math.abs(height(slope,x,z)-preview(x-1000,z))<.25,'preview matches the generated raster')

const coast=blank()
reshape(coast,(x,z)=>clamp((z-30-(x-500)*.42)*.125,-26,45))
generateTile(coast,[1,0],settings)
assert(height(coast,720,-220)<0,`existing water opens into the new tile: ${height(coast,720,-220)}`)
assert(height(coast,650,210)>10,'land continues beside the water')
const shoreline=[height(coast,610,42),height(coast,610,88)]
assert(shoreline[0]<0&&shoreline[1]>0,`shoreline keeps its direction across the tile seam: ${shoreline}`)

const valley=blank()
reshape(valley,(x,z)=>20+Math.min(Math.abs(z-(x-500)*.37)*.42,100))
generateTile(valley,[1,0],settings)
assert(height(valley,630,42)+25<height(valley,630,-160))
assert(height(valley,630,42)+25<height(valley,630,190))

// The default coast used to project a single sandbar over 150 m into
// the water, with a 21 m height jump between two adjacent raster rows.
const inlet=generate(initial)
const shoreOptions={seed:458543,trees:false}
const inletPreview=tileSampler(inlet,[1,0],shoreOptions)
generateTile(inlet,[1,0],shoreOptions)
for(let i=20;i<=41;i++)for(let j=36;j<=44;j++){
  const x=500+i*STEP,z=j*STEP
  const y=height(inlet,x,z)
  assert(y<0,'open water stays connected across the bay')
  assert(Math.abs(y-height(inlet,x,z+STEP))<6,'no needle along a single coast sample')
  assert(Math.abs(y-inletPreview(x-1000,z))<.01,'inlet preview agrees with the generated raster')
}

const ridge=blank()
ridge.shapes=[makeShape('ridge',[{x:424,z:-96,peak:90},{x:418,z:0,peak:103},{x:426,z:110,peak:96}],781,140)]
applyLandscape(ridge)
const existingRidge=structuredClone(ridge)
generateTile(ridge,[1,0],settings)
verifyRetained(existingRidge,ridge)
assert(height(ridge,500+STEP,0)<height(ridge,500,0),'editable ridge continues downhill')
assert(height(ridge,520,0)>height(ridge,590,0),'ridge settles into the generated tile')
assert(ridge.shapes.length===1 && ridge.landDelta?.length,'source ridge remains editable')

const corner=blank()
generateTile(corner,[1,0],settings)
generateTile(corner,[0,1],settings)
reshape(corner,(x,z)=>80+.11*(x-500)+.09*(z-500))
const retainedCorner=structuredClone(corner)
generateTile(corner,[1,1],settings)
verifyRetained(retainedCorner,corner)
assert.equal(height(corner,500,500),80)
const center=height(corner,500+STEP,500+STEP)
assert(Math.abs(center-80-.2*STEP)<.2,'two neighboring slopes meet without a spike')

const diagonal=blank()
diagonal.tiles={left:0,right:2,top:1,bottom:1,plots:[[0,0],[0,-1],[1,-1],[2,-1],[2,0],[2,1]]}
const {nx,nz}=boundsOf(diagonal)
diagonal.heights=Array((nx+1)*(nz+1)).fill(26)
reshape(diagonal,(x,z)=>x<=500&&z<=500?clamp(77+.13*(x-500)+.1*(z-500),-36,360):26)
const retainedDiagonal=structuredClone(diagonal)
generateTile(diagonal,[1,1],settings)
verifyRetained(retainedDiagonal,diagonal)
assert.equal(height(diagonal,500,500),77)
assert(height(diagonal,500+STEP,500+STEP)>75,'diagonal contact does not leave a one-vertex pyramid')
assert(height(diagonal,550,550)>65,'the corner blends radially into the tile')

const lindenhafen=readProject(readFileSync('Unreal/UE59/LevelBox/Examples/Lindenhafen.levelbox.json','utf8'))
const original=structuredClone(lindenhafen)
generateTile(lindenhafen,[0,1],{...settings,landscape:'mountains',relief:75})
verifyRetained(original,lindenhafen)
const slopeErrors=Array.from({length:41},(_,i)=>{
  const x=(i-20)*STEP*4
  const edge=height(lindenhafen,x,500)
  const before=(edge-height(lindenhafen,x,500-STEP))/STEP
  const after=(height(lindenhafen,x,500+STEP)-edge)/STEP
  return Math.abs(before-after)
})
assert(slopeErrors.every(d=>d<.35),`Lindenhafen normal slopes: max ${Math.max(...slopeErrors)}`)
assert(readProject(JSON.stringify(lindenhafen)).tiles?.settings?.['0,1'],'extended reference project is valid')

console.log('Tile transitions: steep terrain, coast, valley, editable layer, two corner layouts and Lindenhafen OK')
