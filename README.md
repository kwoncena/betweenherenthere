# Between Here and There

**A digital exhibition of Cara Kwon's Parsons Design & Technology BFA thesis (2026).**

> The physical installation responds to sound. The digital experience responds to the visitor.

This website isn't a portfolio page *about* the installation. It's an installation in the form of a website. It plays like a record with two sides:

| | Chapter | What the visitor does |
|---|---|---|
| **00** | Threshold | Chooses *Enter with sound* or *Enter in silence* |
| **Side A — The Experience** | | |
| 01 | Emergence | Encounters the finished artwork |
| 02 | Propagation | Plays it: scrolling spins the disc and scratches the sound |
| 03 | Reflection | Moves the cursor to change their place in front of the convex mirror |
| **Side B — The Investigation** | | |
| 04 | Refraction | Explores the original mood board as research |
| 05 | Materialization | Switches the fan on/off and sees how it was made |
| 06 | Dissolution | Turns the circular brochure; sound fades to a single point of light |
| | Archive / Credits / Artist | All the documentation, filterable |

---

## Run it on your computer

You only need to do the first step once. ([Node.js](https://nodejs.org) is the engine that runs the site locally, like a tiny private web server.)

1. Install **Node.js 20 or newer** from nodejs.org.
2. In a terminal, inside this folder:

```bash
npm install
```

```bash
npm run dev
```

3. Open the link it prints (usually `http://localhost:5173`). Edits you save show up instantly.

To make the final, optimised version of the site (the `dist/` folder):

```bash
npm run build
```

## Publish it (GitHub Pages): no Node.js needed on your computer

GitHub does the Node.js part for you. Every time `main` changes, the workflow in `.github/workflows/deploy.yml` borrows a computer from GitHub, runs `npm ci` + `npm run build`, and publishes the result. (Analogy: you hand the recipe to a kitchen; GitHub cooks and serves it.)

**One-time setup (only the repo owner can do this):**
1. Go to **github.com/kwoncena/betweenherenthere → Settings → Pages**.
2. Under *Build and deployment → Source*, choose **GitHub Actions**.
3. Go to the **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**.

After about a minute the site is live at **https://kwoncena.github.io/betweenherenthere/**.
If a run shows a red ✗ with "Ensure GitHub Pages has been enabled", step 2 hasn't been done yet.

---

## Where everything lives

Think of the project like the exhibition itself: there's a **wall-label drawer** (content), a **room for each chapter**, the **props** used in several rooms, and the **machinery** behind the walls.

```
betweenherenthere/
├── src/
│   ├── content/            ← ✏️ THE WALL LABELS. Edit words + media here, no code needed.
│   │   ├── copy.ts             every sentence on the site
│   │   ├── chapters.ts         chapter list, order, colours (tone), sound per chapter
│   │   └── media.ts            every photo / video / sound, with filename + caption
│   │
│   ├── components/
│   │   ├── chapters/       ← THE ROOMS: one file per chapter
│   │   │   Emergence · Propagation · Reflection · Refraction ·
│   │   │   Materialization · Dissolution · Archive  (+ chapters.css)
│   │   ├── global/         ← always on screen
│   │   │   ExperienceGate   00 Threshold (sound / silence)
│   │   │   Hud              B/H/T wordmark, Index, rotating record, sound toggle
│   │   │   RotationalIndex  the record-shaped menu + accessibility settings
│   │   └── ui/             ← THE PROPS: reusable pieces
│   │       ChapterLayout · FigureCaption · RadialReveal · ImageSequence ·
│   │       Turntable · Waveform · ReflectionCanvas · InstallationToggle ·
│   │       ResearchConstellation · TechnicalDiagram · BrochureViewer · ImageArchive
│   │
│   ├── engine/             ← THE MACHINERY
│   │   ├── ScrollEngine.ts     measures scroll position, speed, direction, stillness
│   │   ├── AudioEngine.ts      Web Audio: crossfades, scratching, reverse, filters
│   │   └── store.ts            shared state (sound on? which chapter? menu open?)
│   └── styles/
│       ├── tokens.css          🎨 colours, fonts, spacing (the design system)
│       └── global.css
│
├── public/media/           ← web-sized media (made by scripts/optimize-media.sh)
│   ├── photos/   sequences/   video/   audio/   research/   reflection/
├── scripts/optimize-media.sh   turns camera files into web-sized files
└── docs/
    ├── DESIGN.md           the design strategy and where each idea is built
    ├── MEDIA-MAP.md        which photograph is used where, and why
    └── CONTENT-TODO.md     ✅ checklist of things only Cara can fill in
```

### Common edits

| I want to… | Open |
|---|---|
| Change any text | `src/content/copy.ts` |
| Swap a photo in a chapter | `src/content/media.ts` (change which photo a key points to) |
| Add a new photo to the archive | run `scripts/optimize-media.sh`, then add one entry in `media.ts` |
| Change which song plays in a chapter | `track:` in `src/content/chapters.ts` |
| Add a new song | put the mp3 in `public/media/audio/`, add it to `tracks` in `media.ts` |
| Tweak colours or fonts | `src/styles/tokens.css` |
| Make the scratching stronger or gentler | `update()` in `src/engine/AudioEngine.ts` (the `0.85` and `16500` numbers) |

## How the sound works (in one paragraph)

Picture three records on three turntables, one for each group of chapters (`botanica I`, `II`, `IV`). Only the record for the chapter you're in is turned up; moving between chapters slowly crossfades. Your scroll is the DJ's hand: still means normal playback, a fast scroll speeds the record up and makes it darker and stuttery, and scrolling up plays it **backwards**. When you stop, everything eases back. In the last chapter the volume fades out as you reach the end. Browsers only allow sound after a click, which is why the site opens by asking.

## Accessibility

- **Enter in silence** is always offered, and sound can be toggled at any time (bottom right).
- **Reduce motion** in the Index (and your system's reduced-motion setting) stops spinning, sweeping reveals and audio scratching.
- Scrolling is never hijacked: the page scrolls normally and the effects respond to it.
- Every photograph has alt text describing what's actually in it.

## Tech

React 18 + TypeScript + Vite. Web Audio API for sound, WebGL for the convex-mirror shader, Canvas for the waveform. No animation or audio libraries, so the whole thing stays light (≈ 67 kB of JavaScript, gzipped).
