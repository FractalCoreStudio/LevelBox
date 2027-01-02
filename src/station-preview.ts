import {height, type Item, type Project} from './model'
import {atDistance} from './network'
import {fraction} from './planning'
import type {build} from './geometry'

type World = ReturnType<typeof build>
type XYZ = [number, number, number]
type Segment = [number, XYZ, XYZ]

// Only bounded local linework crosses the selection channel. No mesh rebuild,
// project transfer, target writes or rounding in the world-to-map round trip.
export function stationPreview(m:Project, world:World, o:Item, handle:boolean) {
  const cm=m.settings.size/10
  const xyz=(x:number,z:number,y:number):XYZ=>[x*cm,z*cm,y*cm]
  const lines:Segment[]=[]
  const edge=(layer:number,a:XYZ,b:XYZ)=>{if(lines.length<384)lines.push([layer,a,b])}
  const ends=world.stations.get(o)??[]
  for(const t of ends){
    const c=Math.cos(t.angle),s=Math.sin(t.angle)
    const corner=(u:number,v:number)=>xyz(t.x+u*c-v*s,t.z+u*s+v*c,t.floor)
    const w=t.w/2,d=t.d/2
    const box=[corner(-w,-d),corner(w,-d),corner(w,d),corner(-w,d)]
    box.forEach((p,i)=>edge(0,p,box[(i+1)%4]))
  }
  const entrance=world.access.doors.get(o)
  if(entrance){
    const {door,step,link}=entrance
    const a=xyz(step.x,step.z,step.y)
    edge(2,xyz(door.x,door.z,door.y),a)
    if(link)edge(2,a,xyz(link.x,link.z,link.y))
  }
  const span=o.w/2+15
  for(const r of m.routes){
    if(r.id!==o.attached && r.yard!==o.id && r.accessFor!==o.id && !o.lines?.includes(r.id!))continue
    const track=world.tracks.get(r)??world.paths.get(r)
    if(!track || track.length<2)continue
    const len=track.at(-1)!.length, center=len*fraction(r,o)
    const a=Math.max(0,center-span),b=Math.min(len,center+span)
    let prev:XYZ|undefined
    for(let i=0;i<=24;i++){
      const p=atDistance(track,a+(b-a)*i/24)
      const q=xyz(p.x,p.z,p.y)
      if(prev)edge(r.accessFor?2:1,prev,q)
      prev=q
    }
  }
  // Cross sections of the same graded ground used by the authoring view.
  for(const offset of [-.4,0,.4]){
    const c=Math.cos(o.angle),s=Math.sin(o.angle)
    let prev:XYZ|undefined
    for(let i=-8;i<=8;i++){
      const x=o.x+offset*o.w*c-i*o.d*s/6,z=o.z+offset*o.w*s+i*o.d*c/6
      const q=xyz(x,z,height(world.graded,x,z))
      if(prev)edge(3,prev,q)
      prev=q
    }
  }
  return {id:o.id,handle,cm,tiles:{left:m.tiles?.left??0,right:m.tiles?.right??0,
    top:m.tiles?.top??0,bottom:m.tiles?.bottom??0},
    origin:xyz(o.x,o.z,ends[0]?.floor??height(m,o.x,o.z)),lines}
}

export type ViewportCommand = {
  rev:number; op:'select'|'move'|'undo'|'redo'; id:string; x?:number; z?:number
}

export function stationChannel(snapshot:()=>ReturnType<typeof stationPreview>|null,
                               apply:(command:ViewportCommand)=>void,failed:()=>void) {
  let rev=0, last='', scheduled=false, sending=false, queued=''
  const post=async()=>{
    if(sending)return
    sending=true
    try{
      while(queued){
        const body=queued
        queued=''
        const result=await fetch(location.pathname+'/focus',{method:'POST',headers:{'Content-Type':'application/json'},body})
        if(!result.ok)throw Error('Station preview failed')
      }
    }catch{last='';failed()}
    finally{sending=false;if(queued)void post()}
  }
  function refresh(){
    if(scheduled)return
    scheduled=true
    queueMicrotask(()=>{
      scheduled=false
      const station=snapshot(),key=JSON.stringify(station)
      if(key===last)return
      last=key
      queued=JSON.stringify({rev:++rev,station})
      void post()
    })
  }
  window.addEventListener('levelbox-viewport',event=>{
    const command=(event as CustomEvent<ViewportCommand>).detail
    if(!command || command.rev!==rev || !rev)return
    // Every command is consumed once, including rejected or no-op moves.
    rev++
    last=''
    try{apply(command)}finally{refresh()}
  })
  refresh()
  return refresh
}
