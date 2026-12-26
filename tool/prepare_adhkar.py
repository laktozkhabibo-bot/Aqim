"""Builds assets/data/adhkar.txt: short dhikr, each copied from a hadith in the app.

usage: python3 -I tool/prepare_adhkar.py
"""
import gzip
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIPPED = re.compile('[\u064b-\u0652\u0670\u0640،؛:.!«»"]')
WANTED = """
4201 سبحان الله وبحمده
4201 سبحان الله العظيم
6211 سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر
3504 لا حول ولا قوة إلا بالله
4826 أستغفر الله وأتوب إليه
5377 اللهم صل على محمد وعلى آل محمد
3142 يا مقلب القلوب ثبت قلبي على دينك
3518 اللهم أعني على ذكرك وشكرك وحسن عبادتك
5508 سبحان الله وبحمده، عدد خلقه ورضا نفسه وزنة عرشه ومداد كلماته
3596 اللهم إني أسألك الهدى والتقى والعفاف والغنى
65910 اللهم اغفر لي، وارحمني، واهدني، وعافني، وارزقني
65287 حسبنا الله ونعم الوكيل
5507 سبحان الله وبحمده
6272 لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير
4817 رب اغفر لي
65906 رضيت بالله ربا، وبالإسلام دينا، وبمحمد رسولا
5932 أعوذ بكلمات الله التامات من شر ما خلق
4828 الحمد لله حمدا كثيرا طيبا مباركا فيه
"""


def folded(text):
    kept = [(re.sub('[أإآ]', 'ا', c), i) for i, c in enumerate(text) if not SKIPPED.match(c)]
    return ''.join(c for c, _ in kept), [i for _, i in kept]


def main():
    items = json.load(gzip.open(ROOT / 'assets/data/hadith.json.gz'))['items']
    texts = {str(h['id']): h['text'] for h in items}
    lines = []
    for row in WANTED.strip().splitlines():
        number, wanted = row.split(' ', 1)
        candidates = [number, *(k for k in texts if k != number)]
        needle = folded(wanted)[0]
        for key in candidates:
            plain, origin = folded(texts[key])
            at = plain.find(needle)
            if at >= 0:
                break
        else:
            raise SystemExit(f'not found: {wanted}')
        end = origin[at + len(needle)] if at + len(needle) < len(origin) else len(texts[key])
        found = re.sub(r'\s+', ' ', texts[key][origin[at]:end]).strip(' ،؛:.!«»"')
        if found not in [line.split('|')[0] for line in lines]:
            lines.append(f'{found}|{key}')
    (ROOT / 'assets/data/adhkar.txt').write_text('\n'.join(lines))
    print('\n'.join(lines))


main()
