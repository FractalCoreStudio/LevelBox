import type {Point,Route} from './model'
import {type Junction,type Track,atDistance} from './network'

export type Pose=Point&{y:number;angle:number}
export type Body=Pose&{key:object;long:number;wide:number;c:number;s:number;type:'walker'|'vehicle'|'gate'|'light';active:boolean}
export function hull(key:object,p:Pose,long:number,wide:number,type:Body['type']='vehicle'):Body{
 return {...p,key,long,wide,c:Math.cos(p.angle),s:Math.sin(p.angle),type,active:true}
}

// Separating axes of the two rectangles. Half-extents are in project coordinates.
export function overlap(a:Body,b:Body,unit:number){
 const x=b.x-a.x,z=b.z-a.z
 if(Math.abs(a.y-b.y)>1.65*unit)return false
 const c=Math.abs(a.c*b.c+a.s*b.s),s=Math.abs(a.s*b.c-a.c*b.s)
 return Math.abs(a.c*x+a.s*z)<a.long+b.long*c+b.wide*s&&
   Math.abs(a.c*z-a.s*x)<a.wide+b.wide*c+b.long*s&&
   Math.abs(b.c*x+b.s*z)<b.long+a.long*c+a.wide*s&&
   Math.abs(b.c*z-b.s*x)<b.wide+a.wide*c+a.long*s
}

export function lightsAt(j:Junction,tracks:Map<Route,Track>){
 if(j.kind==='crossing'||j.continuation)return []
 const roads=j.links.filter(l=>l.route.kind==='road'&&tracks.has(l.route))
 const on=roads.some(({route:r,at})=>{
   const a=r.lightFrom??0,b=r.lightTo??100,t=100*at/(tracks.get(r)!.at(-1)!.length||1)
   return r.signals&&t>=Math.min(a,b)&&t<=Math.max(a,b)
 })
 if(!on||roads.length<2)return []
 // Opposing arms can run together, oblique arms get a separate phase.
 const groups:number[]=[]
 const arms=roads.flatMap(({route,at})=>{
   const track=tracks.get(route)!
   return [-1,1].flatMap(dir=>{
     const d=at+dir*(j.radius+1.6)
     if(d<1.6||d>track.at(-1)!.length-1.6)return []
     const p=atDistance(track,d)
     let group=groups.findIndex(a=>Math.abs(Math.cos(a-p.angle))>.9)
     if(group===-1)group=groups.push(p.angle)-1
     const side=route.traffic==='left'?dir:-dir
     return [{p,side,dir,group,route}]
   })
 })
 return arms.map(a=>({...a,count:groups.length}))
}
export function phase(time:number,group:number,count:number){
 const clock=(time+count*12-group*12)%(count*12)
 return clock<8?'green':clock<10?'amber':'red'
}

// Rebuild the spatial hash every tick. Earlier participants reserve their new
// pose before later participants advance, including during a turn.
export class Motion {
 private cells=new Map<number,Body[]>()
 private byKey=new Map<object,Body>()
 private step:number
 private owners=new Map<Junction,{key:object;at:Pose;idle:number}>()
 private zones:Junction[]=[]
 private inBox=new Set<object>()
 prepare(junctions:Junction[],dt:number){
   this.zones=junctions.filter(j=>!j.continuation&&j.kind!=='crossing'&&j.links.some(l=>l.route.kind==='road'))
   this.inBox.clear()
   for(const [j,owner] of this.owners){
     const body=this.byKey.get(owner.key)
     if(!body||Math.hypot(body.x-j.x,body.z-j.z)>j.radius+body.long+3*this.unit){
       this.owners.delete(j);continue
     }
     if(Math.hypot(body.x-owner.at.x,body.z-owner.at.z)>.1*this.unit){owner.at=body;owner.idle=0}
     else owner.idle+=dt
     if(owner.idle>2){this.owners.delete(j);continue}
     this.inBox.add(owner.key)
   }
 }
 // Acquire a junction before entering it. The owner keeps right of way
 // until the rear axle clears the conflict area, even on a phase change.
 entry(key:object,origin:Pose,long:number,sight:number,available:number){
   const dx=Math.cos(origin.angle),dz=Math.sin(origin.angle)
   let nearest: Junction|undefined,stop=Infinity
   for(const j of this.zones){
     const x=j.x-origin.x,z=j.z-origin.z
     if(Math.abs(origin.y-j.y)>Math.max(this.unit*2,j.radius*.22)||Math.abs(z*dx-x*dz)>j.radius+this.unit)continue
     const ahead=x*dx+z*dz
     if(ahead<0||ahead>j.radius+long+sight+2*this.unit)continue
     const d=ahead-j.radius-long-1.6*this.unit
     if(d<stop){nearest=j;stop=d}
   }
   if(!nearest)return available
   const owner=this.owners.get(nearest)
   if(owner?.key===key)return available
   if(owner)return Math.min(available,Math.max(0,stop))
   if(available<=stop+nearest.radius*2+long*2)return Math.min(available,Math.max(0,stop))
   if(stop<2*this.unit){
     this.owners.set(nearest,{key,at:origin,idle:0})
     this.inBox.add(key)
   }
   return available
 }
 readonly player={}
 constructor(public unit:number){this.step=12*unit}
 clear(){this.cells.clear();this.byKey.clear()}
 private each(b:Body,fn:(key:number)=>boolean|void){
   const u=b.long*Math.abs(b.c)+b.wide*Math.abs(b.s)
   const v=b.long*Math.abs(b.s)+b.wide*Math.abs(b.c)
   for(let z=Math.floor((b.z-v)/this.step);z<=Math.floor((b.z+v)/this.step);z++)
     for(let x=Math.floor((b.x-u)/this.step);x<=Math.floor((b.x+u)/this.step);x++)
       if(fn(z*65536+x))return true
   return false
 }
 put(b:Body){
   const old=this.byKey.get(b.key)
   if(old)old.active=false
   this.byKey.set(b.key,b)
   this.each(b,k=>{
     const entries=this.cells.get(k)
     if(entries)entries.push(b)
     else this.cells.set(k,[b])
   })
 }
 blocked(candidate:Body,origin=this.byKey.get(candidate.key)){
   return this.each(candidate,k=>{
     const entries=this.cells.get(k)
     if(!entries)return
     for(const b of entries){
       if(!b.active||candidate.key===b.key)continue
       if(b.type==='light'){
         // Red bars only control approaching motor traffic. A vehicle in the
         // intersection may leave even when the opposite approach is red.
         if(this.inBox.has(candidate.key)||candidate.type==='walker'||candidate.key===this.player||candidate.c*b.s-candidate.s*b.c<.45)continue
         if(origin&&(origin.x-b.x)*b.s-(origin.z-b.z)*b.c>0)continue
       }
       if(!overlap(candidate,b,this.unit))continue
       if(origin&&overlap(origin,b,this.unit)){
         const before=(origin.x-b.x)**2+(origin.z-b.z)**2
         if((candidate.x-b.x)**2+(candidate.z-b.z)**2>before+1e-8)continue
       }
       return true
     }
   })
 }
 gap(key:object,long:number,wide:number,reach:number,sample:(d:number)=>Pose){
   const step=1.15*this.unit
   for(let i=1;i<=Math.ceil(reach/step);i++){
     const d=Math.min(reach,step*i)
     if(this.blocked(hull(key,sample(d),long,wide)))return Math.max(0,d-step)
   }
   return Infinity
 }
 traverse(key:object,from:Pose,to:Pose,long:number,wide:number,type:Body['type']='walker'){
   const n=Math.max(1,Math.ceil(Math.hypot(to.x-from.x,to.z-from.z)/(.35*this.unit)))
   const start=hull(key,from,long,wide,type)
   for(let i=1;i<=n;i++){
     const t=i/n
     if(this.blocked(hull(key,{x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t,z:from.z+(to.z-from.z)*t,angle:to.angle},long,wide,type),start))return false
   }
   if(key!==this.player)this.put(hull(key,to,long,wide,type))
   return true
 }
}
