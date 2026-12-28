"""Writes assets/recitation/: Maher al-Muaiqly's whole mushaf, and when each ayah starts.

usage: python3 -I tool/prepare_recitation.py FOLDER

FOLDER   where the downloads are kept: NNN.mp3, and the timings t1.json … t114.json

The sound is the murattal of mp3quran.net (recitation 102), made small enough to
ship: one voice, so one channel, in Opus at 24 kbit/s. The name ends in .ogg, which
Android's packager leaves uncompressed and can therefore play from inside the app.
"""
import concurrent.futures
import json
import pathlib
import subprocess
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets/recitation'
SOUND = 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/{:03}.mp3'
TIMES = 'https://www.mp3quran.net/api/v3/ayat_timing?surah={}&read=102'
SURAHS = range(1, 115)
kept = pathlib.Path(sys.argv[1])


def fetch(url, to):
    """Downloads once; a broken download leaves nothing behind."""
    if to.exists():
        return
    part = to.with_suffix('.part')
    request = urllib.request.Request(url, headers={'User-Agent': 'curl/8'})
    with urllib.request.urlopen(request, timeout=60) as reply, part.open('wb') as file:
        size = int(reply.headers['Content-Length'] or 0)
        while block := reply.read(1 << 20):
            file.write(block)
    if size and part.stat().st_size != size:
        raise OSError(f'{url}: {part.stat().st_size} of {size} bytes')
    part.rename(to)


def length(sound):
    """Counted, not read from the header: some of the MP3s have none, or a wrong one."""
    codec, rate, packets, *_ = subprocess.run(
        ['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'a:0', '-show_entries',
         'stream=codec_name,sample_rate,nb_read_packets', '-of', 'csv=p=0', sound],
        capture_output=True, check=True, text=True,
    ).stdout.strip().split(',')
    samples = {'opus': 960, 'mp3': 1152 if int(rate) >= 32000 else 576}[codec]
    return int(packets) * samples / int(rate)


def prepare(surah):
    sound = kept / f'{surah:03}.mp3'
    fetch(SOUND.format(surah), sound)
    small = OUT / f'{surah:03}.ogg'
    if not small.exists():
        part = kept / f'{surah:03}.ogg'
        subprocess.run(
            ['ffmpeg', '-v', 'error', '-y', '-i', sound, '-map', '0:a:0', '-map_metadata', '-1',
             '-ac', '1', '-c:a', 'libopus', '-b:a', '24k', '-vbr', 'constrained', part],
            check=True,
        )
        small.write_bytes(part.read_bytes())
        part.unlink()
    lost = abs(length(small) - length(sound))
    assert lost < 0.5, f'surah {surah}: {lost} s differ'
    return length(small)


def starts(surah):
    page = kept / f't{surah}.json'
    fetch(TIMES.format(surah), page)
    # Ayah 0 is what comes before the first: the isti'adhah or the basmalah.
    return [a['start_time'] for a in json.loads(page.read_text()) if a['ayah'] > 0]


OUT.mkdir(parents=True, exist_ok=True)
times = [starts(surah) for surah in SURAHS]
assert sum(map(len, times)) == 6236
with concurrent.futures.ThreadPoolExecutor(4) as pool:
    lengths = list(pool.map(prepare, SURAHS))
for surah, ayahs, seconds in zip(SURAHS, times, lengths):
    assert ayahs[-1] < seconds * 1000, f'surah {surah} ends before its last ayah'
(OUT / 'times.json').write_text(json.dumps(times, separators=(',', ':')) + '\n')
print(f'{sum(lengths) / 3600:.2f} h, {sum(f.stat().st_size for f in OUT.glob("*.ogg")) / 1e6:.0f} MB')
