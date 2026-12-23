// Seven single-ink blocks. White deposits ink, black cuts through to the paper.
const solid=(d,c='white')=>`<path fill="${c}" d="${d}"/>`
const carve=d=>solid(d,'black')
const line=(d,w=2,c='white')=>`<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`
const cut=(d,w)=>line(d,w,'black')
const dot=(x,y,r,c='white')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const circle=dot(50,50,47)+dot(50,50,43,'black')
const square=`<rect x="6" y="6" width="88" height="88" rx="8" fill="none" stroke="white" stroke-width="4"/>`
const gulls=line('M17 31q4 -1 7 3q2 -5 7 -6M26 23q3 0 5 2q2 -4 5 -4',2.4)
const rays=Array.from({length:11},(_,i)=>`<g transform="rotate(${i*18-90} 50 53)">${line('M50 14v'+(i%2?7:11),2.6)}</g>`).join('')
const motif={
 // Dotted pumpkin on its pier
 dots:circle+rays+solid('M46 35L42 25L47 20L53 24L52 35C85 20 99 72 62 75Q50 79 37 75C2 71 15 22 46 35Z')
  +cut('M47 35Q33 49 43 75M53 35Q67 49 57 75M39 34Q18 49 31 73M61 34Q82 49 69 73',1.8)
  +[[50,41,2.4],[50,50,3.8],[50,61,4.2],[50,71,2.8],[36,43,2.2],[33,52,2.9],[33,62,3],[36,70,2],[64,43,2.2],[67,52,2.9],[67,62,3],[64,70,2],[24,44,1.8],[21,52,2.4],[22,61,2.1],[76,44,1.8],[79,52,2.4],[78,61,2.1]].map(a=>dot(...a,'black')).join('')
  +line('M22 78H78M33 83H67',2.6),
 // The harbour cat with its tail curled around the sun
 cat:square+dot(69,29,15)+gulls
  +solid('M21 39L33 47Q39 45 45 47L56 39L54 57Q55 64 50 66Q62 71 60 86H21Q20 78 26 69Q18 63 21 54Z')
  +cut('M27 58q3 -4 7 0M41 58q3 -4 7 0M37 62h2M27 75l3 4m7 -4 3 4m7 -4 3 4',2.5)
  +line('M15 61l10 1M15 67l10 -2M51 62l10 -1M51 65l10 2M54 82Q78 85 81 64T72 51Q66 54 70 60',2.3)
  +line('M54 82Q78 85 81 64T72 51Q66 54 70 60',8)
  +cut('M74 76l6 5M79 69l6 3M81 61h5',2.7),
 // Vending machine, three rows of bottles and a coin slot
 can:line('M25 5H75L91 21V79L75 95H25L9 79V21Z',4)
  +solid('M24 13H76V84H71V88H63V84H37V88H29V84H24Z')
  +carve('M29 18H71V56H29ZM31 69H58V78H31ZM62 61H71V65H62Z')
  +line('M30 37H70M33 62h12',2.3)+dot(67,74,3,'black')
  +Array.from({length:10},(_,i)=>{const x=32+i%5*8,y=i<5?22:41
   return solid(`M${x} ${y+12}v-8l1.2 -1v-3h3v3l1.2 1v8Z`)+cut(`M${x} ${y+7}h5`,1.4)
  }).join('')+line('M16 27v45M84 27v45',2.3),
 // Light beams and breaking waves
 lighthouse:circle+gulls+dot(74,30,7)
  +solid('M50 10L52 18L63 25H37L48 18ZM39 27H61V39H66V44H60L66 74H34L40 44H34V39H39Z')
  +carve('M44 29H56V39H44ZM42 46H58L59 52H41ZM40 59H60L61 65H39ZM47 74v-4a3 3 0 0 1 6 0v4Z')
  +solid('M11 42L36 33V37L11 51ZM64 35L89 46V54L64 39Z')
  +line('M14 64l9 -5 10 5M68 64l10 -6 8 6M16 70l8 -4 7 4M69 70l9 -5 6 5',2.8)
  +[75,81,87].map((y,i)=>line(`M${20+i*7} ${y}q5 -4 10 0t10 0t10 0t10 0${i===0?'t10 0t10 0':i===1?'t7 0':''}`,2.8)).join(''),
 // A coin-operated viewer aimed at a distant island
 telescope:circle+dot(37,23,9)
  +solid('M12 63L20 58L24 59L34 54L39 66H12ZM57 62L69 49L75 52L80 50L87 58V64H57Z')
  +line('M17 70h15M64 69h19M69 75h7M24 76h11',2.3)
  +`<g transform="rotate(-24 48 43)">${solid('M16 37H22V49H16ZM24 35L55 29V56L24 51ZM58 26H70V59H58Z')+cut('M30 40L49 36M62 31V45',2.6)}</g>`
  +dot(47,54,10)+dot(47,54,3.8,'black')+solid('M43 61H51V80H58L61 86H33L36 80H43Z'),
 // Torii at low tide
 gate:square+dot(50,56,16)
  +carve('M31 38H69V47H31ZM30 65H70V73H30Z')
  +solid('M12 19Q50 27 88 19L84 27Q50 35 16 27ZM25 29H33L30 71H21ZM67 29H75L79 71H70ZM46 30H54V41H46ZM15 38H85V44H15Z')
  +line('M15 72h70M22 78H48M55 78H77M30 84h33M14 62l6 -5M80 57l6 5',3)
  +cut('M25 32h8M67 32h8M23 63h8M69 63h8',1.7),
 // Tea bowl, matcha whisk and new leaves
 cup:circle+solid('M16 48H84Q81 71 60 75V81H40V75Q19 70 16 48ZM46 44Q17 44 20 22Q43 21 46 44ZM46 25Q48 12 61 12Q61 24 46 25Z')
  +cut('M26 27Q36 33 41 41M23 55H77M29 65q5 -8 10 0t10 0t10 0t10 0',2.6)
  +line('M54 45L70 20M58 45L73 23M63 45L76 26M68 45L79 29M61 28L76 37',2.6)
}

// Small dry patches in the rubber repeat across the print, never across its label.
let serial=0
function tooth(seed){
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let d=''
 for(let i=0;i<115;i++){
  const r=(.18+random()**3*.76).toFixed(2)
  d+=`M${(random()*34).toFixed(1)} ${(random()*34).toFixed(1)}l${r} -${r} ${r} ${r} -${r} ${r}Z`
 }
 return d
}
const specks=tooth(19)
export function stampSVG(q,date,{tilt,ink,o}){
 const id='block-'+(++serial)
 const wear=date?`<pattern id="${id}-dry" width="34" height="34" patternUnits="userSpaceOnUse">
  <path d="${specks}" fill="black" opacity=".8"/></pattern>`:''
 return `<svg class="stamp-ink" viewBox="0 0 100 100" style="--tilt:${tilt}deg;--ink:${ink};--o:${o}" aria-hidden="true">
  <defs>${wear}<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
   ${motif[q.motif]}
   ${date?`<path fill="url(#${id}-dry)" d="M0 0H100V100H0Z"/>`:''}
  </mask></defs>
  <path fill="currentColor" mask="url(#${id})" d="M0 0H100V100H0Z"/>
 </svg>`
}
