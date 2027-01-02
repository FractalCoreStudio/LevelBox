import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { mkdir, readFile } from 'node:fs/promises'
import validator from 'gltf-validator'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, acceptDownloads: true })
page.setDefaultTimeout(75000)
if (process.env.URL?.endsWith('/LevelBox.html')) {
  await page.route('**/*', (route) => {
    if (route.request().isNavigationRequest()) return route.continue()
    errors.push(route.request().url())
    return route.abort()
  })
}
const output = 'test-results/'
await mkdir(output, { recursive: true })
const errors = []
page.on('pageerror', (err) => {
  errors.push(err)
  console.error(err)
})
page.on('console', (m) => {
  if (['warning', 'error'].includes(m.type())) console.log(m.text().slice(0, 200))
})
const button = (a) => page.locator('[data-a="' + a + '"]').first()
const click = async (a) => button(a).click()
const project = () => page.evaluate(() => JSON.parse(localStorage.getItem('levelbox.project.v1')))
const capture = (name) => page.screenshot({ path: output + name + '.png', animations: 'disabled' })
const download = async (a) => {
  await click('export')
  const result = page.waitForEvent('download')
  await click(a)
  const file = await result
  const path = output + file.suggestedFilename()
  await file.saveAs(path)
  return path
}
try {
  await page.goto(process.env.URL || 'http://localhost:3000/', { waitUntil: 'networkidle', timeout: 90000 })
  await button('generate').waitFor()
  await capture('coast')
  console.log('Initial render', new Date())
  assert.equal(
    await page
      .locator('.preset img')
      .evaluateAll((imgs) => imgs.filter((img) => img.naturalWidth === 400).length),
    3,
  )
  const model = await download('glb')
  const glb = await readFile(model)
  const { issues, info } = await validator.validateBytes(new Uint8Array(glb), { maxIssues: 12 })
  console.log(
    'GLB',
    info.totalTriangleCount,
    issues.numWarnings,
    'warnings',
    issues.numErrors,
    'errors',
    issues.messages.slice(0, 2),
  )
  assert.equal(issues.numErrors, 0)
  const original = await download('save')
  const start = JSON.parse(await readFile(original, 'utf8'))
  console.log('Original', start.routes.length, start.objects.length)
  const raw = await readFile(await download('r16'))
  assert.equal(raw.length, 1009 ** 2 * 2)
  for (const i of [0, 504, 1008])
    for (const j of [0, 504, 1008]) {
      const y = start.heights[((j * 180) / 1008) * 181 + (i * 180) / 1008]
      assert.equal(raw.readUInt16LE(2 * (j * 1009 + i)), Math.round(y * 64 + 32768))
    }
  await click('close')
  const png = await readFile(await download('png'))
  assert.equal(png.subarray(1, 4).toString(), 'PNG')
  console.log('Height and image exports checked')
  await click('project')
  await click('new')
  assert.equal((await project()).objects.length, 0)
  await click('2d')
  await click('tool-road')
  await page.locator('[data-fold="road-advanced"] > summary').click()
  await page.locator('[data-fold="frontage"] > summary').click()
  await page.locator('label:has([data-k="sides"][value="shop"])').click()
  await page.mouse.click(352, 400)
  await page.mouse.click(590, 400)
  await page.keyboard.press('Enter')
  assert.equal((await project()).routes.length, 1)
  assert((await project()).objects.length > 0)
  console.log('Route with shops', new Date())
  await click('traffic')
  assert.equal(await button('traffic').innerText(), 'Pausieren')
  await click('traffic')
  await click('tool-building')
  await page.mouse.click(512, 535)
  const count = (await project()).objects.length
  await click('tool-select')
  await page.mouse.click(512, 535)
  await button('delete').waitFor()
  await page.mouse.move(512, 535)
  await page.mouse.down()
  await page.mouse.move(564, 558, { steps: 2 })
  await page.mouse.up()
  const moved = (await project()).objects.at(-1)
  await click('delete')
  assert.equal((await project()).objects.length, count - 1)
  await click('undo')
  assert.equal((await project()).objects.length, count)
  assert.deepEqual((await project()).objects.at(-1), moved)
  await click('redo')
  await click('undo')
  console.log('Move/undo/redo', new Date())
  await click('tool-terrain')
  await page.mouse.click(466, 300)
  assert(Math.max(...(await project()).heights) > 15)
  await click('tool-water')
  await page.mouse.click(365, 536)
  assert(Math.min(...(await project()).heights) < 0)
  await click('mode-river')
  await page.mouse.move(366, 541)
  await page.mouse.down()
  await page.mouse.move(380, 700, { steps: 5 })
  await page.mouse.up()
  await click('tool-rail')
  await page.mouse.click(285, 315)
  await page.mouse.click(689, 315)
  await click('finish')
  await click('mode-stop')
  await page.mouse.click(560, 320)
  await click('tool-forest')
  await page.mouse.click(698, 492)
  assert((await project()).objects.some((o) => o.kind === 'tree'))
  await click('tool-square')
  await page.mouse.click(687, 586)
  await click('mode-pier')
  await page.mouse.click(420, 535)
  await page.mouse.click(360, 535)
  await click('finish')
  await click('tool-road')
  await click('mode-tunnel')
  await page.mouse.click(423, 300)
  await page.mouse.click(517, 300)
  assert.equal((await project()).routes.find((r) => r.kind === 'tunnel')?.points.length, 2)
  await click('3d')
  await click('in')
  await click('fit')
  await capture('tools')
  console.log('Editing tests', new Date())
  await click('tool-select')
  await click('land-valley')
  await click('generate')
  assert.equal((await project()).settings.land, 'valley')
  await capture('valley')
  await click('land-mountains')
  await click('generate')
  assert.equal((await project()).settings.land, 'mountains')
  await click('layers')
  await click('layer-forest')
  await capture('mountains')
  await page.locator('#file').setInputFiles(original)
  await page.waitForFunction(
    () => JSON.parse(localStorage.getItem('levelbox.project.v1')).settings.land === 'coast',
  )
  assert.deepEqual(await project(), start)
  await click('project')
  await click('rename')
  await page.locator('#rename').fill('Testkarte')
  await page.keyboard.press('Enter')
  assert.equal((await project()).name, 'Testkarte')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.reload({ waitUntil: 'networkidle' })
  await page.getByText('Testkarte').waitFor()
  await capture('mobile')
  await click('show')
  await capture('mobile-generator')
  await page.setViewportSize({ width: 1366, height: 720 })
  await capture('laptop')
  assert.equal(errors.length, 0)
  console.log('Passed')
} finally {
  await browser.close()
}
