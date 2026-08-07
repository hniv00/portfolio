/* <image-slot> — read-only port of the Claude Design image slot.
 *
 * Resolution order for each slot:
 *   1. images/<id>.webp|png|jpg (the convention used by this site)
 *   2. the element's `src` attribute
 * Falls back to a styled placeholder when nothing resolves.
 *
 * Supported attributes (same contract as the design-time component):
 *   id, shape ('rect'|'rounded'|'circle'|'pill'), radius, mask,
 *   fit ('cover'|'contain'|'fill'), position, placeholder, src
 */
(() => {
  const EXTS = ['webp', 'png', 'jpg', 'jpeg'];

  function probe(url) {
    return new Promise((res) => {
      const im = new Image();
      im.onload = () => res(url);
      im.onerror = () => res(null);
      im.src = url;
    });
  }

  // -> { u, s, x, y } | null
  async function resolve(el) {
    const id = el.id;
    if (id) {
      for (const ext of EXTS) {
        const hit = await probe(`images/${id}.${ext}`);
        if (hit) return { u: hit, s: 1, x: 0, y: 0 };
      }
    }
    const src = el.getAttribute('src');
    if (src && await probe(src)) return { u: src, s: 1, x: 0, y: 0 };
    return null;
  }

  const stylesheet =
    ':host{display:inline-block;position:relative;vertical-align:top}' +
    '.frame{position:absolute;inset:0;overflow:hidden;background:linear-gradient(135deg,#1c1c1f,#111113)}' +
    '.frame img{position:absolute;max-width:none;transform:translate(-50%,-50%);display:none;' +
    '  -webkit-user-drag:none;user-select:none}' +
    '.empty{position:absolute;inset:0}' +
    '.empty .stripes{position:absolute;inset:0;' +
    '  background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.04) 0 18px,transparent 18px 40px)}' +
    '.empty .cap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;' +
    '  text-align:center;padding:18px;font:400 10px/1.7 "Work Sans",system-ui,sans-serif;' +
    '  letter-spacing:.28em;text-transform:uppercase;color:rgba(235,235,240,.32)}';

  class ImageSlot extends HTMLElement {
    static get observedAttributes() {
      return ['shape', 'radius', 'mask', 'fit', 'position', 'placeholder', 'src', 'id'];
    }

    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML =
        '<style>' + stylesheet + '</style>' +
        '<div class="frame" part="frame">' +
        '  <img part="image" alt="" draggable="false">' +
        '  <div class="empty" part="empty"><div class="stripes"></div><div class="cap"></div></div>' +
        '</div>';
      this._frame = root.querySelector('.frame');
      this._img = root.querySelector('img');
      this._empty = root.querySelector('.empty');
      this._cap = root.querySelector('.cap');
      this._view = { s: 1, x: 0, y: 0 };
      this._img.addEventListener('load', () => this._applyView());
    }

    connectedCallback() {
      this._ro = new ResizeObserver(() => this._applyView());
      this._ro.observe(this);
      this._render();
      resolve(this).then((v) => {
        if (!v || !this.isConnected) return;
        this._view = { s: v.s, x: v.x, y: v.y };
        this._img.src = v.u;
        this._img.style.display = 'block';
        this._empty.style.display = 'none';
        this._applyView();
      });
    }

    disconnectedCallback() {
      if (this._ro) { this._ro.disconnect(); this._ro = null; }
    }

    attributeChangedCallback() { if (this.shadowRoot) this._render(); }

    _render() {
      const mask = this.getAttribute('mask');
      const shape = (this.getAttribute('shape') || 'rounded').toLowerCase();
      let radius = '';
      if (shape === 'circle') radius = '50%';
      else if (shape === 'pill') radius = '9999px';
      else if (shape === 'rounded') {
        const n = parseFloat(this.getAttribute('radius'));
        radius = (Number.isFinite(n) ? n : 12) + 'px';
      }
      this._frame.style.borderRadius = mask ? '' : radius;
      this._frame.style.clipPath = mask || '';
      this._cap.textContent = this.getAttribute('placeholder') || '';
      this._applyView();
    }

    // Cover baseline + stored crop, all in frame-% (same math as the
    // design-time component, minus the editing) so exported crops render
    // identically and survive responsive resizes.
    _applyView() {
      const fit = this.getAttribute('fit') || 'cover';
      const iw = this._img.naturalWidth, ih = this._img.naturalHeight;
      const fw = this.clientWidth, fh = this.clientHeight;
      if (fit !== 'cover' || !iw || !ih || !fw || !fh) {
        this._img.style.width = '100%';
        this._img.style.height = '100%';
        this._img.style.left = '50%';
        this._img.style.top = '50%';
        this._img.style.objectFit = fit;
        this._img.style.objectPosition = this.getAttribute('position') || '50% 50%';
        return;
      }
      const k = Math.max(fw / iw, fh / ih) * this._view.s;
      this._img.style.width = (iw * k / fw * 100) + '%';
      this._img.style.height = (ih * k / fh * 100) + '%';
      this._img.style.left = (50 + this._view.x) + '%';
      this._img.style.top = (50 + this._view.y) + '%';
      this._img.style.objectFit = '';
    }
  }

  if (!customElements.get('image-slot')) {
    customElements.define('image-slot', ImageSlot);
  }
})();
