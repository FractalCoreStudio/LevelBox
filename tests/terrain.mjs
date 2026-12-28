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
 for(const [tool,mode,pts] of [
   ['terrain','ridge',[[300,300],[480,294],[700,310]]],
   ['forest','woods',[[330,530],[530,540],[550,650],[340,650]]],
   ['forest','clearing',[[380,565],[450,570],[450,615],[385,615]]],
   ['road','trail',[[360,470],[500,440],[750,420]]]
 ]){
   await click('tool-'+tool)
   await click('quick-mode-'+mode)
   for(const p of pts)await page.mouse.click(...p)
   await page.keyboard.press('Enter')
   await page.waitForTimeout(250)
   const m=await data()
   console.log(mode,m.shapes?.map(r=>r.shape),m.objects.length,m.routes.length)
   assert(mode==='trail'?m.routes.some(r=>r.trail):m.shapes?.some(r=>r.shape===mode))
 }
 assert.deepEqual(errors,[])
} finally{await browser.close()}
