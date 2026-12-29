import {station,islandStops,tellStory,drinkCan} from './stations.js?v=33'
import {geography,buildingsIn} from './islands.js?v=24'
import {drawObject,printIcons,objects} from './print.js?v=14'
import {camera} from './camera.js?v=13'
import {pointInPoly} from './sketch.js'
import {drawPassenger,crewReady} from './landing.js?v=27'

// All hit targets and coasts share the print's original pixel coordinates.
export function createWorld(wide,panorama=false){
// Each satellite has its own local origin so the shores can spread out in landscape.
const inset=panorama?86:0
const bounds=wide?[-115,-30+inset,2040,1110-2*inset]:[338,-350,1134,1740]
const [left,top,width,height]=bounds
const offsets=wide?[[188,198+inset],[1624,181+inset],[0,0],[220,876-inset],[1604,874-inset],[0,0]]:[[636,-112],[1190,8],[0,0],[626,1072],[1186,1140],[0,0]]
const shift=([x,y,...rest],i)=>[x+offsets[i][0],y+offsets[i][1],...rest]
const ids=['studio','talks','museum','post','info']
const place=(p,id)=>shift(p,id==='bench'?2:ids.indexOf(id))
const locations=table=>Object.fromEntries(Object.entries(table).map(([id,p])=>[id,place(p,id)]))
const coasts=[
 [[-251,-6],[-201,-91],[-136,-111],[-71,-162],[56,-167],[136,-120],[220,-126],[252,-44],[208,23],[236,77],[144,118],[66,171],[-49,148],[-115,182],[-161,129],[-229,106],[-222,50]],
 [[-244,64],[-225,-53],[-151,-132],[-90,-117],[-14,-143],[85,-135],[151,-54],[207,-47],[255,17],[191,75],[179,139],[56,179],[-58,143],[-164,169]],
 [[516,462],[564,345],[671,308],[723,266],[810,278],[897,226],[989,264],[1080,244],[1132,311],[1210,297],[1315,401],[1307,465],[1395,541],[1372,664],[1182,702],[1123,737],[1020,702],[935,727],[922,747],[873,740],[822,696],[745,716],[671,677],[585,684],[493,597],[553,541]],
 [[-240,-46],[-188,-121],[-96,-115],[-3,-167],[102,-183],[149,-112],[209,-100],[251,-6],[215,38],[239,117],[153,164],[62,136],[-46,190],[-139,150],[-213,151],[-252,65]],
 [[-247,12],[-185,-68],[-158,-133],[-84,-169],[-12,-143],[114,-163],[174,-103],[235,-70],[258,12],[209,83],[214,146],[123,170],[21,137],[-51,180],[-123,131],[-185,136],[-236,88]],
 [[832,736],[890,713],[920,729],[917,764],[839,764]]
].map((poly,i)=>poly.map(p=>shift(p,i)))
function island([x,y]){
 const i=coasts.findIndex(poly=>pointInPoly(poly,x,y))
 return i===5?2:i // the pier belongs to the museum
}
const onLand=p=>island(p)>=0
const doors=locations({studio:[137,108],talks:[188,72],museum:[928,710],post:[147,128],info:[137,109],bench:[1276,533]})
const buildings=locations({
 studio:[-123,-96,242,94],talks:[-139,-102,273,104],museum:[730,356,334,120],
 post:[-123,-101,238,93],info:[-135,-97,258,94],bench:[1140,503,103,54]
})
const labels=locations({
 studio:[-86,16,172,78],talks:[-97,17,254,78],museum:[790,492,222,78],
 post:[-115,16,220,78],info:[-116,16,232,78],bench:[1058,582,275,78]
})
// Walk around the printed architecture. The water itself is traversable.
const blocks=Object.entries(buildings).filter(([id])=>id!=='talks').map(([, [x,y,w,h]])=>[x,y,x+w,y+h])
const clamp=(v,l,r)=>Math.max(l,Math.min(v,r))
const inside=([x,y],[l,t,r,b])=>x>l&&x<r&&y>t&&y<b
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function legal([x,y]){
 let p=[clamp(x,left+28,left+width-27),clamp(y,top+66,top+height-27)]
 for(const b of blocks)if(inside(p,b))p[1]=b[3]+3
 return p
}
function clear(a,b){
 return !blocks.some(rect=>{
  let start=0,end=1
  for(let i=0;i<2;i++){
   const d=b[i]-a[i]
   if(!d){if(a[i]<=rect[i]||a[i]>=rect[i+2])return false;continue}
   const l=(rect[i]-a[i])/d,r=(rect[i+2]-a[i])/d
   start=Math.max(start,Math.min(l,r));end=Math.min(end,Math.max(l,r))
  }
  return start<end
 })
}
const corners=blocks.flatMap(([l,t,r,b])=>[[l-4,t-4],[r+4,t-4],[l-4,b+4],[r+4,b+4]])
// Keep a walk on the same island dry, especially around the foot of the pier.
const footpaths=[[905,731],[903,670],[767,593],[1100,602],[615,467],[1134,402],...[0,1,3,4].flatMap(i=>[[-153,52],[0,107],[150,52]].map(p=>shift(p,i)))]
function dry(a,b){
 const n=Math.ceil(dist(a,b)/7)
 for(let i=1;i<n;i++)if(!onLand([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]))return false
 return true
}
function waypoints(from,to,preferLand=true){
 const finish=legal(to)
 const home=island(from),walk=preferLand&&home>=0&&home===island(finish)
 const ok=(a,b)=>clear(a,b)&&(!walk||dry(a,b))
 if(ok(from,finish))return [finish]
 const bends=walk?[...corners,...footpaths].filter(p=>island(p)===home):corners
 const nodes=[from,finish,...bends],cost=nodes.map(()=>Infinity),prev=[],done=new Set()
 cost[0]=0
 while(done.size<nodes.length){
  let j=-1
  nodes.forEach((p,i)=>{if(!done.has(i)&&(j<0||cost[i]<cost[j]))j=i})
  if(j===1)break
  done.add(j)
  nodes.forEach((p,i)=>{
   const next=cost[j]+dist(nodes[j],p)
   if(!done.has(i)&&next<cost[i]&&ok(nodes[j],p)){cost[i]=next;prev[i]=j}
  })
 }
 if(walk&&!isFinite(cost[1]))return waypoints(from,finish,false)
 const path=[]
 for(let k=1;k;k=prev[k])path.unshift(nodes[k])
 return path
}
const points=islandStops.map(q=>({...q,pos:shift(q.pos,q.island),stand:shift(q.stand,q.island)}))
const position=([x,y])=>'left:'+(x-left)+'px;top:'+(y-top)+'px'
const box=([x,y,w,h])=>position([x,y])+';width:'+w+'px;height:'+h+'px'
function worldHTML({state,venues}){
 const doorsHTML=Object.entries(buildings).map(([id,rect])=>{
  const label=labels[id]
  const topic=venues[id][1].replace(' & workshops','<span class="long-topic"> &amp; workshops</span>')
  return '<button class="door '+id+'-door" data-place="'+id+'" style="'+box(rect)+'" aria-label="'+venues[id].join(" · ")+(state.visited.includes(id)?", visited":"")+'"></button><span class="caption '+(state.visited.includes(id)?'seen':'')+'" data-place="'+id+'" aria-hidden="true" style="'+box(label)+'"><span>'+venues[id][0]+'<small>'+topic+' ↗</small></span></span>'
 }).join('')
 const objects=points.map(q=>{
  const [x,y,w]=q.pos
  const sign=q.id==='lighthouse'?'<span class="beacon-light" aria-hidden="true"></span>':q.action==='bike'?'<span class="rental-sign" aria-hidden="true"></span>':''
  return '<button data-find="'+q.id+'" class="find '+q.kind+(state.stamps[q.id]?' collected':'')+'" style="'+position([x,y])+';--size:'+w+'px" aria-label="'+q.name+(state.stamps[q.id]?', stamp collected':'')+'"><canvas data-art="'+q.id+'"></canvas>'+sign+'</button>'
 }).join('')
 return '<h1 class="visually-hidden">Island map</h1><div class="ocean" role="group" aria-label="Island map. Drag to explore. Tap to travel. Use arrow keys to move."><div class="chart" style="width:'+width+'px;height:'+height+'px">'+
 geography(coasts,offsets,bounds,wide,panorama)+doorsHTML+objects+
 '<div class="destination-mark" hidden></div><canvas class="rider" width="300" height="390"></canvas></div>'+
 '<div class="lenses" role="group" aria-label="Map controls"><span class="instructions"><span>Drag to explore</span><span class="travel-hint">Tap to travel</span></span><button class="overview-control" aria-label="Show all islands">All islands</button><button class="plus" aria-label="Zoom in">+</button><button class="minus" aria-label="Zoom out">−</button>'+
 '<button class="locate" aria-label="Find your character" title="Find your character"><svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.7" fill="none"><circle cx="12" cy="12" r="7"/><path d="M12 1V5 M12 19V23 M1 12H5 M19 12H23"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg></button></div>'+
 '<div class="bubble" tabindex="-1" hidden></div></div>'
}
function drawRider(ctx,who,mode,facing,step,progress){
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,300,390)
 ctx.translate(150,371);ctx.scale(facing,1)
 const boat=mode==='boat',bike=mode==='bike',swing=Math.sin(step)
 const wobble=boat?4*swing:0
 ctx.fillStyle=boat?'#00218477':'#14111055'
 ctx.beginPath();ctx.ellipse(0,0,boat?120:bike?89:46,9,0,0,Math.PI*2);ctx.fill()
 const hop=4*progress*(1-progress)
 ctx.translate(0,wobble)
 if(!boat)ctx.translate(0,-56*hop)
 if(boat){
  ctx.strokeStyle='#fff9ed';ctx.lineWidth=5
  ctx.beginPath();ctx.moveTo(-143,-8);ctx.lineTo(-80,-8);ctx.moveTo(-112,3);ctx.lineTo(116,2);ctx.stroke()
  ctx.save();ctx.beginPath();ctx.rect(-150,-320,300,261);ctx.clip()
  drawPassenger(ctx,who,-12-15*hop,-1-hop*54,5-8*hop,hop*.14);ctx.restore()
  const settle=Math.sin(3*Math.PI*progress)*(1-progress)
  ctx.translate(0,16*settle);ctx.rotate(.06*settle+.022*swing)
  drawObject(ctx,'boat',-134,-112,274,114)
  ctx.strokeStyle='#302a23'
  ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(54,-104);ctx.lineTo(-56+swing*24,-2);ctx.stroke()
 }else if(bike){
  ctx.save();ctx.translate(-9,-32);ctx.scale(.82,.82);drawPassenger(ctx,who,0,0,11,.16+.15*swing);ctx.restore()
  drawObject(ctx,'bike',-117,-154,225,156)
 }else drawPassenger(ctx,who,0,-Math.abs(swing)*9,2*swing,.29*swing)
}

// One gesture per stop. Keep the button's hit area and bubble anchor still.
function greet(icon,q,flavour){
 const print=icon.querySelector('[data-art]')
 const play=(el,frames,duration,delay=0)=>el.animate(frames,{duration,delay,easing:'steps(9)',fill:'backwards'})
 const move=(frames,time)=>play(print,frames.map(transform=>({transform})),time)
 function scrap(className,html){
  const piece=document.createElement('span')
  piece.className='scrap '+className
  piece.setAttribute('aria-hidden','true')
  piece.innerHTML=html
  icon.append(piece)
  return piece
 }
 function fly(piece,poses,duration,delay=0){
  const animation=play(piece,poses.map((transform,i)=>({transform,opacity:i===poses.length-1?0:1})),duration,delay)
  animation.onfinish=animation.oncancel=()=>piece.remove()
 }
 switch(q.kind){
  case 'pumpkin':
   move(['rotate(0)','rotate(-13deg)','rotate(9deg)','rotate(-3deg)','rotate(0)'],690)
   break
  case 'cat':{
   // A slow blink. The cat stays put.
   const eyes=scrap('cat-blink','')
   const blink=play(eyes,[{opacity:0},{opacity:1,offset:.36},{opacity:1,offset:.76},{opacity:0}],680,210)
   blink.onfinish=blink.oncancel=()=>eyes.remove()
   break
  }
  case 'vending':{
   if(!flavour)break
   move(['translateX(0)','translateX(-3px)','translateX(4px)','translateX(-2px)','translateX(0)'],340)
   const tin=scrap('dispense','')
   tin.append(drinkCan(flavour))
   fly(tin,['translateY(0)','translateY(11px)','translate(-8px,6px) rotate(-35deg)','translate(-20px,12px) rotate(-80deg)','translate(-29px,12px) rotate(-96deg)'],760,170)
   break
  }
  case 'lighthouse':{
   const light=scrap('signal','')
   fly(light,['scale(.3)','scale(1.05)','scale(.65)','scale(1.22)','scale(1.45)'],1380)
   break
  }
  case 'telescope':
   move(['scaleX(1)','scaleX(.7)','scaleX(.7)','scaleX(1.05)','scaleX(1)'],1100)
   break
  case 'torii':
   for(let i=0;i<3;i++){
    const gull=scrap('gate-gull','<i></i>')
    fly(gull,['translate(0,0) scale(.5)','translate(21px,-12px)','translate(56px,-18px)','translate(89px,-25px) scale(.7)'],1260,i*180)
   }
   break
  case 'tea':
   for(let i=0;i<3;i++){
    const steam=scrap('brew','<svg viewBox="0 0 12 33"><path d="M5 32Q14 24 6 17T7 1" stroke="currentColor" fill="none" stroke-width="3"/></svg>')
    steam.style.left=(29+i*16)+'%'
    fly(steam,['scale(.4)','translate(-2px,-6px)','translate(2px,-17px)','translate(-5px,-26px)'],1500,i*210)
   }
   break
  default:
   move(['rotate(0)','rotate(-9deg)','rotate(5deg)','rotate(0)'],410)
   fly(scrap('bike-bell','♪'),['scale(.6)','translate(-3px,-12px)','translateY(-21px)'],900)
 }
}


function startWorld({main,state,save,go,reduce,findOnMap}){
 const $=s=>main.querySelector(s),chart=$('.chart'),ocean=$('.ocean'),rider=$('.rider'),ctx=rider.getContext('2d')
 const bubble=$('.bubble'),mark=$('.destination-mark')
 const rent=$('[data-find="bikes"]')
 function rentalSign(){
  const label=state.bike?'Return bike':'Rent a bike'
  rent.setAttribute('aria-label',label)
  rent.querySelector('.rental-sign').textContent=label
 }
 rentalSign()
 const prints=Promise.all([printIcons(main),buildingsIn(main)])
 prints.then(()=>{if(!stopped)chart.dispatchEvent(new Event('project'))})
 function relocate(){
  const old=createWorld(state.wasWide,state.wasPanorama)
  const i=old.island(state.location)
  if(i<0){
   // During a crossing, preserve the boat's position relative to the main island.
   const [x,y]=state.location
   const dest=legal([state.wasWide===wide?x:927+(x-927)*(wide?1.55:1/1.55),y])
   if(!onLand(dest))return dest
   return [929,805]
  }
  const id=ids[i]
  return state.location.map((v,k)=>v-old.doors[id][k]+doors[id][k])
 }
 let pos=legal(state.wasWide===wide&&!!state.wasPanorama===panorama?state.location:relocate()),face=1,travel=0,mode='',queue=[],task=null
 const cam=camera(ocean,chart,bounds,wide,state,pos,reduce)
 const lenses=$('.lenses')
 let drag,frame,last=0,exposure=0,noticeTimer,hopTime=0,stopped=false,loaded=false
 function learned(){
  lenses.classList.add('learned')
  if(!state.mapLearned){state.mapLearned=true;save()}
 }
 if(state.mapLearned)learned()
 ocean.addEventListener('click',learned,{once:true})
 lenses.addEventListener('click',hide)
 bubble.addEventListener('wheel',e=>e.stopPropagation(),{passive:true})
 ocean.addEventListener('wheel',hide,{passive:true})
 const keys=new Set(),control={w:[0,-1],a:[-1,0],s:[0,1],d:[1,0],arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}
 function persist(){state.wasWide=wide;state.wasPanorama=panorama;state.location=pos.slice();save()}
 // Move the cutout continuously. Change its printed pose on held beats.
 rider.style.left=rider.style.top='0px'
 function placeRider(){
  rider.style.translate=(pos[0]-left)+'px '+(pos[1]-top)+'px'
 }
 function paint(now=performance.now(),moving=false){
  const next=onLand(pos)?state.bike?'bike':'foot':'boat'
  if(mode!==next){
   if(mode&&(mode==='boat'||next==='boat')&&!reduce.matches&&moving)hopTime=now
   mode=next
   chart.dataset.mode=mode
  }
  const jump=hopTime?clamp((now-hopTime)/360,0,1):1
  if(jump===1)hopTime=0
  placeRider()
  chart.classList.toggle('moving',moving)
  if(loaded)drawRider(ctx,state.who,mode,face,moving?travel:0,jump)
  if(moving&&!drag)cam.track(pos)
 }
 const nearest=()=>points.filter(q=>dist(pos,q.pos)<43||dist(pos,q.stand)<7).sort((a,b)=>dist(pos,a.pos)-dist(pos,b.pos))[0]
 let anchorIcon
 let labelled=null
 function clearLabel(){
  if(!labelled)return
  labelled.querySelector('.locator-slip')?.remove()
  labelled.classList.remove('hinted')
  labelled=null
 }
 function showLabel(icon){
  if(icon===labelled||!bubble.hidden||drag)return
  clearLabel()
  const slip=document.createElement('span')
  slip.className='locator-slip'
  slip.setAttribute('aria-hidden','true')
  slip.textContent=icon===rent?rent.getAttribute('aria-label'):points.find(q=>q.id===icon.dataset.find).name
  icon.append(slip)
  icon.classList.add('hinted')
  labelled=icon
  // The cutouts are in chart coordinates. Keep their labels inside the viewport.
  const frame=ocean.getBoundingClientRect(),box=icon.getBoundingClientRect()
  const scale=chart.getBoundingClientRect().width/width
  const size=slip.getBoundingClientRect()
  const centre=(box.left+box.right)/2
  const edge=size.width/2+12
  const dx=clamp(centre,frame.left+edge,frame.right-edge)-centre
  slip.style.marginLeft=dx/scale+'px'
  slip.classList.toggle('below',box.top-frame.top<size.height+20)
 }
 for(const icon of chart.querySelectorAll('[data-find]')){
  icon.onpointerenter=e=>{
   if(e.pointerType!=='touch'&&!e.buttons)showLabel(icon)
  }
  icon.onpointerleave=e=>{
   if(e.pointerType!=='touch'&&icon===labelled&&!icon.matches(':focus-visible'))clearLabel()
  }
  icon.onblur=()=>{if(icon===labelled)clearLabel()}
 }
 function hide(){
  clearLabel()
  clearTimeout(noticeTimer)
  anchorIcon?.querySelectorAll('.scrap').forEach(el=>el.remove())
  anchorIcon=null;bubble.hidden=true
 }
 function dismiss(){
  const target=anchorIcon,restore=bubble.contains(document.activeElement)
  hide()
  if(restore)target?.focus({preventScroll:true})
 }
 function discover(q){
  face=q.pos[0]<pos[0]?-1:1
  const count=state.finds[q.id]||0
  state.finds[q.id]=count+1
  let text=q.name
  if(q.action){
   state.bike=!state.bike
   rentalSign()
   text=state.bike?'You’re on a bike. Tap the shop again to return it.':'Bike returned.'
  }
  paint();persist()
  const icon=$('[data-find="'+q.id+'"]')
  if(!reduce.matches&&loaded)greet(icon,q)
  bubble.innerHTML='<button aria-label="Dismiss">×</button>'
  if(q.motif){
   tellStory(bubble,q,flavour=>{if(!reduce.matches&&anchorIcon===icon)greet(icon,q,flavour)})
   station(bubble,q,state,save,()=>{
    icon.classList.add('collected')
    icon.setAttribute('aria-label',q.name+', stamp collected')
   })
  }else{
   const status=document.createElement('p')
   status.textContent=text
   bubble.append(status)
  }
  bubble.setAttribute('role',q.motif?'dialog':'status')
  bubble.setAttribute('aria-label',q.name)
  const article=bubble.querySelector('.island-story')
  if(article){
   article.tabIndex=0
   article.setAttribute('aria-label',q.lines[0])
  }
  bubble.hidden=false
  bubble.scrollTop=0
  anchorIcon=icon
  makeRoom()
  alignBubble()
  bubble.querySelector('[aria-label=Dismiss]').onclick=dismiss
  if(!q.motif)noticeTimer=setTimeout(hide,6500)
  if(q.motif&&icon.matches(':focus-visible'))bubble.focus({preventScroll:true})
 }
 // Make room for the story on the closer side, keeping the stop in view.
 function makeRoom(){
  const frame=ocean.getBoundingClientRect(),at=anchorIcon.getBoundingClientRect()
  const above=at.top-frame.top-36,below=lenses.offsetTop-(Math.max(at.bottom,rider.getBoundingClientRect().bottom)-frame.top)-34
  const gap=bubble.offsetHeight-Math.max(above,below)
  // Some objects are further out than the visitor's stopping point.
  const pad=Math.min(46,frame.width*.11)
  const dx=Math.min(0,at.left-frame.left-pad)+Math.max(0,at.right-frame.right+pad)
  if(gap>0||dx)cam.pan(dx,gap>0?(above>=below?-gap:gap):0)
 }
 function alignBubble(){
  if(!anchorIcon||bubble.hidden)return
  const frame=ocean.getBoundingClientRect(),at=anchorIcon.getBoundingClientRect()
  const anchor=at.left+at.width/2-frame.left
  const x=clamp(anchor-bubble.offsetWidth/2,12,frame.width-bubble.offsetWidth-12)
  const above=at.top-frame.top-bubble.offsetHeight-25
  const body=rider.getBoundingClientRect()
  const coversVisitor=body.right-body.width*.34>frame.left+x &&
    body.left+body.width*.34<frame.left+x+bubble.offsetWidth &&
    body.bottom-body.width*.81<at.top-23
  const roomBelow=Math.max(at.bottom,body.bottom)-frame.top+22+bubble.offsetHeight < lenses.offsetTop-10
  const below=(above<10 && (roomBelow||at.top-frame.top<lenses.offsetTop/2)) || (coversVisitor&&roomBelow)
  bubble.classList.toggle('below',below)
  bubble.style.setProperty('--tip',clamp(anchor-x,21,bubble.offsetWidth-21)+'px')
  bubble.style.left=(x+ocean.scrollLeft)+'px'
  bubble.style.top=(ocean.scrollTop+(below?Math.min(Math.max(8,lenses.offsetTop-bubble.offsetHeight-12),Math.max(at.bottom,body.bottom)+20-frame.top):Math.max(9,Math.min(above,lenses.offsetTop-bubble.offsetHeight-12))))+'px'
 }
 chart.addEventListener('project',alignBubble)
 function done(){
  if(queue.length===0&&task)cam.track(pos)
  const target=task
  task=null;mark.hidden=true
  persist();paint()
  if(target?.id)discover(target)
  else if(target)go(target)
 }
 function tick(t){
  frame=0
  const dt=Math.min(.06,(t-last)/1000);last=t
  const vel=[0,0]
  keys.forEach(k=>{vel[0]+=control[k][0];vel[1]+=control[k][1]})
  const len=Math.hypot(...vel)
  let d=dt*(mode==='boat'?490:state.bike?560:300)
  if(task)d=Math.max(d*1.6,dt*taskSpeed)
  if(hopTime)d*=.24+.76*clamp((t-hopTime)/360,0,1)
  if(queue.length&&!len&&!drag&&!reduce.matches){
   const remaining=dist(pos,queue.at(-1))
   d*=.32+.68*Math.min(1,(t-departure)/115,remaining/Math.max(28,taskSpeed*.11))
  }
  let old=pos
  if(len){
   const x=legal([pos[0]+vel[0]*d/len,pos[1]])[0],y=clamp(pos[1]+vel[1]*d/len,top+66,top+height-27)
   if(clear(pos,[x,pos[1]]))pos=[x,pos[1]]
   if(clear(pos,[pos[0],y]))pos=[pos[0],y]
  }else if(queue.length){
   const aim=queue[0],distance=dist(pos,aim)
   if(distance<=d)pos=queue.shift()
   else pos=pos.map((v,i)=>v+(aim[i]-v)*d/distance)
  }
  if(Math.abs(pos[0]-old[0])>.05)face=pos[0]<old[0]?-1:1
  // Cap the gait on long express crossings so the legs never run backwards.
  travel+=Math.min(dist(pos,old)/18,dt*(mode==='boat'?9:20))
  const moving=!!(queue.length||len)
  const crossing=onLand(pos)===(mode==='boat')
  if(t-exposure>=62||!moving||hopTime||crossing){
   paint(t,moving);exposure=t
  }else placeRider()
  if(moving||hopTime)frame=requestAnimationFrame(tick)
  else if(!drag)done()
 }
 function run(){
  if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 let taskSpeed=0,departure=0
 function move(to,goal=null){
  if(!frame)departure=performance.now()
  hide();task=goal
  const end=legal(to)
  queue=waypoints(pos,end)
  taskSpeed=dist(pos,end)/1.05
  mark.hidden=false;mark.style.cssText=position(end)
  if(reduce.matches&&!drag){cancelAnimationFrame(frame);frame=0;pos=end;queue=[];cam.centre(pos);done();return}
  run()
 }
 function target(el){
  const tag=el.closest('[data-place],[data-find]')
  if(tag?.dataset.place){const id=tag.dataset.place;move(doors[id],id);return true}
  if(tag?.dataset.find){
   const q=points.find(item=>item.id===tag.dataset.find)
   move(q.stand,q);return true
  }
  return false
 }
 const fingers=new Map()
 let span=0,tapped=null
 const spread=()=>dist(...fingers.values())
 ocean.onpointerdown=e=>{
  tapped=null
  if(e.button!==0||e.target.closest('.bubble,.lenses'))return
  fingers.set(e.pointerId,[e.clientX,e.clientY]);ocean.setPointerCapture(e.pointerId)
  if(fingers.size>1){hide();drag=null;span=spread();return}
  const [x,y]=cam.point(e)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,el:e.target,active:false,
   carrying:Math.abs(pos[0]-x)<31&&y>pos[1]-74&&y<pos[1]+12}
 }
 ocean.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return
  fingers.set(e.pointerId,[e.clientX,e.clientY])
  if(fingers.size===2){
   const next=spread()
   if(Math.abs(next-span)>32){cam.zoom(Math.sign(next-span));span=next}
   return
  }
  if(drag?.id!==e.pointerId)return
  const dx=drag.x-e.clientX,dy=drag.y-e.clientY
  if(!drag.active&&Math.hypot(dx,dy)<6)return
  drag.active=true;drag.x=e.clientX;drag.y=e.clientY
  hide()
  if(drag.carrying)move(cam.point(e))
  else cam.pan(dx,dy)
 }
 ocean.onpointerup=e=>{
  fingers.delete(e.pointerId)
  if(drag?.id!==e.pointerId)return
  const {active,el,carrying}=drag;drag=null
  if(active){if(carrying)move(cam.point(e));return}
  tapped=el
 }
 ocean.onpointercancel=e=>{fingers.delete(e.pointerId);drag=null}
 chart.addEventListener('focusin',e=>{
  if(!e.target.matches(':focus-visible'))return
  const p=e.target.dataset.place?doors[e.target.dataset.place]:points.find(q=>q.id===e.target.dataset.find)?.pos
  if(p)cam.centre(p)
  if(e.target.dataset.find)showLabel(e.target)
 })
 // Capture sends clicks to the ocean. Keep the original target and wait for
 // click so a story opened instantly cannot receive the tap that opened it.
 ocean.onclick=e=>{
  const el=tapped
  tapped=null
  if(e.detail===0){target(e.target);return}
  if(el&&!target(el))move(cam.point(e))
 }
 lenses.querySelector('.locate').onclick=()=>{hide();cam.centre(pos)}
 const events=new AbortController(),listen=(key,fn)=>window.addEventListener(key,fn,{signal:events.signal})
 const fitStory=new ResizeObserver(()=>{
  if(!bubble.hidden&&anchorIcon){makeRoom();alignBubble()}
 })
 fitStory.observe(bubble)
 listen('resize',alignBubble)
 listen('keydown',e=>{
  if(!document.querySelector('#shortcuts').hidden||document.querySelector('.handover'))return
  if(e.key==='Escape'&&labelled){clearLabel();return}
  if(e.key==='Escape'&&!bubble.hidden){dismiss();return}
  if(e.key==='Tab'&&bubble.contains(e.target)){
   const last=[...bubble.querySelectorAll('button:enabled,a[href]')].filter(el=>el.getClientRects().length).at(-1)
   if(e.shiftKey?e.target===bubble||e.target===bubble.firstElementChild:e.target===last){
    e.preventDefault();dismiss()
   }
   return
  }
  if(e.ctrlKey||e.altKey||e.metaKey||e.target.closest('.bubble,header,.bench-note'))return
  const k=e.key.toLowerCase()
  if(k==='+'||k==='-'||k==='='){hide();cam.zoom(k==='-'?-1:1);return}
  if(Object.hasOwn(control,k)){
   e.preventDefault();hide();queue=[];task=null;mark.hidden=true;keys.add(k);run()
  }else if((k===' '||k==='enter')&&!e.target.closest('button,a')){
   const q=nearest()
   if(q){e.preventDefault();move(q.stand,q)}
  }else if(k==='escape')hide()
 })
 listen('keyup',e=>keys.delete(e.key.toLowerCase()))
 listen('blur',()=>{keys.clear();fingers.clear();drag=null})
 paint()
 Promise.all([crewReady(),objects().decode()]).then(()=>{
  if(!stopped){loaded=true;paint()}
 })
 const hint=points.find(q=>q.id===findOnMap)
 if(hint){
  const icon=$('[data-find="'+hint.id+'"]')
  cam.locate(hint.pos)
  icon.focus({preventScroll:true})
  showLabel(icon)
  prints.then(()=>{
   if(stopped||icon!==labelled)return
   if(!reduce.matches)icon.querySelector('canvas').animate([
    {transform:'none'},{transform:'translateY(-9%) rotate(-5deg) scale(1.12)',offset:.38},
    {transform:'rotate(2deg) scale(1.04)',offset:.73},{transform:'none'}
   ],{duration:490,easing:'steps(10)'})
  })
 }
 return {visit(id){move(doors[id],id)},stop(){stopped=true;fitStory.disconnect();cam.stop();lenses.remove();events.abort();clearTimeout(noticeTimer);cancelAnimationFrame(frame);persist()}}
}

return {wide,panorama,doors,worldHTML,startWorld,waypoints,points,clear,legal,dry,island,onLand}
}
