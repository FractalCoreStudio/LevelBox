import * as T from 'three'

// Local metres. Facing -Z, with the origin on the road between the axles.
export function vehicleModel(bike: boolean) {
  const root = new T.Group()
  root.name = bike ? 'Fahrrad' : 'Auto'
  const paint = bike ? 0x14bba8 : 0xe2502d, dark = 0x192331, metal = 0xaebeca
  const materials = new Map<number, T.MeshStandardMaterial>()
  function part(parent: T.Group, shape: T.BufferGeometry, color: number, x=0, y=0, z=0) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({
      color, roughness: color === paint ? .36 : .68, metalness: color === metal ? .48 : .1,
    }))
    const piece = new T.Mesh(shape, materials.get(color))
    piece.position.set(x,y,z)
    parent.add(piece)
    return piece
  }
  function box(group:T.Group, color:number, x:number,y:number,z:number, w:number,h:number,d:number) {
    return part(group, new T.BoxGeometry(w,h,d),color,x,y,z)
  }
  function tube(group:T.Group, color:number, radius:number, a:T.Vector3Tuple, b:T.Vector3Tuple) {
    const start = new T.Vector3(...a), end = new T.Vector3(...b)
    const mid = start.clone().lerp(end,.5)
    const piece = part(group,new T.CylinderGeometry(radius,radius,start.distanceTo(end),10),color,mid.x,mid.y,mid.z)
    piece.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize())
  }
  const steering = new T.Group()
  const wheels:T.Group[] = [], front:T.Group[] = []
  root.add(steering)
  const radius = bike ? .35 : .32
  for (const dir of [-1,1]) for (const x of bike ? [0] : [-.79,.79]) {
    const axle = new T.Group(), wheel = new T.Group()
    axle.position.set(x,radius,dir*(bike ? .55 : 1.31))
    if (dir < 0) front.push(axle)
    root.add(axle)
    axle.add(wheel)
    wheels.push(wheel)
    if (bike) {
      part(wheel,new T.TorusGeometry(.322,.028,8,36),dark).rotation.y=Math.PI/2
      for (let n=0;n<8;n++) {
        const y=.32*Math.sin(n*Math.PI/8), z=.32*Math.cos(n*Math.PI/8)
        tube(wheel,metal,.003,[0,-y,-z],[0,y,z])
      }
    } else {
      part(wheel,new T.CylinderGeometry(radius,radius,.22,24),dark).rotation.z=Math.PI/2
      part(wheel,new T.CylinderGeometry(.2,.23,.23,12),metal).rotation.z=Math.PI/2
      box(wheel,dark,0,0,0,.24,.055,.33)
    }
  }
  if (bike) {
    steering.position.set(0,1.08,-.55)
    for (const s of [-1,1]) {
      tube(steering,metal,.018,[0,0,0],[s*.23,.045,.04])
      tube(steering,dark,.026,[s*.22,.045,.04],[s*.36,.045,.04])
      tube(steering,dark,.012,[s*.195,.035,.035],[s*.21,.049,-.045])
      tube(steering,metal,.009,[s*.21,.049,-.045],[s*.33,.064,-.046])
      tube(steering,paint,.028,[s*.231,.045,.04],[s*.241,.045,.04])
      tube(steering,paint,.024,[s*.36,.045,.04],[s*.369,.045,.04])
      tube(steering,dark,.005,[s*.195,.035,.035],[s*.12,-.1,-.28])
      tube(steering,dark,.005,[s*.12,-.1,-.28],[0,-.27,-.03])
      tube(steering,paint,.016,[s*.052,-.73,0],[0,-.19,.08])
      tube(root,paint,.014,[s*.05,.35,.55],[0,.3,.06])
      tube(root,paint,.014,[s*.05,.35,.55],[0,.82,.22])
    }
    box(steering,dark,0,.028,0,.086,.04,.12)
    box(steering,0x68dcd6,0,.05,0,.069,.005,.089)
    tube(steering,dark,.01,[-.16,.025,.02],[-.16,.071,.015])
    part(steering,new T.SphereGeometry(.033,12,8),0xe5b25c,-.16,.071,.015)
    tube(steering,dark,.025,[0,0,0],[0,-.19,.08])
    tube(root,paint,.032,[0,.9,-.47],[0,.3,.06])
    tube(root,paint,.027,[0,.9,-.47],[0,.76,.21])
    tube(root,dark,.025,[0,.3,.06],[0,.96,.26])
    box(root,dark,0,.96,.27,.15,.06,.24)
  } else {
    box(root,paint,0,.48,0,1.74,.44,4.1)
    box(root,paint,0,.76,-1.28,1.77,.16,1.54).rotation.x=-.06
    box(root,dark,0,.83,-.59,1.77,.24,.54)
    box(root,metal,0,.855,-.31,1.68,.016,.02)
    box(root,paint,0,1.58,.33,1.63,.065,1.77)
    box(root,dark,0,1.54,.33,1.62,.023,1.77)
    box(root,dark,0,.86,1.4,1.73,.34,1.24)
    for (const s of [-1,1]) {
      box(root,dark,.85*s,.77,.15,.12,.25,2.4)
      tube(root,dark,.036,[.86*s,.87,-.86],[.78*s,1.55,-.51])
      tube(root,paint,.075,[.85*s,.9,1.46],[.77*s,1.55,1.12])
      box(root,paint,s*.96,.99,-.67,.25,.13,.14)
      box(root,dark,s*.96,.99,-.59,.21,.105,.025)
      box(root,0xfff2d5,s*.66,.63,-2.059,.34,.1,.036)
      box(root,0xc62014,s*.6,.66,2.059,.46,.12,.036)
    }
    steering.position.set(-.34,.956,-.538)
    const rim = new T.Group()
    steering.add(rim)
    steering.rotation.x=-.31
    part(rim,new T.TorusGeometry(.17,.019,10,40),dark)
    box(rim,dark,0,0,0,.34,.043,.039)
    box(rim,dark,0,-.085,0,.038,.165,.04)
    box(rim,metal,0,0,.015,.11,.08,.04)
    box(rim,paint,0,0,.038,.055,.013,.008)
    for(let i=0;i<11;i++)box(root,i>8?paint:0x44cfc0,-.465+i*.025,.969,-.68,.016,.005+i*.002,.019)
  }
  return {
    root,
    update(steer:number, distance:number) {
      for (const axle of front) axle.rotation.y=-steer
      for (const wheel of wheels) wheel.rotation.x=-distance/radius
      if (bike) steering.rotation.y=-steer
      else steering.children[0].rotation.z=-steer*3.4
    },
    dispose() {
      root.removeFromParent()
      root.traverse(obj => { if (obj instanceof T.Mesh) obj.geometry.dispose() })
      materials.forEach(m=>m.dispose())
    },
  }
}
