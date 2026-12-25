import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PHONE_WORDS, type PhoneWords } from "./phone-words.ts";
import { shopTypes } from "./shop-picker.ts";

/** Every word a table holds, the made-up figures filled in. */
function said(w: PhoneWords): string[] {
  return Object.values(w).flatMap((value): string[] => {
    if (typeof value === "function") return [(value as (...a: string[]) => string)("Table 2", "Table 2")];
    return typeof value === "string" ? [value] : Object.values(value as string[] | Record<string, string>);
  });
}

test("the phone drawn on a Chinese page says nothing of Dan's in English (DAN-231)", () => {
  for (const words of said(PHONE_WORDS["zh-Hant"])) {
    assert.doesNotMatch(words.replace(/Table |^EN$/g, ""), /[A-Za-z]/, words);
    assert.match(words, /[\u3400-\u9fff]|^EN$/, words);
  }
});

test("the Chinese words are the ordering site's own (DAN-231)", () => {
  // From DanPartners/order, src/lib/i18n.ts.
  const zh = PHONE_WORDS["zh-Hant"];
  assert.equal(zh.collection, "自取點餐");
  assert.equal(zh.eatIn("Table 2"), "堂食 · 枱號 2");
  assert.equal(zh.yourBill, "你的賬單");
  assert.equal(zh.items(1), "1 項目");
  assert.equal(zh.notSent, "尚未送出");
  assert.equal(zh.awaitingNumber, "付款後會有號碼");
  assert.equal(zh.total, "總數");
  assert.equal(zh.payToSend, "付款後，訂單便會送到店舖。");
  assert.equal(zh.pay("£4.50"), "立即支付 £4.50");
  assert.equal(zh.send("£4.50"), "落單，並於離開前到櫃檯支付 £4.50");
  assert.equal(zh.openNow, "營業中");
  assert.equal(zh.onMenu(3), "餐牌上有 3 款");
  assert.equal(zh.from("£4.50"), "£4.50 起");
  assert.equal(zh.showAtCounter("#1857"), "請在櫃枱出示 #1857 取餐。");
  assert.deepEqual(zh.stations, ["已收到", "準備中", "可以取餐", "已取餐"]);
  assert.deepEqual(zh.tableStations, ["已收到", "準備中", "送餐中", "已上菜"]);
  assert.deepEqual(zh.calls, ["水", "餐具", "紙巾", "請過來"]);
});

test("the English phone says what it said (DAN-231)", () => {
  const en = PHONE_WORDS.en;
  assert.equal(en.collection, "Order for collection");
  assert.equal(en.items(2), "2 items");
  assert.equal(en.pay("£4.50"), "Pay £4.50 now");
  assert.equal(en.send("£4.50"), "Place order and pay £4.50 at the counter before you leave");
  assert.equal(en.payToSend, "Pay to send your order to the shop.");
  assert.equal(en.orderLine("#1857", en.collectionWay), "Order #1857 · Collection");
  // The table's name comes from the shop drawn, in its own English.
  const restaurant = shopTypes.find((type) => type.flow.tableEn)!.flow;
  assert.equal(en.table(restaurant.tableEn!), "Table 2");
  assert.equal(PHONE_WORDS["zh-Hant"].table(restaurant.tableEn!), "枱號 2");
});

test("the phone takes its words from the table, in the page's language (DAN-231)", () => {
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
  const flow = read("../components/shop-picker/flow.tsx");
  assert.match(flow, /useSyncExternalStore\(subscribeLang, readLang/);
  assert.match(flow, /<Words\.Provider value=\{PHONE_WORDS\[lang\]\}>/);
  for (const english of ["Your bill", "Not sent yet", "Number given once paid", "Pay to send your order", ">Total<", "Open now", "Call staff\n"]) {
    assert.ok(!flow.includes(english) && !read("../components/counter-demo/parts.tsx").includes(english), english);
  }
});
