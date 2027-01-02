import assert from 'node:assert/strict'
import {generate,initial,height} from '../src/model'
import {landHit} from '../src/land-pick'
import {applyLandscape,makeShape} from '../src/landscape'
import {readProject} from '../src/files'
const base=generate({...initial,land:'flat',town:false,density:0})
const ridge=makeShape('ridge',[{x:-90,z:0,peak:60},{x:90,z:0,peak:100}],13,120)
base.shapes=[ridge]
applyLandscape(base)
const p={x:55,z:50}
assert.deepEqual(landHit(base,p,3),{route:ridge,index:1})
assert(!landHit(base,p,3,new Set(['terrain'])))
const old=height(base,p.x,p.z)
ridge.flank=280;ridge.ruggedness=0
applyLandscape(base)
assert(height(base,p.x,p.z)<old)
const boundary=[{x:-55,z:-50},{x:55,z:-50},{x:55,z:50},{x:-55,z:50}]
const forest=makeShape('woods',boundary,11)
base.shapes.push(forest)
const center={x:0,z:0}
const hit=landHit(base,center,2)
assert(hit&&'route' in hit&&hit.route===forest)
const lake=makeShape('pond',boundary,12)
lake.depth=15;lake.bank=25
base.shapes=[lake]
applyLandscape(base)
assert.equal(height(base,0,0),-15)
const saved=readProject(JSON.stringify(base))
assert.deepEqual(landHit(saved,center,2),{route:saved.shapes![0],index:0})
saved.shapes![0].bank=-10
assert.throws(()=>readProject(JSON.stringify(saved)))
base.shapes=[]
applyLandscape(base)
assert.equal(height(base,0,0),12)
const valley=generate({...initial,town:false,land:'valley',density:0})
const river=valley.routes.find(o=>o.kind==='river')!
const r=landHit(valley,river.points[10],1)
assert(r&&'route' in r&&r.route===river)
console.log('Terrain selection, overlapping shapes, ridge, lake profiles and save validation OK')
