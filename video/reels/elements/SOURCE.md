# Dan element library, cloned

Copied from DanPartners/marketing, branch `cursor/marketing-element-library-1421` (PR #1), folder `elements/`, at commit `0f28f6a5c23dda8eb339df7e0d9dc3c1bc93ed8b`. Do not edit these files here; change the library and copy again.

Two changes ahead of the library, from Ryan's change requests of 17 Dec, both being made in the library too; once they land there, copy its files over these:

- `src/elements/end-card.tsx` passes the full URL `https://dan.partners` to the end card's button (`COPY.url`).
- `src/tokens.ts`: the reel safe box is x 180-900, y 160-1440, so reel content centres on the frame (x 540) with the same padding on both sides. `README.md` and the caption bar's comment say so.

What was copied, unchanged:

- `brand/logo/`: every logo master and `SHA256SUMS`, byte-identical. `scripts/render.mjs` checks them against `SHA256SUMS` before it renders, as the library's build does.
- `brand/fonts/DMSans-latin.woff2` and `SOURCE.md`.
- `src/`: the components (`logo.tsx`, `parts.tsx`, `time.tsx`, `tokens.ts`, `tokens.css`, `safe-zone.tsx`, `elements/*`), plus the library's `preview.tsx` and `registry.tsx` for reference.
- `README.md`: the library's own guide.

What was left out:

- `brand/fonts/NotoSansTC.ttf` (12 MB). The Reels already load the same variable family (Noto Sans TC, weights 100 to 900) from `@fontsource-variable/noto-sans-tc`; `../src/library-fonts.css` registers it, and the library's DM Sans file, under the family names the components use.
- `package.json`, `scripts/` and `renders/`: the library's own build and renders. Its check runs in the Reels through `checkSafe` (see `../scripts/render.mjs`).

Used in the Reels: `HookTitle` (opening card), `CaptionBar` (one per captioned beat), `EndCard` (closing card), `DanLogo` (inside the end card), `SafeZoneOverlay` (`?guide` and the guide stills) and `checkSafe` (every 0.1 s of every Reel). `SolutionReveal` is copied but not used: these Reels have no problem-to-solution turn, and their beats are fixed.
