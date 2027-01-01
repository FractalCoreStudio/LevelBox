import { ArrowLeft, ChevronUp, ChevronDown, Crosshair, LocateFixed, Plus, SlidersHorizontal, X, Check, UserRoundPlus, Trash2, Focus, type IconNode } from 'lucide'
import { clamp, dist, height, onMap, roadDistance, roles, type Project, type Point, type Entity, type Item, type ObjectKind, type Quest } from './model'
import { isBuilding, footprint, uid } from './planning'
import { person, destination, dwelling } from './people'
import { lampAngle } from './fixtures'
import { assetDefaults } from './metrics'
import { esc, icon, names } from './ui'
import type { View } from './view'
import './local-design.css'

type LocalAPI = {
  project: () => Project
  selected: () => Entity | null
  view: View
  tool: () => string
  checkpoint: () => void
  commit: () => void
  select: (o: Item | null) => void
  choose: (kind: ObjectKind) => void
  notify: (message: string) => void
}

const title = (o: Item) => o.label?.trim() || names[o.kind][0]
const shopSite = (o: Item) => ['shop','konbini','tower','house','fuel'].includes(o.kind)
const option = (key: string, label: string, current?: string) =>
  `<option value="${esc(key)}"${key === current ? ' selected' : ''}>${esc(label)}</option>`
const control = (key: string, shape: IconNode, label: string, compact = false, disabled = false) =>
  `<button type="button" data-local="${key}" title="${esc(label)}" aria-label="${esc(label)}"${disabled ? ' disabled' : ''}>${icon(shape,16)}${compact ? '' : esc(label)}</button>`
const palette = (list: ObjectKind[]) => `<div class="ld-grid">${list.map(kind => control('place-' + kind, names[kind][1], names[kind][0])).join('')}</div>`

/** Keep the designer's note attached to the same visit, including repeated destinations. */
export function editVisit(q: Quest, index: number, move: -1 | 0 | 1) {
  const pos = index + move
  if (index < 0 || pos < 0 || index >= q.steps.length || pos >= q.steps.length) return
  q.notes = q.steps.map((_, i) => q.notes?.[i] ?? '')
  for (const list of [q.steps, q.notes]) {
    const [item] = list.splice(index, 1)
    if (move) list.splice(pos, 0, item)
  }
}

export function facadeProp(m: Project, world: View['world'], building: Item, kind: 'lamp'|'bench', contains: (p: Point) => boolean) {
  const entry = world.access.doors.get(building)
  const dims = assetDefaults(m.settings.size,kind)
  if (!entry || !dims) return
  const { angle, door } = entry
  const c = Math.cos(angle), s = Math.sin(angle), u = 1000/m.settings.size
  const clearance = Math.hypot(dims.w, dims.d)/2 + u*.22
  const graded = world.graded
  for (const side of kind === 'bench' ? [1,-1] : [-1,1]) {
    for (const along of [3.3,4.7,6.1]) {
      const advance = clearance + .35*u
      const x = door.x + along*side*c*u - advance*s
      const z = door.z + along*side*s*u + advance*c
      const p = {x,z}
      if (!contains(p) || !onMap(m,x,z) || m.objects.some(o => footprint(o,p,clearance))) continue
      if (m.routes.some(r => r.points.length > 1 && roadDistance(r,p) < clearance)) continue
      if (world.access.spans.some(span => {
        const {a,b} = span
        const dx = b.x-a.x, dz = b.z-a.z
        const t = clamp(((x-a.x)*dx + (z-a.z)*dz)/(dx*dx + dz*dz || 1),0,1)
        return Math.hypot(x-a.x-t*dx,z-a.z-t*dz) < clearance + span.width/2
      })) continue
      const y = height(graded,x,z)
      if (y < .15 || [0,1,2,3].some(i => {
        const px = x+Math.cos(i*Math.PI/2)*clearance, pz = z+Math.sin(i*Math.PI/2)*clearance
        return !onMap(m,px,pz) || Math.abs(height(graded,px,pz)-y) > .15*u
      })) continue
      return {id:'o'+uid(), kind, ...p, ...dims, style:.5, angle:kind === 'lamp' ? lampAngle(m,p,angle) : angle}
    }
  }
}

export function createLocalDesign(api: LocalAPI) {
  const {view} = api
  const inspector = document.querySelector<HTMLElement>('#inspector')!
  const panel = document.createElement('section')
  panel.className = 'surface'
  panel.id = 'local-design-panel'
  panel.setAttribute('aria-label','Lokaler Levelentwurf')
  const ring = document.createElementNS('http://www.w3.org/2000/svg','svg')
  ring.id = 'local-design-area'
  ring.setAttribute('aria-hidden','true')
  const edge = document.createElementNS(ring.namespaceURI,'polygon')
  ring.append(edge)
  let enabled = false, picking = false, properties = false
  let center: Point = {x:0,z:0}, radius = 120, tab = 'sites', questId = ''
  let oldFocus = view.focus.clone(), oldZoom = view.zoom
  let markers: View['questStops'] = []
  const metres = () => api.project().settings.size/1000
  const inRange = (o: Point) => dist(o,center)*metres() <= radius
  const current = () => {
    const o = api.selected()
    return o && 'x' in o && api.project().objects.includes(o) ? o : undefined
  }
  const places = () => api.project().objects.filter(o => isBuilding(o) && inRange(o))
    .sort((a,b) => dist(a,center)-dist(b,center))
  const quest = () => api.project().quests?.find(q => q.id === questId) ?? api.project().quests?.[0]
  const setPressed = () => document.querySelector('[data-a="local-design"]')?.setAttribute('aria-pressed',String(enabled))
  const small = () => view.canvas.clientWidth < 860
  function outline() {
    if (!enabled) return
    const radiusUnits = radius/metres()
    const projected = view.focus.clone()
    const w = view.canvas.clientWidth, h = view.canvas.clientHeight
    const points = []
    for (let i=0;i<80;i++) {
      const theta = i*Math.PI/40
      const x = center.x + radiusUnits*Math.cos(theta), z = center.z + radiusUnits*Math.sin(theta)
      projected.set(x,Math.max(0,height(view.world.graded,x,z))+.2,z).project(view.camera)
      points.push(`${((1+projected.x)*w/2).toFixed(1)},${((1-projected.y)*h/2).toFixed(1)}`)
    }
    edge.setAttribute('points',points.join(' '))
  }
  const priorHUD = view.updateHUD
  view.updateHUD = () => { priorHUD(); outline() }
  function focus(p: Point) {
    center = {x:p.x,z:p.z}
    view.followTrain = false
    view.focus.set(p.x,Math.max(0,height(view.world.graded,p.x,p.z)),p.z)
    const w = view.canvas.clientWidth, h = view.canvas.clientHeight
    const fit = Math.min(w-(small()?68:inspector.offsetWidth+140),h-115)*.8
    if (fit>0 && view.scale>0) view.zoom = clamp(view.zoom*fit*metres()/(2*radius*view.scale),1,60)
    view.position()
  }
  function showSites(o: Item|undefined, nearby: Item[]) {
    const selected = o && isBuilding(o) && inRange(o) ? o : undefined
    const rows = nearby.map((b,i) => option(b.id!,`${i+1} · ${title(b)} · ${Math.round(dist(b,center)*metres())} m`,selected?.id)).join('')
    let body = `<label>Gebäude im Umkreis · ${nearby.length}<select name="site"><option value="">Ort auswählen …</option>${rows}</select></label>`
    if (selected) {
      const place = selected
      const role = roles[place.role ?? 'decor']
      const door = view.world.access.doors.get(place)
      body += `<div class="ld-row"><strong>${esc(role)}</strong>${control('properties', SlidersHorizontal, 'Eigenschaften')}</div>`
      if (door) body += door.link ? '<small class="ld-ok">Eingang am Wegenetz</small>' : '<small class="ld-warn">Eingang ohne Weganschluss</small>'
      if (shopSite(place)) body += vendorForm(place)
    } else {
      const closest = nearby.find(o=>o.role === 'shop') ?? nearby[0]
      if (closest) body += control('near',names[closest.kind][1],`${title(closest)} auswählen`)
      else body += '<small>Kein Gebäude im Umkreis. Erweitere den Radius oder platziere einen neuen Ort.</small>'
    }
    return body + '<b>Gebäude platzieren</b>' + palette(['house','shop','konbini'])
  }
  function vendorForm(o: Item) {
    const m = api.project()
    if (m.people?.some(n=>n.home===o.id)) return '<small>Hier wohnt bereits jemand. Vor einem Umbau zum Geschäft zuerst den Wohnort ändern.</small>'
    const vendor = m.people?.find(n=>n.role==='vendor' && n.goal===o.id)
    if (!vendor && (m.people?.length ?? 0)>=128) return '<small>Das Personenlimit ist erreicht.</small>'
    const homes = m.objects.filter(h=>h!==o && dwelling(h) && h.id)
      .sort((a,b)=>dist(a,o)-dist(b,o)).filter(h=>view.crowd.navigation.connected(h,o))
    if (!homes.length) return '<small class="ld-warn">Für den Verkauf fehlt ein zu Fuß erreichbares Wohnhaus. Prüfe Eingänge und Gehwege.</small>'
    const origin = homes.find(h=>h.id===vendor?.home) ?? homes[0]
    const time = (n:string,label:string,h:number) => `<label>${label}<input type="number" min="0" max="23" required name="${n}" value="${h}"></label>`
    return `<form data-edit="vendor"><b>${vendor?'Verkauf bearbeiten':'Geschäft einrichten'}</b>
      <label>Ladenname<input name="label" maxlength="60" required value="${esc(title(o))}"></label>
      <label>Verkäufer/in<input name="worker" maxlength="40" required value="${esc(vendor?.name??'')}" placeholder="Name"></label>
      <label>Wohnort am Wegenetz<select name="home">${homes.map((h,i)=>option(h.id!,`${i+1} · ${title(h)} · ${Math.round(dist(o,h)*metres())} m`,origin.id)).join('')}</select></label>
      <div class="ld-row">${time('start','Beginn · Uhr',vendor?.start??8)}${time('end','Ende · Uhr',vendor?.end??18)}</div>
      <button class="ld-primary">${icon(vendor ? Check : UserRoundPlus,16)}${vendor?'Änderungen speichern':'Verkauf einrichten'}</button></form>`
  }
  function showSet(o: Item|undefined) {
    const objects = api.project().objects.filter(inRange)
    let html = '<b>Ausstattung platzieren</b>' + palette(['bench','lamp','signpost','tree','rock','plaza'])
    if (o && isBuilding(o) && inRange(o) && view.world.access.doors.has(o)) {
      html += `<b>Am Eingang · ${esc(title(o))}</b>`
      for (const kind of ['bench','lamp'] as const) {
        const door = view.world.access.doors.get(o)!.door
        const exists = objects.some(a=>a.kind===kind && dist(a,door)*metres()<8)
        html += exists ? `<small class="ld-ok">${names[kind][0]} im Eingangsbereich vorhanden</small>` :
            control('auto-'+kind,names[kind][1],names[kind][0]+' am Eingang ergänzen')
      }
    } else html += '<small>Wähle ein Gebäude mit Eingang für passende Vorschläge.</small>'
    const props = objects.filter(a=>['bench','lamp','signpost','rock','tree'].includes(a.kind)).sort((a,b)=>dist(a,center)-dist(b,center))
    if (props.length) html += `<label>Ausstattung im Umkreis · ${props.length}<select name="site"><option value="">Objekt auswählen …</option>${props.slice(0,100).map((a,i)=>option(a.id!,`${i+1} · ${title(a)} · ${Math.round(dist(a,center)*metres())} m`,o?.id)).join('')}</select></label>`
    if (o && inRange(o)) html += control('properties',SlidersHorizontal,'Eigenschaften')
    return html
  }
  function showFlow(q: Quest|undefined, o: Item|undefined, nearby: Item[]) {
    let html = `<form data-edit="new" class="ld-row"><input aria-label="Neue Questlinie" name="name" required maxlength="60" placeholder="Neue Questlinie"><button class="ld-primary" title="Questlinie anlegen" aria-label="Questlinie anlegen">${icon(Plus,17)}</button></form>`
    if (!q) return html
    html += `<label>Questlinie<select name="quest">${api.project().quests!.map(a=>option(a.id,a.name,q.id)).join('')}</select></label>`
    const sites = nearby.filter(destination)
    if (sites.length) html += `<form class="ld-row" data-edit="add"><select name="visit" aria-label="Nächster Ort im Umkreis">${sites.map((a,i)=>option(a.id!,`${i+1} · ${title(a)} · ${Math.round(dist(a,center)*metres())} m`,o?.id)).join('')}</select><button title="Ort anhängen" aria-label="Ort anhängen">${icon(Plus,17)}</button></form>`
    else html += '<small>Im Umkreis fehlt ein nutzbarer Questort.</small>'
    if (!q.steps.length) return html
    const byId = new Map(api.project().objects.map(a=>[a.id,a]))
    const visits = q.steps.map(id=>byId.get(id))
    markers = view.questStops = visits
    let length=0, issues=0
    const rows = visits.map((a,i)=>{
      const prev = visits[i-1]
      const missing = !a || !destination(a)
      const connected = !missing && view.crowd.navigation.connected(prev ?? a,a)
      const issue = missing ? 'Ort fehlt oder ist Kulisse' : !connected ? (prev ? 'Kein Fußweg zum vorigen Ort' : 'Zugang prüfen') : ''
      if (issue) issues++
      if (a && prev) length += dist(a,prev)*metres()
      return `<div class="ld-step"><div class="ld-row">
        <button type="button" class="ld-stop" data-local="jump-${i}"${a?'':' disabled'}><i>${i+1}</i><span>${a?esc(title(a)):'Ort fehlt'}</span></button>
        ${control('up-'+i,ChevronUp,'Nach oben',true,!i)}
        ${control('down-'+i,ChevronDown,'Nach unten',true,i===q.steps.length-1)}
        ${control('remove-'+i,Trash2,'Aus Quest entfernen',true)}
        </div>${issue?`<small class="ld-warn">${issue}</small>`:''}
        <form class="ld-row" data-edit="note" data-index="${i}"><input name="note" aria-label="Notiz für Ort ${i+1}" maxlength="200" value="${esc(q.notes?.[i]??'')}" placeholder="Was passiert hier?"><button aria-label="Notiz speichern" title="Notiz speichern">${icon(Check,15)}</button></form></div>`
    }).join('')
    return html + `<small class="${issues?'ld-warn':'ld-ok'}">${Math.round(length)} m Luftlinie · ${issues?issues+' Hinweise':'Zu Fuß erreichbar'}</small>` + rows
  }
  function refresh() {
    setPressed()
    if (!enabled) return
    const scroll = inspector.scrollTop
    if (view.questStops === markers) view.questStops = []
    const o = current()
    const compact = properties || !['select','pan'].includes(api.tool()) || !!(api.selected() && !o)
    panel.classList.toggle('ld-compact',compact)
    panel.innerHTML = `<div class="ld-head">${compact?control('return',ArrowLeft,'Zurück zum Entwurf'):icon(Focus,19)+'<strong>Lokaler Entwurf</strong>'}${control('close',X,'Lokalen Entwurf verlassen',true)}</div>`
    if (!compact) {
      const nearby = places()
      const mode = (id: string, label: string) => `<button type="button" data-local="tab-${id}" aria-pressed="${tab===id}">${label}</button>`
      panel.insertAdjacentHTML('beforeend',`<div class="ld-main">
        <div class="ld-row">${control('pick',Crosshair,picking?'Abbrechen':'Mitte setzen')}${control('focus',LocateFixed,'Bereich fokussieren',true)}
        ${control('center',Focus,'Auswahl zentrieren',true,!o)}</div>
        <label class="ld-row">Radius<input aria-label="Radius in Metern" name="radius" type="range" min="20" max="350" step="10" value="${radius}" style="--pct:${(radius-20)/3.3}%"><output>${radius} m</output></label>
        ${picking?'<small class="ld-ok">Mittelpunkt auf der Karte anklicken.</small>':''}
        <div class="ld-tabs">${mode('sites','Orte')}${mode('set','Szene')}${mode('flow','Quest')}</div>
        ${o&&!inRange(o)?control('center',LocateFixed,'Zur Auswahl wechseln'):''}
        ${tab==='sites'?showSites(o,nearby):tab==='set'?showSet(o):showFlow(quest(),o,nearby)}</div>`)
    }
    inspector.prepend(panel)
    inspector.scrollTop = scroll
    outline()
    if (!compact) view.outline(api.selected())
  }
  function commit(change:()=>void) {
    api.checkpoint()
    change()
    api.commit()
  }
  function select(o: Item) {
    if (!inRange(o)) focus(o)
    api.select(o)
  }
  panel.addEventListener('submit',e=>{
    e.preventDefault()
    const form = e.target as HTMLFormElement, data = new FormData(form)
    const value = (name:string) => String(data.get(name)??'').trim()
    const q = quest(), m = api.project(), o = current()
    switch (form.dataset.edit) {
      case 'vendor': {
        const home = m.objects.find(h=>h.id===value('home'))
        const start = +value('start'), end = +value('end')
        if (!o?.id || !home?.id || home === o || !dwelling(home) || !view.crowd.navigation.connected(home,o)) return
        if (!value('label') || !value('worker') || start===end) return api.notify('Ladenname, Person und unterschiedliche Dienstzeiten angeben.')
        const existing = m.people?.find(n=>n.role==='vendor' && n.goal===o.id)
        commit(()=>{
          const n = existing ?? person(m,home)
          o.role='shop'
          o.label=value('label')
          Object.assign(n,{name:value('worker'),role:'vendor',home:home.id,goal:o.id,start,end,enabled:true})
          if (!existing) (m.people??=[]).push(n)
        })
        api.notify('Verkauf mit geprüftem Arbeitsweg gespeichert.')
        break
      }
      case 'new': {
        const name = value('name')
        if (!name) return
        questId = 'q'+uid()
        commit(()=> (m.quests??=[]).push({name,id:questId,steps:[],notes:[]}))
        break
      }
      case 'add': {
        const id = value('visit')
        if (!q || !places().some(p=>p.id===id && destination(p))) return
        commit(()=>{
          q.notes=q.steps.map((_,i)=>q.notes?.[i]??'')
          q.steps.push(id)
          q.notes.push('')
        })
        break
      }
      case 'note': {
        const i = Number(form.dataset.index)
        if (q && q.steps[i] && (q.notes?.[i]??'')!==value('note')) commit(()=>{
          q.notes=q.steps.map((_,j)=>j===i?value('note'):q.notes?.[j]??'')
        })
      }
    }
  })
  panel.addEventListener('input',e=>{
    const f = e.target as HTMLInputElement
    if (f.name==='radius') {
      radius = +f.value
      f.style.setProperty('--pct',(radius-20)/3.3+'%')
      panel.querySelector('output')!.textContent=radius+' m'
      outline()
    }
  })
  panel.addEventListener('change',e=>{
    const f = e.target as HTMLInputElement
    if (f.name==='radius') { focus(center); refresh() }
    if (f.name==='quest') { questId=f.value; refresh() }
    if (f.name==='site') {
      const o = api.project().objects.find(o=>o.id===f.value)
      if (o) select(o)
    }
  })
  panel.addEventListener('click',e=>{
    const cmd=(e.target as Element).closest('button')?.dataset.local
    if (!cmd) return
    const [action,arg] = cmd.split('-')
    const o=current(), m=api.project(), q=quest()
    if (action!=='pick') picking=false
    switch (action) {
      case 'close': return close()
      case 'return': properties=false; api.select(o??null); break
      case 'properties': properties=true; break
      case 'tab': tab=arg; break
      case 'focus': focus(center); break
      case 'center': if (o) focus(o); break
      case 'pick':
        picking=!picking
        if (small() && picking) inspector.classList.remove('open')
        if (picking) api.notify('Mittelpunkt setzen · Esc bricht ab.')
        break
      case 'near': {
        const list=places(), place=list.find(p=>p.role==='shop')??list[0]
        if (place) select(place)
        break
      }
      case 'jump': {
        const a=m.objects.find(p=>p.id===q?.steps[+arg])
        if (a) { focus(a); select(a) }
        break
      }
      case 'place':
        api.choose(arg as ObjectKind)
        if (small()) inspector.classList.remove('open')
        break
      case 'up': case 'down': case 'remove':
        if (q) commit(()=>editVisit(q,+arg,action==='up'?-1:action==='down'?1:0))
        return
      case 'auto': {
        if (!o || (arg!=='bench' && arg!=='lamp')) return
        if (m.objects.length>=15000) return api.notify('Objektlimit erreicht.')
        const prop=facadeProp(m,view.world,o,arg,inRange)
        if (!prop) return api.notify('Kein ebener Platz neben der Tür. Objekt direkt in der Szene platzieren.')
        commit(()=>m.objects.push(prop))
        return
      }
    }
    refresh()
  })
  view.canvas.addEventListener('pointerdown',e=>{
    if (!enabled || !picking || e.button!==0) return
    e.preventDefault()
    e.stopImmediatePropagation()
    const hit = view.pick(e.clientX,e.clientY)
    if (!hit || !onMap(api.project(),hit.p.x,hit.p.z)) return api.notify('Punkt auf der Karte wählen.')
    picking=false
    focus(hit.p)
    api.select(null)
    inspector.classList.add('open')
    refresh()
  },true)
  document.addEventListener('keydown',e=>{
    if (!enabled || !picking || e.key!=='Escape') return
    e.stopImmediatePropagation()
    picking=false
    inspector.classList.add('open')
    refresh()
  },true)
  function close() {
    if (!enabled) return
    enabled=picking=properties=false
    if (view.questStops===markers) view.questStops=[]
    panel.remove()
    ring.remove()
    view.focus.copy(oldFocus)
    view.zoom=oldZoom
    view.position()
    setPressed()
  }
  function toggle() {
    if (enabled) return close()
    oldFocus=view.focus.clone()
    oldZoom=view.zoom
    const o=current()
    api.select(o??null)
    enabled=true
    tab='sites'
    view.guides.before(ring)
    inspector.classList.add('open')
    inspector.scrollTop=0
    focus(o??view.focus)
    refresh()
  }
  return {toggle,refresh,active:()=>enabled,close}
}
