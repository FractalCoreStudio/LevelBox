import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true, args: ['--enable-unsafe-swiftshader','--use-angle=swiftshader'],
})
try {
  const page = await browser.newPage({viewport:{width:1440,height:900}})
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.addInitScript(() => {
    localStorage.setItem('levelbox.project.v1', JSON.stringify({
      format:'levelbox-1', name:'Fangtest', objects:[], routes:[], heights:Array(181**2).fill(10),
      settings:{land:'flat', size:1000, density:0, relief:0, water:0, seed:40, town:false},
    }))
  })
  await page.goto(process.env.URL || pathToFileURL('LevelBox.html').href)
  const routes=()=>page.evaluate(()=>JSON.parse(localStorage['levelbox.project.v1']).routes)
  const click=a=>page.locator('[data-a="'+a+'"]').first().click()
  await click('2d')
  await click('tool-road')
  for(const z of [350,370]){
    await page.mouse.click(380,z)
    await page.mouse.click(800,z)
    await page.keyboard.press('Enter')
  }
  const hosts=await routes()
  assert.equal(hosts.length,2)
  const stroke=async(cycle)=>{
    await page.mouse.click(575,215)
    await page.mouse.move(575,358)
    if(cycle)await page.keyboard.press('Tab')
    if(process.env.CAPTURE)await page.screenshot({path:'test-results/snap-'+Number(cycle)+'.png'})
    await page.mouse.click(575,358)
    await page.keyboard.press('Enter')
    const result=await routes()
    assert.equal(result.length,3)
    assert(Math.abs(result[2].points.at(-1).z-hosts[Number(cycle)].points[0].z)<.001)
    return result
  }
  await stroke(false)
  await page.keyboard.press('Control+z')
  assert.deepEqual(await routes(),hosts)
  await click('tool-road')
  const saved=await stroke(true)
  await page.keyboard.press('Control+z')
  await page.keyboard.press('Control+y')
  assert.deepEqual(await routes(),saved)
  assert.deepEqual(errors,[])
  console.log('Default and Tab-selected targets survived click, undo and redo')
} finally {
  await browser.close()
}
