import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { comingWithPro, featureBySlug, featureGroups, features, featuresIn } from "./features.ts";

test("twenty-two built features in three groups, each slug once", () => {
  assert.equal(features.length, 22);
  assert.equal(new Set(features.map((feature) => feature.slug)).size, 22);
  assert.deepEqual(
    featureGroups.map((group) => group.key),
    ["ordering", "shop", "pro"],
  );
  assert.equal(featuresIn("ordering").length, 7);
  assert.equal(featuresIn("shop").length, 5);
  assert.equal(featuresIn("pro").length, 10);
  for (const feature of features) {
    assert.match(feature.slug, /^[a-z]+(-[a-z]+)*$/, feature.slug);
  }
  assert.equal(featureBySlug("orders-board")?.nameEn, "Orders board");
  assert.equal(featureBySlug("missing"), undefined);
});

test("each page has both languages, points, notes and related pages that exist", () => {
  for (const feature of features) {
    for (const key of ["nameEn", "nameZh", "lineEn", "lineZh", "headlineEn", "headlineZh", "introEn", "introZh"] as const) {
      assert.ok(feature[key].trim().length > 1, `${feature.slug} ${key}`);
      assert.equal(feature[key].includes("\n"), false, `${feature.slug} ${key}`);
    }
    assert.ok(feature.points.length >= 3 && feature.points.length <= 5, feature.slug);
    assert.ok(feature.notes.length >= 1 && feature.notes.length <= 3, feature.slug);
    for (const line of [...feature.points, ...feature.notes]) {
      assert.ok(line.en.length > 5 && line.zh.length > 2, feature.slug);
    }
    assert.ok(feature.related.length >= 2, feature.slug);
    for (const slug of feature.related) {
      assert.notEqual(slug, feature.slug);
      assert.ok(featureBySlug(slug), `${feature.slug} relates to ${slug}`);
    }
  }
});

test("each page has a real screenshot in public/features, with words in both languages", () => {
  for (const feature of features) {
    const shot = feature.shot;
    assert.ok(shot, `${feature.slug} has no picture`);
    assert.equal(shot.src, `/features/${feature.slug}.webp`);
    assert.ok(existsSync(new URL(`../../public${shot.src}`, import.meta.url)), `${shot.src} is missing`);
    assert.ok(shot.width > 0 && shot.height > 0, feature.slug);
    assert.ok(shot.altEn.length > 20 && shot.altZh.length > 8, feature.slug);
  }
});

test("Dan Pro features have no demo button: the demo shops are on Dan Basic", () => {
  for (const feature of featuresIn("pro")) {
    assert.ok(feature.demo === undefined || feature.demo === "pearl", feature.slug);
  }
});

test("the Coming list is decided for Dan Pro, not built, and has no page", () => {
  assert.deepEqual(
    comingWithPro.map((item) => item.key),
    ["loyalty", "sales-reports", "scheduled-orders"],
  );
  for (const item of comingWithPro) {
    assert.equal(featureBySlug(item.key), undefined);
  }
});

test("copy keeps to the website's rules (DAN-106, DAN-148)", () => {
  const text = JSON.stringify({ features, featureGroups, comingWithPro });
  const banned = [
    /—/, // no em dashes
    /£\d/, // no prices: Dan Pro's is undecided, and fees come from the pricing helper
    /Uber/i,
    /Practice mode/i,
    /staff (roles|PIN)/i,
    /coupon/i,
    /\b(GPT-?\d|Gemini|Opus|Sonnet|Haiku)\b/i, // no AI model names
    /信用卡/, // a card is 銀行卡
    /發佈/, // 發布
    /導入/, // import is 匯入
    /看板/, // the website's board is 訂單板
    /座位圖|平面圖/, // the floor plan is 枱位圖, as in the dashboard
  ];
  for (const pattern of banned) {
    assert.equal(pattern.test(text), false, pattern.toString());
  }
  // The board's columns are the ones the dashboard shows, and an order's own page can tell the phone (DAN-187).
  assert.match(text, /New, Preparing, Ready and Completed/);
  assert.match(text, /新單、製作中、可取及已完成/);
  assert.doesNotMatch(text, /with New order|「新訂單」|under To pay/);
  assert.doesNotMatch(text, /text or a notification|短訊或通知/);
});
