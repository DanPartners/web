import assert from "node:assert/strict";
import { test } from "node:test";
import { PREVIEW_COUNT, demos, gbp } from "./demos.ts";
import { site } from "../site.ts";

const colloquial = /唔|喺|嘅|咗|啲|冇|佢|嚟|睇|嗰|咁|超正|啖啖|超爆/;

test("demonstration shops are one list on the ordering origin", () => {
  assert.equal(demos.length >= 2, true);
  const ids = demos.map((shop) => shop.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const shop of demos) {
    assert.equal(shop.href.startsWith(site.orderOrigin), true, shop.href);
    assert.equal(shop.logo.startsWith(`${site.orderOrigin}/_demo/`), true, shop.logo);
    assert.match(shop.colour, /^#[0-9a-f]{6}$/);
    assert.equal(shop.items.length > PREVIEW_COUNT, true, shop.id);
    for (const item of shop.items) {
      assert.equal(item.thumb.startsWith(`${site.orderOrigin}/_demo/`), true);
      assert.match(item.thumb, /-thumb\.webp$/);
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
