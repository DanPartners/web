import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { businessBySlug, businesses } from "./your-business.ts";

const banned = [/Uber Direct/i, /kitchen printer/i, /promo code/i, /stamp card/i, /modern POS/i, /£\d/, /staff PIN/i];

test("the five types, with takeaways first", () => {
  assert.deepEqual(
    businesses.map((business) => business.slug),
    ["takeaways", "restaurants", "cafes", "bakeries", "food-shops"],
  );
  assert.equal(businesses[0]?.lead, true);
  assert.equal(businessBySlug("takeaways")?.nameEn, "Takeaways");
  assert.equal(businessBySlug("missing"), undefined);
});

test("type copy does not invent prices or features Dan does not have", () => {
  const text = JSON.stringify(businesses);
  for (const pattern of banned) {
    assert.equal(pattern.test(text), false, pattern.toString());
  }
  for (const business of businesses) {
    assert.ok(business.benefits.length >= 3 && business.benefits.length <= 4, business.slug);
    assert.ok(business.headlineEn.length > 10);
    assert.ok(business.headlineZh.length > 4);
    assert.equal(business.lineEn.includes("\n"), false);
  }
});

test("type copy matches when an order is paid and Basic's address (DAN-118, DAN-121, DAN-239)", () => {
  const text = JSON.stringify(businesses);
  // <shop>.dan.partners is Dan Pro's; Basic orders at order.dan.partners/<shop>.
  assert.doesNotMatch(text, /yourshop\.dan\.partners/);
  assert.match(text, /order\.dan\.partners\/yourshop/);
  // An order to collect is paid at the counter first. When a table pays there is the owner's choice (RK, 23 Dec 2026).
  assert.doesNotMatch(text, /at the counter first|先到櫃檯/);
  assert.match(businessBySlug("restaurants")!.paymentEn, /at the counter: at the end, or before you start the order, as you set/);
  assert.match(businessBySlug("restaurants")!.paymentZh, /用餐後付款，或在你開始準備前付款，由你設定/);
  assert.doesNotMatch(text, /in person when they collect/);
  // Delivery is paid online only: no cash on delivery.
  assert.doesNotMatch(text, /collection or delivery order is paid/i);
  // Card payments are 銀行卡 (bank card), not 信用卡 (credit card).
  assert.doesNotMatch(text, /信用卡/);
});

test("no type is told to choose between collection and table service (DAN-143)", () => {
  const text = JSON.stringify(businesses);
  // Collection, table service and delivery are switches of their own: on alone or together.
  assert.doesNotMatch(text, /uses one of these|only one of|not both/i);
  assert.doesNotMatch(text, /只採用其中一種|只選用其中一種|不能兩者/);
  const cafes = JSON.stringify(businessBySlug("cafes"));
  assert.match(cafes, /either, or both at once/);
  assert.match(cafes, /同時採用兩者/);
  const restaurants = JSON.stringify(businessBySlug("restaurants"));
  assert.match(restaurants, /or both at once/);
  assert.match(restaurants, /同時採用兩者/);
});

test("each kind of shop opens a demo of its own kind (DAN-230)", () => {
  const demo = (slug: string) => businessBySlug(slug)!.demoUrl;
  // A restaurant has tables, so it opens on Elm & Co's floor plan.
  assert.equal(demo("restaurants"), "https://online.dan.partners/shop/floor?demo=elm-and-co");
  assert.equal(demo("cafes"), "https://online.dan.partners/shop/orders?demo=mill-lane");
  assert.equal(demo("takeaways"), "https://online.dan.partners/shop/orders?demo=pearl-party");
  // No demo shop is a bakery or a food shop: they keep the stall.
  assert.equal(demo("bakeries"), "https://online.dan.partners/shop/orders?demo=1");
  assert.equal(demo("food-shops"), "https://online.dan.partners/shop/orders?demo=1");

  const page = readFileSync(new URL("../components/business-page.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(page, /site\.demoUrl/);
  assert.equal(page.match(/demo=\{business\.demoUrl\}/g)?.length, 2, "both sets of buttons on the page");
});
