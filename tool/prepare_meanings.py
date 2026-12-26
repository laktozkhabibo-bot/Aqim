"""Builds assets/data/{words,tafsir,occasions}.json.gz: what a held word or ayah can show.

usage: python3 -I tool/prepare_meanings.py QCF4_DIR KALIMAT_JSON GHARIB_DIR MUYASSAR_DIR OCCASIONS_JSON

KALIMAT_JSON    github.com/muhammad2saied/Tafsir-Kalimat-DB: السراج في بيان غريب القرآن، الخضيري
GHARIB_DIR      spa5k/tafsir_api al-muyassar-fi-al-gharib: الميسر في غريب القرآن
MUYASSAR_DIR    spa5k/tafsir_api ar-tafsir-muyassar: التفسير الميسر، مجمع الملك فهد
OCCASIONS_JSON  asbab-al-nuzul-dataset: صحيح أسباب النزول، إبراهيم محمد العلي

Every sentence is copied from these books; only markup and spacing change.
"""
import gzip
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def skeleton(text):
    """Consonants only, so that everyday and Uthmani spellings compare equal."""
    text = re.sub('[^ء-ي]', '', text.replace('ـ', ''))
    return re.sub('[ءآأإؤئاويى]', '', text).replace('ة', 'ه').replace('ت', 'ه').replace('لل', 'ل')


def rows(folder):
    for surah in range(1, 115):
        for row in json.loads((folder / f'{surah}.json').read_text()):
            yield surah, row['ayah'], row['text'].strip()


def tidy(text):
    return re.sub(r'\n{3,}', '\n\n', re.sub(r'[ \t]+', ' ', text)).strip()


def write(name, value):
    raw = json.dumps(value, ensure_ascii=False, separators=(',', ':')).encode()
    (ROOT / f'assets/data/{name}.json.gz').write_bytes(gzip.compress(raw, 9, mtime=0))
    print(name, len(raw))


def main(qcf, kalimat, gharib, muyassar, occasions):
    texts = (ROOT / 'assets/quran/text.txt').read_text().split('\n')
    counts = [int(l.split('|')[1]) for l in (ROOT / 'assets/quran/surahs.txt').read_text().split('\n')]
    ids = {}
    for surah, count in enumerate(counts, 1):
        for ayah in range(1, count + 1):
            ids[surah, ayah] = len(ids) + 1
    glyphs = dict.fromkeys(range(1, 6237), 0)
    for page in range(1, 605):
        for line in json.loads((qcf / f'pages/{page:03}.json').read_text())['lines']:
            for word in line['words']:
                if word['type'] == 'word':
                    glyphs[ids[tuple(map(int, word['verse_key'].split(':')))]] += 1
    # The words as printed, one for each glyph of the ayah.
    printed = {}
    split = {(15, 7): 1, (27, 20): 4, (36, 22): 1}  # the print parts these in two
    for key, ayah in ids.items():
        words = [w for w in texts[ayah - 1].split() if re.search('[ء-ي]', w)]
        if len(words) != glyphs[ayah]:
            assert len(words) + 1 == glyphs[ayah]
            words.insert(split.get(key, len(words)), '۩' if key not in split else '')
        printed[ayah] = words

    def place(ayah, phrase, near, span):
        """The first printed word of [phrase] and how many words it covers."""
        words = [skeleton(w) for w in printed[ayah]]
        wanted = skeleton(phrase)
        best = None
        for first in range(len(words)):
            joined = ''
            for last in range(first, len(words)):
                joined += words[last]
                if joined == wanted and words[first] + words[last]:
                    found = (abs(first - near) if near is not None else 0, first, last - first + 1)
                    best = min(best, found) if best else found
                    break
                if len(joined) > len(wanted):
                    break
        return best[1:] if best else ((near, span) if near is not None else None)

    meanings = {}
    for row in json.loads(kalimat.read_text()):
        if not row['surah_no'] or not row['word_no']:
            continue  # Two words of the isti'adha, which is not an ayah.
        ayah = ids[row['surah_no'], row['ayah_no']]
        spot = place(ayah, row['kalima'], row['word_no'] - 1, row['span'])
        meanings.setdefault(ayah, []).append([*spot, 0, tidy(row['kalima']), tidy(row['tafsir'])])
    lost = 0
    for surah, number, text in rows(gharib):
        ayah = ids[surah, number]
        for phrase, meaning in re.findall(r'﴿([^﴾]+)﴾\s*:\s*(.*?)(?=\n+﴿|\Z)', text, re.S):
            spot = place(ayah, phrase, None, 1)
            if spot is None:
                lost += 1
                spot = (-1, 0)
            meanings.setdefault(ayah, []).append([*spot, 1, tidy(phrase), tidy(meaning)])
    print('ayahs with meanings', len(meanings), 'unplaced phrases', lost)
    for entries in meanings.values():
        entries.sort(key=lambda e: (e[2], e[0]))
    write('words', {
        'sources': ['السراج في بيان غريب القرآن، محمد بن عبد العزيز الخضيري', 'الميسر في غريب القرآن الكريم'],
        'ayahs': meanings,
    })

    tafsir = {}
    for surah, number, text in rows(muyassar):
        # The first ayah opens with notes on the surah; the tafsir follows its own heading.
        if text.startswith('تسمية السورة'):
            text = re.split(r'\n\[?التفسير\]?\s*\n', text)[-1]
        tafsir[ids[surah, number]] = re.sub(r'\.\d+$', '.', tidy(text))
    assert list(tafsir) == list(range(1, 6237)) and all(tafsir.values())
    write('tafsir', list(tafsir.values()))

    entries = []
    for row in json.loads(occasions.read_text()):
        # One entry runs an ayah past the end of its surah (96:20).
        ayahs = [ids[row['surah'], a] for a in row['ayahs'] if a <= counts[row['surah'] - 1]]
        entries.append([ayahs, [tidy(o) for o in row['occasions']]])
    write('occasions', entries)
    return tafsir


main(*map(pathlib.Path, sys.argv[1:]))
