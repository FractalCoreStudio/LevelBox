import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
let page
try {
 page=await browser.newPage({viewport:{width:1440,height:900}})
 page.setDefaultTimeout(7500)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await page.addInitScript(()=>{
   localStorage.setItem('levelbox.project.v1', JSON.stringify({
     format:'levelbox-1',name:'Kontrollpunkte',objects:[],routes:[
       {id:'a',kind:'road',lanes:2,w:12,left:'foot',right:'foot',points:[{x:-360,z:0},{x:360,z:0}]},
       {id:'b',kind:'road',lanes:2,w:12,left:'foot',right:'foot',points:[{x:0,z:-130},{x:0,z:240}]},
       {id:'rail',kind:'rail',w:5.5,tracks:1,points:[{x:-360,z:-260},{x:360,z:-260}]}
     ],heights:Array(181**2).fill(10),settings:{land:'flat', size:1000, density:0, relief:0, water:0, seed:40, town:false}
   }))
 })
 await page.goto(process.env.URL||pathToFileURL('LevelBox.html').href,{timeout:40000})
 const read=()=>page.evaluate(()=>JSON.parse(localStorage['levelbox.project.v1']))
 const click=a=>page.locator('[data-a="'+a+'"]').first().click()
 const pull=async (x,y,dx,dy)=>{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y+dy,{steps:4});await page.mouse.up()}
 await click('2d')
 await click('look')
 await click('look-shaded')
 const dimensions=await page.locator('.look-grid button').evaluateAll(bs=>bs.map(b=>[b.offsetWidth,b.offsetHeight]))
 assert.equal(dimensions.length,5)
 assert(dimensions.every(([w,h])=>Math.abs(w-dimensions[0][0])<2&&h===dimensions[0][1]))
 assert.equal(await page.locator('#legend').innerText(),'')
 await page.mouse.click(230,320)
 await click('tool-road')
 const {x,y,s}=await page.evaluate(()=>{
   const c=document.querySelector('#scene').getBoundingClientRect(),width=document.querySelector('#inspector').offsetWidth
   return {x:(c.width+81-width-34)/2,y:c.top+c.height*.5-19,s:Math.min(c.width+(-81-width-34),c.height-70)/1070}
 })
 await pull(x,y,10,5)
 const m=await read()
 assert(m.routes[0].knots&&m.routes[1].knots,'missing junction anchors')
 assert(m.routes[0].knots.some(k=>k.x>4&&m.routes[1].knots.some(q=>q.x===k.x&&q.z===k.z)),'missing shared anchor')
 await click('undo')
 assert(!(await read()).routes[0].knots?.some(k=>k.x>4&&k.x<40))
 await click('tool-rail')
 await page.mouse.click(x-360*s,y-260*s)
 await page.locator('[data-a="tip-station-multi"]').waitFor()
 assert(await page.locator('[data-a="tip-station-multi"]').isEnabled())
 await page.screenshot({path:'test-results/station-review.png'})
 await click('tip-station-multi')
 assert((await read()).objects.some(o=>o.kind==='station'&&o.extra>0))
 await click('tool-road')
 await click('quick-mode-trail')
 await click('trail-manual')
 await page.mouse.click(320,530)
 await pull(450,610,35,-50)
 await page.mouse.click(600,635)
 await page.keyboard.press('Enter')
 const trail=(await read()).routes.find(r=>r.trail)
 assert(trail?.knots[1]?.incoming&&trail.points.length>4,'missing Bézier handle')
 await page.locator('label:has([data-k="trail"][value="dirt"])').click()
 assert((await read()).routes.some(r=>r.trail==='dirt'))
 await page.locator('[data-k="seats"]').evaluate(el=>el.click())
 assert.deepEqual(errors,[])
 console.log('Whitebox, junction drag and undo, station via track end, manual Bézier OK')
} catch(err) {
 if(page) await page.screenshot({path:'test-results/review-fail.png'})
 throw err
}finally{await browser.close()}
