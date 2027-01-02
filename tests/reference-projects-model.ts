import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readProject } from '../src/files'
import { build } from '../src/geometry'
import { unrealScene } from '../src/unreal'

const examples = 'Unreal/UE59/LevelBox/Examples'
type Packet = ReturnType<typeof unrealScene>

function verifyReference(name: string, verify: (packet: Packet) => void) {
  const source = JSON.parse(readFileSync(`${examples}/${name}.levelbox.json`, 'utf8'))
  const project = readProject(JSON.stringify(source))
  assert.deepEqual(project, source, `${name}: shipped source`)

  // Change a saved setting and reload without changing the shipped fixture.
  const edited = { ...project, hour: project.hour === 6 ? 18 : 6 }
  const reloaded = readProject(JSON.stringify(edited))
  assert.deepEqual(reloaded, edited, `${name}: project round-trip`)

  const conflicting = { ...project, routes: [...project.routes, project.routes[0]] }
  assert.throws(() => readProject(JSON.stringify(conflicting)), /ungültige.*Level Box/i, `${name}: duplicate route ID`)

  const packet = unrealScene(reloaded, build(reloaded))
  assert.equal(packet.Format, 'levelbox-ue-1')
  assert.equal(packet.MapName, project.name)
  assert.equal(packet.Hour, edited.hour)
  assert.deepEqual(packet.Routes.map(route => route.RouteId), project.routes.map(route => route.id))
  assert(packet.Surfaces.some(surface => surface.Layer === 'terrain'), `${name}: terrain surface`)

  for (const [index, route] of packet.Routes.entries()) {
    assert(route.Points.length >= 2)
    for (const point of route.Points) assert(Object.values(point).every(Number.isFinite))
    for (const endpoint of ['Start', 'End']) {
      const socket = packet.Sockets.find(s => s.OwnerIndex === index && s.SocketName === endpoint)
      assert.equal(socket?.ObjectId, route.RouteId, `${name}: ${route.RouteId} ${endpoint}`)
    }
  }
  for (const surface of packet.Surfaces) {
    const bytes = Buffer.from(surface.Buffer, 'base64')
    assert(bytes.length > 0 && bytes.length % 48 === 0, `${name}: ${surface.Layer} triangle count`)
    if (surface.UVs) assert.equal(surface.UVs.length, bytes.length / 16)
    for (let offset = 0; offset < bytes.length; offset += 16) {
      for (let coordinate = 0; coordinate < 12; coordinate += 4) {
        assert(Number.isFinite(bytes.readFloatLE(offset + coordinate)), `${name}: ${surface.Layer} coordinate`)
      }
      assert.equal(bytes[offset + 15], 255)
    }
  }

  verify(packet)
  console.log(`${name}: Projektdatei, doppelter ID-Konflikt, ${packet.Routes.length} Routen, ${packet.Sockets.length} Anschlüsse, ${packet.Surfaces.length} Flächen`)
}

verifyReference('Nordhafen', packet => {
  assert.equal(packet.Routes.filter(route => route.StationOwner === 'nordhafen').length, 2)
  assert(packet.Routes.some(route => route.AccessFor === 'nordhafen'))
  assert(packet.Routes.some(route => route.RouteId === 'nordbahn' && route.Stations?.some(station => station.ObjectId === 'nordhafen')))
  assert.deepEqual(new Set(packet.Routes.flatMap(route => route.HarborPart ? [route.HarborPart] : [])),
    new Set(['pier', 'quay', 'finger', 'breakwater']))
})

verifyReference('Lindenthal', packet => {
  const river = packet.Routes.find(route => route.RouteId === 'water')
  assert.equal(river?.Kind, 'river')
  assert.equal(river.PointWidths.length, river.Points.length)
  const stations = new Set(packet.Routes.flatMap(route => route.Stations?.map(station => station.ObjectId) ?? []))
  assert.deepEqual(stations, new Set(['s0', 's1', 's2', 's3']))
  assert(packet.Sockets.some(socket => socket.Slot === 'switch'))
})

verifyReference('Lindenhafen', packet => {
  const rail = packet.Routes.find(route => route.RouteId === 'bahn')
  assert.equal(rail?.Lines, 2)
  assert(rail.Stations?.some(station => station.ObjectId === 'hbf'))
  assert.equal(packet.Sockets.filter(socket => socket.Slot === 'stop' && socket.SocketName === 'Base').length, 4)
  assert(packet.Routes.some(route => route.Kind === 'bike'))
  assert(packet.Routes.some(route => route.Kind === 'pier'))
})
