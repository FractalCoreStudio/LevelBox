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

  page.setDefaultTimeout(25000)
  assert.equal(await page.locator('#look-name').textContent(),'Topografie')
  await click('2d')
  await click('look')
  await click('look-shaded')
  await click('look')
  await click('tool-rail')
  await click('quick-mode-station')
  await page.mouse.click(590,474)
  const o=(await data()).objects.find(v=>v.kind==='station')
  assert(o?.attached==='one')
  await click('station-pick-'+o.id)
  await click('station-extra-2')
  assert.equal((await data()).routes.filter(r=>r.yard).length,2)
  await page.locator('[data-fold="hub-lines"] summary').click()
  await click('station-line-two')
  assert.deepEqual((await data()).objects[0].lines,['two'])
  await click('amenity-parking')
  await click('amenity-bus')
  assert.equal((await data()).objects.length,3)
  if(process.env.CAPTURE)await page.screenshot({path:'test-results/hub.png'})
  await click('tool-island')
  for(const [x,y] of [[420,245],[590,185],[710,330],[506,345]])await page.mouse.click(x,y)
  await page.locator('#island-ok').waitFor()
  await click('island-confirm')
  assert.equal((await data()).islands.length,1)
  await click('tool-select')
  await click('plot:0:-1')
  assert.equal((await data()).tiles.top,1)
  if(process.env.CAPTURE)await page.screenshot({path:'test-results/plots.png'})
  assert.deepEqual(errors,[])
  console.log('Topography, category view, station, lines, amenities, island preview, north tile OK')
} finally { await browser.close() }
