import assert from 'node:assert/strict'
import { generate, initial, height, edgeWidth, dist } from '../src/model'
import { shift } from '../src/network'
import { build } from '../src/geometry'

for (const land of ['coast', 'valley', 'mountains'] as const) {
  const m = generate({ ...initial, land, density: 0 })
  const before = m.heights.slice()
  const { tracks, access, graded } = build(m)
  assert.deepEqual(m.heights, before)
  let spike = 0,
    samples = 0
  for (const [r, t] of tracks) {
    if (r.kind !== 'road' && r.kind !== 'rail') continue
    for (let i = 1; i < t.length; i++) {
      const a = t[i - 1],
        b = t[i],
        c = t[i + 1],
        d = dist(a, b)
      if (d < 1e-5) continue
      samples++
      if (c && dist(b, c) > 1e-5)
        spike = Math.max(spike, Math.abs((b.y - a.y) / d - (c.y - b.y) / dist(c, b)))
      for (const side of [-1, 1]) {
        const u = side * (edgeWidth(r, side) + 0.7)
        const f = shift(a, u),
          g = shift(b, u)
        assert((g.x - f.x) * (b.x - a.x) + (g.z - f.z) * (b.z - a.z) >= 0, 'reversed edge')
        for (let j = 0; j <= 4; j++) {
          const p = shift(b, (u * j) / 4)
          assert(height(graded, p.x, p.z) < p.y, 'terrain penetration')
        }
      }
    }
  }
  assert(spike < 0.04, 'abrupt change of grade')
  const lots = [...access.doors].filter(([o]) => o.source)
  assert(lots.length>=40,'Preserve an inhabited town on each terrain')
  for(const [o,e] of lots)assert(e.link,land+' has no walking access at '+o.id)
  console.log(land, { samples, spike, connected: lots.filter(([, d]) => d.link).length, of: lots.length })
}
