import {guide,bindGuide} from './guides.js?v=27'
export {bindGuide}
import {caseStudies} from './content.js?v=36'
import {caseDetails} from './cases.js?v=25'

import {titles,slugs} from './titles.js?v=2'
const number=n=>String(n+1).padStart(2,'0')
const list=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
const caption=s=>s.replaceAll('"','&quot;')

// Reserve the wall space before lazy images load, including when jumping to Outcomes.
const dimensions={
 'ai-hero':[2400,1800],
 'ai-work1':[1600,1200],
 'ai-work2':[1600,1020],
 'ai-work3':[1193,672],
 'ai-work5':[1600,1200],
 'gov-hero':[1200,674],
 'gov-work1':[1000,750],
 'gov-work2':[1000,732],
 'gov-work3':[1000,750],
 'mg-hero':[1200,800],
 'mg-work1':[1000,668],
 'mg-work2':[1000,612],
 'mg-work3':[667,1000],
 'mg-work4':[1000,673],
 'mg-work5':[1000,667],
 'nb-hero':[1200,800],
 'nb-work1':[1600,1067],
 'nb-work2':[1000,667],
 'nb-work3':[1000,632],
 'nb-work4':[1600,1067],
 'nb-work5':[1000,750],
 'nb-work6':[1600,1067]
}
function mounted(src,alt,n,title,hero=false){
 const [w,h]=dimensions[src.split('/').pop().split('.')[0]]||[4,3]
 return `<figure class="mounted${hero?' feature':h>w?' portrait-plate':''}">
  <button class="artwork" data-plate="${n}" aria-label="Enlarge ${caption(alt)}">
   <img width="${w}" height="${h}" ${hero?'fetchpriority="high"':'loading="lazy"'} src="${src}" alt="${caption(alt)}">
   <span aria-hidden="true">⤢</span>
  </button>
  <figcaption>${hero?'':'<b>'+number(n-1)+'</b>'}${title}</figcaption>
 </figure>`
}

export function exhibition(i,who){
 const item=caseStudies[i],d=caseDetails[item.id],next=(i+1)%caseStudies.length
 const facts=Object.fromEntries(d.facts)
 const fields=[['Role',item.role],['Duration',facts.Duration],['Scope',facts.Scope],
   ...d.facts.filter(([label])=>!['Duration','Scope'].includes(label))]
 const jump=['Outcomes & impact','Design process','Outcomes & impact'][who]
 let n=0
 function block(b){
  if(b.type==='cards')return b.cards.map(c=>'<h3>'+c.title+'</h3><p>'+c.html+'</p>').join('')
  if(b.type==='pull')return '<blockquote>'+b.html+'</blockquote>'
  if(b.type==='list')return list(b.items)
  const art=b.image?mounted(b.image.src,b.image.alt,++n,b.image.alt):''
  const heading=b.title?'<h3>'+b.title+'</h3>':''
  return '<div class="piece">'+heading+b.paras.map(p=>'<p>'+p+'</p>').join('')+art+'</div>'
 }
 const sectionTitle=t=>t==='Some of what Veronika worked on'?'Design process':t
 const walls=d.parts.map((part,k)=>`<section class="wall" tabindex="-1">
  <h2>${sectionTitle(part.title)}</h2>${part.blocks.map(block).join('')}</section>`).join('')
 return `<div class="exhibition" data-show="${i}">
  <div class="show-poster">
   <div class="show-intro">
    <h1>${titles[i]}</h1>
    <p class="show-credit"><b>${item.role}</b><span>${item.year}</span></p>
    <p>${d.intro}</p>${d.introMore?'<p>'+d.introMore+'</p>':''}
    <div class="show-actions">
     <button class="show-details" aria-haspopup="dialog">Project details <span aria-hidden="true">+</span></button>
     ${jump?`<button class="show-jump" data-section="${who}">${jump} ↓</button>`:''}
    </div>
   </div>
   ${mounted(item.image,item.imageAlt,0,d.heroCaption,true)}
  </div>
  <dialog class="wall-card" aria-labelledby="label-title" aria-describedby="label-caption">
   <div class="label-bar">
    <small>№ ${number(i)} / Project details</small>
    <button aria-label="Close project details" autofocus>×</button>
   </div>
   <div class="label-copy">
    <h2 id="label-title">${titles[i]}</h2>
    <p id="label-caption">${d.headline}</p>
    <dl>${fields.map(([l,t])=>'<div><dt>'+l+'</dt><dd>'+t+'</dd></div>').join('')}</dl>
    <button class="copy-project"><span role="status">Copy project link</span></button>
    <input class="project-url" hidden readonly aria-label="Project link">
   </div>
  </dialog>
  <div class="on-view">
   <aside>
    ${guide(item)}
    <nav class="exhibit-list" aria-label="In this case study">
     <div class="exhibit-stub"><small>№ ${number(i)} / ${item.year}</small><strong>${titles[i]}</strong></div>
     ${[...d.parts.map(part=>part.title), 'What she learned'].map((title,k)=>
       `<button data-wall="${k}"><span>${number(k)}</span>${sectionTitle(title)}</button>`
     ).join('')}
    </nav>
   </aside>
   <article>${walls}
    <h2 tabindex="-1">What she learned</h2><p>${d.learned}</p>${d.reflection?'<p>'+d.reflection+'</p>':''}
   </article>
  </div>
  <footer class="exit"><button data-go="museum">← All exhibitions</button>
   <button data-go="${slugs[next]}">Next exhibition →</button></footer>
  <dialog class="viewer" aria-label="Exhibition detail">
   <div class="viewer-head"><span>${titles[i]}</span><button data-close>Close ×</button></div>
   <div class="frame"><img alt=""></div>
   <div class="viewer-foot"><button data-prev aria-label="Previous image">←</button><p aria-live="polite"></p><button data-next aria-label="Next image">→</button></div>
  </dialog>
 </div>`
}
export function bindGallery(main){
 const jump=main.querySelector('.show-jump')
 const headings=[...main.querySelectorAll('.on-view article h2')]
 const tabs=[...main.querySelectorAll('[data-wall]')]
 const details=main.querySelector('.wall-card')
 let active=-1
 function markSection(){
  if(!tabs[0].offsetWidth)return
  const bottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-4
  const section=bottom?tabs.length-1:Math.max(0,headings.findLastIndex(h=>h.getBoundingClientRect().top<=Math.max(135,innerHeight*.28)))
  if(section===active)return
  tabs[active]?.removeAttribute('aria-current')
  tabs[section].setAttribute('aria-current','location')
  active=section
 }
 tabs.forEach((tab,k)=>tab.onclick=()=>{
  const section=headings[k].closest('.wall')||headings[k]
  section.focus({preventScroll:true})
  section.scrollIntoView({block:'start'})
 })
 const events=new AbortController()
 for(const name of ['scroll','resize'])window.addEventListener(name,markSection,{passive:true,signal:events.signal})
 markSection()
 const copy=details.querySelector('.copy-project'),urlField=details.querySelector('.project-url')
 copy.onclick=async()=>{
  const project=new URL(location.href)
  project.search=''
  const url=project.href
  try{
   await navigator.clipboard.writeText(url)
   copy.firstElementChild.textContent='Link copied'
  }catch{
   if(!details.open)return
   urlField.value=url
   urlField.hidden=false
   urlField.focus()
   urlField.select()
  }
 }
 main.querySelector('.show-details').onclick=()=>{
  copy.firstElementChild.textContent='Copy project link'
  urlField.hidden=true
  details.showModal()
  details.scrollTop=0
 }
 details.querySelector('button').onclick=()=>details.close()
 details.onclick=e=>{
  if(e.target!==details)return
  const box=details.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)details.close()
 }
 if(jump)jump.onclick=()=>{
  const walls=[...main.querySelectorAll('.wall')]
  const target=jump.dataset.section==='1'?walls.at(-2):walls.at(-1)
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'start'})
 }
 const viewer=main.querySelector('.viewer'),frame=viewer.querySelector('.frame')
 let image=frame.querySelector('img')
 const prints=Array.from(main.querySelectorAll('.artwork img'))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let current=0,flight,revision=0
 async function show(i,origin){
  const request=++revision
  flight?.cancel()
  const direction=i>current?1:-1
  current=(i+prints.length)%prints.length
  const source=prints[current]
  // Keep the previous photograph in place until its replacement is decoded.
  const next=new Image()
  next.decoding='sync'
  next.src=source.src
  next.alt=source.alt
  if(!origin){
   await next.decode().catch(()=>{})
   if(request!==revision||!viewer.open||!viewer.isConnected)return
  }
  image.replaceWith(next)
  image=next
  frame.classList.remove('enlarged');frame.scrollTo(0,0)
  viewer.querySelector('p').textContent=number(current)+' / '+number(prints.length-1)+'  ·  '+source.alt
  if(reduced.matches)return
  if(origin){
   // Match the visible print, accounting for letterboxing in the viewer.
   const end=frame.getBoundingClientRect()
   const scale=Math.max(origin.width/end.width,origin.height/end.height)
   const dx=origin.left+origin.width/2-end.left-end.width/2
   const dy=origin.top+origin.height/2-end.top-end.height/2
   flight=frame.animate([
    {transform:`translate(${dx}px,${dy}px) scale(${scale})`},
    {transform:'none'}
   ],{duration:375,easing:'cubic-bezier(.2,.72,.24,1)'})
  }else{
   flight=image.animate([{opacity:.4,translate:direction*5+'% 0'},{opacity:1,translate:'0 0'}],
    {duration:225,easing:'ease-out'})
  }
 }
 for(const button of main.querySelectorAll('[data-plate]')){
  button.onclick=()=>{
   const origin=button.querySelector('img').getBoundingClientRect()
   viewer.showModal()
   show(+button.dataset.plate,origin)
  }
 }
 viewer.querySelector('[data-close]').onclick=()=>viewer.close()
 viewer.querySelector('[data-next]').onclick=()=>show(current+1)
 viewer.querySelector('[data-prev]').onclick=()=>show(current-1)
 viewer.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1))
  }
 }
 let start=null
 frame.onpointerdown=e=>{start=[e.clientX,e.clientY]}
 frame.onpointercancel=()=>{start=null}
 frame.onpointerup=e=>{
  if(!start)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1]
  start=null
  if(!frame.classList.contains('enlarged')&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(current+(dx<0?1:-1))
  else if(Math.hypot(dx,dy)<8&&e.target===image)frame.classList.toggle('enlarged')
 }
 return ()=>events.abort()
}
