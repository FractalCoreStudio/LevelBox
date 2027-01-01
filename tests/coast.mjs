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
  page.setDefaultTimeout(15000)
  page.setDefaultNavigationTimeout(45000)
  await page.addInitScript(() => {
    const key = 'levelbox.project.v1'
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({
      format:'levelbox-1', name:'Pen', objects:[], routes:[], heights:Array.from({length:181**2},(_,i)=>Math.min(16,Math.max(-15,(Math.floor(i/181)-90)*2))),
      settings:{land:'flat', size:1000, density:0, relief:0, water:0, seed:40, town:false},
    }))
  })
  await page.goto(process.env.URL || pathToFileURL('LevelBox.html').href)
  const data = () => page.evaluate(() => JSON.parse(localStorage['levelbox.project.v1']))
  const click = a => page.locator('[data-a="' + a + '"]').first().click()
  const at = (x,y) => page.mouse.click(x,y)
  const drag = async (x,y,X,Y) => {
    await page.mouse.move(x,y)
    await page.mouse.down()
    await page.mouse.move(X,Y,{steps:5})
    await page.mouse.up()
  }
  await click('2d')

  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(-300))})
  await click('tool-water')
  await click('mode-beachPaint')
  await page.screenshot({path:'test-results/coast-start.png'})
  await page.locator('#inspector [data-k="palms"]').check({force:true})
  await at(405,477);await drag(580,477,640,496);await at(755,477)
  await page.keyboard.press('Enter')
  await page.waitForTimeout(500)
  await page.screenshot({path:'test-results/coast-set.png'})
  const shore=async()=> (await data()).shapes?.filter(o=>o.shape==='beach')??[]
  assert.equal((await shore()).length,1)
  assert((await data()).objects.some(o=>o.palm))
  await page.locator('#inspector [data-k="drop"]').press('ArrowRight')
  await click('beach-all')
  assert((await shore())[0].knots.every(k=>Math.abs(k.drop-3.1)<.01))
  await click('tool-water');await click('mode-beachPaint')
  await click('beach-brush')
  await at(903,477)
  await page.waitForTimeout(500)
  assert.equal((await shore()).length,2)
  await click('undo')
  assert.equal((await shore()).length,1)
  await page.reload();await click('2d')
  assert.equal((await shore()).length,1)
  await click('tool-road')
  await click('mode-tunnel')
  await click('tunnel-curve')
  await at(390,634);await drag(566,550,635,561);await at(802,632)
  await page.keyboard.press('Enter')
  await page.waitForTimeout(600)
  const tunnel=(await data()).routes.find(o=>o.kind==='tunnel')
  assert(tunnel?.knots.length===3&&tunnel.points.length>4)
  await click('tool-select')
  await click('local-design')
  await page.locator('#local-design-panel').waitFor({state:'visible'})
  await page.setViewportSize({width:983,height:1196})
  await page.waitForTimeout(400)
  await page.screenshot({path:'test-results/local-small.png'})
  await click('local-design')
  assert(!await page.locator('#local-design-panel').count())
  assert.deepEqual(errors,[])
  console.log('Coast pen/brush, applying depth, undo, reload and local mode OK')
}finally{await browser.close()}
