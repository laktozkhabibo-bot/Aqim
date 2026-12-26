"""Builds assets/data/names.json.gz from tool/names.txt.

usage: python3 tool/prepare_names.py MUYASSAR_DIR SAADI_DIR SAADI_DIR_2 ABUDAWUD_DIR SHAMELA_DIR

names.txt says which words of which book to quote; this finds them in the book
and copies them with their vowels. It stops if a passage is not there.
"""
import gzip
import json
import pathlib
import re
import sys

from names_explained import explanations

ROOT = pathlib.Path(__file__).resolve().parent.parent
MARKS = re.compile('[\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u200a\u200c-\u200f]')
SOURCES = {'م': 'التفسير الميسر', 'س': 'تفسير السعدي'}


def folded(text):
    """[text] without vowels, and where each kept character came from."""
    kept = [(c, i) for i, c in enumerate(text) if not MARKS.match(c)]
    return ''.join(c for c, _ in kept).replace('ٱ', 'ا').replace('\n', ' '), [i for _, i in kept]


def quote(books, wanted):
    book, surah, words = re.match(r'(\S) (\d+): (.*)', wanted).groups()
    first, _, last = (w.strip() for w in words.partition('…'))
    for folder in books[book]:
        path = folder / f'{surah}.json'
        if not path.exists():
            continue
        for row in json.loads(path.read_text()):
            plain, origin = folded(row['text'])
            start = plain.find(first)
            if start < 0:
                continue
            end = plain.find(last, start + (len(first) if last else 0)) if last else start
            if end < 0:
                continue
            stop = end + len(last or first)
            while stop < len(origin) and plain[stop] not in ' .،؛:؟!}]':
                stop += 1
            limit = origin[stop] if stop < len(origin) else len(row['text'])
            text = re.sub(r'\s+', ' ', row['text'][origin[start]:limit]).strip(' ؛،:.')
            # The printed edition marks its own additions and verses with brackets.
            text = re.sub(r'\[([^\]]*)\]', r'\1', text)
            text = re.sub(r'\{([^{}]*)\}', r'﴿\1﴾', text)
            text = re.sub(r'\s*﴿?\d+﴾?\s*(?=﴿)', ' ', text).replace('{', '').replace('}', '')
            return [text + '.', SOURCES[book]]
    raise SystemExit(f'not found: {wanted}')


def main(muyassar, saadi, saadi2, abudawud, shamela):
    books = {'م': [muyassar], 'س': [saadi, saadi2]}
    counts = [int(l.split('|')[1]) for l in (ROOT / 'assets/quran/surahs.txt').read_text().split('\n')]
    hadiths = json.load(gzip.open(ROOT / 'assets/data/hadith.json.gz'))
    known = {h['id'] for h in next(v for v in hadiths.values() if isinstance(v, list))}
    verses = (ROOT / 'assets/quran/text.txt').read_text().split('\n')
    names = []
    for line in (ROOT / 'tool/names.txt').read_text().splitlines():
        if line.startswith('#'):
            continue
        name, brief, detail, ayahs, *hadith = [p.strip() for p in line.split('|')]
        entry = {'name': name}
        if brief != '-':
            entry['brief'] = quote(books, brief)
        if detail != '-':
            entry['detail'] = [quote(books, d.strip()) for d in re.split(r';(?=\s*[مس] \d)', detail)]
            entry['detail'] = [d for d in entry['detail'] if d[0] != entry.get('brief', [''])[0]]
        if ayahs != '-':
            entry['ayahs'] = [sum(counts[: s - 1]) + a for s, a in (map(int, r.split(':')) for r in ayahs.split())]
            for a in entry['ayahs']:
                assert 1 <= a <= len(verses)
        if hadith and hadith[0].startswith('abudawud'):
            number = hadith[0].split()[1]
            (row,) = json.loads((abudawud / f'ad{number}.json').read_text())['hadiths']
            assert any(g['name'] == 'Al-Albani' and g['grade'] == 'Sahih' for g in row['grades'])
            text = re.sub(r'[\u200f"]', '', row['text']).replace(' .', '.')
            plain, origin = folded(text)
            if number == '4955':
                start = plain.index('إن الله هو الحكم')
                end = plain.index('فلم تكنى')
                said = '«' + text[origin[start]:origin[end]].strip() + '»'
            else:
                start = plain.index('أنه كان مع')
                said = 'عن أنس رضي الله عنه ' + re.sub(r'\s+', ' ', text[origin[start]:]).strip(' .') + '.'
            entry['said'] = [re.sub(r'\s+', ' ', said), f'رواه أبو داود ({number})، وصححه الألباني']
        elif hadith and hadith[0]:
            assert hadith[0] in known
            entry['hadith'] = hadith[0]
        names.append(entry)
    explained = explanations(shamela, [n['name'] for n in names])
    for entry in names:
        if explained[entry['name']]:
            entry['explained'] = explained[entry['name']]
    assert len(names) == 99 and len({n['name'] for n in names}) == 99

    data = {
        'about': [
            quote(books, 'س 7: بأن له الأسماء الحسنى … مثقال ذرة في الأرض ولا في السماء'),
            quote(books, 'س 20: ومن حسنها أنه أمر العباد … ويتعبد له بها'),
        ],
        'how': quote(books, 'س 7: ومن تمام كونها حسنى … والطف بي يا لطيف'),
        'names': names,
    }
    raw = json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode()
    (ROOT / 'assets/data/names.json.gz').write_bytes(gzip.compress(raw, 9, mtime=0))
    if '-v' in sys.argv:
        for n in names:
            print(n['name'], '|', n.get('brief'), '|', n.get('detail'))
        print(data['about'], data['how'], [n['said'] for n in names if 'said' in n], len(raw))


main(*map(pathlib.Path, sys.argv[1:6]))
