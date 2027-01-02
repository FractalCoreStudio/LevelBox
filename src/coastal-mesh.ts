import { beachBand, beachProfile, beachReach, beachSample, mixBeach } from './beach'
import { applyLandscape } from './landscape'
import { boundsOf, clamp, lerp, N, nearRoad, onMap, plotsOf, STEP, surfacePatches, triangleHeight,
  type Project, type Route, type Sample } from './model'
import { footprint, isBuilding } from './planning'

type Segment = { route: Route; a: Sample; b: Sample; dx: number; dz: number; length2: number; reach: number }
type AddVertex = (a:number,b:number,c:number,u:number,v:number,x:number,z:number,y:number,sand:number)=>number
type Face = (a:number,b:number,c:number)=>void

function coastCells(m:Project, beaches:Route[]){
  const {min,north,nx,nz}=boundsOf(m)
  const cells=new Set<number>(),segments:Segment[]=[]
  const band=1.95*STEP
  let resolution=2
  for(const route of beaches)for(let k=1;k<route.points.length;k++){
    const a=route.points[k-1],b=route.points[k],dx=b.x-a.x,dz=b.z-a.z
    const length2=dx*dx+dz*dz
    if(length2<1e-12)continue
    const left=beachProfile(a),right=beachProfile(b)
    const span=Math.min(left.width,right.width,left.shelf,right.shelf)
    resolution=Math.max(resolution,Math.min(16,Math.ceil(STEP*2.1/span)))
    segments.push({route,a,b,dx,dz,length2,reach:beachReach(a,b)})
    beachBand(a,b,band,min+STEP*.5,north+STEP*.5,STEP,nx-1,nz-1,(i,j)=>{
      const index=j*(nx+1)+i
      if(cells.has(index))return
      const x=min+(i+.5)*STEP,z=north+(j+.5)*STEP
      const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/length2)
      if((x-a.x-t*dx)**2+(z-a.z-t*dz)**2<=band*band&&onMap(m,x,z))cells.add(index)
    })
  }
  return {cells,segments,resolution}
}

// Recreate the surface immediately before beach operations. Applying the same
// profile to a coarse, already flattened surface would move the coastline and
// count the falloff twice. Ridge and pond strokes share landDelta with beaches.
function unshapedShore(m:Project){
  const original=(m.ground??m.heights).slice()
  for(const [i,d] of m.landDelta??[])original[i]=clamp(original[i]-d,-36,390)
  const shapes=(m.shapes??[]).filter(r=>r.shape==='ridge'||r.shape==='pond').map(r=>({...r}))
  if(!shapes.length)return {original,heights:original}
  const heights=original.slice()
  const copy={...m,heights,ground:undefined,shapes,landDelta:undefined}
  applyLandscape(copy)
  return {original,heights}
}

function profileAt(segments:Segment[],x:number,z:number,ground:number,shaped:number,unit:number){
  let y=shaped,sand=0,nearest=Infinity,route:Route|undefined,base=shaped
  for(const {a,b,dx,dz,length2,route:r} of segments){
    if(r!==route){route=r;nearest=Infinity;base=y}
    const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/length2)
    const distance=Math.hypot(x-a.x-t*dx,z-a.z-t*dz)
    if(distance>=nearest)continue
    const {mix,target}=beachSample(mixBeach(a,b,t),distance,ground,unit)
    if(!mix)continue
    nearest=distance
    y=lerp(base,target,mix)
    sand=Math.max(sand,mix)
  }
  return {y:clamp(y,-36,390),sand}
}

function coarseSurfaceTriangles(m:Project,stride:number){
  let triangles=0
  const wet=(i:number)=>Number(m.heights[i]<0)
  const waterFaces=(corners:number)=>corners===2?2:Number(corners>0)
  for(const [x,z] of plotsOf(m)){
    const start=((z+(m.tiles?.top??0))*stride+x+(m.tiles?.left??0))*N
    triangles+=2*N*N+2
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){
      const a=start+j*stride+i,b=a+1,c=a+stride,d=c+1
      const middle=wet(b)+wet(c)
      triangles+=waterFaces(middle+wet(a))+waterFaces(middle+wet(d))
    }
    for(const [dx,dz] of [[-1,0],[1,0],[0,-1],[0,1]])
      if(!onMap(m,(x+dx)*1000,(z+dz)*1000))triangles+=10*N
  }
  return triangles
}

// Return a replacement for the two triangles of a regular grid cell. Only
// neighbouring cells share extra vertices. Transition fans split the original
// diagonal at its midpoint, so coarse terrain stays exactly planar per triangle.
export function coastalMesh(survey:Project,graded:Project,add:AddVertex,face:Face){
  const beaches=survey.shapes?.filter(r=>r.shape==='beach')
  if(!beaches?.length)return
  const {min,north,nx,nz,count}=boundsOf(survey),stride=nx+1,unit=survey.settings.size/1000
  const {cells,segments,resolution}=coastCells(survey,beaches)
  const occupied=survey.objects.filter(isBuilding)
  const ground=survey.ground??survey.heights
  for(const a of cells){
    const p={x:min+(a%stride+.5)*STEP,z:north+(Math.floor(a/stride)+.5)*STEP}
    // Never re-grade earthworks, riverbeds or a protected footprint.
    const pad=STEP*Math.SQRT1_2+2
    if([a,a+1,a+stride,a+stride+1].some(i=>graded.heights[i]!==ground[i])||
        nearRoad(survey,p,pad)||occupied.some(o=>footprint(o,p,pad)))cells.delete(a)
  }
  if(!cells.size)return
  const occupiedCell=(i:number,j:number)=>i>=0&&i<nx&&j>=0&&j<nz&&
    onMap(survey,min+(i+.5)*STEP,north+(j+.5)*STEP)
  // Bound additional triangles for long coasts and the UE importer. Reduce
  // sampling uniformly instead of truncating a beach halfway through a tile.
  const budget=count<=4?36000:clamp(4*cells.size,12000,36000)
  let n=Math.min(resolution,Math.floor(Math.sqrt(budget/cells.size)))
  if(count>=4&&n>=2){
    let transitions=0,walls=0
    for(const a of cells){
      const i=a%stride,j=Math.floor(a/stride)
      for(const [di,dj] of [[-1,0],[1,0],[0,-1],[0,1]]){
        if(cells.has(a+di+dj*stride))continue
        if(occupiedCell(i+di,j+dj))transitions++
        else walls++
      }
    }
    // Reserve room below UE's aggregate limit for other layers. Each new top
    // face can emit up to two clipped water faces, and wall bands can also grow.
    const room=965000-coarseSurfaceTriangles(graded,stride)
    while(n>=2&&cells.size*(6*n*n-2)+transitions*(3*n+7)+walls*(10*n-8)>room)n--
  }
  if(n<2)return
  // Wide profiles can reach a refined cell without their spline coming near it.
  // Index the complete influence in blocks containing at least one refined cell.
  const block=4,step=STEP*block,cols=Math.ceil(nx/block),rowsOfBlocks=Math.ceil(nz/block)
  const blockKey=(i:number,j:number)=>Math.floor(j/block)*cols+Math.floor(i/block)
  const profiles=new Map<number,Segment[]>()
  for(const a of cells)profiles.set(blockKey(a%stride,Math.floor(a/stride)),[])
  for(const segment of segments){
    const {a,b,reach}=segment, pad=reach+step*.5
    beachBand(a,b,pad,min+step*.5,north+step*.5,step,cols-1,rowsOfBlocks-1,
      (i,j)=>profiles.get(j*cols+i)?.push(segment))
  }
  const {original,heights:source}=unshapedShore(survey),samples=new Map<number,Float64Array>()
  const rows=new Map<number,number[]>(),shared=new Map<number,number>()
  const heights=new Map<number,number>()
  surfacePatches.set(graded,samples)
  function vertex(a:number,i:number,j:number,segments:Segment[]){
    const u=i/n,v=j/n,c=a+stride
    if((!i||i===n)&&(!j||j===n))return a+(i===n?1:0)+(j===n?stride:0)
    const ix=a%stride,iz=Math.floor(a/stride)
    const key=(iz*n+j)*(nx*n+1)+ix*n+i
    const cached=shared.get(key)
    if(cached!==undefined)return cached
    const x=min+(ix+u)*STEP,z=north+(iz+v)*STEP
    // Keep an edge planar only when an existing coarse cell shares it. The
    // exposed wall uses these same vertices, so it can follow the fine profile.
    const edge=!i&&!cells.has(a-1)&&occupiedCell(ix-1,iz)||i===n&&!cells.has(a+1)&&occupiedCell(ix+1,iz)||
      !j&&!cells.has(a-stride)&&occupiedCell(ix,iz-1)||j===n&&!cells.has(a+stride)&&occupiedCell(ix,iz+1)
    const {y,sand}=edge?{y:triangleHeight(graded.heights,a,stride,u,v),sand:0}:
      profileAt(segments,x,z,triangleHeight(original,a,stride,u,v),triangleHeight(source,a,stride,u,v),unit)
    const id=u+v<=1?add(a,a+1,c,u,v,x,z,y,sand):add(c+1,c,a+1,1-u,1-v,x,z,y,sand)
    shared.set(key,id)
    heights.set(id,y)
    return id
  }
  for(const a of cells){
    const ix=a%stride,iz=Math.floor(a/stride),x=min+(ix+.5)*STEP,z=north+(iz+.5)*STEP
    const segments=profiles.get(blockKey(ix,iz))!.filter(({a,dx,dz,length2,reach})=>{
      const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/length2)
      return (x-a.x-t*dx)**2+(z-a.z-t*dz)**2<=(reach+STEP*Math.SQRT1_2)**2
    })
    const row:number[]=[],grid=new Float64Array((n+1)**2)
    for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
      const id=vertex(a,i,j,segments)
      grid[row.length]=heights.get(id)??graded.heights[id]
      row.push(id)
    }
    rows.set(a,row)
    samples.set(a,grid)
  }
  // Store the four oriented perimeter chains once. They also subdivide the
  // exposed walls at tile edges and at holes in sparse worlds.
  const edges=new Map<number,number[]>()
  const edgeKey=(a:number,b:number)=>Math.min(a,b)*2+(Math.abs(b-a)===1?1:0)
  for(const [a,row] of rows){
    const c=a+stride,s=n+1
    for(const [l,r,offset,step] of [[a,a+1,0,1],[a,c,0,s],[a+1,c+1,n,s],[c,c+1,n*s,1]]){
      const key=edgeKey(l,r)
      if(!edges.has(key))edges.set(key,Array.from({length:s},(_,k)=>row[offset+k*step]))
    }
  }
  function along(a:number,b:number,emit:(i:number,j:number)=>void){
    const row=edges.get(edgeKey(a,b))
    if(!row)return emit(a,b)
    for(let k=1;k<=n;k++)a<b?emit(row[k-1],row[k]):emit(row[n+1-k],row[n-k])
  }
  function draw(a:number){
    const row=rows.get(a),b=a+1,c=a+stride,d=c+1
    if(row){
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        const k=j*(n+1)+i,l=k+n+1
        face(row[k],row[l],row[k+1]);face(row[l],row[l+1],row[k+1])
      }
    }else if(cells.has(a-1)||cells.has(a+1)||cells.has(a-stride)||cells.has(a+stride)){
      const center=add(a,b,c,.5,.5,min+(a%stride+.5)*STEP,north+(Math.floor(a/stride)+.5)*STEP,
        (graded.heights[b]+graded.heights[c])*.5,0)
      const emit=(i:number,j:number)=>face(center,i,j)
      along(a,c,emit);along(c,d,emit);along(d,b,emit);along(b,a,emit)
    }else{face(a,c,b);face(c,d,b)}
  }
  return {draw,along}
}
