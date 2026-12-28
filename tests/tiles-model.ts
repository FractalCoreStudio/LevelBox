import assert from 'node:assert/strict'
import { generate, initial, plotsOf } from '../src/model'
import { generateTile, paintLots } from '../src/tiles'

const m=generate({...initial,land:'flat',town:false,density:0,seed:77})
const base=m.heights.slice()
generateTile(m,[1,0],{land:'mountains',relief:30,seed:912,trees:false,roads:true,houses:true})
assert(plotsOf(m).some(([x,z])=>x===1&&z===0))
assert.equal(m.tiles?.settings?.['1,0']?.seed,912)
assert(m.routes.some(r=>r.id==='tile1x0road'))
assert(m.objects.some(o=>o.source==='tile1x0road'))
assert.deepEqual(m.heights.slice(0,181),base.slice(0,181))
const kept=m.objects.filter(o=>o.source==='tile1x0road').length
generateTile(m,[1,0],{trees:false,roads:true,houses:true})
assert.equal(m.objects.filter(o=>o.source==='tile1x0road').length,kept)
assert.equal(m.routes.filter(r=>r.id==='tile1x0road').length,1)

const painted=generate({...initial,land:'flat',town:false,density:0,seed:88})
painted.heights.fill(12)
painted.routes.push({kind:'road',id:'main',w:12,points:[{x:-300,z:0},{x:300,z:0}]})
const count=paintLots(painted,{x:0,z:30},110,'house',false)
assert(count>0)
assert(painted.objects.every(o=>o.kind==='house'))
const added=paintLots(painted,{x:0,z:30},100,'shop',true)
assert(added>0)
assert.equal(painted.routes.length,2)
console.log('Tile regeneration, local options and street lot painting OK')
