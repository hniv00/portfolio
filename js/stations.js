import {objects,drawObject} from './print.js?v=14'
import {site,curiosities} from './content.js?v=36'
import {mountains,stock,redInk,blueInk} from './paper.js?v=2'
import {stampSVG} from './imprint.js?v=14'

// The same stops drive the chart, keyboard travel, hints and stamp count.
// Island index, artwork [x, ground, width], then a safe place to stand.
const layout={
 bikes:          [2,[709,603,113],[811,669]],
 'yellow-pumpkin':[1,[-179,97,76],[-112,119]],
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
const angle=q=>stations.indexOf(q)*7%17-8
function impression(q,date){
 const n=stations.indexOf(q)
 return stampSVG(q,date,{ink:date?(n%2?'#b32c13':'#0d37ad'):'#554b40',tilt:date?angle(q):0,o:date ? .95 : .33})
}
// A fresh 100-yen coin for each drink. No balance or stamp required.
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
 unit.setAttribute('aria-label','Pick a drink. 100 yen each.')
 unit.innerHTML='<div class="chute" aria-hidden="true"></div><div class="vending-status" role="status"></div>'
 const tray=unit.firstChild,status=unit.lastChild
 function showCoin(){
  const coin=new Image(48,48)
  coin.className='coin'
  coin.alt=''
  coin.src='assets/collage/coin.webp'
  tray.replaceChildren(coin)
  return coin
 }
 showCoin()
 for(const [flavour,name] of Object.entries(drinks)){
  const pick=document.createElement('button')
  pick.className='vend '+flavour
  pick.setAttribute('aria-label','Get '+name+' for 100 yen')
  pick.textContent=name
  pick.onclick=()=>{
   if(unit.hasAttribute('aria-busy'))return
   const coin=tray.querySelector('.coin')||showCoin()
   status.textContent=''
   function release(){
    if(!unit.isConnected)return
    unit.removeAttribute('aria-busy')
    const drink=drinkCan(flavour)
    tray.replaceChildren(drink)
    setTimeout(()=>{if(drink.isConnected)showCoin()},3200)
    status.textContent=name+' dispensed. One 100-yen coin used.'
    onVend?.(flavour)
   }
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return release()
   unit.setAttribute('aria-busy','true')
   const pay=coin.animate([
    {transform:'translateY(0)'},{transform:'translateY(-4px) rotate(12deg)',offset:.28},
    {transform:'translateY(2px) scaleX(.24)',offset:.6},{transform:'translateY(64px) scaleX(.24)'}
   ],{duration:470,easing:'steps(8)',fill:'forwards'})
   pay.onfinish=pay.oncancel=release
  }
  unit.insertBefore(pick,status)
 }
 story.append(unit)
}

// Scan across the ferry's printed headland through a stationary binocular mask.
function lookout(){
 const view=document.createElement('div')
 view.className='lookout'
 view.setAttribute('role','img')
 view.setAttribute('aria-label','Through the telescope: an island on the horizon that isn’t on the map')
 const scene=document.createElement('canvas')
 scene.width=1440;scene.height=344;scene.className='far-shore'
 const ctx=scene.getContext('2d')
 ctx.scale(2,2)
 ctx.beginPath();ctx.arc(395,71,41,0,Math.PI*2)
 ctx.fillStyle=redInk;ctx.fill()
 ctx.fillStyle=ctx.createPattern(stock(redInk),'repeat');ctx.fill()
 mountains(ctx,488,106,282)
 ctx.fillStyle=blueInk;ctx.fillRect(0,106,720,66)
 ctx.fillStyle=ctx.createPattern(stock(blueInk),'repeat')
 ctx.fillRect(0,106,720,66)
 ctx.fillStyle='#fffaee'
 for(let i=0;i<48;i++){
  const x=(i*127)%720,y=110+i*37%61
  ctx.globalAlpha=.4+i%3*.2
  ctx.fillRect(x,y,6+i*7%25,1.3)
 }
 const ferry=document.createElement('img')
 const plate=document.getElementById('ferry-print')
 ferry.src=plate.currentSrc||plate.dataset.src
 ferry.alt=''
 const glass=document.createElement('div')
 glass.append(scene,ferry)
 view.append(glass)
 return view
}

// On the map and in the pass, print the same story from the same copy.
export function tellStory(root,q,onVend){
 const story=document.createElement('article')
 story.className='island-story'
 const title=document.createElement(root.classList.contains('bubble')?'h2':'h3')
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
 if(q.motif==='telescope')story.append(lookout())
 for(const part of q.fact.split('\n\n'))paragraph(part)
 if(q.ending)paragraph(q.ending,q.rainyEnding?'fair-weather':'')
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
  menu.className='tea-order fair-weather'
  menu.innerHTML='<b>Matcha latte</b><span>No syrup. No sugar.<br>Absolutely no coffee.</span>'
  story.append(menu)
 }
 root.append(story)
}


function slotLabel(q,seen,printed){
 return q.name+(printed?', stamp collected. Read story':seen?', read story and stamp your pass':', find on map')
}
function slot(q,state){
 const date=state.stamps[q.id]
 const seen=state.finds[q.id]||date
 return `<button ${seen?'data-print="'+q.id+'"':'data-seek="'+q.id+'"'}
  aria-label="${slotLabel(q,seen,date)}" class="slot${date?' printed':''}">
  ${impression(q,date)}<strong>${q.name}</strong>
 </button>`
}
const complete=state=>stations.every(q=>state.stamps[q.id])
const letter=`<div class="stamp-letter">
 <button class="mail" aria-expanded="false" aria-controls="reply">
  <span class="mail-flap"></span>
  <span class="mail-front"><span class="postage">${impression(stations[0],true)}</span>Open your letter</span>
 </button>
 <div id="reply" hidden>
  <p>${site.letter.replace(/Veronika$/,'')}</p>
  <svg class="signed" viewBox="0 0 170 46" role="img" aria-label="Veronika"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12 Q14 -6 15 14L18 39Q32 9 44 3 Q36 10 32 19 M33 29Q49 22 42 21 C34 20 29 44 51 24L48 34Q57 17 58 22Q58 27 65 23 C58 38 71 36 73 25Q73 19 68 23Q70 29 82 22L78 33Q94 11 89 27T100 22Q92 39 108 25 M103 14l1 -2 M106 34L121 5Q126 6 111 25Q127 15 113 28Q119 39 131 25 C128 19 119 35 128 33L136 23Q129 38 152 25 M43 43Q114 36 164 37"/></svg>
  <button data-go="post">Write back to Veronika ↗</button>
 </div>
</div>`
const count=state=>stations.filter(q=>state.stamps[q.id]).length+' of '+stations.length+' stamps collected'
function guide(state){
 if(complete(state))return letter
 if(!stations.some(q=>state.finds[q.id]||state.stamps[q.id]))return 'Choose a stamp to see where to collect it on the map.'
 if(stations.every(q=>state.finds[q.id]||state.stamps[q.id]))return 'Choose a stamp to revisit its story.'
 return 'Choose a stamp to find it on the map or revisit its story.'
}
export function passport(state){
 return `<section class="keepsakes" aria-labelledby="stamp-heading">
  <div class="stamp-index">
   <h2 id="stamp-heading">Island stamps</h2>
   <div class="stamp-count" role="status">${count(state)}</div>
   <div class="collection">${stations.map(q=>slot(q,state)).join('')}</div>
   <div class="stamp-guide">${guide(state)}</div>
  </div>
 </section>`
}
export function bindPass(root,state,save){
 const book=root.querySelector('.keepsakes')
 const index=book.querySelector('.stamp-index')
 let opener
 function backToStamps(){
  book.querySelector('.print-note')?.remove()
  index.hidden=false
  book.setAttribute('aria-labelledby','stamp-heading')
  opener.focus({preventScroll:true})
  index.scrollIntoView({block:'nearest'})
 }
 book.addEventListener('click',e=>{
  const mail=e.target.closest('.mail')
  if(mail){
   const wrap=mail.parentElement,reply=wrap.querySelector('#reply')
   const open=reply.hidden
   mail.setAttribute('aria-expanded',String(open))
   mail.querySelector('.mail-front').lastChild.textContent=open?'Close letter':'Open your letter'
   reply.hidden=!open
   wrap.scrollIntoView({block:'nearest'})
   return
  }
  const button=e.target.closest('[data-print]')
  if(!button)return
  opener=button
  const q=stations.find(s=>s.id===button.dataset.print)
  const note=document.createElement('div')
  note.className='print-note'
  note.tabIndex=-1
  note.setAttribute('role','group')
  note.setAttribute('aria-labelledby','stamp-place')
  note.innerHTML=`<button class="all-stamps">← All stamps</button>
    <h2 id="stamp-place">${q.name}</h2>`
  note.querySelector('.all-stamps').onclick=backToStamps
  note.onkeydown=e=>{if(e.key==='Escape')backToStamps()}
  book.setAttribute('aria-labelledby','stamp-place')
  index.hidden=true
  book.append(note)
  if(state.stamps[q.id])note.insertAdjacentHTML('afterbegin',impression(q,state.stamps[q.id]))
  tellStory(note,q)
  if(!state.stamps[q.id])station(note,q,state,save,()=>{
   button.querySelector('svg').outerHTML=impression(q,state.stamps[q.id])
   button.classList.add('printed')
   button.setAttribute('aria-label',slotLabel(q,true,true))
   book.querySelector('.stamp-count').textContent=count(state)
   if(complete(state)){
    book.querySelector('.stamp-guide').innerHTML=letter
    if(!note.isConnected)return
    backToStamps()
    book.querySelector('.mail').focus()
   }
  })
  note.focus({preventScroll:true})
  note.scrollIntoView({block:'nearest'})
 })
}

// One paper cutout casts a separate shadow as the rubber approaches the page.
const tool=`<i class="stamp-site" aria-hidden="true">
 <i class="cast-shadow"></i>
 <i class="stamp-cutout"></i>
</i>`
export function station(root,item,state,save,onPrint){
 const q=stations.find(s=>s.id===item.id)
 if(!q)return
 const pad=document.createElement('div')
 pad.className='stamp-desk'
 const onMap=root.classList.contains('bubble')
 const host=onMap?root.querySelector('.island-story'):root
 host.append(pad)
 function receipt(fresh=false){
  const link=complete(state)?['letter','You’ve got a letter']: [q.id,'View in your pass']
  const progress=`<small class="stamp-total">${count(state)}</small>`
  pad.innerHTML=impression(q,state.stamps[q.id])+(onMap?
   `<button data-go="pass" data-locate="${link[0]}"${fresh?' data-fresh':''}><span>${link[1]} ↗${progress}</span></button>`:
   `<span role="status">Stamp added${progress}</span>`)
 }
 if(state.stamps[q.id])return receipt()
 pad.style.setProperty('--angle',angle(q)+'deg')
 if(['cat','gate','can'].includes(q.motif))pad.classList.add('square-die')
 pad.innerHTML=`<button class="press-print"><span>Stamp your pass</span>${tool}</button>`
 const press=pad.firstElementChild
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 // A quick tap runs the full stroke. Hold to keep pressure on the paper.
 function lower(){
  if(!reduced.matches)press.classList.add('lower')
 }
 function cancel(){
  if(!press.disabled)press.classList.remove('lower')
 }
 press.onpointerdown=e=>{if(e.isPrimary&&e.button===0)lower()}
 press.onpointercancel=press.onblur=cancel
 press.onpointerleave=e=>{if(e.buttons)cancel()}
 press.onkeydown=e=>{if(e.key===' ')lower()}
 press.onclick=async()=>{
  if(press.disabled)return
  const keyboard=press.matches(':focus-visible')
  lower()
  press.disabled=true
  state.stamps[q.id]=today()
  save()
  const waitForStroke=()=>Promise.allSettled(press.getAnimations({subtree:true}).map(a=>a.finished))
  if(!reduced.matches){
   await waitForStroke()
   // Deposit a stationary image while the die is still covering it.
   press.insertAdjacentHTML('afterbegin',impression(q,state.stamps[q.id]))
   press.classList.replace('lower','lift')
   await waitForStroke()
  }
  onPrint?.()
  if(!pad.isConnected)return
  receipt(true)
  if(keyboard)(pad.querySelector('button')||root.querySelector('.all-stamps'))?.focus({preventScroll:true})
 }
}
