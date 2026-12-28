"""Writes assets/data/reciters.json: the complete recitations this mushaf can follow.

usage: python3 -I tool/prepare_reciters.py RECITERS_JSON

RECITERS_JSON   https://www.mp3quran.net/api/v3/reciters?language=ar

The app reads the same format from the site, to learn of new reciters.
"""
import json
import pathlib
import sys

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
