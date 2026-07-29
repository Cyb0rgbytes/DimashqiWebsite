# Al Dimashqi Restaurant — مطعم الدمشقي

Bilingual (Arabic / English) marketing website for **Al Dimashqi Restaurant**, a Syrian
restaurant on Airport Road, Abu Dhabi. Arabic is the primary language; the site loads
RTL in Arabic and switches to LTR English from a toggle in the header.

Built **2026-07-29**.

---

## Running it

```bash
npm install     # once
npm run dev     # dev server → http://localhost:5173
npm run build   # production bundle → dist/
npm run preview # serve the built bundle
```

Requires Node 18+ (developed on Node 24, npm 11).

---

## Stack

| Concern | Choice |
| --- | --- |
| Build | Vite 6 |
| UI | React 18 |
| Styling | Tailwind CSS 3.4 (custom theme in `tailwind.config.js`) |
| Animation | Framer Motion 11 |
| Icons | lucide-react |
| Fonts | Google Fonts (loaded in `index.html`) |
| Routing | React Router 7 (`BrowserRouter`, clean paths) |

No backend and no data fetching. Seven client-side routes, one per nav tab.

---

## Layout of the repo

```
Dimashqi/
├── Assets/                     # ORIGINAL source images (untouched)
├── public/assets/              # copies actually served; 4 files renamed for clarity
├── public/_redirects           # Netlify / Cloudflare SPA fallback
├── vercel.json                 # Vercel SPA fallback
├── index.html                  # font links, <meta name="google" content="notranslate">
├── tailwind.config.js          # palette, Arabic/Latin font stacks, keyframes
├── src/
│   ├── main.jsx                # LanguageProvider → BrowserRouter → App
│   ├── App.jsx                 # the <Routes> table, nothing else
│   ├── index.css               # base styles, .text-gilded, .glass-card, .arabesque, .num-ltr
│   ├── context/LanguageContext.jsx   # lang state, dir/lang on <html>, localStorage, t()
│   ├── i18n/content.js         # ALL copy, as { ar, en } pairs; NAV carries the paths
│   ├── pages/                  # one thin wrapper per route
│   │   ├── HomePage.jsx        # Hero + the six-card "explore" grid
│   │   └── {Story,Highlights,Gallery,Menu,Experience,Visit}Page.jsx
│   └── components/
│       ├── Layout.jsx          # persistent shell: preloader, nav, footer, floating call,
│       │                       #   scroll-to-top and per-page <title> on navigation
│       ├── Nav.jsx             # sticky header, NavLink tab bar, mobile drawer, lang toggle
│       ├── Hero.jsx            # parallax calligraphy, word reveal, marquee
│       ├── Story.jsx           # Damascus image + heritage copy
│       ├── Highlights.jsx      # coffee / dessert / tea
│       ├── Gallery.jsx         # food mosaic + lightbox
│       ├── MenuSection.jsx     # scanned menu pages, 3D-tilt carousel + lightbox
│       ├── Experience.jsx      # tabbed panels for all the venue facts
│       ├── Visit.jsx           # address, hours, phone, live open/closed, map
│       ├── Footer.jsx
│       └── ui/
│           ├── Primitives.jsx  # asset(), Reveal, Ornament, SectionHeading, CornerFrame,
│           │                   #   PageShell (top clearance for the fixed header)
│           └── Lightbox.jsx    # keyboard + swipe image viewer
```

### Routing

| Path | Page |
| --- | --- |
| `/` | Hero + explore grid |
| `/story` `/highlights` `/gallery` `/menu` `/experience` `/visit` | one section each |

Each `NAV` entry in `content.js` carries its own `path`; the header tabs, the mobile
drawer and the footer quick-links all read from it, so adding a page is a matter of one
`NAV` entry, one file in `pages/`, and one `<Route>`.

`BrowserRouter` needs the host to serve `index.html` for every path — `public/_redirects`
and `vercel.json` cover Netlify, Cloudflare Pages and Vercel. On a host that cannot
rewrite (GitHub Pages, a bare folder), swap the one `BrowserRouter` import in
`main.jsx` for `HashRouter`; nothing else changes. `vite.config.js` uses `base: '/'`
rather than `'./'` because a relative base breaks assets on nested paths.

### Where to edit content

**`src/i18n/content.js` is the single source of truth for every user-facing string.**
Each entry is a `{ ar, en }` pair; components call `t(pair)` from `useLang()` and never
hold literal copy. Changing a phone number, a dish name, or a whole paragraph is a
one-line edit there — no component changes.

---

## The images

`Assets/` holds the originals and is left alone. `public/assets/` holds the served
copies, with three renamed so their role is obvious:

| Original | Served as | Used for |
| --- | --- | --- |
| `سورية حرة.jpg` | `syria-free.jpg` | **hero background** (renamed to ASCII: the original has non-ASCII characters and a space, which `asset()` does not URL-encode) |
| `Caligraphy.jpg` | `calligraphy.jpg` | favicon-era backdrop, currently unused |
| `Caligraphy2.webp` | `calligraphy2.webp` | `CalligraphyWash` texture behind every other section |
| `caedc2b5a765a98f9bcc1cd1f25a9082.jpg` | `damascus.jpg` | Story section (Umayyad Mosque) |
| `unnamed.jpg` | `tea.jpg` | tea highlight card |

The hero art is a deep teal square, so `Hero.jsx` applies
`sepia(.35) saturate(.75) hue-rotate(-12deg)` to pull it into the warm gold-on-night
palette, and `object-center` to keep the silhouette framed when a wide viewport crops it.

- `1–9.jpg` — food and venue photography → Gallery, Highlights
- `10–18.jpg` — scanned menu pages → Menu carousel

`10.htm` in `Assets/` is **not** HTML — it is a JPEG with the wrong extension. It is a
duplicate of other artwork and is not used by the site.

### Known limitation
Most of the food photos are small (5–27 KB, roughly thumbnail resolution). They look
fine in the smaller mosaic tiles but soften noticeably in the large tiles and in the
full-screen lightbox. **Replacing them with higher-resolution originals is the single
biggest visual upgrade available** — no code changes needed, just drop files with the
same names into `public/assets/`.

---

## Language handling

`LanguageContext` owns the language and, on every change, sets `lang` and `dir` on
`<html>`, mirrors it to `data-lang` (which drives the font swap in CSS), and persists to
`localStorage`. Arabic is the default for a first-time visitor.

Layout direction is handled with CSS **logical properties** (`ms-`, `me-`, `ps-`, `pe-`,
`start-`, `end-`) rather than left/right, so one set of classes serves both directions.

Three RTL details worth knowing before editing:

1. **Never split Arabic text into per-character spans for animations.** Arabic is
   cursive and letters change shape based on their neighbours; per-character spans break
   the joining and render isolated letterforms. The hero animates **by word**
   (`Hero.jsx`) for exactly this reason.
2. **Latin digit runs need bidi isolation.** In an RTL line, `02 642 2220` renders as
   `2220 642 02`. The `.num-ltr` utility (`direction: ltr; unicode-bidi: isolate`) is
   applied to every phone number and plus code.
3. **Avoid bare en-dashes between Arabic-Indic numerals.** The dash is bidi-neutral and
   flips a range, so `٨–٢` can read `٢–٨`. Arabic copy uses words instead
   (`من ٨ ص حتى ٢ ف`).

`<meta name="google" content="notranslate">` is set because the site has its own
translation; Chrome's auto-translate otherwise fights the toggle and mangles the
Arabic wordmark.

---

## Venue information encoded in the site

Sourced from the brief and living in `FACTS`, `EXPERIENCE`, and `VISIT` in
`content.js`:

- **Address** — Airport Rd, Al Manhal, W15 02, Abu Dhabi · plus code `F96H+CF Abu Dhabi`
- **Hours** — every day, 8AM–2AM (the Visit status pill computes open/closed live, and
  correctly treats the window as wrapping past midnight)
- **Phone** — 026422220

Price range is deliberately **not** stated anywhere on the site. The scanned menu pages
under `/menu` are photographs of the physical menu and carry their own printed prices.
- Service options, highlights, popular-for, offerings, dining options, atmosphere,
  crowd, planning, payments, children, and parking — all ten groups render as the
  tabbed **Experience** section.

---

## Design system

- **Palette** — `night` (near-black browns) as ground, `gold` for gilding, `cream` for
  text, `damask` red and `olive` as accents.
- **Type** — Arabic: **Reem Kufi** (display), Amiri (serif body), Tajawal (eyebrows and
  UI). Latin: Cormorant Garamond (display), Jost (UI). The display face swaps
  automatically on `html[data-lang]`.

  Reem Kufi is not a stylistic preference: it is the closest Google face to the lettering
  in `logo.jpg` — geometric monoline construction, flat baseline, squared joins, circular
  stacked dots. The wordmark and the logo sit side by side in the header and footer, so
  they have to agree. The site previously used Aref Ruqaa, a flowing thuluth-style
  calligraphic face that visibly disagreed with the mark.
- **Recurring devices** — gilded gradient text with an animated sheen, arabesque lattice
  overlays, ornamental lozenge dividers, corner-bracket frames, film grain, and
  glass cards with gold rims.
- `prefers-reduced-motion` is respected globally in `index.css`.

---

## Verified

Checked in headless Chrome against `npm run preview`, in both languages:

- Arabic RTL and English LTR layouts, including nav order and logical spacing
- Arabic letterform joining in the hero, headings, and body copy
- Language toggle — instant swap, persists across reloads
- All seven routes render, each with its own `document.title`, opening scrolled to top
- Header tabs and footer quick-links emit real `<a href="/story">` etc.
- Every path returns the app on a direct hit (SPA fallback under `vite preview`)
- Visit section: phone/plus-code direction, live open status, Google Maps embed
- Mobile viewport (390×844) — hero, drawer trigger, stacked layout
- No console errors or page errors on any route
- `npm run build` succeeds (~376 KB JS / ~119 KB gzipped, ~36 KB CSS)

**Not verified:** Gallery/Menu lightbox interaction and Experience tab switching were
not re-exercised after the routing change; they are unchanged code, but a click-through
is worth doing. Production SPA fallback depends on the host honouring `_redirects` /
`vercel.json` — confirm after the first deploy by hard-refreshing on `/menu`.

---

## Notes for the next change

- The Framer Motion entrance choreography runs on `requestAnimationFrame`. Browsers
  throttle rAF in background tabs, so an unfocused tab can show partly-faded content
  until it is focused — expected behaviour, not a bug.
- `App.jsx` deliberately does **not** remount the page on language change. An earlier
  `key={lang}` cross-fade re-ran every section's reveal on each toggle and left the page
  stuck semi-transparent whenever that animation was interrupted.
- The Gallery mosaic relies on `grid-flow-row-dense`; without it the mixed row/column
  spans leave visible holes.
