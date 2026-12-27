import {extendWorld} from './model'
import {lampAngle} from './fixtures'
import { boundsOf } from './model'
import './style.css'
import { makeIsland, boundary, defaults, type IslandShape, type IslandPreview } from './island'
import { tunnelIssue } from './tunnels'
import { dwelling, destination, person, reconcilePeople } from './people'
import { roadWidths, railWidths } from './lanes'
import { reduceRiver, composeRivers, minWidth, maxWidth, pickRiver } from './rivers'
import { type Grip } from './view'
import { type Channel, type Item, type Region, type Profile, channels, regions } from './model'
import {
  identify,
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
  curve,
  samplePath,
  develop,
  addTree,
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

const KEY = 'levelbox.project.v1'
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
    const draft=localStorage.getItem('ue.draft.'+location.pathname)
    if(draft)try{return readProject(draft)}catch{}
    return readProject(original)
  }
  try {
    const saved = localStorage.getItem(KEY) ?? localStorage.getItem('mapform.project.v1')
    if (saved) return readProject(saved)
  } catch {
    notify('Lokales Projekt nicht verfügbar.')
  }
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
let magnet=true
let drawing=false
let category=''
let dock: Route | undefined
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
  points: Point[] = []
const undo: Project[] = [],
  redo: Project[] = []
ui.mount()
const view = new View(canvas, map)
const crowd = view.crowd
const tunnelling = () => tool === 'road' && mode === 'tunnel'
let island = { ...defaults },
  shape: IslandShape = 'free',
  preview: IslandPreview | undefined
let pickingPlace: '' | 'home' | 'goal' = ''
const currentPerson = () => map.people?.find((p) => p.id === crowd.selected)
const compact = () => innerWidth < 860
const scale = () => map.settings.size / 1000
const isLine = () =>
  tool !== 'island' &&
  tool !== 'people' &&
  ['road', 'river', 'rail', 'pier', 'foot', 'bike'].includes(mode) &&
  tool !== 'select' &&
  tool !== 'pan'
const isBrush = () =>
  tool !== 'island' &&
  tool !== 'people' &&
  (Object.hasOwn(brushes, mode) || mode === 'forest' || mode === 'clear') &&
  tool !== 'select' &&
  tool !== 'pan'
const isPlace = () =>
  tool !== 'island' &&
  tool !== 'people' &&
  tool !== 'select' &&
  tool !== 'pan' &&
  tool !== 'erase' &&
  mode !== 'riverEdit' &&
  !isLine() &&
  !isBrush()
const radius = () => (isBrush() ? dims.radius : mode === 'river' && isLine() ? dims.w / 2 : 0)

// Scope brush preferences by tool. Do not copy arbitrary saved keys into editor state.
const brushKey = (k: Mode) => 'levelbox.brush.' + k
function restoreBrush(k: Mode) {
  if (!Object.hasOwn(brushes, k) && k !== 'forest' && k !== 'clear') return
  const [radius, power, softness] = brushes[k as SculptMode] ?? [48, 65, 90]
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
view.updateHUD = hud
function updatePanel() {
  const xray = act('xray')
  xray.hidden = !view.survey.xray && !tunnelling() && !map.routes.some((r) => r.kind === 'tunnel')
  xray.classList.toggle('on', view.survey.xray)
  xray.setAttribute('aria-pressed', String(view.survey.xray))
  const unfolded = new Set(
    [...inspector.querySelectorAll<HTMLDetailsElement>('details[open]')].map((e) => e.dataset.fold),
  )
  const scroll = inspector.scrollTop
  const gen = tool === 'select' || tool === 'pan'
  const title = selected ? names[selected.kind][0] : gen ? 'Generator' : groups[tool][0]
  const im = selected ? names[selected.kind][1] : gen ? ui.generatorIcon : groups[tool][1]
  if (tool !== 'people') {
    crowd.mode = 'off'
    crowd.overlay.hidden = true
  }
  const modes=category?subtools[category as Tool] as readonly string[]:[]
  view.highlight=new Set(modes)
  const showGuide=category && !selected && modes.length && !['terrain','island','erase'].includes(category)
  const prefix=selected&&'points' in selected&&selected.kind!=='tunnel'?ui.editLine(selected,scale(),extending,magnet):
    showGuide?'<div class="lb-discover"><button class="action secondary full" data-a="drawing">'+(drawing?'Bearbeiten aktivieren':'Nur zeichnen')+'</button><small>'+(drawing?'Freies Zeichnen aktiv.':'Leuchtende Punkte anklicken zum Bearbeiten. Strg hält die Zeichenfunktion aktiv.')+'</small></div>' +
    (['road','rail'].includes(tool)?ui.snapOptions(magnet):''):''
  const content =
    tool === 'island'
      ? ui.islandPanel(island, shape, points.length, preview, !!map.islandRecipe, scale())
      : tool === 'people'
        ? ui.peoplePanel(map, crowd, pickingPlace, view.running)
        : selected
          ? ui.selection(
              selected,
              map,
              view.active,
              'x' in selected ? view.world.access.doors.get(selected) : undefined,
              view.survey.xray,
            ) +
            ('points' in selected && routeType(selected)
              ? ui.connections(view.world.junctions, selected)
              : '')
          : gen
            ? ui.generator(pending,map)
            : ui.toolOptions(tool, mode, !!points.length, scale(), map, view.survey.xray)
  ui.panel(title, im, prefix+content, view.hidden, folded, expanded, !!selected || !gen)
  for (const e of inspector.querySelectorAll<HTMLDetailsElement>('details'))
    e.open = unfolded.has(e.dataset.fold)
  if (expanded) inspector.scrollTop = inspector.scrollHeight
  else inspector.scrollTop = scroll
}
function updateButtons() {
  ui.header(map.name, !!undo.length, !!redo.length)
  document
    .querySelectorAll('#tools button')
    .forEach((b) => b.classList.toggle('chosen', (b as HTMLElement).dataset.a === 'tool-' + tool))
  canvas.style.cursor = tool === 'select' ? 'default' : tool === 'pan' ? 'grab' : 'crosshair'
}
function save() {
  try {
    localStorage.setItem((window as any).__lbProject?'ue.draft.'+location.pathname:KEY, JSON.stringify(map))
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
function commit(adjust = true) {
  identify(map)
  if (adjust) {
    const prev = undo.at(-1)
    let issue = selected?.kind === 'tunnel' ? tunnelIssue(map, selected) : ''
    composeRivers(map)
    if (selected?.kind === 'tree' && !treeSite(map, selected, selected.w))
      issue = 'Die Standfläche ist zu steil oder zu nah am Wasser.'
    if (map.routes.some((r) => r.kind === 'river' && r.points.length < 2))
      issue = 'Der Fluss braucht zwei verschiedene Punkte.'
    map.objects = map.objects.filter((o) => isBuilding(o) || height(map, o.x, o.z) >= 0)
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
            attach(map, r, old, magnet ? .1 : .001)
        }
      }
    for (const r of map.routes)
      if (routeType(r) && (r.points.length < 2 || !landing(map, r, 0) || !landing(map, r, -1))) {
        const old = prev?.routes.find((a) => a.id === r.id)
        if (!old || (landing(prev!, old, 0) && landing(prev!, old, -1)))
          issue = 'Ende auf festem Land platzieren. Änderung zurückgesetzt.'
      }
    const moved = issue ? 0 : arrange(map, prev)
    if ((issue || moved < 0) && prev) {
      undo.pop()
      load(prev)
      notify(issue || 'Kein freier Bauplatz. Änderung zurückgesetzt.')
      return
    }
    if (moved > 0) notify(moved === 1 ? '1 Gebäude angepasst' : moved + ' Gebäude angepasst')
    if (selected && 'x' in selected && !map.objects.includes(selected)) selected = null
  }
  reconcilePeople(map)
  view.refresh(map)
  view.outline(selected)
  save()
}
function load(m: Project) {
  preview = undefined
  view.survey.tunnel = view.survey.island = undefined
  if (!m.routes.some((r) => r.kind === 'tunnel')) view.survey.xray = false
  dock = undefined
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
  view.hidden.clear()
  tool = 'select'
  selected = null
  points = []
  folded = expanded = false
  inspector.classList.remove('open')
  updatePanel()
  commit(false)
  view.light(map.hour??14)
  view.reset()
}
function history(back: boolean) {
  if (preview) {
    clearDraft()
    return
  }
  if (points.length && (tool === 'island' || tunnelling())) {
    points.pop()
    if (tunnelling()) showTunnel(points)
    else showIsland(points)
    updatePanel()
    return
  }
  if (points.length) {
    points.pop()
    view.outline(null, points)
    updatePanel()
    return
  }
  const from = back ? undo : redo,
    to = back ? redo : undo
  if (from.length) {
    to.push(map)
    load(from.pop()!)
  }
}
function choose(next: Tool, sub?: Mode) {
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
    if (k === 'tunnel') {
      view.survey.xray = true
      view.hidden.delete('road')
      view.visibility()
    }
    if (k === 'riverEdit') unhide('water')
    const size: Partial<Record<Mode, number[]>> = {
      lamp: [1, 1, 7],
      bench: [3, 1, 1],
      signpost: [2, 1, 3],
      rock: [6, 5, 4],
      house: [18, 17, 14],
      shop: [25, 19, 10],
      tower: [23, 23, 48],
      plaza: [38, 38, 1],
      tree: [10, 10, 21],
      stop: [14, 6, 6],
      station: [54, 14, 8],
      road: [dims.lanes === 2 && dims.region !== 'de' ? preset(dims.region).w! : roadWidths[dims.lanes]],
      foot: [4],
      bike: [4],
      parking: [36, 24, 1],
      fuel: [36, 28, 8],
      konbini: [28, 22, 7],
      rail: [railWidths[dims.tracks]],
      river: [40],
      pier: [10],
      tunnel: [16],
    }
    if (size[k]) {
      const [w, d = 18, h = 14] = size[k]!
      Object.assign(dims, { w, d, h, rotate: 0 })
    }
  }
  updateButtons()
  updatePanel()
  inspector.scrollTop = 0
  view.outline(null)
  if (compact() && next !== 'select' && next !== 'pan') inspector.classList.add('open')
}
function clearSurvey() {
  view.survey.tunnel = view.survey.island = undefined
  if (preview) {
    preview = undefined
    view.refresh(map)
  }
}
function clearDraft() {
  points = []
  clearSurvey()
  view.outline(selected)
  updatePanel()
}
function redrawGuides() {
  if (tool === 'island') showIsland(points)
  else if (tunnelling()) showTunnel(points)
  else view.outline(selected, points)
}
function updateProfile(r?: Route) {
  const panel = el('#tunnel-profile')
  if (panel) panel.innerHTML = r ? ui.tunnelProfile(map, r) : ''
}
function showTunnel(path: Point[]) {
  view.survey.tunnel = path.length ? { kind: 'tunnel', points: path, w: dims.w } : undefined
  view.outline(null)
  updateProfile(view.survey.tunnel)
}
function finishTunnel(a: Point, b: Point) {
  const r: Route = { kind: 'tunnel', points: [a, b], w: dims.w, id: 'r' + uid() }
  const issue = tunnelIssue(map, r)
  if (issue) {
    notify(issue)
    points = height(map, a.x, a.z) >= 0 ? [a] : []
    updatePanel()
    showTunnel(points)
    return
  }
  checkpoint()
  map.routes.push(r)
  choose('select')
  selected = r
  view.active = 0
  commit()
  updatePanel()
  if (compact()) inspector.classList.add('open')
}
function showIsland(path: Point[]) {
  view.survey.island = path.length ? { outline: boundary(shape, path), ready: !!preview } : undefined
  view.outline(null)
}
function openPreview() {
  const next = makeIsland(map, { ...island, outline: boundary(shape, points) })
  if (!next) {
    if (preview) clearSurvey()
    notify('Zu wenig freie Fläche. Zeichne eine größere Kontur.')
  } else {
    preview = next
    view.refresh(next.project)
    if (compact()) inspector.classList.add('open')
    folded = expanded = false
  }
  showIsland(points)
  updatePanel()
}
function islandAction(a: string) {
  if (a.startsWith('shape-')) {
    shape = a.slice(6) as IslandShape
    clearDraft()
  } else if (a === 'island-dice') {
    island.seed = dice()
    if (preview) openPreview()
    else updatePanel()
  } else if (a === 'island-clear') clearDraft()
  else if (a === 'island-preview') openPreview()
  else if (a === 'island-apply' && preview) {
    checkpoint()
    map = preview.project
    preview = undefined
    points = []
    view.survey.island = undefined
    commit(false)
    updatePanel()
    notify('Insel übernommen · Strg Z zum Rückgängigmachen')
  } else if (a === 'island-restore' && map.islandRecipe) {
    const { outline, ...settings } = structuredClone(map.islandRecipe)
    island = settings
    shape = 'free'
    points = outline
    openPreview()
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
    map.routes = map.routes.filter((r) => r !== e)
    for (const o of map.objects) {
      if (o.source === e.id) delete o.source
      if (o.attached === e.id) delete o.attached
    }
  } else map.objects = map.objects.filter((o) => o !== e)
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
function closestTrack(p: Point, kind: string) {
  let best = Infinity,
    route: Route | undefined
  for (const r of map.routes)
    if (r.kind === kind || (kind === 'any' && (r.kind === 'road' || r.kind === 'rail'))) {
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
function captureLine(p:Point,kind:string,skip?:Route){
 view.snapTarget=undefined
 if(!magnet||!['road','foot','bike','rail'].includes(kind))return
 const nearby=map.routes.filter(r=>r!==skip&&!view.hidden.has(layerOf(r))&&(kind==='rail'?r.kind==='rail':r.kind===kind||r.kind==='road'))
 const limit=clamp(15/view.scale,1.8,25)
 let best=limit
 let target:Point|undefined
 for(const r of nearby)for(const end of [r.points[0],r.points.at(-1)!]){
   const d=dist(end,p)
   if(d<best){best=d;target=end}
 }
 if(!target)for(const r of nearby){
   const n=nearest(p,r)
   if(n.d<best){best=n.d;target=n.point}
 }
 if(target)return view.snapTarget={x:target.x,z:target.z}
}
function appendPoint(r:Route,raw:Point){
 const point=captureLine(raw,r.kind,r)??raw
 const start=extending==='first'
 const anchors=knots(r)
 const end=anchors.at(start?0:-1)!
 if(dist(point,end)<.5){notify('Zu nah am letzten Punkt.');return}
 checkpoint()
 r.knots=anchors
 const v={...point,...(r.kind==='river'?{width:end.width??r.w}:{})}
 // Preserve the existing endpoint tangent when extending a smoothed route.
 const side=start?'outgoing':'incoming'
 const tangent=lever(anchors,start?0:anchors.length-1,side,r.smooth)
 if(!end[side])end[side]={x:tangent.x-end.x,z:tangent.z-end.z}
 if(start)anchors.unshift(v);else anchors.push(v)
 resample(r)
 view.active=start?0:anchors.length-1
 view.snapTarget=undefined
 commit()
 updatePanel()
}
function snapPoint(p: Point) {
  view.snapTarget=undefined
  if(isLine()){
    const exact=captureLine(p,mode)
    if(exact)return exact
  }
  if (isLine() && dims.branch && !points.length && (mode === 'road' || mode === 'rail')) {
    if (dock) return nearest(p, dock).point
    const n = closestTrack(p, mode)
    if (n && n.d < Math.max(n.route.w, 15)) return n.point
  }
  if(!snap)return p
  return {x:Math.round(p.x/10)*10,z:Math.round(p.z/10)*10}
}
function layPath(freehand = false) {
  if (points.length < 2) {
    notify('Setze mindestens zwei Punkte.')
    return
  }
  if (dims.branch && (mode === 'road' || mode === 'rail')) {
    const first = closestTrack(points[0], mode)
    if (!first || first.d > 0.05) {
      points = []
      updatePanel()
      view.outline(null)
      notify('Starte den Abzweig auf einer vorhandenen Strecke.')
      return
    }
  }
  const path = dims.smooth && points.length >= 3 ? curve(points) : points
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
    if (freehand && points.length > 3) reduceRiver(river, clamp(dims.w * 0.17, 4, 11))
    map.routes.push(river)
    unhide('water')
    unhide('terrain')
    points = []
    editRiver(river)
  } else {
    const r: Route = { id: 'r' + uid(), kind: mode as RouteKind, points: path, w: dims.w }
    if(mode==='pier'||mode==='foot'||mode==='bike')initKnots(r,points,dims.smooth,freehand&&points.length>6)
    if (mode === 'road' || mode === 'rail') {
      initKnots(r, points, dims.smooth, points.length > 10)
      if (r.points.length < 2) {
        undo.pop()
        points = []
        return
      }
      const { startHeight, endHeight, spacing, base, branch } = dims
      Object.assign(r, { startHeight, endHeight, spacing, base, branch })
      if (mode === 'rail') {
        r.tracks = dims.tracks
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
    if (mode === 'foot') {
      r.stairs = dims.stairs
      r.grade = dims.grade
      if (dims.stairs === 'manual') r.lift = dims.lift
      const { steps, length } = pathProfile(map, r)
      notify('Gehweg · ' + length.toFixed(1) + ' m · ' + steps + ' Stufen')
    }
    if (r.branch) {
      const n = closestTrack(path[0], mode)!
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
      attach(map, r, undefined, magnet ? .1 : .001)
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
function placement(p: Point) {
  const { w, d, h, rotate } = dims,
    angle = mode==='lamp'?lampAngle(map,p):(rotate * Math.PI) / 180
  const transit = mode === 'station' || mode === 'stop'
  if (dims.align && transit) {
    const target = closestTrack(p, mode === 'station' ? 'rail' : 'any')
    if (target && target.d < target.route.w / 2 + d / 2 + 14) {
      const pos = roadside(map, p, d, angle, target.route.kind as 'road' | 'rail')
      return {
        kind: mode as ObjectKind,
        ...pos,
        w,
        d,
        h,
        style: 0,
        attached: target.route.id,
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
function place(p: Point) {
  const o: Item = placement(p)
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
    if (map.routes.some((r) => conflicts(o, r, map))) {
      notify('Hier verläuft eine Strecke. Wähle eine freie Fläche daneben.')
      return
    }
  }
  if (height(map, o.x, o.z) + ('offset' in o ? (o.offset ?? 0) : 0) < 0) {
    notify('Platziere das Objekt an Land.')
    return
  }
  checkpoint()
  o.style = Math.random()
  unhide(layerOf(o))
  if (o.kind !== 'tree')
    map.objects = map.objects.filter((t) => t.kind !== 'tree' || dist(t, o) > Math.max(o.w, o.d) * 0.63)
  map.objects.push(o)
  commit()
}
function brush(p: Point, startHeight: number) {
  const r = dims.radius
  if (mode === 'forest') {
    const rng = Math.random
    for (let i = 0; i < Math.max(1, Math.round((((r * r) / 70) * dims.power) / 65)); i++) {
      const a = rng() * Math.PI * 2,
        l = Math.sqrt(rng()) * r,
        v = { x: p.x + l * Math.cos(a), z: p.z + l * Math.sin(a) }
      if (
        Math.max(Math.abs(v.x), Math.abs(v.z)) < 496 &&
        height(map, v.x, v.z) > 1 &&
        !nearRoad(map, v, 5) &&
        !nearObject(map, v, 4) &&
        !map.objects.some((o) => dist(o, v) < 6)
      ) {
        addTree(map, v, rng)
      }
    }
    unhide('forest')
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
function toggleMenu(name: string) {
  if (!popup.hidden && popup.dataset.name === name) {
    popup.hidden = true
    return
  }
  popup.innerHTML =
    name === 'look' ? ui.lookPanel(view) : name === 'project' ? ui.projectMenu() : ui.exportMenu()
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
const dice = () => Math.floor(10000 + Math.random() * 90000)
async function action(a: string) {
  tip.hidden = true
  if (preview && ['save', 'glb', 'png', 'ue', 'r16', 'quests', 'walk'].includes(a)) {
    popup.hidden = true
    notify('Bitte zuerst die Insel übernehmen oder die Vorschau verwerfen.')
    return
  }
  if(a==='drawing'){drawing=!drawing;updatePanel();return}
  if(a==='magnet'){magnet=!magnet;view.snapTarget=undefined;updatePanel();view.outline(selected,points);return}
  if(a.startsWith('extend-')){
    extending=a==='extend-first'?'first':a==='extend-last'?'last':''
    view.snapTarget=undefined
    if(selected&&'points' in selected)view.active=extending==='first'?0:knots(selected).length-1
    view.outline(selected);updatePanel();return
  }
  if(a==='tile-left'||a==='tile-right'){
    if(boundsOf(map).count>=5)return
    checkpoint()
    extendWorld(map,a==='tile-left'?'left':'right')
    commit(false)
    view.reset()
    updatePanel()
    notify('Kachel ergänzt · '+boundsOf(map).count*map.settings.size+' m Gesamtbreite')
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
      choose('building', option as Mode)
      dims.align = true
    }
    dock = parent
    inspector.classList.remove('open')
    updatePanel()
    notify(
      option === 'exit'
        ? 'Von der markierten Straße nach außen ziehen.'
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
    view.walk(start, start.y)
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
        layPath()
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
        notify(snap ? 'Einrasten aktiviert' : 'Einrasten deaktiviert')
        break
      case 'traffic':
        if (
          !view.running &&
          !map.routes.some((r) => r.kind === 'road') &&
          !map.people?.some((n) => n.enabled && n.home)
        ) {
          notify('Lege eine Straße oder einen NPC mit Zuhause an.')
          break
        }
        if (!view.running) {
          view.hidden.delete('road')
          view.visibility()
          updatePanel()
        }
        view.traffic(!view.running)
        ui.trafficLabel(view.running)
        if (tool === 'people') updatePanel()
        notify(view.running ? 'Simulation läuft' : 'Simulation pausiert')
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
      case 'new':
        checkpoint()
        load(generate({ ...initial, land: 'flat', size: map.settings.size, town: false, density: 0 }))
        view.reset()
        notify('Leere Karte · Strg Z zur vorherigen Karte')
        break
      case 'open':
        file.click()
        break
      case 'ue':
      case 'glb':
      case 'png':
      case 'r16':
      case 'save':
        notify('Export wird vorbereitet …', 60000)
        try {
          await exportFile(view, a)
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
              '<p>Wähle die R16-Datei im Landscape-Modus unter „Aus Datei importieren“. Die Höhenkarte enthält die Geländeoberfläche ohne Gebäude oder Wasser.</p><div class="line">Auflösung <kbd>1009 × 1009</kbd></div><div class="line">Skalierung X und Y <kbd>' +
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
  else if (!popup.contains(target)) popup.hidden = true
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
  } else if (['lanes', 'tracks', 'parkAngle', 'forwardLanes'].includes(key)) val = Number(input.value)
  else if (input.type === 'checkbox') val = input.checked
  else if (key === 'seed' || key === 'size') val = clamp(Math.round(Number(val)), 0, 999999)
  if (key === 'xray') return
  if (tool === 'island') {
    if (key === 'islandSeed') island.seed = clamp(Math.round(+input.value), 0, 999999)
    else if (Object.hasOwn(island, key)) Object.assign(island, { [key]: val })
    return
  }
  if (tool === 'people') return
  if (tool === 'rail' && mode === 'rail' && ['left', 'right'].includes(key)) return
  if (Object.hasOwn(pending, key)) Object.assign(pending, { [key]: val })
  else if (!selected) Object.assign(dims, { [key]: val })
})
document.addEventListener('change', (e) => {
  const input = e.target as HTMLInputElement,
    k = input.dataset.k
  if (k === 'xray') {
    void action('xray')
    return
  }
  if (tool === 'island' && k && input.closest('#inspector')) {
    if (k === 'islandSeed') input.value = String(island.seed)
    if (preview) openPreview()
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
  if (!k || k === 'day' || k === 'cycle') return
  if (k === 'country' || k === 'town' || k === 'styleSet') {
    updatePanel()
    return
  }
  if(k==='shore'){
    if(selected?.kind==='river'){checkpoint();selected.shore=input.value as Route['shore'];commit()}
    updatePanel()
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
    if (isBrush()) rememberBrush()
    if (k === 'tracks') dims.w = railWidths[dims.tracks]
    if (k === 'lanes') {
      dims.w = roadWidths[dims.lanes]
      dims.forwardLanes = Math.ceil(dims.lanes / 2)
    }
    if (['stairs', 'align', 'base', 'branch', 'tracks', 'lanes', 'fixed'].includes(k)) updatePanel()
    return
  }
  if (
    [
      'traffic',
      'limit',
      'line',
      'arrows',
      'crosswalk',
      'lamps',
      'architecture',
      'windows',
      'roof',
      'role',
      'label',
    ].includes(k)
  ) {
    checkpoint()
    Object.assign(selected, {
      [k]: input.type === 'checkbox' ? input.checked : k === 'limit' ? +input.value : input.value,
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
      'nodeWidth',
      'depth',
      'bank',
      'beach',
      'rotate',
      'w',
      'h',
      'd',
      'left',
      'right',
      'stairs',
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
  } else if (k === 'rotate' && 'angle' in selected) selected.angle = (+input.value * Math.PI) / 180
  else if (['base', 'parking', 'left', 'right', 'stairs', 'kind'].includes(k) && 'points' in selected) {
    if (k === 'stairs' && input.value === 'manual' && selected.stairs !== 'manual') {
      const { maxGrade } = pathProfile(map, selected)
      if (maxGrade < 0.01 && !selected.lift) selected.lift = 3
      if (maxGrade >= 0.01) selected.lift ??= 0
    }
    if (k === 'kind') {
      if (input.value === 'bike') {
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
    if (k === 'tracks') selected.w = railWidths[+input.value]
    if (k === 'lanes' && selected.kind === 'road') {
      selected.w = roadWidths[+input.value]
      selected.forwardLanes = Math.ceil(+input.value / 2)
    }
  }
  commit()
  updatePanel()
})
document.addEventListener('pointerover', (e) => {
  if (e.pointerType === 'touch') return
  const target = (e.target as Element).closest<HTMLElement>('[data-tip]')
  if (!target || target.hasAttribute('disabled') || !popup.hidden) return
  tip.textContent = target.dataset.tip!
  tip.hidden = false
  const r = target.getBoundingClientRect(),
    side = !!target.closest('#tools')
  tip.style.left =
    clamp(
      side ? r.right + 16 : r.left + (r.width - tip.offsetWidth) / 2,
      6,
      innerWidth - tip.offsetWidth - 6,
    ) + 'px'
  tip.style.top = (side ? r.top + 5 : r.top < 80 ? r.bottom + 10 : r.top - tip.offsetHeight - 8) + 'px'
})
document.addEventListener('pointerout', () => (tip.hidden = true))

type Drag = {
  action: 'area' | 'bore' | 'pan' | 'orbit' | 'grip' | 'stroke' | 'line' | 'pick' | 'move' | 'click'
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
  old?: Entity
  grip?: Grip
}
let drag: Drag | undefined,
  space = false
const touches = new Map<number, Point>()
const pinch = () => dist(...([...touches.values()] as [Point, Point]))
canvas.oncontextmenu = (e) => e.preventDefault()
canvas.onwheel = (e) => {
  e.preventDefault()
  if (!box.open) view.magnify(Math.exp(-clamp(e.deltaY, -200, 200) * 0.0015), e.clientX, e.clientY)
}
function hit(e: PointerEvent, objects = false) {
  const result = view.pick(e.clientX, e.clientY, objects)
  if (result && !objects) result.p = snapPoint(result.p)
  return result
}
function moveEntity(e: Entity, old: Entity, dx: number, dz: number) {
  const shift = (p: Point) => ({ x: clamp(p.x + dx,boundsOf(map).min,boundsOf(map).max), z: clamp(p.z + dz, -500, 500) })
  if ('points' in e && 'points' in old) {
    e.points = old.points.map(shift)
    if (old.knots) e.knots = old.knots.map((k) => ({ ...k, ...shift(k) }))
    if (e.kind === 'river') resample(e)
  } else if ('x' in old) {
    Object.assign(e, shift(old))
    if ('source' in e) delete e.source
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
    if (!spot || (spot.entity && 'x' in spot.entity && isBuilding(spot.entity))) {
      notify('Klicke auf eine freie Stelle am Boden.')
      return
    }
    const floor = view.groundAt(spot.p.x, spot.p.z)
    if (floor < 0) {
      notify('Startpunkt liegt im Wasser.')
      return
    }
    pickingWalk = false
    view.walk(spot.p, floor)
    notify('Begehmodus', 900)
    return
  }
  if (!popup.hidden) {
    popup.hidden = true
    return
  }
  if (compact() && inspector.classList.contains('open')) {
    inspector.classList.remove('open')
    return
  }
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  canvas.setPointerCapture(e.pointerId)
  touches.set(e.pointerId, { x: e.clientX, z: e.clientY })
  if (touches.size > 1) {
    if (drag?.action === 'stroke' || ((drag?.action === 'move' || drag?.action === 'grip') && drag.moved))
      commit()
    drag = undefined
    return
  }
  const x = e.clientX,
    y = e.clientY
  drag = { id: e.pointerId, x, y, ox: x, oy: y, moved: false, h: 0, action: 'click' }
  if (e.button === 2 || e.altKey || e.shiftKey) {
    drag.action = 'orbit'
    return
  }
  if (e.button === 1 || space || tool === 'pan') {
    drag.action = 'pan'
    canvas.style.cursor = 'grabbing'
    return
  }
  if (
    selected &&
    'points' in selected &&
    !extending
  ) {
    const g = view.grips
      .slice()
      .reverse()
      .find((g) => Math.hypot(g.x - x, g.y - y) < (selected?.kind === 'tunnel' ? 13 : 9))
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
        checkpoint()
        selected.knots ??= knots(selected)
        split(selected, g.i)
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
    if(target)appendPoint(selected,target.p)
    touches.delete(e.pointerId);drag=undefined
    return
  }
  if(!e.ctrlKey&&!drawing&&!points.length&&!tunnelling()&&tool!=='select'&&tool!=='erase'&&!isBrush() || (!e.ctrlKey&&!drawing&&!points.length&&(tool==='water'||tool==='forest'))){
    const match=view.hitGuide(x,y)
    if(match){
      selected=match.entity;view.active=match.i
      tool='select';view.snapTarget=undefined
      view.outline(selected);updateButtons();updatePanel()
      inspector.scrollTop=0;drag=undefined;touches.delete(e.pointerId);return
    }
  }
  if (tool === 'people') {
    drag.action = 'pick'
    return
  }
  if (preview) {
    drag.action = 'pan'
    return
  }
  const objects = tool === 'select' || (mode === 'erase' && tool === 'erase')
  const overlay = objects ? view.survey.pick(x, y - canvas.getBoundingClientRect().top) : undefined
  const res = overlay ? { p: overlay.points[0], entity: overlay } : hit(e, objects)
  if (!res) {
    // Capture the entire gesture, even if it later crosses onto editable land.
    drag.action = 'pan'
    canvas.style.cursor = 'grabbing'
    if (!selected) redrawGuides()
    return
  }
  const { p, entity } = res
  drag.p = p
  drag.last = p
  drag.e = entity
  drag.h = height(map, p.x, p.z)
  if (tunnelling()) {
    drag.action = 'bore'
    showTunnel([...points, p])
  } else if (tool === 'island') {
    drag.action = 'area'
    showIsland([...points, p])
  } else if (tool === 'water' && mode === 'riverEdit') {
    drag.action = 'pick'
    drag.e = pickRiver(map, p, 7 / view.scale)
  } else if (tool === 'select') {
    drag.action = entity && selected === entity && entity.kind !== 'tunnel' ? 'move' : 'pick'
    if (drag.action === 'move') {
      drag.old = structuredClone(entity)
      drag.p = hit(e)?.p ?? p
    }
  } else if (isBrush()) {
    drag.action = 'stroke'
    checkpoint()
    brush(p, drag.h)
    view.outline(null, [p], radius())
  } else if (isLine()) {
    drag.action = 'line'
    if (!points.length || dist(p, points.at(-1)!) > 2) points.push(p)
    view.outline(null, points, radius())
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
    if(extending&&selected&&'points' in selected){
      const target=view.pick(x,y)
      const end=selected.points.at(extending==='first'?0:-1)!
      if(target)view.outline(selected,[end,captureLine(target.p,selected.kind,selected)??target.p])
      return
    }
    if (
      tool === 'select' ||
      tool === 'pan' ||
      tool === 'people' ||
      touches.size ||
      (!tunnelling() && tool !== 'island' && e.timeStamp - lastHover < 24)
    )
      return
    lastHover = e.timeStamp
    const p = hit(e)?.p
    if (tunnelling()) {
      showTunnel(p ? [...points, p] : points)
      return
    }
    if (tool === 'island') {
      if (!preview) showIsland(p ? [...points, p] : points)
      return
    }
    if (p && isPlace()) {
      view.outline(placement(p))
    } else view.outline(null, p ? [...points, p] : points, radius())
    return
  }
  if (drag.id !== e.pointerId) return
  if (!drag.moved && Math.hypot(x - drag.ox, y - drag.oy) < 4) return
  const dx = x - drag.x,
    dy = y - drag.y
  if (!drag.moved && (drag.action === 'move' || drag.action === 'grip')) checkpoint()
  drag.moved = true
  drag.x = x
  drag.y = y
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
  if (drag.action === 'grip' && drag.grip && drag.e && 'points' in drag.e) {
    const r = drag.e,
      g = drag.grip
    if (r.kind === 'tunnel') {
      const point = hit(e)?.p
      if (point) {
        r.points[g.i] = point
        view.outline(r)
        updateProfile(r)
      }
      return
    }
    r.knots ??= knots(r)
    const k = r.knots[g.i]
    const angle = view.plan ? 0 : view.azimuth,
      u = (x - drag.ox) / view.scale,
      v = (y - drag.oy) / view.scale / (view.plan ? 1 : Math.sin(view.tilt))
    let point = {
      x: clamp(g.p.x + u * Math.cos(angle) + v * Math.sin(angle),boundsOf(map).min,boundsOf(map).max),
      z: clamp(g.p.z - u * Math.sin(angle) + v * Math.cos(angle), -500, 500),
    }
    if (g.kind === 'width') {
      const deltaX = u * Math.cos(angle) + v * Math.sin(angle),
        deltaZ = -u * Math.sin(angle) + v * Math.cos(angle)
      const normal = g.normal!
      k.width = clamp(
        Math.round(g.width! + 2 * (deltaX * normal.x + deltaZ * normal.z)),
        minWidth,
        maxWidth,
      )
    } else if (g.kind === 'anchor') {
      const target=captureLine(point,r.kind,r)
      if(target)point=target
      else if(snap)point={x:Math.round(point.x/10)*10,z:Math.round(point.z/10)*10}
      Object.assign(k,point)
    } else if (g.kind !== 'plus') k[g.kind] = { x: point.x - k.x, z: point.z - k.z }
    resample(r)
    view.outline(r)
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
  if (drag.action === 'click' && isPlace() && dims.align && ['parking', 'konbini', 'fuel'].includes(mode)) {
    drag.last = p
    view.outline(placement(p))
    return
  }
  if (drag.action === 'stroke') {
    const spacing = Math.max(4, dims.radius * 0.27)
    if (dist(p, drag.last) < spacing) return
    for (const sample of samplePath([drag.last, p], spacing * 1.35).slice(1)) brush(sample, drag.h)
    drag.last = p
    if (performance.now() - paintTime > 180) {
      if (map.ground) composeRivers(map)
      view.refresh()
      paintTime = performance.now()
    }
    view.outline(null, [p], radius())
  } else if (drag.action === 'line') {
    if (dist(points.at(-1)!, p) > 13) points.push(p)
    view.outline(null, [...points, p], radius())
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
  if (d.action === 'bore' && d.p && tunnelling()) {
    const p = hit(e)?.p
    if (!p) {
      showTunnel(points)
      return
    }
    if (!points.length && d.moved) points = [d.p]
    if (points.length) finishTunnel(points[0], p)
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
  if (d.action === 'stroke' || ((d.action === 'move' || d.action === 'grip') && d.moved)) {
    commit()
    if (selected) updatePanel()
  } else if (d.action === 'grip') {
    updatePanel()
  } else if (d.action === 'line' && d.moved) {
    const p = hit(e)?.p
    if (p && dist(p, points.at(-1)!) > 2) points.push(p)
    if (points.length >= 2) layPath(true)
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
  touches.delete(e.pointerId)
  if (drag?.action === 'stroke' || ((drag?.action === 'move' || drag?.action === 'grip') && drag.moved))
    commit()
  drag = undefined
}
canvas.onpointerleave = () => {
  if (!drag) redrawGuides()
}
canvas.ondblclick = () => {
  if (tool === 'island' && !preview && shape === 'free' && points.length >= 3) openPreview()
  if (isLine() && points.length >= 2) layPath()
}
document.addEventListener('keydown', (e) => {
  if (view.walking || pickingWalk) {
    if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault()
      exitWalk()
    } else if (view.walking) {
      view.held.add(e.key.toLowerCase())
      e.preventDefault()
    }
    return
  }
  if (box.open || ['INPUT', 'SELECT', 'TEXTAREA'].includes((e.target as Element).tagName) || drag) return
  const key = e.key.toLowerCase()
  if(pickingQuest&&key==='escape'){void action('quests');return}
  if(extending&&(key==='enter'||key==='escape')){e.preventDefault();void action('extend-done');return}
  if (key === 'tab' && e.target === document.body) {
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
    } else if (tunnelling()) notify('Setze das zweite Portal auf der Karte.')
    else layPath()
  } else if (key === 'x') void action('xray')
  else if (key === '0') view.reset()
  else if (key === 'delete' || key === 'backspace') {
    if (selected) erase(selected)
  } else if (key === 'r') {
    if (selected && 'angle' in selected) {
      checkpoint()
      selected.angle = (selected.angle + Math.PI / 4) % (2 * Math.PI)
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
window.addEventListener('blur', () => (space = false))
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
    lamps,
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
    lamps,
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
    pickingWalk = true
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
    if (a === 'remove-knot' && ks.length <= 2) {
      notify('Mindestens zwei Punkte erforderlich.')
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
 const send=document.createElement('button')
 send.id='send-ue'
 send.className='action primary'
 send.textContent='An Unreal senden'
 send.style.cssText='padding:0 12px;min-height:34px;flex-shrink:0'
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
