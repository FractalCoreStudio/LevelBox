import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// One vertex-coloured mesh per vehicle. Origin on the pavement, nose towards +X.
class Body{
  parts:T.BufferGeometry[]=[]
  add(g:T.BufferGeometry,x:number,y:number,z:number,color:number){
    const c=new T.Color(color)
    const rgb=new Float32Array(g.attributes.position.count*3)
    for(let i=0;i<rgb.length;i+=3)c.toArray(rgb,i)
    g.setAttribute('color',new T.BufferAttribute(rgb,3))
    this.parts.push(g.translate(x,y,z))
  }
  box(x:number,y:number,z:number,w:number,h:number,d:number,c:number){
    this.add(new T.BoxGeometry(w,h,d),x,y,z,c)
  }
  wheel(x:number,z:number,r:number){
    this.add(new T.CylinderGeometry(r,r,.2,16).rotateX(Math.PI/2),x,r,z,0x1e2529)
    this.add(new T.CylinderGeometry(r*.55,r*.55,.21,12).rotateX(Math.PI/2),x,r,z,0x98a3aa)
  }
  end(){
    const geo=mergeGeometries(this.parts)
    for(const g of this.parts)g.dispose()
    return new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.65}))
  }
}
const ivory=0xefe9d9,navy=0x1b2c37,yellow=0xffbc28,red=0xe64534,blue=0x147f94
export function bus(){
  const m=new Body()
  m.box(0,.43,0,10,.21,2.44,navy)
  m.box(0,2.98,0,10,.18,2.46,ivory)
  m.box(-.6,3.18,0,4,.26,1.8,0xaab7bc)
  for(const s of [-1,1]){
    for(const x of [-3.1,3.1])m.wheel(x,s*1.17,.43)
    m.box(-.72,1,s*1.19,8.52,.98,.08,blue)
    m.box(4.82,1,s*1.19,.34,.98,.08,blue)
    m.box(0,2.73,s*1.19,10,.38,.09,navy)
    for(const x of [-4.94,-3.3,-1.6,.1,1.8,3.54,4.93]){
      m.box(x,2,s*1.19,.1,1.94,.09,navy)
      m.box(x,2.38,s*.57,.04,.84,.04,yellow)
      m.box(x,2.72,s*.57,.09,.08,.09,navy)
      m.add(new T.TorusGeometry(.098,.016,6,16).rotateY(Math.PI/2),x,1.88,s*.57,yellow)
    }
    for(const x of [-4.1,-3,-1.9,-.8,1.4,2.5]){
      m.box(x,1,s*.84,.55,.13,.54,0x21475e)
      m.box(x-.28,1.32,s*.84,.1,.76,.54,0x21475e)
      m.box(x,.77,s*.84,.12,.48,.12,navy)
    }
    m.box(0,2.72,s*.57,9.74,.048,.048,yellow)
    m.box(0,2.88,s*.36,8.5,.04,.12,0xfffcde)
    for(const x of [-3.3,.1,3.54]){
      m.box(x,1.65,s*.57,.05,2.21,.05,yellow)
      m.box(x,1.43,s*.57,.1,.18,.1,red)
    }
    m.box(s*4.97,1,0,.1,1,2.39,blue)
    m.box(s*4.97,2.74,0,.11,.38,2.39,navy)
    m.box(5.04,.98,s*.89,.05,.18,.38,ivory)
    m.box(-5.04,.98,s*.89,.05,.24,.28,red)
  }
  m.box(5.04,2.76,0,.04,.12,1.38,yellow)
  m.box(4.53,1.27,0,.7,.42,2.25,navy)
  m.box(4.22,1.48,-.64,.18,.09,.5,0x8bc4ce)
  m.add(new T.TorusGeometry(.24,.028,8,18).rotateY(.94),4.09,1.49,-.65,navy)
  m.box(3.51,1.16,-.64,.17,.97,.56,0x244657)
  m.box(3.77,.91,-.64,.58,.13,.56,0x244657)
  m.add(new T.CylinderGeometry(.18,.22,.59,12),3.72,1.29,-.64,0x3c6171)
  m.add(new T.SphereGeometry(.142,14,10),3.76,1.72,-.64,0xbb865e)
  m.add(new T.SphereGeometry(.151,14,10).scale(1,.75,1),3.73,1.796,-.64,0x392f2a)
  for(const s of [-1,1]){
    m.add(new T.CylinderGeometry(.058,.071,.38,8).rotateZ(-1.45),3.9,1.42,-.64+s*.186,0x355868)
    m.add(new T.SphereGeometry(.06,8,6),4.09,1.45,-.64+s*.19,0xbb865e)
  }
  m.box(4.91,2.63,0,.09,.34,1.66,navy)
  m.box(4.85,2.6,-.52,.04,.08,.24,yellow)
  m.box(4.85,2.6,.18,.04,.08,.92,ivory)
  const model=m.end()
  const door=new Body()
  for(const s of [-1,1]){
    door.box(4.1,1,1.18*s,1.14,.92,.07,blue)
    door.box(4.1,2,1.18*s,.06,1.4,.07,navy)
  }
  model.add(door.end())
  return model
}
export function taxi(color?:number){
  const paint=color??yellow
  const m=new Body()
  for(const s of [-1,1]){
    for(const x of [-1.34,1.34])m.wheel(x,.85*s,.32)
    m.box(0,.8,s*.915,3.78,.11,.022,navy)
    m.box(-2.16,.81,s*.61,.04,.18,.44,red)
    m.box(2.16,.81,s*.61,.04,.18,.44,ivory)
    m.box(.12,1.21,.82*s,.09,.63,.1,paint)
  }
  m.box(0,.67,0,4.3,.68,1.82,paint)
  for(const side of [-1,1])for(const x of [-1.25,1.02])m.box(x,1.22,.78*side,.09,.49,.09,navy)
  m.box(.12,1.12,-.36,.18,.38,.55,navy)
  m.box(1,1.04,0,.32,.15,1.55,navy)
  m.box(-.14,1.51,0,2.38,.1,1.68,paint)
  if(color){
    m.box(-.14,1.23,0,2.38,.49,1.64,navy)
    return m.end()
  }
  m.box(0,1.69,0,.37,.26,.7,ivory)
  m.box(.2,1.69,0,.045,.12,.5,navy)
  return m.end()
}
export function ship(){
  const m=new Body()
  m.box(-.42,.19,0,6.6,.85,2.46,navy)
  m.box(-.42,.66,0,6.6,.2,2.47,ivory)
  m.add(new T.ConeGeometry(1.23,1.9,12).rotateZ(-Math.PI/2).scale(1,.4,1),3.76,.31,0,ivory)
  m.box(-.1,1.24,0,3.3,1,1.93,blue)
  m.box(-.1,1.69,0,3.17,.62,1.89,navy)
  m.box(-.1,2,0,3.56,.16,2.08,ivory)
  m.box(-1.1,2.65,0,.07,1.3,.07,ivory)
  m.box(-1.28,3.14,0,.46,.32,.05,red)
  return m.end()
}
export function rider(){
  const m=new Body()
  for(const s of [-1,1]){
    m.add(new T.TorusGeometry(.34,.035,6,16),s*.55,.36,0,navy)
    m.box(0,.4,0,1.1,.07,.07,red)
    m.box(s*.52,.7,0,.06,.7,.07,red)
    m.box(.18,1.2,.19*s,.64,.105,.1,0x274551)
    m.box(-.13,.7,.15*s,.15,.65,.14,navy)
  }
  m.box(.52,1.11,0,.05,.05,.55,navy)
  m.add(new T.CylinderGeometry(.16,.18,.59,10).rotateZ(-.46),-.08,1.2,0,0xf98a3a)
  m.add(new T.SphereGeometry(.14,10,8),.12,1.59,0,0xc78d68)
  m.add(new T.SphereGeometry(.159,10,8).scale(1.08,.64,1),.12,1.68,0,ivory)
  return m.end()
}
export function sign(taxi:boolean){
  const m=new Body()
  m.box(0,1.43,0,.09,2.86,.09,navy)
  m.box(0,2.68,0,.8,.78,.13,yellow)
  if(!taxi){
    for(const s of [-1,1])m.box(.17*s,2.68,0,.09,.53,.15,0x147a54)
    m.box(0,2.68,0,.32,.08,.15,0x147a54)
  }else{
    m.box(0,2.85,0,.54,.11,.15,navy)
    m.box(0,2.63,0,.1,.42,.15,navy)
  }
  return m.end()
}
export function barrier(w:number){
  const m=new Body()
  for(let i=0;i<10;i++)m.box((i+.5)*w/10,0,0,w/10,.16,.13,i%2?red:ivory)
  return m.end()
}
