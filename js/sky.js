// The islands have the real weather of Naoshima, from Open-Meteo, and the
// time of day follows the visitor's own clock. If the weather can't be
// fetched, the sky stays clear.
//
// For trying it out: add #sky-rain, #sky-snow, #sky-fog, #sky-cloudy,
// #sky-night, #sky-dusk (or combine them, #sky-rain-night) to the address.

const NAOSHIMA = { lat: 34.46, lon: 133.99 };

// Open-Meteo weather codes → what we draw
const KIND = (code) =>
  code == null ? 'clear'
  : code <= 1 ? 'clear'
  : code <= 3 ? 'cloudy'
  : code <= 48 ? 'fog'
  : code <= 67 || (code >= 80 && code <= 82) || code >= 95 ? 'rain'
  : 'snow';

const LABEL = { clear: 'Clear sky', cloudy: 'Cloudy', fog: 'Foggy', rain: 'Rain', snow: 'Snow' };

export const sky = { available: false, wind: 0, kind: 'clear', phase: 'day', label: '', forced: false };

function phaseOf(h) {
  if (h >= 21 || h < 5) return 'night';
  if (h >= 18 || h < 7) return 'dusk';
  return 'day';
}

function forced() {
  const tokens = (location.hash.startsWith('#sky-') ? location.hash.slice(5) : new URLSearchParams(location.search).get('sky') || '').split('-');
  const out = {};
  for (const t of tokens) {
    if (LABEL[t]) out.kind = t;
    if (t === 'night' || t === 'dusk' || t === 'day') out.phase = t;
  }
  return out;
}

function tick() {
  const f = forced();
  sky.phase = f.phase || phaseOf(new Date().getHours());
  if (f.kind) sky.kind = f.kind;
  sky.forced = !!(f.kind || f.phase);
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  sky.label = `${LABEL[sky.kind]} · ${time}`;
}

export async function startSky(onChange) {
  tick();
  onChange?.();
  setInterval(() => {
    tick();
    onChange?.();
  }, 30000);
  addEventListener('hashchange', () => {
    tick();
    onChange?.();
  });
  if (forced().kind) return;
  async function weather() {
    const { lat, lon } = NAOSHIMA;
    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), 6000);
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code,wind_speed_10m`, { signal: ctrl.signal });
      if (!r.ok) throw Error('Weather unavailable');
      const j = await r.json();
      if (!Number.isInteger(j.current?.weather_code)) throw Error('Missing observation');
      sky.available = true;
      sky.kind = KIND(j.current.weather_code);
      sky.wind = j.current.wind_speed_10m || 0;
    } catch {
      sky.available = false;
      sky.wind = 0;
      sky.kind = 'clear';
    } finally {
      clearTimeout(timeout);
    }
    tick();
    onChange?.();
  }
  let last=0;
  function refresh(){
    if(document.hidden||Date.now()-last<900000)return
    last=Date.now();weather()
  }
  refresh()
  document.addEventListener('visibilitychange',refresh)
  setInterval(refresh,900000)
}

export const isNight = () => sky.phase === 'night' || (sky.phase === 'dusk' && new Date().getHours() >= 19);

// ── Drawing (screen space, over the world) ──
const drops = [];
let shade = null;

/**
 * lights: [{ x, y, r }] in screen pixels, places that glow at night.
 */
export function drawSky(c, w, h, dt, lights, reduced) {
  const { kind, phase } = sky;
  c.save();
  if (kind === 'cloudy' || kind === 'rain' || kind === 'snow') {
    c.fillStyle = kind === 'cloudy' ? 'rgba(110,120,140,0.16)' : 'rgba(80,95,125,0.24)';
    c.fillRect(0, 0, w, h);
  }
  if (kind === 'fog') {
    c.fillStyle = 'rgba(245,244,240,0.42)';
    c.fillRect(0, 0, w, h);
  }
  if (phase !== 'day') {
    // dark wash with warm holes where the lanterns are
    if (!shade || shade.width !== w || shade.height !== h) {
      shade = document.createElement('canvas');
      shade.width = w;
      shade.height = h;
    }
    const s = shade.getContext('2d');
    s.globalCompositeOperation = 'source-over';
    s.clearRect(0, 0, w, h);
    s.fillStyle = phase === 'night' ? 'rgba(16,20,58,0.58)' : 'rgba(120,60,110,0.22)';
    s.fillRect(0, 0, w, h);
    if (phase === 'night') {
      s.globalCompositeOperation = 'destination-out';
      for (const l of lights) {
        const g = s.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
        g.addColorStop(0, 'rgba(0,0,0,0.85)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        s.fillStyle = g;
        s.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
      }
    }
    c.drawImage(shade, 0, 0);
    if (phase === 'night') {
      c.globalCompositeOperation = 'lighter';
      for (const l of lights) {
        const g = c.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r * 0.7);
        g.addColorStop(0, 'rgba(255,190,90,0.28)');
        g.addColorStop(1, 'rgba(255,190,90,0)');
        c.fillStyle = g;
        c.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
      }
      c.globalCompositeOperation = 'source-over';
    }
    if (phase === 'dusk') {
      c.fillStyle = 'rgba(255,140,60,0.10)';
      c.fillRect(0, 0, w, h);
    }
  }
  c.restore();
  precipitation(c,w,h,dt,reduced);
}

// The collage uses the same drops as the original game on unfiltered paper.
export function precipitation(c,w,h,dt,reduced) {
  const {kind}=sky;
  c.save();
  if ((kind === 'rain' || kind === 'snow') && !reduced) {
    const want = Math.round((w * h) / (kind === 'rain' ? 5000 : 9000));
    while (drops.length < want) drops.push({ x: Math.random() * w, y: Math.random() * h, v: 0.6 + Math.random() * 0.6, p: Math.random() * 6 });
    drops.length = Math.min(drops.length, want);
    c.strokeStyle = 'rgba(235,242,255,0.6)';
    c.fillStyle = 'rgba(255,255,255,0.9)';
    c.lineWidth = 1.4;
    c.beginPath();
    for (const d of drops) {
      if (kind === 'rain') {
        d.y += 900 * d.v * dt;
        d.x -= 120 * d.v * dt;
        c.moveTo(d.x, d.y);
        c.lineTo(d.x + 5, d.y - 16 * d.v);
      } else {
        d.y += 50 * d.v * dt;
        d.p += dt;
        d.x += Math.sin(d.p) * 20 * dt;
      }
      if (d.y > h + 20 || d.x > w + 110) {
        d.y = -20;
        d.x = Math.random() * (w + 100);
      }
      if (d.x < -20) d.x = w + 10;
    }
    c.stroke();
    if (kind === 'snow') {
      for (const d of drops) {
        c.beginPath();
        c.arc(d.x, d.y, 1.6 + d.v * 1.4, 0, Math.PI * 2);
        c.fill();
      }
    }
  }
  c.restore();
}
