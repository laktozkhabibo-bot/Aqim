"""Draws the site's heading letters the way the app's own word is drawn.

The word in the logo gives every measure: a stroke of 114 on a line 0 to 114, bowls
304 high, an alif of 502, round dots of 52, soft outer corners and nearly square
counters. usage: python3 tool/aqim_font.py OUT.woff2
"""
import sys

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.affinity import rotate, scale, translate
from shapely.geometry import LineString, Point, Polygon, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

W, B, X, TOP, LOW, OUT = 114, 57, 247, 502, -106, 60  # stroke, the line, bowl top, alif top, bowl bottom, how far a joint reaches
G, D = {}, {}
import math


def line(*pts, w=W):
    """A stroke through the points; a third number rounds the turn there."""
    out = []
    for i, p in enumerate(pts):
        r = p[2] if len(p) > 2 else 0
        if not r or i in (0, len(pts) - 1):
            out.append(p[:2])
            continue
        a, b = pts[i - 1], pts[i + 1]
        u = [(a[0] - p[0]), (a[1] - p[1])]
        v = [(b[0] - p[0]), (b[1] - p[1])]
        lu, lv = math.hypot(*u), math.hypot(*v)
        r = min(r, lu * .9, lv * .9)
        s, e = [p[k] + u[k] / lu * r for k in (0, 1)], [p[k] + v[k] / lv * r for k in (0, 1)]
        for j in range(13):
            t = j / 12
            out.append(tuple((1 - t) ** 2 * s[k] + 2 * t * (1 - t) * p[k] + t * t * e[k] for k in (0, 1)))
    return LineString(out).buffer(w / 2, cap_style='flat', join_style='mitre', mitre_limit=1.6)


def ring(l, r, lo=B, hi=X, w=W, lean=0, soft=60):
    """A closed bowl, its lower corners rounder than the upper ones, as in the logo."""
    outer = Polygon([(l - w / 2, lo - w / 2), (r + w / 2, lo - w / 2), (r + w / 2, hi + w / 2), (l - w / 2 + lean, hi + w / 2)])
    return outer.difference(Polygon([(l + w / 2, lo + w / 2), (r - w / 2, lo + w / 2), (r - w / 2, hi - w / 2), (l + w / 2 + lean * .7, hi - w / 2)]))


def dots(n, x, y, r=50):
    if n == 1:
        return Point(x, y).buffer(r, 24)
    if n == 2:
        return unary_union([Point(x - 55, y).buffer(r, 24), Point(x + 55, y).buffer(r, 24)])
    up = 88 if y > 0 else -88
    return unary_union([dots(2, x, y, r), Point(x, y + up).buffer(r, 24)])


def hamza(x, y, k=1.0):
    h = unary_union([box(-84, 0, 86, 61), Polygon([(-55, 61), (-48, 157), (74, 157), (74, 96), (0, 96), (-4, 61)])])
    return translate(scale(soften(h, 17, 5), k, k, origin=(0, 0)), x, y)


def soften(s, r=36, c=9):
    s = s.buffer(-r, join_style='mitre', mitre_limit=4).buffer(r, 16)
    return s.buffer(c, join_style='mitre', mitre_limit=4).buffer(-c, 12)


def put(name, adv, parts, extra=(), left=False, right=False, r=36):
    """Rounds the letter but not where it joins its neighbours."""
    s = soften(unary_union(parts), r)
    s = s.intersection(box(-7 if left else -300, -600, adv + 7 if right else 3000, 1200))
    G[name], D[name] = unary_union([s, *extra]), adv


def forms(name, make):
    for form, (l, r) in {'isol': (0, 0), 'fina': (0, 1), 'medi': (1, 1), 'init': (1, 0)}.items():
        got = make(form, l, r)
        if got:
            put(f'{name}.{form}', *got, left=l, right=r)


UP, DOWN = 402, -80
def tooth(n, y, hz=0):
    def make(form, l, r):
        mark = lambda x, down=DOWN: [dots(n, x, y if y > 0 else down)] if n else [hamza(x, 340, .82)] if hz else []
        if form == 'init': return 187, [line((-OUT, B), (100, B, 40), (100, 304))], mark(92)
        if form == 'medi': return 176, [line((-OUT, B), (176 + OUT, B)), line((88, B), (88, 304))], mark(88)
        a = 500 if form == 'isol' else 440
        end = [(a - 87, B, 70), (a - 87, 270)] if form == 'isol' else [(a + OUT, B)]
        return a, [line((87, 270), (87, B, 70), *end)], mark(a / 2)
    return make


forms('beh', tooth(1, -1)); forms('teh', tooth(2, UP - 6)); forms('theh', tooth(3, UP - 10))


def noon(form, l, r):
    if form in ('init', 'medi'): return tooth(1, UP)(form, l, r)
    a = 366 if form == 'isol' else 372
    R = a - 87 if form == 'isol' else 270
    return a, [line((87, 130), (87, LOW, 75), (R, LOW, 75), (R, 304))] + ([line((R, B), (a + OUT, B))] if r else []), [dots(1, 146, 268)]


forms('noon', noon)


def yeh(n, hz=0):
    def make(form, l, r):
        if form in ('init', 'medi'): return tooth(n, -1, hz)(form, l, r)
        if form == 'isol':
            a, s = 432, [line((345, X), (214, X, 40), (214, 78, 30), (345, 78, 50), (345, LOW, 60), (87, LOW, 60), (87, 96))]
            return a, s, ([dots(n, 216, LOW - 132)] if n else []) + ([hamza(270, 340, .82)] if hz else [])
        return 420, [line((420 + OUT, B), (318, B, 45), (318, LOW, 60), (87, LOW, 60), (87, 110))], ([dots(n, 204, LOW - 132)] if n else []) + ([hamza(300, 170, .82)] if hz else [])
    return make


forms('yeh', yeh(2)); forms('alefmaksura', yeh(0)); forms('yehhamza', yeh(0, 1))


def hah(n, where):
    def make(form, l, r):
        mark = lambda x, y: [dots(1, x, y)] if n else []
        if l:
            a = 356 if not r else 372
            s = [line((62, X), (196, X, 40), (290, B + 8)), line((-OUT, B), (296, B))] + ([line((250, B), (a + OUT, B))] if r else [])
            return a, s, mark(170, UP) if where > 0 else mark(150, DOWN)
        a = 400
        s = [line((62, X), (286, X), (104, 74, 40), (104, LOW - 8, 80), (352, LOW - 8))]
        if r: s.append(line((190, B + 10), (a + OUT, B + 10 - 10)))
        return a, s, mark(190, UP) if where > 0 else mark(262, 0 if form == 'isol' else -6)
    return make


def jeem(form, l, r):
    got = hah(1, -1)(form, l, r)
    if not l: got = (got[0], got[1], [dots(1, 262, LOW - 140)])
    return got


forms('hah', hah(0, 0)); forms('khah', hah(1, 1)); forms('jeem', jeem)


def dal(n):
    def make(form, l, r):
        if l: return
        a = 330 if form == 'isol' else 344
        return a, [line((88, X), (196, X, 60), (242, B, 0), (34, B))] + ([line((200, B), (a + OUT, B))] if r else []), [dots(1, 160, UP)] if n else []
    return make


forms('dal', dal(0)); forms('thal', dal(1))


def reh(n):
    def make(form, l, r):
        if l: return
        a = 236 if form == 'isol' else 240
        return a, [line((148, 270 if not r else 262), (148, -12, 110), (8, -84))] + ([line((148, B), (a + OUT, B))] if r else []), [dots(1, 142, UP - 16)] if n else []
    return make


forms('reh', reh(0)); forms('zain', reh(1))


def waw(hz=0):
    def make(form, l, r):
        if l: return
        a = 366 if form == 'isol' else 372
        return a, [ring(94, 276), line((276, 120), (276, -12, 110), (130, -88))] + ([line((276, B), (a + OUT, B))] if r else []), [hamza(185, 340, .82)] if hz else []
    return make


forms('waw', waw()); forms('wawhamza', waw(1))


def feh(n, deep):
    def make(form, l, r):
        if form == 'init': return 384, [ring(116, 297, lean=-4), line((-OUT, B), (200, B))], [dots(n, 206, UP)]
        if form == 'medi': return 404, [ring(112, 293), line((-OUT, B), (404 + OUT, B))], [dots(n, 202, UP)]
        if deep:
            a = 520 if form == 'isol' else 526
            s = [ring(250, 432), line((432, 120), (432, LOW - 8, 80), (87, LOW - 8, 80), (87, 116))]
        else:
            a = 610 if form == 'isol' else 616
            s = [ring(340, 522), line((87, 262), (87, B, 70), (420, B))]
        return a, s + ([line((a - 90, B), (a + OUT, B))] if r else []), [dots(n, a - 180, UP)]
    return make


forms('feh', feh(1, 0)); forms('qaf', feh(2, 1))


def meem(form, l, r):
    if form == 'init': return 372, [ring(106, 286), line((-OUT, B), (200, B))]
    if form == 'medi': return 392, [ring(106, 286), line((-OUT, B), (392 + OUT, B))]
    a = 420 if form == 'isol' else 440
    return a, [ring(148, 332), line((148, 120), (148, -12, 110), (8, -84))] + ([line((300, B), (a + OUT, B))] if r else [])


forms('meem', meem)
N, STEP = 92, 142


def seen(n):
    def make(form, l, r):
        teeth = lambda x0: [line((x0 + STEP * i, B), (x0 + STEP * i, 304), w=N) for i in range(3)]
        if l:
            a = 84 + STEP * 2 + (84 if r else 78)
            s = teeth(84)
            s = s + [line((-OUT, B), (a + OUT, B))] if r else s[:2] + [line((-OUT, B), (84 + STEP * 2 - 11, B, 40), (84 + STEP * 2 - 11, 304))]
            return a, s, [dots(3, 84 + STEP, UP - 6)] if n else []
        x0 = 300
        a = x0 + STEP * 2 + 84
        s = teeth(x0) + [line((87, 130), (87, LOW, 75), (x0 - 11, LOW, 75), (x0 - 11, 304))]
        s += [line((x0 - 11, B), (a + OUT, B))] if r else [line((x0 - 11, B), (x0 + STEP * 2 - 11, B, 40), (x0 + STEP * 2 - 11, 304))]
        return a, s, [dots(3, x0 + STEP, UP - 6)] if n else []
    return make


forms('seen', seen(0)); forms('sheen', seen(1))


def loop(l, r):
    return ring(l, r, lean=74)


def sad(n):
    def make(form, l, r):
        if l:
            a = 546 if r else 526
            return a, [loop(214, 440), line((-OUT, B), (240, B)), line((92, B), (92, 280))] + ([line((400, B), (a + OUT, B))] if r else []), [dots(1, 350, UP)] if n else []
        a = 716 if form == 'isol' else 730
        s = [loop(400, 626), line((87, 130), (87, LOW, 75), (280, LOW, 75), (280, 280)), line((280, B), (430, B))]
        return a, s + ([line((590, B), (a + OUT, B))] if r else []), [dots(1, 536, UP)] if n else []
    return make


forms('sad', sad(0)); forms('dad', sad(1))


def tah(n):
    def make(form, l, r):
        a = 420 + (24 if r else 0)
        s = [loop(104, 330), line((160, X), (160, TOP))] + ([line((-OUT, B), (150, B))] if l else []) + ([line((290, B), (a + OUT, B))] if r else [])
        return a, s, [dots(1, 312, UP)] if n else []
    return make


forms('tah', tah(0)); forms('zah', tah(1))


def ain(n):
    def make(form, l, r):
        mark = lambda x: [dots(1, x, UP)] if n else []
        cup = soften(Polygon([(22, 326), (402, 326), (300, 40), (124, 40)]), 34).difference(soften(Polygon([(136, 232), (288, 232), (247, 114), (177, 114)]), 8, 2))
        if form == 'init': return 340, [line((282, X), (134, X, 70), (134, B)), line((-OUT, B), (308, B))], mark(200)
        if form == 'medi': return 424, [line((-OUT, B), (424 + OUT, B)), box(124, 60, 300, 100)], [cup, *mark(212)]
        if form == 'isol': return 408, [line((312, X), (150, X, 60), (150, 84, 40), (282, 84)), line((150, 84), (98, 40, 40), (98, LOW - 8, 80), (358, LOW - 8))], mark(220)
        return 408, [line((408 + OUT, B), (190, B), (98, 20, 40), (98, LOW - 8, 80), (358, LOW - 8))], [translate(cup, 4, 0), *mark(206)]
    return make


forms('ain', ain(0)); forms('ghain', ain(1))


def kaf(form, l, r):
    if l:
        a = 352 if not r else 372
        s = [line((-OUT, B), (264, B, 40), (264, 232, 30), (120, 262, 20), (276, 452))]
        return a, s + ([line((200, B), (a + OUT, B))] if r else [])
    a = 470 if form == 'isol' else 480
    s = [line((87, 230), (87, B, 70), (383, B, 60), (383, TOP))]
    return a, s + ([line((340, B), (a + OUT, B))] if r else []), [hamza(222, 196, .92)]


forms('kaf', kaf)


def lam(form, l, r):
    if form == 'init': return 187, [line((-OUT, B), (100, B, 40), (100, TOP))]
    if form == 'medi': return 176, [line((-OUT, B), (176 + OUT, B)), line((88, B), (88, TOP))]
    a = 366 if form == 'isol' else 372
    R = 279 if form == 'isol' else 270
    return a, [line((87, 130), (87, LOW, 75), (R, LOW, 75), (R, TOP))] + ([line((R, B), (a + OUT, B))] if r else [])


forms('lam', lam)


def heh(n):
    def make(form, l, r):
        if form == 'init': return 452, [ring(110, 365), line((238, B), (238, X), w=74), line((-OUT, B), (200, B))]
        if form == 'medi': return 400, [ring(110, 290, LOW, X, w=100), line((-OUT, B), (400 + OUT, B), w=W)]
        a = 354 if form == 'isol' else 366
        return a, [ring(86, 268)] + ([line((230, B), (a + OUT, B))] if r else []), [dots(2, 177, UP)] if n else []
    return make


forms('heh', heh(0))
D2 = heh(1)
for f in ('isol', 'fina'):
    put(f'tehmarbuta.{f}', *D2(f, 0, f == 'fina'), right=f == 'fina')


def alef(mark=None):
    top = {'hamza': [hamza(96, 556)], 'low': [hamza(96, -224)], 'madda': [soften(line((10, 566), (62, 606, 30), (130, 566, 30), (184, 606), w=54), 14, 4)]}.get(mark, [])

    def make(form, l, r):
        if l: return
        if form == 'isol': return 188, [line((92, TOP), (92, 70, 90), (124, -22), w=104)], top
        return 176, [line((176 + OUT, B), (90, B, 40), (90, TOP), w=106)], top
    return make


for n, m in (('alef', None), ('alefhamza', 'hamza'), ('alefhamzalow', 'low'), ('alefmadda', 'madda')):
    forms(n, alef(m))
    base = {'hamza': [hamza(96, 556)], 'low': [hamza(200, -224)], 'madda': [soften(line((0, 566), (52, 606, 30), (120, 566, 30), (174, 606), w=54), 14, 4)]}.get(m, [])
    for f in ('isol', 'fina'):
        a = 404 if f == 'isol' else 410
        put(f'lam{n}.{f}', a, [line((317, TOP), (317, B, 60), (150, B)), line((78, TOP), (176, 40))] + ([line((317, B), (a + OUT, B))] if f == 'fina' else []), base, right=f == 'fina')
put('hamza', 250, [], [hamza(124, 40, 1.15)])
put('question', 330, [line((250, 262), (250, 215, 30), (150, 190, 20), (150, 130)), line((250, 215), (250, 445, 70), (80, 445, 60), (80, 330))], [Point(150, 48).buffer(54, 24)])
put('comma', 190, [], [Point(96, 52).buffer(54, 24), soften(line((78, 60), (120, 176), w=70), 20)])
put('period', 180, [], [Point(90, 52).buffer(54, 24)])
put('colon', 180, [], [Point(90, 52).buffer(54, 24), Point(90, 240).buffer(54, 24)])
put('kashida', 200, [line((-OUT, B), (200 + OUT, B))], left=True, right=True)
G['space'], D['space'] = Polygon(), 190
G['.notdef'], D['.notdef'] = Polygon(), 300

CODES = {'beh': 0x628, 'teh': 0x62A, 'theh': 0x62B, 'jeem': 0x62C, 'hah': 0x62D, 'khah': 0x62E, 'dal': 0x62F, 'thal': 0x630, 'reh': 0x631, 'zain': 0x632, 'seen': 0x633, 'sheen': 0x634, 'sad': 0x635, 'dad': 0x636, 'tah': 0x637, 'zah': 0x638, 'ain': 0x639, 'ghain': 0x63A, 'feh': 0x641, 'qaf': 0x642, 'kaf': 0x643, 'lam': 0x644, 'meem': 0x645, 'noon': 0x646, 'heh': 0x647, 'waw': 0x648, 'alefmaksura': 0x649, 'yeh': 0x64A, 'alef': 0x627, 'alefhamza': 0x623, 'alefhamzalow': 0x625, 'alefmadda': 0x622, 'tehmarbuta': 0x629, 'wawhamza': 0x624, 'yehhamza': 0x626}
cmap = {0x20: 'space', 0xA0: 'space', 0x621: 'hamza', 0x61F: 'question', 0x60C: 'comma', 0x2E: 'period', 0x3A: 'colon', 0x640: 'kashida', **{c: f'{n}.isol' for n, c in CODES.items()}}


def outline(shape):
    pen = TTGlyphPen(None)
    for p in getattr(shape, 'geoms', [shape]):
        if p.is_empty: continue
        p = orient(p.simplify(0.45), -1)
        for loop1 in (p.exterior, *p.interiors):
            pts = [(round(x), round(y)) for x, y in loop1.coords[:-1]]
            pen.moveTo(pts[0])
            [pen.lineTo(q) for q in pts[1:]]
            pen.closePath()
    return pen.glyph()


order = ['.notdef', 'space'] + sorted(k for k in G if k not in ('.notdef', 'space'))
fb = FontBuilder(760, isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap(cmap)
glyphs = {k: outline(G[k]) for k in order}
fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics({k: (D[k], glyphs[k].xMin if glyphs[k].numberOfContours else 0) for k in order})
fb.setupHorizontalHeader(ascent=740, descent=-300)
fb.setupNameTable({'familyName': 'Aqim', 'styleName': 'Bold'})
fb.setupOS2(sTypoAscender=740, sTypoDescender=-300, usWinAscent=760, usWinDescent=320, usWeightClass=700)
fb.setupPost()
sub = lambda f: '\n'.join(f'sub {n}.isol by {n}.{f};' for n in CODES if f'{n}.{f}' in G)
lig = '\n'.join(f'sub lam.init {a}.fina by lam{a}.isol; sub lam.medi {a}.fina by lam{a}.fina;' for a in ('alef', 'alefhamza', 'alefhamzalow', 'alefmadda'))
fea = f'languagesystem DFLT dflt; languagesystem arab dflt;\n' + '\n'.join(f'feature {f} {{ {sub(f)} }} {f};' for f in ('init', 'medi', 'fina')) + f'\nfeature rlig {{ {lig} }} rlig;'
tails, after = '[reh.isol reh.fina zain.isol zain.fina waw.isol waw.fina wawhamza.isol wawhamza.fina]', '[alef.isol alefhamza.isol lam.init lam.isol kaf.init beh.init teh.init noon.init yeh.init dal.isol thal.isol tah.init]'
fea += f"\nfeature kern {{ pos {tails} <-14 0 -14 0>; }} kern;"
addOpenTypeFeaturesFromString(fb.font, fea)
fb.font.flavor = 'woff2'
fb.font.save(sys.argv[1])
print(sys.argv[1], len(order), 'glyphs')
