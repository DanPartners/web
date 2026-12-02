import { site } from "../site.ts";

/**
 * Demonstration shops for the home page hero.
 *
 * Add a shop here and the hero's shop chips, its QR code, its link and its
 * photos follow.
 * Names, prices and colours are copied from the public ordering demos
 * (DanPartners/order: src/lib/demo/takoyaki.ts and pearl-party.ts).
 * Photos are the files on that site under /_demo/. The host is site.orderOrigin.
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

const thumb = (folder: string, file: string) => `${site.orderOrigin}/_demo/${folder}/${file}-thumb.webp`;

function items(rows: readonly (readonly [number, string, string, number])[], photo: (n: number) => string): DemoItem[] {
  return rows.map(([number, nameEn, nameZh, pricePence]) => ({
    number,
    nameEn,
    nameZh,
    pricePence,
    thumb: photo(number),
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
    logo: `${site.orderOrigin}/_demo/logo.svg`,
    href: site.orderDemoUrl,
    tabs: [
      { en: "Classics", zh: "經典口味" },
      { en: "Cheesy & Molten", zh: "芝士流心" },
    ],
    firstCount: 3,
    items: items(
      [
        [1, "Original Osaka", "元祖大阪", 700],
        [2, "Molten Egg & 3.7 Milk", "3.7牛乳流心玉子", 775],
        [5, "Japanese Honey Mustard", "和風蜜糖芥末", 750],
        [3, "Torched Lava Cheese Crunch", "火炙熔岩芝士脆脆", 800],
        [6, "Salted Egg Golden Lava", "鹹蛋黃金流沙", 800],
        [4, "Rich Black Truffle", "超濃香黑松露", 825],
        [7, "Loaded Mentaiko", "超正啖啖明太子", 825],
        [8, "Loaded Crab Roe", "超爆多蟹籽", 850],
        [9, "Snow Crab Roe", "松葉蟹皇蟹膏", 850],
      ],
      (n) => thumb("takoyaki-party", `takoyaki-${n}`),
    ),
  },
  {
    id: "pearl-party",
    nameEn: "Pearl Party",
    nameZh: "珍珠派對",
    kindEn: "Bubble tea",
    kindZh: "珍珠奶茶",
    colour: "#7b4fa6",
    logo: `${site.orderOrigin}/_demo/pearl-party/logo.svg`,
    href: `${site.orderOrigin}/pearl-party`,
    tabs: [
      { en: "Milk tea", zh: "奶茶" },
      { en: "Fruit tea", zh: "水果茶" },
    ],
    firstCount: 4,
    items: items(
      [
        [1, "Classic Pearl Milk Tea", "珍珠奶茶", 450],
        [2, "Brown Sugar Pearl Milk", "黑糖珍珠鮮奶", 520],
        [3, "Taro Milk Tea", "香芋奶茶", 490],
        [4, "Hokkaido Milk Tea", "北海道奶茶", 480],
        [5, "Mango Passion Green Tea", "芒果百香綠茶", 490],
        [6, "Lychee Rose Oolong", "荔枝玫瑰烏龍", 490],
        [7, "Fresh Lemon Black Tea", "鮮檸檬紅茶", 420],
        [8, "Strawberry Yakult", "士多啤梨益力多", 480],
        [9, "Matcha Red Bean Latte", "抹茶紅豆鮮奶", 540],
        [10, "Cheese Foam Jasmine", "芝士奶蓋茉莉綠茶", 520],
        [11, "Mango Pomelo Sago", "楊枝甘露", 580],
      ],
      (n) => thumb("pearl-party", `drink-${n}`),
    ),
  },
];

export function demoHostPath(href: string): string {
  const url = new URL(href);
  return `${url.host}${url.pathname === "/" ? "" : url.pathname}`;
}
