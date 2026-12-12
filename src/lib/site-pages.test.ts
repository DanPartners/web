import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { featureBySlug } from "./features.ts";
import { headerNav, homeHighlights, movedHomeAnchors, sitePaths } from "./site-pages.ts";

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

test("the sitemap lists the new pages once each, all ending in a slash", () => {
  const paths = sitePaths();
  assert.equal(new Set(paths).size, paths.length);
  for (const path of ["/", "/how-it-works/", "/pricing/", "/features/", "/features/ordering-page/", "/takeaways/", "/contact/"]) {
    assert.ok(paths.includes(path), path);
  }
  for (const path of paths) assert.match(path, /\/$/, path);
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

test("the home page shows six different features that have pages", () => {
  assert.equal(homeHighlights.length, 6);
  assert.equal(new Set(homeHighlights).size, 6);
  for (const slug of homeHighlights) assert.ok(featureBySlug(slug), slug);
});
