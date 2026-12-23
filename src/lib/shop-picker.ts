import { site } from "../site.ts";
import { cloudPicture, demos, gbp, type DemoShop, type DemoTab } from "./demos.ts";

/**
 * The home page opens with a demo, and the visitor picks the kind of shop.
 *
 * The five demos are the ones Ryan named on 16 Dec 2026. Stall is Takoyaki
 * Party. Takeaway is Pearl Party. Cafe is Mill Lane Café. Restaurant is Elm &
 * Co, on Dan Pro, drawn beside its floor plan (RK, 23 Dec 2026, DAN-229: it
 * was a second phone before). The Oak Room, on Dan Basic, is linked under it.
 *
 * Pearl Party's own address, pearl-party.dan.partners, is switched on in the
 * cloud (DAN-119). The shared address stays order.dan.partners/pearl-party.
 *
 * What the miniature draws for the two older demos comes from src/lib/demos.ts.
 * Mill Lane, The Oak Room and Elm & Co are copied from the live demo shops: a
 * picture's id only changes when Dan replaces that picture in the admin app,
 * and then the new id is copied here. The miniature only draws dishes those
 * shops sell.
 *
 * DRAFT Chinese: formal written Chinese (書面語), to be checked before launch.
 */

export type ShopTypeId = "stall" | "takeaway" | "cafe" | "restaurant";

/** The kind of shop the page opens with (DAN-203). Dan starts with takeaways. */
export const firstShopType: ShopTypeId = "takeaway";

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
  number: number;
  nameEn: string;
  nameZh: string;
  price: string;
  /** Taken as it is: with no choices, its price is not "from". */
  plain?: boolean;
  /** Its photo in the cloud. A menu without photos is a list, and says what each dish is instead. */
  thumb?: string;
  descriptionEn?: string;
};

/** One shop drawn inside a StageShow flow. */
export type FlowShop = {
  nameEn: string;
  nameZh: string;
  colour: string;
  logo: string;
  /** What the ordering bar says the order is for. */
  whereEn: string;
  /** The table the phone is at, when it is at one. */
  tableEn?: string;
  /** What the banner tells a guest at a table. Anyone else's has the shop's names, that it is open and where it is. */
  tableLineEn?: string;
  address?: string;
  phone?: string;
  /** The live menu's first two categories. */
  tabs: readonly [DemoTab, DemoTab];
  /** Everything in the first of them. The order is for its first dish. */
  dishes: readonly FlowDish[];
  /** Everything in the second, where the first is short enough for it to come into view. */
  next?: readonly FlowDish[];
  /** Collection demos pay by card. A restaurant's table pays at the counter. */
  pay: "card" | "counter";
  /** Dan Pro: the phone offers Call staff. Elm & Co only. */
  pro?: boolean;
};

/** One table on the drawn floor plan, where it stands in the room, and what is said about it before the story starts. */
export type DrawnTable = {
  name: string;
  x: number;
  y: number;
  width: number;
  length: number;
  round?: boolean;
  /** In use: what its orders come to. */
  total?: string;
  /** Free, with a booking later. */
  booked?: string;
};

export type DrawnFloor = {
  width: number;
  length: number;
  /** Every table of the shop, the ones in the other room too. */
  count: number;
  tables: readonly DrawnTable[];
  kitchen: Pick<DrawnTable, "x" | "y" | "width" | "length">;
  /** The table the phone is at. */
  story: string;
};

export type ShopType = {
  id: ShopTypeId;
  nameEn: string;
  nameZh: string;
  resultEn: string;
  resultZh: string;
  demos: readonly PickerDemo[];
  /** The shop the flow follows. */
  flow: FlowShop;
  /** Present only for a restaurant: its floor plan is drawn beside the phone, in place of the orders board. */
  floor?: DrawnFloor;
  /** The dashboard's page the drawing shows, in the demo that is drawn. The others open the orders board of the stall. */
  dashboard?: { href: string; en: string; zh: string };
};

const order = (path: string) => `${site.orderOrigin}/${path}`;

/** What the miniature draws of one of the two older demo shops. */
const drawn = (shop: DemoShop) => ({
  nameEn: shop.nameEn,
  nameZh: shop.nameZh,
  colour: shop.colour,
  logo: shop.logo,
  tabs: shop.tabs,
  dishes: shop.items.slice(0, shop.firstCount).map(({ number, nameEn, nameZh, pricePence, thumb }) => ({ number, nameEn, nameZh, price: gbp(pricePence), thumb })),
});

const [takoyakiParty, pearlParty] = demos;

/**
 * Elm & Co's dining room as its live demo has it. The empty floor under the
 * tables is left out, so the kitchen stands beside them. The shop's other two
 * tables are in the bar.
 */
const elmFloor: DrawnFloor = {
  width: 1600,
  length: 520,
  count: 8,
  tables: [
    { name: "1", x: 80, y: 40, width: 160, length: 140, total: "£31.50" },
    { name: "2", x: 320, y: 40, width: 160, length: 140 },
    { name: "3", x: 560, y: 40, width: 200, length: 160, booked: "Booked 19:30 · 4" },
    { name: "4", x: 840, y: 40, width: 200, length: 160, total: "£52.00" },
    { name: "5", x: 80, y: 320, width: 200, length: 160 },
    { name: "6", x: 400, y: 320, width: 240, length: 180, round: true, total: "£44.50" },
  ],
  kitchen: { x: 1100, y: 280, width: 400, length: 220 },
  story: "2",
};

export const shopTypes: readonly ShopType[] = [
  {
    id: "stall",
    nameEn: "Stall",
    nameZh: "檔口",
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
      ...drawn(takoyakiParty),
      whereEn: "Order for collection",
      pay: "card",
    },
  },
  {
    id: "takeaway",
    nameEn: "Takeaway",
    nameZh: "外賣店",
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
      ...drawn(pearlParty),
      whereEn: "Order for collection",
      pay: "card",
    },
  },
  {
    id: "cafe",
    nameEn: "Cafe",
    nameZh: "咖啡店",
    resultEn: "Mill Lane Café is the cafe demo. A customer orders before reaching the counter, pays, and collects.",
    resultZh: "磨坊巷咖啡店是咖啡店示範。顧客在抵達櫃檯前下單、付款，然後取餐。",
    demos: [
      {
        id: "mill-lane",
        nameEn: "Mill Lane Café",
        nameZh: "磨坊巷咖啡店",
        href: order("mill-lane"),
        noteEn: "Open the Mill Lane Café demo",
        noteZh: "開啟磨坊巷咖啡店示範",
      },
    ],
    flow: {
      nameEn: "Mill Lane Café",
      nameZh: "磨坊巷咖啡店",
      colour: "#3d6b4f",
      logo: cloudPicture("mill-lane", "746a2bacb90a7510b706aa56d075bc2f7e9029f4824da8f4066f12dd6b9663fd"),
      whereEn: "Order for collection",
      address: "14 Mill Lane, Bristol",
      phone: "0117 496 0142",
      tabs: [
        { en: "Coffee", zh: "咖啡" },
        { en: "Tea and cold drinks", zh: "茶與冷飲" },
      ],
      dishes: [
        { number: 1, nameEn: "Flat white", nameZh: "馥芮白", price: "£3.40", thumb: cloudPicture("mill-lane", "e7e2141049309d5a4647966a4723f673746650dc7b84e1b10f477fd54d9fe74d") },
        { number: 2, nameEn: "Cappuccino", nameZh: "卡布奇諾", price: "£3.50", thumb: cloudPicture("mill-lane", "7f8d37f26a839a3988e36bd6c38ef37da9bf480294e609775892b6fcbe9490a0") },
      ],
      next: [
        { number: 3, nameEn: "English breakfast tea", nameZh: "英式早餐茶", price: "£2.80", plain: true, thumb: cloudPicture("mill-lane", "e03827d4b6458a1faef560a1625b1e0935a0f3e878935061f694ecb01f0a4a09") },
        { number: 4, nameEn: "Fresh orange juice", nameZh: "鮮榨橙汁", price: "£3.60", plain: true, thumb: cloudPicture("mill-lane", "84ea7b7cf1986de89dbd75150d2568ff7aa5fad934cf69336d4023f9de83fd2d") },
      ],
      pay: "card",
    },
  },
  {
    id: "restaurant",
    nameEn: "Restaurant",
    nameZh: "餐廳",
    resultEn: "Elm & Co is the restaurant demo, on Dan Pro. A guest orders and calls staff from the table, and staff see both on the floor plan. The Oak Room is table ordering on Dan Basic.",
    resultZh: "Elm & Co 是餐廳示範，使用 Dan Pro。客人在餐桌點餐及召喚職員，職員在枱位圖上都能看到。橡木廳餐廳則示範 Dan Basic 的餐桌點餐。",
    demos: [
      {
        id: "elm-and-co",
        nameEn: "Elm & Co",
        nameZh: "榆樹小館",
        href: order("elm-and-co"),
        pro: true,
        noteEn: "Open the Elm & Co demo",
        noteZh: "開啟 Elm & Co 示範",
      },
      {
        id: "the-oak-room",
        nameEn: "The Oak Room",
        nameZh: "橡木廳餐廳",
        href: order("the-oak-room"),
        noteEn: "Open The Oak Room demo",
        noteZh: "開啟橡木廳餐廳示範",
      },
    ],
    flow: {
      nameEn: "Elm & Co",
      nameZh: "榆樹小館",
      colour: "#1e4d7b",
      logo: cloudPicture("elm-and-co", "6deb9282660d1d9889332b1df2497864d4fbbf7df4cd2a8ed9797620cb62f673"),
      whereEn: "Eat in · Table 2",
      tableEn: "Table 2",
      tableLineEn: "Order from your table. We bring it to you.",
      address: "22 Elm Street, Manchester",
      phone: "0161 496 0220",
      tabs: [
        { en: "Small plates", zh: "小食" },
        { en: "Large plates", zh: "主菜" },
      ],
      dishes: [
        { number: 1, nameEn: "Burrata, heritage tomato and basil", nameZh: "布拉塔芝士配番茄羅勒", price: "£9.50", descriptionEn: "Creamy burrata with heritage tomatoes, basil and olive oil." },
        { number: 2, nameEn: "Crispy squid, lemon aioli", nameZh: "香脆魷魚配檸檬蒜蓉蛋黃醬", price: "£8.50", descriptionEn: "Lightly floured squid, fried crisp, with lemon aioli." },
        { number: 3, nameEn: "Charred broccoli, chilli and almond", nameZh: "炭燒西蘭花配辣椒杏仁", price: "£7.00", descriptionEn: "Tenderstem broccoli from the grill with chilli and toasted almonds." },
      ],
      pay: "counter",
      pro: true,
    },
    floor: elmFloor,
    dashboard: { href: site.floorDemoUrl, en: "See the floor plan", zh: "查看枱位圖" },
  },
];

export function shopTypeById(id: string): ShopType | undefined {
  return shopTypes.find((type) => type.id === id);
}

/** Every address the picker links to, for tests. */
export function pickerHrefs(): string[] {
  return shopTypes.flatMap((type) => type.demos.flatMap((demo) => [demo.href, demo.alsoHref].filter((href): href is string => Boolean(href))));
}
