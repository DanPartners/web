import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

/*
 * One name for each thing, in both languages (DAN-287). The English list is
 * ux-writing.json, which the writing check reads too. The README's "Words" says
 * why each name was chosen.
 */
const root = new URL("../", import.meta.url);
const { terms } = JSON.parse(readFileSync(new URL("../ux-writing.json", root), "utf8")) as { terms: Record<string, string[]> };

/** Legal text is the lawyer's own, and the kit has no copy of the site's. */
const leaveOut = /\.test\.tsx?$|^stageshow\/|^lib\/(privacy-notice|website-terms)\.ts$/;

type Line = { file: string; text: string };
const copy = (language: "en" | "zh"): Line[] => {
  const cap = language === "en" ? "En" : "Zh";
  const strings = new RegExp(`(?:\\b${language}|[a-z]${cap})\\s*[=:]\\s*\\{?\\s*(["\`])((?:\\\\.|(?!\\1)[^])*?)\\1`, "g");
  const lines: Line[] = [];
  for (const file of readdirSync(root, { recursive: true }) as string[]) {
    if (!/\.tsx?$/.test(file) || leaveOut.test(file.replaceAll("\\", "/"))) continue;
    const code = readFileSync(new URL(file, root), "utf8");
    // What is worked out in code is not copy.
    for (const [, , text] of code.matchAll(strings)) lines.push({ file, text: text.replace(/\$\{[^}]*\}/g, "") });
  }
  return lines;
};

const english = copy("en");
const chinese = copy("zh");
const none = (lines: Line[], banned: RegExp, instead: string) => {
  const found = lines.filter(({ text }) => banned.test(text)).map(({ file, text }) => `${file}: ${text}`);
  assert.deepEqual(found, [], `say ${instead}`);
};

test("the copy is found", () => {
  assert.ok(english.length > 400 && chinese.length > 400, `${english.length} English, ${chinese.length} Chinese in ${fileURLToPath(root)}`);
});

test("English has one name for each thing", () => {
  for (const [word, others] of Object.entries(terms)) {
    none(english, new RegExp(`\\b(?:${others.join("|")})s?\\b`, "i"), word);
  }
});

test("Chinese has one name for each thing", () => {
  // Characters that are never shown are written as code points, so that the site's font need not carry them.
  const names: [RegExp, string][] = [
    [/店\u92ea|\u8217/, "店舖"],
    [/信用卡/, "銀行卡"],
    [/賬戶/, "帳戶"],
    [/QR ?碼|QR ?Code/i, "二維碼"],
    [/登錄/, "登入"],
    [/\u88e1/, "裏"],
    [/(?<!專屬)點餐網站/, "點餐網頁"],
  ];
  for (const [banned, instead] of names) none(chinese, banned, instead);
});

test("the tone is polite and plain", () => {
  none(english, /—/, "it in two sentences");
  none(chinese, /—/, "it in two sentences");
  none(english, /!/, "it without an exclamation mark");
  none(english, /\b(?:seamless|effortless|supercharge|unlock|empower|game.chang|revolutioni[sz]e|cutting.edge|one.stop|hassle.free)/i, "what it does");
  none(english, /\b(?:free trial|skip the queue|more orders|no queues?)\b/i, "only what Dan can show");
  // 書面語, never spoken Cantonese.
  none(chinese, /[唔喺嘅咗啲冇佢嚟咁]/, "it in written Chinese");
});

// In an attribute, zh="…" shows an escape as it is typed. It has to be zh={"…"}.
test("no escape is shown as text", () => {
  for (const file of readdirSync(root, { recursive: true }) as string[]) {
    if (!file.endsWith(".tsx")) continue;
    assert.doesNotMatch(readFileSync(new URL(file, root), "utf8"), /\b(?:en|zh|alt|title)="[^"]*\\u/, file);
  }
});
