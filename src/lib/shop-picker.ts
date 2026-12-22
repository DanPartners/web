import { site } from "../site.ts";
import { cloudPicture, demos, gbp, type DemoShop, type DemoTab } from "./demos.ts";

/**
 * The home page asks which shop type fits, then shows that type's demo.
 *
 * The five demos are the ones Ryan named on 16 Dec 2026. Stall is Takoyaki
 * Party. Takeaway is Pearl Party. Cafe is Mill Lane Café.
 * Restaurant shows The Oak Room and Elm & Co, and Elm & Co is the Dan Pro one.
 *
 * Pearl Party's own address, pearl-party.dan.partners, is switched on in the
 * cloud (DAN-119). The shared address stays order.dan.partners/pearl-party.
 *
 * What the miniature draws for the two older demos comes from src/lib/demos.ts.
 * Mill Lane, The Oak Room and Elm & Co are copied from the live demo shops: a
 * picture's id only changes when Dan replaces that picture in the admin app,
 * and then the new id is copied here. The miniature only draws dishes those
 * shops sell. Elm & Co's phone is the Dan Pro call from the table.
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
  number: number;
  nameEn: string;
  nameZh: string;
  price: string;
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
  heroEn: string;
  /** Two of the live menu's categories, which of them is in view, and how many items that one holds. */
  tabs: readonly [DemoTab, DemoTab];
  tab: 0 | 1;
  count: number;
  /** The first two of them. The order is for the first. */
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

/** What the miniature draws of a demo shop the hero also shows. */
const drawn = (shop: DemoShop) => ({
  nameEn: shop.nameEn,
  nameZh: shop.nameZh,
  colour: shop.colour,
  logo: shop.logo,
  tabs: shop.tabs,
  tab: 0 as const,
  count: shop.firstCount,
  dishes: shop.items.slice(0, 2).map(({ number, nameEn, nameZh, pricePence, thumb }) => ({ number, nameEn, nameZh, price: gbp(pricePence), thumb })),
});

const [takoyakiParty, pearlParty] = demos;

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
      ...drawn(takoyakiParty),
      whereEn: "Order for collection",
      heroEn: "Order at the counter, pay, and collect.",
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
      ...drawn(pearlParty),
      whereEn: "Order for collection",
      heroEn: "Order ahead on your phone, then collect.",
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
      logo: cloudPicture("mill-lane", "746a2bacb90a7510b706aa56d075bc2f7e9029f4824da8f4066f12dd6b9663fd"),
      whereEn: "Order for collection",
      heroEn: "Skip the queue. Order before you reach the counter.",
      tabs: [
        { en: "Coffee", zh: "咖啡" },
        { en: "Tea and cold drinks", zh: "茶與冷飲" },
      ],
      tab: 0,
      count: 2,
      dishes: [
        { number: 1, nameEn: "Flat white", nameZh: "馥芮白", price: "£3.40", thumb: cloudPicture("mill-lane", "e7e2141049309d5a4647966a4723f673746650dc7b84e1b10f477fd54d9fe74d") },
        { number: 2, nameEn: "Cappuccino", nameZh: "卡布奇諾", price: "£3.50", thumb: cloudPicture("mill-lane", "7f8d37f26a839a3988e36bd6c38ef37da9bf480294e609775892b6fcbe9490a0") },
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
        nameZh: "榆樹小館",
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
      logo: cloudPicture("the-oak-room", "9dac83b31be48ff3e41d38aa3887a1e8affe058ef836323f30b3a6c263480d54"),
      whereEn: "Eat in · Table 4",
      tableEn: "Table 4",
      heroEn: "Scan the code on the table and order.",
      tabs: [
        { en: "Starters", zh: "前菜" },
        { en: "Mains", zh: "主菜" },
      ],
      tab: 1,
      count: 4,
      dishes: [
        { number: 4, nameEn: "Fish and chips", nameZh: "炸魚薯條", price: "£16.50", descriptionEn: "Beer-battered haddock, chips, mushy peas and tartare sauce." },
        { number: 5, nameEn: "Steak and ale pie", nameZh: "牛排啤酒餡餅", price: "£17.00", descriptionEn: "Slow-cooked beef in ale, under a shortcrust lid, with mash and greens." },
      ],
      pay: "counter",
    },
    also: {
      nameEn: "Elm & Co",
      nameZh: "榆樹小館",
      colour: "#1e4d7b",
      logo: cloudPicture("elm-and-co", "6deb9282660d1d9889332b1df2497864d4fbbf7df4cd2a8ed9797620cb62f673"),
      whereEn: "Eat in · Table 2",
      tableEn: "Table 2",
      heroEn: "Order and pay from your table. We bring it to you.",
      tabs: [
        { en: "Small plates", zh: "小食" },
        { en: "Large plates", zh: "主菜" },
      ],
      tab: 0,
      count: 3,
      dishes: [
        { number: 1, nameEn: "Burrata, heritage tomato and basil", nameZh: "布拉塔芝士配番茄羅勒", price: "£9.50", descriptionEn: "Creamy burrata with heritage tomatoes, basil and olive oil." },
        { number: 2, nameEn: "Crispy squid, lemon aioli", nameZh: "香脆魷魚配檸檬蒜蓉蛋黃醬", price: "£8.50", descriptionEn: "Lightly floured squid, fried crisp, with lemon aioli." },
      ],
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
