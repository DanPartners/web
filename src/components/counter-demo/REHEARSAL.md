# Rehearsal: the home page's two demos

Built with the StageShow kit (`benjitaylor/skills`, `stageshow` 1.1.1); the kit parts they use are vendored in `src/stageshow/kit`.

- **The first screen's demo**, by kind of shop. The story is in `src/components/shop-picker/flow.tsx`, the shop's tablet in `tablet.tsx`, and the restaurant's floor plan in `floor.tsx`, with the stage's styles in `flow.css`.
- **The menu demo**, beside "Send us your menu": `src/components/home/menu-show.tsx` and `menu-show.css`.

What the phone, the slip and the board look like is in this folder, in `parts.tsx` and `counter-demo.css`, for both.

They were made again on 25 December 2026 (DAN-287), when the home page got its new look. Git has the ones before, with their notes.

## The first story

A stall, a takeaway and a cafe are paid by card. Beats: 0 the menu. 1 a tap on the first item's + adds it; the bill peeking at the foot prints "+ 1 × name" and its total. 2 a tap on the bill opens it over the dimmed menu. 3 a tap on Pay: busy. 4 paid: the bill is stamped PAID in the shop's colour. 5 the same slip lifts off the phone, flies to the shop's tablet and turns over on the way, and lands in New as its ticket, while the phone goes on to the order's own page: "Sent. Waiting for the shop to accept it." 6 the shop accepts it: the board turns to Preparing, and the phone says so. 7 it is ready: the board turns to Ready, the phone's four bars turn green, a banner drops in with the number to show at the counter, and on the wide design what was ordered stands in front of the phone.

A restaurant is Elm & Co, at table 2, on Dan Pro, and its tablet shows the floor plan (DAN-229). The order is sent from the table and paid for at the counter before the table leaves (DAN-239), so the button says "Place order and pay £… at the counter before you leave", as the ordering page does (DAN-286), its stamp says Sent, and the order's page has how much to pay on its one card. The slip goes to table 2, which turns red with its total and "To pay", and the counts and the live bar follow. 6 a tap on Call staff, on the order's page, opens "What can we bring you?". 7 a tap on Water: the phone says "Water · Sent", a bell sits on table 2, and "Calls from tables" opens above the room. 8 staff tap Seen: the bell and the line go, and the phone says "Water · Staff have seen it".

The end is held for 3.2 seconds, then the story goes back to the menu and starts again. A loop takes 13 to 15 seconds. Staff tap, as on a tablet: there is no cursor. The four lines under the demo mark the step that plays.

Designs: two, chosen by the width of the demo's column.
- wide, 640 × 668, from a 560px column: the phone in front of the tablet.
- compact, 390 × 644, below that: the phone, and the tablet comes up over its lower half once the order is paid. It stands behind the line of the first two steps.

There is no frame: phone, tablet, slip and the shop's things lie on the page's own red.

## The menu story

Takoyaki Party's paper menu lies under the shop's empty ordering page. The first five items are ticked in red pencil one after the other, and each comes up on the page with its tick. Then their pictures come. Then the shop's QR card is put down, and the page says Open now. The end is held for 4.2 seconds. The three points beside it (`src/lib/setup-points.ts`) are underlined as the story gets to each. It is an illustration of what Dan does for a shop, and says so in its caption; nothing on it claims how long that takes. The code on the card is real and opens the demo shop.

Designs: wide, 620 × 640, from a 520px column; compact, 390 × 652, whose phone runs off the foot of the page.

## What they follow

The phone follows DanPartners/order (`menu-screen.tsx`, `bill-sheet.tsx`, `order-status.tsx`) in the DAN-191 look: the shop bar with EN and 中文 as a choice track, the shop's short banner on its colour (both names, Open now, the address and phone, and at a table "Order from your table. We bring it to you."), the categories as a choice track beside the round search button, white cards in two columns with the number on the photo and a round + button (a menu without photos is rows on one card), the paper bill with its torn top, ticker line and full-width Pay button, and the order's page: one card with a photo, the order's number, what is happening, how much to pay when it is paid at the counter, and four bars; its bill under that; and the Ready banner. Bricolage Grotesque for display, as on that site.

The board follows DanPartners/dashboard (`orders-board.tsx`) as it is under 768px, read from the public demo on 25 December 2026: the title in both languages, the Board and List switch, and New, Preparing, Ready and Completed as tabs, each with its dot and its count. A ticket is white paper with a torn foot: the number with a green Paid tag beside it, the time with how long ago in brackets, the stage as a dot, each item by its number, and one row at the foot with the total and the one next step (Accept, Ready, Collected). The orders already there are items from the same shop's demo menu.

The floor plan follows DanPartners/dashboard (`floor-plan.tsx`): the title in both languages, "Calls from tables" with the table, what it asks for and Seen, then one card with All, Busy and Free, the tables where they stand in the room, each with its name and what is said about it, and the collection orders under the room. A free table is a soft tint, one in use is ink with what its orders come to, one with something to pay is red, and the live bar at the foot counts it all. The room is a part of Elm & Co's own dining room, and the totals are sums of dishes on its menu. The names of rooms and tables, and "Seen", are the words the dashboard uses.

The corners are the apps' own: 16px on cards and the bill's sheet, 12px on buttons and choice tracks, 10px on tiles, 8px on tags.

## Checked

On 25 December 2026 (DAN-287), on a production build with Playwright and Chromium:

- The story of all four kinds of shop at 390 and 1440, in English and Chinese, by its beats, through one loop and into the next. A loop takes 12.8 to 14.8 seconds. It stands still while it is off the screen.
- Frames of all four at 1440, and of the takeaway and the restaurant at 390, looked at one by one. The menu demo at 1440 and 390.
- The page at 320, 390, 768, 1024, 1200, 1280, 1440 and 1920: no sideways scroll, and nothing cut that should not be.
- `prefers-reduced-motion: reduce` at 390 and 1440: one still of each demo, at its end.
- The keyboard: the choice of shop is one stop and the arrow keys move it. The button, the links, the order on the bill, the menu's lines and the questions follow, each with its ring.
- axe at 390 and 1440 in both languages, and the contrast of every line of text outside the drawn apps against the pixels behind it.
- The skill's film gate (`scripts/film.mjs --gate`) on both demos at 1440. It does not pass, and these are the lines it never allows:
  - `framing`: it measures the phone and the tablet against the edge of the element. These demos have no frame, so that edge is not drawn.
  - `kit override`: the rules it names (`.ss-phone__screen`, `.ss-phone__status`, `.ss-phone__island` and their Android forms) are the kit's own `phone.css`. Next.js bundles it with the site's styles, so the gate takes it for ours. Nothing here restyles a part of the kit but the phone's shadow.
  - `uneven inset` and `uneven padding`: the category tabs and the menu run out of sight on purpose, as on the ordering site, and the tablet's left gutter is wider because the phone covers its edge.
- The film's frames were 50ms apart on that machine, too far to judge a short move, so its remarks on jumps were not used.

## Not checked

- A real phone or tablet, touch, and Firefox and Safari. Frame rate on real hardware.
- The skill's fresh-eye reviews.

To film them: `npx skills add benjitaylor/skills --skill stageshow`, `npm install` in `.agents/skills/stageshow`, run the site, then from that folder `node scripts/film.mjs "http://localhost:3000/" --select '.dc-host' --gate --out film.png` (add `--width 390`, `--states`, `--reduced --still`). For the menu demo, `--select '[data-testid=menu-show]'`.
