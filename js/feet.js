import {loadPlate} from './print.js?v=14'
// Shared registration points on the cast contact sheet. Ankle positions and
// trouser hems differ for each walker. Keep the original printed feet intact.
export const cast=[
 {x:360,w:430,split:550,hem:548,ankles:[401,678],shoeWidth:123,depth:40,name:'Bird',feet:'Webbed feet'},
 {x:884,w:410,split:1081,hem:478,ankles:[922,1195],shoeWidth:117,depth:34,name:'Tanuki',feet:'Paws'},
 {x:1423,w:408,split:1607,hem:516,ankles:[1465,1750],shoeWidth:129,depth:55,name:'Sika deer',feet:'Cloven hooves'}
]
export const wardrobe=()=>loadPlate('footwear')
// Unworn profiles from the same print, anchored at the heel and sole.
const profiles=[[103,855,359,138],[586,844,361,150],[1125,790,316,208]]
function shoe(c,n,left,floor,width){
 const crop=profiles[n],height=width*crop[3]/crop[2]
 c.drawImage(wardrobe(),...crop,left,floor-height,width,height)
}
const photo=()=>loadPlate('cast')
export const names=cast.map(a=>a.name)
export function shoeroom(who,tickets){
 const a=cast[who]
 return '<section class="foyer"><div class="gallery-sky"><h1>Museum</h1><i class="disc"></i></div>'+
 '<canvas class="facade" data-building="museum" aria-hidden="true"></canvas>'+
 '<div class="forecourt"></div>'+
 '<div class="walker"><canvas width="620" height="830" aria-label="'+a.name+' · '+a.feet+'"></canvas></div>'+
 '<p class="shoe-tag">Shoes off, please.</p>'+
 '<button class="left-boots" aria-label="Replay shoe check"><canvas width="270" height="186"></canvas><canvas width="270" height="186"></canvas></button></section>'+
 '<section class="ticket-tray" aria-label="Museum tickets"><div class="tray-head"><h2>Exhibitions on view</h2><span>Tap a ticket to enter.</span></div><div class="fan">'+tickets+'</div></section>'
}

export function shoeCheck(main,who,reduce,returning){
 const walker=main.querySelector('.walker'),canvas=walker.querySelector('canvas')
 const c=canvas.getContext('2d'),boots=main.querySelector('.left-boots')
 const a=cast[who]
 let stopped=false,timer,phase=0
 function frame(step,off,tilt=0,lift=0){
  c.resetTransform();c.clearRect(0,0,620,830)
  c.translate(310,798);c.rotate(tilt);c.translate(-a.x-a.w/2,-718)
  // Keep the entire top edge attached to the coat. Move the ankles,
  // then carry each foot as a rigid print so the soles stay level.
  for(let i=0;i<2;i++){
   const start=i?a.split:a.x,end=i?a.x+a.w:a.split
   const floor=i?716:708
   const joint=650
   const dx=(i?-1:1)*step*(joint-a.hem)
   const dy=-Math.max(0,i?-lift:lift)
   const length=joint-a.hem
   c.save()
   c.translate(0,a.hem)
   c.transform(1,0,dx/length,1+dy/length,0,0)
   c.drawImage(photo(),start,a.hem-2,end-start,length+2,start,-2,end-start,length+2)
   c.restore()
   c.save()
   c.translate(dx,dy)
   const height=(off>i?724:floor-a.depth)-joint+1
   c.drawImage(photo(),start,joint-1,end-start,height,start,joint-1,end-start,height)
   if(off<=i)shoe(c,who,a.ankles[i]-a.shoeWidth*.23,floor,a.shoeWidth)
   c.restore()
  }
  c.drawImage(photo(),a.x,0,a.w,a.hem, a.x,0,a.w,a.hem)
 }
 function play(){
  clearTimeout(timer)
  // Step, shoes left at the door, body tilt, signed foot lift.
  const beats=[
   [.24,0,-.04,18],[.16,0,-.03,9],[0,0,0,0],
   [.05,0,.02,3],[.13,0,.03,14],[.04,0,.05,23],[.015,1,.04,13],[0,1,.01,0],
   [.1,1,-.03,-12],[.04,1,-.05,-22],[.015,2,-.04,-14],[.06,2,.02,-4],[0,2,0,0]
  ]
  phase=reduce.matches?beats.length-1:0
  boots.dataset.count='0'
  function advance(){
   if(stopped)return
   if(reduce.matches)phase=beats.length-1
   const beat=beats[phase]
   frame(...beat)
   walker.style.translate=(Math.min(phase-3,0)*5)+'% 0'
   boots.dataset.count=String(beat[1])
   if(++phase<beats.length)timer=setTimeout(advance,86)
  }
  advance()
 }
 Promise.all([photo().decode(),wardrobe().decode()]).then(()=>{
  if(stopped)return
  boots.querySelectorAll('canvas').forEach(el=>shoe(el.getContext('2d'),who,8,183,254))
  boots.onclick=()=>{boots.classList.remove('at-rest');play()}
  if(returning){
   boots.classList.add('at-rest')
   frame(0,2)
   boots.dataset.count='2'
  }else play()
 })
 return {
  enter(){
   if(reduce.matches)return
   clearTimeout(timer)
   main.classList.add('entering')
   let i=0
   function walk(){
    if(stopped||reduce.matches||!photo().naturalWidth)return
    frame([0,.17,.34,.23,.09,.02][i],2,.035)
    if(++i<6)timer=setTimeout(walk,83)
   }
   walk()
  },
  stop(){stopped=true;clearTimeout(timer)}
 }
}
