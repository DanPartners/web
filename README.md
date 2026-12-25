# Dan website (dan.partners)

The public site for Dan. Dan takes orders and payments online for small UK businesses, starting with takeaways. Customers order and pay on their phones, for collection or at the table, and the order reaches the shop. Dan's work ends there. Dan is not a till, and it does not run in the shop without an internet connection.

The home page, a How it works page, a Pricing page, a Features page with a page for each feature, a page to join Dan, a contact page, a privacy notice, the website's terms, and one page each for takeaways, restaurants, cafes, bakeries and food shops, in English and Traditional Chinese. The form to join Dan is the one thing the site sends anywhere: to the waiting list in the Dan cloud (see [Joining Dan](#joining-dan)). The contact form opens the visitor's own email app. No cookies. Visits are counted with Vercel Web Analytics unless the visitor says no (see [Privacy, terms and counting visits](#privacy-terms-and-counting-visits)). Prices are rendered on the server from Stripe.

Next.js 16 (App Router), React 19, TypeScript, Tailwind 4. Fonts (DM Sans, Bodoni Moda, Bricolage Grotesque) come from `next/font/google` and are self-hosted at build. The Traditional Chinese font is a subset of Noto Sans TC kept in the repo (see [Chinese font](#chinese-font)). Icons are Lucide.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
```

## Build

```bash
npm run build
npm run start    # serves the production build
npm test
```

`npm run build` does not write an `out/` directory. Public prices are read on the server, so the site is a Next.js server deployment rather than a static export.

## Pages

The home page is a summary, about 11 phone screens long. Each part ends with a link to the page that has the detail:

| Home part | Drawn as | Code | Detail page |
| --- | --- | --- | --- |
| Dan's line, the counter, and the demo by kind of shop (`#top`) | An order slip on red, with the shop's things under it | `src/components/shop-picker` | the live demos |
| The kitchen (`#how`) | One order on the ticket rail, printed three ways | `kitchen.tsx` | `/how-it-works/` |
| The price (`#pricing`) | The bill for one order, which the visitor sets | `bill.tsx`, `your-slip.tsx` | `/pricing/` |
| What Dan does (`#features`) | A folded takeaway menu, with the launch offer as its coupon | `menu-list.tsx` | `/features/` |
| Kinds of shop (`#business`) | A wall of bays, each with the thing of that trade | `kinds.tsx` | the business pages |
| Questions (`#faq`) | A list on the dashes of a bill | `questions.tsx` | `/pricing/` |
| Contact and Get started (`#contact`) | A paper menu that becomes an ordering page | `menu-show.tsx` | `/contact/`, `/join/` |

The parts are in `src/components/home`, with their styles in `home.css` there. See [The home page's look](#the-home-pages-look).

- **`/how-it-works/`** (`src/app/how-it-works/page.tsx`) has the use cases, the four steps in full, Eat-in and counters, Payments and tills, and Getting started.
- **`/pricing/`** (`src/app/pricing/page.tsx`) has the fee cards, the launch offer, a chart of Dan's and Stripe's fee by the amount of the order (`src/components/fee-chart.tsx`), the same in a table, and Dan Basic beside Dan Pro (`#plans`). The chart, the table and the home page's bill all use `feeExample` in `src/lib/pricing.ts`.
- **`/features/`** also holds a short Dan MCP block (`#mcp`), which links to what the AI can and cannot do on `/features/ai-assistant/`.
- The copy moved as it was. Nothing new is claimed.

**The page list** is in `src/lib/site-pages.ts`: the header's links (`headerNav`), the sitemap's paths (`sitePaths()`), and the old home anchors that moved (`movedHomeAnchors`). The header reads How it works, Features, Pricing, Your business (the home's `#business`), Contact, and marks the page you are on with `aria-current`. **Get started** is its one filled button, on every page, and opens `/join/`; Sign in is a plain link (DAN-222). On a computer, Features and Your business also open a panel (see [Motion](#motion)); the words themselves are still links to their pages.

**On a phone or a tablet** (under 1024px) the five links are in a menu, `src/components/site-menu.tsx`. It is a `<details>`, so it opens before the page's code has arrived. Escape, a link, a tap anywhere else, or leaving it with the keyboard closes it. Under 640px Sign in moves into the menu, and the language switch is one button that says the other language. The header stays one row, 64px tall, from 320px up in both languages: measure again after adding anything. On a phone it hides while the visitor scrolls down and returns on scroll up, unless reduced motion is on or its menu is open.

**A wrong address** shows `src/app/not-found.tsx`: the site's own frame, in both languages, with a 404. It links to the home page, Pricing and the demo shop, and tells a customer to ask the shop for its link.

**Old links still work.** A link to a home part that moved, such as `/#eat-in` or `/#mcp`, is sent on to its new place (`/how-it-works/#eat-in`, `/features/#mcp`) by a one-line script in the home page. `/#how`, `/#features`, `/#pricing`, `/#business` and `/#contact` still land on the home summary.

**Links to features pre-load on intent.** They use `IntentLink` (`src/components/intent-link.tsx`): the feature page is fetched when a visitor hovers, touches or tabs to its link, not as soon as it scrolls into view, because each feature page carries a large screenshot.

`src/lib/site-pages.test.ts` checks that each header page exists and is in the sitemap, that Get started and the privacy links lead to pages that are there, that each moved anchor's new page has that id, that each part that stays on the home page is on it once, that the home page's pictures are in the repo and it says how they are made, that the launch offer is never there without its terms, that every page says no shop uses Dan yet, that the pages which ask for a menu say where to send it, that a wrong address has its page, and that `<html>` says it scrolls softly, so that a link to another page opens it at its top.

## The home page's look

The site is made of what a shop has in its hands (DAN-287): an order slip, the kitchen's ticket rail, a bill, a folded menu, and the things that stand on its counter. It is the look of Dan's posts (DAN-192), so the two read as one brand. Three rules keep it so:

- **Each part of the home page is drawn as the thing it is about.** No row of matching cards, no icon tiles, no small label over a heading, and nothing slides in as the page is read. A new part needs a thing of its own.
- **The colours, type and corners are the brand's** (`src/app/globals.css`). Paper is `src/components/paper.tsx`: torn teeth, a small lean, and a low sun from the right, so every shadow falls down and to the left.
- **Every other page opens the same way** (`src/components/page-top.tsx`): a slip with the page's name in both languages, and beside it, in a bay of one of Dan's colours (`bay.css`), a drawn thing that the page is about. A page with a form to fill in keeps the form on its first screen instead (`/join/`).

**Pictures.** `public/items` has eleven things from a shop's counter, drawn as one set with one light and one angle: a printer, a bell, a bag, a stall, a coffee machine, a card stand, a cloche, a mixer, a shop basket, an order pad and a moped. There is no food or drink on the pages outside the demo shops' own menus (RK, 25 Dec 2026). They are listed in `src/lib/items.ts` and drawn by `src/components/shop-item.tsx`, in two sizes. The card in the stand is blank in the picture: its words and its code are real, laid on it by `src/components/qr-stand.tsx`. `public/paper` has the receipt paper of Dan's posts. All were made with AI, and the home page says so under the kinds of shop: keep that line while any of them is shown. They have no words in them and are hidden from screen readers, because the words beside them say what they show.

**The bill** (`your-slip.tsx`) works out one order with `feeExample` in `src/lib/pricing.ts`, the same sum as the Pricing page's examples. It opens at £20.

**The menu** (`menu-list.tsx`) is `featureGroups` in `src/lib/features.ts`, numbered through. A new feature is on it by itself. Its coupon is the launch offer, always with its terms, and goes when the offer does.

**Both languages on one page.** `<L>` shows the language that is being read. `<Other>` shows the other one, small beside it, as an order slip does; it repeats, so screen readers skip it. In English that Chinese is drawn by the device's own font (`.zh`, `[data-o]` in `globals.css`), so an English visitor still downloads only the small first font file.

## The demo

The home page has two StageShow stories. The first opens it: Dan's line, "One slip, from their phone to your shop." / 一張單，由顧客手機直達店舖。, word for word in both languages, on an order slip, and beside it the demo. The visitor picks stall, takeaway, cafe or restaurant (`src/components/shop-picker`), and that shop's story plays: a customer adds an item on the shop's ordering page, opens the paper bill and pays, the bill is stamped PAID, and that same slip lifts off the phone, turns over and comes down on the shop's tablet as its ticket, where staff accept it and mark it ready. A restaurant is Elm & Co, on Dan Pro, with its floor plan on the tablet (DAN-229): the order is sent from the table, to pay at the counter, and the table turns red with its total; then the guest calls staff, and staff tap Seen. The end is held for a moment, then the story starts again. Four lines under it say what each step is, and mark the one that plays. It is React in the page, not a video, and it only runs while it is on screen. With reduced motion it shows one still frame. A caption for screen readers tells the same story in words.

The second is beside "Send us your menu" (`src/components/home/menu-show.tsx`): a stall's paper menu is ticked off line by line as its items come up on the shop's ordering page, then their pictures, then the shop's QR card.

A takeaway is picked when the page opens (`firstShopType` in `src/lib/shop-picker.ts`), so there is a demo to see on landing. The button and the QR code open the live demo of the shop that is drawn, and the dashboard link opens the orders board, or for a restaurant Elm & Co's floor plan (`site.floorDemoUrl`). The codes are drawn on the server (`src/lib/qr.ts`, npm `qrcode`). Under the slip is that shop's counter (`counter` in `src/lib/shop-picker.ts`): the card with its code, and the things of its trade.

| Kind of shop | Live demo |
| --- | --- |
| Stall | Takoyaki Party (`order.dan.partners/demo`) |
| Takeaway | Pearl Party (`order.dan.partners/pearl-party`, and `pearl-party.dan.partners`, the shop's own address) |
| Cafe | Mill Lane Café (`order.dan.partners/mill-lane`) |
| Restaurant | Elm & Co (`order.dan.partners/elm-and-co`), which is drawn and marked as the Dan Pro restaurant, and The Oak Room (`order.dan.partners/the-oak-room`) on Dan Basic |

The copy, the links, what stands on the counter and the orders already on the board live in `src/lib/shop-picker.ts`. The orders are items from that shop's demo menu, added up by the code.

The phone speaks the page's language (DAN-231). Dan's own words on it are in `src/lib/phone-words.ts`, each the ordering site's word for the same thing, and a shop's names are shown with the page's language first, as the ordering site shows them. A dish's description and a shop's address are the shop's own words and are shown as the demo shop has them. Switching the language starts the story again. The orders board and the floor plan on the tablet are drawn in English, with the Chinese name beside each heading and item.

It has two designs and picks one from the width of its column: wide from 560px (the phone in front of the tablet) and compact below (the phone, and the tablet comes up in front of it when the slip arrives). `flow.tsx` is the story, `tablet.tsx` the tablet and its orders board, and `floor.tsx` the floor plan. What the phone and the board look like is in `src/components/counter-demo` (`parts.tsx` and `counter-demo.css`), so when the apps change, the drawing is changed once. The phone is drawn after the real ordering site (DanPartners/order), and the board and the floor plan after the real dashboard (DanPartners/dashboard) as it is under 768px, where New, Preparing, Ready and Completed are tabs.

**What is on the first screen.** On a computer, Dan's line, the counter and the demo. On a phone, Dan's line, the button, the price and the counter; the demo is next.

It is built with [StageShow](https://benji.org/stageshow). The kit parts it uses are vendored, unchanged, in `src/stageshow/kit` (MIT, see `src/stageshow/LICENSE`); ESLint skips that folder. `REHEARSAL.md` in `src/components/counter-demo` records how both demos were checked, what is unresolved, and how to film them.

The skill itself is not in the repo. `skills-lock.json` records its source and commit; `npx skills add benjitaylor/skills --skill stageshow` installs it into `.agents/` (ignored by git).

## Joining Dan

`/join/` (`src/app/join/page.tsx`, DAN-196) is where a shop asks for an invite. Before it, the form was on `online.dan.partners`. The email is the only answer needed. The kind of shop, its name, the till it uses now, what it would like from Dan, where it heard about Dan, and a message are all optional.

- **It goes straight from the visitor's browser to the Dan cloud** (`joinWaitlist`, DAN-197 and DAN-237), so it works where no email app does, inside Facebook and Instagram too. The answers are read in the admin app, under Waiting list. The visitor is told the same whether the email was on the list already or not.
- **The choices and what is sent** are in `src/lib/join.ts`, and the form is `src/components/join-form.tsx`. A choice is sent in English whichever language the page is in. The features it offers have the names of their own pages, and a test keeps the two the same.
- **What was typed stays on the page** when the email has a slip in it, when there have been too many tries (the cloud takes 5 an hour from one internet address), and when nothing arrives. Each of those says so and gives `hello@dan.partners`. Nothing is kept in the browser.
- **The button waits for the page's code.** Before that, a browser would send the form by itself and nothing would arrive.
- **A preview build cannot send it.** The live cloud takes the form from `https://www.dan.partners` and nowhere else. To try it, run a cloud of your own that lists this site's address, and build with `NEXT_PUBLIC_DAN_CLOUD_URL=http://localhost:<port>`. Do not send made-up emails to the live list: it is a real one.
- **The privacy words** are the lines above the button, and the part of the privacy notice called "If you ask to join Dan" (`/privacy/#join`). The two must say the same: what the answers are used for, and for how long they are kept.

## Privacy, terms and counting visits

- **The words are data**, in English and Chinese side by side: the privacy notice in `src/lib/privacy-notice.ts` and the website's terms in `src/lib/website-terms.ts` (DAN-285). `src/components/legal-page.tsx` draws both, and `src/lib/legal.ts` says how a part is written. Change the date at the top of the file (`privacyChanged`, `termsChanged`) with the words.
- **The notice covers everyone Dan has information about**, not this website alone. The ordering site and the dashboard link to its parts, so do not rename these addresses: `/privacy/#order`, `#demo`, `#join`, `#owner` and `#write`.
- **It says only what Dan does today.** A period under "These are deleted by themselves" needs code that deletes. Without it, the period belongs under "These we delete ourselves".
- **Counting visits:** `src/components/count-visits.tsx` draws Vercel Web Analytics, and the button "Do not count my visits", in the footer and in the terms, takes it away. The choice is kept in the visitor's browser, under `dan-do-not-count` (`src/lib/visits.ts`). A visitor who said no is not asked again and nothing is sent.
- **Nothing on this site sets a cookie.** The pages load nothing from another address: the demo shops' pictures are copies in `public/shops/`, because the cloud's own address sets one. The form to join Dan goes to the cloud with `credentials: "omit"`, so that answer leaves none either. Check again, in a browser, when a page starts to load something new.
- **"No shop uses it yet"** opens every page (`TrialLine` in `src/components/site-frame.tsx`), because the pages say what a shop can do with Dan. Take it off on the day the first shop opens.

## Features pages

`/features/` lists what Dan does today by the job it does for the shop: take orders (`#orders`), run service (`#service`) and grow (`#grow`) (DAN-223). A group opens with one feature and a real picture of it, then lists the rest in a line each (`src/components/feature-list.tsx`). Dan Pro's features come last in a group, under one Dan Pro tag. On a phone 390px wide the page is about 5,000px tall, half of what it was: keep it there. Each feature has a page of its own at `/features/<slug>/` (DAN-148). Every page is built ahead (`generateStaticParams`), and any other slug is a 404.

- **The words** are all in `src/lib/features.ts`, in English and Chinese: the name, a one-line summary, a shorter line for the list (`briefEn`, `briefZh`: one line beside its icon on a phone), the page's headline and intro, how it works, good to know, and which plan (`plan`). `featureGroups` says which feature opens each group and the order of the rest. The page template is `src/components/feature-page.tsx`, the icons `src/components/feature-icon.tsx`.
- **Only what Dan does today gets a page.** What is coming with Dan Pro is in `comingWithPro` at the foot of `/features/`, with no page and no detail. A shop's own ordering site is there too (DAN-248): one has been made, for the Pearl Party demo, but a shop cannot ask for one yet. Its old page, `/features/own-ordering-site/`, leads to `/features/` (`redirects` in `next.config.ts`). A Pro feature says it is part of Dan Pro, a paid plan that is on the way. No feature page quotes a price.
- **Demo buttons** show only where a demo really shows the feature. The shops they open are on Dan Basic, so Pro features have none. (Elm & Co is the one demo on Dan Pro. The home page opens it for a restaurant; no feature page does.)
- **Pictures** are in `public/features/<slug>.webp`, one for each page, set by `shot` in `src/lib/features.ts` (`src/components/feature-shot.tsx` draws the phone or screen frame). They are real screenshots of Dan running locally, with shops seeded from the demo seeds in the cloud (Pearl Party for the ordering and takeaway pages, the orders board and Sales, The Oak Room for the floor plan, the printers and table ordering, and Elm & Co on Dan Pro for the menu import and the Pro features (given seats at its tables, booking hours and a few bookings for the bookings page, and a short breakfast with three menus for the menus by time of day page)), with made-up customers whose phone numbers are from Ofcom's made-up range (07700 900 and three more digits). They were taken on 22 Dec 2026 in the apps' new look (DAN-191), with the local stack's clock set to a Saturday evening, 18:40, so the times read like a dinner rush. `own-ordering-site.webp` is Pearl Party's own site, a separate project, on 17 Dec 2026: no page shows it now, and it is kept for when that page comes back. Phones are 390 by 844 at twice the size. Screens are 1536 by 960 at 1.25, but the web address one is 1440 by 900 at 4/3, so its card starts at the top. Six were taken again on 23 Dec 2026, on the same evening, after the ordering site's shorter banner and two-page checkout and the new Sales page: `ordering-page`, `delivery`, `ways-to-pay`, `table-ordering`, `menu-languages` and `sales`. Retake a picture when the screen it shows changes.
- **`ways-to-pay` shows Stripe's own form** (DAN-246), so it needs a local shop with Stripe's publishable **test** key and its connected account, never a live key. Opening the Pay page asks Stripe for the form, and makes no order and no payment. The picture was taken after a tap on Pay at the counter: Stripe's form then folds down to its tabs, and every way to pay is on one screen. Stripe's test tool, a black button that only a test key brings up, is switched off with Stripe's own `developerTools` option.
- **On a phone a screen shows only the part its page is about** (under 640px): the whole of it would be too small to read. `focus` in `shot` is that part, in the picture's own pixels, at most 700 wide. The words under a picture must be true both of the whole and of that part.
- **`src/lib/features.test.ts`** checks the list: each feature in one group, Dan Pro's last, both languages filled, lines short enough for a phone, related pages that exist, each screen's part for a phone, demo buttons only where allowed, the floor plan's name in Chinese as the dashboard has it (枱位圖), and no prices, em dashes, unbuilt features or AI model names in the copy.

The home page's menu and the Eat-in section on `/how-it-works/` link to these pages, and the header and footer link to `/features/`. The header's five links fit on one line from 1024px; below 1200px they sit a little closer.

## Deploy

Vercel. Import the repo; the framework preset is Next.js. Point the apex domain `dan.partners` at it; it redirects to `www.dan.partners`, the address in `site.siteUrl`. Dan Pro shops use subdomains (`yourshop.dan.partners`) and Basic shops order at `order.dan.partners/yourshop`, so keep the apex for this site. A host that can only serve static files cannot refresh prices from Stripe.

## Pricing

Amounts, Dan's fee and the launch offer are read from the Dan Partners Stripe account (the same `lookup_key`s in test and live). The server requests `GET /v1/prices` with the product expanded, and Next.js caches that response for one hour (`revalidate` 3600 on the fetch, the home and pricing pages, and the layout).

| lookup_key | What it is |
| --- | --- |
| `dan_free_monthly` | Dan Basic, monthly (Stripe still calls the product Dan Free). Product metadata holds the fee and the launch offer. |
| `dan_duo_setup` | Duo setup, one-off. Price or product metadata `compare_at_amount` is the struck-through usual price, in pence. |
| `dan_duo_maintenance_monthly` | Duo maintenance, monthly. Still read so an incomplete Stripe catalogue falls back as a whole. Not shown on the site: there is no paid setup. |

Fee and launch-offer metadata on the Dan Free product: `dan_fee_percent`, `dan_fee_fixed_pence`, `dan_fee_cap_pence`, `promo_free_online_orders_per_month`, `promo_duration_months`.

The public pages quote Dan Basic and Dan's fee only. They do not quote the duo setup or maintenance prices.

**Dan's fee is on every order paid online** (RK, 23 Dec 2026, DAN-247), whichever way and provider: a card, Apple Pay, Google Pay or a bank's app, through Stripe or Square. (No shop can connect Square yet, so the pages say that it is being tested and quote Stripe alone, DAN-285.) Cash, the shop's own card machine and a bank transfer made by hand carry none. Say "orders paid online", never "card payments"; and because a bank's app counts, say that the free kind of bank transfer is the one made by hand. A test in `src/lib/pricing.test.ts` checks it.

**One name for each plan** (DAN-223): the plan every shop starts on is **Dan Basic**, and "free" describes it. `/pricing/#plans` sets Dan Basic beside Dan Pro (`src/components/plan-table.tsx`, the rows in `src/lib/plans.ts`). It names only what is built. Dan Pro's price is undecided, so the table says that it will be announced. `src/lib/plans.test.ts` checks that every Pro feature is in the table and that no row quotes a price.

### `STRIPE_PRICING_KEY`

A restricted Stripe secret key with read access to Prices and Products. Set it in the server environment (for example Vercel's environment variables). It is read only on the server, in `src/lib/get-pricing.ts`.

- Do not prefix it with `NEXT_PUBLIC_`. That would send it to the browser.
- Do not commit the key, and do not put it in the repo.

If `STRIPE_PRICING_KEY` is unset, or Stripe returns an error or an incomplete catalogue, the page uses the published fallback in `src/lib/pricing.ts` (the deal approved on 26 Nov 2026). The site and the build still render. The page revalidates hourly, so adding the key later is picked up without a code change.

## Links: sign in, demo, WhatsApp, email

All links live in `src/site.ts`:

- `siteUrl`: this site's own address (`https://www.dan.partners`). The share image, `robots.txt` and `sitemap.xml` use it.
- `loginUrl`: where the header's "Sign in" goes (`https://online.dan.partners`). Where the dashboard is named, the site reads `online.dan.partners | 網上單拍檔`.
- `demoUrl`: where "View the demo" goes (`https://online.dan.partners/shop/orders?demo=1`, the demo on the orders board).
- `floorDemoUrl`, `cafeDemoUrl`, `takeawayDemoUrl`: where "View the demo" goes on the pages for restaurants (Elm & Co's floor plan), cafés (Mill Lane Café's orders board) and takeaways (Pearl Party's). Bakeries and food shops have no demo shop of their own and open `demoUrl` (DAN-230).
- `orderDemoUrl`: the Takoyaki Party demo (`https://order.dan.partners/demo`). It is the stall in the home page's demo. It is a collection order. Nothing is charged.
- `orderOrigin`: the ordering site. The demo shops in `src/lib/demos.ts` and `src/lib/shop-picker.ts` build each shop link from this origin. Takoyaki Party uses `orderDemoUrl`. Pearl Party is `{orderOrigin}/pearl-party`.
- `cloudOrigin`: the Dan cloud (`https://cloud.dan.partners`), which takes the form to join Dan (see [Joining Dan](#joining-dan)). Nothing else on the site asks it for anything. Each row in `src/lib/demos.ts` ends with its picture's id from the cloud's public shop query, and the picture itself is a copy in this repo, `public/shops/<address>/<id>.jpg`. An id changes only when Dan replaces that photo in the admin app. Then put the new id in the row and save its picture: `curl -fo public/shops/<address>/<id>.jpg https://cloud.dan.partners/shops/<address>/images/<id>/thumb.jpg`.
- `slashieUrl`: Slashie Ltd, named in the footer small print.
- `contactEmail`: where `/contact` sends a shop's message (`hello@dan.partners`), by opening the visitor's email app. The form to join Dan and `/privacy` give it too. It is also where a shop emails its menu: `src/components/send-menu.tsx` says so under "Send us your menu" (the home page and `/how-it-works/`) and at the top of `/contact`.
- `whatsapp`: a full link such as `https://wa.me/44...`. Empty hides the button.
- `email`: an address. Empty hides the button.

The contact button goes to `/contact`. Company details stay in the footer small print.

## Sharing and search

- **Share image:** `/share-image.png` (`src/app/share-image.png/route.tsx`), made once at build time with `next/og`. WhatsApp, Facebook and the like show it with a shared link. It is English only (the built-in font has no Chinese) and names no price, because apps keep a link's picture for a long time. Its path has a file extension so the site's trailing-slash redirect does not apply. Each page that sets its own `openGraph` must list `shareImage` (`src/lib/share-image.ts`), because a page's `openGraph` replaces the layout's.
- **Description:** search results show about 155 characters, so `metaDescriptionEn` and `metaPricingEn` in `src/lib/pricing.ts` stay under 160 (a test checks them).
- **`robots.txt` and `sitemap.xml`:** `src/app/robots.ts` and `src/app/sitemap.ts`. The sitemap is `sitePaths()` in `src/lib/site-pages.ts`: the home page, `/how-it-works/`, `/features/` and each feature's page, `/pricing/`, each business page, `/join/`, `/contact/`, `/privacy/` and `/terms/`, each ending in a slash as the site serves them.
- Chinese has no address of its own yet: it is a switch on the same page, so search engines see the English.

## Words

One name for each thing, the same on every page, in the posts and in the bio (DAN-287).

| Say | In Chinese | Not |
| --- | --- | --- |
| sign in | 登入 | log in |
| ordering page | 點餐網頁 | order page, online store. "Ordering site" is only the bespoke one of Dan Pro, 專屬點餐網站 |
| orders board | 訂單板 | orders screen |
| dashboard | 管理介面 | back office |
| QR code, QR card | 二維碼, 二維碼卡 | QR Code in Chinese |
| bill | 賬單 | basket, cart |
| customer; at a table, guest | 顧客; 客人 | user |
| staff | 職員 | |
| picture (a "photo" only of a menu or a printed card) | 圖片 | photo |
| item | 項目 | dish |
| set-up (noun), set up (verb) | 設定 | setup |

- **How it reads:** what the shop gets first, then how. One idea a sentence. Numbers as figures. "Do not" in full. No "please" on a button, and a button says what happens. Sentence case, except names (`ui-casing.json`).
- **Chinese is written Chinese** (書面語), and says 店舖.
- **Tests:** `src/lib/words.test.ts` reads every piece of copy and fails on another name for the same thing, on spoken Cantonese and on words of praise. The list is `ux-writing.json`.
- **A title in Chinese** breaks between phrases: put `\u200b` where it may. In JSX that needs braces, `zh={"歡迎介紹\u200b你的店舖。"}`.

### Type

Copy is typed with the keys of a keyboard, and `src/lib/typeset.ts` puts in the marks of a printed page on its way to the screen: the apostrophe and the quotes, the dash between two numbers, and a space that keeps a number and its unit on one line. `L` does it, so nobody has to remember. Chinese is left as it is typed.

DM Sans has no even-width figures: its 1 is half as wide as its 0. `src/app/fonts/dan-figures.woff2` (2 KB) is its own ten digits, each on the same width, and `--font-figures` uses it where amounts stand under each other or change: the bill, the chart and the fee table. A price on its own keeps DM Sans's spacing. To make it again:

```bash
python3 scripts/figures-font.py "DMSans[opsz,wght].ttf"
```

## Language

The page holds both languages and `<html lang>` picks one (`src/lib/lang.ts`). The EN / 中文 switch is remembered in `localStorage` (failures are ignored), and a choice made by hand always wins. With none saved, a device whose first language is any kind of Chinese starts in Traditional Chinese, and anything else in English (DAN-231). A script in `<head>` sets it before the first paint; the page as built, which search engines and link previews read, is English. Every link to the dashboard is a `<DashboardLink>`, which adds `?lang=zh` or `?lang=en`, the language being read, to the address; `src/lib/lang.test.ts` fails on a plain `<a>` to it. The Chinese copy is a draft and still needs checking by a Cantonese speaker.

### Chinese font

The Traditional Chinese font is a subset of [Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC) (weights 400 to 700), in `src/app/fonts/` under the SIL Open Font License (`OFL.txt`), with its `@font-face` rules in `src/app/zh-font.css`. It holds only the characters in the site's own source: 1,046 in six files, 312 KB in all. With `next/font/google`, the home page in Chinese downloaded 1.1 MB of fonts; it now downloads about 440 KB. Each file lists its characters in `unicode-range`, so a browser downloads a file only when the page shows one of them. The first file (2 KB) holds the Chinese an English page shows, the 單 in the hero and the 中文 switch, so an English visitor downloads only that one. A character the font does not have, such as the keyboard symbols in the vendored StageShow kit, falls back to the device's font.

`src/lib/zh-font.test.ts` fails when the source has a character the files do not cover. After adding Chinese copy, rebuild them (fonttools and brotli; the font is `ofl/notosanstc` in github.com/google/fonts). A rebuild keeps every character already in the files and only adds:

```bash
pip install fonttools brotli
python3 scripts/subset-zh-font.py "NotoSansTC[wght].ttf"
```

## Motion

On the home page only the two demos move by themselves, and only while they are on screen. The rest answers the visitor. The curves are the apps' own (`--ease-travel`, `--ease-arrive`, `--ease-open` in `globals.css`), nothing bounces, and with reduced motion everything is simply there.

| What | How | Code |
| --- | --- | --- |
| Another page | It comes in from the right, and going back from the left; the header stands still. A kind of shop's thing travels from its bay to its own page. Going back returns to the same place | `page-motion.tsx`, `trade-items.tsx`, `src/app/page-motion.css` |
| The header's panels | They open when the mouse rests on the word, not when it passes; a cut across another word on the way to the panel keeps it open. A small button opens them from the keyboard and by touch | `src/lib/hover.ts`, `header-nav.tsx`, `header-panels.tsx` |
| The phone's menu | A card grows out of its button, whose three lines become a cross | `site-menu.tsx` |
| Buttons and forms | A press is felt at once. While a form is sent its button waits, and it can be sent once. A problem is said under its own field, and goes as soon as it is put right | `form.tsx`, `form.css` |
| Numbers | The digits that changed roll, and the others stand still. While a slider moves they follow at once | `figure.tsx` |
| The fee chart | Point, drag or use the arrow keys. Without Stripe's line the scale closes in on Dan's | `fee-chart.tsx` |
| Dan's menu | The pointer is a red pencil, and the line it is on has its number ringed | `home/menu-list.tsx`, `public/cursors` |
| An answer | It opens its own space | `.opens` in `globals.css` |

The other pages arrive with CSS and a small IntersectionObserver (`src/components/motion.tsx`). Do not put `reveal` on a block taller than the screen: it waits until an eighth of it is in view.

### The skills it was made with

The words, the type and the motion follow twelve skills from [batuhankarasakal/Skills](https://github.com/batuhankarasakal/skills) (MIT): ux-writing, ui-casing, typography-details, text-motion, chart-motion, cursor-craft, hover-intent, interaction-states, surface-morph, icon-morphs, page-transitions and dimensional-icons. None of their code is in this repo. `skills-lock.json` records which version, and `npx skills add batuhankarasakal/Skills` installs them into `.agents/` (ignored by git). Where a skill and the brand differ, the brand wins.
