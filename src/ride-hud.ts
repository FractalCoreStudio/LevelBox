import {TrainFront, Mouse, Armchair, DoorOpen, Footprints, ArrowLeft, ArrowUpDown, CircleStop, RotateCw, PersonStanding, Plane, BusFront, Ship, Car, Bike, type IconNode} from 'lucide'
import type {View} from './view'
import type {Vehicle} from './rides'
import {icon} from './ui'

const images:Record<Vehicle,IconNode>={train:TrainFront,walk:PersonStanding,bus:BusFront,ship:Ship,fly:Plane,car:Car,taxi:Car,bike:Bike}
export function activeTravel(mode?:Vehicle){
  const button=document.querySelector<HTMLElement>('#modes [data-a="travel"]')
  if(!button)return
  button.innerHTML=icon(images[mode??'walk'],19)
  button.setAttribute('aria-pressed',String(!!mode))
  button.setAttribute('aria-label',mode?'Zurück zum Editor':'Begehen und Verkehrsmittel')
}
const key=(text:string)=>'<kbd>'+text+'</kbd>'
const command=(a:string,im:IconNode,title:string,k='')=>'<button data-a="'+a+'">'+icon(im,16)+'<span>'+title+'</span>'+(k?key(k):'')+'</button>'
const close=command('exitwalk',ArrowLeft,'Zurück','Esc')
const look='<span>'+icon(Mouse,16)+' Blick ziehen</span>'
const speed='<b id="ride-speed">0 km/h</b>'
export function driverHUD(){
  return '<strong>'+icon(TrainFront)+' Zug</strong>'+speed+
    '<span>'+icon(ArrowUpDown,16)+key('W')+key('S')+' Fahren</span><span>'+icon(CircleStop,16)+key('Leertaste')+' Bremsen</span>'+
    look+'<span>'+icon(RotateCw,15)+key('R')+' Blick</span>'+command('rail-ride',Armchair,'Mitfahren')+close
}
export function walkingHUD(){
  return command('change-walk',Footprints,'Gehen','1')+command('change-bike',Bike,'Rad','2')+command('change-car',Car,'Auto','3')+
    '<span>'+key('WASD')+' Bewegen</span><span>'+key('Shift')+' Sprint</span>'+look+close
}
export function passengerHUD(){
  const help=document.getElementById('walk-help')!
  help.innerHTML='<strong>'+icon(TrainFront)+' Zug</strong>'+speed+'<span id="rail-journey" role="status"></span>'+
    '<span id="rail-walk">'+icon(Footprints,16)+key('WASD')+' Gang</span>'+look+
    command('rail-seat',Armchair,'Hinsetzen','F')+command('rail-exit',DoorOpen,'Aussteigen','E')+close
}
export function railControls(v:View){
  const r=v.passenger,help=document.getElementById('walk-help')
  if(!help)return
  if(r.riding){
    const status=help.querySelector('#rail-journey'),b=help.querySelector('#ride-speed')
    const text=r.status(),kmh=r.riding.train.kmh+' km/h'
    if(status&&status.textContent!==text)status.textContent=text
    if(b&&b.textContent!==kmh)b.textContent=kmh
    const seat=help.querySelector<HTMLButtonElement>('[data-a="rail-seat"]')!
    if(seat.dataset.seated!==String(r.seated)){
      seat.dataset.seated=String(r.seated)
      seat.innerHTML=icon(r.seated?PersonStanding:Armchair,16)+'<span>'+(r.seated?'Aufstehen':'Hinsetzen')+'</span>'+key('F')
      help.querySelector<HTMLElement>('#rail-walk')!.hidden=r.seated
    }
    const exit=help.querySelector<HTMLButtonElement>('[data-a="rail-exit"]')!
    if(exit.disabled===r.canExit())exit.disabled=!exit.disabled
  }else if(v.drive.mode==='walk'){
    const existing=help.querySelector('[data-a="rail-board"]')
    if(!r.canBoard())existing?.remove()
    else if(!existing)help.insertAdjacentHTML('afterbegin',command('rail-board',TrainFront,'Einsteigen','E'))
  }
}
