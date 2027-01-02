import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {copyFileSync,existsSync,mkdtempSync,readFileSync} from 'node:fs'
import {setTimeout as delay} from 'node:timers/promises'
import {readProject} from '../src/files'
import {build} from '../src/geometry'
import {stationPreview, stationChannel} from '../src/station-preview'

const kit='Unreal/UE59/LevelBox'
const dir=mkdtempSync('test-results/station-')
const fixture=kit+'/Examples/Nordhafen.levelbox.json'
copyFileSync(fixture,dir+'/source.json')
const project=readProject(readFileSync(fixture,'utf8'))
const o=project.objects.find(o=>o.id==='nordhafen')!
const before=JSON.stringify(project)
const world=build(project)
const snapshot=stationPreview(project,world,o,true)
assert.equal(snapshot.id,'nordhafen')
assert.equal(snapshot.cm,project.settings.size/10)
assert.equal(snapshot.origin[0],o.x*snapshot.cm)
assert.equal(snapshot.origin[1],o.z*snapshot.cm)
assert.deepEqual(new Set(snapshot.lines.map(l=>l[0])),new Set([0,1,2,3]))
assert(snapshot.lines.length<=384)
assert(snapshot.lines.every(([,a,b])=>[...a,...b].every(Number.isFinite)))
assert.equal(JSON.stringify(project),before)
const child=spawn(process.execPath,[kit+'/Generator/studio-bridge.cjs',dir],{stdio:'inherit',windowsHide:true})
const wait=async(predicate:()=>boolean)=>{
  for(let i=0;i<200;i++){
    if(predicate())return
    await delay(25)
  }
  assert.fail('Studio bridge timeout')
}
const nativeFetch=globalThis.fetch
try{
  await wait(()=>existsSync(dir+'/url.txt'))
  const url=readFileSync(dir+'/url.txt','utf8'),origin=new URL(url).origin
  const events=new EventTarget()
  Object.assign(globalThis,{window:events,location:{pathname:new URL(url).pathname}})
  globalThis.fetch=(path,init)=>nativeFetch(origin+path,{...init,headers:{...init?.headers,Origin:origin}})
  let selected=true
  const commands:string[]=[]
  const focus=()=>JSON.parse(readFileSync(dir+'/focus.json','utf8'))
  const refresh=stationChannel(()=>selected?snapshot:null,cmd=>commands.push(cmd.op),()=>assert.fail('Fetch failed'))
  await wait(()=>existsSync(dir+'/focus.json'))
  assert.deepEqual(focus(),{rev:1,station:snapshot})
  const command=(rev:number)=>events.dispatchEvent(new CustomEvent('levelbox-viewport',
    {detail:{rev,id:'nordhafen',op:'move',x:o.x+1,z:o.z}}))
  command(0)
  command(1)
  command(1)
  await wait(()=>focus().rev>1)
  assert.deepEqual(commands,['move'])
  const invalid=await nativeFetch(url+'/focus',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},
    body:JSON.stringify({rev:20,station:{...snapshot,id:'invalid/id'}})})
  assert.equal(invalid.status,400)
  assert.equal(focus().station.id,'nordhafen')
  selected=false
  refresh()
  await wait(()=>focus().station===null)
  for(const name of ['draft.json','transfer-1.json','revision.txt'])assert(!existsSync(dir+'/'+name))
  console.log('Station geometry, scoped bridge, stale and duplicate events, deselection and draft isolation passed.')
}finally{
  globalThis.fetch=nativeFetch
  child.kill()
}
