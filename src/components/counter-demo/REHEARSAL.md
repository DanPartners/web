# Rehearsal: counter-demo

The homepage hero. Built with the StageShow kit (`benjitaylor/skills`, `stageshow` 1.1.1); the kit parts it uses are vendored in `src/stageshow/kit`.

The first cut (DAN-39) told the story on the board: the amount flew from a Pay button to the board, a cursor accepted the order, and a ticket printed beside it. This cut follows Ryan's review of the live site (December 2026): the phone is drawn after the real ordering pages, the paper bill itself leaves the phone once it is paid, and the phone and the bill are visible on a phone.

On 22 December 2026 the drawing was redone to match the apps' new look (DAN-191). The story, the shops and the timing did not change. What the phone and the board look like moved out of `counter-demo.tsx` into `parts.tsx`, which the demo under "Which shop type best fits?" (`src/components/shop-picker/flow.tsx`) uses too.

## Why the phone was hidden on phones

Nothing was hidden by a `display: none` or an overflow rule. The demo picks one of three designs from its column's width, and only the wide one (a column of 940px and up) drew the phone at all. The mid design (tablets) was New and Preparing beside the tickets, and the compact one (phones) was a crop of the orders board running off the screen's right edge, so on a phone the hero showed the board and a ticket and nothing the customer sees. The QR code was never in the hero at any width: it was in the Try the demo section near the foot of the page. Now every design has the phone, and the hero has the shop's QR code above the stage.

## The story

A second pass on Ryan's review added the scan before the order and the shop marking it ready after.

Beats: 1 the phone's camera is pointed at the shop's QR card on a table (the real code for the shown shop). It comes in close, the viewfinder's corners lock onto the code in yellow, and the phone offers the link; a tap opens the shop's ordering page in the shop's colour. 2 a tap on the first dish's + adds it; the bill peeking at the foot prints "+ 1 × name" and its count and total roll on. 3 a tap on the bill opens it over the dimmed menu. 4 a tap on Pay: busy, then paid, and the bill is stamped PAID in the shop's colour. 5 the paid slip leaves the phone, and the phone shows the order's page, after the ordering site's `order-status.tsx`: the order number, "Live", "Sent. Waiting for the shop to accept it." and its stations (Received, Being prepared, Ready to collect, Collected). 6 the shop accepts the order on its board and the card crosses to Preparing; the phone says "Your order: being prepared." 7 the shop marks it ready and the card crosses to Ready; the phone's four bars move on and turn green, and a banner in the shop's colour drops in over the top: "Ready", "Show #1857 at the counter to collect it.", with the number on white. Exit: the order and its slip leave, the phone's page blanks, and the next shop's QR card is in the camera.

Designs: two, chosen by the width of the demo's column (`variantFor`).
- wide, 1240 × 620, from a 940px column: everything at once. The phone over the board's sidebar, the board with New, Preparing and Ready, and the pile of slips in the board's right margin. The paid slip flies from the phone across the board to the pile as the order opens in New, and a cursor moves the card on. The phone beside it changes as the card lands in each column.
- compact, 390 × 640, below that: one thing at a time, with the steps named over the stage (Scan, Order, The shop, Ready). The phone scans and orders; the paid slip goes up and away off the phone; the stage turns to the shop's board (New, Preparing and Ready stacked, so the card reads at a phone's width) and the card is tapped on to Ready; the stage turns back to the phone, which turns Ready as it comes into view. From a 560px column (tablets) this design is shown centred, no wider than 480px.

Stacked, the column a card leaves sits above the one it goes to, and closes as the card travels; the card is aimed higher by the height that closes, so it lands where its slot ends up.

The phone follows DanPartners/order (`menu-screen.tsx`, `bill-sheet.tsx`, `order-status.tsx`) in the DAN-191 look: the shop bar with EN and 中文 as a choice track, the hero card in the shop's colour, the categories as a choice track beside the round search button, white dish cards in two columns with the number on the photo and a round + button, the paper bill with its torn top, ticker line and full-width Pay button, and the order's page: one card with a dish's photo, the order's number, what is happening and four bars, its bill under that, and the Ready banner. Bricolage Grotesque for display, as on that site.

The board follows DanPartners/dashboard (`orders-board.tsx`) in the same look: the title in both languages, the Board and List switch, and the columns named New 新單, Preparing 製作中 and Ready 可取, each with its dot and its count. A ticket is white paper with a torn foot: the number with a green Paid tag beside it, the time with how long ago in brackets, the stage as a dot, each item by its number, and one row at the foot with the total and the one next step (Accept, Ready, Collected). In the shop-type demo a table's order waits in New greyed, with an amber To pay tag and a green Mark Paid, as on the real board.

The corners are the apps' own: 16px on cards and the bill's sheet, 12px on buttons and choice tracks, 10px on tiles, 8px on tags.

The bill is one drawing: the slip on the phone, the slip in flight and the slip on the pile are the same component with every size in em, at three font sizes. The flyer is drawn at the pile's size, placed at the pile, and starts scaled down over the slip on the phone; its x and y travel on different curves, so it arcs.

## Checked

On a production build, with Playwright: the loop as frames every 250 to 600ms at 1440 (wide), and 375, 414 and 768 (compact; iPhone emulation in Chrome at 375 and 414), with no sideways scroll at any of them. A shop chip clicked mid-loop starts the story again at the scan, in that shop, with no empty frame. `prefers-reduced-motion: reduce` at each width shows the still: the order ready on the phone, and on the wide design also in Ready on the board with its slip on the pile.

In the new look (22 December 2026), on a production build with Playwright: Pearl Party's story at 1440 and Takoyaki Party's at 390, stopped at the open bill, the paid stamp, the slip in flight, the card crossing and Ready; the still with reduced motion at 1280 and 375; a shop chip pressed halfway through at 1440 and 390 (it starts again at the scan, in that shop, with no empty stage). In the shop-type demo: the restaurant and the cafe at 1280, the stall and the takeaway at 390. No page errors, and no sideways scroll on the home page from 360 to 1920.

## Not checked

- The skill's film gate (`scripts/film.mjs --gate`) and its fresh-eye reviews: the skill is not installed in this environment. The first cut's notes on the gate (the kit's own `.ss-row` rules read as the scene's on the real page) still apply.
- A real phone or tablet, touch, and Firefox. Frame rate on real hardware.
- The Traditional Chinese page beyond the hero.

To film it again: `npx skills add benjitaylor/skills --skill stageshow`, `npm install` in `.agents/skills/stageshow`, run the site, then from that folder `node scripts/film.mjs "http://localhost:3000/" --select '.dc-host' --gate` (add `--width 390`, `--states`, `--reduced --still`).
