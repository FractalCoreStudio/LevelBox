import assert from 'node:assert/strict'
import {authoredProfile, beachPresets, bindTerrainPreview, coastSection} from '../src/terrain-preview'
import {drawBeach} from '../src/beach'
import {applyLandscape} from '../src/landscape'
import {generate, initial, STEP} from '../src/model'
import {selection, toolOptions} from '../src/ui'

// Minimal panel adapter for the headless model suite. Read controls from real
// inspector markup and dispatch real input events. No browser layout assertions.
function panelFor(markup:string){
  const slots=new Map<string,unknown>()
  const sliders=new Map<string,EventTarget & {valueAsNumber:number}>()
  const pressed=new Map<string,string>()
  const preview={innerHTML:''}
  for(const name of ['coast-preview','brush-preview'])
    if(markup.includes('class="'+name+'"'))slots.set('.'+name,preview)
  for(const [,key,value] of markup.matchAll(/<input [^>]*data-k="([^"]+)"[^>]*type="range"[^>]*value="([^"]+)"/g)){
    const slider=Object.assign(new EventTarget(),{valueAsNumber:Number(value)})
    slots.set('[data-k="'+key+'"]',slider)
    sliders.set(key,slider)
  }
  for(const [,id] of markup.matchAll(/data-a="beach-preset-([^"]+)"/g))
    slots.set('[data-a="beach-preset-'+id+'"]',{setAttribute(key:string,value:string){
      assert.equal(key,'aria-pressed');pressed.set(id,value)
    }})
  const panel={querySelector:(s:string)=>slots.get(s),querySelectorAll:()=>sliders.values()} as unknown as HTMLElement
  function slide(key:string,value:number){
    const slider=sliders.get(key)!
    slider.valueAsNumber=value
    slider.dispatchEvent(new Event('input'))
  }
  return {panel,preview,slide,pressed}
}

for(const size of [500,1000,2000,4000]){
  const unit=size/1000
  const map=generate({...initial,land:'flat',water:0,town:false,density:0,size})
  map.objects=[];map.routes=[];map.ground=undefined
  map.heights=map.heights.map((_,k)=>Math.max(-25,Math.min(20,(Math.floor(k/181)-90)*STEP*.33)))
  const draft=panelFor(toolOptions('water','beachPaint',false,unit,map))
  bindTerrainPreview(draft.panel,map)
  assert.match(draft.preview.innerHTML,/Schema/)
  assert.equal(draft.pressed.get('bay'),'true')
  draft.slide('sandWidth',19)
  assert.equal(draft.pressed.get('bay'),'false')
  assert.match(draft.preview.innerHTML,/Land 19 m/)
  const brush=panelFor(toolOptions('terrain','raise',false,unit,map))
  bindTerrainPreview(brush.panel,map)
  brush.slide('power',100);brush.slide('softness',0);brush.slide('radius',32)
  assert(brush.preview.innerHTML.includes('Ø '+64*unit+' m'))
  assert.match(brush.preview.innerHTML,/100,2\.00/)
  assert.doesNotMatch(brush.preview.innerHTML,/NaN|Infinity/)
  for(const preset of beachPresets){
    assert.equal(coastSection(preset,unit),coastSection(preset,1))
    const profile=authoredProfile(preset,unit)
    assert.deepEqual(profile,{width:preset.width/unit,shelf:preset.shelf/unit,drop:preset.drop/unit})
    const beach=drawBeach([{x:-120,z:0},{x:120,z:0}],profile)
    map.shapes=[beach];applyLandscape(map)
    const snapshot=JSON.stringify(map)
    const {panel,slide,preview,pressed}=panelFor(selection(beach,map,0))
    bindTerrainPreview(panel,map,beach.knots![0])
    assert.equal(pressed.get(preset.id),'true')
    assert.equal([...pressed.values()].filter(v=>v==='true').length,1)
    assert.match(preview.innerHTML,/Grundgelände/)
    const initialPreview=preview.innerHTML
    slide('drop',9.4)
    assert.notEqual(preview.innerHTML,initialPreview)
    assert.match(preview.innerHTML,/−9,4 m/)
    assert.doesNotMatch(preview.innerHTML,/NaN|Infinity|undefined/)
    assert.equal(JSON.stringify(map),snapshot)
  }
}
console.log('Terrain preview · draft, three presets, active anchor, brush strength and live input at 500–4000 m OK')
