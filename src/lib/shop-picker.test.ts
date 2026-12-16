import assert from "node:assert/strict";
import { test } from "node:test";
import { pickerHrefs, shopTypeById, shopTypes } from "./shop-picker.ts";
import { site } from "../site.ts";

test("the four shop types, and only those, in the order a visitor reads them", () => {
  assert.deepEqual(
    shopTypes.map((type) => type.id),
    ["stall", "takeaway", "cafe", "restaurant"],
  );
  assert.equal(shopTypeById("missing"), undefined);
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
  assert.deepEqual(elm?.dishes, []);
  assert.equal(shopTypeById("stall")?.also, undefined);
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
    assert.ok(type.lineEn.length > 10 && type.lineZh.length > 4, type.id);
    assert.equal(type.lineEn.includes("\n"), false);
    assert.ok(type.demos.length >= 1, type.id);
  }
});
