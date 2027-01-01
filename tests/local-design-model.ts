import { strict as assert } from 'node:assert'
import { generate, initial, type Quest, type Item } from '../src/model'
import { build } from '../src/geometry'
import { readProject } from '../src/files'
import { editVisit, facadeProp } from '../src/local-design'
import { footprint } from '../src/planning'
import { WalkMap, person } from '../src/people'

const m = generate({ ...initial, land:'flat', town:false, density:0 })
const home:Item = { kind:'house', role:'home', id:'h1', angle:0, style:0, w:16, d:14, h:10, x:-50, z:-12 }
const shop:Item = { ...home, kind:'shop', id:'s1', role:'shop', x:50 }
m.objects = [home,shop]
m.routes = [{ kind:'foot', id:'f1', w:5, points:[{ x:-64,z:2 },{ x:64,z:2 }] }]
const world=build(m)
assert(new WalkMap(m,world.tracks,world.junctions,world.access).connected(home,shop))
m.people=[{...person(m,home),goal:shop.id!,role:'vendor'}]
const bench=facadeProp(m,world,shop,'bench',()=>true)
assert(bench && !footprint(shop,bench,.3))
m.objects.push(bench)
const lamp=facadeProp(m,world,shop,'lamp',()=>true)
assert(lamp && !footprint(bench,lamp,.4))
assert(!facadeProp(m,world,shop,'lamp',()=>false))
m.objects.push(lamp)
const q:Quest={ id:'q1', name:'Einkauf', steps:['h1','s1','h1'], notes:['Aufbruch','Kaufen','Heimkehr'] }
m.quests=[q]
editVisit(q,1,1)
assert.deepEqual(q.steps,['h1','h1','s1'])
assert.deepEqual(q.notes,['Aufbruch','Heimkehr','Kaufen'])
editVisit(q,2,-1)
editVisit(q,2,1)
editVisit(q,1,0)
assert.deepEqual(q.notes,['Aufbruch','Heimkehr'])
delete q.notes
editVisit(q,0,1)
assert.deepEqual(q.notes,['',''])
const restored=readProject(JSON.stringify(m))
assert.deepEqual(restored.quests,m.quests)
assert.deepEqual(restored.people,m.people)
assert.equal(restored.objects.length,4)
console.log('Local design: accessible workplace, entrance clearance, quest notes and project round-trip passed')
