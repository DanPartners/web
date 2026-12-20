import assert from "node:assert/strict";
import { test } from "node:test";
import { faqItems } from "./faq.ts";

test("FAQ copy is bilingual, names the shop 店舖, and has no em dash", () => {
  const text = JSON.stringify(faqItems);
  assert.equal(faqItems.length >= 5, true);
  assert.doesNotMatch(text, /—/);
  assert.equal(text.includes(String.fromCodePoint(0x8217)), false);
  assert.match(text, /店舖/);
  assert.match(text, /Do I have to replace my till/);
  assert.match(text, /without a call/);
  assert.match(text, /no monthly fee/);
  assert.match(text, /capped per order/);
  assert.doesNotMatch(text, /£\d/);
  assert.doesNotMatch(text, /0%\s*commission/i);
  assert.doesNotMatch(text, /唔|喺|嘅|咗|啲|冇|佢/);
  for (const item of faqItems) {
    assert.ok(item.qEn.length > 8 && item.qZh.length > 4, item.id);
    assert.ok(item.aEn.length > 20 && item.aZh.length > 10, item.id);
  }
});
