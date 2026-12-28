import {loadPlate} from './print.js?v=14'
// The same pass is handed over at the pier and tucked away in Menu.
export function passPrint(name,who,venues,interactive=false,visited=[]){
 const notes=['Hiring for my team.','Curious about the process.','Looking for a designer.']
 return `<div class="pass-print">
   <div class="pass-id">
    <div><strong>${interactive?name:'Festival pass'}</strong><span>${interactive?notes[who]:name}</span></div>
    <div class="idphoto"><canvas width="288" height="288" aria-hidden="true"></canvas></div>
    <svg class="seal" viewBox="0 0 64 64" aria-hidden="true">
     <g fill="none" stroke="currentColor" stroke-width="2.5">
      <circle cx="32" cy="32" r="29"/><circle cx="32" cy="32" r="25" stroke-dasharray="2 2"/>
      <path d="M12 35h40M17 40h30M24 45h16"/><path fill="currentColor" d="M21 31a11 11 0 0 1 22 0Z"/>
     </g></svg>
   </div>
   <div class="pass-fold"><div class="pass-route">
    <div class="route-label">Suggested route</div>
    <ol>${routes[who].map(id=>{
     const [place,topic]=venues[id]
     const label=routes[who].includes('talks')?topic.replace(/ (\S+)$/,'<br>$1'):topic
     return `<li class="${visited.includes(id)?'checked':''}"><button ${interactive?'data-go':'data-stop'}="${id}">
        <b>${label}</b>${visited.includes(id)?'<i class="visually-hidden"> (visited)</i>':''}${interactive?'<span>'+place+' ↗</span>':''}</button></li>`
    }).join('')}</ol>
   </div></div>
  </div>`
}
export function portrait(who){
 const canvas=document.querySelector('.idphoto canvas'),image=loadPlate('cast')
 const bounds=[[457,34,217],[974,44,236],[1486,0,263]][who]
 image.decode().then(()=>{
  if(!canvas?.isConnected)return
  const [x,y,size]=bounds
  const ctx=canvas.getContext('2d')
  ctx.drawImage(image,x,y,size,size,0,0,288,288)
 }).catch(()=>{})
}

export function quickMenu(onChange){
 const trigger=document.querySelector('#quick'),links=document.querySelector('#shortcuts')
 const bar=trigger.closest('header')
 function show(open){
  if(trigger.getAttribute('aria-expanded')===String(open))return
  onChange(open)
  trigger.setAttribute('aria-expanded',String(open))
  links.hidden=!open
  if(open)links.scrollTop=0
 }
 trigger.onclick=()=>show(links.hidden)
 document.addEventListener('keydown',e=>{
  if(links.hidden)return
  if(e.key==='Escape'){e.stopPropagation();show(false);trigger.focus()}
  if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
   const list=[...links.querySelectorAll('a')]
   e.preventDefault()
   const i=list.indexOf(document.activeElement)
   const last=list.length-1
   const next={Home:0,End:last,ArrowDown:(i+1)%list.length,ArrowUp:i<=0?last:i-1}
   list[next[e.key]].focus()
  }
 })
 document.addEventListener('pointerdown',e=>{if(!bar.contains(e.target))show(false)})
 document.addEventListener('focusin',e=>{if(!bar.contains(e.target))show(false)})
 document.addEventListener('click',e=>{if(e.target.closest('[data-go]'))show(false)})
 return ()=>show(false)
}

const routes=[
 ['studio','museum','post'],
 ['museum','bench','talks'],
 ['museum','bench','post']
]
export function markStops(main,who,animate){
 routes[who].forEach((id,i)=>{
  const caption=main.querySelector(`.caption[data-place="${id}"]`)
  if(!caption||caption.classList.contains('seen'))return
  const tab=document.createElement('span')
  tab.className='route-tab'
  tab.setAttribute('aria-hidden','true')
  caption.firstElementChild.prepend(tab)
  const door=caption.previousElementSibling
  door.setAttribute('aria-label',door.getAttribute('aria-label')+', suggested stop '+(i+1))
  if(animate)tab.animate([
   {transform:'translateY(-8px) rotate(12deg) scale(1.35)',opacity:0},
   {transform:'translateY(1px) rotate(-4deg) scale(.97)',opacity:1,offset:.72},
   {transform:'none'}
  ],{duration:360,delay:i*235,easing:'steps(7)',fill:'backwards'})
 })
}

export function issuePass(name,who,reduce,venues,reveal,visit,visited){
 const card=document.createElement('div')
 card.className='handover'
 card.setAttribute('role','region');card.setAttribute('aria-label','Suggested stops')
 card.innerHTML=passPrint(name,who,venues,false,visited)
 document.body.append(card)
 portrait(who)
 const icon=document.querySelector('#quick svg')
 const idle='rotate(-3deg)'
 const entrance=reduce.matches?null:card.animate([
  {transform:'translate(-6%,42%) rotate(-12deg) scale(.93)',opacity:0,easing:'ease-out'},
  {transform:'translate(1%,-2%) rotate(-1deg)',opacity:1,offset:.67,easing:'ease-in-out'},
  {transform:idle}
 ],{duration:480,fill:'both'})
 let timer,exit,remaining=reduce.matches?4300:3970,started
 const events=new AbortController(),options={signal:events.signal}
 function clear(){
  clearTimeout(timer);events.abort();entrance?.cancel();exit?.cancel();card.remove()
 }
 function tuck(id){
  if(exit||!card.isConnected)return
  clearTimeout(timer);events.abort()
  const finish=()=>{
   if(!card.isConnected)return
   clear();reveal()
   if(!reduce.matches)icon.animate([{transform:'rotate(-4deg)'},{transform:'rotate(8deg) translateY(-2px)',offset:.32},{transform:'none'}],{duration:245,easing:'ease-out'})
   if(id)visit(id)
  }
  if(reduce.matches){finish();return}
  // The crease is the top edge of the route. Its reverse becomes
  // the red ticket in Menu. Measure at release, even after a resize.
  const fold=card.querySelector('.pass-fold')
  const rect=icon.getBoundingClientRect()
  const scale=rect.width/card.offsetWidth
  const x=rect.left+rect.width/2-innerWidth*.5
  const y=rect.top+rect.height/2-innerHeight*.51+(card.offsetHeight/2-fold.offsetTop+fold.offsetHeight/2)*scale
  const pose=getComputedStyle(card).transform
  entrance?.cancel()
  card.classList.add('folding')
  fold.animate([
   {transform:'perspective(1050px) rotateX(0deg)',easing:'cubic-bezier(.44,.03,.58,1)'},
   {transform:'perspective(1050px) rotateX(180deg)'}
  ],{duration:305,fill:'forwards'})
  exit=card.animate([
   {transform:pose,easing:'ease-out'},
   {transform:'translate(0,5%) rotate(-6deg) scale(.97)',offset:.28,easing:'ease-in'},
   {transform:'translate('+x*.12+'px,'+y*.17+'px) rotate(-1deg) scale(.81)',offset:.54,easing:'cubic-bezier(.38,.09,.38,1)'},
   {transform:'translate('+x+'px,'+y+'px) rotate(-8deg) scale('+scale+')'}
  ],{duration:590,fill:'both'})
  exit.onfinish=finish
 }
 function pause(){
  if(!timer)return
  clearTimeout(timer);timer=null
  remaining=Math.max(850,remaining-(performance.now()-started))
 }
 function resume(){
  if(!card.isConnected||exit||timer||document.hidden||card.contains(document.activeElement)||card.matches(':hover'))return
  started=performance.now();timer=setTimeout(()=>tuck(),remaining)
 }
 card.addEventListener('pointerenter',pause,options)
 card.addEventListener('pointerleave',resume,options)
 card.addEventListener('focusin',pause,options)
 card.addEventListener('focusout',()=>queueMicrotask(resume),options)
 card.addEventListener('click',e=>{
  const button=e.target.closest('[data-stop]')
  if(button)tuck(button.dataset.stop)
 },options)
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume(),options)
 window.addEventListener('pointerdown',e=>{if(!card.contains(e.target))tuck()},options)
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape')tuck()
  if(e.key==='Tab'){
   const stops=card.querySelectorAll('button')
   if(!card.contains(document.activeElement)){
    e.preventDefault();stops[e.shiftKey?stops.length-1:0].focus()
   }else if(document.activeElement===stops[e.shiftKey?0:stops.length-1]){
    e.preventDefault();tuck();document.querySelector('#quick').focus()
   }
  }
 },options)
 resume()
 return clear
}

const stops=[
 ['museum','Museum','See Veronika’s four case studies as museum exhibitions.'],
 ['studio','Studio','Read Veronika’s CV and see what she does at Ciklum.'],
 ['talks','Stage','Browse talks, workshops and guest lectures in Tokyo, Berlin and Prague.'],
 ['bench','Philosophical Bench','Join Veronika for tea and read how she approaches design.'],
 ['post','Post office','Find Veronika’s email address and LinkedIn profile.'],
 ['pass','Festival pass','See your stamps, find the ones you missed or change your character.']
]
export const directory=stops.map(([id,name,description])=>
 '<button class="stop" data-go="'+id+'"><strong>'+name+' <span aria-hidden="true">↗</span></strong><span>'+description+'</span></button>').join('')
