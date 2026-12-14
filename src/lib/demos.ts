import { site } from "../site.ts";

/**
 * Demonstration shops for the home page hero.
 *
 * Add a shop here and the hero's shop chips, its QR code, its link and its
 * photos follow.
 * Names, prices and colours are copied from the live demo shops, which are
 * shops in the Dan cloud (order.dan.partners/demo and /pearl-party). Their
 * photos and logos are the cloud's own (DAN-115): each row ends with the
 * picture's id, as the cloud's public shop query gives it (`photo` on each
 * item, `brand { logo }` on the shop, without the `images/`). The cloud names
 * a picture by a hash of it, so an id only changes when Dan replaces that
 * photo in the admin app; then copy the new id here.
 *
 * The preview shows the first PREVIEW_COUNT items. Keep those Chinese names
 * in formal written Chinese. Later items keep the live menu's own names,
 * including a few colloquial ones, and are not shown on this page.
 */

export const PREVIEW_COUNT = 4;

export type DemoItem = {
  number: number;
  nameEn: string;
  nameZh: string;
  pricePence: number;
  thumb: string;
};

export type DemoTab = { en: string; zh: string };

export type DemoShop = {
  id: string;
  nameEn: string;
  nameZh: string;
  kindEn: string;
  kindZh: string;
  colour: string;
  logo: string;
  href: string;
  /** The first two categories of the live menu, as its tabs show them. */
  tabs: readonly [DemoTab, DemoTab];
  /** How many items the first category holds on the live menu. */
  firstCount: number;
  items: DemoItem[];
};

/** A demo shop's picture in the Dan cloud: its 480 pixel JPEG. `address` is the shop's address name. */
export const cloudPicture = (address: string, id: string) => `${site.cloudOrigin}/shops/${address}/images/${id}/thumb.jpg`;

function items(address: string, rows: readonly (readonly [number, string, string, number, string])[]): DemoItem[] {
  return rows.map(([number, nameEn, nameZh, pricePence, photo]) => ({
    number,
    nameEn,
    nameZh,
    pricePence,
    thumb: cloudPicture(address, photo),
  }));
}

export function gbp(pence: number): string {
  return `£${(pence / 100).toFixed(2)}`;
}

export const demos: readonly DemoShop[] = [
  {
    id: "takoyaki-party",
    nameEn: "Takoyaki Party",
    nameZh: "章魚燒派對",
    kindEn: "Takoyaki",
    kindZh: "章魚燒",
    colour: "#d9480f",
    logo: cloudPicture("demo", "e34ac6eac369d1bc730a8ebfb1192752a2f6961fe8c3ae0d1a93f4331ff2ba0f"),
    href: site.orderDemoUrl,
    tabs: [
      { en: "Classics", zh: "經典口味" },
      { en: "Cheesy & Molten", zh: "芝士流心" },
    ],
    firstCount: 3,
    items: items("demo", [
      [1, "Original Osaka", "元祖大阪", 700, "40a01051d9011a74bb4010c7e0c5ddde0381724ecb0986a00c5adb56068ff9d6"],
      [2, "Molten Egg & 3.7 Milk", "3.7牛乳流心玉子", 775, "192ea31878110166663a48189c3b7d40e4e26e3b6d7a3513f1693b2befe34f75"],
      [5, "Japanese Honey Mustard", "和風蜜糖芥末", 750, "ccd7575fe2b59ab2a8abc9b6d1b73a69dc178d8aabbbdf0e803ae57d6e4404ad"],
      [3, "Torched Lava Cheese Crunch", "火炙熔岩芝士脆脆", 800, "2524bb56b3c8b37da9ac698f5a76e59e6ebcb4cc9d34d526f198654986c6f3b9"],
      [6, "Salted Egg Golden Lava", "鹹蛋黃金流沙", 800, "93624594fcfc2148171ffeddcd51e3e98ddcbea73d30b1eddc2c57b09d0aafb8"],
      [4, "Rich Black Truffle", "超濃香黑松露", 825, "7cd238981bd859313fd0715355ca458810e07f8354ea41a79d4f0d97b2275d55"],
      [7, "Loaded Mentaiko", "超正啖啖明太子", 825, "48d6230f3d313095eb9c663533fcba38887f9d68ccc272498fe97542c67dc6c6"],
      [8, "Loaded Crab Roe", "超爆多蟹籽", 850, "e8e9a8baea82c4afccf09de6fefe80e6023de2e8875c315a1c6eef5cb0c4a174"],
      [9, "Snow Crab Roe", "松葉蟹皇蟹膏", 850, "77c54605093159973d1ce0e5898331aaa1b2cb8e99975e40aac38d532faeaca0"],
    ]),
  },
  {
    id: "pearl-party",
    nameEn: "Pearl Party",
    nameZh: "珍珠派對",
    kindEn: "Bubble tea",
    kindZh: "珍珠奶茶",
    colour: "#7b4fa6",
    logo: cloudPicture("pearl-party", "ad8690d54d423cc7cafea6ed171ac23158693e7bb19990c02fef2548c5212764"),
    href: `${site.orderOrigin}/pearl-party`,
    tabs: [
      { en: "Milk tea", zh: "奶茶" },
      { en: "Fruit tea", zh: "水果茶" },
    ],
    firstCount: 4,
    items: items("pearl-party", [
      [1, "Classic Pearl Milk Tea", "珍珠奶茶", 450, "ac42337019f884ee49159244fb4f502246d23704a56ddb0f62103e8ebbcad6c7"],
      [2, "Brown Sugar Pearl Milk", "黑糖珍珠鮮奶", 520, "581b4974d496a07f0ddbddf6f994ca013d968294b85ec4b8d0faa9c7810eef7a"],
      [3, "Taro Milk Tea", "香芋奶茶", 490, "3136a09ba3ebc8c15de6bcf150dd59cff4733505a3f79ba01ac958590e46f583"],
      [4, "Hokkaido Milk Tea", "北海道奶茶", 480, "a9e3591b9f7461f32377477470127d4011ae0b0e78d4296284ac2da4d834e83a"],
      [5, "Mango Passion Green Tea", "芒果百香綠茶", 490, "3bf13fad1f5d14a86dd5af3c2e6b57c7ffedecd82863b47d9657d5e2333b1da5"],
      [6, "Lychee Rose Oolong", "荔枝玫瑰烏龍", 490, "2ab41b1526f7dc79a90825e0ba18a6a6044011c8d3d36c2e3bd08d932e40faa6"],
      [7, "Fresh Lemon Black Tea", "鮮檸檬紅茶", 420, "155d26426410e00980102cd516e7da84171b47c53ce76427f5927a8921e664bf"],
      [8, "Strawberry Yogurt Drink", "士多啤梨乳酸", 480, "112d379c4376c94d12ab872beb18c29fbe165cfb3c767f4f7208aaf2b244f0b7"],
      [9, "Matcha Red Bean Latte", "抹茶紅豆鮮奶", 540, "643d19411412be9f6243c0585d1addbbc5e7044ec34293835ba5fcfcaa179fdd"],
      [10, "Cheese Foam Jasmine", "芝士奶蓋茉莉綠茶", 520, "db7efa9c9eff3d8cf68402317c23fac8b6de60129bc1b90855830a54b4150f4f"],
      [11, "Mango Pomelo Sago", "楊枝甘露", 580, "f9fc5731b6eb64aaa4ccd7cd5b1150ba7ffe1f293718dbbc937c0ab6d82c6861"],
    ]),
  },
];

export function demoHostPath(href: string): string {
  const url = new URL(href);
  return `${url.host}${url.pathname === "/" ? "" : url.pathname}`;
}
