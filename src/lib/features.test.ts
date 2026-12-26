import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { comingWithPro, featureBySlug, featureGroups, features, groupOf } from "./features.ts";

test("twenty-one built features, each in one of three groups by job (DAN-223)", () => {
  assert.equal(features.length, 21);
  assert.equal(new Set(features.map((feature) => feature.slug)).size, 21);
  assert.deepEqual(
    featureGroups.map((group) => group.key),
    ["orders", "service", "grow"],
  );
  const listed = featureGroups.flatMap((group) => [group.lead, ...group.rest]);
  assert.deepEqual([...listed].sort(), features.map((feature) => feature.slug).sort());
  for (const feature of features) {
    assert.match(feature.slug, /^[a-z]+(-[a-z]+)*$/, feature.slug);
    assert.ok(groupOf(feature.slug), feature.slug);
  }
  assert.equal(groupOf("kitchen-screens")?.key, "service");
  assert.equal(features.filter((feature) => feature.plan === "pro").length, 9);
  assert.equal(featureBySlug("orders-board")?.nameEn, "Orders board");
  assert.equal(featureBySlug("missing"), undefined);
});

test("a group opens with a feature every shop has, then the rest in a line each (DAN-223)", () => {
  for (const group of featureGroups) {
    assert.ok(group.nameEn && group.nameZh && group.titleEn && group.titleZh, group.key);
    assert.equal(featureBySlug(group.lead)?.plan, "basic", group.key);
    for (const slug of group.rest) {
      const { briefEn, briefZh } = featureBySlug(slug)!;
      // One line beside its icon on a phone 390px wide.
      assert.ok(briefEn && briefEn.length <= 32, `${slug}: ${briefEn}`);
      assert.ok(briefZh && briefZh.length <= 15, `${slug}: ${briefZh}`);
    }
    // Dan Basic's first, so that Dan Pro's sit together under one tag.
    const plans = group.rest.map((slug) => featureBySlug(slug)!.plan);
    assert.deepEqual(plans, [...plans].sort(), group.key);
  }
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

test("a phone shows the part of a tablet picture that the page is about, large enough to read (DAN-223)", () => {
  for (const { slug, shot } of features) {
    assert.ok(shot, slug);
    if (shot.kind === "phone") {
      assert.equal(shot.focus, undefined, slug);
      continue;
    }
    assert.ok(shot.focus, `${slug} has no part for a phone`);
    const { x, y, width, height } = shot.focus;
    assert.ok(x >= 0 && y >= 0 && x + width <= shot.width && y + height <= shot.height, `${slug}: outside its picture`);
    // A picture is 1.25 times its screen. Wider than this, its words are under 10px on a phone.
    assert.ok(width <= 700, `${slug}: ${width} wide`);
    assert.ok(height <= width * 1.25, `${slug}: taller than it needs to be`);
  }
});

test("Dan Pro features have no demo button: the demo shops are on Dan Basic", () => {
  for (const feature of features.filter((item) => item.plan === "pro")) {
    assert.equal(feature.demo, undefined, feature.slug);
  }
});

test("the Coming list is what a shop cannot have yet, and has no page", () => {
  assert.deepEqual(
    comingWithPro.map((item) => item.key),
    ["loyalty", "sales-reports", "scheduled-orders", "own-ordering-site"],
  );
  for (const item of comingWithPro) {
    assert.equal(featureBySlug(item.key), undefined);
  }
  // The dashboard's own name for it, under Coming soon (RK, 23 Dec 2026, DAN-248).
  const own = comingWithPro.find((item) => item.key === "own-ordering-site");
  assert.deepEqual([own?.nameEn, own?.nameZh], ["your own ordering site", "專屬點餐網站"]);
});

test("a shop that sells food or drink always asks about allergens: no page says that it can be switched off (DAN-309)", () => {
  const allergens = [...featureBySlug("menu-and-allergens")!.points, ...featureBySlug("menu-and-allergens")!.notes].filter((line) => /allergen/i.test(line.en));
  assert.ok(allergens.some((line) => /every order/.test(line.en) && /每次下單前/.test(line.zh)));
  for (const line of allergens) assert.doesNotMatch(`${line.en} ${line.zh}`, /switch|關閉/, line.en);
});

test("Sales is 營業 in Chinese, as the dashboard's page is; 銷售 is for sentences (RK, 23 Dec 2026, DAN-248)", () => {
  const sales = featureBySlug("sales")!;
  assert.equal(sales.nameZh, "營業");
  assert.doesNotMatch(JSON.stringify(features), /銷售頁面/);
  assert.match(comingWithPro.find((item) => item.key === "sales-reports")!.nameZh, /銷售報告/);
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
  // An order can be accepted before it is paid, and a table pays when the owner says (RK, 23 Dec 2026, DAN-239).
  assert.doesNotMatch(text, /at the counter first|Once you mark it Paid, the shop starts it|Paid orders land/);
  assert.match(text, /at the counter: at the end, or before you start the order, as you set/);
  // Checkout is two pages (DAN-218), and Sales stands beside last week (DAN-224).
  assert.doesNotMatch(text, /one step at a time|逐步核對/);
  assert.match(featureBySlug("sales")!.lineEn, /last week/);
});
