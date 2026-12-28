import {sky,startSky,precipitation} from './sky.js?v=14'
import {stock} from './paper.js?v=2'

const motion=matchMedia('(prefers-reduced-motion: reduce)')
let repaint=()=>{}
function report(){
 const root=document.documentElement
 if(root.dataset.phase!==sky.phase){
  root.dataset.phase=sky.phase
  // Only the sea changes ink at night. Keep printed passes and controls cobalt.
  root.style.setProperty('--ocean',sky.phase==='night'?'url('+stock('#102080').toDataURL()+')':'var(--sea-ink)')
 }
 root.dataset.weather=sky.kind
 document.querySelectorAll('[data-forecast]').forEach(label=>{
  const kind=sky.available||sky.forced?sky.kind:'unknown'
  label.querySelector('span').textContent=kind==='unknown'?'Weather unavailable':sky.label.split(' · ')[0]
  label.querySelector('svg').innerHTML=icons[kind]
 })
 repaint()
}
export function tide(){startSky(report)}
const cloud='<path d="M7 23a6 6 0 0 1-1-12 8.5 8.5 0 0 1 16-1 6.5 6.5 0 1 1 2 13Z"/>'
const icons={
 clear:'<circle cx="16" cy="16" r="7" fill="#ff4925" stroke="none"/><path d="M16 1v4m0 22v4M1 16h4m22 0h4M5 5l3 3m16 16 3 3M5 27l3-3M24 8l3-3"/>',
 cloudy:cloud,rain:cloud+'<path d="m9 26-2 4m9-4-2 4m9-4-2 4"/>',
 snow:'<path d="M16 1v30M3 9l26 14M3 23 29 9M12 5l4 4 4-4M12 27l4-4 4 4M4 14l5-2-1-6m16 20-1-6 5-2M4 18l5 2-1 6m16-20-1 6 5 2"/>',
 fog:'<path d="M3 9h20M8 16h21M3 23h21"/>',unknown:'<path d="M6 16h20"/>'
}
// Keep the source credit adjacent to the forecast without making it a destination.
export const bulletin=`<div class="weather" data-forecast>
 <svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"></svg>
 <span></span>
 <details><summary aria-label="About the weather">ⓘ</summary>
 <div>Island weather comes from <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</div>
 </details>
</div>`

export function weatherLayer(main){
 const map=main.querySelector('.ocean')
 const scene=map||main.querySelector('.viewfinder,.arrival-film')
 if(!scene){report();return ()=>{}}
 const veil=document.createElement('canvas'),c=veil.getContext('2d')
 veil.className='air';veil.setAttribute('aria-hidden','true')
 if(map)map.append(veil)
 else scene.after(veil)
 let timer
 function paint(){
  clearTimeout(timer)
  if(document.hidden)return
  const w=veil.width,h=veil.height
  c.clearRect(0,0,w,h)
  if(!['rain','snow'].includes(sky.kind))return
  c.globalAlpha=map?.54:.41
  precipitation(c,w,h,.075,motion.matches)
  if(!motion.matches)timer=setTimeout(paint,85)
 }
 function resize(){
  veil.width=scene.clientWidth;veil.height=scene.clientHeight
  paint()
 }
 const observer=new ResizeObserver(resize)
 observer.observe(scene)
 motion.addEventListener('change',paint)
 document.addEventListener('visibilitychange',paint)
 repaint=paint
 resize();report()
 return ()=>{
  repaint=()=>{}
  clearTimeout(timer);observer.disconnect()
  motion.removeEventListener('change',paint)
  document.removeEventListener('visibilitychange',paint)
  veil.remove()
 }
}
