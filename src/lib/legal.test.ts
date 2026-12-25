import assert from "node:assert/strict";
import { test } from "node:test";
import { LANG_KEY } from "./lang.ts";
import { cutAtLinks, legalWords, type LegalPart } from "./legal.ts";
import { privacyParts } from "./privacy-notice.ts";
import { sitePaths } from "./site-pages.ts";
import { UNCOUNTED_KEY } from "./visits.ts";
import { termsParts } from "./website-terms.ts";

const pages: Record<string, readonly LegalPart[]> = { "/privacy/": privacyParts, "/terms/": termsParts };

/** Everything one part says, in one language. */
const say = (parts: readonly LegalPart[], id: string, lang: "en" | "zh" = "en") => {
  const part = parts.find((each) => each.id === id);
  assert.ok(part, id);
  return legalWords([part]).map((words) => words[lang]).join("\n");
};

test("links are cut out of the words, and plain words stay whole", () => {
  assert.deepEqual(cutAtLinks("Write to [us](mailto:a@b.c), or [read](/terms)."), [
    "Write to ",
    { words: "us", href: "mailto:a@b.c" },
    ", or ",
    { words: "read", href: "/terms" },
    ".",
  ]);
  assert.deepEqual(cutAtLinks("No link."), ["No link."]);
  assert.deepEqual(cutAtLinks("[All](#order)"), [{ words: "All", href: "#order" }]);
});

test("every line is in both languages, and nothing of the draft is left (DAN-285)", () => {
  for (const [page, parts] of Object.entries(pages)) {
    assert.equal(new Set(parts.map((part) => part.id)).size, parts.length, page);
    for (const { en, zh } of legalWords(parts)) {
      assert.ok(en.trim() && zh.trim(), `${page} ${en}${zh}`);
      assert.match(zh, /\p{Script=Han}/u, `${page} ${en}`);
      // The same links, in the same order, in both.
      const links = (text: string) => cutAtLinks(text).flatMap((piece) => (typeof piece === "string" ? [] : [piece.href]));
      assert.deepEqual(links(zh).sort(), links(en).sort(), `${page} ${en}`);
      for (const text of [en, zh]) {
        // A square bracket outside a link is an open point of the draft.
        const plain = cutAtLinks(text).filter((piece) => typeof piece === "string").join("");
        assert.doesNotMatch(plain, /[[\]]|Build first|Solicitor|DRAFT|—/, `${page} ${text}`);
      }
    }
  }
});

test("every link on the two pages leads to a part or a page that is there", () => {
  const paths = sitePaths();
  for (const [page, parts] of Object.entries(pages)) {
    for (const { en } of legalWords(parts)) {
      for (const piece of cutAtLinks(en)) {
        if (typeof piece === "string") continue;
        if (/^(mailto:hello@dan\.partners|https:\/\/)/.test(piece.href)) continue;
        const [path, part] = piece.href.split("#");
        const target = path ? `${path}/` : page;
        assert.ok(paths.includes(target), piece.href);
        if (part) assert.ok(pages[target].some((each) => each.id === part), piece.href);
      }
    }
  }
});

test("the parts that other sites link to keep their names", () => {
  // The dashboard, the checkout, the booking form and the demo shops link to these.
  for (const id of ["order", "demo", "join", "owner", "write"]) assert.ok(privacyParts.some((part) => part.id === id), id);
});

test("the privacy notice says what the law asks for", () => {
  assert.match(say(privacyParts, "who"), /Slashie Ltd.*17276315.*66 Paul Street/);
  // The right to object stands apart from the other rights, near the top.
  assert.ok(privacyParts.findIndex((part) => part.id === "object") < 3);
  assert.match(say(privacyParts, "object"), /object at any time/);
  assert.match(say(privacyParts, "rights"), /corrected or removed.*within one month/);
  assert.match(say(privacyParts, "unhappy"), /within 30 days.*Information Commission/);
  for (const id of ["demo", "join", "owner", "write", "website", "device"]) {
    assert.match(say(privacyParts, id), /[Oo]ur reasons? in law/, id);
    assert.match(say(privacyParts, id, "zh"), /法律依據/, id);
  }
  // Square is on its test system: name it here when a shop can connect it (DAN-251).
  for (const { en } of legalWords(privacyParts)) assert.doesNotMatch(en, /Square/);
});

test("the website terms name what the site keeps in the browser", () => {
  for (const lang of ["en", "zh"] as const) {
    const cookies = say(termsParts, "cookies", lang);
    assert.ok(cookies.includes(LANG_KEY) && cookies.includes(UNCOUNTED_KEY), lang);
  }
  assert.match(say(termsParts, "for"), /opens by invitation\. No shop uses it yet/);
  assert.match(say(termsParts, "responsibility"), /death or injury caused by our negligence, for fraud/);
});
