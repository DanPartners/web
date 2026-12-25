import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import nextConfig from "../../next.config.ts";
import { headerNav, movedHomeAnchors, sitePaths } from "./site-pages.ts";

const app = new URL("../app/", import.meta.url);
const components = new URL("../components/", import.meta.url);

test("each header page is a real page, and is in the sitemap", () => {
  const paths = sitePaths();
  for (const link of headerNav) {
    assert.ok(link.en && link.zh, JSON.stringify(link));
    if ("page" in link) {
      assert.ok(existsSync(new URL(`${link.page}/page.tsx`, app)), link.page);
      assert.ok(paths.includes(`/${link.page}/`), link.page);
    }
  }
  assert.deepEqual(
    headerNav.map((link) => ("page" in link ? link.page : `#${link.hash}`)),
    ["how-it-works", "features", "pricing", "#business", "contact"],
  );
});

test("the sitemap lists every page once, all ending in a slash", () => {
  const paths = sitePaths();
  assert.equal(new Set(paths).size, paths.length);
  for (const path of ["/", "/how-it-works/", "/pricing/", "/features/", "/features/ordering-page/", "/takeaways/", "/join/", "/contact/", "/privacy/", "/terms/"]) {
    assert.ok(paths.includes(path), path);
  }
  for (const path of paths) assert.match(path, /\/$/, path);
});

test("Get started, the footer and the form's own words lead to pages that are there", () => {
  for (const page of ["join", "privacy", "terms"]) assert.ok(existsSync(new URL(`${page}/page.tsx`, app)), page);
  const frame = readFileSync(new URL("site-frame.tsx", components), "utf8");
  assert.match(frame, /href="\/join"[^>]*data-testid="get-started"/);
  assert.match(frame, /href="\/privacy"/);
  assert.match(frame, /href="\/terms"/);
  for (const form of ["join-form.tsx", "contact-form.tsx"]) {
    assert.match(readFileSync(new URL(form, components), "utf8"), /href="\/privacy(#write)?"/, form);
  }
});

// Nothing said that Dan is in a trial, so a reader would think that shops use it (DAN-285).
test("every page says that no shop uses Dan yet, near its top", () => {
  const frame = readFileSync(new URL("site-frame.tsx", components), "utf8");
  assert.match(frame, /Dan is opening by invitation\. No shop uses it yet\./);
  assert.match(frame, /Dan 現時以邀請方式開放，暫未有店舖使用。/);
  // Ahead of the page's own words. The home page has it in its head on a computer, and under its demo on a phone.
  assert.match(frame, /<main id="main">\s*\{home \? null : \([\s\S]{0,200}<TrialLine\b[\s\S]{0,200}\{children\}/);
  assert.equal(readFileSync(new URL("page.tsx", app), "utf8").match(/<TrialLine\b/g)?.length, 2);
});

test("old home page links go to a page in the sitemap that has that part", () => {
  const paths = sitePaths();
  // Where each moved part is drawn, and the id it keeps.
  const drawnIn: Record<string, URL> = {
    uses: new URL("use-cases.tsx", components),
    "eat-in": new URL("eat-in.tsx", components),
    "works-with": new URL("works-with.tsx", components),
    setup: new URL("menu-setup.tsx", components),
    mcp: new URL("dan-mcp.tsx", components),
  };
  const pages: Record<string, URL> = {
    "/how-it-works/": new URL("how-it-works/page.tsx", app),
    "/features/": new URL("features/page.tsx", app),
  };
  for (const [hash, target] of Object.entries(movedHomeAnchors)) {
    const [path, targetHash] = target.split("#");
    assert.equal(targetHash, hash, target);
    assert.ok(paths.includes(path), target);
    assert.match(readFileSync(drawnIn[hash], "utf8"), new RegExp(`id="${hash}"`), hash);
    const component = drawnIn[hash].pathname.split("/").pop()!.replace(".tsx", "");
    assert.match(readFileSync(pages[path], "utf8"), new RegExp(`@/components/${component}"`), `${path} draws ${component}`);
  }
  // The parts the home page still sums up are not sent anywhere.
  for (const kept of ["how", "features", "pricing", "business", "contact", "fee", "top"]) {
    assert.equal(movedHomeAnchors[kept], undefined, kept);
  }
});

// The home page is made of what a shop has in its hands (DAN-287). Its parts kept their addresses.
const home = [
  readFileSync(new URL("page.tsx", app), "utf8"),
  readFileSync(new URL("shop-picker/shop-picker.tsx", components), "utf8"),
  ...readdirSync(new URL("home/", components))
    .filter((name) => name.endsWith(".tsx"))
    .map((name) => readFileSync(new URL(`home/${name}`, components), "utf8")),
].join("\n");

test("each part that stays on the home page is on it, once", () => {
  for (const id of ["top", "shop-type", "how", "pricing", "fee", "features", "business", "faq", "contact"]) {
    assert.equal(home.match(new RegExp(`\\bid="${id}"`, "g"))?.length, 1, id);
  }
});

test("the home page's pictures are in the repo, and it says how they are made", () => {
  const pictures = [...home.matchAll(/\/paper\/[a-z-]+\.webp/g)].map(([path]) => path);
  assert.ok(pictures.length >= 1);
  for (const path of pictures) assert.ok(existsSync(new URL(`../../public${path}`, import.meta.url)), path);
  assert.match(home, /The pictures on this page are made with AI\./);
  assert.match(home, /本頁的圖片以 AI 製作/);
  // What a shop has in its hands is drawn, not photographed food (RK, 25 Dec 2026).
  assert.doesNotMatch(home, /\/food\//);
  assert.match(home, /<ShopItem\b/);
});

test("the launch offer is never on the home page without its terms (DAN-285)", () => {
  for (const words of ["feePromoLineEn", "feePromoLineZh", "feePromoTermsEn", "feePromoTermsZh"]) assert.ok(home.includes(`copy.${words}`), words);
});

test("a page that has gone leads to one that is there, and may come back (DAN-248)", async () => {
  const moved = (await nextConfig.redirects?.()) as { source: string; destination: string; permanent: boolean }[];
  assert.deepEqual(moved.map((page) => page.source), ["/features/own-ordering-site"]);
  const paths = sitePaths();
  for (const page of moved) {
    assert.ok(paths.includes(page.destination), page.destination);
    assert.equal(paths.includes(`${page.source}/`), false, page.source);
    assert.equal(page.permanent, false, page.source);
  }
});

// The page scrolls softly. Next.js turns that off while it changes page only when <html> says so,
// and without it a link opened the next page and slid to its foot (DAN-211, text 45).
test("a link to another page opens it at its top", () => {
  const layout = readFileSync(new URL("layout.tsx", app), "utf8");
  assert.match(layout, /<html\s[^>]*data-scroll-behavior="smooth"/);
});

// "Send us your menu" said nowhere how to send it (DAN-211, text 77).
test("the pages that ask for a menu say where to send it", () => {
  const line = readFileSync(new URL("send-menu.tsx", components), "utf8");
  assert.match(line, /Email a photo or PDF of your menu to /);
  assert.match(line, /請把餐牌的相片或 PDF 電郵至 /);
  assert.match(line, /href=\{`mailto:\$\{site\.contactEmail\}`\}/);
  assert.doesNotMatch(line, /@dan\.partners/);
  for (const file of [new URL("page.tsx", app), new URL("contact/page.tsx", app), new URL("menu-setup.tsx", components)]) {
    assert.match(readFileSync(file, "utf8"), /<SendMenu\b/, file.pathname);
  }
});

// A mistyped address showed a black page with no logo, no Chinese and no link (DAN-232).
test("a wrong address shows Dan's page, with a way on", () => {
  // Without the marks that say where a Chinese title may break.
  const page = readFileSync(new URL("not-found.tsx", app), "utf8").replaceAll("\\u200b", "");
  assert.match(page, /<SiteShell\b/);
  for (const words of [
    "There is no page here.",
    "If you want to order from a shop, ask the shop for its link.",
    "這裏沒有頁面。",
    "如想向店舖點餐，請向店舖索取點餐連結。",
    "Go to the home page",
    "返回主頁",
  ]) {
    assert.ok(page.includes(words), words);
  }
  assert.match(page, /href="\/"/);
  assert.match(page, /href="\/pricing"/);
  assert.match(page, /href=\{site\.orderDemoUrl\}/);
});
