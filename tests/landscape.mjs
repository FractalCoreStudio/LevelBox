import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { mkdir } from 'node:fs/promises'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1180, height: 760 }, acceptDownloads: true })
page.setDefaultTimeout(60000)
const errors = []
page.on('pageerror', (e) => {
  errors.push(e.message)
  console.error(e.message)
})
const click = (a) =>
  page
    .locator('[data-a="' + a + '"]')
    .first()
    .click()
const key = (k) => page.locator('[data-k="' + k + '"]')
const project = () => page.evaluate(() => JSON.parse(localStorage.getItem('levelbox.project.v1')))
const capture = (name) => page.screenshot({ path: 'test-results/' + name + '.png' })
const set = (keyName, val) =>
  key(keyName).evaluate((el, n) => {
    el.value = n
    el.dispatchEvent(new Event('input', { bubbles: true }))
    el.dispatchEvent(new Event('change', { bubbles: true }))
  }, val)
const drag = async (x, y, x1, y1) => {
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x1, y1, { steps: 4 })
  await page.mouse.up()
}
const line = async (points) => {
  for (const p of points) await page.mouse.click(...p)
  await page.keyboard.press('Enter')
}
try {
  await mkdir('test-results', { recursive: true })
  await page.goto(process.env.URL || 'http://localhost:3000/', { waitUntil: 'networkidle', timeout: 90000 })
  await capture('Landscape-05')
  await click('tool-water')
  await click('mode-riverEdit')
  await page.locator('[data-a^="river-"]').first().click()
  assert(await key('nodeWidth').isVisible())
  await click('in')
  await click('in')
  await click('in')
  await page.mouse.click(503, 414)
  if (!(await key('nodeWidth').count())) {
    await click('tool-water')
    await click('mode-riverEdit')
    await page.locator('[data-a^="river-"]').first().click()
  }
  await capture('Ufer-05')
  await click('fit')
  await click('project')
  await click('new')
  await click('2d')
  await click('tool-terrain')
  const baseline = await project()
  await drag(114, 200, 248, 200)
  assert.deepEqual((await project()).heights, baseline.heights)
  await page.mouse.click(470, 360)
  const hill = (await project()).heights
  assert(hill.indexOf(Math.max(...hill)) % 181 < 70, 'pan must shift the map to the right')
  await click('undo')
  await click('fit')
  await click('tool-road')
  await page.mouse.click(360, 295)
  await drag(114, 180, 255, 200)
  assert.equal((await project()).routes.length, 0)
  await page.mouse.click(660, 310)
  await page.keyboard.press('Enter')
  assert.equal((await project()).routes[0].knots.length, 2)
  await click('undo')
  await click('fit')
  await click('tool-terrain')
  await click('mode-level')
  await set('power', 32)
  await set('softness', 76)
  await set('radius', 72)
  if (!(await key('fixed').isChecked())) await key('fixed').locator('..').click()
  await set('target', 48)
  await click('mode-soften')
  assert.equal(await key('power').inputValue(), '60')
  await set('power', 80)
  await click('mode-level')
  assert.equal(await key('power').inputValue(), '32')
  assert.equal(await key('radius').inputValue(), '72')
  assert.equal(await key('softness').inputValue(), '76')
  await page.mouse.click(262, 220)
  assert(Math.abs(Math.max(...(await project()).heights) - 23.52) < 0.02)
  await capture('Level-05')
  console.log('Panning, level and independent preferences OK')
  await click('undo')
  await click('2d')
  await page.evaluate(() => {
    for (let i = 0; i < 6; i++) document.querySelector('[data-a="in"]').click()
  })
  await click('tool-water')
  await click('mode-river')
  await line([
    [210, 363],
    [470, 363],
    [730, 363],
  ])
  const original = await project(),
    river = original.routes[0]
  assert.equal(river.kind, 'river')
  const px = 520 / (river.knots[2].x - river.knots[0].x)
  await capture('River-before')
  await drag(470, 363 + 20 * px, 470, 363 + 60 * px)
  const changed = await project()
  const wide = changed.routes[0].knots[1].width
  assert(Math.abs(wide - 120) < 2, JSON.stringify(changed.routes[0].knots))
  assert.equal(changed.routes[0].points[0].width, 40)
  assert(changed.heights.filter((h) => h < 0).length > original.heights.filter((h) => h < 0).length * 1.6)
  await capture('River-05')
  await set('nodeWidth', 40)
  assert.deepEqual((await project()).heights, original.heights)
  await click('undo')
  assert.equal((await project()).routes[0].knots[1].width, wide)
  await click('tool-select')
  await page.mouse.click(470, 363)
  assert.equal(await key('nodeWidth').inputValue(), String(wide))
  await click('equal-width')
  assert((await project()).routes[0].points.every((p) => p.width === wide))
  await click('delete')
  assert.deepEqual((await project()).heights, baseline.heights)
  console.log('River drag, select, narrow, undo and restoration OK')
  await click('tool-road')
  await page.locator('label:has([data-k="lanes"][value="5"])').click()
  await page.locator('[data-fold="road-advanced"] > summary').click()
  await key('forwardLanes').selectOption('2')
  await line([
    [225, 300],
    [790, 300],
  ])
  await click('tool-rail')
  await page.locator('label:has([data-k="tracks"][value="4"])').click()
  await line([
    [215, 552],
    [778, 552],
  ])
  await click('tool-select')
  await page.mouse.click(440, 300)
  await page.locator('label:has([data-k="lanes"][value="8"])').click()
  await page.locator('[data-fold="road-advanced"] > summary').click()
  await key('forwardLanes').selectOption('5')
  await click('traffic')
  await capture('Lanes-05')
  await page.locator('[data-a="traffic"]').evaluate((el) => el.click())
  await page.reload({ waitUntil: 'networkidle' })
  const final = await project()
  assert.equal(final.routes[0].lanes, 8)
  assert.equal(final.routes[0].forwardLanes, 5)
  assert.equal(final.routes[1].tracks, 4)
  assert.deepEqual(errors, [])
  console.log('New road and rail profiles OK')
} catch (error) {
  await capture('Landscape-failure')
  throw error
} finally {
  await browser.close()
}
