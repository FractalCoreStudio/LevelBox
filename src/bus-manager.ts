import {ArrowDown,ArrowUp,ArrowLeftRight,X,Plus,Trash2,Check} from 'lucide'
import {busTarget,type BusLine,type Project} from './model'
import {uid} from './planning'
import {lines} from './transit'
import {dialog,esc,icon} from './ui'
import type {View} from './view'
import './bus-manager.css'

export function manageLines(m:Project,v:View,save:(draft:BusLine[])=>void){
 const draft=structuredClone(m.busLines??[])
 const platforms=new Map<string,string>()
 for(const o of m.objects)if(o.kind==='stop'&&!o.taxi&&o.parent&&o.id&&!platforms.has(o.parent))platforms.set(o.parent,o.id)
 for(const line of draft)line.stops=[...new Set(line.stops.map(id=>platforms.get(id)??id))]
 const stops=m.objects.filter(o=>o.id&&busTarget(o)&&!platforms.has(o.id))
 const opts=new Map(stops.map((o,i)=>[o.id!,o.label?.trim()||(o.kind==='station'?'Bahnhof':o.kind==='konbini'?'Konbini':'Haltestelle')+' '+(i+1)]))
 const box=document.querySelector('dialog')!
 let active=0
 const create=()=>{active=draft.length;draft.push({id:'bus'+uid(),name:'Linie '+(active+1),stops:[]})}
 if(!draft.length)create()
 dialog('<section id="bus-manager"></section>','Buslinien')
 const el=box.querySelector<HTMLElement>('#bus-manager')!
 function render(message=''){
   const d=draft[active]
   const op=(key:string,label:string,svg:Parameters<typeof icon>[0],disabled=false,text=false)=>
    '<button data-line="'+key+'" title="'+label+'" aria-label="'+label+'" '+(disabled?'disabled':'')+'>'+icon(svg,16)+(text?label:'')+'</button>'
   el.innerHTML=(d?'<div class="bm-row"><select aria-label="Linie" id="bm-route">'+draft.map((r,i)=>'<option value="'+i+'" '+(i===active?'selected':'')+'>'+esc(r.name)+'</option>').join('')+'</select>'+
    op('add','Neue Linie',Plus,draft.length>=8)+op('delete','Linie entfernen',Trash2)+'</div>'+
    '<input aria-label="Linienname" maxlength="60" value="'+esc(d.name)+'"/>'+
    '<div class="bm-stops">'+d.stops.map((id,i)=>'<div class="bm-row"><b>'+(i+1)+'</b><span>'+esc(opts.get(id)??'Haltestelle fehlt')+'</span>'+
     op('up'+i,'Früher',ArrowUp,!i)+op('down'+i,'Später',ArrowDown,i===d.stops.length-1)+op('del'+i,'Entfernen',X)+'</div>').join('')+'</div>'+
    '<select aria-label="Halt hinzufügen" id="bm-stop" '+(d.stops.length>=40?'disabled':'')+'><option value="">+ Halt hinzufügen</option>'+
    [...opts].filter(([id])=>!d.stops.includes(id)).map(([id,name])=>'<option value="'+esc(id)+'">'+esc(name)+'</option>').join('')+'</select>'+
    '<div class="bm-row">'+op('reverse','Richtung tauschen',ArrowLeftRight,d.stops.length<2,true)+'<label><input type="checkbox" '+(d.enabled!==false?'checked':'')+'> Aktiv</label></div>'+
    '<small>'+(opts.size<2?'Platziere mindestens zwei Bushaltestellen an verbundenen Straßen.':d.stops.length>=2?'Automatische Rückfahrt · '+d.stops.slice().reverse().map(id=>esc(opts.get(id)??'?')).join(' → '):'Wähle mindestens zwei Halte in der Reihenfolge der Hinfahrt.')+'</small>':
    '<small>Ohne eigene Linie folgt der Bus wieder der automatisch erstellten Route.</small>'+op('add','Neue Linie',Plus,false,true))+
    '<output role="alert">'+esc(message)+'</output>'+op('save',draft.length?'Linien übernehmen':'Automatik übernehmen',Check,false,true)
 }
 el.oninput=e=>{
  const t=e.target as HTMLInputElement
  if(t.type==='text'){
    draft[active].name=t.value
    el.querySelector<HTMLSelectElement>('#bm-route')!.options[active].textContent=t.value
  }
  if(t.type==='checkbox')draft[active].enabled=t.checked
 }
 el.onchange=e=>{
  const t=e.target as HTMLSelectElement
  if(t.id==='bm-route'){active=+t.value;render()}
  if(t.id==='bm-stop'&&t.value){draft[active].stops.push(t.value);render()}
 }
 el.onclick=e=>{
  const key=(e.target as Element).closest('button')?.dataset.line
  if(!key)return
  const d=draft[active],match=key.match(/^(up|down|del)(\d+)$/)
  if(match){
    const i=+match[2],id=d.stops.splice(i,1)[0]
    if(match[1]!=='del')d.stops.splice(i+(match[1]==='up'?-1:1),0,id)
  }
  if(key==='reverse')d.stops.reverse()
  if(key==='add'&&draft.length<8)create()
  if(key==='delete'){draft.splice(active,1);active=Math.max(0,active-1)}
  if(key==='save'){
    const valid=lines({...m,busLines:draft.map(d=>({...d,enabled:true}))},v.world.tracks,v.world.junctions,v.world.access.parkingMouths)
    for(const [i,r] of draft.entries()){
      r.name=r.name.trim()
      if(!r.name||r.stops.length<2||!valid.some(l=>l.id===r.id)){
        active=i;render(!r.name?'Bitte einen Namen eingeben.':r.stops.length<2?'Es fehlen Haltestellen.':'Keine durchgehende Route. Prüfe Zufahrten und Abstand zur Kreuzung.');return
      }
    }
    box.close();save(draft);return
  }
  render()
 }
 render()
}
