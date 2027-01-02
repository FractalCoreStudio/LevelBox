import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {PerspectiveCamera} from 'three'
import {readProject} from '../src/files'
import {build,railcar,stationFloor} from '../src/geometry'
import {RailPassenger} from '../src/rail-passenger'
import {services} from '../src/railway'
import {dist} from '../src/model'
import type {View} from '../src/view'

const project=readProject(readFileSync('Unreal/UE59/LevelBox/Examples/Lindenhafen.levelbox.json','utf8'))
const world=build(project)
const trains=services(project,world.tracks,world.junctions).map(train=>({
  train,cars:Array.from({length:train.count},(_,i)=>railcar(!i,i===train.count-1,0x405099,train.wheelOffset))
}))
const eye=new PerspectiveCamera()
const v={project,world,trains,running:true,hidden:new Set(),eye,held:new Set(),railRate:1,
  drive:{leave(){},enter(_:unknown,mode:string,p:typeof eye.position,y:number){
    assert.equal(mode,'walk')
    assert.equal(stationFloor(world.stations,p,y),y)
    eye.position.copy(p);eye.position.y+=1700/project.settings.size
    return ''
  }},walk(){}} as unknown as View
const passenger=new RailPassenger(v)
assert(trains.length)
function tick(){
  for(const {train,cars} of trains){
    train.tick(.1)
    cars.forEach((car,i)=>{
      const d=((cars.length-1)/2-i)*train.pitch
      const a=train.sample(d-train.pitch*.31),b=train.sample(d+train.pitch*.31),p=train.sample(d)
      car.position.set((a.x+b.x)/2,Math.max(p.y,(a.y+b.y)/2)+p.railTop,(a.z+b.z)/2)
      car.rotation.set(0,-Math.atan2(b.z-a.z,b.x-a.x),Math.atan2(b.y-a.y,dist(a,b)),'YXZ')
      car.scale.set(train.pitch/16,train.height/4.62,train.width/4.5)
    })
  }
  passenger.tick(.1)
}
tick()
assert.equal(passenger.board({x:0,z:0},false,0),'')
const standing=eye.position.y
passenger.seat()
assert(passenger.seated&&eye.position.y<standing)
passenger.seat()
assert(!passenger.seated)
let stops=0,moving=false,arrived=false
for(let i=0;i<2000&&stops<2;i++){
  const before=eye.position.clone()
  tick()
  const t=trains[0].train
  if(t.speed>1){
    assert(!passenger.canExit()&&passenger.alight())
    assert(eye.position.distanceTo(before)>.01)
    moving=true
  }
  if(!t.current)arrived=false
  if(t.current&&!arrived&&passenger.canExit()){
    const name=t.current.label
    assert.equal(passenger.alight(),'')
    assert(!passenger.riding)
    assert(passenger.canBoard())
    eye.position.y-=12
    assert(!passenger.canBoard())
    eye.position.y+=12
    assert.equal(passenger.board(eye.position,true),'')
    assert.equal(passenger.riding,trains[0])
    arrived=true;stops++
    console.log(name,'board/alight OK')
  }
}
assert(moving)
assert.equal(stops,2)
passenger.leave()
assert(!passenger.riding)
