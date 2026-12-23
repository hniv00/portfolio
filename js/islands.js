import {loadPlate} from './print.js?v=13'
// High-resolution plate coordinates. Each crop is drawn at source resolution.
const plates={
 museum:[22,0,1498,425],studio:[58,438,687,286],talks:[786,435,688,289],
 post:[50,744,635,271],info:[762,735,755,281]
}
export const placesImage=()=>loadPlate('places')
export function buildingsIn(root){
 if(!root.querySelector('[data-building]'))return
 const paint=()=>{
  root.querySelectorAll('[data-building]').forEach(el=>{
   const r=plates[el.dataset.building]
   el.width=r[2];el.height=r[3]
   el.getContext('2d').drawImage(placesImage(),...r,0,0,r[2],r[3])
  })
 }
 const img=placesImage()
 return img.decode().then(()=>{
  if(root.isConnected)paint()
 }).catch(()=>{
  if(img.complete&&img.naturalWidth&&root.isConnected)paint()
 })
}
// Lanterns follow the original plate coordinates through zoom and pan.
const panes={
 museum:'M607 343L625 341V394H607Z M629 340L646 339V394H629Z M652 338L668 337V393H652Z M699 309L719 307V392H699Z M722 306L744 304V392H722Z',
 studio:'M242 626L298 611V705L242 707Z M304 609L358 594V703L304 705Z M425 639L438 637V700H425Z M465 632L480 630V698H465Z',
 post:'M462 913L482 917V988H462Z M254 899L271 895V912L254 916Z M275 894L291 891V907L275 911Z',
 info:'M1149 943L1166 942V964L1149 966Z M1170 942H1189V965H1170Z M1214 943H1239V965H1214Z'
}
const ground={
 studio:[-153,2,305,127],talks:[-162,4,326,137],museum:[636,481,544,155],
 post:[-149,1,295,126],info:[-158,4,316,118]
}
function torn(poly){
 let seed=737
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296-.5}
 let d='M'+poly[0].join(' ')
 function cut(a,b){
  const [x,y]=a,dx=b[0]-x,dy=b[1]-y,len=Math.hypot(dx,dy)
  if(len<2.6){d+='L'+b.map(v=>v.toFixed(1)).join(' ');return}
  const jitter=rand()*Math.min(.4,12/len)
  const m=[x+dx/2+dy*jitter,y+dy/2-dx*jitter]
  cut(a,m);cut(m,b)
 }
 poly.forEach((v,i)=>cut(v,poly[(i+1)%poly.length]))
 return d+'Z'
}
const routes=[
 'M628 32 C685 168 793 84 736 304 M1186 133 C1251 220 1076 187 1122 360 M864 738 C775 881 618 749 610 952 M913 740 C960 886 1235 790 1184 1012',
 'M318 241 C516 190 424 448 617 436 M1517 266 C1330 241 1409 485 1211 471 M357 838 C571 714 735 897 864 738 M901 743 C1075 891 1233 705 1491 858',
 'M318 327 C516 276 424 448 617 436 M1517 352 C1330 327 1409 485 1211 471 M357 752 C571 667 735 897 864 738 M901 743 C1075 891 1233 670 1491 772'
]
function harbour(){
 return '<image href="'+document.getElementById('jetty-print').dataset.src+'" x="842" y="741" width="82" height="22" preserveAspectRatio="none"/>'
}
export function geography(coasts,offsets,bounds,wide,panorama){
 const [x,y,w,h]=bounds
 const islets=wide?[[907,110,1.3],[432,580,.68],[1363,634,.93],[1133,947,.84],[572,138,.79]]:[[460,164,1.05],[1324,777,.72],[932,1250,.91],[468,811,.86],[960,-126,.8]]
 let land=coasts.map(p=>'<path d="'+torn(p)+'"/>').join('')
 for(const [a,b,size] of islets){
  land+='<path d="'+torn([[0,0],[22,-7],[43,-17],[71,-10],[60,-2],[42,4],[33,2],[8,11]].map(([u,v])=>[a+u*size,b+v*size]))+'"/>'
 }
 const buildings=Object.entries(ground).map(([id,[a,b,d,e]],i)=>{
  const left=a-x+offsets[i][0],top=b-e-y+offsets[i][1]
  const style='left:'+left+'px;top:'+top+'px;width:'+d+'px;height:'+e+'px'
  const lamps=panes[id]?'<svg aria-hidden="true" class="window-light" style="'+style+'" viewBox="'+plates[id].join(' ')+'"><path d="'+panes[id]+'"/></svg>':''
  return '<canvas class="local-photo" data-building="'+id+'" style="'+style+'"></canvas>'+lamps
 })
 return '<svg class="sea" aria-hidden="true" viewBox="'+bounds.join(' ')+'"><g class="sea-rain" fill="none" stroke="#fff7df" stroke-width="1.7">'+
  Array.from({length:110},(_,i)=>'<ellipse cx="'+(x+(i*311)%w)+'" cy="'+(y+(i*1297)%h)+'" rx="14" ry="3.7" style="animation-delay:-'+((i*37)%140)/100+'s"/>').join('')+
  '</g><g class="sea-fog" fill="#fff3db">'+Array.from({length:20},(_,i)=>'<path transform="translate('+(x+((i*421)%w)-94)+' '+(y+((i*277)%h))+') scale('+(1+i%3*.55)+')" d="M0 4L32 1 36 -2 73 -4 96 -9 114 -7 129 -1 174 1 192 3 127 4 120 6 62 5 41 7Z"/>').join('')+
  '</g><path stroke="#fff2dc" stroke-width="3.7" fill="none" stroke-dasharray="14 10" d="'+routes[panorama?2:+wide]+'"/><g fill="#f8eddd">'+land+'</g>'+harbour()+'<g transform="translate(1147 510) skewY(-4)" fill="#291e19"><path d="M4 3H92L90 10H6ZM5 13H90L89 20H6ZM0 25H95V33H0ZM8 29H15L12 48H5ZM79 30H86L90 48H83Z"/><path stroke="#271e16" stroke-width="4" d="M11 3L13 28M83 3L81 28"/></g></svg>'+buildings.join('')
}
