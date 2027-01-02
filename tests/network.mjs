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
  const path = folder + 'network-ui.' + ext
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

  await select('lanes', '2')
  await page.locator('[data-fold="road-advanced"] > summary').click()
  await page.locator('[data-fold="parking"] > summary').click()
  await select('parking', 'left')
  await select('parkAngle', '30')
  await draw(138, 404, 896, 404)
  await capture('coastal')
  await select('parking', 'none')
  await page.locator('[data-fold="road-advanced"] > summary').click()
  await page.getByText('Ausfahrt ansetzen').click()
  await draw(484, 408, 724, 580)
  assert.equal((await project()).routes[1].branch, true)
  await page.getByText('Ausfahrt ansetzen').click()
  await click('tool-rail')
  await select('tracks', '2')
  await page.locator('[data-fold="rail-advanced"] > summary').click()
  await page.locator('[data-fold="base"] > summary').click()
  await select('base', 'bridge')
  for (const key of ['startHeight', 'endHeight']) {
    await page.locator('[data-k="' + key + '"]').evaluate((el) => {
      el.value = '10'
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.dispatchEvent(new Event('change', { bubbles: true }))
    })
  }
  await draw(158, 236, 837, 236)
  await click('mode-station')
  await page.mouse.click(389, 187)
  const data = await project()
  assert(data.objects[0].offset >= 9)
  assert.equal(data.routes[2].tracks, 2)
  await click('3d')
  await click('mode-rail')
  await capture('bridge')
  const json = JSON.parse(await readFile(await download('ue', 'levelbox.ue.json'), 'utf8'))
  assert.equal(json.Format, 'levelbox-ue-1')
  for (const slot of ['station', 'parkingBay', 'exit', 'catenary', 'streetlight'])
    assert(
      json.Sockets.some((s) => s.Slot === slot),
      slot,
    )
  assert.equal(json.Routes[2].Points[0].Z, 2300)
  assert.equal(json.Routes[0].ParkingAngle, 30)
  await click('close')
  const glb = await readFile(await download('glb', 'glb'))
  const { issues } = await validator.validateBytes(new Uint8Array(glb), { maxIssues: 5 })
  console.log(issues)
  assert.equal(issues.numErrors, 0)
  assert.equal(errors.length, 0)
  console.log('Level Box browser tests passed')
} catch (err) {
  await capture('network-error')
  throw err
} finally {
  await browser.close()
}
