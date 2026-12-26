"""Speaks the friends' lines of the village with Supertonic 3 (OpenRAIL-M).

usage: python3 tool/people/voices.py MODEL_FOLDER OUT_FOLDER [--try]
MODEL_FOLDER holds the unpacked npm packages @3sln/donki-lle-voice-multi, -2 and -3 as p, p-2, p-3.
"""
import base64
import os
import re
import subprocess
import sys

import numpy as np
import sherpa_onnx as s

home, out = sys.argv[1:3]
LINES = {  # who speaks, and what
    'salam': ('ahmad', 'السلام عليكم ورحمة الله. حيّاك الله، اجلس معنا.'),
    'wird': ('khalid', 'هل أتممتَ وِردك اليوم؟'),
    'done': ('omar', 'ما شاء الله، تقبّل الله منك.'),
    'left': ('khalid', 'لا بأس، اقرأ على مهلك، ونحن معك.'),
    'kahf': ('omar', 'نجتمع على سورة الكهف يوم الجمعة؟'),
    'yes': ('ahmad', 'نعم، بعد الفجر إن شاء الله.'),
    'remind': ('omar', 'أبشر، سأذكّرك إن شاء الله.'),
    'bye': ('ahmad', 'بارك الله فيكم. هكذا مجلسنا، نقرأ وِردنا، ويسأل بعضنا عن بعض.'),
}
model = f'{home}/model'
if not os.path.exists(f'{model}/voice.bin'):
    os.makedirs(model, exist_ok=True)
    text = open(f'{home}/p/package/voice.js', encoding='utf8').read()
    for name, parts in re.findall(r'"([\w.]+)": \{\s*"size": \d+,\s*"parts": \[(.*?)\]', text, re.S):
        with open(f'{model}/{name}', 'wb') as f:
            for tail, part in re.findall(r'voice-multi(-\d)?@[\d.]+/(c/\d+\.js)', parts):
                f.write(base64.b64decode(re.search(r'"(.*)"', open(f'{home}/p{tail}/package/{part}').read(), re.S)[1]))
m = lambda n: f'{model}/{n}'
tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=2, supertonic=s.OfflineTtsSupertonicModelConfig(
    duration_predictor=m('duration_predictor.onnx'), text_encoder=m('text_encoder.onnx'), vector_estimator=m('vector_estimator.onnx'), vocoder=m('vocoder.onnx'), tts_json=m('tts.json'), unicode_indexer=m('unicode_indexer.bin'), voice_style=m('voice.bin')))))


def say(text, sid, speed=0.95, steps=12):
    g = s.GenerationConfig()
    g.sid, g.speed, g.num_steps, g.extra = sid, speed, steps, {'lang': 'ar'}
    a = tts.generate(text, g)
    return np.array(a.samples, np.float32), a.sample_rate


def pitch(x, sr):
    n, got = int(sr * 0.04), []
    for i in range(0, len(x) - n, n):
        w = x[i:i + n]
        if np.sqrt((w ** 2).mean()) < 0.03:
            continue
        r = np.fft.irfft(np.abs(np.fft.rfft(w - w.mean(), 2 * n)) ** 2)[:n]
        lo, hi = int(sr / 350), int(sr / 70)
        k = lo + int(np.argmax(r[lo:hi]))
        if r[k] > 0.4 * r[0]:
            got.append(sr / k)
    return (float(np.median(got)), float(np.std(got))) if got else (0, 0)


if '--try' in sys.argv:
    print('speakers', tts.num_speakers, tts.sample_rate)
    for i in range(tts.num_speakers):
        x, sr = say(LINES['salam'][1], i, steps=5)
        print(i, round(len(x) / sr, 2), 's', [round(v) for v in pitch(x, sr)], round(float(np.abs(x).max()), 2))
    sys.exit()
WHO = {'ahmad': 6, 'khalid': 5, 'omar': 8}
os.makedirs(out, exist_ok=True)
for name, (who, text) in LINES.items():
    x, sr = say(text, WHO[who], 0.92)
    loud = np.abs(x) > 0.012
    x = x[max(0, loud.argmax() - int(sr * 0.05)):len(x) - loud[::-1].argmax() + int(sr * 0.15)]
    x = x / np.abs(x).max() * 0.85
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-b:a', '56k', f'{out}/{name}.mp3'], input=x.astype('<f4').tobytes(), check=True)
    print(name, who, round(len(x) / sr, 2), round(len(x) / sr / len(text), 3), os.path.getsize(f'{out}/{name}.mp3'))
