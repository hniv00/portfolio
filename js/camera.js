// Camera coordinates are in the same paper units as the scenery.
export function camera(ocean,chart,bounds,wide,state,initial,reduce){
 const [x,y,w,h]=bounds
 const plus=ocean.querySelector('.plus'),minus=ocean.querySelector('.minus')
 let cx=initial[0],cy=initial[1]-182,z=1,levels=[],width,height
 const controls=ocean.querySelector('.lenses')
 const overview=ocean.querySelector('.overview-control')
 const key=wide?'wideScale':'phoneScale'
 let level=state[key]??0
 const clamp=(v,l,r)=>Math.max(l,Math.min(v,r))
 function project(){
  const vx=width/z,vy=height/z
  cx=vx>=w?x+w/2:clamp(cx,x+vx/2,x+w-vx/2)
  cy=vy>=h?y+h/2:clamp(cy,y+vy/2,y+h-vy/2)
  chart.style.transform='translate3d('+(width/2-(cx-x)*z)+'px,'+(height/2-(cy-y)*z)+'px,0) scale('+z+')'
  overview.hidden=level===0
  chart.classList.toggle('overview',z<.5)
  chart.style.setProperty('--reading',Math.max(1,Math.min(1.46,.65/z)))
  chart.style.setProperty('--avatar',Math.max(128,Math.min(159,96/z))+'px')
  plus.disabled=level===levels.length-1
  minus.disabled=level===0
  chart.style.setProperty('--hit',Math.max(28,42/z)+'px')
  chart.dispatchEvent(new Event('project'))
 }
 let zoomFrame
 function measure(){
  cancelAnimationFrame(zoomFrame)
  width=ocean.clientWidth
  // Use the visible water above the controls for both projection and picking.
  height=Math.max(1,controls.offsetTop-8)
  const fit=Math.min(width/w,height/h)
  // Start with the archipelago. Two steps in, the visitor can inspect a single island.
  const close=Math.max(fit*1.55,.59,Math.min(width/580,height/890,1.22))
  levels=wide?[fit,fit*1.32,fit*1.72,fit*2.12,fit*2.65]:[fit,(fit+close)/2,close,close*1.35,close*1.78]
  z=levels[level];project()
 }
 function centre(p){
  cancelAnimationFrame(zoomFrame)
  z=levels[level];cx=p[0];cy=p[1]-Math.min(105,height/z*.15);project()
 }
 // A passport lookup is temporary. Keep the preferred zoom for the next visit.
 function locate(p){
  level=Math.max(level,wide?1:2)
  z=levels[level]
  centre(p)
 }
 function track(p){
  const dx=width/z*.34,dy=height/z*.32
  if(width/z>=w&&height/z>=h)return
  cx=clamp(cx,p[0]-dx,p[0]+dx);cy=clamp(cy,p[1]-dy,p[1]+dy-60)
  project()
 }
 function zoom(step,point){
  cancelAnimationFrame(zoomFrame)
  level=clamp(level+step,0,levels.length-1)
  state[key]=level
  const from=z,to=levels[level],start=performance.now()
  // Interpolate the actual scale so taps halfway through still hit the paper.
  function focus(now){
   const old=z
   const t=reduce.matches?1:clamp((now-start)/265,0,1)
   z=t===1?to:from+(to-from)*(1-(1-t)**3)
   if(point){cx+=(point[0]-cx)*(1-old/z);cy+=(point[1]-cy)*(1-old/z)}
   project()
   if(t<1)zoomFrame=requestAnimationFrame(focus)
  }
  focus(start)
 }
 function pan(dx,dy){cx+=dx/z;cy+=dy/z;project()}
 function point(e){
  const r=ocean.getBoundingClientRect()
  return [cx+(e.clientX-r.left-width/2)/z,cy+(e.clientY-r.top-height/2)/z]
 }
 const observer=new ResizeObserver(measure)
 measure();observer.observe(ocean)
 overview.onclick=()=>zoom(-level)
 plus.onclick=()=>zoom(1);minus.onclick=()=>zoom(-1)
 let lastWheel=0
 ocean.onwheel=e=>{
  e.preventDefault()
  if(e.ctrlKey||e.metaKey){
   if(Date.now()-lastWheel>155){zoom(Math.sign(-e.deltaY),point(e));lastWheel=Date.now()}
  }else pan(e.deltaX,e.deltaY)
 }
 return {point,pan,zoom,centre,locate,track,stop(){cancelAnimationFrame(zoomFrame);observer.disconnect()}}
}
