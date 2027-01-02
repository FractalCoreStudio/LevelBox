import {bands,corners,sideGap,streetSeams} from './edges'
import {dist,type Route} from './model'
import {shift,crossingBands,sidewalkLift,type Junction,type Track,type Node3} from './network'

// Join the same three-metre bands and curb curves as the road mesh. A cut
// sidewalk is a real endpoint unless the next strip shares its seam.
export function sidewalkRuns(tracks:Map<Route,Track>,junctions:Junction[]){
 const seams=streetSeams(tracks,junctions)
 const runs:{track:Track;bike:boolean}[]=[]
 for(const [road,t] of tracks){
   if(road.kind!=='road')continue
   const local=seams.filter(j=>j.links.some(l=>l.route===road))
   const crossings=crossingBands(road,local)
   for(const side of [-1,1])for(const band of bands(road,side)){
     let track:Track=[]
     const add=()=>{if(track.length>1)runs.push({track,bike:band.kind==='bike'});track=[]}
     const offset=side*(band.offset+1.5)
     const point=(p:Node3)=>({...shift(p,offset),y:p.y+sidewalkLift(road,crossings,p.length)-.18})
     for(let i=1;i<t.length;i++){
       if(local.some(j=>sideGap(tracks,j,road,t[i-1],t[i],side))){add();continue}
       if(!track.length)track.push(point(t[i-1]))
       track.push(point(t[i]))
     }
     add()
   }
 }
 for(const c of corners(tracks,seams)){
   if(c.kind==='verge')continue
   const wide=(i:number)=>dist(c.inner.at(i)!,c.outer.at(i)!)>1
   if(wide(0)&&wide(-1))runs.push({track:c.points,bike:c.kind==='bike'})
 }
 const ends=new Map<string,number[]>(),used=new Set<number>()
 const key=(p:Track[number],bike:boolean)=>[bike,Math.round(p.x*10),Math.round(p.z*10),Math.round(p.y*10)].join(':')
 for(const [i,{track,bike}] of runs.entries()){
   for(const p of [track[0],track.at(-1)!]){
     const k=key(p,bike)
     if(!ends.has(k))ends.set(k,[])
     ends.get(k)!.push(i)
   }
 }
 const result:typeof runs=[]
 for(const [i,{track:source,bike}] of runs.entries()){
   if(used.has(i))continue
   const track=source.slice()
   used.add(i)
   for(let side=0;side<2;side++){
     if(side)track.reverse()
     while(true){
       const end=track.at(-1)!
       const candidate=ends.get(key(end,bike))?.find(i=>!used.has(i))
       if(candidate===undefined)break
       used.add(candidate)
       const t=runs[candidate].track.slice()
       if(dist(end,t[0])>dist(end,t.at(-1)!))t.reverse()
       track.push(...t.slice(1))
     }
   }
   for(let j=0;j<track.length;j++){
     const a=track[j?j-1:j],b=track[j<track.length-1?j+1:j],p=track[j]
     p.angle=Math.atan2(b.z-a.z,b.x-a.x)
     p.y+=.18;p.length=j?a.length+dist(p,a):0
   }
   if(track.at(-1)!.length>9)result.push({track,bike})
 }
 return result
}
