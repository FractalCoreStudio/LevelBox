// Nominal dimensions of newly placed objects in metres, ordered width, depth, height.
// Stored projects use map coordinates and retain their original sizes.
const sizes:Record<string,readonly [number,number,number]>={
  bench:[1.8,.62,.9], lamp:[.6,.6,6], signpost:[1,.4,2.4], rock:[3,2.5,2],
  house:[12,10,8], shop:[20,15,7], tower:[23,23,48],
  plaza:[38,38,1], tree:[7,7,14], field:[84,54,1.3], meadow:[64,50,.85], hedge:[24,1.4,2],
  stop:[8,3,3], station:[50,14,8], parking:[36,24,1], fuel:[36,28,6], konbini:[20,16,5]
}

export function assetDefaults(size:number,kind:string){
  if(!(size>0) || !Number.isFinite(size) || !Object.hasOwn(sizes,kind))return
  const [w,d,h]=sizes[kind], unit=1000/size
  return {w:w*unit,d:d*unit,h:h*unit}
}
