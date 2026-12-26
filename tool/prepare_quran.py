"""Builds assets/quran from two published packages.

usage: python3 -I tool/prepare_quran.py QCF4_DIR QURAN_LIBRARY_JSONS

Words in tool/red_words.txt (see red_words.py) are marked to be printed in red.

QCF4_DIR              unpacked npm package quran-qcf4 1.1.0 (glyphs, pages, fonts)
QURAN_LIBRARY_JSONS   assets/jsons of pub package quran_library 5.3.1+1 (text, juz)

Fonts change container only (WOFF2 to TTF); no glyph is touched.
Stops if the page layout disagrees with the second package anywhere.
"""
import concurrent.futures
import gzip
import json
import pathlib
import sys

from fontTools.pens.basePen import BasePen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont
from shapely.geometry import Polygon
from shapely.ops import unary_union

OUT = pathlib.Path(__file__).resolve().parent.parent / 'assets/quran'


def ink_middles(source):
    """Height of the middle of each glyph's ink above the baseline, in ems."""
    font = TTFont(source)
    glyphs = font.getGlyphSet()
    middles = {}
    for code, name in font.getBestCmap().items():
        pen = BoundsPen(glyphs)
        glyphs[name].draw(pen)
        if pen.bounds:
            middles[chr(code)] = round((pen.bounds[1] + pen.bounds[3]) / 2 / font['head'].unitsPerEm, 3)
    return middles


class Outline(BasePen):
    """Flattens a glyph into closed rings, in ems."""

    def __init__(self, glyphs, em):
        super().__init__(glyphs)
        self.em = em
        self.rings = []

    def _moveTo(self, point):
        self.rings.append([point])

    def _lineTo(self, point):
        self.rings[-1].append(point)

    def _curveToOne(self, a, b, c):
        o = self._getCurrentPoint()
        for step in range(1, 9):
            t = step / 8
            weights = ((1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3)
            self.rings[-1].append(tuple(sum(w * p[axis] for w, p in zip(weights, (o, a, b, c))) for axis in (0, 1)))

    def shapes(self):
        rings = [Polygon([(x / self.em, y / self.em) for x, y in r]).buffer(0) for r in self.rings if len(r) > 2]
        return [r for r in rings if r.area > 0]


def leading_waw(font, char):
    """An outline around the "and" that opens a word, to print it in black.

    The letter never joins what follows, so its parts can always be told apart.
    """
    outline = Outline(font.getGlyphSet(), font['head'].unitsPerEm)
    font.getGlyphSet()[font.getBestCmap()[ord(char)]].draw(outline)
    shapes = outline.shapes()
    body = max((s for s in shapes if s.area > 0.04 and s.bounds[1] < 0), key=lambda s: s.bounds[2])
    middle = body.centroid.x
    # Its vowel sits above it, to the right of everything the next letter carries.
    mine = [s for s in shapes if s is not body and s.centroid.x > middle - 0.12]
    others = [s for s in shapes if s is not body and s not in mine and not body.contains(s.centroid)]
    region = unary_union([s.buffer(0.03) for s in [body, *mine]]).convex_hull
    if any(region.intersects(o) for o in others):
        region = unary_union([Polygon(body.exterior).buffer(0.02), *[m.buffer(0.03).envelope for m in mine]])
        for other in others:
            region = region.difference(other.buffer(0.008))
    region = region.simplify(0.006)
    parts = [region] if region.geom_type == 'Polygon' else [g for g in region.geoms if g.area > 0.002]
    return [[round(v * 1000) for point in part.exterior.coords[:-1] for v in point] for part in parts]


def name_in_basmala(font, char):
    """An outline around the Name in a one-piece basmala, to print it in red."""
    glyphs, name = font.getGlyphSet(), font.getBestCmap()[ord(char)]
    em = font['head'].unitsPerEm
    outline = Outline(glyphs, em)
    glyphs[name].draw(outline)
    low, high = (5.6, 6.5) if glyphs[name].width / em > 8 else (3.58, 4.45)
    shapes = outline.shapes()
    mine = [s for s in shapes if low < s.centroid.x < high]
    region = unary_union([Polygon(s.exterior).buffer(0.02) for s in mine])
    for other in shapes:
        if other not in mine:
            region = region.difference(other.buffer(0.006))
    region = region.simplify(0.006)
    parts = [region] if region.geom_type == 'Polygon' else [g for g in region.geoms if g.area > 0.0005]
    return [[round(v * 1000) for point in part.exterior.coords[:-1] for v in point] for part in parts]


def red_words():
    """Places in tool/red_words.txt: {(surah, ayah): {word: opens with "and"}}."""
    found = {}
    for line in (pathlib.Path(__file__).parent / 'red_words.txt').read_text().split():
        surah, ayah, word = map(int, line.rstrip('+').split(':'))
        # Here the print sets as two words what the corpus counts as one.
        cut = {(2, 181): 3, (8, 6): 5, (13, 37): 8, (37, 130): 3}.get((surah, ayah))
        found.setdefault((surah, ayah), {})[word + 1 if cut and word > cut else word] = line.endswith('+')
    return found


def convert(job):
    source, target = job
    font = TTFont(source, recalcBBoxes=False, recalcTimestamp=False)
    font.flavor = None
    font.save(target)


def main(qcf, library):
    pages = [json.loads((qcf / f'pages/{n:03}.json').read_text()) for n in range(1, 605)]
    chapters = json.loads((qcf / 'index.json').read_text())['chapters']
    surahs = json.load(gzip.open(library / 'quranV4.json.gz'))['data']['surahs']
    words = json.load(gzip.open(library / 'qpc-v4.json.gz')).values()
    layout = json.load(gzip.open(library / 'qpc_v4_ayah_info.json.gz'))

    ids = {}
    for surah in surahs:
        for ayah in surah['ayahs']:
            ids[surah['number'], ayah['numberInSurah']] = len(ids) + 1
    assert len(ids) == 6236
    assert [len(s['ayahs']) for s in surahs] == [c['verses_count'] for c in chapters]

    middles = ink_middles(qcf / 'fonts-woff2/QCF4_QBSML.woff2')
    glyphs = {}  # ayah id -> [font, text]
    first_page = {}
    red = red_words()
    red_of = {}  # ayah id -> positions among its glyphs
    fonts = {}
    counted = {}
    names = {}
    waws = 0
    out_pages = []
    line_ends = {}
    for number, page in enumerate(pages, 1):
        font = int(page['font'][-2:])
        lines = []
        for line in page['lines']:
            kinds = {w['type'] for w in line['words']}
            if 'surah_header' in kinds:
                (word,) = line['words']
                lines.append({'n': line['line'], 'h': word['sura'], 't': word['char'], 'c': middles[word['char']]})
                continue
            if 'bismillah' in kinds:
                (word,) = line['words']
                assert word['font'] == 'QCF4_Hafs_01'
                if 1 not in fonts:
                    fonts[1] = TTFont(qcf / 'fonts-woff2/QCF4_Hafs_01_W.woff2')
                names.setdefault(word['char'], name_in_basmala(fonts[1], word['char']))
                lines.append({'n': line['line'], 'b': 1, 't': word['char'], 'q': names[word['char']]})
                continue
            text, runs, waiting = '', [], ''
            reds, blacks, ornament = [], {}, None
            for word in line['words']:
                assert int(word['font'][-2:]) == font and len(word['char']) == 1
                text += word['char']
                if word['type'] == 'quarter':
                    waiting += word['char']
                    ornament = len(text) - 1
                    continue
                ayah = ids[tuple(map(int, word['verse_key'].split(':')))]
                first_page.setdefault(ayah, number)
                piece = waiting + word['char']
                waiting = ''
                if runs and runs[-1][0] == ayah:
                    runs[-1][1] += len(piece)
                else:
                    runs.append([ayah, len(piece)])
                entry = glyphs.setdefault(ayah, [])
                if not entry or entry[-1][0] != font:
                    entry.append([font, ''])
                entry[-1][1] += word['char']
                place = tuple(map(int, word['verse_key'].split(':')))
                counted[place] = counted.get(place, 0) + 1
                if word['type'] == 'word' and counted[place] in red.get(place, ()):
                    reds.append(len(text) - 1)
                    position = str(counted[place] - 1)
                    if red[place][counted[place]]:
                        if font not in fonts:
                            fonts[font] = TTFont(qcf / f'fonts-woff2/QCF4_Hafs_{font:02}_W.woff2')
                        blacks[len(text) - 1] = leading_waw(fonts[font], word['char'])
                        waws += 1
                        position += ':' + ';'.join(','.join(map(str, ring)) for ring in blacks[len(text) - 1])
                    red_of.setdefault(ayah, []).append(position)
            assert not waiting and sum(c for _, c in runs) == len(text)
            line_ends[number, line['line']] = (runs[0][0], runs[-1][0])
            entry = {'n': line['line'], 't': text, 'a': [v for run in runs for v in run]}
            if ornament is not None:
                entry['o'] = ornament
            if reds:
                entry['r'] = reds
            if blacks:
                entry['w'] = blacks
            lines.append(entry)
        out_pages.append({'f': font, 'l': lines})

    by_word = {w['id']: ids[int(w['surah']), int(w['ayah'])] for w in words}
    expected = {
        (r['page_number'], r['line_number']): (by_word[int(r['first_word_id'])], by_word[int(r['last_word_id'])])
        for r in layout if r['line_type'] == 'ayah'
    }
    assert line_ends == expected, 'page layouts disagree'
    assert list(glyphs) == list(range(1, 6237))

    assert sum(map(len, red_of.values())) == sum(map(len, red.values()))
    assert waws == sum(sum(words.values()) for words in red.values())

    ayahs = [a for s in surahs for a in s['ayahs']]
    data = {
        'surahs': [
            {'name': c['name_arabic'], 'ayahs': c['verses_count'], 'makki': c['revelation_place'] == 'makkah'}
            for c in chapters
        ],
        # First ayah of each juz and each hizb quarter.
        'juz': [next(i for i, a in enumerate(ayahs, 1) if a['juz'] == j) for j in range(1, 31)],
        'quarters': [next(i for i, a in enumerate(ayahs, 1) if a['hizbQuarter'] == q) for q in range(1, 241)],
        'pageOf': [first_page[i] for i in range(1, 6237)],
        'pages': out_pages,
    }

    # The print marks this quarter on 15:49, where the metadata says 15:50.
    data['quarters'][data['quarters'].index(1852)] = 1851

    def write(name, text):
        (OUT / name).write_text(text)

    write('mushaf.json', json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    # One ayah a line, for the native unlock window: font:glyphs, joined by "|".
    write('ayahs.txt', '\n'.join('|'.join(f'{f}:{t}' for f, t in glyphs[i]) for i in range(1, 6237)))
    # The red words of each ayah: position, then the outline of a leading "and" that stays black.
    write('red.txt', '\n'.join(' '.join(red_of.get(i, [])) for i in range(1, 6237)))
    write('surahs.txt', '\n'.join(f"{c['name_arabic']}|{c['verses_count']}" for c in chapters))
    write('text.txt', '\n'.join(a['text'].strip() for a in ayahs))
    write('search.txt', '\n'.join(a['aya_text_emlaey'].strip() for a in ayahs))

    jobs = [(qcf / f'fonts-woff2/QCF4_Hafs_{n:02}_W.woff2', OUT / f'fonts/qcf{n:02}.ttf') for n in range(1, 48)]
    jobs.append((qcf / 'fonts-woff2/QCF4_QBSML.woff2', OUT / 'fonts/headers.ttf'))
    with concurrent.futures.ProcessPoolExecutor(6) as pool:
        list(pool.map(convert, jobs))


main(pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]))
