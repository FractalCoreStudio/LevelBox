import * as T from 'three'
import {beachCells} from './beach'
import { type Project, type Route, clamp,boundsOf,STEP } from './model'
import type { build } from './geometry'
export type Look = 'land' | 'white' | 'contour' | 'heat' | 'shaded'
const cache = new Map<string, Promise<T.Texture>>()
export function texture(m: Project, id: string) {
  const src = m.images?.[id.split('_')[1]]
  if (!src) return
  if (!cache.has(src))
    cache.set(
      src,
      new T.TextureLoader().loadAsync(src).then((t) => {
        t.colorSpace = T.SRGBColorSpace
        t.wrapS = t.wrapT = T.RepeatWrapping
        t.anisotropy = 4
        return t
      }),
    )
  return cache.get(src)
}
export function disposeImages(m: Project) {
  const used = new Set(Object.values(m.images ?? {}))
  for (const [src, t] of cache)
    if (!used.has(src)) {
      cache.delete(src)
      t.then((v) => v.dispose())
    }
}
type World = ReturnType<typeof build>
function showTraffic(world: World, mesh: T.Mesh) {
  const g = mesh.geometry,
    pts = g.getAttribute('position'),
    color = g.getAttribute('color')
  const data = new Float32Array(color.count * 3)
  const ranges = world.ownership.get(mesh) ?? []
  let begin = 0
  for (const { entity, end } of ranges) {
    const r = entity as Route
    const junctions = world.junctions.filter((j) => j.links.some((l) => l.route === r))
    const demand =
      (r.frontage ? 0.18 : 0.06) + 0.36 * (2 / (r.lanes ?? 2)) + 0.1 * (50 / (r.limit ?? 50) - 1)
    for (let i = begin; i < end * 3; i++) {
      let load = demand
      for (const j of junctions) {
        const d = Math.hypot(j.x - pts.getX(i), j.z - pts.getZ(i))
        load += Math.exp(-d / 28) * (0.26 + j.links.length * 0.24)
      }
      const k = clamp(load)
      const c = new T.Color(0x10a9bf)
        .lerp(new T.Color(0xffdb51), clamp((k - 0.22) * 2.5))
        .lerp(new T.Color(0xf43925), clamp((k - 0.62) * 2.7))
      c.toArray(data, i * 3)
    }
    begin = end * 3
  }
  return new T.BufferAttribute(data, 3)
}
export function styleWorld(
  m: Project,
  world: World,
  look: Look,
  draw: () => void,
  night: { value: number },
) {
  disposeImages(m)
  for (const child of world.root.children) {
    if (!(child instanceof T.Mesh)) continue
    const mesh = child,
      mat = mesh.material as T.MeshLambertMaterial,
      g = mesh.geometry
    const road = mesh.name === 'road',
      terrain = mesh.name === 'terrain',
      water = mesh.name === 'water',
      forest = mesh.name === 'forest'
    const color = (mesh.userData.original ??= g.getAttribute('color'))
    const ranges = world.ownership.get(mesh) ?? []
    const useLotColors = look === 'contour' && mesh.name === 'buildings' && ranges.some(({ entity }) => entity.kind === 'parking')
    if (look === 'heat' && road) g.setAttribute('color', showTraffic(world, mesh))
    else g.setAttribute('color', color)
    if (useLotColors) {
      const data = new Float32Array(color.count * 3)
      const neutral = new T.Color(0xf0e8d9)
      let start = 0
      for (const { entity, end } of ranges) {
        for (let i = start; i < end * 3; i++) {
          if (entity.kind === 'parking') data.set([color.getX(i), color.getY(i), color.getZ(i)], i * 3)
          else neutral.toArray(data, i * 3)
        }
        start = end * 3
      }
      g.setAttribute('color', new T.BufferAttribute(data, 3))
    }
    if(look==='shaded' && !(mesh instanceof T.InstancedMesh) && !terrain && !water) {
      const data=new Float32Array(color.count*3)
      const palette:Record<string,number>={road:0x626262,rail:0x33404b,pier:0xe5c09b,foot:0xbcbcbc,bike:0x939393,
        field:0xa0bc63,meadow:0x73be79,hedge:0x398663,tree:0x3e9565,parking:0xa5abb3,stop:0xf0b375,
        station:0xf7f8ff,house:0xfffefa,tower:0xf5f8ff,shop:0xf9f1e7,plaza:0xd5d9de,lamp:0xffdd85,rock:0xb6b5ad}
      let start=0
      for(const {entity,end} of ranges){
        const c=new T.Color(mesh.name==='paths' ? (entity.kind==='bike'?0x939393:0xbcbcbc) : 'shape' in entity && entity.shape ? (entity.shape==='pond'?0x479fce:0x72aa66) : palette[entity.kind]??0xf6f5f2)
        for(let i=start;i<end*3;i++){
          if(entity.kind==='parking') {
            data.set([color.getX(i),color.getY(i),color.getZ(i)],i*3)
            continue
          }
          const shade=entity.kind==='rail'?.65+color.getX(i)*1.8:1
          data[i*3]=c.r*shade;data[i*3+1]=c.g*shade;data[i*3+2]=c.b*shade
        }
        start=end*3
      }
      for(let i=start;i<color.count;i++)data.set([.65,.63,.57],i*3)
      g.setAttribute('color',new T.BufferAttribute(data,3))
    }
    if(terrain && look==='contour' && !mesh.geometry.hasAttribute('lbSand')){
      const pos=mesh.geometry.getAttribute('position'),mask=new Float32Array(pos.count)
      const grid=new Float32Array(m.heights.length),{nx,min,north}=boundsOf(m)
      for(const r of m.shapes??[])if(r.shape==='beach')beachCells(m,r,(i,f)=>grid[i]=Math.max(grid[i],f))
      for(let i=0;i<pos.count;i++)mask[i]=grid[Math.round((pos.getZ(i)-north)/STEP)*(nx+1)+Math.round((pos.getX(i)-min)/STEP)]||0
      mesh.geometry.setAttribute('lbSand',new T.BufferAttribute(mask,1))
    }
    mat.vertexColors = useLotColors || (look==='shaded' && !(mesh instanceof T.InstancedMesh) && !terrain && !water) || (look!=='shaded' && mesh.name==='rail') || look === 'land' || (look === 'contour' && (road || mesh.name==='paths' || mesh.name==='harbor')) || (look === 'heat' && road)
    mat.color.setHex(
      mat.vertexColors
        ? 0xffffff
        : look==='shaded' ? (terrain?0xabc89e:water?0x479fce:forest?0x39835c:0xf8f8f6)
        : look === 'heat'
          ? water
            ? 0x20384a
            : terrain
              ? 0x4c555b
              : 0x71777a
          : look === 'white'
            ? water
              ? 0x9aafb9
              : road
                ? 0x767676
                : mesh.name==='paths' ? 0xbfbfbf
                : terrain
                  ? 0xd4d3ce
                  : forest
                    ? 0xa9b4ac
                    : 0xf2f1e9
            : terrain
              ? 0xc1cfaa
              : water
                ? 0x6da3bf
                : road
                  ? 0x44494a
                  : forest
                    ? 0x738a72
                    : 0xf0e8d9,
    )
    mat.map = null
    mat.alphaTest = 0
    mesh.userData.look = look
    if (look === 'land' && mesh.userData.paint) {
      texture(m, mesh.userData.paint)
        ?.then((tex) => {
          if (mesh.userData.look !== 'land') return
          mat.map = tex
          mat.alphaTest = 0.35
          mat.needsUpdate = true
          draw()
        })
        .catch(() => {})
    }
    // Fragment detail remains independent of the height field's triangle size.
    mat.customProgramCacheKey = () => look + mesh.name
    mat.onBeforeCompile = (shader) => {
      if ((road || mesh.name === 'buildings') && look === 'land') {
        shader.uniforms.lb_night = night
        shader.fragmentShader =
          'uniform float lb_night;\n' +
          shader.fragmentShader.replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
       float glass=1.-step(.008,distance(diffuseColor.rgb,vec3(.5271,.4179,.2705)));
       float lamp=1.-step(.021,distance(diffuseColor.rgb,vec3(1.,.72,.314)));
       totalEmissiveRadiance+=vec3(1.,.56,.19)*(glass*.6+lamp)*lb_night;`,
          )
      }
      const detail =
        look === 'land' &&
        (forest || mesh.name === 'buildings' || road || mesh.name === 'paths') &&
        !mesh.userData.paint
      if (!terrain && !water && !detail) return
      shader.vertexShader =
        'varying vec3 lb_coord;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n lb_coord=position;',
        )
      shader.fragmentShader =
        `varying vec3 lb_coord;
    float lb_hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    float lb_noise(vec2 p){vec2 b=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(lb_hash(b),lb_hash(b+vec2(1,0)),u.x),mix(lb_hash(b+vec2(0,1)),lb_hash(b+vec2(1)),u.x),u.y);}
    ` + shader.fragmentShader
      let body = ''
      if (detail && forest)
        body = `
        vec2 st = lb_coord.xz + lb_coord.y*vec2(.57,.87);
        float coverage=1.-smoothstep(.07,.55,length(fwidth(st)));
        float leaf=.55*lb_noise(st*2.)+.30*lb_noise(st*6.)+.15*lb_noise(st*14.);
        diffuseColor.rgb*=1.+coverage*(leaf-.5)*.8;`
      if (detail && !forest)
        body = `
        vec2 st = lb_coord.xz + lb_coord.y*vec2(.24,.76);
        float coverage=1.-smoothstep(.065,.42,length(fwidth(st)));
        float grain=lb_noise(st*37.)*.73+lb_noise(st*3.)*.27;
        diffuseColor.rgb*=1.+coverage*(grain-.5)*.125;`
      if (look === 'contour' && terrain){
        shader.vertexShader='attribute float lbSand; varying float lb_sand;\n'+shader.vertexShader.replace('lb_coord=position;','lb_coord=position; lb_sand=lbSand;')
        shader.fragmentShader='varying float lb_sand;\n'+shader.fragmentShader
        body = `
       float ht=lb_coord.y*${m.settings.size / 10000};
       float distLine=abs(fract(ht+.5)-.5);
       float edge=(1.-smoothstep(.0,max(.013,fwidth(ht)*1.12),distLine))*smoothstep(.00001,.001,fwidth(ht));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.49,.3),smoothstep(20.,195.,lb_coord.y));
       float beach=(1.-smoothstep(2.6,5.6,lb_coord.y))*smoothstep(-.4,.15,lb_coord.y)*smoothstep(.76,.97,abs(normalize(cross(dFdx(lb_coord),dFdy(lb_coord))).y));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.74,.43),beach);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.67,.29),lb_sand*.87);
       diffuseColor.rgb*=1.-edge*.56;`
      }
      if (look === 'land' && terrain)
        body = `
      vec2 uv=lb_coord.xz+lb_coord.y*vec2(.21,.56);
      float fleck=.5*lb_noise(uv*.12)+.32*lb_noise(uv*.58)+.18*lb_noise(uv*1.35);
      diffuseColor.rgb*=.79+.41*fleck;
      diffuseColor.rgb+=.021*vec3(.63,.86,.54)*(lb_noise(uv*.058)-.5);`
      if (look === 'land' && water)
        body = `
      float wave=lb_noise(lb_coord.xz*vec2(.089,.66));
      diffuseColor.rgb*=.84+.27*wave;
      diffuseColor.rgb+=vec3(.18,.28,.32)*pow(wave,10.)*smoothstep(.2,1.,1.-abs(lb_coord.y));
      `
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        '#include <color_fragment>\n' + body,
      )
    }
    mat.needsUpdate = true
  }
}
