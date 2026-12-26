"""The long explanations of the Names, copied from three books of the Shamela library.

The first is what each Name gets; the second fills in what it leaves out or
passes over quickly, and the third has الجواد.
"""
import re

from shamela import DIGITS, page

QAHTANI = (96493, 'شرح أسماء الله الحسنى، سعيد بن وهف القحطاني')
ENCYCLOPAEDIA = (721, 'موسوعة شرح أسماء الله الحسنى، نوال العيد')
SAADI = (10090, 'تفسير أسماء الله الحسنى للسعدي، جمع عبيد العبيد')
SHORT = 700
MARKS = re.compile('[\u064b-\u065f\u0670\u0640]')
HEAD = re.compile(r'\s*\[?([٠-٩]+) ?- ?\S')
# Names whose section goes under another form of the word.
UNDER = {'المتعالي': 'المتعال', 'العالم': 'العليم', 'الحافظ': 'الحفيظ', 'المليك': 'المليك', 'الرؤوف': 'الرءوف', 'القوي': 'القوي'}
# First and last page of each meaning in the encyclopaedia.
MEANINGS = {
    'الوارث': (1490, 1491), 'السبوح': (1620, 1621), 'الطيب': (1683, 1684), 'المحسن': (1714, 1715), 'الوتر': (1786, 1787),
    'الرقيب': (1343, 1344), 'المتكبر': (875, 877), 'المهيمن': (1428, 1431), 'المؤمن': (1444, 1447), 'المحيط': (1413, 1414),
    'الوكيل': (1155, 1161), 'الواسع': (1519, 1520), 'الإله': (947, 948), 'الكبير': (875, 877), 'المجيد': (984, 987),
    'القاهر': (855, 857), 'القهار': (855, 857), 'الرب': (361, 362), 'الخالق': (296, 301), 'الخلاق': (296, 301), 'البارئ': (296, 301), 'المصور': (296, 301), 'الله': (947, 948),
}


def bare(text):
    return MARKS.sub('', text)


def clean(text):
    text = re.sub(r'\s*\([٠-٩]+\)', '', text).replace('ﷻ', 'جل جلاله').replace('﵎', 'تبارك وتعالى')
    text = re.sub(r'- ?(صلى الله عليه وسلم|عز وجل|رحمه الله|رضي الله عنه[امن]*) ?-', r'\1', text)
    text = text.replace('صلى الله عليه وسلم', 'ﷺ').replace('﷿', 'عز وجل').replace('﷾', 'سبحانه وتعالى')
    text = text.replace('﵀', 'رحمه الله').replace('﵁', 'رضي الله عنه').replace('﵂', 'رضي الله عنها').replace('﵄', 'رضي الله عنهما').replace('﵃', 'رضي الله عنهم')
    text = re.sub(r'\{([^{}]*)\}', r'﴿\1﴾', text)
    text = text.replace('سُبْحَانَهُ', ' سبحانه ').replace('هتَعَالَى', 'ه تَعَالَى')
    lines = [re.sub(r' +([،.:؛])', r'\1', re.sub(r'[ \t]+', ' ', l)).strip() for l in text.split('\n')]
    return '\n'.join(l for l in lines if l)


def join(books, book, first, last):
    text = ''
    for number in range(first, last + 1):
        body, _ = page(books, book, number)
        end = text.rsplit('\n', 1)[-1]
        apart = HEAD.match(body) or (HEAD.match(end) and len(end) < 200)
        text += ('\n' if apart else ' ') + body
    return text


def sections(books):
    """What القحطاني wrote under each numbered heading, by the Names in it."""
    found, wanted, names = [], 1, None
    for line in join(books, QAHTANI[0], 76, 227).split('\n'):
        if bare(line).strip().startswith('المبحث السادس عشر'):
            break
        head = HEAD.match(line)
        if head and int(head[1].translate(DIGITS)) == wanted and len(line) < 260 and (wanted > 3 or 'الأوَّلُ' in line):
            numbered = re.findall(r'([٠-٩]+) ?- ?([^،()\[\]٠-٩]+)', line)
            names = [bare(n).strip() for _, n in numbered]
            wanted = int(numbered[-1][0].translate(DIGITS)) + 1
            found.append([names, ''])
        elif found:
            found[-1][1] += line + '\n'
    assert wanted == 100, wanted
    return found


def meaning(books, first, last):
    text = join(books, ENCYCLOPAEDIA[0], first, last)
    lines = text.split('\n')
    start = next((i for i, l in enumerate(lines) if re.match(r'\[?معنى (اسم|أسماء|اسماء)', bare(l).strip())), None)
    if start is None:
        raise SystemExit(f'no meaning on pages {first}-{last}')
    stop = next((i for i, l in enumerate(lines) if i > start and re.match(r'\[?(اقتران|الآثار المسلكية)', bare(l).strip())), len(lines))
    return '\n'.join(lines[start + 1:stop])


def explanations(books, names):
    """For each Name, a list of [text, source]."""
    found = sections(books)
    result = {}
    for name in names:
        word = bare(name).strip()
        word = UNDER.get(word, word)
        texts = [[clean(t), QAHTANI[1]] for heads, t in found if word in heads]
        if word == 'الجواد':
            t = join(books, SAADI[0], 45, 46)
            t = t[t.index('قال رحمه'):t.index('١٩ - ')]
            t = re.sub(r'(?<=[^\s٠-٩(])[٠-٩]{1,2}(?=[\s.،:"]|$)|(?<=\} )[٠-٩]{1,2}', '', t)
            texts.append([clean(t).rsplit(' [', 1)[0], SAADI[1]])
        if not texts or len(texts[0][0]) < SHORT:
            if word in MEANINGS:
                texts.append([clean(meaning(books, *MEANINGS[word])), ENCYCLOPAEDIA[1]])
        result[name] = [t for t in texts if t[0]]
    return result
