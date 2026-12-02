import { demos, gbp, type DemoShop } from "./demos.ts";

/** How many lines the hero's bill holds for one shop. */
export const ORDER_LINES = 3;

export type ShopLine = {
  qty: number;
  number: number;
  name: string;
  nameZh: string;
  price: string;
  thumb: string;
};

export type ShopOrder = {
  shop: DemoShop;
  lines: ShopLine[];
  total: string;
  /** The bill before the customer adds the first line: every line but that one. */
  before: { count: number; total: string };
  /** A slip number for the board. It is part of the illustration, not a count of orders. */
  no: string;
};

/** The order the hero pays for, taken from the demo menu. */
export function shopOrder(index: number): ShopOrder {
  const shop = demos[index] ?? demos[0];
  const items = shop.items.slice(0, ORDER_LINES);
  const sum = (from: number) => items.slice(from).reduce((total, item) => total + item.pricePence, 0);
  return {
    shop,
    lines: items.map((item) => ({
      qty: 1,
      number: item.number,
      name: item.nameEn,
      nameZh: item.nameZh,
      price: gbp(item.pricePence),
      thumb: item.thumb,
    })),
    total: gbp(sum(0)),
    before: { count: items.length - 1, total: gbp(sum(1)) },
    no: "#1857",
  };
}
