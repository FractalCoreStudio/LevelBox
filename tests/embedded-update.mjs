import {chromium} from 'playwright-core'
import {spawn} from 'node:child_process'
import {readFileSync,existsSync,mkdtempSync,readdirSync,copyFileSync,mkdirSync} from 'node:fs'
import {setTimeout as delay} from 'node:timers/promises'
import {strict as assert} from 'node:assert'
mkdirSync('test-results',{recursive:true})
const dir=mkdtempSync('test-results/transfer-')
const generator=existsSync('../Generator/studio-bridge.cjs')?'../Generator':'Unreal/UE59/LevelBox/Generator'
const fixture=existsSync('test-results/studio-check/Map.levelbox.json')?'test-results/studio-check/Map.levelbox.json':generator+'/../Examples/Nordhafen.levelbox.json'
copyFileSync(fixture,dir+'/source.json')
const child=spawn(process.execPath,[generator+'/studio-bridge.cjs',dir],{windowsHide:true})
let browser
try{
 for(let i=0;i<120&&!existsSync(dir+'/url.txt');i++)await delay(60)
 const url=readFileSync(dir+'/url.txt','utf8')
 browser=await chromium.launch({executablePath:process.env.CHROMIUM || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 const page=await browser.newPage({viewport:{width:1380,height:875}})
 const issues=[]
 page.on('pageerror',e=>issues.push(e.message))
 page.on('console',m=>{if(m.type()==='error')issues.push(m.text().slice(0,100))})
 await page.goto(url,{timeout:60000})
 await page.waitForSelector('#send-ue')
 const action=a=>page.locator('[data-a="'+a+'"]').first().click()
 await page.waitForTimeout(500)
 await page.screenshot({path:'test-results/default-embedded.png'})
 for(const width of [1380,900,740]){
   await page.setViewportSize({width,height:875})
   assert(await page.evaluate(()=>{
     const box=sel=>document.querySelector(sel)?.getBoundingClientRect()
     const modes=box('#modes'),history=box('#history'),send=box('#send-ue')
     return send.width>0&&send.right<=innerWidth&&(!history?.width||modes.right<=history.left+1)
   }), 'Overlapping header at '+width)
 }
 await page.setViewportSize({width:1380,height:875})
 await action('look')
 await action('hour-6')
 await page.locator('#scene').click({position:{x:330,y:140}})
 for(let i=0;i<60&&!existsSync(dir+'/draft.json');i++)await delay(60)
 assert(existsSync(dir+'/draft.json')&&!existsSync(dir+'/revision.txt'),'Autosave must not commit to Unreal')
 await page.locator('#send-ue').click()
 for(let i=0;i<60&&!existsSync(dir+'/transfer-1.json');i++)await delay(60)
 const source=JSON.parse(readFileSync(dir+'/transfer-1.json','utf8'))
 const inputs=JSON.parse(readFileSync(fixture,'utf8'))
 assert.equal(source.name,inputs.name)
 assert(source.routes.length>0&&source.objects.length>0)
 assert.equal(source.shapes?.length??0,inputs.shapes?.length??0)
 if(fixture.includes('studio-check'))assert(source.objects.length>200&&source.shapes.length===3)
 await action('project')
 await action('save')
 for(let i=0;i<60&&!existsSync(dir+'/Exports');i++)await delay(60)
 await delay(350)
 const file=readdirSync(dir+'/Exports')[0]
 assert.deepEqual(JSON.parse(readFileSync(dir+'/Exports/'+file)),source)
 const originalName=await page.locator('#project-name').innerText()
 const snapshot=readFileSync(dir+'/draft.json','utf8')
 await action('project')
 await action('traffic-example')
 assert.match(await page.locator('#project-name').innerText(),/Test .*Lindenhafen/)
 await action('look')
 await action('hour-12')
 await page.locator('#scene').click({position:{x:330,y:140}})
 await delay(380)
 assert.equal(readFileSync(dir+'/draft.json','utf8'),snapshot)
 assert.equal(readFileSync(dir+'/revision.txt','utf8'),'1')
 await action('project')
 await action('traffic-example')
 await action('traffic-return')
 assert.equal(await page.locator('#project-name').innerText(),originalName)
 await delay(420)
 assert.deepEqual(JSON.parse(readFileSync(dir+'/draft.json','utf8')),source)
 console.log('Embedded edit, isolated test drive, return, populated map transfer and project export OK.',issues)
 assert.deepEqual(issues.filter(x=>!x.includes('404')),[])
}finally{
 if(browser)await browser.close()
 child.kill()
}
