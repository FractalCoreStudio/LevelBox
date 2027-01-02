import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { mkdir, readFile } from 'node:fs/promises'
import validator from 'gltf-validator'
const folder = 'test-results/'
await mkdir(folder, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, acceptDownloads: true })
const errors = []
page.on('pageerror', (err) => {
  errors.push(err)
  console.error(err)
})
page.setDefaultTimeout(75000)
const button = (a) => page.locator('[data-a="' + a + '"]').first()
const click = (a) => button(a).click()
const select = (key, val) => page.locator('[data-k="' + key + '"]').selectOption(val)
const capture = (name) => page.screenshot({ path: folder + name + '.png', animations: 'disabled' })
const project = () => page.evaluate(() => JSON.parse(localStorage.getItem('levelbox.project.v1')))
const draw = async (x, z, ex, ez) => {
  await page.mouse.click(x, z)
  await page.mouse.click(ex, ez)
  await page.keyboard.press('Enter')
}
try {
  await page.goto(process.env.URL || 'http://localhost:3000/', { waitUntil: 'networkidle', timeout: 90000 })
  await click('project')
  await click('new')
  await click('2d')
  await page.evaluate(() => {
    for (let i = 0; i < 7; i++) document.querySelector('[data-a="in"]').click()
  })
  await click('tool-road')
  await click('edges-both')
  await draw(131, 400, 905, 400)
  assert.equal((await project()).routes[0].right, 'both')
  await click('tool-select')
  await page.mouse.click(486, 400)
  await capture('Road-Inspector')
  await page.locator('[data-fold="road-add"] > summary').click()
  await click('dock-konbini')
  await page.mouse.move(272, 312)
  await page.mouse.click(272, 312)
  const m = await project()
  assert.equal(m.objects[0].attached, m.routes[0].id)
  await click('tool-select')
  await page.mouse.click(512, 400)
  await page.locator('[data-fold="road-add"] > summary').click()
  await click('dock-exit')
  await page.mouse.move(508, 408)
  await page.mouse.down()
  await page.mouse.move(626, 616, { steps: 5 })
  await page.mouse.up()
  assert.equal((await project()).routes[1].branch, true)
  await click('tool-rail')
  await draw(800, 171, 800, 651)
  await click('tool-select')
  await capture('Street-07')
  assert.equal((await project()).routes.length, 3)
  assert.deepEqual(errors, [])
  console.log('Dual edges, roadside snap, dragged exit and rail crossing OK')
} finally {
  await browser.close()
}
