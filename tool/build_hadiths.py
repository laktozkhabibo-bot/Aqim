"""Packs HadeethEnc's Arabic CSV for the app. Text is copied unmodified.

Usage: build_hadiths.py ar.csv assets/data/hadith.json.gz
Download the CSV from https://hadeethenc.com/ar/browse/download/ar/csv
"""
import csv
import gzip
import hashlib
import json
import re
import sys
from collections import Counter

csv.field_size_limit(10**9)
source, target = sys.argv[1:]
rows = list(csv.reader(open(source, encoding="utf-8-sig")))
version = re.search(r"\((v[\d.]+)\)", rows[0][0]).group(1)
rows = [dict(zip(rows[1], r)) for r in rows[2:] if len(r) == len(rows[1])]
print(Counter(r["grade"] for r in rows).most_common(12))
kept = [
    r for r in rows
    if r["grade"].strip() == "صحيح" and r["hadith_text"].strip() and len(r["explanation"].strip()) > 40
]
# A fixed shuffle, so consecutive days differ in topic and every phone agrees.
kept.sort(key=lambda r: hashlib.sha256(r["id"].encode()).hexdigest())
items = [
    {
        "id": r["id"],
        "title": r["title"],
        "text": r["hadith_text"],
        "attribution": r["takhrij"],
        "grade": r["grade"],
        "explanation": r["explanation"],
        "words": r["word_meanings"] if len(r["word_meanings"].strip(". ")) > 1 else "",
        "hints": [h for h in r["benefits"].split("\n") if h.strip()],
    }
    for r in kept
]
data = {"source": f"موسوعة الأحاديث النبوية HadeethEnc.com، الإصدار {version}", "items": items}
with open(target, "wb") as out:
    out.write(gzip.compress(json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode(), 9, mtime=0))
print(version, len(items), Counter(i["attribution"] for i in items).most_common(6))
