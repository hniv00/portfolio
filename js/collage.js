import {stage,bindStage} from './stage.js?v=8'
import {benchConversation,bindBench,leaveBench} from './bench.js?v=41'
import {islandOrigin} from './backstage.js?v=7'
import {quickMenu,passPrint,portrait,issuePass,directory,markStops} from './welcome.js?v=31'
import {businessCard} from './card.js?v=34'
import {titles,slugs} from './titles.js?v=2'
import {paper} from './paper.js?v=2'
import {tide,weatherLayer,bulletin} from './tide.js?v=15'
import {passport,bindPass} from './stations.js?v=33'
import {createWorld} from './explore.js?v=38'
import {buildingsIn,placesImage} from './islands.js?v=24'
import {shoeCheck,shoeroom,names} from './feet.js?v=14'
import {runLanding,runDeck} from './landing.js?v=27'
import {studio,caseStudies as cases} from './content.js?v=36'

const wide=matchMedia('(min-width: 820px) and (min-aspect-ratio: 1/1)')
const panorama=matchMedia('(min-width: 820px) and (min-aspect-ratio: 9/5)')
let world=createWorld(wide.matches,panorama.matches)
const $=s=>document.querySelector(s), main=$('main'), reduce=matchMedia('(prefers-reduced-motion: reduce)')
paper()
let heldForMenu=false
const closeMenu=quickMenu(open=>{
 if(page!=='landing'||!movie)return
 const control=$('#pauseMovie')
 if(open&&control.textContent==='Pause'){
  heldForMenu=movie.pause()
  control.textContent='Play'
 }else if(!open&&heldForMenu){
  heldForMenu=false
  movie.pause()
  control.textContent='Pause'
 }
})
let arriving=false,clearPass
const venues={museum:['Museum','Case studies'],studio:['Studio','CV'],talks:['Stage','Talks & workshops'],bench:['Philosophical Bench','Design approach'],post:['Post office','Contact'],info:['Island Guide','About this site']}
const guests=[
 'I’m hiring. Is Veronika the one I’m looking for?',
 'I design products too. Curious to see her work.',
 'I have a project. How would we work together?'
]
const store='vh-design-islands-festival'
let state={stamps:{},who:1,visited:[],torn:[],spot:'museum',finds:{},bike:false,wasWide:wide.matches,wasPanorama:false,location:[905,754]}
try{Object.assign(state,JSON.parse(localStorage.getItem(store)))}catch{}
const save=()=>{try{localStorage.setItem(store,JSON.stringify(state))}catch{}}
const collect=(arr,k)=>{if(!arr.includes(k))arr.push(k);save()}
let ticketPosition,findOnMap,locatePrint,movie,page,timeout,clearWeather,releasePage
const button=(id,label,c='action')=>'<button class="'+c+'" data-go="'+id+'">'+label+'</button>'
const label=t=>'<small>'+t+'</small>'
const title=(t,sub)=>'<h1>'+t+'</h1>'+(sub?'<p class="lead">'+sub+'</p>':'')
const index=i=>'0'+(i+1)
const island=k=>'<canvas data-building="'+k+'" class="photo"></canvas>'
function ferry(){
 return '<section class="boarding"><canvas class="viewfinder" aria-hidden="true"></canvas>'+
 '<div class="bill"><p>Welcome to Design Islands, <b>Veronika Hniličková’s</b> digital portfolio. She’s a senior product designer and former developer who leads Experience at Ciklum and still builds what she designs.</p><h1>Who’s <br>arriving <br>today?</h1></div>'+
 '<h2 class="pick" id="pick">Choose your character</h2>'+
 '<div class="guests" role="group" aria-labelledby="pick">'+names.map((n,i)=>'<button data-go="pick'+i+'" class="guest"><span><strong>'+n+'</strong><em>'+guests[i]+'</em></span></button>').join('')+'</div></section>'
}
function landing(){
 return '<canvas class="arrival-film" width="1200" height="1720" aria-label="'+names[state.who]+' rides the ferry and jumps onto the museum pier"></canvas><div class="transport"><div class="options"><button class="text" id="pauseMovie">Pause</button>'+button('map','Skip to map','text')+'</div></div>'
}
function pass(){
 return `<div class="passport-page">
  <div class="pass-front">
   <h1>Festival pass</h1>
   ${passPrint(names[state.who],state.who,venues,true,state.visited)}
  </div>
  ${passport(state)}
 </div>`
}
function mapView(){return world.worldHTML({state,venues})}
function tickets(){
return cases.map((c,i)=>'<button class="ticket '+(state.torn.includes(i)?'used':'')+'" data-ticket="'+i+'"><span>'+label('№ '+index(i)+' / '+c.year)+'<strong>'+titles[i]+'</strong><em>'+c.ticket+'</em><i>ADMIT ONE</i></span><b>'+(state.torn.includes(i)?'View ↗':'Open ↗')+'</b></button>').join('')
}
function museum(){return shoeroom(state.who,tickets())}
function heading(k,t){return '<div class="venue">'+island(k)+'</div>'+title(t)}


const list=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
function experience(r){
 const events=r.events?'<p>She hosts design community evenings in Prague and runs workshops for colleagues. '+button('talks','Talks & workshops ↗','events-link')+'</p>':''
 const projects=r.projects?'<h3>'+r.projectsTitle+'</h3>'+list(r.projects):''
 return '<details><summary>'+r.role+label(r.where+' · '+r.when)+'</summary><p>'+r.line+'</p>'+
   (r.points?list(r.points):'')+events+projects+'</details>'
}
function studioView(){
 return heading('studio','Veronika’s CV')+'<p class="lead">'+studio.intro+'</p>'+
   '<div class="studio-copy">'+studio.bio.map(text=>'<p>'+text+'</p>').join('')+
   '</div><div class="studio-file"><h2>Experience</h2>'+studio.line.roles.map(experience).join('')+
   '<h2>Education</h2>'+studio.wall.items.map(i=>'<details><summary>'+i.text+label(i.when)+'</summary><p>'+i.where+'</p></details>').join('')+
   '</div>'+businessCard({compact:true})
}
function bench(){
 return '<div class="bench-layout">'+benchConversation()+'</div>'
}
function post(){
 const invitations=[
  'Looking for a senior product designer who also builds? Tell me about the role and the team I’d be joining.',
  'Want to compare notes on a design problem, or invite me to speak at your next event? I’d love to hear from you.',
  'What are you working on? Tell me what you’ve tried so far and where you could use a hand.'
 ]
 return heading('post','Contact')+'<p class="lead">'+invitations[state.who]+'</p>'+businessCard({who:state.who})
}
const views={ferry,landing,map:mapView,pass,museum,studio:studioView,bench,post,
 talks:()=>stage(state.who),
 info:()=>title('Island Guide')+'<div class="kiosk">'+island('info')+bulletin+'</div>'+
 '<p class="guide-start">Design Islands is Veronika Hniličková’s portfolio.</p>'+islandOrigin+
 '<p>Drag the map to look around. Tap land to walk or water to take a boat. Tap a building to go in, or choose a place below.</p>'+
 directory
}
function dock(){
 state.spot='museum'
 state.location=[905,754]
 state.wasWide=wide.matches;state.wasPanorama=panorama.matches
 state.bike=false
 state.phoneScale=0
 state.wideScale=0
 save()
}
// Case studies have their own path, /ad-intelligence/. Every other place is a #hash on the home page.
const home=new URL('.',document.baseURI).pathname
const address=id=>home+(slugs.includes(id)?id+'/'+location.search:location.search+'#'+id)
function currentRoute(){
 const place=location.hash.slice(1)
 // Links shared before the case studies had names, #case0 to #case3.
 if(/^case[0-3]$/.test(place))return slugs[+place.at(-1)]
 return place||slugs.find(slug=>location.pathname===home+slug+'/')||''
}
function go(id){
 if(page==='landing'&&id==='map')arriving=true
 if(id===page){render();return}
 history[page==='landing'?'replaceState':'pushState'](null,'',address(id))
 setTimeout(render)
}
let navigation=0,shown
async function render(){
 const request=++navigation
 const route=currentRoute()
 const show=slugs.indexOf(route),isCase=show>=0
 if(route&&location.pathname+location.search+location.hash!==address(route))history.replaceState(history.state,'',address(route))
 shown=location.href
 let gallery
 if(isCase){
  try{
   gallery=await import('./exhibition.js?v=44')
  }catch{
   if(request!==navigation)return
   gallery=null
  }
  if(request!==navigation)return
 }
 closeMenu();clearPass?.();clearPass=null
 const fromBench=page==='bench', previous=page
 const landed=arriving;arriving=false
 movie?.stop();movie=null

 clearTimeout(timeout)
 releasePage?.();releasePage=null
 clearWeather?.()
 if(!gallery&&isCase){
  page=route
  main.className='offline'
  main.setAttribute('aria-label','Project unavailable')
  main.innerHTML='<h1>Project unavailable</h1><p>Check your connection and try again.</p><button class="retry">Try again</button>'
  main.querySelector('.retry').onclick=()=>location.reload()
  main.focus()
  return
 }
 let id=route
 if(id==='visitors'||id==='backstage')id='museum'
 if(id==='work')id='museum'
 page=Object.hasOwn(views,id)||isCase?id:'ferry'
 const stop=isCase?'museum':page
 if(Object.hasOwn(venues,stop)){state.spot=stop;state.location=world.doors[stop];state.wasWide=wide.matches;state.wasPanorama=panorama.matches;collect(state.visited,stop)}
 if(isCase)collect(state.torn,show)
 main.className=page
 const section=(isCase?titles[show]:({landing:'The pier',ferry:'Design Islands · Product design portfolio',pass:'Festival pass',map:'Island map',work:'Case studies'}[page]||venues[page]?.[1]))
 document.title=page==='ferry'?'Veronika Hniličková · Senior Product Designer · Design Islands':section+' · Veronika Hniličková'
 main.setAttribute('aria-label',section)
 const content=isCase?gallery.exhibition(show,state.who):views[page]()
 main.innerHTML=content.replace(/assets\/(?:collage|projects)\/[\w.-]+/g,p=>window.festivalFiles?.[p]||p)
 if(['studio','post','info'].includes(page)){
  const aside=document.createElement('div'),detail=document.createElement('div')
  aside.className='intro';detail.className='detail'
  const split=main.querySelector({info:'.island-origin + p',studio:'.studio-copy',post:'.lead'}[page])
  if(split){
   while(main.firstChild!==split)aside.append(main.firstChild)
   while(main.firstChild)detail.append(main.firstChild)
   main.append(aside,detail);main.classList.add('spread')
  }
 }
 // Exhibitions have their own footer leading back to the museum.
 if(page==='pass'||Object.hasOwn(venues,page)){
  main.insertAdjacentHTML('beforeend',button('map','← Back to map','map-return'))
 }
 if(page==='talks')releasePage=bindStage(main)
 if(page==='post'&&!reduce.matches){
  const exchange=main.querySelector('.exchange')
  const delivery=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return
   delivery.disconnect()
   exchange.classList.add('delivered')
  },{rootMargin:'0px 0px -48px'})
  exchange.classList.add('awaiting')
  delivery.observe(exchange)
  releasePage=()=>delivery.disconnect()
 }
 if(isCase){
  if(previous==='museum')main.classList.add('from-ticket')
  const releaseGallery=gallery.bindGallery(main),stopAudio=gallery.bindGuide(main,cases[show])
  releasePage=()=>{releaseGallery();stopAudio()}
 }
 document.querySelectorAll('[data-go]').forEach(b=>b.setAttribute('aria-current',b.dataset.go===(isCase?'museum':page)?'page':'false'))
 if(previous||route)main.focus({preventScroll:true})
 window.scrollTo(0,0)
 if(page==='map'){
  movie=world.startWorld({main,state,save,go,reduce,findOnMap})
  findOnMap=null
  if(fromBench)leaveBench(main)
  const reveal=()=>markStops(main,state.who,landed&&!reduce.matches)
  if(landed)clearPass=issuePass(names[state.who],state.who,reduce,venues,reveal,id=>movie.visit(id),state.visited)
  else reveal()
 }
 if(page==='pass'){
  portrait(state.who);bindPass(main,state,save)
  if(locatePrint?.id==='letter'){
   main.querySelector('.mail')?.focus({preventScroll:true})
   main.querySelector('.stamp-letter')?.scrollIntoView({block:'center'})
  }
  const item=locatePrint&&main.querySelector('[data-print="'+locatePrint.id+'"]')
  if(item){
   item.focus({preventScroll:true})
   item.closest('.stamp-index').scrollIntoView({block:'nearest'})
   if(locatePrint.fresh)item.classList.add('fresh')
  }
  locatePrint=null
 }
 if(page!=='map')buildingsIn(main)
 if(page==='bench')movie=bindBench(main,reduce)
 if(page==='museum'){
  const returning=slugs.includes(previous)
  movie=shoeCheck(main,state.who,reduce,returning)
  if(returning){
   main.classList.add('returning')
   const id=String(slugs.indexOf(previous)),ticket=main.querySelector('[data-ticket="'+id+'"]')
   ticket.focus({preventScroll:true})
   if(ticketPosition?.id===id && ticketPosition.width===innerWidth)
    window.scrollBy({top:ticket.getBoundingClientRect().top-ticketPosition.top,behavior:'instant'})
   else ticket.scrollIntoView({block:'center',behavior:'instant'})
   ticket.classList.add('returned')
  }
 }
 if(page==='ferry')movie=runDeck($('.viewfinder'),reduce)
 clearWeather=weatherLayer(main)
 if(page==='landing'){
  dock()
  if(reduce.matches){go('map');return}
  placesImage()
  const canvas=$('.arrival-film')
  movie=runLanding(canvas,state.who,()=>{if(canvas.isConnected){arriving=true;go('map')}})
  return
 }
}
document.addEventListener('click',e=>{
 const link=e.target.closest('#shortcuts a')
 if(link){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
  e.preventDefault()
  return go(link.dataset.go)
 }
 const b=e.target.closest('button');if(!b)return
 if(b.id==='pauseMovie'){b.textContent=movie.pause()?'Play':'Pause';return}

 if(b.dataset.seek){findOnMap=b.dataset.seek;return go('map')}
 if(b.dataset.ticket){
  if(main.classList.contains('entering'))return
  ticketPosition={id:b.dataset.ticket,top:b.getBoundingClientRect().top,width:innerWidth}
  clearTimeout(timeout);const i=+b.dataset.ticket
  if(reduce.matches)return go(slugs[i])
  movie.enter()
  const stub=b.querySelector('b')
  stub.style.setProperty('--pull',getComputedStyle(stub).transform)
  b.classList.add('rip');timeout=setTimeout(()=>go(slugs[i]),585);return
 }
 if(b.dataset.locate)locatePrint={id:b.dataset.locate,fresh:b.hasAttribute('data-fresh')}
 const id=b.dataset.go
 if(/^pick[012]$/.test(id)){
  state.who=+id.at(-1)
  arriving=reduce.matches
  if(arriving)dock()
  if(arriving)return go('map')
  clearTimeout(timeout)
  timeout=setTimeout(()=>go('landing'),matchMedia('(hover:none)').matches?320:100)
  return
 }
 if(id)return go(id)
})
// Pull the perforation to the right, or use a regular tap or keyboard press.
main.addEventListener('pointerdown', e=>{
 const stub=e.target.closest('.ticket:not(.used) b')
 if(!stub||reduce.matches||!e.isPrimary||e.button!==0)return
 const ticket=stub.parentNode,origin=e.clientX,height=stub.offsetHeight
 let dx=0
 stub.setPointerCapture(e.pointerId)
 stub.onpointermove=ev=>{
  dx=Math.max(0,Math.min(86,ev.clientX-origin))
  stub.style.transform='rotate('+Math.min(.215,Math.atan(dx*.72/height))+'rad)'
 }
 stub.onlostpointercapture=()=>{stub.onpointermove=null;stub.style.transform=''}
 stub.onpointerup=()=>{
  if(dx<28)return
  ticket.click()
 }
})
function resizeWorld(){
 if(world.wide===wide.matches&&world.panorama===panorama.matches)return
 world=createWorld(wide.matches,panorama.matches)
 if(page==='map')render()
}
wide.addEventListener('change',resizeWorld)
panorama.addEventListener('change',resizeWorld)
reduce.addEventListener('change',()=>{
 if(!reduce.matches)return
 if(page==='landing')go('map')

})
tide()
// Every page sets its own scroll position.
history.scrollRestoration='manual'
const arrive=()=>{if(location.href!==shown)render()}
addEventListener('popstate',arrive)
addEventListener('hashchange',arrive)
render()
