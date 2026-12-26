"""Builds assets/data/azkar.json.gz from tool/azkar.txt.

usage: python3 tool/prepare_azkar.py SHAMELA_DIR [-v]

The words are the books' own, with their vowels and sources; ayahs are printed
as in the app's mushaf. It stops if anything it is asked for is not there.
"""
import gzip
import json
import pathlib
import re
import sys

from shamela import DIGITS, page

ROOT = pathlib.Path(__file__).resolve().parent.parent
HISN, DUA = 31307, 30900
MARKS = re.compile('[\u0610-\u061a\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u200a\u200c-\u200f]')
ITEM = re.compile(r'^\s*([٠-٩]+) ?- ?', re.M)
NOTE = re.compile(r'⟦(\d+:\d+)⟧')
# The book gives these evening words in its notes, without vowels.
EVENING = {
    77: [('أَصْبَحْنَا وَأَصْبَحَ', 'أَمْسَيْنَا وَأَمْسَى'), ('مَا فِي هَذَا الْيَوْمِ وَخَيرَ مَا بَعْدَهُ', 'مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا'),
         ('مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ', 'مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا')],
    78: [('بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا', 'بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا'), ('وَإِلَيْكَ النُّشُورُ', 'وَإِلَيْكَ الْمَصِيرُ')],
    80: [('إِنِّي أَصْبَحْتُ', 'إِنِّي أَمْسَيْتُ')],
    81: [('مَا أَصْبَحَ بِي', 'مَا أَمْسَى بِي')],
    89: [('أَصْبَحْنَا وَأَصْبَحَ', 'أَمْسَيْنَا وَأَمْسَى'), ('خَيْرَ هَذَا الْيَوْمِ', 'خَيْرَ هَذِهِ اللَّيْلَةِ'),
         ('فَتْحَهُ، وَنَصْرَهُ، وَنورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ', 'فَتْحَهَا، وَنَصْرَهَا، وَنورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا'),
         ('مَا فِيهِ وَشَرِّ مَا بَعْدَهُ', 'مَا فِيهَا وَشَرِّ مَا بَعْدَهَا')],
    90: [('أَصْبَحْنا عَلَى', 'أَمْسَيْنَا عَلَى')],
}
# How often, where the book's wording leaves it to its notes or to the reader.
TIMES = {70: 1, 72: 10, 92: 10, 99: 3, 119: 3, 114: 1, 138: 1, 243: 1, 195: 100}


def bare(text):
    return MARKS.sub('', text)


class Quran:
    def __init__(self):
        self.ayahs = (ROOT / 'assets/quran/text.txt').read_text().split('\n')
        self.counts = [int(l.split('|')[1]) for l in (ROOT / 'assets/quran/surahs.txt').read_text().split('\n') if l]
        self.words = []
        for ayah, text in enumerate(self.ayahs):
            for word in text.split():
                self.words.append((self.bones(word), word, ayah))
        # Letters decide, not spaces: the mushaf writes some words joined.
        self.stream, self.at = '', []
        for i, (bones, _, _) in enumerate(self.words):
            self.stream += bones
            self.at += [i] * len(bones)

    @staticmethod
    def bones(text):
        """Consonants alone: the mushaf and the books spell vowels differently."""
        words = [re.sub('[^\u0621-\u064a]|[اأإآىيئءؤو]', '', bare(w)).replace('ة', 'ت') for w in re.split(r'[\s*]+', text)]
        return ''.join(re.sub('ل+', 'ل', w) for w in words)

    def number(self, surah, ayah):
        return sum(self.counts[: surah - 1]) + ayah - 1

    def ending(self, ayah):
        """The end-of-ayah mark with its number in its surah."""
        for count in self.counts:
            if ayah < count:
                return ' ۝' + ''.join(chr(0x660 + int(d)) for d in str(ayah + 1))
            ayah -= count

    def show(self, first, last):
        if first == last:
            return self.ayahs[first]
        return ' '.join(self.ayahs[a] + self.ending(a) for a in range(first, last + 1))

    def printed(self, text):
        bones = self.bones(text)
        found = [m.start() for m in re.finditer(f'(?={re.escape(bones)})', self.stream)]
        found = [s for s in found if s == 0 or self.at[s] != self.at[s - 1]]
        found = [s for s in found if s + len(bones) == len(self.at) or self.at[s + len(bones)] != self.at[s + len(bones) - 1]]
        if not found or len(bones) < 5:
            return None
        # Words such as "أو" have no bones; at either end only the book shows them.
        given = [bool(self.bones(w)) for w in re.split(r'[\s*]+', text.strip())]
        first = self.at[found[0]] - given.index(True)
        last = self.at[found[0] + len(bones) - 1] + given[::-1].index(True)
        words = self.words[first:last + 1]
        lines = {}
        for _, word, ayah in words:
            lines.setdefault(ayah, []).append(word)
        parts = {ayah: ' '.join(line) for ayah, line in lines.items()}
        if len(parts) == 1:
            return parts.popitem()[1]
        return ' '.join(p + (self.ending(a) if self.ayahs[a].endswith(p) else '') for a, p in parts.items())


class Book:
    """A book of numbered items under numbered headings, its notes gathered."""

    def __init__(self, books, book, first, last):
        self.notes, text = {}, ''
        for number in range(first, last + 1):
            body, notes = page(books, book, number)
            self.notes |= {f'{number}:{k}': v for k, v in notes.items()}

            def mark(m):
                key = f'{number}:{int(m[1].translate(DIGITS))}'
                return f'⟦{key}⟧' if key in self.notes else m[0]

            # "٥ - (٢)" counts items; any other small number in brackets is a note.
            body = re.sub(r'(?<![٠-٩] - )\(([٠-٩]{1,2})\)', mark, body)
            text += ('\n' if ITEM.match(body) else ' ') + body
        self.text = text


class Hisn(Book):
    def __init__(self, books):
        super().__init__(books, HISN, 1, 151)
        self.virtue = self.text[self.text.index('فَضْلُ الذِّكِر'):self.text.index('١ - أَذْكَارُ الاسْتِيقَاظِ')]
        body = self.text[self.text.index('١ - أَذْكَارُ الاسْتِيقَاظِ'):]
        parts = ITEM.split(body)[1:]
        self.items, self.chapters = {}, {}
        chapter = item = 0
        for number, text in zip(parts[::2], parts[1::2]):
            number = int(number.translate(DIGITS))
            if number == item + 1 and re.search(r'\(\(|\{|⟦', text):
                item = number
                self.items[item] = re.sub(r'^\([٠-٩]+\)\s*', '', text.strip())
                self.chapters[chapter][1].append(item)
            else:
                assert number == chapter + 1, (number, chapter, text[:60])
                chapter = number
                self.chapters[chapter] = [' '.join(bare(text).split()), []]
        self.items[267] = self.items[267].partition('\nوَصَلَّى')[0]
        assert (chapter, item) == (132, 267), (chapter, item)


class Duas(Book):
    def __init__(self, books):
        super().__init__(books, DUA, 1, 69)
        body = self.text[re.search(r'^١ - \{', self.text, re.M).start():]
        parts = ITEM.split(body)[1:]
        self.items = {int(n.translate(DIGITS)): t.strip() for n, t in zip(parts[::2], parts[1::2])}
        assert list(self.items) == list(range(1, len(self.items) + 1))


def often(plain):
    for words, times in (('مائة مر', 100), ('عشر مر', 10), ('سبع مر', 7), ('أربع مر', 4), ('ثلاث مر', 3), ('ثلاثا', 3)):
        if words in plain:
            return times
    return 1


def tidy(text, quran, missing):
    text = NOTE.sub('', text)
    text = re.sub(r'- ?(صلى الله عليه وسلم|صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ) ?-', 'ﷺ', text)
    text = re.sub(r'- ?(رضي الله عنه\w*|عز وجل) ?-', r'\1', text)

    def ayah(m):
        printed = quran.printed(m[1])
        if printed is None:
            missing.append(m[1])
        return f'﴿{printed or m[1].strip()}﴾'

    text = re.sub(r'\{([^{}]*)\}', ayah, text)
    whole = re.fullmatch(r'\s*\(\(((?:(?!\(\(|\)\)).)*)\)\)(.*)', text, re.S)
    if whole:
        text = whole[1] + whole[2]
    text = text.replace('((', '«').replace('))', '»')
    text = text.replace('»] [«', '] [').replace('»]', ']').replace('[«', '[').replace(',', '،')
    text = re.sub(r'\([٠-٩]+\)', '', text)
    text = re.sub(r':(?=\S)', ': ', re.sub(r'\s+', ' ', text))
    text = re.sub(r' +([،.؛:»)\]])', r'\1', text).strip()
    text = re.sub(r'(\.\s*)+$', '', text)
    # A lone quotation mark is left where the page numbers split a saying.
    if text.count('«') != text.count('»'):
        text = text.replace('«', '').replace('»', '')
    return text.strip()


def entry(number, raw, book, quran, missing, evening=False):
    keys = NOTE.findall(raw)
    if evening:
        plain = NOTE.sub('', raw).replace(' ،', '،').replace(' :', ':')
        for old, new in EVENING.get(number, []):
            assert old in plain, (number, old)
            plain = plain.replace(old, new, 1)
        raw = plain
    text = tidy(raw, quran, missing)
    # A slip of the electronic copy.
    text = text.replace('و [الْعَفْوَو] الْعَافِيَةَ', 'و[الْعَفْوَ] و[الْعَافِيَةَ]')
    tail = re.search(r'\s*\(([^()]*)\)$', text)
    times = TIMES.get(number) or often(bare(raw.rsplit('))', 1)[-1] if '))' in raw else raw))
    if tail and re.fullmatch(r'(ثلاث|سبع|أربع|عشر) مر\S+|مائة مر\S+|ثلاثا', bare(tail[1])):
        text = text[: tail.start()].strip()
    elif re.search(r'»? ?ثلاث مر\S+$', bare(text)) and number in (33, 41):
        text = re.sub(r'\s*ثلاث مرَّاتٍ$', '', text)
    notes = [book.notes[k] for k in keys]
    notes = [n for n in notes if not n.startswith('وإذا أمسى قال') and (len(keys) == 1 or re.search('برقم|رقم|البخاري|مسلم|الآية|انظر|داود', n))]
    note = ' '.join(notes)
    note = re.sub(r'،(?=\s*،)|،(?=\.)', '', note.replace('((', '«').replace('))', '»'))
    note = re.sub(r'\s+', ' ', note.replace('- رحمه الله -', 'رحمه الله').replace('- صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ -', 'ﷺ')).strip()
    return [text, times, note]


def counted(entries):
    """Splits "تسبيح ٣٣، تحميد ٣٣" into a counter for each."""
    result = []
    for text, times, note in entries:
        plain = bare(text)
        if 'ثلاثا وثلاثين' in plain.lower() and ('أربعا وثلاثين' in plain or 'لا إله إلا الله' in plain) and 'قال' not in plain:
            pieces = re.split(r'\s*\(([^()]*)\)\s*', text)
            pairs = list(zip(pieces[::2], pieces[1::2] + ['']))
            for said, count in pairs:
                said = re.sub(r'^وَ(?=ال|اللَّ)', '', said.strip(' ،)'))
                if said:
                    n = {'ثلاثا وثلاثين': 33, 'أربعا وثلاثين': 34}.get(bare(count).strip(), 1)
                    result.append([said, n, note])
        else:
            result.append([text, times, note])
    return result


def numbers(text, last):
    for part in text.split():
        first, dash, end = part.partition('-')
        yield from range(int(first), int(end or (last if dash else first)) + 1)


def main(books):
    quran, missing = Quran(), []
    hisn, duas = Hisn(books), Duas(books)
    hadiths = {h['id']: h for h in next(v for v in json.load(gzip.open(ROOT / 'assets/data/hadith.json.gz')).values() if isinstance(v, list))}
    surahs = [l.split('|')[0] for l in (ROOT / 'assets/quran/surahs.txt').read_text().split('\n') if l]
    groups, chapters = [], set()

    def add(title, entries):
        sections = groups[-1]['sections']
        if title is None and sections:
            sections[-1]['items'] += entries
        else:
            sections.append({'title': title or '', 'items': entries})

    for line in (ROOT / 'tool/azkar.txt').read_text().splitlines():
        if not line or line.startswith('#'):
            continue
        kind, _, rest = line.partition(' ')
        if kind == '=':
            name, title = (w.strip() for w in rest.split('|'))
            groups.append({'id': name, 'title': title, 'sections': []})
        elif kind == 'ح':
            for n in numbers(rest, 132):
                assert n not in chapters, n
                chapters.add(n)
                title, items = hisn.chapters[n]
                title = title.replace('- صلى الله عليه وسلم -', 'ﷺ')
                add(title, counted(entry(i, hisn.items[i], hisn, quran, missing) for i in items))
        elif kind == 'ح.':
            evening = groups[-1]['id'] == 'masa'
            add(None, [entry(i, hisn.items[i], hisn, quran, missing, evening) for i in numbers(rest, 267)])
        elif kind == 'د':
            add(None, [entry(-1, duas.items[i], duas, quran, missing) for i in numbers(rest, len(duas.items))])
        elif kind == '+':
            add(rest, [])
        elif kind == 'ق':
            surah, first, _, last = re.fullmatch(r'(\d+):(\d+)(-(\d+))?', rest).groups()
            a, b = quran.number(int(surah), int(first)), quran.number(int(surah), int(last or first))
            where = f'سورة {surahs[int(surah) - 1]}، ' + (f'الآية {first}' if not last else f'الآيات {first} إلى {last}')
            add(None, [[f'﴿{quran.show(a, b)}﴾', 1, where]])
        elif kind == 'ه':
            for key in rest.split():
                h = hadiths[key]
                add(None, [[re.findall('«([^«»]*)»', h['text'])[-1], 1, f"{h['grade']}، {h['attribution']}. موسوعة الأحاديث النبوية"]])
        elif kind == 'فضل':
            text = hisn.virtue.partition('\n')[2]
            whole = [[tidy(p, quran, missing).strip('،. '), ' '.join(hisn.notes[k] for k in NOTE.findall(p))] for p in re.findall(r'.*?⟦[^⟧]*⟧', text, re.S)]
            add('', [[re.sub(r'^وَ?(?=قَ?ال)', '', t), 1, n.replace('((', '«').replace('))', '»')] for t, n in whole])
        else:
            raise SystemExit(line)
    assert chapters == set(range(1, 133)) - {27}, set(range(1, 133)) - chapters
    raw = json.dumps(groups, ensure_ascii=False, separators=(',', ':')).encode()
    (ROOT / 'assets/data/azkar.json.gz').write_bytes(gzip.compress(raw, 9, mtime=0))
    print(sum(len(s['items']) for g in groups for s in g['sections']), 'adhkar in', len(groups), 'categories,', len(raw), 'bytes')
    print('not in the mushaf:', missing)
    if '-v' in sys.argv:
        for g in groups:
            print('\n=====', g['title'])
            for s in g['sections']:
                print('--', s['title'])
                for t, n, note in s['items']:
                    print(f'[{n}]', t, '||', note)


main(pathlib.Path(sys.argv[1]))
