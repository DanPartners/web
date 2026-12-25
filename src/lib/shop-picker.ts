import { site } from "../site.ts";
import { demoPicture, demos, gbp, type DemoShop, type DemoTab } from "./demos.ts";

/**
 * The home page opens with a demo, and the visitor picks the kind of shop. Its
 * food stands beside it (DAN-287), cut out of the demo shops' own pictures.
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

/** Where an order is on the shop's screen: the columns of the orders board, which are tabs on a small tablet. */
export type BoardTab = "new" | "prep" | "ready";

export type BoardOrder = {
  no: string;
  at: string;
  lines: readonly { number: number; nameEn: string; nameZh: string; qty: number }[];
  total: string;
};

/** What is on the shop's screen before the story's order comes in: real items, in both languages. */
export type Board = Record<BoardTab, readonly BoardOrder[]>;

/** Food from the demo shop, cut out, in public/food. The sizes are the picture's own. */
export type Food = { src: string; width: number; height: number };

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
  /** The collection orders under the room, as the dashboard lists them: what each comes to is a sum of the shop's own prices. */
  collection: readonly { no: string; says: string; total: string }[];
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
  /** What stands beside the demo. A restaurant has none: its table's own QR card stands there, because its demo menu has no pictures. */
  food: readonly Food[];
  /** What the story's customer orders, and gets at its end. */
  dish?: Food;
  /** The orders on the shop's screen. A restaurant shows its floor plan instead. */
  board?: Board;
  /** Present only for a restaurant: its floor plan is on the shop's screen, in place of the orders board. */
  floor?: DrawnFloor;
  /** The story in four steps, under the demo. The one that is playing is marked. */
  steps: readonly { en: string; zh: string }[];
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

/** The orders that were in before the story: two in each tab, by the time each came in. */
const BEFORE = {
  new: [
    { no: "#1856", at: "12:39 (2m)" },
    { no: "#1855", at: "12:37 (4m)" },
  ],
  prep: [
    { no: "#1854", at: "12:32 (9m)" },
    { no: "#1853", at: "12:29 (12m)" },
  ],
  ready: [
    { no: "#1852", at: "12:23 (18m)" },
    { no: "#1851", at: "12:20 (21m)" },
  ],
} as const;

type MenuRow = { number: number; nameEn: string; nameZh: string; pricePence: number };
type Picks = readonly (readonly [number: number, qty: number])[];

/** Fills those orders from the shop's own menu, by its item numbers, and adds each one up. */
function boardOf(menu: readonly MenuRow[], picks: Record<BoardTab, readonly [Picks, Picks]>): Board {
  const rows = (tab: BoardTab) =>
    BEFORE[tab].map((order, at) => {
      const lines = picks[tab][at].map(([number, qty]) => {
        const row = menu.find((entry) => entry.number === number);
        if (!row) throw new Error(`No item ${number} on this demo menu.`);
        return { ...row, qty };
      });
      return {
        ...order,
        lines: lines.map(({ number, nameEn, nameZh, qty }) => ({ number, nameEn, nameZh, qty })),
        total: gbp(lines.reduce((sum, line) => sum + line.pricePence * line.qty, 0)),
      };
    });
  return { new: rows("new"), prep: rows("prep"), ready: rows("ready") };
}

/** Mill Lane Café's whole menu. The phone draws its first two categories. */
const millLane: readonly MenuRow[] = [
  { number: 1, nameEn: "Flat white", nameZh: "馥芮白", pricePence: 340 },
  { number: 2, nameEn: "Cappuccino", nameZh: "卡布奇諾", pricePence: 350 },
  { number: 3, nameEn: "English breakfast tea", nameZh: "英式早餐茶", pricePence: 280 },
  { number: 4, nameEn: "Fresh orange juice", nameZh: "鮮榨橙汁", pricePence: 360 },
  { number: 5, nameEn: "Bacon roll", nameZh: "煙肉卷", pricePence: 550 },
  { number: 6, nameEn: "Eggs on toast", nameZh: "吐司配蛋", pricePence: 750 },
  { number: 7, nameEn: "Cheese and ham toastie", nameZh: "芝士火腿多士", pricePence: 680 },
  { number: 8, nameEn: "Carrot cake", nameZh: "紅蘿蔔蛋糕", pricePence: 420 },
];

/** The four steps of an order that is paid on the phone. */
const paidSteps = [
  { en: "They scan and choose", zh: "掃碼，選擇項目" },
  { en: "They pay on their phone", zh: "用手機付款" },
  { en: "The slip reaches your shop", zh: "單據送到店舖" },
  { en: "Ready? Their phone says so", zh: "做好了，手機會顯示" },
] as const;

/** The four steps at a table, paid at the counter. */
const tableSteps = [
  { en: "Guests scan at the table", zh: "客人在餐桌掃碼" },
  { en: "They send the order", zh: "送出訂單" },
  { en: "It shows on your floor plan", zh: "訂單顯示在枱位圖上" },
  { en: "They can call staff too", zh: "亦可召喚職員" },
] as const;

/**
 * Elm & Co's dining room. The tables, their names and the kitchen are where its
 * live demo has them, drawn closer together so that each table's words can be
 * read at this size. The shop's other two tables are in the bar.
 */
const elmFloor: DrawnFloor = {
  width: 1080,
  length: 500,
  count: 8,
  tables: [
    { name: "1", x: 0, y: 0, width: 240, length: 220, total: "£31.50" },
    { name: "2", x: 280, y: 0, width: 240, length: 220 },
    { name: "3", x: 560, y: 0, width: 240, length: 220, booked: "Booked 19:30 · 4" },
    { name: "4", x: 840, y: 0, width: 240, length: 220, total: "£52.00" },
    { name: "5", x: 0, y: 280, width: 240, length: 220 },
    { name: "6", x: 280, y: 280, width: 240, length: 220, round: true, total: "£44.50" },
  ],
  kitchen: { x: 640, y: 300, width: 440, length: 180 },
  collection: [
    { no: "#1855", says: "Preparing 8 min", total: "£28.50" },
    { no: "#1852", says: "Ready 14 min", total: "£24.00" },
  ],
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
    food: [{ src: "/food/takoyaki.webp", width: 1031, height: 536 }],
    dish: { src: "/food/takoyaki.webp", width: 1031, height: 536 },
    board: boardOf(takoyakiParty.items, {
      new: [
        [[3, 1], [5, 1]],
        [[2, 2]],
      ],
      prep: [
        [[1, 1], [4, 1]],
        [[6, 2]],
      ],
      ready: [
        [[2, 1], [9, 1]],
        [[1, 2]],
      ],
    }),
    steps: paidSteps,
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
    food: [
      { src: "/food/matcha-red-bean.webp", width: 310, height: 640 },
      { src: "/food/pearl-milk-tea.webp", width: 323, height: 640 },
      { src: "/food/mango-passion-tea.webp", width: 287, height: 640 },
      { src: "/food/strawberry-yogurt.webp", width: 292, height: 640 },
    ],
    dish: { src: "/food/pearl-milk-tea.webp", width: 323, height: 640 },
    board: boardOf(pearlParty.items, {
      new: [
        [[9, 1], [5, 1]],
        [[2, 2]],
      ],
      prep: [
        [[11, 1], [3, 1]],
        [[7, 2]],
      ],
      ready: [
        [[8, 1], [4, 1]],
        [[1, 2]],
      ],
    }),
    steps: paidSteps,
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
      logo: demoPicture("mill-lane", "746a2bacb90a7510b706aa56d075bc2f7e9029f4824da8f4066f12dd6b9663fd"),
      whereEn: "Order for collection",
      address: "14 Mill Lane, Bristol",
      phone: "0117 496 0142",
      tabs: [
        { en: "Coffee", zh: "咖啡" },
        { en: "Tea and cold drinks", zh: "茶與冷飲" },
      ],
      dishes: [
        { number: 1, nameEn: "Flat white", nameZh: "馥芮白", price: "£3.40", thumb: demoPicture("mill-lane", "e7e2141049309d5a4647966a4723f673746650dc7b84e1b10f477fd54d9fe74d") },
        { number: 2, nameEn: "Cappuccino", nameZh: "卡布奇諾", price: "£3.50", thumb: demoPicture("mill-lane", "7f8d37f26a839a3988e36bd6c38ef37da9bf480294e609775892b6fcbe9490a0") },
      ],
      next: [
        { number: 3, nameEn: "English breakfast tea", nameZh: "英式早餐茶", price: "£2.80", plain: true, thumb: demoPicture("mill-lane", "e03827d4b6458a1faef560a1625b1e0935a0f3e878935061f694ecb01f0a4a09") },
        { number: 4, nameEn: "Fresh orange juice", nameZh: "鮮榨橙汁", price: "£3.60", plain: true, thumb: demoPicture("mill-lane", "84ea7b7cf1986de89dbd75150d2568ff7aa5fad934cf69336d4023f9de83fd2d") },
      ],
      pay: "card",
    },
    food: [
      { src: "/food/toastie.webp", width: 760, height: 583 },
      { src: "/food/flat-white.webp", width: 440, height: 396 },
    ],
    dish: { src: "/food/flat-white.webp", width: 440, height: 396 },
    board: boardOf(millLane, {
      new: [
        [[7, 1], [4, 1]],
        [[2, 2]],
      ],
      prep: [
        [[6, 1], [3, 1]],
        [[5, 2]],
      ],
      ready: [
        [[8, 1], [1, 1]],
        [[2, 1]],
      ],
    }),
    steps: paidSteps,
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
      logo: demoPicture("elm-and-co", "6deb9282660d1d9889332b1df2497864d4fbbf7df4cd2a8ed9797620cb62f673"),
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
    food: [],
    floor: elmFloor,
    steps: tableSteps,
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
