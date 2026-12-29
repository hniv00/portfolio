import {businessCard} from './card.js?v=34'

const programme = [
  {
    place:'Design Matters Tokyo · Main stage', date:'14 November 2026',
    title:'Designing for Everyone, Especially the Bots',
    copy:'Agent Experience, and why accessibility is the foundation for designing for AI agents.',
    photo:'tokyo', alt:'Veronika on stage in Tokyo with her hand-painted slide, “Your next user is not human”.',
    reverse:'paint', reverseAlt:'The alphabet painted in black tempera, a brush and a dish of paint.',
    label:'Making the slides',
    story:'Design Matters Tokyo co-host Leecy Li said she’d wear the slides on a T-shirt. “I take that as the highest compliment a presentation deck can get.” – Veronika'
  },
  {
    place:'Ciklum · Prague', date:'2025–2027',
    title:'Workshops',
    copy:'Internal workshops for colleagues and open sessions for the design community. Topics range from in-car experiences to moral codex of a builder and agent readiness.',
    photo:'prague', alt:'Veronika presenting at an open evening in Prague.',
    reverse:'team',reverseAlt:'An internal Agent Experience workshop with colleagues in the room and online.',
    label:'Another workshop',
    story:'Veronika plans each workshop around what people ask for, what’s changing in the industry and what she and her colleagues are working on.'
  },
  {
    place:'UXcamp Europe · Berlin', date:'23 May 2026',
    title:'Agent Experience (AX)',
    copy:'Veronika led a discussion in which the group drafted a set of AX principles.',
    photo:'berlin',alt:'Veronika opening the session with “Let’s write the principles together”.',
    reverse:'board',reverseAlt:'Veronika writing the group’s ideas about Agent Experience on a chalkboard.',
    label:'On the board',
    story:'How much of a website does an AI agent need to see? And who enters the password or confirms a payment?'
  },
  {
    place:'Prague University of Economics and Business (VŠE)', date:'2025',
    title:'Guest lectures',
    copy:'A series of lectures for design students on digital accessibility and collaboration between designers and developers.',
    photo:'vse',alt:'Veronika teaching at the Prague University of Economics and Business.'
  }
]

function photo(src,alt){
  return `<img loading="lazy" decoding="async" src="assets/stage/${src}.webp" alt="${alt}">`
}

function eventPrint(event){
  const front=photo(event.photo,event.alt)
  if(!event.reverse)return `<figure class="print-face">${front}</figure>`
  return `<div class="turntable">
    <button class="print-turn" aria-expanded="false" aria-controls="story-${event.photo}">
      <span class="print-paper">
        <span class="print-face">${front}</span>
        ${event.photo==="tokyo"?'<span class="print-speaker" aria-hidden="true"><img src="assets/stage/speaker.webp" alt=""></span>':""}
        <span class="print-face print-reverse" aria-hidden="true">${photo(event.reverse,event.reverseAlt)}</span>
      </span>
      <span class="turn-label">${event.label} ↻</span>
    </button>
    <div id="story-${event.photo}" class="print-story" hidden>
      <p>${event.story}</p>
    </div>
  </div>`
}

export function stage(who){
  return `<section class="stage-poster">
    <div class="stage-title"><h1>Talks &amp;<br>workshops</h1>
    </div>
    <div class="stage-disc" aria-hidden="true"></div>
    <div class="stage-hall">
      <img src="assets/stage/hall.webp" alt="The view from the audience at Veronika’s talk in Tokyo.">
      <div class="stage-guest" data-seat="${who}" aria-hidden="true"></div>
    </div>
  </section>
  <div class="stage-programme">${programme.map(e=>`<section class="stage-event stage-${e.photo}">
    <div class="stage-text"><h2>${e.title}</h2><p class="venue-date">${e.place}<br>${e.date}</p>
    <p>${e.copy}</p></div>
    ${eventPrint(e)}
  </section>`).join('')}
  <div class="invite-wrap"><button class="stage-invite" aria-haspopup="dialog">
   <span>Interested in a talk or a workshop for your team?</span>
   <strong>Invite Veronika →</strong>
  </button></div></div>
  <dialog autofocus class="invite-card" aria-label="Invite Veronika for a talk or workshop">
    <form method="dialog"><button>Close ×</button></form>
    ${businessCard({who})}
  </dialog>`
}

export function bindStage(main){
  const invite=main.querySelector('.stage-invite')
  const card=main.querySelector('.invite-card')
  card.querySelector('.exchange').classList.add('delivered')
  invite.onclick=()=>card.showModal()
  card.onclick=e=>{if(e.target===card)card.close()}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const observer=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return
    observer.disconnect()
    if(reduced.matches)return
    invite.classList.add('taped')
    invite.animate([
      {transform:'translate(-3%,14%) rotate(-4deg)'},
      {transform:'translateY(-1%) rotate(.7deg)',offset:.7},
      {transform:'none'}
    ],{duration:440,easing:'ease-out'})
  })
  observer.observe(invite)
  // A lazy image on the hidden face might not be requested until the turn.
  const prepare=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue
      entry.target.querySelector('.print-reverse img').loading='eager'
      prepare.unobserve(entry.target)
    }
  },{rootMargin:'280px 0px'})
  for(const button of main.querySelectorAll('.print-turn')){
    prepare.observe(button)
    const label=button.querySelector('.turn-label')
    const original=label.textContent
    const sheet=button.querySelector('.print-paper')
    let lift
    button.onclick=()=>{
      const open=button.getAttribute('aria-expanded')!=='true'
      button.setAttribute('aria-expanded',String(open))
      label.textContent=open?'Turn back ↻':original
      if(!reduced.matches){
        lift?.cancel()
        const timing={duration:610,easing:'ease-in-out'}
        lift=sheet.animate([
          {translate:'0 0',scale:1},
          {translate:'0 -5%',scale:1.04,offset:.42},
          {translate:'0 .55%',scale:1,offset:.88},
          {translate:'0 0',scale:1}
        ],timing)
      }
      const [front,back]=button.querySelectorAll('.print-face')
      front.setAttribute('aria-hidden',String(open))
      back.setAttribute('aria-hidden',String(!open))
      const holder=button.parentElement
      holder.querySelector('.print-story').hidden=!open
    }
  }
  return ()=>{observer.disconnect();prepare.disconnect()}
}
