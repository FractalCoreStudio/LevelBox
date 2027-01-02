import {type Project,type Settings,type Point,generate,regions,styles,presets,boundsOf,height,onMap,clamp} from './model'
import {cityDefaults, previewCity, plans} from './city-plan'
import {dialog} from './ui'
import {readProject} from './files'
import './world-planner.css'

function draw(canvas:HTMLCanvasElement,p:Project,center?:Point,roads:Project['routes']=[],lots:Project['objects']=[]){
  const g=canvas.getContext('2d')!,w=canvas.width,b=boundsOf(p),scale=w/(b.max-b.min)
  canvas.height=Math.round((b.south-b.north)*scale)
  const h=canvas.height,im=g.createImageData(w,h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const x=b.min+i/scale,z=b.north+j/scale
    if(!onMap(p,x,z))continue
    const y=height(p,x,z),d=height(p,x-3,z-3)-y,t=clamp(y/135)
    const v=clamp(1+d*.045,.65,1.28)*(Math.floor(y/10)!==Math.floor((y+d*.28)/10)?.85:1)
    const k=4*(i+j*w)
    im.data[k]=(y<=0?42+y:104+t*100)*v
    im.data[k+1]=(y<=0?145+y*2:147+t*34)*v
    im.data[k+2]=(y<=0?174+y*2:112+t*45)*v
    im.data[k+3]=255
  }
  g.putImageData(im,0,0)
  g.setTransform(scale,0,0,scale,-b.min*scale,-b.north*scale)
  for(const o of p.objects){
    g.fillStyle=o.kind==='tree'?'#254f4099':lots.includes(o)?'#ffefbb':'#ede7d9'
    g.save();g.translate(o.x,o.z);g.rotate(o.angle)
    g.fillRect(-o.w/2,-o.d/2,o.w,o.d);g.restore()
  }
  g.lineJoin=g.lineCap='round'
  for(const r of p.routes){
    if(r.kind==='river'||r.kind==='tunnel')continue
    g.beginPath()
    for(const a of r.points)g.lineTo(a.x,a.z)
    g.lineWidth=Math.max(r.w,2/scale)
    g.strokeStyle='#314044';g.stroke()
    if(roads.includes(r)){g.lineWidth=Math.max(2/scale,r.w*.45);g.strokeStyle='#c2fb6a';g.stroke()}
  }
  if(center){
    g.beginPath();g.arc(center.x,center.z,10/scale,0,2*Math.PI)
    g.strokeStyle='#172219';g.lineWidth=6/scale;g.stroke()
    g.strokeStyle='#fff';g.lineWidth=3/scale;g.stroke()
  }
}

export function openWorldPlanner(box:HTMLDialogElement,current:Project,pending:Settings,add:boolean,apply:(map:Project,keep:boolean)=>void){
  const region={...pending,town:false,ranges:true,riverWidth:pending.riverWidth??(pending.water<8?0:Math.round(clamp(53+(pending.water-35)*.95,5,100)))}
  const city=cityDefaults(current)
  let withCity=add,base=add?current:undefined,ready:Project|undefined,timer=0
  const select=(title:string,key:string,value:string|number,options:Record<string,string>)=>
    '<label>'+title+'<select name="'+key+'">'+Object.entries(options).map(([v,label])=>'<option value="'+v+'" '+(String(value)===v?'selected':'')+'>'+label+'</option>').join('')+'</select></label>'
  const slider=(title:string,key:string,value:number,min:number,max:number,unit='%',step=1)=>
    '<label class="wp-range">'+title+'<output>'+value+unit+'</output><input name="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'" data-unit="'+unit+'"></label>'
  const seed=(title:string,key:string,value:number)=>'<div class="wp-seed"><label>'+title+'<input type="number" min="0" max="999999" name="'+key+'" value="'+value+'"></label><button type="button" class="secondary" data-roll="'+key+'">Würfeln</button></div>'
  dialog('<div class="wp"><div class="wp-preview"><div class="wp-map"><canvas width="520" aria-label="Gelände und Bebauung"></canvas></div>'+
    '<div class="wp-stat" role="status"></div><small class="wp-info"></small></div><div class="wp-controls">'+
    (add?'':'<details open><summary>01　Region</summary><div data-group="region">'+
      select('Landschaft','land',region.land,presets)+select('Größe','size',region.size,{500:'500 m',1000:'1 km',2000:'2 km',4000:'4 km'})+
      seed('Gelände-Seed','seed',region.seed)+slider('Relief','relief',region.relief,0,100)+
      '<div class="wp-relief">'+slider('Breite der Gebirge','rangeWidth',region.rangeWidth??100,25,150)+slider('Bodenwellen','rolling',region.rolling??100,0,200)+'</div>'+
      slider('Grundhöhe','datum',region.datum??12,3,80,'')+slider('Wasserstand','water',region.water,0,100)+
      '<div class="wp-valley">'+slider('Flussbreite · 0 = aus','riverWidth',region.riverWidth,0,100,'')+slider('Flusswindungen','riverWinding',region.riverWinding??100,0,200)+'</div>'+
      slider('Bewaldung','density',region.density,0,100)+slider('Max. Baumneigung','maxSlope',region.maxSlope??32,5,50,'°')+
      '<div class="wp-coast">'+slider('Küstenbreite','coastWidth',region.coastWidth??52,4,150,'')+slider('Klippen','cliffs',region.cliffs??18,0,100)+'</div></div></details>'+
      '<label class="wp-enable">02　Stadt hinzufügen<input type="checkbox" name="withCity"></label>')+
    '<div data-group="city">'+select('Stadtgrundriss','layout',city.layout,plans)+seed('Stadt-Seed','seed',city.seed)+
    '<button type="button" class="secondary wp-center">Geeigneten Standort suchen</button>'+
    slider('Ausdehnung','rings',city.rings,1,4,' Stufen')+
    slider('Blockabstand','spacing',city.spacing,64,140,'')+slider('Drehung','rotation',city.rotation,-180,180,'°')+
    slider('Unregelmäßigkeit','variation',city.variation,0,100)+slider('Bebauungsdichte','fill',city.fill,0,100)+
    slider('Max. Blocksteigung','slope',city.slope,3,35)+select('Straßenprofil','country',city.country,regions)+
    select('Architektur','style',city.style,styles)+'<label>Parkplätze<input type="checkbox" name="lots" '+(city.lots?'checked':'')+'></label></div></div>'+
    '<footer><small>'+(add?'Ergänzt die offene Karte. Bestehende Gebäude und Straßen bleiben erhalten.':'Ersetzt die offene Karte bei Übernahme. Strg Z macht den Schritt rückgängig.')+'</small>'+
    '<button class="action secondary" data-a="close">Abbrechen</button><button class="action primary wp-apply" disabled></button></footer></div>',add?'Stadt auf dieser Karte planen':'Neue Region planen')
  const root=box.querySelector<HTMLElement>('.wp')!
  const get=<T extends HTMLElement=HTMLElement>(s:string)=>root.querySelector<T>(s)!
  const canvas=get<HTMLCanvasElement>('canvas'),ok=get<HTMLButtonElement>('.wp-apply'),stats=get('.wp-stat'),info=get('.wp-info')
  const render=()=>{
    if(!root.isConnected||!box.open)return
    try{
      base??=generate(region,current.name)
      const result=withCity?previewCity(base,city):undefined
      const next=result?.map??base
      draw(canvas,next,result?.center,result?.roads,result?.buildings)
      stats.textContent=result?result.roads.length+' Straßen · '+result.buildings.length+' Bauplätze · '+result.trees+' Bäume weichen':
        (next.shapes?.length??0)+' Geländeformen · '+next.objects.length+' Bäume · '+next.settings.size+' m Kantenlänge'
      info.textContent=result?(result.roads.length?'Klicke in die Karte, um die Stadtmitte zu versetzen. '+result.blocked+' Abschnitte übersprungen.':'Hier fehlt bebaubare Fläche. Wähle eine andere Stelle oder kleinere Blöcke.'):'Aktiviere die Stadtplanung oder übernimm nur die Landschaft. Die Vorschau verändert deine offene Karte nicht.'
      if(result&&!result.roads.length)return
      ready=readProject(JSON.stringify(next))
      ok.disabled=false
    }catch(error){stats.textContent='Entwurf nicht anwendbar';info.textContent='Kleineren Bereich oder andere Parameter wählen.';console.warn(error)}
  }
  const schedule=()=>{
    ready=undefined;ok.disabled=true;clearTimeout(timer)
    get('[data-group="city"]').hidden=!withCity
    if(!add){
      get('.wp-coast').hidden=region.land!=='coast'
      get('.wp-valley').hidden=!['coast','valley'].includes(region.land)
      get('.wp-relief').hidden=region.land==='flat'
      get('[name="riverWinding"]').closest('label')!.hidden=!region.riverWidth
      get('[name="relief"]').closest('label')!.hidden=region.land==='flat'
    }
    const metresPerUnit=(add?current.settings.size:region.size)/1000
    for(const k of ['spacing','riverWidth','coastWidth','datum']){
      const f=root.querySelector<HTMLInputElement>('[name="'+k+'"]')
      if(f)f.closest('label')!.querySelector('output')!.textContent=+((k==='riverWidth'&&+f.value?Math.max(12,+f.value):+f.value)*metresPerUnit).toFixed(1)+' m'
    }
    canvas.classList.toggle('wp-point',withCity)
    ok.textContent=add?'Stadt hinzufügen':withCity?'Region & Stadt übernehmen':'Region übernehmen'
    stats.textContent='Vorschau wird berechnet …';info.textContent=''
    timer=window.setTimeout(render,160)
  }
  root.oninput=e=>{
    const f=e.target as HTMLInputElement
    if(f.name==='withCity'){
      withCity=f.checked
      get<HTMLDetailsElement>('details').open=!withCity
      get('.wp-controls').scrollTop=0
    }else{
      const landscape=f.closest<HTMLElement>('[data-group]')?.dataset.group==='region'
      const v=f.type==='checkbox'?f.checked:f.type==='number'?clamp(Math.round(+f.value),0,999999):
        f.type==='range'||f.name==='size'?+f.value:f.value
      if(f.type==='range')f.closest('label')!.querySelector('output')!.textContent=String(v)+f.dataset.unit
      Object.assign(landscape?region:city,{[f.name]:v})
      if(landscape)base=undefined
    }
    schedule()
  }
  root.onchange=e=>{
    const f=e.target as HTMLInputElement
    if(f.type==='number')f.value=String(clamp(Math.round(+f.value),0,999999))
  }
  for(const button of root.querySelectorAll<HTMLButtonElement>('[data-roll]'))button.onclick=()=>{
    const f=button.parentElement!.querySelector('input')!
    f.value=String(Math.floor(Math.random()*1e6));f.dispatchEvent(new Event('input',{bubbles:true}))
  }
  canvas.onclick=e=>{
    if(!withCity||!base)return
    const b=boundsOf(base),r=canvas.getBoundingClientRect()
    city.center={x:b.min+(e.clientX-r.left)/r.width*(b.max-b.min),z:b.north+(e.clientY-r.top)/r.height*(b.south-b.north)}
    schedule()
  }
  get('.wp-center').onclick=()=>{delete city.center;schedule()}
  ok.onclick=()=>{if(ready){box.close();apply(ready,add)}}
  box.addEventListener('close',()=>clearTimeout(timer),{once:true})
  schedule()
}
