# Rehearsal: counter-demo

The homepage hero. Built with the StageShow kit (`benjitaylor/skills`, `stageshow` 1.1.1); the kit parts it uses are vendored in `src/stageshow/kit`.

The first cut (DAN-39) told the story on the board: the amount flew from a Pay button to the board, a cursor accepted the order, and a ticket printed beside it. This cut follows Ryan's review of the live site (December 2026): the phone is drawn after the real ordering pages, the paper bill itself leaves the phone once it is paid, and the phone and the bill are visible on a phone.

## Why the phone was hidden on phones

Nothing was hidden by a `display: none` or an overflow rule. The demo picks one of three designs from its column's width, and only the wide one (a column of 940px and up) drew the phone at all. The mid design (tablets) was New and Preparing beside the tickets, and the compact one (phones) was a crop of the orders board running off the screen's right edge, so on a phone the hero showed the board and a ticket and nothing the customer sees. The QR code was never in the hero at any width: it was in the Try the demo section near the foot of the page. Now every design has the phone, and the hero has the shop's QR code above the stage.

## The story

Beats, at every width: 1 a tap on the first dish's + adds it; the bill peeking at the foot prints "+ 1 × name" and its count and total roll on. 2 a tap on the bill opens it over the dimmed menu. 3 a tap on Pay: busy, then paid, and the bill is stamped PAID in the shop's colour. 4 the paid slip lifts out of the phone and travels to the shop's pile of order slips, turning as it goes and settling at the pile's angle; the phone shows "Sent to the shop" with the order number. On the wide design the order also opens its space in New as the slip passes, and a cursor accepts it so the card crosses to Preparing. Exit: the slip goes down off the stage, the phone's page blanks and comes back as the next shop's page. Loop about 11s.

The phone follows DanPartners/order (`menu-screen.tsx`, `bill-sheet.tsx`, the DAN-100/101 look): the sticky shop bar with the EN/中文 toggle, the hero card in the shop's colour, the category pills, the two-column dish cards with their number badge and round + button, and the paper bill sheet with its torn top, ticker line and pill Pay button. Bricolage Grotesque for display, as on that site.

The bill is one drawing: the slip on the phone, the slip in flight and the slip on the pile are the same component with every size in em, at three font sizes. The flyer is drawn at the pile's size, placed at the pile, and starts scaled down over the slip on the phone; its x and y travel on different curves, so it arcs. The landing is exact because the pile's slip and the flyer's final state are the same box at the same angle.

Designs: three, chosen by the width of the demo's column (`variantFor`). wide 1240 × 620 from a 940px column (the phone over the board's sidebar, the board, the pile in the board's right margin; the slip flies right across the board). mid 716 × 600 from 560px (the phone and the pile side by side). compact 390 × 710 below that (the phone over the pile: the slip moves down to it).

## Checked

On the dev server, with Playwright: the loop as frames every 400 to 700ms at 1440 (wide), 768 (mid), 375 and 414 (compact, iPhone emulation in Chrome) and 375 in WebKit (iPhone emulation); `prefers-reduced-motion: reduce` at 1440 and 375, which shows the still: the phone on "Sent to the shop", the paid slip on the pile, and on the wide design the order in Preparing. The board's order card was found wider than its column and fixed (its grid track now has a zero minimum).

## Not checked

- The skill's film gate (`scripts/film.mjs --gate`) and its fresh-eye reviews: the skill is not installed in this environment. The first cut's notes on the gate (the kit's own `.ss-row` rules read as the scene's on the real page) still apply.
- A real phone or tablet, touch, and Firefox. Frame rate on real hardware.
- The Traditional Chinese page beyond the hero.

To film it again: `npx skills add benjitaylor/skills --skill stageshow`, `npm install` in `.agents/skills/stageshow`, run the site, then from that folder `node scripts/film.mjs "http://localhost:3000/" --select '.dc-host' --gate` (add `--width 390`, `--states`, `--reduced --still`).
