import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { mkdir, readFile } from 'node:fs/promises'
import validator from 'gltf-validator'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
const page = await browser.newPage({ viewport: { width: 1180, height: 760 }, acceptDownloads: true })
page.setDefaultTimeout(75000)
const errors = []
page.on('pageerror', (e) => {
  errors.push(e.message)
  console.error(e.message)
})
page.on('console', (m) => {
  if (m.type() === 'error') console.error(m.text().slice(-800))
})
const click = (a) =>
  page
    .locator('[data-a="' + a + '"]')
    .first()
    .click()
const key = (k) => page.locator('[data-k="' + k + '"]')
const select = (k, v) => key(k).selectOption(v)
const fold = (k) => page.locator('details[data-fold="' + k + '"] > summary').click()
const project = () => page.evaluate(() => JSON.parse(localStorage.getItem('levelbox.project.v1')))
const capture = (name) => page.screenshot({ path: 'test-results/' + name + '.png' })
const down = async (a, out) => {
  await click('export')
  const d = page.waitForEvent('download')
  await click(a)
  const file = await d
  await file.saveAs('test-results/' + out)
  return await readFile('test-results/' + out)
}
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
  await click('project')
  await click('new')
  await click('2d')
  await page.evaluate(() => {
    for (let i = 0; i < 6; i++) document.querySelector('[data-a="in"]').click()
  })
  await click('tool-road')
  await fold('road-advanced')
  await fold('mark')
  await select('region', 'jp')
  await fold('mark')
  await fold('frontage')
  await page.locator('label:has([data-k="sides"][value="house"])').click()
  await fold('frontage')
  await fold('materials')
  await page.locator('input[data-texture="surface"]').setInputFiles('public/coast.webp')
  await page.getByText('Ersetzen', { exact: true }).first().waitFor()
  await click('profiles')
  await page.locator('#profile-name').fill('Uferstraße')
  await click('saveprofile')
  await click('close')
  await line([
    [164, 370],
    [463, 370],
    [785, 370],
  ])
  let m = await project()
  assert.equal(m.routes[0].traffic, 'left')
  assert(m.routes[0].textures.surface && m.profiles['Uferstraße'])
  assert(m.objects.length > 1)
  await click('tool-select')
  await page.mouse.click(464, 370)
  await capture('spline')
  await drag(463, 370, 463, 485)
  const changed = await project()
  const unitsPerPixel = (m.routes[0].knots[2].x - m.routes[0].knots[0].x) / (785 - 164)
  const shift = changed.routes[0].knots[1].z - m.routes[0].knots[1].z
  assert(Math.abs(shift - (485 - 370) * unitsPerPixel) < 0.02, 'Handle must follow the pointer exactly')
  assert(changed.objects.some((o) => m.objects.find((p) => p.id === o.id && p.z !== o.z)))
  await click('undo')
  await click('redo')
  console.log('Road spline, profile, image and lot tracking passed')
  await click('tool-rail')
  await line([
    [156, 155],
    [740, 155],
  ])
  await click('tool-select')
  await page.mouse.click(311, 155)
  await drag(351, 155, 390, 232)
  m = await project()
  assert(m.routes[1].knots[0].outgoing)
  await capture('rail-curve')
  await click('tool-square')
  await click('mode-bench')
  await page.mouse.click(193, 670)
  await click('tool-building')
  await click('mode-shop')
  await select('role', 'npc')
  await select('architecture', 'japan')
  await page.mouse.click(710, 630)
  await click('tool-select')
  await page.mouse.click(710, 630)
  await key('label').fill('Kiosk')
  await key('label').blur()
  await click('quests')
  await page.locator('#quest-name').fill('Rundgang')
  await click('newq')
  await click('addq-0')
  await capture('quests')
  await click('close')
  m = await project()
  assert(m.quests[0].steps[0] === m.objects.at(-1).id)
  assert.equal(m.objects.at(-1).role, 'npc')
  await click('look')
  for (const look of ['heat', 'white', 'contour', 'land']) {
    await click('look-' + look)
    assert.equal(await page.locator('.look-grid .selected').count(), 1)
  }
  await click('hour-23')
  assert.equal(await page.locator('#clock').innerText(), '23:00')
  await page.getByText('Tageslauf · 60 Sekunden').click()
  await page.waitForFunction(() => document.querySelector('#clock').textContent !== '23:00')
  await capture('time')
  await click('hour-12')
  await click('look')
  await click('walk')
  await page.mouse.click(426, 628)
  await page.locator('body.walking').waitFor()
  await page.keyboard.down('w')
  await drag(460, 360, 535, 358)
  await page.keyboard.up('w')
  await capture('walk')
  await page.keyboard.press('Escape')
  assert(!(await page.locator('body.walking').count()))
  console.log('Quest location, look menu and walking passed')
  const data = JSON.parse((await down('ue', 'studio.ue.json')).toString())
  assert.equal(data.Quests[0].Steps[0], m.objects.at(-1).id)
  assert(data.Surfaces.some((s) => s.MaterialKey.startsWith('surface_') && s.UVs.length > 10))
  await click('close')
  const glb = await down('glb', 'studio.glb')
  const { issues } = await validator.validateBytes(new Uint8Array(glb), { maxIssues: 5 })
  console.log(issues)
  assert.equal(issues.numErrors, 0)
  const saved = await down('save', 'studio.levelbox.json')
  await click('project')
  await click('new')
  await page.locator('#file').setInputFiles('test-results/studio.levelbox.json')
  await page.waitForFunction(
    () => JSON.parse(localStorage.getItem('levelbox.project.v1')).quests?.length === 1,
  )
  assert.deepEqual(await project(), JSON.parse(saved.toString()))
  assert.deepEqual(errors, [])
  console.log('Studio browser tests passed')
} catch (err) {
  await capture('studio-error')
  throw err
} finally {
  await browser.close()
}
