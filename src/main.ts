import {landModes,travelNames,type Vehicle} from './rides'
import {passengerHUD} from './ride-hud'
import './interaction.css'
import {biomePalette,generateTile,newTileSeed,paintLots,tileOptions,tileProfile,tileSampler} from './tiles'
import {climateField} from './ecology'
import {busTarget,type Plot,type TileBiome,type TileLandscape,type TileSettings,plotsOf,STEP,tileBiomes,tileLandscapes} from './model'
import {harbor,createHarbor} from './harbor'
import {alignPlatforms,amenity,beginPlatformResize,connections,endpointStations,overlaps,stationFit,stationGround,syncHubs,type Amenity} from './hubs'
import { railSide, platforms } from './railway'
import { atDistance } from './network'
import {makeShape,applyLandscape,refreshRegions,enclosed,prepareBlock,inside,zoneLabels} from './landscape'
import {fraction} from './planning'
import {generateTrails,trailBenches,syncTrails,routeCycle} from './trails'
import {type TrailPlan,type LandKind} from './model'
import { coast, pull, smoothSection, splitCoast, simplifyOutline } from './curves'
import {beginCrossing,moveCrossing,type CrossingGrip} from './intersections'
import type { Knot } from './model'
import { extendWorld, neighbors, onMap, isPlot, crops, meadows } from './model'
import { stretchPlot } from './planting'
import { sizeLimits,resized, degrees, radians } from './transform'
import {lampAngle} from './fixtures'
import { boundsOf } from './model'
import './style.css'
import './driving.css'
import { previewIsland, boundary, defaults, type IslandShape, type IslandPreview } from './island'
import { boreMinimum,tunnelIssue,boreRailSpan,portalSnap } from './tunnels'
import { dwelling, destination, person, reconcilePeople } from './people'
import { roadWidths, railWidths } from './lanes'
import { reduceRiver, composeRivers, minWidth, maxWidth, pickRiver } from './rivers'
import { type Grip } from './view'
import { type Channel, type Item, type Region, type Profile, channels, regions } from './model'
import {
  identify,simple,
  knots,
  lever,
  initKnots,
  split,
  resample,
  preset,
  arrange,
  trim,
  landing,
  attach,
  routeType,
  uid,
  isBuilding,
  conflicts,
  footprint,
} from './planning'
import { unrealScale } from './heightmap'
import { pathProfile } from './paths'
import { roadProfile } from './network'
import { View } from './view'
import { type Layer, layerOf } from './geometry'
import {
  type Lane,
  type Entity,
  type Route,
  type Point,
  type Project,
  type Settings,
  type ObjectKind,
  type RouteKind,
  initial,
  generate,
  height,
  dist,
  clamp,
  nearest,
  samplePath,
  develop,
  recoverRiver,
  treeSite,
  brushes,
  type SculptMode,
  rand,
  sculpt,
  nearRoad,
  roadDistance,
  roadside,
  defaultGrade,
  nearObject,
} from './model'
import { readProject, exportFile } from './files'
import * as ui from './ui'
import { el, act, groups, names, subtools, dims, type Mode, type Tool } from './ui'

import {stationChannel,stationPreview} from './station-preview'
import {openWorldPlanner} from './world-planner'
import {landHit,type LandHit} from './land-pick'
let syncStation:(()=>void)|undefined
let stationHandle:string|undefined
const demo=(window as {__lbDemo?:string}).__lbDemo
const trafficExample=(window as {__lbTrafficSample?:string}).__lbTrafficSample
let originalProject:{map:Project;undo:Project[];redo:Project[];snapshot:string}|undefined
const KEY = demo?'levelbox.mobility-demo.v1':'levelbox.project.v1'
const canvas = el<HTMLCanvasElement>('#scene')
const inspector = el('#inspector'),
  box = el<HTMLDialogElement>('dialog')
const popup = el('#popup'),
  tip = el('#tip')
const file = el<HTMLInputElement>('#file')
let note = 0
function notify(text: string, delay = 2700) {
  clearTimeout(note)
  el('#notice').textContent = text
  note = window.setTimeout(() => (el('#notice').textContent = ''), delay)
}
function restore() {
  const embedded=(window as any).__lbProject
  if(embedded){
    const original=new TextDecoder().decode(Uint8Array.from(atob(embedded),c=>c.charCodeAt(0)))
    let draft:string|null=null
    try{draft=localStorage.getItem('ue.draft.'+location.pathname)}catch{}
    if(draft)try{return readProject(draft)}catch{}
    return readProject(original)
  }
  try {
    const saved = localStorage.getItem(KEY) ?? (demo||localStorage.getItem('mapform.project.v1'))
    if (saved) return readProject(saved)
  } catch {
    notify('Lokales Projekt nicht verfügbar.')
  }
  if(demo)return readProject(demo)
  return generate(initial)
}
let map = restore()
function upgrade(m: Project) {
  const legacy = m.routes.some((r) => routeType(r) && !r.id)
  for (const old of m.routes.filter((r) => !r.id && routeType(r))) {
    old.region ??= 'de'
    old.traffic ??= 'right'
    if (old.kind === 'road' && m.settings.town) old.frontage = 'mixed'
  }
  identify(m)
  reconcilePeople(m)
  if (m.settings.town)
    for (const o of m.objects) {
      if (!legacy || !['house', 'tower', 'shop'].includes(o.kind) || o.source || o.label) continue
      const front = m.routes.find((r) => r.frontage && Math.abs(roadDistance(r, o) - o.d / 2 - 4) < 0.65)
      if (front) o.source = front.id
    }
  if (legacy) {
    for (const r of m.routes.filter(routeType)) if (trim(m, r)) initKnots(r, r.points, true, true)
    arrange(m)
  }
  m.settings.maxSlope ??= 32
  m.objects = m.objects.filter((o) => o.kind !== 'tree' || treeSite(m, o, o.w))
  m.settings.country ??= 'de'
  m.settings.styleSet ??= 'modern'
}
upgrade(map)
let extending:''|'first'|'last'=''
let extensionShape:'bezier'|'straight'|'tangent'='bezier'
let magnet=true
let drawing=false
let category=''
let dock: Route | undefined
let travelMode:Vehicle='walk'
let pickingWalk = false
let drafts: Record<string, string> = {}
let heldLook = false
let pending = { ...map.settings }
let tool: Tool = 'select',
  mode: Mode = 'raise',
  selected: Entity | null = null
let folded = false,
  expanded = false,
  snap = false,
  points: Knot[] = []
let editingIsland = -1
let closed = false
let coastActive = 0
const undo: Project[] = [],
  redo: Project[] = []
ui.mount()
const view = new View(canvas, map)
const crowd = view.crowd
const tunnelling = () => tool === 'road' && mode === 'tunnel'
view.survey.tunnelActive=()=>tunnelling()?Math.max(0,points.length-1):view.active
let island = { ...defaults },
  shape: IslandShape = 'pen',
  preview: IslandPreview | undefined
let pickingPlace: '' | 'home' | 'goal' = ''
const currentPerson = () => map.people?.find((p) => p.id === crowd.selected)
const compact = () => innerWidth < 860
import {assetDefaults} from './metrics'
import {drawBeach,beachCells,beachProfile,paintBeach,shoreline} from './beach'
import {authoredProfile, beachPresets, bindTerrainPreview, matchesProfile} from './terrain-preview'
const scale = () => map.settings.size / 1000
const beachSpec=()=>authoredProfile({width:dims.sandWidth,shelf:dims.shelf,drop:dims.drop},scale())
const atBeach=()=>tool==='water'&&mode==='beachPaint'
const coastalSnap=(p:Point)=>shoreline(map,p,clamp(34/view.scale,12,55))
function putBeach(r?:Route){
  if(!r||r.points.length<2||!beachCells(map,r,()=>{})){notify('Kein freier Küstenstreifen. Wähle eine längere Stelle am Wasser.');return}
  r.palms=dims.palms;r.seed=map.settings.seed+(map.shapes?.length??0)
  acceptShape(r)
}
const isLine = () =>
  tool !== 'island' &&
  tool !== 'people' &&
  (atBeach()&&dims.beachCurve||['road', 'river', 'rail', 'pier', 'foot', 'bike','trail','ridge','woods','grassland','clearing','pond'].includes(mode)) &&
  tool !== 'select' &&
  tool !== 'pan'
const isBrush = () =>
  tool !== 'island' &&
  tool !== 'people' &&
  (mode==='lots'||atBeach()&&!dims.beachCurve||Object.hasOwn(brushes, mode) || mode === 'forest' || mode === 'prune' || mode === 'clear') &&
  tool !== 'select' &&
  tool !== 'pan'
const isPlace = () =>
  tool !== 'island' &&
  tool !== 'people' &&
  tool !== 'select' &&
  tool !== 'pan' &&
  tool !== 'erase' &&
  mode !== 'riverEdit' && mode!=='harbor' && mode!=='block' && mode!=='tunnel' &&
  !isLine() &&
  !isBrush()
const radius = () => (isBrush() ? dims.radius : mode === 'river' && isLine() ? dims.w / 2 : 0)

// Scope brush preferences by tool. Do not copy arbitrary saved keys into editor state.
const brushKey = (k: Mode) => 'levelbox.brush.' + k
function restoreBrush(k: Mode) {
  if (!Object.hasOwn(brushes, k) && k !== 'forest' && k !== 'prune' && k !== 'clear') return
  const [radius, power, softness] = brushes[k as SculptMode] ?? [48, k === 'prune' ? 100 : 65, 90]
  Object.assign(dims, { radius, power, softness, target: 12, fixed: false, stepHeight: 8 })
  try {
    const b = JSON.parse(localStorage.getItem(brushKey(k)) ?? '{}')
    const bounds = {
      radius: [12, 160],
      power: [1, 100],
      softness: [0, 100],
      target: [-36, 390],
      stepHeight: [2, 40],
    }
    for (const [key, [min, max]] of Object.entries(bounds))
      if (Number.isFinite(b[key])) Object.assign(dims, { [key]: clamp(b[key], min, max) })
    dims.fixed = b.fixed === true
  } catch {}
}
function rememberBrush() {
  const { radius, power, softness, fixed, target, stepHeight } = dims
  try {
    localStorage.setItem(
      brushKey(mode),
      JSON.stringify({ radius, power, softness, fixed, target, stepHeight }),
    )
  } catch {}
}

function hud() {
  const px = view.scale / scale()
  const len = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1].find((n) => px * n < 102) ?? 1
  el('#scale').style.width = len * px + 'px'
  el('#scale').textContent = len + ' m'
  el('#dial').style.transform = `rotate(${view.plan ? 0 : -view.azimuth}rad)`
  el('#zoom').textContent = Math.round(view.zoom * 100) + '%'
  act('2d').classList.toggle('current', view.plan)
  act('3d').classList.toggle('current', !view.plan)
  document.body.style.setProperty('--center', -view.camera.left * view.scale + 'px')
}
import {createLocalDesign} from './local-design'
view.updateHUD = hud
const localDesign=createLocalDesign({project:()=>map,view,selected:()=>selected,checkpoint,commit:()=>{commit(false);updatePanel()},
  select:(o:Item|null)=>{choose('select');selected=o;view.outline(o);updatePanel()},
  choose:(kind:ObjectKind)=>choose(ui.groupOf(kind),kind), tool:()=>tool,notify})
function updatePanel() {
  if(selected?.kind!=='station'||selected.id!==stationHandle)stationHandle=undefined
  syncStation?.()
  if (!closed && (!selected || !('points' in selected))) {
    view.section = view.sectionHover = undefined
    extending = ''
  }
  view.survey.showIslands = tool === 'island' && !points.length
  ui.quickTools(tool, mode, selected, {
    active: view.active, count: points.length, line: isLine(), extending, section: view.section, magnet, running:view.running,
    shape, closed, preview: !!preview, ref: crowd.mode === 'reference', person: !!currentPerson()
  })
  updateButtons()
  const xray = act('xray')
  xray.hidden = !view.survey.xray && !tunnelling() && !map.routes.some((r) => r.kind === 'tunnel')
  xray.classList.toggle('on', view.survey.xray)
  xray.setAttribute('aria-pressed', String(view.survey.xray))
  const unfolded = new Set(
    [...inspector.querySelectorAll<HTMLDetailsElement>('details[open]')].map((e) => e.dataset.fold),
  )
  const active = document.activeElement as HTMLElement | null
  const routeOption = active instanceof HTMLInputElement && active.type === 'radio' && active.closest('.route-choices')
    ? active : undefined
  const routeAction = active instanceof HTMLButtonElement && active.closest('.route-pills')
    ? active.dataset.a : undefined
  const scroll = inspector.scrollTop
  const gen = tool === 'select' || tool === 'pan'
  const title = selected ? ('points' in selected&&selected.shape?zoneLabels[selected.shape]:names[ui.editorMode(selected)][0]) : gen ? 'Generator' : groups[tool][0]
  const im = selected ? names[ui.editorMode(selected)][1] : gen ? ui.generatorIcon : groups[tool][1]
  if (tool !== 'people') {
    crowd.mode = 'off'
    crowd.overlay.hidden = true
  }
  const modes=category?subtools[category as Tool] as readonly string[]:[]
  view.highlight=new Set(tunnelling()?[dims.interior]:atBeach()?['beach']:modes)
  if(category==='water'&&!atBeach())view.highlight.add('beach')
  view.crossingMode=tool==='road'&&mode==='road'&&!drawing&&!points.length
  const showGuide=category && !selected && !points.length && modes.length && !['island','erase','pan','select','people'].includes(category)
  const prefix=selected&&'points' in selected&&selected.kind!=='tunnel'&&!selected.shape?ui.editLine(selected,scale(),extending,magnet,view.section,extensionShape):
    showGuide?'<div class="lb-discover"><button class="action secondary" data-a="drawing" aria-pressed="'+drawing+'">'+(drawing?'Nur zeichnen ✓':'Nur zeichnen')+'</button>'+
    (['road','rail'].includes(tool)&&isLine()&&hasNetworkSnap(mode)?ui.snapOptions(magnet,mode):'')+'</div>'+
    (['road','rail'].includes(tool)&&isLine()&&hasNetworkSnap(mode)&&magnet?
      '<small class="snap-hint"><kbd>Tab</kbd> wechselt das Fangziel. '+(drawing?'Klick setzt einen Anker.':'<kbd>Strg + Klick</kbd> startet am vorhandenen Weg.')+'</small>':''):''
  const content =
    tool === 'island'
      ? ui.islandPanel(island, shape, points.length, preview, map, scale(), closed, editingIsland, view.section)
      : tool === 'people'
        ? ui.peoplePanel(map, crowd, pickingPlace, view.running)
        : selected
          ? ui.selection(
              selected,
              map,
              view.active,
              'x' in selected ? view.world.access.doors.get(selected) : undefined,
              view.survey.xray,
              'points' in selected?view.world.paths.get(selected):undefined,
            ) +
            ('points' in selected && routeType(selected)
              ? ui.connections(view.world.junctions, selected)
              : '')
          : gen
            ? ui.generator(pending,map)
            : ui.toolOptions(tool, mode, !!points.length, scale(), map, view.survey.xray,points.length)
  const transform = selected && 'x' in selected ? ui.transformBar(selected) : ''
  ui.panel(title, im, prefix+transform+content, view.hidden, folded, expanded, !!selected || !gen)
  contextualHelp()
  const point=inspector.querySelector<HTMLElement>('.land-nodes [aria-pressed=true]')
  if(point)point.parentElement!.scrollLeft=point.offsetLeft-point.parentElement!.offsetLeft-85
  if(syncStation && selected?.kind==='station' && selected.attached && !originalProject){
    const control=document.createElement('button')
    control.className='action secondary'
    control.dataset.a='viewport-station'
    control.setAttribute('aria-pressed',String(!!stationHandle))
    control.textContent=stationHandle?'Viewport-Griff ausblenden':'Im UE-Viewport verschieben'
    control.title='Den temporären Griff in Unreal entlang des Gleises ziehen. Die Platzierung bleibt unverändert.'
    inspector.querySelector('.content')?.prepend(control)
  }
  bindTerrainPreview(inspector,map,selected&&'points' in selected&&selected.shape==='beach'
    ? selected.knots?.[view.active] : atBeach()?points.at(-1):undefined)
  const finish=inspector.querySelector<HTMLElement>('[data-a="finish"]')
  if(finish){
    const row=document.createElement('div')
    row.className='finish-line'
    row.append(finish)
    const cancel=inspector.querySelector<HTMLElement>('[data-a="cancel"]')
    if(cancel){cancel.title='Abbrechen';cancel.setAttribute('aria-label','Abbrechen');row.append(cancel)}
    inspector.querySelector('.content')!.prepend(row)
  }
  for (const e of inspector.querySelectorAll<HTMLDetailsElement>('details'))
    e.open = unfolded.has(e.dataset.fold)
  if (routeOption)
    Array.from(inspector.querySelectorAll<HTMLInputElement>('.route-choices input')).find(
      input => input.name === routeOption.name && input.value === routeOption.value,
    )?.focus({ preventScroll: true })
  if (routeAction)
    inspector.querySelector<HTMLButtonElement>(`.route-pills [data-a="${CSS.escape(routeAction)}"]`)
      ?.focus({ preventScroll: true })
  if (expanded) inspector.scrollTop = inspector.scrollHeight
  else inspector.scrollTop = scroll
  localDesign.refresh()
}
function updateButtons() {
  ui.header(originalProject?'Test · '+map.name:map.name, !!undo.length || !!points.length, !!redo.length && !points.length)
  document
    .querySelectorAll('#tools button')
    .forEach((b) => b.classList.toggle('chosen', (b as HTMLElement).dataset.a === 'tool-' + (selected ? ui.groupOf(ui.editorMode(selected)) : tool)))
  canvas.style.cursor = view.section !== undefined || extending ? 'crosshair' : tool === 'select' ? 'default' : tool === 'pan' ? 'grab' : 'crosshair'
}
let queuedDraft:string|undefined, savingDraft=false, draftTimer=0
async function flushDraft(){
  if(savingDraft||!queuedDraft)return
  savingDraft=true
  const body=queuedDraft
  queuedDraft=undefined
  try{
    const reply=await fetch(location.pathname+'/draft',{method:'POST',headers:{'Content-Type':'application/json'},body})
    if(!reply.ok)throw Error()
    if(!originalProject)el('#saved').dataset.tip='Entwurf im Projektordner gesichert'
  }catch{
    el('#saved').dataset.tip='Sicherung fehlgeschlagen'
    notify('Entwurf konnte nicht gesichert werden. Bitte Projekt exportieren.',5500)
  }finally{
    savingDraft=false
    if(queuedDraft)void flushDraft()
  }
}
function save() {
  if(originalProject){
    el('#saved').dataset.tip='Testkarte · Änderungen bei Bedarf als Projekt speichern'
    updateButtons()
    return
  }
  const serialized=JSON.stringify(map)
  if((window as any).__lbProject){
    queuedDraft=serialized
    clearTimeout(draftTimer)
    draftTimer=window.setTimeout(flushDraft,220)
    el('#saved').dataset.tip='Sicherung läuft …'
    try{localStorage.setItem('ue.draft.'+location.pathname,serialized)}catch{}
    updateButtons()
    return
  }
  try {
    localStorage.setItem(KEY, serialized)
    el('#saved').dataset.tip = 'Lokal gespeichert'
  } catch {
    el('#saved').dataset.tip = 'Lokaler Speicher voll'
    notify('Bitte als Projektdatei speichern.')
  }
  updateButtons()
}
function checkpoint() {
  undo.push(structuredClone(map))
  if (undo.length > 24) undo.shift()
  redo.length = 0
}
function commit(adjust = true, alignRail = true) {
  view.movingCross=undefined
  identify(map)
  if (adjust) {
    const prev = undo.at(-1)
    map.routes=map.routes.filter(r=>!r.yard)
    let issue = selected?.kind === 'tunnel' ? tunnelIssue(map, selected) : ''
    if(JSON.stringify(map.shapes)!==JSON.stringify(prev?.shapes)){
      for(const r of map.shapes??[]){
        const old=prev?.shapes?.find(s=>s.id===r.id)
        if(r.generatedPlot&&old&&JSON.stringify(old)!==JSON.stringify(r)){
          delete r.generatedPlot;delete r.tileFade
        }
      }
      applyLandscape(map)
    }
    composeRivers(map)
    refreshRegions(map,prev)
    if(prev)syncTrails(map,prev)
    if(!issue&&alignRail)alignPlatforms(map,view.world.junctions)
    if(selected?.kind==='tunnel'&&prev&&!issue){
      const bore=selected,old=prev.routes.find(q=>q.id===bore.id)
      if(old)for(const i of [0,-1]){
        const source=old.points.at(i)!,end=bore.points.at(i)!
        if(dist(end,source)<.01)continue
        for(const r of map.routes)if(r.kind===bore.interior||(!bore.interior&&r.kind==='road')){
          for(const j of [0,-1])if(dist(r.points.at(j)!,source)<.15){
            r.knots??=knots(r)
            Object.assign(r.knots.at(j)!,{x:end.x,z:end.z})
            resample(r)
          }
        }
      }
    }
    if (selected?.kind === 'tree' && !treeSite(map, selected, selected.w))
      issue = 'Die Standfläche ist zu steil oder zu nah am Wasser.'
    if (map.routes.some((r) => r.kind === 'river' && r.points.length < 2))
      issue = 'Der Fluss braucht zwei verschiedene Punkte.'
    map.objects = map.objects.filter((o) => isBuilding(o) || isPlot(o.kind) || height(map, o.x, o.z) >= 0)
    if (prev)
      for (const r of map.routes) {
        if (!routeType(r)) continue
        const old = prev.routes.find((a) => a.id === r.id)
        if (!old || JSON.stringify(old.points) !== JSON.stringify(r.points) || old.w !== r.w) {
          if (!trim(map, r)) {
            issue = 'Die Strecke braucht zwei tragfähige Ufer oder Land.'
            break
          }
          if (!old || JSON.stringify(old.points) !== JSON.stringify(r.points))
            attach(map, r, old, 0, view.world.junctions)
        }
      }
    for (const r of map.routes)
      if (routeType(r) && (r.points.length < 2 || !landing(map, r, 0) || !landing(map, r, -1))) {
        const old = prev?.routes.find((a) => a.id === r.id)
        // Keep a changed stream editable when only a dead-end road now reaches into the water.
        if(selected?.kind==='river'&&r.kind==='road'&&old&&trim(map,r))continue
        if (!old || (landing(prev!, old, 0) && landing(prev!, old, -1)))
          issue = 'Ende auf festem Land platzieren. Änderung zurückgesetzt.'
      }
    const moved = issue ? 0 : arrange(map, prev)
    if(!issue && moved>=0)issue=syncHubs(map,prev)
    if (!issue && moved>=0 && map.objects.some(o=>o.kind==='station' && o.attached && !stationFits(o,o)))
      issue='Bahnsteig blockiert. Änderung zurückgesetzt.'
    if ((issue || moved < 0) && prev) {
      undo.pop()
      const routeId=selected&&'points' in selected?selected.id:undefined
      const active=view.active
      load(prev,selected && 'x' in selected ? selected.id : undefined,true)
      const restored=routeId&&[...prev.routes,...prev.shapes??[]].find(r=>r.id===routeId)
      if(restored){selected=restored;view.active=clamp(active,0,knots(restored).length-1);updatePanel();view.outline(restored)}
      notify(issue || 'Kein freier Bauplatz. Änderung zurückgesetzt.')
      return
    }
    if (moved > 0) notify(moved === 1 ? '1 Gebäude angepasst' : moved + ' Gebäude angepasst')
    if (selected && 'x' in selected && !map.objects.includes(selected)) selected = null
  }
  if(map.busLines?.length){
    const stops=new Set(map.objects.filter(busTarget).map(o=>o.id))
    for(const line of map.busLines)line.stops=line.stops.filter(id=>stops.has(id))
    map.busLines=map.busLines.filter(l=>l.stops.length>=2)
  }
  reconcilePeople(map)
  view.refresh(map)
  view.outline(selected)
  syncStation?.()
  save()
  localDesign.refresh()
}
function load(m: Project, restoreAsset?:string,keepView=false) {
  resetEditing()
  preview = undefined
  view.harborDraft=[]
  view.survey.tunnel = view.survey.island = undefined
  if (!m.routes.some((r) => r.kind === 'tunnel')) view.survey.xray = false
  dock = undefined
  if(!keepView)localDesign.close()
  map = m
  stopQuest()
  category=extending='';view.highlight.clear();view.snapTarget=undefined;view.questStops=[]
  upgrade(map)
  dims.textures = {}
  drafts = {}
  dims.architecture = map.settings.styleSet ?? 'modern'
  dims.region = map.settings.country ?? 'de'
  dims.traffic = preset(dims.region).traffic!
  pending = { ...map.settings }
  if (view.running) {
    view.traffic(false)
    ui.trafficLabel(false)
  }
  tool = 'select'
  selected = restoreAsset ? m.objects.find(o=>o.id===restoreAsset) ?? null : null
  if(!selected&&!keepView) view.hidden.clear()
  points = []
  folded = expanded = false
  inspector.classList.remove('open')
  updatePanel()
  commit(false)
  view.light(map.hour??14)
  if(!selected&&!keepView) view.reset()
}
function history(back: boolean) {
  if (!back && points.length) return
  if (closed) {
    clearDraft()
    return
  }
  if (points.length && (tool === 'island' || tunnelling())) {
    points.pop()
    if (tunnelling()) showTunnel(points)
    else {autoIsland();showIsland(points)}
    updatePanel()
    return
  }
  if (points.length) {
    points.pop()
    redrawGuides()
    updatePanel()
    return
  }
  const from = back ? undo : redo,
    to = back ? redo : undo
  if (from.length) {
    to.push(map)
    const next=from.pop()!, id=selected&&'points' in selected?selected.id:undefined, active=view.active
    const keep=next.settings.size===map.settings.size&&JSON.stringify(boundsOf(next))===JSON.stringify(boundsOf(map))
    load(next,selected && 'x' in selected ? selected.id : undefined,keep)
    const route=id&&[...map.routes,...map.shapes??[]].find(r=>r.id===id&&!r.yard)
    if(route){selected=route;view.active=clamp(active,0,knots(route).length-1);view.outline(route);updatePanel();updateButtons()}
  }
}
function resetEditing() {
  view.movingCross=undefined
  view.platformResize=undefined
  popup.hidden = true
  extending = ''
  view.section = view.sectionHover = undefined
  editingIsland = -1
  closed = false
  coastActive = 0
}
function choose(next: Tool, sub?: Mode) {
  resetEditing()
  clearSurvey()
  selected = null
  dock = undefined
  tool = next
  stopQuest()
  category=next
  extending='';drawing=false;view.snapTarget=undefined;view.questStops=[]
  if (!map.routes.some((r) => r.kind === 'tunnel')) view.survey.xray = false
  if (next === 'island') {
    for (const layer of ['water', 'terrain', 'forest'] as const) view.hidden.delete(layer)
    view.visibility()
  }
  pickingPlace = ''
  if (next === 'people') {
    crowd.mode = 'people'
    crowd.selected = currentPerson()?.id ?? map.people?.[0]?.id ?? ''
    view.draw()
  }
  points = []
  folded = false
  expanded = false
  const k = sub || subtools[tool][0]
  if (k) {
    if (k !== mode) dims.branch = false
    mode = k
    restoreBrush(k)
    if(k==='lots'||k==='beachPaint'){dims.radius=k==='lots'?65:52;dims.power=72}
    if (k === 'tunnel') {
      view.survey.xray = true
      view.hidden.delete('road')
      view.visibility()
    }
    if (k === 'station' && tool === 'rail') dims.align = true
    if(['parking','fuel','konbini'].includes(k)&&dims.align)dims.rotate=0
    if(k==='stop'&&tool==='rail'){dims.align=true;dims.taxi=false;dims.rotate=0}
    if (k === 'riverEdit') unhide('water')
    const size: Partial<Record<Mode, number[]>> = {
      road: [dims.lanes === 2 && dims.region !== 'de' ? preset(dims.region).w! : roadWidths[dims.lanes]],
      trail:[2],foot: [4],
      bike: [4],
      rail: [railWidths[dims.tracks]],
      river: [40],
      pier: [3],
      tunnel: [16],
    }
    const assets=assetDefaults(map.settings.size,k)
    if(assets)Object.assign(dims,assets,{rotate:0,assetScale:1})
    else if (size[k]) {
      const [w, d = 18, h = 14] = size[k]!
      Object.assign(dims, { w, d, h, rotate: 0, assetScale: 1 })
    }
  }
  updateButtons()
  updatePanel()
  inspector.scrollTop = 0
  view.outline(null)
  if (compact() && next !== 'select' && next !== 'pan') inspector.classList.add('open')
}
function clearSurvey() {
  view.canConfirmIsland=false
  clearTimeout(previewTimer)
  view.harborDraft=[]
  view.survey.tunnel = view.survey.island = undefined
  if (preview) {
    preview = undefined
    view.refresh(map)
  }
}
function clearDraft() {
  resetEditing()
  points = []
  clearSurvey()
  updatePanel()
  view.outline(selected)
}
function penGuide(k: Knot[], active = k.length - 1) {
  view.outline(null, [], 0, { k, smooth: dims.smooth, active, band: atBeach()?beachSpec().width*2:mode==='river'?dims.w:mode==='ridge'?dims.spread*2:0, closed:['woods','grassland','clearing','pond'].includes(mode),river:mode==='river',stops:mode==='trail'&&dims.automatic })
}
function redrawGuides() {
  if (tool === 'island') showIsland(points)
  else if (tunnelling()) showTunnel(points)
  else if (isLine() && points.length) penGuide(points)
  else view.outline(selected, points)
}
function updateProfile(r?: Route) {
  const panel = el('#tunnel-profile')
  if (panel) panel.innerHTML = r ? ui.tunnelProfile(map, r) : ''
}
function tunnelDraft(path:Knot[]):Route{
  const {interior,tunnelWays,openCuts,boreTracks}=dims
  const tunnel:Route={kind:'tunnel',points:path,w:Math.max(dims.w,boreMinimum(dims)),interior,tunnelWays,openCuts,boreTracks}
  if(dims.tunnelCurve && path.length) {
    tunnel.knots=path
    tunnel.smooth=true
    resample(tunnel)
  }
  return tunnel
}
function connectTunnel(tunnel:Route){
  const kind=tunnel.interior==='rail'?'rail':'road'
  let count=0
  for(const i of [0,-1]){
    const p=tunnel.points.at(i)!
    const candidates=map.routes.filter(r=>r.kind===kind&&!r.yard&&r.base!=='bridge'&&(!r.approach||r.approach!==tunnel.id)).map(r=>({r,...nearest(p,r)})).sort((a,b)=>a.d-b.d)
    if(candidates[0]?.d<.01 || map.routes.some(r=>r.approach===tunnel.id&&dist(r.points[0],p)<.05))continue
    const other=tunnel.points.at(i===0?1:-2)!
    const tip=portalSnap(map,p,kind,Math.max(5,Math.min(tunnel.w*.7,15)),tunnel)
    const n=candidates.find(v=>v.d<155&&(v.point.x-p.x)*(p.x-other.x)+(v.point.z-p.z)*(p.z-other.z)>-v.d*dist(p,other)*.2)
    if(tip || (n && n.d<4 && kind==='road')){
      const target=tip??n!.point
      const previous={x:p.x,z:p.z}
      const move=(point:Point)=>{
        if(tunnel.knots){
          Object.assign(tunnel.knots.at(i)!,point)
          resample(tunnel)
        }else Object.assign(p,point)
      }
      move(target)
      if(tunnelIssue(map,tunnel))move(previous)
      else count++
      continue
    }
    if(!n||height(map,n.point.x,n.point.z)<.7)continue
    if(n.d<4 || map.routes.length>=1000)continue
    const tracks=Math.min(boreRailSpan(tunnel).count,n.r.tracks??1)
    const route:Route={id:'join'+uid(),approach:tunnel.id,kind,w:kind==='road'?Math.min(n.r.w,tunnel.w-2):railWidths[tracks],points:[],...(kind==='rail'?{tracks}:{lanes:2})}
    const f=Math.min(21,n.d*.32)/(dist(p,other)||1)
    // Approach an interior junction across the curb. Continue an open end along its tangent.
    const host=n.r.points
    const end=dist(n.point,host[0])<.1?0:dist(n.point,host.at(-1)!)<.1?-1:null
    const heading=end===null?n.angle+Math.PI/2:n.angle
    const sign=Math.sign((p.x-n.point.x)*Math.cos(heading)+(p.z-n.point.z)*Math.sin(heading))||1
    const reach=sign*Math.min(22,n.d*.34)
    initKnots(route,[{...p,outgoing:{x:(p.x-other.x)*f,z:(p.z-other.z)*f}},{...n.point,incoming:{x:reach*Math.cos(heading),z:reach*Math.sin(heading)}}],true)
    if(!landing(map,route,0)||!landing(map,route,-1))continue
    map.routes.push(route);count++
  }
  return count
}
function showTunnel(path: Knot[]) {
  view.survey.tunnel = path.length ? tunnelDraft(path) : undefined
  view.outline(null)
  updateProfile(view.survey.tunnel)
}
function finishTunnel(path: Knot[]) {
  if(path.length<2){notify('Setze das zweite Portal auf der Karte.');return}
  if(map.routes.length>=1000){notify('Das Streckenlimit ist erreicht.');return}
  const r: Route = {...tunnelDraft(structuredClone(path)),id:'r'+uid()}
  const issue = tunnelIssue(map, r)
  if (issue) {
    notify(issue)
    if(!dims.tunnelCurve)points = height(map, path[0].x, path[0].z) >= 0 ? [path[0]] : []
    updatePanel()
    showTunnel(points)
    return
  }
  checkpoint()
  map.routes.push(r)
  if(dims.autoConnect)connectTunnel(r)
  choose('select')
  selected = r
  view.active = 0
  commit()
  updatePanel()
  if (compact()) inspector.classList.add('open')
}
let previewTimer=0
function autoIsland() {
  clearTimeout(previewTimer)
  if (closed || tool!=='island' || shape!=='pen')return
  view.canConfirmIsland=false
  if(points.length<3) {
    if(preview)clearSurvey()
    return
  }
  previewTimer=window.setTimeout(()=>{
    if(closed || tool!=='island' || points.length<3 || drag)return
    preview=previewIsland(map,island,structuredClone(points),editingIsland)
    view.islandOutline=coast(points)
    view.canConfirmIsland=!!preview
    view.refresh(preview?.project??map)
    showIsland(points)
    updatePanel()
  },140)
}
function showIsland(path: Knot[]) {
  view.survey.showIslands = !points.length
  const handles = closed || shape === 'pen' ? path : undefined
  view.survey.island = path.length ? {
    outline: handles ? coast(path) : boundary(shape, path),
    ready: closed, k: handles, active: closed ? coastActive : points.length - 1, section: view.section, hover: view.sectionHover,
  } : undefined
  view.outline(null)
}
function openPreview() {
  clearTimeout(previewTimer)
  view.canConfirmIsland=false
  if (!closed) {
    if (points.length < (shape === 'free' || shape === 'pen' ? 3 : 2)) return
    if (shape === 'rectangle') {
      points = boundary(shape, points)
      for (let i = 0; i < 4; i++)
        for (const side of ['incoming','outgoing'] as const) {
          const p = points[i], q = points[(i + (side === 'incoming' ? 3 : 1)) % 4]
          p[side] = { x: (q.x - p.x) / 3, z: (q.z - p.z) / 3 }
        }
    } else if (shape === 'ellipse') {
      const ellipse = boundary(shape, points)
      points = [ellipse[0], ellipse[16], ellipse[32], ellipse[48]]
      points.forEach((p,i) => {
        const a = points[(i+3)%4], b = points[(i+1)%4]
        pull(p, (b.x-a.x)*.276142375, (b.z-a.z)*.276142375)
      })
    } else if (shape === 'free') points = simplifyOutline(points)
    closed = true
    coastActive = 0
  }
  const next = previewIsland(map, island, points, editingIsland)
  if (!next) {
    if (preview) clearSurvey()
    notify('Zu wenig freie Fläche. Vergrößere die Kontur an den weißen Punkten.')
  } else {
    view.islandOutline=coast(points)
    view.canConfirmIsland=true
    preview = next
    view.refresh(next.project)
    folded = expanded = false
  }
  showIsland(points)
  updatePanel()
}
function islandAction(a: string) {
  if((a==='island-confirm'||a==='island-apply') && !closed)openPreview()
  if(a==='island-confirm') a='island-apply'
  if (a.startsWith('shape-')) {
    if (shape === a.slice(6) && !closed) return
    shape = a.slice(6) as IslandShape
    clearDraft()
  } else if (a === 'island-dice') {
    island.seed = dice()
    if (closed) openPreview()
    else {autoIsland();updatePanel()}
  } else if (a === 'island-clear') clearDraft()
  else if (a === 'island-preview') openPreview()
  else if (a === 'island-remove' && closed && points.length > 3) {
    points.splice(coastActive, 1)
    coastActive = Math.max(0, coastActive - 1)
    openPreview()
  } else if (a === 'island-apply' && preview) {
    checkpoint()
    view.canConfirmIsland=false
    map = preview.project
    preview = undefined
    points = []
    resetEditing()
    view.survey.island = undefined
    view.survey.showIslands = true
    commit(false)
    updatePanel()
    notify('Insel übernommen · Strg Z zum Rückgängigmachen')
  } else if (a.startsWith('island-edit-') || a === 'island-restore') {
    const index = a === 'island-restore' ? (map.islands?.length ?? 0) - 1 : Number(a.slice(12))
    const layer = map.islands?.[index]
    const recipe = layer?.recipe ?? map.islandRecipe
    if (!recipe) return
    const { outline, ...settings } = structuredClone(recipe)
    island = {foliage:'mixed',...settings}
    editingIsland = layer ? index : -1
    points = layer ? structuredClone(layer.knots) : simplifyOutline(outline)
    closed = true
    coastActive = 0
    openPreview()
    inspector.classList.remove('open')
  }
}
function editRiver(r: Route, p?: Point) {
  tool = 'select'
  selected = r
  view.active = 0
  if (p && r.knots)
    for (const [i, v] of r.knots.entries()) if (dist(p, v) < dist(p, r.knots[view.active])) view.active = i
  if (view.hidden.delete('water')) view.visibility()
  view.outline(r)
  updateButtons()
  updatePanel()
}
function removeEntity(e: Entity) {
  if ('points' in e) {
    if(e.shape)map.shapes=map.shapes?.filter(s=>s!==e)
    if(e.trail)map.objects=map.objects.filter(o=>o.zone!==e.id)
    if(e.yard){notify('Zusatzgleise direkt im Bahnhof ändern.');return}
    if(e.kind==='rail' && map.objects.some(o=>o.kind==='station'&&o.attached===e.id)){
      notify('Zuerst den Bahnhof versetzen oder entfernen.')
      return
    }
    for(const o of map.objects)if(o.lines)o.lines=o.lines.filter(id=>id!==e.id)
    map.routes = map.routes.filter((r) => r !== e)
    for (const o of map.objects) {
      if (o.source === e.id) delete o.source
      if (o.attached === e.id) {
        delete o.attached
        if (o.kind==='station' || o.kind==='stop') delete o.offset
      }
    }
  } else {
    map.objects = map.objects.filter(o=>o!==e)
    map.routes=map.routes.filter(r=>!r.yard||r.yard!==e.id)
    for(const r of map.routes)if(r.accessFor===e.id)delete r.accessFor
    for(const o of map.objects)if(o.parent===e.id)delete o.parent
  }
  if (selected === e) selected = null
}
function erase(e: Entity) {
  checkpoint()
  removeEntity(e)
  commit()
  updatePanel()
}
function unhide(layer: Layer) {
  if (view.hidden.delete(layer)) updatePanel()
}
function closestTrack(p: Point, kind: string, accepts: (r:Route)=>boolean = ()=>true) {
  let best = Infinity,
    route: Route | undefined
  for (const r of map.routes)
    if (!r.yard && accepts(r) && (r.kind === kind || (kind === 'any' && (r.kind === 'road' || r.kind === 'rail')))) {
      const n = nearest(p, r)
      if (n.d < best) {
        best = n.d
        route = r
      }
    }
  if (!route) return
  const near = nearest(p, route)
  const profile = view.world.tracks.get(route)!
  if (!profile?.length) return
  let bestPoint = profile[0]
  for (const v of profile) if (dist(near.point, v) < dist(near.point, bestPoint)) bestPoint = v
  return { ...near, route, y: bestPoint.y }
}
import {pierLanding} from './model'
import {frontageLip} from './connections'
import { candidates, snapRadius, type Snap } from './snapping'
const branchTargets=new WeakMap<Point,Snap>()
const hasNetworkSnap=(kind:string)=>['road','foot','bike','rail'].includes(kind)||(kind==='trail'&&!dims.automatic)
function captureLine(p:Point,kind:string,skip?:Route,pointer?:PointerEvent){
  if(!magnet||!hasNetworkSnap(kind)){
    view.snapTarget=undefined
    if(kind==='pier'){
      const n=pierLanding(map,p,Math.max(10,clamp(15/view.scale,2,18)))
      if(n)return view.snapTarget=n.point
    }
    return
  }
  if(view.snapTarget)view.snapTarget=undefined
  const index=drag?.grip?.i??0
  const first=skip ? extending?extending==='first':index===0 : !points.length
  const from=skip ? extending?skip.points.at(first?0:-1):skip.knots?.[first?1:index-1] : points.at(-1)
  const profile=skip??dims
  const branch=!skip&&first&&dims.branch&&(kind==='road'||kind==='rail')
  const manualStairs=kind==='foot'&&(skip?skip.stairs:dims.stairs)==='manual'
  const lift=kind==='road'||kind==='rail'?(first?profile.startHeight:profile.endHeight)
    :manualStairs&&!first?profile.lift:undefined
  const screen=!view.plan&&pointer?view.snapScreen(pointer.clientX,pointer.clientY):undefined
  const cursor=screen?.p??p, cursorScale=screen?1:view.scale
  const hits=candidates({
    map, tracks:view.world.tracks, paths:view.world.paths, junctions:view.world.junctions,
    visible:r=>!view.hidden.has(layerOf(r))&&(!branch||r.kind===kind&&(!dock||dock===r)),
    kind:kind==='trail'?'foot':kind, p, zoom:view.scale, screen, skip, from, branch,
    keep:view.snaps.pinnedKey(cursor,cursorScale),
    manualStairs,
    endpoint:!skip||!!extending||first||index===(skip.knots?.length??0)-1,
    bridge:profile.base==='bridge', grid:snap&&!branch,
    lift,
    fromLift:points.length===1&&(kind==='road'||kind==='rail')?dims.startHeight:undefined,
    loop:!skip&&kind==='rail'&&points.length>=3?points[0]:undefined,
  })
  const active=view.snaps.update(hits,cursor,cursorScale,p)
  if(active&&!active.blocked)return {...active.point}
}
function appendPoint(r:Route,point:Knot, previewOnly = false){
 const start=extending==='first'
 const anchors=knots(r)
 const end=anchors.at(start?0:-1)!
 if(dist(point,end)<.5){if(!previewOnly)notify('Zu nah am letzten Punkt.');return}
 if(!previewOnly)checkpoint()
 r.knots=anchors
 const v:Knot={...point,...(r.kind==='river'?{width:end.width??r.w}:{})}
 // Preserve the existing endpoint tangent when extending a smoothed route.
 const side=start?'outgoing':'incoming'
 const tangent=lever(anchors,start?0:anchors.length-1,side,r.smooth)
 if(!end[side])end[side]={x:tangent.x-end.x,z:tangent.z-end.z}
 const other = start?'incoming':'outgoing'
 const dx=(v.x-end.x)/3, dz=(v.z-end.z)/3
 if(extensionShape==='straight'){
   end[other]={x:dx,z:dz}
   v[side]={x:-dx,z:-dz}
   delete v[other]
 }else if(extensionShape==='tangent'){
   const t=end[side]!, len=Math.hypot(t.x,t.z)
   const f=Math.hypot(dx,dz)/Math.max(len,.001)
   end[other]=len>.001?{x:-t.x*f,z:-t.z*f}:{x:dx,z:dz}
 }else if(!end[other]){
   end[other]={x:dx,z:dz}
 }
 if(start)anchors.unshift(v);else anchors.push(v)
 resample(r)
 if (previewOnly) return
 view.active=start?0:anchors.length-1
 extending=''
 view.snapTarget=undefined
 commit()
 updatePanel()
}
function snapPoint(p: Point, pointer?:PointerEvent) {
  if(!isLine())view.snapTarget=undefined
  if(tunnelling()&&dims.autoConnect){
    const tip=portalSnap(map,p,dims.interior,snapRadius(view.scale),undefined,r=>!view.hidden.has(layerOf(r)))
    if(tip)return view.snapTarget=tip
  }
  if(isLine()){
    const exact=captureLine(p,mode,undefined,pointer)
    if(exact)return exact
    if(view.snaps.active?.blocked)return p
  }
  if (isLine() && dims.branch && !points.length && (mode === 'road' || mode === 'rail')) {
    if (dock&&!view.hidden.has(layerOf(dock))) return nearest(p, dock).point
    if(!magnet){
      const n = closestTrack(p, mode)
      if (n && !view.hidden.has(layerOf(n.route)) && n.d < snapRadius(view.scale)) return n.point
    }
  }
  if(!snap)return p
  return {x:Math.round(p.x/10)*10,z:Math.round(p.z/10)*10}
}
function inspectRoute(r:Route,index=0){
  points=[];selected=r;tool='select';view.active=index;folded=false;extending=''
  if(view.hidden.delete(layerOf(r)))view.visibility()
  view.snapTarget=undefined
  view.outline(r);updatePanel();updateButtons();inspector.scrollTop=0
}
function openLand(target:LandHit){
  if('island' in target){choose('island');islandAction('island-edit-'+target.island)}
  else inspectRoute(target.route,target.index)
  if(compact())inspector.classList.add('open')
}
function acceptShape(r:Route,block=false){
  if((map.shapes?.length??0)>=120||r.knots!.length>512){notify('Zu viele Flächen oder Anker.');return}
  checkpoint()
  ;(map.shapes??=[]).push(r)
  if(block)prepareBlock(map,r,dims.replaceLots)
  unhide('terrain');unhide('water');unhide('forest')
  if(block)unhide('buildings')
  inspectRoute(r)
  commit()
  updatePanel()
}
function makeTrails(plan:TrailPlan,old?:Route){
  try{
    const routes=generateTrails(map,plan)
    if(map.routes.length+routes.length>1000)throw Error('Zu viele Wege.')
    checkpoint()
    if(old){
      for(const r of map.routes.filter(s=>s.group===old.group))removeEntity(r)
    }
    map.routes.push(...routes)
    if(plan.benches)for(const r of routes)trailBenches(map,r)
    unhide('paths');unhide('buildings')
    inspectRoute(routes[0]);commit();updatePanel()
    if(selected===routes[0])notify('Weg angelegt · '+(routes.length-1)+' Nebenwege · Seed '+plan.seed)
  }catch(e){notify((e as Error).message)}
}
function layPath() {
  if (points.length < 2) {
    notify('Setze mindestens zwei Punkte.')
    return
  }
  if(['foot','bike'].includes(mode)&&points.some((p,i)=>{
    if(i>0&&i!==points.length-1)return false
    const n=closestTrack(p,'road')
    if(!n||n.d>n.route.w/2+3.5)return false
    const t=view.world.tracks.get(n.route)!
    const q=t.reduce((a,b)=>dist(a,p)<dist(b,p)?a:b)
    return n.route.base==='bridge'||!!q.bridge
  })){notify('Zuweg am Brückenkopf auf festem Boden anschließen.');return}
  let branchHost:ReturnType<typeof closestTrack>
  if (dims.branch && (mode === 'road' || mode === 'rail')) {
    const target=branchTargets.get(points[0])
    const parent=target?.route??dock
    branchHost=closestTrack(points[0],mode,r=>!view.hidden.has(layerOf(r))&&(!parent||parent===r))
    if (!branchHost || branchHost.d > 0.05) {
      points = []
      updatePanel()
      view.outline(null)
      notify('Starte den Abzweig auf einer vorhandenen Strecke.')
      return
    }
    if(target&&target.y!==undefined&&target.route===branchHost.route){
      branchHost.point=target.point
      branchHost.y=target.y
    }
  }
  if(atBeach()){putBeach(drawBeach(points,beachSpec()));return}
  if(['ridge','grassland','woods','clearing','pond'].includes(mode)){
    if(mode!=='ridge'&&points.length<3){notify('Setze mindestens drei Punkte.');return}
    const s=makeShape(mode as LandKind,points,map.settings.seed+(map.shapes?.length??0),dims.spread,dims.rise,dims.areaCover)
    if(mode==='pond'){s.bank=dims.lakeBank;s.depth=dims.lakeDepth}
    acceptShape(s)
    return
  }
  if(mode==='trail'){
    if(dims.automatic)makeTrails({seed:dims.waySeed,stops:points.map(({x,z})=>({x,z})),trail:dims.trail,w:dims.w,branches:dims.branches,benches:dims.benches})
    else{
      const r:Route={id:'path'+uid(),group:uid(),kind:'foot',w:dims.w,stairs:'off',trail:dims.trail,seed:dims.waySeed,points:[]}
      initKnots(r,points,dims.smooth)
      checkpoint();map.routes.push(r)
      if(dims.benches)trailBenches(map,r)
      unhide('paths');inspectRoute(r);commit();updatePanel()
    }
    return
  }
  const path = points
  checkpoint()
  if (mode === 'river') {
    const river: Route = {
      id: 'r' + uid(),
      kind: 'river',
      w: dims.w,
      depth: dims.depth,
      bank: dims.bank,
      beach:dims.beach,shore:dims.shore,
      points: path,
    }
    initKnots(river, points, dims.smooth)
    map.routes.push(river)
    unhide('water')
    unhide('terrain')
    points = []
    editRiver(river)
  } else {
    const r: Route = { id: 'r' + uid(), kind: mode as RouteKind, points: path, w: dims.w }
    if(mode==='pier'||mode==='foot'||mode==='bike')initKnots(r,points,dims.smooth)
    if(mode==='bike'&&dims.cycleRoute&&!routeCycle(map,r,points)){
      undo.pop();notify('Kein freier Radweg. Versetze einen Anker oder deaktiviere „Hindernisse umfahren“.');return
    }
    if (mode === 'road' || mode === 'rail') {
      initKnots(r, points, dims.smooth)
      if (r.points.length < 2) {
        undo.pop()
        points = []
        return
      }
      const { startHeight, endHeight, spacing, base, branch } = dims
      Object.assign(r, { startHeight, endHeight, spacing, base, branch })
      if (mode === 'rail') {
        r.tracks = dims.tracks
        r.cars = dims.cars
        r.limit = dims.railSpeed
        r.left = dims.railLeft
        r.right = dims.railRight
        unhide('paths')
      } else {
        r.lanes = dims.lanes
        r.parking = dims.parking
        r.parkAngle = dims.parkAngle
      }
    }
    if (mode === 'road') {
      Object.assign(r, profileFields(dims))
      if (dims.sides !== 'off') r.frontage = dims.sides as Route['frontage']
      if (r.textures) map.images = { ...map.images, ...drafts }
      r.left = dims.left
      r.right = dims.right
      if (r.left !== 'none' || r.right !== 'none') unhide('paths')
    }
    if(mode==='foot'||mode==='bike'){
      Object.assign(r,{lamps:dims.lamps,signals:dims.signals,lightFrom:dims.lightFrom,lightTo:dims.lightTo})
    }
    if (mode === 'foot') {
      r.railings=dims.railings
      r.stairs = dims.stairs
      r.grade = dims.grade
      if (dims.stairs === 'manual') r.lift = dims.lift
      const { steps, length } = pathProfile(map, r)
      notify('Gehweg · ' + length.toFixed(1) + ' m · ' + steps + ' Stufen')
    }
    if (r.branch&&branchHost) {
      const n = branchHost
      if(mode==='rail'){
        const parent=n.route
        r.tracks=1;r.w=railWidths[1]
        r.knots![0].x=n.point.x;r.knots![0].z=n.point.z;resample(r)
        const gap=(parent.w+r.w)*.5
        if(!samplePath(r.points,3).some(p=>dist(p,n.point)<=64&&nearest(p,parent).d>gap)||nearest(r.points.at(-1)!,parent).d<gap){
          undo.pop();notify('Weiche weiter vom bisherigen Gleisbett wegführen.');return
        }
      }
      const start = roadProfile(map, r)[0]
      r.startHeight = clamp((r.startHeight ?? 0) + (n.y - start.y) * scale(), 0, 60)
    }
    if (routeType(r)) {
      const cut = !landing(map, r, 0) || !landing(map, r, -1)
      if (!trim(map, r)) {
        undo.pop()
        notify('Start und Ende müssen an Land liegen.')
        points = []
        view.outline(null)
        updatePanel()
        return
      }
      if (cut) notify('Strecke bis zum letzten sicheren Landpunkt gekürzt.')
    }
    map.routes.push(r)
    unhide(layerOf(r))
    map.objects = map.objects.filter((o) => o.kind !== 'tree' || roadDistance(r, o) > o.w / 2)
    if (mode === 'road' && dims.sides !== 'off') {
      develop(map, r, rand(map.settings.seed + map.routes.length), dims.sides as 'mixed' | 'house' | 'shop')
      unhide('buildings')
    }
  }
  points = []
  if (dock) {
    dims.branch = false
    dock = undefined
  }
  commit()
  updatePanel()
}
function stationSite(p:Point, w:number, d:number, fixed?:Route, force=false, flip=false) {
  const r=fixed??closestTrack(p,'rail')?.route
  if(!r || r.kind!=='rail' || r.yard)return
  const t=view.world.tracks.get(r)
  if(!t?.length || (!force && nearest(p,r).d>r.w/2+d/2+18))return
  return stationFit(map,r,t,p,w,d,railSide(r,p)*(flip?-1:1),view.world.junctions)
}
function newStation(o:Item,number=1) {
  const index=map.objects.filter(q=>q.kind==='station').length+number
  return {...o,id:'o'+uid(),label:(o.label??'Bahnhof')+' '+index,dwell:o.dwell??dims.dwell}
}
function selectStation(o:Item) {
  choose('select')
  selected=o
  category='rail'
  view.followTrain=false
  view.hidden.delete('buildings')
  view.hidden.delete('rail')
  view.visibility()
  updatePanel()
  view.outline(o)
  inspector.scrollTop=0
}
function stationAction(a:string) {
  if(selected?.kind==='station' && a.startsWith('station-extra-')){
    checkpoint()
    selected.extra=Number(a.at(-1))
    commit()
    updatePanel()
    return
  }
  if(selected?.kind==='station' && a.startsWith('station-line-')){
    const id=a.slice(13)
    const links=selected.lines??[]
    if(!connections(map,selected).some(r=>r.id===id))return
    if(links.length>=6&&!links.includes(id)){notify('Maximal sechs weitere Strecken.');return}
    checkpoint()
    selected.lines=links.includes(id)?links.filter(v=>v!==id):[...links,id]
    commit()
    updatePanel()
    return
  }
  if(a.startsWith('station-pick-')){
    const o=map.objects.find(v=>v.kind==='station' && v.id===a.slice(13))
    if(o){
      selectStation(o)
      view.focus.set(o.x,height(map,o.x,o.z)+(o.offset??0),o.z)
      view.zoom=Math.max(view.zoom,3)
      view.position()
    }
    return
  }
  if(a==='station-connect' || a==='station-flip') {
    if(selected?.kind!=='station')return
    const o=selected
    const r=map.routes.find(q=>q.id && q.id===o.attached)
    const site=stationSite(o,o.w,o.d,r,true,a==='station-flip')
    if(!site){notify('Zeichne zuerst ein Gleis.');return}
    const candidate={...o,...site}
    if(!stationFits(candidate,o)){notify('Hier ist kein Platz für den Bahnsteig.');return}
    checkpoint()
    Object.assign(o,site)
    delete o.yawOffset
    commit()
    updatePanel()
    return
  }
  const route=selected?.kind==='rail'?selected:map.routes.find(r=>r.kind==='rail')
  if(!route)return
  if(a==='station-place'){
    choose('rail','station')
    dock=route
    inspector.classList.remove('open')
    notify('Neben das markierte Gleis klicken.')
    return
  }
  if(a!=='station-pair'||platforms(map,route).length)return
  const track=view.world.tracks.get(route)!
  const length=track.at(-1)!.length
  if(length<60){notify('Zu kurz für zwei Endbahnhöfe.');return}
  const w=Math.min(64,Math.floor(length*.36)), d=14
  const pair:Item[]=[]
  for(const at of [w/2+2,length-w/2-2]){
    const p=atDistance(track,at)
    const choices=[1,-1].flatMap(side=>{
      const site=stationFit(map,route,track,p,w,d,side,view.world.junctions)
      return site?[newStation({kind:'station',d,h:7,style:0,...site},pair.length+1)]:[]
    })
    const o=choices.find(v=>stationFits(v) && !pair.some(q=>dist(v,q)<w+1))
    if(!o){notify('An einem Ende fehlt Platz. Platziere die Bahnhöfe einzeln.');return}
    pair.push(o)
  }
  checkpoint()
  map.objects=map.objects.filter(o=>o.kind!=='tree' || !pair.some(q=>footprint(q,o,o.w/2)))
  map.objects.push(...pair)
  unhide('buildings')
  commit()
  updatePanel()
  if(map.objects.includes(pair[0]))notify('Zwei Bahnhöfe gesetzt · Simulation starten')
}
function stationFits(o:Item,skip?:Item) {
  if (!skip && !stationGround(map,o)) return false
  if(map.routes.some(r=>(o===skip || r.id!==o.attached)&&conflicts(o,r,map)))return false
  return !map.objects.some(q=>q!==skip && isBuilding(q) && overlaps(o,q,.4))
}
function placement(p: Point): Item {
  const o = rawPlacement(p)
  o.assetScale = dims.assetScale
  if(o.kind==='tree')o.palm=dims.canopy==='palm'
  if (o.kind === 'field') Object.assign(o, {crop:dims.crop, rowGap:dims.rowGap, cover:dims.cover})
  if (o.kind === 'meadow') Object.assign(o, {meadow:dims.meadow, cover:dims.cover})
  if (o.kind === 'lamp' || (dims.align && ['stop','parking','konbini','fuel'].includes(o.kind))) {
    o.yawOffset = radians(dims.rotate)
    o.angle += o.yawOffset
  }
  return o
}
function rawPlacement(p: Point): Item {
  const { w, d, h, rotate } = dims,
    angle = mode==='lamp' ? lampAngle(map,p) :
      dims.align && ['stop','parking','konbini','fuel'].includes(mode) ? 0 : radians(rotate)
  if(mode==='station') {
    const site=stationSite(p,w,d,dock)
    return {kind:'station' as const,d,h,style:0,...(site??{x:p.x,z:p.z,angle,w})}
  }
  const transit = mode === 'stop'
  if (dims.align && transit) {
    const target = dock?.kind==='road'?{...nearest(p,dock),route:dock,y:atDistance(view.world.tracks.get(dock)!,fraction(dock,p)*view.world.tracks.get(dock)!.at(-1)!.length).y}:closestTrack(p,dims.taxi?'road':'any')
    if (target && target.d < target.route.w / 2 + d / 2 + 14) {
      if(target.route.kind==='rail'){
        const width=Math.max(w,18),depth=Math.max(d,6)
        const site=stationSite(p,width,depth,target.route)
        return {kind:'station',label:'Haltepunkt',d:depth,h:Math.max(h,4),style:0,
          ...(site??{x:p.x,z:p.z,angle,w:width})}
      }
      const pos = roadside({...map,routes:[target.route]}, p, d, angle, 'road')
      return {
        kind: mode as ObjectKind,
        ...pos,
        w,
        d,
        h,
        style: 0,
        attached: target.route.id,taxi:dims.taxi||undefined,
        offset: target.y - height(map, pos.x, pos.z) - 0.65,
      }
    }
  }
  const align = dims.align && ['parking', 'konbini', 'fuel'].includes(mode)
  if (align && dock) {
    const n = nearest(p, dock)
    const side = (p.z - n.point.z) * Math.cos(n.angle) - (p.x - n.point.x) * Math.sin(n.angle) < 0 ? -1 : 1
    const q = { x: n.point.x - side * Math.sin(n.angle), z: n.point.z + side * Math.cos(n.angle) }
    return {
      kind: mode as ObjectKind,
      ...roadside({ ...map, routes: [dock] }, q, d, angle),
      w,
      d,
      h,
      style: 0,
      attached: dock.id,
    }
  }
  const pos = align ? roadside(map, p, d, angle) : { ...p, angle }
  return { kind: mode as ObjectKind, ...pos, w, d, h, style: 0 }
}
function treeStyle() {
  const f = Math.random()
  return dims.canopy === 'pine' ? f * .789 : dims.canopy === 'leaf' ? .79 + f * .21 : f
}
function place(p: Point, prepared?: Item) {
  let o = prepared ?? placement(p)
  if (!onMap(map,o.x,o.z)) {
    notify('Der Mittelpunkt muss auf der Karte liegen.')
    return
  }
  if (map.objects.length >= 15000) {notify('Maximale Objektzahl erreicht.');return}
  if(o.kind==='station') {
    if(!o.attached){notify('Wähle einen freien, geraden Gleisabschnitt an Land.');return}
    if(!stationFits(o)){notify('Bahnsteig blockiert. Wähle einen freien, geraden Abschnitt.');return}
    o=newStation(o)
  }
  if(o.kind==='stop'){
    if(dims.taxi)o.taxi=true
    if(dims.align&&!o.attached){notify('Wähle einen freien Abschnitt direkt an der Straße oder am Gleis.');return}
  }
  if (o.kind === 'tree' && !treeSite(map, o, o.w)) {
    notify('Zu steil oder zu nah an Wasser oder Kartenrand.')
    return
  }
  if (isBuilding(o)) {
    if (o.kind === 'house' || o.kind === 'shop' || o.kind === 'tower')
      Object.assign(o, { architecture: dims.architecture, roof: dims.roof, windows: dims.windows })
    if (tool === 'building' && dims.role !== 'auto') o.role = dims.role as Item['role']
    if (!dock && dims.align && ['fuel', 'konbini', 'parking'].includes(mode)) {
      const n = closestTrack(o, 'road')
      if (n && Math.abs(roadDistance(n.route, o) - o.d / 2 - 1.5) < 0.2) o.attached = n.route.id
    }
    if(o.kind==='parking'&&dims.align&&!o.attached){
      notify('Für eine Einfahrt näher an der Straße platzieren oder „An Straße ausrichten“ ausschalten.');return
    }
    if(o.attached&&(o.kind==='parking'||o.kind==='stop')){
      const lip=frontageLip(o,view.world.tracks,view.world.junctions)
      if(!lip){
        notify('Kein ebener Anschluss. Wähle eine gerade Straßenseite oder setze die Drehung zurück.');return
      }
    }
    if (map.routes.some((r) => !(o.kind==='station'&&r.id===o.attached) && conflicts(o, r, map))) {
      notify('Hier verläuft eine Strecke. Wähle eine freie Fläche daneben.')
      return
    }
  }
  if (height(map, o.x, o.z) + ('offset' in o ? (o.offset ?? 0) : 0) < 0) {
    notify('Platziere das Objekt an Land.')
    return
  }
  checkpoint()
  o.style = o.kind === 'tree' ? treeStyle() : Math.random()
  unhide(layerOf(o))
  if (o.kind !== 'tree' && !isPlot(o.kind))
    map.objects = map.objects.filter((t) => t.kind !== 'tree' || dist(t, o) > Math.max(o.w, o.d) * 0.63)
  map.objects.push(o)
  const missing:string[]=[]
  if(['station','shop','house','tower','plaza'].includes(o.kind)){
    identify(map)
    if(dims.autoAccess && !amenity(map,o,'walk') && o.kind==='station') missing.push('Zuweg')
    if(dims.autoParking && !amenity(map,o,'parking'))missing.push('Parkplatz')
    if(dims.autoBus && o.kind==='station' && !amenity(map,o,'bus'))missing.push('Bushalt')
    if(dims.autoTaxi && o.kind==='station' && !amenity(map,o,'taxi'))missing.push('Taxistand')
    if(dims.autoAccess)unhide('paths')
  }
  commit()
  if(missing.length && map.objects.includes(o)) notify('Kein freier Anschluss · '+missing.join(', '))
  else if(o.kind==='station' && map.objects.includes(o)) {
    updatePanel()
    notify(o.attached ? o.label+' · mit Gleis verbunden' : 'Bahnhof ohne Gleisanschluss')
  }
  if (map.objects.includes(o)) return o
}
function brush(p: Point, startHeight: number) {
  const r = dims.radius
  if(mode==='lots'){
    unhide('buildings')
    if(!dims.addStreet)paintLots(map,p,r,dims.lotKind,false)
    else if(drag){(drag.paint??=[]).push({...p})}
  }else if (mode === 'forest') {
    const rng = Math.random
    const spacing = dims.spacingTrees
    const amount = Math.max(1, Math.round(r*r / (spacing * spacing) * dims.power / 90))
    for (let i = 0; i < amount && map.objects.length < 15000; i++) {
      const a = rng() * Math.PI * 2,
        l = Math.sqrt(rng()) * r,
        v = { x: p.x + l * Math.cos(a), z: p.z + l * Math.sin(a) }
      const h = (9 + rng() * (dims.canopy==='palm'?6:17)) * dims.treeSize / (100*scale()), w = h * .5
      if (treeSite(map,v,w) && !nearRoad(map,v,Math.max(3,w*.35)) && !nearObject(map,v,w*.3)
        && !map.objects.some(o => o.kind === 'tree' && dist(o,v) < spacing)) {
        map.objects.push({...v,kind:'tree',palm:dims.canopy==='palm',w,d:w,h,angle:rng()*Math.PI*2,style:treeStyle()})
      }
    }
    unhide('forest')
  } else if (mode === 'prune') {
    if (!view.hidden.has('forest')) map.objects = map.objects.filter(o =>
      o.kind !== 'tree' || dist(o,p)>r || Math.random()*100 >= dims.power)
  } else if (mode === 'clear') {
    map.objects = map.objects.filter((o) => dist(o, p) > r || view.hidden.has(layerOf(o)))
  } else {
    sculpt(
      map,
      p,
      r,
      mode as SculptMode,
      dims.fixed ? dims.target : startHeight,
      dims.power,
      dims.softness,
      dims.stepHeight,
    )
    unhide('terrain')
    if (tool === 'water') unhide('water')
  }
}
function openActiveEndpoint(keyboard=false) {
  if(!selected || !('points' in selected) || selected.shape || selected.kind==='tunnel' || extending || view.section!==undefined) return
  const i=view.active, k=knots(selected)
  if(i!==0 && i!==k.length-1)return
  const a=view.grips.find(g=>g.kind==='anchor' && g.i===i)
  const bar=document.querySelector<HTMLElement>('[data-a="curve-endpoint"]')?.getBoundingClientRect()
  const visible=a && a.x>80 && a.y>70 && a.x<(compact()?innerWidth:inspector.getBoundingClientRect().left) && a.y<innerHeight-60
  endpointPopup(selected,i,visible?a.x:bar?bar.left+bar.width/2:innerWidth/2,visible?a.y:bar?.top??innerHeight/2)
  if(keyboard && !popup.hidden)popup.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus({preventScroll:true})
}
function endpointPopup(r:Route, i:number, x:number, y:number) {
  const anchors=knots(r)
  if (r.kind==='tunnel' || (i!==0 && i!==anchors.length-1) || dist(anchors[0],anchors.at(-1)!)<=.5) return
  popup.dataset.name='endpoint'
  popup.dataset.side=i===0?'first':'last'
  const track=view.world.tracks.get(r)
  const stations=r.kind==='rail' && !r.yard && track ? endpointStations(map,r,track,i===0,view.world.junctions) : undefined
  popup.innerHTML=ui.endpointMenu(r,i===0,anchors.length>=3,stations)
  popup.hidden=false
  const w=popup.offsetWidth,h=popup.offsetHeight
  const edge=compact()?innerWidth:Math.min(innerWidth,inspector.getBoundingClientRect().left||innerWidth)
  // Open toward free space, keeping the anchor and its tangent accessible.
  const right=clamp(edge,Math.min(innerWidth,w+16),innerWidth)
  const margin=48, inset=8, options=[
    [x+margin,y-h*.38],[x-w-margin,y-h*.38],[x-w*.5,y+margin],[x-w*.5,y-h-margin],
  ]
  const handles=view.grips.filter(g=>g.i===i&&g.kind!=='plus')
  const locations=options.map(([u,v])=>{
    const l=clamp(u,inset,right-w-inset), t=clamp(v,inset,innerHeight-h-inset)
    const covered=(a:number,b:number)=>a>l-13&&a<l+w+13&&b>t-13&&b<t+h+13
    const score=Math.abs(u-l)+Math.abs(v-t)+(covered(x,y)?3000:0)+
      handles.reduce((cost,g)=>cost+(covered(g.x,g.y)?g.kind==='anchor'?2000:450:0),0)
    return {l,t,score}
  }).sort((a,b)=>a.score-b.score)
  popup.style.left=locations[0].l+'px'
  popup.style.top=locations[0].t+'px'
  popup.scrollTop=0
}
function nextSection(action:string) {
  if(popup.hidden || popup.dataset.name!=='endpoint' || !selected || !('points' in selected))return
  popup.hidden=true
  const r=selected, start=popup.dataset.side==='first', anchors=knots(r)
  const {x,z}=anchors.at(start?0:-1)!
  view.section=view.sectionHover=undefined
  view.snapTarget=undefined
  if(action.startsWith('station-') && r.kind==='rail' && !r.yard){
    const track=view.world.tracks.get(r)
    if(!track)return
    const {halt,station,multi,existing}=endpointStations(map,r,track,start,view.world.junctions)
    if(action==='station-existing' && existing){
      checkpoint()
      existing.lines=[...(existing.lines??[]),r.id!]
      commit()
      if(map.objects.includes(existing)){
        selectStation(existing)
        notify((existing.label??'Bahnhof')+' · Strecke verbunden')
      }
      return
    }
    const site=action==='station-halt'?halt:action==='station-multi'?multi:station
    if(!site){notify('Kein freier, gerader Gleisabschnitt an diesem Ende.');return}
    if(action==='station-halt')Object.assign(site,{label:'Haltepunkt',dwell:Math.min(dims.dwell,8)})
    const placed=place({x,z},site)
    if(placed)selectStation(placed)
    return
  }
  if(action==='parking'){choose('building','parking');dims.align=true;dock=r;return}
  if(action==='house'||action==='stop'){choose(ui.groupOf(action),action);dims.align=true;return}
  if(action==='tunnel'){
    choose('road','tunnel');dims.interior=r.kind==='rail'?'rail':'road'
    dims.boreTracks=r.tracks??1
    dims.w=Math.max(boreMinimum(dims),r.w+2);points=[{x,z}];showTunnel(points);updatePanel();return
  }
  if (['branch','foot','pier'].includes(action)) {
    const kind=action==='branch'?r.kind:action as 'foot'|'pier'
    choose(ui.groupOf(kind),kind)
    if(kind===r.kind) {
      dims.w=r.w
      dims.smooth=r.smooth!==false
      if(kind==='road' || kind==='rail') {
        dims.branch=true
        dims.startHeight=dims.endHeight=0
        dims.base='auto'
        dock=r
        if(kind==='rail'){dims.tracks=1;dims.w=railWidths[1]}
        else dims.lanes=r.lanes??2
      }
    }
    points=[{x,z}]
    penGuide(points)
  } else {
    extending=start?'first':'last'
    view.active=start?0:anchors.length-1
    extensionShape=action==='tangent'||action==='straight'?action:'bezier'
    if(action==='close') {
      const other=anchors.at(start?-1:0)!
      appendPoint(r,{x:other.x,z:other.z})
      return
    }
    view.outline(r)
  }
  inspector.classList.remove('open')
  updatePanel()
}
function toggleMenu(name: string) {
  if (!popup.hidden && popup.dataset.name === name) {
    popup.hidden = true
    return
  }
  popup.innerHTML =
    name==='travel'?ui.travelMenu():name === 'look' ? ui.lookPanel(view) : name === 'project' ? ui.projectMenu(!!trafficExample,!!originalProject) : ui.exportMenu()
  popup.dataset.name = name
  popup.hidden = false
  const r = act(name).getBoundingClientRect()
  popup.style.left =
    clamp(
      name === 'project' ? r.left : r.right - popup.offsetWidth,
      8,
      innerWidth - popup.offsetWidth - 8,
    ) + 'px'
  if (name === 'look') {
    popup.style.left =
      clamp(r.left - popup.offsetWidth * 0.32, 7, innerWidth - popup.offsetWidth - 7) + 'px'
    view.onTime()
  }
  popup.style.top = r.bottom + 8 + 'px'
}
function rename() {
  ui.dialog(
    '<form><input id="rename" aria-label="Kartenname" maxlength="64" required><button class="primary action full">Übernehmen</button></form>',
    'Karte umbenennen',
  )
  const input = el<HTMLInputElement>('#rename')
  input.value = map.name
  input.select()
  el('form').onsubmit = (e) => {
    e.preventDefault()
    if (!input.value.trim()) return
    checkpoint()
    map.name = input.value.trim()
    box.close()
    save()
  }
}
let tileTarget:Plot=[0,0]
function tilePanelSettings():TileSettings {
  const field=(name:string)=>popup.querySelector<HTMLInputElement>('[data-k="tile'+name+'"]')!
  const choice=(name:string)=>popup.querySelector<HTMLButtonElement>('[data-tiles="'+name+'"] [aria-pressed="true"]')!.dataset.a!.split(':')[2]
  return {
    landscape:choice('landscape') as TileLandscape,
    biome:choice('biome') as TileBiome,
    seed:clamp(Math.round(+field('Seed').value),0,999999),
    relief:+field('Relief').value,water:+field('Water').value,density:+field('Density').value,
    trees:field('Trees').checked,roads:field('Roads').checked,houses:field('Houses').checked,
  }
}
function updateTilePreview() {
  const s=tileOptions(map,tileTarget,tilePanelSettings())
  const {landscape,biome}=tileProfile(s), sample=tileSampler(map,tileTarget,s)
  const picture=popup.querySelector<HTMLCanvasElement>('.tile-preview canvas')!
  const label=tileLandscapes[landscape]+' · '+tileBiomes[biome]
  popup.querySelector('.tile-preview figcaption')!.textContent=label
  picture.setAttribute('aria-label','Geländevorschau: '+label)
  const context=picture.getContext('2d')
  if(!context)return
  const {width,height:h}=picture, data=context.createImageData(width,h)
  // The target stays square. Include its real neighbours, including any
  // hand-sculpted relief, so an inlet or a ridge can be followed across the edge.
  const [col,row]=tileTarget,tx=col*1000,tz=row*1000
  const plots=plotsOf(map)
  const occupied=plots.some(([x,z])=>col===x&&row===z)
  const region=occupied?map:{...map,tiles:{left:0,right:0,top:0,bottom:0,...map.tiles,plots:[...plots,tileTarget]}}
  const climate=climateField(region,([i,j])=>{
    if(i===col&&j===row)return biome
    const neighbor=map.tiles?.settings?.[i+','+j]
    return neighbor&&(neighbor.biome||neighbor.landscape)?tileProfile(neighbor).biome:'temperate'
  })
  const step=1380/h
  const terrainAt=(x:number,z:number)=>Math.abs(x)<=500&&Math.abs(z)<=500?sample(x,z):
    onMap(map,x+tx,z+tz)?height(map,x+tx,z+tz):NaN
  const terrain=new Float32Array(width*h)
  for(let j=0;j<h;j++)for(let i=0;i<width;i++){
    const x=(i+.5-width/2)*step,z=(j+.5-h/2)*step,y=terrainAt(x,z)
    const idx=j*width+i
    terrain[idx]=y
    if(!Number.isFinite(y))continue
    const prior=i&&j?terrain[idx-width-1]:y
    const shade=Number.isFinite(prior)?clamp((y-prior)*2.1,-45,60):0
    let r=0,g=0,b=0
    climate(x+tx,z+tz,(name,w)=>{
      const palette=biomePalette[name]
      const color=y<0?(y<-6?0x387192:0x6399a3):y<4?0xdcc48d:y>141?0xd3d5ca:y>80?palette.rock:y>31?palette.high:palette.low
      r+=(color>>16)*w;g+=((color>>8)&255)*w;b+=(color&255)*w
    })
    const k=idx*4
    data.data[k]=r+shade;data.data[k+1]=g+shade;data.data[k+2]=b+shade;data.data[k+3]=255
  }
  context.putImageData(data,0,0)
  context.save()
  context.translate(width/2,h/2);context.scale(1/step,1/step)
  for(const r of map.routes){
    if(r.id==='tile'+String(col).replace('-','n')+'x'+String(row).replace('-','n')+'road')continue
    context.strokeStyle=r.kind==='river'?'#65b6db':'#2e373c'
    context.lineWidth=Math.max(step,r.w)
    context.beginPath()
    for(const p of r.points)context.lineTo(p.x-tx,p.z-tz)
    context.stroke()
  }
  context.lineWidth=step;context.strokeStyle='#e3ffac';context.setLineDash([4*step,3*step])
  context.strokeRect(-500,-500,1000,1000)
  context.restore()
}
function openTilePanel(plot:Plot,x:number,y:number) {
  tileTarget=plot
  const stored=map.tiles?.settings?.[plot.join(',')]
  const exists=plotsOf(map).some(([i,j])=>i===plot[0]&&j===plot[1])
  popup.dataset.name='tile'
  popup.innerHTML=ui.tilePanel(tileOptions(map,plot,{seed:stored?.seed??newTileSeed()}),exists)
  popup.hidden=false
  popup.style.left=clamp(x-popup.offsetWidth,8,Math.max(8,innerWidth-popup.offsetWidth-8))+'px'
  popup.style.top=clamp(y-popup.offsetHeight*.6,8,Math.max(8,innerHeight-popup.offsetHeight-8))+'px'
  updateTilePreview()
  popup.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({preventScroll:true})
}
function buildTile(plot:Plot,settings:TileSettings){
  const exists=plotsOf(map).some(([x,z])=>x===plot[0]&&z===plot[1])
  if(!exists&&!neighbors(map).some(([x,z])=>x===plot[0]&&z===plot[1]))return
  checkpoint()
  try{
    generateTile(map,plot,settings)
    identify(map)
    readProject(JSON.stringify(map))
  }catch{
    load(undo.pop()!,undefined,true)
    notify('Änderung würde die Karte ungültig machen. Kachel unverändert.')
    return
  }
  commit(false)
  if(!exists)view.reset()
  updatePanel();inspector.querySelector('.lb-tiles')?.scrollIntoView({block:'nearest'})
  notify((exists?'Kachel aktualisiert':'Kachel ergänzt')+' · Strg Z zum Rückgängigmachen')
}
inspector.addEventListener('contextmenu',e=>{
  const target=(e.target as Element).closest<HTMLElement>('.plot-map [data-a]')
  if(!target)return
  e.preventDefault()
  const [,x,z]=target.dataset.a!.split(':')
  openTilePanel([+x,+z],e.clientX,e.clientY)
})
const dice = () => Math.floor(10000 + Math.random() * 90000)
import {manageLines} from './bus-manager'
async function action(a: string) {
  if(a.startsWith('landnode-')&&selected&&'points' in selected&&selected.shape){
    view.active=Number(a.slice(9));view.outline(selected);updatePanel();return
  }
  if(a.startsWith('edit-isle-')){openLand({island:Number(a.slice(10))});return}
  if(selected&&'points' in selected&&selected.shape&&a==='landform-dice'){
    checkpoint();selected.seed=dice();commit();updatePanel();return
  }
  if(selected&&'points' in selected&&selected.shape==='ridge'&&a==='level-peaks'){
    const r=selected,value=r.knots![view.active].peak??r.rise??70
    checkpoint();r.rise=value
    for(const k of r.knots!)k.peak=value
    resample(r);commit();updatePanel();return
  }
  if(a==='plan-region'||a==='plan-city'){
    if(points.length||preview||extending||view.walking||box.open)return
    popup.hidden=true;tip.hidden=true
    openWorldPlanner(box,map,pending,a==='plan-city',(next,keep)=>{
      checkpoint()
      load(next,undefined,keep)
      notify((keep?'Stadt hinzugefügt':'Region übernommen')+' · Strg Z zum Rückgängigmachen')
    })
    return
  }
  if(a==='viewport-station'&&syncStation&&selected?.kind==='station'&&!originalProject){
    stationHandle=stationHandle?undefined:selected.id
    updatePanel()
    return
  }
  tip.hidden = true
  if(a==='local-design'){
    if(points.length||preview||extending||view.walking){notify('Beende zuerst die laufende Bearbeitung oder Erkundung.');return}
    localDesign.toggle();return
  }
  if(a==='beach-brush'||a==='beach-curve'){
    dims.beachCurve=a==='beach-curve';view.outline(null);updatePanel();return
  }
  if(a==='brush-reset'&&!selected&&Object.hasOwn(brushes,mode)){
    const [radius,power,softness]=brushes[mode as SculptMode]
    Object.assign(dims,{radius,power,softness})
    rememberBrush();updatePanel()
    act(a).focus({preventScroll:true});return
  }
  if(a.startsWith('beach-preset-')){
    const preset=beachPresets.find(p=>'beach-preset-'+p.id===a)
    if(!preset)return
    const {width,shelf,drop}=preset
    if(selected&&'points' in selected&&selected.shape==='beach'){
      const k=selected.knots![view.active]
      const profile=authoredProfile(preset,scale())
      if(!k||matchesProfile(beachProfile(k),profile))return
      checkpoint()
      Object.assign(k,profile)
      resample(selected);commit()
    }else if(!selected&&atBeach()){
      Object.assign(dims,{sandWidth:width,shelf,drop})
      if(points.length)penGuide(points)
    }else return
    updatePanel()
    act(a)?.focus({preventScroll:true});return
  }
  if(a==='beach-all'&&selected&&'points' in selected&&selected.shape==='beach'){
    const profile=beachProfile(selected.knots![view.active])
    checkpoint()
    for(const k of selected.knots!)Object.assign(k,profile)
    resample(selected);commit();updatePanel();return
  }
  if(a==='bus-manager'){
    popup.hidden=true
    if(preview||points.length||extending){notify('Beende zuerst die laufende Bearbeitung.');return}
    manageLines(map,view,lines=>{
      checkpoint();map.busLines=lines;commit(false);updatePanel()
      notify(lines.length?'Buslinien gespeichert · Rückfahrt automatisch':'Automatische Buslinien aktiv')
    });return
  }
  if(a==='rail-seat'){view.passenger.seat();return}
  if(a==='rail-exit'){
    const issue=view.passenger.alight()
    if(issue)notify(issue)
    return
  }
  if(['ride-passenger','rail-ride','rail-current','rail-board','rail-wait'].includes(a)){
    popup.hidden=true
    if(preview||points.length||extending){notify('Beende zuerst die laufende Bearbeitung.');return}
    const running=view.running,hidden=view.hidden.delete('rail')
    if(hidden)view.visibility()
    if(!running)view.traffic(true)
    const issue=a==='rail-wait'&&selected?.kind==='station'?view.passenger.waitAt(selected):
      view.passenger.board(view.walking?view.eye.position:view.focus,a==='rail-board',
      a==='rail-current'?view.trainIndex:undefined)
    if(issue){
      if(!running)view.traffic(false)
      if(hidden){view.hidden.add('rail');view.visibility()}
      notify(issue);return
    }
    pickingWalk=false
    ui.trafficLabel(true)
    if(view.passenger.riding)passengerHUD()
    return
  }
  if(a==='bus-seat'){view.mobility?.seat();return}
  if(a==='board'||a==='alight'||a==='request-stop'){
    const sim=view.mobility
    if(!sim)return
    if(a==='request-stop')sim.request()
    else {
      const issue=a==='board'?sim.board(view.eye.position,true):sim.alight()
      if(issue)notify(issue)
    }
    return
  }
  if(a.startsWith('change-')){
    const mode=landModes.find(m=>a==='change-'+m)
    if(mode){
      const issue=view.drive.switchMode(view,mode)
      if(issue)notify(issue)
      return
    }
  }
  if (preview && ['save', 'glb', 'png', 'map-image', 'ue', 'r16', 'quests', 'walk'].includes(a)) {
    popup.hidden = true
    notify('Bitte zuerst die Insel übernehmen oder die Vorschau verwerfen.')
    return
  }
  if(tunnelling() && (a==='tunnel-curve'||a==='tunnel-direct') && points.length<2){
    dims.tunnelCurve=a==='tunnel-curve'
    if(!dims.tunnelCurve)points=points.map(({x,z})=>({x,z}))
    updatePanel()
    showTunnel(points)
    return
  }
  if(a==='tunnel-split' && selected?.kind==='tunnel'){
    const r=selected
    if(knots(r).length>=128){notify('Maximal 128 Anker pro Tunnel.');return}
    const i=clamp(view.active,0,knots(r).length-2)
    checkpoint()
    r.knots??=knots(r)
    split(r,i)
    resample(r)
    view.active=i+1
    commit()
    updatePanel()
    return
  }
  if(selected?.kind==='tunnel'&&['connect-portals','portal-a','portal-b'].includes(a)){
    const r=selected
    if(a==='connect-portals'){
      checkpoint()
      const n=connectTunnel(r)
      if(!n){undo.pop();notify('Keine freien Anschlüsse innerhalb von 155 Karteneinheiten.');return}
      commit();updatePanel()
    }else{
      const k=r.interior==='rail'?'rail':'road'
      choose(k,k)
      if(k==='rail'){dims.tracks=boreRailSpan(r).count;dims.w=railWidths[dims.tracks]}else{dims.lanes=2;dims.w=Math.min(roadWidths[2],r.w-2)}
      dims.branch=false;dims.base='auto';dims.startHeight=dims.endHeight=0
      points=[{...r.points.at(a==='portal-a'?0:-1)!}]
      penGuide(points);updatePanel()
    }
    return
  }
  if(a==='travel'){
    if(view.walking||pickingWalk){exitWalk();return}
    toggleMenu('travel')
    return
  }
  if(a.startsWith('ride-')){
    popup.hidden=true
    if(preview){notify('Übernimm zuerst die Inselvorschau.');return}
    if(a==='ride-bus'||a==='ride-taxi'){
      const wasRunning=view.running
      view.hidden.delete('road');view.visibility()
      view.traffic(true);ui.trafficLabel(true)
      if(!view.mobility?.services.some(s=>s.shuttle.line.taxi===(a==='ride-taxi'))){
        if(!wasRunning){view.traffic(false);ui.trafficLabel(false)}
        notify('Keine Linie verfügbar. Zwei erreichbare Halte oder eine längere Straße anlegen.')
        return
      }
    }
    travelMode=a.slice(5) as Vehicle
    inspector.classList.remove('open')
    pickingWalk=true;canvas.style.cursor='crosshair'
    notify(travelNames[travelMode]+(['bus','taxi'].includes(travelMode)?' · Linie auf der Karte wählen und mitfahren':' · Start auf der Karte anklicken')+' · Esc zum Abbrechen',60000)
    return
  }
  if(a.startsWith('zone-')||a.startsWith('via-')){
    const r=map.shapes?.[+a.split('-')[1]]
    if(!r)return
    if(a.startsWith('zone-'))inspectRoute(r)
    else{
      const p=r.knots!.reduce((q,k)=>({x:q.x+k.x/r.knots!.length,z:q.z+k.z/r.knots!.length}),{x:0,z:0})
      const q=inside(p,r)?p:r.points.find(v=>inside(v,r))
      if(q){points.push({x:q.x,z:q.z});penGuide(points);updatePanel()}
    }
    return
  }
  if(a==='way-dice'){
    const input=el<HTMLInputElement>('#waySeed')
    input.value=String(dice());if(!selected)dims.waySeed=+input.value
    return
  }
  if((a==='trail-manual'||a==='trail-auto')&&tool==='road'&&mode==='trail'){
    dims.automatic=a==='trail-auto'
    updatePanel();redrawGuides()
    return
  }
  if(a==='reroute'&&selected&&'points' in selected&&selected.recipe){
    makeTrails({...selected.recipe,branches:+el<HTMLInputElement>('[data-k="branchCount"]').value,trail:selected.trail!,w:selected.w,seed:clamp(Math.round(+el<HTMLInputElement>('#waySeed').value),0,999999)},selected)
    return
  }
  if(a==='reduce-curve'&&selected&&'points' in selected){
    const r=selected,before=knots(r).length
    const simplified=simple(r.points,Math.max(1.2,r.w*.13))
    if(before<=simplified.length){notify('Keine überflüssigen Anker gefunden.');return}
    checkpoint();initKnots(r,simplified,true);view.active=0;commit();updatePanel();return
  }
  if (a.startsWith('tip-')) {nextSection(a.slice(4));return}
  if(popup.dataset.name==='endpoint') popup.hidden=true
  if (['size-less','size-more','size-reset'].includes(a)) {
    const pct = Math.round(((assetTarget()?.assetScale ?? 1)*100))
    setAssetSize(a==='size-reset' ? 100 : pct+(a==='size-more'?10:-10))
    return
  }
  if(a.startsWith('plant-')){
    const [,key,value] = a.split('-')
    if (!(key==='crop' && Object.hasOwn(crops,value) || key==='meadow' && Object.hasOwn(meadows,value))) return
    if(selected) checkpoint()
    Object.assign(selected??dims,{[key]:value})
    if(selected) commit(false)
    updatePanel()
    return
  }
  if(a==='curve-endpoint'){openActiveEndpoint();return}
  if(selected && 'points' in selected && /^(river|curve)-(next|prev)-node$/.test(a)){
    const nodes=knots(selected)
    if(!nodes.length)return
    extending=''
    view.section=view.sectionHover=undefined
    view.snapTarget=undefined
    view.active=(view.active+nodes.length+(a.endsWith('next-node')?1:-1))%nodes.length
    view.outline(selected)
    updatePanel()
    return
  }
  if(selected?.kind==='river' && a.startsWith('river-size-')){
      const nodes=selected.knots??=knots(selected)
      const [width,bank,depth]=[[14,9,5],[38,16,10],[82,26,17]][Number(a.at(-1))]
      checkpoint()
      Object.assign(selected,{w:width,bank,depth})
      nodes.forEach(p=>p.width=width)
      resample(selected)
      commit()
    updatePanel()
    return
  }
  if(a.startsWith('amenity-') && selected && 'x' in selected){
    const type=a.slice(8) as Amenity
    if(type==='walk' && map.routes.some(r=>r.accessFor===selected?.id)){
      notify('Der Zuweg ist bereits angelegt.');return
    }
    const before=structuredClone(map)
    if(!amenity(map,selected,type)){
      notify('Kein freier Anschluss. Prüfe Abstand, Bebauung und Straßenverlauf.')
      return
    }
    undo.push(before);if(undo.length>24)undo.shift()
    redo.length=0
    unhide(type==='walk'?'paths':'buildings')
    commit()
    updatePanel()
    return
  }
  if(a.startsWith('station-')){stationAction(a);return}
  if(a.startsWith('train-')){
    if(a==='train-close') {
      view.followTrain=false
      view.hideTrainHUD=true
    }
    if(a==='train-rate')view.railRate=view.railRate===4?1:view.railRate*2
    if(a==='train-next' && view.trains.length)view.trainIndex=(view.trainIndex+1)%view.trains.length
    if(a==='train-follow')view.followTrain=!view.followTrain
    const train=view.trains[view.trainIndex]?.train
    if(train && (view.followTrain || a==='train-next')){
      const p=train.sample()
      view.focus.set(p.x,p.y,p.z)
      view.zoom=Math.max(4,view.zoom)
      view.position()
    }
    view.trainHUD()
    return
  }
  if (a.startsWith('quick-')) {
    const key = a.slice(6)
    if (key.startsWith('mode-')) {
      const sub = key.slice(5) as Mode
      const group = ui.groupOf(sub)
      if (selected || tool !== group || mode !== sub) choose(group, sub)
    } else await action(key)
    inspector.classList.remove('open')
    return
  }
  if (view.section !== undefined && ['remove-knot','straighten','simplify-stream','island-remove','delete'].includes(a)) {
    view.section = view.sectionHover = undefined
  }
  if (a === 'section') {
    extending = ''
    view.section = view.section === undefined ? -1 : undefined
    view.sectionHover = undefined
    if (view.section !== undefined && closed) notify('Abschnitt glätten · Start- und Endpunkt anklicken')
    inspector.classList.remove('open')
    redrawGuides()
    updatePanel()
    return
  }
  if(a==='drawing'){drawing=!drawing;updatePanel();return}
  if(a==='magnet'){magnet=!magnet;view.snapTarget=undefined;updatePanel();redrawGuides();return}
  if(a==='extend-done'){
    extending=''
    view.snapTarget=undefined
    view.outline(selected);updatePanel();return
  }
  if(a==='tile-dice'){
    const field=el<HTMLInputElement>('#tileSeed')
    field.value=String(newTileSeed(Number(field.value)))
    updateTilePreview()
    return
  }
  if(a.startsWith('tile-choice:')){
    const [,group,value]=a.split(':')
    for(const choice of popup.querySelectorAll<HTMLButtonElement>('[data-tiles="'+group+'"] button'))
      choice.setAttribute('aria-pressed',String(choice.dataset.a===`tile-choice:${group}:${value}`))
    updateTilePreview()
    return
  }
  if(a==='tile-apply'){
    const settings=tilePanelSettings()
    popup.hidden=true
    buildTile(tileTarget,settings);return
  }
  if(a.startsWith('plot-options:')){
    const [,i,j]=a.split(':')
    const trigger=inspector.querySelector<HTMLElement>('[data-a="'+a+'"]')
    const rect=trigger?.getBoundingClientRect()
    openTilePanel([+i,+j],rect?.left??innerWidth/2,rect?.top??innerHeight/2)
    return
  }
  if(a.startsWith('plot:')||a.startsWith('regen:')){
    const [,i,j]=a.split(':')
    const stored=map.tiles?.settings?.[i+','+j]
    popup.hidden=true
    buildTile([+i,+j],{landscape:stored?.landscape??stored?.land??'auto',seed:newTileSeed(stored?.seed)})
    return
  }
  if (a.startsWith('edges-')) {
    const lane = a.slice(6) as Lane
    if (selected && 'points' in selected) {
      checkpoint()
      selected.left = selected.right = lane
      view.hidden.delete('paths')
      commit()
    } else if (mode === 'rail') dims.railLeft = dims.railRight = lane
    else dims.left = dims.right = lane
    updatePanel()
    return
  }
  if (a.startsWith('dock-') && selected?.kind === 'road') {
    const parent = selected
    const option = a.slice(5)
    if (option === 'exit') {
      choose('road', 'road')
      dims.branch = true
      dims.base = 'auto'
      dims.startHeight = dims.endHeight = 0
    } else {
      if(option==='bus'||option==='taxi'){choose('rail','stop');dims.taxi=option==='taxi'}
      else choose('building', option as Mode)
      dims.align = true
    }
    dock = parent
    inspector.classList.remove('open')
    updatePanel()
    notify(
      option === 'exit'
        ? 'Auf der markierten Straße den ersten Anker setzen.'
        : 'An der gewünschten Straßenseite platzieren oder dorthin ziehen.',
      4500,
    )
    view.outline(parent)
    return
  }
  if (a === 'xray') {
    view.survey.xray = !view.survey.xray
    if (view.survey.xray) {
      view.hidden.delete('road')
      view.visibility()
    }
    redrawGuides()
    updatePanel()
    return
  }
  if ((a === 'walk-a' || a === 'walk-b') && selected?.kind === 'tunnel') {
    const track = view.world.tracks.get(selected)
    if (!track || track.length < 2) return
    const [start, next] = a === 'walk-a' ? [track[0], track[1]] : [track.at(-1)!, track.at(-2)!]
    inspector.classList.remove('open')
    pickingWalk = false
    view.drive.enter(view,'walk',start,start.y)
    view.aim = Math.atan2(start.x - next.x, start.z - next.z)
    view.pitch = Math.atan2(next.y - start.y, dist(next, start)) + 0.045
    return
  }
  if (a === 'new-tunnel') {
    choose('road', 'tunnel')
    return
  }
  if (a === 'island-open') {
    choose('island')
    return
  }
  if (tool === 'island' && (a.startsWith('island-') || a.startsWith('shape-'))) {
    islandAction(a)
    return
  }
  if (a.startsWith('entry-') && selected && 'x' in selected) {
    const door = view.world.access.doors.get(selected)
    if (!door) return
    const { x, y, z } = door.step
    if (a === 'entry-auto') {
      checkpoint()
      delete selected.doorOffset
      commit(false)
      updatePanel()
    } else if (a === 'entry-foot') {
      choose('road', 'foot')
      points = [{ x, z }]
      view.outline(null, points)
      updatePanel()
      inspector.classList.remove('open')
      notify('Mit einem Gehweg verbinden und Enter drücken.')
    } else {
      view.focus.set(x, y + 1, z)
      view.plan = false
      view.azimuth = -door.angle + 0.37
      view.tilt = 0.36
      view.clearSight()
      view.zoom = 37
      view.position()
    }
    return
  }
  if (a.startsWith('npc-')) {
    popup.hidden = true
    npcAction(a.slice(4))
    return
  }
  if (a === 'time') a = 'look'
  if (a === 'export' || a === 'look' || a === 'project') {
    toggleMenu(a)
    return
  }
  if (a.startsWith('hour-')) {
    view.cycle = false
    view.light(Number(a.slice(5)))
    save()
    popup.innerHTML = ui.lookPanel(view)
    view.onTime()
    return
  }
  if (a.startsWith('look-')) {
    const name = a.slice(5) as keyof typeof ui.looks
    view.style(name)
    el('#look-name').textContent = ui.looks[name]
    el('#legend').innerHTML =
      name === 'heat'
        ? 'Engpassrisiko · gering <i></i> hoch'
        : name === 'contour'
          ? 'Höhenlinien · 10 m'
          : ''
    popup.innerHTML = ui.lookPanel(view)
    view.onTime()
    return
  }
  popup.hidden = true
  if (a === 'restore-stream') {
    const recovered = recoverRiver(map)
    if (recovered) {
      checkpoint()
      map.ground = recovered.ground
      map.routes.push(recovered.river)
      editRiver(recovered.river)
      commit()
      updatePanel()
    }
    return
  }
  if (a.startsWith('river-')) {
    const river = map.routes.find((r) => r.id === a.slice(6) && r.kind === 'river')
    if (river) editRiver(river)
    return
  }
  if (extra(a)) return
  if (a.startsWith('tool-')) choose(a.slice(5) as Tool)
  else if (a.startsWith('mode-')) choose(tool, a.slice(5) as Mode)
  else if (a.startsWith('land-')) {
    pending.land = a.slice(5) as Settings['land']
    updatePanel()
  } else if (a.startsWith('layer-')) {
    const layer = a.slice(6) as Layer
    if (!view.hidden.delete(layer)) view.hidden.add(layer)
    if (selected && view.hidden.has(layerOf(selected))) selected = null
    view.visibility()
    redrawGuides()
    updatePanel()
  } else
    switch (a) {
      case 'undo':
        history(true)
        break
      case 'redo':
        history(false)
        break
      case 'delete':
        if (selected) erase(selected)
        break
      case 'finish':
        if(tunnelling())finishTunnel(points)
        else layPath()
        break
      case 'cancel':
        clearDraft()
        break
      case 'dice':
        pending.seed = dice()
        updatePanel()
        break
      case 'generate':
        if ((Object.keys(pending) as (keyof Settings)[]).every((k) => pending[k] === map.settings[k]))
          pending.seed = dice()
        checkpoint()
        load(generate(pending, map.name))
        view.reset()
        notify('Karte neu generiert · Strg Z zum Rückgängigmachen')
        break
      case 'show':
        inspector.classList.toggle('open')
        break
      case 'collapse':
        folded = !folded
        updatePanel()
        break
      case 'layers':
        expanded = !expanded
        if (expanded) folded = true
        else folded = false
        updatePanel()
        break
      case '3d':
      case '2d':
        view.plan = a === '2d'
        view.position()
        break
      case 'fit':
        view.reset()
        break
      case 'north':
        view.azimuth = 0
        view.position()
        break
      case 'in':
        view.magnify(1.25)
        break
      case 'out':
        view.magnify(0.8)
        break
      case 'zoom':
        view.zoom = 1
        view.position()
        break
      case 'grid':
        view.grid.visible = !view.grid.visible
        act(a).classList.toggle('on', view.grid.visible)
        view.draw()
        break
      case 'snap':
        snap = !snap
        act(a).classList.toggle('on', snap)
        notify(snap ? 'Rasterfang an · '+(10*scale()).toLocaleString('de-DE')+' m' : 'Rasterfang aus')
        break
      case 'traffic':
        if (
          !view.running &&
          !map.routes.some((r) => ['road','rail','foot','bike'].includes(r.kind)) && !map.heights.some(h=>h<-.9) &&
          !map.people?.some((n) => n.enabled && n.home)
        ) {
          notify('Lege eine Bahnstrecke, eine Straße oder einen NPC mit Zuhause an.')
          break
        }
        if (!view.running) {
          view.hideTrainHUD=false
          view.hidden.delete('rail')
          view.hidden.delete('road')
          view.visibility()
          updatePanel()
        }
        view.traffic(!view.running)
        ui.trafficLabel(view.running)
        updatePanel()
        notify(view.running ? [view.trains.length?view.trains.length+(view.trains.length===1?' Zug':' Züge'):'',view.mobility?.summary].filter(Boolean).join(' · ')||'Simulation läuft' : 'Simulation pausiert')
        break
      case 'help':
      case 'keys':
        if (box.open) box.close()
        ui.help(a === 'keys')
        break
      case 'close':
        box.close()
        break
      case 'rename':
        rename()
        break
      case 'traffic-example':
      case 'traffic-return': {
        if(!trafficExample)break
        if(points.length||preview||extending){notify('Laufende Bearbeitung zuerst abschließen oder abbrechen.');break}
        if(originalProject){
          if(a==='traffic-example'&&JSON.stringify(map)!==originalProject.snapshot){
            ui.dialog('<p>Änderungen an der Testkarte gehen beim Verlassen verloren. Über „Projekt speichern“ kannst du sie vorher exportieren.</p><button class="action secondary full" data-a="close">Weiter testen</button><button class="action primary full" data-a="traffic-return">Test beenden</button>','Zurück zum Projekt')
            break
          }
          if(box.open)box.close()
          const previous=originalProject
          originalProject=undefined
          undo.splice(0,undo.length,...previous.undo)
          redo.splice(0,redo.length,...previous.redo)
          load(previous.map)
          notify('Projekt wieder geöffnet')
        }else if(a==='traffic-example'){
          let sample:Project
          try{sample=readProject(new TextDecoder().decode(Uint8Array.from(atob(trafficExample),c=>c.charCodeAt(0))))}
          catch{notify('Die Beispielkarte konnte nicht geladen werden.');break}
          originalProject={map,undo:undo.splice(0),redo:redo.splice(0),snapshot:''}
          load(sample)
          originalProject.snapshot=JSON.stringify(map)
          notify('Testkarte · Personenmenü → Bus → Strecke anklicken. Zurück über das Kartenmenü.',6500)
        }
        break
      }
      case 'new':
        checkpoint()
        load(generate({ ...initial, land: 'flat', size: map.settings.size, town: false, density: 0 }))
        view.reset()
        notify('Leere Karte · Strg Z zur vorherigen Karte')
        break
      case 'open':
        if(originalProject){notify('Über das Kartenmenü zuerst zum Projekt zurückkehren.');break}
        file.click()
        break
      case 'ue':
      case 'glb':
      case 'map-image':
      case 'png':
      case 'r16':
      case 'save':
        notify('Export wird vorbereitet …', 60000)
        try {
          await exportFile(view, a)
          if((window as any).__lbProject){notify('Export gespeichert · In Unreal „Exportordner“ öffnen.',5000);break}
          if (a === 'ue') {
            notify('Unreal-Datei exportiert')
            ui.dialog(
              '<p>Wähle die exportierte Datei am Karten-Actor BP_LB_Map und starte unter Werkzeuge den Level-Box-Import. Der Export enthält alle Ebenen, auch ausgeblendete.</p>',
              'Unreal Engine',
            )
          } else if (a === 'r16') {
            const { xy, z } = unrealScale(map.settings.size)
            notify('Höhenkarte exportiert')
            ui.dialog(
              '<p>Wähle die R16-Datei im Landscape-Modus unter „Aus Datei importieren“. Die Höhenkarte enthält die Geländeoberfläche ohne Gebäude oder Wasser.</p><div class="line">Auflösung <kbd>'+(1008*boundsOf(map).cols+1)+' × '+(1008*boundsOf(map).rows+1)+'</kbd></div><div class="line">Skalierung X und Y <kbd>' +
                xy +
                '</kbd></div><div class="line">Skalierung Z <kbd>' +
                z +
                '</kbd></div><div class="line">Meereshöhe <kbd>0</kbd></div>',
              'Unreal Landscape',
            )
          } else notify('Download gestartet')
        } catch (err) {
          notify(err instanceof Error ? err.message : 'Export fehlgeschlagen')
        }
        break
    }
}
file.onchange = async () => {
  if (!file.files?.length) return
  try {
    const p = readProject(await file.files[0].text())
    checkpoint()
    load(p)
    view.reset()
    notify('Projekt geöffnet')
  } catch {
    notify('Die Datei ist kein gültiges Level Box-Projekt.')
  }
  file.value = ''
}
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement
  const button = target.closest<HTMLElement>('[data-a]')
  if (button) void action(button.dataset.a!)
  else if (!popup.contains(target) && !(target===canvas && popup.dataset.name==='endpoint')) popup.hidden = true
  if (box.open && target === box && e.clientX < box.getBoundingClientRect().left) box.close()
})
document.addEventListener('input', (e) => {
  const input = e.target as HTMLInputElement
  const key = input.dataset.k
  if (!key) return
  if (key === 'day') {
    view.cycle = false
    view.light(+input.value / 60)
    return
  }
  if (key === 'cycle') {
    view.cycle = input.checked
    if(!view.cycle)save()
    view.draw()
    return
  }
  let val: string | number | boolean = input.value
  if (input.type === 'range') {
    val = Number(val)
    input.style.setProperty(
      '--pct',
      ((val - Number(input.min)) / (Number(input.max) - Number(input.min))) * 100 + '%',
    )
    input.parentElement!.querySelector('output')!.textContent =
      String(+(val * Number(input.dataset.scale)).toFixed(1)) + input.dataset.unit
  } else if (['lanes', 'tracks', 'parkAngle', 'forwardLanes','boreTracks'].includes(key)) val = Number(input.value)
  else if (input.type === 'checkbox') val = input.checked
  else if (key === 'seed' || key === 'size') val = clamp(Math.round(Number(val)), 0, 999999)
  if(key.startsWith('tile')){
    if(['tileSeed','tileWater','tileRelief'].includes(key))updateTilePreview()
    return
  }
  if (key === 'xray') return
  if (tool === 'island') {
    if (key === 'islandSeed') island.seed = clamp(Math.round(+input.value), 0, 999999)
    else if (Object.hasOwn(island, key)) Object.assign(island, { [key]: val })
    return
  }
  if (tool === 'people') return
  if (tool === 'rail' && mode === 'rail' && ['left', 'right'].includes(key)) return
  if(key==='waySeed'){if(!selected)dims.waySeed=clamp(Math.round(+input.value),0,999999);return}
  if (['datum','coastWidth','cliffs','ranges','autoLots'].includes(key)||Object.hasOwn(pending, key)) Object.assign(pending, { [key]: val })
  else if (!selected) Object.assign(dims, { [key]: val })
})
document.addEventListener('change', (e) => {
  const input = e.target as HTMLInputElement,
    k = input.dataset.k
  if (input.id === 'asset-size') {
    if (Number.isFinite(input.valueAsNumber)) setAssetSize(input.valueAsNumber)
    else updatePanel()
    return
  }
  if (k === 'xray') {
    void action('xray')
    return
  }
  if (tool === 'island' && k && input.closest('#inspector')) {
    if (k === 'islandSeed') input.value = String(island.seed)
    if (closed) openPreview()
    else autoIsland()
    return
  }
  if (tool === 'people' && input.closest('#inspector')) {
    void npcChange(input)
    return
  }
  if (k === 'seed') input.value = String(pending.seed)
  if (input.dataset.texture) {
    void uploadTexture(input)
    return
  }
  if(k==='day'){save();return}
  if (!k || k === 'cycle') return
  if(k==='autoConnect'&&selected?.kind==='tunnel'){
    dims.autoConnect=input.checked
    return
  }
  if(['interior','tunnelWays','openCuts','boreTracks','autoConnect'].includes(k)){
    if(selected?.kind==='tunnel'){
      checkpoint()
      Object.assign(selected,{[k]:input.type==='checkbox'?input.checked:k==='boreTracks'?+input.value:input.value})
      selected.w=Math.max(selected.w,boreMinimum(selected))
      commit()
    }else{
      if(k==='autoConnect'||k==='interior')view.snapTarget=undefined
      dims.w=Math.max(dims.w,boreMinimum(dims))
    }
    updatePanel()
    if(tunnelling())showTunnel(points)
    return
  }
  if((k==='seats'||k==='trail')&&selected&&'points' in selected&&selected.trail){
    checkpoint()
    if(k==='seats'){
      if(selected.recipe)selected.recipe.benches=input.checked
      const owner=selected.id
      map.objects=map.objects.filter(o=>o.kind!=='bench'||o.zone!==owner)
      if(input.checked){unhide('buildings');trailBenches(map,selected)}
    }else{
      selected.trail=input.value as TrailPlan['trail']
      if(selected.recipe)selected.recipe.trail=selected.trail
    }
    commit(false);updatePanel();return
  }
  if(k==='palms'&&selected&&'points' in selected&&selected.shape==='beach'){
    checkpoint();selected.palms=input.checked;commit();updatePanel();return
  }
  if(k&&['sandWidth','shelf','drop'].includes(k)){
    if(selected&&'points' in selected&&selected.shape==='beach'){
      const focused=document.activeElement===input
      checkpoint()
      Object.assign(selected.knots![view.active],{[k==='sandWidth'?'width':k]:+input.value/scale()})
      resample(selected);commit();updatePanel()
      if(focused)inspector.querySelector<HTMLInputElement>('[data-k="'+k+'"]')?.focus({preventScroll:true})
    }else if(points.length&&atBeach())penGuide(points)
    return
  }
  if(k==='peak'&&selected&&'points' in selected&&selected.shape==='ridge'){
    checkpoint();selected.knots![view.active].peak=+input.value;resample(selected);commit();updatePanel();return
  }
  if (k === 'country' || k === 'town' || k === 'styleSet') {
    updatePanel()
    return
  }
  if(k==='shore'){
    if(selected?.kind==='river'){checkpoint();selected.shore=input.value as Route['shore'];commit()}
    updatePanel()
    return
  }
  if (k === 'smooth' && isLine()) {
    dims.smooth = input.checked
    redrawGuides()
    return
  }
  if (k === 'smooth' && selected && 'points' in selected && selected.kind!=='tunnel') {
    checkpoint()
    selected.knots??=knots(selected)
    selected.smooth = input.checked
    resample(selected)
    commit()
    updatePanel()
    return
  }
  if ((k === 'face' || k === 'doorOffset') && selected && 'x' in selected) {
    checkpoint()
    Object.assign(selected, { [k]: k === 'face' ? input.value : +input.value })
    commit(false)
    updatePanel()
    return
  }
  if (k === 'region') {
    const profile = preset(input.value as Region)
    if (selected && 'points' in selected) {
      checkpoint()
      Object.assign(selected, profile)
      view.hidden.delete('paths')
      commit()
    } else Object.assign(dims, profile)
    updatePanel()
    return
  }
  if (k === 'slopeLimit') {
    checkpoint()
    map.settings.maxSlope = pending.maxSlope = +input.value
    const count = map.objects.length
    commit()
    if (map.objects.length < count)
      notify(`${count - map.objects.length} Bäume entfernt · Strg Z zum Rückgängigmachen`)
    updatePanel()
    return
  }
  if (!selected) {
    if (tunnelling() && k === 'w') showTunnel(points)
    if (mode === 'rail' && (k === 'left' || k === 'right')) {
      if (k === 'left') dims.railLeft = input.value as Lane
      else dims.railRight = input.value as Lane
    }
    if (k === 'left' || k === 'right') updatePanel()
    if (isPlace() && ['w','d','h'].includes(k)) {
      dims.assetScale = 1
      showTransform(dims)
    }
    if (isBrush()) rememberBrush()
    if (k === 'tracks') dims.w = railWidths[dims.tracks]
    if (k === 'lanes') {
      dims.w = roadWidths[dims.lanes]
      dims.forwardLanes = Math.ceil(dims.lanes / 2)
    }
    if (['stairs', 'align', 'base', 'branch', 'tracks', 'lanes', 'fixed', 'rotate',
      'lamps', 'signals', 'parking', 'sides'].includes(k)) updatePanel()
    return
  }
  if (
    [
      'traffic',
      'limit',
      'cars',
      'dwell','taxi',
      'line',
      'arrows',
      'crosswalk',
      'lamps','signals',
      'architecture',
      'windows',
      'roof',
      'role',
      'label',
    ].includes(k)
  ) {
    checkpoint()
    Object.assign(selected, {
      [k]: input.type === 'checkbox' ? input.checked : ['limit','cars','dwell'].includes(k) ? +input.value : input.value,
    })
    if ('points' in selected && k === 'architecture')
      for (const o of map.objects) if (o.source === selected.id) o.architecture = selected.architecture
    commit(false)
    updatePanel()
    return
  }
  if (
    ![
      'base',
      'startHeight',
      'endHeight',
      'spacing',
      'parking',
      'parkAngle',
      'tracks',
      'lanes',
      'forwardLanes',
      'nodeWidth','lightFrom','lightTo',
      'cover',
      'flank','ruggedness',
      'rowGap',
      'depth',
      'bank',
      'beach',
      'rotate',
      'w',
      'h',
      'd',
      'left',
      'right',
      'stairs', 'railings',
      'grade',
      'lift',
      'kind',
    ].includes(k)
  )
    return
  checkpoint()
  if (k === 'nodeWidth' && selected.kind === 'river') {
    selected.knots![view.active].width = +input.value
    resample(selected)
  } else if (k === 'rotate' && 'angle' in selected) setRotation(selected,radians(+input.value))
  else if (['base', 'parking', 'left', 'right', 'stairs', 'railings', 'kind'].includes(k) && 'points' in selected) {
    if (k === 'stairs' && input.value === 'manual' && selected.stairs !== 'manual') {
      const { maxGrade } = pathProfile(map, selected)
      if (maxGrade < 0.01 && !selected.lift) selected.lift = 3
      if (maxGrade >= 0.01) selected.lift ??= 0
    }
    if (k === 'kind') {
      if (input.value === 'bike') {
        delete selected.railings
        delete selected.stairs
        delete selected.grade
        delete selected.lift
      } else {
        selected.stairs = 'auto'
        selected.grade = defaultGrade
      }
    }
    Object.assign(selected, { [k]: input.value })
    if (k === 'left' || k === 'right') view.hidden.delete('paths')
  } else {
    Object.assign(selected, { [k]: +input.value })
    if ('x' in selected && ['w','d','h'].includes(k)) {
      if (selected.kind==='tree' && k==='w') selected.d=selected.w
      selected.assetScale=1
    }
    if (k === 'tracks') selected.w = railWidths[+input.value]
    if (k === 'lanes' && selected.kind === 'road') {
      selected.w = roadWidths[+input.value]
      selected.forwardLanes = Math.ceil(+input.value / 2)
    }
  }
  commit()
  updatePanel()
})
function contextualHelp(){
  const panel=inspector.querySelector<HTMLElement>('.content')
  if(!panel)return
  const titles:string[]=[]
  for(const node of panel.querySelectorAll<HTMLElement>('[data-tool-info],details[data-fold=tips],p.hint,small.hint,small.snap-hint')){
    if(node.querySelector('button,input,select,a'))continue
    const text=node.dataset.toolInfo??node.querySelector('small')?.textContent??node.textContent
    if(!text?.trim())continue
    const prev=node.previousElementSibling
    if(node.matches('[data-tool-info],details')||!prev)titles.push(text)
    else if(prev.matches('button,.lb-discover,.line,.rail-status')){
      const row=document.createElement('div')
      row.className='lb-info-line'
      prev.before(row);row.append(prev)
      row.insertAdjacentHTML('beforeend',ui.info(text))
    }else titles.push(text)
    node.remove()
  }
  if(titles.length){
    const title=panel.previousElementSibling!
    title.insertAdjacentHTML('afterend',ui.info(titles.join(' ')))
    title.nextElementSibling!.classList.add('lb-info-title')
  }
}
function toggleInfo(target:HTMLElement){
  const wasOpen=target.getAttribute('aria-expanded')==='true'
  closeInfo()
  if(wasOpen)return
  const text=document.createElement('div')
  text.className='lb-explanation'
  text.id='lb-explanation'
  text.textContent=target.getAttribute('aria-description')
  target.setAttribute('aria-expanded','true')
  target.setAttribute('aria-controls',text.id)
  const host=target.closest('.lb-info-line,.route-help,.route-label,.line,legend,label,summary,.switch,.range')??target
  host.after(text)
  text.scrollIntoView({block:'nearest'})
}
function closeInfo(){
  document.getElementById('lb-explanation')?.remove()
  const opened=document.querySelector('.lb-info[aria-expanded=true]')
  opened?.setAttribute('aria-expanded','false')
  opened?.removeAttribute('aria-controls')
}
document.addEventListener('click',e=>{
  const target=(e.target as HTMLElement).closest<HTMLElement>('.lb-info')
  if(!target){if(!(e.target as HTMLElement).closest('.lb-explanation'))closeInfo();return}
  e.preventDefault();e.stopPropagation();toggleInfo(target)
},true)
document.addEventListener('keydown',e=>{
  const target=(e.target as HTMLElement).closest<HTMLElement>('.lb-info')
  if(e.key==='Escape'&&document.getElementById('lb-explanation')){
    e.preventDefault();e.stopPropagation();closeInfo()
  }else if(target&&(e.key==='Enter'||e.key===' ')){
    e.preventDefault();e.stopPropagation();if(!e.repeat)toggleInfo(target)
  }
},true)

type Drag = {
  land?:LandHit
  action: 'scale' | 'platform-end' | 'coast' | 'extend' | 'area' | 'bore' | 'pan' | 'orbit' | 'grip' | 'stroke' | 'line' | 'pick' | 'move' | 'click'
  id: number
  x: number
  y: number
  ox: number
  oy: number
  moved: boolean
  p?: Point
  last?: Point
  h: number
  e?: Entity
  anchor?: Knot
  before?: Knot[]
  old?: Entity
  paint?:Point[]
  gizmo?:View['handles'][number]
  platform?:{station:Item; grip:View['platformEnds'][number]; resize:ReturnType<typeof beginPlatformResize>}
  crossing?:CrossingGrip
  grip?: Grip
}
let drag: Drag | undefined,
  space = false
const touches = new Map<number, Point>()
const pinch = () => dist(...([...touches.values()] as [Point, Point]))
canvas.oncontextmenu = (e) => e.preventDefault()
function assetTarget() {
  return selected && 'x' in selected ? selected : isPlace() ? dims : undefined
}
function setRotation(o:Item,angle:number) {
  if(o.kind==='station'&&o.attached)return
  if (o.kind==='lamp' || o.attached || o.source)
    o.yawOffset = radians(degrees((o.yawOffset??0)+angle-o.angle))
  o.angle = radians(degrees(angle))
}
function setAssetSize(pct:number) {
  const v=assetTarget()
  if(!v) return
  const next = resized('kind' in v?v.kind:mode as ObjectKind,v,clamp(pct,10,800)/100/(v.assetScale??1))
  if (Math.abs(next.assetScale*100-pct)>.51) notify('Größengrenze erreicht · '+Math.round(next.assetScale*100)+' %')
  if (selected && next.assetScale !== (v.assetScale??1)) {
    checkpoint()
    Object.assign(v,next)
    commit()
  } else Object.assign(v,next)
  updatePanel()
}
function showTransform(v:Item|typeof dims) {
  const pct = document.querySelector<HTMLInputElement>('#asset-size')
  if (pct) pct.value = String(Math.round((v.assetScale??1)*100))
  const label = document.getElementById('asset-angle')
  if (label) label.textContent = Math.round('angle' in v ? degrees(v.angle) : v.rotate)+'°'
}
// Keep the outline responsive while a touchpad sends many small deltas.
// Snapshot once and rebuild the meshes only when the gesture ends.
let transforming = 0,lastFlip=-Infinity
function finishTransform(event?:Event) {
  if (!transforming) return
  clearTimeout(transforming)
  transforming=0
  if (selected) commit()
  // Keep the control under the pointer mounted until its click is dispatched.
  if (!(event?.target instanceof Node && inspector.contains(event.target))) updatePanel()
}
document.addEventListener('pointerdown',finishTransform,true)
document.addEventListener('keydown',e=>{
  if(e.target instanceof HTMLInputElement && e.target.id==='asset-size' && e.key==='Enter') {
    e.preventDefault()
    e.target.blur()
  }
  if (!['Control','Shift','Meta'].includes(e.key)) finishTransform()
},true)
window.addEventListener('blur',finishTransform)
window.addEventListener('pagehide',finishTransform)
canvas.addEventListener('wheel', (e) => {
  e.preventDefault()
  if (box.open || view.walking) return
  if (popup.dataset.name==='endpoint') popup.hidden=true
  const v=assetTarget()
  if(e.shiftKey && (selected?.kind==='station' || (isPlace() && mode==='station'))){
    if(selected?.kind==='station'){
      if(performance.now()-lastFlip>320)stationAction('station-flip')
      lastFlip=performance.now()
    }
    else notify('Bahnsteigseite mit dem Mauszeiger am Gleis wählen.')
    return
  }
  if (v && (e.shiftKey || e.ctrlKey || e.metaKey)) {
    if(drag && drag.action!=='click')return
    const raw = Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX
    const delta=clamp(raw*(e.deltaMode===1?32:e.deltaMode===2?100:1),-200,200)
    if(!delta)return
    if(!transforming && selected) checkpoint()
    clearTimeout(transforming)
    if(e.shiftKey) {
      if ('angle' in v) setRotation(v,v.angle+delta*Math.PI/1200)
      else v.rotate = (v.rotate+delta*.15+360)%360
    } else {
      const rate = Math.abs(delta)<30 ? .006 : .001
      Object.assign(v,resized('kind' in v?v.kind:mode as ObjectKind,v,Math.exp(-delta*rate)))
    }
    showTransform(v)
    if ('kind' in v) view.outline(v)
    else {
      const p=view.pick(e.clientX,e.clientY)?.p
      if(p) view.outline(placement(snapPoint(p)))
    }
    transforming=window.setTimeout(finishTransform,180)
    return
  }
  finishTransform()
  view.magnify(Math.exp(-clamp(e.deltaY, -200, 200) * 0.0015), e.clientX, e.clientY)
},{passive:false})
function angleLock(p:Point, origin:Point={x:0,z:0}){
  const step=Math.PI/4
  const a=Math.round(Math.atan2(p.z-origin.z,p.x-origin.x)/step)*step
  const length=dist(p,origin)
  return {x:origin.x+Math.cos(a)*length,z:origin.z+Math.sin(a)*length}
}
function lockedPoint(p:Point, origin:Point){
  const q=angleLock(p,origin),bounds=boundsOf(map)
  const dx=q.x-origin.x,dz=q.z-origin.z
  const f=Math.min(1,dx?((dx<0?bounds.min:bounds.max)-origin.x)/dx:1,dz?((dz<0?bounds.north:bounds.south)-origin.z)/dz:1)
  view.snapTarget=undefined
  return {x:origin.x+dx*f,z:origin.z+dz*f}
}
function hit(e: PointerEvent, objects = false) {
  const result = view.pick(e.clientX, e.clientY, objects)
  if(result&&!objects&&atBeach()){
    const q=coastalSnap(result.p)
    view.snapTarget=q
    if(!q)return
    result.p=q;return result
  }
  if(!result)view.snapTarget=undefined
  if (result && !objects) {
    result.p = e.shiftKey&&points.length&&(isLine()||tunnelling()||tool==='island') ? lockedPoint(result.p,points.at(-1)!) : snapPoint(result.p,e)
    if(view.snaps.active)view.snapEdit=!drawing&&!e.ctrlKey&&!points.length&&mode!=='trail'&&
      !!(view.hitGuide(e.clientX,e.clientY)||view.hitCross(e.clientX,e.clientY))
  }
  return result
}
function pointerDelta(d: Drag, x: number, y: number) {
  const angle = view.plan ? 0 : view.azimuth
  const u = (x - d.ox) / view.scale
  const v = (y - d.oy) / view.scale / (view.plan ? 1 : Math.sin(view.tilt))
  return { x: u * Math.cos(angle) + v * Math.sin(angle), z: -u * Math.sin(angle) + v * Math.cos(angle) }
}
function platformResizeCursor(g: View['platformEnds'][number]) {
  if (Math.abs(g.v)<.42) return 'ew-resize'
  if (Math.abs(g.u)<.42) return 'ns-resize'
  return g.u*g.v>0?'nwse-resize':'nesw-resize'
}
function clearPlatformResize() {
  view.platformResize=undefined
  view.outline(selected)
  canvas.style.cursor=''
}
function extensionGuide(r: Route, p: Knot) {
  const draft = structuredClone(r)
  appendPoint(draft, p, true)
  const k = knots(draft)
  view.outline(null, [], 0, { k, smooth: r.smooth !== false, active: extending === 'first' ? 0 : k.length-1 })
}
function hitGrip(x: number, y: number) {
  let best:Grip|undefined, gap=selected?.kind==='tunnel'?13:11
  for(const g of view.grips){
    const d=Math.hypot(g.x-x,g.y-y)
    if(d<=gap){best=g;gap=d}
  }
  return best
}
function selectSection(i: number) {
  const start = view.section!
  if (start < 0 || start === i) {
    view.section = i
    view.active = i
    if (closed) coastActive = i
    notify('')
    redrawGuides()
  } else {
    view.section = view.sectionHover = undefined
    if (closed) {
      smoothSection(points, start, i, true, true)
      openPreview()
    } else if (selected && 'points' in selected) {
      checkpoint()
      selected.knots ??= knots(selected)
      smoothSection(selected.knots, start, i, selected.smooth)
      resample(selected)
      commit()
    }
  }
  updatePanel()
}
function cancelPen(d?: Drag) {
  if (d?.before) {
    points = d.before
    coastActive = Math.min(coastActive, points.length-1)
  } else if (d?.action === 'line' && d.anchor === points.at(-1)) points.pop()
  if (d?.before || d?.action === 'line' || d?.action === 'extend') {
    view.snapTarget = undefined
    redrawGuides()
    updatePanel()
  }
}
function moveEntity(e: Entity, old: Entity, dx: number, dz: number) {
  const shift = (p: Point) => ({ x: clamp(p.x + dx,boundsOf(map).min,boundsOf(map).max), z: clamp(p.z + dz, boundsOf(map).north,boundsOf(map).south) })
  if ('points' in e && 'points' in old) {
    delete e.accessFor
    e.points = old.points.map(shift)
    if (old.knots) e.knots = old.knots.map((k) => ({ ...k, ...shift(k) }))
    if (e.kind === 'river'||e.shape) resample(e)
  } else if ('x' in old) {
    if(e.kind==='station' && old.attached) {
      const p=shift(old)
      const site=stationSite(p,e.w,e.d)??stationSite(p,e.w,e.d,map.routes.find(r=>r.id===old.attached),true)
      if(site) {
        const candidate={...site,angle:site.angle+(old.yawOffset??0)}
        if(stationFits({...e,...candidate},e)) Object.assign(e,candidate)
      }
      return
    }
    const pos=shift(old)
    if((e.kind==='parking'||e.kind==='stop')&&magnet){
      const road=closestTrack(pos,'road')
      if(road&&road.d<road.route.w/2+e.d/2+13){
        const q=roadside({...map,routes:[road.route]},pos,e.d,e.angle)
        const lip=frontageLip({...e,...q,attached:road.route.id},view.world.tracks,view.world.junctions)
        if(lip){
          Object.assign(e,q,{attached:road.route.id,yawOffset:0})
          delete e.source
          if(e.kind==='stop')e.offset=lip.y-height(map,q.x,q.z)-1
          return
        }
      }
    }
    Object.assign(e, pos)
    if ('source' in e) delete e.source
    if ('zone' in e && (e.zone?.startsWith('tile')||e.kind==='bench'&&map.routes.some(r=>r.trail&&r.id===e.zone)))delete e.zone
    if ('attached' in e) {
      delete e.attached
      delete e.offset
    }
  }
}
canvas.onpointerdown = (e) => {
  if (box.open) return
  if (view.walking) {
    canvas.setPointerCapture(e.pointerId)
    heldLook = true
    return
  }
  if (pickingWalk) {
    const spot = view.pick(e.clientX, e.clientY, true)
    const transit=travelMode==='bus'||travelMode==='taxi'
    const platform=travelMode==='walk'&&spot?.entity&&['station','stop','parking','plaza'].includes(spot.entity.kind)
    if (!spot || (!transit&&!platform&&spot.entity && 'x' in spot.entity && isBuilding(spot.entity))) {
      notify('Klicke auf eine freie Stelle am Boden.')
      return
    }
    const issue=transit?view.mobility!.board(spot.p,false,travelMode==='taxi'):view.drive.enter(view,travelMode,spot.p)
    if(issue){notify(issue);return}
    pickingWalk=false
    notify(travelNames[travelMode],900)
    return
  }
  if (!popup.hidden) {
    popup.hidden = true
    if(popup.dataset.name!=='endpoint' || !(hitGrip(e.clientX,e.clientY)||view.endTips.some(t=>Math.hypot(t.x-e.clientX,t.y-e.clientY)<13)||view.hitCross(e.clientX,e.clientY)))return
  }
  if (compact() && inspector.classList.contains('open')) {
    inspector.classList.remove('open')
    return
  }
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  canvas.setPointerCapture(e.pointerId)
  touches.set(e.pointerId, { x: e.clientX, z: e.clientY })
  if (touches.size > 1) {
    cancelPen(drag)
    if (drag?.platform) clearPlatformResize()
    if (drag?.action === 'stroke' || ((drag?.action === 'move' || drag?.action === 'grip' || drag?.action === 'scale') && drag.moved))
      commit()
    drag = undefined
    return
  }
  const x = e.clientX,
    y = e.clientY
  drag = { id: e.pointerId, x, y, ox: x, oy: y, moved: false, h: 0, action: 'click' }
  const platformGrip=view.hitPlatformEnd(x,y)
  const modifyingGrip=!!platformGrip||!!hitGrip(x,y)||e.shiftKey&&(isLine()||!!extending||tunnelling()||tool==='island')
  if (e.button === 2 || ((e.altKey || e.shiftKey) && !modifyingGrip && !view.grab(x,y))) {
    drag.action = 'orbit'
    return
  }
  if (e.button === 1 || space || tool === 'pan') {
    drag.action = 'pan'
    canvas.style.cursor = 'grabbing'
    return
  }
  if (selected?.kind==='station' && platformGrip) {
    drag.action='platform-end'
    drag.platform={station:selected,grip:platformGrip,resize:beginPlatformResize(map,selected,platformGrip.end,view.world.junctions)}
    canvas.style.cursor=platformResizeCursor(platformGrip)
    return
  }
  const handle=view.grab(x,y)
  if(selected&&'x' in selected&&handle){
    drag.gizmo=handle
    drag.action='scale'
    drag.old=structuredClone(selected)
    drag.e=selected
    return
  }
  if (tool === 'island' && !points.length && !e.ctrlKey) {
    const index = view.survey.islandHits.findIndex(([a,b]) => Math.hypot(x-a,y-b) < 14)
    if (index >= 0) {
      drag = undefined
      touches.delete(e.pointerId)
      islandAction('island-edit-' + index)
      return
    }
  }
  if (view.section !== undefined) {
    const grip = hitGrip(x,y)
    if (grip?.kind === 'anchor') selectSection(grip.i)
    else drag.action = 'pan'
    return
  }
  const crossing=view.hitCross(x,y)
  if(crossing && !extending&&!points.length&&!e.ctrlKey&&!pickingQuest&&
      (selected?.kind==='road'||(tool==='road'&&mode==='road'&&!drawing))){
    const road=crossing.arm??crossing.node.links.find(l=>l.route===selected)?.route??crossing.node.links[0].route
    drag.action='grip';drag.crossing=crossing;drag.e=road
    selected=road;tool='select';view.snapTarget=undefined
    const k=knots(road)
    view.active=k.reduce((best,p,i)=>dist(p,crossing.p)<dist(k[best],crossing.p)?i:best,0)
    view.outline(road);updateButtons();updatePanel()
    return
  }
  if (tool === 'island' && closed) {
    const g = hitGrip(x,y)
    if (!g) { drag.action = 'pan'; return }
    drag.action = 'coast'
    drag.before = structuredClone(points)
    if (g.kind === 'plus') {
      points = splitCoast(points, g.i)
      g.kind = 'anchor'
      g.p = points[++g.i]
      drag.moved = true
    }
    coastActive = g.i
    drag.grip = { ...g, p: { x:g.p.x, z:g.p.z } }
    showIsland(points)
    return
  }
  if (
    selected &&
    'points' in selected &&
    !extending
  ) {
    const tip=view.endTips.find(t=>Math.hypot(t.x-x,t.y-y)<13)
    if(tip) {
      view.active=tip.i
      drag=undefined
      touches.delete(e.pointerId)
      view.outline(selected)
      updatePanel()
      endpointPopup(selected,tip.i,x,y)
      return
    }
    const g = hitGrip(x,y)
    if (g) {
      drag.action = 'grip'
      drag.e = selected
      // The guide can point directly at an editable knot. Measure all pointer deltas
      // against the same immutable origin, regardless of pointer event frequency.
      g.p = { x: g.p.x, z: g.p.z }
      drag.grip = g
      drag.old = structuredClone(selected)
      view.active = g.i
      if (g.kind === 'plus') {
        if(selected.kind==='tunnel'&&knots(selected).length>=128){drag=undefined;notify('Maximal 128 Anker pro Tunnel.');return}
        checkpoint()
        selected.knots ??= knots(selected)
        if(selected.shape&&selected.shape!=='ridge'&&selected.shape!=='beach')selected.knots=splitCoast(selected.knots,g.i)
        else split(selected, g.i)
        resample(selected)
        view.active = ++g.i
        g.kind = 'anchor'
        drag.moved = true
      }
      view.outline(selected)
      return
    }
  }
  if(pickingQuest){
    const target=view.hitGuide(x,y)?.entity??view.pick(x,y,true)?.entity
    const q=map.quests?.[activeQuest]
    drag=undefined;touches.delete(e.pointerId)
    if(q&&target&&'x' in target&&target.id&&target.role){
      checkpoint()
      const notes=q.notes??=q.steps.map(()=>'')
      q.steps.push(target.id);notes.push('')
      save();stopQuest();view.outline(null);showQuest()
    }else notify('Wähle ein Gebäude mit einer Rolle.')
    return
  }
  if(extending&&selected&&'points' in selected){
    const target=view.pick(x,y)
    if (!target) { drag.action = 'pan'; return }
    drag.action = 'extend'
    drag.anchor = e.shiftKey ? lockedPoint(target.p,selected.points.at(extending==='first'?0:-1)!) : captureLine(target.p, selected.kind, selected,e) ?? target.p
    extensionGuide(selected, drag.anchor)
    return
  }
  if(mode==='station' && tool==='rail' && !e.ctrlKey && !drawing) {
    const match=view.hitGuide(x,y)
    if(match?.entity.kind==='station'){
      drag=undefined
      touches.delete(e.pointerId)
      selectStation(match.entity)
      return
    }
  }
  if(mode!=='trail'&&mode!=='block'&&!e.ctrlKey&&!drawing&&!points.length&&!tunnelling()&&mode!=='station'&&tool!=='select'&&tool!=='erase'&&!isBrush() || (!e.ctrlKey&&!drawing&&!points.length&&(tool==='water'||(tool==='forest'&&mode!=='prune')))){
    const match=view.hitGuide(x,y)
    if(match&&(!['woods','grassland','clearing'].includes(mode)||('points' in match.entity&&match.entity.shape===mode))){
      if('points' in match.entity && match.entity.yard){
        const owner=map.objects.find(o=>o.id===(match.entity as Route).yard)
        if(owner){drag=undefined;touches.delete(e.pointerId);selectStation(owner);return}
      }
      selected=match.entity;view.active=match.i
      tool='select';view.snapTarget=undefined
      view.outline(selected);updateButtons();updatePanel()
      if ('points' in selected&&!selected.shape) endpointPopup(selected,match.i,x,y)
      inspector.scrollTop=0;drag=undefined;touches.delete(e.pointerId);return
    }
  }
  if (tool === 'people') {
    drag.action = 'pick'
    return
  }
  if (preview && closed) {
    drag.action = 'pan'
    return
  }
  const objects = tool === 'select' || (mode === 'erase' && tool === 'erase')
  const overlay = objects ? view.survey.pick(x, y - canvas.getBoundingClientRect().top) : undefined
  // Click to edit terrain, drag to paint. Defer the first dab until gesture intent is clear.
  if(!points.length&&!drawing&&!e.ctrlKey&&(tool==='terrain'||tool==='water'&&mode!=='harbor'||tool==='forest'&&mode!=='prune'&&!isPlace())){
    const surface=view.pick(x,y)
    const target=surface&&landHit(map,surface.p,view.scale,view.hidden)
    if(surface&&target){
      drag.land=target
      drag.action='pick'
      drag.p=drag.last=surface.p;drag.h=surface.y
      return
    }
  }
  const res = overlay ? { p: overlay.points[0], entity: overlay } : hit(e, objects)
  if (!res) {
    if(atBeach())notify('Klicke näher an die Wasserlinie.')
    // Capture the entire gesture, even if it later crosses onto editable land.
    drag.action = 'pan'
    canvas.style.cursor = 'grabbing'
    if (!selected) redrawGuides()
    return
  }
  const { p, entity } = res
  if(tool==='select'&&!e.ctrlKey&&!overlay&&(!entity||entity.kind==='tree'&&entity.zone)){
    const target=landHit(map,p,view.scale,view.hidden)
    if(target&&(!entity||'route' in target&&entity.zone===target.route.id)){
      if('route' in target&&target.route===selected){
        drag.action='move';drag.old=structuredClone(selected);drag.e=selected
        drag.p=drag.last=hit(e)?.p??p
        return
      }
      drag.land=target;drag.action='pick';return
    }
  }
  if(entity && 'points' in entity && entity.yard){
    const owner=map.objects.find(o=>o.id===entity.yard)
    if(owner){drag=undefined;touches.delete(e.pointerId);selectStation(owner);return}
  }
  drag.p = p
  drag.last = p
  drag.e = entity
  drag.h = height(map, p.x, p.z)
  if (tunnelling()) {
    if(dims.tunnelCurve){
      if(!points.length && height(map,p.x,p.z)<0){
        notify('Setze das erste Portal an Land.')
        return
      }
      if(points.length>=128){notify('Maximal 128 Anker pro Tunnel. Mit Enter abschließen.');return}
      if(points.length && dist(p,points.at(-1)!)<1)return
      drag.action='line'
      points.push(drag.anchor={x:p.x,z:p.z})
      updatePanel()
      showTunnel(points)
      return
    }
    drag.action = 'bore'
    showTunnel([...points, p])
  } else if (tool === 'island') {
    if (shape === 'pen') {
      if (points.length >= 3 && dist(points[0],p)*view.scale < 12) { openPreview(); return }
      if (points.length >= 512 || (points.length && dist(points.at(-1)!,p) < 1)) return
      drag.action = 'line'
      points.push(drag.anchor = { x:p.x, z:p.z })
      showIsland(points)
      updatePanel()
    } else {
      drag.action = 'area'
      showIsland([...points, p])
    }
  } else if (tool === 'water' && mode === 'riverEdit') {
    drag.action = 'pick'
    drag.e = pickRiver(map, p, 7 / view.scale)
  } else if (tool === 'select') {
    drag.action = entity && selected === entity && entity.kind !== 'tunnel' ? 'move' : 'pick'
    if (drag.action === 'move') {
      drag.old = structuredClone(entity)
      drag.p = hit(e)?.p ?? p
    }
  } else if (atBeach()&&!dims.beachCurve){
    drag.action='stroke';drag.paint=[p];view.outline(null,[p],radius())
  } else if (isBrush()) {
    drag.action = 'stroke'
    checkpoint()
    brush(p, drag.h)
    view.outline(null, [p], radius())
  } else if (isLine()) {
    if(['woods','grassland','clearing','pond'].includes(mode)&&points.length>=3&&dist(p,points[0])*view.scale<13){
      drag=undefined;touches.delete(e.pointerId);layPath();return
    }
    if(mode==='trail'&&dims.automatic){
      const o=view.pick(x,y,true)?.entity
      if(o&&'x' in o&&isBuilding(o)){
        const door=view.world.access.doors.get(o)
        const target=door?.link??door?.step??o
        p.x=target.x;p.z=target.z
      }
    }
    if (points.length && dist(p, points.at(-1)!) <= 2) return
    drag.action = 'line'
    const anchor={x:p.x,z:p.z}
    const target=view.snaps.active
    if(!points.length&&dims.branch&&target?.route&&!target.blocked&&dist(p,target.point)<.001)
      branchTargets.set(anchor,target)
    points.push(drag.anchor=anchor)
    penGuide(points)
    updatePanel()
  }
}
let paintTime = 0,
  lastHover = 0
canvas.onpointermove = (e) => {
  if (view.walking) {
    if (heldLook) {
      view.aim -= e.movementX * 0.004
      view.pitch = clamp(view.pitch - e.movementY * 0.004, -1.47, 1.47)
    }
    return
  }
  const x = e.clientX,
    y = e.clientY
  if (touches.has(e.pointerId)) {
    const prev = touches.size === 2 ? pinch() : 0
    touches.set(e.pointerId, { x, z: y })
    if (prev > 2) {
      view.magnify(pinch() / prev)
      return
    }
  }
  if (!drag) {
    const platformGrip=view.hitPlatformEnd(x,y)
    if (platformGrip) canvas.style.cursor=platformResizeCursor(platformGrip)
    else if (tool==='select') {
      const grip=view.grab(x,y), knot=hitGrip(x,y)
      canvas.style.cursor=extending?'crosshair':view.hitCross(x,y)?'move':grip?(grip.axis==='yaw'?'grab':'nesw-resize'):
        view.endTips.some(t=>Math.hypot(t.x-x,t.y-y)<13)||knot?.kind==='plus'?'pointer':knot?'grab':'default'
    }
    if (view.section !== undefined) {
      const g = hitGrip(x,y)
      const idx = g?.kind === 'anchor' ? g.i : undefined
      if (view.sectionHover !== idx) {
        view.sectionHover = idx
        redrawGuides()
      }
      return
    }
    if(extending&&selected&&'points' in selected){
      const target=view.pick(x,y)
      if (target) extensionGuide(selected,e.shiftKey?lockedPoint(target.p,selected.points.at(extending==='first'?0:-1)!):captureLine(target.p,selected.kind,selected,e)??target.p)
      else {view.snapTarget=undefined;view.outline(selected)}
      return
    }
    if (
      tool === 'select' ||
      tool === 'pan' ||
      tool === 'people' ||
      touches.size ||
      (!tunnelling() && tool !== 'island' && !(isLine()&&hasNetworkSnap(mode)) && e.timeStamp - lastHover < 24)
    )
      return
    lastHover = e.timeStamp
    const p = hit(e)?.p
    if (tunnelling()) {
      showTunnel(p ? [...points, p] : points)
      return
    }
    if (tool === 'island') {
      if (!closed) showIsland(p ? [...points, p] : points)
      return
    }
    if(tool==='water' && mode==='harbor'){
      view.harborDraft=p?harbor(map,p,undefined,dims):[]
      view.outline(null,p?[p]:[])
      return
    }
    if (isLine() && points.length) {
      penGuide(p ? [...points, p] : points, points.length-1)
    } else if (p && isPlace()) {
      view.outline(placement(p))
    } else view.outline(null, p ? [...points, p] : points, radius())
    return
  }
  if (drag.id !== e.pointerId) return
  if (!drag.moved && Math.hypot(x - drag.ox, y - drag.oy) < 4) return
  if(drag.land&&drag.p&&isBrush()){
    drag.land=undefined;drag.action='stroke'
    if(atBeach())drag.paint=[drag.p]
    else{checkpoint();brush(drag.p,drag.h)}
  }
  const dx = x - drag.x,
    dy = y - drag.y
  if (!drag.moved && (drag.action === 'move' || drag.action === 'grip' || drag.action === 'scale')) checkpoint()
  drag.moved = true
  drag.x = x
  drag.y = y
  if (drag.platform) {
    const {station,grip,resize}=drag.platform
    if (selected===station) {
      const delta=((x-drag.ox)*grip.u+(y-drag.oy)*grip.v)/grip.pixelsPerUnit
      view.platformResize={...resize(delta),end:grip.end}
      view.outline(station)
    }
    return
  }
  if (drag.action==='scale' && drag.old && 'x' in drag.old && drag.e && 'x' in drag.e) {
    const g=drag.gizmo!,key=g.axis
    if(key==='yaw'){
      const delta=Math.atan2(y-g.cy,x-g.cx)-Math.atan2(drag.oy-g.cy,drag.ox-g.cx)
      const a=drag.old.angle+delta
      setRotation(drag.e,e.shiftKey?Math.round(a*12/Math.PI)*Math.PI/12:a)
    }else if(key==='all')Object.assign(drag.e,resized(drag.e.kind,drag.old,Math.exp((x-drag.ox-y+drag.oy)*.006)))
    else{
      const {min,max}=sizeLimits(drag.e.kind),i=['w','d','h'].indexOf(key)
      const f=Math.exp(((x-drag.ox)*g.u+(y-drag.oy)*g.v)*.009)
      drag.e[key]=clamp(+(drag.old[key]*f).toFixed(2),min[i],max[i])
      drag.e.assetScale=1
    }
    showTransform(drag.e)
    view.outline(drag.e)
    return
  }
  if (drag.action === 'pan' || drag.action === 'pick') {
    view.pan(dx, dy)
    canvas.style.cursor = 'grabbing'
    return
  }
  if (drag.action === 'orbit') {
    if (view.plan) view.plan = false
    view.azimuth -= dx * 0.007
    view.tilt = clamp(view.tilt + dy * 0.006, 0.22, 1.53)
    view.position()
    return
  }
  if ((drag.action === 'line' || drag.action === 'extend') && drag.anchor) {
    const raw = pointerDelta(drag, x, y), delta=e.shiftKey?angleLock(raw):raw
    if ((drag.action!=='extend' || extensionShape!=='straight') && !(mode==='trail'&&dims.automatic))
      pull(drag.anchor, delta.x, delta.z, extending === 'first')
    if (drag.action === 'extend' && selected && 'points' in selected) extensionGuide(selected, drag.anchor)
    else redrawGuides()
    return
  }
  if (drag.action === 'coast' && drag.grip) {
    const g = drag.grip, k = points[g.i], delta = pointerDelta(drag,x,y)
    const p = {
      x: clamp(g.p.x + delta.x, boundsOf(map).min, boundsOf(map).max),
      z: clamp(g.p.z + delta.z, boundsOf(map).north,boundsOf(map).south)
    }
    if (g.kind === 'anchor') Object.assign(k,e.shiftKey?lockedPoint(p,points[(g.i+points.length-1)%points.length]):p)
    else if (g.kind === 'incoming' || g.kind === 'outgoing')
      k[g.kind] = e.shiftKey?angleLock({x:p.x-k.x,z:p.z-k.z}):{ x: clamp(p.x-k.x,-1000,1000), z: clamp(p.z-k.z,-1000,1000) }
    showIsland(points)
    return
  }
  if(drag.action==='grip'&&drag.crossing){
    const c=drag.crossing
    const edit=view.movingCross??=beginCrossing(c,view.world.tracks,view.world.junctions)
    if(!edit.length){notify('Zu viele Anker. Zuerst Punkte reduzieren.');return}
    const delta=pointerDelta(drag,x,y),b=boundsOf(map)
    const grid=(v:number)=>snap?Math.round(v/10)*10:v
    let px=grid(c.p.x+delta.x),pz=grid(c.p.z+delta.z)
    const maxMove=c.arm?dist(c.node,c.p)*.55:Math.max(c.node.radius*1.6,22)
    const gain=Math.min(1,maxMove/Math.max(.001,Math.hypot(px-c.p.x,pz-c.p.z)))
    moveCrossing(edit,{x:clamp(c.p.x+gain*(px-c.p.x),b.min,b.max),z:clamp(c.p.z+gain*(pz-c.p.z),b.north,b.south)})
    const item=edit.find(entry=>entry.route===selected)!
    view.active=item.route.knots!.indexOf(item.knot)
    view.outline(selected)
    return
  }
  if (drag.action === 'grip' && drag.grip && drag.e && 'points' in drag.e) {
    delete drag.e.accessFor
    const r = drag.e,
      g = drag.grip
    r.knots ??= knots(r)
    const k = r.knots[g.i]
    const delta = pointerDelta(drag, x, y)
    let point = {
      x: clamp(g.p.x + delta.x,boundsOf(map).min,boundsOf(map).max),
      z: clamp(g.p.z + delta.z, boundsOf(map).north,boundsOf(map).south),
    }
    if(g.kind==='width'&&g.beachSide){
      k[g.beachSide]=Math.round(clamp((g.width!+delta.x*g.normal!.x+delta.z*g.normal!.z)*scale(),4,90))/scale()
    }else if (g.kind === 'width') {
      const normal = g.normal!
      k.width = clamp(
        Math.round(g.width! + 2 * (delta.x * normal.x + delta.z * normal.z)),
        minWidth,
        maxWidth,
      )
      if(drag.old && 'points' in drag.old && drag.old.knots) {
        const before=drag.old.knots
        for(const j of [g.i-2,g.i-1,g.i+1,g.i+2])if(before[j]){
          const gain=e.altKey?(Math.abs(j-g.i)===1?.6:.22):0
          r.knots[j].width=clamp((before[j].width??r.w)+(k.width-g.width!)*gain,minWidth,maxWidth)
        }
      }
    } else if (g.kind === 'anchor') {
      if(r.shape==='beach'){
        Object.assign(k,coastalSnap(point)??k);resample(r);view.outline(r);return
      }
      if(r.shape&&e.shiftKey&&drag.old&&'points' in drag.old){
        moveEntity(r,drag.old,delta.x,delta.z);view.outline(r);return
      }
      const portal=r.kind==='tunnel'&&(g.i===0||g.i===r.knots.length-1)
      if(portal)view.snapTarget=undefined
      const target=e.shiftKey?lockedPoint(point,r.knots[g.i-1]??r.knots[1]):
        portal && dims.autoConnect ?
          (view.snapTarget=portalSnap(map,point,r.interior,snapRadius(view.scale),r,route=>!view.hidden.has(layerOf(route)))) :
          r.shape?undefined:captureLine(point,r.kind,r)
      if(target)point=target
      else if(snap&&!view.snaps.active?.blocked)point={x:Math.round(point.x/10)*10,z:Math.round(point.z/10)*10}
      Object.assign(k,point)
    } else if (g.kind !== 'plus'){
      const raw={x:clamp(point.x-k.x,-1000,1000),z:clamp(point.z-k.z,-1000,1000)}, t=e.shiftKey?angleLock(raw):raw
      if(!e.altKey&&(r.kind==='river'||r.kind==='tunnel'||r.trail||r.shape==='beach')&&g.i>0&&g.i<r.knots.length-1){
        const other=g.kind==='incoming'?'outgoing':'incoming'
        const original=drag.old&&'points' in drag.old?drag.old.knots??r.knots:r.knots
        const length=dist(original[g.i],lever(original,g.i,other,r.smooth))
        const f=Math.min(1000,length)/Math.max(.001,Math.hypot(t.x,t.z))
        k[other]={x:-t.x*f,z:-t.z*f}
      }
      k[g.kind]=t
    }
    resample(r)
    view.outline(r)
    if(r.kind==='tunnel')updateProfile(r)
    return
  }
  const p = hit(e)?.p
  if (!p || !drag.p || !drag.last) return
  if (drag.action === 'bore') {
    showTunnel([points[0] ?? drag.p, p])
    return
  }
  if (drag.action === 'area') {
    if (shape === 'free') {
      if (!points.length) points.push(drag.p)
      if (points.length < 511 && dist(points.at(-1)!, p) > Math.max(3, 5 / view.scale)) points.push(p)
      showIsland([...points, p])
    } else showIsland([points[0] ?? drag.p, p])
    return
  }
  if(drag.action==='click' && tool==='water' && mode==='harbor'){
    drag.last=p
    view.harborDraft=harbor(map,drag.p,p,dims)
    view.outline(null,[drag.p,p])
    return
  }
  if (drag.action === 'click' && isPlace() && isPlot(mode)) {
    drag.last = p
    view.outline(stretchPlot(placement(drag.p),drag.p,p))
    return
  }
  if (drag.action === 'click' && isPlace() && dims.align && ['parking', 'konbini', 'fuel'].includes(mode)) {
    drag.last = p
    view.outline(placement(p))
    return
  }
  if (drag.action === 'stroke') {
    if(atBeach()&&drag.paint){
      if(dist(p,drag.last)>STEP*.65){drag.paint.push(p);drag.last=p;view.outline(null,drag.paint,radius())}
      return
    }
    const spacing = Math.max(4, dims.radius * 0.27)
    if (dist(p, drag.last) < spacing) return
    for (const sample of samplePath([drag.last, p], spacing * 1.35).slice(1)) brush(sample, drag.h)
    drag.last = p
    if(drag.paint){view.outline(null,drag.paint);return}
    if (performance.now() - paintTime > 180) {
      if (map.ground) composeRivers(map)
      view.refresh()
      paintTime = performance.now()
    }
    view.outline(null, [p], radius())
  } else if (drag.action === 'move' && drag.old && drag.e) {
    moveEntity(drag.e, drag.old, p.x - drag.p.x, p.z - drag.p.z)
    view.outline(drag.e)
  }
}
canvas.onpointerup = (e) => {
  heldLook = false
  touches.delete(e.pointerId)
  if (!drag || drag.id !== e.pointerId) return
  const d = drag
  view.snapTarget=undefined
  drag = undefined
  if(d.land&&!d.moved){openLand(d.land);return}
  if (d.platform) {
    const {station,grip,resize}=d.platform
    const preview=view.platformResize
    clearPlatformResize()
    if (selected!==station || !map.objects.includes(station) || !d.moved) return
    const delta=((e.clientX-d.ox)*grip.u+(e.clientY-d.oy)*grip.v)/grip.pixelsPerUnit
    const {site,limit}=preview&&e.clientX===d.x&&e.clientY===d.y?preview:resize(delta)
    if (Math.abs(site.w-station.w)>.005) {
      const previousRedo=redo.slice()
      checkpoint()
      Object.assign(station,site)
      commit(true,false)
      if (!map.objects.includes(station)) {redo.push(...previousRedo); updateButtons(); return}
      updatePanel()
    }
    if (limit) notify(limit==='track'?'Bahnsteiglänge durch das Gleisende begrenzt.':
      limit==='size'?'Längengrenze für den Bahnsteig erreicht.':'Kein freier, gerader Abschnitt für diese Bahnsteiglänge.')
    return
  }
  if (view.section !== undefined) { updateButtons(); return }
  if(d.action==='click'&&d.p&&tool==='road'&&mode==='block'){
    const zone=enclosed(map,d.p,dims.blockKind,map.settings.seed+(map.shapes?.length??0))
    if(zone)acceptShape(zone,true)
    else notify('Klicke in eine geschlossene Straßenfläche mit genügend Abstand zum Rand.')
    return
  }
  if(d.action==='click' && d.p && tool==='water' && mode==='harbor') {
    const parts=harbor(map,d.p,d.moved?d.last:undefined,dims)
    view.harborDraft=[]
    view.outline(null)
    if(!parts.length || map.routes.length+parts.length>1000){
      notify('Flaches Ufer wählen und ins freie Wasser ziehen.')
      return
    }
    checkpoint()
    createHarbor(map,parts)
    unhide('harbor')
    commit(false)
    notify('Hafen angelegt · '+parts.length+' einzeln editierbare Abschnitte')
    return
  }
  if (d.action === 'coast') {
    if (d.moved) openPreview()
    else updatePanel()
    return
  }
  if (d.action === 'extend' && d.anchor && selected && 'points' in selected) {
    appendPoint(selected, d.anchor)
    view.outline(selected)
    return
  }
  if (d.action === 'line') {
    autoIsland()
    redrawGuides()
    return
  }
  if (d.action === 'bore' && d.p && tunnelling()) {
    const p = hit(e)?.p
    if (!p) {
      showTunnel(points)
      return
    }
    if (!points.length && d.moved) points = [d.p]
    if (points.length) finishTunnel([points[0],p])
    else if (height(map, p.x, p.z) < 0) {
      notify('Setze das erste Portal an Land.')
      showTunnel([])
    } else {
      points = [p]
      updatePanel()
      showTunnel(points)
    }
    return
  }
  if (d.action === 'area' && d.p && tool === 'island') {
    const p = hit(e)?.p ?? d.last ?? d.p
    if (!points.length && d.moved) points.push(d.p)
    const closed = points.length >= 3 && dist(points[0], p) * view.scale < 12
    if (!closed && points.length < 512 && (!points.length || dist(points.at(-1)!, p) > 1)) points.push(p)
    if (shape === 'free' ? closed || (d.moved && points.length >= 3) : points.length >= 2) openPreview()
    else {
      showIsland(points)
      updatePanel()
    }
    return
  }
  if(d.action==='stroke'&&d.paint&&d.p){
    const path=d.paint,end=hit(e)?.p
    if(end&&dist(path.at(-1)!,end)>1)path.push(end)
    if(atBeach()){
      view.outline(null)
      if(e.type!=='pointercancel')putBeach(paintBeach(map,path,beachSpec(),dims.radius))
      return
    }
    if(path.length<2||dist(path[0],path.at(-1)!)<18||map.routes.length>=1000){undo.pop();view.outline(null);notify('Straßenverlauf länger ziehen.');return}
    const r:Route={id:'paint'+uid(),kind:'road',points:[],w:10,left:'foot',right:'foot',frontage:dims.lotKind,lanes:2,architecture:map.settings.styleSet}
    const anchors=simple(path,5)
    for(const k of [anchors[0],anchors.at(-1)!])Object.assign(k,captureLine(k,'road')??{})
    initKnots(r,anchors,true)
    if(!trim(map,r)){undo.pop();view.outline(null);notify('Straße auf festem Land beginnen und beenden.');return}
    map.routes.push(r)
    for(const p of samplePath(r.points,Math.max(dims.radius*.7,15)))paintLots(map,p,dims.radius,dims.lotKind,false)
    unhide('road');unhide('paths');view.snapTarget=undefined
  }
  if (d.action === 'stroke' || ((d.action === 'move' || d.action === 'grip' || d.action === 'scale') && d.moved)) {
    commit()
    if (selected) updatePanel()
  } else if (d.action === 'click' && d.moved && d.p && isPlace() && isPlot(mode)) {
    place(d.p,stretchPlot(placement(d.p),d.p,hit(e)?.p ?? d.last ?? d.p))
  } else if (d.action === 'grip') {
    updatePanel()
    if (selected && 'points' in selected &&!selected.shape&& d.grip?.kind==='anchor')
      endpointPopup(selected,d.grip.i,e.clientX,e.clientY)
  } else if (
    d.moved &&
    d.action === 'click' &&
    isPlace() &&
    dims.align &&
    ['parking', 'konbini', 'fuel'].includes(mode)
  ) {
    const p = hit(e)?.p
    if (p) place(p)
  } else if (!d.moved && d.action === 'click' && d.p) {
    if (mode === 'erase' && d.e) erase(d.e)
    else if (isPlace()) place(d.p)
  } else if (!d.moved && (d.action === 'pick' || (d.action === 'pan' && tool === 'select'))) {
    if (tool === 'people') {
      personClick(e.clientX, e.clientY)
      updateButtons()
      return
    }
    if (d.e?.kind === 'river') {
      editRiver(d.e, d.p)
      if (compact()) inspector.classList.add('open')
      return
    }
    if (tool === 'water' && mode === 'riverEdit') {
      notify('Klicke auf einen Fluss oder wähle ihn in der Liste.')
      updateButtons()
      return
    }
    selected = d.e ?? null
    view.active = 0
    expanded = folded = false
    if (selected && compact()) inspector.classList.add('open')
    view.outline(selected)
    updatePanel()
  }
  updateButtons()
}
canvas.onpointercancel = (e) => {
  cancelPen(drag)
  touches.delete(e.pointerId)
  if (drag?.platform) {
    if (drag.id===e.pointerId) {drag=undefined;clearPlatformResize()}
    return
  }
  if (drag?.action === 'stroke' || ((drag?.action === 'move' || drag?.action === 'grip' || drag?.action === 'scale') && drag.moved))
    commit()
  drag = undefined
}
canvas.onlostpointercapture = (e) => {
  if (drag?.platform && drag.id===e.pointerId) {
    touches.delete(e.pointerId)
    drag=undefined
    clearPlatformResize()
  }
}
canvas.onpointerleave = () => {
  if (!drag) {view.snapTarget=undefined;view.harborDraft=[];redrawGuides()}
}
canvas.ondblclick = () => {
  if(tunnelling()&&dims.tunnelCurve&&points.length>=2){finishTunnel(points);return}
  if (tool === 'island' && !closed && (shape === 'free' || shape === 'pen') && points.length >= 3) openPreview()
  if (isLine() && points.length >= 2) layPath()
}
document.addEventListener('keydown', (e) => {
  if (view.walking || pickingWalk) {
    if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault()
      exitWalk()
    } else if (view.walking) {
      const riding=view.mobility?.riding,key=e.key.toLowerCase()
      if(view.passenger.riding&&(key==='e'||key==='f')){
        e.preventDefault();if(!e.repeat)void action(key==='e'?'rail-exit':'rail-seat');return
      }
      if(key==='e'&&view.drive.mode==='walk'&&view.passenger.canBoard()){
        e.preventDefault();if(!e.repeat)void action('rail-board');return
      }
      if(riding&&!riding.shuttle.line.taxi&&e.key.toLowerCase()==='f'){e.preventDefault();if(!e.repeat)view.mobility?.seat();return}
      if((riding&&['e','h'].includes(e.key.toLowerCase()))||(view.drive.mode==='walk'&&view.mobility&&view.running&&e.key.toLowerCase()==='e')){
        e.preventDefault();if(!e.repeat)void action(!riding?'board':e.key.toLowerCase()==='h'?'request-stop':'alight');return
      }
      if(/^[123]$/.test(e.key)&&landModes.some(m=>m===view.drive.mode)){
        e.preventDefault()
        if(!e.repeat)void action('change-'+landModes[Number(e.key)-1])
        return
      }
      view.held.add(e.key.toLowerCase())
      e.preventDefault()
    }
    return
  }
  if (box.open || ['INPUT', 'SELECT', 'TEXTAREA'].includes((e.target as Element).tagName)) return
  const canvasKeys=e.target===document.body||e.target===canvas||
    e.target instanceof HTMLButtonElement&&!e.target.matches(':focus-visible')
  if(e.key==='Tab'&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&popup.hidden&&
      canvasKeys&&view.snaps.active&&
      (!drag||drag.moved&&drag.action==='grip'&&drag.grip?.kind==='anchor')){
    if(view.snaps.list.length<2)return
    e.preventDefault()
    if(e.repeat)return
    view.snaps.cycle()
    const next=view.snaps.placement
    if(!next)return
    if(drag?.grip&&drag.e&&'points' in drag.e&&drag.e.knots){
      Object.assign(drag.e.knots[drag.grip.i],next)
      resample(drag.e)
      view.outline(drag.e)
    }else if(extending&&selected&&'points' in selected)extensionGuide(selected,next)
    else if(points.length)penGuide([...points,next],points.length-1)
    else view.outline(null,[next])
    return
  }
  if(e.key==='Escape' && drag?.platform){
    e.preventDefault()
    const id=drag.id
    drag=undefined
    touches.delete(id)
    if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
    clearPlatformResize()
    return
  }
  if(drag&&!(drag.action==='orbit'&&['w','a','s','d','shift'].includes(e.key.toLowerCase()))) return
  const key = e.key.toLowerCase()
  if(key==='escape' && !popup.hidden) {popup.hidden=true;return}
  if(pickingQuest&&key==='escape'){void action('quests');return}
  if (view.section !== undefined && key === 'escape') { void action('section'); return }
  if(extending&&(key==='enter'||key==='escape')){e.preventDefault();void action('extend-done');return}
  if (key==='enter' && selected && 'points' in selected && !points.length && popup.hidden && !(e.target instanceof HTMLButtonElement)){
    e.preventDefault()
    if(!e.repeat)openActiveEndpoint(true)
    return
  }
  if (key === 'tab' && e.target === document.body && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault()
    void action('walk')
    return
  }
  if (e.ctrlKey || e.metaKey) {
    if (!['z', 'y', 's', 'o'].includes(key)) return
    e.preventDefault()
    void action(key === 's' ? 'save' : key === 'o' ? 'open' : key === 'z' && !e.shiftKey ? 'undo' : 'redo')
    return
  }
  if(['w','a','s','d','shift'].includes(key)){
    if(key!=='shift')e.preventDefault()
    view.held.add(key);view.draw()
    return
  }
  if (key === ' ') {
    space = true
    e.preventDefault()
  }
  if (key === 'escape') {
    if (!popup.hidden) popup.hidden = true
    else if (tool === 'people' && pickingPlace) npcAction('cancel')
    else if (points.length) void action('cancel')
    else if (compact() && inspector.classList.contains('open')) inspector.classList.remove('open')
    else choose('select')
  } else if (key === 'enter' && points.length) {
    e.preventDefault()
    if (tool === 'island') {
      if (preview) islandAction('island-apply')
      else if (points.length >= 3) openPreview()
    } else if (tunnelling()) finishTunnel(points)
    else layPath()
  } else if (key === 'x') void action('xray')
  else if (key === '0') view.reset()
  else if (key === 'delete' || key === 'backspace') {
    e.preventDefault()
    if(e.repeat)return
    if (closed) islandAction('island-remove')
    else if(points.length)history(true)
    else if(extending) void action('extend-done')
    else if(key==='backspace' && selected && 'points' in selected){
      if(selected.kind!=='tunnel'||(view.active>0&&view.active<knots(selected).length-1)) void action('remove-knot')
    }
    else if (selected && key==='delete') erase(selected)
  } else if (key === 'r') {
    if (selected?.kind==='station' && selected.attached) {stationAction('station-flip');return}
    if (selected && 'angle' in selected) {
      checkpoint()
      setRotation(selected,selected.angle+Math.PI/4)
      commit()
    } else dims.rotate = (dims.rotate + 45) % 360
    updatePanel()
  } else if (key === '?') ui.help(false)
  else {
    const match = (Object.keys(groups) as Tool[]).find((k) => groups[k][2].toLowerCase() === key)
    if (match) choose(match)
  }
})
document.addEventListener('keyup', (e) => {
  view.held.delete(e.key.toLowerCase())
  if (e.key === ' ') space = false
})
window.addEventListener('blur', () => {space=false;heldLook=false;view.held.clear()})
window.addEventListener('resize',()=>{
  if(popup.hidden)return
  if(popup.dataset.name!=='tile'){popup.hidden=true;return}
  const {left,top}=popup.getBoundingClientRect()
  popup.style.left=clamp(left,8,Math.max(8,innerWidth-popup.offsetWidth-8))+'px'
  popup.style.top=clamp(top,8,Math.max(8,innerHeight-popup.offsetHeight-8))+'px'
})
updatePanel()
updateButtons()
view.position()

view.onTime = () => {
  const text = ui.timecode(view.hour)
  el('#clock').textContent = text
  const slider = popup.querySelector<HTMLInputElement>('[data-k="day"]')
  if (slider) {
    slider.value = String(Math.floor(view.hour * 60))
    slider.style.setProperty('--pct', (view.hour / 24) * 100 + '%')
    slider.parentElement!.querySelector('output')!.textContent = text
    popup.querySelector<HTMLInputElement>('[data-k="cycle"]')!.checked = view.cycle
  }
}
function exitWalk() {
  heldLook = false
  pickingWalk = false
  view.walk()
  notify('Bearbeiten', 1000)
  updateButtons()
}
window.addEventListener('blur', () => {
  heldLook = false
  view.held.clear()
})
function profileFields(v: Partial<Route>) {
  const {
    region,
    traffic,
    limit,
    line,
    crosswalk,
    arrows,
    lamps,signals,lightFrom,lightTo,
    textures,
    w,
    lanes,
    forwardLanes,
    left,
    right,
    parking,
    parkAngle,
    architecture,
  } = v
  return structuredClone({
    region,
    traffic,
    limit,
    line,
    crosswalk,
    arrows,
    lamps,signals,lightFrom,lightTo,
    textures,
    w,
    lanes,
    forwardLanes,
    left,
    right,
    parking,
    parkAngle,
    architecture,
  })
}
function profiles() {
  ui.dialog(
    `<p>Speichere Querschnitt, Markierungen, Texturen und Verkehrsregeln gemeinsam im Projekt.</p>
    <div class="line"><input class="entry" id="profile-name" maxlength="40" placeholder="Neues Straßenprofil"><button data-a="saveprofile" class="action primary">Sichern</button></div>
    ${Object.keys(map.profiles ?? {})
      .map(
        (s, i) =>
          `<div class="line"><button class="action" data-a="pickprofile-${i}">${ui.esc(s)}</button><button data-a="delprofile-${i}">Entfernen</button></div>`,
      )
      .join('')}`,
    'Straßenprofile',
  )
}
async function uploadTexture(input: HTMLInputElement) {
  const src = input.files?.[0],
    key = input.dataset.texture as Channel,
    owner = selected
  if (!src || !Object.hasOwn(channels, key)) return
  try {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(src.type) || src.size > 16e6) throw Error()
    const img = await createImageBitmap(src)
    if (owner !== selected) {
      img.close()
      return
    }
    const work = document.createElement('canvas'),
      s = Math.min(1, 768 / Math.max(img.width, img.height))
    work.width = Math.max(1, Math.round(img.width * s))
    work.height = Math.max(1, Math.round(img.height * s))
    work.getContext('2d')!.drawImage(img, 0, 0, work.width, work.height)
    img.close()
    const data = work.toDataURL('image/webp', 0.92)
    const id = Object.entries({ ...map.images, ...drafts }).find(([, v]) => v === data)?.[0] ?? uid()
    if (owner && 'points' in owner) {
      checkpoint()
      ;(map.images ??= {})[id] = data
      ;(owner.textures ??= {})[key] = id
      commit(false)
    } else {
      drafts[id] = data
      ;(dims.textures ??= {})[key] = id
    }
    updatePanel()
    notify(channels[key] + ' · Textur geladen')
  } catch {
    notify('Verwende PNG, JPG oder WebP bis 16 MB.')
  }
}
let activeQuest=0, pickingQuest=false
function showQuest(){
  activeQuest=clamp(activeQuest,0,Math.max(0,(map.quests?.length??0)-1))
  ui.questWindow(map,selected,activeQuest)
}
function questAction(cmd:string,i:string,k:string){
 if(cmd==='editq'){activeQuest=+i;showQuest();return}
 const q=map.quests?.[activeQuest]
 if(cmd==='mapq'||cmd==='pickq'){
   if(!q)return
   box.close()
   choose('select')
   view.hidden.delete('buildings')
   view.visibility()
   view.questStops=q.steps.map(id=>map.objects.find(o=>o.id===id))
   pickingQuest=cmd==='pickq'
   if(pickingQuest)view.highlight=new Set(map.objects.filter(o=>o.role).map(o=>o.kind))
   view.outline(null)
   const back=document.createElement('button')
   back.id='quest-return';back.dataset.a='quests';back.className='action primary'
   back.textContent=pickingQuest?'Ort anklicken · Zurück zur Quest':q.name+' · Zurück zur Quest'
   document.body.append(back)
   notify(pickingQuest?'Gebäude auswählen · Esc zum Abbrechen':'Nummerierte Stationen · Verbindung als Luftlinie')
   return
 }
 const name=el<HTMLInputElement>('#quest-name').value.trim()
 if(cmd==='newq'&&!name){el<HTMLInputElement>('#quest-name').focus();return}
 if(cmd==='dropq'&&!confirm('Questlinie „'+q?.name+'“ löschen?'))return
 const id=document.querySelector<HTMLSelectElement>('#target-'+activeQuest)?.value
 if((cmd==='addq'||cmd==='setq')&&!id)return
 checkpoint()
 const all=map.quests??=[]
 if(cmd==='newq'){
   all.push({id:'q'+uid(),name,steps:[],notes:[]});activeQuest=all.length-1
 }else if(q){
   const notes=q.notes??=q.steps.map(()=>'')
   const j=+k
   if(cmd==='dropq')all.splice(activeQuest,1)
   else if(cmd==='copyq'){all.push({...structuredClone(q),id:'q'+uid(),name:q.name.slice(0,51)+' · Kopie'});activeQuest=all.length-1}
   else if(cmd==='addq'){q.steps.push(id!);notes.push('')}
   else if(cmd==='setq')q.steps[j]=id!
   else if(cmd==='rmq'){q.steps.splice(j,1);notes.splice(j,1)}
   else if(cmd==='upq'||cmd==='downq'){
     const at=j+(cmd==='upq'?-1:1)
     for(const list of [q.steps,notes])list.splice(at,0,...list.splice(j,1))
   }
 }
 save();showQuest();updatePanel()
}
document.addEventListener('change',e=>{
 const field=e.target as HTMLInputElement
 const q=map.quests?.[activeQuest]
 if(!field.dataset.qfield||!q)return
 checkpoint()
 if(field.dataset.qfield==='name'){
   q.name=field.value.trim()||q.name;field.value=q.name
   const label=box.querySelector('.lb-tab.on span')
   if(label)label.textContent=q.name
 }else if(field.dataset.qfield==='description')q.description=field.value
 else (q.notes??=q.steps.map(()=>''))[Number(field.dataset.index)]=field.value
 save()
})
function stopQuest(){
  pickingQuest=false
  document.querySelector('#quest-return')?.remove()
  view.questStops=[]
  view.highlight.clear()
}

function extra(a: string) {
  const [cmd, i, k] = a.split('-')
  const road = selected && 'points' in selected ? selected : undefined
  if (a === 'walk') {
    if (pickingWalk) {
      exitWalk()
      return true
    }
    inspector.classList.remove('open')
    travelMode='walk';pickingWalk = true
    canvas.style.cursor = 'crosshair'
    notify('Auf eine Straße oder den Boden klicken · Esc zum Abbrechen', 60000)
  } else if (a === 'exitwalk') exitWalk()
  else if (a === 'simplify-stream' && road?.kind === 'river') {
    const reduced = structuredClone(road)
    const removed = reduceRiver(reduced)
    if (!removed) {
      notify('Keine weiteren entbehrlichen Punkte.')
      return true
    }
    checkpoint()
    Object.assign(road, reduced)
    view.active = 0
    commit()
    updatePanel()
    if (selected === road) notify('Entfernte Punkte · ' + removed + ' · Strg Z zum Rückgängigmachen')
  } else if (a === 'equal-width' && road?.kind === 'river') {
    checkpoint()
    road.w = road.knots![view.active].width ?? road.w
    for (const k of road.knots!) delete k.width
    resample(road)
    commit()
    updatePanel()
  } else if (a === 'remove-knot' || a === 'straighten') {
    if (!road) return true
    const ks = knots(road)
    if (a === 'remove-knot' && ks.length <= (road.shape&&road.shape!=='ridge'&&road.shape!=='beach'?3:2)) {
      notify('Die Kurve benötigt diese Anker.')
      return true
    }
    checkpoint()
    road.knots = ks
    const index = Math.min(view.active, ks.length - 1)
    if (a === 'remove-knot') ks.splice(index, 1)
    else {
      delete ks[index].outgoing
      delete ks[index].incoming
    }
    view.active = Math.max(0, index - 1)
    resample(road)
    commit()
    updatePanel()
  } else if (cmd === 'untint') {
    if (road) checkpoint()
    delete (road ?? dims).textures?.[i as Channel]
    if (road) commit(false)
    updatePanel()
  } else if (a === 'profiles') profiles()
  else if (a === 'saveprofile') {
    const name = el<HTMLInputElement>('#profile-name').value.trim()
    if (!name || name in (map.profiles ?? {})) {
      notify('Wähle einen neuen Namen.')
      return true
    }
    checkpoint()
    ;(map.profiles ??= {})[name] = profileFields(road ?? dims)
    map.images = { ...map.images, ...drafts }
    save()
    profiles()
  } else if (cmd === 'pickprofile' || cmd === 'delprofile') {
    const key = Object.keys(map.profiles!)[+i]
    if (cmd === 'delprofile') {
      checkpoint()
      delete map.profiles![key]
      save()
      profiles()
    } else {
      if (road) checkpoint()
      Object.assign(road ?? dims, profileFields(map.profiles![key]))
      if (road) {
        view.hidden.delete('paths')
        commit()
      }
      box.close()
      updatePanel()
    }
  } else if(a==='quests'){
    stopQuest();view.outline(selected);showQuest()
  } else if(['newq','addq','dropq','rmq','upq','downq','setq','editq','copyq','mapq','pickq'].includes(cmd)){
    questAction(cmd,i,k)
  } else if (cmd === 'goto') {
    const o = map.objects.find((o) => o.id === i)
    if (!o) return true
    box.close()
    choose('select')
    selected = o
    view.hidden.delete('buildings')
    view.visibility()
    view.focus.set(o.x, height(map, o.x, o.z) + o.h / 2, o.z)
    view.zoom = Math.max(3, view.zoom)
    view.position()
    view.outline(o)
    updatePanel()
  } else {
    if (pickingWalk) exitWalk()
    return false
  }
  return true
}

function peopleChanged() {
  pickingPlace = ''
  crowd.refresh(false)
  save()
  updatePanel()
}
function addPeople(count: number, home?: Item) {
  const list = map.people ?? []
  if (list.length >= 128) {
    notify('Maximal 128 NPCs pro Karte.')
    return
  }
  if (count > 1 && !map.objects.some((o) => dwelling(o) && !list.some((n) => n.home === o.id))) {
    notify('Lege zuerst freie Wohnhäuser an.')
    return
  }
  checkpoint()
  map.people = list
  for (let i = 0; i < count && list.length < 128; i++) {
    const n = person(map, home, crowd.navigation)
    if (count > 1 && !n.home) break
    list.push(n)
    if (!i) crowd.selected = n.id
  }
  peopleChanged()
}
function npcAction(a: string) {
  const n = currentPerson()
  pickingPlace = ''
  if (a === 'sidewalks') {
    checkpoint()
    for (const r of map.routes)
      if (r.kind === 'road') {
        for (const s of ['left', 'right'] as const)
          r[s] = r[s] === 'bike' || r[s] === 'both' ? 'both' : 'foot'
      }
    view.hidden.delete('paths')
    commit()
    updatePanel()
    return
  }
  if (a === 'door' && n) {
    const trip = crowd.trip(n)
    const o = map.objects.find((o) => o.id === (trip.home && !trip.goal && n.goal ? n.goal : n.home))
    if (o) {
      choose('select')
      selected = o
      view.outline(o)
      updatePanel()
      const fold = inspector.querySelector<HTMLDetailsElement>('[data-fold="door"]')
      if (fold) fold.open = true
      void action('entry-focus')
    }
    return
  }
  if (a === 'run') {
    void action('traffic')
    return
  }
  if (a === 'ref' || a === 'list') crowd.mode = a === 'ref' ? 'reference' : 'people'
  else if (a === 'batch' || a === 'add') {
    addPeople(a === 'batch' ? 5 : 1)
    return
  } else if (a === 'home' || a === 'goal') {
    pickingPlace = a
    inspector.classList.remove('open')
    notify(a === 'home' ? 'Klicke auf ein Wohnhaus.' : 'Klicke auf das Tagesziel.')
  } else if (a === 'remove' && n) {
    checkpoint()
    map.people = map.people!.filter((o) => o !== n)
    crowd.selected = map.people[0]?.id ?? ''
    peopleChanged()
    return
  } else if (a === 'unref') {
    checkpoint()
    delete map.reference
    peopleChanged()
    return
  } else if (a === 'reset') void crowd.model().then(updatePanel)
  else if (a === 'focus' || a === 'route') {
    const ref = crowd.mode === 'reference'
    const p = ref ? crowd.reference : n && crowd.current(n.id)
    if (!p) {
      notify('Prüfe Aktivierung, Standort und Zuhause.')
      return
    }
    if (a === 'route' && n) {
      const path = crowd.trip(n).path
      const xs = path.map((q) => q.x),
        zs = path.map((q) => q.z)
      const x = Math.min(...xs),
        z = Math.min(...zs),
        w = Math.max(...xs) - x,
        d = Math.max(...zs) - z
      view.focus.set(x + w / 2, 0, z + d / 2)
      view.plan = true
      view.zoom = clamp(790 / Math.max(32, w, d), 0.6, 20)
    } else {
      const cm = ref ? map.reference!.cm : n!.cm
      view.focus.set(p.x, p.y + (cm * 5) / map.settings.size, p.z)
      view.plan = false
      view.tilt = ref ? 0.16 : 0.26
      if (ref) view.azimuth = 1.03 + (map.reference!.yaw * Math.PI) / 180
      view.clearSight()
      view.zoom = clamp((ref ? 315 : 185) * scale(), 15, 380)
    }
    view.position()
    inspector.classList.remove('open')
  }
  view.draw()
  updatePanel()
}
function personClick(x: number, y: number) {
  const hit = view.pick(x, y, true)
  const o = hit?.entity && 'x' in hit.entity ? hit.entity : undefined
  if (crowd.mode === 'reference') {
    if (!hit || hit.y < 0 || o || (height(map, hit.p.x, hit.p.z) < 0 && hit.y < 0.4)) {
      notify('Wähle trockenen Boden oder einen Weg.')
      return
    }
    checkpoint()
    map.reference = { ...hit.p, cm: map.reference?.cm ?? 175, yaw: map.reference?.yaw ?? 0 }
    peopleChanged()
    if (compact()) inspector.classList.add('open')
    return
  }
  if (!pickingPlace) {
    const pin = crowd.markers.find((a) => Math.hypot(a.x - x, a.y - y) < 11)
    if (pin) {
      crowd.selected = pin.id
      view.draw()
      updatePanel()
    } else if (o && dwelling(o)) {
      const former = map.people?.find((n) => n.home === o.id)
      if (former) {
        crowd.selected = former.id
        view.draw()
        updatePanel()
      } else addPeople(1, o)
    } else notify('Wähle einen NPC oder ein Wohnhaus.')
  } else {
    const n = currentPerson()
    if (!n || !o || !(pickingPlace === 'home' ? dwelling(o) : destination(o) && o.id !== n.home)) {
      notify(
        pickingPlace === 'home'
          ? 'Wähle ein bewohnbares Gebäude.'
          : 'Wähle ein anderes, nutzbares Gebäude oder einen Platz.',
      )
      return
    }
    checkpoint()
    n[pickingPlace] = o.id!
    if (n.home === n.goal) n.goal = ''
    peopleChanged()
  }
  if (compact()) inspector.classList.add('open')
}
async function npcChange(input: HTMLInputElement) {
  if (input.id === 'reference-file') {
    const f = input.files?.[0]
    if (!f) return
    try {
      await crowd.model(f)
      notify(
        map.reference ? 'Referenzmodell geladen.' : 'Klicke auf die Karte, um das Modell zu platzieren.',
      )
    } catch {
      notify('Bitte ein GLB mit eingebetteten Daten bis 64 MB wählen.')
    }
    updatePanel()
    return
  }
  const n = currentPerson(),
    value = input.value
  const key = input.dataset.person ?? input.dataset.k
  if (key === 'id') {
    crowd.selected = value
    pickingPlace = ''
    view.draw()
    updatePanel()
    return
  }
  if (key === 'mult') {
    crowd.speed = +value
    return
  }
  if (map.reference && (key === 'refcm' || key === 'refyaw')) {
    checkpoint()
    map.reference[key === 'refcm' ? 'cm' : 'yaw'] = +value
    peopleChanged()
    return
  }
  if (!n || !key) return
  if (key === 'avatar' && !/^[a-zA-Z][a-zA-Z0-9_]{0,47}$/.test(value)) {
    notify('Schlüssel mit Buchstaben beginnen. Ziffern und _ sind erlaubt.')
    updatePanel()
    return
  }
  checkpoint()
  if (key === 'home' || key === 'goal') n[key] = value
  if (n.home === n.goal) n.goal = ''
  if (key === 'start' || key === 'end') n[key] = +value
  if (key === 'name') n.name = value.trim() || n.name
  if (key === 'avatar') n.avatar = value
  if (key === 'npcRole') n.role = value
  if (key === 'npcEnabled') n.enabled = input.checked
  if (key === 'npcHeight') n.cm = +value
  if (key === 'npcSpeed') n.speed = +value
  peopleChanged()
}

if ((window as any).__lbProject) {
 syncStation=stationChannel(
  ()=>!originalProject&&selected?.kind==='station'&&selected.id&&map.objects.includes(selected)
    ?stationPreview(map,view.world,selected,stationHandle===selected.id):null,
  cmd=>{
    if(originalProject||drag||points.length||preview||view.walking||box.open||closed)return
    const station=map.objects.find(o=>o.kind==='station'&&o.id===cmd.id)
    if(!station)return
    if(cmd.op==='select'){
      selectStation(station)
      view.focus.set(station.x,height(map,station.x,station.z),station.z)
      view.position()
      return
    }
    if(station!==selected)return
    if(cmd.op==='undo'||cmd.op==='redo'){history(cmd.op==='undo');return}
    if(cmd.op!=='move'||stationHandle!==station.id||!station.attached||
      !Number.isFinite(cmd.x)||!Number.isFinite(cmd.z))return
    const p={x:cmd.x!,z:cmd.z!}
    const rail=map.routes.find(r=>r.id===station.attached)
    const site=rail&&stationSite(p,station.w,station.d,rail)
    const candidate=site&&{...station,...site,angle:site.angle+(station.yawOffset??0)}
    if(!candidate||!stationFits(candidate,station)){
      notify('Kein freier Bahnsteig am Stammgleis. Der Griff springt zurück.')
      return
    }
    if(dist(candidate,station)<.001&&Math.abs(candidate.angle-station.angle)<.001)return
    const previousRedo=redo.slice()
    checkpoint()
    Object.assign(station,candidate)
    commit()
    if(!map.objects.includes(station))redo.push(...previousRedo)
    updatePanel()
  },
  ()=>notify('Die Bahnhofsvorschau konnte Unreal nicht erreichen. Der Entwurf bleibt im Studio.'))
 const send=document.createElement('button')
 send.id='send-ue'
 send.className='action primary'
 send.innerHTML='<span>An Unreal senden</span><b>UE ↗</b>'
 send.setAttribute('aria-label','An Unreal senden')
 send.title='Entwurf an Unreal senden'
 document.body.classList.add('embedded-ue')
 send.style.cssText='min-height:34px;flex-shrink:0'
 document.querySelector('header [data-a="export"]')!.before(send)
 send.addEventListener('click',async e=>{
  e.preventDefault();e.stopPropagation()
  if(preview || points.length){notify('Laufende Bearbeitung zuerst abschließen oder abbrechen.');return}
  send.disabled=true
  try{
   const body=JSON.stringify(map)
   readProject(body)
   const result=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body})
   if(!result.ok)throw Error('Transfer failed')
   notify('Entwurf übertragen. In Unreal die Platzierung wählen.',5000)
  }catch{notify('Übertragung fehlgeschlagen. Projekt exportieren und die Sitzung erneut öffnen.',6500)}
  finally{send.disabled=false}
 })
}
