import assert from "node:assert/strict";
import { test } from "node:test";
import { demos } from "./demos.ts";
import { firstShopType, pickerHrefs, shopTypeById, shopTypes, type FlowShop } from "./shop-picker.ts";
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
    "https://order.dan.partners/the-oak-room",
    "https://order.dan.partners/elm-and-co",
  ]);
  assert.equal(shopTypeById("stall")?.demos[0]?.href, site.orderDemoUrl);
  const pearl = shopTypeById("takeaway")?.demos[0];
  assert.equal(pearl?.alsoHref, "https://pearl-party.dan.partners");
  const restaurant = shopTypeById("restaurant");
  assert.equal(restaurant?.demos.length, 2);
  assert.equal(restaurant?.demos[1]?.pro, true);
  assert.equal(restaurant?.demos[0]?.pro, undefined);
  const text = JSON.stringify(shopTypes);
  assert.doesNotMatch(text, /golden-dragon|lantern-stall|Golden Dragon|Lantern Stall/i);
});

test("the miniature uses each demo's own dishes, and Elm & Co is the call from the table", () => {
  assert.equal(shopTypeById("stall")?.flow.dishes[0]?.nameEn, "Original Osaka");
  assert.equal(shopTypeById("stall")?.flow.dishes[0]?.price, "£7.00");
  assert.equal(shopTypeById("takeaway")?.flow.dishes[0]?.nameEn, "Classic Pearl Milk Tea");
  assert.equal(shopTypeById("cafe")?.flow.dishes[0]?.nameEn, "Flat white");
  assert.equal(shopTypeById("cafe")?.flow.colour, "#3d6b4f");
  assert.equal(shopTypeById("restaurant")?.flow.dishes[0]?.nameEn, "Fish and chips");
  assert.equal(shopTypeById("restaurant")?.flow.whereEn, "Eat in · Table 4");
  assert.equal(shopTypeById("restaurant")?.flow.pay, "counter");
  const elm = shopTypeById("restaurant")?.also;
  assert.equal(elm?.pro, true);
  assert.equal(elm?.nameEn, "Elm & Co");
  assert.equal(elm?.nameZh, "榆樹小館");
  assert.equal(elm?.tableEn, "Table 2");
  assert.equal(shopTypeById("stall")?.also, undefined);
});

test("every shop in the miniature has its own logo, two categories and two dishes", () => {
  const shops = shopTypes.flatMap((type) => [type.flow, type.also]).filter((shop): shop is FlowShop => Boolean(shop));
  assert.equal(shops.length, 5);
  for (const shop of shops) {
    assert.ok(shop.logo.startsWith(`${site.cloudOrigin}/`), shop.nameEn);
    assert.ok(shop.nameZh.length > 0, shop.nameEn);
    assert.equal(shop.tabs.length, 2, shop.nameEn);
    assert.equal(shop.dishes.length, 2, shop.nameEn);
    assert.ok(shop.count >= shop.dishes.length, shop.nameEn);
    for (const dish of shop.dishes) {
      assert.match(dish.price, /^£\d+\.\d\d$/, dish.nameEn);
      assert.ok(dish.nameZh.length > 0, dish.nameEn);
      // A dish shows its photo, or on a menu without photos says what it is.
      assert.ok(dish.thumb ? dish.thumb.startsWith(`${site.cloudOrigin}/`) : dish.descriptionEn, dish.nameEn);
    }
    // A menu is photo cards or rows, never both.
    assert.equal(new Set(shop.dishes.map((dish) => Boolean(dish.thumb))).size, 1, shop.nameEn);
    // At a table, the bar names the table the order goes to.
    if (shop.tableEn) assert.ok(shop.whereEn.endsWith(shop.tableEn), shop.nameEn);
  }
});

test("the two older demo shops are drawn from src/lib/demos.ts", () => {
  for (const [id, demo] of [["stall", demos[0]], ["takeaway", demos[1]]] as const) {
    const flow = shopTypeById(id)?.flow;
    assert.equal(flow?.nameZh, demo.nameZh, id);
    assert.equal(flow?.logo, demo.logo, id);
    assert.deepEqual(flow?.dishes.map((dish) => dish.thumb), demo.items.slice(0, 2).map((item) => item.thumb), id);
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
