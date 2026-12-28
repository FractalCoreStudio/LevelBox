import http from 'node:http'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const served=await readFile('docs/index.html')
assert(served.equals(await readFile('LevelBox.html')))
const requests=[]
const server=http.createServer((req,res)=>{
 if(req.url!=='/LevelBox/'){requests.push(req.url);res.writeHead(404).end();return}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(served)
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
let browser
try {
 browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 const page=await browser.newPage({viewport:{width:1600,height:940}})
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 await page.goto('http://127.0.0.1:'+server.address().port+'/LevelBox/')
 await page.locator('[data-a="2d"]').click()
 await page.locator('[data-a="plot:1:0"]').click()
 await page.locator('[data-a="export"]').click()
 await page.locator('[data-a="ue"]').waitFor()
 assert.equal(await page.locator('[data-a="godot"]').count(),0)
 assert.equal(await page.locator('#send-ue').count(),0)
 assert.equal(errors.length,0,errors.join('\n'))
 assert.equal(requests.filter(path=>path!=='/favicon.ico').length,0,requests.join(','))
 console.log('Pages smoke test passed at /LevelBox/.')
}finally{
 await browser?.close()
 server.close()
}
