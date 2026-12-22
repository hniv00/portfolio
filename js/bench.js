// The festival guide tells the stories. Veronika signs the farewell herself.
const questions = [
  {
    question: 'Why does she think curiosity matters so much?',
    answer: [
      'Veronika thinks the best designers, and not only visual ones, are the ones who stay curious. To solve a problem well, you have to want to know what’s really behind it.',
      'She doesn’t think curiosity fades with age. It fades with comfort. Once things work well enough, people stop asking questions and stop challenging themselves. She tries hard not to let that happen to her.'
    ]
  },
  {
    question: 'What does she do when things get comfortable?',
    answer: [
      'She picks something she can’t do yet. She studied for a master’s in digital design while working. She organised a whole film festival. She signed herself up to speak at a conference in Tokyo, even though she gets stage fright.',
      'Challenging herself is how she moves forward.'
    ]
  },
  {
    question: 'What kind of problems does she want to work on?',
    answer: [
      'The ones where nobody can tell her yet what to build. She’d rather be in the room for the first messy conversation than receive a finished spec.',
      'She wants to own the whole thing: understand the problem with the people who have it, decide what’s worth building and see it shipped. When the work makes sense to her, she puts everything into it.'
    ]
  },
  {
    question: 'What does good design mean to Veronika?',
    answer: [
      'Veronika shares architect Louis Sullivan’s belief that form should follow function. She appreciates little things like being able to open a package with just one hand.',
      'Her favourite kind of design is almost invisible. You finish what you came to do, and only then does it occur to you how easy it was. As a designer, she knows how much work went into making it feel that simple.'
    ]
  },
  {
    question: 'What does she look for in a brief?',
    answer: [
      'A brief can describe every screen of an app and still leave out the most important part.',
      '“What should the app help people do?” is one of the first questions she’d ask. She wants to understand what the client hopes to achieve and what the people who’ll use the app actually need. The product they end up with can be quite different from the one the client had in mind.'
    ]
  },
  {
    question: 'How does she test an idea when time is short?',
    answer: [
      'Veronika makes a point of explaining why research and testing matter. She wants to find out what’s causing the problem and check that her solution actually solves it.',
      'Even if she only has an hour, she’ll at least take a prototype into the hallway and ask a few colleagues to try it.',
      'When she watches people use it, she looks for workarounds. They show where a product makes people more inventive than they should have to be.'
    ]
  },
  {
    question: 'How does she make sure everyone gets heard in a workshop?',
    answer: [
      'Veronika knows how hard it can be to get a word in when a few loud people do most of the talking.',
      'For a brainstorm, she might ask everyone to write down their ideas first, one per slip of paper. The group then discusses every slip. That way, even the quietest person in the room gets to put an idea forward.'
    ]
  },
  {
    question: 'What does feedback mean to her?',
    answer: [
      'Veronika wants to hear what isn’t working while she can still do something about it. Feedback shows her what she can’t see on her own, and it’s one of the ways she keeps pushing herself.',
      'It can be hard to point out a problem when you’re worried about making someone feel bad. Veronika’s found it gets easier when everyone on the team is used to giving and receiving feedback.',
      'She’s noticed that in Czechia, people tend to save praise for big achievements. She tries to tell colleagues what they did well, even when it’s something small. That way, they don’t just hear from her when something goes wrong.'
    ]
  },
  {
    question: 'How does she use AI?',
    answer: [
      'Every day, at almost every step: research, prototypes, testing and, lately, code. She didn’t wait for a company process to tell her how. AI did most of the heavy lifting on this festival. The idea was hers.',
      'She thinks AI is changing who gets to build. When anyone can generate code, the scarce part is knowing what’s worth building, and for whom. That’s the part she’s good at.'
    ]
  },
  {
    question: 'What is she still working on?',
    answer: [
      'Veronika is a perfectionist. Deciding when something is good enough is the easy part. Not feeling guilty about the details she had no time to explore is harder, and she’s still learning that.',
      'Saying no is the other one. She loves being part of many things and finds it hard to give any of them up. Luckily, she’s good at managing her time.'
    ]
  },
  {
    question: 'How did she get into teaching and sharing her work?',
    answer: [
      'Her favourite teachers could get her interested in a subject just by talking about it with passion. Much of what she knows about design came from people who shared that kind of enthusiasm.',
      'She wants to pass that enthusiasm on. She hopes someone goes home curious enough to try what they’ve seen and learn more about it.'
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
  return `<div class="bench-view">
    <div class="tea-scene">
      <img class="bench-sky" src="assets/collage/bench.webp" width="1024" height="1200" alt="">
      <div class="bench-copy">
        <h1>Philosophical Bench</h1>
        <p>Have a seat. Veronika brought a thermos of tea to share.</p>
      </div>
      <img class="bench-ferry" src="${document.getElementById('ferry-print').src}" alt="">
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
    <button class="back leave-bench" data-go="map">Get up and return to the map →</button>
  </div>`
}

export const islandOrigin = `<section class="island-origin">
  <h2>Why islands?</h2>
  <p>The islands on this map are made up, but they began with a real trip to Japan. The whole story is in the museum, behind the staff door.</p>
  <button class="back" data-go="backstage">How this festival was made ↗</button>
</section>`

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
  let current=0, start
  function select(index,dir=1){
    current=(index+questions.length)%questions.length
    deck.querySelector('.place-in-deck').textContent=number(current)+' / '+number(questions.length-1)
    stack.innerHTML=card(current)
    root.querySelector('.bench-ferry').style.left=(14+current*36.4/(questions.length-1))+'%'
    if(!reduce.matches){
      stack.firstElementChild.animate([
        {transform:'translateX('+dir*15+'%) rotate('+dir*5+'deg)',opacity:.28},
        {transform:'translateX('+dir*-1+'%) rotate('+dir*-.8+'deg)',opacity:1,offset:.77},
        {transform:'none'}
      ],{duration:330,easing:'steps(6,end)'})
    }
    const bar=document.querySelector('#bar').getBoundingClientRect()
    const bounds=deck.getBoundingClientRect()
    if(bounds.top<bar.bottom || (bounds.bottom>innerHeight && bounds.top>bar.bottom+12)){
      deck.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})
    }
  }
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
    start=[e.clientX,e.clientY]
    stack.setPointerCapture(e.pointerId)
  }
  stack.onpointermove=e=>{
    if(!start||!e.isPrimary||reduce.matches)return
    const delta=Math.max(-90,Math.min(90,e.clientX-start[0]))
    if(Math.abs(delta)>Math.abs(e.clientY-start[1]))stack.firstElementChild.style.transform='translateX('+delta*.48+'px) rotate('+delta*.048+'deg)'
  }
  stack.onpointercancel=()=>{
    stack.firstElementChild.style.transform=''
    start=null
  }
  stack.onpointerup=e=>{
    if(!start||!e.isPrimary)return
    const dx=e.clientX-start[0],dy=e.clientY-start[1]
    stack.onpointercancel()
    if(Math.abs(dx)>Math.max(46,Math.abs(dy)*1.5)){
      const dir=dx<0?1:-1
      select(current+dir,dir)
    }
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
