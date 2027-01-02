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
const select = (key, val) => page.locator(`label:has([data-k="${key}"][value="${val}"])`).click()
const capture = (name) => page.screenshot({ path: folder + name + '.png', animations: 'disabled' })
const project = () => page.evaluate(() => JSON.parse(localStorage.getItem('levelbox.project.v1')))
const draw = async (x, z, ex, ez) => {
  await page.mouse.click(x, z)
  await page.mouse.click(ex, ez)
  await page.keyboard.press('Enter')
}
const download = async (kind, ext) => {
  await click('export')
  const result = page.waitForEvent('download')
  await click(kind)
  const file = await result
  const path = folder + 'paths.' + ext
  await file.saveAs(path)
  return path
}
try {
  await page.goto(process.env.URL || 'http://localhost:3000/', { waitUntil: 'networkidle' })
  await click('project')
  await click('new')
  await click('2d')
  await page.evaluate(() => {
    for (let i = 0; i < 8; i++) document.querySelector('[data-a="in"]').click()
  })
  await click('tool-road')
  await page.locator('[data-fold="sides"] > summary').click()
  await select('left', 'both')
  await select('right', 'foot')
  await draw(135, 400, 900, 400)
  await click('tool-select')
  await page.mouse.click(486, 400)
  await page.locator('[data-fold="sides"] > summary').click()
  await select('right', 'bike')
  let m = await project()
  assert.equal(m.routes[0].right, 'bike')
  assert.equal(m.routes[0].left, 'both')
  await click('tool-building')
  for (const [kind, x] of [
    ['parking', 308],
    ['fuel', 505],
    ['konbini', 691],
  ]) {
    await click('mode-' + kind)
    await page.mouse.click(x, 324)
  }
  m = await project()
  assert.deepEqual(
    m.objects.map((o) => o.kind),
    ['parking', 'fuel', 'konbini'],
  )
  for (const obj of m.objects) assert(Math.abs(obj.z - m.routes[0].points[0].z + 15.5 + obj.d / 2) < 0.01)
  console.log('Both sides and placement verified')
  await click('tool-road')
  await click('mode-bike')
  await draw(240, 533, 770, 533)
  await click('mode-foot')
  await draw(265, 602, 474, 602)
  await click('tool-select')
  await page.mouse.click(351, 602)
  await page.locator('[data-fold="path-advanced"] > summary').click()
  await select('stairs', 'manual')
  assert((await project()).routes[2].lift === 3)
  await page.locator('[data-fold="path-profile"] > summary').click()
  assert.match(await page.locator('.profile strong').innerText(), /^[1-9]/)
  await capture('foot')
  await select('kind', 'bike')
  assert.equal((await project()).routes[2].stairs, undefined)
  await click('undo')
  assert.equal((await project()).routes[2].stairs, 'manual')
  await click('tool-terrain')
  await page.mouse.click(770, 630)
  await click('tool-road')
  await click('mode-foot')
  await draw(540, 628, 810, 628)
  await click('tool-select')
  await page.mouse.click(575, 628)
  await page.locator('[data-fold="path-profile"] > summary').click()
  assert.match(await page.locator('.profile strong').innerText(), /^[1-9]/)
  await capture('profile')
  await click('3d')
  await click('tool-building')
  await click('mode-fuel')
  await capture('lots')
  const glb = await readFile(await download('glb', 'glb'))
  const { issues } = await validator.validateBytes(new Uint8Array(glb), { maxIssues: 5 })
  console.log('Export test', issues)
  assert.equal(issues.numErrors, 0)
  const json = JSON.parse(glb.toString('utf8', 20, 20 + glb.readUInt32LE(12)))
  assert(json.nodes.some((n) => n.name === 'paths'))
  const path = await download('save', 'levelbox.json')
  const saved = await project()
  await click('project')
  await click('new')
  await page.locator('#file').setInputFiles(path)
  await page.waitForFunction(
    () => JSON.parse(localStorage.getItem('levelbox.project.v1')).routes.length === 4,
  )
  assert.deepEqual(await project(), saved)
  assert.deepEqual(errors, [])
  console.log('Passed')
} finally {
  await browser.close()
}
