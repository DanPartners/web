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

export type BusinessSlug = "takeaways" | "restaurants" | "cafes" | "bakeries" | "food-shops";

export type BusinessCopy = {
  slug: BusinessSlug;
  /** The first market. Shown first, with a short label on the home grid. */
  lead?: boolean;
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
  /** Where "View the demo" goes: a demo shop of this kind, where Dan has one (DAN-230). */
  demoUrl: string;
};

export const businesses: BusinessCopy[] = [
  {
    slug: "takeaways",
    lead: true,
    nameEn: "Takeaways",
    nameZh: "外賣店",
    lineEn: "Orders on your own page, already paid, on the board.",
    lineZh: "在自己的網頁下單並付款，訂單送達訂單板。",
    headlineEn: "Online orders on your own page, already paid, ready for the shop.",
    headlineZh: "顧客在店舖自己的網頁下單並付款，訂單隨即送達。",
    subEn:
      "Customers order collection, or delivery by your own driver, from an address such as order.dan.partners/yourshop. The paid order lands on your orders board.",
    subZh: "顧客經店舖自己的網址（例如 order.dan.partners/yourshop）下單自取，或由店舖的司機送達。已付款的訂單會出現在訂單板上。",
    benefits: [
      {
        en: "Your own ordering page, not a marketplace listing beside your competitors.",
        zh: "店舖擁有自己的下單網頁，而非在競爭對手旁邊的平台上架。",
      },
      {
        en: "Collection on your own page. Delivery by your own driver can be turned on or off.",
        zh: "顧客在店舖自己的網頁下單自取。由店舖司機外送，可另行開啟或關閉。",
      },
      {
        en: "The menu can show the English name and the Chinese name. An item can be marked sold out.",
        zh: "餐牌可同時顯示中文名稱及英文名稱。項目可標示為售罄。",
      },
      {
        en: "The customer's order is sent to the shop's tablet or phone.",
        zh: "客人的訂單送到店舖的平板電腦或手機。",
      },
    ],
    paymentEn:
      "The customer orders on the shop's page. A collection order is paid by card through Dan first, unless you also allow paying at the counter or by bank transfer. An order to pay at the counter is paid first, unless you accept it sooner. Delivery is paid before it goes out, online or by bank transfer. Card payments use Stripe Connect on the shop's own Stripe account: the shop is the merchant, and Dan does not hold the money. A card payment appears on the orders board once it is confirmed. For a bank transfer, the customer is shown your account details and a reference, and you confirm receipt before the order is treated as paid.",
    paymentZh:
      "顧客在店舖的網頁下單。自取訂單預設先以經 Dan 的銀行卡付款，除非你另行允許到櫃檯付款或銀行轉賬。到櫃檯付款的訂單須先付款，除非你提早接單。外送須先付款，可網上付款或以銀行轉賬付款。銀行卡付款透過 Stripe Connect 記入店舖自己的 Stripe 帳戶：店舖為商戶，Dan 不代管款項。銀行卡付款一經確認，訂單即出現在訂單板上。銀行轉賬時，顧客會看到店舖的帳戶資料及付款參考；你確認收款後，訂單方視為已付。",
    limitEn:
      "Dan is not a marketplace, and it does not list the shop on Uber Eats or Just Eat. Dan does not book a courier. Customers who already know the shop order on the shop's own page.",
    limitZh: "Dan 不是交易平台，亦不會把店舖刊登於 Uber Eats 或 Just Eat。Dan 不代訂速遞。認識店舖的顧客，在店舖自己的網頁下單。",
    demoUrl: site.takeawayDemoUrl,
  },
  {
    slug: "restaurants",
    nameEn: "Restaurants",
    nameZh: "餐廳",
    lineEn: "Guests order at the table from a QR code.",
    lineZh: "顧客掃描二維碼，在餐桌下單。",
    headlineEn: "Guests order at the table. The order reaches the shop.",
    headlineZh: "顧客在餐桌下單，訂單送達店舖。",
    subEn:
      "A guest scans the QR code on the table and orders from their phone. The table pays by card on the phone, or at the counter. Delivery by your own driver can be turned on as well. A shop can use table service or collection, or both at once.",
    subZh:
      "顧客掃描餐桌上的二維碼，以手機下單。餐桌可以手機用銀行卡付款，或到櫃檯付款。亦可開啟由店舖司機負責的外送。店舖可採用堂食或自取，或同時採用兩者。",
    benefits: [
      {
        en: "Table QR ordering. You choose table service, and each table has its own QR code.",
        zh: "餐桌二維碼下單。你選擇堂食服務後，每張餐桌各有二維碼。",
      },
      {
        en: "One orders board for the room. Delivery by your own driver can be turned on beside it.",
        zh: "全店共用一個訂單板。可另行開啟由店舖司機負責的外送。",
      },
      {
        en: "Each item has a place for the UK's 14 allergens. The shop fills it in. An item can be marked sold out.",
        zh: "每個項目均可填寫英國法定的 14 種致敏原，由店舖填寫。項目可標示為售罄。",
      },
      {
        en: "The shop opens its orders in the browser on any phone or tablet. There is no software or app to install.",
        zh: "店舖收到的訂單可在任何手機或平板電腦的瀏覽器中開啟，無需安裝軟件或應用程式。",
      },
    ],
    paymentEn:
      "A table pays by card on the phone, or at the counter: at the end, or before you start the order, as you set. An order to pay at the counter is marked To pay until you mark it Paid. Card payments through Dan use Stripe Connect on the shop's own account and settle to the shop. Dan does not hold the money. You confirm a bank transfer before that order is treated as paid.",
    paymentZh:
      "餐桌可以手機用銀行卡付款，或到櫃檯付款：用餐後付款，或在你開始準備前付款，由你設定。到櫃檯付款的訂單會標示為「未付款」，直至你標示為已付款。經 Dan 的銀行卡付款使用 Stripe Connect，記入店舖自己的帳戶，並結算至店舖。Dan 不代管款項。銀行轉賬須由你確認收款後，訂單方視為已付。",
    limitEn: "Dan takes orders. Table bookings are part of Dan Pro, a paid plan that is on the way.",
    limitZh: "Dan 負責接收訂單。訂座屬於即將推出的 Dan Pro 付費計劃。",
    demoUrl: site.floorDemoUrl,
  },
  {
    slug: "cafes",
    nameEn: "Cafes",
    nameZh: "咖啡店",
    lineEn: "Skip the queue, or order from the table.",
    lineZh: "無須排隊，或在餐桌下單。",
    headlineEn: "A way through the queue, from the customer's phone.",
    headlineZh: "顧客以手機下單，無須在櫃檯前久候。",
    subEn:
      "Choose collection, so people can order before they reach the counter, or table service, so they order from their seat. A shop can use either, or both at once. Packaged food is another item on the same menu.",
    subZh: "你可選擇自取，讓顧客在抵達櫃檯前下單；或選擇堂食，讓顧客在座位上下單。店舖可採用其中一種，或同時採用兩者。包裝食品與其他食品同列於餐牌。",
    benefits: [
      {
        en: "A skip-the-queue QR card for collection, or a QR code on each table. A shop can use either, or both at once.",
        zh: "自取設有無須排隊的二維碼卡片；堂食則為每張餐桌設二維碼。店舖可選用其中一種，或同時選用兩者。",
      },
      {
        en: "The shop opens its orders in the browser on any phone or tablet. There is no software or app to install.",
        zh: "店舖收到的訂單可在任何手機或平板電腦的瀏覽器中開啟，無需安裝軟件或應用程式。",
      },
      {
        en: "An item can be marked sold out, including packaged food.",
        zh: "項目可標示為售罄，包裝食品亦然。",
      },
      {
        en: "Customers do not create an account. They give a name and phone number only when the order needs them.",
        zh: "顧客無需開立帳戶。只有訂單需要時，顧客才須提供姓名及電話。",
      },
    ],
    paymentEn:
      "Customers pay by card through Dan, at the counter, or by bank transfer, as you allow for that way of ordering. Collection is paid by card first unless you say otherwise. Card payments settle to the shop through Stripe Connect. Dan does not hold the money.",
    paymentZh:
      "顧客可經 Dan 以銀行卡付款、到櫃檯付款，或銀行轉賬，視乎你為該下單方式所開放的選擇。自取預設先以銀行卡付款，除非你另行設定。銀行卡付款經 Stripe Connect 結算至店舖。Dan 不代管款項。",
    limitEn: "Table bookings are part of Dan Pro, a paid plan that is on the way. Dan does not run a separate shop for merchandise.",
    limitZh: "訂座屬於即將推出的 Dan Pro 付費計劃。Dan 不以另一個網店銷售精品。",
    demoUrl: site.cafeDemoUrl,
  },
  {
    slug: "bakeries",
    nameEn: "Bakeries",
    nameZh: "麵包店",
    lineEn: "Collection orders, paid before they arrive.",
    lineZh: "預先下單自取，到店前付款。",
    headlineEn: "Collection orders, paid before the customer arrives.",
    headlineZh: "顧客預先下單自取，並可在到店前付款。",
    subEn:
      "Customers order on the bakery's own page and can pay by card before they collect. Dan does not ask them to pick a time.",
    subZh: "顧客在麵包店自己的網頁下單，並可在取貨前以銀行卡付款。Dan 不會要求顧客選擇取貨時間。",
    benefits: [
      {
        en: "An ordering page of your own, at an address such as order.dan.partners/yourshop.",
        zh: "麵包店擁有自己的下單網頁，網址例如 order.dan.partners/yourshop。",
      },
      {
        en: "An item can be marked sold out when a tray is gone.",
        zh: "一盤食品售完後，可把該項目標示為售罄。",
      },
      {
        en: "Packaged food uses the same page, for collection or for delivery by the shop.",
        zh: "包裝食品使用同一網頁，可自取，或由店舖送達。",
      },
      {
        en: "The ordering page shows the colour and logo you set. The orders board stays in Dan's own look.",
        zh: "下單網頁顯示你設定的顏色及標誌。訂單板則維持 Dan 本身的外觀。",
      },
    ],
    paymentEn:
      "Customers can pay by card through Dan when they order, at the counter, or by bank transfer. An order to pay at the counter starts once it is paid, unless you accept it sooner. Card payments use Stripe Connect and settle to the shop. Dan does not hold the money. The order appears on the board once a card payment is confirmed.",
    paymentZh:
      "顧客下單時可經 Dan 以銀行卡付款、到櫃檯付款，或使用銀行轉賬。到櫃檯付款的訂單，收款後才開始準備，除非你提早接單。銀行卡付款使用 Stripe Connect，並結算至店舖。Dan 不代管款項。銀行卡付款一經確認，訂單即出現在訂單板上，供你接受。",
    limitEn:
      "Dan does not offer timed bake slots, subscription boxes or wholesale ordering. A shop can choose to show an estimated ready time. It is off at the start.",
    limitZh: "Dan 不設按時段預訂烘烤、定期訂購或批發下單。店舖可選擇顯示預計完成時間，預設為關閉。",
    demoUrl: site.demoUrl,
  },
  {
    slug: "food-shops",
    nameEn: "Food shops",
    nameZh: "食品店",
    lineEn: "Your own page for the food you already sell.",
    lineZh: "為現有食品設置自己的下單網頁。",
    headlineEn: "A simple ordering page for the food you already sell.",
    headlineZh: "為你正在銷售的食品，設置一個簡單的下單網頁。",
    subEn: "Customers buy from the shop's own page and collect, or have the shop deliver. Card payments settle to the shop.",
    subZh: "顧客在店舖自己的網頁購買，然後自取，或由店舖送達。銀行卡付款結算至店舖。",
    benefits: [
      {
        en: "An ordering page of your own, such as order.dan.partners/yourshop.",
        zh: "店舖擁有自己的下單網頁，例如 order.dan.partners/yourshop。",
      },
      {
        en: "Collection, and delivery by the shop. You turn delivery on or off.",
        zh: "可自取，亦可由店舖外送。外送由你開啟或關閉。",
      },
      {
        en: "Payment at the counter, by card through Dan, or by bank transfer.",
        zh: "可到櫃檯付款、經 Dan 以銀行卡付款，或銀行轉賬。",
      },
      {
        en: "The customer's order is sent to the shop's tablet or phone.",
        zh: "客人的訂單送到店舖的平板電腦或手機。",
      },
    ],
    paymentEn:
      "The customer orders on the shop's page. Card payments taken through Dan are Stripe Connect charges on the shop's own account, settled to the shop. Dan does not hold the money. You confirm a bank transfer before that order is treated as paid.",
    paymentZh:
      "顧客在店舖的網頁下單。經 Dan 收取的銀行卡付款，是透過 Stripe Connect 記入店舖自己帳戶的收款，並結算至店舖。Dan 不代管款項。銀行轉賬須由你確認收款後，訂單方視為已付。",
    limitEn:
      "This is the shop's own ordering page, not a supermarket system. Dan does not offer warehouse stock control, subscriptions, or delivery by a marketplace.",
    limitZh: "這是店舖自己的下單網頁，而非超級市場系統。Dan 不提供倉庫存貨管理、定期訂購，或由平台代為外送。",
    demoUrl: site.demoUrl,
  },
];

export function businessBySlug(slug: string): BusinessCopy | undefined {
  return businesses.find((business) => business.slug === slug);
}
