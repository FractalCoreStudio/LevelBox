import {type Point,type Project,boundsOf,clamp,dist,edgeWidth,lerp,N,STEP,rand} from './model'
import {type Track,type Node3,atDistance} from './network'

// Hull radius, draft, cruise speed and minimum journey are in metres and m/s.
// The turning circle includes the bow and stern in either orientation.
export const vessels={
  small:   {radius:5, draft:.55,speed:6.4,minimum:65, pause:5},
  fishing: {radius:7, draft:1.1,speed:4.1,minimum:95, pause:20},
  ferry:   {radius:13,draft:1.8,speed:8.2,minimum:150,pause:12},
  cargo:   {radius:25,draft:3.8,speed:6.8,minimum:360,pause:25},
}
export type VesselKind=keyof typeof vessels
export type Voyage=Track&{
  kind:VesselKind
  meters:number
  speed:number
  trips:number
  advance:(dt:number)=>Node3
}

// A cell is navigable only when both rendered terrain triangles are below
// the keel. Closed cells also include roads, quays and absent map tiles.
export class Waterway{
  readonly unit:number
  private bounds
  private bed:Float32Array
  private masks=new Map<VesselKind,Uint8Array>()
  constructor(private map:Project){
    this.unit=1000/map.settings.size
    this.bounds=boundsOf(map)
    const {nx,nz,min,north}=this.bounds,h=map.heights
    const bed=this.bed=new Float32Array(nx*nz)
    const plots=map.tiles?.plots
    const valid=plots&&new Set(plots.map(([x,z])=>x+(map.tiles?.left??0)+(z+(map.tiles?.top??0))*this.bounds.cols))
    for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){
      const i=x+z*(nx+1)
      const missing=valid&&!valid.has(Math.floor(x/N)+Math.floor(z/N)*this.bounds.cols)
      bed[x+z*nx]=missing?Infinity:Math.max(h[i],h[i+1],h[i+nx+1],h[i+nx+2])
    }
    for(const r of map.routes){
      if(!['pier','rail','road','foot','bike'].includes(r.kind))continue
      const width=Math.max(edgeWidth(r,-1),edgeWidth(r,1))
      const radius=width+STEP*.8
      for(let i=1;i<r.points.length;i++){
        const a=r.points[i-1],b=r.points[i],n=Math.max(1,Math.ceil(dist(a,b)/(STEP*.5)))
        for(let j=0;j<=n;j++){
          const x=lerp(a.x,b.x,j/n)-min,z=lerp(a.z,b.z,j/n)-north
          for(let row=Math.max(0,Math.floor((z-radius)/STEP));row<nz&&row*STEP<=z+radius;row++)
            for(let col=Math.max(0,Math.floor((x-radius)/STEP));col<nx&&col*STEP<=x+radius;col++)
              if(((col+.5)*STEP-x)**2+((row+.5)*STEP-z)**2<=radius**2)bed[row*nx+col]=Infinity
        }
      }
    }
  }
  private index(p:Point){
    const {min,north,nx,nz}=this.bounds
    const x=Math.floor((p.x-min)/STEP),z=Math.floor((p.z-north)/STEP)
    return x>=0&&x<nx&&z>=0&&z<nz?x+nx*z:-1
  }
  private center(i:number){
    const {min,north,nx}=this.bounds
    return {x:min+(i%nx+.5)*STEP,z:north+(Math.floor(i/nx)+.5)*STEP}
  }
  // Summed-area table: checking the entire swept hull takes constant time
  // even for the larger ferries and cargo vessels.
  private mask(kind:VesselKind){
    const cached=this.masks.get(kind)
    if(cached)return cached
    const {nx,nz}=this.bounds,row=nx+1
    const profile=vessels[kind],reach=Math.ceil(profile.radius*this.unit/STEP)
    const sums=new Uint32Array(row*(nz+1)),open=new Uint8Array(nx*nz)
    for(let z=0;z<nz;z++){
      let blocked=0
      for(let x=0;x<nx;x++){
        if(!(this.bed[z*nx+x]<=-profile.draft*this.unit))blocked++
        sums[(z+1)*row+x+1]=sums[z*row+x+1]+blocked
      }
    }
    for(let z=reach;z<nz-reach;z++)for(let x=reach;x<nx-reach;x++){
      const lo=(z-reach)*row,hi=(z+reach+1)*row,left=x-reach,right=x+reach+1
      if(sums[hi+right]-sums[hi+left]-sums[lo+right]+sums[lo+left]===0)open[z*nx+x]=1
    }
    this.masks.set(kind,open)
    return open
  }
  clear(p:Point,kind:VesselKind='small'){return !!this.mask(kind)[this.index(p)]}

  // Trace every crossed cell, including both neighbours of a diagonal
  // corner. Testing the endpoints alone would cut through narrow islands.
  passage(a:Point,b:Point,kind:VesselKind='small'){
    const open=this.mask(kind),{nx,min,north}=this.bounds
    let at=this.index(a)
    const end=this.index(b)
    if(!open[at]||!open[end])return false
    const dx=b.x-a.x,dz=b.z-a.z,sx=Math.sign(dx),sz=Math.sign(dz)
    const stepX=dx?STEP/Math.abs(dx):Infinity,stepZ=dz?STEP/Math.abs(dz):Infinity
    let tx=dx?(min+(at%nx+(sx>0?1:0))*STEP-a.x)/dx:Infinity
    let tz=dz?(north+(Math.floor(at/nx)+(sz>0?1:0))*STEP-a.z)/dz:Infinity
    while(at!==end){
      const x=at%nx!==end%nx?tx:Infinity
      const z=Math.floor(at/nx)!==Math.floor(end/nx)?tz:Infinity
      if(Math.abs(x-z)<1e-10){
        if(!open[at+sx]||!open[at+sz*nx])return false
        at+=sx+sz*nx;tx+=stepX;tz+=stepZ
      }else if(x<z){at+=sx;tx+=stepX}
      else {at+=sz*nx;tz+=stepZ}
      if(!open[at])return false
    }
    return true
  }
  private neighbors(i:number,open:Uint8Array,add:(j:number)=>void){
    const {nx}=this.bounds
    // The mask always leaves a blocked outer border at least one cell wide.
    for(const dx of [-1,0,1])for(const dz of [-nx,0,nx]){
      if((dx||dz)&&open[i+dx]&&open[i+dz]&&open[i+dx+dz])add(i+dx+dz)
    }
  }
  route(start:Point,end:Point,kind:VesselKind='small'):Track|undefined{
    const open=this.mask(kind),first=this.index(start),last=this.index(end)
    if(!open[first]||!open[last]||dist(start,end)<.001)return
    const path:Point[]=[start]
    if(!this.passage(start,end,kind)){
      const queue=new Int32Array(open.length),prev=new Int32Array(open.length)
      let head=0,tail=1
      queue[0]=first;prev[first]=-1
      while(head<tail&&!prev[last]){
        const i=queue[head++]
        this.neighbors(i,open,j=>{
          if(!prev[j]){prev[j]=i+1;queue[tail++]=j}
        })
      }
      if(!prev[last])return
      const cells:Point[]=[]
      for(let i=last;i!==first;i=prev[i]-1)cells.push(this.center(i))
      cells.reverse()
      cells[cells.length-1]=end
      // Remove redundant grid nodes only where the complete shortcut is safe.
      for(let i=1;i<cells.length;i++)
        if(!this.passage(path.at(-1)!,cells[i],kind))path.push(cells[i-1])
    }
    path.push(end)
    const points:Point[]=[start]
    for(let i=1;i<path.length-1;i++){
      const a=path[i-1],b=path[i],c=path[i+1]
      const run=Math.min(dist(a,b)*.4,dist(b,c)*.4,2*vessels[kind].radius*this.unit)
      const trim=(v:Point)=>({x:lerp(b.x,v.x,run/dist(v,b)),z:lerp(b.z,v.z,run/dist(v,b))})
      const left=trim(a),right=trim(c),curve:Point[]=[]
      for(let j=0;j<=8;j++){
        const t=j/8
        const coord=(k:'x'|'z')=>lerp(lerp(left[k],b[k],t),lerp(b[k],right[k],t),t)
        curve.push({x:coord('x'),z:coord('z')})
      }
      if(curve.every((p,j)=>!j||this.passage(curve[j-1],p,kind)))points.push(...curve)
      else points.push(b)
    }
    points.push(end)
    const track:Track=[]
    const append=(p:Point)=>{
      const prev=track.at(-1),delta=prev?dist(prev,p):0
      if(prev&&delta<1e-6)return
      track.push({x:p.x,z:p.z,y:0,ground:this.bed[this.index(p)],angle:0,length:(prev?.length??0)+delta})
    }
    append(start)
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      if(!this.passage(a,b,kind))return
      const parts=Math.ceil(dist(a,b)/(4*this.unit))
      for(let j=1;j<=parts;j++)append({x:lerp(a.x,b.x,j/parts),z:lerp(a.z,b.z,j/parts)})
    }
    for(let i=0;i<track.length;i++){
      const a=track[i-1]??track[i],b=track[i+1]??track[i]
      track[i].angle=Math.atan2(b.z-a.z,b.x-a.x)
    }
    return track
  }

  // Label connected water rather than trying random endpoint pairs across
  // separate lakes. Ferry routes favour the nearest accessible pier ends.
  voyage(kind:VesselKind,berths:{p:Point;radius:number}[]=[]):Voyage|undefined{
    const open=this.mask(kind),seen=new Uint8Array(open.length),queue=new Int32Array(open.length)
    let lake=new Int32Array(0)
    for(let i=0;i<open.length;i++){
      if(!open[i]||seen[i])continue
      let head=0,tail=1
      queue[0]=i;seen[i]=1
      while(head<tail)this.neighbors(queue[head++],open,j=>{
        if(!seen[j]){seen[j]=1;queue[tail++]=j}
      })
      if(tail>lake.length)lake=queue.slice(0,tail)
    }
    if(lake.length<2)return
    const profile=vessels[kind],minimum=profile.minimum*this.unit
    const {min,max,north,south}=this.bounds
    const available=(p:Point)=>berths.every(b=>
      (p.x-b.p.x)**2+(p.z-b.p.z)**2>((b.radius+profile.radius+2)*this.unit)**2)
    const nearest=(target:Point)=>{
      let best=Infinity,point=this.center(lake[0])
      for(const i of lake){
        const p=this.center(i),d=(p.x-target.x)**2+(p.z-target.z)**2
        if(d<best&&available(p)){point=p;best=d}
      }
      return point
    }
    const along=(x:number,z:number)=>nearest({x:lerp(min,max,x),z:lerp(north,south,z)})
    const origins={small:[.18,.16],fishing:[.15,.85],ferry:[0,.48],cargo:[.68,0]}
    const [u,v]=origins[kind]
    let home=along(u,v),goal=along(1-u,1-v)
    if(kind==='ferry'||kind==='fishing'){
      const piers=this.map.routes.filter(r=>r.kind==='pier'&&r.points.length&&r.harbor!=='breakwater')
      if(piers.length){
        const berth=piers[0].points.at(-1)!
        const landing=nearest(berth)
        if(dist(landing,berth)<80*this.unit)home=landing
        if(kind==='ferry'&&piers.length>1){
          const far=piers.map(p=>p.points.at(-1)!).sort((a,b)=>dist(b,home)-dist(a,home))[0]
          const other=nearest(far)
          if(dist(other,far)<80*this.unit&&dist(home,other)>=minimum)goal=other
        }
      }
    }
    if(dist(home,goal)<minimum){
      for(const i of lake){
        const p=this.center(i)
        if(dist(home,p)>dist(home,goal)&&available(p))goal=p
      }
    }
    if(dist(home,goal)<minimum||!available(home)||!available(goal))return
    const track=this.route(home,goal,kind)
    if(!track)return
    const random=rand(this.map.settings.seed+971)
    let dir=1,at=0,speed=0,wait=0,heading=track[0].angle
    const voyage:Voyage=Object.assign(track,{kind,meters:track.at(-1)!.length/this.unit,speed:profile.speed,trips:0,
      advance:(dt:number)=>{
        const length=track.at(-1)!.length
        if(wait>0)wait=Math.max(0,wait-dt)
        else if(dt>0){
          const remaining=dir>0?length-at:at
          const cruise=Math.min(profile.speed,Math.sqrt(1.4*remaining/this.unit))
          speed+=clamp(cruise-speed,-.85*dt,.6*dt)
          const step=speed*dt*this.unit
          if(step+.0001<remaining)at+=dir*step
          else {
            at=dir>0?length:0
            speed=0;dir=-dir;wait=profile.pause
            if(dir>0){
              voyage.trips++
              if(kind==='fishing'){
                // Select again only after returning to the same home berth.
                for(let attempt=0;attempt<24;attempt++){
                  const p=this.center(lake[Math.floor(random()*lake.length)])
                  if(dist(home,p)<minimum||dist(goal,p)<minimum*.35||!available(p))continue
                  const next=this.route(home,p,kind)
                  if(!next)continue
                  track.length=0
                  for(const node of next)track.push(node)
                  voyage.meters=track.at(-1)!.length/this.unit
                  goal=p
                  break
                }
              }
            }
          }
        }
        const p=atDistance(track,at)
        const turn=p.angle+(dir<0?Math.PI:0)-heading
        const rate=Math.max(.16,Math.PI/(profile.pause*.85))
        heading+=clamp(Math.atan2(Math.sin(turn),Math.cos(turn)),-rate*dt,rate*dt)
        p.angle=heading
        return p
      }
    })
    return voyage
  }
}

export function sailing(m:Project){
  if(!m.heights.some(h=>h<=-vessels.small.draft*1000/m.settings.size))return []
  const water=new Waterway(m),routes:Voyage[]=[]
  const berths:{p:Point;radius:number}[]=[]
  for(const kind of ['small','fishing','ferry','cargo'] as const){
    const route=water.voyage(kind,berths)
    if(!route)continue
    routes.push(route)
    const radius=vessels[kind].radius
    berths.push({p:route[0],radius},{p:route.at(-1)!,radius})
  }
  return routes
}
