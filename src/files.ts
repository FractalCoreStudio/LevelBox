import { busTarget, crops, meadows, isPlot, tileLandscapes, tileBiomes } from './model'
import {addLights} from './fixtures'
import { boundsOf } from './model'
import { jobs } from './people'
import { minWidth, maxWidth } from './rivers'
import { faces, roles, regions, styles, channels } from './model'
import { texture } from './display'
import { unrealScene } from './unreal'
import { Mesh, MeshStandardMaterial, DoubleSide, OrthographicCamera } from 'three'
import { type Project, clamp, lanes, stairModes, bases, parkingSides } from './model'
import type { View } from './view'
import { rawHeightmap, resolution } from './heightmap'
import { layers, build, type Layer } from './geometry'

export function readProject(text: string): Project {
  try {
    if (text.length > 32e6) throw Error()
    const p: Project = JSON.parse(text),
      s = p.settings
    if (String(p.format) === 'mapform-1') p.format = 'levelbox-1'
    const valid = (n: number, min: number, max: number) => Number.isFinite(n) && n === clamp(n, min, max)
    if(p.tiles!==undefined){
      if(!p.tiles)throw Error()
      const {left,right,top=0,bottom=0,plots}=p.tiles
      if(p.tiles.settings!==undefined){
        if(!p.tiles.settings||typeof p.tiles.settings!=='object'||Array.isArray(p.tiles.settings))throw Error()
        for(const [key,v] of Object.entries(p.tiles.settings)){
          if(!/^-?\d+,-?\d+$/.test(key)||!v||typeof v!=='object'||Array.isArray(v)||
            (v.seed!==undefined&&!valid(v.seed,0,999999))||
            (v.land!==undefined&&!['coast','mountains','valley','flat'].includes(v.land))||
            (v.landscape!==undefined&&(typeof v.landscape!=='string'||!Object.hasOwn(tileLandscapes,v.landscape)))||
            (v.biome!==undefined&&(typeof v.biome!=='string'||!Object.hasOwn(tileBiomes,v.biome)))||
            [v.density,v.relief,v.water].some(n=>n!==undefined&&!valid(n,0,100))||
            [v.trees,v.houses,v.roads].some(f=>f!==undefined&&typeof f!=='boolean'))throw Error()
        }
      }
      if(![left,right,top,bottom].every(n=>Number.isInteger(n)&&n>=0) ||
         (1+left+right)*(1+top+bottom)>25 || boundsOf(p).count>9)throw Error()
      if(plots && (!Array.isArray(plots)||!plots.some(([x,z])=>!x&&!z)||
         new Set(plots.map(a=>a.join(','))).size!==plots.length||
         !plots.every(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isInteger)&&valid(a[0],-left,right)&&valid(a[1],-top,bottom))))throw Error()
    }
    if(p.hour!==undefined&&!valid(p.hour,0,24))throw Error()
    const {min,max,nx,north,south,nz}=boundsOf(p)
    const point = ({ x, z }: { x: number; z: number }) => valid(x, min-1, max+1) && valid(z,north-1,south+1)
    const width = ({ w }: { w: number }) => valid(w, 1, 100)
    if (
      p.format !== 'levelbox-1' ||
      typeof p.name !== 'string' ||
      p.name.length > 64 ||
      !['flat', 'coast', 'valley', 'mountains'].includes(s.land) ||
      ![500, 1000, 2000, 4000].includes(s.size) ||
      typeof s.town !== 'boolean' ||
      ![s.relief, s.density, s.water].every((v) => valid(v, 0, 100)) ||
      !valid(s.seed, 0, 999999) ||
      p.heights.length !== (nz + 1)*(nx+1) ||
      !p.heights.every((v) => valid(v, -36, 390)) ||
      (s.maxSlope !== undefined && !valid(s.maxSlope, 5, 50)) ||
      (p.ground !== undefined &&
        (p.ground.length !== p.heights.length || !p.ground.every((v) => valid(v, -36, 390)))) ||
      p.routes.some((r) => r.kind === 'river') !== !!p.ground ||
      p.routes.length > 1000 ||
      p.objects.length > 15000 ||
      !p.objects.every(
        (o) =>
          (o.dwell === undefined || (o.kind === 'station' && valid(o.dwell, 0, 120)) || (o.kind==='stop'&&valid(o.dwell,4,30))) &&
          (o.taxi===undefined||o.kind==='stop'&&typeof o.taxi==='boolean') &&
          (o.face === undefined || (typeof o.face === 'string' && Object.hasOwn(faces, o.face))) &&
          (o.doorOffset === undefined || valid(o.doorOffset, -75, 75)) &&
          point(o) &&
          valid(o.w,.1,isPlot(o.kind)?320:100) &&
          valid(o.h,.1,200) &&
          valid(o.d,.1,isPlot(o.kind)?320:100) &&
          (o.assetScale===undefined || valid(o.assetScale,.1,8)) &&
          (o.yawOffset===undefined || valid(o.yawOffset,-7,7)) &&
          (o.crop===undefined || (typeof o.crop==='string' && Object.hasOwn(crops,o.crop))) &&
          (o.meadow===undefined || (typeof o.meadow==='string' && Object.hasOwn(meadows,o.meadow))) &&
          (o.cover===undefined || valid(o.cover,0,100)) &&
          (o.rowGap===undefined || valid(o.rowGap,2,12)) &&
          valid(o.angle, -50, 50) &&
          (o.palm===undefined||o.kind==='tree'&&typeof o.palm==='boolean')&&valid(o.style, 0, 1) &&
          (o.offset === undefined || valid(o.offset, -500, 500)) &&
          [
            'house',
            'tower',
            'shop',
            'plaza',
            'stop',
            'station',
            'tree',
            'field','meadow','hedge',
            'parking',
            'fuel',
            'konbini',
            'bench',
            'signpost',
            'lamp',
            'rock',
          ].includes(o.kind) &&
          !('points' in o),
      ) ||
      !p.routes.every(
        (r) =>
          ['road', 'pier', 'tunnel', 'rail', 'foot', 'bike', 'river'].includes(r.kind) &&
          [r.left, r.right].every(
            (l) =>
              l === undefined ||
              ((r.kind === 'road' || r.kind === 'rail') &&
                typeof l === 'string' &&
                Object.hasOwn(lanes, l)),
          ) &&
          (r.railings===undefined || r.kind==='foot' && ['none','left','right','both'].includes(r.railings)) &&
          (r.stairs === undefined ||
            (r.kind === 'foot' && typeof r.stairs === 'string' && Object.hasOwn(stairModes, r.stairs))) &&
          (r.grade === undefined || valid(r.grade, 1, 100)) &&
          (r.lift === undefined || valid(r.lift, 0, 20)) &&
          (r.base === undefined || (typeof r.base === 'string' && Object.hasOwn(bases, r.base))) &&
          (r.parking === undefined ||
            (typeof r.parking === 'string' && Object.hasOwn(parkingSides, r.parking))) &&
          (r.parkAngle === undefined || [30, 45, 60, 90].includes(r.parkAngle)) &&
          (r.cars === undefined || (r.kind === 'rail' && [1,2,3,4,5,6].includes(r.cars))) &&
          (r.tracks === undefined || [1, 2, 3, 4].includes(r.tracks)) &&
          (r.branch === undefined || typeof r.branch === 'boolean') &&
          (r.spacing === undefined || valid(r.spacing, 5, 100)) &&
          [r.startHeight, r.endHeight].every((h) => h === undefined || valid(h, 0, 60)) &&
          (r.kind === 'river'
            ? !!r.knots &&
              valid(r.w, minWidth, maxWidth) &&
              valid(r.bank ?? 18, 6, 64) && valid(r.beach??0,0,80) && ['natural','sand','rock','meadow'].includes(r.shore??'natural') &&
              valid(r.depth ?? 12, 2, 34) &&
              r.points.every((q) => q.width === undefined || valid(q.width, minWidth, maxWidth))
            : width(r)) &&
          r.points.length >= 2 &&
          r.points.every(point),
      )
    )
      throw Error()
    let cost = 0
    for (const r of p.routes)
      for (let i = 1; i < r.points.length; i++) {
        const a = r.points[i],
          b = r.points[i - 1]
        cost += 1 + Math.hypot(a.x - b.x, a.z - b.z) / 4
      }
    if (cost > 50000) throw Error()
    const id = (s: string) => typeof s === 'string' && /^[a-zA-Z0-9]{1,48}$/.test(s)
    if(!valid(s.datum??12,3,80)||!valid(s.coastWidth??52,4,150)||!valid(s.cliffs??18,0,100))throw Error()
    if(!valid(s.rangeWidth??100,25,150)||!valid(s.rolling??100,0,200)||
       !valid(s.riverWidth??0,0,100)||!valid(s.riverWinding??100,0,200))throw Error()
    if(p.maskedTrees&&(!Array.isArray(p.maskedTrees)||p.maskedTrees.length>15000||p.maskedTrees.some(o=>o.kind!=='tree'||(o.zone!==undefined&&!id(o.zone))||!point(o)||!valid(o.w,.1,100)||!valid(o.d,.1,100)||!valid(o.h,.1,200)||!Number.isFinite(o.style)||!Number.isFinite(o.angle))))throw Error()
    if(p.shapes&&(!Array.isArray(p.shapes)||p.shapes.length>120||!p.shapes.every(r=>
      r.id&&id(r.id)&&r.kind==='foot'&&['beach','ridge','park','court','pond','district','woods','grassland','clearing'].includes(r.shape??'')&&
      valid(r.flank??165,70,350)&&valid(r.ruggedness??100,0,150)&&
      (r.shape!=='pond'||valid(r.depth??7,1,35)&&valid(r.bank??9,2,80))&&
      (r.palms===undefined||r.shape==='beach'&&typeof r.palms==='boolean')&&valid(r.w,1,350)&&valid(r.rise??70,0,460)&&valid(r.cover??75,0,100)&&
      Array.isArray(r.points)&&r.points.length>=2&&r.points.length<=66000&&r.points.every(point)&&
      Array.isArray(r.knots)&&r.knots.length>=(r.shape==='ridge'||r.shape==='beach'?2:3)&&r.knots.length<=512&&(r.shape!=='beach'||[...r.knots,...r.points].every(p=>valid(p.width??0,.1,180)&&valid(p.shelf??0,.1,180)&&valid(p.drop??0,.01,35)))&&r.knots.every(k=>point(k)&&valid(k.peak??0,0,460)&&
        [k.incoming,k.outgoing].every(v=>v===undefined||valid(v.x,-1000,1000)&&valid(v.z,-1000,1000))))))throw Error()
    if(p.landDelta&&(!Array.isArray(p.landDelta)||p.landDelta.length>p.heights.length||p.landDelta.some(([i,d])=>
      !Number.isInteger(i)||i<0||i>=p.heights.length||!valid(d,-427,427))))throw Error()
    const label = (s: string) => typeof s === 'string' && s.length <= 60
    if(p.busLines!==undefined){
      const ids=new Set(p.objects.filter(busTarget).map(o=>o.id))
      if(!Array.isArray(p.busLines)||p.busLines.length>8||new Set(p.busLines.map(l=>l.id)).size!==p.busLines.length||
        !p.busLines.every(l=>id(l.id)&&label(l.name)&&l.name.trim()&&(l.enabled===undefined||typeof l.enabled==='boolean')&&
         Array.isArray(l.stops)&&l.stops.length>=2&&l.stops.length<=40&&new Set(l.stops).size===l.stops.length&&l.stops.every(k=>id(k)&&ids.has(k))))throw Error()
    }
    const ids = new Set<string>()
    for (const entity of [...p.routes, ...p.objects,...p.shapes??[]]) {
      if (entity.id) {
        if (!id(entity.id) || ids.has(entity.id)) throw Error()
        ids.add(entity.id)
      }
      if ('zone' in entity && entity.zone!==undefined && !id(entity.zone))throw Error()
      if ('generatedPlot' in entity && entity.generatedPlot!==undefined&&(!Array.isArray(entity.generatedPlot)||entity.generatedPlot.length!==2||!entity.generatedPlot.every(Number.isInteger)))throw Error()
      if (entity.architecture && !Object.hasOwn(styles, entity.architecture)) throw Error()
    }
    for (const o of p.objects) {
      if(o.extra!==undefined&&(o.kind!=='station'||![0,1,2,3].includes(o.extra)))throw Error()
      if(o.lines!==undefined && (o.kind!=='station'||!Array.isArray(o.lines)||o.lines.length>6||!o.lines.every(id)||new Set(o.lines).size!==o.lines.length))throw Error()
      if(o.parent!==undefined&&!id(o.parent))throw Error()
      if (o.attached !== undefined && !id(o.attached)) throw Error()
      if (
        (o.label !== undefined && !label(o.label)) ||
        (o.source && !id(o.source)) ||
        (o.role && !Object.hasOwn(roles, o.role))
      )
        throw Error()
    }
    for(const r of p.routes){
      if(r.boreTracks!==undefined&&(r.kind!=='tunnel'||![1,2,3,4].includes(r.boreTracks)))throw Error()
      if(r.interior!==undefined&&(r.kind!=='tunnel'||!['rail','road'].includes(r.interior)))throw Error()
      if(r.tunnelWays!==undefined&&!['none','foot','bike','both'].includes(r.tunnelWays))throw Error()
      if(r.shape||!valid(r.lightFrom??0,0,100)||!valid(r.lightTo??100,0,100)||r.trail&& !['hike','dirt'].includes(r.trail))throw Error()
      if(r.seed!==undefined&&!valid(r.seed,0,4294967295))throw Error()
      const plan=r.recipe
      if(plan&&(!r.trail||!r.group||!id(r.group)||!valid(plan.seed,0,999999)||!valid(plan.branches,0,6)||!Number.isInteger(plan.branches)||!['hike','dirt'].includes(plan.trail)||typeof plan.benches!=='boolean'||!valid(plan.w,1,16)||!Array.isArray(plan.stops)||plan.stops.length<2||plan.stops.length>32||!plan.stops.every(point)))throw Error()
      if(r.yard!==undefined && (r.kind!=='rail'||!id(r.yard)||!p.objects.some(o=>o.kind==='station'&&o.id===r.yard)))throw Error()
      if(r.accessFor!==undefined && (r.kind!=='foot'||!id(r.accessFor)))throw Error()
      if(r.deck!==undefined && (r.kind!=='pier'||!valid(r.deck,0,400)))throw Error()
      if(r.harbor!==undefined && (r.kind!=='pier'||!['quay','pier','finger','breakwater'].includes(r.harbor)))throw Error()
    }
    if (
      p.reference &&
      (!point(p.reference) || !valid(p.reference.cm, 120, 225) || !valid(p.reference.yaw, 0, 360))
    )
      throw Error()
    if (p.islands !== undefined && !Array.isArray(p.islands)) throw Error()
    for (const layer of p.islands ?? []) {
      const { cells, knots, planted, cleared } = layer
      if (!Array.isArray(cells) || cells.length % 3 || cells.length > p.heights.length * 3 ||
          !Array.isArray(knots) || knots.length < 3 || knots.length > 512 ||
          !Array.isArray(planted) || planted.length > 15000 || !planted.every(point) ||
          !Array.isArray(cleared) || cleared.length > 15000) throw Error()
      for (let i = 0; i < cells.length; i += 3)
        if (!Number.isInteger(cells[i]) || !valid(cells[i], 0, p.heights.length - 1) ||
            !valid(cells[i+1], -36, 390) || !valid(cells[i+2], -36, 390)) throw Error()
      for (const k of knots) {
        if (!point(k)) throw Error()
        for (const d of [k.incoming, k.outgoing])
          if (d && (!valid(d.x, -1001, 1001) || !valid(d.z, -1001, 1001))) throw Error()
      }
      for (const t of cleared)
        if (t.kind !== 'tree' || 'points' in t || !point(t) || !width(t) ||
            !valid(t.h, 1, 200) || !valid(t.d, .1, 100) || !valid(t.angle, -50, 50) ||
            !Number.isFinite(t.style) || (t.id !== undefined && !id(t.id))) throw Error()
    }
    const recipes = (p.islands ?? []).map(layer => layer.recipe)
    if (p.islandRecipe !== undefined) recipes.push(p.islandRecipe)
    for (const o of recipes) {
      if (
        !Number.isInteger(o.seed) ||
        !valid(o.seed, 0, 999999) ||
        !valid(o.variation, 0, 100) ||
        !valid(o.trees, 0, 100) || (o.foliage!==undefined&&!['palm','mixed'].includes(o.foliage)) ||
        !valid(o.peak, 5, 180) ||
        !valid(o.beach, 4, 50) ||
        !Array.isArray(o.outline) ||
        o.outline.length < 3 ||
        o.outline.length > 512 ||
        !o.outline.every(point)
      )
        throw Error()
    }
    if (p.people !== undefined) {
      if (!Array.isArray(p.people) || p.people.length > 128) throw Error()
      for (const n of p.people) {
        if (
          !id(n.id) ||
          ids.has(n.id) ||
          !label(n.name) ||
          !n.name.trim() ||
          typeof n.avatar !== 'string' ||
          !/^[a-zA-Z][a-zA-Z0-9_]{0,47}$/.test(n.avatar) ||
          typeof n.enabled !== 'boolean' ||
          typeof n.role !== 'string' ||
          !Object.hasOwn(jobs, n.role) ||
          ![n.home, n.goal].every((v) => v === '' || id(v)) ||
          !valid(n.cm, 120, 225) ||
          !valid(n.speed, 50, 350) ||
          ![n.start, n.end].every((v) => Number.isInteger(v) && valid(v, 0, 23))
        )
          throw Error()
        ids.add(n.id)
      }
    }
    if (p.quests && !Array.isArray(p.quests)) throw Error()
    for (const q of p.quests ?? [])
      if (!id(q.id) || !label(q.name) || !Array.isArray(q.steps) || !q.steps.every(id) || (q.notes!==undefined && (!Array.isArray(q.notes)||q.notes.length!==q.steps.length||q.notes.some(n=>typeof n!=='string'||n.length>200))) || (q.description!==undefined && (typeof q.description!=='string'||q.description.length>500))) throw Error()
    if (
      (s.country && !Object.hasOwn(regions, s.country)) ||
      (s.styleSet && !Object.hasOwn(styles, s.styleSet))
    )
      throw Error()
    for (const [key, v] of Object.entries(p.images ?? {}))
      if (
        !id(key) ||
        typeof v !== 'string' ||
        !/^data:image\/(png|webp|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(v)
      )
        throw Error()
    for (const r of [...p.routes, ...Object.values(p.profiles ?? {})]) {
      if (
        (r.lanes !== undefined && (!Number.isInteger(r.lanes) || !valid(r.lanes, 1, 8))) ||
        (r.forwardLanes !== undefined &&
          (!Number.isInteger(r.forwardLanes) ||
            !valid(r.forwardLanes, 1, Math.max(1, (r.lanes ?? 2) - 1)))) ||
        (r.region && !Object.hasOwn(regions, r.region)) ||
        (r.limit !== undefined && !valid(r.limit, 1, 200))
      )
        throw Error()
      if (r.knots) {
        if (!Array.isArray(r.knots) || r.knots.length < 2 || r.knots.length > 5000) throw Error()
        for (const k of r.knots) {
          if (!point(k) || (k.width !== undefined && !valid(k.width, minWidth, maxWidth))) throw Error()
          for (const d of [k.incoming, k.outgoing])
            if (d && (!valid(d.x, -1001, 1001) || !valid(d.z, -1001, 1001))) throw Error()
        }
      }
      for (const [channel, tex] of Object.entries(r.textures ?? {}))
        if (!Object.hasOwn(channels, channel) || !id(tex) || !p.images?.[tex]) throw Error()
    }
    for (const [name, r] of Object.entries(p.profiles ?? {})) {
      if (
        !label(name) ||
        !valid(r.w!, 1, 100) ||
        r.lanes === undefined ||
        [r.left, r.right].some((v) => v !== undefined && !Object.hasOwn(lanes, v))
      )
        throw Error()
    }
    if (p.routes.some((r) => r.points.every((v) => v.x === r.points[0].x && v.z === r.points[0].z)))
      throw Error()
    return p
  } catch {
    throw Error('Ungültige oder zu große Level Box-Datei.')
  }
}
async function download(file: Blob, name: string) {
  if((window as any).__lbProject){
    const res=await fetch(location.pathname+'/export',{method:'POST',headers:{'Content-Type':'application/octet-stream','X-LevelBox-Name':encodeURIComponent(name)},body:file})
    if(!res.ok)throw Error(res.status===413?'Export überschreitet 256 MB.':'Export konnte nicht im Unreal-Projekt gespeichert werden.')
    return
  }
  const a = document.createElement('a')
  a.href = URL.createObjectURL(file)
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
export async function exportFile(view: View, format: string) {
  const p = view.project,
    name = p.name.replace(/[^a-zA-ZäöüÄÖÜß0-9._ -]/g, '_') || 'Level Box'
  if (format === 'ue') {
    const scene = unrealScene(p, view.world)
    await download(
      new Blob([JSON.stringify(scene)], { type: 'application/json' }),
      name + '.levelbox.ue.json',
    )
  } else if(format==='map-image'){
    const b=boundsOf(p),width=1000*b.cols,depth=1000*b.rows
    const cam=new OrthographicCamera(-width/2,width/2,depth/2,-depth/2,.1,12000)
    cam.position.set(b.center,4500,b.centerZ)
    cam.up.set(0,0,-1);cam.lookAt(b.center,0,b.centerZ);cam.updateMatrixWorld()
    const {renderer,canvas}=view,dpr=renderer.getPixelRatio(),grid=view.grid.visible
    const w=canvas.width/dpr,h=canvas.height/dpr,k=2048/Math.max(width,depth)
    let image:Promise<Blob|null>
    try{
      view.grid.visible=false
      renderer.setPixelRatio(1)
      renderer.setSize(Math.round(width*k),Math.round(depth*k),false)
      renderer.render(view.scene,cam)
      image=new Promise(resolve=>canvas.toBlob(resolve))
    }finally{
      renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);view.grid.visible=grid;view.draw()
    }
    const png=await image
    if(!png)throw Error('Kartenbild konnte nicht gerendert werden.')
    await download(png,name+'.map.png')
  } else if (format === 'save') {
    await download(new Blob([JSON.stringify(p)], { type: 'application/json' }), name + '.levelbox.json')
  } else if (format === 'r16') {
    await download(
      new Blob([rawHeightmap(p)], { type: 'application/octet-stream' }),
      name + '_' + p.settings.size + 'm_' + (p.tiles?((resolution-1)*boundsOf(p).cols+1)+'x':'')+((resolution-1)*boundsOf(p).rows+1) + '.r16',
    )
  } else if (format === 'glb') {
    const { GLTFExporter } = await import('three/examples/jsm/exporters/GLTFExporter.js')
    const {root,lights:buildLights} = build(p,true)
    for (const obj of root.children) obj.visible = !view.hidden.has(obj.name as Layer)
    root.name = name
    root.scale.setScalar(p.settings.size / 1000)
    root.userData = { metresPerUnit: p.settings.size / 1000, seed: p.settings.seed }
    if (!root.children.some((c) => c.visible)) throw Error('Blende mindestens eine Ebene ein.')
    for (const mesh of root.children) {
      const paint = mesh.userData.paint
      mesh.userData = { paint, layer: layers[mesh.name as keyof typeof layers] }
      if (mesh instanceof Mesh)
        mesh.material = new MeshStandardMaterial({
          map: paint ? ((await texture(p, paint)) ?? null) : null,
          alphaTest: paint ? 0.35 : 0,
          name: paint || mesh.name,
          side: DoubleSide,
          vertexColors: true,
          roughness: 0.92,
        })
    }
    addLights(root,buildLights,p,view.hidden)
    root.userData.hour=p.hour??14
    const buffer = (await new GLTFExporter().parseAsync(root, {
      binary: true,
      onlyVisible: true,
    })) as ArrayBuffer
    await download(new Blob([buffer], { type: 'model/gltf-binary' }), name + '.glb')
  } else {
    view.grid.visible = false
    view.renderer.render(view.scene, view.camera)
    const image = new Promise<Blob | null>((resolve) => view.canvas.toBlob(resolve))
    view.grid.visible = document.querySelector('[data-a="grid"]')!.classList.contains('on')
    view.draw()
    const png = await image
    if (png) await download(png, name + '.png')
  }
}
