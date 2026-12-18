// The same pass is handed over at the pier and tucked away in Menu.
export function passPrint(name,who){
 const front=who===undefined
 const notes=['Hiring for my team.','Curious about the process.','Looking for a designer.']
 return `<div class="pass-print">
   <div><strong>${front?'Festival pass':name}</strong><span>${front?name:notes[who]}</span></div>
   <div class="idphoto"><canvas width="288" height="288" aria-hidden="true"></canvas></div>
   <svg class="seal" viewBox="0 0 64 64" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="2.5">
     <circle cx="32" cy="32" r="29"/><circle cx="32" cy="32" r="25" stroke-dasharray="2 2"/>
     <path d="M12 35h40M17 40h30M24 45h16"/><path fill="currentColor" d="M21 31a11 11 0 0 1 22 0Z"/>
    </g></svg>
  </div>`
}
export function portrait(who){
 const canvas=document.querySelector('.idphoto canvas'),image=document.querySelector('#cast')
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
  if(e.key==='Escape'){show(false);trigger.focus()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   const list=[...links.querySelectorAll('button')]
   e.preventDefault()
   const i=list.indexOf(document.activeElement)
   list[e.key==='ArrowDown'?(i+1)%list.length:i<=0?list.length-1:i-1].focus()
  }
 })
 document.addEventListener('pointerdown',e=>{if(!bar.contains(e.target))show(false)})
 document.addEventListener('focusin',e=>{if(!bar.contains(e.target))show(false)})
 document.addEventListener('click',e=>{if(e.target.closest('[data-go]'))show(false)})
 return ()=>show(false)
}

export function issuePass(name,who,reduced){
 const card=document.createElement('div')
 card.className='handover'
 card.setAttribute('role','status')
 card.innerHTML=passPrint(name).replace('</span></div>','</span><p class="motto">Every island keeps a piece of Veronika’s work. Explore and enjoy!</p></div>')
 document.body.append(card)
 portrait(who)
 const icon=document.querySelector('#quick svg'),rect=icon.getBoundingClientRect()
 const paper=card.firstElementChild.getBoundingClientRect()
 const x=rect.left+rect.width/2-paper.left-paper.width/2
 const y=rect.top+rect.height/2-paper.top-paper.height/2
 const motion=reduced?null:card.animate([
  {transform:'translate(-8%,75%) rotate(-12deg) scale(.77)',opacity:1,offset:0},
  {transform:'translate(0,-5%) rotate(2deg)',opacity:1,offset:.08},
  {transform:'rotate(-3deg)',offset:.12},
  {transform:'rotate(-3deg)',offset:.81},
  {transform:'translate(0,6%) rotate(-6deg)',offset:.85},
  {transform:'translate('+x*.32+'px,'+y*.65+'px) rotate(4deg) scale(.51)',offset:.93},
  {transform:'translate('+x+'px,'+y+'px) rotate(7deg) scale(.067)',offset:1}
 ],{duration:3700,easing:'steps(54,end)',fill:'both'})
 const events=new AbortController()
 const clear=()=>{clearTimeout(timer);motion?.cancel();card.remove();events.abort()}
 const timer=setTimeout(()=>{
  clear()
  if(!reduced)icon.animate([{transform:'rotate(10deg) scale(1.38)'},{transform:'rotate(-9deg) scale(1.2)'},{transform:'none'}],{duration:320,easing:'steps(5)'})
 },reduced?3000:3700)
 for(const type of ['pointerdown','keydown','wheel','resize'])window.addEventListener(type,clear,{signal:events.signal,passive:true})
 return clear
}

const stops=[
 ['museum','Museum','See Veronika’s four case studies as museum exhibitions.'],
 ['studio','Studio','Read Veronika’s CV and see what she does at Ciklum.'],
 ['talks','Stage','Browse Veronika’s talks and workshops on AI and accessibility.'],
 ['bench','Philosophical Bench','Join Veronika for tea and read how she approaches design.'],
 ['post','Post office','Find Veronika’s email address and LinkedIn profile.'],
 ['pass','Festival pass','See your stamps, find the ones you missed or change your character.']
]
export const directory=stops.map(([id,name,description])=>
 '<button class="stop" data-go="'+id+'"><strong>'+name+' <span aria-hidden="true">↗</span></strong><span>'+description+'</span></button>').join('')
