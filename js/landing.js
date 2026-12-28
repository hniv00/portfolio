import {loadPlate} from './print.js?v=14'
import {cast,wardrobe} from './feet.js?v=14'
import {stock,redInk,mountains} from './paper.js?v=2'
import {sky} from './sky.js?v=14'

// Wind speed is in km/h. Keep the ferry's timing independent of the gusts.
const breezy=()=>sky.wind>=19||sky.kind==='rain'
function discPrint(c,x,y,r){
 c.save()
 c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.clip()
 c.fillStyle=c.createPattern(stock(sky.phase==='night'?'#ffdfaa':redInk),'repeat')
 c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function seaMarks(c,f,x,y,w,h){
 if(!w||!h)return
 c.save()
 if(sky.kind==='rain'){
  c.strokeStyle='#fff4dd';c.lineWidth=Math.max(.85,h/180)
  for(let i=0;i<Math.ceil(w/40);i++){
   const tick=f+i*7,t=tick%11/11,k=Math.floor(tick/11)
   const rx=x+((i*173+97*k)%w),ry=y+((i*53+23*k)%h)
   c.globalAlpha=.72*(1-t)
   c.beginPath();c.ellipse(rx,ry,2+t*13,1+t*2.6,-.05,.1,5.7);c.stroke()
  }
 }
 if(sky.kind==='fog'||sky.kind==='cloudy'){
  const fog=sky.kind==='fog'
  c.fillStyle=fog?'#fff5df':'#8c8987'
  for(let i=0;i<(fog?5:3);i++){
   const u=x+((i*283+f*(1+i%2))%(w+210))-140
   c.globalAlpha=fog?.68:.45
   c.save();c.translate(u,y+(fog?i*11:-23-i*17))
   c.scale(.75+(i%3)*.36,fog?.84:1.25)
   c.fill(new Path2D('M0 4L32 1 36 -2 73 -4 96 -9 114 -7 129 -1 174 1 192 3 127 4 120 6 62 5 41 7Z'))
   c.restore()
  }
 }
 c.restore()
}

const crew=()=>loadPlate('cast')
export const crewReady=()=>Promise.all([crew().decode(),wardrobe().decode()])
const paper='#f8eddb',black='#161619',red='#ff3816',blue='#092fbd'
const clamp=x=>Math.min(1,Math.max(0,x))
const rad=a=>a*Math.PI/180

// Coordinates are in the two original prints. Each trouser leg includes
// its sock and shoe. Only the inner seam moves when the visitor steps.
const outfits=[
 {hip:511,centre:565,hem:'M355 490H790V572L653 579 540 568 453 554 408 543H355Z',
  crop:[22,503],axis:263,ground:753,scale:.645,
  seam:'M314 205L307 268 260 400 225 555 235 776',
  contacts:[[-74,-1,22],[85,-5,56]]},
 {hip:424,centre:1081,hem:'M880 365H1296V416L1175 422 1140 436 1124 377 1113 439 1062 419 1041 402 1014 435 975 500 934 485 880 460Z',
  crop:[522,1028],axis:765,ground:756,scale:.625,
  seam:'M780 186L775 317 760 438 758 776',
  contacts:[[-84,-4,50],[97,-5,56]]},
 {hip:493,centre:1613,hem:'M1425 455H1837V522L1746 536 1713 543 1661 554 1599 550 1501 526 1464 513H1425Z',
  crop:[1120,1440],axis:1273,ground:763,scale:.65,
  backHeel:true,seam:'M1284 180L1260 296 1250 405 1226 533 1221 652Q1230 684 1279 709L1326 734 1348 776',
  contacts:[[-25,-3,55],[46,-22,27]]}
]
function trousers(c,b,step,tap){
 const [left,right]=b.crop
 const top=b.ground-(718-b.hip+55)/b.scale
 const print=()=>c.drawImage(wardrobe(),left,top,right-left,775-top,left,top,right-left,775-top)
 c.save()
 c.translate(b.centre,718)
 c.scale(b.scale,b.scale)
 c.translate(-b.axis,-b.ground)
 if(!step&&!tap)print()
 else{
  // Pivot behind the coat when walking, or on Bird's toe on deck.
  const pivot=b.ground-(718-b.hip)/b.scale
  for(const side of [1,-1]){
   c.save()
   const x=tap?157:b.axis+side*57,y=tap?b.ground:pivot
   c.translate(x,y)
   c.rotate(tap?(side<0?tap:0):-step*side)
   c.translate(-x,-y)
   const edge=side>0?right:left
   // In the crossed pose the front boot hides part of the back heel.
   // Extend the heel behind it only while the legs swing apart.
   if(side>0&&b.backHeel){
    c.save()
    c.translate(1222,659);c.rotate(.41)
    c.beginPath();c.rect(-12,-38,92,72);c.clip()
    c.drawImage(wardrobe(),1125,790,316,208,-12,-103,177,117)
    c.restore()
   }
   if(side>0)c.translate(-2,0)
   c.clip(new Path2D(b.seam+'H'+edge+'V150Z'))
   if(side>0)c.translate(2,0)
   print()
   c.restore()
  }
 }
 c.restore()
}
function printVisitor(c,n,lean,step,pose=null){
 const a=cast[n],b=outfits[n],cx=b.centre
 c.save()
 c.translate(-cx,-718)
 trousers(c,b,step,pose?.tap)

 // The coat overlaps the hips. Its complete silhouette turns as a unit.
 c.translate(cx+(pose?.shift||0),b.hip+(pose?.dip||0));c.rotate(lean);c.translate(-cx,-b.hip)
 const upper=new Path2D(b.hem)
 upper.rect(a.x,-1,a.w,b.hip-15)
 if(!pose?.head)c.clip(upper)
 const print=()=>c.drawImage(crew(),a.x,0,a.w,606,a.x,0,a.w,606)
 if(!pose?.head)print()
 else{
  // Pivot at the collar and keep the neck tucked behind it.
  const [x,y]=n===0?[562,158]:[1624,181]
  c.save();c.clip(upper);c.beginPath();c.rect(a.x,y-3,a.w,606);c.clip();print();c.restore()
  c.translate(x,y);c.rotate(pose.head);c.translate(-x,-y)
  c.beginPath();c.rect(a.x,-1,a.w,y+6);c.clip();print()
 }
 c.restore()
}
export function drawPassenger(c,n,x,y,lean,step){
 c.save();c.translate(x,y);c.scale(.354,.354)
 printVisitor(c,n,rad(lean),step)
 c.restore()
}
export function runLanding(canvas,n,onEnd){
 const c=canvas.getContext('2d')
 const fill=(d,color)=>{c.fillStyle=color;c.fill(new Path2D(d))}
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const stroke=(d,color,width=2)=>{c.lineWidth=width;c.strokeStyle=color;c.stroke(new Path2D(d))}
 const disc=(x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()}
 function flag(x,y,size,f){
  rect(x-2,y,4,size,black)
  let flap=[0,-5,-9,-3,3,6,2][(breezy()?2*f:f)%7]*(breezy()?1.35:1)
  fill('M'+x+' '+y+'l-34 '+(4+flap)+' -42 '+(16-flap*1.35)+' 45 '+(3+flap)+' 31 '+(6-flap)+'Z',c.createPattern(stock(redInk),'repeat'))
 }
 let left=0,span=600,edge=600
 function horizon(f){
  rect(left-1,0,span+2,860,paper)
  // The top of the print sits below the menu on this shot.
  const radius=sky.phase==='night'?71:Math.min(211,span*.29)
  discPrint(c,left+span*(span>970?.68:.76),sky.phase==='dusk'?319:Math.max(193,radius+16),radius)
  mountains(c,edge+3,355,Math.min(span*1.1,1290))
  for(let i=0;i<3;i++){
   let bx=(span>970?260:100)+f*5+i*53,by=173+i*22-Math.round(18*Math.sin(f*.14+i)),tilt=[-7,-3,0,5,0,-3][(f+i)%6]
   fill('M'+bx+' '+by+'l-18 '+tilt+' 16 '+(tilt*-1+6)+' 22 '+(tilt-7)+' -21 '+(2-tilt)+'Z',black)
  }
  // The page's single sheet of blue ink continues beneath the controls.
  c.clearRect(left-1,354,span+2,510)
  seaMarks(c,f,left,354,span,395)
  for(let i=0;i<span/13;i++){
   let x=left+(i*117+span+100-(f*(1+i%3)*(breezy()?2:1))%span)%(span+100)-55,y=369+i*37%392
   c.globalAlpha=i%3?.55:.85
   fill('M'+x+' '+y+'l'+(15+i%5*12)+' -2 -5 3 -22 1Z',i%3?'#97b4ef':paper)
  }
  c.globalAlpha=1
 }
 const pier=loadPlate('jetty-print')
 function jetty(f){
  // The footfall stays at (481,598), on the top plank of the printed jetty.
  flag(574,span>900?274:310,span>900?332:296,f)
  const width=Math.max(740,edge-365)
  c.drawImage(pier,0,0,1024,218,376,562,width,188)
  if(sky.kind==='rain'){
   fill('M417 597L482 585 523 586 475 596Z M511 601L573 588 592 589 555 599Z','#fdf7e396')
   stroke('M469 587l11 -2 M522 594l15 -2 M424 595l12 -1',paper,2)
  }
  for(let i=0;i<4;i++){
   const x=376+width*(.054+.3*i)
   stroke('M'+(x-22)+' 743l59 -1m-47 8l26 -1',paper,2.1)
  }
 }
 // Register the deck at the passenger’s feet. The plate rolls as a single print.
 const vessel=loadPlate('ferry-print')
 function ferry(f,x,y,roll){
  const width=Math.min(1000,Math.max(690,span*.61)),height=width/3
  const deck=height*.74
  c.save();c.translate(x,y);c.rotate(rad(roll))
  c.drawImage(vessel,-width,-deck,width,height)
  for(let i=0;i<width/31;i++){
   const wx=-52-i*31-((f*8+i*3)%26),wy=height*.235+i%4*3
   fill('M'+wx+' '+wy+'l-20 -3 -44 5 31 1Z',i%3?paper:'#9abbf0')
  }
  c.restore()
 }
 // Twelve exposures per second. Hold poses instead of tweening the print.
 function expose(f){
  const pixelScale=canvas.height/860
  span=canvas.width/pixelScale
  left=-.52*(span-600);edge=left+span
  c.setTransform(pixelScale,0,0,pixelScale,-left*pixelScale,0)
  const approach=clamp(f/20), swell=[0,2,4,4,2,0,-3,-4,-3,-2][f%10]
  const from=26,to=36,t=clamp((f-from)/(to-from))
  const boatX=346-Math.round(430*(1-approach)**2)-Math.round(30*t)
  const boatY=583+swell+(f>=24&&f<=27?4:0)-(f===29?5:0)
  const roll=[-.45,-.2,0,.5,.75,.3,.2,0,-.4,-.6][f%10]
  horizon(f);jetty(f);ferry(f,boatX,boatY,roll)
  const step=Math.round(clamp((f-13)/7)*56)
  const anticipation=[0,3,8,13,17,13,6][f-20]||0
  const settle=[13,9,4,-2,0][f-to]||0
  const x=f<from?boatX-115+step:287+194*t
  const height=[102,88,113][n]
  const y=f<from?boatY-2:581+17*t-height*4*t*(1-t)
  const tilt=f<from?roll+anticipation*.65:f<to?10-17*t:settle*.85
  const legs=f>=from&&f<=to?Math.round(Math.sin(Math.PI*t)*[39,30,34][n]):0
  if(t>.5){
   c.save();c.translate(481,597);c.scale(1,.125);disc(0,0,Math.max(11,49*t),'#1513119e');c.restore()
  }
  drawPassenger(c,n,x,y,tilt*.62,legs?rad(legs)*.77:f>=13&&f<20?.31*Math.sin(f*1.4):0)
  if(f>=36&&f<=38)stroke('M433 575l-16 -13M518 577l14 -17M524 585l17 -4',black,4)
  c.fillStyle=black
  c.font=Math.min(span*.125,146)+'px Anton, Impact, sans-serif'
  if(f>38||span>970)c.fillText(f>38?'Landed.':'Land in sight.',left+span*.04,span>970?193:137,span*.4)
  c.fillStyle=paper;c.font='bold 22px Work, sans-serif'
  c.fillText(f<36?'Mind the gap.':['Could have flown.','Perfectly intentional.','Antlers accounted for.'][n],left+span*.045,812)
 }
 let timer,stopped=false,frame=0,paused=false,ready=false,nextFrame=0
 function resize(){
  const span=Math.max(600,860*canvas.clientWidth/Math.max(1,canvas.clientHeight))
  const scale=Math.min(2,3300/span)
  canvas.width=Math.round(span*scale);canvas.height=Math.round(860*scale)
  if(ready&&!stopped)expose(Math.max(0,frame-1))
 }
 const watch=new ResizeObserver(resize)
 watch.observe(canvas);resize()
 function advance(){
  if(stopped||document.hidden||!ready)return
  if(paused){if(frame===0)expose(0);return}
  if(frame>52){onEnd();return}
  const now=performance.now()
  expose(frame++)
  // Keep the 12 printed poses per second without accumulating painting time.
  nextFrame=Math.max(now,nextFrame)+1000/12
  timer=setTimeout(advance,Math.max(0,nextFrame-performance.now()))
 }
 function resume(){clearTimeout(timer);nextFrame=0;advance()}
 document.addEventListener('visibilitychange',resume)
 Promise.all([crewReady(),vessel.decode(),pier.decode()]).then(()=>{
  ready=true
  if(stopped)return
  if(paused)expose(Math.max(0,frame-1))
  else advance()
 },()=>{if(!stopped)onEnd()})
 return {
  pause(){paused=!paused;if(!paused&&frame>52)frame=0;resume();return paused},
  stop(){stopped=true;clearTimeout(timer);watch.disconnect();document.removeEventListener('visibilitychange',resume)}
 }
}

// Crop the working ferry at its waterline. The cabin, sloping deck and
// curved bow are three contiguous areas of the same photographic print.
function deckPrint(w,unit,scale,vessel,wide,centre){
 const sheet=document.createElement('canvas'),g=sheet.getContext('2d')
 // On desktop the deck is centred under the three guests at 58%.
 const tip=wide?centre+364*unit:w*.998
 const cabin=wide?tip-728*unit:Math.min(w*.29,unit*140)
 const top=-325*unit,depth=435*unit
 sheet.width=Math.ceil((w+16)*scale)
 sheet.height=Math.ceil(depth*scale)
 g.scale(scale,scale)
 g.translate(8,0)
 if(wide){
  // One uniform scale for the hull, cabin and railing. Trim the mast and
  // rigging at their mounts where they would otherwise run into the title.
  g.translate(tip-2166*unit,-215*unit)
  g.scale(unit,unit)
  g.clip(new Path2D('M0 215H730V350L770 353 775 304H820V357L886 366 913 357 950 365 1024 343 1080 308 1115 306 1139 300 1140 235H2166V650H0Z'))
  g.drawImage(vessel,0,0)
 }else{
  const left=1438-(cabin+8)/unit
  g.drawImage(vessel,left,215,1438-left,435,-8,0,cabin+9,depth)
  g.drawImage(vessel,1438,215,728,435,cabin,0,tip-cabin,depth)
 }
 // Register shoe soles against the deck line, measured in the source print.
 const profile=[[1390,549],[1520,548],[1700,545],[1870,540],[2000,533],[2158,513]]
 function ground(x){
  const at=Math.min(2158,Math.max(1390,1438+728*(x-cabin)/(tip-cabin)))
  const i=profile.findIndex(([u],i)=>i>0&&u>=at)
  const [a,y]=profile[i-1],[b,z]=profile[i]
  return (y+(at-a)*(z-y)/(b-a)-540)*unit
 }
 return {sheet,top,ground,tip,stern:tip-2166*unit}
}

export function runDeck(canvas,reduce){
 const c=canvas.getContext('2d'),root=canvas.parentElement,targets=[...root.querySelectorAll('.guest')]
 const scene=document.createElement('canvas'),s=scene.getContext('2d')
 const emphasis=[0,0,0]
 // A low-resolution ink silhouette is enough for the foreshortened shadows.
 const shade=document.createElement('canvas'),ink=shade.getContext('2d')
 shade.width=250;shade.height=376
 function castShadow(i,pose){
  ink.setTransform(.5,0,0,.5,125,370)
  ink.clearRect(-250,-740,500,752)
  printVisitor(ink,i,pose.lean,0,pose)
  ink.globalCompositeOperation='source-in'
  ink.fillStyle='#191421'
  ink.fillRect(-250,-740,500,752)
  ink.globalCompositeOperation='source-over'
  c.save()
  c.globalAlpha=.26
  c.transform(1,0,.29,-.055,0,-2)
  c.drawImage(shade,-250,-740,500,752)
  c.restore()
  for(const [x,y,r] of outfits[i].contacts){
   c.save();c.translate(x,y)
   c.scale(r,5)
   const soft=c.createRadialGradient(0,0,.1,0,0,1.12)
   soft.addColorStop(0,'#1c1521d9');soft.addColorStop(1,'#1c152100')
   c.fillStyle=soft
   c.fillRect(-1.15,-1.15,2.3,2.3)
   c.restore()
  }
 }
 let w,h,wide,scale,timer,f=0,stopped=false,focus=-1,ready=false
 const vessel=loadPlate('ferry-print')
 let base,stature,water,ship,centres,phase
 function size(){
  if(!ready||stopped||!root.clientWidth||!root.clientHeight)return
  const stacked=getComputedStyle(canvas).position==='relative'
  w=canvas.clientWidth;h=canvas.clientHeight
  wide=matchMedia('(min-width:820px) and (min-aspect-ratio:1/1)').matches
  // Bound the two full-size backing stores on Retina and ultrawide displays.
  scale=Math.min(2.5,Math.max(1.55,window.devicePixelRatio||1),Math.sqrt(4200000/(w*h)))
  canvas.width=scene.width=Math.round(w*scale)
  canvas.height=scene.height=Math.round(h*scale)
  s.scale(scale,scale)
  water=Math.round(h*(wide?.375:.409))
  s.fillStyle='#f8eddd';s.fillRect(0,0,w,h)
  const r=wide?Math.min(w*.214,h*.375):Math.min(w*.355,h*.159)
  phase=sky.phase
  const intro=root.querySelector('.bill p')
  const rise=stacked?water-r*.63:wide?h*.273:Math.max(water-r*.61,intro.offsetTop+intro.offsetHeight+r+9)
  discPrint(s,w*(wide?.818:.886),phase==='dusk'?Math.max(rise,water-r*.17):rise,phase==='night'?r*.5:r)
  mountains(s,w+1,water,wide?Math.min(w*.411,h*.72):w*.65)
  s.clearRect(0,water,w+1,h)
  // The cutouts share their centres with their clickable captions.
  const row=targets[0].parentElement
  centres=targets.map((b,i)=>stacked?w*(.225+i*.275):row.offsetLeft+b.offsetLeft+b.offsetWidth/2)
  // Keep the stripe clear of the captions when the ship rolls.
  const room=stacked?h-18:row.offsetTop+targets[0].querySelector('span').offsetTop-22
  const unit=wide
   ? Math.min(w*.765/728, (room-h*.324)/414)
   : Math.min(w/454,(room-h*.419)/401)
  base=room-110*unit
  stature=unit*220
  ship=deckPrint(w,unit,scale,vessel,wide,centres[1])
  paint()
 }
 function paint(){
  if(!w||stopped)return
  if(phase!==sky.phase)return size()
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(scene,0,0)
  c.setTransform(scale,0,0,scale,0,0)
  const gust=!reduce.matches&&breezy()?Math.sin(f*.19)*.013:0
  seaMarks(c,f,0,water,w,Math.max(1,base-water))
  c.fillStyle='#fff9ea99'
  for(let i=0;i<(stature<185?9:19);i++){
   const x=(wide?w*.38:0)+(((i*97-f*(1+i%3)*(breezy()?2.65:1.6))%(w*.99)+w*.99)%(w*.99))
   const y=water+(wide?19:50)+(i*37.67)%Math.max(4,base-water-53)
   c.fillRect(x,y,9+i*19%29,i%2?1:1.6)
  }
  c.save()
  const pitch=f*.135,bob=reduce.matches?0:Math.round(Math.sin(pitch)*stature*.009),roll=reduce.matches?0:.47*Math.sin(pitch*.56)
  c.translate(w*.65,base+bob);c.rotate(rad(roll));c.translate(-w*.65,0)
  const k=stature/720
  c.drawImage(ship.sheet,-8,ship.top,ship.sheet.width/scale,ship.sheet.height/scale)
  c.fillStyle=paper
  for(let j=0;j<w/28;j++){
   const x=j*29-(f*(j%3+1)*1.6)%27
   if(wide&&(x>ship.tip||x<ship.stern))continue
   const y=ship.top+ship.sheet.height/scale+(j*47)%6
   c.fill(new Path2D('M'+x+' '+y+'l'+(14+j%4*11)+' -1 -9 3 -32 0Z'))
  }
  // Separate held beats keep balance shifts independent from the ship's roll.
  const beat=(period,offset,duration)=>{
   if(reduce.matches)return 0
   const frame=(f+offset)%period
   return frame<duration?Math.sin(Math.PI*frame/duration)**2:0
  }
  const hover=i=>{
   const t=emphasis[i]
   return reduce.matches?0:t*t*(3-2*t)
  }
  const tap=beat(49,4,7)+beat(49,43,6)
  const sway=beat(91,40,52),look=beat(78,57,22)
  const poses=[
   {lean:.083+gust+.035*tap+.014*hover(0),head:.19*hover(0),tap:.045*tap,shift:7+3*tap,dip:-3*tap},
   {lean:-.06+gust*.76+.052*sway+.125*hover(1),shift:-10+17*sway+9*hover(1),dip:5*sway+11*hover(1)},
   {lean:.017+gust*.62-.052*look-.025*hover(2),head:-.16*hover(2),shift:10-7*look,dip:-3*look-6*hover(2)}
  ]
  // The deck rises towards the bow. Anchor each shadow at the same
  // height as its shoes, before applying the common pitch and roll.
  const onDeck=i=>{
   c.save();c.translate(centres[i],ship.ground(centres[i]));c.scale(k,k)
  }
  for(let i=0;i<3;i++){
   onDeck(i)
   castShadow(i,poses[i])
   c.restore()
  }
  for(let i=0;i<3;i++){
   const pose=poses[i]
   onDeck(i)
   printVisitor(c,i,pose.lean,0,pose)
   c.restore()
  }
  c.restore()
 }
 targets.forEach((b,i)=>{
  b.onpointerenter=b.onfocus=()=>{focus=i}
  b.onpointerleave=b.onblur=()=>{if(focus===i)focus=-1}
 })
 function loop(initial=false){
  clearTimeout(timer)
  if(!ready||stopped||document.hidden)return
  for(let i=0;i<3;i++)emphasis[i]=clamp(emphasis[i]+(i===focus?.34:-.25))
  if(initial!==true)paint()
  if(!reduce.matches){f++;timer=setTimeout(loop,100)}
 }
 const light=new MutationObserver(()=>{if(ready&&reduce.matches)size()})
 light.observe(document.documentElement,{attributes:true,attributeFilter:['data-phase','data-weather']})
 const observer=new ResizeObserver(size)
 observer.observe(canvas)
 document.addEventListener('visibilitychange',loop);reduce.addEventListener('change',loop)
 Promise.all([crewReady(),vessel.decode()]).then(()=>{if(!stopped){ready=true;size();loop(true)}})
 return {stop(){stopped=true;clearTimeout(timer);observer.disconnect();light.disconnect();document.removeEventListener('visibilitychange',loop);reduce.removeEventListener('change',loop)}}
}
