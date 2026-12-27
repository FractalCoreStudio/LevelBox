import {addLights} from './fixtures'
import { boundsOf } from './model'
import { jobs } from './people'
import { minWidth, maxWidth } from './rivers'
import { faces, roles, regions, styles, channels } from './model'
import { texture } from './display'
import { unrealScene } from './unreal'
import { Mesh, MeshStandardMaterial, DoubleSide } from 'three'
import { type Project, N, clamp, lanes, stairModes, bases, parkingSides } from './model'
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
    if(p.tiles!==undefined && (!p.tiles || ![p.tiles.left,p.tiles.right].every(n=>Number.isInteger(n)&&n>=0) || boundsOf(p).count>5))throw Error()
    if(p.hour!==undefined&&!valid(p.hour,0,24))throw Error()
    const {min,max,nx}=boundsOf(p)
    const point = ({ x, z }: { x: number; z: number }) => valid(x, min-1, max+1) && valid(z, -501, 501)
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
      p.heights.length !== (N + 1)*(nx+1) ||
      !p.heights.every((v) => valid(v, -36, 390)) ||
      (s.maxSlope !== undefined && !valid(s.maxSlope, 5, 50)) ||
      (p.ground !== undefined &&
        (p.ground.length !== p.heights.length || !p.ground.every((v) => valid(v, -36, 390)))) ||
      p.routes.some((r) => r.kind === 'river') !== !!p.ground ||
      p.routes.length > 1000 ||
      p.objects.length > 15000 ||
      !p.objects.every(
        (o) =>
          (o.face === undefined || (typeof o.face === 'string' && Object.hasOwn(faces, o.face))) &&
          (o.doorOffset === undefined || valid(o.doorOffset, -75, 75)) &&
          point(o) &&
          width(o) &&
          valid(o.h, 1, 200) &&
          valid(o.d, 1, 100) &&
          valid(o.angle, -50, 50) &&
          valid(o.style, 0, 1) &&
          (o.offset === undefined || valid(o.offset, -500, 500)) &&
          [
            'house',
            'tower',
            'shop',
            'plaza',
            'stop',
            'station',
            'tree',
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
          (r.stairs === undefined ||
            (r.kind === 'foot' && typeof r.stairs === 'string' && Object.hasOwn(stairModes, r.stairs))) &&
          (r.grade === undefined || valid(r.grade, 1, 100)) &&
          (r.lift === undefined || valid(r.lift, 0, 20)) &&
          (r.base === undefined || (typeof r.base === 'string' && Object.hasOwn(bases, r.base))) &&
          (r.parking === undefined ||
            (typeof r.parking === 'string' && Object.hasOwn(parkingSides, r.parking))) &&
          (r.parkAngle === undefined || [30, 45, 60, 90].includes(r.parkAngle)) &&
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
    const label = (s: string) => typeof s === 'string' && s.length <= 60
    const ids = new Set<string>()
    for (const entity of [...p.routes, ...p.objects]) {
      if (entity.id) {
        if (!id(entity.id) || ids.has(entity.id)) throw Error()
        ids.add(entity.id)
      }
      if (entity.architecture && !Object.hasOwn(styles, entity.architecture)) throw Error()
    }
    for (const o of p.objects) {
      if (o.attached !== undefined && !id(o.attached)) throw Error()
      if (
        (o.label !== undefined && !label(o.label)) ||
        (o.source && !id(o.source)) ||
        (o.role && !Object.hasOwn(roles, o.role))
      )
        throw Error()
    }
    if (
      p.reference &&
      (!point(p.reference) || !valid(p.reference.cm, 120, 225) || !valid(p.reference.yaw, 0, 360))
    )
      throw Error()
    if (p.islandRecipe !== undefined) {
      const o = p.islandRecipe
      if (
        !Number.isInteger(o.seed) ||
        !valid(o.seed, 0, 999999) ||
        !valid(o.variation, 0, 100) ||
        !valid(o.trees, 0, 100) ||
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
function download(file: Blob, name: string) {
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
    download(
      new Blob([JSON.stringify(scene)], { type: 'application/json' }),
      name + '.levelbox.ue.json',
    )
  } else if (format === 'save') {
    download(new Blob([JSON.stringify(p)], { type: 'application/json' }), name + '.levelbox.json')
  } else if (format === 'r16') {
    download(
      new Blob([rawHeightmap(p)], { type: 'application/octet-stream' }),
      name + '_' + p.settings.size + 'm_' + (p.tiles?((resolution-1)*boundsOf(p).count+1)+'x':'')+resolution + '.r16',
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
    download(new Blob([buffer], { type: 'model/gltf-binary' }), name + '.glb')
  } else {
    view.grid.visible = false
    view.renderer.render(view.scene, view.camera)
    const image = new Promise<Blob | null>((resolve) => view.canvas.toBlob(resolve))
    view.grid.visible = document.querySelector('[data-a="grid"]')!.classList.contains('on')
    view.draw()
    const png = await image
    if (png) download(png, name + '.png')
  }
}
