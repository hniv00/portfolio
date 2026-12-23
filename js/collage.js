import {stage,bindStage} from './stage.js?v=4'
import {benchConversation,bindBench,leaveBench} from './bench.js?v=38'
import {islandOrigin} from './backstage.js?v=6'
import {quickMenu,passPrint,portrait,issuePass,directory,markStops} from './welcome.js?v=24'
import {businessCard} from './card.js?v=32'
import {exhibition,titles,bindGallery,bindGuide} from './exhibition.js?v=36'
import {paper} from './paper.js?v=2'
import {tide,weatherLayer,bulletin} from './tide.js?v=14'
import {passport,bindPass} from './stations.js?v=29'
import {createWorld} from './explore.js?v=32'
import {buildingsIn,placesImage} from './islands.js?v=23'
import {shoeCheck,shoeroom,names} from './feet.js?v=12'
import {runLanding,runDeck} from './landing.js?v=24'
import {site,studio,caseStudies as cases} from './content.js?v=34'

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
let findOnMap,locatePrint,movie,page,timeout,skipClick=false,clearWeather,releasePage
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
 return '<canvas class="arrival-film" width="1200" height="1720" aria-label="'+names[state.who]+' rides the ferry and jumps onto the museum pier"></canvas><div class="transport"><input id="frames" type="range" min="0" max="52" aria-label="Arrival frame" value="0"><div class="options"><button class="text" id="pauseMovie">Pause</button>'+button('map','Skip to map','text')+'</div></div>'
}
function pass(){
 return `<div class="passport-page">
  <div class="pass-front">
   <h1>Your festival pass</h1>
   <div class="booklet">
    ${passPrint(names[state.who],state.who,venues,true)}
    <div class="pass-links">${button('ferry','Change character','swap')}${button('landing','Replay arrival','swap')}</div>
   </div>
   <div class="choices">
    ${button('info','About this site ↗','island-link')}
   </div>
  </div>
  <div class="pass-pages">${passport(state)}</div>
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
return heading('post','Contact')+'<p class="lead">'+site.invitation+'</p>'+businessCard({who:state.who})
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
function go(id){
 if(page==='landing'&&id==='map')arriving=true
 if(page==='landing'&&id!=='landing'){location.replace('#'+id);return}
 if(id===page)render();else location.hash=id
}
function render(){
 closeMenu();clearPass?.();clearPass=null
 const fromBench=page==='bench'
 const landed=arriving;arriving=false
 movie?.stop();movie=null

 clearTimeout(timeout)
 releasePage?.();releasePage=null
 clearWeather?.()
 let id=location.hash.slice(1)
 if(id==='visitors'||id==='backstage')id='museum'
 if(id==='work')id='museum'
 const isCase=/^case[0-3]$/.test(id)
 page=Object.hasOwn(views,id)||isCase?id:'ferry'
 const stop=isCase?'museum':page
 if(Object.hasOwn(venues,stop)){state.spot=stop;state.location=world.doors[stop];state.wasWide=wide.matches;state.wasPanorama=panorama.matches;collect(state.visited,stop)}
 if(isCase)collect(state.torn,Number(id.at(-1)))
 main.className=page;document.title=(isCase?titles[+id.at(-1)]:({landing:'The pier',ferry:'Design Islands Festival · Product design portfolio',pass:'Festival pass',map:'Island map',work:'Case studies'}[page]||venues[page]?.[0]))+' · Veronika Hniličková'
 const content=isCase?exhibition(+id.at(-1),state.who):views[page]()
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
 // Use one return link after the content, including both columns of a spread.
 if(isCase||page==='pass'||Object.hasOwn(venues,page)){
  main.insertAdjacentHTML('beforeend',button('map','← Back to map','map-return'))
 }
 if(page==='talks')releasePage=bindStage(main)
 if(isCase){
  const releaseGallery=bindGallery(main),stopAudio=bindGuide(main,cases[+id.at(-1)])
  releasePage=()=>{releaseGallery();stopAudio()}
 }
 document.querySelectorAll('[data-go]').forEach(b=>b.setAttribute('aria-current',b.dataset.go===(isCase?'museum':page)?'page':'false'))
 main.focus({preventScroll:true});window.scrollTo(0,0)
 if(page==='map'){
  movie=world.startWorld({main,state,save,go,reduce,findOnMap})
  findOnMap=null
  if(fromBench)leaveBench(main)
  const reveal=()=>markStops(main,state.who,landed&&!reduce.matches)
  if(landed)clearPass=issuePass(names[state.who],state.who,reduce.matches,venues,reveal)
  else reveal()
 }
 if(page==='pass'){
  portrait(state.who);bindPass(main,state,save)
  if(locatePrint==='letter')main.querySelector('.stamp-letter')?.scrollIntoView({block:'center'})
  const item=locatePrint&&main.querySelector('[data-print="'+locatePrint+'"]')
  locatePrint=null
  if(item){
   item.click()
   item.focus({preventScroll:true})
   item.scrollIntoView({block:'center'})
  }
 }
 if(page!=='map')buildingsIn(main)
 if(page==='bench')movie=bindBench(main,reduce)
 if(page==='museum')movie=shoeCheck(main,state.who,reduce.matches)
 if(page==='ferry')movie=runDeck($('.viewfinder'),reduce)
 clearWeather=weatherLayer(main)
 if(page==='landing'){
  dock()
  placesImage()
  const canvas=$('.arrival-film'),strip=$('#frames')
  movie=runLanding(canvas,state.who,()=>{if(canvas.isConnected){arriving=true;go('map')}},f=>{strip.value=f;strip.style.setProperty('--progress',f/52*100+'%')})
  strip.oninput=()=>{movie.seek(+strip.value);$('#pauseMovie').textContent='Play'}
  return
 }
 if(!reduce.matches&&page!=='map'&&page!=='pass')main.animate([{opacity:.68,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:215,easing:'steps(5,end)'})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.id==='pauseMovie'){b.textContent=movie.pause()?'Play':'Pause';return}

 if(b.dataset.seek){findOnMap=b.dataset.seek;return go('map')}
 if(b.dataset.ticket){
 if(skipClick){skipClick=false;return}
 clearTimeout(timeout);const i=+b.dataset.ticket
 if(reduce.matches)return go('case'+i)
 movie.enter()
 b.classList.add('rip');timeout=setTimeout(()=>go('case'+i),585);return
 }
 if(b.dataset.locate)locatePrint=b.dataset.locate
 const id=b.dataset.go
 if(/^pick[012]$/.test(id)){
  state.who=+id.at(-1)
  arriving=reduce.matches
  if(arriving)dock()
  return go(arriving?'map':'landing')
 }
 if(id)return go(id)
})
// Pull the perforation to the right, or use a regular tap or keyboard press.
main.addEventListener('pointerdown', e=>{
 const stub=e.target.closest('.ticket:not(.used) b')
 if(!stub||reduce.matches||!e.isPrimary||e.button!==0)return
 const ticket=stub.parentNode,origin=e.clientX
 let dx=0
 stub.setPointerCapture(e.pointerId)
 stub.onpointermove=ev=>{
  dx=Math.max(0,Math.min(86,ev.clientX-origin))
  stub.style.transform='translateX('+dx*.52+'px) rotate('+dx*.3+'deg)'
 }
 stub.onlostpointercapture=()=>{stub.onpointermove=null;stub.style.transform=''}
 stub.onpointerup=()=>{
  if(dx<28)return
  ticket.click()
  skipClick=true
  setTimeout(()=>skipClick=false,120)
 }
})
function resizeWorld(){
 if(world.wide===wide.matches&&world.panorama===panorama.matches)return
 world=createWorld(wide.matches,panorama.matches)
 if(page==='map')render()
}
wide.addEventListener('change',resizeWorld)
panorama.addEventListener('change',resizeWorld)
tide()
addEventListener('hashchange',render)
render()
