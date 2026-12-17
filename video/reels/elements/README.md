# Dan marketing element library

Shared elements for every Dan post, reel, cover and story. Clone these instead of redrawing them. Contact sheet of everything: [`renders/contact-sheet.png`](renders/contact-sheet.png).

Elements are React components (the StageShow approach from DanPartners/web: a design-size scene, miniature product UI, the `DanMark` from `src/components/mark.tsx`). Reels are 1080x1920 at 30 fps. Animation is driven by a time value, so renders seek frame by frame and every frame is exact.

## Index

One line each: what it is · when to use it · how to clone it.

| Element | What · when · how |
|---|---|
| **Logo masters** `brand/logo/` | Byte-identical copies of the brand masters (`dan-logo.svg` lockup, `dan-mark.svg`, 512/1024 PNGs, favicon, apple-touch icon) · any time the logo appears · copy the file as is; `SHA256SUMS` guards it and the build fails if a file changes. |
| **`<DanLogo>` / `<DanMark>`** `src/logo.tsx` | Renders the master SVG inline, size only (`height` or `width`) · every lockup or seal in a scene · `<DanLogo height={logoSize.endCard} />`; at height 34 it is the dan.partners header logo. No colour, font or shape props by design. |
| **Brand tokens** `src/tokens.ts`, `src/tokens.css` | Colours (paper #f4efe4, ink #1b1916, vermilion #b83a2e), fonts, spacing and type scale, logo sizes, formats and safe boxes · every new element · import from `tokens.ts`; plain HTML can link `tokens.css`. Specimen: `renders/tokens-sheet.png`. |
| **Solution reveal** `src/elements/solution-reveal.tsx` | 解決方案在此。/ Here's your solution., the centred master lockup, the dictionary line as an optional secondary · the turn from problem to Dan in a reel, or a post · `<SolutionReveal format="reel" />`, `dictionary={false}` to drop the entry; `format="portrait"` or `"square"` for posts. |
| **End card (CTA)** `src/elements/end-card.tsx` | Lockup, 為英國小型企業處理網上訂單及付款。, 沒有月費 chip, 請把餐牌交給我們。其餘由我們完成。, dan.partners button (tapped at 3.1 s) · last scene of every reel, last slide of a carousel · `<EndCard format="reel" />` (or `portrait`, `square`). Copy is from dan.partners only; do not add claims. |
| **Hook title card** `src/elements/hook-title.tsx` | The problem, big, Chinese over English, optional kicker · first scene of a reel · `<HookTitle kicker={{zh, en}} zh={...} en="..." />`; wrap one word in `<Accent>` for vermilion and each phrase in `<Phrase>` so Chinese breaks between phrases. |
| **Scene caption bar** `src/elements/caption-bar.tsx` | Raised card, Chinese on top, English below, optional step number · over any product scene in a reel · drop `<CaptionBar zh="..." en="..." step="01" at={0.6} />` into a reel `Frame`; it sits at y 1400 inside the safe box. `PhoneMock` is a placeholder product scene. |
| **Cover 1640x624** `src/elements/cover.tsx` | Lockup, tagline, chip and URL in the centre 1080x480, ground full bleed · page cover · `<Cover />`; keep anything new inside `safe.cover`. |
| **Safe-zone overlay** `src/safe-zone.tsx` | Dev-only guide (`<Frame guide>` or `preview.html?el=<id>&guide=1`) and `checkSafe()`, which tests every text run, logo, SVG and painted box · while laying out, and in every render · never ship with `guide` on; `npm run check` fails on any breach. |
| **Building blocks** `src/parts.tsx` | `Frame`, `SafeArea` (lays children out inside the safe box), `Bilingual`, `Phrase`, `Chip`, `UrlButton`, `Rule`, `DictEntry` · composing new screens · import and combine; they take `scale` for post sizes. |
| **Animation helpers** `src/time.tsx` | `useTime()`, `enter`, `grow`, `press`, `progress` · any animated element · read `useTime()` and style from it; outside a timeline time is Infinity, so the same component renders its end state as a still. |
| **Brand sheets** `src/elements/brand-sheets.tsx` | Logo sizes and token specimen boards · onboarding and review · see `renders/logo-sheet.png`, `renders/tokens-sheet.png`. |

## Safe zones

Only background may extend outside these. Every element in `src/registry.tsx` is checked on every 0.1 s of its animation and on its final frame; results in `renders/safe-check.json`.

| Format | Size | Safe box | Why |
|---|---|---|---|
| reel / story | 1080x1920 | x 180-900, y 160-1440 | Instagram top bar (y 0-160), right button column (x 900-1080 from y 900), caption area (y 1440-1920); padded the same on both sides so content centres on the frame |
| post 4:5 | 1080x1350 | x 94-986, y 60-1290 | 60 px margin plus the profile grid's 3:4 crop |
| post 1:1 | 1080x1080 | x 135-945, y 60-1020 | 60 px margin plus the profile grid's 3:4 crop |
| cover | 1640x624 | x 280-1360, y 72-552 | phone crop to the centre, profile picture on desktop |

Screens centre on the safe box. On a reel that is the frame's centre (x 540): the box is padded 180 px on both sides, so the button column is cleared on the right and the left mirrors it.

## Rules

- Logo: master files only, proportional scaling only. Never redraw, recolour, retype or restyle. Bodoni Moda appears only as the word Dan inside the master logo, which carries it as outlines; no Bodoni font file is shipped.
- Bilingual text: Chinese first, English second.
- Chinese: formal written Chinese (書面語), Traditional characters, always 店舖 (never 店鋪).
- Copy: from dan.partners, or approved. No invented figures or features. No em dashes.

## Commands

```sh
cd elements
npm install
npm run render      # build, check every element, write renders/*.png, *.guide.png, *.mp4, contact sheet
npm run check       # safe-zone check only
npm run typecheck
node scripts/render.mjs end-card-reel   # one element
```

Preview in a browser: `npm run build`, then open `preview.html` (lists every element; `?el=<id>&play=1` plays it, `&guide=1` shows the safe zones). Rendering needs Google Chrome and ffmpeg.

## Adding an element

1. Build it from `parts.tsx` and `tokens.ts` inside a `Frame` and `SafeArea`.
2. Add it to `src/registry.tsx` (give animated ones a `duration`).
3. `npm run render`, review the PNG, guide and MP4, and commit the renders with the source.

Fonts: `brand/fonts/SOURCE.md`.
