import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { PREVIEW_COUNT, demoPicture, demos, gbp } from "./demos.ts";
import { site } from "../site.ts";

const colloquial = /唔|喺|嘅|咗|啲|冇|佢|嚟|睇|嗰|咁|超正|啖啖|超爆/;

test("demonstration shops are one list on the ordering origin, with their pictures on this site", () => {
  assert.equal(demos.length >= 2, true);
  const ids = demos.map((shop) => shop.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const shop of demos) {
    assert.equal(shop.href.startsWith(site.orderOrigin), true, shop.href);
    // The shop's own picture by the cloud's id for it (DAN-115), kept here so that no cookie is set (DAN-285).
    const picture = new RegExp(`^/shops/${new URL(shop.href).pathname.slice(1)}/[0-9a-f]{64}\\.jpg$`);
    assert.match(shop.logo, picture);
    assert.match(shop.colour, /^#[0-9a-f]{6}$/);
    assert.equal(shop.items.length > PREVIEW_COUNT, true, shop.id);
    for (const item of shop.items) {
      assert.match(item.thumb, picture);
      assert.equal(item.pricePence > 0, true);
      assert.equal(gbp(item.pricePence).startsWith("£"), true);
    }
    for (const item of shop.items.slice(0, PREVIEW_COUNT)) {
      assert.doesNotMatch(item.nameZh, colloquial, `${shop.id} ${item.nameZh}`);
    }
  }
});

test("Takoyaki Party is the /demo shop and Pearl Party is /pearl-party", () => {
  const takoyaki = demos.find((shop) => shop.id === "takoyaki-party");
  const pearl = demos.find((shop) => shop.id === "pearl-party");
  assert.ok(takoyaki);
  assert.ok(pearl);
  assert.equal(takoyaki.href, site.orderDemoUrl);
  assert.equal(takoyaki.colour, "#d9480f");
  assert.equal(takoyaki.nameZh, "章魚燒派對");
  assert.equal(takoyaki.items.length, 9);
  assert.equal(pearl.href, `${site.orderOrigin}/pearl-party`);
  assert.equal(pearl.colour, "#7b4fa6");
  assert.equal(pearl.nameZh, "珍珠派對");
  assert.equal(pearl.items.length, 11);
  assert.equal(gbp(takoyaki.items[0].pricePence), "£7.00");
  assert.equal(gbp(pearl.items[0].pricePence), "£4.50");
});

test("every picture is a different one, and is in public/shops", () => {
  const all = demos.flatMap((shop) => [shop.logo, ...shop.items.map((item) => item.thumb)]);
  assert.equal(new Set(all).size, all.length);
  for (const picture of all) assert.ok(existsSync(new URL(`../../public${picture}`, import.meta.url)), `${picture} is missing`);
  assert.equal(demoPicture("demo", "a".repeat(64)), `/shops/demo/${"a".repeat(64)}.jpg`);
});
