# Design strategy → where it's built

The full strategy came from the brainstorm *Between Here and There — Website Design Strategy*. This page keeps its rules close to the code so every future change can be checked against them.

## Principle

**The physical installation responds to sound. The digital experience responds to the visitor.**
Nothing is interactive just for the sake of it. Every interaction comes from a quality of the physical work:

| Physical artwork | Digital interpretation | Visitor input | Built in |
|---|---|---|---|
| Rotating hologram fan | Rotating disc, radial reveals | Scroll | `Turntable`, `RadialReveal` |
| Sound-reactive visuals | Audio-visual modulation | Scroll velocity + audio | `AudioEngine`, `Turntable`, `Waveform` |
| Convex mirror | Optical distortion | Cursor / touch | `ReflectionCanvas` (WebGL) |
| Circular brochure | Rotatable publication | Drag | `BrochureViewer` |
| Light appearing in darkness | Gradual emergence | Time | `ExperienceGate`, `Dissolution` |
| Sequential photographs | Frame-by-frame playback | Scroll | `ImageSequence` |
| Spatial observation | Change of perspective | Pointer position | `ReflectionCanvas` |

## Colour: light is part of the narrative

`void #050609 · depth #10214C · cobalt #244ACC · light #87BEE8 · silver #BEC9D6 · mist #EFF2F4 · prism #E0D0EC`

Darkness (00–01) → emergence (02, deep blue) → intensity (03, depth) → clarity (04, mist) → materiality (05, silver) → darkness (06). Set per chapter with `tone` in `src/content/chapters.ts`; each chapter fades in from the previous room's colour.

## Typography: three voices

| Voice | Font | Used for |
|---|---|---|
| The designer | PP Neue Montreal (Inter Tight stand-in) | headlines, navigation, body |
| The artist | Cormorant Garamond *italic* | poetic statements, research questions |
| The researcher | Space Mono | labels, filenames, timestamps, figure numbers |

CSS classes: `.t-display`, `.t-headline`, `.t-title`, `.t-accent`, `.t-label`.

## Interaction intensity

`intensity` in `chapters.ts` (0–1) limits how strongly sound reacts in each chapter:
Propagation **1.0** (most active) → Reflection 0.7 → Refraction 0.5 → Emergence 0.4 → Materialization 0.2 (readable) → Dissolution 0.1 (stillness).

## Grid

12 columns on desktop, 4 on mobile (`--columns` in `tokens.css`). Margins 20 → 80 px, display type 44 → 168 px, chapter spacing 64 → 200 px, all fluid with `clamp()`.

## Avoid → aim for

| Avoid | Aim for |
|---|---|
| A generic UX case study | An artist-designed digital exhibition |
| A flashy creative-coding demo | Conceptually meaningful interactions |
| A literal DJ application | Subtle turntable-inspired navigation |
| Constant visual stimulation | A rhythm of motion and stillness |
| An overwhelming photo gallery | Curated storytelling + a separate archive |
| Technology overshadowing the thesis | Technology expressing the thesis |

## Roadmap status

- **Phase 1 Foundation**: chapter structure, type + colour system, curated photography, responsive layouts, draft copy ✅ (final copy: see CONTENT-TODO)
- **Phase 2 Motion**: scroll-driven rotation, radial reveals, photographic sequences, chapter atmosphere, rotational index ✅
- **Phase 3 Sound**: audio files, sound toggle, scroll scratching + reverse, chapter crossfades, audio-reactive disc ✅
- **Phase 4 Exhibition**: interactive reflection, rotating brochure, on/off comparison, research constellation ✅ · accessibility basics ✅ · real-device testing ⏳

Ideas for later: optional microphone input, a cursor that behaves like a lens, afterimages between sections, "rewarding stillness" (a visual that appears only when you stop).
