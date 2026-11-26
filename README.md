# Portfolio 2026 · for Skitto — slide deck

The Figma presentation (file "Application", section "GP Portfolio — Skitto", 46 frames at 1920×1080)
rebuilt in code as a website you present like slides.

## Run

```
npm install
npm run dev       # local preview
npm run build     # static site in dist/ (host at a domain root, e.g. Vercel or Netlify)
```

## Using it

- Every visit opens on the confidentiality (NDA) screen from Figma (node 106:146513). It counts 1 to 5, then shows
  **Open the deck** (or press Enter).
  The deck can't be moved until it is opened (`src/Gate.jsx`).
- **↓ / Space / Page Down**: next slide · **↑ / Page Up**: previous · **Home / End**: first / last
  (slides move vertically; the scroll wheel works the same way)
- **G** or **Esc** (or tap the counter): all slides, grouped by case study · **F**: full screen
- Phones and tablets: swipe up for the next slide, down for the previous. Landscape gives the biggest view.
- Slides switch instantly; the text on each slide glides up and fades in, row by row from the top (`src/textMotion.js`).
  It is turned off when the system's reduce-motion setting is on.
- Every slide has its own address (`#1` … `#46`), so links can point straight at a slide.

Links inside the slides: the four case-study cards on slide 2 open each case study (slides 4, 17, 26, 36);
"SELECTED WORK" on slide 1 opens slide 2; HeartStamp, Ubix Labs and Siemens on slide 45 open their case
studies; the website, email and social handles on slides 1 and 46 open the real addresses; and the buttons
on slide 46 go to Case Study 1, 2 and 3 (slides 4, 17, 26) and back to the top (slide 1).

## How it is built

- `src/slides/sNN.jsx`: one file per Figma frame, from Figma's own design code (positions, sizes, colours and
  type are Figma's numbers). Shared pieces: `Decision`, `Shot`, `Rule`, `TabBar`, `HomeIndicator`.
- `scripts/figma-css.mjs` + the plugin in `vite.config.js`: turn the utility classes in that code into plain
  CSS, so there is no Tailwind dependency.
- `src/App.jsx`: scales the 1920×1080 frame to any screen, plus keyboard, swipe, links and the overview.
- `public/assets/fig/`: images exported from Figma. `public/assets/s31…s43*`: parts exported as single
  vectors/images because they are made of hundreds of layers (the icon grid, component sheets, the UBIX API
  diagram and the three website pages on slide 43).
- Fonts: Google Fonts, plus Home Video (bundled in `public/fonts`).
