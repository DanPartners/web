# Rehearsal: the home page's demo

The demo the home page opens with, by kind of shop. Built with the StageShow kit (`benjitaylor/skills`, `stageshow` 1.1.1); the kit parts it uses are vendored in `src/stageshow/kit`.

The story is in `src/components/shop-picker/flow.tsx`. What the phone and the board look like is in this folder, in `parts.tsx` and `counter-demo.css`.

Until 22 December 2026 this folder also held an older demo, which opened the home page while the demo by kind of shop came further down. Ryan asked for one demo, and for it to be the first thing a visitor sees (DAN-203), so the older one was removed. Git has it, with its notes, before that change.

## The story

A stall, a takeaway and a cafe are paid by card. Beats: 0 the menu. 1 a tap on the first item's + adds it; the bill peeking at the foot prints "+ 1 × name" and its total. 2 a tap on the bill opens it over the dimmed menu. 3 a tap on Pay: busy. 4 paid: the bill is stamped PAID in the shop's colour, and on the wide design the order lands in New on the board. 5 the phone shows the order's own page: "Sent. Waiting for the shop to accept it." 6 the shop accepts it: the ticket crosses to Preparing, and the phone says so. 7 it is ready: the ticket crosses to Ready, the phone's four bars turn green, and a banner drops in with the number to show at the counter.

A restaurant's order is sent from the table and paid for at the counter, so its button says Send, its stamp says Sent, and its ticket waits in New, greyed, with an amber To pay tag. It ends at beat 6. Beside it, Elm & Co is the Dan Pro call from the table: a guest asks for water, and hears that staff have seen it.

The end is held for 3.2 seconds, then the story goes back to the menu and starts again.

Designs: two, chosen by the width of the demo's column.
- wide, 1240 × 620, from a 940px column: the phone over the board's sidebar, and the board with New, Preparing and Ready. A restaurant has a second phone, over the last column. A cursor moves the ticket on.
- compact, below that: the phone alone, 390 × 592. A restaurant is 390 × 716, with the call from the table as a card under the phone. From a 560px column (tablets) this design is shown centred, no wider than 480px.

The phone follows DanPartners/order (`menu-screen.tsx`, `bill-sheet.tsx`, `order-status.tsx`) in the DAN-191 look: the shop bar with EN and 中文 as a choice track, the hero card in the shop's colour, the categories as a choice track beside the round search button, white cards in two columns with the number on the photo and a round + button (a menu without photos is rows on one card), the paper bill with its torn top, ticker line and full-width Pay button, and the order's page: one card with a photo, the order's number, what is happening and four bars, its bill under that, and the Ready banner. Bricolage Grotesque for display, as on that site.

The board follows DanPartners/dashboard (`orders-board.tsx`) in the same look: the title in both languages, the Board and List switch, and the columns named New 新單, Preparing 製作中 and Ready 可取, each with its dot and its count. A ticket is white paper with a torn foot: the number with a green Paid tag beside it, the time with how long ago in brackets, the stage as a dot, each item by its number, and one row at the foot with the total and the one next step (Accept, Ready, Collected). A table's order waits in New greyed, with an amber To pay tag and a green Mark Paid, as on the real board.

The corners are the apps' own: 16px on cards and the bill's sheet, 12px on buttons and choice tracks, 10px on tiles, 8px on tags.

## Checked

On 22 December 2026 (DAN-203), on a production build with Playwright:

- The first screen at 8 sizes in both languages, and the layout at 24 widths from 320 to 2560: no sideways scroll, and nothing cut. The demo is whole at 390 × 844, 768 × 1024 and from 1440 × 790 up. At 390 × 664, an iPhone with Safari's bars showing, 87% of it is on the first screen.
- The story of all four kinds of shop at 390 and 1440, by its beats, through one loop and into the next, with frames of the takeaway at 390 and the cafe at 1440. A loop takes 10 to 14 seconds. It stands still while it is off the screen.
- `prefers-reduced-motion: reduce` at 390 and 1440: one still, with the order ready.
- The keyboard: the choice of shop is one stop, the arrow keys move it, and the button, the QR code, the links and the caption follow.
- The older demo's styles were removed: the stills of all four kinds of shop, at both sizes, are the same as before.
- On a slow phone (1.6 Mbps, a processor four times slower) the demo shows after 2.8 seconds, and the page does not jump as it comes in.

## Not checked

- The skill's film gate (`scripts/film.mjs --gate`) and its fresh-eye reviews: the skill is not installed in this environment.
- A real phone or tablet, touch, and Firefox. Frame rate on real hardware.

To film it: `npx skills add benjitaylor/skills --skill stageshow`, `npm install` in `.agents/skills/stageshow`, run the site, then from that folder `node scripts/film.mjs "http://localhost:3000/" --select '.dc-host' --gate` (add `--width 390`, `--states`, `--reduced --still`).
