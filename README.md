# Dan website (dan.partners)

The public site for Dan. Dan takes orders and payments online for small UK businesses, starting with takeaways. Customers order and pay on their phones, for collection or at the table, and the order reaches the shop. Dan's work ends there. Dan is not a till, and it does not run in the shop without an internet connection.

The home page, a Features page with a page for each feature, a contact page, and one page each for takeaways, restaurants, cafes, bakeries and food shops, in English and Traditional Chinese. The contact form opens the visitor's own email app; nothing is sent to a server. No cookies. Visits are counted anonymously with Vercel Web Analytics (`<Analytics />` in `src/app/layout.tsx`), and the footer says so. Prices are rendered on the server from Stripe.

Next.js 16 (App Router), React 19, TypeScript, Tailwind 4. Fonts (DM Sans, Bodoni Moda, Bricolage Grotesque, Noto Sans TC) come from `next/font/google` and are self-hosted at build. Icons are Lucide.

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

## The hero demo

The hero is a live, looping demo of Dan in use (`src/components/counter-demo`): a customer adds a dish on the shop's ordering page, opens the paper bill and pays; the bill is stamped PAID, leaves the phone and lands on the shop's pile of order slips. On a wide screen the order also lands on the orders board. The phone is drawn after the real ordering site (DanPartners/order). It is React in the page, not a video, and it only runs while it is on screen. With reduced motion it shows one still frame. The copy does not call the slips a kitchen printer.

Above the demo, the shop chips switch shops, and a card holds the shown shop's real QR code (drawn on the server by `src/lib/qr.ts`, npm `qrcode`), so a visitor can order at the demo shop on their own phone.

It is built with [StageShow](https://benji.org/stageshow). The kit parts it uses are vendored, unchanged, in `src/stageshow/kit` (MIT, see `src/stageshow/LICENSE`); ESLint skips that folder. `REHEARSAL.md` beside the component records how the demo was filmed and checked, what is unresolved, and how to film it again.

The demo has three designs and picks one from the width of its column: wide from 940px (the phone, the board and the slips), mid from 560px (the phone beside the slips), compact below (the phone over the slips; the bill moves down). The stage's gutter is drawn out past the column in `.dc-host` (`counter-demo.css`), and `.hero-demo` in `src/app/globals.css` keeps the wide design from starting before the page's wide padding.

The skill itself is not in the repo. `skills-lock.json` records its source and commit; `npx skills add benjitaylor/skills --skill stageshow` installs it into `.agents/` (ignored by git).

## Features pages

`/features/` lists what Dan does today in three groups: for customers, running the shop, and Dan Pro. Each feature has a page of its own at `/features/<slug>/` (DAN-148). Every page is built ahead (`generateStaticParams`), and any other slug is a 404.

- **The words** are all in `src/lib/features.ts`, in English and Chinese: the name, a one-line summary, the page's headline and intro, how it works, good to know, and which plan. The page template is `src/components/feature-page.tsx`, the icons `src/components/feature-icon.tsx`.
- **Only what Dan does today gets a page.** What is decided but not built is in `comingWithPro` at the foot of `/features/`, with no page and no detail. A Pro feature says it is part of Dan Pro, a paid plan that is on the way. No page quotes a price.
- **Demo buttons** show only where a demo really shows the feature. The demo shops are on Dan Basic, so Pro features have none, except Pearl Party for a shop's own ordering site.
- **Pictures** are in `public/features/<slug>.webp`, one for each page, set by `shot` in `src/lib/features.ts` (`src/components/feature-shot.tsx` draws the phone or screen frame). They are real screenshots of Dan running locally: a demo shop called Golden Dragon on Dan Pro, with the demo menu and made-up customers, and Pearl Party's own site for its page. They were retaken on 11 Dec 2026 with the local stack's clock set to a Saturday evening, 18:40, so the times read like a dinner rush and order numbers show four digits, such as #0023 (DAN-149). Retake a picture when the screen it shows changes.
- **`src/lib/features.test.ts`** checks the list: how many features each group has, both languages filled, related pages that exist, demo buttons only where allowed, and no prices, em dashes, unbuilt features or AI model names in the copy.

Feature cards on the home page and the Eat-in section link to these pages, and the header and footer link to `/features/`. The header's eight links fit on one line from 1024px; below 1200px they sit a little closer.

## Deploy

Vercel. Import the repo; the framework preset is Next.js. Point the apex domain `dan.partners` at it; it redirects to `www.dan.partners`, the address in `site.siteUrl`. Dan Pro shops use subdomains (`yourshop.dan.partners`) and Basic shops order at `order.dan.partners/yourshop`, so keep the apex for this site. A host that can only serve static files cannot refresh prices from Stripe.

## Pricing

Amounts, Dan's fee and the launch offer are read from the Dan Partners Stripe account (the same `lookup_key`s in test and live). The server requests `GET /v1/prices` with the product expanded, and Next.js caches that response for one hour (`revalidate` 3600 on the fetch, the page and the layout).

| lookup_key | What it is |
| --- | --- |
| `dan_free_monthly` | Free plan, monthly. Product metadata holds the fee and the launch offer. |
| `dan_duo_setup` | Duo setup, one-off. Price or product metadata `compare_at_amount` is the struck-through usual price, in pence. |
| `dan_duo_maintenance_monthly` | Duo maintenance, monthly. Still read so an incomplete Stripe catalogue falls back as a whole. Not shown on the site: there is no paid setup. |

Fee and launch-offer metadata on the Dan Free product: `dan_fee_percent`, `dan_fee_fixed_pence`, `dan_fee_cap_pence`, `promo_free_online_orders_per_month`, `promo_duration_months`.

The public pages quote the Free plan and Dan's fee only. They do not quote the duo setup or maintenance prices.

### `STRIPE_PRICING_KEY`

A restricted Stripe secret key with read access to Prices and Products. Set it in the server environment (for example Vercel's environment variables). It is read only on the server, in `src/lib/get-pricing.ts`.

- Do not prefix it with `NEXT_PUBLIC_`. That would send it to the browser.
- Do not commit the key, and do not put it in the repo.

If `STRIPE_PRICING_KEY` is unset, or Stripe returns an error or an incomplete catalogue, the page uses the published fallback in `src/lib/pricing.ts` (the deal approved on 26 Nov 2026). The site and the build still render. The page revalidates hourly, so adding the key later is picked up without a code change.

## Links: log in, demo, WhatsApp, email

All links live in `src/site.ts`:

- `siteUrl`: this site's own address (`https://www.dan.partners`). The share image, `robots.txt` and `sitemap.xml` use it.
- `loginUrl`: where the header "Log in" button goes (`https://online.dan.partners`). Where the dashboard is named, the site reads `online.dan.partners | 網上單拍檔`.
- `demoUrl`: where "View the demo" goes (`https://online.dan.partners/shop/orders?demo=1`, the demo on the orders board).
- `orderDemoUrl`: the Takoyaki Party demo (`https://order.dan.partners/demo`). It is the first shop in the hero, whose QR code is drawn on the server (npm `qrcode`), so no QR service is called. It is a collection order. Nothing is charged.
- `orderOrigin`: the ordering site. Demo shops in `src/lib/demos.ts` build each shop link from this origin. Takoyaki Party uses `orderDemoUrl`. Pearl Party is `{orderOrigin}/pearl-party`.
- `cloudOrigin`: the Dan cloud (`https://cloud.dan.partners`), which serves the demo shops' photos and logos like any shop's (DAN-115). Each row in `src/lib/demos.ts` ends with its picture's id from the cloud's public shop query. An id changes only when Dan replaces that photo in the admin app; then copy the new id in.
- `slashieUrl`: Slashie Ltd, named in the footer small print.
- `contactEmail`: where `/contact` sends a shop's message (`join@dan.partners`), by opening the visitor's email app.
- `whatsapp`: a full link such as `https://wa.me/44...`. Empty hides the button.
- `email`: an address. Empty hides the button.

The contact button goes to `/contact`. Company details stay in the footer small print.

## Sharing and search

- **Share image:** `/share-image.png` (`src/app/share-image.png/route.tsx`), made once at build time with `next/og`. WhatsApp, Facebook and the like show it with a shared link. It is English only (the built-in font has no Chinese) and names no price, because apps keep a link's picture for a long time. Its path has a file extension so the site's trailing-slash redirect does not apply. Each page that sets its own `openGraph` must list `shareImage` (`src/lib/share-image.ts`), because a page's `openGraph` replaces the layout's.
- **Description:** search results show about 155 characters, so `metaDescriptionEn` in `src/lib/pricing.ts` stays under 160 (a test checks it).
- **`robots.txt` and `sitemap.xml`:** `src/app/robots.ts` and `src/app/sitemap.ts`. The sitemap lists the home page, each business page, `/features/` and each feature's page, and `/contact`, each ending in a slash as the site serves them.
- Chinese has no address of its own yet: it is a switch on the same page, so search engines see the English.

## Language

The page holds both languages and `<html lang>` picks one. The EN / 中文 switch is remembered in `localStorage` (failures are ignored). The Chinese copy is a draft and still needs checking by a Cantonese speaker.

## Motion

The hero demo leads. The rest of the page only arrives: CSS, plus a small IntersectionObserver for scroll reveals (`src/components/motion.tsx`). Everything is under `prefers-reduced-motion: no-preference`; with reduced motion the page is static and the demo shows its still.
