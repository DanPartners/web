import { site } from "../site.ts";

/**
 * The home page asks which shop type fits, then shows that type's demo.
 *
 * The five demos are the ones Ryan named on 16 Dec 2026. Stall is Takoyaki
 * Party, not Lantern Stall. Takeaway is Pearl Party. Cafe is Mill Lane Café.
 * Restaurant shows The Oak Room and Elm & Co, and Elm & Co is the Dan Pro one.
 * Golden Dragon is not one of these.
 *
 * Pearl Party's own address, pearl-party.dan.partners, is switched on in the
 * cloud (DAN-119). The shared address stays order.dan.partners/pearl-party.
 *
 * Names, prices and colours for the two older demos match src/lib/demos.ts.
 * Mill Lane, The Oak Room and Elm & Co match the cloud's seeds. The miniature
 * only draws dishes those shops actually sell. Elm & Co's stage is the Dan Pro
 * call from the table, not a menu this page invents.
 *
 * DRAFT Chinese: formal written Chinese (書面語), to be checked before launch.
 */

export type ShopTypeId = "stall" | "takeaway" | "cafe" | "restaurant";

export type PickerDemo = {
  id: string;
  nameEn: string;
  nameZh: string;
  href: string;
  /** The shop's own address, when that subdomain is the public demo address. */
  alsoHref?: string;
  /** Elm & Co is the Dan Pro restaurant. */
  pro?: boolean;
  noteEn: string;
  noteZh: string;
};

export type FlowDish = {
  nameEn: string;
  nameZh: string;
  price: string;
};

/** One shop drawn inside a StageShow flow. */
export type FlowShop = {
  nameEn: string;
  nameZh: string;
  colour: string;
  /** What the ordering bar says the order is for. */
  whereEn: string;
  heroEn: string;
  dishes: readonly FlowDish[];
  /** Collection demos pay by card. The Oak Room's table pays at the counter. */
  pay: "card" | "counter";
  /** Dan Pro: the phone offers Call staff. Elm & Co only. */
  pro?: boolean;
};

export type ShopType = {
  id: ShopTypeId;
  nameEn: string;
  nameZh: string;
  lineEn: string;
  lineZh: string;
  resultEn: string;
  resultZh: string;
  demos: readonly PickerDemo[];
  /** The shop the flow follows. A restaurant also draws Elm & Co beside it. */
  flow: FlowShop;
  /** Present only for a restaurant: the Dan Pro demo, in the same stage. */
  also?: FlowShop;
};

const order = (path: string) => `${site.orderOrigin}/${path}`;

export const shopTypes: readonly ShopType[] = [
  {
    id: "stall",
    nameEn: "Stall",
    nameZh: "檔口",
    lineEn: "A short menu at a counter. Customers order, pay and collect.",
    lineZh: "櫃檯上的簡短餐牌。顧客下單、付款，然後取餐。",
    resultEn: "Takoyaki Party is the stall demo. A customer orders at the counter, pays by card, and collects when it is ready.",
    resultZh: "章魚燒派對是檔口示範。顧客在櫃檯下單，以銀行卡付款，準備好後取餐。",
    demos: [
      {
        id: "takoyaki-party",
        nameEn: "Takoyaki Party",
        nameZh: "章魚燒派對",
        href: site.orderDemoUrl,
        noteEn: "Open the Takoyaki Party demo",
        noteZh: "開啟章魚燒派對示範",
      },
    ],
    flow: {
      nameEn: "Takoyaki Party",
      nameZh: "章魚燒派對",
      colour: "#d9480f",
      whereEn: "Order for collection",
      heroEn: "Order at the counter, pay, and collect.",
      dishes: [
        { nameEn: "Original Osaka", nameZh: "元祖大阪", price: "£7.00" },
        { nameEn: "Molten Egg & 3.7 Milk", nameZh: "3.7牛乳流心玉子", price: "£7.75" },
      ],
      pay: "card",
    },
  },
  {
    id: "takeaway",
    nameEn: "Takeaway",
    nameZh: "外賣店",
    lineEn: "Customers order ahead on your page, then collect.",
    lineZh: "顧客在你的網頁預先下單，然後到店自取。",
    resultEn: "Pearl Party is the takeaway demo. Customers order a drink for collection on the shop's own ordering site.",
    resultZh: "珍珠派對是外賣店示範。顧客在店舖自己的點餐網站下單自取。",
    demos: [
      {
        id: "pearl-party",
        nameEn: "Pearl Party",
        nameZh: "珍珠派對",
        href: order("pearl-party"),
        alsoHref: "https://pearl-party.dan.partners",
        noteEn: "Open the Pearl Party demo",
        noteZh: "開啟珍珠派對示範",
      },
    ],
    flow: {
      nameEn: "Pearl Party",
      nameZh: "珍珠派對",
      colour: "#7b4fa6",
      whereEn: "Order for collection",
      heroEn: "Order ahead on your phone, then collect.",
      dishes: [
        { nameEn: "Classic Pearl Milk Tea", nameZh: "珍珠奶茶", price: "£4.50" },
        { nameEn: "Brown Sugar Pearl Milk", nameZh: "黑糖珍珠鮮奶", price: "£5.20" },
      ],
      pay: "card",
    },
  },
  {
    id: "cafe",
    nameEn: "Cafe",
    nameZh: "咖啡店",
    lineEn: "Customers skip the queue, or order from the table.",
    lineZh: "顧客無須排隊，或在餐桌下單。",
    resultEn: "Mill Lane Café is the cafe demo. A customer orders before reaching the counter, pays, and collects.",
    resultZh: "磨坊巷咖啡店舖是咖啡店示範。顧客在抵達櫃檯前下單、付款，然後取餐。",
    demos: [
      {
        id: "mill-lane",
        nameEn: "Mill Lane Café",
        nameZh: "磨坊巷咖啡店舖",
        href: order("mill-lane"),
        noteEn: "Open the Mill Lane Café demo",
        noteZh: "開啟磨坊巷咖啡店舖示範",
      },
    ],
    flow: {
      nameEn: "Mill Lane Café",
      nameZh: "磨坊巷咖啡店舖",
      colour: "#3d6b4f",
      whereEn: "Order for collection",
      heroEn: "Skip the queue. Order before you reach the counter.",
      dishes: [
        { nameEn: "Flat white", nameZh: "馥芮白", price: "£3.40" },
        { nameEn: "Bacon roll", nameZh: "煙肉卷", price: "£5.50" },
      ],
      pay: "card",
    },
  },
  {
    id: "restaurant",
    nameEn: "Restaurant",
    nameZh: "餐廳",
    lineEn: "Guests order at the table from a QR code.",
    lineZh: "顧客掃描二維碼，在餐桌下單。",
    resultEn: "Two restaurant demos. The Oak Room is table service. Elm & Co is the Dan Pro restaurant, so a guest can also call staff from the table.",
    resultZh: "兩個餐廳示範。橡木廳餐廳提供餐桌點餐。Elm & Co 是 Dan Pro 餐廳，客人亦可在餐桌召喚職員。",
    demos: [
      {
        id: "the-oak-room",
        nameEn: "The Oak Room",
        nameZh: "橡木廳餐廳",
        href: order("the-oak-room"),
        noteEn: "Open The Oak Room demo",
        noteZh: "開啟橡木廳餐廳示範",
      },
      {
        id: "elm-and-co",
        nameEn: "Elm & Co",
        nameZh: "榆樹商店舖",
        href: order("elm-and-co"),
        pro: true,
        noteEn: "Open the Elm & Co demo",
        noteZh: "開啟 Elm & Co 示範",
      },
    ],
    flow: {
      nameEn: "The Oak Room",
      nameZh: "橡木廳餐廳",
      colour: "#6b3e2e",
      whereEn: "Eat in · Table 4",
      heroEn: "Scan the code on the table and order.",
      dishes: [
        { nameEn: "Fish and chips", nameZh: "炸魚薯條", price: "£16.50" },
        { nameEn: "Soup of the day", nameZh: "是日例湯", price: "£6.50" },
      ],
      pay: "counter",
    },
    also: {
      nameEn: "Elm & Co",
      nameZh: "榆樹商店舖",
      colour: "#1e4d7b",
      whereEn: "Eat in · Table 2",
      heroEn: "Dan Pro. Call staff from the table.",
      dishes: [],
      pay: "counter",
      pro: true,
    },
  },
];

export function shopTypeById(id: string): ShopType | undefined {
  return shopTypes.find((type) => type.id === id);
}

/** Every address the picker links to, for tests. */
export function pickerHrefs(): string[] {
  return shopTypes.flatMap((type) => type.demos.flatMap((demo) => [demo.href, demo.alsoHref].filter((href): href is string => Boolean(href))));
}
