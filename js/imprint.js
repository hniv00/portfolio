// Original festival stamp blocks, shared by the map and pass.
const S = 'fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"';
const MOTIF = {
  cat: `<path ${S} d="M33 66c0-14 6-22 17-22s17 8 17 22c-6 4-28 4-34 0z"/><path ${S} d="M36 50l2-14 9 9M64 50l-2-14-9 9"/><circle cx="44" cy="56" r="2.2" fill="currentColor"/><circle cx="56" cy="56" r="2.2" fill="currentColor"/>`,
  pumpkin: `<ellipse ${S} cx="50" cy="56" rx="18" ry="14"/><path ${S} d="M50 42c-6 6-6 22 0 28M50 42c6 6 6 22 0 28M50 42v-6l5-3"/>`,
  dots: `<ellipse ${S} cx="50" cy="56" rx="18" ry="14"/><path ${S} d="M50 42v-6"/>${[[42, 50], [52, 48], [60, 56], [46, 60], [56, 64], [40, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="currentColor"/>`).join('')}`,
  heart: `<path ${S} d="M50 68C30 56 32 40 42 40c4 0 7 3 8 6 1-3 4-6 8-6 10 0 12 16-8 28z"/><path ${S} d="M28 56h8l3-6 4 10 3-4h4"/>`,
  can: `<rect ${S} x="40" y="38" width="20" height="32" rx="4"/><path ${S} d="M40 48h20M40 60h20M46 34h8"/>`,
  lighthouse: `<path ${S} d="M43 70l3-26h8l3 26zM44 44h12l-2-8h-8zM50 30v6M36 36l-6-3M64 36l6-3"/><path ${S} d="M45 56h10"/>`,
  gate: `<path ${S} d="M32 40c12 3 24 3 36 0M36 48h28M40 40v30M60 40v30"/>`,
  telescope: `<path ${S} d="M34 42l20-5 4 13-20 5zM54 36l9-3 5 18-9 2zM48 53v8M48 61l-9 10M48 61l9 10"/>`,
  cup: `<path ${S} d="M36 50h26v8c0 8-6 12-13 12s-13-4-13-12zM62 52c6 0 6 8 0 8"/><path ${S} d="M44 44c-3-3 3-5 0-9M52 44c-3-3 3-5 0-9"/>`,
};

export function stampSVG(q, date, { tilt = 0, ink, o = 0.9, cls = '' } = {}) {
  const [y, m, d] = (date||'').split('-');
  const name = q.name.toUpperCase();
  return `<svg class="stamp-ink ${cls}" viewBox="0 0 100 100" style="--tilt:${tilt}deg; --ink:${ink}; --o:${o}" aria-hidden="true">
    <g>
      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="3.6"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <text x="50" y="24" text-anchor="middle" font-size="6.8" letter-spacing=".75">DESIGN ISLANDS</text>
      ${MOTIF[q.motif] || MOTIF.heart}
      <text x="50" y="78" text-anchor="middle" font-size="${name.length > 10 ? 5.5 : 6.6}">${name}</text>
      <text x="50" y="87" text-anchor="middle" font-size="6">${date?d+'.'+m+'.'+y.slice(2):''}</text>
    </g>
  </svg>`;
}
