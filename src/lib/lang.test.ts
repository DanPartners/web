import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { site } from "../site.ts";
import { LANG_BOOT_SCRIPT, LANG_KEY, withLang } from "./lang.ts";

/** Runs the script in <head> on a made-up device, and says what language the page is then in. */
function opensIn(languages: string[], saved: string | null | Error = null) {
  const html = { lang: "en" };
  const storage = {
    getItem: (key: string) => {
      if (saved instanceof Error) throw saved;
      return key === LANG_KEY ? saved : null;
    },
    setItem: () => assert.fail("only a choice made by hand is kept"),
  };
  new Function("document", "localStorage", "navigator", LANG_BOOT_SCRIPT)({ documentElement: html }, storage, { languages, language: languages[0] });
  return html.lang;
}

test("with no choice saved, a device set to any Chinese starts in Chinese (DAN-231)", () => {
  for (const first of ["zh-HK", "zh-TW", "zh-CN", "zh", "zh-Hans-CN", "zh-Hant-MO", "yue-Hant-HK"]) {
    assert.equal(opensIn([first, "en-GB"]), "zh-Hant", first);
  }
});

test("anything else starts in English, whatever comes after the first language (DAN-231)", () => {
  for (const languages of [["en-GB"], ["en-GB", "zh-HK"], ["fr-FR"], ["ja-JP"], []]) {
    assert.equal(opensIn(languages), "en", languages.join());
  }
});

test("a choice made by hand always wins (DAN-231)", () => {
  assert.equal(opensIn(["zh-HK"], "en"), "en");
  assert.equal(opensIn(["en-GB"], "zh-Hant"), "zh-Hant");
  assert.equal(opensIn(["zh-HK"], "nonsense"), "zh-Hant");
  // Storage that is blocked does not stop the device's language counting.
  assert.equal(opensIn(["zh-HK"], new Error("blocked")), "zh-Hant");
});

test("a link to the dashboard carries the language being read (DAN-231)", () => {
  assert.equal(withLang(site.demoUrl, "zh-Hant"), "https://online.dan.partners/shop/orders?demo=1&lang=zh");
  assert.equal(withLang(site.floorDemoUrl, "en"), "https://online.dan.partners/shop/floor?demo=elm-and-co&lang=en");
  assert.equal(withLang(site.loginUrl, "zh-Hant"), "https://online.dan.partners/?lang=zh");
  // Only the dashboard reads the mark.
  assert.equal(withLang(site.orderDemoUrl, "zh-Hant"), site.orderDemoUrl);
});

test("every link to the dashboard is one that carries the language (DAN-231)", () => {
  const src = new URL("../", import.meta.url);
  const pages = (dir: URL): URL[] =>
    readdirSync(dir).flatMap((name) => {
      const url = new URL(name, dir);
      if (statSync(url).isDirectory()) return pages(new URL(`${name}/`, dir));
      return name.endsWith(".tsx") ? [url] : [];
    });
  // A plain <a> to the dashboard, or to a link that may be one.
  const bare = /<a\s[^>]*href=\{(site\.(loginUrl|demoUrl|floorDemoUrl|cafeDemoUrl|takeawayDemoUrl)|dashboard\.href|link\.href|demo)\}/;
  for (const page of pages(src)) assert.doesNotMatch(readFileSync(page, "utf8"), bare, page.pathname);
});
