# Design Islands Festival

The collage edition runs from `index.html`. Serve this directory over HTTP, for example with `python3 -m http.server 8000`, then open http://localhost:8000/. The older Ink & Riso implementation is described below for reference. It uses a different entry point and content flow.

## Collage edition

- Go directly to `#map`, `#museum`, `#studio`, `#post`, `#pass`, or to a case study at `/ad-intelligence/`, `/nordic-bank/`, `/egov-justice/` or `/mingly/`. The names live in `js/titles.js`. Each has a folder with the same name, whose `index.html` holds its share preview and opens the case study. Old `#case0` through `#case3` links still work. All work stays accessible without collecting stamps.
- Choosing a character takes you to the pier and onto the map. A stamped pass slides into Menu. It never blocks the map. With reduced motion the visitor gets a still pass. Menu lists each portfolio section with its location. The map controls float above the bottom edge.
- The pass links to the four case studies in the museum, the island map and the festival guide. Each unused stamp shows where to find its story. Replaying the ferry returns the character to the pier without clearing the collection.
- Art direction. Use warm monochrome photographic cutouts for people, buildings and vehicles. Use printed paper for scenery and large areas of colour. Use simple shapes for route lines, controls, seals and weather symbols. Motion follows the paper cutouts in short steps. Keep texture inside each piece. The boarding screen, arrival film and map share a single ferry print.
- The studio and post office share the same contact card. Both show the email address, LinkedIn profile and a downloadable vCard. The email link contains only the address. Museum tickets lead to exhibitions with a project question, image viewer and shortcuts to work and outcomes. When replacing a print, update its intrinsic dimensions in `js/exhibition.js` to keep these shortcuts stable.
- The opening scene loads the ferry and two WebP character plates. Other scenes request buildings, objects and project images when needed. The older PNG sheets are source references only. The horizon, paper and ink are drawn in `js/landing.js` and `js/paper.js`.
- Bike rental is separate from the seven stamps. To collect one, tap a curiosity and tap **Stamp your pass** once to print its mark. Prints keep their local date in the visitor’s browser. Visitors can also stamp a previously discovered item from their pass.
- Weather uses the existing Open-Meteo request for the island coordinates. The clock follows the visitor. Test the map at `/?sky=rain-night#map` or `/?sky=snow-dusk#map`. A failed request leaves the artwork clear and marks the weather as unavailable.
- For each item in `caseStudies` in `js/content.js`, set `audio` to the recording path and `audioScript` to the matching transcript. The default scripts live in `js/guides.js`. If there is no recording the visitor can use browser speech synthesis when supported. A transcript is always available.

---

## Previous Ink & Riso prototype


A portfolio you can visit like a small art festival on a few hand-drawn islands.

**Prototype v2 of the "Festival passport" concept.** The visual style is a provisional **Ink & Riso** pass:
paper #EFEAE0, ink #1A1A1A, cobalt #1F3FD1 and vermilion #F04A23 (plus light tints of each), risograph speckle
instead of oil-pastel grain, the colour layer printed slightly off the black line, and Instrument Sans for all
text. Drawings are still the old ones, recoloured; final hand-drawn assets will replace them. Every interaction is
something a visitor would really do on an art island.

## The loop

1. **Arrive by ferry.** A short welcome: pick up your festival pass at the info stand, or go straight to the museum.
2. **Festival info stand.** Build a little character (bird, tanuki or deer; something on its head; something
   on its feet; a colour) and take up to three leaflets (UX research, design systems, AI, fintech…). Leaflets
   only highlight the matching parts of the case studies, CV and talks; nothing on the map is circled.
3. **The festival bundle.** A design-festival pass ("not valid for international travel") with four museum
   tickets and the programme inside: what is on which island and what it is for.
4. **Museum.** Shoes off at the door (they wait in cubby 6). Use a ticket from your pass and tear the stub to go
   in. Each exhibit has an audio guide (recordings to come, transcript now) and a museum-shop postcard. After
   7 pm there's a night tour by torchlight. A sign asks for no screenshots.
5. **Curiosities.** Each is a little fact about Veronika with a rubber stamp: ink it on the pad, then press it
   once onto a page of the pass, wherever you like.
6. **Studio (CV).** Veronika hands you her business card with both hands. The CV is the studio itself.
7. **Talks & workshops** and **the bench** (how she thinks about design) are places on the programme too.
8. **The end.** Once the four exhibits, the studio, the talks and the bench are seen, the festival says so and
   offers to keep exploring or go to the post office.
9. **Post office.** Her email, LinkedIn and CV first; a quick note form that opens on demand (Web3Forms); links
   to send your festival to a colleague; a letter for a full set of stamps.

The weather is the real weather on Naoshima today, from [Open-Meteo](https://open-meteo.com/), and the
visitor's clock gives day, dusk or night. To try it: `#sky-rain`, `#sky-snow-dusk`, `#sky-night` and so on.

| Place | Building | Content |
| --- | --- | --- |
| Festival info | stand on the pier | character, leaflets, festival pass with tickets and programme |
| Museum | concrete museum in a hill | 4 case studies, shoe rack, audio guide, shop |
| Studio | white water-drop dome | the CV, business card |
| Talks & workshops | brick smelter | talks, sessions, lectures, workshops |
| The bench | bench under an olive tree | design approach and mindset |
| Post office | letter-roofed terminal + postbox | contacts, quick note, links for colleagues |

Deep links: `?route=research,accessibility` or `#route-research--accessibility` (a route), `?exhibit=nordic` or `#exhibit-nordic` (one case study).

It's plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Editing the content

Everything people read lives in **`js/content.js`**: places, case studies (with which interests each part
proves), the studio (CV), the interest list and where the proof is, avatar options, and curiosities with
their stamp notes. To make the post office deliver messages, put a Web3Forms access key in `site.formKey`.
Lines marked `TODO` or `[…]` still need real content.

## Mobile-first

Phones are the main target. The CSS base styles are for phones, and larger screens are layered on with
`min-width` and `(hover: hover) and (pointer: fine)` media queries.

- **Touch controls:** tap to walk, or **hold** and the bird follows your finger. Tap a building or
  curiosity to walk over and use it. Tap targets have extra padding.
- **Panels** open as a **bottom sheet** on phones (swipe down to close) and as a centered card on wider screens.
- **In-world text** (labels, prompts, speech bubbles) is drawn at a fixed on-screen size, so it stays
  readable however far the map is zoomed out.
- Instructions switch between touch and keyboard wording (`.for-touch` / `.for-keys` in `content.js`).
- The page respects safe areas (notches, home indicator), blocks pull-to-refresh and double-tap zoom on the
  map, and gives a small vibration when you press a stamp on Android.
- It can be added to the home screen as an app (`manifest.webmanifest` plus icons in `assets/`). Update
  the `name` in the manifest when you put in your own name.

## Running it locally

The JavaScript uses ES modules, so it needs a local server (opening the file directly won't work):

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying

`.github/workflows/deploy.yml` publishes the site to GitHub Pages on every push to the repository's
default branch. You only need to set this up once: in the repository's **Settings → Pages**, set
**Source** to **GitHub Actions**. The site then lives at `https://<user>.github.io/<repo>/`.

## How it's built

```
index.html        page shell: HUD, Map menu, panel dialog
css/style.css     paper and crayon UI styling
js/content.js     ✏️ your content
js/main.js        game loop, controls, camera, panels
js/festival.js    stand, passport and stamp stations, museum, studio, post office
js/sky.js         weather and time of day
js/avatar.js      the avatar (creatures, hats, shoes)
js/world.js       islands, buildings and scenery
js/sketch.js      crayon rendering: pastel grain, wobbly lines, loop scribbles, hatching
assets/           favicon and your images
```

- **Controls:** arrow keys or WASD to move, <kbd>E</kbd> to enter. Click or tap to walk somewhere,
  or tap a building to walk there and go in. The **Map** menu lists every place, so the whole
  portfolio is reachable without playing.
- **Progress:** "x/5 found" is saved in the visitor's browser (localStorage). Finding every place shows a small thank-you.
- **Motion:** with `prefers-reduced-motion`, the bobbing, rocking and camera easing are turned off.
