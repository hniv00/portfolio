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
    label:'Internal workshop',
    story:'Veronika plans each workshop around what people ask for, what’s changing in the industry and what she and her colleagues are working on.'
  },
  {
    place:'UXcamp Europe · Berlin', date:'23 May 2026',
    title:'Agent Experience (AX)',
    copy:'Veronika led a discussion in which the group drafted a set of AX principles.',
    photo:'berlin',alt:'Veronika opening the session with “Let’s write the principles together”.',
    reverse:'board',reverseAlt:'Veronika writing the group’s ideas about Agent Experience on a chalkboard.',
    label:'On the board',
    note:'Designing for Agents',
    story:'The group discussed accessibility, passwords, payments and how much of a visual interface an agent needs.'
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
      ${event.note?'<p><strong>'+event.note+'</strong></p>':''}
      ${[event.story,event.more].filter(Boolean).map(s=>'<p>'+s+'</p>').join('')}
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
  <div class="invite-wrap"><button class="stage-invite" data-go="post">
   <span>Interested in a talk or a workshop for your team?</span>
   <strong>Invite Veronika →</strong>
  </button></div></div>`
}

export function bindStage(main){
  const invite=main.querySelector('.stage-invite')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const observer=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return
    observer.disconnect()
    if(!reduced.matches)invite.animate([
      {transform:'translate(4%,35%) rotate(5deg)'},
      {transform:'translateY(-3%) rotate(-2.2deg)',offset:.75},
      {transform:'none'}
    ],{duration:540,easing:'cubic-bezier(.15,.83,.31,1)'})
  })
  observer.observe(invite)
  for(const button of main.querySelectorAll('.print-turn')){
    const label=button.querySelector('.turn-label')
    const original=label.textContent
    button.onclick=()=>{
      const open=button.getAttribute('aria-expanded')!=='true'
      button.setAttribute('aria-expanded',String(open))
      label.textContent=open?'Turn back ↻':original
      const [front,back]=button.querySelectorAll('.print-face')
      front.setAttribute('aria-hidden',String(open))
      back.setAttribute('aria-hidden',String(!open))
      const holder=button.parentElement
      holder.querySelector('.print-story').hidden=!open
    }
  }
  return ()=>observer.disconnect()
}
