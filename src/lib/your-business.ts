/**
 * Copy for the Your business pages. One shared template renders these.
 *
 * DRAFT: the Traditional Chinese was written without a native check. It is
 * formal written Chinese (書面語), and a Cantonese speaker should review it
 * before launch, as with the rest of the site.
 *
 * Figures are not stored here. Pages render prices from the pricing helper.
 */

import { site } from "../site.ts";
import type { ItemName } from "./items.ts";

export type BusinessSlug = "takeaways" | "restaurants" | "cafes" | "bakeries" | "food-shops";

export type BusinessCopy = {
  slug: BusinessSlug;
  /** The first market. Shown first, with a short label on the home grid. */
  lead?: boolean;
  /** The thing of this trade, drawn: in its bay on the home page, and at the top of its own page. */
  item: ItemName;
  /** The ground it stands on, in both places: one of Dan's own colours. */
  bay: "seal" | "ink" | "deep" | "paper" | "card";
  nameEn: string;
  nameZh: string;
  lineEn: string;
  lineZh: string;
  headlineEn: string;
  headlineZh: string;
  subEn: string;
  subZh: string;
  benefits: { en: string; zh: string }[];
  paymentEn: string;
  paymentZh: string;
  limitEn: string;
  limitZh: string;
  /** Where "Open the demo dashboard" goes: a demo shop of this kind, where Dan has one (DAN-230). */
  demoUrl: string;
};

export const businesses: BusinessCopy[] = [
  {
    slug: "takeaways",
    item: "bag",
    bay: "seal",
    lead: true,
    nameEn: "Takeaways",
    nameZh: "外賣店",
    lineEn: "Orders on your own page, paid before they reach you.",
    lineZh: "顧客在你自己的網頁下單並付款，訂單隨即送到。",
    headlineEn: "Online orders, already paid when they reach you.",
    headlineZh: "顧客在\u200b店舖自己的\u200b網頁\u200b下單並付款，\u200b訂單隨即\u200b送到店舖。",
    subEn:
      "Customers order collection, or delivery by your own driver, from an address such as order.dan.partners/yourshop. The paid order lands on your orders board.",
    subZh: "顧客經店舖自己的網址（例如 order.dan.partners/yourshop）下單自取，或由店舖的司機送達。已付款的訂單會出現在訂單板上。",
    benefits: [
      {
        en: "Your own ordering page, not a marketplace listing beside your competitors.",
        zh: "你自己的點餐網頁，而非在競爭對手旁邊的平台上架。",
      },
      {
        en: "Collection, and delivery by your own driver. You turn each one on or off.",
        zh: "自取，以及由你的司機外送，可分別開啟或關閉。",
      },
      {
        en: "Item names in English and Chinese. Mark an item sold out with one tap.",
        zh: "項目名稱以中英文並列，一按即可標示售罄。",
      },
      {
        en: "Orders arrive in the browser, on any phone or tablet. There is nothing to install.",
        zh: "訂單送到任何手機或平板電腦的瀏覽器，無需安裝任何軟件。",
      },
    ],
    paymentEn:
      "A collection order is paid by card first, unless you also allow paying at the counter or by bank transfer. An order to pay at the counter is paid first, unless you accept it sooner. Delivery is paid before it goes out, online or by bank transfer. Card payments go through Stripe to your own Stripe account: your shop is the merchant, and Dan does not hold the money. For a bank transfer, the customer sees your account details and a reference. The order counts as paid once you confirm the money has arrived.",
    paymentZh:
      "自取訂單預設先以銀行卡付款，除非你同時允許到櫃檯付款或銀行轉賬。到櫃檯付款的訂單須先付款，除非你提早接單。外送須先付款，可網上付款或以銀行轉賬付款。銀行卡付款經 Stripe 存入你自己的 Stripe 帳戶：店舖為商戶，Dan 不代管款項。銀行轉賬時，顧客會看到你的帳戶資料及付款參考；你確認收款後，訂單方視為已付。",
    limitEn:
      "Dan is not a marketplace. It does not list your shop on Uber Eats or Just Eat, and it does not book couriers. It is for the customers who already know you.",
    limitZh: "Dan 不是交易平台，不會把店舖刊登於 Uber Eats 或 Just Eat，亦不代訂速遞。Dan 為已認識你店舖的顧客而設。",
    demoUrl: site.takeawayDemoUrl,
  },
  {
    slug: "restaurants",
    item: "cloche",
    bay: "ink",
    nameEn: "Restaurants",
    nameZh: "餐廳",
    lineEn: "Guests order from a QR card on their table.",
    lineZh: "客人掃描餐桌上的二維碼卡點餐。",
    headlineEn: "Guests order from their table, straight to you.",
    headlineZh: "客人在餐桌\u200b點餐，\u200b訂單直接\u200b送到店舖。",
    subEn:
      "A guest scans the QR card on the table and orders on their phone. The table pays by card on the phone, or at the counter. You can use table service or collection, or both at once, and turn on delivery by your own driver as well.",
    subZh:
      "客人掃描餐桌上的二維碼卡，以手機點餐。餐桌可用手機以銀行卡付款，或到櫃檯付款。你可採用堂食或自取，或同時採用兩者，亦可開啟由你的司機負責的外送。",
    benefits: [
      {
        en: "A QR card for each table, and one shared bill for everyone sitting there.",
        zh: "每張餐桌各有二維碼卡，同桌客人共用一張賬單。",
      },
      {
        en: "One orders board for the whole room, beside a live floor plan.",
        zh: "全店共用一個訂單板，並附即時枱位圖。",
      },
      {
        en: "Each item has a place for the UK's 14 allergens, which you fill in.",
        zh: "每個項目均可填寫英國法定的 14 種致敏原，由你填寫。",
      },
      {
        en: "Orders arrive in the browser, on any phone or tablet. There is nothing to install.",
        zh: "訂單送到任何手機或平板電腦的瀏覽器，無需安裝任何軟件。",
      },
    ],
    paymentEn:
      "A table pays by card on the phone, or at the counter: at the end, or before you start the order, as you set. An order to pay at the counter says To pay until you mark it Paid. Card payments go through Stripe to your own Stripe account, and Dan does not hold the money. A bank transfer counts as paid once you confirm it has arrived.",
    paymentZh:
      "餐桌可以手機用銀行卡付款，或到櫃檯付款：用餐後付款，或在你開始準備前付款，由你設定。到櫃檯付款的訂單會標示為「未付款」，直至你標示為已付款。銀行卡付款經 Stripe 存入你自己的 Stripe 帳戶，Dan 不代管款項。銀行轉賬須由你確認收款後，訂單方視為已付。",
    limitEn: "Dan takes orders. Table bookings are part of Dan Pro, a paid plan that is on the way.",
    limitZh: "Dan 負責接收訂單。訂座屬於即將推出的 Dan Pro 付費計劃。",
    demoUrl: site.floorDemoUrl,
  },
  {
    slug: "cafes",
    item: "coffee-machine",
    bay: "deep",
    nameEn: "Cafes",
    nameZh: "咖啡店",
    lineEn: "Order ahead, or from the table.",
    lineZh: "預先下單，或在餐桌點餐。",
    headlineEn: "Customers order before they reach the counter.",
    headlineZh: "顧客抵達\u200b櫃檯前，\u200b已經下單。",
    subEn:
      "Choose collection, so customers order before they reach the counter, or table service, so they order from their seat. You can use either, or both at once. Packaged food goes on the same menu.",
    subZh: "你可選擇自取，讓顧客在抵達櫃檯前下單；或選擇堂食，讓客人在座位上點餐。你可採用其中一種，或同時採用兩者。包裝食品可列於同一份餐牌。",
    benefits: [
      {
        en: "A QR card for collection, or one on each table. You can use either, or both at once.",
        zh: "自取用的二維碼卡，或每張餐桌一張。你可採用其中一種，或同時採用兩者。",
      },
      {
        en: "Orders arrive in the browser, on any phone or tablet. There is nothing to install.",
        zh: "訂單送到任何手機或平板電腦的瀏覽器，無需安裝任何軟件。",
      },
      {
        en: "Mark any item sold out with one tap, packaged food included.",
        zh: "一按即可標示項目售罄，包裝食品亦然。",
      },
      {
        en: "Customers do not create an account. They give a name and phone number only when the order needs them.",
        zh: "顧客無需開立帳戶。只有訂單需要時，顧客才須提供姓名及電話。",
      },
    ],
    paymentEn:
      "Customers pay by card, at the counter or by bank transfer: you choose which for each way of ordering. Collection is paid by card first, unless you say otherwise. Card payments go through Stripe to your own Stripe account, and Dan does not hold the money.",
    paymentZh:
      "顧客可用銀行卡付款、到櫃檯付款或銀行轉賬，由你為每種下單方式選擇。自取預設先以銀行卡付款，除非你另行設定。銀行卡付款經 Stripe 存入你自己的 Stripe 帳戶，Dan 不代管款項。",
    limitEn: "Table bookings are part of Dan Pro, a paid plan that is on the way. Dan does not run a separate shop for merchandise.",
    limitZh: "訂座屬於即將推出的 Dan Pro 付費計劃。Dan 不以另一個網店銷售精品。",
    demoUrl: site.cafeDemoUrl,
  },
  {
    slug: "bakeries",
    item: "mixer",
    bay: "paper",
    nameEn: "Bakeries",
    nameZh: "麵包店",
    lineEn: "Collection orders, paid before the customer arrives.",
    lineZh: "預先下單自取，到店前付款。",
    headlineEn: "Collection orders, paid before the customer arrives.",
    headlineZh: "顧客\u200b預先下單\u200b自取，\u200b並可在\u200b到店前\u200b付款。",
    subEn:
      "Customers order on your own page, and can pay by card before they collect. Dan does not ask them to pick a time.",
    subZh: "顧客在你自己的網頁下單，並可在取貨前以銀行卡付款。Dan 不會要求顧客選擇取貨時間。",
    benefits: [
      {
        en: "An ordering page of your own, at an address such as order.dan.partners/yourshop.",
        zh: "你自己的點餐網頁，網址例如 order.dan.partners/yourshop。",
      },
      {
        en: "Mark an item sold out when the tray is empty.",
        zh: "一盤食品售完後，一按即可標示售罄。",
      },
      {
        en: "Packaged food on the same page, for collection or for delivery by your own driver.",
        zh: "包裝食品列於同一網頁，可自取，或由你的司機外送。",
      },
      {
        en: "Your own colour and logo on the ordering page.",
        zh: "點餐網頁採用你自己的顏色及標誌。",
      },
    ],
    paymentEn:
      "Customers pay by card when they order, at the counter, or by bank transfer. An order to pay at the counter starts once it is paid, unless you accept it sooner. Card payments go through Stripe to your own Stripe account, and Dan does not hold the money. A card order reaches your board once the payment is confirmed.",
    paymentZh:
      "顧客可在下單時以銀行卡付款、到櫃檯付款，或使用銀行轉賬。到櫃檯付款的訂單，收款後才開始準備，除非你提早接單。銀行卡付款經 Stripe 存入你自己的 Stripe 帳戶，Dan 不代管款項。銀行卡付款一經確認，訂單即出現在訂單板上。",
    limitEn:
      "Dan does not offer timed bake slots, subscription boxes or wholesale orders. You can choose to show an estimated ready time. It is off at the start.",
    limitZh: "Dan 不設按時段預訂烘烤、定期訂購或批發訂單。你可選擇顯示預計完成時間，預設為關閉。",
    demoUrl: site.demoUrl,
  },
  {
    slug: "food-shops",
    item: "shop-basket",
    bay: "card",
    nameEn: "Food shops",
    nameZh: "食品店",
    lineEn: "Your own page for the food you already sell.",
    lineZh: "為現有食品設置自己的點餐網頁。",
    headlineEn: "An ordering page for the food you sell.",
    headlineZh: "為你銷售的\u200b食品，\u200b設置\u200b點餐網頁。",
    subEn: "Customers order on your own page, then collect, or you deliver. Card payments go to your own Stripe account.",
    subZh: "顧客在你自己的網頁下單，然後自取，或由你外送。銀行卡付款存入你自己的 Stripe 帳戶。",
    benefits: [
      {
        en: "An ordering page of your own, such as order.dan.partners/yourshop.",
        zh: "你自己的點餐網頁，例如 order.dan.partners/yourshop。",
      },
      {
        en: "Collection, and delivery by your own driver. You turn each one on or off.",
        zh: "自取，以及由你的司機外送，可分別開啟或關閉。",
      },
      {
        en: "Payment by card, at the counter, or by bank transfer.",
        zh: "可用銀行卡付款、到櫃檯付款，或銀行轉賬。",
      },
      {
        en: "Orders arrive in the browser, on any phone or tablet. There is nothing to install.",
        zh: "訂單送到任何手機或平板電腦的瀏覽器，無需安裝任何軟件。",
      },
    ],
    paymentEn:
      "Customers pay by card, at the counter or by bank transfer. Card payments go through Stripe to your own Stripe account, and Dan does not hold the money. A bank transfer counts as paid once you confirm it has arrived.",
    paymentZh:
      "顧客可用銀行卡付款、到櫃檯付款或銀行轉賬。銀行卡付款經 Stripe 存入你自己的 Stripe 帳戶，Dan 不代管款項。銀行轉賬須由你確認收款後，訂單方視為已付。",
    limitEn:
      "Dan gives you an ordering page, not a supermarket system. It does not offer warehouse stock control, subscriptions or delivery by a marketplace.",
    limitZh: "Dan 提供的是點餐網頁，而非超級市場系統。Dan 不提供倉庫存貨管理、定期訂購，或由平台代為外送。",
    demoUrl: site.demoUrl,
  },
];

export function businessBySlug(slug: string): BusinessCopy | undefined {
  return businesses.find((business) => business.slug === slug);
}
