import assert from 'node:assert/strict'
import { endpointStations, stationFit, syncHubs } from '../src/hubs'
import { generate, initial, type Item, type Route } from '../src/model'
import { analyzeNetwork, roadProfile } from '../src/network'

const m = generate({ ...initial, land: 'flat', town: false, density: 0 })
const track: Route = { kind: 'rail', id: 'rail', w: 9, tracks: 1,
  points: [{ x: -120, z: 0 }, { x: 120, z: 0 }] }
m.routes = [track]
const flat = roadProfile(m, track)
const sites = endpointStations(m, track, flat, true, [])
assert(sites.halt && sites.station && sites.multi)
assert(sites.halt.w < sites.station.w)
assert.equal(sites.multi.extra, 1)
m.objects = [{ ...sites.multi, id: 'hub' }]
assert.equal(syncHubs(m), '')
assert(m.routes.some(r => r.yard === 'hub'))

const adjacent: Route = { ...track, id: 'neighbor', points: track.points.map(p => ({ x: p.x, z: 42 })) }
m.routes = [track, adjacent]
const neighbor = stationFit(m, adjacent, roadProfile(m, adjacent), adjacent.points[0], 38, 12, -1)!
const existing: Item = { ...neighbor, kind: 'station', d: 12, h: 8, style: 0, id: 'existing' }
m.objects = [existing]
assert.equal(endpointStations(m, track, flat, true, []).existing, existing)

const short: Route = { ...track, points: [{ x: 0, z: 0 }, { x: 31, z: 0 }] }
const branch: Route = { ...track, id: 'branch', branch: true, points: [{ x: 13, z: 0 }, { x: 80, z: 50 }] }
const profiles = new Map([short, branch].map(r => [r, roadProfile(m, r)]))
const { junctions } = analyzeNetwork(profiles, 1)
const blocked = endpointStations(m, short, profiles.get(short)!, true, junctions)
assert(!blocked.halt && !blocked.station && !blocked.multi)

m.objects = []
m.routes = [track]
m.heights.fill(-1)
const wet = endpointStations(m, track, roadProfile(m, track), true, [])
assert(!wet.halt && !wet.station && !wet.multi)
console.log('Endpoint halt, station, siding, existing connection, switch clearance and dry sites passed')
