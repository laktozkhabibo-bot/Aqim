"""Builds the site's fonts, data.js and QR code from the app's own files.

usage: python3 tool/prepare_site.py AREF_RUQAA_BOLD_WOFF2

Needs fonttools, brotli, scikit-image and segno. The words of the Names and the
adhkar are copied from assets/data, never written here.
"""
import gzip
import json
import pathlib
import re
import subprocess
import sys

import segno
from fontTools.ttLib import TTFont
from PIL import Image
from scipy.ndimage import distance_transform_edt
from skimage.measure import approximate_polygon, find_contours

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'site/public'
ICONS = {
    'sabah': 'sunny', 'masa': 'fullMoon', 'after': 'rug', 'salah': 'sitting', 'sleep': 'sleep', 'wake': 'sunClock', 'wudu': 'tap',
    'tasbih': 'handBeads', 'quran': 'rehal', 'dua': 'dua', 'hajj': 'pilgrim', 'masjid': 'mosque', 'home': 'house', 'food': 'food',
    'travel': 'travel', 'distress': 'distress', 'ruqyah': 'shield', 'sick': 'sick', 'rain': 'rain', 'misc': 'tulips', 'virtue': 'virtue',
}
# Which dhikr stands for each category: words found in it.
PICKS = {
    'sabah': 'بِكَ أَصْبَحْنَا', 'masa': 'بِكَ أَمْسَيْنَا', 'after': 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ', 'salah': 'رَبِّيَ الْعَظِيمِ',
    'sleep': 'أَمُوتُ وَأَحْيَا', 'wake': 'أَحْيَانَا بَعْدَ', 'wudu': 'التَّوَّابِينَ', 'tasbih': 'غُرِسَتْ لَهُ', 'quran': 'ٱلنَّارِ', 'dua': 'شُحَّ نَفْسِي',
    'hajj': 'لَبَّيْكَ', 'masjid': 'بَيْنَ الْأَذَانِ وَالْإِقَامَةِ', 'home': 'تَوَكَّلْتُ عَلَى اللَّهِ', 'food': 'ذَهَبَ الظَّمَأُ', 'travel': 'أَسْتَوْدِعُ اللَّهَ دِينَكَ',
    'distress': 'مِنَ الظّالِمِينَ', 'ruqyah': 'بِكَلِمَاتِ اللَّهِ التَّامَّاتِ', 'sick': 'طَهُورٌ', 'rain': 'صَيِّباً', 'misc': 'وَجَمَعَ بَيْنَكُمَا', 'virtue': 'مَثَلُ الَّذِي يَذْكُرُ',
}


MARKS = re.compile('[\u064b-\u065f\u0670\u06d6-\u06ed]')


# Fifteen Names have no short meaning of their own in the app: theirs is cut, word for
# word, from the long explanation it shows. First and last words of each cut.
CUTS = {
    'الجميل': ('سبحانه جميل بذاته', 'وأفعاله'), 'الحيي': ('وهو الحيي', 'والآخرة'), 'الرفيق': ('فالله تعالى رفيق', 'لحظة واحدة'),
    'السبوح': ('معنى سبوح: المبرأ', 'بالإلهية'), 'السيد': ('والله عز وجل هو السيد', 'عبيده'), 'الشافي': ('فالله عز وجل هو الشافي', 'والشكوك'),
    'الطيب': ('فهو سبحانه المنزه', 'طيب الثناء'), 'القابض': ('فهو القابض للأرزاق', 'والقلوب'), 'الباسط': ('فهو القابض للأرزاق', 'والقلوب'),
    'المقدم': ('فهو تعالى المقدم', 'بحكمته'), 'المؤخر': ('فهو تعالى المقدم', 'بحكمته'), 'المحسن': ('الإحسان له وصف لازم', 'ونعمة الإمداد'),
    'المعطي': ('وهو تعالى المانع المعطي', 'لما أعطى'), 'المنان': ('المنان: هو عظيم المواهب', 'العطايا والمنح'), 'الوتر': ('الوتر هو الواحد الأحد', 'ولا مثيل'),
}


def bare(text):
    return MARKS.sub('', text).replace('ٱ', 'ا')


def cut(name, text):
    """The words from the first mark to the last, letter for letter as they stand."""
    first, last = CUTS[bare(name)]
    kept = [i for i, c in enumerate(text) if not MARKS.match(c)]
    plain = ''.join(text[i] for i in kept).replace('ٱ', 'ا')
    a = plain.index(first)
    b = plain.index(last, a + (0 if last in first else len(first))) + len(last)
    end = kept[b] if b < len(kept) else len(text)
    return text[kept[a]:end].strip()


def data(name):
    return json.load(gzip.open(ROOT / f'assets/data/{name}.json.gz'))


def logo():
    """The word as one path, and the deepest point inside its strokes."""
    alpha = Image.open(ROOT / 'assets/images/logo.png').getchannel('A')
    import numpy
    ink = numpy.pad(numpy.asarray(alpha, float) / 255, 2)
    path = ''
    for line in find_contours(ink, 0.5):
        points = approximate_polygon(line, 0.35) - 2
        path += 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for y, x in points[:-1]) + 'Z'
    depth = distance_transform_edt(ink > 0.5)
    y, x = numpy.unravel_index(depth.argmax(), depth.shape)
    return {'path': path, 'x': int(x) - 2, 'y': int(y) - 2, 'r': round(float(depth.max()), 1)}


def subset(source, name, text):
    subprocess.run(['pyftsubset', source, f'--text={text}', '--layout-features=*', '--flavor=woff2', f'--output-file={OUT}/fonts/{name}.woff2'], check=True)


def main(ruqaa):
    rows = dict(re.findall(r'^  (\w+)\(\s*IconData\(\s*0x(\w+)', (ROOT / 'lib/core/icons.g.dart').read_text(), re.M))
    adhkar = []
    for group in data('azkar'):
        items = [i for s in group['sections'] for i in s['items']]
        text, times, note = min((i for i in items if bare(PICKS[group['id']]) in bare(i[0])), key=lambda i: len(i[0]))
        adhkar.append([chr(int(rows[ICONS[group['id']]], 16)), group['title'], len(items), text, times, note])
    font = TTFont(ROOT / 'assets/fonts/AqimNames.ttf')
    glyphs = sorted(c for c in font.getBestCmap())
    names = [[chr(code), n['name'], (n['brief'][0] if n.get('brief') else cut(n['name'], n['explained'][0][0])).replace(',', '،')] for code, n in zip(glyphs, data('names')['names'])]
    assert len(names) == len(glyphs) == 99 and all(len(n[2]) > 15 for n in names)
    ruling = {'logo': logo(), 'names': names, 'adhkar': adhkar}
    (OUT / 'img/logo.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="30 0 960 1024"><path fill="#fff" fill-rule="evenodd" d="{ruling["logo"]["path"]}"/></svg>\n')
    (OUT / 'data.js').write_text('const AQIM=' + json.dumps(ruling, ensure_ascii=False, separators=(',', ':')) + ';\n')
    page = ''.join((ROOT / 'site' / f).read_text() for f in ('public/index.html', 'public/qarya/index.html', 'src/main.js', 'src/planet.js', 'src/cities.js'))
    hadith = ''.join(re.findall('<blockquote>.*?</blockquote>', page))
    subset(ROOT / 'assets/fonts/Amiri-400.ttf', 'amiri', ''.join(sorted(set(''.join(a[3] for a in adhkar) + ''.join(n[1] + n[2] for n in names) + hadith))) + ' «»،.0123456789')
    subset(ROOT / 'assets/fonts/AqimNames.ttf', 'names', ''.join(chr(c) for c in glyphs))
    subset(ROOT / 'assets/fonts/AqimIcons.ttf', 'icons', ''.join(a[0] + chr(ord(a[0]) + 1) for a in adhkar))
    letters = ''.join(sorted(set(page + ''.join(a[1] + a[5] for a in adhkar) + ''.join(n[1] for n in names)) - {'\n'}))
    subset(ruqaa, 'ruqaa', letters)
    for weight in (400, 600):
        subset(ROOT / f'assets/fonts/Alexandria-{weight}.ttf', f'alexandria-{weight}', letters)
    segno.make('https://aqim.meysarasalem.workers.dev', error='m').save(str(OUT / 'img/qr.svg'), border=0, dark='#16262f', xmldecl=False, svgclass=None, lineclass=None, omitsize=True)
    for f in sorted((OUT / 'fonts').iterdir()):
        print(f.name, f.stat().st_size)
    for a in adhkar:
        print(a[1], a[2], a[4], a[3][:100], '|', a[5][:80])
    print(ruling['logo']['x'], ruling['logo']['y'], ruling['logo']['r'], len(ruling['logo']['path']))
    for n in names:
        if bare(n[1]) in CUTS:
            print(n[1], '|', n[2])


main(sys.argv[1])
