import {torn} from './paper.js?v=2'
// The festival guide tells the stories. Veronika signs the farewell herself.
const questions = [
  {
    question: 'Does curiosity fade with age?',
    answer: [
      'Veronika is convinced that it has more to do with comfort than age.',
      'Think about your first week at a new job. You question everything. One year later, you might be the one saying, “Oh, we’ve always done it that way.”',
      'Once things work well enough, people stop asking questions and stop challenging themselves. She tries hard not to let that happen to her.'
    ]
  },
  {
    question: 'So, what do you do when things get comfortable?',
    answer: [
      "Veronika signs up for something she’s never done before. That’s how she ended up giving a talk at Design Matters Tokyo.",
      "Probably worth mentioning that she gets stage fright."
    ]
  },
  {
    question: 'Which part of a project would you hate to miss?',
    answer: [
      'For Veronika, it’s that very first conversation. The one where people sit down to discuss a problem and realise it’s going to be a long one.',
      'A close second? The moment someone actually uses what she built.'
    ]
  },
  {
    question: 'What does good design mean to you?',
    answer: [
      'Veronika shares architect Louis Sullivan’s belief that form follows function.',
      'Her favourite kind of design is the almost invisible one. When things feel so natural and intuitive that you barely give them a second thought.',
      'As a designer, though, you know just how much thought and effort went into making something feel that effortless. That’s what she appreciates most.'
    ]
  },
  {
    question: 'A client says, “We need an app.” What’s your first question?',
    answer: [
      'Veronika’s would probably be, “What made you think you needed one?”',
      'She’d want to understand what the client is trying to achieve and how the people who would use the app are getting things done today.',
      'Sometimes, by the end of those conversations, nobody’s quite so sure they need an app anymore.'
    ]
  },
  {
    question: 'You have a prototype and an hour to spare. What do you do?',
    answer: [
      'Veronika would probably be wandering around the office looking for unsuspecting colleagues to test it on.',
      'One of her favourite things to observe is how people find their way around a poorly designed experience.',
      'Humans are incredibly inventive. Sometimes more than a designer should ever ask them to be.'
    ]
  },
  {
    question: 'Have you ever left a workshop with an idea you never got to share?',
    answer: [
      'Maybe you were still thinking it through. Maybe you were waiting for someone to take a breath.',
      'Veronika knows how hard it can be to get a word in when a few loud people do most of the talking. It’s one of the things she pays particular attention to when facilitating workshops.',
      'One way she approaches this is by asking everyone to brainstorm in silence first. Then they go around the table, sharing their ideas until every single one has been heard.'
    ]
  },
  {
    question: 'When was the last time you gave someone feedback?',
    answer: [
      'Veronika has noticed that in Czechia, we tend to save praise for the big things. She makes a conscious effort to acknowledge the little ones, too.',
      'She’s found that bringing up the more difficult things becomes a little easier when feedback is part of everyday conversations.',
      'She loves receiving feedback, too. It helps her grow, especially when it comes early enough for her to act on it.'
    ]
  },
  {
    question: 'What would you build if you could build almost anything?',
    answer: [
      'Apparently, Veronika would build an archipelago.',
      'She uses AI daily, from research and prototyping to testing and writing code. What excites her most is how much shorter the distance between having an idea and actually bringing it to life has become.',
      'But if almost anyone can build almost anything, how do we decide what’s worth building in the first place?'
    ]
  },
  {
    question: 'How do you know when you’re done?',
    answer: [
      'Veronika usually knows when a design is ready to ship. The harder part is resisting the urge to try just one more thing. Do you see yourself in it too?'
    ]
  },
  {
    question: 'Did you ever love a subject just because of your teacher?',
    answer: [
      'Veronika did. Some of her favourite teachers could get her genuinely excited about things she’d never given much thought to before.',
      'Much of what she knows about design came from people who were generous enough to share their knowledge and enthusiasm.',
      'Whenever she teaches or gives a talk, she hopes someone in the room goes home thinking, “I’d love to try that.”'
    ],
    link: ['talks', 'Talks and workshops']
  }
]

const number = n => String(n+1).padStart(2,'0')
function card(index){
  const {question,answer,link}=questions[index]
  return `<div class="bench-card">
    <h2>${question}</h2>
    ${answer.map(p=>`<p>${p}</p>`).join('')}
    ${link?`<button class="back" data-go="${link[0]}">${link[1]} ↗</button>`:''}
  </div>`
}

export function benchConversation(){
  const edge=torn([[-12,19],[380,9],[920,21],[1270,14],[1610,10],[1610,192],[1210,184],[730,199],[280,186],[-12,196]])
  return `<svg class="sea-edge" aria-hidden="true" width="0" height="0"><defs>
    <clipPath id="sea-edge" clipPathUnits="objectBoundingBox"><path transform="scale(.000625 .004762)" d="${edge}"/></clipPath>
  </defs></svg>
  <div class="bench-view">
    <div class="tea-scene">
      <img class="bench-sky" src="assets/collage/bench.webp" width="1024" height="1200" alt="">
      <div class="bench-copy">
        <h1>Philosophical Bench</h1>
        <p>Have a seat. Veronika brought a thermos of tea to share.</p>
      </div>
      <img class="bench-ferry" src="${document.getElementById('ferry-print').currentSrc||document.getElementById('ferry-print').dataset.src}" alt="">
      <canvas width="1590" height="1230" aria-hidden="true"></canvas>
      <button type="button" disabled><span>Pour some tea</span></button>
    </div>
    <img class="bench-print" hidden alt="" src="assets/collage/tea.webp">
  </div>
  <div class="bench-reading">
    <section class="bench-deck" aria-label="Questions about Veronika’s design approach">
      <div class="card-tools">
        <button class="leaf" aria-label="Previous question" data-step="-1">←</button>
        <span class="place-in-deck">01 / ${number(questions.length-1)}</span>
        <button class="leaf" aria-label="Next question" data-step="1">→</button>
      </div>
      <div class="bench-stack" aria-live="polite" aria-atomic="true">${card(0)}</div>
    </section>
  </div>`
}

// Keep the map usable. The browser dismisses the note on Escape or an outside tap.
export function leaveBench(main){
  const note=document.createElement('aside')
  note.className='bench-note'
  note.setAttribute('popover','auto')
  note.setAttribute('aria-labelledby','farewell')
  note.innerHTML=`<button aria-label="Close note">×</button>
    <h2 id="farewell">Thanks for sitting here for a while.</h2>
    <p>Next time you’re on a boat (or a bus, tram, whatever), look at the people around you. Where are they going? What kind of day have they had? What little details are you noticing?</p>
    <p>Stay curious. Comfort wears it out easily.</p>
    <footer>— Veronika</footer>`
  main.append(note)
  const close=note.querySelector('button')
  close.onclick=()=>{note.remove();main.focus({preventScroll:true})}
  if(note.showPopover){
    note.addEventListener('toggle',event=>{
      if(event.newState==='closed')note.remove()
    })
    note.showPopover()
  }else{
    note.onkeydown=e=>{if(e.key==='Escape')close.click()}
    note.onfocusout=()=>note.remove()
  }
  close.focus({preventScroll:true})
}

export function bindBench(root,reduce){
  const deck=root.querySelector('.bench-deck')
  const stack=deck.querySelector('.bench-stack')
  let current=0, start, resize
  const memory='vh-bench-question'
  function select(index,dir=1){
    current=(index+questions.length)%questions.length
    try{localStorage.setItem(memory,String(current))}catch{}
    deck.querySelector('.place-in-deck').textContent=number(current)+' / '+number(questions.length-1)
    const old=stack.firstElementChild
    const height=stack.offsetHeight
    resize?.cancel()
    stack.innerHTML=card(current)
    root.querySelector('.bench-ferry').style.left=(14+current*36.4/(questions.length-1))+'%'
    if(!dir)return
    if(!reduce.matches){
      // Deal the top card off the pile, keeping the next card legible underneath.
      const next=stack.firstElementChild
      // At the bottom of a phone screen the browser would otherwise jump
      // straight to the new scroll limit while the old card is still in hand.
      const shorter=next.offsetHeight<height
      if(shorter)resize=stack.animate([{minHeight:height+'px'},{minHeight:next.offsetHeight+'px'}],
        {duration:320,delay:170,fill:'backwards',easing:'ease-in-out'})
      old.inert=true
      old.classList.add('dealt')
      old.setAttribute('aria-hidden','true')
      stack.append(old)
      // Thumb the corner out first. The card underneath moves much less.
      const release=old.animate([
        {transform:old.style.transform||'none',opacity:1,easing:'ease-in'},
        {transform:`translate(${-dir*20}%, -4%) rotate(${-dir*6}deg)`,opacity:1,offset:.46},
        {transform:`translate(${-dir*76}%, 2%) rotate(${-dir*15}deg)`,opacity:0}
      ],{duration:340,fill:'forwards'})
      release.onfinish=()=>old.remove()
      next.animate([
        {transform:'rotate(1.7deg) translateY(3px)'},
        {transform:`translate(${dir*2.7}%, -1%) rotate(${dir*2.8}deg)`,offset:.45},
        {transform:'rotate(-.45deg) translateY(-2px)',offset:.8},
        {transform:'none'}
      ],{duration:465,easing:'ease-in-out'})
    }
    const bar=document.querySelector('#bar').getBoundingClientRect()
    const bounds=deck.getBoundingClientRect()
    if(bounds.top<bar.bottom || (bounds.bottom>innerHeight+1 && bounds.top>bar.bottom+12)){
      deck.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})
    }
  }
  try{
    const saved=Number(localStorage.getItem(memory))
    if(Number.isInteger(saved)&&saved>0&&saved<questions.length)select(saved,0)
  }catch{}
  deck.querySelectorAll('[data-step]').forEach(button=>{
    const dir=+button.dataset.step
    button.onclick=()=>select(current+dir,dir)
  })
  deck.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
    const dir=e.key==='ArrowLeft'?-1:1
    e.preventDefault()
    if(stack.contains(e.target))deck.querySelector('[data-step="'+dir+'"]').focus({preventScroll:true})
    select(current+dir,dir)
  }
  stack.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('button')||e.pointerType==='mouse')return
    stack.firstElementChild.getAnimations().forEach(a=>a.cancel())
    start=[e.clientX,e.clientY]
    stack.setPointerCapture(e.pointerId)
  }
  stack.onpointermove=e=>{
    if(!start||!e.isPrimary||reduce.matches)return
    const delta=Math.max(-90,Math.min(90,e.clientX-start[0]))
    if(Math.abs(delta)>Math.abs(e.clientY-start[1]))stack.firstElementChild.style.transform='translateX('+delta*.75+'px) rotate('+delta*.061+'deg)'
  }
  stack.onpointercancel=()=>{
    const sheet=stack.firstElementChild,pose=sheet.style.transform
    sheet.style.transform=''
    if(pose&&!reduce.matches)sheet.animate([{transform:pose},{transform:'none'}],
     {duration:255,easing:'cubic-bezier(.15,.83,.3,1.15)'})
    start=null
  }
  stack.onpointerup=e=>{
    if(!start||!e.isPrimary)return
    const dx=e.clientX-start[0],dy=e.clientY-start[1]
    start=null
    if(Math.abs(dx)>Math.max(46,Math.abs(dy)*1.5)){
      const dir=dx<0?1:-1
      select(current+dir,dir)
    }else stack.onpointercancel()
  }
  return teaScene(root,reduce)
}

// A single photographic plate. All coordinates are in the 1060 × 820 stage.
function teaScene(root,reduce){
  const button=root.querySelector('.tea-scene button')
  const label=button.querySelector('span')
  const print=root.querySelector('.bench-print')
  const ctx=root.querySelector('.tea-scene canvas').getContext('2d')
  ctx.scale(1.5,1.5)
  let timer,stopped=false,level=0,busy=false
  const pi=Math.PI
  const ease=t=>t*t*(3-2*t)
  const part=(n,a,b)=>Math.max(0,Math.min(1,(n-a)/(b-a)))
  function oval(x,y,rx,ry,color,angle=0){
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.ellipse(x,y,rx,ry,angle,0,2*pi)
    ctx.fill()
  }
  function draw(f,mode,amount){
    ctx.clearRect(0,0,1060,820)
    const pour=mode==='pour',sip=mode==='sip'
    const lift=pour?ease(part(f,0,8))-ease(part(f,24,32)):0
    const tilt=pour?ease(part(f,3,11))-ease(part(f,21,29)):0
    const sipLift=sip?ease(part(f,0,7))-ease(part(f,11,18)):0
    const full=pour?part(f,11,22):amount-(sip ? .5*part(f,7,12):0)
    // The flask rotates around its mouth. The base rises before tea flows.
    const x=950-268*tilt-46*Math.sin(pi*tilt),y=358-84*lift+157*tilt
    oval(952,715,77,12,'rgba(39,24,10,'+(.34-.3*lift)+')',-.04)
    ctx.save()
    ctx.translate(x,y)
    ctx.rotate(-1.83*tilt)
    ctx.drawImage(print,52,15,236,686,-65,-16,130,378)
    ctx.restore()
    oval(655,744,130,15,'rgba(35,21,12,'+(.45-.39*sipLift)+')',-.05)
    ctx.save()
    ctx.translate(650-56*sipLift,613-157*sipLift)
    ctx.scale(1+sipLift*.54,1+sipLift*.54)
    ctx.rotate(-sipLift*.28)
    ctx.drawImage(print,10,722,354,300,-77,-31,200,170)
    if(full>0){
      ctx.save()
      ctx.beginPath()
      ctx.ellipse(0,0,63,19,0,0,pi*2)
      ctx.clip()
      oval(0,22-18*full,63,16,'#7c3d12')
      oval(0,21-18*full,56,13,'#a15116')
      oval(-26,18-18*full,14,1.4,'#ffdea4',-.1)
      if(pour&&f>=12&&f<24){
        ctx.strokeStyle='#ffcb74'
        ctx.lineWidth=1.8
        ctx.beginPath()
        ctx.ellipse(2,18-14*full,12+(f%4)*6,2+f%4,0,0,pi*2)
        ctx.stroke()
      }
      ctx.restore()
    }
    ctx.restore()
    if(pour&&f>=10&&f<24){
      // A stream starts and breaks at the lower lip, then falls into the mug.
      const ax=x-36*Math.cos(-1.83*tilt),ay=y+36*Math.sin(1.83*tilt)
      const start=part(f,21,24),end=part(f,9,12)
      for(let j=0;j<2;j++){
        ctx.beginPath()
        for(let i=0;i<=36;i++){
          const t=start+(end-start)*i/36
          ctx.lineTo(ax+(651-ax)*t+Math.sin(f+i*.31)*1.3-j*2,ay+(619-ay)*t*t)
        }
        ctx.lineWidth=j?2:8
        ctx.lineCap='round'
        ctx.strokeStyle=j?'#ffd18d':'#984709'
        ctx.stroke()
      }
    }
    if(full>.1&&!sipLift&&!reduce.matches&&f>22){
      // Paper flecks thin out as the vapour drifts away.
      for(let j=0;j<3;j++)for(let i=0;i<50;i++){
        const t=((f*3+i+j*16)%50)/50
        const dx=622+28*j+13*Math.sin(9*t+f*.23+j)+t*t*10
        const dy=600-t*110
        oval(dx,dy,3+t*4,4,'rgba(255,251,227,'+(.32*(1-t)*part(f,22,32)*part(62-f,0,13))+')')
      }
    }
  }
  function act(){
    if(busy||stopped)return
    busy=true
    button.setAttribute('aria-disabled','true')
    const mode=level?'sip':'pour'
    const next=level?level-.5:1
    const end=level?18:32
    let frame=0
    clearTimeout(timer)
    function tick(){
      if(stopped)return
      if(frame<end&&!reduce.matches){
        draw(frame++,mode,level)
        timer=setTimeout(tick,82)
        return
      }
      level=next
      label.textContent=level===1?'Take a sip':level?'Finish your tea':'Pour more tea'
      busy=false
      button.removeAttribute('aria-disabled')
      let f=level===.5?32:end
      function rest(){
        if(stopped)return
        draw(f++,'rest',level)
        if(level&&!reduce.matches&&f<63)timer=setTimeout(rest,96)
      }
      rest()
    }
    tick()
  }
  button.onclick=act
  print.decode().then(()=>{
    if(stopped)return
    draw(0,'rest',0)
    button.disabled=false
  }).catch(()=>{button.hidden=true})
  return {stop(){stopped=true;clearTimeout(timer)}}
}
