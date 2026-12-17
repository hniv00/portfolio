// The visitor's avatar: a creature, something on its head, something on its feet.
// Drawn facing right; flipped when moving left. Everything is plain canvas paths
// so the avatar can be drawn in the world, in the builder and in the passport.

import { C, INK, PAPER, crayon, drawBike } from './sketch.js';

export const DEFAULT_LOOK = { creature: 'bird', hat: 'beanie', shoes: 'sneakers', color: '#F04A23' };

function paint(c, color) {
  c.fillStyle = color;
  c.globalAlpha = 0.6;
  c.fill();
  c.globalAlpha = 1;
  c.fillStyle = crayon(c, color, 0.2);
  c.fill();
}

function ell(c, x, y, rx, ry, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
}

function solid(c, color) {
  c.fillStyle = PAPER;
  c.fill();
  paint(c, color);
  c.stroke();
}

// ── Feet ──
function shoe(c, x, y, type, color) {
  c.save();
  c.lineWidth = 1.6;
  c.strokeStyle = INK;
  if (type === 'sneakers') {
    c.beginPath();
    c.roundRect(x - 4, y - 4, 10, 5, [3, 3, 1, 1]);
    c.fillStyle = C.white;
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(x - 1, y - 3);
    c.lineTo(x + 3, y - 1);
    c.strokeStyle = color;
    c.lineWidth = 1.8;
    c.stroke();
  } else if (type === 'geta') {
    c.fillStyle = '#1A1A1A';
    c.beginPath();
    c.rect(x - 5, y - 3, 11, 2.6);
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(x - 3, y);
    c.lineTo(x - 3, y + 2.4);
    c.moveTo(x + 3, y);
    c.lineTo(x + 3, y + 2.4);
    c.stroke();
    c.beginPath();
    c.moveTo(x - 2, y - 3);
    c.lineTo(x + 0.5, y - 6);
    c.lineTo(x + 3, y - 3);
    c.strokeStyle = color;
    c.stroke();
  } else if (type === 'boots') {
    c.beginPath();
    c.roundRect(x - 3.5, y - 9, 7, 9, 1.5);
    c.roundRect(x - 3.5, y - 4, 10, 4, 2);
    c.fillStyle = INK;
    c.fill();
    c.stroke();
  }
  c.restore();
}

// ── Heads ──
function hat(c, h, type, color) {
  const { x, y, r } = h;
  c.save();
  c.strokeStyle = INK;
  c.lineWidth = 2;
  if (type === 'beanie') {
    c.beginPath();
    c.arc(x - 1, y - 4, r + 1, Math.PI * 1.02, Math.PI * 1.98);
    c.closePath();
    paint(c, color);
    c.stroke();
    c.beginPath();
    c.rect(x - r - 1.5, y - 6, r * 2 + 1, 5);
    paint(c, color);
    c.stroke();
    ell(c, x - 2, y - r - 13 + 4, 4.5, 4.5);
    paint(c, color);
    c.stroke();
  } else if (type === 'straw') {
    ell(c, x, y - r * 0.55, r * 2, 4);
    paint(c, '#E4DCCB');
    c.stroke();
    c.beginPath();
    c.ellipse(x, y - r * 0.6, r * 0.95, r * 0.95, 0, Math.PI, 0);
    c.closePath();
    paint(c, '#E4DCCB');
    c.stroke();
    c.beginPath();
    c.rect(x - r * 0.95, y - r * 0.6 - 4, r * 1.9, 4);
    paint(c, color);
    c.stroke();
  } else if (type === 'bucket') {
    c.beginPath();
    c.moveTo(x - r - 5, y - 2);
    c.lineTo(x - r + 1, y - r - 4);
    c.quadraticCurveTo(x, y - r - 8, x + r - 1, y - r - 4);
    c.lineTo(x + r + 5, y - 2);
    c.closePath();
    paint(c, color);
    c.stroke();
    c.beginPath();
    c.moveTo(x - r + 0, y - 6);
    c.lineTo(x + r, y - 6);
    c.lineWidth = 1.2;
    c.stroke();
  } else if (type === 'band') {
    c.beginPath();
    c.rect(x - r - 0.5, y - r * 0.55, r * 2 + 1, 4.5);
    c.fillStyle = C.white;
    c.fill();
    c.stroke();
    ell(c, x, y - r * 0.55 + 2.2, 2.2, 2.2);
    c.fillStyle = C.red;
    c.fill();
    c.beginPath();
    c.moveTo(x - r, y - r * 0.4);
    c.lineTo(x - r - 9, y - r * 0.4 - 4);
    c.moveTo(x - r, y - r * 0.3);
    c.lineTo(x - r - 8, y + 1);
    c.lineWidth = 2.4;
    c.strokeStyle = color;
    c.stroke();
  }
  c.restore();
}

// ── Creatures ──
// legs(c, step, look): drawn at ground level before lifting the body.
// body(c): drawn with the body's bottom at y ≈ 0; returns the head (x, y, r).
const CREATURES = {
  bird: {
    lift: 6,
    legs(c, step, look) {
      c.strokeStyle = C.orange;
      c.beginPath();
      c.moveTo(-4, -10);
      c.lineTo(-5 + step, 0);
      c.moveTo(5, -10);
      c.lineTo(5 - step, 0);
      c.stroke();
      c.strokeStyle = INK;
      shoe(c, -5 + step, 0, look.shoes, look.color);
      shoe(c, 5 - step, 0, look.shoes, look.color);
    },
    body(c) {
      c.beginPath();
      c.moveTo(-14, -14);
      c.lineTo(-28, -8);
      c.lineTo(-24, -18);
      c.closePath();
      paint(c, C.grey);
      c.stroke();
      ell(c, 0, -16, 18, 15);
      solid(c, C.grey);
      ell(c, -3, -15, 11, 8);
      c.fillStyle = C.white;
      c.fill();
      c.stroke();
      c.lineWidth = 1.4;
      c.beginPath();
      for (let i = 0; i < 3; i++) c.arc(-9 + i * 5, -15, 2.4, Math.PI, 0);
      c.stroke();
      c.lineWidth = 2.4;
      ell(c, 11, -31, 9.5, 9.5);
      solid(c, C.grey);
      c.beginPath();
      c.moveTo(19, -33);
      c.lineTo(27, -30);
      c.lineTo(19, -28);
      c.closePath();
      c.fillStyle = C.marigold;
      c.fill();
      c.lineWidth = 1.6;
      c.stroke();
      ell(c, 14, -33, 1.6, 1.6);
      c.fillStyle = INK;
      c.fill();
      ell(c, 11, -27, 3, 2);
      c.fillStyle = C.blush;
      c.fill();
      return { x: 11, y: -31, r: 9.5 };
    },
  },
  tanuki: {
    lift: 5,
    legs(c, step, look) {
      c.lineWidth = 4;
      c.strokeStyle = '#1A1A1A';
      c.beginPath();
      c.moveTo(-6, -8);
      c.lineTo(-6 + step, 0);
      c.moveTo(6, -8);
      c.lineTo(6 - step, 0);
      c.stroke();
      c.lineWidth = 2.4;
      c.strokeStyle = INK;
      shoe(c, -6 + step, 0, look.shoes, look.color);
      shoe(c, 6 - step, 0, look.shoes, look.color);
    },
    body(c) {
      // striped tail
      ell(c, -21, -12, 10, 6.5, -0.4);
      solid(c, '#EFEAE0');
      c.save();
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-24, -18);
      c.lineTo(-20, -7);
      c.moveTo(-29, -15);
      c.lineTo(-26, -6);
      c.stroke();
      c.restore();
      ell(c, 0, -15, 17, 15);
      solid(c, '#EFEAE0');
      ell(c, 5, -12, 9, 9);
      c.fillStyle = '#F6F2EA';
      c.fill();
      // head
      ell(c, 5, -41, 3.5, 3.5);
      solid(c, '#1A1A1A');
      ell(c, 17, -40, 3.5, 3.5);
      solid(c, '#1A1A1A');
      ell(c, 11, -31, 11, 10);
      solid(c, '#EFEAE0');
      ell(c, 14, -31, 7, 3.6);
      c.fillStyle = '#1A1A1A';
      c.fill();
      ell(c, 16, -31.5, 1.4, 1.4);
      c.fillStyle = C.white;
      c.fill();
      ell(c, 19, -27, 4.2, 3);
      c.fillStyle = '#F6F2EA';
      c.fill();
      ell(c, 22.5, -27.5, 1.6, 1.3);
      c.fillStyle = INK;
      c.fill();
      return { x: 11, y: -32, r: 10 };
    },
  },
  deer: {
    lift: 12,
    legs(c, step, look) {
      c.lineWidth = 2.6;
      c.strokeStyle = '#1A1A1A';
      c.beginPath();
      for (const [x, s] of [[-11, 1], [-6, -1], [7, -1], [12, 1]]) {
        c.moveTo(x, -14);
        c.lineTo(x + step * s, 0);
      }
      c.stroke();
      c.strokeStyle = INK;
      c.lineWidth = 2.4;
      for (const [x, s] of [[-11, 1], [-6, -1], [7, -1], [12, 1]]) shoe(c, x + step * s, 0, look.shoes, look.color);
    },
    body(c) {
      ell(c, -18, -13, 4, 4.5);
      c.fillStyle = C.white;
      c.fill();
      c.stroke();
      ell(c, 0, -10, 19, 10);
      solid(c, '#EFEAE0');
      c.fillStyle = C.white;
      for (const [x, y] of [[-8, -13], [-2, -15], [4, -12], [-12, -8], [9, -15]]) {
        ell(c, x, y, 1.6, 1.6);
        c.fill();
      }
      // neck
      c.beginPath();
      c.moveTo(10, -16);
      c.lineTo(14, -28);
      c.lineTo(20, -26);
      c.lineTo(17, -12);
      c.closePath();
      solid(c, '#EFEAE0');
      // ear, head, snout
      ell(c, 11, -37, 5, 2.4, -0.5);
      solid(c, '#EFEAE0');
      ell(c, 17, -31, 7, 6);
      solid(c, '#EFEAE0');
      ell(c, 23, -29, 4, 3);
      c.fillStyle = '#F7B3A0';
      c.fill();
      ell(c, 26, -30, 1.4, 1.2);
      c.fillStyle = INK;
      c.fill();
      ell(c, 18, -33, 1.5, 1.5);
      c.fill();
      return { x: 17, y: -32, r: 7 };
    },
  },
};

/**
 * Draw the avatar at p.x, p.y.
 * p: { x, y, flip, moving, onWater, bike, dist }
 */
export function drawAvatar(c, p, t, look = DEFAULT_LOOK, reduced = false) {
  const kind = CREATURES[look.creature] || CREATURES.bird;
  const moving = p.moving && !reduced;
  const riding = p.bike && !p.onWater;
  const hop = moving && !p.onWater && !riding ? Math.abs(Math.sin(t * 11)) * 4 : 0;
  c.save();
  c.translate(p.x, p.y);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  if (p.onWater) {
    c.strokeStyle = 'rgba(251,248,243,0.85)';
    c.lineWidth = 2.5;
    const r = reduced ? 0 : (t * 0.8) % 1;
    ell(c, 0, 0, 30 + r * 14, 7 + r * 3);
    c.globalAlpha = 1 - r;
    c.stroke();
    c.globalAlpha = 1;
    c.rotate(reduced ? 0 : Math.sin(t * 2.4) * 0.05);
  } else if (!p.noShadow) {
    c.fillStyle = 'rgba(29,27,30,0.15)';
    ell(c, 0, 0, riding ? 28 : 18, 5);
    c.fill();
  }
  if (p.flip) c.scale(-1, 1);

  c.strokeStyle = INK;
  c.lineWidth = 2.4;
  if (p.onWater) {
    if (p.bike) {
      c.save();
      c.translate(-14, -19);
      c.scale(0.6, 0.6);
      drawBike(c, C.cobalt, 0);
      c.restore();
    }
    c.beginPath();
    c.moveTo(-32, -16);
    c.lineTo(32, -16);
    c.lineTo(22, 2);
    c.lineTo(-24, 2);
    c.closePath();
    paint(c, C.orange);
    c.strokeStyle = INK;
    c.lineWidth = 2.4;
    c.stroke();
    c.strokeStyle = C.white;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-26, -8);
    c.lineTo(26, -8);
    c.stroke();
    c.strokeStyle = INK;
    c.lineWidth = 2.4;
    c.translate(0, -12);
  } else if (riding) {
    drawBike(c, C.cobalt, p.dist / 10);
    const a = reduced ? 0 : p.dist / 10;
    c.strokeStyle = C.orange;
    c.beginPath();
    c.moveTo(-3, -30);
    c.lineTo(Math.cos(a) * 5, -10 + Math.sin(a) * 5);
    c.moveTo(1, -30);
    c.lineTo(-Math.cos(a) * 5, -10 - Math.sin(a) * 5);
    c.stroke();
    c.strokeStyle = INK;
    c.translate(-4, -26);
  } else {
    const step = moving ? Math.sin(t * 22) * 3 : 0;
    kind.legs(c, step, look);
    c.translate(0, -kind.lift - hop);
  }

  c.strokeStyle = INK;
  c.lineWidth = 2.4;
  const head = kind.body(c);
  hat(c, head, look.hat, look.color);
  c.restore();
}

/** Render the avatar into a small canvas (for the builder and the passport). */
export function portrait(look, size = 140, t = 0, moving = false) {
  const cv = document.createElement('canvas');
  drawPortrait(cv, look, size, t, moving);
  return cv;
}

export function drawPortrait(cv, look, size = 140, t = 0, moving = false) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = size * dpr;
  cv.height = size * dpr;
  const c = cv.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, size, size);
  const k = size / 70;
  c.scale(k, k);
  drawAvatar(c, { x: 33, y: 60, moving }, t, look);
}
