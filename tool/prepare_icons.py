"""Builds assets/fonts/AqimIcons.ttf and lib/core/icons.g.dart.

usage: python3 -I tool/prepare_icons.py PHOSPHOR_DIR

PHOSPHOR_DIR   unpacked npm package @phosphor-icons/core 2.1.1 (MIT)

Every icon is two glyphs: a soft fill, and the line over it. What the set lacks
(the Kaaba, prayer beads, raised hands, the mushaf on its stand, the
eight-pointed star) is drawn here on the same 256 grid with the same 16 stroke.
"""
import math
import pathlib
import sys
import xml.etree.ElementTree as ElementTree

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path
from shapely.affinity import rotate, scale
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union

ROOT = pathlib.Path(__file__).resolve().parent.parent
FIRST = 0xE000

# Our name: Phosphor's, with "<>" when it turns around in right-to-left text.
ICONS = {
    'home': 'house-line', 'times': 'clock', 'quran': 'book-open-text', 'compass': 'compass-rose',
    'search': 'magnifying-glass', 'tune': 'sliders-horizontal', 'settings': 'gear-six', 'place': 'map-pin',
    'locate': 'crosshair', 'restart': 'arrow-counter-clockwise', 'sun': 'sun', 'moon': 'moon-stars',
    'bell': 'bell-ringing', 'bellOff': 'bell-slash', 'sound': 'speaker-high', 'down': 'caret-down',
    'next': 'caret-right<>', 'previous': 'caret-left<>', 'back': 'arrow-left<>', 'stop': 'stop-circle',
    'play': 'play-circle', 'folder': 'folder-open<>', 'done': 'check-circle', 'empty': 'circle',
    'minus': 'minus', 'plus': 'plus', 'close': 'x', 'check': 'check', 'copy': 'copy', 'share': 'share-network<>',
    'bookmark': 'bookmark-simple', 'invite': 'user-plus<>', 'group': 'users-three', 'me': 'user-gear<>',
    'cheer': 'hand-heart', 'meaning': 'lightbulb', 'tafsir': 'book-bookmark<>', 'occasion': 'scroll',
    'hadith': 'quotes<>', 'moment': 'chat-teardrop-text<>', 'mosque': 'mosque',
    'privacy': 'eye-slash',
}

# Phosphor puts a square behind these; the bare line reads better on a button.
BARE = {'down', 'next', 'previous', 'back', 'minus', 'plus', 'close', 'check'}


def stroke(points, width=16, closed=False):
    line = LineString([*points, points[0]] if closed else points)
    return line.buffer(width / 2, quad_segs=6)


def curve(a, b, c, d, steps=14):
    at = [i / steps for i in range(steps + 1)]
    return [
        tuple((1 - t) ** 3 * a[k] + 3 * t * (1 - t) ** 2 * b[k] + 3 * t * t * (1 - t) * c[k] + t**3 * d[k] for k in (0, 1))
        for t in at
    ]


def kaaba():
    top = [(128, 40), (216, 80), (128, 120), (40, 80)]
    left, right = [(40, 80), (128, 120), (128, 220), (40, 180)], [(128, 120), (216, 80), (216, 180), (128, 220)]
    band = [stroke([(40, 110), (128, 150)]), stroke([(128, 150), (216, 110)])]
    door = stroke([(160, 205), (160, 171), (184, 160), (184, 194)])
    line = [stroke(shape, closed=True) for shape in (top, left, right)]
    return unary_union([Polygon(left), Polygon(right)]), unary_union([*line, *band, door])


def beads():
    ring = [Point(128 + 76 * math.cos(t), 100 + 70 * math.sin(t)) for t in (math.pi / 2 + (i + 0.5) * 2 * math.pi / 11 for i in range(11))]
    fill = [p.buffer(17, quad_segs=8) for p in ring]
    line = [p.buffer(20, quad_segs=10).difference(p.buffer(8, quad_segs=8)) for p in ring]
    end = Point(128, 188).buffer(15)
    tassel = [stroke([(128, 200), (x, 240)], 13) for x in (108, 128, 148)]
    return unary_union([*fill, end]), unary_union([*line, end.buffer(3).difference(end.buffer(-8)), *tassel])


def raised_hands():
    palm = [(112, 224), (112, 168), *curve((112, 168), (112, 140), (108, 120), (102, 96)), (86, 44),
            *curve((86, 44), (82, 30), (64, 32), (66, 48)), (70, 104), *curve((70, 104), (58, 96), (44, 100), (40, 112)),
            *curve((40, 112), (34, 134), (44, 160), (60, 176)), (60, 224)]
    left = Polygon(palm).buffer(0)
    right = scale(left, -1, 1, origin=(128, 0))
    line = [shape.exterior.buffer(8, quad_segs=6) for shape in (left, right)]
    fold = [stroke(curve((70, 104), (76, 112), (80, 122), (80, 134)))]
    fold += [scale(f, -1, 1, origin=(128, 0)) for f in fold]
    return unary_union([left, right]), unary_union([*line, *fold])


def mushaf_stand():
    left = [(128, 72), *curve((128, 72), (108, 52), (76, 48), (32, 52)), (32, 140), *curve((32, 140), (76, 136), (108, 140), (128, 160))]
    page = Polygon(left)
    pages = [page, scale(page, -1, 1, origin=(128, 0))]
    legs = [stroke([(72, 164), (176, 220)]), stroke([(184, 164), (80, 220)])]
    text = [stroke([(58, 82), (98, 88)], 12), stroke([(58, 108), (98, 114)], 12)]
    text += [scale(t, -1, 1, origin=(128, 0)) for t in text]
    return unary_union(pages), unary_union([*(p.exterior.buffer(8, quad_segs=6) for p in pages), *legs, *text])


def star():
    square = Polygon([(56, 56), (200, 56), (200, 200), (56, 200)])
    both = unary_union([square, rotate(square, 45, origin=(128, 128))])
    centre = Point(128, 128).buffer(34, quad_segs=12)
    return both, unary_union([both.exterior.buffer(8, quad_segs=6), centre.exterior.buffer(8, quad_segs=8)])


DRAWN = {'qibla': kaaba, 'tasbih': beads, 'dua': raised_hands, 'mushaf': mushaf_stand, 'names': star}


def glyph(draw):
    pen = TTGlyphPen(None)
    draw(TransformPen(Cu2QuPen(pen, 0.4), (4, 0, 0, -4, 0, 896)))
    return pen.glyph()


def shape_glyph(shape):
    def draw(pen):
        for part in getattr(shape, 'geoms', [shape]):
            for ring in (part.exterior, *part.interiors):
                points = list(ring.simplify(0.15).coords)[:-1]
                pen.moveTo(points[0])
                for point in points[1:]:
                    pen.lineTo(point)
                pen.closePath()

    from shapely.geometry.polygon import orient
    parts = [orient(p) for p in getattr(shape, 'geoms', [shape])]
    shape = type('Parts', (), {'geoms': parts})
    return glyph(draw)


def main(phosphor):
    glyphs = {'.notdef': TTGlyphPen(None).glyph()}
    cmap, rows = {}, []
    for index, name in enumerate([*ICONS, *DRAWN]):
        code = FIRST + 2 * index
        turns = False
        if name in ICONS:
            source = ICONS[name].removesuffix('<>')
            turns = ICONS[name].endswith('<>')
            file = f'bold/{source}-bold' if name in BARE else f'duotone/{source}-duotone'
            tree = ElementTree.parse(phosphor / f'assets/{file}.svg').getroot()
            paths = [e for e in tree if e.tag.endswith('path')]
            assert len(paths) == len(tree), f'{source} is not made of paths'
            layers = [[p.get('d') for p in paths if p.get('opacity')], [p.get('d') for p in paths if not p.get('opacity')]]
            drawn = [glyph(lambda pen, layer=layer: [parse_path(d, pen) for d in layer]) for layer in layers]
        else:
            drawn = [shape_glyph(shape) for shape in DRAWN[name]()]
        for step, one in enumerate(drawn):
            glyphs[f'{name}{step}'] = one
            cmap[code + step] = f'{name}{step}'
        turn = ', matchTextDirection: true' if turns else ''
        data = ', '.join(f"IconData(0x{code + step:x}, fontFamily: 'AqimIcons'{turn})" for step in (0, 1))
        rows.append(f'  {name}({data}),')

    font = FontBuilder(1024, isTTF=True)
    font.setupGlyphOrder(list(glyphs))
    font.setupCharacterMap(cmap)
    font.setupGlyf(glyphs)
    table = font.font['glyf']
    font.setupHorizontalMetrics({g: (1024, getattr(table[g], 'xMin', 0)) for g in glyphs})
    font.setupHorizontalHeader(ascent=896, descent=-128)
    font.setupNameTable({'familyName': 'AqimIcons', 'styleName': 'Regular'})
    font.setupOS2(sTypoAscender=896, sTypoDescender=-128, usWinAscent=896, usWinDescent=128)
    font.setupPost()
    font.font['head'].created = font.font['head'].modified = 0
    font.save(ROOT / 'assets/fonts/AqimIcons.ttf')
    rows[-1] = rows[-1].rstrip(',') + ';'
    (ROOT / 'lib/core/icons.g.dart').write_text(
        '// Written by tool/prepare_icons.py.\n\npart of \'icons.dart\';\n\n'
        '/// Every icon in the app, by what it stands for.\nenum Sign {\n' + '\n'.join(rows)
        + '\n\n  const Sign(this.fill, this.line);\n\n  /// Its soft fill.\n  final IconData fill;\n\n  /// The line over it.\n  final IconData line;\n}\n'
    )


main(pathlib.Path(sys.argv[1]))
