import {type Point,type Project,type Route,dist,height,onMap,nearest} from './model'
import {initKnots,uid} from './planning'

type Options={pierLength:number;berths:number;breakwater:boolean}
// A land anchor and a bearing define an editable family of ordinary pier splines.
export function harbor(m:Project,start:Point,end:Point|undefined,options:Options) {
  const y=height(m,start.x,start.z)
  if(y<.1||y>12)return []
  const dragged=end && dist(start,end)>5
  const length=dragged?Math.min(180,Math.max(28,dist(start,end!))):options.pierLength
  let angle=dragged?Math.atan2(end!.z-start.z,end!.x-start.x):0
  if(!dragged){
    let best=-Infinity
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16
      let score=0
      for(let d=8;d<=length;d+=8){
        const x=start.x+Math.cos(a)*d,z=start.z+Math.sin(a)*d
        score+=!onMap(m,x,z)?-10:height(m,x,z)<-.3?2:-1
      }
      if(score>best){best=score;angle=a}
    }
  }
  const pos=(u:number,v:number)=>({x:start.x+u*Math.cos(angle)-v*Math.sin(angle),z:start.z+u*Math.sin(angle)+v*Math.cos(angle)})
  const out:Route[]=[]
  const deck=Math.max(2.4,y+1)
  function add(kind:Route['harbor'],w:number,a:Point,b:Point) {
    const n=Math.ceil(dist(a,b)/2)
    for(let j=0;j<=n;j++){
      const p={x:a.x+(b.x-a.x)*j/n,z:a.z+(b.z-a.z)*j/n}
      if(!onMap(m,p.x,p.z)||height(m,p.x,p.z)>deck-.25||
        (kind!=='quay' && (kind!=='pier'||j>n*.54) && height(m,p.x,p.z)>-.2)||
        m.routes.some(r=>['rail','road','pier'].includes(r.kind)&&nearest(p,r).d<(r.w+w)/2)||
        m.objects.some(o=>['house','shop','station','tower','parking'].includes(o.kind)&&dist(p,o)<Math.max(o.w,o.d)/2+w/2))return false
    }
    out.push({kind:'pier',harbor:kind,w,deck,points:[a,b],spacing:9})
    return true
  }
  if(!add('pier',6,start,pos(length,0)))return []
  add('quay',8,pos(0,-16),pos(0,16))
  const rows=Math.max(1,Math.min(options.berths,Math.floor(length/14)))
  for(let i=0;i<rows;i++){
    const u=length*(.55+.41*(i+.5)/rows)
    for(const dir of [-1,1]) add('finger',2.4,pos(u,0),pos(u,dir*16))
  }
  if(options.breakwater)add('breakwater',5,pos(length+10,-25),pos(length+10,25))
  return out.length>1?out:[]
}
export function createHarbor(m:Project,parts:Route[]) {
  for(const r of parts){
    r.id='r'+uid()
    initKnots(r,r.points,false)
    m.routes.push(r)
  }
}
