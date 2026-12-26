"""Builds assets/fonts/AqimNames.ttf: each of the 99 Names as one drawn glyph.

usage: python3 -I tool/prepare_names_font.py

names_art.json.gz holds the drawings as rings of points, y down: 69 Names and the
Name of Majesty traced from the Thuluth panels the app's owner supplied, and 29 the
panels lack, assembled from the same hand's letters. Glyph U+E000 + n is the Name on
line n of names.json.
"""
import gzip
import json
import pathlib
import re

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

ROOT = pathlib.Path(__file__).resolve().parent.parent
FIRST, SIZE, TALL = 0xE000, 1000, 290
MARKS = re.compile('[\u064b-\u0655\u0670]')


def main():
    art = json.load(gzip.open(ROOT / 'tool/names_art.json.gz'))
    names = json.load(gzip.open(ROOT / 'assets/data/names.json.gz'))['names']
    glyphs, cmap, widths = {'.notdef': TTGlyphPen(None).glyph()}, {}, {'.notdef': (SIZE, 0)}
    k = SIZE / TALL * 0.9
    for index, name in enumerate(names):
        rings = art[MARKS.sub('', name['name'])]
        tall = max(y for ring in rings for _, y in ring)
        pen = TTGlyphPen(None)
        for ring in rings:
            points = [(round(x * k), round(SIZE / 2 + (tall / 2 - y) * k)) for x, y in ring]
            pen.moveTo(points[0])
            for point in points[1:]:
                pen.lineTo(point)
            pen.closePath()
        glyphs[f'n{index}'] = pen.glyph()
        widths[f'n{index}'] = (round(max(x for ring in rings for x, _ in ring) * k), 0)
        cmap[FIRST + index] = f'n{index}'
    font = FontBuilder(SIZE, isTTF=True)
    font.setupGlyphOrder(list(glyphs))
    font.setupCharacterMap(cmap)
    font.setupGlyf(glyphs)
    font.setupHorizontalMetrics(widths)
    font.setupHorizontalHeader(ascent=SIZE, descent=0)
    font.setupNameTable({'familyName': 'AqimNames', 'styleName': 'Regular'})
    font.setupOS2(sTypoAscender=SIZE, sTypoDescender=0, usWinAscent=SIZE, usWinDescent=0)
    font.setupPost()
    font.font['head'].created = font.font['head'].modified = 0
    font.save(ROOT / 'assets/fonts/AqimNames.ttf')


main()
