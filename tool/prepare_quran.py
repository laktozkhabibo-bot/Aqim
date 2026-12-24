"""Builds assets/quran from two published packages.

usage: python3 -I tool/prepare_quran.py QCF4_DIR QURAN_LIBRARY_JSONS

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

from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont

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
                lines.append({'n': line['line'], 'b': 1, 't': word['char']})
                continue
            text, runs, waiting = '', [], ''
            for word in line['words']:
                assert int(word['font'][-2:]) == font and len(word['char']) == 1
                text += word['char']
                if word['type'] == 'quarter':
                    waiting += word['char']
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
            assert not waiting and sum(c for _, c in runs) == len(text)
            line_ends[number, line['line']] = (runs[0][0], runs[-1][0])
            lines.append({'n': line['line'], 't': text, 'a': [v for run in runs for v in run]})
        out_pages.append({'f': font, 'l': lines})

    by_word = {w['id']: ids[int(w['surah']), int(w['ayah'])] for w in words}
    expected = {
        (r['page_number'], r['line_number']): (by_word[int(r['first_word_id'])], by_word[int(r['last_word_id'])])
        for r in layout if r['line_type'] == 'ayah'
    }
    assert line_ends == expected, 'page layouts disagree'
    assert list(glyphs) == list(range(1, 6237))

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
    write('surahs.txt', '\n'.join(f"{c['name_arabic']}|{c['verses_count']}" for c in chapters))
    write('text.txt', '\n'.join(a['text'].strip() for a in ayahs))
    write('search.txt', '\n'.join(a['aya_text_emlaey'].strip() for a in ayahs))

    jobs = [(qcf / f'fonts-woff2/QCF4_Hafs_{n:02}_W.woff2', OUT / f'fonts/qcf{n:02}.ttf') for n in range(1, 48)]
    jobs.append((qcf / 'fonts-woff2/QCF4_QBSML.woff2', OUT / 'fonts/headers.ttf'))
    with concurrent.futures.ProcessPoolExecutor(6) as pool:
        list(pool.map(convert, jobs))


main(pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]))
