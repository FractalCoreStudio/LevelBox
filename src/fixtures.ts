import * as T from 'three'
import { nearest,clamp,type Point,type Project } from './model'
export type Fixture=Point & { y:number; angle:number; id:string; layer:'road'|'buildings' }
export function lampAngle(m:Project,p:Point,fallback=0){
  let angle=fallback,distance=Infinity
  for(const r of m.routes){
    if(!['road','foot','bike'].includes(r.kind))continue
    const n=nearest(p,r),d=Math.max(0,n.d-r.w/2)
    if(d>=distance)continue
    distance=d
    angle=n.d<.001?n.angle:Math.atan2(p.x-n.point.x,n.point.z-p.z)
  }
  return angle
}
export function faceLamps(m:Project){
  for(const o of m.objects)if(o.kind==='lamp'){
    const offset=o.yawOffset??0
    const a=lampAngle(m,o,o.angle-offset)+offset
    o.angle=Math.atan2(Math.sin(a),Math.cos(a))
  }
}
export const power=(hour:number)=>1-clamp(Math.sin((hour-6)*Math.PI/12)*2.7+.23)
export function lightData(m:Project,lights:Fixture[]){
  const cm=m.settings.size/10
  return lights.map((f,i)=>({
    SourceId:f.id,Index:i,Type:'Point',Position:{X:f.x*cm,Y:f.z*cm,Z:f.y*cm},
    Yaw:f.angle*180/Math.PI,TemperatureK:3000,IntensityCd:420,RadiusCm:Math.max(800,cm*14),
    NightFactor:power(m.hour??14)
  }))
}
// One draw call per layer, independent of the number of lamp posts.
export class Glow {
  private objects:T.Points<T.BufferGeometry,T.ShaderMaterial>[]=[]
  reset(scene:T.Scene,lights:Fixture[],night:{value:number}){
    for(const obj of this.objects){scene.remove(obj);obj.material.dispose();obj.geometry.dispose()}
    this.objects=[]
    for(const layer of ['road','buildings']){
      const positions=lights.filter(l=>l.layer===layer).flatMap(l=>[l.x,l.y,l.z])
      if(!positions.length)continue
      const geometry=new T.BufferGeometry()
      geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
      const material=new T.ShaderMaterial({
        uniforms:{night,size:{value:26}},
        transparent:true,blending:T.AdditiveBlending,depthWrite:false,
        vertexShader:`uniform float size;
        void main(){vec4 p=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*p;
          gl_PointSize=clamp(size*(projectionMatrix[3][3]>0.5?1.0:32.0/max(1.0,-p.z)),6.0,128.0);}`,
        fragmentShader:`uniform float night;
        void main(){float r=length(gl_PointCoord-.5)*2.;
          gl_FragColor=vec4(vec3(1.,.62,.24),night*(.5*pow(max(0.,1.-r),3.)+1.6*exp(-r*r*160.)));}`
      })
      const obj=new T.Points(geometry,material)
      obj.name=layer
      obj.renderOrder=10
      this.objects.push(obj);scene.add(obj)
    }
  }
  update(hidden:ReadonlySet<string>,scale:number){
    for(const obj of this.objects){
      obj.visible=!hidden.has(obj.name)&&obj.material.uniforms.night.value>.005
      obj.material.uniforms.size.value=clamp(scale*9,19,88)
    }
  }
}
export function addLights(root:T.Group,fixtures:Fixture[],m:Project,hidden:ReadonlySet<string>){
  const metadata=lightData(m,fixtures)
  fixtures.forEach((f,i)=>{
    if(hidden.has(f.layer))return
    const info=metadata[i]
    const point=new T.PointLight(0xffc282,info.IntensityCd*info.NightFactor,info.RadiusCm/100,2)
    point.name='LB_Lamp_'+i
    point.position.set(f.x,f.y,f.z)
    point.userData={...info,Hour:m.hour??14}
    root.add(point)
  })
}
