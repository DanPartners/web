# Rehearsal: shop-type Reels

Four Reels (stall, takeaway, café, restaurant), each 1080 × 1920 at 30 fps, silent. Each Reel has two StageShow stages, the ordering site on a phone and the dashboard. The Dan element library supplies the hook title, the caption bars and the end card.

Gold: the real apps, read from source and screenshots (the ordering site and online.dan.partners). Kept: their layouts, labels and flows. Changed: sizes, so the miniatures read on a phone, and a few labels checked against source this round. A docket's footer link is Edit, not View ticket, as the real board shows for an active order; its footer wraps in a narrow column as the real one does.

Beats: fixed in `src/data.ts`. Hook title, then scan, pick, pay (phone), the order landing and being accepted (dashboard), ready on the phone, then the end card. The restaurant runs QR cards, shared bill, send, mark paid and accept, steps on the phone, floor plan, end card. Each Reel plays once and does not loop.

Captured: width 1080 (the video frame). There is no compact layout because the frame is fixed. Stages are filmed with `?solo=phone|dash`, which runs one stage for the whole Reel. There are no looks or reduced-motion variants (it is a video).

## Gate

`film.mjs --gate`, one run per stage, a frame every second for 33 s, at width 1080:

| Reel | Phone stage | Dashboard stage |
|---|---|---|
| stall | rehearsal passed | rehearsal passed |
| takeaway | rehearsal passed | rehearsal passed |
| café | rehearsal passed | rehearsal passed |
| restaurant | rehearsal passed | rehearsal passed |

Each run's last line: `rehearsal passed (necessary, not sufficient: references/verify.md and the fresh eye in review.md still stand)`.

Film: each gate line → frame → fix or why it stands.

- `uneven padding: div.op-counter` (phone, all) → the restaurant's pay-at-the-counter card → equal 20px padding, children stretched.
- `tight stack: op-qr-card__scan over op-qr-card__link` (restaurant phone, 0 s) → the printed QR card → 2px between the lines.
- `clipped: … by div.ss-window` (dashboard, from 17 s) → dockets in the Ready column ran past the window → the kit's Collapse wrappers held the docket at its content width; their grid tracks are now pinned to the column (`minmax(0, 1fr)`).
- `uneven: b runs into the right padding of article.db-docket` → the docket footer did not fit a column → it wraps like the real board.
- `loose stack: db-btn over db-foot` → the wrapped footer's row gap → 3px.
- `near aligned: shop name and Orders` → the active nav pill's padding moved the label box → the label lines up with the shop name and the highlight reaches past it.
- `tight stack: online.dan.partners over Dan` and `uneven padding: div.db-brand` → the sidebar seal → 3px gap, even 10px padding.
- `framing: div.ss-window shows 792x845, nearly square` / `756x887, narrower than tall` → a whole window, then a tall crop → a crop that reads as a desktop window: wider than the visible height, a 24px gutter, running off the stage's foot through a fade (now 672 wide on a 680px stage).
- Lines that stand, as the gate reports them without failing: `clipped: img … by div.ss-phone__screen` (takeaway 13 s, café 3 s), a photo sliding in with a sheet; `clipped: 咖啡 / Tea and cold drinks … by div.op-scroll` (café from 7 s), the category header scrolled past. The phone clips both as the real site does.

## Safe zone (Instagram overlays)

The rule is that captions, logos, UI and key actions stay inside x 180 to 900, y 160 to 1440, centred on the frame (x 540). That keeps them out of the top bar (y 0 to 160), the button column (x 900 to 1080 from y 900) and the caption area (y 1440 to 1920), padded the same on both sides (Ryan, 17 Dec; earlier versions used x 60 to 900). Only background extends outside.

Check: the element library's `checkSafe` (`elements/src/safe-zone.tsx`, as in the library) against `safe.reel`, every third frame (0.1 s), on the whole Reel, run by `npm run check` and by every render. It is called the way the library calls it. Each library frame (the hook title and the end card) is checked with its own frame as the root. Each stage is tested as its own box, because it clips everything inside it (sheets parked below the phone screen, a menu scrolled past). The caption bars are checked as they stand. Each run first proves the checker catches a deliberate breach (the library's own probe at x 940, y 1200); a probe at x 100 was also caught, confirming the new left edge. Presses must also land above a stage's faded foot. The logo masters are checked against `SHA256SUMS` before rendering.

| Reel | Frames | Checked | Outside the safe box |
|---|---|---|---|
| stall | 810 | 270 | 0 |
| takeaway | 855 | 285 | 0 |
| café | 861 | 287 | 0 |
| restaurant | 984 | 328 | 0 |

Result: `safe zone: passed` for every Reel (`out/safe-zone.json`). Guide stills with the library's `SafeZoneOverlay`, one at the middle of each beat, are in `out/guide/`. The library's own `npm run check` (in DanPartners/marketing `elements/`) also passes for all of its elements.

Layout that keeps it there:

- Stages are 720 wide at x 180, so they centre on x 540, and start at y 176.
- The phone stage is 720 × 929, with a 450-wide phone in the middle.
- The dashboard stage is 720 × 680, centred in the same space at y 300. The window is scaled 672/712 with a 24px gutter and runs off the stage's foot.
- The library caption bar spans x 180 to 900 with its foot at y 1400. The tallest bar (two lines of Chinese, two of English) starts at y 1129, 24px under the phone stage.
- Chinese captions break only between phrases. Each caption in `src/data.ts` marks its phrases with `|`, and each phrase is an unbreakable `Phrase`. A run through every caption of all four Reels recorded where each line breaks; all are between phrases (restaurant 04: 送出訂單， / 然後到櫃枱付款。). The end card's menu line breaks between its two sentences, as the library's does.
- The ordering site's open bill sheet stops at y 60 of the phone screen, clear of the 44px status bar, so its torn top (the real site's paper bill edge) shows against the dimmed menu. At y 44 the teeth sat inside the status bar, behind the clock and island, which read as a glitch (restaurant 12 s, and in every Reel the sheet opens in).
- The hook title and end card are the library's reel frames, laid out by its `SafeArea`. The end card's button reads `https://dan.partners` on one line, at x 257 to 823, y 1182 to 1286.

## Review

Every reel's guide stills and the stall end card were compared with the library's reference renders. The end card matches `renders/end-card-reel.png`, after the library's `.dan-logo svg` sizing rule was added (it lives in `tokens.css`, which is not imported whole).

Assumptions:

- The dashboard sidebar keeps its white 單 glyph on the vermilion bar and the word Dan in Bodoni Moda. That is the product's own sidebar (`DanGlyph` in the dashboard's `shop-frame.tsx`), shown as UI, not a marketing logo. Everywhere the Dan logo appears as branding (the end card), it is the library's `DanLogo` from the master SVG.
- `SolutionReveal` is copied but not used, because these Reels have no problem-to-solution turn and their beats are fixed.

Unresolved: none known.

Not checked: playback inside the Instagram app itself; the overlay zones are the library's figures.
