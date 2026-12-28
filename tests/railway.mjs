import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true, args: ['--enable-unsafe-swiftshader','--use-angle=swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: {width: 1440, height: 900} })
  const errors = []
  page.on('pageerror', e => { errors.push(e.message); console.error(e.message) })
  page.setDefaultTimeout(14000)
  page.setDefaultNavigationTimeout(45000)
  await page.addInitScript(() => {
    localStorage.setItem('levelbox.project.v1', JSON.stringify({
      format:'levelbox-1', name:'Bahn', objects:[], routes:[], heights:Array(181**2).fill(10),
      settings:{land:'flat', size:1000, density:0, relief:0, water:0, seed:40, town:false},
    }))
  })
  await page.goto(process.env.URL || pathToFileURL('LevelBox.html').href)
  const data = () => page.evaluate(() => JSON.parse(localStorage['levelbox.project.v1']))
  const click = a => page.locator('[data-a="' + a + '"]').first().click()
  await click('2d')
  await click('tool-rail')
  await page.mouse.click(360,435)
  await page.mouse.click(860,435)
  await page.keyboard.press('Enter')
  assert.equal((await data()).routes[0].kind,'rail')
  await click('station-pair')
  const m=await data()
  assert.equal(m.objects.length,2)
  await click('station-pick-'+m.objects[0].id)
  await page.locator('input[data-k="label"]').fill('Westbahnhof')
  await page.keyboard.press('Tab')
  await click('traffic')
  await page.locator('#train-hud').waitFor()
  await page.waitForFunction(()=>document.querySelector('#train-hud small').textContent.includes('Westbahnhof'))
  await click('train-follow')
  await click('train-rate')
  await click('train-rate')
  await page.waitForFunction(()=>document.querySelector('#train-hud strong').textContent.match(/[1-9]\d* km\/h/),null,{timeout:35000})
  await click('traffic')
  assert.equal(await page.locator('#train-hud small').textContent(),'Pausiert')
  await click('traffic')
  await click('station-flip')
  assert.notEqual((await data()).objects[0].z,m.objects[0].z)
  assert.deepEqual(errors,[])
  console.log('Rail-only map, platform pair, rename, dwell, motion, follow, pause and side change OK')
} finally { await browser.close() }
