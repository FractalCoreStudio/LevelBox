import { connections as nearbyLines,stationOwner,type endpointStations } from './hubs'
import { platforms, stationName } from './railway'
import { N, boundsOf, nearest, neighbors, plotsOf, crops, meadows, isPlot, tileLandscapes, tileBiomes, type TileSettings } from './model'
import './tile-panel.css'
import { degrees } from './transform'
import './route-inspector.css'
import {beachPresetButtons} from './terrain-preview'
import {parkingStallRows} from './connections'
import { knots } from './planning'
import {
  Anchor, Car, Ship, Plane, Paintbrush, Waypoints,
  PenTool,
  Wheat, Flower2, Shrub, Scissors, MoveDiagonal2, GitBranch, MoveRight, CornerUpRight,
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
  ChevronLeft,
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
  Info,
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
import { boreMinimum,tunnelIssue,boreRailSpan } from './tunnels'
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
const isle:IconNode=[['path',{d:'M2 19Q11 12 22 19M2 22q3-2 6 0t6 0t6 0M12 16Q12 8 8 6M2 10Q2 4 8 6Q10 1 16 4L11 7Q17 6 18 12L9 7L6 13L7 7Z'}]]
export const groups = {
  select: ['Auswählen', MousePointer2, 'V'],
  pan: ['Verschieben', Hand, 'H'],
  terrain: ['Gelände', Mountain, 'G'],
  water: ['Gewässer', Waves, 'U'],
  island: ['Inselgenerator', isle, 'I'],
  road: ['Straßen & Wege', road, 'L'],
  rail: ['Bahn & Bahnhöfe', TramFront, 'B'],
  building: ['Gebäude & Parken', Building2, 'J'],
  people: ['Charaktere', UsersRound, 'N'],
  forest: ['Vegetation', Trees, 'F'],
  square: ['Plätze & Stege', Landmark, 'P'],
  erase: ['Radierer', Eraser, 'E'],
} satisfies Record<string, [string, IconNode, string]>
import {zoneLabels} from './landscape'
export type Tool = keyof typeof groups
export const subtools = {
  select: [],
  pan: [],
  island: [],
  terrain: ['raise', 'lower', 'level', 'soften', 'rough', 'terrace','ridge'],
  water: ['lake','pond', 'river', 'riverEdit','harbor','beachPaint', 'coastIn', 'coastOut', 'shore'],
  road: ['road', 'tunnel', 'foot', 'bike','trail','block'],
  rail: ['rail', 'station', 'stop'],
  building: ['house', 'tower', 'shop', 'parking', 'fuel', 'konbini','lots'],
  people: [],
  forest: ['forest', 'tree', 'field', 'meadow', 'hedge', 'prune','woods','grassland','clearing'],
  square: ['plaza', 'pier', 'lamp', 'bench', 'signpost', 'rock'],
  erase: ['erase', 'clear'],
} as const
export type Mode = (typeof subtools)[Tool][number]
export const names: Record<Mode, [string, IconNode]> = {
  lots:['Bebauung',Paintbrush],beachPaint:['Strand',TreePalm],
  ridge:['Gebirge',MountainSnow],woods:['Waldfläche',Trees],grassland:['Wiesenfläche',Flower2],clearing:['Lichtung',Scissors],
  trail:['Naturwege',Footprints],block:['Baublock',SquareDashed],
  raise: ['Anheben', ArrowUpFromLine],
  lower: ['Absenken', ArrowDownToLine],
  level: ['Ebnen', AlignCenterVertical],
  soften: ['Glätten', Blend],
  rough: ['Aufrauen', ChartNoAxesCombined],
  terrace: ['Terrassen', ListFilter],
  riverEdit: ['Breite', MoveHorizontal],
  lake: ['Seepinsel', Paintbrush],
  pond: ['Seekontur', Waves],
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
  harbor:['Hafen',Anchor],
  field: ['Feld', Wheat],
  meadow: ['Wiese', Flower2],
  hedge: ['Hecke', Shrub],
  prune: ['Auslichten', Scissors],
  plaza: ['Platz', Square],
  pier: ['Steg', Fence],
  erase: ['Einzeln', MousePointer2],
  clear: ['Fläche', SquareDashed],
}
function beachControls(width:number, shelf:number, drop:number){
  return beachPresetButtons()+range('Strandbreite','sandWidth',Math.round(width),4,90,' m')+
    range('Flachwasserzone','shelf',Math.round(shelf),4,90,' m')+
    range('Wassertiefe','drop',+drop.toFixed(1),.2,12,' m').replace('type="range"','step="0.1" type="range"')
}
export const dims = {
  palms:false,beachCurve:true,sandWidth:28,shelf:24,drop:3,
  lakeDepth:7,lakeBank:12,
  region: 'de' as keyof typeof regions,
  traffic: 'right' as 'right' | 'left',
  line: 'dash' as 'dash' | 'double' | 'solid' | 'off',
  crosswalk: true,
  arrows: true,
  lamps: false,signals:false,lightFrom:0,lightTo:100,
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
  assetScale: 1,
  crop: 'grain' as keyof typeof crops,
  meadow:'wild' as keyof typeof meadows,
  rowGap:4, cover:75,
  canopy:'mixed',
  boreTracks:1,interior:'road' as 'road'|'rail',tunnelWays:'none' as 'none'|'foot'|'bike'|'both',openCuts:false,autoConnect:true,tunnelCurve:false,
  addStreet:false,lotKind:'mixed' as 'mixed'|'house'|'shop',
  rise:80,spread:105,areaCover:75,waySeed:28471,branches:2,benches:true,
  trail:'hike' as 'hike'|'dirt',automatic:true,blockKind:'park' as 'park'|'court'|'district'|'pond',replaceLots:false,
  pierLength:72,berths:4,breakwater:true,
  treeSize:100, spacingTrees:7,
  cycleRoute:true,taxi:false,autoParking:false,autoBus:false,autoTaxi:false,autoAccess:true,
  sides: 'off',
  smooth: false,
  align: true,
  railLeft: 'none' as Lane,
  railRight: 'none' as Lane,
  left: 'foot' as Lane,
  right: 'foot' as Lane,
  stairs: 'auto' as Stairs, railings:'none' as keyof typeof parkingSides,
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
  railSpeed: 80,
  cars: 3,
  dwell: 8,
  branch: false,
}
export function info(text:string){
  return '<span class="lb-info" tabindex="0" role="button" aria-label="Hinweis" aria-expanded="false" aria-description="'+esc(text)+'">'+icon(Info,15)+'</span>'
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
 <button data-a="local-design" aria-pressed="false" class="ico" aria-label="Detailmodus" data-tip="Detailmodus · Orte, Ausstattung und Quests">${icon(ScanEye,18)}</button>
 <span id="saved" data-tip="Lokal gespeichert">${icon(CheckCheck, 17)}</span>
 <div id="modes"><button data-a="2d">${icon(MapIcon, 17)}2D</button><button data-a="3d" class="current">${icon(Box, 17)}3D</button><button data-a="travel" data-tip="Begehen, Flug & Fahrzeuge" aria-label="Begehen und Verkehrsmittel">${icon(PersonStanding, 18)}</button>
 <button data-a="look" data-tip="Ansicht & Tageszeit" aria-label="Ansicht & Tageszeit">${icon(Palette, 17)}<span id="look-name">Topografie</span>${icon(ChevronDown, 14)}</button>
 <button data-a="time" data-tip="Sonnenstand & Tageslauf" aria-label="Tageszeit">${icon(Sun, 16)}<span id="clock">14:00</span></button></div>
 <div class="spacer"></div>
 <div id="history">${btn('undo', Undo2, 'Rückgängig · Strg Z')}${btn('redo', Redo2, 'Wiederholen · Strg Y')}</div>${div}
 ${textBtn('traffic', Play, 'Simulation', 'secondary')}
 <button class="action primary" data-a="export">${icon(Download, 17)}<span>Exportieren</span>${icon(ChevronDown, 15)}</button>`
  el('main').insertAdjacentHTML(
    'beforeend',
    `<div id="walk-help" class="surface">WASD · Umschauen mit Ziehen · Shift zum Laufen <button data-a="exitwalk">Zurück · Esc</button></div><div id="legend" class="surface">Höhenlinien · 10 m</div><button hidden id="island-ok" class="primary" data-a="island-confirm" aria-label="Insel bestätigen">${icon(Check,19)} Insel übernehmen</button>`,
  )
  el('main').insertAdjacentHTML('beforeend',
    '<div id="train-hud" hidden class="surface">' +
    btn('train-follow',LocateFixed,'Kamera folgt dem Zug') +
    btn('rail-current',Armchair,'Im angezeigten Zug mitfahren') +
    '<div><strong></strong><small></small></div>' +
    '<button data-a="train-rate" data-tip="Bahntempo der Vorschau" aria-label="Bahntempo der Vorschau">1×</button>' +
    btn('train-next',ChevronRight,'Nächster Zug') + btn('train-close',X,'Zuganzeige schließen') + '</div>')
  el('#tools').insertAdjacentHTML('afterend', '<nav id="quick" class="surface" aria-label="Schnellwerkzeuge"></nav>')
  el('#tools').addEventListener('scroll', positionQuick, { passive: true })
  window.addEventListener('resize', positionQuick)
  const sorted:Tool[]=['select','pan','terrain','water','island','forest','road','rail','building','square','people','erase']
  el('#tools').innerHTML = sorted.map(k=>[k,groups[k]] as const)
    .map(
      ([k, [name, g, key]], i) =>
        `${[2,6,8,11].includes(i) ? div : ''}${btn('tool-' + k, g, name + ' · ' + key, '', 21)}`,
    )
    .join('')
  el('#viewbar').insertAdjacentHTML('beforebegin','<nav id="curvebar" hidden class="surface" aria-label="Kurve bearbeiten"></nav>')
  el('#viewbar').innerHTML =
    `${btn('grid', Grid3X3, 'Raster ein- oder ausblenden', 'on')}${btn('snap', Magnet, 'Am 10er-Raster einrasten')}${btn('xray', ScanLine, 'Tunnel · X-Ray (X)')}${div}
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
  // A proportional transform can move a measurement outside its usual slider range.
  min=Math.min(min,value)
  max=Math.max(max,value)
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
  return `<div class="wp-launch">
  ${textBtn('plan-region',Mountain,'Neue Region planen','primary')}
  ${textBtn('plan-city',MapIcon,'Stadt auf dieser Karte','secondary')}
  <span hidden data-tool-info="Plane eine neue Region oder ergänze die aktuelle Karte um eine Stadt. Erst die Übernahme verändert deine Karte."></span></div>
  <details data-fold="classic-generator"><summary>Klassische Generierung ${icon(ChevronDown,15)}</summary><div>
  <div class="field-title">Landschaft</div>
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
 ${range('Grundhöhe','datum',s.datum??12,3,80,' m',undefined,s.size/1000)}
 ${s.land==='coast'?range('Strandbreite','coastWidth',s.coastWidth??52,4,150,' m',undefined,s.size/1000)+range('Klippenanteil','cliffs',s.cliffs??18,0,100,'%'):''}
 ${s.land==='flat'?'':toggle('Gebirge als Bézierkurven','ranges',s.ranges!==false)}
 ${range('Wasserstand', 'water', s.water, 0, 100, '%', Waves)}
 ${range('Walddichte', 'density', s.density, 0, 100, '%', Trees)}
 ${toggle('Straßen & Gebäude', 'town', s.town)}
 ${s.town ? toggle('Parkplätze an Läden & Türmen','autoLots',s.autoLots!==false) : ''}
 ${s.town ? fold('region', 'Region & Architektur', choice('Land', 'country', s.country ?? 'de', regions) + choice('Baustil', 'styleSet', s.styleSet ?? 'modern', styles)) : ''}
 </div>${textBtn('generate', RotateCw, 'Neu generieren', 'primary full')}</div></details>${textBtn('quests', RouteIcon, 'Questlinien', 'secondary full')}
  <div class="lb-tiles"><div class="line"><strong>Kacheln ${info('Plus fügt eine Kachel hinzu. Der Regler neben einer Kachel öffnet ihre Landschaft, ihr Biom und ihre Ausstattung.')}</strong><small>${b.cols*m.settings.size} × ${b.rows*m.settings.size} m</small></div>
  ${plotMap(m)}
  </div>`
}
export function tilePanel(s:Settings&TileSettings,exists:boolean){
  const options=(key:'landscape'|'biome',label:string,values:Record<string,string>,help:string)=>
    `<fieldset class="tile-choices" data-tiles="${key}"><legend>${label} ${info(help)}</legend>
    ${Object.entries(values).map(([v,name])=>`<button type="button" aria-pressed="${v===s[key]}" data-a="tile-choice:${key}:${v}">${name}</button>`).join('')}</fieldset>`
  return `<div class="menuhead">${exists?'Kachel neu generieren':'Kachel hinzufügen'}</div>
    <figure class="tile-preview"><canvas width="264" height="156" role="img"></canvas><figcaption></figcaption></figure>
    ${options('landscape','Landschaft',tileLandscapes,'Zufällig wählt pro Seed eine Landschaft. Jede Landschaft variiert ihre Ausrichtung und Form.')}
    ${options('biome','Biom',tileBiomes,'Das Biom ändert Bodenfarbe, Baumarten und Bewuchs. Passend wählt ein Biom zur Landschaft.')}
    <div class="line"><label for="tileSeed">Seed ${info('Gleiche Einstellungen und derselbe Seed erzeugen dasselbe Gelände. Der Würfel wählt einen neuen Seed.')}</label>
    <div class="seed"><input type="number" min="0" max="999999" id="tileSeed" data-k="tileSeed" value="${s.seed}">${btn('tile-dice',Dices,'Neuer Seed')}</div></div>
    <details class="tile-details"><summary>Gelände & Ausstattung ${icon(ChevronDown,14)}</summary>
    ${range('Relief','tileRelief',s.relief,0,100)}${range('Wasser','tileWater',s.water,0,100)}
    ${range('Walddichte','tileDensity',s.density,0,100)}
    ${toggle('Vegetation','tileTrees',s.trees!==false)}${toggle('Straße','tileRoads',!!s.roads)}${toggle('Häuser an Straße','tileHouses',s.houses!==false)}
    </details>
    <div class="tile-confirm">${textBtn('tile-apply',Check,exists?'Neu generieren':'Kachel hinzufügen','primary full')}
    ${info('Gemeinsame Kanten und eigene Objekte bleiben erhalten. Strg+Z macht den Schritt rückgängig.')}</div>`
}
function plotMap(m:Project){
  const free=neighbors(m),taken=plotsOf(m),b=boundsOf(m)
  const left=m.tiles?.left??0,top=m.tiles?.top??0
  const cells=Array.from({length:(b.cols+2)*(b.rows+2)},(_,i)=>{
    const x=i%(b.cols+2)-1-left,z=Math.floor(i/(b.cols+2))-1-top
    if(free.some(([u,v])=>u===x&&v===z)){
      const label='Kachel hinzufügen · '+(z<0?-z+' Nord ':z>0?z+' Süd ':'')+(x<0?-x+' West':x>0?x+' Ost':'')
      return `<div class="tile-cell"><button aria-label="${label}" title="${label}" data-a="plot:${x}:${z}">+</button>${btn('plot-options:'+x+':'+z,SlidersHorizontal,'Kachel einstellen','tile-options',12)}</div>`
    }
    if(!taken.some(([u,v])=>u===x&&v===z))return '<i></i>'
    // Show real terrain samples. The marker identifies the origin in any footprint.
    const pixels=[]
    for(let j=0;j<12;j++)for(let k=0;k<12;k++){
      const h=m.heights[((z+top)*N+Math.floor((j+.5)*N/12))*(b.nx+1)+(x+left)*N+Math.floor((k+.5)*N/12)]
      pixels.push('<rect x="'+k+'" y="'+j+'" width="1.1" height="1.1" fill="'+(h<0?'#5187ac':h>70?'#b6b9a2':h>22?'#8ba16e':'#547848')+'"/>')
    }
    return `<div class="tile-cell"><button class="plot-existing" data-a="regen:${x}:${z}" title="Neue Variation erzeugen" aria-label="Kachel ${x}, ${z} neu generieren"><svg class="thumb" viewBox="0 0 12 12">${pixels.join('')}</svg><b>${icon(RotateCw,18)}</b></button>${btn('plot-options:'+x+':'+z,SlidersHorizontal,'Kachel einstellen','tile-options',12)}</div>`
  })
  return '<div class="plot-map" style="--cols:'+(b.cols+2)+'" aria-label="Kacheln, Norden oben">'+cells.join('')+'</div>'
}
const layerIcons = {
  terrain: Mountain,
  water: Waves,
  road,
  harbor:Anchor,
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
 <button class="title" data-a="collapse" aria-expanded="${!fold}">${icon(im, 20)}<strong>${heading}</strong>${icon(fold ? ChevronDown : ChevronUp, 17)}</button>
 ${fold ? '' : `<div class="content">${body}${back ? textBtn('tool-select', Sparkles, 'Zum Generator', 'back full') : ''}</div>`}</section>
 <section class="surface"><button class="title" data-a="layers" aria-expanded="${expanded}">${icon(Layers, 19)}<strong>Ebenen</strong>${icon(expanded ? ChevronUp : ChevronDown, 17)}</button>
 ${expanded ? `<div id="layers">${(Object.keys(layers) as Layer[]).map((k) => `<button class="line ${hidden.has(k) ? 'off' : ''}" data-a="layer-${k}" aria-pressed="${!hidden.has(k)}">${icon(layerIcons[k], 16)}${layers[k]}${icon(hidden.has(k) ? EyeOff : Eye, 16)}</button>`).join('')}</div>` : ''}</section>`
}
export const generatorIcon = Sparkles
function routeChoices(label: string, key: string, value: string | number, values: Record<string, string>, help = '') {
  const options = Object.entries(values)
  return `<fieldset class="route-choices"><legend>${label}${help ? info(help) : ''}</legend>
    <div class="route-pills" style="--options:${options.length}">${options.map(([k, text]) =>
      `<label><input type="radio" name="route-${key}" data-k="${key}" value="${k}" ${k === String(value) ? 'checked' : ''}><span>${text}</span></label>`
    ).join('')}</div></fieldset>`
}
function routeHelp(control: string, help: string) {
  return `<div class="route-help">${control}${info(help)}</div>`
}
function sideOptions(v: { left?: Lane; right?: Lane }) {
  const quick = (k: Lane, label: string) =>
    `<button data-a="edges-${k}" aria-pressed="${(v.left ?? 'none') === k && (v.right ?? 'none') === k}">${label}</button>`
  const sideLabels = { none: 'Keine', foot: 'Gehweg', bike: 'Radweg', both: 'Beides' }
  return `<div class="road-sides"><div class="route-label">Wege am Rand ${info('Links und rechts gelten in Zeichenrichtung.')}</div>
    <div class="route-pills" role="group" aria-label="Wege an beiden Seiten" style="--options:4">${quick('none', 'Keine')}${quick('foot', 'Gehweg')}${quick('bike', 'Radweg')}${quick('both', 'Beides')}</div>
    ${fold('sides', 'Seiten einzeln', routeChoices('Links', 'left', v.left ?? 'none', sideLabels) +
      routeChoices('Rechts', 'right', v.right ?? 'none', sideLabels))}</div>`
}
function furniture(v:Partial<Route>){
 return fold('lighting','Laternen & Ampeln',
   toggle('Laternen am Rand','lamps',!!v.lamps)+toggle('Ampeln an Kreuzungen','signals',!!v.signals)+
   (v.lamps || v.signals ? routeHelp(range('Von','lightFrom',v.lightFrom??0,0,100,'%'),
     'Der Abschnitt wird in Zeichenrichtung gemessen.')+range('Bis','lightTo',v.lightTo??100,0,100,'%') : ''))
}
function networkOptions(mode: 'road' | 'rail', v: Partial<Route>, width: number, scale: number, creating = false, architecture = false) {
  const rail = mode === 'rail'
  const { count, forward } = lanePlan(v)
  const distribution = Object.fromEntries(
    Array.from({ length: count - 1 }, (_, i) => [i + 1, `${i + 1} hin · ${count - i - 1} zurück`]),
  )
  const lines = rail
    ? routeChoices('Gleise', 'tracks', v.tracks ?? 1, { 1: '1', 2: '2', 3: '3', 4: '4' }, creating ? routeDrawHelp : '')
    : routeChoices('Fahrspuren', 'lanes', count,
        Object.fromEntries(Array.from({ length: 8 }, (_, i) => [i + 1, String(i + 1)])), creating ? routeDrawHelp : '')
  const distributionControl = !rail && count > 2
    ? routeHelp(choice('Spuraufteilung', 'forwardLanes', String(forward), distribution), '„Hin“ folgt der Zeichenrichtung.')
    : ''
  const branch = creating
    ? routeHelp(toggle(rail ? 'Weiche ansetzen' : 'Ausfahrt ansetzen', 'branch', !!v.branch),
        'Setze den ersten Punkt auf eine vorhandene Strecke.')
    : ''
  const support = fold(
    'base',
    'Höhe & Unterbau',
    routeChoices('Bauart', 'base', v.base ?? 'auto', { ...bases, auto: 'Auto' }) +
      routeHelp(range('Starthöhe', 'startHeight', v.startHeight ?? 0, 0, 60, ' m'),
        'Zusätzliche Höhe über dem Streckenverlauf. Unterschiedliche Start- und Endhöhen ergeben eine Rampe.') +
      range('Endhöhe', 'endHeight', v.endHeight ?? 0, 0, 60, ' m') +
      (v.base === 'bridge' || !v.base || v.base === 'auto'
        ? range('Pfeilerabstand', 'spacing', v.spacing ?? 24, 5, 80, ' m')
        : ''),
  )
  const parking = rail
    ? ''
    : fold(
        'parking',
        'Parkbuchten',
        routeChoices('Straßenseite', 'parking', v.parking ?? 'none', parkingSides) +
          ((v.parking ?? 'none') === 'none' ? '' : routeChoices('Winkel', 'parkAngle', v.parkAngle ?? 45, {
            '30': '30°',
            '45': '45°',
            '60': '60°',
            '90': '90°',
          })),
      )
  const profile = rail
    ? range('Zugtempo',creating?'railSpeed':'limit',creating?dims.railSpeed:v.limit??80,15,160,' km/h') +
      range('Wagen pro Zug','cars',v.cars??3,1,6,'')
    : fold(
        'mark',
        'Verkehr & Markierungen',
        routeHelp(choice('Landesprofil', 'region', v.region ?? 'de', regions),
          'Setzt Fahrspuren, Breite, Gehwege, Parkbuchten, Laternen, Tempo, Fahrseite und Markierungen auf die Landesvorgaben.') +
          routeChoices('Fahrseite', 'traffic', v.traffic ?? 'right', { right: 'Rechts', left: 'Links' }) +
          range('Tempo', 'limit', v.limit ?? 50, 10, 130, ' km/h') +
          routeChoices('Mittellinie', 'line', v.line ?? 'dash', {
            dash: 'Gestrichelt',
            double: 'Doppelt',
            solid: 'Durchgehend',
            off: 'Keine',
          }) +
          toggle('Richtungspfeile', 'arrows', v.arrows ?? true) +
          toggle('Zebrastreifen', 'crosswalk', v.crosswalk ?? true),
      ) + furniture(v) +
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
  const frontage = !rail && creating
    ? fold('frontage', 'Bebauung', routeChoices('Straßenrand', 'sides', dims.sides,
        { off: 'Keine', house: 'Häuser', shop: 'Läden', mixed: 'Gemischt' }) +
      (dims.sides !== 'off' ? choice('Baustil', 'architecture', dims.architecture, styles) : ''))
    : architecture ? fold('frontage', 'Bebauung', choice('Baustil', 'architecture', v.architecture ?? 'modern', styles)) : ''
  const edges = rail && creating ? { left: dims.railLeft, right: dims.railRight } : v
  const advanced = distributionControl + support + parking +
    (rail ? fold('train-service', 'Zugbetrieb', profile) : profile) + frontage +
    (creating ? toggle('Kurven automatisch glätten', 'smooth', dims.smooth) : '')
  return `<div class="route-settings">${lines}${range('Breite', 'w', width, rail ? 5.5 : 6, 56, ' m', undefined, scale)}
    ${!rail ? sideOptions(edges) : ''}${branch}
    ${fold(rail ? 'rail-advanced' : 'road-advanced', 'Weitere Einstellungen', (rail ? sideOptions(edges) : '') + advanced)}</div>`
}

function stairsOptions(v: { railings?:keyof typeof parkingSides; stairs?: Stairs; grade?: number; lift?: number }) {
  const mode = v.stairs ?? 'auto'
  return (
    routeChoices('Stufen', 'stairs', mode, stairModes) +
    (mode === 'auto'
      ? range('Ab Steigung', 'grade', v.grade ?? defaultGrade, 5, 50)
      : mode === 'manual'
        ? routeHelp(range('Ende anheben', 'lift', v.lift ?? 0, 0, 20, ' m'), 'Die Zusatzhöhe steigt in Zeichenrichtung an.')
        : '') +
    routeChoices('Geländer', 'railings', v.railings ?? 'none', parkingSides)
  )
}

function profileChart(map: Project, r: Route, built?:import('./paths').Section[]) {
  const { profile, steps, length, maxGrade } = built?.length ? {
    profile:built,steps:built.reduce((n,p)=>n+p.steps,0),length:built.at(-1)!.length*map.settings.size/1000,
    maxGrade:built.reduce((n,p)=>Math.max(n,p.grade),0),
  } : pathProfile(map, r)
  if (!length) return ''
  const low = profile.reduce((a, p) => Math.min(a, p.y), Infinity)
  const high = profile.reduce((a, p) => Math.max(a, p.y), -Infinity)
  const y = (v: number) => 46 - (40 * (v - low)) / Math.max(high - low, 1)
  const route = profile.map((p) =>
    [((p.length / profile.at(-1)!.length) * 230).toFixed(2), y(p.y).toFixed(2)].join(','),
  )
  const line = route.join(' ')
  const runs = profile.map((p, i) => (p.steps ? `M${route[i - 1]} L${route[i]}` : '')).join('')
  const steep = r.kind === 'bike' && maxGrade > 12
  return `<div class="profile"><div>Länge <b>${+length.toFixed(1)} m</b></div>
 <svg viewBox="0 0 230 52" preserveAspectRatio="none" aria-hidden="true">
 <path d="M0 50 L${line} L230 50Z" fill="#b7f66a18"/>
 <polyline points="${line}" fill="none" stroke="var(--green)" stroke-width="2"/>
 <path d="${runs}" stroke="#ffb466" stroke-width="3" fill="none"/>
 </svg><div class="route-label route-profile-grade"><span>Max. ${+maxGrade.toFixed(1)} %</span>${r.kind === 'foot' ?
    `<strong>${steps} Stufen</strong>` : steep ?
      info('Steiler Radweg. Mit längeren Kurven quer zum Hang kannst du die Steigung verringern.') : ''}</div></div>`
}

function riverSettings(r: Partial<Route>, scale: number) {
  return (
    range('Tiefe', 'depth', r.depth ?? 12, 2, 34, ' m', undefined, scale) +
    range('Uferbreite', 'bank', r.bank ?? 18, 6, 64, ' m', undefined, scale) +
    choice('Uferprofil','shore',r.shore??'natural',{natural:'Natürlich',sand:'Sandstrand',meadow:'Wiese',rock:'Felsufer'}) +
    (r.shore==='sand'?range('Strandbreite','beach',r.beach??12,1,80,' m',undefined,scale):'')
  )
}
export function editorMode(o:Entity):Mode {
 if('points' in o){
   if(o.trail)return 'trail'
   if(o.shape==='beach')return 'beachPaint'
   if(o.shape==='pond')return 'pond'
    if(o.shape)return o.shape==='ridge'||o.shape==='woods'||o.shape==='grassland'||o.shape==='clearing'?o.shape:'block'
 }
 return o.kind
}
function waySeed(seed:number){
 return '<div class="line"><label for="waySeed">Seed</label><div class="seed"><input type="number" id="waySeed" data-k="waySeed" min="0" max="999999" value="'+seed+'">'+btn('way-dice',Dices,'Neuer Seed','',17)+'</div></div>'
}
function tunnelControls(v:Partial<Route>,scale:number,draft=false){
  return `<div class="route-settings">${routeChoices('Innenraum','interior',v.interior??'road',{road:'Fahrbahn',rail:'Gleise'})}
    ${v.interior==='rail'?routeChoices('Gleise','boreTracks',boreRailSpan(v).count,{1:'1',2:'2',3:'3',4:'4'}):''}
    ${routeChoices('Nebenwege','tunnelWays',v.tunnelWays??'none',{none:'Keine',foot:'Gehweg',bike:'Radweg',both:'Beides'})}
    ${range('Breite','w',Math.max(boreMinimum(v),v.w??16),boreMinimum(v),56,' m',undefined,scale)}
    ${fold('tunnel-advanced','Weitere Einstellungen',
      routeHelp(toggle('Offene Abschnitte','openCuts',!!v.openCuts),'Lichtöffnungen erscheinen ab 42 Karteneinheiten Länge.')+
      (draft ? toggle('Portale automatisch verbinden','autoConnect',dims.autoConnect) :
        toggle('Portale an Enden einrasten','autoConnect',dims.autoConnect) +
        textBtn('connect-portals',Magnet,'An Netz anschließen','secondary full')+
        '<div class="portal-walk">'+textBtn('portal-a',PenTool,'Ab A zeichnen','secondary')+textBtn('portal-b',PenTool,'Ab B zeichnen','secondary')+'</div>'))}</div>`
}
const routeDrawHelp = 'Klicken setzt einen Anker. Ziehen formt die Kurve. Shift rastet in 45°-Schritten ein. Enter schließt die Linie ab.'
const trailTypes = { hike: 'Wanderweg', dirt: 'Feldweg' }
function pathOptions(v: Partial<Route>, kind: 'foot' | 'bike', width: number, scale: number, creating = false, extra = '') {
  const cycle = creating && kind === 'bike' ? routeHelp(
    toggle('Hindernisse umfahren', 'cycleRoute', dims.cycleRoute),
    'Sucht flachere Passagen zwischen Klickpunkten. Gezogene Tangenten haben Vorrang.'
  ) : ''
  const size = range('Breite', 'w', width, 1, 16, ' m', undefined, scale)
  return `<div class="route-settings">${!creating && !v.trail ?
      routeChoices('Wegtyp', 'kind', kind, { foot: 'Gehweg', bike: 'Radweg' }) : ''}
    ${v.trail ? routeChoices('Wegtyp', 'trail', v.trail, trailTypes) : ''}
    ${creating ? routeHelp(size, routeDrawHelp) : size}
    ${extra}${cycle}
    ${fold('path-advanced', 'Weitere Einstellungen',
      (kind === 'foot' ? stairsOptions(v) : '') +
      (creating ? toggle('Kurven automatisch glätten', 'smooth', dims.smooth) : '') + furniture(v))}</div>`
}
export function toolOptions(
  tool: Tool,
  mode: Mode,
  started: boolean,
  scale: number,
  map: Project,
  xray = false,count=0,
) {
  const spec = subtools[tool]
    .map(
      (k) =>
        `<button data-a="mode-${k}" aria-pressed="${k === mode}" class="${k === mode ? 'picked' : ''}">${icon(names[k][1], 20)}${names[k][0]}</button>`,
    )
    .join('')
  let content = started?'':`<div class="subtools ${tool}">${spec}</div>`
  const size = () => range('Pinselradius', 'radius', dims.radius, 12, 160, ' m', undefined, scale)
  let hint = 'Klicke zum Platzieren. Mit R drehst du das Objekt.'
  if(mode==='lots'){
    content+=size()+choice('Gebäude','lotKind',dims.lotKind,{mixed:'Gemischt',house:'Wohnhäuser',shop:'Läden'})+toggle('Neue Straße mitzeichnen','addStreet',dims.addStreet)
    hint='Über Straßenränder streichen, um freie Grundstücke zu bebauen. Mit neuer Straße einen Verlauf auf freiem Land ziehen.'
  }else if(mode==='pond'){
    content+='<p class="coast-instruction">Ufer mit mindestens drei Punkten zeichnen. Ziehen formt die Kurve. Nach dem Schließen bleibt der See anklickbar.</p>'+
      range('Seetiefe','lakeDepth',dims.lakeDepth,1,35,' m',undefined,scale)+range('Uferbreite','lakeBank',dims.lakeBank,2,80,' m',undefined,scale)
    if(started)content+=textBtn('finish',Check,'See anlegen','primary full')+textBtn('cancel',X,'Abbrechen','secondary full')
    hint='Straßen und Gebäude bleiben geschützt. In kleinen Buchten wird die eingestellte Tiefe unter Umständen nicht erreicht.'
  }else if(mode==='beachPaint'){
    if(!started)content+='<div class="trail-mode" role="group" aria-label="Strand zeichnen">'+
      '<button data-a="beach-curve" aria-pressed="'+dims.beachCurve+'">'+icon(PenTool,16)+' Bézier</button>'+
      '<button data-a="beach-brush" aria-pressed="'+!dims.beachCurve+'">'+icon(Paintbrush,16)+' Pinsel</button></div>'
    content+='<p class="coast-instruction">'+(dims.beachCurve?'An der Wasserlinie Punkte setzen. Ziehen formt die Kurve. Enter übernimmt.':'An der Wasserlinie klicken oder entlangstreichen. Der Radius bestimmt die Länge bei einem Klick.')+'</p>'+
      (dims.beachCurve?'':size())+beachControls(dims.sandWidth,dims.shelf,dims.drop)+toggle('Palmen am Strand','palms',dims.palms)
    hint='Die drei Profile setzen Breite, Flachwasserzone und Tiefe. Du kannst sie an jedem Punkt der Kurve einzeln anpassen. Straßen und Gebäude begrenzen die Wirkung.'
    if(started)content+=textBtn('finish',Check,'Strand übernehmen','primary full')+textBtn('cancel',X,'Abbrechen','secondary full')
    else content+=(map.shapes??[]).map((r,i)=>r.shape==='beach'?textBtn('zone-'+i,Spline,'Strand · '+r.knots!.length+' Punkte','secondary full'):'').join('')
  }else if(['ridge','grassland','woods','clearing','block'].includes(mode)){
    const list=(map.shapes??[]).filter(s=>editorMode(s)===mode)
    const ridge=mode==='ridge'
    if(mode==='block'){
      content+='<div class="route-settings">'+routeChoices('Nutzung','blockKind',dims.blockKind,
        {park:'Park',district:'Viertel',court:'Platz',pond:'See'},'Klicke in eine von Straßen umschlossene Fläche.')+
        routeHelp(toggle('Automatische Häuser ersetzen','replaceLots',dims.replaceLots),
          'Handplatzierte Häuser und verknüpfte Ziele bleiben erhalten.')+'</div>'
      hint=''
    }else{
      if(ridge)content+=range('Höhe','rise',dims.rise,2,340,' m',undefined,scale)+range('Flankenradius','spread',dims.spread,15,350,' m',undefined,scale)
      if(mode==='woods'||mode==='grassland')content+=range('Dichte','areaCover',dims.areaCover,5,100,'%')
      hint=ridge?'Zeichne den Kamm. Ziehe beim Setzen für die Krümmung. Nach dem Abschluss kannst du jeden Gipfel einzeln ändern.':
        mode==='clearing'?'Zeichne eine Aussparung in Wald oder Wiese. Verschieben oder Löschen stellt die Bepflanzung wieder her.':
        'Mindestens drei Anker setzen. Ziehen formt die Kurve. Klicke den ersten Punkt zum Schließen. Mit Lichtung sparst du Inseln aus.'
      if(started)content+=textBtn('finish',Check,ridge?'Kamm übernehmen':'Fläche schließen','primary full')+textBtn('cancel',X,'Abbrechen','secondary full')
    }
    if(list.length)content+='<div class="lines">'+list.map((r,i)=>textBtn('zone-'+map.shapes!.indexOf(r),Spline,zoneLabels[r.shape!]+' '+(i+1)+' · '+r.knots!.length+' Punkte','secondary full')).join('')+'</div>'
  }else if(mode==='trail'){
    const help = dims.automatic
      ? 'Start, Zwischenziele und zuletzt das Ziel anklicken. Ein Klick auf ein Gebäude verbindet den Weg mit dem Eingang. Ein Klick in einen Wald führt den Weg hindurch. Enter berechnet das Wegenetz.'
      : routeDrawHelp
    content+='<div class="route-settings"><div><div class="route-label">Verlauf '+info(help)+'</div><div class="route-pills" role="group" aria-label="Verlauf" style="--options:2">'+
      '<button data-a="trail-auto" aria-pressed="'+dims.automatic+'">'+icon(GitBranch,16)+' Wegenetz</button>'+
      '<button data-a="trail-manual" aria-pressed="'+!dims.automatic+'">'+icon(PenTool,16)+' Selbst zeichnen</button></div></div>'+
      routeChoices('Wegtyp','trail',dims.trail,trailTypes)+range('Breite','w',dims.w,1,7,' m',undefined,scale)
    content+=toggle('Bänke am Weg','benches',dims.benches)
    if(dims.automatic){
      content+='<div class="route-label" role="status">'+(count===0?'Start wählen':count===1?'Ziel oder Zwischenstopp wählen':count+' Punkte gesetzt')+'</div>'
      const forests=(map.shapes??[]).filter(s=>s.shape==='woods')
      content+=fold('trail-advanced','Weitere Einstellungen',
        range('Nebenwege','branches',dims.branches,0,6,'')+waySeed(dims.waySeed)+
        forests.map((r,i)=>textBtn('via-'+map.shapes!.indexOf(r),Trees,'Über Wald '+(i+1),'secondary full')).join(''))
    }else content+=fold('trail-advanced','Weitere Einstellungen',toggle('Kurven automatisch glätten','smooth',dims.smooth))
    content+='</div>'
    hint=''
    if(started)content+=textBtn('finish',Check,dims.automatic?'Wegenetz berechnen':'Weg übernehmen','primary full')+textBtn('cancel',X,'Abbrechen','secondary full')
  }else if (mode === 'riverEdit') {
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
  } else if (Object.hasOwn(brushes, mode) || mode === 'forest' || mode === 'prune' || mode === 'clear') {
    if (Object.hasOwn(brushes, mode)) content += '<div class="brush-preview"></div>'
    content += size()
    if (mode === 'forest') content += treeMix() + range('Pflanzdichte', 'power', dims.power, 1, 100) +
      range('Mindestabstand', 'spacingTrees', dims.spacingTrees, 3, 26, ' m',undefined,scale) +
      range('Baumgröße', 'treeSize', dims.treeSize, 40, 180)
    if (mode === 'prune') content += range('Entfernen', 'power', dims.power, 1, 100)
    if (Object.hasOwn(brushes, mode))
      content +=
        range('Stärke', 'power', dims.power, 1, 100) +
        range('Weicher Rand', 'softness', dims.softness, 0, 100)+
        '<button type="button" class="brush-reset" data-a="brush-reset">'+icon(RotateCw,14)+' Pinsel zurücksetzen</button>'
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
    if (mode === 'prune') hint = 'Entfernt nur Bäume. Gebäude und angelegte Flächen bleiben erhalten.'
    if (mode === 'soften') hint = 'Gleiche scharfe Kanten und kleine Höhenunterschiede aus.'
    if (mode === 'rough') hint = 'Male unregelmäßige Bodenwellen. Mehrere Striche verstärken das Relief.'
    if (mode === 'terrace')
      hint = 'Forme ebene Stufen am Hang. Die Stufenhöhe wird ab dem Wasserspiegel gemessen.'
  } else if(mode==='harbor'){
    content+=range('Steglänge','pierLength',dims.pierLength,28,180,' m',undefined,scale)+
      range('Stegpaare','berths',dims.berths,1,8,'')+toggle('Wellenbrecher','breakwater',dims.breakwater)
    hint='Vom flachen Ufer ins Wasser ziehen oder die Richtung per Klick suchen lassen. Der Hafen setzt nur Abschnitte mit Platz. Mit V kannst du jeden Steg bearbeiten.'
  } else if (mode === 'tunnel') {
    content+='<div class="route-label">Tunnelverlauf '+info(dims.tunnelCurve
      ? 'Klicken setzt Anker, Ziehen formt die Kurve. Der letzte Anker ist Portal B. Enter übernimmt den Tunnel.'
      : 'Setze ein Portal auf jeder Seite des Bergs. Die Verbindung der Portale bestimmt die Höhe im Tunnel.')+'</div>'
    if(count<2)content+='<div class="route-pills route-tunnel-mode" role="group" aria-label="Tunnelverlauf" style="--options:2">'+
      '<button data-a="tunnel-direct" aria-pressed="'+!dims.tunnelCurve+'">'+icon(Cylinder,16)+' Gerade</button>'+
      '<button data-a="tunnel-curve" aria-pressed="'+dims.tunnelCurve+'">'+icon(PenTool,16)+' Kurve</button></div>'
    content +=
      tunnelControls(dims,scale,true) +
      toggle('X-Ray · X', 'xray', xray) +
      `<div class="portal-steps"><span class="${started ? '' : 'active'}"><b>A</b> Eingang</span><i></i><span class="${started ? 'active' : ''}"><b>B</b> Ausgang</span></div><div id="tunnel-profile"></div>`
    hint = ''
    if(started && dims.tunnelCurve)content+='<button class="action primary full" data-a="finish" '+(count<2?'disabled':'')+'>'+icon(Check,16)+' Tunnel übernehmen · '+count+' Anker</button>'
    if (started) content += textBtn('cancel', X, 'Abbrechen', 'secondary full')
  } else if (['river', 'rail', 'road', 'pier', 'foot', 'bike'].includes(mode)) {
    if (mode === 'road' || mode === 'rail' || mode === 'foot' || mode === 'bike') {
      content += mode === 'road' || mode === 'rail' ? networkOptions(mode, dims, dims.w, scale, true) :
        pathOptions({ ...dims, trail: undefined }, mode, dims.w, scale, true)
      hint = ''
    } else {
      content += (mode === 'river'
        ? range('Breite', 'w', dims.w, minWidth, maxWidth, ' m', undefined, scale) + riverSettings(dims, scale)
        : range('Breite', 'w', dims.w, 1, 16, ' m', undefined, scale)) +
        toggle('Automatische Tangenten', 'smooth', dims.smooth)
      hint = routeDrawHelp
    }
    if (mode === 'river') {
      const label=!count?'Quelle setzen':count===1?'Zweiten Knoten setzen':count+' Knoten · Enter zum Abschließen'
      content='<div class="lb-line"><strong>Flusslauf · '+label+'</strong><small>Jeder Klick setzt einen Knoten. Ziehen biegt die Verbindung. Das blaue Band zeigt die Breite.</small></div>'+content
      hint='Zeichne von der Quelle zur Mündung. Nach dem Abschluss steuerst du die Breite an den türkisen Griffen.'
    }
    if (started)
      content +=
        textBtn('finish', Check, 'Linie abschließen', 'primary full') +
        textBtn('cancel', X, 'Abbrechen', 'secondary full')
  } else if (mode === 'erase')
    hint = 'Klicke auf ein Objekt oder einen Streckenabschnitt, um ihn zu löschen.'
  else if (isPlot(mode)) {
    content += transformBar(dims) + plantingOptions(mode, dims,scale)
    hint = mode==='hedge' ? 'Ziehe vom Anfang bis zum Ende der Hecke. Ein Klick setzt die angezeigte Länge.' :
      'Ziehe die Fläche zwischen zwei Ecken auf oder klicke für die angezeigte Größe. Drehung und Größe bleiben bearbeitbar.'
  } else {
    content += transformBar(dims)
    if(mode==='tree') content+=treeMix()
    if(mode==='stop') content+=toggle('Taxistand statt Bushalt','taxi',dims.taxi)
    content += dimensions(dims, mode as Item['kind'], scale)
    if (tool === 'building') content += architecture(undefined, undefined, mode)
    if (['parking', 'fuel', 'konbini', 'stop'].includes(mode)) {
      content += toggle(mode==='stop'?'An Strecke ausrichten':'An Straße ausrichten','align',dims.align)
      if (dims.align)
        hint = ['station', 'stop'].includes(mode)
          ? 'Am Gleis entsteht ein Haltepunkt mit Zughalt, an der Straße ein Bushalt.'
          : 'In Straßennähe zeigt die Einfahrt zur Fahrbahn. Klicke zum Platzieren.'
    }
  }
  if (mode === 'station') {
    content += range('Aufenthalt','dwell',dims.dwell,0,120,' s')
    hint = 'Wähle die Bahnsteigseite am Gleis. Kurven werden am Bahnhof begradigt. Bei 0 s fahren Züge durch.'
    content+=toggle('Bushalt an Straße','autoBus',dims.autoBus)+toggle('Taxistand an Straße','autoTaxi',dims.autoTaxi)
  }
  if(['station','shop','house','tower','plaza'].includes(mode)){
    content+=toggle('Zuweg und Treppe','autoAccess',dims.autoAccess)+toggle('Parkplatz an Straße','autoParking',dims.autoParking)
  }
  if (tool === 'rail' && !started) content += railPanel(map)
  if (tool === 'forest' && ['forest','tree'].includes(mode)) {
    content += range('Max. Hangneigung', 'slopeLimit', map.settings.maxSlope ?? 32, 5, 50, '°')
    hint =
      'Gilt für alle Bäume auf der Karte. Bei niedrigerem Wert werden zu steil stehende Bäume entfernt. Strg Z macht das rückgängig.'
  }
  if(!started&&tool==='terrain'){
    const entries=(map.shapes??[]).map((r,i)=>textBtn('zone-'+i,Spline,zoneLabels[r.shape!]+' · '+r.knots!.length+' Punkte','secondary full'))
    for(const [i] of (map.islands??[]).entries())entries.push(textBtn('edit-isle-'+i,TreePalm,'Insel '+(i+1),'secondary full'))
    for(const r of map.routes)if(r.kind==='river')entries.push(textBtn('river-'+r.id,Waves,'Fluss · '+(r.knots??r.points).length+' Punkte','secondary full'))
    content='<span hidden data-tool-info="Klick bearbeitet eine Geländeform. Ziehen malt. Mit Strg kannst du direkt auf einer Form beginnen."></span>'+
      (entries.length?fold('terrain-forms','Geländeformen · '+entries.length,entries.join('')):'')+content
  }
  if (tool === 'water' || tool === 'terrain')
    content += textBtn('island-open', TreePalm, 'Insel erstellen', 'secondary full')
  if (started && content.includes('data-a="finish"')) {
    const minimum = ['woods','grassland','clearing','pond'].includes(mode) ? 3 : 2
    if (count < minimum) {
      const remaining = minimum-count
      const next = remaining === 1 ? 'Noch 1 Punkt' : 'Noch '+remaining+' Punkte'
      content = content.replace(/data-a="finish">[\s\S]*?<\/button>/, 'data-a="finish" disabled title="Weitere Punkte auf der Karte setzen">'+icon(PenTool,16)+next+'</button>')
    }
  }
  return content + (hint ? '<span hidden data-tool-info="'+esc(hint)+'"></span>' : '')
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
  if (k === 'station')
    return range('Bahnsteiglänge','w',d.w,12,100,' m',undefined,scale) +
      range('Tiefe','d',d.d,6,26,' m',undefined,scale) +
      range('Dachhöhe','h',d.h,4,14,' m',undefined,scale) +
      (('attached' in d && d.attached) || (!('kind' in d) && dims.align) ? '' : range('Drehung','rotate',d.rotate,0,360,'°'))
  const service = ['parking', 'fuel', 'konbini'].includes(k)
  let body = range('Breite', 'w', d.w, service ? 18 : 5, 80, ' m', undefined, scale)
  if (k !== 'tree') body += range('Tiefe', 'd', d.d, service ? 14 : 5, 80, ' m', undefined, scale)
  if (k !== 'plaza' && k !== 'parking')
    body += range('Höhe', 'h', d.h, service ? 6 : 4, service ? 20 : 126, ' m', undefined, scale)
  body += range('Drehung', 'rotate', d.rotate, 0, 360, '°')
  return body
}
function sectionButton(section?: number) {
  return textBtn('section', Spline, section === undefined ? 'Abschnitt glätten' : 'Glätten abbrechen',
    (section === undefined ? 'secondary' : 'primary') + ' full') +
    (section === undefined ? '' : '<p class="hint">' +
      (section < 0 ? 'Klicke den ersten Anker an.' : 'Von Punkt ' + (section + 1) + ' bis zum nächsten gewählten Anker.') + '</p>')
}
export function editLine(r:Route, scale:number, side:string, magnet:boolean, section?:number, shape:'bezier'|'straight'|'tangent'='bezier') {
  const len = r.points.slice(1).reduce((d,v,i) => d + Math.hypot(v.x-r.points[i].x,v.z-r.points[i].z), 0)
  const snaps = ['road','foot','bike','rail'].includes(r.kind)
  const title = {bezier:'Bézier',straight:'Gerade',tangent:'Tangente'}[shape]
  const step = side ? '<div class="extension" role="status">'+icon(shape==='straight'?MoveRight:shape==='bezier'?PenTool:Spline,17)+
    (side==='first'?'Start':'Ende')+' · '+title+btn('extend-done', X, 'Verlängern abbrechen · Esc')+'</div>'+
    '<small>'+(shape==='straight'?'Ziel anklicken. Shift rastet in 45°-Schritten ein.':shape==='tangent'?'Ziel setzen. Der Anschluss folgt der bisherigen Richtung.':'Ziel setzen und ziehen, um die Kurve zu formen.')+'</small>' : ''
  return '<div class="lb-line route-status"><div class="line"><strong>'+ (len*scale).toFixed(1)+' m</strong><small>'+
    knots(r).length+' Anker</small>'+(snaps?snapOptions(magnet,r.kind):'')+'</div>'+step+
    (section !== undefined ? sectionButton(section) : '')+'</div>'
}
function snapLabel(kind:string){
 return kind==='rail'?'Gleisfang':kind==='road'?'Straßenfang':'Wegfang'
}
export function snapOptions(on:boolean,kind:string){
 const label = snapLabel(kind)
 const tip = label + (on ? ' ausschalten · Tab wechselt das Ziel · Strg + Klick startet eine neue Linie' : ' einschalten')
 return '<button class="action secondary lb-magnet '+(on?'enabled':'')+'" aria-pressed="'+on+'" data-tip="'+tip+'" data-a="magnet">'+icon(Magnet,15)+label+'</button>'
}
export function selection(o: Entity, map: Project, active = 0, entrance?: Entrance, xray = false, built?:import('./paths').Section[]) {
  const scale = map.settings.size / 1000
  if('points' in o&&o.shape){
    const i=Math.min(active,o.knots!.length-1),k=o.knots![i]
    if(o.shape==='beach')return '<div class="lb-line"><strong>Strand · Punkt '+(i+1)+' / '+o.knots!.length+'</strong><small>Gelb ändert die Landbreite, Blau die Flachwasserzone. Das Profil gilt für diesen Punkt.</small></div>'+
      beachControls(k.width!*scale,k.shelf!*scale,k.drop!*scale)+toggle('Palmen am Strand','palms',!!o.palms)+textBtn('beach-all',MoveHorizontal,'Profil auf alle Punkte anwenden','secondary full')+
      toggle('Automatische Tangenten','smooth',o.smooth!==false)+textBtn('delete',Trash2,'Strand entfernen','danger full')
    const ridge=o.shape==='ridge',peak=k.peak??o.rise??80
    const top=o.knots!.reduce((v,k)=>Math.max(v,k.peak??o.rise??80),1)
    const outline=o.knots!.map((p,j)=>'<button data-a="landnode-'+j+'" aria-pressed="'+(j===i)+'" aria-label="Punkt '+(j+1)+'" style="--level:'+Math.round((p.peak??o.rise??80)/top*100)+'%"><span>'+(j+1)+'</span></button>').join('')
    return '<div class="land-card"><strong>'+(ridge?'Gipfel ':'Punkt ')+(i+1)+' / '+o.knots!.length+info('Anker ziehen zum Formen. Umschalt zieht die ganze Fläche.')+'</strong><div class="land-nodes '+(ridge?'ridge':'')+'">'+outline+'</div></div>'+
      (ridge?range('Gipfel '+(i+1),'peak',peak,0,460,' m',undefined,scale)+textBtn('level-peaks',MoveHorizontal,'Höhe auf alle Gipfel anwenden','secondary full')+
        range('Flankenradius','w',o.w,15,350,' m',undefined,scale)+range('Flankenprofil','flank',o.flank??165,70,350,'')+
        range('Felsstruktur','ruggedness',o.ruggedness??100,0,150,'%'):
       o.shape==='pond'?range('Seetiefe','depth',o.depth??7,1,35,' m',undefined,scale)+range('Uferbreite','bank',o.bank??9,2,80,' m',undefined,scale):
       ['park','woods','grassland'].includes(o.shape)?range('Dichte','cover',o.cover??75,5,100,'%'):'')+
      (['ridge','woods','park'].includes(o.shape)?textBtn('landform-dice',Dices,ridge?'Felsstruktur variieren':'Verteilung variieren','secondary full'):'')+
      toggle('Automatische Tangenten','smooth',o.smooth!==false)+
      textBtn('delete',Trash2,zoneLabels[o.shape]+' entfernen','danger full')
  }
  if (o.kind === 'tunnel')
    return (
      '<div class="route-label">Tunnelverlauf · '+knots(o).length+' Anker '+info('Ziehe A oder B, um das Portal zu versetzen. Blaue Griffe formen die Kurve. Alt löst die Kopplung.')+'</div>'+
      textBtn('tunnel-split',Plus,'Zwischenpunkt einfügen','secondary full')+
      tunnelControls(o,scale) +
      toggle('X-Ray · X', 'xray', xray) +
      `<div id="tunnel-profile">${tunnelProfile(map, o)}</div>` +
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
      fold('river-shape', 'Profil für den ganzen Fluss',
        '<div class="river-shapes">'+['Bach','Fluss','Strom'].map((v,j)=>'<button data-a="river-size-'+j+'">'+v+'</button>').join('')+'</div>'+
        '<small>Ersetzt Breite, Tiefe und Uferbreite entlang des gesamten Verlaufs.</small>') +
      riverSettings(o, scale) +
      toggle('Kurven glätten', 'smooth', o.smooth !== false) +
      fold('tips','Bedienung','<small>Die türkisen Griffe steuern die Breite. Halte Alt, um benachbarte Punkte einzubeziehen. Blaue Griffe formen die Kurve. Über die Pfeile unten wechselst du den aktiven Anker.</small>') +
      textBtn('delete', Trash2, 'Löschen', 'danger full')
    )
  }
  if ('x' in o && isPlot(o.kind)) return plantingOptions(o.kind,o,scale) +
    fold('tips','Bedienung','<small>Der mittlere Griff skaliert alle Achsen gemeinsam. X, Y und Z ändern eine einzelne Achse. Der grüne Griff dreht die Fläche.</small>') +
    textBtn('delete',Trash2,'Entfernen','danger full')
  if (o.kind === 'station') {
    const owner=map.routes.find(r=>r.kind==='rail' && r.id && r.id===o.attached)
    const stop=owner && platforms(map,owner).find(s=>s.o===o)
    const status=stop ? 'Gleis '+(stop.lane+1)+' · '+((o.dwell??8)>0?'Planhalt':'Durchfahrt') : 'Ohne Gleisanschluss'
    return '<div class="rail-status">'+icon(TrainFront,17)+status+'</div>'+
      (stop&&o.dwell!==0?textBtn('rail-wait',Footprints,'Am Bahnsteig warten','secondary full'):'')+
      stationOptions(map,o)+amenities(o)+
      '<label class="rail-name">Bahnhofsname<input class="entry" data-k="label" maxlength="60" placeholder="Bahnhof" value="'+esc(o.label??'')+'"></label>'+
      range('Aufenthalt','dwell',o.dwell??8,0,120,' s')+
      (stop?textBtn('station-flip',MoveHorizontal,'Bahnsteigseite wechseln','secondary full'):
        textBtn('station-connect',Magnet,'An nächstes Gleis setzen','secondary full'))+
      '<span hidden data-tool-info="Ziehe den Bahnhof am Gleis entlang oder verschiebe die türkisfarbenen Endgriffe einzeln. Bei 0 s Aufenthalt fahren die Züge durch."></span>'+
      dimensions({...o,rotate:(o.angle*180/Math.PI+360)%360},o.kind,scale)+
      (entrance ? entranceOptions(o,entrance,map):'')+
      choice('Nutzung','role',o.role??'service',roles)+
      textBtn('quests', RouteIcon, 'Questlinien', 'secondary full')+
      textBtn('delete',Trash2,'Bahnhof entfernen','danger full')
  }
  const stalls=o.kind==='parking'?parkingStallRows(o,1/scale).reduce((sum,row)=>sum+row.count,0):0
  const body =
    'points' in o
      ? o.kind === 'road' || o.kind === 'rail'
        ? networkOptions(o.kind, o, o.w, scale, false, o.kind === 'road' && map.objects.some((item) => item.source === o.id))
        : o.kind === 'foot' || o.kind === 'bike' ? pathOptions(o, o.kind, o.w, scale, false, (o.trail
          ? toggle('Bänke am Weg','seats',map.objects.some(item=>item.kind==='bench'&&item.zone===o.id)) : '') +
          (o.recipe ? fold('trail-recipe','Wegenetz bearbeiten',range('Nebenwege','branchCount',o.recipe.branches,0,6,'')+
            waySeed(o.recipe.seed)+routeHelp(textBtn('reroute',RotateCw,'Netz neu berechnen','secondary full'),
              'Ersetzt alle Wege dieser Gruppe einschließlich manueller Änderungen. Strg Z stellt sie wieder her.')) : '')) +
          fold('path-profile', 'Höhenprofil', profileChart(map, o, built))
        : range('Breite', 'w', o.w, o.kind === 'pier' ? 1 : 6, 56, ' m', undefined, scale)
      : dimensions(
          { ...o, rotate: ((Math.round((o.angle * 180) / Math.PI) % 360) + 360) % 360 },
          o.kind,
          scale,
        )
  return (
    (o.kind==='parking'?'<div class="land-card"><strong>'+stalls+' Stellplätze</strong><small class="landnote">'+
      (!stalls?'Für Stellplätze mit Fahrgasse mindestens 11,9 m Tiefe einplanen. ' : '')+
      (entrance?.link?'Zufahrt am Gehweg angeschlossen.':'Keine freie Zufahrt. Fläche näher an einen geraden Straßenabschnitt und weiter weg von der Kreuzung ziehen.')+'</small></div>':'')+
    (o.kind==='stop'?toggle('Taxistand','taxi',!!o.taxi)+(o.taxi?'':range('Aufenthalt','dwell',o.dwell??6,4,30,' s')):'')+
    body +
    (o.kind === 'road'
      ? fold('road-add', 'An Straße platzieren', `<div class="road-add"><div class="edge-buttons">${[
          ['exit', Spline, 'Ausfahrt'],
          ['konbini', Store, 'Konbini'],
          ['fuel', Fuel, 'Tankstelle'],
          ['parking', SquareParking, 'Parken'],
          ['bus', BusFront, 'Bushalt'],['taxi',Car,'Taxi'],
        ]
          .map(
            ([key, im, label]) =>
              `<button data-a="dock-${key}">${icon(im as IconNode, 18)}${label}</button>`,
          )
          .join('')}</div></div>`)
      : '') +
    ('x' in o && ['house','shop','tower','plaza','fuel','konbini'].includes(o.kind)?amenities(o):'')+
    (entrance && 'x' in o ? entranceOptions(o, entrance, map) : '') +
    (o.kind === 'rail' ? railPanel(map,o) : '') +
    ('points' in o
      ? ''
      : !('points' in o) &&
          ['house', 'tower', 'shop', 'konbini', 'fuel', 'parking', 'station', 'stop', 'plaza'].includes(
            o.kind,
          )
        ? architecture(o, map)
        : '<p class="hint">Ziehe das Objekt zum Verschieben.</p>') +
    ('points' in o ? fold('tips','Bedienung','<small>Mit + am Start oder Ende wählst du den Anschluss. Ziehe zwischen zwei Ankern am kleinen Plus, um einen Punkt einzufügen.'+
        (o.kind==='road'?' Die türkise Raute verschiebt eine Kreuzung. Beim Heranzoomen lassen sich die Zufahrten einzeln formen.':'')+'</small>') : '') +
    textBtn('delete', Trash2, 'Löschen', 'danger full')
  )
}
export const projectMenu = (example=false, testing=false) =>
  [
    textBtn('rename', Pencil, 'Umbenennen'),
    testing ? '' : textBtn('new', MapPlus, 'Leere Karte'),
    testing ? '' : textBtn('open', FolderOpen, 'Projekt öffnen…'),
    example ? textBtn('traffic-example', testing ? CornerUpRight : BusFront, testing?'Zurück zum Projekt':'Lindenhafen testen') : '',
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
    ['map-image',MapIcon,'Gesamtkarte','PNG · Norden oben · alle Kacheln'],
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
        ['Kamera bewegen', 'W A S D'],['Gelände / Wasser', 'G / U'],
        ['Inselgenerator / Tunnel-X-Ray', 'I / X'],
        ['Straßen & Wege / Bahn', 'L / B'],
        ['Gebäude / Wald', 'J / F'],
        ['Charaktere / Referenz', 'N'],
        ['Plätze / Radierer', 'P / E'],
        ['Drehen / Entfernen', 'R / Entf'],
        ['Linie abschließen', 'Enter'],
        ['Letzten oder aktiven Anker entfernen', 'Rücktaste'],
        ['Menü am aktiven Endpunkt', 'Enter'],
        ['Richtung in 45°-Schritten', 'Shift + Ziehen'],
        ['Nächster Abschnitt', 'Endpunkt anklicken'],
        ['Asset drehen', 'Shift + Scrollen'],
        ['Asset skalieren', 'Strg + Scrollen'],
        ['Abbrechen', 'Esc'],
        ['Einpassen', '0'],
        ['Rückgängig / Wiederholen', 'Strg Z / Y'],
        ['Projekt speichern', 'Strg S'],
      ]
    : [
        ['Kamera drehen', 'Rechts ziehen'],
        ['Kamera verschieben', 'Im freien Raster ziehen'],
        ['Auf der Karte verschieben', 'Leertaste + Ziehen'],
        ['Flussbreite ändern', 'U → Breite'],
        ['Zoomen', 'Mausrad oder zwei Finger'],
        ['Auswählen', 'Objekt anklicken'],
        ['Asset drehen / skalieren', 'Shift / Strg + Scrollen'],
        ['Strecken bauen', 'Klicken, ziehen, Enter'],
        ['Kurve verlängern', 'Start oder Ende anklicken'],
        ['Anker wählen', 'Pfeile in der Kurvenleiste'],
        ['Abschnitt glätten', 'Strecke wählen → zwei Anker'],
        ['Tunnel durch einen Berg', 'L → Tunnel → A und B setzen'],
        ['Insel anlegen', 'I → Kontur → Enter → Übernehmen'],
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
export const looks = { land: 'Natur', white: 'Whitebox', shaded:'Whitebox Farbe', contour: 'Topografie', heat: 'Verkehr' }
export const timecode = (h: number) =>
  String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor(h * 60) % 60).padStart(2, '0')
export function lookPanel(view: { look: keyof typeof looks; hour: number; cycle: boolean }) {
  return `<div class="menuhead">Darstellung</div><div class="look-grid">${Object.entries(looks)
    .map(
      ([k, label]) =>
        `<button data-a="look-${k}" aria-pressed="${k === view.look}" class="${k === view.look ? 'selected' : ''}"><i class="swatch ${k}"></i>${label}</button>`,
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
  map: Project,
  scale: number,
  closed: boolean,
  editing: number,
  section?: number,
) {
  const buttons = shapes
  const hint = shape === 'pen' ? 'Punkte setzen, für Kurven ziehen. Ab drei Punkten siehst du die Vorschau. Mit dem Haken übernimmst du die Insel.'
    : shape === 'free' ? 'Umriss frei zeichnen. Die Vorschau reduziert ihn auf wenige Anker.'
      : 'Ziehe eine Fläche auf oder klicke zwei gegenüberliegende Ecken an.'
  const choose = `<div class="subtools shapes">${buttons.map(([k, im, name]) => `<button data-a="shape-${k}" class="${k === shape ? 'picked' : ''}">${icon(im, 20)}${name}</button>`).join('')}</div>`
  const summary = preview
    ? `<div class="island-preview"><strong>${icon(TreePalm, 18)} Vorschau</strong><span>${(preview.area / 10000).toLocaleString('de-DE', { maximumFractionDigits: 2 })} ha · ${preview.count} ${opts.foliage==='palm'?preview.count===1?'Palme':'Palmen':preview.count===1?'Baum':'Bäume'}</span></div>`
    : ''
  return (
    (closed ? summary + '<p class="hint">' + (editing >= 0 ? 'Insel ' + (editing+1) : 'Neue Insel') +
      ' · ' + count + ' Anker. Weiße Punkte verschieben, blaue Griffe ziehen. + teilt die Kurve.</p>' +
      sectionButton(section) + (count > 3 ? textBtn('island-remove', Minus, 'Anker entfernen', 'secondary full') : '')
    : choose + `<p class="hint">${hint}${!count && map.islands?.length ? ' Klicke zum Bearbeiten auf die Inselnummer in der Karte.' : ''}</p>` +
      (!count ? (map.islands ?? []).map((layer,i) => textBtn('island-edit-'+i, PenTool,
        'Insel ' + (i+1) + ' bearbeiten · ' + layer.knots.length + ' Anker', 'secondary full')).join('') : '')) +
    `<div class="line"><label for="islandSeed">Insel-Seed</label><div class="seed"><input type="number" aria-label="Insel-Seed" id="islandSeed" data-k="islandSeed" min="0" max="999999" value="${opts.seed}">${btn('island-dice', Dices, 'Neuer Insel-Seed', '', 17)}</div></div>` +
    range('Küstenvariation', 'variation', opts.variation, 0, 100) +
    range('Max. Höhe', 'peak', opts.peak, 5, 180, ' m', undefined, scale) +
    range('Strandbreite', 'beach', opts.beach, 4, 50, ' m', undefined, scale) +
    choice('Bewuchs','foliage',opts.foliage??'mixed',{palm:'Palmen',mixed:'Mischwald'})+range('Pflanzdichte', 'trees', opts.trees, 0, 100) +
    (preview
      ? textBtn('island-apply', Check, 'Insel übernehmen', 'primary full') +
        textBtn('island-clear', X, 'Vorschau verwerfen', 'secondary full') +
        `<p class="hint">Die gestrichelte Linie zeigt deine Kontur. ${preview.protected ? 'Bestehende Bauwerke und Strecken bleiben geschützt. Dadurch kann die Insel mit dem Ufer verbunden sein.' : 'Du kannst den Seed wechseln und die Küste vor dem Übernehmen vergleichen.'}</p>`
      : (count >= 3 ? textBtn('island-preview', Eye, 'Vorschau', 'primary full') : '') +
        (count
          ? textBtn('island-clear', X, 'Kontur löschen', 'secondary full')
          : map.islandRecipe && !map.islands?.length
            ? textBtn('island-restore', RotateCw, 'Alte Kontur als Vorlage', 'secondary full')
            : ''))
  )
}

const shapes: [IslandShape, IconNode, string][] = [
  ['pen', PenTool, 'Bézier'], ['free', Lasso, 'Freihand'],
  ['ellipse', CircleDashed, 'Ellipse'], ['rectangle', SquareDashed, 'Rechteck'],
]

export function groupOf(kind: Mode) {
  return (Object.keys(subtools) as Tool[]).find(t => (subtools[t] as readonly string[]).includes(kind)) ?? 'select'
}

function curveTools(curve:Route, active:number, extending:string, section?:number) {
  if (extending || section !== undefined) {
    const status = extending ? (extending === 'first' ? 'Start' : 'Ende') + ' verlängern' :
      section === -1 ? 'Ersten Anker wählen' : 'Ab Anker ' + (section! + 1) + ' · Ziel wählen'
    return '<span role="status" class="curve-step">'+icon(extending ? PenTool : Spline, 17)+status+'</span>'+
      btn(extending ? 'extend-done' : 'section', X, 'Abbrechen · Esc')
  }
  const anchors = knots(curve)
  const count = anchors.length
  const i = Math.max(0, Math.min(active, count - 1))
  const first = anchors[0], last = anchors.at(-1)
  const endpoint = !curve.shape && curve.kind!=='tunnel' && first && last && Math.hypot(first.x - last.x, first.z - last.z) > .5 &&
    (i === 0 || i === count - 1) ? (i === 0 ? 'Start' : 'Ende') : ''
  const index = (i + 1) + ' / ' + count
  const marker = endpoint ?
    '<button data-a="curve-endpoint" class="curve-tip" data-tip="Anschluss wählen · Enter" aria-label="'+
    endpoint+' · Anker '+index+' · Anschluss wählen" aria-keyshortcuts="Enter">'+endpoint+icon(Plus, 15)+'</button>' :
    '<span class="anchor-number" aria-label="Anker '+index+'">'+index+'</span>'
  const min = curve.shape && curve.shape !== 'ridge' && curve.shape!=='beach' ? 3 : 2
  const reduce = curve.shape ? '' : btn(curve.kind === 'river' ? 'simplify-stream' : 'reduce-curve', Waypoints, 'Anker der Kurve reduzieren')
  const remove = curve.kind==='tunnel' && (i===0||i===count-1)
    ? btn('tunnel-split',Plus,'Zwischenpunkt am Portal einfügen') :
    count > min ? btn('remove-knot', Minus, 'Anker '+(i+1)+' entfernen · Rücktaste') :
    '<button class="ico" disabled aria-label="Mindestens '+min+' Anker erforderlich" title="Mindestens '+min+' Anker erforderlich">'+icon(Minus)+'</button>'
  return '<div class="anchor-nav" role="group" aria-label="Aktiven Anker wählen">'+
    btn('curve-prev-node', ChevronLeft, 'Vorheriger Anker')+'<span aria-live="polite">'+marker+'</span>'+
    btn('curve-next-node', ChevronRight, 'Nächster Anker')+'</div>'+div+
    btn('section', Spline, 'Abschnitt glätten · Zwei Anker wählen')+
    btn('straighten', RotateCw, 'Tangenten an Anker '+(i+1)+' zurücksetzen')+(count > 2 ? reduce : '')+div+remove
}

export function quickTools(tool: Tool, mode: Mode, selected: Entity | null, s: {
  count: number; line: boolean; extending: string; section?: number; magnet: boolean; active?: number
  shape: IslandShape; closed: boolean; preview: boolean; ref: boolean; person: boolean; running: boolean
}) {
  const strip=el('#curvebar')
  const curve=selected&&'points' in selected?selected:undefined
  const focused = strip.querySelector<HTMLElement>('[data-a]:focus-visible')?.dataset.a
  strip.hidden = !curve
  strip.innerHTML = curve ? curveTools(curve, s.active ?? 0, s.extending, s.section) : ''
  if (focused && curve) strip.querySelector<HTMLElement>('[data-a="'+focused+'"]')?.focus({preventScroll:true})
  const panel = el('#quick')
  const group = selected ? groupOf(editorMode(selected)) : tool
  panel.dataset.group = group
  panel.setAttribute('aria-label', groups[group][0] + ' · Schnellwerkzeuge')
  const tools: string[] = []
  function add(action: string, icon: IconNode, label: string, active = false) {
    tools.push(btn('quick-' + action, icon, label, active ? 'picked' : '', 19))
  }
  const divider = () => tools.push(div)
  const section = () => add('section', Spline, s.section === undefined ? 'Abschnitt glätten' : 'Glätten abbrechen', s.section !== undefined)
  if(selected?.kind==='tunnel'){
    add('portal-a',PenTool,'Ab Portal A weiterzeichnen')
    add('portal-b',PenTool,'Ab Portal B weiterzeichnen')
    divider()
    add('connect-portals',Magnet,'Portale an Netz anschließen')
    add('xray',ScanLine,'Tunnel durch Gelände sehen')
  } else if (!selected && tool==='road' && mode==='tunnel' && s.count){
    if(s.count<2)add(dims.tunnelCurve?'tunnel-direct':'tunnel-curve',dims.tunnelCurve?Cylinder:PenTool,dims.tunnelCurve?'Geraden Tunnel zeichnen':'Bézier-Tunnel zeichnen')
    if(dims.tunnelCurve && s.count>=2)add('finish',Check,'Tunnel übernehmen')
    add('undo',Undo2,'Letzten Anker entfernen')
    add('cancel',X,'Tunnel verwerfen')
  } else if (selected && 'points' in selected) {
    if (selected.kind==='rail') add('station-place',TrainFront,'Bahnhof an dieser Strecke platzieren')
    add('mode-' + editorMode(selected), PenTool, names[editorMode(selected)][0] + ' neu zeichnen')
    divider()
    if(selected.kind==='river')add('mode-riverEdit',MoveHorizontal,'Breite anpassen')
    if(selected.kind==='road'||selected.kind==='rail')add('mode-tunnel',Cylinder,'Tunnel zeichnen')
    if (s.extending) add('extend-done', Check, 'Verlängern beenden')
  } else if (tool === 'island') {
    if (s.closed) {
      section()
      if (s.count > 3) add('island-remove', Minus, 'Aktiven Anker entfernen')
      divider()
      if (s.preview) add('island-apply', Check, 'Insel übernehmen', true)
    } else {
      for (const [k, icon, label] of shapes) add('shape-' + k, icon, label, s.shape === k)
      if (s.count >= 3) add('island-preview', Eye, 'Kontur schließen')
    }
    if (s.count) add('island-clear', X, 'Kontur verwerfen')
  } else if (tool === 'people') {
    add('npc-list', UsersRound, 'NPCs', !s.ref)
    add('npc-ref', PersonStanding, 'Referenzfigur platzieren', s.ref)
    if (s.person && !s.ref) {
      divider()
      add('npc-home', House, 'Wohnhaus wählen')
      add('npc-goal', LocateFixed, 'Tagesziel wählen')
    }
  } else if (group === 'select' || group === 'pan') {
    add('fit', Maximize, 'Karte einpassen')
    add('north', Navigation, 'Nach Norden ausrichten')
    add('walk', PersonStanding, 'Begehmodus')
    if (group === 'pan') {
      divider()
      add('in', Plus, 'Vergrößern')
      add('out', Minus, 'Verkleinern')
    }
  } else {
    for (const k of subtools[group]) add('mode-' + k, names[k][1], names[k][0], !selected && mode === k)
    if (s.line && s.count) {
      divider()
      if (s.count >= 2) add('finish', Check, 'Linie abschließen')
      add('undo', Undo2, 'Letzten Anker zurücknehmen')
      add('cancel', X, 'Linie verwerfen')
    }
  }
  if (group==='rail' && !s.count && !s.extending) add('traffic',s.running?Pause:Play,s.running?'Pausieren':'Simulation starten',s.running)
  if ((group === 'road' || group === 'rail') && (s.line || (selected && 'points' in selected && selected.kind !== 'tunnel'))) {
    divider()
    add('magnet', Magnet, snapLabel(selected?.kind??mode)+' '+(s.magnet ? 'ausschalten' : 'einschalten'), s.magnet)
  }
  panel.innerHTML = tools.filter((t, i) => t !== div || i < tools.length - 1 && tools[i+1] !== div).join('')
  positionQuick()
}

function positionQuick() {
  const bar = el('#tools'), panel = el('#quick')
  if (!panel.dataset.group) return
  const anchor = act('tool-' + panel.dataset.group).getBoundingClientRect()
  const main = el('main').getBoundingClientRect(), rail = bar.getBoundingClientRect()
  const row = innerWidth < 700
  const x = anchor.left + anchor.width / 2, y = anchor.top + anchor.height / 2
  panel.hidden = row ? x < rail.left || x > rail.right : y < rail.top || y > rail.bottom
  if (panel.hidden) return
  const left = row ? Math.max(6, Math.min(x - panel.offsetWidth / 2, main.width - panel.offsetWidth - 6)) : rail.right + 10
  const top = row ? rail.top - main.top - panel.offsetHeight - 9 :
    Math.max(8, Math.min(y - main.top - panel.offsetHeight / 2, main.height - panel.offsetHeight - 8))
  panel.style.left = left + 'px'
  panel.style.top = top + 'px'
  panel.style.setProperty('--pin', (row ? x-left : y-main.top-top) + 'px')
}

function amenities(o:Item){
  return '<strong>Umfeld anlegen</strong><div class="hub-actions">'+
    '<button data-a="amenity-walk" title="Weg mit automatischer Treppe">Zuweg</button>'+
    '<button data-a="amenity-parking">Parkplatz</button>'+
    (['station','konbini','shop'].includes(o.kind)?'<button data-a="amenity-bus">Bushalt</button><button data-a="amenity-taxi">Taxistand</button>':'')+'</div>'
}
function stationOptions(m:Project,o:Item) {
  const owner=stationOwner(m,o)
  if(!owner)return ''
  const base=owner.tracks??1
  const nearby=nearbyLines(m,o)
  return '<div class="hub"><div class="line"><strong>Bahnhofsgleise</strong><small>'+base+' auf der Strecke</small></div>'+
    '<div class="hub-actions">'+[0,1,2,3].map(n=>'<button data-a="station-extra-'+n+'" aria-pressed="'+(n===(o.extra??0))+'">'+(base+n)+'</button>').join('')+'</div>'+
    fold('hub-lines','Weitere Strecken · '+(o.lines?.length??0),nearby.length?
      nearby.map(r=>'<button class="action secondary full" data-a="station-line-'+r.id+'">'+
        (o.lines?.includes(r.id!)?'✓ ':'+ ')+'Strecke '+(m.routes.filter(a=>a.kind==='rail'&&!a.yard).indexOf(r)+1)+' · '+Math.round(nearest(o,r).d*m.settings.size/1000)+' m</button>').join(''):
        '<small>Zeichne ein zweites Gleis in der Nähe. Bis 115 Karteneinheiten sind weitere Halte möglich.</small>')+'</div>'
}
function railPanel(m:Project, route?:Route) {
  const lines=route?[route]:m.routes.filter(r=>r.kind==='rail'&&!r.yard)
  if(!lines.length)return '<p class="hint">Zeichne Gleise. Mit „Simulation“ starten die Züge auch ohne Bahnhöfe.</p>'
  const stops=lines.flatMap(r=>platforms(m,r)).filter((s,i,a)=>a.findIndex(v=>v.o===s.o)===i)
  const list=stops.map(({o,lane})=>
    '<button data-a="station-pick-'+o.id+'"><i></i><span>'+esc(stationName(o))+'</span><small>Gl. '+(lane+1)+' · '+(o.dwell??8)+' s</small></button>').join('')
  return '<div class="rail-panel"><div class="line"><strong>'+icon(TrainFront,16)+' Bahnhöfe'+
    (list?'':info('Züge wenden automatisch am Streckenende.'))+'</strong><small>'+stops.length+' verbunden</small></div>'+
    (list?'<div class="rail-list">'+list+'</div>':'')+
    (route ? textBtn('station-place',Plus,'Bahnhof platzieren','secondary full') : '')+
    (!stops.length && lines.length===1 ? textBtn('station-pair',TrainFront,'Zwei Endbahnhöfe anlegen','secondary full'):'')+
    '</div>'
}

function treeMix() {
  return choice('Baumarten','canopy',dims.canopy,{mixed:'Mischwald',pine:'Nadelbäume',leaf:'Laubbäume',palm:'Palmen'})
}
function plantingOptions(kind:string,v:Item|typeof dims,scale:number) {
  const hedge=kind==='hedge', field=kind==='field'
  const angle='angle' in v?degrees(v.angle):v.rotate
  const options=field?crops:meadows, key=field?'crop':'meadow'
  const active=field?v.crop??'grain':v.meadow??'wild'
  const swatches=Object.entries(options).map(([id,label])=>
    '<button data-a="plant-'+key+'-'+id+'" aria-pressed="'+(active===id)+'"><i class="'+id+'"></i>'+label+'</button>').join('')
  return (hedge?'':'<div class="plant-swatches">'+swatches+'</div>')+
    range(hedge?'Länge':'Breite','w',v.w,5,320,' m',undefined,scale)+
    range(hedge?'Breite':'Tiefe','d',v.d,hedge?1:5,hedge?16:320,' m',undefined,scale)+
    (field?range('Reihenabstand','rowGap',v.rowGap??4,2,12,' m',undefined,scale):'')+
    (hedge?'':range('Bewuchs','cover',v.cover??75,0,100))+
    (field && active==='soil'?'':range('Höhe','h',v.h,.2,hedge?16:6,' m',undefined,scale).replace('type="range"','step="0.1" type="range"'))+
    range('Drehung','rotate',Math.round(angle),0,360,'°')
}
export function transformBar(v:Item|typeof dims) {
  const pct=Math.round((v.assetScale??1)*100)
  const station='kind' in v && v.kind==='station'
  return '<div class="asset-tools"><div class="line"><strong>'+icon(MoveDiagonal2,16)+' Skalieren</strong>'+
    '<small id="asset-angle">'+Math.round('angle' in v?degrees(v.angle):v.rotate)+'°</small></div>'+
    '<div class="scale-tools">'+btn('size-less',Minus,'10 Prozentpunkte kleiner')+
    '<label><input id="asset-size" type="number" min="10" max="800" value="'+pct+'" aria-label="Skalierung in Prozent"> %</label>'+
    btn('size-more',Plus,'10 Prozentpunkte größer')+btn('size-reset',RotateCw,'Auf 100 % setzen')+'</div>'+
    '<small>'+(station?'Shift + Scrollen wechselt die Seite':'Shift + Scrollen dreht')+' · Strg + Scrollen skaliert</small></div>'
}
function optionGroup(label:string, html:string) {
  return '<div class="option-group" role="group" aria-label="'+esc(label)+'"><div class="menuhead">'+esc(label)+
    '</div><div class="lb-options">'+html+'</div></div>'
}

export function travelMenu(){
  const entries = (modes:[string,IconNode,string][]) => modes.map(([key,image,label])=>
    '<button data-a="ride-'+key+'">'+icon(image,19)+'<span>'+label+'</span></button>').join('')
  return optionGroup('Selbst steuern', entries([
    ['walk',PersonStanding,'Gehen'],['bike',Bike,'Fahrrad'],['car',Car,'Auto'],
    ['fly',Plane,'Freiflug'],['train',TrainFront,'Zug'],['ship',Ship,'Schiff'],
  ]))+optionGroup('Mitfahren', entries([['passenger',Armchair,'Zug'],['bus',BusFront,'Bus'],['taxi',Car,'Taxi']])+'<button data-a="bus-manager">'+icon(Spline,19)+'<span>Buslinien</span></button>')
}

export function endpointMenu(route:Route,first:boolean,canClose:boolean,stations?:ReturnType<typeof endpointStations>) {
  const row = (id:string,image:IconNode,title:string,detail:string,enabled=true)=>
    '<button data-a="tip-'+id+'" title="'+esc(detail)+'" aria-label="'+esc(title)+'" aria-description="'+esc(detail)+'"'+
    (enabled?'':' disabled')+'>'+icon(image,19)+'<span>'+esc(title)+'</span></button>'
  const branch = route.kind==='rail'?'Weiche':route.kind==='road'?'Abzweig':route.kind==='river'?'Flussarm':'Neuer Pfad'
  const draw = optionGroup(names[editorMode(route)][0]+' · '+(first?'Start':'Ende')+' verlängern',
    row('bezier',PenTool,'Bézier','Ziel setzen und ziehen')+
    row('tangent',Spline,'Tangente','Richtung am Anschluss beibehalten')+
    row('straight',MoveRight,'Gerade','Gerade Verbindung zum nächsten Anker'))
  const join = optionGroup('Anschließen',
    row('branch',GitBranch,branch,'Neue, eigenständig bearbeitbare Strecke beginnen')+
    (route.kind==='road'||route.kind==='bike'?row('foot',Footprints,'Gehweg','Gehweg am Anschluss beginnen'):'')+
    (route.kind==='river'?row('pier',Fence,'Steg','Am Wasser ansetzen'):'')+
    (route.kind==='rail'||route.kind==='road'?row('tunnel',Cylinder,'Tunnel','Am Anschluss das erste Portal setzen'):''))
  const loop = canClose ? '<div class="loop-row">'+row('close',CornerUpRight,'Kurve schließen','Beide Endpunkte verbinden')+'</div>' : ''
  if (stations) {
    const choices = row('station-halt',TramFront,'Haltepunkt',stations.halt?'Kurzen Bahnsteig am Gleisende anlegen':'Kein freier Abschnitt für einen Bahnsteig',!!stations.halt)+
      row('station-full',TrainFront,'Bahnhof',stations.station?'Bahnhof am Gleisende anlegen':'Kein Platz für das Bahnhofsgebäude',!!stations.station)+
      row('station-multi',TrainTrack,'Mehrgleisig',stations.multi?'Bahnhof mit Ausweichgleis anlegen':'Freier Platz für Bahnsteig und Weichen erforderlich',!!stations.multi)+
      (stations.existing?row('station-existing',GitBranch,'Bahnhof anbinden',stations.existing.label||'Vorhandenen Bahnhof anbinden'):'')
    const reason = !stations.halt && !stations.station && !stations.multi ? 'Hier fehlt freier Platz am Gleis. Verlängere die Strecke an Land.' :
      !stations.station ? 'Für einen Bahnhof ist mehr Platz am Gleis nötig.' :
      !stations.multi ? 'Für das Ausweichgleis brauchen beide Weichen Platz.' : ''
    return draw + join + optionGroup('Bahnhöfe',choices) + (reason?'<small class="endpoint-reason">'+reason+'</small>':'') + loop
  }
  return draw + join + (route.kind==='road'?optionGroup('Am Straßenrand platzieren',
    row('parking',SquareParking,'Parkplatz','Parkplatz an der Straße platzieren')+
    row('stop',BusFront,'Haltestelle','Bus an der Straße halten lassen')+
    row('house',House,'Haus','Gebäude zum Straßenrand ausrichten')):'') + loop
}
