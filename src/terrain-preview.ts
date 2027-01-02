import {beachSample, inland, type BeachProfile} from './beach'
import {clamp, height, lerp, onMap, type Point, type Project} from './model'

// Keep presets in metres. Only convert at the project boundary.
export const beachPresets = [
  {id:'bay', label:'Sandbucht', width:28, shelf:24, drop:3},
  {id:'steep', label:'Steilufer', width:5, shelf:8, drop:8},
  {id:'delta', label:'Flussdelta', width:45, shelf:72, drop:1.2},
] as const

const metres = (n:number) => Number(n.toFixed(1)).toLocaleString('de-DE')+' m'
export const matchesProfile = (a:BeachProfile,b:BeachProfile) =>
  a.width===b.width && a.shelf===b.shelf && Math.abs(a.drop-b.drop)<1e-6
export function authoredProfile(p:BeachProfile,unit:number):BeachProfile{
  return {width:p.width/unit,shelf:p.shelf/unit,drop:p.drop/unit}
}

export function beachPresetButtons(){
  return '<div class="coast-presets" role="group" aria-label="Strandprofil">'+
    beachPresets.map(p=>'<button type="button" data-a="beach-preset-'+p.id+'" data-tip="Land '+metres(p.width)+
      ' · Wasser '+metres(p.shelf)+' · Tiefe '+metres(p.drop)+'">'+p.label+'</button>').join('')+
    '</div><div class="coast-preview"></div>'
}

// Recover the terrain before procedural shapes. Never alter saved elevations.
// The section is a target at one anchor, not a reconstruction of other shapes,
// intersections, protected footprints or the transition beyond the profile.
function originalSection(map:Project, anchor:Point){
  const source=map.ground??map.heights
  const heights=map.landDelta?.length?source.slice():source
  for(const [index,delta] of map.landDelta??[])heights[index]-=delta
  const base={...map, heights, ground:heights}
  const n=inland(base,anchor)
  return (distance:number)=>{
    const x=anchor.x-distance*n.x, z=anchor.z-distance*n.z
    return onMap(base,x,z)?height(base,x,z):undefined
  }
}

export function coastSection(p:BeachProfile,unit:number,original?:ReturnType<typeof originalSection>){
  const profile=authoredProfile(p,unit)
  const coast=228*p.width/(p.width+p.shelf)
  const samples:{i:number;x:number;before:number;after:number}[]=[]
  for(let i=-32;i<=32;i++){
    const distance=i/32*(i<0?profile.width:profile.shelf)
    const ground=original?original(distance):-distance*.19
    if(ground===undefined)continue
    const {target,mix}=beachSample(profile,Math.abs(distance),ground,unit)
    samples.push({i,x:coast+228*distance/(profile.width+profile.shelf),before:ground*unit,after:lerp(ground,target,mix)*unit})
  }
  const levels=samples.flatMap(s=>original?[s.before,s.after]:[s.after])
  const top=Math.max(2,...levels), bottom=Math.min(-2,...levels)
  const y=(h:number)=>+(5+56*(top-h)/(top-bottom)).toFixed(2)
  const path=(key:'before'|'after')=>samples.map((s,i)=>
    (!i||samples[i-1].i!==s.i-1?'M':'L')+s.x.toFixed(2)+' '+y(s[key])).join('')
  const title='Zielprofil · '+metres(p.width)+' Land, '+metres(p.shelf)+' Wasser, '+metres(p.drop)+' tief'
  return `<div class="coast-caption"><span>Land ${metres(p.width)}</span><span>Wasser ${metres(p.shelf)}</span></div>
    <svg viewBox="0 0 228 66" role="img" aria-label="${title}">
      <title>${title}. Die Höhe ist überzeichnet. Andere Geländeformen, Gebäude und Wege können das Ergebnis verändern.</title>
      <rect x="${coast}" y="${y(0)}" width="${228-coast}" height="${66-y(0)}" fill="#63cafa27"/>
      <path d="M0 ${y(0)}H228 M${coast} 0V66" stroke="#82d8ee" stroke-opacity=".6" stroke-dasharray="3 3"/>
      ${original?'<path d="'+path('before')+'" fill="none" stroke="#aab1bb" stroke-width="1.5" stroke-dasharray="4 3"/>':''}
      <path d="${path('after')}" fill="none" stroke="#ffda88" stroke-width="2.25"/>
    </svg>
    <div class="coast-legend"><span>Zielprofil</span>${original?'<span class="original">Grundgelände</span>':'<span>Schema</span>'}<b>−${metres(p.drop)}</b></div>`
}

function brushSection(radius:number,power:number,softness:number){
  const curve=Array.from({length:101},(_,i)=>{
    const t=clamp((1-Math.abs(i-50)/50)/Math.max(.01,softness/100))
    return (i*2)+','+(32-30*power/100*t*t*(3-2*t)).toFixed(2)
  }).join(' ')
  return `<div>Pinselwirkung <span>Ø ${metres(2*radius)}</span></div>
    <svg viewBox="0 0 200 34" role="img" aria-label="Pinselstärke vom Rand zur Mitte und zurück">
      <path d="M0 32H200 M100 0V32" stroke="#636971" stroke-dasharray="3 3"/>
      <polygon points="0,32 ${curve} 200,32" fill="#b7f66a23"/>
      <polyline points="${curve}" fill="none" stroke="var(--green)" stroke-width="1.6"/>
    </svg>`
}

// Bind to the current panel only. Dragging a slider updates its diagram
// without rebuilding meshes, removing focus, or creating extra undo steps.
export function bindTerrainPreview(panel:HTMLElement,map:Project,anchor?:Point){
  const coast=panel.querySelector<HTMLElement>('.coast-preview')
  const brush=panel.querySelector<HTMLElement>('.brush-preview')
  if(!coast&&!brush)return
  const unit=map.settings.size/1000
  const read=(key:string)=>panel.querySelector<HTMLInputElement>('[data-k="'+key+'"]')!.valueAsNumber
  const original=coast&&anchor?originalSection(map,anchor):undefined
  const update=()=>{
    if(coast){
      const profile={width:read('sandWidth'),shelf:read('shelf'),drop:read('drop')}
      for(const preset of beachPresets)
        panel.querySelector('[data-a="beach-preset-'+preset.id+'"]')!.setAttribute('aria-pressed',String(matchesProfile(profile,preset)))
      coast.innerHTML=coastSection(profile,unit,original)
    }
    if(brush)brush.innerHTML=brushSection(read('radius')*unit,read('power'),read('softness'))
  }
  for(const slider of panel.querySelectorAll('.content input[type=range]'))slider.addEventListener('input',update)
  update()
}
