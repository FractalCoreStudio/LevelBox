import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { mkdir } from 'node:fs/promises'
import { BoxGeometry, Mesh, MeshBasicMaterial } from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend?.()
  }
}
const model = Buffer.from(
  await new GLTFExporter().parseAsync(new Mesh(new BoxGeometry(1, 2, 1), new MeshBasicMaterial()), {
    binary: true,
  }),
)
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1380, height: 910 } })
page.setDefaultTimeout(75000)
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
const npc = (k) => page.locator('[data-person="' + k + '"]')
const project = () => page.evaluate(() => JSON.parse(localStorage.getItem('levelbox.project.v1')))
const capture = (file) => page.screenshot({ path: 'test-results/' + file + '.png' })
try {
  await mkdir('test-results', { recursive: true })
  await page.goto(process.env.URL || 'http://localhost:3000/', { waitUntil: 'networkidle' })
  await click('tool-people')
  await click('npc-batch')
  const m = await project()
  assert.equal(m.people.length, 5)
  assert.equal(new Set(m.people.map((p) => p.home)).size, 5)
  assert(m.people.every((p) => p.home && p.goal))
  await capture('Residents-06')
  await npc('name').fill('Mika')
  await npc('name').press('Tab')
  await page.locator('[data-fold="person"] summary').click()
  await npc('avatar').fill('BP_Mika')
  await npc('avatar').press('Tab')
  assert.equal((await project()).people[0].avatar, 'BP_Mika')
  await click('npc-route')
  await npc('mult').selectOption('20')
  await capture('Navigation-06')
  await click('npc-run')
  await page.locator('[data-a="traffic"]').evaluate((el) => el.click())
  await click('npc-focus')
  await capture('Walker-06')
  await click('fit')
  await click('tool-water')
  await click('mode-riverEdit')
  await page.locator('[data-a^="river-"]').first().click()
  await click('in')
  await capture('River-06')
  await page.reload({ waitUntil: 'networkidle' })
  assert.equal((await project()).people[0].name, 'Mika')
  console.log('Manager, preview, profile and persistence OK')
  await click('project')
  await click('new')
  await click('tool-people')
  await click('npc-ref')
  await page.mouse.click(545, 420)
  assert.equal((await project()).reference.cm, 175)
  await click('npc-focus')
  await capture('Reference-06')
  await page
    .locator('#reference-file')
    .setInputFiles({ name: 'Test.glb', mimeType: 'model/gltf-binary', buffer: model })
  await page.locator('[data-a="npc-reset"]').waitFor()
  await click('npc-reset')
  await click('npc-unref')
  assert(!(await project()).reference)
  await click('undo')
  assert((await project()).reference)
  await click('fit')
  await click('2d')
  await click('tool-building')
  await page.mouse.click(550, 420)
  await click('tool-select')
  await page.mouse.click(550, 420)
  await page.locator('[data-fold="door"] summary').click()
  await page.locator('[data-k="face"]').selectOption('front')
  const offset = page.locator('[data-k="doorOffset"]')
  await offset.focus()
  await offset.press('ArrowRight')
  await click('entry-auto')
  await click('entry-foot')
  await page.mouse.click(550, 600)
  await page.keyboard.press('Enter')
  await click('tool-select')
  await page.mouse.click(550, 420)
  await click('entry-focus')
  await capture('Entrance-06')
  assert.match(await page.locator('.trip-info').innerText(), /Gehweg ·/)
  assert.deepEqual(errors, [])
  console.log('Reference, local GLB, undo OK')
} catch (err) {
  await capture('NPC-error')
  throw err
} finally {
  await browser.close()
}
