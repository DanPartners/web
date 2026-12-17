# Shop-type Reels

Four vertical Reels, one per shop type, showing how Dan works: a stall (Takoyaki Party), a takeaway (Pearl Party), a café (Mill Lane Café 磨坊巷咖啡店) and a restaurant (The Oak Room 橡木廳餐廳). Each is 1080 × 1920 at 30 fps, silent, H.264 MP4, with a cover PNG.

This folder sits outside the site build: the root `tsconfig.json` and ESLint config ignore `video/`, so the website is unaffected.

## How a Reel is built

- **Product scenes** are StageShow stages (`../../src/stageshow/kit`, imported in place): a miniature of the ordering site on a phone (`src/order`) and of the dashboard at online.dan.partners (`src/dash`), drawn from the real apps.
- **Shared elements** come from the Dan element library, cloned into `elements/` (see `elements/SOURCE.md`): the hook title card opens each Reel, a caption bar (Chinese over English, numbered) carries each beat, and the end card closes it. The logo files are the masters, byte-identical.
- **Beats** are fixed in `src/data.ts` (seconds from the first frame) so a voiceover or music can be laid to them later. Stage scripts (`src/scripts.ts`) wait for their beats on one shared clock (`src/timeline.ts`).

## Safe zone

All important content stays inside x 180 to 900 and y 160 to 1440 (the library's `safe.reel`), centred on the frame at x 540. That keeps it out of the top bar (y 0 to 160), the button column (x 900 to 1080 from y 900) and the caption area (y 1440 to 1920), with the same padding on both sides. Only the paper runs to the edges. The phone or dashboard sits at the top of the clear area, and the caption bar sits under it with its foot at y 1400.

`npm run render` runs the library's `checkSafe` on every third frame (every 0.1 s) of every Reel and fails on any breach. It also saves a still with the library's `SafeZoneOverlay` at the middle of each beat in `out/guide/`. Add `?guide` to the dev URL to see the overlay live.

## Commands

```sh
npm install
npm run dev                       # http://localhost:5190/?reel=stall|takeaway|cafe|restaurant[&guide]
npm run typecheck
npm run check                     # safe-zone check only (the library's checkSafe on every Reel)
node scripts/render.mjs [stall takeaway cafe restaurant]   # MP4s, covers, guide stills in out/
```

Rendering needs the dev server running, Google Chrome and ffmpeg. The page runs on the kit's virtual clock (`?render`), so every frame is exact. Rehearsal results are in `REHEARSAL.md`.
