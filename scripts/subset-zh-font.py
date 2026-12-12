#!/usr/bin/env python3
"""Rebuild the site's Traditional Chinese font (DAN-151).

The site ships only the characters its own copy uses, cut from Noto Sans TC,
instead of next/font/google's full font. It writes a few woff2 files to
src/app/fonts/ and src/app/zh-font.css, whose @font-face rules give each file
the exact characters it holds (unicode-range), so a browser downloads a file
only when the page shows one of its characters:

- zh-0: the Chinese shown in English too (the 單 in the hero, the 中文 switch),
  so an English visitor downloads only this small file.
- zh-1: Latin letters, digits and punctuation, used by Chinese pages.
- zh-2 and on: the rest of the Chinese, split into files of similar size.

Characters the font does not have fall back to the device's own font. Run this
again after adding Chinese copy; src/lib/zh-font.test.ts fails until you do.
A rebuild keeps every character already in the files and only adds.

Needs fonttools and brotli, and the variable font from
https://github.com/google/fonts (ofl/notosanstc):

    pip install fonttools brotli
    python3 scripts/subset-zh-font.py "NotoSansTC[wght].ttf"
"""

import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "src/app/fonts"
CSS = ROOT / "src/app/zh-font.css"
FAMILY = "Dan Noto Sans TC"
# Shown in English too: the hero's dictionary word and the language switch.
ALWAYS = "單中文"
# Chinese is split into this many files after zh-0 and zh-1.
CJK_FILES = 4
# The site uses weights 400 to 700 only.
WEIGHTS = (400, 700)


def wanted() -> set[int]:
    chars = set(range(0x20, 0x7F))
    for pattern in ("src/**/*.ts", "src/**/*.tsx", "src/**/*.css"):
        for path in ROOT.glob(pattern):
            if path == CSS:
                continue
            chars.update(ord(char) for char in path.read_text(encoding="utf-8") if ord(char) > 0x7F)
    # Keep what earlier builds shipped.
    for old in FONTS.glob("zh-*.woff2"):
        chars.update(TTFont(old).getBestCmap())
    return chars


def is_cjk(code: int) -> bool:
    return code >= 0x2E80


def ranges(codes: list[int]) -> str:
    """CSS unicode-range for these code points, joining runs."""
    out, start, prev = [], None, None
    for code in sorted(codes):
        if start is None:
            start = prev = code
        elif code == prev + 1:
            prev = code
        else:
            out.append((start, prev))
            start = prev = code
    if start is not None:
        out.append((start, prev))
    return ", ".join(f"U+{a:X}" if a == b else f"U+{a:X}-{b:X}" for a, b in out)


def save(font_path: str, codes: list[int], name: str) -> list[int]:
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    font = subset.load_font(font_path, options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=codes)
    subsetter.subset(font)
    out = FONTS / f"{name}.woff2"
    subset.save_font(font, str(out), options)
    kept = sorted(TTFont(out).getBestCmap())
    print(f"{out.relative_to(ROOT)}: {len(kept)} characters, {out.stat().st_size // 1024} KB")
    return kept


def main(source: str) -> None:
    FONTS.mkdir(parents=True, exist_ok=True)
    limited = FONTS / ".limited.ttf"
    full = TTFont(source)
    instancer.instantiateVariableFont(full, {"wght": WEIGHTS}, inplace=True)
    full.save(limited)
    have = set(TTFont(limited).getBestCmap())

    chars = wanted()
    missing = sorted(code for code in chars if code not in have and code > 0x7F)
    chars = {code for code in chars if code in have}
    always = sorted(ord(char) for char in ALWAYS)
    latin = sorted(code for code in chars if not is_cjk(code))
    rest = sorted(code for code in chars if is_cjk(code) and code not in always)
    size = -(-len(rest) // CJK_FILES)
    groups = [always, latin] + [rest[i : i + size] for i in range(0, len(rest), size)]

    for old in FONTS.glob("zh-*.woff2"):
        old.unlink()
    rules = []
    for index, codes in enumerate(groups):
        kept = save(str(limited), codes, f"zh-{index}")
        rules.append(
            "@font-face {\n"
            f'  font-family: "{FAMILY}";\n'
            f'  src: url("./fonts/zh-{index}.woff2") format("woff2");\n'
            f"  font-weight: {WEIGHTS[0]} {WEIGHTS[1]};\n"
            "  font-style: normal;\n"
            "  font-display: swap;\n"
            f"  unicode-range: {ranges(kept)};\n"
            "}\n"
        )
    limited.unlink()
    header = (
        "/* Made by scripts/subset-zh-font.py (DAN-151). Do not edit by hand: run the script.\n"
        " * Noto Sans TC, SIL Open Font License (src/app/fonts/OFL.txt), cut to the\n"
        " * characters the site's copy uses. */\n\n"
    )
    CSS.write_text(header + "\n".join(rules), encoding="utf-8")
    print(f"{CSS.relative_to(ROOT)}: {len(groups)} files")
    if missing:
        print("Not in the font (the device's own font draws these):", "".join(chr(code) for code in missing))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
