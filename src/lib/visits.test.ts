import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { afterEach, test } from "node:test";
import { privacyParts } from "./privacy-notice.ts";
import { UNCOUNTED_KEY, chooseCounted, isCounted, subscribeCounted, visitWords } from "./visits.ts";

/** A browser's storage, or one that is blocked. */
function browser(blocked = false) {
  const kept = new Map<string, string>();
  const refuse = () => {
    throw new Error("blocked");
  };
  Object.assign(globalThis, {
    localStorage: {
      getItem: (key: string) => (blocked ? refuse() : (kept.get(key) ?? null)),
      setItem: (key: string, value: string) => (blocked ? refuse() : kept.set(key, value)),
      removeItem: (key: string) => (blocked ? refuse() : kept.delete(key)),
    },
  });
  return kept;
}

afterEach(() => {
  browser();
  chooseCounted(true);
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

test("a visitor is counted until they say no, and nothing is kept about one who says nothing (DAN-285)", () => {
  const kept = browser();
  assert.equal(isCounted(), true);
  assert.equal(kept.size, 0);
  chooseCounted(false);
  assert.equal(isCounted(), false);
  assert.deepEqual([...kept.keys()], [UNCOUNTED_KEY]);
  // They may change their mind, and then nothing is kept again.
  chooseCounted(true);
  assert.equal(isCounted(), true);
  assert.equal(kept.size, 0);
});

test("a no made in another tab counts here too", () => {
  const kept = browser();
  kept.set(UNCOUNTED_KEY, "yes");
  assert.equal(isCounted(), false);
});

test("where the browser keeps nothing, a no still holds while the page is open", () => {
  browser(true);
  assert.equal(isCounted(), true);
  chooseCounted(false);
  assert.equal(isCounted(), false);
});

test("the page is told when the choice changes", () => {
  browser();
  let told = 0;
  const stop = subscribeCounted(() => told++);
  chooseCounted(false);
  stop();
  chooseCounted(true);
  assert.equal(told, 1);
});

test("the counter is only ever drawn behind the choice", () => {
  const src = new URL("../", import.meta.url);
  const files = (dir: URL): URL[] =>
    readdirSync(dir).flatMap((name) => {
      const url = new URL(name, dir);
      if (statSync(url).isDirectory()) return files(new URL(`${name}/`, dir));
      return name.endsWith(".tsx") ? [url] : [];
    });
  const using = files(src).filter((file) => readFileSync(file, "utf8").includes("@vercel/analytics"));
  assert.deepEqual(using.map((file) => file.pathname.split("/").pop()), ["count-visits.tsx"]);
  assert.match(readFileSync(using[0], "utf8"), /counted \? <Analytics beforeSend=\{unlessRefused\} \/> : null/);
});

test("no page loads anything from the Dan cloud, whose address sets a cookie", () => {
  // The one thing it is asked is to take the form to join, which is sent without cookies (join.test.ts).
  const src = new URL("../", import.meta.url);
  const files = (dir: URL): URL[] =>
    readdirSync(dir).flatMap((name) => {
      const url = new URL(name, dir);
      if (statSync(url).isDirectory()) return files(new URL(`${name}/`, dir));
      return /\.tsx?$/.test(name) && !name.endsWith(".test.ts") ? [url] : [];
    });
  const using = files(src).filter((file) => /cloudOrigin|cloud\.dan\.partners/.test(readFileSync(file, "utf8")));
  assert.deepEqual(using.map((file) => file.pathname.split("/").pop()).sort(), ["join-form.tsx", "site.ts"]);
  assert.equal(existsSync(new URL("../../public/shops", import.meta.url)), true);
});

test("the footer and the privacy page give the same words, each with the choice beside them", () => {
  const frame = readFileSync(new URL("../components/site-frame.tsx", import.meta.url), "utf8");
  assert.match(frame, /<L en=\{visitWords\.en\} zh=\{visitWords\.zh\} \/> <VisitChoice \/>/);
  assert.doesNotMatch(frame, /uses no cookies|counted anonymously|匿名統計/);
  const website = privacyParts.find((part) => part.id === "website");
  assert.ok(website?.blocks.includes(visitWords));
  assert.ok(website?.blocks.some((block) => "visitChoice" in block));
  assert.match(visitWords.en, /only to see which pages people use/);
  assert.match(visitWords.zh, /只為了解哪些頁面有人使用/);
});
