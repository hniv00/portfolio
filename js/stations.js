import {objects,drawObject} from './print.js?v=13'
import {site,curiosities} from './content.js?v=26'
import {stampSVG} from './imprint.js?v=13'

// The same stops drive the chart, keyboard travel, hints and stamp count.
// Island index, artwork [x, ground, width], then a safe place to stand.
const layout={
 bikes:          [2,[709,603,113],[811,669]],
 'yellow-pumpkin':[1,[-179,97,76],[-112,119]],
 'heart-hut':    [0,[177,39,73],[134,98]],
 'ogi-cat':      [2,[985,683,54],[927,692]],
 vending:        [3,[181,56,56],[134,117]],
 lighthouse:     [4,[181,67,78],[135,104]],
 telescope:      [2,[1236,392,44],[1196,420]],
 torii:          [3,[-170,90,90],[-93,115]],
 tea:            [4,[-179,79,80],[-119,105]]
}
export const islandStops=Object.entries(layout).map(([id,[island,pos,stand]])=>{
 const q=curiosities.find(item=>item.id===id)
 if(!q)throw new Error('Missing island stop '+id)
 return {...q,island,pos,stand}
})
export const stations=islandStops.filter(q=>q.motif)
const today=()=>{
 const d=new Date()
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function impression(q,date){
 const n=stations.indexOf(q)
 return stampSVG(q,date,{ink:date?(n%2?'#b32c13':'#0d37ad'):'#554b40',tilt:date?(n*7%17)-8:0,o:date ? .95 : .33})
}
// One complimentary festival token per drink. No balance or stamp required.
const drinks={peach:'Peach Juice',pocari:'POCARI SWEAT'}
export function drinkCan(flavour){
 const can=document.createElement('span')
 can.className='drink-can '+flavour
 can.setAttribute('aria-hidden','true')
 can.innerHTML='<canvas width="170" height="260"></canvas><b>'+drinks[flavour].split(' ').join('<br>')+'</b>'
 const draw=()=>drawObject(can.firstChild.getContext('2d'),'can',0,0,170,260)
 const sheet=objects()
 if(sheet.complete&&sheet.naturalWidth)draw()
 else sheet.decode().then(draw).catch(()=>{})
 return can
}

function vending(story,onVend){
 const unit=document.createElement('div')
 unit.className='dispenser'
 unit.setAttribute('role','group')
 unit.setAttribute('aria-label','Pick a drink. One festival token each.')
 unit.innerHTML='<div class="chute" aria-hidden="true"></div><div class="vending-status" role="status"></div>'
 const tray=unit.firstChild,status=unit.lastChild
 function coin(){
  const token=document.createElement('span')
  token.className='coin'
  token.innerHTML='1<b>Token</b>'
  tray.replaceChildren(token)
  return token
 }
 coin()
 for(const [flavour,name] of Object.entries(drinks)){
  const pick=document.createElement('button')
  pick.className='vend '+flavour
  pick.setAttribute('aria-label','Get '+name+' for one token')
  pick.textContent=name
  pick.onclick=()=>{
   if(unit.hasAttribute('aria-busy'))return
   const token=coin()
   status.textContent=''
   function release(){
    if(!unit.isConnected)return
    unit.removeAttribute('aria-busy')
    const drink=drinkCan(flavour)
    tray.replaceChildren(drink)
    setTimeout(()=>{if(drink.isConnected)coin()},3200)
    status.textContent=name+' dispensed. One token used.'
    onVend?.(flavour)
   }
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return release()
   unit.setAttribute('aria-busy','true')
   const pay=token.animate([
    {transform:'translateY(0)'},{transform:'translateY(-4px) rotate(12deg)',offset:.28},
    {transform:'translateY(2px) scaleX(.24)',offset:.6},{transform:'translateY(64px) scaleX(.24)'}
   ],{duration:470,easing:'steps(8)',fill:'forwards'})
   pay.onfinish=pay.oncancel=release
  }
  unit.insertBefore(pick,status)
 }
 story.append(unit)
}

// Two round lenses, with an island in the haze that the map leaves out.
const lookout=`<svg class="lookout" viewBox="0 0 320 172" role="img" aria-label="Through the telescope: an island on the horizon that isn’t on the map">
 <defs><clipPath id="lenses"><circle cx="106" cy="86" r="80"/><circle cx="214" cy="86" r="80"/></clipPath></defs>
 <path fill="#111116" d="M106 0A86 86 0 0 1 160 19 86 86 0 1 1 160 153 86 86 0 1 1 106 0Z"/>
 <g clip-path="url(#lenses)">
  <rect width="320" height="172" fill="#f3e0c2"/>
  <g class="far-shore">
   <circle cx="196" cy="70" r="37" fill="#ff441c"/>
   <path fill="#5f6f9f" d="M92 108L104 97 117 93 128 79 141 74 152 60 165 55 176 62 186 60 199 73 213 78 222 90 239 94 254 108Z"/>
   <path fill="#46568d" d="M118 108L133 96 149 93 163 84 177 91 193 89 207 99 226 101 236 108Z"/>
   <path fill="#f3e0c2" opacity=".62" d="M70 91L117 88 160 92 208 87 262 91 262 98 204 95 151 100 104 96 70 99Z"/>
  </g>
  <rect y="107" width="320" height="65" fill="#0a2fbb"/>
  <path fill="none" stroke="#f3e0c2" stroke-width="2" opacity=".75" d="M46 121H78M120 117H166M206 124H252M88 137H131M176 141H214M236 151H262M62 153H92"/>
 </g>
</svg>`

// On the map and in the pass, print the same story from the same copy.
export function tellStory(root,q,onVend){
 const story=document.createElement('article')
 story.className='island-story'
 const title=document.createElement('h3')
 title.textContent=q.lines[0]
 // Keep the map heading beside Dismiss while the story and stamp scroll together.
 if(root.classList.contains('bubble'))root.append(title)
 else story.append(title)
 function paragraph(copy,kind=''){
  const p=document.createElement('p')
  p.className=kind
  p.textContent=copy
  story.append(p)
 }
 if(q.motif==='telescope')story.insertAdjacentHTML('beforeend',lookout)
 paragraph(q.fact)
 paragraph(q.ending,q.rainyEnding?'fair-weather':'')
 if(q.link){
  const link=document.createElement('button')
  link.className='story-link'
  link.dataset.go=q.link[0]
  link.textContent=q.link[1]+' ↗'
  story.append(link)
 }
 if(q.motif==='can')vending(story,onVend)
 if(q.rainyEnding){
  paragraph(q.rainyEnding,'wet-weather')
  const menu=document.createElement('div')
  menu.className='tea-order'
  menu.innerHTML='<b>Matcha latte</b><span>No syrup. No sugar.<br>Absolutely no coffee.</span>'
  story.append(menu)
 }
 root.append(story)
}


function slot(q,state){
 const seen=state.finds[q.id]||state.stamps[q.id]
 const date=state.stamps[q.id]
 const action=date?'Read story':seen?'Add stamp':'Find on map'
 return `<button ${seen?'data-print="'+q.id+'" aria-expanded="false"':'data-seek="'+q.id+'"'} class="slot${date?' printed':''}">
  ${impression(q,date)}<strong>${q.name}</strong><span>${action}${seen?'':' ↗'}</span>
 </button>`
}
const complete=state=>stations.every(q=>state.stamps[q.id])
const letter=`<div class="stamp-letter" role="status"><p>${site.letter}</p></div>`
const count=state=>stations.filter(q=>state.stamps[q.id]).length+' / '+stations.length

export function passport(state){
 return `<section class="keepsakes">
  <h2>Island stamps <span>${count(state)}</span></h2>
  ${complete(state)?letter:''}
  <p>Tap an object on the map to learn something about Veronika. You can stamp your pass at each stop.</p>
  <p class="find-help">${stations.some(q=>!state.finds[q.id]&&!state.stamps[q.id])?'Tap “Find on map” to see where to go.':'Tap a stamp to read its story again.'}</p>
  <div class="collection">${stations.map(q=>slot(q,state)).join('')}</div>
 </section>`
}
export function bindPass(root,state,save){
 const book=root.querySelector('.keepsakes')
 const note=document.createElement('div')
 note.className='print-note'
 book.addEventListener('click',e=>{
  const button=e.target.closest('[data-print]')
  if(!button)return
  const q=stations.find(s=>s.id===button.dataset.print)
  const was=button.getAttribute('aria-expanded')==='true'
  book.querySelectorAll('[data-print]').forEach(el=>el.setAttribute('aria-expanded',String(!was&&el===button)))
  note.remove()
  if(was)return
  note.replaceChildren()
  tellStory(note,q)
  if(!state.stamps[q.id])station(note,q,state,save,()=>{
   button.querySelector('svg').outerHTML=impression(q,state.stamps[q.id])
   button.classList.add('printed')
   button.querySelector('span').textContent='Read story'
   book.querySelector('h2 span').textContent=count(state)
   if(complete(state)&&!book.querySelector('.stamp-letter'))book.querySelector('h2').insertAdjacentHTML('afterend',letter)
  })
  // Keep the story immediately below its own row, also on the narrow pass.
  let end=button
  while(end.nextElementSibling&&end.nextElementSibling.offsetTop===button.offsetTop)end=end.nextElementSibling
  end.after(note)
  note.scrollIntoView({block:'nearest'})
 })
}

// A single articulated paper cutout holds the rubber stamp over its print area.
const hand=`<svg class="stamp-hand" viewBox="0 0 157 116" aria-hidden="true">
 <defs>
  <pattern id="engraving" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
   <circle cx="1" cy="1" r=".86" fill="#221d1c"/>
  </pattern>
 </defs>
 <g fill="#f3e5ce" stroke="#151419" stroke-width="1.7" stroke-linejoin="round">
  <path d="M143 12L96 19 63 9Q54 7 39 15L17 30Q11 36 20 41L32 39Q8 51 24 61L39 66 64 58Q90 66 111 49L155 47Z"/>
  <path fill="url(#engraving)" stroke="none" d="M112 21L100 41Q87 44 59 33L25 40 14 54 43 65 67 57Q103 66 112 46Z"/>
  <path fill="#292529" d="M38 81C44 54 17 45 26 23Q31 10 46 12Q65 15 63 32C59 50 47 54 52 81Z"/>
  <path d="M33 35Q27 21 41 18L43 18Q34 25 36 35Z" fill="#a89885"/>
  <path d="M30 74H60L75 86 74 97H16L15 86Z" fill="#554139"/>
  <path d="M17 86L31 75 37 75 25 86Z" stroke="none"/>
  <path d="M16 88H74V97H16Z" fill="#19171c"/>
  <path d="M15 97H75V102H15Z" fill="#fd4822"/>
  <path d="M19 48Q9 37 23 35L34 36Q41 38 38 46L34 49Q41 52 37 58Q39 65 30 67L20 64Q13 61 18 55Q13 51 19 48Z"/>
  <path d="M18 47L34 49M18 56L36 58M20 60L28 63M26 39L33 41" fill="none" stroke-width="1.1"/>
  <path d="M98 23L72 14Q65 11 55 18L39 29Q31 35 39 41Q45 45 62 35L68 38C64 52 75 62 92 56"/>
  <path d="M36 37Q39 31 48 28L52 33 41 40ZM60 21L65 27M57 23L61 29M75 41L71 39" stroke-width="1" fill="none"/>
  <path fill="url(#engraving)" stroke="none" d="M37 39L61 30 73 37Q70 51 91 56L75 56 65 44 63 36 43 44Z"/>
  <path d="M107 13L122 8 139 55 120 62Z" fill="#fffdf3"/>
  <path d="M116 9L157 0V58L132 60Z" fill="#19191d"/>
  <path d="M122 14L155 6M127 20L155 14" stroke="#857e78" fill="none"/>
 </g></svg>`

export function station(root,item,state,save,onPrint){
 const q=stations.find(s=>s.id===item.id)
 if(!q)return
 const pad=document.createElement('div')
 pad.className='stamp-desk'
 const onMap=root.classList.contains('bubble')
 const host=onMap?root.querySelector('.island-story'):root
 host.append(pad)
 function receipt(fresh=false){
  pad.innerHTML=impression(q,state.stamps[q.id])+
   (onMap?(complete(state)?'<button data-go="pass" data-locate="letter">You’ve got a letter ↗</button>':'<button data-go="pass" data-locate="'+q.id+'">View in your pass ↗</button>'):'<span role="status">Stamp added</span>')
  if(fresh)pad.classList.add('just-printed')
 }
 if(state.stamps[q.id])return receipt()
 pad.innerHTML='<button class="press-print"><span>Stamp your pass</span><i>'+hand+'</i></button>'
 const press=pad.firstElementChild
 press.onclick=()=>{
  if(press.disabled)return
  const keyboard=press.matches(':focus-visible')
  press.disabled=true
  state.stamps[q.id]=today()
  save()
  onPrint?.()
  function finish(){
   receipt(true)
   if(keyboard&&root.isConnected)(pad.querySelector('button')||root.closest('.collection')?.querySelector('[aria-expanded=true]'))?.focus({preventScroll:true})
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish()
  const tool=press.querySelector('.stamp-hand')
  const hit=tool.animate([
   {transform:'translate(0,-5px) rotate(-12deg)'}, {transform:'translate(0,-12px) rotate(-4deg)',offset:.24},
   {transform:'translate(0,12px)',offset:.48},{transform:'translate(0,12px)',offset:.64},
   {transform:'translate(20px,-19px) rotate(12deg)',opacity:0}
  ],{duration:420,easing:'steps(8)',fill:'forwards'})
  hit.onfinish=hit.oncancel=finish
 }
}
