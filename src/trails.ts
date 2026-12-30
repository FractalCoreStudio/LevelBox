import {type Point,type Project,type Route,type TrailPlan,boundsOf,onMap,height,dist,clamp,lerp,rand,noise,nearest,nearObject,roadDistance} from './model'
import {initKnots,simple,uid,isBuilding,fraction,resample,footprint} from './planning'
import {inside} from './landscape'
import {atDistance,shift} from './network'
import {pathProfile} from './paths'

// A small binary heap permits revisiting nodes when a less steep approach is found.
class Open {
  data:{id:number;score:number}[]=[]
  push(id:number,score:number){
    let i=this.data.length
    while(i>0){
      const parent=(i-1)>>1
      if(this.data[parent].score<=score)break
      this.data[i]=this.data[parent]; i=parent
    }
    this.data[i]={id,score}
  }
  pop(){
    const first=this.data[0],last=this.data.pop()!
    if(!this.data.length)return first.id
    let i=0
    while(2*i+1<this.data.length){
      let j=2*i+1
      if(this.data[j+1]?.score<this.data[j].score)j++
      if(this.data[j].score>=last.score)break
      this.data[i]=this.data[j];i=j
    }
    this.data[i]=last
    return first.id
  }
}
function navigation(m:Project,plan:TrailPlan,cycle=false){
  const {min,max,north,south}=boundsOf(m),step=4,W=Math.round((max-min)/step)+1,H=Math.round((south-north)/step)+1
  const toPoint=(i:number)=>({x:min+(i%W)*step,z:north+Math.floor(i/W)*step})
  const toIndex=(p:Point)=>Math.round((p.x-min)/step)+Math.round((p.z-north)/step)*W
  const obstacles=new Uint8Array(W*H),trees=new Uint8Array(W*H)
  for(const o of m.objects){
    if(o.kind==='tree'){trees[toIndex(o)]=1;continue}
    if(!isBuilding(o)&&o.kind!=='rock')continue
    const radius=Math.ceil((Math.hypot(o.w,o.d)/2+plan.w/2+2)/step)
    const center=toIndex(o),c=Math.cos(o.angle),s=Math.sin(o.angle)
    for(let i=-radius;i<=radius;i++)for(let j=-radius;j<=radius;j++){
      const id=center+i+j*W,p=toPoint(id),dx=p.x-o.x,dz=p.z-o.z
      if(Math.abs(dx*c+dz*s)<o.w/2+plan.w/2+1&&Math.abs(dz*c-dx*s)<o.d/2+plan.w/2+1)obstacles[id]=1
    }
  }
  const penalty=new Float32Array(W*H),woods=(m.shapes??[]).filter(r=>r.shape==='woods')
  const streets=m.routes.filter(r=>r.kind==='road'||r.kind==='rail')
  function cost(i:number){
    if(penalty[i])return penalty[i]
    const p=toPoint(i)
    if(obstacles[i]||!onMap(m,p.x,p.z)||height(m,p.x,p.z)<.7)return penalty[i]=Infinity
    const forest=woods.some(r=>inside(p,r))
    const paved=streets.some(r=>roadDistance(r,p)<0)
    if(cycle)return penalty[i]=1+.25*trees[i]+(paved?6:0)
    return penalty[i]=Math.max(.5,1.3+.72*noise(p.x,p.z,37,plan.seed)+.16*trees[i]-(forest?.2:0)+(paved?1.8:0))
  }
  function snap(p:Point){
    const base=toIndex(p)
    let id=-1,best=Infinity
    for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
      const u=base+i+j*W
      if(u<0||u>=W*H)continue
      const d=dist(toPoint(u),p)
      if(d<best&&d<39&&Number.isFinite(cost(u))){id=u;best=d}
    }
    return id
  }
  const best=new Float64Array(W*H),prev=new Int32Array(W*H),done=new Uint8Array(W*H)
  function find(start:Point,end:Point){
    const a=snap(start),b=snap(end)
    if(a<0||b<0||a===b)return []
    const open=new Open()
    best.fill(Infinity);done.fill(0);best[a]=0;prev[a]=-1;open.push(a,0)
    let budget=180000
    while(open.data.length&&budget-->0){
      const id=open.pop()
      if(done[id])continue
      done[id]=1
      if(id===b){
        const path:Point[]=[]
        for(let i=b;i>=0;i=prev[i])path.push(toPoint(i))
        path.reverse()
        if(dist(path[0],start)<step&&height(m,start.x,start.z)>.7)path[0]={x:start.x,z:start.z}
        if(dist(path.at(-1)!,end)<step&&height(m,end.x,end.z)>.7)path[path.length-1]={x:end.x,z:end.z}
        return simple(path,cycle?1.55:2.7)
      }
      const p=toPoint(id),y=height(m,p.x,p.z)
      for(const delta of [-W,W,-1,1,-W-1,-W+1,W-1,W+1]){
        const i=id+delta
        if(i<0||i>=best.length||done[i])continue
        const q=toPoint(i),length=dist(q,p)
        if(length>step*1.5||!Number.isFinite(cost(i)))continue
        if(length>step&&(!Number.isFinite(cost(toIndex({x:p.x,z:q.z})))||!Number.isFinite(cost(toIndex({x:q.x,z:p.z})))))continue
        const slope=Math.abs(height(m,q.x,q.z)-y)/length
        const bend=prev[id]<0?0:Math.min(1.7,Math.abs(delta-(id-prev[id]))*.28)
        const heading=prev[id]<0?0:Math.atan2(p.z-toPoint(prev[id]).z,p.x-toPoint(prev[id]).x)
        const turn=prev[id]<0?0:1-Math.cos(heading-Math.atan2(q.z-p.z,q.x-p.x))
        const g=best[id]+length*(cost(i)+slope*slope*(cycle?85:plan.trail==='dirt'?38:21))+(cycle?turn*10:bend)
        if(g>=best[i])continue
        best[i]=g;prev[i]=id;open.push(i,g+.5*dist(q,end))
      }
    }
    return []
  }
  return find
}
// Preserve deliberate Bézier handles. Fit only the legs that need a detour,
// and validate the sampled curve again because smoothing may cut a corner.
export function routeCycle(m:Project,r:Route,anchors:import('./model').Knot[]){
  if(anchors.length>32||anchors.some(a=>a.incoming||a.outgoing))return true
  const obstacles=m.objects.filter(o=>isBuilding(o)||o.kind==='rock')
  const clear=(q:Point)=>onMap(m,q.x,q.z)&&height(m,q.x,q.z)>.3&&!obstacles.some(o=>footprint(o,q,r.w/2+.18))
  const sample=(a:Point,b:Point,t:number)=>({x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t)})
  const out=[anchors[0]]
  let find:ReturnType<typeof navigation>|undefined
  for(let i=1;i<anchors.length;i++){
    const a=anchors[i-1],b=anchors[i],n=Math.ceil(dist(a,b)/2)
    let prev=height(m,a.x,a.z),avoid=false
    for(let k=1;k<=n;k++){
      const p=sample(a,b,k/n),y=height(m,p.x,p.z)
      if(!clear(p)||Math.abs(y-prev)>.32){avoid=true;break}
      prev=y
    }
    if(!avoid){out.push(b);continue}
    find??=navigation(m,{w:r.w+2,trail:'dirt',branches:0,benches:false,seed:m.settings.seed,stops:anchors},true)
    const bypass=find(a,b)
    if(!bypass.length||dist(a,bypass[0])>4||dist(b,bypass.at(-1)!)>4)return false
    out.push(...bypass.slice(1,-1),b)
  }
  if(out.length>512)return false
  if(out.length>anchors.length)initKnots(r,out,true)
  const safe=()=>r.points.every((p,i)=>{
    const a=r.points[Math.max(0,i-1)],n=Math.max(1,Math.ceil(dist(p,a)))
    for(let k=0;k<=n;k++)if(!clear(sample(a,p,k/n)))return false
    return true
  })
  if(safe())return true
  initKnots(r,out,false)
  return safe()
}
export function generateTrails(m:Project,plan:TrailPlan){
  if(plan.stops.length<2||plan.stops.length>32)throw Error('Wähle Start, bis zu 30 Zwischenziele und ein Ziel.')
  const rng=rand(plan.seed),find=navigation(m,plan),group='walk'+uid(),routes:Route[]=[]
  function add(points:Point[]){
    const r:Route={kind:'foot',w:plan.w,points:[],id:group+'p'+routes.length,group,trail:plan.trail,seed:plan.seed,stairs:'off'}
    initKnots(r,points,true)
    if(r.points.some(p=>height(m,p.x,p.z)<.35||nearObject(m,p,.2)))initKnots(r,points,false)
    routes.push(r)
    return r
  }
  const points:Point[]=[]
  for(let i=1;i<plan.stops.length;i++){
    const path=find(plan.stops[i-1],plan.stops[i])
    if(!path.length)throw Error('Ziel '+(i+1)+' ist zu nah oder nicht über Land erreichbar.')
    points.push(...path.slice(i===1?0:1))
  }
  const main=add(points)
  main.recipe=structuredClone(plan)
  const {profile}=pathProfile(m,main),total=profile.at(-1)!.length
  for(let k=0;k<plan.branches&&total>24;k++){
    const start=atDistance(profile,total*(k+.6)/(plan.branches+.5))
    for(let trial=0;trial<6;trial++){
      const target=shift(start,(rng()<.5?1:-1)*lerp(26,Math.min(114,Math.max(45,total*.38)),rng()))
      if(!onMap(m,target.x,target.z)||height(m,target.x,target.z)<1||nearest(target,main).d<19)continue
      const path=find(start,target)
      if(path.length<2||nearest(path.at(-1)!,main).d<16)continue
      path[0]={x:start.x,z:start.z}
      const finish=atDistance(profile,Math.min(total,start.length+65))
      const back=find(target,finish)
      if(back.length<2)continue
      path.push(...back.slice(1));path[path.length-1]={x:finish.x,z:finish.z}
      add(path);break
    }
  }
  return routes
}
// Branch endpoints are stored on their own splines. Move attached ends when the
// main path changes and leave deliberately detached endpoints alone.
export function syncTrails(m:Project,prev:Project){
  const paths=m.routes.filter(r=>r.trail&&r.group)
  const before=new Map(prev.routes.filter(r=>r.trail).map(r=>[r.id,r]))
  const changed=(a:Route,b:Route)=>a.w!==b.w||JSON.stringify(a.points)!==JSON.stringify(b.points)
  for(const main of paths){
    const old=before.get(main.id)
    if(!main.recipe||!old||!changed(main,old)||main.points.length<2)continue
    const t=pathProfile(m,main).profile
    const relocate=(p:Point)=>{
      const v=atDistance(t,fraction(old,p)*t.at(-1)!.length)
      return {x:v.x,z:v.z}
    }
    for(const branch of paths){
      if(branch.group!==main.group||branch===main||!branch.knots)continue
      for(const i of [0,-1]){
        const end=branch.knots.at(i)!
        if(nearest(end,old).d<1.5)Object.assign(end,relocate(end))
      }
      resample(branch)
    }
    const stops=main.recipe.stops
    for(const i of [0,stops.length-1]){
      const {x,z}=i===0?main.points[0]:main.points.at(-1)!
      stops[i]={x,z}
    }
  }
  for(const r of paths){
    const old=before.get(r.id)
    if(!old||!changed(r,old)||r.points.length<2||!m.objects.some(o=>o.kind==='bench'&&o.zone===r.id))continue
    m.objects=m.objects.filter(o=>o.kind!=='bench'||o.zone!==r.id)
    trailBenches(m,r)
  }
}
export function trailBenches(m:Project,r:Route){
  if(!r.group||!r.trail)return
  const profile=pathProfile(m,r).profile,length=profile.at(-1)!.length
  const random=rand(r.seed??0)
  for(let d=Math.min(length/2,36);d<length-4&&m.objects.length<14900;d+=60+random()*30){
    const p=atDistance(profile,d),sign=random()<.5?1:-1
    for(const side of [sign,-sign]){
      const q=shift(p,side*(r.w/2+1.5))
      if(!onMap(m,q.x,q.z)||height(m,q.x,q.z)<1||nearObject(m,q,2)||m.routes.some(s=>s!==r&&s.kind!=='river'&&roadDistance(s,q)<1.5))continue
      m.objects.push({kind:'bench',id:'seat'+uid(),zone:r.id,w:3,d:1,h:1,x:q.x,z:q.z,angle:p.angle+(side>0?Math.PI:0),style:random()})
      break
    }
  }
}
