import { boundsOf } from './model'
import {
  ScanLine,
  TreePalm,
  CircleDashed,
  Lasso,
  UsersRound,
  UserRoundPlus,
  UserRound,
  ScanEye,
  LocateFixed,
  Navigation,
  Upload,
  MoveHorizontal,
  Blend,
  ChartNoAxesCombined,
  ListFilter,
  Bike,
  Sun,
  PersonStanding,
  Route as RouteIcon,
  LampFloor,
  Armchair,
  Signpost,
  MountainSnow,
  Palette,
  Footprints,
  SquareParking,
  Fuel,
  ShoppingBasket,
  MousePointer2,
  Hand,
  Mountain,
  Waves,
  TramFront,
  TrainFront,
  Boxes,
  Building2,
  Trees,
  Eraser,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Minus,
  Plus,
  Maximize,
  Grid3X3,
  Magnet,
  Box,
  Map as MapIcon,
  Download,
  Play,
  Pause,
  Undo2,
  Redo2,
  CircleHelp,
  Check,
  Dices,
  Layers,
  RotateCw,
  SlidersHorizontal,
  X,
  MapPlus,
  FolderOpen,
  Pencil,
  Save,
  Eye,
  EyeOff,
  Trash2,
  House,
  Store,
  TreePine,
  Fence,
  Landmark,
  ArrowUpFromLine,
  ArrowDownToLine,
  AlignCenterVertical,
  TrainTrack,
  BusFront,
  Spline,
  Cylinder,
  FileJson2,
  Image,
  FileBox,
  CheckCheck,
  SquareDashed,
  Keyboard,
  Sparkles,
  Square,
  type IconNode,
} from 'lucide'
import type { IslandPreview, IslandShape, IslandRecipe } from './island'
import { roadProfile } from './network'
import { tunnelIssue } from './tunnels'
import type { Entrance } from './access'
import { faces } from './model'
import { dwelling, destination, jobs } from './people'
import type { Crowd } from './crowd'
import { lanePlan } from './lanes'
import { minWidth, maxWidth } from './rivers'
import { pathProfile } from './paths'
import {
  recoverRiver,
  brushes,
  channels,
  regions,
  roles,
  styles,
  type Profile,
  stairModes,
  bases,
  parkingSides,
  type Base,
  type ParkingSide,
  lanes,
  defaultGrade,
  type Route,
  type Project,
  type Stairs,
  type Lane,
  type Settings,
  type Entity,
  presets,
  type Item,
} from './model'
import { layers, type Layer } from './geometry'

const road: IconNode = [['path', { d: 'M3 21 7 3M21 21 17 3M12 3v3m0 4v4m0 4v3' }]]
export const groups = {
  select: ['Auswählen', MousePointer2, 'V'],
  pan: ['Verschieben', Hand, 'H'],
  terrain: ['Gelände', Mountain, 'G'],
  water: ['Gewässer', Waves, 'W'],
  island: ['Inselgenerator', TreePalm, 'I'],
  road: ['Straßen & Wege', road, 'S'],
  rail: ['Bahn & Haltestellen', TramFront, 'B'],
  building: ['Gebäude & Parken', Building2, 'D'],
  people: ['Charaktere', UsersRound, 'N'],
  forest: ['Vegetation', Trees, 'F'],
  square: ['Plätze & Stege', Landmark, 'P'],
  erase: ['Radierer', Eraser, 'E'],
} satisfies Record<string, [string, IconNode, string]>
export type Tool = keyof typeof groups
export const subtools = {
  select: [],
  pan: [],
  island: [],
  terrain: ['raise', 'lower', 'level', 'soften', 'rough', 'terrace'],
  water: ['lake', 'river', 'riverEdit', 'coastIn', 'coastOut', 'shore'],
  road: ['road', 'tunnel', 'foot', 'bike'],
  rail: ['rail', 'stop', 'station'],
  building: ['house', 'tower', 'shop', 'parking', 'fuel', 'konbini'],
  people: [],
  forest: ['forest', 'tree'],
  square: ['plaza', 'pier', 'lamp', 'bench', 'signpost', 'rock'],
  erase: ['erase', 'clear'],
} as const
export type Mode = (typeof subtools)[Tool][number]
export const names: Record<Mode, [string, IconNode]> = {
  raise: ['Anheben', ArrowUpFromLine],
  lower: ['Absenken', ArrowDownToLine],
  level: ['Ebnen', AlignCenterVertical],
  soften: ['Glätten', Blend],
  rough: ['Aufrauen', ChartNoAxesCombined],
  terrace: ['Terrassen', ListFilter],
  riverEdit: ['Breite', MoveHorizontal],
  lake: ['See', Waves],
  coastIn: ['Abtragen', ArrowDownToLine],
  coastOut: ['Land', ArrowUpFromLine],
  shore: ['Abflachen', Waves],
  lamp: ['Laterne', LampFloor],
  bench: ['Bank', Armchair],
  signpost: ['Schild', Signpost],
  rock: ['Felsen', MountainSnow],
  river: ['Fluss', Spline],
  road: ['Straße', road],
  tunnel: ['Tunnel', Cylinder],
  foot: ['Gehweg', Footprints],
  bike: ['Radweg', Bike],
  parking: ['Parkplatz', SquareParking],
  fuel: ['Tankstelle', Fuel],
  konbini: ['Konbini', ShoppingBasket],
  rail: ['Gleise', TrainTrack],
  stop: ['Haltestelle', BusFront],
  station: ['Bahnhof', TrainFront],
  house: ['Haus', House],
  tower: ['Hochhaus', Building2],
  shop: ['Laden', Store],
  tree: ['Baum', TreePine],
  forest: ['Wald', Trees],
  plaza: ['Platz', Square],
  pier: ['Steg', Fence],
  erase: ['Einzeln', MousePointer2],
  clear: ['Fläche', SquareDashed],
}
export const dims = {
  region: 'de' as keyof typeof regions,
  traffic: 'right' as 'right' | 'left',
  line: 'dash' as 'dash' | 'double' | 'solid' | 'off',
  crosswalk: true,
  arrows: true,
  lamps: false,
  limit: 50,
  textures: {} as Profile['textures'],
  architecture: 'modern' as keyof typeof styles,
  roof: 'auto' as 'auto' | 'flat' | 'gable',
  windows: true,
  role: 'auto',
  radius: 48,
  power: 25,
  softness: 100,
  target: 12,
  fixed: false,
  stepHeight: 8,
  slopeLimit: 32,
  depth: 12,
  bank: 18,
  shore:'natural' as Route['shore'],
  beach:12,
  forwardLanes: 1,
  w: 16,
  d: 18,
  h: 14,
  rotate: 0,
  sides: 'off',
  smooth: true,
  align: true,
  railLeft: 'none' as Lane,
  railRight: 'none' as Lane,
  left: 'foot' as Lane,
  right: 'foot' as Lane,
  stairs: 'auto' as Stairs,
  grade: defaultGrade,
  lift: 3,
  base: 'auto' as Base,
  startHeight: 0,
  endHeight: 0,
  spacing: 24,
  parking: 'none' as ParkingSide,
  parkAngle: 45,
  lanes: 2,
  tracks: 1,
  branch: false,
}
export function icon(shape: IconNode, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape
    .map(
      ([tag, props]) =>
        `<${tag} ${Object.entries(props)
          .map(([k, v]) => `${k}="${v}"`)
          .join(' ')}/>`,
    )
    .join('')}</svg>`
}
const btn = (a: string, im: IconNode, label: string, cl = '', sz = 18) =>
  `<button class="ico ${cl}" data-a="${a}" aria-label="${label}" data-tip="${label}">${icon(im, sz)}</button>`
const textBtn = (a: string, im: IconNode, label: string, cl = '') =>
  `<button class="action ${cl}" data-a="${a}">${icon(im, 17)}<span>${label}</span></button>`
const div = '<i class="divider"></i>'
export const el = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
export const act = (a: string) => el(`[data-a="${a}"]`)
export function mount() {
  el('header').innerHTML = `<div class="brand"><img src="/mark.svg" alt="" width="31">Level Box</div>${div}
 <button data-a="project" class="project"><span id="project-name"></span>${icon(ChevronDown, 15)}</button>
 <span id="saved" data-tip="Lokal gespeichert">${icon(CheckCheck, 17)}</span>
 <div id="modes"><button data-a="2d">${icon(MapIcon, 17)}2D</button><button data-a="3d" class="current">${icon(Box, 17)}3D</button><button data-a="walk" data-tip="Begehen · Tab" aria-label="Begehen">${icon(PersonStanding, 18)}</button>
 <button data-a="look" data-tip="Ansicht & Tageszeit" aria-label="Ansicht & Tageszeit">${icon(Palette, 17)}<span id="look-name">Natur</span>${icon(ChevronDown, 14)}</button>
 <button data-a="time" data-tip="Sonnenstand & Tageslauf" aria-label="Tageszeit">${icon(Sun, 16)}<span id="clock">14:00</span></button></div>
 <div class="spacer"></div>
 <div id="history">${btn('undo', Undo2, 'Rückgängig · Strg Z')}${btn('redo', Redo2, 'Wiederholen · Strg Y')}</div>${div}
 ${textBtn('traffic', Play, 'Simulation', 'secondary')}
 <button class="action primary" data-a="export">${icon(Download, 17)}<span>Exportieren</span>${icon(ChevronDown, 15)}</button>`
  el('main').insertAdjacentHTML(
    'beforeend',
    `<div id="walk-help" class="surface">WASD · Umschauen mit Ziehen · Shift zum Laufen <button data-a="exitwalk">Zurück · Esc</button></div><div id="legend" class="surface"></div>`,
  )
  el('#tools').innerHTML = Object.entries(groups)
    .map(
      ([k, [name, g, key]], i) =>
        `${[2, 11].includes(i) ? div : ''}${btn('tool-' + k, g, name + ' · ' + key, '', 21)}`,
    )
    .join('')
  el('#viewbar').innerHTML =
    `${btn('grid', Grid3X3, 'Raster ein- oder ausblenden', 'on')}${btn('snap', Magnet, 'Einrasten am 10er-Raster und an Straßen')}${btn('xray', ScanLine, 'Tunnel · X-Ray (X)')}${div}
 ${btn('out', Minus, 'Verkleinern')}<button id="zoom" data-a="zoom" data-tip="Auf 100 % zoomen">100%</button>${btn('in', Plus, 'Vergrößern')}${div}${btn('fit', Maximize, 'Karte einpassen · 0')}`
  el('#compass').innerHTML =
    `<button data-a="north" data-tip="Nach Norden ausrichten" aria-label="Nach Norden ausrichten"><div id="dial">
 <svg viewBox="0 0 72 72" fill="none"><circle cx="36" cy="36" r="24" stroke="currentColor" opacity=".38" stroke-width="1"/>
 <circle cx="36" cy="36" r="21.5" stroke="currentColor" opacity=".7" stroke-width="3" stroke-dasharray="1 4.63"/>
 <path d="M36 17 43 40 36 36 29 40Z" fill="var(--green)"/><path d="M36 55 43 40 36 36 29 40Z" fill="#bec3c9"/>
 <text x="36" y="9" text-anchor="middle" fill="#fff" font-size="11" font-weight="650">N</text></svg></div></button><div id="scale"></div>`
  el('main').insertAdjacentHTML(
    'beforeend',
    `<div id="help">${btn('keys', Keyboard, 'Tastenkürzel', '', 20)}${btn('help', CircleHelp, 'Hilfe', '', 19)}</div>${btn('show', SlidersHorizontal, 'Werkzeugoptionen', 'surface')}`,
  )
}
export function trafficLabel(on: boolean) {
  act('traffic').innerHTML = icon(on ? Pause : Play, 16) + `<span>${on ? 'Pausieren' : 'Simulation'}</span>`
  act('traffic').classList.toggle('on', on)
}
export function header(m: string, undo: boolean, redo: boolean) {
  el('#project-name').textContent = m
  ;(act('undo') as HTMLButtonElement).disabled = !undo
  ;(act('redo') as HTMLButtonElement).disabled = !redo
}
export function range(
  label: string,
  key: string,
  value: number,
  min: number,
  max: number,
  unit = '%',
  im?: IconNode,
  scale = 1,
) {
  return `<label class="range"><span>${im ? icon(im, 16) : ''}${label}<output>${+(value * scale).toFixed(1)}${unit}</output></span>
 <input aria-label="${label}" data-k="${key}" data-unit="${unit}" data-scale="${scale}" type="range" min="${min}" max="${max}" value="${value}" style="--pct:${((value - min) / (max - min)) * 100}%"></label>`
}
const toggle = (label: string, key: string, on: boolean) =>
  `<label class="switch">${label}<input type="checkbox" data-k="${key}" ${on ? 'checked' : ''}><i></i></label>`
const choice = (label: string, key: string, value: string, values: Record<string, string>) =>
  `<label class="line">${label}<span class="select"><select data-k="${key}">${Object.entries(values)
    .map(([k, v]) => `<option value="${k}" ${k === value ? 'selected' : ''}>${v}</option>`)
    .join('')}</select>${icon(ChevronDown, 15)}</span></label>`
const pictures: Record<string, string> = {
  coast: '/coast.webp',
  valley: '/valley.webp',
  mountains: '/mountains.webp',
}
export function generator(s: Settings,m:Project) {
  const b=boundsOf(m)
  return `<div class="field-title">Landschaft</div>
 <div id="presets">${Object.entries(presets)
   .slice(0, 3)
   .map(
     ([k, label]) =>
       `<button data-a="land-${k}" class="preset ${s.land === k ? 'active' : ''}"><img src="${pictures[k]}" alt=""><b>${label}</b>${s.land === k ? icon(Check, 15) : ''}</button>`,
   )
   .join('')}</div>
 ${s.land === 'flat' ? '<small>Leere Ebene ausgewählt</small>' : ''}
 <div class="lines">${choice('Kartengröße', 'size', String(s.size), { '500': '500 × 500 m', '1000': '1 × 1 km', '2000': '2 × 2 km', '4000': '4 × 4 km' })}
 <div class="line"><label for="seed">Seed</label><div class="seed"><input type="number" aria-label="Seed" id="seed" data-k="seed" min="0" max="999999" value="${s.seed}">${btn('dice', Dices, 'Zufälliger Seed', '', 17)}</div></div></div>
 <div class="params">
 ${s.land === 'flat' ? '' : range('Geländehöhe', 'relief', s.relief, 0, 100, '%', Mountain)}
 ${range('Wasserstand', 'water', s.water, 0, 100, '%', Waves)}
 ${range('Walddichte', 'density', s.density, 0, 100, '%', Trees)}
 ${toggle('Straßen & Gebäude', 'town', s.town)}
 ${s.town ? fold('region', 'Region & Architektur', choice('Land', 'country', s.country ?? 'de', regions) + choice('Baustil', 'styleSet', s.styleSet ?? 'modern', styles)) : ''}
 </div>${textBtn('generate', RotateCw, 'Neu generieren', 'primary full')}${textBtn('quests', RouteIcon, 'Questlinien', 'secondary full')}
  <div class="lb-tiles"><div class="line"><strong>Karte erweitern</strong><small>${b.count*m.settings.size} × ${m.settings.size} m</small></div>
  <div class="lb-strip">${Array.from({length:b.count},(_,i)=>'<span class="'+(i===(m.tiles?.left??0)?'origin':'')+'">'+(i===(m.tiles?.left??0)?'Start':i+1)+'</span>').join('')}</div>
  ${b.count<5?'<div class="lb-pair"><button class="action secondary" data-a="tile-left">+ Links</button><button class="action secondary" data-a="tile-right">Rechts +</button></div>':'<small>Fünf Kacheln erreicht</small>'}
  <small>Jeweils ${m.settings.size} m ergänzen. Strg Z macht die Erweiterung rückgängig.</small></div>`
}
const layerIcons = {
  terrain: Mountain,
  water: Waves,
  road,
  paths: Footprints,
  rail: TrainTrack,
  buildings: Building2,
  forest: Trees,
}
export function panel(
  heading: string,
  im: IconNode,
  body: string,
  hidden: Set<Layer>,
  fold: boolean,
  expanded: boolean,
  back: boolean,
) {
  el('#inspector').innerHTML = `<section class="surface">
 <button class="title" data-a="collapse">${icon(im, 20)}<strong>${heading}</strong>${icon(fold ? ChevronDown : ChevronUp, 17)}</button>
 ${fold ? '' : `<div class="content">${body}${back ? textBtn('tool-select', Sparkles, 'Zum Generator', 'back full') : ''}</div>`}</section>
 <section class="surface"><button class="title" data-a="layers">${icon(Layers, 19)}<strong>Ebenen</strong>${icon(expanded ? ChevronUp : ChevronDown, 17)}</button>
 ${expanded ? `<div id="layers">${(Object.keys(layers) as Layer[]).map((k) => `<button class="line ${hidden.has(k) ? 'off' : ''}" data-a="layer-${k}">${icon(layerIcons[k], 16)}${layers[k]}${icon(hidden.has(k) ? EyeOff : Eye, 16)}</button>`).join('')}</div>` : ''}</section>`
}
export const generatorIcon = Sparkles
function sideOptions(v: { left?: Lane; right?: Lane }) {
  const quick = (k: Lane, label: string) =>
    `<button data-a="edges-${k}" class="${v.left === k && v.right === k ? 'picked' : ''}">${label}</button>`
  return `<div class="road-sides"><strong>Seitenwege</strong><div class="edge-buttons">${quick('none', 'Ohne')}${quick('foot', 'Gehwege')}${quick('both', 'Rad + Fuß')}</div>${choice('Links', 'left', v.left ?? 'none', lanes)}${choice('Rechts', 'right', v.right ?? 'none', lanes)}</div>`
}
function networkOptions(mode: 'road' | 'rail', v: Partial<Route>, creating = false) {
  const rail = mode === 'rail'
  const fold = (id: string, title: string, body: string) =>
    `<details data-fold="${id}"><summary>${title}${icon(ChevronDown, 15)}</summary><div>${body}</div></details>`
  const { count, forward } = lanePlan(v)
  const distribution = Object.fromEntries(
    Array.from({ length: count - 1 }, (_, i) => [i + 1, `${i + 1} hin · ${count - i - 1} zurück`]),
  )
  const lines = rail
    ? choice('Gleise', 'tracks', String(v.tracks ?? 1), {
        '1': 'Eingleisig',
        '2': 'Zweigleisig',
        '3': 'Dreigleisig',
        '4': 'Viergleisig',
      })
    : choice(
        'Fahrspuren',
        'lanes',
        String(count),
        Object.fromEntries(Array.from({ length: 8 }, (_, i) => [i + 1, i ? i + 1 + ' Spuren' : '1 Spur'])),
      ) +
      (count > 2
        ? choice('Aufteilung', 'forwardLanes', String(forward), distribution) +
          '<small>„Hin“ folgt der Zeichenrichtung.</small>'
        : '')
  const branch = creating
    ? toggle(rail ? 'Weiche ansetzen' : 'Ausfahrt ansetzen', 'branch', !!v.branch)
    : ''
  const support = fold(
    'base',
    'Höhe & Unterbau',
    choice('Bauart', 'base', v.base ?? 'auto', bases) +
      range('Starthöhe', 'startHeight', v.startHeight ?? 0, 0, 60, ' m') +
      range('Endhöhe', 'endHeight', v.endHeight ?? 0, 0, 60, ' m') +
      (v.base === 'bridge' || !v.base || v.base === 'auto'
        ? range('Pfeilerabstand', 'spacing', v.spacing ?? 24, 5, 80, ' m')
        : '') +
      '<small>Zusätzliche Höhe über dem Streckenverlauf. Unterschiedliche Werte erzeugen eine Rampe.</small>',
  )
  const parking = rail
    ? ''
    : fold(
        'parking',
        'Parkbuchten',
        choice('Straßenseite', 'parking', v.parking ?? 'none', parkingSides) +
          choice('Winkel', 'parkAngle', String(v.parkAngle ?? 45), {
            '30': '30°',
            '45': '45°',
            '60': '60°',
            '90': '90°',
          }),
      )
  const profile = rail
    ? ''
    : choice('Land', 'region', v.region ?? 'de', regions) +
      fold(
        'mark',
        'Verkehr & Markierungen',
        choice('Fahrseite', 'traffic', v.traffic ?? 'right', { right: 'Rechts', left: 'Links' }) +
          range('Tempo', 'limit', v.limit ?? 50, 10, 130, ' km/h') +
          choice('Mittellinie', 'line', v.line ?? 'dash', {
            dash: 'Gestrichelt',
            double: 'Doppelt',
            solid: 'Durchgehend',
            off: 'Keine',
          }) +
          toggle('Richtungspfeile', 'arrows', v.arrows ?? true) +
          toggle('Zebrastreifen', 'crosswalk', v.crosswalk ?? true) +
          toggle('Straßenlaternen', 'lamps', v.lamps ?? false),
      ) +
      fold(
        'materials',
        'Texturen & Profile',
        Object.entries(channels)
          .map(
            ([k, label]) =>
              `<div class="tex"><label>${label}<span>${v.textures?.[k as keyof typeof channels] ? 'Ersetzen' : 'Bild laden'}</span><input type="file" accept="image/png,image/jpeg,image/webp" data-texture="${k}"></label>${v.textures?.[k as keyof typeof channels] ? btn('untint-' + k, X, 'Entfernen') : ''}</div>`,
          )
          .join('') + textBtn('profiles', Save, 'Profile verwalten', 'secondary full'),
      )
  return profile + lines + branch + support + parking
}

function stairsOptions(v: { stairs?: Stairs; grade?: number; lift?: number }) {
  const mode = v.stairs ?? 'auto'
  return (
    choice('Stufen', 'stairs', mode, stairModes) +
    (mode === 'auto'
      ? range('Ab Steigung', 'grade', v.grade ?? defaultGrade, 5, 50)
      : mode === 'manual'
        ? range('Ende anheben', 'lift', v.lift ?? 0, 0, 20, ' m')
        : '')
  )
}

function profileChart(map: Project, r: Route) {
  const { profile, steps, length, maxGrade } = pathProfile(map, r)
  if (!length) return ''
  const low = profile.reduce((a, p) => Math.min(a, p.y), Infinity)
  const high = profile.reduce((a, p) => Math.max(a, p.y), -Infinity)
  const y = (v: number) => 46 - (40 * (v - low)) / Math.max(high - low, 1)
  const route = profile.map((p) =>
    [((p.length / profile.at(-1)!.length) * 230).toFixed(2), y(p.y).toFixed(2)].join(','),
  )
  const line = route.join(' ')
  const runs = profile.map((p, i) => (p.steps ? `M${route[i - 1]} L${route[i]}` : '')).join('')
  return `<div class="profile"><div>Höhenprofil <b>${+length.toFixed(1)} m</b></div>
 <svg viewBox="0 0 230 52" preserveAspectRatio="none" aria-hidden="true">
 <path d="M0 50 L${line} L230 50Z" fill="#b7f66a18"/>
 <polyline points="${line}" fill="none" stroke="var(--green)" stroke-width="2"/>
 <path d="${runs}" stroke="#ffb466" stroke-width="3" fill="none"/>
 </svg><div><span>Max. ${+maxGrade.toFixed(1)} %</span>${r.kind === 'foot' ? `<strong>${steps} Stufen</strong>` : ''}</div></div>`
}

function riverSettings(r: Partial<Route>, scale: number) {
  return (
    range('Tiefe', 'depth', r.depth ?? 12, 2, 34, ' m', undefined, scale) +
    range('Uferbreite', 'bank', r.bank ?? 18, 6, 64, ' m', undefined, scale) +
    choice('Uferprofil','shore',r.shore??'natural',{natural:'Natürlich',sand:'Sandstrand',meadow:'Wiese',rock:'Felsufer'}) +
    (r.shore==='sand'?range('Strandbreite','beach',r.beach??12,1,80,' m',undefined,scale):'')
  )
}
export function toolOptions(
  tool: Tool,
  mode: Mode,
  started: boolean,
  scale: number,
  map: Project,
  xray = false,
) {
  const spec = subtools[tool]
    .map(
      (k) =>
        `<button data-a="mode-${k}" class="${k === mode ? 'picked' : ''}">${icon(names[k][1], 20)}${names[k][0]}</button>`,
    )
    .join('')
  let content = `<div class="subtools ${tool}">${spec}</div>`
  const size = () => range('Pinselradius', 'radius', dims.radius, 12, 160, ' m', undefined, scale)
  const width = () => range('Breite', 'w', dims.w, 6, 56, ' m', undefined, scale)
  let hint = 'Klicke zum Platzieren. Mit R drehst du das Objekt.'
  if (mode === 'riverEdit') {
    const existing = map.routes.filter((r) => r.kind === 'river')
    content += existing
      .map((r, i) =>
        textBtn(
          'river-' + r.id,
          Spline,
          'Fluss ' + (i + 1) + ' · ' + r.knots!.length + ' Punkte',
          'secondary full',
        ),
      )
      .join('')
    const legacy = recoverRiver(map)
    if (legacy) content += textBtn('restore-stream', Spline, 'Generatorfluss übernehmen', 'secondary full')
    hint = legacy
      ? 'Der Verlauf aus einer älteren Karte lässt sich anhand des Seeds annähern. Dabei ändern sich Ufer und eventuell Bauplätze. Strg Z macht den Schritt rückgängig.'
      : existing.length
        ? 'Wähle einen Fluss hier oder auf der Karte. Ziehe die türkisen Griffe am Ufer nach außen oder innen.'
        : 'Zeichne zuerst mit „Fluss“ einen Verlauf. Ältere Höhenfelder enthalten keine Flusspunkte.'
  } else if (Object.hasOwn(brushes, mode) || mode === 'forest' || mode === 'clear') {
    content += size()
    if (mode === 'forest') content += range('Pflanzdichte', 'power', dims.power, 1, 100)
    if (Object.hasOwn(brushes, mode))
      content +=
        range('Stärke', 'power', dims.power, 1, 100) +
        range('Weicher Rand', 'softness', dims.softness, 0, 100)
    if (mode === 'level')
      content +=
        toggle('Feste Zielhöhe', 'fixed', dims.fixed) +
        (dims.fixed ? range('Zielhöhe', 'target', dims.target, -36, 390, ' m', undefined, scale) : '')
    if (mode === 'terrace')
      content += range('Stufenhöhe', 'stepHeight', dims.stepHeight, 2, 40, ' m', undefined, scale)
    hint =
      mode === 'coastIn'
        ? 'Ziehe am Ufer entlang, um eine Bucht zu formen.'
        : mode === 'coastOut'
          ? 'Male vom Ufer ins Wasser, um Land zu gewinnen.'
          : mode === 'shore'
            ? 'Ziehe über die Uferkante für einen flacheren Übergang.'
            : mode === 'level'
              ? dims.fixed
                ? 'Mit jedem Strich nähert sich das Gelände der Zielhöhe.'
                : 'Der erste Pinselpunkt bestimmt die Zielhöhe. Die Stärke regelt, wie weit sich das Gelände pro Strich annähert.'
              : mode === 'clear'
                ? 'Ziehe über die Karte, um Gebäude und Bäume zu entfernen.'
                : mode === 'lake'
                  ? 'Male die Wasserfläche mit gedrückter Maustaste ins Gelände.'
                  : 'Klicke oder ziehe den Pinsel über die Karte.'
    if (mode === 'soften') hint = 'Gleiche scharfe Kanten und kleine Höhenunterschiede aus.'
    if (mode === 'rough') hint = 'Male unregelmäßige Bodenwellen. Mehrere Striche verstärken das Relief.'
    if (mode === 'terrace')
      hint = 'Forme ebene Stufen am Hang. Die Stufenhöhe wird ab dem Wasserspiegel gemessen.'
  } else if (mode === 'tunnel') {
    content +=
      width() +
      toggle('X-Ray · X', 'xray', xray) +
      `<div class="portal-steps"><span class="${started ? '' : 'active'}"><b>A</b> Eingang</span><i></i><span class="${started ? 'active' : ''}"><b>B</b> Ausgang</span></div><div id="tunnel-profile"></div>`
    hint = started
      ? 'Klicke für das zweite Portal auf die andere Bergseite. In 2D kannst du beide Seiten sehen.'
      : 'Setze zwei Portale an den Bergfüßen. Die Tunnelhöhe ergibt sich aus der geraden Verbindung von A nach B.'
    if (started) content += textBtn('cancel', X, 'Abbrechen', 'secondary full')
  } else if (['river', 'rail', 'road', 'pier', 'foot', 'bike'].includes(mode)) {
    content +=
      (mode === 'river'
        ? range('Breite', 'w', dims.w, minWidth, maxWidth, ' m', undefined, scale) +
          riverSettings(dims, scale)
        : mode === 'foot' || mode === 'bike'
          ? range('Breite', 'w', dims.w, 1, 16, ' m', undefined, scale)
          : width()) + toggle('Kurven glätten', 'smooth', dims.smooth)
    if (mode === 'road' || mode === 'rail') content += networkOptions(mode, dims, true)
    if (mode === 'rail') content += sideOptions({ left: dims.railLeft, right: dims.railRight })
    if (mode === 'foot') content += stairsOptions(dims)
    if (mode === 'road')
      content +=
        sideOptions(dims) +
        choice('Bebauung', 'sides', dims.sides, {
          off: 'Keine',
          house: 'Häuser',
          shop: 'Läden',
          mixed: 'Gemischt',
        }) +
        choice('Baustil', 'architecture', dims.architecture, styles)
    hint = 'Klicke für einzelne Punkte oder ziehe eine Linie. Mit Doppelklick oder Enter abschließen.'
    if (mode === 'foot' || mode === 'bike') hint = 'Punkte setzen und Enter drücken oder einen Weg ziehen.'
    if (mode === 'foot' && dims.stairs === 'manual') hint += ' Die Zusatzhöhe steigt in Zeichenrichtung an.'
    if (mode === 'road')
      hint = 'Links und rechts gelten in Zeichenrichtung. Ziehen oder Punkte setzen und Enter drücken.'
    if ((mode === 'road' || mode === 'rail') && dims.branch)
      hint = 'Nahe der vorhandenen Strecke starten und den Abzweig zeichnen. Der erste Punkt rastet ein.'
    if (mode === 'river')
      hint =
        'Setze Punkte und drücke Enter oder ziehe eine Linie. Danach kannst du die Breite an jedem Punkt direkt am Ufer ziehen.'
    if (started)
      content +=
        textBtn('finish', Check, 'Linie abschließen', 'primary full') +
        textBtn('cancel', X, 'Abbrechen', 'secondary full')
  } else if (mode === 'erase')
    hint = 'Klicke auf ein Objekt oder einen Streckenabschnitt, um ihn zu löschen.'
  else {
    content += dimensions(dims, mode as Item['kind'], scale)
    if (tool === 'building') content += architecture(undefined, undefined, mode)
    if (['parking', 'fuel', 'konbini', 'station', 'stop'].includes(mode)) {
      content += toggle(
        mode === 'station'
          ? 'An Gleis ausrichten'
          : mode === 'stop'
            ? 'An Strecke ausrichten'
            : 'An Straße ausrichten',
        'align',
        dims.align,
      )
      if (dims.align)
        hint = ['station', 'stop'].includes(mode)
          ? 'Zum Platzieren neben die Strecke klicken. Der Bahnsteig folgt beim Setzen ihrer Höhe.'
          : 'In Straßennähe zeigt die Einfahrt zur Fahrbahn. Klicke zum Platzieren.'
    }
  }
  if (tool === 'forest') {
    content += range('Max. Hangneigung', 'slopeLimit', map.settings.maxSlope ?? 32, 5, 50, '°')
    hint =
      'Gilt für alle Bäume auf der Karte. Bei niedrigerem Wert werden zu steil stehende Bäume entfernt. Strg Z macht das rückgängig.'
  }
  if (tool === 'water' || tool === 'terrain')
    content += textBtn('island-open', TreePalm, 'Insel erstellen', 'secondary full')
  return content + `<p class="hint">${hint}</p>`
}
function dimensions(
  d: { w: number; d: number; h: number; rotate: number },
  k: Item['kind'],
  scale: number,
) {
  if (['lamp', 'signpost', 'rock', 'bench'].includes(k))
    return (
      range('Höhe', 'h', d.h, 1, 18, ' m', undefined, scale) +
      range('Drehung', 'rotate', d.rotate, 0, 360, '°')
    )
  const service = ['parking', 'fuel', 'konbini'].includes(k)
  let body = range('Breite', 'w', d.w, service ? 18 : 5, 80, ' m', undefined, scale)
  if (k !== 'tree') body += range('Tiefe', 'd', d.d, service ? 14 : 5, 80, ' m', undefined, scale)
  if (k !== 'plaza' && k !== 'parking')
    body += range('Höhe', 'h', d.h, service ? 6 : 4, service ? 20 : 126, ' m', undefined, scale)
  if (k !== 'tree') body += range('Drehung', 'rotate', d.rotate, 0, 360, '°')
  return body
}
export function editLine(r:Route,scale:number,side:string,magnet:boolean){
 const len=r.points.slice(1).reduce((d,v,i)=>d+Math.hypot(v.x-r.points[i].x,v.z-r.points[i].z),0)
 const snaps=['road','foot','bike','rail'].includes(r.kind)
 return '<div class="lb-line"><div class="line"><strong>Verlauf</strong><small>'+ (len*scale).toFixed(1)+' m</small></div>'+
  (side?'<button class="action primary full" data-a="extend-done">Verlängern beenden</button><small>Nächsten Punkt auf der Karte setzen. Enter zum Abschließen.</small>':
  '<div class="lb-pair"><button class="action secondary" data-a="extend-first">+ Am Anfang</button><button class="action secondary" data-a="extend-last">Am Ende +</button></div>')+
  (snaps?snapOptions(magnet):'')+'</div>'
}
export function snapOptions(on:boolean){
 return '<button class="action secondary full lb-magnet '+(on?'enabled':'')+'" aria-pressed="'+on+'" data-a="magnet">'+icon(Magnet,15)+' Straßenfang '+(on?'an':'aus')+'</button>'
}
export function selection(o: Entity, map: Project, active = 0, entrance?: Entrance, xray = false) {
  const scale = map.settings.size / 1000
  if (o.kind === 'tunnel')
    return (
      range('Breite', 'w', o.w, 6, 56, ' m', undefined, scale) +
      toggle('X-Ray · X', 'xray', xray) +
      `<div id="tunnel-profile">${tunnelProfile(map, o)}</div><p class="hint">Ziehe A oder B, um das Portal zu versetzen. Mit X siehst du alle Tunnel durch das Gelände.</p>` +
      `<div class="portal-walk">${textBtn('walk-a', Footprints, 'Ab A gehen', 'secondary')}${textBtn('walk-b', Footprints, 'Ab B gehen', 'secondary')}</div>` +
      textBtn('new-tunnel', Plus, 'Weiterer Tunnel', 'secondary full') +
      textBtn('delete', Trash2, 'Löschen', 'danger full')
    )
  if (o.kind === 'river') {
    const k = o.knots!,
      i = Math.min(active, k.length - 1)
    return (
      `<div class="river-head">${icon(MoveHorizontal, 17)} Flussbreite <b>Punkt ${i + 1} / ${k.length}</b></div>` +
      range('Breite am Punkt', 'nodeWidth', k[i].width ?? o.w, minWidth, maxWidth, ' m', undefined, scale) +
      textBtn('equal-width', MoveHorizontal, 'Auf alle Punkte anwenden', 'secondary full') +
      riverSettings(o, scale) +
      toggle('Kurven glätten', 'smooth', o.smooth !== false) +
      '<p class="hint">Ziehe die türkisen Griffe für die Breite. Weiße Punkte verschieben den Fluss, blaue Griffe formen die Kurve. Mit + fügst du Punkte ein.</p>' +
      (k.length > 2 ? textBtn('simplify-stream', Spline, 'Punkte reduzieren', 'secondary full') : '') +
      textBtn('remove-knot', Minus, 'Aktiven Punkt entfernen', 'secondary full') +
      textBtn('straighten', Spline, 'Tangenten zurücksetzen', 'secondary full') +
      textBtn('delete', Trash2, 'Löschen', 'danger full')
    )
  }
  const path = o.kind === 'foot' || o.kind === 'bike'
  const body =
    'points' in o
      ? (path ? choice('Wegtyp', 'kind', o.kind, { foot: 'Gehweg', bike: 'Radweg' }) : '') +
        range('Breite', 'w', o.w, path ? 1 : 6, path ? 16 : 56, ' m', undefined, scale) +
        (o.kind === 'road' || o.kind === 'rail' ? networkOptions(o.kind, o) : '') +
        (o.kind === 'road' || o.kind === 'rail'
          ? sideOptions(o)
          : o.kind === 'foot'
            ? stairsOptions(o)
            : '') +
        (path ? profileChart(map, o) : '') +
        (o.kind === 'road' && map.objects.some((item) => item.source === o.id)
          ? choice('Baustil', 'architecture', o.architecture ?? 'modern', styles)
          : '')
      : dimensions(
          { ...o, rotate: ((Math.round((o.angle * 180) / Math.PI) % 360) + 360) % 360 },
          o.kind,
          scale,
        )
  return (
    (o.kind === 'road'
      ? `<div class="road-add"><strong>An Straße platzieren</strong><div class="edge-buttons">${[
          ['exit', Spline, 'Ausfahrt'],
          ['konbini', Store, 'Konbini'],
          ['fuel', Fuel, 'Tankstelle'],
          ['parking', SquareParking, 'Parken'],
        ]
          .map(
            ([key, im, label]) =>
              `<button data-a="dock-${key}">${icon(im as IconNode, 18)}${label}</button>`,
          )
          .join('')}</div></div>`
      : '') +
    (entrance && 'x' in o ? entranceOptions(o, entrance, map) : '') +
    body +
    ('points' in o
      ? `<p class="hint">Weiße Punkte verschieben · + fügt einen Punkt ein. Ziehe die blauen Griffe, um die Kurve zu formen.</p>` +
        textBtn('remove-knot', Minus, 'Aktiven Punkt entfernen', 'secondary full') +
        textBtn('straighten', Spline, 'Tangenten zurücksetzen', 'secondary full')
      : !('points' in o) &&
          ['house', 'tower', 'shop', 'konbini', 'fuel', 'parking', 'station', 'stop', 'plaza'].includes(
            o.kind,
          )
        ? architecture(o, map)
        : '<p class="hint">Ziehe das Objekt zum Verschieben.</p>') +
    textBtn('delete', Trash2, 'Löschen', 'danger full')
  )
}
export const projectMenu = () =>
  [
    textBtn('rename', Pencil, 'Umbenennen'),
    textBtn('new', MapPlus, 'Leere Karte'),
    textBtn('open', FolderOpen, 'Projekt öffnen…'),
    textBtn('save', Save, 'Projekt speichern'),
    textBtn('quests', RouteIcon, 'Questlinien'),
    div,
    textBtn('help', CircleHelp, 'Hilfe & Bedienung'),
  ].join('')
export const exportMenu = () =>
  `<div class="menuhead">Karte exportieren</div>${[
    ['ue', Boxes, 'Unreal Engine', 'Level Box · PCG & Blueprints'],
    ['glb', FileBox, '3D-Modell', 'GLB · sichtbare Ebenen und Lichter'],
    ['r16', Mountain, 'Höhenkarte', 'R16 · Unreal Landscape'],
    ['save', FileJson2, 'Projektdatei', 'JSON · editierbare Karte'],
    ['png', Image, 'Ansicht als Bild', 'PNG · ohne Oberfläche'],
  ]
    .map(
      ([a, g, t, b]) =>
        `<button data-a="${a}">${icon(g as IconNode, 20)}<span>${t}<small>${b}</small></span>${icon(ChevronRight, 15)}</button>`,
    )
    .join('')}`
export function dialog(body: string, title: string) {
  const box = el<HTMLDialogElement>('dialog')
  box.innerHTML = `<div class="title"><strong>${title}</strong>${btn('close', X, 'Schließen')}</div><div class="content">${body}</div>`
  box.showModal()
}
export function help(keys: boolean) {
  const list = keys
    ? [
        ['Ego-Perspektive', 'Tab · Esc'],
        ['Auswahl / Verschieben', 'V / H'],
        ['Gelände / Wasser', 'G / W'],
        ['Inselgenerator / Tunnel-X-Ray', 'I / X'],
        ['Straßen & Wege / Bahn', 'S / B'],
        ['Gebäude / Wald', 'D / F'],
        ['Charaktere / Referenz', 'N'],
        ['Plätze / Radierer', 'P / E'],
        ['Drehen / Entfernen', 'R / Entf'],
        ['Linie abschließen', 'Enter'],
        ['Abbrechen', 'Esc'],
        ['Einpassen', '0'],
        ['Rückgängig / Wiederholen', 'Strg Z / Y'],
        ['Projekt speichern', 'Strg S'],
      ]
    : [
        ['Kamera drehen', 'Rechts ziehen'],
        ['Kamera verschieben', 'Im freien Raster ziehen'],
        ['Auf der Karte verschieben', 'Leertaste + Ziehen'],
        ['Flussbreite ändern', 'W → Breite'],
        ['Zoomen', 'Mausrad oder zwei Finger'],
        ['Auswählen', 'Objekt anklicken'],
        ['Strecken bauen', 'Punkte setzen, dann Enter'],
        ['Tunnel durch einen Berg', 'S → Tunnel → A und B setzen'],
        ['Insel anlegen', 'I → Fläche ziehen → Übernehmen'],
      ]
  dialog(
    `${keys ? '' : '<p>Starte mit dem Generator oder wähle im Kartenmenü „Leere Karte“. Der Generator ersetzt die Karte. Du kannst den Schritt rückgängig machen.</p>'}
 ${list.map(([a, b]) => `<div class="line">${a}<kbd>${b}</kbd></div>`).join('')}
 ${keys ? '' : '<p>Die Simulation zeigt Fahrzeuge auf den Straßen. GLB enthält die sichtbaren Ebenen als statische Geometrie. Speichere das Projekt als JSON, um es später weiterzubearbeiten.</p>' + textBtn('keys', Keyboard, 'Tastenkürzel', 'secondary full')}`,
    keys ? 'Tastenkürzel' : 'Level Box verwenden',
  )
}
export function esc(s: string) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}
function fold(k: string, title: string, html: string) {
  return `<details data-fold="${k}"><summary>${title}${icon(ChevronDown, 15)}</summary><div>${html}</div></details>`
}
function entranceOptions(o: Item, e: Entrance, m: Project) {
  const label = e.route?.kind === 'road' ? 'Bürgersteig' : e.route?.kind === 'pier' ? 'Steg' : 'Gehweg'
  const status = e.link
    ? label + ' · ' + +((e.length * m.settings.size) / 1000).toFixed(1) + ' m'
    : 'Gehweg fehlt'
  return (
    `<div class="trip-info ${e.link ? '' : 'blocked'}">${icon(House, 16)}${status}${btn('entry-focus', ScanEye, 'Eingang ansehen')}</div>` +
    fold(
      'door',
      'Eingang & Zugang',
      choice('Fassade', 'face', o.face ?? 'auto', {
        ...faces,
        auto: 'Auto · ' + faces[e.face ?? 'front'],
      }) +
        range('Tür versetzen', 'doorOffset', e.offset, -75, 75, ' %') +
        (o.doorOffset !== undefined
          ? textBtn('entry-auto', RotateCw, 'Türposition automatisch', 'secondary full')
          : '') +
        textBtn('entry-foot', Footprints, 'Gehweg ab Eingang', 'secondary full') +
        (!e.link
          ? '<small>Wähle die passende Fassade oder zeichne einen Weg bis zum nächsten Gehweg.</small>'
          : ''),
    )
  )
}
function architecture(o?: Item, m?: Project, mode?: Mode) {
  const v = o ?? dims
  const quests = m?.quests?.filter((q) => q.steps.includes(o!.id!)) ?? []
  return (
    (['house', 'tower', 'shop'].includes(o?.kind ?? mode ?? '')
      ? choice('Baustil', 'architecture', v.architecture ?? 'modern', styles) +
        choice('Dach', 'roof', v.roof ?? 'auto', { auto: 'Automatisch', flat: 'Flach', gable: 'Giebel' }) +
        toggle('Fassadendetails', 'windows', v.windows !== false)
      : '') +
    (o
      ? `<input class="entry" data-k="label" placeholder="Gebäudename" maxlength="60" value="${esc(o.label ?? '')}">`
      : '') +
    choice('Nutzung', 'role', v.role ?? 'auto', o ? roles : { auto: 'Automatisch', ...roles }) +
    (o
      ? `<small>ID · ${esc(o.id ?? '')}</small>` +
        (quests.length ? `<small>${quests.map((q) => esc(q.name)).join(' · ')}</small>` : '') +
        textBtn('quests', RouteIcon, 'Questlinien', 'secondary full')
      : '')
  )
}
export const looks = { land: 'Natur', white: 'Whitebox', contour: 'Topografie', heat: 'Verkehr' }
export const timecode = (h: number) =>
  String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor(h * 60) % 60).padStart(2, '0')
export function lookPanel(view: { look: keyof typeof looks; hour: number; cycle: boolean }) {
  return `<div class="menuhead">Darstellung</div><div class="look-grid">${Object.entries(looks)
    .map(
      ([k, label]) =>
        `<button data-a="look-${k}" class="${k === view.look ? 'selected' : ''}"><i class="swatch ${k}"></i>${label}</button>`,
    )
    .join('')}</div>
 <div class="daylight">${range('Tageszeit', 'day', Math.floor(view.hour * 60), 0, 1439, '', Sun)}
 <div class="times">${[6, 12, 18, 23].map((h) => `<button data-a="hour-${h}">${timecode(h)}</button>`).join('')}</div>
 ${toggle('Tageslauf · 60 Sekunden', 'cycle', view.cycle)}</div>`
}
export function questWindow(m:Project,selected:Entity|null,active=0) {
  const all=m.quests??[], q=all[active]
  const buildings=m.objects.filter(o=>o.role&&o.id)
  const name=(o:Item)=>o.label||names[o.kind][0]+' · '+o.id!.slice(-5)
  const items = buildings.map(o=>'<option value="'+o.id+'" '+(o===selected?'selected':'')+'>'+esc(name(o))+' · '+roles[o.role!]+'</option>').join('')
  const destinations=q?.steps.map(id=>buildings.find(b=>b.id===id))??[]
  const missing=destinations.filter(o=>!o).length
  let length=0
  destinations.forEach((v,j)=>{const a=destinations[j-1];if(a&&v)length+=Math.hypot(v.x-a.x,v.z-a.z)*m.settings.size/1000})
  const card=q?`
    <div class="lb-qhead">
      <input class="entry" data-qfield="name" aria-label="Titel" maxlength="60" value="${esc(q.name)}">
      ${btn('copyq',Plus,'Questlinie duplizieren')}${btn('dropq-'+active,Trash2,'Questlinie löschen')}
    </div>
    <textarea data-qfield="description" rows="2" maxlength="500" placeholder="Auftrag und Hintergrund" aria-label="Beschreibung">${esc(q.description??'')}</textarea>
    <div class="line"><small>${q.steps.length} Stationen · ${Math.round(length)} m Luftlinie</small>
    ${textBtn('mapq',RouteIcon,'Karte','secondary')}</div>
    ${missing?'<div class="lb-missing">'+missing+' Ziele fehlen. Einen Ort suchen und am betroffenen Schritt ersetzen.</div>':''}
    <div class="lb-stops">${destinations.map((o,j)=>`<div class="lb-stop">
      <div class="lb-qhead">
        <b>${j+1}</b>
        <button class="focus" ${o?'data-a="goto-'+o.id+'"':'disabled'}>${o?esc(name(o)):'Ort fehlt'}</button>
        ${btn('setq-'+active+'-'+j,RotateCw,'Durch das gewählte Ziel ersetzen')}
        ${j?btn('upq-'+active+'-'+j,ChevronUp,'Nach oben'):''}
        ${j<q.steps.length-1?btn('downq-'+active+'-'+j,ChevronDown,'Nach unten'):''}
        ${btn('rmq-'+active+'-'+j,X,'Entfernen')}
      </div>
      <input class="entry" data-qfield="note" data-index="${j}" value="${esc(q.notes?.[j]??'')}" maxlength="200" placeholder="Was soll hier passieren?" aria-label="Ziel ${j+1}">
    </div>`).join('')||'<p>Ergänze das erste Ziel per Suche oder direkt auf der Karte.</p>'}</div>
    <div class="lb-add">
      <input id="quest-search" class="entry" type="search" placeholder="Ort, Rolle oder ID suchen" aria-label="Ort suchen">
      <div class="lb-qhead"><select aria-label="Zielort" id="target-${active}">${items}</select>
      ${btn('addq-'+active,Plus,'Ausgewählten Ort hinzufügen')}</div>
      ${textBtn('pickq',MousePointer2,'Ort auf Karte wählen','secondary full')}
    </div>`:'<div class="lb-empty">'+icon(RouteIcon,32)+'<h3>Erste Questlinie anlegen</h3><p>Benenne den Auftrag. Wähle anschließend Orte auf der Karte und gib jeder Station ein Ziel.</p></div>'
  dialog(`<div class="lb-quests"><aside>
    <div class="lb-qhead"><input class="entry" id="quest-name" maxlength="60" placeholder="Neue Questlinie">${btn('newq',Plus,'Anlegen')}</div>
    ${all.map((v,i)=>'<button class="lb-tab '+(i===active?'on':'')+'" data-a="editq-'+i+'"><span>'+esc(v.name)+'</span><b>'+v.steps.length+'</b></button>').join('')}
  </aside><section>${card}</section></div>`,'Questlinien')
  const search=document.querySelector<HTMLInputElement>('#quest-search')
  if(search)search.oninput=()=>{
    const select=el<HTMLSelectElement>('#target-'+active)
    const str=search.value.toLowerCase().trim()
    select.innerHTML=items
    for(const o of Array.from(select.options))if(!(o.text+' '+o.value).toLowerCase().includes(str))o.remove()
    select.selectedIndex=select.options.length?0:-1
  }
  const add=el<HTMLInputElement>('#quest-name')
  add.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();act('newq').click()}}
  if(!q)add.focus()
}
export function connections(junctions: import('./network').Junction[], r: Route) {
  const types = {
    junction: 'Kreuzung',
    fork: 'Gabelung',
    exit: 'Ausfahrt',
    switch: 'Weiche',
    railcross: 'Gleiskreuzung',
    crossing: 'Bahnübergang',
  }
  const mine = junctions.filter((j) => j.links.some((l) => l.route === r))
  const counts = new Map<string, number>()
  for (const j of mine) counts.set(types[j.kind], (counts.get(types[j.kind]) ?? 0) + 1)
  return `<small class="connections">${mine.length ? [...counts].map(([k, n]) => n + ' × ' + k).join(' · ') : 'Keine Anschlüsse'}<br>ID · ${esc(r.id ?? '')}</small>`
}
export function peoplePanel(m: Project, c: Crowd, pick: string, running: boolean) {
  const list = m.people ?? [],
    n = list.find((p) => p.id === c.selected)
  const ref = c.mode === 'reference',
    r = m.reference
  const head = `<div class="subtools citizen-tabs">
  <button data-a="npc-list" class="${ref ? '' : 'picked'}">${icon(UsersRound)} NPCs · ${list.length}</button>
  <button data-a="npc-ref" class="${ref ? 'picked' : ''}">${icon(PersonStanding)} Referenz</button></div>`
  if (ref)
    return (
      head +
      `<div class="crew">
  <div class="human-sample">${icon(PersonStanding, 46)}<div><b>${c.asset ? esc(c.asset) : 'Maßstabsfigur'}</b><small>${r ? r.cm + ' cm · auf der Karte' : '175 cm · bereit'}</small></div></div>
  <p class="hint">Klicke auf eine freie Stelle, um die Figur ${r ? 'zu versetzen' : 'zu platzieren'}.</p>
  ${r ? range('Körpergröße', 'refcm', r.cm, 120, 225, ' cm') + range('Drehung', 'refyaw', r.yaw, 0, 360, '°') + textBtn('npc-focus', ScanEye, 'Nahansicht', 'secondary full') : ''}
  <label class="action secondary full asset-load">${icon(Upload, 16)} Eigenes GLB laden<input type="file" id="reference-file" accept=".glb"></label>
  <small>Lokales 3D-Modell für diese Sitzung. In Unreal kannst du deinen MetaHuman im Character-Blueprint einsetzen.</small>
  ${c.asset ? textBtn('npc-reset', RotateCw, 'Standardfigur', 'secondary full') : ''}
  ${r ? textBtn('npc-unref', Trash2, 'Figur entfernen', 'danger full') : ''}</div>`
    )
  const addWalks =
    !m.routes.some(
      (r) => r.kind === 'foot' || [r.left, r.right].some((v) => v === 'foot' || v === 'both'),
    ) && m.routes.some((r) => r.kind === 'road')
  const buttons = `${addWalks ? textBtn('npc-sidewalks', Footprints, 'Gehwege ergänzen', 'secondary full') : ''}<div class="crew-actions">${textBtn('npc-add', UserRoundPlus, 'NPC anlegen', 'primary') + textBtn('npc-batch', UsersRound, '+5', 'secondary')}</div>`
  if (!n)
    return (
      head +
      `<div class="crew">${buttons}<div class="human-sample">${icon(House, 32)}<div><b>${m.objects.filter(dwelling).length} Wohngebäude</b><small>Zuhause & Tagesziel</small></div></div><p class="hint">Klicke ein Wohnhaus auf der Karte an, um dort einen NPC einziehen zu lassen. „+5“ verteilt bis zu fünf Personen auf freie Häuser.</p></div>`
    )
  const trip = c.trip(n)
  const label = (o: Item) => esc(o.label || names[o.kind][0] + ' · ' + o.id!.slice(-4))
  const place = (k: 'home' | 'goal', name: string, filter: (o: Item) => boolean) =>
    `<div class="crew-place"><label>${name}<select data-person="${k}"><option value="">Nicht zugewiesen</option>${m.objects
      .filter(filter)
      .map((o) => `<option value="${o.id}" ${o.id === n[k] ? 'selected' : ''}>${label(o)}</option>`)
      .join(
        '',
      )}</select></label>${btn('npc-' + k, LocateFixed, 'Auf Karte wählen', pick === k ? 'primary' : 'secondary')}</div>`
  const time = (k: 'start' | 'end') =>
    `<select aria-label="${k === 'start' ? 'Aufbruch' : 'Rückkehr'}" data-person="${k}">${Array.from({ length: 24 }, (_, i) => `<option value="${i}" ${i === n[k] ? 'selected' : ''}>${String(i).padStart(2, '0')}:00</option>`).join('')}</select>`
  return (
    head +
    `<div class="crew">${buttons}
  <div class="crew-row">${icon(UserRound, 18)}<select aria-label="Person" data-person="id">${list.map((p) => `<option value="${p.id}" ${p === n ? 'selected' : ''}>${esc(p.name)} · ${jobs[p.role as keyof typeof jobs]}</option>`).join('')}</select>${btn('npc-focus', ScanEye, 'Nahansicht', 'secondary')}</div>
  <input class="entry" data-person="name" aria-label="Name" value="${esc(n.name)}" maxlength="40">
  ${place('home', 'Zuhause', dwelling)}
  ${place('goal', 'Tagesziel', (o) => destination(o) && o.id !== n.home)}
  ${pick ? `<button class="hint" data-a="npc-cancel">${pick === 'home' ? 'Wohnhaus' : 'Ziel'} auf der Karte anklicken · Abbrechen</button>` : ''}
  <div class="trip-info ${trip.issue ? 'blocked' : ''}">${icon(Navigation, 15)} ${trip.issue || Math.round((trip.length * m.settings.size) / 1000) + ' m · ' + Math.ceil((trip.length * m.settings.size) / 10 / n.speed) + ' s zu Fuß'}${trip.path.length ? btn('npc-route', MapIcon, 'Route einpassen') : ''}</div>
  ${trip.issue && n.home ? textBtn('npc-door', House, 'Zugang prüfen', 'secondary full') : ''}
  <div class="crew-row"><span>Unterwegs</span>${time('start')}–${time('end')}</div>
  <div class="crew-row">${textBtn('npc-run', running ? Pause : Play, running ? 'Pausieren' : 'Simulation', 'secondary')}<select data-person="mult" aria-label="NPC-Tempo">${[1, 5, 20].map((v) => `<option value="${v}" ${v === c.speed ? 'selected' : ''}>${v}×</option>`).join('')}</select></div>
  <details data-fold="person"><summary>Profil & Engine ${icon(ChevronDown, 15)}</summary>
  <div class="crew">
  ${toggle('NPC aktiv', 'npcEnabled', n.enabled)}
  ${choice('Rolle', 'npcRole', n.role, jobs)}
  ${range('Körpergröße', 'npcHeight', n.cm, 120, 225, ' cm')}
  ${range('Gehtempo', 'npcSpeed', n.speed, 50, 350, ' cm/s')}
  <label>Blueprint-Schlüssel<input class="entry" data-person="avatar" value="${esc(n.avatar)}" maxlength="48"></label>
  <small>Ordne diesen Schlüssel in Unreal unter Character Classes einem Character-Blueprint zu. Gleiche Uhrzeiten bedeuten „zu Hause bleiben“.</small></div></details>
  ${textBtn('npc-remove', Trash2, 'NPC löschen', 'danger full')}</div>`
  )
}

export function tunnelProfile(map: Project, r: Route) {
  if (r.points.length < 2) return ''
  const issue = tunnelIssue(map, r)
  if (issue) return `<p class="bore-warning">${issue}</p>`
  const t = roadProfile(map, r),
    a = t[0],
    b = t.at(-1)!,
    scale = map.settings.size / 1000
  const cover = Math.max(...t.map((p) => p.ground - p.y - r.w * 0.65))
  const low = Math.min(...t.map((p) => p.ground), a.y, b.y)
  const high = Math.max(...t.map((p) => p.ground), a.y, b.y) + r.w * 0.65
  const y = (h: number) => +(70 - (56 * (h - low)) / Math.max(24, high - low)).toFixed(2)
  const profile = t.map((p) => `${(14 + (p.length / b.length) * 212).toFixed(2)},${y(p.ground)}`).join(' ')
  const length = Math.hypot(b.length, b.y - a.y)
  const fmt = (n: number) => n.toLocaleString('de-DE', { maximumFractionDigits: 1 })
  return `<div class="section-view"><div><strong>Längsschnitt</strong><span>${Math.round(length * scale)} m</span></div>
  <svg viewBox="0 0 240 86" role="img" aria-label="Gelände und Tunnel von A nach B">
    <path d="M14 18H226M14 40H226M14 62H226" stroke="#323d45" stroke-dasharray="2 3"/>
    <polygon points="14,82 ${profile} 226,82" fill="#627c63" opacity=".57"/>
    <polyline points="${profile}" stroke="#c1df9b" fill="none" stroke-width="1.5"/>
    <path d="M14 ${y(a.y)} L226 ${y(b.y)}" stroke="#0f2a34" stroke-width="6"/>
    <path d="M14 ${y(a.y)} L226 ${y(b.y)}" stroke="#66edff" stroke-width="2.5"/>
    ${[a, b].map((p, i) => `<circle cx="${i ? 226 : 14}" cy="${y(p.y)}" r="4" fill="#66edff" stroke="#123541"/><text x="${i ? 226 : 14}" y="${y(p.y) - 9}" text-anchor="middle" fill="#ecffff" font-size="11" font-weight="600">${i ? 'B' : 'A'}</text>`).join('')}
  </svg>
  <div>Steigung <span>${fmt(((b.y - a.y) / b.length) * 100)} %</span></div>
  <div>Max. Überdeckung <span>${fmt(Math.max(0, cover * scale))} m</span></div>
  ${cover <= 0 ? '<p class="bore-warning">Die Röhre liegt frei. Setze die Portale tiefer am Hang.</p>' : ''}</div>`
}

export function islandPanel(
  opts: Omit<IslandRecipe, 'outline'>,
  shape: IslandShape,
  count: number,
  preview: IslandPreview | undefined,
  restore: boolean,
  scale: number,
) {
  const buttons: [IslandShape, IconNode, string][] = [
    ['free', Lasso, 'Freihand'],
    ['ellipse', CircleDashed, 'Ellipse'],
    ['rectangle', SquareDashed, 'Rechteck'],
  ]
  const hint =
    shape === 'free'
      ? 'Zeichne eine Fläche oder setze einzelne Punkte. Mit Enter oder am Startpunkt schließt du die Kontur.'
      : 'Ziehe eine Fläche auf oder klicke zwei gegenüberliegende Ecken an.'
  const choose = `<div class="subtools shapes">${buttons.map(([k, im, name]) => `<button data-a="shape-${k}" class="${k === shape ? 'picked' : ''}">${icon(im, 20)}${name}</button>`).join('')}</div>`
  const summary = preview
    ? `<div class="island-preview"><strong>${icon(TreePalm, 18)} Vorschau</strong><span>${(preview.area / 10000).toLocaleString('de-DE', { maximumFractionDigits: 2 })} ha · ${preview.count} Bäume</span></div>`
    : ''
  return (
    (preview ? summary : choose + `<p class="hint">${hint}</p>`) +
    `<div class="line"><label for="islandSeed">Insel-Seed</label><div class="seed"><input type="number" aria-label="Insel-Seed" id="islandSeed" data-k="islandSeed" min="0" max="999999" value="${opts.seed}">${btn('island-dice', Dices, 'Neuer Insel-Seed', '', 17)}</div></div>` +
    range('Küstenvariation', 'variation', opts.variation, 0, 100) +
    range('Max. Höhe', 'peak', opts.peak, 5, 180, ' m', undefined, scale) +
    range('Strandbreite', 'beach', opts.beach, 4, 50, ' m', undefined, scale) +
    range('Walddichte', 'trees', opts.trees, 0, 100) +
    (preview
      ? textBtn('island-apply', Check, 'Insel übernehmen', 'primary full') +
        textBtn('island-clear', X, 'Vorschau verwerfen', 'secondary full') +
        `<p class="hint">Die gestrichelte Linie zeigt deine Kontur. ${preview.protected ? 'Bestehende Bauwerke und Strecken bleiben geschützt. Dadurch kann die Insel mit dem Ufer verbunden sein.' : 'Du kannst den Seed wechseln und die Küste vor dem Übernehmen vergleichen.'}</p>`
      : (count >= 3 ? textBtn('island-preview', Eye, 'Vorschau', 'primary full') : '') +
        (count
          ? textBtn('island-clear', X, 'Kontur löschen', 'secondary full')
          : restore
            ? textBtn('island-restore', RotateCw, 'Letzte Kontur laden', 'secondary full')
            : ''))
  )
}
