# Veronika Hniličková — Product Design Portfolio

A static portfolio site. The landing page is a 3D helix carousel of project
cards, rendered with per-column homography warping; each card opens a full case
study.

**Live site:** _add your GitHub Pages URL here once deployed_

## Case studies

| Page | Project |
|---|---|
| `index.html` | Landing page — 3D helix carousel |
| `mingly.html` | Inclusive dating app (non-profit, master's thesis) |
| `nordic-bank.html` | Nordic banking system |
| `adintelligence.html` | Advertisement data analytics platform |
| `booxy.html` | Booxy reading app |
| `egov-justice.html` | Online eGovernmental portal |

## Running locally

No build step — it's plain HTML, CSS and JS. Serve the folder over HTTP
(opening `index.html` via `file://` will not work, because the image loader
uses `fetch`):

```bash
python3 -m http.server 4173
```

Then visit <http://localhost:4173>.

## How images work

Every image is a **WebP file in `images/`, named after its slot id**. That is
the only rule.

Case study pages declare slots as custom elements:

```html
<image-slot id="ai-hero" ...></image-slot>
```

`image-slot.js` resolves `<id>` against `images/<id>.<ext>`, trying `webp`,
`png`, `jpg`, `jpeg` in that order, and shows a styled placeholder until the
image loads. To swap an image, drop a replacement file into `images/` under the
matching name — no markup changes needed.

The landing page loads the five `*-hero` images directly for its card art
(see `preloadArt()` in `index.html`).

Source images are downscaled and encoded to WebP before committing — full
resolution is wasted bytes at the sizes these render:

```bash
cwebp -q 82 -resize 2400 0 source.png -o images/ai-hero.webp   # heroes
cwebp -q 82 -resize 1600 0 source.png -o images/ai-work1.webp  # work images
```

## Dependencies

None at runtime. The site is fully self-contained — no CDN calls, so it renders
identically offline and cannot break when a third party goes down.

- `fonts/` — Work Sans (variable, latin + latin-ext) and Nyght Serif, self-hosted.
  `latin-ext` is required for Czech diacritics.
- `fonts.css` — the `@font-face` declarations.
- `vendor/gsap.min.js` — GSAP 3.12.5, used by the carousel animation.

## Deploying to GitHub Pages

Push to GitHub, then in **Settings → Pages** set the source to the `main`
branch, root folder. `.nojekyll` is already present, which stops Jekyll from
ignoring files and directories it would otherwise skip.

---

© Veronika Hniličková. Case study content and imagery are not licensed for reuse.
Client work is presented anonymised or abstracted.
