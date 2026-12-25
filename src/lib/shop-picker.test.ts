import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { demos, gbp } from "./demos.ts";
import { itemPicture, items, type ItemName } from "./items.ts";
import { firstShopType, pickerHrefs, shopTypeById, shopTypes } from "./shop-picker.ts";
import { site } from "../site.ts";

test("the four shop types, and only those, in the order a visitor reads them", () => {
  assert.deepEqual(
    shopTypes.map((type) => type.id),
    ["stall", "takeaway", "cafe", "restaurant"],
  );
  assert.equal(shopTypeById("missing"), undefined);
});

test("a takeaway's demo plays on landing", () => {
  assert.equal(firstShopType, "takeaway");
  assert.equal(shopTypeById(firstShopType)?.demos[0]?.id, "pearl-party");
});

test("each type links only to the demos Ryan named", () => {
  assert.deepEqual(pickerHrefs(), [
    "https://order.dan.partners/demo",
    "https://order.dan.partners/pearl-party",
    "https://pearl-party.dan.partners",
    "https://order.dan.partners/mill-lane",
    "https://order.dan.partners/elm-and-co",
    "https://order.dan.partners/the-oak-room",
  ]);
  assert.equal(shopTypeById("stall")?.demos[0]?.href, site.orderDemoUrl);
  const pearl = shopTypeById("takeaway")?.demos[0];
  assert.equal(pearl?.alsoHref, "https://pearl-party.dan.partners");
  const restaurant = shopTypeById("restaurant");
  assert.equal(restaurant?.demos.length, 2);
  assert.equal(restaurant?.demos[0]?.pro, true);
  assert.equal(restaurant?.demos[1]?.pro, undefined);
  const text = JSON.stringify(shopTypes);
  assert.doesNotMatch(text, /golden-dragon|lantern-stall|Golden Dragon|Lantern Stall/i);
});

test("the miniature uses each demo's own dishes, and the restaurant is Elm & Co, on Dan Pro", () => {
  assert.equal(shopTypeById("stall")?.flow.dishes[0]?.nameEn, "Original Osaka");
  assert.equal(shopTypeById("stall")?.flow.dishes[0]?.price, "£7.00");
  assert.equal(shopTypeById("takeaway")?.flow.dishes[0]?.nameEn, "Classic Pearl Milk Tea");
  assert.equal(shopTypeById("cafe")?.flow.dishes[0]?.nameEn, "Flat white");
  assert.equal(shopTypeById("cafe")?.flow.colour, "#3d6b4f");
  const elm = shopTypeById("restaurant")?.flow;
  assert.equal(elm?.pro, true);
  assert.equal(elm?.pay, "counter");
  assert.equal(elm?.nameEn, "Elm & Co");
  assert.equal(elm?.nameZh, "榆樹小館");
  assert.equal(elm?.tableEn, "Table 2");
  assert.equal(elm?.dishes[0]?.nameEn, "Burrata, heritage tomato and basil");
});

test("the restaurant is drawn beside its floor plan, and only the restaurant", () => {
  const restaurant = shopTypeById("restaurant");
  const floor = restaurant?.floor;
  assert.ok(floor);
  // The phone's own table is on it, with nothing on it yet: the story brings the order and the call.
  const story = floor.tables.find((table) => table.name === floor.story);
  assert.equal(restaurant?.flow.tableEn, `Table ${floor.story}`);
  assert.equal(story?.total, undefined);
  assert.equal(story?.booked, undefined);
  // Nothing is drawn outside the room, and no two things stand on each other.
  const pieces = [...floor.tables, floor.kitchen];
  for (const [at, one] of pieces.entries()) {
    assert.ok(one.x >= 0 && one.y >= 0 && one.x + one.width <= floor.width && one.y + one.length <= floor.length, `piece ${at}`);
    for (const other of pieces.slice(at + 1)) {
      const apart = one.x + one.width <= other.x || other.x + other.width <= one.x || one.y + one.length <= other.y || other.y + other.length <= one.y;
      assert.ok(apart, `piece ${at}`);
    }
  }
  assert.ok(floor.count >= floor.tables.length);
  // Its dashboard opens on the floor plan of the shop that is drawn. The other kinds have no tables, so they open the orders board.
  assert.equal(restaurant?.dashboard?.href, "https://online.dan.partners/shop/floor?demo=elm-and-co");
  assert.equal(restaurant?.demos[0]?.id, "elm-and-co");
  for (const type of shopTypes.filter((entry) => entry.id !== "restaurant")) {
    assert.equal(type.floor, undefined, type.id);
    assert.equal(type.dashboard, undefined, type.id);
    assert.equal(type.flow.tableEn, undefined, type.id);
  }
});

test("every shop in the miniature has its own logo, two categories, and enough dishes to fill the phone", () => {
  const shops = shopTypes.map((type) => type.flow);
  assert.equal(shops.length, 4);
  /** A picture kept on this site (DAN-285). */
  const here = (picture: string) => picture.startsWith("/shops/") && existsSync(new URL(`../../public${picture}`, import.meta.url));
  for (const shop of shops) {
    assert.ok(here(shop.logo), shop.nameEn);
    assert.ok(shop.nameZh.length > 0, shop.nameEn);
    assert.equal(shop.tabs.length, 2, shop.nameEn);
    const drawn = [...shop.dishes, ...(shop.next ?? [])];
    // Two rows of cards, or three dishes one under the other.
    assert.ok(drawn.length >= 3, shop.nameEn);
    // The menu's own numbers, each once.
    assert.equal(new Set(drawn.map((dish) => dish.number)).size, drawn.length, shop.nameEn);
    for (const dish of drawn) {
      assert.match(dish.price, /^£\d+\.\d\d$/, dish.nameEn);
      assert.ok(dish.nameZh.length > 0, dish.nameEn);
      // A dish shows its photo, or on a menu without photos says what it is.
      assert.ok(dish.thumb ? here(dish.thumb) : dish.descriptionEn, dish.nameEn);
    }
    // A menu is photo cards or rows, never both.
    assert.equal(new Set(drawn.map((dish) => Boolean(dish.thumb))).size, 1, shop.nameEn);
    // At a table, the bar names the table the order goes to.
    if (shop.tableEn) assert.ok(shop.whereEn.endsWith(shop.tableEn), shop.nameEn);
  }
});

test("what stands on each shop's counter is drawn, in both sizes, and no two shops have the same", () => {
  for (const type of shopTypes) {
    assert.equal(type.steps.length, 4, type.id);
    assert.ok(type.counter.length >= 1, type.id);
  }
  const shown = shopTypes.flatMap((type) => type.counter);
  assert.equal(new Set(shown).size, shown.length);
  for (const name of Object.keys(items) as ItemName[]) {
    for (const small of [false, true]) {
      const path = itemPicture(name, small);
      assert.ok(existsSync(new URL(`../../public${path}`, import.meta.url)), path);
    }
    assert.ok(items[name].width > 0 && items[name].height > 0, name);
  }
});

test("the orders on the board are from the shop's own menu, add up, and leave the story its number", () => {
  for (const type of shopTypes) {
    if (!type.board) {
      assert.equal(type.id, "restaurant");
      continue;
    }
    const orders = Object.values(type.board).flat();
    assert.equal(orders.length, 6, type.id);
    assert.equal(new Set(orders.map((order) => order.no)).size, 6, type.id);
    assert.ok(!orders.some((order) => order.no.includes("1857")), type.id);
    for (const order of orders) {
      assert.match(order.total, /^£\d+\.\d\d$/, order.no);
      assert.ok(order.lines.length >= 1 && order.lines.every((line) => line.nameEn && line.nameZh && line.qty >= 1), order.no);
    }
  }
  // One of them by hand: a Matcha Red Bean Latte and a Mango Passion Green Tea.
  const [first] = shopTypeById("takeaway")!.board!.new;
  assert.deepEqual(first.lines.map((line) => line.number), [9, 5]);
  const price = (number: number) => demos[1].items.find((item) => item.number === number)!.pricePence;
  assert.equal(first.total, gbp(price(9) + price(5)));
});

test("the two older demo shops are drawn from src/lib/demos.ts", () => {
  for (const [id, demo] of [["stall", demos[0]], ["takeaway", demos[1]]] as const) {
    const flow = shopTypeById(id)?.flow;
    assert.equal(flow?.nameZh, demo.nameZh, id);
    assert.equal(flow?.logo, demo.logo, id);
    assert.deepEqual(flow?.dishes.map((dish) => dish.thumb), demo.items.slice(0, demo.firstCount).map((item) => item.thumb), id);
  }
});

test("copy is formal, names the shop 店舖, and has no em dash", () => {
  const text = JSON.stringify(shopTypes);
  assert.doesNotMatch(text, /—/);
  // The banned shop character (U+8217) is built from a code point, so the font subset does not have to carry it.
  assert.equal(text.includes(String.fromCodePoint(0x8217)), false);
  assert.doesNotMatch(text, /信用卡/);
  assert.match(text, /店舖/);
  assert.match(text, /Dan Pro/);
  assert.doesNotMatch(text, /唔|喺|嘅|咗|啲|冇|佢/);
  for (const type of shopTypes) {
    assert.ok(type.resultEn.length > 10 && type.resultZh.length > 4, type.id);
    assert.ok(type.demos.length >= 1, type.id);
  }
});
