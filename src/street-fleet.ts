import * as T from 'three'
import {hull,type Pose,type Motion} from './motion'
import { Driver } from './flow'
import { taxi as streetCar } from './fleet'
import type { Route, Item, Project } from './model'
import type { Lip } from './connections'
import { ParkingTraffic } from './parking-traffic'
import type { Junction, Track } from './network'

type Car = { position?:Pose; speed?:number; driver: Driver; scale: number; matrix: T.Matrix4; group: number }
const paint = [0xd24d38, 0xfefefa, 0x697586, 0x41b8e3]

// Keep independent drivers and their colours, but submit one instanced
// mesh per colour. Cull per vehicle before uploading the visible prefix.
export class StreetFleet {
  parking?: ParkingTraffic
  readonly root = new T.Group()
  private cars: Car[] = []
  private groups: T.InstancedMesh[] = []
  private frustum = new T.Frustum()
  private clip = new T.Matrix4()
  private cameraMatrix = new T.Matrix4()
  private bounds = new T.Sphere()
  private uniform = new T.Vector3()
  private dirty = true

  reset() {
    this.parking=undefined
    for (const mesh of this.groups) {
      mesh.dispose()
      mesh.geometry.dispose()
      ;(mesh.material as T.Material).dispose()
    }
    this.root.clear()
    this.groups.length = this.cars.length = 0
    this.dirty = true
  }
  setup(tracks: Map<Route, Track>, junctions: Junction[], unit: number, ground?:Project, frontages?:Map<Item,Lip>) {
    this.reset()
    const counts = paint.map(() => 0)
    for (const [r, t] of tracks) {
      if (r.kind !== 'road' || t.length < 2 || t.at(-1)!.length <= 0) continue
      const length = t.at(-1)!.length
      const lanes = r.lanes ?? 2
      const count = Math.ceil(Math.max(2, lanes, (length / 124) * Math.max(1, lanes / 2)))
      const scale = Math.min(unit, r.w / (lanes * 2.1))
      for (let i=0; i<count; i++) {
        const driver = new Driver(r, tracks, junctions, this.cars.length+1, i)
        const group = this.cars.length % paint.length
        counts[group]++
        this.cars.push({driver, scale, group, matrix: new T.Matrix4()})
      }
    }
    if(ground&&frontages?.size){
      this.parking=new ParkingTraffic(ground,frontages,unit)
      this.parking.seed(this.cars)
    }
    for (const [i,n] of counts.entries()) {
      if (!n) continue
      const car = streetCar(paint[i])
      car.geometry.computeBoundingSphere()
      const batch = new T.InstancedMesh(car.geometry, car.material, n)
      batch.count = 0
      batch.frustumCulled = false
      batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
      this.root.add(batch)
      this.groups.push(batch)
    }
  }
  reserve(motion:Motion){
    this.parking?.reserve(motion)
    for(const car of this.cars){
      const {scale,driver}=car
      if(!car.position){
        const length=driver.track.at(-1)!.length
        for(let i=0;i<18;i++){
          const p=driver.lane()
          if(!motion.blocked(hull(car,p,2.4*scale,scale))&&!driver.junctions.some(j=>Math.hypot(j.x-p.x,j.z-p.z)<j.radius+2*scale)){
            car.position=p;break
          }
          driver.at=(driver.at+length*.381966)%length
        }
      }
      if(car.position)motion.put(hull(car,car.position,2.25*scale,.98*scale))
    }
  }
  tick(dt: number, blocked: Junction[], services?: {model: T.Object3D}[],motion?:Motion) {
    if(motion)this.parking?.update(dt/motion.unit)
    for (const car of this.cars) {
      const {driver,matrix,scale}=car
      if(motion){
        const start=car.position
        if(!start){matrix.makeScale(0,0,0);continue}
        const limit=(driver.route.limit??50)/3.6
        const elapsed=dt/motion.unit
        if(this.parking?.tick(car,motion,elapsed)){
          const p=car.position!
          matrix.makeRotationY(-p.angle).scale(this.uniform.setScalar(scale)).setPosition(p.x,p.y+.04,p.z)
          continue
        }
        let speed=Math.min(limit,(car.speed??0)+elapsed*2.9)
        if(this.parking)speed=this.parking.approachSpeed(driver,speed)
        const sample=(d:number)=>{
          const copy=Object.assign(Object.create(Driver.prototype) as Driver,driver)
          if(driver.turn)copy.turn={...driver.turn}
          return copy.tick(d/Math.max(.001,limit))
        }
        let copy:Driver|undefined,offset=0
        const follow=(d:number)=>{
          if(!copy){
            copy=Object.assign(Object.create(Driver.prototype) as Driver,driver)
            if(driver.turn)copy.turn={...driver.turn}
          }
          const jump=d-offset;offset=d
          return copy.tick(jump/Math.max(.01,(copy.route.limit??50)/3.6))
        }
        const sight=(speed*speed/9+4)*motion.unit
        let reach=sight
        if(!driver.turn)for(const j of driver.junctions){
          const a=j.links.find(l=>l.route===driver.route)
          if(!a||driver.last===j)continue
          const d=(a.at-driver.at)*driver.dir
          if(d>=0&&d<=j.radius+6*scale)reach=Math.max(reach,d+j.radius+6*scale)
        }
        const free=motion.gap(car,2.4*scale,1.02*scale,reach,follow)
        const gap=motion.entry(car,start,2.25*scale,sight,free)
        speed=Math.min(speed,Math.sqrt(Math.max(0,8*(gap/motion.unit-.2))))
        let p=start
        if(speed>0&&limit>0){
          const distance=Math.min(speed*dt,gap)
          if(motion.traverse(car,start,sample(distance),2.25*scale,.98*scale,'vehicle'))p=driver.tick(distance/limit)
          else speed=0
        }
        car.position=p;car.speed=speed
        matrix.makeRotationY(-p.angle).scale(this.uniform.setScalar(scale)).setPosition(p.x,p.y+.04,p.z)
        continue
      }
      const lead = !driver.turn && services?.length ? driver.lane() : undefined
      let wait = false
      if (lead && services) {
        const c = Math.cos(lead.angle), s = Math.sin(lead.angle)
        for (const {model} of services) {
          const dx = model.position.x-lead.x, dz = model.position.z-lead.z
          const gap = dx*c+dz*s
          if (gap>0 && gap<9*scale && Math.abs(lead.y-model.position.y)<1.5 && Math.abs(dx*s-dz*c)<2.1*scale) {
            wait = true
            break
          }
        }
      }
      if (!wait && !driver.turn && blocked.length) wait = blocked.some(j => j.links.some(l => {
        const gap = (l.at-driver.at)*driver.dir
        return l.route===driver.route && gap>=j.radius && gap<j.radius+6
      }))
      const p = wait ? lead ?? driver.lane() : driver.tick(dt)
      matrix.makeRotationY(-p.angle).scale(this.uniform.setScalar(scale)).setPosition(p.x,p.y+.04,p.z)
    }
    this.dirty = true
  }
  prepare(camera: T.Camera) {
    if (!this.root.visible || !this.cars.length) return
    camera.updateMatrixWorld()
    this.clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    if (!this.dirty && this.cameraMatrix.equals(this.clip)) return
    this.dirty = false
    this.cameraMatrix.copy(this.clip)
    this.frustum.setFromProjectionMatrix(this.clip)
    for (const group of this.groups) group.count = 0
    for (const car of this.cars) {
      if(!car.matrix.elements[5])continue
      const group = this.groups[car.group]
      this.bounds.copy(group.geometry.boundingSphere!).applyMatrix4(car.matrix)
      if (this.frustum.intersectsSphere(this.bounds)) group.setMatrixAt(group.count++, car.matrix)
    }
    for (const group of this.groups) {
      group.visible = group.count > 0
      if (group.visible) {
        group.instanceMatrix.clearUpdateRanges()
        group.instanceMatrix.addUpdateRange(0,group.count*16)
        group.instanceMatrix.needsUpdate = true
      }
    }
  }
}
