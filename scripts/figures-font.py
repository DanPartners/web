#!/usr/bin/env python3
"""Rebuild the site's even-width figures (DAN-287).

DM Sans has no tabular figures: its 1 is half as wide as its 0, so amounts under
each other do not line up, and an amount that changes jumps about. This takes
DM Sans's own ten digits, unchanged, and sets each in the middle of the same
width. It writes src/app/fonts/dan-figures.woff2 (about 3 KB). The styles use it
only where numbers are compared or change (--font-figures in globals.css).

Chinese pages do not need it: the digits of Noto Sans TC have one width.

Needs fonttools and brotli, and the variable font from
https://github.com/google/fonts (ofl/dmsans), SIL Open Font License
(src/app/fonts/OFL.txt):

    pip install fonttools brotli
    python3 scripts/figures-font.py "DMSans[opsz,wght].ttf"
"""

import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
from fontTools.varLib import instancer
from fontTools.varLib.iup import iup_delta

OUT = Path(__file__).resolve().parent.parent / "src/app/fonts/dan-figures.woff2"
FAMILY = "Dan Figures"
DIGITS = "0123456789"
# The site's numbers are 400 to 700.
WEIGHTS = (400, 700)
# One width for every digit, in em: the 0 of the boldest numbers just fits.
WIDTH = 0.65


def main(source: str) -> None:
    font = TTFont(source)
    limits: dict = {"wght": WEIGHTS}
    for axis in font["fvar"].axes:
        if axis.axisTag != "wght":
            limits[axis.axisTag] = axis.defaultValue
    font = instancer.instantiateVariableFont(font, limits)

    options = subset.Options()
    options.layout_features = []
    options.drop_tables += ["GSUB", "GPOS", "GDEF", "MVAR", "HVAR"]
    options.notdef_outline = False
    options.hinting = False
    cut = subset.Subsetter(options)
    cut.populate(text=DIGITS)
    cut.subset(font)

    glyphs, metrics, cmap = font["glyf"], font["hmtx"], font.getBestCmap()
    width = round(WIDTH * font["head"].unitsPerEm)
    for digit in DIGITS:
        name = cmap[ord(digit)]
        points, control = glyphs._getCoordinatesAndControls(name, metrics.metrics)
        ends = control.endPts
        outline = len(points) - 4
        left, right = points[outline][0], points[outline + 1][0]
        for change in font["gvar"].variations.get(name, []):
            # Write out the movements that are left to be worked out, then keep the digit's middle where it is at every weight.
            full = iup_delta(change.coordinates, points, ends)
            back = -(full[outline][0] + full[outline + 1][0]) / 2
            change.coordinates = [(round(x + back), round(y)) for x, y in full[:outline]] + [(0, 0)] * 4
        glyph = glyphs[name]
        move = round(width / 2 - (left + right) / 2)
        glyph.coordinates = GlyphCoordinates([(x + move, y) for x, y in glyph.coordinates])
        glyph.recalcBounds(glyphs)
        metrics[name] = (width, glyph.xMin)

    for record in font["name"].names:
        if record.nameID in (1, 3, 4, 6, 16):
            record.string = FAMILY.replace(" ", "") if record.nameID in (3, 6) else FAMILY
    font.flavor = "woff2"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    font.save(OUT)
    print(f"{OUT.name}: {OUT.stat().st_size} bytes, {width}/{font['head'].unitsPerEm} em")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
