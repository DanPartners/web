import assert from "node:assert/strict";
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
