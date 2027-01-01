import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import { existsSync, readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const executablePath = process.env.CHROMIUM || [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium',
].find(f=>existsSync(f))
const browser = await chromium.launch({executablePath,args:['--enable-unsafe-swiftshader']})
const page = await browser.newPage({viewport:{width:983,height:1196}})
page.setDefaultTimeout(15000)
const errors=[]
page.on('pageerror', e=>errors.push(e.message))
const click = action=>page.locator('[data-local="'+action+'"]').first().click()
const inspect = () => page.evaluate(() => {
  const bounds = node => {
    const r=node.getBoundingClientRect()
    return [r.left,r.top,r.right,r.bottom].map(Math.round)
  }
  const clean = nodes => nodes.filter(n=>n.offsetWidth&&n.offsetHeight&&getComputedStyle(n).visibility!=='hidden')
  const issues=[]
  const check = (nodes,screen=true) => {
    for (const [i,a] of nodes.entries()) {
      const [x,y,x2,y2]=bounds(a)
      const key=n=>n.id||n.dataset.a||n.className
      if (screen && (x<0||x2>innerWidth||y<0||y2>innerHeight)) issues.push([key(a),'offscreen',bounds(a)])
      for (const b of nodes.slice(i+1)) {
        const [u,v,u2,v2]=bounds(b)
        if (x2>u&&u2>x&&y2>v&&v2>y) issues.push([key(a),key(b),bounds(a),bounds(b)])
      }
    }
  }
  check(clean([...document.querySelectorAll('header > :not(.spacer)')]))
  const ui='#tools,#quick,#train-hud,#viewbar,#curvebar,#compass,#help,#legend'
  check(clean([...document.querySelectorAll(ui+',#inspector')]))
  return issues
})
try {
  await page.addInitScript(()=>{
    const home = {kind:'house',id:'h1',role:'home',angle:0,style:0,w:16,d:14,h:10,x:-50,z:-12}
    localStorage.setItem('levelbox.project.v1',JSON.stringify({
      format:'levelbox-1',name:'Lokaler Marktplatz',heights:Array(181**2).fill(10),
      settings:{land:'flat', size:1000, density:0, relief:0, water:0, seed:40, town:false},
      objects:[home,{...home,id:'s1',kind:'shop',role:'shop',x:50}],
      routes:[{kind:'foot',w:5,id:'f1',points:[{x:-64,z:2},{x:64,z:2}]},
        {kind:'rail',w:5.5,id:'r2',points:[{x:-350,z:300},{x:350,z:300}]}],
    }))
  })
  await page.goto(pathToFileURL(process.argv[2]||'LevelBox.html').href)
  await page.locator('#tools button').first().waitFor()
  if (process.env.PREVIEW_CSS) {
    const css=readFileSync('src/style.css','utf8')
    await page.addStyleTag({content:css.slice(css.indexOf('/* Compact viewport docks'))})
    await page.addStyleTag({path:'src/local-design.css'})
  }
  await page.locator('[data-a="local-design"]').click()
  await page.locator('#local-design-panel').waitFor()
  await page.locator('select[name=site]').selectOption('s1')
  await page.locator('[name=worker]').fill('Klara')
  await page.locator('[data-edit=vendor] button').click()
  assert.equal(await page.locator('[name=worker]').inputValue(),'Klara')
  await click('tab-set')
  assert.equal(await page.locator('[data-local^=place-]').count(),6)
  await click('auto-bench')
  await page.locator('.ld-ok').filter({hasText:'Bank'}).waitFor()
  await click('tab-flow')
  await page.locator('[data-edit=new] input').fill('Der Markt')
  await page.locator('[data-edit=new] button').click()
  assert.equal(await page.locator('select[name=quest] option:checked').innerText(),'Der Markt')
  await page.locator('[data-edit=add] button').click()
  await page.locator('[data-edit=note] input').fill('Verkauf öffnen')
  await page.locator('[data-edit=note] button').click()
  await click('tab-sites')
  await click('tab-flow')
  assert.equal(await page.locator('[data-edit=note] input').inputValue(),'Verkauf öffnen')
  await click('close')
  await page.locator('[data-a="2d"]').click()
  await page.locator('[data-a=tool-road]').click()
  await page.mouse.click(180,420)
  await page.mouse.click(300,495)
  await page.mouse.click(450,445)
  await page.keyboard.press('Enter')
  await page.mouse.click(300,495)
  await page.locator('#curvebar').waitFor()
  await page.locator('[data-a=traffic]').click()
  await page.evaluate(()=>document.fonts.ready)
  const failures=[]
  for (const width of [983,860,1050,1240,1440,768,700,600,390,360,320]) {
    await page.setViewportSize({width,height:width===983?1196:760})
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
    const issues=await inspect()
    if (issues.length) failures.push({width,issues})
    if (width<860) {
      await page.locator('#inspector').evaluate(el=>el.classList.remove('open'))
      const bare=await inspect()
      if (bare.length) failures.push({width,bare})
    }
    if (process.env.DEBUG_LAYOUT && [983,390].includes(width)) await page.screenshot({path:'test-results/local-'+width+'.png'})
    if (width<860) await page.locator('#inspector').evaluate(el=>el.classList.add('open'))
  }
  console.log(JSON.stringify({errors,failures}))
  assert.equal(errors.length+failures.length,0)
} finally {
  await browser.close()
}
