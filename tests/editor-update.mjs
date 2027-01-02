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
      format:'levelbox-1', name:'Bahn', objects:[], routes:[{id:'one',kind:'rail',w:5.5,tracks:1,points:[{x:-360,z:0},{x:360,z:0}]},{id:'two',kind:'rail',w:5.5,tracks:1,points:[{x:-360,z:-60},{x:360,z:-60}]},{id:'road',kind:'road',lanes:2,w:16,left:'foot',right:'foot',points:[{x:-360,z:80},{x:360,z:80}]}], heights:Array(181**2).fill(10),
      settings:{land:'flat', size:1000, density:0, relief:0, water:0, seed:40, town:false},
    }))
  })
  await page.goto(process.env.URL || pathToFileURL('LevelBox.html').href)
  const data = () => page.evaluate(() => JSON.parse(localStorage['levelbox.project.v1']))
  const click = a => page.locator('[data-a="' + a + '"]').first().click()

 await click('2d')
 await click('plot-options:0:0')
 await click('tile-choice:landscape:valley')
 await click('tile-choice:biome:dry')
 await page.locator('#tileSeed').fill('6062')
 await click('tile-apply')
 assert.equal((await data()).tiles?.settings['0,0'].seed,6062)
 assert.equal((await data()).tiles?.settings['0,0'].landscape,'valley')
 assert.equal((await data()).tiles?.settings['0,0'].biome,'dry')
 await click('undo')
 assert.equal((await data()).tiles,undefined)
 await click('2d')
 await click('tool-road')
 await click('quick-mode-tunnel')
  await page.locator('label:has([data-k="interior"][value="rail"])').click()
  await page.locator('label:has([data-k="boreTracks"][value="2"])').click()
  await page.locator('label:has([data-k="tunnelWays"][value="both"])').click()
 await page.locator('[data-k="openCuts"]').evaluate(el=>el.click())
 await page.locator('[data-k="autoConnect"]').evaluate(el=>el.click())
 await page.mouse.click(350,310)
 await page.mouse.click(650,320)
 const r=(await data()).routes.find(r=>r.kind==='tunnel')
 assert(r&&r.interior==='rail'&&r.boreTracks===2&&r.w>=19&&r.tunnelWays==='both'&&r.openCuts)
 await click('portal-b')
 await page.mouse.click(780,334)
 await page.keyboard.press('Enter')
 assert((await data()).routes.filter(r=>r.kind==='rail').some(r=>r.tracks===2))
 await click('tool-select')
 await click('travel')
 await click('ride-fly')
 await page.mouse.click(523,482)
 await page.keyboard.down('w')
 await page.waitForTimeout(320)
 await page.keyboard.up('w')
 assert(await page.locator('body.walking').count())
 await page.keyboard.press('Escape')
 await click('export')
 const [png]=await Promise.all([page.waitForEvent('download'),click('map-image')])
 assert(png.suggestedFilename().endsWith('.map.png'))
 await page.screenshot({path:'test-results/editor-update.png'})
 console.log('OK tile, tunnel, portal, flight, map PNG')
 assert.deepEqual(errors,[])
} finally{await browser.close()}
