import { clamp, isPlot, type ObjectKind } from './model'

type Size = {w:number; d:number; h:number; assetScale?:number}
export function sizeLimits(kind:ObjectKind) {
  if(isPlot(kind)) return {min:[5,kind==='hedge'?1:5,.15],max:[320,kind==='hedge'?16:320,kind==='hedge'?16:6]}
  if(kind==='station') return {min:[12,6,4],max:[100,40,28]}
  if(kind==='tree') return {min:[1,1,1],max:[100,100,180]}
  if(['lamp','bench','signpost','rock'].includes(kind))return {min:[.1,.1,.1],max:[100,100,100]}
  if(['parking','fuel','konbini'].includes(kind))return {min:[11,8,kind==='parking'?.1:2],max:[100,100,180]}
  return {min:[1,1,kind==='plaza'?.1:1],max:[100,100,200]}
}

export function resized(kind:ObjectKind, base:Size, factor:number) {
  const {min,max}=sizeLimits(kind)
  const cur=base.assetScale??1
  const dims=[base.w,base.d,base.h]
  const low=Math.min(1,Math.max(.1/cur,...dims.map((v,i)=>min[i]/v)))
  const high=Math.max(1,Math.min(8/cur,...dims.map((v,i)=>max[i]/v)))
  const k=clamp(factor,low,high)
  const fit=(n:number)=>Number(n.toFixed(5))
  return { w:fit(base.w*k),d:fit(base.d*k),h:fit(base.h*k),assetScale:fit(cur*k) }
}
export const degrees=(rad:number)=>((rad*180/Math.PI)%360+360)%360
export const radians=(deg:number)=>((deg%360+360)%360)*Math.PI/180
