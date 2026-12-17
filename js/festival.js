// The festival layer: info stand, passport and stamp stations, the museum
// (shoes off, tickets, audio guide, night tours), the studio with its
// business card, and the post office that really delivers a message.
// main.js runs the world; this file owns what the visitor carries.

import { site, places, studio, caseStudies, interests, interestGroups, looks, curiosities } from './content.js';
import { caseDetails } from './cases.js';
import { DEFAULT_LOOK, drawPortrait, portrait } from './avatar.js';
import { sky, isNight } from './sky.js';

const KEY = 'islands-festival:v1';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const byId = (list, id) => list.find((x) => x.id === id);
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// ── Saved state (per browser) ──
const fresh = () => ({ look: null, interests: [], prints: {}, stubs: [], cards: [], seen: [], meishi: false, introSeen: false, standDone: false, lights: false, finale: false });
export const state = (() => {
  try {
    const s = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY)) };
    delete s.photos; // the old disposable camera
    delete s.stamps;
    return s;
  } catch {
    return fresh();
  }
})();
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
};

// A postcard link carries the sender's route: ?route=research,accessibility
// (or #route-research--accessibility, for hosts that only pass a hash)
const params = new URLSearchParams(location.search);
const hash = location.hash.slice(1);
const hashRoute = hash.startsWith('route-') ? hash.slice(6).split('--') : [];
const sharedRoute = (params.get('route') ? params.get('route').split(',') : hashRoute).filter((id) => byId(interests, id));
const sharedExhibit = byId(caseStudies, params.get('exhibit') || (hash.startsWith('exhibit-') ? hash.slice(8) : ''));
if (sharedRoute.length && !state.interests.length) state.interests = sharedRoute.slice(0, 3);

export const look = () => state.look || DEFAULT_LOOK;
const hasKit = () => !!state.look && state.standDone;

let api;
let onClose = null;
let previewRaf = 0;
let shoesOff = false; // in the museum, in socks

// ── Which places and exhibits match the visitor's leaflets ──
const interestsFor = (id) => state.interests.map((x) => byId(interests, x)).filter((i) => i && i.at.includes(id));

// ── The festival programme: what there is to see, and when you've seen it all ──
const PROGRAMME = [
  { id: 'museum', what: 'Four case studies, each with an audio guide', done: () => caseStudies.every((cs) => state.seen.includes(cs.id)), count: () => `${caseStudies.filter((cs) => state.seen.includes(cs.id)).length}/${caseStudies.length}` },
  { id: 'cv', what: 'My CV, as a working studio', done: () => state.seen.includes('cv') },
  { id: 'talks', what: 'Talks, lectures and workshops I run', done: () => state.seen.includes('talks') },
  { id: 'bench', what: 'Sit down for how I think about design', done: () => state.seen.includes('bench') },
];
const allSeen = () => PROGRAMME.every((x) => x.done());
const markSeen = (id) => {
  if (!state.seen.includes(id)) state.seen.push(id);
  save();
};
function programmeHTML(withTicks) {
  return `<ul class="programme">${PROGRAMME.map((x) => {
    const p = byId(places, x.id);
    const done = withTicks && x.done();
    return `<li class="${done ? 'done' : ''}"><button type="button" class="prog-go" data-go="${x.id}"><strong>${esc(p.title)}</strong><small>${esc(p.area)}</small></button><span>${esc(x.what)}${withTicks && x.count ? ` · ${x.count()}` : ''}</span>${withTicks ? `<i aria-label="${done ? 'Seen' : 'Not yet'}">${done ? '✓' : ''}</i>` : ''}</li>`;
  }).join('')}
    <li class="extra"><button type="button" class="prog-go" data-go="post"><strong>Post office</strong><small>${esc(byId(places, 'post').area)}</small></button><span>My contacts, or a quick note to me</span></li>
    <li class="extra"><span class="prog-go"><strong>Curiosities</strong><small>All over the islands</small></span><span>Little facts about me, each with a stamp for your pass</span></li>
  </ul>`;
}

// ── HUD ──
const $ = (s) => document.querySelector(s);
const STATIONS = curiosities.filter((q) => q.fact);
const stamped = () => STATIONS.filter((q) => state.prints[q.id]?.length).length;
function renderKit() {
  $('#kit').hidden = !hasKit();
  const n = stamped();
  $('#stamp-count').textContent = n ? `${n}/${STATIONS.length}` : '';
  const lab = $('#passport .label');
  if (lab) lab.textContent = 'Festival pass';
}
function bump(el) {
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}
function pop(el, ms) {
  try {
    if (el.matches(':popover-open')) el.hidePopover();
    el.showPopover();
  } catch {}
  clearTimeout(el.timer);
  if (ms) el.timer = setTimeout(() => unpop(el), ms);
}
function unpop(el) {
  try {
    el.hidePopover();
  } catch {}
}

// ── Rubber stamps ──
const INKS = ['#1F3FD1', '#F04A23', '#1A1A1A', '#1F3FD1'];
const inkOf = (q) => INKS[STATIONS.indexOf(q) % INKS.length];
const S = 'fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"';
const MOTIF = {
  cat: `<path ${S} d="M33 66c0-14 6-22 17-22s17 8 17 22c-6 4-28 4-34 0z"/><path ${S} d="M36 50l2-14 9 9M64 50l-2-14-9 9"/><circle cx="44" cy="56" r="2.2" fill="currentColor"/><circle cx="56" cy="56" r="2.2" fill="currentColor"/>`,
  pumpkin: `<ellipse ${S} cx="50" cy="56" rx="18" ry="14"/><path ${S} d="M50 42c-6 6-6 22 0 28M50 42c6 6 6 22 0 28M50 42v-6l5-3"/>`,
  dots: `<ellipse ${S} cx="50" cy="56" rx="18" ry="14"/><path ${S} d="M50 42v-6"/>${[[42, 50], [52, 48], [60, 56], [46, 60], [56, 64], [40, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="currentColor"/>`).join('')}`,
  heart: `<path ${S} d="M50 68C30 56 32 40 42 40c4 0 7 3 8 6 1-3 4-6 8-6 10 0 12 16-8 28z"/><path ${S} d="M28 56h8l3-6 4 10 3-4h4"/>`,
  ogre: `<circle ${S} cx="50" cy="56" r="15"/><path ${S} d="M40 44l-4-10 8 6M60 44l4-10-8 6M43 61c4 4 10 4 14 0"/><circle cx="44" cy="53" r="2.2" fill="currentColor"/><circle cx="56" cy="53" r="2.2" fill="currentColor"/>`,
  can: `<rect ${S} x="40" y="38" width="20" height="32" rx="4"/><path ${S} d="M40 48h20M40 60h20M46 34h8"/>`,
  lighthouse: `<path ${S} d="M43 70l3-26h8l3 26zM44 44h12l-2-8h-8zM50 30v6M36 36l-6-3M64 36l6-3"/><path ${S} d="M45 56h10"/>`,
  gate: `<path ${S} d="M32 40c12 3 24 3 36 0M36 48h28M40 40v30M60 40v30"/>`,
  olive: `<path ${S} d="M34 68C44 56 52 46 66 36"/>${[[42, 56, -30], [50, 48, 30], [56, 44, -30], [62, 38, 30]].map(([x, y, r]) => `<ellipse ${S} cx="${x}" cy="${y}" rx="7" ry="3.5" transform="rotate(${r} ${x} ${y})"/>`).join('')}`,
  cup: `<path ${S} d="M36 50h26v8c0 8-6 12-13 12s-13-4-13-12zM62 52c6 0 6 8 0 8"/><path ${S} d="M44 44c-3-3 3-5 0-9M52 44c-3-3 3-5 0-9"/>`,
};

function stampSVG(q, date, { tilt = 0, ink = inkOf(q), o = 0.9, cls = '' } = {}) {
  const [y, m, d] = (date || today()).split('-');
  const name = q.name.toUpperCase();
  return `<svg class="stamp-ink ${cls}" viewBox="0 0 100 100" style="--tilt:${tilt}deg; --ink:${ink}; --o:${o}" aria-hidden="true">
    <g filter="url(#stamp-rough)">
      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="3.6"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <text x="50" y="22" text-anchor="middle" font-size="7.5" letter-spacing="2">ART ISLANDS</text>
      ${MOTIF[q.motif] || MOTIF.heart}
      <text x="50" y="80" text-anchor="middle" font-size="${name.length > 13 ? 6.2 : 7.5}">${esc(name)}</text>
      <text x="50" y="88" text-anchor="middle" font-size="6">${d}.${m}.${y.slice(2)}</text>
    </g>
  </svg>`;
}

// Prints sit where the visitor pressed them, in % of the passport page.
function sheetHTML(fresh) {
  return STATIONS.flatMap((q) =>
    (state.prints[q.id] || []).slice(0, 1).map(
      (p) => `<span class="print-at" style="left:${p.x}%; top:${p.y}%">${stampSVG(q, p.date, { tilt: p.tilt, o: 0.9, cls: fresh === q.id ? 'fresh' : '' })}</span>`,
    ),
  ).join('');
}

// ── Panels ──
function show(kicker, title, html, accent, opts = {}) {
  stopPreview();
  api.showPanel(kicker, title, html, accent);
  const dlg = $('#panel');
  const dark = !!opts.night && isNight() && !state.lights;
  dlg.classList.toggle('night', dark);
  if (dark) pop($('#torch'));
  else unpop($('#torch'));
}

function intro() {
  const route = sharedRoute.map((id) => byId(interests, id).label);
  show(
    'Welcome to the islands',
    site.name,
    `<p class="lede">${esc(site.tagline)}.</p>
     <p>This portfolio is a small design festival on a few islands. Pick up your festival pass at the info stand on the pier: it has the programme, so you know what's where.</p>
     ${route.length ? `<p class="from-postcard">Someone sent you a postcard. They came looking for <strong>${route.map(esc).join(', ')}</strong>, and those parts are highlighted for you.</p>` : ''}
     <div class="actions">
       <button type="button" class="btn primary" data-act="hop">Hop off the ferry</button>
       <button type="button" class="btn" data-act="exhibits">Straight to the museum</button>
     </div>
     <p class="small"><span class="for-keys">Walk with the arrow keys or click where you want to go.</span><span class="for-touch">Tap where you want to go, or hold to keep walking.</span></p>`,
    '#F04A23',
  );
  state.introSeen = true;
  save();
}

// Info stand: passport photo, leaflets, then the passport.
function standLook() {
  if (!state.look) state.look = { ...DEFAULT_LOOK };
  const row = (key, label) =>
    `<div class="opt-row"><span class="opt-label">${label}</span><div class="opts">${looks[key]
      .map((o) => `<button type="button" class="opt" data-look="${key}" data-val="${o.id}" aria-pressed="${state.look[key] === o.id}">${esc(o.label)}</button>`)
      .join('')}</div></div>`;
  show(
    'Festival info · 1 of 2',
    'Who\'s visiting?',
    `<p class="speech">“Welcome to the festival! Who are you today? This little you walks around the islands.”</p>
     <div class="builder">
       <canvas class="avatar-preview" width="150" height="150" aria-label="Your avatar"></canvas>
       <div>
         ${row('creature', 'Creature')}
         ${row('hat', 'On your head')}
         ${row('shoes', 'On your feet')}
         <div class="opt-row"><span class="opt-label">Colour</span><div class="opts">${looks.color
           .map((c) => `<button type="button" class="swatch" data-look="color" data-val="${c}" style="--sw:${c}" aria-label="Colour ${c}" aria-pressed="${state.look.color === c}"></button>`)
           .join('')}</div></div>
       </div>
     </div>
     <div class="actions">
       <button type="button" class="btn" data-act="random">Surprise me</button>
       <button type="button" class="btn primary" data-act="to-interests">Looks good</button>
     </div>`,
    '#F04A23',
  );
  startPreview();
}

function startPreview() {
  const cv = document.querySelector('.avatar-preview');
  if (!cv) return;
  const tick = (now) => {
    drawPortrait(cv, look(), 150, now / 1000, true);
    previewRaf = requestAnimationFrame(tick);
  };
  previewRaf = requestAnimationFrame(tick);
}
function stopPreview() {
  cancelAnimationFrame(previewRaf);
}

const GROUP_INK = { Craft: '#1F3FD1', 'How I work': '#F04A23', Industry: '#1A1A1A' };
function standInterests() {
  const rack = interestGroups
    .map(
      (g) => `<div class="rack-shelf" style="--band:${GROUP_INK[g] || '#F04A23'}"><span class="shelf-label">${esc(g)}</span><div class="leaflets">${interests
        .filter((i) => i.group === g)
        .map((i) => `<button type="button" class="leaflet" data-interest="${i.id}" aria-pressed="${state.interests.includes(i.id)}"><b></b><span>${esc(i.label)}</span></button>`)
        .join('')}</div></div>`,
    )
    .join('');
  show(
    'Festival info · 2 of 2',
    'The leaflet rack',
    `<p class="speech">“Take any leaflets that look interesting, up to three. Wherever you go, the parts about them will be highlighted.”</p>
     <div class="rack">${rack}</div>
     <p class="small" id="in-hand"></p>
     <div class="actions">
       <button type="button" class="btn" data-act="just-looking">I'm just looking around</button>
       <button type="button" class="btn primary" data-act="circle" ${state.interests.length ? '' : 'disabled'}>Take these</button>
     </div>`,
    '#F04A23',
  );
  syncPicks();
}

function syncPicks() {
  const full = state.interests.length >= 3;
  for (const b of document.querySelectorAll('.leaflet')) {
    const on = state.interests.includes(b.dataset.interest);
    b.setAttribute('aria-pressed', on);
    b.disabled = full && !on;
  }
  const go = document.querySelector('[data-act="circle"]');
  if (go) go.disabled = !state.interests.length;
  const hand = document.querySelector('#in-hand');
  if (hand) hand.textContent = state.interests.length ? `In your hand: ${state.interests.length} of 3` : 'Your hands are empty.';
}

function weatherWord() {
  if (sky.kind === 'rain') return ' Looks like rain today, there are umbrellas by the museum door.';
  if (sky.kind === 'snow') return ' Snow! Mind the steps.';
  if (isNight()) return ' It\'s late, so the museum is doing night tours.';
  return '';
}

function ticketMini(cs, i) {
  return `<span class="t-mini" style="--card:${esc(cs.color)}; --i:${i}">${esc(cs.short || cs.title)}</span>`;
}

function standHandover() {
  state.standDone = true;
  save();
  show(
    'Festival info',
    'Your festival bundle',
    `<div class="bundle">
       <div class="pass-cover"><small>Art Islands</small><strong>Design Festival</strong><span>Festival pass</span><em>Not valid for international travel</em></div>
       <div class="t-fan">${caseStudies.map(ticketMini).join('')}</div>
     </div>
     <p class="speech">“Here's your festival pass. Tucked inside are four tickets for the museum, one per exhibit, and the programme. Curious spots around the islands have stamps for your pass.${weatherWord()}”</p>
     <h3>What's on</h3>
     ${programmeHTML(false)}
     <div class="actions"><button type="button" class="btn primary" data-act="close">Thanks!</button></div>`,
    '#F04A23',
  );
  renderKit();
}

function standAgain() {
  const mine = state.interests.map((id) => byId(interests, id)?.label).filter(Boolean);
  show(
    'Festival info',
    'Welcome back!',
    `<p class="speech">“${mine.length ? `Still looking for ${esc(mine.join(', '))}?` : 'Enjoying the islands?'} Anything I can do?”</p>
     <div class="actions">
       <button type="button" class="btn" data-act="look">Change my look</button>
       <button type="button" class="btn" data-act="to-interests">Swap my leaflets</button>
       <button type="button" class="btn primary" data-act="close">All good</button>
     </div>`,
    '#F04A23',
  );
}

// ── Museum ──
const shoeName = () => byId(looks.shoes, look().shoes)?.label.toLowerCase() || 'shoes';

const SV = (d, fill) => `<svg viewBox="0 0 60 30" aria-hidden="true"><g fill="${fill}" stroke="#1A1A1A" stroke-width="2.4" stroke-linejoin="round">${d}</g></svg>`;
const SHOES = {
  sneakers: SV('<path d="M4 24V14l10-2 6 5h12l10 4v3z"/><path d="M30 24V14l10-2 6 5h8l2 4v3z"/>', '#F6F2EA'),
  geta: SV('<rect x="4" y="14" width="22" height="6" rx="2"/><rect x="32" y="14" width="22" height="6" rx="2"/><path d="M8 20v6M22 20v6M36 20v6M50 20v6" fill="none"/>', '#1A1A1A'),
  boots: SV('<path d="M6 26V6h10v12h8v8z"/><path d="M32 26V6h10v12h8v8z"/>', '#1A1A1A'),
  slippers: SV('<path d="M4 22c0-6 4-8 10-8h10c2 0 2 8 0 8z"/><path d="M32 22c0-6 4-8 10-8h10c2 0 2 8 0 8z"/>', '#F04A23'),
};
SHOES.none = SHOES.slippers;

function shoeRack() {
  const cubbies = Array.from({ length: 8 }, (_, i) =>
    i === 5
      ? `<li class="mine" aria-label="Your ${esc(shoeName())}">${SHOES[look().shoes] || SHOES.slippers}<small>No. 6</small></li>`
      : `<li>${i % 3 === 0 ? '<i class="pair"></i>' : ''}</li>`,
  ).join('');
  return `<ul class="shoe-rack">${cubbies}</ul>`;
}

function museumDoor(p) {
  const barefoot = look().shoes === 'none';
  show(
    p.area,
    'Shoes off, please',
    `<p class="speech">“Welcome! Your ${esc(shoeName())} can wait in cubby number 6.${sky.kind === 'rain' ? ' And leave the umbrella in the stand, please.' : ''}”</p>
     ${shoeRack()}
     <div class="actions"><button type="button" class="btn primary" data-act="slippers">Leave them and go in</button></div>`,
    p.color,
  );
}

function museum(p) {
  if (!shoesOff && hasKit() && look().shoes !== 'none') return museumDoor(p);
  const cards = caseStudies
    .map((cs) => {
      const mine = interestsFor(cs.id);
      const seen = state.stubs.includes(cs.id);
      return `<article class="card" style="--card:${esc(cs.color)}">
        <img src="${esc(cs.image)}" alt="${esc(cs.imageAlt)}" loading="lazy">
        <div class="card-body">
          ${mine.length ? `<p class="on-route">From your leaflets: ${mine.map((i) => esc(i.label)).join(', ')}</p>` : ''}
          <h3>${esc(cs.title)}</h3>
          <p class="meta">${[cs.year, ...cs.tags].map(esc).join(' · ')}</p>
          <p>${esc(cs.oneLiner)}</p>
          <button type="button" class="btn ${seen ? '' : 'primary'}" data-ticket="${cs.id}">${seen || !hasKit() ? 'Go in' : 'Use my ticket'}</button>
        </div>
      </article>`;
    })
    .join('');
  show(
    p.area,
    isNight() ? 'Museum · night tour' : p.title,
    `${nightBar()}
     <div class="museum-top">
       <p>${shoesOff ? 'You pad around in your socks. ' : ''}Four exhibits, newest first. ${hasKit() ? 'Your pass has a ticket for each.' : 'Each has an audio guide.'}</p>
       <p class="no-shots" aria-label="Sign: no screenshots, please"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="13" y="7" width="14" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="20" r="16" fill="none" stroke="#F04A23" stroke-width="3"/><path d="M9 31L31 9" stroke="#F04A23" stroke-width="3"/></svg><span>No screenshots,<br>please</span></p>
     </div>
     <div class="cards">${cards}</div>`,
    p.color,
    { night: true },
  );
}

function nightBar() {
  if (!isNight()) return '';
  return `<p class="night-bar">${state.lights ? 'The lights are on.' : 'Night tour: the works light up where you look.'}
    <button type="button" class="btn" data-act="lights">${state.lights ? 'Back to the torch' : 'Turn the lights on'}</button></p>`;
}

const ticketNo = (cs) => String(1000 + caseStudies.indexOf(cs) * 137).padStart(6, '0');

function ticket(cs) {
  if (state.stubs.includes(cs.id) || !hasKit()) return exhibit(cs);
  const no = ticketNo(cs);
  show(
    'Museum · ticket office',
    cs.title,
    `<div class="ticket" style="--card:${esc(cs.color)}">
       <div class="ticket-main">
         <small>Art Islands Design Festival · museum · admit one${isNight() ? ' · night tour' : ''}</small>
         <strong>${esc(cs.title)}</strong>
         <span>${esc(cs.year)} · No. ${no}</span>
       </div>
       <button type="button" class="ticket-stub" data-tear="${cs.id}" aria-label="Tear off the stub and go in">
         <span>STUB</span><small>${no}</small>
       </button>
     </div>
     <p class="small center tear-hint">The ticket from your pass. Tear off the stub to go in. <span class="for-touch">Tap or drag it.</span><span class="for-keys">Click or drag it.</span></p>`,
    cs.color,
  );
  const stubEl = document.querySelector('.ticket-stub');
  let from = null;
  stubEl.addEventListener('pointerdown', (e) => {
    from = { x: e.clientX, y: e.clientY };
    stubEl.setPointerCapture(e.pointerId);
  });
  stubEl.addEventListener('pointermove', (e) => {
    if (!from) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    stubEl.style.transform = `translate(${Math.max(0, dx) * 0.4}px, ${dy * 0.3}px) rotate(${Math.max(0, dx) * 0.15}deg)`;
    if (Math.hypot(dx, dy) > 60) tear(cs, stubEl);
  });
  stubEl.addEventListener('pointerup', () => {
    if (from) tear(cs, stubEl);
  });
  stubEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      tear(cs, stubEl);
    }
  });
}

function tear(cs, el) {
  if (el.classList.contains('torn')) return;
  el.classList.add('torn');
  el.style.transform = '';
  document.querySelector('.ticket')?.classList.add('torn');
  if (!state.stubs.includes(cs.id)) state.stubs.push(cs.id);
  save();
  try {
    navigator.vibrate?.(12);
  } catch {}
  setTimeout(() => exhibit(cs), 700);
}

function audioGuide(cs) {
  const n = caseStudies.indexOf(cs) + 1;
  const works = (caseDetails[cs.id]?.parts || []).flatMap((p) => p.blocks).filter((b) => b.type === 'work');
  const script = cs.audioScript || `${cs.oneLiner} ${works.map((w) => w.title.replace(/&amp;/g, '&')).join('. ')}.`;
  return `<div class="audio-guide">
      <button type="button" class="ag-play" data-act="audio" data-id="${cs.id}" ${cs.audio ? '' : 'disabled'} aria-label="Play the audio guide">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>
      </button>
      <div class="ag-text">
        <strong>Audio guide · No. ${String(n).padStart(2, '0')}</strong>
        <span>${cs.audio ? 'About a minute, in Veronika\'s own voice' : 'Veronika is still recording this one'}</span>
      </div>
      ${cs.audio ? `<audio preload="none" src="${esc(cs.audio)}"></audio>` : ''}
    </div>
    <details class="ag-transcript"><summary>Read the transcript</summary><p>${esc(script)}</p></details>`;
}

function exhibit(cs) {
  shoesOff = shoesOff || hasKit();
  markSeen(cs.id);
  const mine = interestsFor(cs.id).map((i) => i.id);
  const idx = caseStudies.indexOf(cs);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const d = caseDetails[cs.id] || { parts: [] };
  const block = (b, i) => {
    if (b.type === 'cards')
      return `<div class="cs-labels">${b.cards.map((c, j) => `<div class="cs-label" style="--tilt:${[-1.2, 0.8, -0.5, 1.1][j % 4]}deg"><h4>${c.title}</h4><p>${c.html}</p></div>`).join('')}</div>`;
    if (b.type === 'pull') return `<p class="cs-pull">${b.html}</p>`;
    if (b.type === 'list') return `<ul class="cs-outcomes">${b.items.map((it) => `<li>${it}</li>`).join('')}</ul>`;
    if (b.type === 'work') {
      const hits = (b.interests || []).filter((x) => mine.includes(x)).map((x) => byId(interests, x).label);
      return `<section class="cs-work${hits.length ? ' hl' : ''}${i % 2 ? ' flip' : ''}">
        <figure class="cs-pic"><img src="${esc(b.image.src)}" alt="${esc(b.image.alt)}" loading="lazy"></figure>
        <div class="cs-text">
          ${hits.length ? `<p class="margin-note">You came for: ${hits.map(esc).join(', ')}</p>` : ''}
          ${b.kicker ? `<p class="cs-kicker">${esc(b.kicker)}</p>` : ''}
          <h4>${b.title}</h4>
          ${b.paras.map((x) => `<p>${x}</p>`).join('')}
        </div>
      </section>`;
    }
    return '';
  };
  const rooms = d.parts
    .map((part, n) => {
      let w = 0;
      return `<section class="cs-room">
        <h3 class="cs-room-title"><span>${String(n + 1).padStart(2, '0')}</span>${esc(part.title)}</h3>
        ${part.blocks.map((b) => block(b, b.type === 'work' ? w++ : 0)).join('')}
      </section>`;
    })
    .join('');
  const kept = state.cards.includes(cs.id);
  show(
    `Museum · ${cs.year}`,
    cs.title,
    `${nightBar()}
     ${audioGuide(cs)}
     ${d.headline ? `<p class="cs-headline">${d.headline}</p>` : `<p class="lede">${esc(cs.oneLiner)}</p>`}
     <figure class="cs-hero-fig">
       <img class="cs-hero" src="${esc(cs.image)}" alt="${esc(cs.imageAlt)}">
       ${d.heroCaption ? `<figcaption>${esc(d.heroCaption)}</figcaption>` : ''}
     </figure>
     ${d.intro ? `<p class="cs-intro">${d.intro}</p>` : ''}
     <dl class="cs-wall-label">
       <div><dt>Role</dt><dd>${esc(cs.role)}</dd></div>
       ${(d.facts || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
     </dl>
     ${rooms}
     ${d.learned ? `<blockquote class="cs-learned"><small>What I learned</small><p>${d.learned}</p></blockquote>` : ''}
     <div class="shop">
       <p><strong>Museum shop.</strong> Postcards of this work, free. Send them to a colleague from the post office.</p>
       <button type="button" class="btn" data-act="take-card" data-id="${cs.id}" ${kept ? 'disabled' : ''}>${kept ? 'In your bag' : 'Take a postcard'}</button>
     </div>
     <div class="actions">
       <button type="button" class="btn" data-act="museum">Back to the hall</button>
       <button type="button" class="btn primary" data-ticket="${next.id}">Next exhibit: ${esc(next.short || next.title)} →</button>
     </div>`,
    cs.color,
    { night: true },
  );
}

// ── Studio (CV) ──
function meishiHTML() {
  return `<div class="meishi-card">
      <strong>${esc(site.name)}</strong>
      <span>${esc(site.tagline)}</span>
      <small>${esc(site.email)}<br>${esc(site.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</small>
    </div>`;
}

function handCard(then) {
  const el = $('#meishi');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return then();
  el.innerHTML = `<div class="meishi-scene">
      <div class="meishi-held">${meishiHTML()}<i class="hand l"></i><i class="hand r"></i></div>
      <p>“Here's my card.”</p>
    </div>`;
  el.classList.remove('go');
  pop(el, 2300);
  void el.offsetWidth;
  el.classList.add('go');
  setTimeout(then, 1900);
}

function studioPlace(p) {
  markSeen('cv');
  const first = !state.meishi;
  state.meishi = true;
  save();
  const hl = (list) => (list || '').split(' ').some((i) => state.interests.includes(i)) ? ' hl' : '';
  const s = studio;
  const render = () =>
    show(
      p.area,
      p.title,
      `<p>${esc(s.intro)}</p>
       <div class="studio">
         <section class="obj desk">
           <h3>${esc(s.desk.title)}</h3><p class="obj-note">${esc(s.desk.note)}</p>
           <ul class="notes">${s.desk.items.map((it, i) => `<li class="note${hl(it.interests)}" style="--tilt:${[-3, 2, -1, 3][i % 4]}deg">${esc(it.text)}</li>`).join('')}</ul>
         </section>
         <section class="obj line">
           <h3>${esc(s.line.title)}</h3><p class="obj-note">${esc(s.line.note)}</p>
           <ol class="pegged">${s.line.roles
             .map(
               (r, i) => `<li class="${hl(r.interests).trim()}" style="--tilt:${[2, -2, 1, -1][i % 4]}deg"><span class="when">${esc(r.when)}</span><strong>${esc(r.role)}</strong><em>${esc(r.where)}</em>${esc(r.line)}
                 ${r.points?.length || r.projects?.length ? `<details><summary>More</summary>${r.points?.length ? `<ul>${r.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${r.projects?.length ? `<b>${esc(r.projectsTitle || 'Projects')}</b><ul>${r.projects.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</details>` : ''}</li>`,
             )
             .join('')}</ol>
         </section>
         <section class="obj jar">
           <h3>${esc(s.jar.title)}</h3><p class="obj-note">${esc(s.jar.note)}</p>
           ${s.jar.groups.map((g, gi) => `<p class="jar-label">${esc(g.label)}</p><ul class="pencils">${g.tools.map((t, i) => `<li style="--c:${['#F04A23', '#A9B6EE', '#F6F2EA', '#A9B6EE', '#F04A23'][(gi + i) % 5]}">${esc(t)}</li>`).join('')}</ul>`).join('')}
         </section>
         <section class="obj sketchbook">
           <h3>${esc(s.sketchbook.title)}</h3><p class="obj-note">${esc(s.sketchbook.note)}</p>
           <ul>${s.sketchbook.items.map((it) => `<li class="${hl(it.interests).trim()}">${esc(it.text)}</li>`).join('')}</ul>
         </section>
         <section class="obj wall">
           <h3>${esc(s.wall.title)}</h3><p class="obj-note">${esc(s.wall.note)}</p>
           ${s.wall.items.map((it) => `<div class="frame"><span class="when">${esc(it.when)}</span><strong>${esc(it.text)}</strong><small>${esc(it.where)}</small>${it.line ? `<small>${esc(it.line)}</small>` : ''}</div>`).join('')}
         </section>
         <section class="obj shelf">
           <h3>${esc(s.shelf.title)}</h3><p class="obj-note">${esc(s.shelf.note)}</p>
           <ul class="spines">${s.shelf.items.map((it) => `<li><span class="when">${esc(it.when)}</span><strong>${esc(it.title)}</strong>${esc(it.text)}</li>`).join('')}</ul>
         </section>
         <section class="obj board">
           <h3>${esc(s.board.title)}</h3><p class="obj-note">${esc(s.board.note)}</p>
           <ul class="langs">${s.board.languages.map(([l, lv]) => `<li><span>${esc(l)}</span><b>${esc(lv)}</b></li>`).join('')}</ul>
           <ul class="certs">${s.board.certificates.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
         </section>
       </div>
       <h3>The card you got</h3>
       ${meishiHTML()}
       <ul class="links"><li><a href="${esc(site.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="${esc(site.behance)}" target="_blank" rel="noopener">Behance</a></li></ul>`,
      p.color,
    );
  if (first) handCard(render);
  else render();
}

function simplePlace(p) {
  markSeen(p.id);
  show(p.id === 'bench' ? 'You sit down on the bench' : p.area, p.title, p.body, p.color);
  for (const li of document.querySelectorAll('#panel-body [data-interests]')) {
    if (li.dataset.interests.split(' ').some((i) => state.interests.includes(i))) li.classList.add('hl');
  }
}

// ── Stamp stations ──
let stationFor = null;

/** Called when a curiosity is poked: open its card after the speech bubble. */
export function station(q) {
  if (!q.fact) return;
  clearTimeout(station.timer);
  station.timer = setTimeout(() => {
    if (!$('#panel').open) openStation(q);
  }, 1100);
}

let inked = false;
function openStation(q, fresh) {
  stationFor = q;
  inked = false;
  const has = !!state.prints[q.id]?.length;
  const tool = `<div class="stamp-tool${has ? ' used' : ''}" id="stamp-tool">
      <button type="button" class="rubber-btn" data-act="ink" ${has || !hasKit() ? 'disabled' : ''} aria-label="Press the stamp into the ink pad">
        <span class="handle"></span>
        <span class="rubber" style="--ink:${inkOf(q)}">${stampSVG(q, today(), { o: 1 })}</span>
      </button>
      <button type="button" class="inkpad" data-act="ink" ${has || !hasKit() ? 'disabled' : ''} aria-label="Ink pad"></button>
    </div>`;
  show(
    'Curiosity',
    q.name,
    `<div class="fact">
       <small>Did you know?</small>
       <p>${esc(q.fact)}</p>
     </div>
     ${hasKit()
       ? `<div class="station">
           ${tool}
           <div class="pp-sheet${has ? '' : ' waiting'}" id="sheet" role="button" tabindex="0" aria-label="A page of your festival pass">${sheetHTML(fresh)}</div>
         </div>
         <p class="small center" id="stamp-hint">${has ? 'Stamp collected. It\'s in your festival pass.' : 'Keep it? Press the stamp into the ink pad, then onto the page.'}</p>`
       : '<p class="small">There\'s a stamp here for your festival pass. Pick up a pass at the info stand on the pier.</p>'}
     <div class="actions"><button type="button" class="btn primary" data-act="close">${has ? 'Done' : 'Back to the islands'}</button></div>`,
    '#F04A23',
  );
}

function inkUp() {
  if (!stationFor || state.prints[stationFor.id]?.length) return;
  inked = true;
  $('#stamp-tool')?.classList.add('inked');
  $('#sheet')?.classList.add('ready');
  const h = $('#stamp-hint');
  if (h) h.textContent = 'Inked! Now press it anywhere on the page.';
}

function press(e) {
  const q = stationFor;
  const sheet = e.currentTarget;
  if (!q || state.prints[q.id]?.length) return;
  if (!inked) {
    const h = $('#stamp-hint');
    if (h) h.textContent = 'Ink first: press the stamp into the ink pad.';
    bump($('#stamp-tool'));
    return;
  }
  const r = sheet.getBoundingClientRect();
  const x = e.clientX ? ((e.clientX - r.left) / r.width) * 100 : 20 + Math.random() * 60;
  const y = e.clientY ? ((e.clientY - r.top) / r.height) * 100 : 20 + Math.random() * 60;
  state.prints[q.id] = [{ x: Math.max(12, Math.min(88, x)), y: Math.max(10, Math.min(90, y)), tilt: Math.round(-14 + Math.random() * 28), date: today() }];
  save();
  renderKit();
  bump($('#passport'));
  try {
    navigator.vibrate?.(25);
  } catch {}
  openStation(q, q.id);
}

// ── Post office ──
const routeLink = () => {
  const u = new URL(location.href);
  u.search = '';
  u.hash = state.interests.length ? `route-${state.interests.join('--')}` : '';
  return u.toString();
};
const exhibitLink = (id) => {
  const u = new URL(location.href);
  u.search = '';
  u.hash = `exhibit-${id}`;
  return u.toString();
};

function postOffice(p) {
  const full = stamped() === STATIONS.length;
  const cards = state.cards.map((id) => byId(caseStudies, id)).filter(Boolean);
  const mine = state.interests.map((id) => byId(interests, id)?.label).filter(Boolean);
  show(
    p.area,
    p.title,
    `${full ? `<details class="letter" open><summary>There's a letter waiting for you</summary><div class="letter-body">${site.letter}</div></details>` : ''}
     <div class="contacts">
       <div class="contact"><small>Email</small><strong>${esc(site.email)}</strong><button type="button" class="btn" data-act="copy" data-link="${esc(site.email)}">Copy</button></div>
       <a class="contact" href="${esc(site.linkedin)}" target="_blank" rel="noopener"><small>LinkedIn</small><strong>Say hi there</strong></a>
       <a class="contact" href="${esc(site.behance)}" target="_blank" rel="noopener"><small>Behance</small><strong>More of my work</strong></a>
     </div>
     <details class="quick-note">
       <summary class="btn">Just want to send a quick note? Write it here</summary>
       <form class="pc-form" id="pc-form">
         <div class="pc-lines">
           <label>Your message<textarea name="message" rows="4" required placeholder="Hi Veronika,"></textarea></label>
           <label>Your name<input name="name" autocomplete="name" required></label>
           <label>Your email, for my reply<input name="email" type="email" autocomplete="email" required></label>
         </div>
         <button class="btn primary" type="submit">Drop it in the postbox</button>
       </form>
       <p class="small" id="pc-status" role="status"></p>
     </details>
     <h3>Send your festival to a colleague</h3>
     ${cards.map((cs) => `<p class="share-row"><span>Postcard: ${esc(cs.short || cs.title)}</span><button type="button" class="btn" data-act="copy" data-link="${esc(exhibitLink(cs.id))}">Copy link</button></p>`).join('')}
     <p class="share-row"><span>${mine.length ? `The islands, with ${esc(mine.join(', '))} highlighted` : 'The whole festival'}</span><button type="button" class="btn" data-act="copy" data-link="${esc(routeLink())}">Copy link</button></p>`,
    p.color,
  );
}

async function sendPostcard(form) {
  const status = $('#pc-status');
  const data = Object.fromEntries(new FormData(form));
  const btn = form.querySelector('[type=submit]');
  if (!site.formKey) {
    status.innerHTML = `This postbox isn't connected yet. Copy your message and email it to <strong>${esc(site.email)}</strong>. <button type="button" class="btn" data-act="copy-msg">Copy message</button>`;
    return;
    return;
  }
  btn.disabled = true;
  status.textContent = 'Posting…';
  try {
    const r = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: site.formKey, subject: 'A postcard from your islands', from_name: data.name, ...data }),
    });
    const j = await r.json();
    if (!j.success) throw new Error(j.message);
    form.classList.add('posted');
    const t = new Date(Date.now() + 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    status.textContent = `Posted! The postman collects at ${t}. ${site.replyTime}`;
  } catch {
    btn.disabled = false;
    status.innerHTML = `The postbox jammed. Please email me at <strong>${esc(site.email)}</strong>. <button type="button" class="btn" data-act="copy-msg">Copy message</button>`;
  }
}

// ── Festival pass ──
function openPassport() {
  const img = portrait(look(), 110).toDataURL();
  const mine = state.interests.map((id) => byId(interests, id)?.label).filter(Boolean);
  const tickets = caseStudies
    .map((cs, i) => {
      const used = state.stubs.includes(cs.id);
      return used
        ? `<li class="stub" style="--card:${esc(cs.color)}; --tilt:${((i * 29) % 11) - 5}deg"><span>${esc(cs.short || cs.title)}</span><small>used</small></li>`
        : `<li><button type="button" class="t-whole" style="--card:${esc(cs.color)}" data-ticket="${cs.id}"><small>Admit one</small><strong>${esc(cs.short || cs.title)}</strong><span>No. ${ticketNo(cs)}</span></button></li>`;
    })
    .join('');
  const facts = STATIONS.filter((q) => state.prints[q.id]?.length)
    .map((q) => `<li><strong>${esc(q.name)}:</strong> ${esc(q.fact)}</li>`)
    .join('');
  show(
    'Art Islands Design Festival',
    'Festival pass',
    `<div class="passport">
       <div class="pp-page pp-id">
         <img src="${img}" alt="Your festival character">
         <dl>
           <dt>Pass holder</dt><dd>A curious visitor</dd>
           <dt>Leaflets</dt><dd>${mine.length ? mine.map(esc).join(', ') : 'None, just looking around'}</dd>
           <dt>Stamps</dt><dd>${stamped()} of ${STATIONS.length}</dd>
         </dl>
         <p class="not-travel">Festival pass. Not valid for international travel.</p>
       </div>
       <div class="pp-sheet">${sheetHTML() || '<p class="empty">No stamps yet. Curious spots around the islands have them.</p>'}</div>
     </div>
     <h3>Museum tickets</h3>
     <ul class="stubs">${tickets}</ul>
     <h3>Programme</h3>
     ${programmeHTML(true)}
     ${facts ? `<h3>What you found out about me</h3><ul class="stamp-notes">${facts}</ul>` : ''}
     ${state.meishi ? `<h3>In the back pocket</h3>${meishiHTML()}` : ''}`,
    '#1F3FD1',
  );
}

// The map has no marks any more: leaflets only highlight, they don't steer.
export function drawMarks() {}

// ── Wiring ──
export function openPlace(p) {
  if (p.id === 'stand') return state.standDone ? standAgain() : standLook();
  if (p.id === 'museum') return museum(p);
  if (p.id === 'cv') return studioPlace(p);
  if (p.id === 'post') return postOffice(p);
  return simplePlace(p);
}
export function openExhibit(id) {
  const cs = byId(caseStudies, id);
  if (cs) exhibit(cs);
}

export function closed() {
  stopPreview();
  unpop($('#torch'));
  $('#panel').classList.remove('night');
  stationFor = null;
  for (const a of document.querySelectorAll('#panel-body audio')) a.pause();
  if (shoesOff) {
    shoesOff = false;
    if (look().shoes !== 'none') api.toast(`You put your ${shoeName()} back on.`);
  }
  const f = onClose;
  onClose = null;
  f?.();
  if (hasKit() && !state.finale && allSeen()) {
    state.finale = true;
    save();
    setTimeout(finale, 500);
  }
}

function finale() {
  show(
    'Art Islands Design Festival',
    'You\'ve seen the whole festival!',
    `<div class="finale" aria-hidden="true">${caseStudies.map(ticketMini).join('')}</div>
     <p class="lede">All four exhibits, the studio, the talks and the bench. Now you know how I work.</p>
     <p>Stay as long as you like: there are still curiosities with stamps around the islands${stamped() < STATIONS.length ? ` (${STATIONS.length - stamped()} left)` : ''}. Or head to the post office to send your festival to a colleague, or a note to me.</p>
     <div class="actions">
       <button type="button" class="btn" data-act="close">Keep exploring</button>
       <button type="button" class="btn primary" data-go="post">To the post office</button>
     </div>`,
    '#F04A23',
  );
}

function copy(text, b, label) {
  const done = () => {
    b.textContent = label;
  };
  navigator.clipboard?.writeText(text).then(done, () => {
    b.textContent = 'Copy failed';
  });
}

function onPanelClick(e) {
  const b = e.target.closest('button, a');
  if (!b) return;
  const d = b.dataset;
  if (d.look) {
    state.look = { ...look(), [d.look]: d.val };
    save();
    for (const o of document.querySelectorAll(`[data-look="${d.look}"]`)) o.setAttribute('aria-pressed', o.dataset.val === d.val);
    return;
  }
  if (d.interest) {
    const has = state.interests.includes(d.interest);
    state.interests = has ? state.interests.filter((x) => x !== d.interest) : [...state.interests, d.interest].slice(0, 3);
    save();
    return syncPicks();
  }
  if (d.ticket) {
    return ticket(byId(caseStudies, d.ticket));
  }
  if (d.go) {
    api.close();
    return api.goTo(d.go);
  }
  switch (d.act) {
    case 'hop':
    case 'close':
      return api.close();
    case 'exhibits':
      api.close();
      return api.goTo('museum');
    case 'museum':
      return museum(byId(places, 'museum'));
    case 'ink':
      return inkUp();
    case 'slippers':
      shoesOff = true;
      return museum(byId(places, 'museum'));
    case 'lights': {
      state.lights = !state.lights;
      save();
      const cs = document.querySelector('[data-act="take-card"]')?.dataset.id;
      return cs ? exhibit(byId(caseStudies, cs)) : museum(byId(places, 'museum'));
    }
    case 'audio': {
      const a = document.querySelector('.audio-guide audio');
      if (!a) return;
      if (a.paused) a.play().catch(() => {});
      else a.pause();
      b.classList.toggle('playing', !a.paused);
      return;
    }
    case 'take-card':
      if (!state.cards.includes(d.id)) state.cards.push(d.id);
      save();
      b.textContent = 'In your bag';
      b.disabled = true;
      return;
    case 'random': {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      state.look = { creature: pick(looks.creature).id, hat: pick(looks.hat).id, shoes: pick(looks.shoes).id, color: pick(looks.color) };
      save();
      return standLook();
    }
    case 'look':
      return standLook();
    case 'to-interests':
      save();
      return standInterests();
    case 'just-looking':
      state.interests = [];
      return standHandover();
    case 'circle':
      return standHandover();
    case 'copy':
      return copy(d.link, b, 'Copied!');
    case 'copy-msg': {
      const f = document.querySelector('#pc-form');
      const v = f ? Object.fromEntries(new FormData(f)) : {};
      return copy(`${v.message || ''}\n\n${v.name || ''} ${v.email ? `<${v.email}>` : ''}`.trim(), b, 'Copied!');
    }
  }
}

export function initFestival(hooks) {
  api = hooks;
  const body = $('#panel-body');
  body.addEventListener('click', onPanelClick);
  body.addEventListener('click', (e) => {
    const sheet = e.target.closest('#sheet');
    if (sheet && stationFor) press({ currentTarget: sheet, clientX: e.clientX, clientY: e.clientY });
  });
  body.addEventListener('keydown', (e) => {
    const sheet = e.target.closest?.('#sheet');
    if (sheet && stationFor && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      press({ currentTarget: sheet });
    }
  });
  body.addEventListener('submit', (e) => {
    if (e.target.id !== 'pc-form') return;
    e.preventDefault();
    sendPostcard(e.target);
  });
  // The night-tour torch follows the pointer
  addEventListener('pointermove', (e) => {
    const t = $('#torch');
    t.style.setProperty('--mx', `${e.clientX}px`);
    t.style.setProperty('--my', `${e.clientY}px`);
  });
  $('#passport').addEventListener('click', openPassport);
  renderKit();
}

/** First thing a visitor sees. */
export function welcome() {
  if (sharedExhibit) return openExhibit(sharedExhibit.id);
  if (!state.introSeen || sharedRoute.length) return intro();
}
