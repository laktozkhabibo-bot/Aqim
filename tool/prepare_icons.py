"""Builds assets/fonts/AqimIcons.ttf and lib/core/icons.g.dart.

usage: python3 -I tool/prepare_icons.py PHOSPHOR_DIR

PHOSPHOR_DIR   unpacked npm package @phosphor-icons/core 2.1.1 (MIT)

Every icon is two glyphs: a soft fill, and the line over it. What the set lacks
(the Kaaba, the muezzin, the mushaf, prayer beads, raised hands, the
eight-pointed star, the pictures of the adhkar) is drawn here on the same 256 grid with the same 16 stroke.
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
from shapely.affinity import translate as shift
from shapely.geometry import LineString, Point, Polygon
from shapely.ops import unary_union

ROOT = pathlib.Path(__file__).resolve().parent.parent
FIRST = 0xE000

# Our name: Phosphor's, with "<>" when it turns around in right-to-left text.
ICONS = {
    'home': 'house-line', 'compass': 'compass-rose',
    'search': 'magnifying-glass', 'tune': 'sliders-horizontal', 'settings': 'gear-six', 'place': 'map-pin',
    'locate': 'crosshair', 'restart': 'arrow-counter-clockwise', 'sun': 'sun', 'moon': 'moon-stars',
    'bell': 'bell-ringing', 'bellOff': 'bell-slash', 'sound': 'speaker-high', 'down': 'caret-down',
    'next': 'caret-right<>', 'previous': 'caret-left<>', 'back': 'arrow-left<>', 'stop': 'stop-circle',
    'play': 'play-circle', 'folder': 'folder-open<>', 'done': 'check-circle', 'empty': 'circle',
    'minus': 'minus', 'plus': 'plus', 'close': 'x', 'check': 'check', 'copy': 'copy', 'share': 'share-network<>',
    'bookmark': 'bookmark-simple', 'invite': 'user-plus<>', 'group': 'users-three', 'me': 'user-gear<>',
    'cheer': 'hand-heart', 'chat': 'chats-circle<>', 'send': 'paper-plane-tilt<>', 'trash': 'trash', 'mention': 'at', 'meaning': 'lightbulb', 'tafsir': 'book-bookmark<>', 'occasion': 'scroll',
    'hadith': 'quotes<>', 'moment': 'chat-teardrop-text<>', 'mosque': 'mosque',
    'privacy': 'eye-slash', 'house': 'house', 'food': 'bowl-food', 'travel': 'airplane-tilt<>', 'distress': 'heart-break',
    'listen': 'headphones', 'pause': 'pause-circle', 'download': 'download-simple',
    'nextAyah': 'skip-forward<>', 'previousAyah': 'skip-back<>',
    'shield': 'shield-check', 'sick': 'heartbeat', 'rain': 'cloud-rain', 'virtue': 'medal',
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


def muezzin():
    cap = Polygon([(148, 32), *curve((148, 32), (182, 20), (212, 24), (242, 50)), (234, 90), (139, 68)])
    head = Point(187, 80).buffer(47, quad_segs=16).difference(Polygon([(130, 0), (256, 0), (256, 95), (139, 68), (130, 66)]))
    body = Polygon([(148, 128), (106, 216), (236, 216), (236, 170), *curve((236, 170), (236, 146), (224, 132), (206, 124))]).buffer(0)
    hand = unary_union([LineString([(163, 139), (181, 107)]).buffer(15, quad_segs=8), stroke([(180, 122), (198, 124)], 13)])
    sleeve = stroke([(181, 150), (148, 216)], 14)
    ball = Point(94, 100).buffer(24, quad_segs=12)
    grip = Polygon([(74, 86), (86, 122), (22, 142), (15, 126)]).difference(ball)
    pole = [stroke([(48, 142), (48, 236)], 18)]
    edge = [shape.exterior.buffer(7, quad_segs=6) for shape in (cap, body, ball, grip)]
    face = head.difference(cap).exterior.buffer(7, quad_segs=6)
    line = unary_union([*edge, face, sleeve]).difference(hand.buffer(8, quad_segs=8))
    line = unary_union([line, hand, *pole])
    return unary_union([cap, body, ball, grip]).difference(hand.buffer(8, quad_segs=8)), line


def mushaf():
    cover = Polygon([(34, 24), (222, 24), (222, 198), (34, 198)]).buffer(-10).buffer(10, quad_segs=6)
    cover = scale(cover, 1, 1.05, origin=(128, 198))
    quarter = [(128, 40), *curve((128, 40), (136, 56), (146, 50), (154, 64)), *curve((154, 64), (170, 62), (176, 72), (176, 84)), (176, 108)]
    shamsa = Polygon([*quarter, *[(x, 216 - y) for x, y in quarter[::-1]], *[(256 - x, 216 - y) for x, y in quarter], *[(256 - x, y) for x, y in quarter[::-1]]]).buffer(0)
    shamsa = scale(shamsa, 1.06, 1.06, origin=(128, 108))
    shamsa = Polygon([(x + 12, y) for x, y in shamsa.exterior.coords])
    disc = Point(140, 108).buffer(23, quad_segs=14)
    pages = [stroke([(54, 198), *curve((54, 198), (28, 198), (28, 238), (54, 238)), (216, 238)]), stroke([(66, 218), (214, 218)], 13), stroke([(214, 200), (214, 218)], 13)]
    ribbon = Polygon([(74, 218), (106, 218), (106, 254), (90, 246), (74, 254)])
    line = [cover.exterior.buffer(8, quad_segs=6), shamsa.exterior.buffer(6, quad_segs=6), disc.exterior.buffer(6, quad_segs=6), stroke([(62, 28), (62, 192)], 13), stroke([(34, 190), (34, 218)])]
    return cover.difference(disc), unary_union([*line, *pages, ribbon])


def star():
    square = Polygon([(56, 56), (200, 56), (200, 200), (56, 200)])
    both = unary_union([square, rotate(square, 45, origin=(128, 128))])
    centre = Point(128, 128).buffer(34, quad_segs=12)
    return both, unary_union([both.exterior.buffer(8, quad_segs=6), centre.exterior.buffer(8, quad_segs=8)])


def edge(shape, width=14):
    """The line around a shape, holes too."""
    return shape.boundary.buffer(width / 2, quad_segs=6)


def rounded(x0, y0, x1, y1, r=8):
    return Polygon([(x0, y0), (x1, y0), (x1, y1), (x0, y1)]).buffer(-r).buffer(r, quad_segs=6)


def path(start, *parts):
    """A closed shape from points and (control, control, end) curves."""
    points = [start]
    for part in parts:
        points += curve(points[-1], *part)[1:] if isinstance(part[0], tuple) else [part]
    return Polygon(points).buffer(0)


def tap():
    pipe = unary_union([rounded(150, 44, 200, 96), rounded(196, 50, 240, 90, 4),
                        path((156, 54), (134, 54), ((110, 54), (98, 70), (98, 92)), (98, 104), (128, 104), ((128, 90), (134, 86), (142, 86)), (156, 86))])
    neck = [stroke([(175, 44), (175, 22)]), stroke([(150, 20), (200, 20)])]
    spout = stroke([(92, 108), (134, 108)], 18)
    water = path((101, 124), (125, 124), (133, 164), (93, 164))
    hand = path((26, 194), ((46, 172), (66, 160), (88, 164)), ((104, 167), (118, 174), (138, 174)), (146, 172), ((166, 164), (182, 152), (198, 146)),
                ((216, 140), (228, 156), (214, 168)), ((194, 186), (176, 208), (150, 222)), ((132, 230), (100, 226), (80, 226)), (62, 240))
    thumb = stroke(curve((92, 194), (112, 200), (132, 200), (146, 184)), 13)
    cuff = stroke([(16, 194), (56, 246)], 18)
    drops = [stroke([(104, 128), (102, 150)], 9), stroke([(122, 128), (124, 156)], 9)]
    return unary_union([pipe, water, hand]), unary_union([edge(pipe), *neck, spout, *drops, edge(hand), thumb, cuff])


def palms():
    palm = path((60, 202), (60, 182), ((34, 166), (18, 138), (24, 106)), ((26, 88), (32, 76), (40, 62)), (58, 32),
                ((66, 18), (82, 22), (82, 36)), ((92, 24), (108, 32), (104, 46)), ((116, 44), (124, 56), (116, 72)), (108, 92),
                ((120, 88), (128, 98), (120, 114)), ((112, 134), (116, 156), (104, 172)), (102, 182), (102, 202))
    fingers = [stroke([(82, 36), (66, 74)], 11), stroke([(104, 46), (88, 80)], 11), stroke(curve((108, 92), (100, 110), (92, 122), (74, 122)), 11)]
    cuff = rounded(48, 204, 112, 234, 8)
    line = unary_union([edge(palm), *fingers, edge(cuff)])
    fill = unary_union([palm, cuff])
    return unary_union([fill, scale(fill, -1, 1, origin=(128, 0))]), unary_union([line, scale(line, -1, 1, origin=(128, 0))])


def sitting():
    arch = path((48, 218), (48, 100), ((48, 62), (96, 58), (128, 14)), ((160, 58), (208, 62), (208, 100)), (208, 218))
    head = Point(122, 84).buffer(19, quad_segs=10)
    cap = path((102, 76), (102, 62), ((106, 52), (138, 52), (142, 62)), (142, 76))
    body = path((112, 110), ((92, 116), (92, 150), (98, 170)), ((94, 186), (98, 206), (104, 212)), (166, 212), ((186, 208), (184, 180), (164, 178)), (146, 172), (138, 122), ((134, 110), (122, 108), (112, 110)))
    arm = stroke([(124, 132), (140, 164), (182, 172)], 13)
    foot = stroke([(80, 210), (100, 210)], 15)
    ground = stroke([(20, 234), (236, 234)])
    man = unary_union([head, cap, body]).buffer(9, quad_segs=6)
    line = unary_union([edge(arch, 13).difference(man), head.difference(cap), cap, body.difference(arm.buffer(6)), arm.intersection(arm), foot, ground])
    return arch.difference(man), line


def rays(count, inner, outer, sharp=0.5):
    """A sun whose rays are joined by hollows, as in the picture."""
    points = []
    for i in range(count):
        a = -math.pi / 2 + i * 2 * math.pi / count
        b, m = a + 2 * math.pi / count, a + math.pi / count
        at = lambda r, g: (128 + r * math.cos(g), 128 + r * math.sin(g))
        points += curve(at(outer, a), at(inner * 1.02, a + sharp * math.pi / count), at(inner * 0.94, m), at(inner, m), 6)[:-1]
        points += curve(at(inner, m), at(inner * 0.94, m), at(inner * 1.02, b - sharp * math.pi / count), at(outer, b), 6)[:-1]
    return Polygon(points).buffer(0).buffer(-3).buffer(5, quad_segs=6)


def sunny():
    sun = rays(11, 88, 116)
    disc = Point(128, 128).buffer(60, quad_segs=20)
    return sun, unary_union([edge(sun), edge(disc)])


def sun_clock():
    sun = rays(10, 92, 118)
    disc = Point(128, 128).buffer(68, quad_segs=20)
    ticks = [rotate(stroke([(128, 74), (128, 84)], 11), a, origin=(128, 128)) for a in range(0, 360, 90)]
    hands = [stroke([(128, 128), (128, 98)], 13), stroke([(128, 128), (150, 142)], 13)]
    return sun.difference(disc), unary_union([edge(sun), edge(disc, 12), *ticks, *hands, Point(128, 128).buffer(10)])


def full_moon():
    moon = Point(128, 128).buffer(106, quad_segs=24)
    holes = [Point(x, y).buffer(r, quad_segs=12) for x, y, r in ((126, 70, 22), (196, 134, 16), (150, 192, 19), (78, 152, 24))]
    dots = [Point(x, y).buffer(8) for x, y in ((130, 130), (186, 88), (68, 98), (112, 206))]
    return moon.difference(unary_union(holes)), unary_union([edge(moon, 16), *[edge(h, 12) for h in holes], *dots])


def sleeping():
    moon = Point(112, 138).buffer(94, quad_segs=24).difference(Point(152, 96).buffer(82, quad_segs=24))
    moon = moon.buffer(-4).buffer(4, quad_segs=5)
    cover = path((92, 168), ((116, 158), (152, 146), (204, 148)), ((214, 152), (216, 168), (212, 200)), ((206, 218), (190, 220), (182, 206)),
                 ((180, 236), (156, 240), (146, 222)), ((144, 250), (112, 252), (104, 236)), ((94, 214), (92, 190), (92, 168)))
    folds = [stroke([(146, 182), (146, 214)], 11), stroke([(182, 172), (182, 200)], 11)]

    def z(x, y, s):
        return stroke([(x, y), (x + s, y), (x, y + s * 1.15), (x + s, y + s * 1.15)], 13)
    line = unary_union([edge(moon).difference(cover), edge(cover), *folds, z(122, 78, 24), z(172, 92, 24), z(158, 26, 30)])
    return unary_union([moon.difference(cover)]), line


def hand_beads():
    hand = path((250, 62), ((214, 52), (190, 44), (164, 46)), ((132, 48), (104, 62), (74, 74)), ((54, 82), (60, 104), (82, 100)), (122, 90),
                ((104, 106), (84, 118), (76, 128)), ((66, 142), (84, 154), (98, 142)), ((124, 124), (150, 124), (176, 122)), ((206, 120), (226, 116), (250, 118)))
    fold = stroke(curve((122, 90), (134, 86), (146, 84), (158, 86)), 12)
    string = [(130 + 52 * math.sin(a), 148 + 62 * math.cos(a)) for a in (math.radians(d) for d in range(-118, 119, 29))]
    ring = [Point(x - 26, y).buffer(12.5, quad_segs=8) for x, y in string]
    ring = [b for b in ring if not b.intersects(hand.buffer(2))]
    low = Point(104, 210)
    ring = [b for b in ring if b.distance(low) > 4] + [low.buffer(14)]
    tassel = [stroke([(104, 220), (x, 246)], 11) for x in (92, 104, 116)]
    cuff = stroke([(238, 48), (238, 132)], 16)
    return unary_union([hand, *ring]), unary_union([edge(hand), fold, *ring, *tassel, cuff])


def rug():
    sheet = rounded(62, 84, 222, 224, 4)
    roll = rounded(20, 30, 74, 224, 26)
    core = Point(47, 197).buffer(11)
    diamond = Polygon([(146, 114), (188, 154), (146, 194), (104, 154)])
    fringe = [stroke([(228, y), (244, y)], 9) for y in range(92, 220, 21)]
    line = unary_union([edge(sheet).difference(roll), edge(roll), core, edge(diamond, 13), Point(146, 154).buffer(12), *fringe])
    return unary_union([sheet, roll]).difference(diamond), line


def rehal():
    arch = path((70, 178), (70, 84), ((92, 84), (90, 66), (84, 58)), ((82, 34), (112, 30), (128, 12)), ((144, 30), (174, 34), (172, 58)), ((166, 66), (164, 84), (186, 84)), (186, 178))
    left = path((128, 174), ((104, 146), (74, 134), (46, 128)), (24, 160), ((62, 168), (98, 184), (128, 206)))
    book = unary_union([left, scale(left, -1, 1, origin=(128, 0))])
    fold = stroke([(128, 174), (128, 204)], 12)
    legs = [stroke([(92, 200), (56, 236)], 15), stroke([(164, 200), (200, 236)], 15)]
    legs += [stroke([(20, 176), (128, 226), (236, 176)], 14)]
    clear = book.buffer(8)
    star4 = [Point(128, 72).buffer(9), Point(128, 104).buffer(7)]
    return unary_union([arch.difference(clear), book]), unary_union([edge(arch, 13).difference(clear.union(Polygon([(24, 160), (128, 206), (232, 160), (232, 256), (24, 256)]))), edge(book), fold, *legs, *star4])


def tulips():
    def flower(x, y, tilt, s=1.0):
        cup = path((-28, -14), ((-26, 14), (-16, 28), (0, 28)), ((16, 28), (26, 14), (28, -14)), ((14, -16), (6, -10), (0, 0)), ((-6, -10), (-14, -16), (-28, -14)))
        bud = path((-14, -14), ((-14, -28), (-6, -38), (0, -42)), ((6, -38), (14, -28), (14, -14)), (0, 0))
        def put(g):
            return shift(rotate(scale(g, s, s, origin=(0, 0)), tilt, origin=(0, 0)), x, y)
        return put(cup), unary_union([put(edge(cup, 12)), put(edge(bud, 12))])

    flowers = [flower(112, 58, -14), flower(202, 98, 16), flower(46, 138, -16, 0.92)]
    stems = [stroke(curve((118, 86), (136, 130), (132, 180), (134, 232)), 13), stroke(curve((194, 126), (184, 160), (178, 200), (178, 232)), 13), stroke(curve((54, 164), (64, 190), (66, 210), (66, 232)), 13)]
    leaves = [path((100, 232), ((104, 196), (96, 166), (88, 148)), ((118, 168), (126, 200), (124, 232))),
              path((146, 232), ((144, 200), (152, 176), (170, 160)), ((160, 186), (162, 210), (166, 232))),
              path((196, 232), ((196, 200), (210, 176), (234, 160)), ((222, 186), (222, 210), (220, 232)))]
    ground = stroke([(28, 236), (228, 236)])
    return unary_union([*[f for f, _ in flowers], *leaves]), unary_union([*[l for _, l in flowers], *stems, *[edge(l, 11) for l in leaves], ground])


def pilgrim():
    face = path((82, 66), ((82, 6), (174, 6), (174, 66)), (174, 80), ((174, 144), (82, 144), (82, 80)))
    beard = path((82, 76), ((90, 76), (92, 84), (96, 92)), ((104, 112), (152, 112), (160, 92)), ((164, 84), (166, 76), (174, 76)), ((178, 148), (78, 148), (82, 76)))
    ears = [stroke([(74, 66), (74, 80)], 13), stroke([(182, 66), (182, 80)], 13)]
    body = path((28, 236), (28, 196), ((28, 168), (44, 156), (66, 156)), (190, 156), ((212, 156), (228, 168), (228, 196)), (228, 236))
    cloth = path((62, 236), (62, 206), ((104, 206), (142, 194), (148, 156)), (190, 156), ((212, 156), (228, 168), (228, 196)), (228, 236))
    folds = [stroke(curve((178, 172), (178, 188), (170, 196), (156, 200)), 11), stroke([(200, 180), (200, 212)], 11)]
    return unary_union([cloth, face.difference(beard)]), unary_union([edge(face), beard, *ears, edge(body), edge(cloth, 12), *folds])


DRAWN = {
    'times': muezzin, 'quran': mushaf, 'qibla': kaaba, 'tasbih': beads, 'dua': palms, 'names': star,
    'tap': tap, 'sitting': sitting, 'sunny': sunny, 'sunClock': sun_clock, 'fullMoon': full_moon, 'sleep': sleeping,
    'handBeads': hand_beads, 'rug': rug, 'rehal': rehal, 'tulips': tulips, 'pilgrim': pilgrim,
}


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
