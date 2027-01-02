// Serves only the bundled UI on loopback. One temporary session, no filesystem API.
const http=require('node:http'), fs=require('node:fs'),path=require('node:path')
const {randomUUID}=require('node:crypto')
const dir=process.argv[2],token=randomUUID(),limit=32_000_000
const data=fs.readFileSync(path.join(dir,'source.json')).toString('base64')
// The example can be opened in the studio even when the host has no file picker.
const samplePath=path.join(__dirname,'..','Examples','Lindenhafen.levelbox.json')
let sample=''
try{if(fs.statSync(samplePath).size<limit)sample='window.__lbTrafficSample="'+fs.readFileSync(samplePath).toString('base64')+'";'}catch{}
const page=fs.readFileSync(path.join(__dirname,'LevelBoxStudio.html'),'utf8')
  .replace('<head>', '<head><script>'+sample+'window.__lbProject="'+data+'"</script>')
let host,last=Date.now(),rev=0,transferred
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
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'self' blob: data:; worker-src blob:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
  function end(status,text=''){res.writeHead(status);res.end(text)}
  if(req.headers.host!==host)return end(404)
  if(req.url==='/'+token+'/export'){
    if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/octet-stream')return end(403)
    let name
    try{name=decodeURIComponent(req.headers['x-levelbox-name']||'')}catch{return end(400)}
    if(!/^[a-zA-ZäöüÄÖÜß0-9._ -]{1,140}\.(json|glb|png|r16)$/i.test(name))return end(400)
    const size=Number(req.headers['content-length'])
    if(!Number.isSafeInteger(size)||size<=0||size>256e6)return end(413)
    const folder=path.join(dir,'Exports')
    try{fs.mkdirSync(folder,{recursive:true})}catch{return end(500)}
    const file=path.join(folder,Date.now()+'-'+randomUUID().slice(0,8)+'-'+name)
    const stream=fs.createWriteStream(file,{flags:'wx'})
    let n=0,failed=false
    const fail=()=>{if(failed)return;failed=true;stream.destroy();fs.unlink(file,()=>{});if(!res.headersSent)end(500)}
    req.on('aborted',fail);req.on('error',fail);stream.on('error',fail)
    req.on('data',c=>{n+=c.length;if(n>size)fail()})
    stream.on('finish',()=>{if(n!==size)return fail();if(!failed){last=Date.now();end(200)}})
    req.pipe(stream)
    return
  }
  const focus=req.url==='/'+token+'/focus'
  const draft=req.url==='/'+token+'/draft'
  if(!focus&&!draft&&req.url!=='/'+token)return end(404)
  if(!draft&&!focus&&req.method==='GET'){
    res.setHeader('Content-Type','text/html; charset=utf-8')
    last=Date.now()
    return end(200,page)
  }
  if(req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return end(403)
  const size=Number(req.headers['content-length'])
  if(!Number.isSafeInteger(size)||size>(focus?98304:limit)||size<2)return end(413)
  let buf=[],n=0
  req.on('data',c=>{n+=c.length;if(n<=limit)buf.push(c)})
  req.on('end',()=>{
    try {
      if(n!==size||n>limit) return end(413)
      const bytes=Buffer.concat(buf), m=JSON.parse(bytes)
      if(focus){
        const s=m.station, point=p=>Array.isArray(p)&&p.length===3&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<=1e7)
        if(!Number.isSafeInteger(m.rev)||m.rev<1)return end(400)
        if(s!==null&&(!s||typeof s.id!=='string'||!/^[a-zA-Z0-9]{1,48}$/.test(s.id)||
          typeof s.handle!=='boolean'||!Number.isFinite(s.cm)||s.cm<1||s.cm>1000||
          !point(s.origin)||!['left','right','top','bottom'].every(k=>Number.isInteger(s.tiles?.[k])&&s.tiles[k]>=0&&s.tiles[k]<=100)||
          !Array.isArray(s.lines)||s.lines.length>384||!s.lines.every(l=>Array.isArray(l)&&l.length===3&&
            [0,1,2,3].includes(l[0])&&point(l[1])&&point(l[2]))))return end(400)
        write('focus.json',bytes)
        last=Date.now()
        return end(200)
      }
      if(m.format!=='levelbox-1'||!Array.isArray(m.heights)||!Array.isArray(m.routes)||!Array.isArray(m.objects))return end(400)
      if(draft){
        write('draft.json',bytes)
        if(transferred)write('draft-revision.txt',bytes.equals(transferred)?String(rev):'0')
        last=Date.now()
        return end(200)
      }
      write('transfer-'+(++rev)+'.json',bytes)
      transferred=bytes
      write('draft-revision.txt',String(rev))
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
