// Serves only the bundled UI on loopback. One temporary session, no filesystem API.
const http=require('node:http'), fs=require('node:fs'),path=require('node:path')
const {randomUUID}=require('node:crypto')
const dir=process.argv[2],token=randomUUID(),limit=32_000_000
const data=fs.readFileSync(path.join(dir,'source.json')).toString('base64')
const page=fs.readFileSync(path.join(__dirname,'LevelBoxStudio.html'),'utf8')
  .replace('<head>', '<head><script>window.__lbProject="'+data+'"</script>')
let host,last=Date.now(),rev=0
function write(name,bytes) {
  const dst=path.join(dir,name)
  fs.writeFileSync(dst+'.tmp',bytes)
  fs.renameSync(dst+'.tmp',dst)
}
const server=http.createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('X-Frame-Options','DENY')
  function end(status,text=''){res.writeHead(status);res.end(text)}
  if(req.headers.host!==host||req.url!=='/'+token)return end(404)
  if(req.method==='GET'){
    res.setHeader('Content-Type','text/html; charset=utf-8')
    last=Date.now()
    return end(200,page)
  }
  if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return end(403)
  const size=Number(req.headers['content-length'])
  if(!Number.isSafeInteger(size)||size>limit||size<2)return end(413)
  let buf=[],n=0
  req.on('data',c=>{n+=c.length;if(n<=limit)buf.push(c)})
  req.on('end',()=>{
    try {
      if(n!==size||n>limit) return end(413)
      const bytes=Buffer.concat(buf), m=JSON.parse(bytes)
      if(m.format!=='levelbox-1'||!Array.isArray(m.heights)||!Array.isArray(m.routes)||!Array.isArray(m.objects))return end(400)
      write('transfer-'+(++rev)+'.json',bytes)
      write('revision.txt',String(rev))
      last=Date.now()
      end(200)
    } catch {end(400)}
  })
})
server.listen(0,'127.0.0.1',()=>{
  host='127.0.0.1:'+server.address().port
  write('url.txt','http://'+host+'/'+token)
})
setInterval(()=>{if(Date.now()-last>4*3600000 || fs.existsSync(path.join(dir,'stop')))server.close(()=>process.exit())},2000).unref()
