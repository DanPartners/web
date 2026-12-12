import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";

/*
 * The Chinese font is cut to the characters the site's copy uses (DAN-151,
 * scripts/subset-zh-font.py). If this fails after new Chinese copy, run the
 * script again.
 */

const src = new URL("../", import.meta.url);
const css = readFileSync(new URL("app/zh-font.css", src), "utf8");

/** Characters the font itself does not have: the device's own font draws them. */
const notInFont = new Set([..."↵⇥⌃⌥⌫❯"]);

function sourceFiles(dir: URL): URL[] {
  return readdirSync(dir).flatMap((name) => {
    const url = new URL(name, dir);
    if (statSync(url).isDirectory()) return sourceFiles(new URL(`${name}/`, dir));
    return /\.(ts|tsx|css)$/.test(name) && !name.endsWith("zh-font.css") ? [url] : [];
  });
}

function faces(): { file: string; codes: Set<number> }[] {
  return [...css.matchAll(/url\("\.\/fonts\/(zh-\d+\.woff2)"\)[\s\S]*?unicode-range: ([^;]+);/g)].map(([, file, range]) => {
    const codes = new Set<number>();
    for (const part of range.split(",")) {
      const [from, to = from] = part.trim().replace(/^U\+/, "").split("-");
      for (let code = parseInt(from, 16); code <= parseInt(to, 16); code++) codes.add(code);
    }
    return { file, codes };
  });
}

test("every character in the site's copy is in the Chinese font", () => {
  const covered = new Set(faces().flatMap((face) => [...face.codes]));
  const missing = new Set<string>();
  for (const file of sourceFiles(src)) {
    for (const char of readFileSync(file, "utf8")) {
      const code = char.codePointAt(0)!;
      if (code > 0x7f && !covered.has(code) && !notInFont.has(char)) missing.add(char);
    }
  }
  assert.deepEqual([...missing].join(""), "", "run scripts/subset-zh-font.py");
});

test("the font's files exist, and English pages need only the small first one", () => {
  const all = faces();
  assert.ok(all.length >= 3);
  for (const face of all) assert.ok(existsSync(new URL(`app/fonts/${face.file}`, src)), face.file);
  const first = all[0];
  assert.equal(first.file, "zh-0.woff2");
  assert.deepEqual([...first.codes].sort(), [..."中單文"].map((char) => char.codePointAt(0)).sort());
  assert.ok(statSync(new URL("app/fonts/zh-0.woff2", src)).size < 8 * 1024);
  assert.match(css, /font-display: swap/);
});
