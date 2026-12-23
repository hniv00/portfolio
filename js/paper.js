// Ink is printed only inside the cutouts. The surrounding paper stays clean.
function random(seed){
 return ()=>{seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
}
const tiles=new Map()
export function stock(color){
 if(tiles.has(color))return tiles.get(color)
 const tile=document.createElement('canvas'),c=tile.getContext('2d')
 tile.width=tile.height=192
 const rand=random(15)
 c.fillStyle=color;c.fillRect(0,0,192,192)
 for(let i=0;i<17500;i++){
  c.fillStyle=i%3?'#13101a':'#ffe6c9';c.globalAlpha=rand()**3*.25
  c.fillRect(rand()*192,rand()*192,rand()*2.2,rand()*1.7)
 }
 tiles.set(color,tile)
 return tile
}
export const blueInk='#062ac5',redInk='#ff401b'
export function torn(poly){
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
export function paper(){
 for(const [name,color] of [['sea-ink',blueInk],['vermilion',redInk],['stone','#ddd2c0']]){
  const url='url('+stock(color).toDataURL()+')'
  document.documentElement.style.setProperty('--'+name,url)
  if(name==='sea-ink')document.documentElement.style.setProperty('--ocean',url)
 }
}

// Three torn ridges, shaded ravines and tiny lights at the ferry terminal.
// Generate at print resolution once. The same headland appears from the pier.
let ridge
export function mountains(c,right,base,width){
 if(!ridge){
  ridge=document.createElement('canvas')
  ridge.width=2000;ridge.height=400
  const g=ridge.getContext('2d'),rand=random(358)
  function layer(points,color,flank){
   const outline=new Path2D()
   outline.moveTo(0,400)
   const profile=[]
   for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i]
    for(let k=x;k<u;k++){
     const noise=Math.sin(k*.043)*4+Math.sin(k*.19)*3+Math.sin(k*.014)*6+rand()*12
     profile[k]=y+(v-y)*(k-x)/(u-x)+noise
     outline.lineTo(k,profile[k])
    }
   }
   outline.lineTo(2000,400);outline.closePath()
   g.save();g.clip(outline);g.fillStyle=g.createPattern(stock(color),'repeat');g.fillRect(0,0,2000,400)
   for(let i=0;i<210;i++){
    const x=Math.floor(rand()*2000),y=profile[x]-5
    g.fillStyle=flank;g.globalAlpha=rand()*.41
    g.beginPath();g.moveTo(x,y)
    g.lineTo(x-70-rand()*260,410);g.lineTo(x-130,410);g.lineTo(x-45,y+121);g.fill()
   }
   g.restore()
  }
  layer([[0,410],[216,314],[353,334],[663,192],[818,231],[1550,77],[2000,309]],'#888986','#c7bca9')
  layer([[0,414],[434,336],[772,213],[898,222],[1130,110],[1264,45],[1363,62],[1470,129],[1521,134],[1682,210],[1858,232],[2000,337]],'#30313c','#69656a')
  layer([[0,410],[433,378],[538,334],[680,345],[1118,266],[1311,190],[1438,232],[1541,305],[1717,344],[1932,340],[2000,372]],'#1b1b25','#575563')
  g.fillStyle='#f8eddc'
  for(let i=0;i<165;i++){
   const x=340+rand()*1610,y=398-rand()**2*(10+24*Math.sin(x/135)**4)
   g.fillRect(x,y,3+rand()*15,11)
  }
  g.fillRect(1440,321,11,65);g.fillRect(1434,319,23,9)
  g.fillStyle=redInk;g.fillRect(1438,304,16,16)
 }
 c.drawImage(ridge,right-width,base-width/5,width,width/5+1)
}
export function horn(g){
 g.save();g.translate(44,493);g.rotate(-.08)
 g.fillStyle='#24232a'
 g.fillRect(0,4,43,26);g.fillRect(8,28,8,17)
 g.fill(new Path2D('M30 7L104 -15V51L30 27Z'))
 g.fillStyle='#dfd7ca';g.fill(new Path2D('M29 9L104 -14V9L29 15Z'))
 g.beginPath();g.ellipse(104,18,14,32,0,0,7);g.fillStyle='#15141b';g.fill()
 g.strokeStyle='#eee3ce';g.lineWidth=3;g.stroke()
 g.restore()
}
export function beacon(g){
 g.fillStyle='#23212a';g.fillRect(-6,400,65,11)
 g.fillRect(2,357,49,45)
 g.fillStyle='#ede1c9';g.fillRect(5,362,43,23)
 g.fillStyle=redInk;g.fill(new Path2D('M-3 359L20 340H33L55 359Z'))
 for(let x=6;x<52;x+=14)g.fillRect(x,360,3,33)
 g.fillRect(23,334,5,11)
}
