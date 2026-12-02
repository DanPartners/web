import { demos, gbp, type DemoShop } from "./demos.ts";

/** How many menu rows the faux product UI shows for one shop. */
export const ORDER_LINES = 3;

export type ShopLine = {
  qty: number;
  name: string;
  price: string;
  thumb: string;
};

export type ShopOrder = {
  shop: DemoShop;
  lines: ShopLine[];
  total: string;
  /** A slip number for the board. It is part of the illustration, not a count of orders. */
  no: string;
};

/** The order the hero and the other product scenes pay for, taken from the demo menu. */
export function shopOrder(index: number): ShopOrder {
  const shop = demos[index] ?? demos[0];
  const items = shop.items.slice(0, ORDER_LINES);
  return {
    shop,
    lines: items.map((item) => ({
      qty: 1,
      name: item.nameEn,
      price: gbp(item.pricePence),
      thumb: item.thumb,
    })),
    total: gbp(items.reduce((sum, item) => sum + item.pricePence, 0)),
    no: "#1857",
  };
}
