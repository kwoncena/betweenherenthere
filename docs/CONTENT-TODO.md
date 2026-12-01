# Content checklist ✅

Things only Cara can fill in or confirm. Search the code for `TODO(cara)` to jump to each spot.

## Words (`src/content/copy.ts`)

- [ ] **Official thesis statement.** The Parsons page (https://parsons.edu/dt-2026/between-here-and-there/) couldn't be read while building this, so the intro text (`emergence.intro`, `emergence.description`) is a draft based on the brainstorm document. Paste the real statement in.
- [ ] **Research question.** Currently *"How much of what we understand is shaped by where we stand?"*. Confirm it's word-for-word.
- [ ] **Research questions list** (`refraction.questions`): three drafts; replace with your own.
- [ ] **Technical pipeline** (`materialization.system`): drafted as Ableton Live → TouchDesigner → LED hologram fan → convex mirror → visitor. Check this is accurate (e.g. how the loops get onto the fan).
- [ ] **Closing reflection** (`dissolution.closing`).
- [ ] **Credits & thanks** (`credits`): advisors, collaborators, anyone to thank.
- [ ] **Links** (`meta.portfolioUrl`, `meta.instagramUrl`, `meta.email`). Empty links are hidden automatically.
- [ ] **References / citations** for the mood board images, if you want them listed.

## Media

- [ ] **Brochure scans.** The rotating brochure in *Dissolution* is drawn in code as a placeholder. Photos or scans of the real circular brochure can replace it (`src/components/ui/BrochureViewer.tsx`).
- [ ] **Exhibition photos** from the thesis show (May 15–16) for *Materialization → Phase 05* and the archive.
- [ ] **Large videos.** `MVI_4687`, `MVI_4691`, `MVI_4713`, `MDG_4694` and the `Thesisclip` files were too large to download through Google Drive here (>10 MB). To add one: export a short (~10–20 s) clip, run `scripts/optimize-media.sh` on it, then add it to `videos` in `src/content/media.ts`.
- [ ] **Remaining photos.** 32 photos are in the archive, plus 13 sequence frames. The rest of the ~80 originals are mostly near-duplicates. Add any you want with the script.

## Audio

- [ ] **Confirm the tracks.** The site uses your `botanica1/2/4.mp3` studies from the *botanica+ableton* folder. Replace with final mixes if you have them (same filenames in `public/media/audio/`, or update `tracks` in `media.ts`).
- [ ] The folder also has `1006 (1).MP3`, `sample1.m4a`, `sampel2.m4a` and several hymn recordings ("… copy.m4a"). These were **left out on purpose**: I couldn't tell whether they're your own recordings, and cover songs need rights to publish online. Add them only if they're yours to share.

## Fonts

- [ ] **PP Neue Montreal** is a licensed font (Pangram Pangram), so it isn't bundled. **Inter Tight** is used as a close stand-in. If you have a web licence: put `PPNeueMontreal-Book.woff2` and `PPNeueMontreal-Medium.woff2` in `public/fonts/`, then add `url('../fonts/PPNeueMontreal-Book.woff2') format('woff2')` (and the Medium one) to the two `@font-face` rules at the top of `src/styles/tokens.css`.

## Before launch

- [ ] Test on your phone (iOS Safari + Chrome) with sound on.
- [ ] Turn on GitHub Pages: **Settings → Pages → Source: GitHub Actions**.
- [ ] Replace the share image (`og:image` in `index.html`) if you want a different one.
