# Content checklist ✅

Things only Cara can fill in or confirm. Search the code for `TODO(cara)` to jump to each spot.

## Words (`src/content/copy.ts`)

- [x] **Official thesis statement.** Added word for word from the Parsons page (`statement` in `copy.ts`), quoted through the chapters and shown in full in the Archive.
- [x] **Research question.** *"How much of what we understand is shaped by where we stand?"*
- [ ] **Research questions list** (`refraction.questions`): three drafts; replace with your own.
- [ ] **Technical pipeline** (`materialization.system`): drafted as Ableton Live → TouchDesigner → LED hologram fan → convex mirror → visitor. Check this is accurate (e.g. how the loops get onto the fan).
- [x] **Closing reflection** (`dissolution.closing`): uses the last paragraph of the statement.
- [ ] **Credits & thanks** (`credits`): advisors, collaborators, anyone to thank.
- [ ] **Links** (`meta.portfolioUrl`, `meta.instagramUrl`, `meta.email`). Empty links are hidden automatically.
- [ ] **References / citations** for the mood board images, if you want them listed.

## Media

- [ ] **Brochure scans.** The rotating brochure in *Dissolution* is drawn in code as a placeholder. Photos or scans of the real circular brochure can replace it (`src/components/ui/BrochureViewer.tsx`).
- [ ] **Exhibition photos** from the thesis show (May 15–16) for *Materialization → Phase 05* and the archive.
- [ ] **Large videos.** `MVI_4687`, `MVI_4691`, `MVI_4713`, `MDG_4694` and the `Thesisclip` files were too large to download through Google Drive here (>10 MB). To add one: export a short (~10–20 s) clip, run `scripts/optimize-media.sh` on it, then add it to `videos` in `src/content/media.ts`.
- [ ] **Remaining photos.** 32 photos are in the archive, plus 13 sequence frames. The rest of the ~80 originals are mostly near-duplicates. Add any you want with the script.

## Audio

- [x] **All 12 recordings are in.** Chapters play `botanica I / II / IV` and `1006` (Reflection); every recording is in the Archive's sound list (`recordings` in `media.ts`).
- [ ] `sample1.m4a` and `sampel2.m4a` were the exact same size as *Alpha & Omega* and *My Life Is In Your Hands*, so they're titled that way. Rename in `media.ts` if that's wrong.

## Fonts

- [ ] **PP Neue Montreal** is a licensed font (Pangram Pangram), so it isn't bundled. **Inter Tight** is used as a close stand-in. If you have a web licence: put `PPNeueMontreal-Book.woff2` and `PPNeueMontreal-Medium.woff2` in `public/fonts/`, then add `url('../fonts/PPNeueMontreal-Book.woff2') format('woff2')` (and the Medium one) to the two `@font-face` rules at the top of `src/styles/tokens.css`.

## Before launch

- [ ] Test on your phone (iOS Safari + Chrome) with sound on.
- [ ] **Turn on GitHub Pages (required, one time):** Settings → Pages → Source: **GitHub Actions**. Then Actions → "Deploy to GitHub Pages" → Run workflow.
- [ ] Replace the share image (`og:image` in `index.html`) if you want a different one.
