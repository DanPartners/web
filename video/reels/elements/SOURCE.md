# Dan element library, cloned

Copied from DanPartners/marketing, branch `cursor/marketing-element-library-1421` (PR #1), folder `elements/`, at commit `ba31ec25d078519802695f832f454b3f5058409b` ("Centre reel content on the frame with symmetric 180 px side padding", after d26ee82 "Show the full https://dan.partners URL on the end card button"). Every file the library tracks is here, identical, with one exception below. Do not edit these files here; change the library and copy again.

Exception:

- `brand/fonts/NotoSansTC.ttf` (12 MB) is left out. The Reels already load the same variable family (Noto Sans TC, weights 100 to 900) from `@fontsource-variable/noto-sans-tc`; `../src/library-fonts.css` registers it, and the library's DM Sans file, under the family names the components use.

Notes:

- `brand/logo/`: the logo masters and `SHA256SUMS`, byte-identical. `../scripts/render.mjs` checks them against `SHA256SUMS` before it renders, as the library's build does.
- `package.json`, `scripts/`, `renders/` and `preview.html` are the library's own build and reference renders, kept for comparison. The Reels do not run them; the library's check runs in the Reels through `checkSafe` (see `../scripts/render.mjs`).

Used in the Reels: `HookTitle` (opening card), `CaptionBar` (one per captioned beat, Chinese passed through `phrases()` so it breaks between phrases), `EndCard` (closing card), `DanLogo` (inside the end card), `SafeZoneOverlay` (`?guide` and the guide stills) and `checkSafe` (every 0.1 s of every Reel). `SolutionReveal` is copied but not used: these Reels have no problem-to-solution turn, and their beats are fixed.
