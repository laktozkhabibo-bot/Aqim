"""Writes assets/data/reciters.json and recitation_sizes.json: the complete recitations this mushaf can follow.

usage: python3 -I tool/prepare_reciters.py RECITERS_JSON

RECITERS_JSON   https://www.mp3quran.net/api/v3/reciters?language=ar

The app reads the same format from the site, to learn of new reciters.
"""
import concurrent.futures
import json
import pathlib
import sys
import time
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
HAFS = 1

reciters = []
for reciter in json.loads(pathlib.Path(sys.argv[1]).read_text())['reciters']:
    whole = [
        {key: moshaf[key] for key in ('id', 'name', 'rewaya_id', 'server', 'surah_total')}
        for moshaf in reciter['moshaf']
        if moshaf['rewaya_id'] == HAFS and moshaf['surah_total'] == 114
    ]
    if whole:
        reciters.append({'name': reciter['name'], 'moshaf': whole})
(ROOT / 'assets/data/reciters.json').write_text(
    json.dumps({'reciters': reciters}, ensure_ascii=False, separators=(',', ':')) + '\n'
)


def size(url):
    request = urllib.request.Request(url, method='HEAD', headers={'User-Agent': 'curl/8'})
    for wait in (1, 3, 9, None):
        try:
            return int(urllib.request.urlopen(request, timeout=20).headers['Content-Length'])
        except OSError:
            if wait is None:
                raise
            time.sleep(wait)


# How many megabytes each one is, to tell before downloading it.
whole = [moshaf for reciter in reciters for moshaf in reciter['moshaf']]
with concurrent.futures.ThreadPoolExecutor(12) as pool:
    sizes = {
        moshaf['id']: pool.map(size, [f'{moshaf["server"]}{surah:03}.mp3' for surah in range(1, 115)])
        for moshaf in whole
    }
    megabytes = {key: round(sum(each) / 1e6) for key, each in sizes.items()}
(ROOT / 'assets/data/recitation_sizes.json').write_text(json.dumps(megabytes, separators=(',', ':')))
