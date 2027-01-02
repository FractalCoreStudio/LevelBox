import {clamp,noise,plotsOf,type Project,type Plot,type TileBiome} from './model'

export type Climate=Exclude<TileBiome,'auto'>
// Four nearest plotted centres. Warp in world space so the boundary never
// depends on which tile happened to provide this vertex.
export function climateField(m:Project,resolve:(plot:Plot)=>Climate){
  const grid=new Map<number,Climate>()
  const key=(x:number,z:number)=>x+z*1024
  for(const plot of plotsOf(m))grid.set(key(...plot),resolve(plot))
  const seed=m.settings.seed
  const blend=(v:number)=>{
    const t=clamp((v-.315)/.37)
    return t*t*(3-2*t)
  }
  return (x:number,z:number,visit:(climate:Climate,weight:number)=>void)=>{
    const a=(x+75*noise(x,z,192,seed+421)+17*noise(x,z,55,seed+681))/1000
    const b=(z+75*noise(x,z,192,seed+517)+17*noise(x,z,55,seed+783))/1000
    const i=Math.floor(a),j=Math.floor(b),u=blend(a-i),v=blend(b-j)
    const first=grid.get(key(i,j)),second=grid.get(key(i+1,j))
    const third=grid.get(key(i,j+1)),last=grid.get(key(i+1,j+1))
    const w=first?(1-u)*(1-v):0,r=second?u*(1-v):0,s=third?(1-u)*v:0,t=last?u*v:0
    const sum=w+r+s+t
    if(!sum){visit('temperate',1);return}
    if(w)visit(first!,w/sum)
    if(r)visit(second!,r/sum)
    if(s)visit(third!,s/sum)
    if(t)visit(last!,t/sum)
  }
}
