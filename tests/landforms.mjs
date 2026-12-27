import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { mkdir } from 'node:fs/promises'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1380, height: 910 }, acceptDownloads: true })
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
const fixture = {
  format: 'levelbox-1',
  name: 'Kap Nord',
  settings: { land: 'mountains', seed: 9127, size: 1000, relief: 72, density: 17, water: 40, town: false },
  objects: [],
  routes: [],
  heights: Array.from({ length: 181 * 181 }, (_, i) => {
    const x = (((i % 181) - 90) * 1000) / 180,
      z = ((Math.floor(i / 181) - 90) * 1000) / 180
    const q = Math.hypot(x * 0.77, z * 1.23)
    const h = 12 + 12 * Math.sin(z * 0.04 + x * 0.012) + 7 * Math.cos(x * 0.023)
    const coast = 280 - q + h
    const peak =
      188 *
      Math.exp(-((x * x) / 11800 + (z * z) / 23600)) *
      (0.91 + 0.06 * Math.sin(z * 0.05 + x * 0.02) + 0.04 * Math.cos(x * 0.08))
    return Math.max(-28, Math.min(11 + peak + x * 0.011 + 0.5 * h, 0.4 * coast))
  }),
}
try {
  await mkdir('test-results', { recursive: true })
  await page.addInitScript((m) => {
    if (!localStorage.getItem('levelbox.project.v1'))
      localStorage.setItem('levelbox.project.v1', JSON.stringify(m))
  }, fixture)
  await page.goto(process.env.URL || 'http://localhost:3000/', { waitUntil: 'networkidle', timeout: 90000 })
  await click('2d')
  await click('tool-road')
  await click('mode-tunnel')
  assert(await key('xray').isChecked())
  await page.mouse.click(425, 469)
  await page.mouse.move(700, 469, { steps: 4 })
  await capture('Tunnel-Measure')
  assert.equal((await project()).routes.length, 0)
  assert(await page.locator('#tunnel-profile svg').isVisible())
  await page.mouse.click(700, 469)
  const map = await project()
  assert.equal(map.routes[0].points.length, 2)
  assert.deepEqual(map.heights, fixture.heights)
  await click('3d')
  await click('in')
  await page.mouse.move(19, 670)
  await capture('Tunnel-07')
  await click('walk-a')
  await page.waitForSelector('body.walking')
  await page.keyboard.down('w')
  await page.waitForTimeout(650)
  await page.keyboard.up('w')
  await capture('Tunnel-Inside')
  await page.keyboard.press('Escape')
  await click('walk-b')
  await page.waitForSelector('body.walking')
  await page.keyboard.press('Escape')
  await page.keyboard.press('x')
  assert(!(await key('xray').isChecked()))
  await click('xray')
  await click('fit')
  await click('2d')
  await click('tool-select')
  await page.mouse.click(563, 469)
  assert(await page.locator('#tunnel-profile svg').isVisible())
  await drag(425, 469, 406, 450)
  assert.notDeepEqual((await project()).routes[0].points[0], map.routes[0].points[0])
  assert.deepEqual((await project()).routes[0].points[1], map.routes[0].points[1])
  await click('undo')
  assert.deepEqual((await project()).routes, map.routes)
  await click('xray')
  console.log('Tunnel placement, X-Ray, dragging and undo OK')
  await page.keyboard.press('i')
  await click('shape-ellipse')
  await drag(298, 660, 565, 790)
  await page.waitForSelector('[data-a="island-apply"]')
  await set('variation', 92)
  await set('peak', 56)
  await set('islandSeed', 67225)
  await click('island-dice')
  const rolled = +(await key('islandSeed').inputValue())
  assert.notEqual(rolled, 67225)
  assert.deepEqual((await project()).heights, fixture.heights)
  await click('3d')
  await page.mouse.move(20, 670)
  await capture('Island-07')
  await click('island-apply')
  const applied = await project()
  assert.equal(applied.islandRecipe.seed, rolled)
  assert.equal(applied.islandRecipe.variation, 92)
  assert.equal(applied.islandRecipe.outline.length, 64)
  assert.equal(applied.settings.seed, map.settings.seed)
  assert.notDeepEqual(applied.heights, map.heights)
  await click('island-restore')
  await click('island-dice')
  await page.keyboard.press('Escape')
  assert.deepEqual((await project()).heights, applied.heights)
  await click('undo')
  assert.deepEqual((await project()).heights, map.heights)
  await click('redo')
  assert.deepEqual((await project()).heights, applied.heights)
  await click('2d')
  await click('tool-water')
  await click('island-open')
  await click('shape-rectangle')
  await page.mouse.click(506, 157)
  await page.mouse.click(793, 260)
  await click('island-clear')
  await click('shape-free')
  await line([
    [468, 115],
    [664, 142],
    [701, 206],
    [621, 266],
    [489, 218],
    [412, 162],
  ])
  await click('island-apply')
  assert.equal((await project()).islandRecipe.outline.length, 6)
  await page.mouse.move(208, 622)
  await page.mouse.down()
  for (const [x, y] of [
    [225, 532],
    [268, 583],
    [287, 739],
    [215, 745],
    [208, 622],
  ])
    await page.mouse.move(x, y, { steps: 4 })
  await page.mouse.up()
  await page.waitForSelector('[data-a="island-apply"]')
  await page.keyboard.press('Escape')
  const done = await project()
  await page.reload({ waitUntil: 'networkidle', timeout: 90000 })
  await click('tool-island')
  await click('island-restore')
  await click('island-clear')
  assert.deepEqual((await project()).heights, done.heights)
  assert.deepEqual(errors, [])
  console.log('Seeds, shapes, apply, undo, redo, abort and reload OK')
} catch (err) {
  await capture('Landforms-error')
  throw err
} finally {
  await browser.close()
}
