// The art director's contact sheet. Use the actual trim of each photograph.
const trims={
 bikes:[10,45,300,259],'yellow-pumpkin':[322,31,293,276],
 'ogi-cat':[340,321,226,311],vending:[993,325,213,303],
 lighthouse:[31,631,267,322],torii:[312,666,308,276],tea:[939,661,310,282],
 bike:[7,994,306,222],boat:[315,1041,314,151],boot:[641,1003,297,207],can:[1020,974,170,260],
 telescope:[0,0,187,310]
}
export function loadPlate(id){
 const img=document.getElementById(id)
 if(!img.hasAttribute('src')){
  const source=img.closest('picture')?.querySelector('source[data-srcset]')
  if(source)source.srcset=source.dataset.srcset
  img.src=img.dataset.src
 }
 return img
}
export const objects=()=>loadPlate('objects')
// The telescope came later, on a sheet of its own.
const sheet=id=>id==='telescope'?loadPlate('telescope'):objects()
export function drawObject(c,id,x,y,w,h){
 const frame=trims[id]
 c.drawImage(sheet(id),...frame,x,y,w,h||w*frame[3]/frame[2])
}
export function printIcons(root){
 const render=()=>{
  for(const el of root.querySelectorAll('[data-art]')){
   const id=el.dataset.art,img=sheet(id)
   if(!img.complete||!img.naturalWidth)continue
   el.width=trims[id][2];el.height=trims[id][3]
   drawObject(el.getContext('2d'),id,0,0,el.width)
  }
 }
 if(!root.querySelector('[data-art]'))return
 return Promise.allSettled([objects(),loadPlate('telescope')].map(img=>img.decode())).then(()=>{
  if(root.isConnected)render()
 })
}
