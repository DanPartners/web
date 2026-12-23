/**
 * The Features pages (DAN-148): /features lists what Dan does today by the job
 * it does for the shop (DAN-223), and each feature has its own page at
 * /features/<slug>. One template renders them.
 *
 * Only what is built is listed (RK, 11 Dec 2026). What is decided for Dan Pro
 * but not built is in `comingWithPro`, with no page of its own. Every claim is
 * checked against the wiki (Plans-and-Tiers, Customer-Ordering, Shop-Dashboard,
 * Menu-Kitchen-and-Loyalty). Dan Pro's price is undecided: never state one.
 *
 * DRAFT: the Traditional Chinese was written without a native check. It is
 * formal written Chinese (書面語), and a Cantonese speaker should review it
 * before launch, as with the rest of the site.
 */

/** The job a feature does for the shop. The plan is on the feature itself. */
export type FeatureGroup = "orders" | "service" | "grow";

export type FeatureSlug =
  | "ordering-page"
  | "order-ahead"
  | "table-ordering"
  | "delivery"
  | "ways-to-pay"
  | "menu-and-allergens"
  | "order-tracking"
  | "orders-board"
  | "kitchen-printing"
  | "floor-plan"
  | "sales"
  | "menu-import"
  | "own-web-address"
  | "stock-counts"
  | "promo-codes"
  | "table-bookings"
  | "table-calls"
  | "kitchen-screens"
  | "menus-by-time-of-day"
  | "menu-languages"
  | "ai-assistant"
  | "own-ordering-site";

type Copy = { en: string; zh: string };

/** A real screenshot from Dan, in `public/features/`. */
export type FeatureShot = {
  src: string;
  /** The same screen with Dan set to Chinese, if taken. */
  srcZh?: string;
  /** "phone": the customer's or staff's phone. "screen": a tablet or computer. */
  kind: "phone" | "screen";
  width: number;
  height: number;
  /** For a screen: the part a phone shows, in the picture's own pixels. The whole of it would be too small to read. What `alt` says must be true of this part too. */
  focus?: { x: number; y: number; width: number; height: number };
  altEn: string;
  altZh: string;
};

/** Where the page's "try it" button goes. Dan Pro features have none, except a shop's own ordering site: the demos these open are on Dan Basic. */
export type FeatureDemo = "order" | "pearl" | "dashboard";

export type Feature = {
  slug: FeatureSlug;
  /** "basic" is on every plan. "pro" is part of Dan Pro. */
  plan: "basic" | "pro";
  nameEn: string;
  nameZh: string;
  /** A sentence for cards, and for search results. */
  lineEn: string;
  lineZh: string;
  /** One short line for the list on /features. It must fit beside the icon on a phone. */
  briefEn: string;
  briefZh: string;
  headlineEn: string;
  headlineZh: string;
  introEn: string;
  introZh: string;
  /** How it works. */
  points: Copy[];
  /** Good to know: limits and what it does not do. */
  notes: Copy[];
  /** Which plan has it, where that is not simply the feature's plan. */
  planEn?: string;
  planZh?: string;
  demo?: FeatureDemo;
  shot?: FeatureShot;
  related: FeatureSlug[];
};

/**
 * The three groups on /features, by job (DAN-223). Each opens with `lead`, which
 * shows its real picture, then lists `rest` in a line each: what every shop has
 * first, then what Dan Pro adds.
 */
export const featureGroups: {
  key: FeatureGroup;
  nameEn: string;
  nameZh: string;
  titleEn: string;
  titleZh: string;
  lead: FeatureSlug;
  rest: FeatureSlug[];
}[] = [
  {
    key: "orders",
    nameEn: "Take orders",
    nameZh: "接受訂單",
    titleEn: "Take orders, and get paid",
    titleZh: "接受訂單，並收取款項",
    lead: "ordering-page",
    rest: [
      "order-ahead",
      "table-ordering",
      "delivery",
      "ways-to-pay",
      "menu-and-allergens",
      "menu-import",
      "order-tracking",
      "table-bookings",
    ],
  },
  {
    key: "service",
    nameEn: "Run service",
    nameZh: "店舖運作",
    titleEn: "Run a busy service",
    titleZh: "應付繁忙時段",
    lead: "orders-board",
    rest: ["floor-plan", "kitchen-printing", "kitchen-screens", "table-calls", "stock-counts", "menus-by-time-of-day"],
  },
  {
    key: "grow",
    nameEn: "Grow",
    nameZh: "拓展生意",
    titleEn: "Know your numbers, and grow",
    titleZh: "掌握數據，拓展生意",
    lead: "sales",
    rest: ["promo-codes", "own-web-address", "own-ordering-site", "menu-languages", "ai-assistant"],
  },
];

export const features: Feature[] = [
  // What every shop has
  {
    slug: "ordering-page",
    plan: "basic",
    nameEn: "Your ordering page",
    nameZh: "你的點餐網頁",
    lineEn: "Customers order and pay on your own page, with no app and no account.",
    lineZh: "顧客在店舖自己的網頁下單付款，無需應用程式，亦無需開立帳戶。",
    briefEn: "Your own page for orders",
    briefZh: "店舖自己的點餐網頁",
    headlineEn: "Your own page for orders, not a marketplace listing.",
    headlineZh: "店舖自己的點餐網頁，而非外賣平台上的一個項目。",
    introEn:
      "Every shop gets an ordering page at an address such as order.dan.partners/yourshop. It leads with your colour and logo, and customers order on it from their phones with no app and no account.",
    introZh:
      "每間店舖都有自己的點餐網頁，網址例如 order.dan.partners/yourshop。網頁以店舖的顏色及標誌為主，顧客用手機即可下單，無需下載應用程式，亦無需開立帳戶。",
    points: [
      {
        en: "Customers give a name and a phone number. They do not sign up or sign in.",
        zh: "顧客只須留下姓名及電話號碼，無需註冊或登入。",
      },
      {
        en: "The menu shows English, Chinese or both, with a photo for each item where you have one.",
        zh: "餐牌可顯示英文、中文或兩者並列，並可為項目附上相片。",
      },
      {
        en: "The bill sits at the foot of the menu. Customers check the order on one page, then pay on the next.",
        zh: "賬單置於餐牌底部。顧客先在一頁核對訂單，再於下一頁付款。",
      },
      {
        en: "A QR code card for the counter or the window comes from the dashboard.",
        zh: "可從管理介面取得 QR 碼卡，放在櫃檯或櫥窗。",
      },
    ],
    notes: [
      {
        en: "While the shop is closed, the menu can still be read, and the page says no orders are being taken for now.",
        zh: "店舖休息時，顧客仍可瀏覽餐牌，網頁會註明暫不接受訂單。",
      },
      {
        en: "On Dan Pro, the page can also have your own web address.",
        zh: "使用 Dan Pro 的店舖，網頁亦可使用自己的網址。",
      },
    ],
    demo: "order",
    shot: {
      src: "/features/ordering-page.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "Pearl Party's ordering page on a phone, with its menu in English and Chinese.",
      altZh: "Pearl Party 的點餐網頁在手機上的樣子，餐牌以中英文列出。",
    },
    related: ["order-ahead", "menu-and-allergens", "own-web-address"],
  },
  {
    slug: "order-ahead",
    plan: "basic",
    nameEn: "Order ahead for collection",
    nameZh: "預先下單自取",
    lineEn: "Customers skip the queue: they order and pay on their phone, then come back when it is ready.",
    lineZh: "顧客無需排隊：用手機下單付款，準備好後再回來取。",
    briefEn: "Order, pay, then collect",
    briefZh: "先下單付款，再來取餐",
    headlineEn: "Skip the queue: order, pay, and collect when it is ready.",
    headlineZh: "無需排隊：下單、付款，準備好再來取。",
    introEn:
      "A customer scans your skip-the-queue QR code or opens your link, orders and pays, and gets on with something else. The order's page tells them when it is ready.",
    introZh: "顧客掃描店舖的免排隊 QR 碼或開啟連結，下單付款後便可去做其他事情。訂單頁面會通知他們何時可取。",
    points: [
      {
        en: "A paid order reaches your orders board straight away.",
        zh: "已付款的訂單會即時送達訂單板。",
      },
      {
        en: "While the order's page is open, it says Ready in large type, with the number to show at the counter.",
        zh: "訂單頁面開啟時，會以大字顯示「可取」，以及在櫃檯出示的編號。",
      },
      {
        en: "You can show customers an estimated wait, worked out from how long recent orders took.",
        zh: "你可以向顧客顯示預計等候時間，按最近訂單所需的時間計算。",
      },
      {
        en: "Collection can be on alone, or beside table orders and delivery.",
        zh: "自取可單獨開啟，亦可與堂食及外送同時開啟。",
      },
    ],
    notes: [
      {
        en: "There is no collection time to book. Scheduled orders are coming with Dan Pro.",
        zh: "目前不設預約取餐時間。預約訂單即將隨 Dan Pro 推出。",
      },
      {
        en: "Dan does not send a text or an email when the order is ready. The customer sees it on the order's page, or in a notification if they allow one.",
        zh: "訂單可取時，Dan 不會發送短訊或電郵；顧客可在訂單頁面查看，或在允許通知後從手機通知得知。",
      },
    ],
    demo: "order",
    shot: {
      src: "/features/order-ahead.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "An order's page on a phone saying Ready in large type, with the order number to show at the counter.",
      altZh: "手機上的訂單頁面以大字顯示訂單可取，並列出在櫃檯出示的訂單號碼。",
    },
    related: ["order-tracking", "ways-to-pay", "ordering-page"],
  },
  {
    slug: "table-ordering",
    plan: "basic",
    nameEn: "Order at the table",
    nameZh: "餐桌點餐",
    lineEn: "Each table has its own QR card. Guests order together on one shared bill.",
    lineZh: "每張餐桌都有專屬 QR 碼卡。客人可在同一張賬單上一起點餐。",
    briefEn: "One QR card, one shared bill",
    briefZh: "一張 QR 碼卡，一張共用賬單",
    headlineEn: "Guests scan the table's card and order together.",
    headlineZh: "客人掃描餐桌上的卡，一起點餐。",
    introEn:
      "Every table on your floor plan has a QR card of its own. The first scan opens the table, the rest of the party join with the same card, and every phone adds to one bill for the table.",
    introZh:
      "枱位圖上的每張餐桌都有專屬 QR 碼卡。第一次掃描即開啟餐桌，同桌其他客人用同一張卡加入，每部手機都加到同一張餐桌賬單。",
    points: [
      {
        en: "Each line on the bill says who added it, and anyone at the table can send the order.",
        zh: "賬單上每一項都註明由誰加入，同桌任何人都可送出訂單。",
      },
      {
        en: "The table pays at the counter first, or by card on the phone, as you set.",
        zh: "餐桌可先到櫃檯付款，或用手機以銀行卡付款，由你設定。",
      },
      {
        en: "If you like, staff open each table before guests can order.",
        zh: "你亦可設定由職員先開啟餐桌，客人才可點餐。",
      },
      {
        en: "A new key for a card stops old links and photos of it working, and the printed card keeps working.",
        zh: "為餐桌卡更換新密鑰後，舊連結及相片即告失效，印好的卡則可繼續使用。",
      },
    ],
    notes: [
      {
        en: "An order at a table comes from a phone that joined it. Typing a table's name into the address orders nothing.",
        zh: "餐桌訂單必須來自已加入該餐桌的手機。在網址中輸入桌號不能點餐。",
      },
      {
        en: "Table orders and collection can be on together.",
        zh: "堂食及自取可同時開啟。",
      },
    ],
    shot: {
      src: "/features/table-ordering.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "A table's bill on a phone: one bill for the whole table, with who added each line.",
      altZh: "手機上的餐桌賬單，全桌共用一張賬單，並列明每項由誰加入。",
    },
    related: ["floor-plan", "table-calls", "ways-to-pay"],
  },
  {
    slug: "delivery",
    plan: "basic",
    nameEn: "Delivery by your own driver",
    nameZh: "由你的司機外送",
    lineEn: "Turn on delivery with a fee and a minimum you set. Your own driver takes it out.",
    lineZh: "開啟外送功能，費用及最低消費由你設定，並由你自己的司機送遞。",
    briefEn: "You set the fee and the minimum",
    briefZh: "運費及最低消費由你設定",
    headlineEn: "Delivery on your own terms, by your own driver.",
    headlineZh: "按你的條件，由你自己的司機外送。",
    introEn:
      "Delivery is a switch of its own, beside collection and table orders. You set a fixed fee and a minimum order, and the customer gives an address and a UK postcode.",
    introZh: "外送是一項獨立功能，與自取及堂食並列。你設定固定運費及最低消費，顧客提供地址及英國郵政編號。",
    points: [
      {
        en: "The minimum is checked on the bill, and the fee is added after it.",
        zh: "最低消費按賬單計算，運費另加。",
      },
      {
        en: "Delivery is paid online, by card or bank transfer. There is no cash on delivery.",
        zh: "外送須於網上以銀行卡或銀行轉賬付款，不設貨到付款。",
      },
      {
        en: "A delivery order always has the customer's name and phone number, in case your driver needs to call.",
        zh: "外送訂單一定附有顧客姓名及電話號碼，方便司機聯絡。",
      },
      {
        en: "The kitchen ticket shows the address and phone number for the driver.",
        zh: "廚房單據會顯示地址及電話號碼，供司機使用。",
      },
    ],
    notes: [
      {
        en: "Dan does not book a courier.",
        zh: "Dan 不代訂速遞。",
      },
    ],
    shot: {
      src: "/features/delivery.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "Checkout on a phone with delivery chosen, showing its fee and the minimum order.",
      altZh: "手機上的結賬頁面已選擇外送，列出外送費及最低消費。",
    },
    related: ["ways-to-pay", "order-ahead", "kitchen-printing"],
  },
  {
    slug: "ways-to-pay",
    plan: "basic",
    nameEn: "Ways to pay",
    nameZh: "付款方式",
    lineEn: "Card through Dan, with Apple Pay and Google Pay, paying at the counter, and bank transfer.",
    lineZh: "經 Dan 以銀行卡付款（支援 Apple Pay 及 Google Pay）、到櫃檯付款，以及銀行轉賬。",
    briefEn: "Card, counter or bank transfer",
    briefZh: "銀行卡、櫃檯或銀行轉賬",
    headlineEn: "Take payment the ways you choose.",
    headlineZh: "以你選擇的方式收款。",
    introEn:
      "You switch each way to pay on or off for collection, tables and delivery. Customers are only offered the ways you have switched on.",
    introZh: "你可按自取、堂食及外送，分別開啟或關閉各種付款方式。顧客只會看到你已開啟的方式。",
    points: [
      {
        en: "Card payments go through Stripe to the shop's own Stripe account. Dan does not hold the money.",
        zh: "銀行卡付款經 Stripe 直接存入店舖自己的 Stripe 帳戶，Dan 不經手款項。",
      },
      {
        en: "Apple Pay and Google Pay show on phones that have them.",
        zh: "支援的手機會顯示 Apple Pay 及 Google Pay。",
      },
      {
        en: "Other ways to pay that are on in your own Stripe account, such as Pay By Bank App, show on the Pay page too.",
        zh: "你在自己的 Stripe 帳戶內開啟的其他付款方式，例如以銀行應用程式付款（Pay By Bank App），亦會在付款頁面顯示。",
      },
      {
        en: "An order to pay at the counter waits in New, marked To pay. Once you mark it Paid, the shop starts it.",
        zh: "到櫃檯付款的訂單會在「新單」等候，並標示為「未付款」；你標示為已付款後，店舖才開始準備。",
      },
      {
        en: "For a bank transfer, the customer sees your account details and a reference. You mark it Paid or Not received.",
        zh: "銀行轉賬時，顧客會看到你的帳戶資料及付款參考；你可標示為已付款或未收到。",
      },
    ],
    notes: [
      {
        en: "A card order reaches the board once it is paid. If you reject it, the customer is refunded in full through Stripe.",
        zh: "銀行卡訂單付款後才會出現在訂單板。若你拒絕訂單，款項會經 Stripe 全數退還顧客。",
      },
      {
        en: "Dan's fee applies to orders paid online only, by card or in a bank's app, not to payments at the counter or bank transfers made by hand.",
        zh: "Dan 的費用只適用於網上付款的訂單（以銀行卡或銀行應用程式付款），到櫃檯付款及手動銀行轉賬均不收取。",
      },
    ],
    demo: "order",
    shot: {
      src: "/features/ways-to-pay.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "The payment step on a phone, offering card, Pay By Bank App, paying at the counter and bank transfer.",
      altZh: "手機上的付款步驟，可選銀行卡付款、以銀行應用程式付款（Pay By Bank App）、到櫃檯付款或銀行轉賬。",
    },
    related: ["order-ahead", "orders-board", "delivery"],
  },
  {
    slug: "menu-and-allergens",
    plan: "basic",
    nameEn: "Menu, options and allergens",
    nameZh: "餐牌、選項及致敏原",
    lineEn: "Items in English and Chinese, choices and extras, sold out at a tap, and the UK's 14 allergens.",
    lineZh: "中英文項目、選項及附加項目、一按標示售罄，以及英國法定的 14 種致敏原。",
    briefEn: "Choices, extras and 14 allergens",
    briefZh: "選項、附加項目及致敏原",
    headlineEn: "A menu that says what is in it.",
    headlineZh: "清楚列明內容的餐牌。",
    introEn:
      "You keep the menu in the dashboard: items with your menu numbers, English and Chinese names, prices, photos and categories. Customers see a change once you publish it.",
    introZh: "你在管理介面管理餐牌：項目編號、中英文名稱、價錢、相片及類別。發布後，顧客即可看到更新。",
    points: [
      {
        en: "An item can have choices, such as a size or a filling, and extras the customer can add.",
        zh: "項目可設選項（例如大小或餡料），以及顧客可加選的附加項目。",
      },
      {
        en: "Charges and discounts can apply to the whole bill.",
        zh: "整張賬單可設附加費或折扣。",
      },
      {
        en: "Each item records which of the UK's 14 allergens it has. A choice that brings one says so before it is chosen, and the customer confirms the allergens before ordering.",
        zh: "每個項目記錄含有英國法定 14 種致敏原中的哪幾種。若某個選項帶有致敏原，顧客選擇前會看到提示，並須在下單前確認致敏原。",
      },
      {
        en: "Sold out is one tap. The item stays on the menu but cannot be ordered.",
        zh: "一按即可標示售罄。項目仍會顯示，但不能下單。",
      },
      {
        en: "You can add checks of your own, such as 18 and over, for the customer to confirm.",
        zh: "你亦可自設確認事項，例如年滿 18 歲，供顧客確認。",
      },
    ],
    notes: [
      {
        en: "A tick is the customer's own statement. A shop selling age-restricted goods must still check at handover.",
        zh: "顧客的確認只代表其本人聲明。售賣受年齡限制貨品的店舖，交收時仍須核實。",
      },
    ],
    demo: "order",
    shot: {
      src: "/features/menu-and-allergens.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "An item on a phone, with its allergens and its choices.",
      altZh: "手機上的項目詳情，列出致敏原及選項。",
    },
    related: ["menu-import", "stock-counts", "menu-languages"],
  },
  {
    slug: "order-tracking",
    plan: "basic",
    nameEn: "Following the order",
    nameZh: "追蹤訂單",
    lineEn: "Each order has a private page that shows where it has got to, live.",
    lineZh: "每張訂單都有專用頁面，即時顯示訂單進度。",
    briefEn: "A live page for each order",
    briefZh: "每張訂單都有即時進度",
    headlineEn: "Customers can see where their order is.",
    headlineZh: "顧客隨時看到訂單進度。",
    introEn:
      "After ordering, the customer lands on the order's own page, on a private link. It shows each stage as the shop moves the order on: received, being prepared, ready to collect, collected.",
    introZh: "下單後，顧客會進入訂單的專用頁面（私人連結）。店舖每推進一步，頁面即顯示相應階段：已收到、準備中、可取、已取。",
    points: [
      {
        en: "At a table it says on its way, then served. A delivery says on its way, then delivered.",
        zh: "堂食會顯示送餐中及已奉上；外送會顯示送遞中及已送達。",
      },
      {
        en: "When the order is ready, the page says so in large type, the tab's title changes, and the phone buzzes where it can.",
        zh: "訂單可取時，頁面會以大字顯示，分頁標題亦會改變，手機在可行情況下會震動。",
      },
      {
        en: "If the page was closed, the shop's menu on that phone shows the open order and links back to it.",
        zh: "若頁面已關閉，該手機上的店舖餐牌會顯示尚未完成的訂單，並連回訂單頁面。",
      },
      {
        en: "The customer can save the bill as an image or have it emailed.",
        zh: "顧客可將賬單儲存為圖片，或以電郵收取。",
      },
    ],
    notes: [
      {
        en: "Dan does not send a text. A customer who allows it gets a notification when the order is ready, even with the page closed. Safari on an iPhone does not offer this yet.",
        zh: "Dan 不會發送短訊。顧客如允許通知，即使已關閉頁面，訂單準備好時手機仍會收到通知；iPhone 的 Safari 暫未支援。",
      },
      {
        en: "If the shop rejects or cancels a paid order, the page says so, and that a refund can take a few days to reach the card.",
        zh: "若店舖拒絕或取消已付款的訂單，頁面會註明，並說明退款或需數天才會退回銀行卡。",
      },
    ],
    demo: "order",
    shot: {
      src: "/features/order-tracking.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "An order's page on a phone, showing that the shop is preparing it.",
      altZh: "手機上的訂單頁面，顯示店舖正在準備訂單。",
    },
    related: ["order-ahead", "orders-board", "ways-to-pay"],
  },

  {
    slug: "orders-board",
    plan: "basic",
    nameEn: "Orders board",
    nameZh: "訂單板",
    lineEn: "Paid orders land on one board: New, Preparing, Ready and Completed, on any phone or tablet.",
    lineZh: "已付款訂單集中於一個訂單板：新單、製作中、可取及已完成，任何手機或平板電腦均可使用。",
    briefEn: "Every order on one board",
    briefZh: "所有訂單集中於一板",
    headlineEn: "Every order on one board, in the browser.",
    headlineZh: "所有訂單集中在瀏覽器中的訂單板。",
    introEn:
      "The shop opens its orders in the browser on any phone, tablet or computer. There is nothing to install. Every order moves across the same four columns.",
    introZh: "店舖可在任何手機、平板電腦或電腦的瀏覽器中開啟訂單，無需安裝任何軟件。每張訂單都在同樣的四欄之間移動。",
    points: [
      {
        en: "An order still to pay at the counter is greyed in New until you mark it Paid, so the ones to make stand out.",
        zh: "尚待到櫃檯付款的訂單會在「新單」以灰色顯示，直至你標示為已付款，讓可以開始製作的訂單更清楚。",
      },
      {
        en: "A sound plays when a new order arrives. Each device can mute it.",
        zh: "新訂單到達時會發出提示聲，每部裝置均可靜音。",
      },
      {
        en: "Take an order at the counter or by phone with Create order. It starts in Preparing.",
        zh: "櫃檯或電話訂單可用「開單」輸入，直接進入「製作中」。",
      },
      {
        en: "Change, cancel or reject an order from its own page. A paid card order that is cancelled is refunded in full.",
        zh: "可在訂單頁面修改、取消或拒絕訂單。已用銀行卡付款的訂單如被取消，款項會全數退還。",
      },
    ],
    notes: [
      {
        en: "Dan does not replace your till. Run it beside the till you already use.",
        zh: "Dan 不會取代你的收銀機，可與現有收銀機並行使用。",
      },
    ],
    demo: "dashboard",
    shot: {
      src: "/features/orders-board.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 300, y: 170, width: 620, height: 450 },
      altEn: "The orders board in the dashboard: a new order waiting for Accept, beside the ones being prepared.",
      altZh: "控制台的訂單板：一張新單等待接受，旁邊是製作中的訂單。",
    },
    related: ["kitchen-printing", "floor-plan", "sales"],
  },
  {
    slug: "kitchen-printing",
    plan: "basic",
    nameEn: "Kitchen printing",
    nameZh: "廚房列印",
    lineEn: "Tickets print by themselves on Star kitchen printers, in English, Chinese or both.",
    lineZh: "單據會在 Star 廚房打印機上自動列印，可選英文、中文或兩者。",
    briefEn: "Tickets print by themselves",
    briefZh: "單據自動列印",
    headlineEn: "Tickets print in the kitchen as you accept orders.",
    headlineZh: "接單後，單據即在廚房列印。",
    introEn:
      "Add a Star printer that supports CloudPRNT and it collects tickets from Dan by itself, so no phone or tablet has to stay open. A ticket prints when the shop accepts an order, or takes one itself.",
    introZh:
      "加入支援 CloudPRNT 的 Star 打印機後，打印機會自行從 Dan 取得單據，無需一直開著手機或平板電腦。店舖接單或自行輸入訂單時，單據即會列印。",
    points: [
      {
        en: "Each printer prints the whole order, or only the categories you choose, such as drinks.",
        zh: "每部打印機可列印整張訂單，或只列印你選擇的類別，例如飲品。",
      },
      {
        en: "Words in English, Chinese or both, on 58 or 80 mm paper, with up to three copies.",
        zh: "可選英文、中文或兩者，適用 58 或 80 毫米紙張，最多列印三份。",
      },
      {
        en: "The dashboard shows each printer's state, such as Online or Out of paper, and says when a ticket did not print.",
        zh: "管理介面會顯示每部打印機的狀態，例如在線或缺紙，並在單據未能列印時提示。",
      },
      {
        en: "A printer can open the cash drawer for an order paid at the shop.",
        zh: "打印機可在列印店內付款的訂單時打開錢箱。",
      },
    ],
    notes: [
      {
        en: "Works with Star mC-Print2, mC-Print3 and TSP100IV printers.",
        zh: "適用於 Star mC-Print2、mC-Print3 及 TSP100IV 打印機。",
      },
      {
        en: "Without a kitchen printer, any device can print an order through its own print dialog.",
        zh: "即使沒有廚房打印機，任何裝置亦可透過其列印對話框列印訂單。",
      },
    ],
    shot: {
      src: "/features/kitchen-printing.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 303, y: 302, width: 600, height: 318 },
      altEn: "Printers in the dashboard's Settings, with a kitchen printer and a bar printer online.",
      altZh: "控制台設定中的打印機，廚房及酒吧的打印機均在線。",
    },
    related: ["orders-board", "kitchen-screens", "floor-plan"],
  },
  {
    slug: "floor-plan",
    plan: "basic",
    nameEn: "Floor plan",
    nameZh: "枱位圖",
    lineEn: "Your tables, live: which are busy, what each has ordered, and what is still to pay.",
    lineZh: "即時顯示各餐桌狀況：哪些有客、已點甚麼，以及尚未付款的金額。",
    briefEn: "Busy tables and what is to pay",
    briefZh: "有客的餐桌及待付金額",
    headlineEn: "See every table at a glance.",
    headlineZh: "一眼看清每張餐桌。",
    introEn:
      "The floor plan shows your tables as tiles, in areas such as Inside and Outside. Each says whether it is free or busy, for how long, and what its orders come to.",
    introZh: "枱位圖以方格顯示各餐桌，並可分區，例如室內及室外。每格顯示餐桌空閒或有客、已坐多久，以及訂單總額。",
    points: [
      {
        en: "Tap a table for its open orders, then add an order, mark it paid, move it to another table or print the bill.",
        zh: "點選餐桌可查看未完成的訂單，並可新增訂單、標示已付款、轉往其他餐桌或列印賬單。",
      },
      {
        en: "See which tables have phones joined, and when a guest is paying by card.",
        zh: "可看到哪些餐桌已有手機加入，以及客人何時正以銀行卡付款。",
      },
      {
        en: "Open or close a table to phones, and give its card a new key.",
        zh: "可為手機開啟或關閉餐桌，並為餐桌卡更換新密鑰。",
      },
      {
        en: "A bar along the bottom counts new, preparing and ready orders, busy tables and what is to pay.",
        zh: "底部資訊列顯示新單、製作中及可取的訂單數目、有客餐桌，以及待付金額。",
      },
    ],
    notes: [
      {
        en: "The floor plan shows while table orders are on. Every device follows a change at once.",
        zh: "開啟堂食後即會顯示枱位圖。任何變更會即時同步到所有裝置。",
      },
    ],
    shot: {
      src: "/features/floor-plan.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 1090, y: 300, width: 600, height: 540 },
      altEn: "The floor plan in the dashboard, with one table's menu open: a new order, mark paid, move or print the bill.",
      altZh: "控制台的枱位圖，打開了其中一張餐桌的選單，可新增訂單、標示已付款、轉桌或列印賬單。",
    },
    related: ["table-ordering", "table-calls", "orders-board"],
  },
  {
    slug: "sales",
    plan: "basic",
    nameEn: "Sales",
    nameZh: "銷售",
    lineEn: "Today's and this week's takings beside last week's, your busiest hour and your best sellers.",
    lineZh: "今日及本週的營業額，與上週比較，並列出訂單最多的時段及熱賣項目。",
    briefEn: "Today against last week",
    briefZh: "今日與上週同日比較",
    headlineEn: "Know how today is going.",
    headlineZh: "隨時掌握今日生意。",
    introEn:
      "The Sales page shows today and this week, with the week starting on Monday. Cancelled orders are left out, and a changed order counts at its bill now.",
    introZh: "銷售頁面顯示今日及本週數據，每週由星期一開始。已取消的訂單不計算在內，修改過的訂單按最新賬單計算。",
    points: [
      {
        en: "Takings come first, up or down on the same day last week by this time.",
        zh: "首先列出營業額，並與上週同日同一時間比較，顯示增減。",
      },
      {
        en: "The number of orders, the average bill and your busiest hour.",
        zh: "訂單數量、平均消費，以及訂單最多的時段。",
      },
      {
        en: "Your best sellers, and the split between collection, delivery and eat in.",
        zh: "熱賣項目，以及自取、外送與堂食的比例。",
      },
      { en: "What has been paid in person, and what is still to pay.", zh: "已到店付款及尚待付款的金額。" },
    ],
    notes: [
      {
        en: "More detailed sales reports are coming with Dan Pro.",
        zh: "更詳細的銷售報告即將隨 Dan Pro 推出。",
      },
    ],
    demo: "dashboard",
    shot: {
      src: "/features/sales.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 300, y: 176, width: 600, height: 340 },
      altEn: "The Sales page in the dashboard: today's takings, and how they compare with last Saturday.",
      altZh: "控制台的銷售頁面：今日營業額，以及與上週六的比較。",
    },
    related: ["orders-board", "ai-assistant", "floor-plan"],
  },
  {
    slug: "menu-import",
    plan: "basic",
    nameEn: "Importing a menu",
    nameZh: "匯入餐牌",
    lineEn: "Bring a whole menu in from a spreadsheet, check it as a draft, then publish.",
    lineZh: "從試算表匯入整份餐牌，以草稿核對後再發布。",
    briefEn: "Bring in the whole menu at once",
    briefZh: "一次匯入整份餐牌",
    headlineEn: "Bring your menu in, check it, then publish.",
    headlineZh: "匯入餐牌，核對後再發布。",
    introEn:
      "Import a whole menu from a CSV file on any plan. On Dan Pro, your own AI can also read it from a photo, a PDF, a web page or pasted text. Either way it arrives as a draft, and nothing changes for customers until you publish.",
    introZh:
      "任何計劃均可從 CSV 檔案匯入整份餐牌。使用 Dan Pro 的店舖亦可讓自己的 AI 從相片、PDF、網頁或貼上的文字讀取餐牌。無論哪種方式，匯入的內容都會先成為草稿，你發布前顧客不會看到任何改動。",
    points: [
      {
        en: "Each line is marked New, Changed or Same as menu, matched by item number and then by name.",
        zh: "每一項會按項目編號及名稱比對，標示為新增、已更改或與餐牌相同。",
      },
      {
        en: "Dan never guesses a price. A line with no price says so, and the draft cannot be published until it has one.",
        zh: "Dan 絕不會估計價錢。沒有價錢的項目會清楚標示，補上價錢前草稿不能發布。",
      },
      {
        en: "Only allergens printed on the menu are taken, and lines to check are marked.",
        zh: "只會讀取餐牌上印有的致敏原，需要核對的項目會有標示。",
      },
      {
        en: "Undo last import puts the menu back as it was.",
        zh: "「復原上次匯入」可把餐牌還原。",
      },
    ],
    notes: [
      {
        en: "Rather not do it yourself? Send us your menu and we set it up for you.",
        zh: "不想自己處理？把餐牌交給我們，由我們代為設定。",
      },
      {
        en: "Reading with AI uses your own AI key. Its usage is billed by your AI provider.",
        zh: "以 AI 讀取餐牌會使用你自己的 AI 金鑰，費用由你的 AI 服務供應商收取。",
      },
    ],
    planEn: "Importing from a CSV file is on every plan, including Dan Basic. Reading a photo, PDF, web page or text with AI is part of Dan Pro.",
    planZh: "從 CSV 檔案匯入適用於所有計劃，包括 Dan Basic。以 AI 讀取相片、PDF、網頁或文字則屬於 Dan Pro。",
    shot: {
      src: "/features/menu-import.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 318, y: 338, width: 680, height: 490 },
      altEn: "An imported menu waiting to be checked, with one line marked New and one marked Changed.",
      altZh: "匯入後等待核對的餐牌，一項標示為新增，一項標示為已更改。",
    },
    related: ["menu-and-allergens", "ai-assistant", "menu-languages"],
  },

  // What Dan Pro adds
  {
    slug: "own-web-address",
    plan: "pro",
    nameEn: "Your own web address",
    nameZh: "店舖專屬網址",
    lineEn: "Customers order at yourshop.dan.partners, or at your own domain.",
    lineZh: "顧客可在 yourshop.dan.partners 或你自己的域名下單。",
    briefEn: "Order at your own domain",
    briefZh: "顧客可在你的域名下單",
    headlineEn: "Your ordering page at your own address.",
    headlineZh: "點餐網頁使用店舖自己的網址。",
    introEn:
      "Every shop orders at order.dan.partners/yourshop. On Dan Pro the same page also answers at yourshop.dan.partners and at up to three domains of your own, and you choose which one QR codes and links use.",
    introZh:
      "每間店舖的點餐網址為 order.dan.partners/yourshop。使用 Dan Pro 的店舖，同一網頁亦可使用 yourshop.dan.partners 及最多三個自己的域名，並由你選擇 QR 碼及連結使用哪一個。",
    points: [
      {
        en: "Add your domain in Settings. The dashboard shows the one DNS record to add, and checks it for you.",
        zh: "在設定中加入你的域名。管理介面會顯示需要加入的 DNS 記錄，並代為檢查。",
      },
      {
        en: "Once the record is right, Dan connects the domain and it goes live.",
        zh: "記錄設定正確後，Dan 便會連接域名，網址隨即生效。",
      },
      {
        en: "Apple Pay and Google Pay work at your own address too.",
        zh: "Apple Pay 及 Google Pay 在你的網址同樣適用。",
      },
      {
        en: "order.dan.partners/yourshop always keeps working.",
        zh: "order.dan.partners/yourshop 會一直可用。",
      },
    ],
    notes: [
      {
        en: "For your own domain, you need a domain you already own.",
        zh: "如要使用自己的域名，你需要已擁有該域名。",
      },
    ],
    shot: {
      src: "/features/own-web-address.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 345, y: 20, width: 700, height: 436 },
      altEn: "The web address settings in the dashboard, with a shop's own domain and the DNS record to add.",
      altZh: "控制台的網址設定，列出店舖自己的網域及需要加入的 DNS 記錄。",
    },
    related: ["ordering-page", "own-ordering-site", "order-ahead"],
  },
  {
    slug: "stock-counts",
    plan: "pro",
    nameEn: "Stock counts",
    nameZh: "存貨數量",
    lineEn: "Set how many are left. Each one sold takes one off, and the item is sold out at zero.",
    lineZh: "設定剩餘數量。每售出一份即扣減一份，數量為零時自動售罄。",
    briefEn: "Sold out by itself at zero",
    briefZh: "數量為零時自動售罄",
    headlineEn: "Sell the last one once, and only once.",
    headlineZh: "最後一份，只會賣出一次。",
    introEn:
      "Type how many of an item you have. Every order takes off what it sold, at the counter, at a table or online, and at zero the item is sold out everywhere at once.",
    introZh: "輸入某個項目的數量。每張訂單（櫃檯、餐桌或網上）都會扣減售出的份數，數量為零時，該項目會即時在各處顯示售罄。",
    points: [
      {
        en: "The menu and Create order show how many are left, such as 5 left. Customers never see the count.",
        zh: "餐牌及「開單」會顯示剩餘數量，例如「剩 5」。顧客不會看到數量。",
      },
      {
        en: "Two customers can never both get the last one.",
        zh: "兩位顧客不可能同時買到最後一份。",
      },
      {
        en: "A cancelled or rejected order gives its items back, as does a card order not paid in time.",
        zh: "已取消或被拒絕的訂單，以及逾時未付款的銀行卡訂單，都會退回數量。",
      },
      {
        en: "A set meal takes one of each item it includes.",
        zh: "套餐會扣減所含每個項目各一份。",
      },
    ],
    notes: [
      {
        en: "Kept simple: one count for each item, not for each size or option.",
        zh: "設計簡單：每個項目一個數量，不按大小或選項分開計算。",
      },
      {
        en: "Without Dan Pro, you mark an item sold out by hand.",
        zh: "未使用 Dan Pro 時，可手動標示售罄。",
      },
    ],
    shot: {
      src: "/features/stock-counts.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 315, y: 260, width: 604, height: 545 },
      altEn: "The Menu page in the dashboard, showing how many of each item are left.",
      altZh: "控制台的餐牌頁面，顯示每個項目尚餘多少。",
    },
    related: ["menu-and-allergens", "orders-board", "ai-assistant"],
  },
  {
    slug: "promo-codes",
    plan: "pro",
    nameEn: "Promo codes",
    nameZh: "優惠碼",
    lineEn: "Codes customers type at checkout for a percentage or an amount off their food.",
    lineZh: "顧客結賬時輸入的優惠碼，可享食物價錢的百分比或定額折扣。",
    briefEn: "Money off at checkout",
    briefZh: "結賬時享有折扣",
    headlineEn: "Promo codes for money off at checkout.",
    headlineZh: "結賬時可用的優惠碼。",
    introEn:
      "Make codes on the Menu page, such as LUNCH10. A customer types one at checkout, and it comes off their food after your own charges and discounts.",
    introZh: "在餐牌頁面設立優惠碼，例如 LUNCH10。顧客結賬時輸入，折扣會在店舖自設的附加費及折扣之後，從食物價錢中扣除。",
    points: [
      {
        en: "A percentage or an amount off, with a minimum spend, a first and last day, and the ways of ordering it is for, if you want them.",
        zh: "可設百分比或定額折扣，並可按需要設定最低消費、開始及結束日期，以及適用的點餐方式。",
      },
      {
        en: "Limit the uses in all, and for each customer by phone number.",
        zh: "可限制總使用次數，以及每位顧客（按電話號碼）的使用次數。",
      },
      {
        en: "Each code shows how it stands, such as Live or Used up, and the orders that used it.",
        zh: "每個優惠碼會顯示狀態，例如生效中或已用完，以及使用過的訂單。",
      },
      {
        en: "Pause and resume a code at any time.",
        zh: "可隨時暫停或恢復優惠碼。",
      },
    ],
    notes: [
      {
        en: "One code an order. It never comes off a delivery fee, and never takes the bill below zero.",
        zh: "每張訂單只可使用一個優惠碼。優惠碼不會扣減運費，亦不會令賬單低於零。",
      },
      {
        en: "A code that takes the bill to zero makes a free order: no card, and no Dan fee.",
        zh: "若優惠碼令賬單變為零，即成為免費訂單：無需銀行卡，亦不收取 Dan 的費用。",
      },
    ],
    shot: {
      src: "/features/promo-codes.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 1345, y: 360, width: 555, height: 678 },
      altEn: "Promo codes in the dashboard, each with its state.",
      altZh: "控制台中的優惠碼，每個都標示其狀態。",
    },
    related: ["menu-and-allergens", "ways-to-pay", "sales"],
  },
  {
    slug: "table-bookings",
    plan: "pro",
    nameEn: "Table bookings",
    nameZh: "訂座",
    lineEn: "Guests book a table on your ordering site, and staff add phone bookings and walk-ins.",
    lineZh: "顧客在你的點餐網站訂座，職員亦可加入電話訂座及即場入座的客人。",
    briefEn: "Guests book a table online",
    briefZh: "顧客可在網上訂座",
    headlineEn: "Take bookings without answering the phone.",
    headlineZh: "無需接聽電話，也能接受訂座。",
    introEn:
      "Guests choose how many people, the day and a time with a table free, and the booking is confirmed at once. Staff see each day's bookings on one page, and the floor plan shows which tables are booked.",
    introZh: "顧客選擇人數、日期及仍有空桌的時間，訂座即時確認。職員可在同一頁面查看每日的訂座，枱位圖亦會顯示哪些餐桌已被預訂。",
    points: [
      {
        en: "Dan gives each booking the smallest table that fits, and never books one table twice for the same time.",
        zh: "Dan 會為每個訂座安排座位足夠而最小的餐桌，同一餐桌不會在同一時間被重複預訂。",
      },
      {
        en: "You set the days and hours for bookings, how long each lasts, how far ahead guests can book, and the largest party.",
        zh: "你可設定接受訂座的日子及時間、每次訂座的時長、可提前多少天訂座，以及人數上限。",
      },
      {
        en: "The guest gets an email in English or Chinese, with a link to see or cancel the booking.",
        zh: "顧客會收到英文或中文的確認電郵，並可透過電郵內的連結查看或取消訂座。",
      },
      {
        en: "A free table shows its next booking from two hours before. If nobody has come, it says Late.",
        zh: "空桌會在訂座開始前兩小時顯示該訂座；客人逾時未到，則會標示「遲到」。",
      },
    ],
    notes: [
      {
        en: "Bookings need table orders on, and the number of seats set for your tables.",
        zh: "使用訂座前，須先開啟堂食，並設定餐桌的座位數目。",
      },
      {
        en: "Dan takes no deposit, and guests do not choose their table.",
        zh: "Dan 不收取訂金，顧客亦不能自選餐桌。",
      },
      {
        en: "To change a booking, a guest cancels it and books again, or calls you.",
        zh: "如要更改訂座，顧客可取消後重新訂座，或致電店舖。",
      },
    ],
    shot: {
      src: "/features/table-bookings.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "Booking a table on a phone: how many people, the day, and the times with a table free.",
      altZh: "在手機上訂座：選擇人數、日期及時間。",
    },
    related: ["floor-plan", "table-ordering", "table-calls"],
  },
  {
    slug: "table-calls",
    plan: "pro",
    nameEn: "Calls from tables",
    nameZh: "餐桌召喚",
    lineEn: "Guests call staff from their phone for water, cutlery, napkins, someone to come over or the bill.",
    lineZh: "客人可用手機召喚職員，要求清水、餐具、餐巾、職員到場或結賬。",
    briefEn: "Guests tap to call staff",
    briefZh: "客人一按即可召喚職員",
    headlineEn: "Guests can call staff without waving.",
    headlineZh: "客人無需揮手，也能召喚職員。",
    introEn:
      "A phone at a table has Call staff above the menu. The guest picks what they need, with nothing to type, and staff see it on the floor plan with a sound.",
    introZh: "餐桌上的手機在餐牌上方設有「召喚職員」。客人選擇所需即可，無需輸入文字；職員會在枱位圖上看到召喚，並聽到提示聲。",
    points: [
      {
        en: "Water, cutlery, napkins, someone to come over, or the bill.",
        zh: "清水、餐具、餐巾、請職員過來，或結賬。",
      },
      {
        en: "Waiting calls show at the top of the floor plan, oldest first, with a bell on the table.",
        zh: "等候中的召喚會按先後顯示在枱位圖頂部，餐桌上亦會顯示鈴鐺。",
      },
      {
        en: "Staff tap Seen, and the guest's phone says staff have seen it.",
        zh: "職員按「已看到」後，客人的手機會顯示職員已收到。",
      },
      {
        en: "Turn calls off, or any one of them, in Settings.",
        zh: "可在設定中關閉召喚功能，或個別關閉某一項。",
      },
    ],
    notes: [
      {
        en: "Calls reach staff while someone has the floor plan open, so keep it open on a device staff can see.",
        zh: "必須有人開啟枱位圖，職員才會收到召喚，請在職員看得到的裝置上保持開啟。",
      },
      {
        en: "Asking for the bill only tells staff. The table can keep ordering until the bill is printed.",
        zh: "要求結賬只會通知職員；賬單列印前，客人仍可繼續點餐。",
      },
    ],
    shot: {
      src: "/features/table-calls.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 310, y: 97, width: 640, height: 272 },
      altEn: "Calls from tables, waiting at the top of the floor plan.",
      altZh: "枱位圖頂部列出餐桌正在等候的呼叫。",
    },
    related: ["table-ordering", "floor-plan", "kitchen-screens"],
  },
  {
    slug: "kitchen-screens",
    plan: "pro",
    nameEn: "Kitchen screens",
    nameZh: "廚房畫面",
    lineEn: "A screen for each kitchen station with its own items, and late tickets in red.",
    lineZh: "每個廚房工作站各有畫面，只顯示該站的項目，逾時單據以紅色顯示。",
    briefEn: "A screen for each station",
    briefZh: "每個工作站各有畫面",
    headlineEn: "Each station sees only what it makes.",
    headlineZh: "每個工作站只看到自己負責的項目。",
    introEn:
      "Name your stations, such as Wok, Fryer or Drinks, and pick the menu categories each makes. A tablet on the Kitchen page shows the stations it picks, with their own items from every accepted order.",
    introZh:
      "為工作站命名（例如炒鑊、炸爐或飲品），並選擇各站負責的餐牌類別。在廚房頁面的平板電腦會顯示所選工作站，以及每張已接訂單中該站負責的項目。",
    points: [
      {
        en: "A ticket shows the order number, how long since it was accepted, the table or collection, the note, and the station's items, large.",
        zh: "單據顯示訂單編號、接單後經過的時間、餐桌或自取、備註，以及該站負責的項目（以大字顯示）。",
      },
      {
        en: "After the wait you set, a ticket turns red and says Late.",
        zh: "超過你設定的時間後，單據會轉為紅色並顯示「逾時」。",
      },
      {
        en: "Each station taps Done for its part. When every station is done, the order moves to Ready by itself, on the board and on the customer's page.",
        zh: "各工作站完成自己的部分後按「完成」。所有工作站完成後，訂單會自動在訂單板及顧客頁面轉為「可取」。",
      },
      {
        en: "Recall brings back a station's last Done.",
        zh: "「召回」可取回該站最近一次的「完成」。",
      },
    ],
    notes: [
      {
        en: "Up to eight stations. A station with no categories sees whole orders, as a pass.",
        zh: "最多八個工作站。沒有指定類別的工作站會看到整張訂單，可作出餐檯使用。",
      },
      {
        en: "Kitchen printers work beside the screens, or instead of them.",
        zh: "廚房打印機可與畫面同時使用，或代替畫面使用。",
      },
    ],
    shot: {
      src: "/features/kitchen-screens.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 305, y: 170, width: 620, height: 498 },
      altEn: "The Kitchen page, with a ticket for each station and the late ones marked.",
      altZh: "廚房頁面，列出每個工作站的單據，並標示已逾時的單據。",
    },
    related: ["kitchen-printing", "orders-board", "table-calls"],
  },
  {
    slug: "menus-by-time-of-day",
    plan: "pro",
    nameEn: "Menus by time of day",
    nameZh: "時段餐牌",
    lineEn: "Breakfast, lunch and dinner menus, each shown only in its own hours.",
    lineZh: "早餐、午餐及晚餐餐牌，各自只在指定時段顯示。",
    briefEn: "Breakfast, lunch and dinner",
    briefZh: "早餐、午餐及晚餐",
    headlineEn: "Breakfast in the morning, dinner in the evening.",
    headlineZh: "早上供應早餐，晚上供應晚餐。",
    introEn:
      "Make a menu for each part of your day, give it its hours for each weekday, and tick the categories it serves. Your ordering page changes over by itself, so guests see only what you are serving now.",
    introZh: "為每個時段建立餐牌，設定星期一至日的供應時間，並勾選供應的類別。點餐網頁會按時自動轉換，顧客只會看到現正供應的項目。",
    points: [
      {
        en: "The page says what is on and until when, such as Breakfast until 11:30.",
        zh: "網頁會顯示現正供應的餐牌及結束時間，例如「早餐供應至 11:30」。",
      },
      {
        en: "The time is checked as an order is sent. An item no longer served is taken off, the guest is told which, and can send the rest.",
        zh: "送出訂單時會核對時間。已停止供應的項目會從訂單移除並告知顧客，其餘項目仍可送出。",
      },
      {
        en: "Staff can still add any item to an order, whatever the time.",
        zh: "職員可隨時將任何項目加入訂單，不受時段限制。",
      },
      {
        en: "A category can be on more than one menu. A category on no menu is served all day.",
        zh: "同一類別可加入多份餐牌；未加入任何餐牌的類別則全日供應。",
      },
    ],
    notes: [
      {
        en: "Each item keeps one price, whatever the time.",
        zh: "每個項目只設一個價錢，不會隨時段改變。",
      },
      {
        en: "You still open and close the shop yourself.",
        zh: "店舖的開關仍由你自行控制。",
      },
      {
        en: "Without Dan Pro, your whole menu is served all day.",
        zh: "未使用 Dan Pro 時，整份餐牌全日供應。",
      },
    ],
    shot: {
      src: "/features/menus-by-time-of-day.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 612, y: 390, width: 560, height: 432 },
      altEn: "Menus by time of day in the dashboard: breakfast, lunch and dinner, each with its hours and categories.",
      altZh: "控制台的時段餐牌：早餐、午餐及晚餐，各有供應時間及類別。",
    },
    related: ["menu-and-allergens", "ordering-page", "menu-languages"],
  },
  {
    slug: "menu-languages",
    plan: "pro",
    nameEn: "Menu languages",
    nameZh: "餐牌語言",
    lineEn: "Guests read the menu's names in up to ten more languages.",
    lineZh: "客人可以另外最多十種語言閱讀餐牌名稱。",
    briefEn: "Names in ten more languages",
    briefZh: "餐牌名稱另有十種語言",
    headlineEn: "Your menu in your guests' languages.",
    headlineZh: "以客人的語言展示餐牌。",
    introEn:
      "Besides your English and Chinese, guests can read the menu's names in Simplified Chinese, Japanese, Korean, Spanish, French, German, Italian, Portuguese, Polish and Romanian.",
    introZh:
      "除店舖的英文及中文外，客人亦可用簡體中文、日文、韓文、西班牙文、法文、德文、意大利文、葡萄牙文、波蘭文及羅馬尼亞文閱讀餐牌名稱。",
    points: [
      {
        en: "Dan translates your menu's names once, when you send us your menu. They arrive as drafts for you to check and publish.",
        zh: "你把餐牌交給我們時，Dan 會代為翻譯餐牌名稱一次，並以草稿形式交給你核對及發布。",
      },
      {
        en: "Simplified Chinese is filled from your Chinese names with one tap.",
        zh: "簡體中文可一按從店舖的中文名稱轉換。",
      },
      {
        en: "Guests choose a language from the list on the menu. A translated name has the English name under it.",
        zh: "客人可在餐牌的語言清單中選擇。翻譯名稱下方會附上英文名稱。",
      },
      {
        en: "Names you add or change later, you type in Languages, and the dashboard reminds you.",
        zh: "其後新增或更改的名稱，可在「語言」頁面自行輸入，管理介面會提醒你。",
      },
    ],
    notes: [
      {
        en: "Only names are translated: sections, items, options, choices and extras. The page's own words stay in English.",
        zh: "只會翻譯名稱：類別、項目、選項及附加項目。網頁本身的文字維持英文。",
      },
      {
        en: "The kitchen, tickets and bills keep your English and Chinese names.",
        zh: "廚房、單據及賬單維持店舖的英文及中文名稱。",
      },
    ],
    shot: {
      src: "/features/menu-languages.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "The menu on a phone in Japanese, with the English name under each item.",
      altZh: "手機上的日文餐牌，每個項目下方附英文名稱。",
    },
    related: ["menu-and-allergens", "table-ordering", "ordering-page"],
  },
  {
    slug: "ai-assistant",
    plan: "pro",
    nameEn: "AI assistant and Dan MCP",
    nameZh: "AI 助手及 Dan MCP",
    lineEn: "Ask your own AI about the menu and sales, and have it make changes you confirm.",
    lineZh: "向你自己的 AI 查詢餐牌及銷售，並讓它在你確認後作出更改。",
    briefEn: "Ask about sales, change the menu",
    briefZh: "查詢銷售，更改餐牌",
    headlineEn: "Run the menu by asking your AI.",
    headlineZh: "以 AI 管理餐牌。",
    introEn:
      "Chat with an assistant in the dashboard using your own AI key, or connect Claude or ChatGPT to your shop with Dan MCP. Either way, the AI works with your shop's menu and sales.",
    introZh:
      "使用你自己的 AI 金鑰，在管理介面與助手對話；或透過 Dan MCP 將 Claude 或 ChatGPT 連接到你的店舖。兩種方式都可讓 AI 協助處理店舖的餐牌及銷售。",
    points: [
      {
        en: "Read the menu, today's or this week's sales, and today's orders without customer details.",
        zh: "查閱餐牌、今日或本週銷售，以及不含顧客資料的今日訂單。",
      },
      {
        en: "Add or edit an item, and mark an item sold out or back on.",
        zh: "新增或修改項目，以及標示售罄或恢復供應。",
      },
      {
        en: "In the dashboard, every change waits for you to tap Confirm.",
        zh: "在管理介面中，每項更改都要你按「確認」才會生效。",
      },
      {
        en: "Send it a menu, and it saves a draft for you to check and publish.",
        zh: "把餐牌交給它，它會儲存為草稿，供你核對及發布。",
      },
    ],
    notes: [
      {
        en: "It cannot take or refund money, cancel an order, change payment settings or export customer details.",
        zh: "AI 不能收款或退款、取消訂單、更改付款設定，亦不能匯出顧客資料。",
      },
      {
        en: "Every change it makes is in your shop's activity log, with the way it came in.",
        zh: "AI 作出的每項更改都會記錄在店舖的活動記錄中，並註明來源。",
      },
      {
        en: "You use your own key from OpenAI, Anthropic or Google. Its usage is billed by your AI provider.",
        zh: "你使用自己在 OpenAI、Anthropic 或 Google 的金鑰，費用由你的 AI 服務供應商收取。",
      },
    ],
    shot: {
      src: "/features/ai-assistant.webp",
      kind: "screen",
      width: 1920,
      height: 1200,
      focus: { x: 1415, y: 20, width: 490, height: 470 },
      altEn: "The AI assistant in the dashboard, with a menu change waiting for Confirm.",
      altZh: "控制台中的 AI 助手，一項餐牌更改正等待確認。",
    },
    related: ["menu-import", "sales", "stock-counts"],
  },
  {
    slug: "own-ordering-site",
    plan: "pro",
    nameEn: "Your own ordering site",
    nameZh: "專屬點餐網站",
    lineEn: "An ordering site designed for your shop, and changed for you by Dan.",
    lineZh: "為你的店舖設計的點餐網站，由 Dan 代為修改。",
    briefEn: "A site designed for your shop",
    briefZh: "專為你的店舖設計",
    headlineEn: "An ordering site made for your shop alone.",
    headlineZh: "專為你的店舖打造的點餐網站。",
    introEn:
      "On Dan Pro, your ordering site can be a design of your own. Dan designs it, builds it and makes every change to it for you, and it runs on the same Dan you use every day.",
    introZh: "使用 Dan Pro 的店舖，點餐網站可以採用專屬設計。由 Dan 設計及建立，並代為作出所有修改；網站使用你每天使用的同一個 Dan。",
    points: [
      {
        en: "The first is for Pearl Party, a bubble tea shop, where each drink is shown as its own 3D cup.",
        zh: "第一個例子是珍珠奶茶店 Pearl Party，每款飲品都以 3D 杯呈現。",
      },
      {
        en: "Orders, payments, the board and your settings work just as they do with Dan's own ordering page.",
        zh: "訂單、付款、訂單板及設定，與 Dan 的標準點餐網頁完全相同。",
      },
      {
        en: "There is nothing extra for you to set up or keep up to date: tell Dan what to change.",
        zh: "你無需額外設定或維護；只要告訴 Dan 需要修改甚麼即可。",
      },
    ],
    notes: [
      {
        en: "Try the Pearl Party demo on your phone. No card is charged.",
        zh: "歡迎用手機試用 Pearl Party 示範網站，不會從銀行卡扣款。",
      },
    ],
    demo: "pearl",
    shot: {
      src: "/features/own-ordering-site.webp",
      kind: "phone",
      width: 780,
      height: 1688,
      altEn: "Pearl Party's own ordering site on a phone, with a drink's live 3D cup above its choices.",
      altZh: "Pearl Party 自己的點餐網站在手機上的樣子，飲品的即時 3D 杯顯示在選項上方。",
    },
    related: ["own-web-address", "ordering-page", "menu-languages"],
  },
];

/** Decided for Dan Pro, not built (Plans-and-Tiers). One line on /features, and no page of its own until it is built. */
export const comingWithPro: { key: string; nameEn: string; nameZh: string }[] = [
  { key: "loyalty", nameEn: "loyalty and stamp cards", nameZh: "會員計劃及印花卡" },
  { key: "sales-reports", nameEn: "detailed sales reports", nameZh: "詳細銷售報告" },
  { key: "scheduled-orders", nameEn: "scheduled orders", nameZh: "預約訂單" },
];

export function featureBySlug(slug: string): Feature | undefined {
  return features.find((feature) => feature.slug === slug);
}

/** The group a feature is listed in on /features. */
export function groupOf(slug: FeatureSlug) {
  return featureGroups.find((group) => group.lead === slug || group.rest.includes(slug));
}
