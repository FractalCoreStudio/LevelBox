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


 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-300))})
 await click('2d')
 await click('tool-road')
 await click('mode-foot')
 await page.locator('[data-fold="path-advanced"] > summary').click()
 await page.locator('label:has([data-k="railings"][value="both"])').click()
 await page.mouse.click(410,340)
 await page.keyboard.down('Shift')
 await page.mouse.move(635,315)
 await page.mouse.down()
 await page.mouse.move(685,352,{steps:5})
 await page.mouse.up()
 await page.keyboard.up('Shift')
 assert.equal(await page.locator('#inspector .content > :first-child [data-a=finish]').count(),1)
 await click('finish')
 const path=(await data()).routes.find(r=>r.kind==='foot')
 assert.equal(path?.railings,'both')
 assert(Math.abs(path.knots[0].z-path.knots[1].z)<.001)
 const t=path.knots[1].incoming
 assert(Math.abs(Math.abs(t.x)-Math.abs(t.z))<.001)
 await click('tool-select')
 for(const mode of ['bus','taxi','car','bike']){
  await click('travel')
  await click('ride-'+mode)
  await page.mouse.click(534,528)
  await page.waitForSelector('body.walking')
  if(mode==='bus'){
   await page.keyboard.press('f')
   await page.getByText('Aufstehen · F').waitFor()
   await page.keyboard.press('f')
   await page.getByText('Hinsetzen · F').waitFor()
   await page.keyboard.press('h')
   await page.waitForSelector('[data-a=request-stop]:disabled')
   await page.screenshot({path:'test-results/bus.png'})
   await page.locator('[data-a=alight]:enabled').waitFor()
   await page.keyboard.press('e')
   await page.waitForSelector('[data-a=change-walk]')
   await page.keyboard.press('e')
   await page.waitForSelector('#journey')
  }
  if(mode==='taxi')await page.waitForSelector('#journey')
  await page.keyboard.press('Escape')
  console.log(mode,'passed')
 }
 await click('traffic')
 assert.deepEqual(errors,[])
 console.log('OK: Shift angles, railing, inspector, simulation, stop request, disembark, walk-up boarding, mode changes')
}finally{await browser.close()}
