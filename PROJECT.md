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

No backend, no data fetching, no router — a single scrolling page.

---

## Layout of the repo

```
Dimashqi/
├── Assets/                     # ORIGINAL source images (untouched)
├── public/assets/              # copies actually served; 3 files renamed for clarity
├── index.html                  # font links, <meta name="google" content="notranslate">
├── tailwind.config.js          # palette, Arabic/Latin font stacks, keyframes
├── src/
│   ├── main.jsx
│   ├── App.jsx                 # section order, preloader, floating call button
│   ├── index.css               # base styles, .text-gilded, .glass-card, .arabesque, .num-ltr
│   ├── context/LanguageContext.jsx   # lang state, dir/lang on <html>, localStorage, t()
│   ├── i18n/content.js         # ALL copy, as { ar, en } pairs
│   └── components/
│       ├── Nav.jsx             # sticky header, scroll-spy, mobile drawer, lang toggle
│       ├── Hero.jsx            # parallax calligraphy, word reveal, marquee
│       ├── Story.jsx           # Damascus image + heritage copy
│       ├── Highlights.jsx      # coffee / dessert / tea
│       ├── Gallery.jsx         # food mosaic + lightbox
│       ├── MenuSection.jsx     # scanned menu pages, 3D-tilt carousel + lightbox
│       ├── Experience.jsx      # tabbed panels for all the venue facts
│       ├── Visit.jsx           # address, hours, phone, price, live open/closed, map
│       ├── Footer.jsx
│       └── ui/
│           ├── Primitives.jsx  # asset(), Reveal, Ornament, SectionHeading, CornerFrame
│           └── Lightbox.jsx    # keyboard + swipe image viewer
```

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
| `Caligraphy.jpg` | `calligraphy.jpg` | hero background, menu-section wash, footer wash, favicon |
| `caedc2b5a765a98f9bcc1cd1f25a9082.jpg` | `damascus.jpg` | Story section (Umayyad Mosque) |
| `unnamed.jpg` | `tea.jpg` | tea highlight card |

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
   flips a range, so `١–٥٠` can read `٥٠–١`. Arabic copy uses words instead
   (`من ١ إلى ٥٠`).

`<meta name="google" content="notranslate">` is set because the site has its own
translation; Chrome's auto-translate otherwise fights the toggle and mangles the
Arabic wordmark.

---

## Venue information encoded in the site

Sourced from the brief and living in `FACTS`, `EXPERIENCE`, and `VISIT` in
`content.js`:

- **Address** — Airport Rd, Al Manhal, W15 02, Abu Dhabi · plus code `F96H+CF Abu Dhabi`
- **Hours** — every day, 8AM–3AM (the header status pill computes open/closed live, and
  correctly treats the window as wrapping past midnight)
- **Price** — 1–50 AED per person
- **Phone** — 026422220
- Service options, highlights, popular-for, offerings, dining options, atmosphere,
  crowd, planning, payments, children, and parking — all ten groups render as the
  tabbed **Experience** section.

---

## Design system

- **Palette** — `night` (near-black browns) as ground, `gold` for gilding, `cream` for
  text, `damask` red and `olive` as accents.
- **Type** — Arabic: Aref Ruqaa (display calligraphy), Amiri (serif body), Reem Kufi
  (eyebrows), Tajawal (UI). Latin: Cormorant Garamond (display), Jost (UI). The display
  face swaps automatically on `html[data-lang]`.
- **Recurring devices** — gilded gradient text with an animated sheen, arabesque lattice
  overlays, ornamental lozenge dividers, corner-bracket frames, film grain, and
  glass cards with gold rims.
- `prefers-reduced-motion` is respected globally in `index.css`.

---

## Verified

Checked in Chrome at desktop width, in both languages:

- Arabic RTL and English LTR layouts, including nav order and logical spacing
- Arabic letterform joining in the hero, headings, and body copy
- Language toggle — instant swap, persists across reloads
- Gallery mosaic packing, lightbox open/navigate/close
- Menu carousel scrolling and its lightbox
- Experience tab switching
- Visit section: phone/plus-code direction, live open status, Google Maps embed
- `npm run build` succeeds (~333 KB JS / ~105 KB gzipped, ~35 KB CSS)

**Not verified:** mobile rendering. The browser window in this session refused to
resize below 1920px, so the responsive layout is implemented with standard Tailwind
breakpoints (mobile drawer under `lg`, 2-column mosaic under `md`, stacked cards under
`sm`, `clamp()` hero type) but has not been visually confirmed on a narrow viewport.
Worth a pass in device emulation or on a real phone.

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
