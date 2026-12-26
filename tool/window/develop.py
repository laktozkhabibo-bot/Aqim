"""Turns the rendered hours into the pictures of the page.
usage: develop.py RENDERS OUT SCREEN.webp   (needs scene.py's OUTs named HOUR-PART.png)"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
R, O, SCREEN = sys.argv[1:]; P = json.load(open(f'{R}/place.json')); HOURS = 'isha fajr dhuhr asr maghrib'.split()


def blur(n, s):
    """The garden is out of focus; softened here, so its leaves carry no grain."""
    k = np.arange(-int(3 * s) - 1, int(3 * s) + 2); w = np.exp(-(k / s) ** 2 / 2); w /= w.sum(); m = len(k) // 2; n = np.pad(n, ((m, m), (m, m), (0, 0)), 'edge')
    n = sum(a * n[m + j:n.shape[0] - m + j] for a, j in zip(w, k)); return sum(a * n[:, m + j:n.shape[1] - m + j] for a, j in zip(w, k))


def keep(im, name, q, small):
    im.save(f'{O}/{name}.webp', quality=q, method=6, alpha_quality=90); im.resize((round(im.width * small), round(im.height * small)), 1).save(f'{O}/{name}-m.webp', quality=q - 4, method=6, alpha_quality=88)


SKY = {'isha': ((6, 13, 28), (29, 48, 73)), 'fajr': ((22, 38, 68), (170, 116, 108)), 'dhuhr': ((36, 105, 184), (190, 220, 242)), 'asr': ((62, 114, 172), (251, 217, 166)), 'maghrib': ((47, 76, 119), (247, 160, 97))}
LAMP = {'isha': 1, 'fajr': .8, 'dhuhr': 0, 'asr': 0, 'maghrib': .85}
lamp = Image.open(f'{R}/lamp-room.png').convert('RGBA'); a = np.asarray(lamp).astype('f4') / 255; lampf = a[..., :3] * a[..., 3:]; keep(Image.fromarray((lampf * 255).astype('u1')), 'lamp', 84, .62)
for h in HOURS:
    room = Image.open(f'{R}/{h}-room.png'); keep(room, f'room-{h}', 86, .62)
    g = np.asarray(Image.open(f'{R}/{h}-garden.png').convert('RGBA')).astype('f4') / 255; g[..., :3] *= g[..., 3:]; g = blur(g, g.shape[1] / P['size'][0] / 38); im = np.concatenate([g[..., :3] / np.maximum(g[..., 3:], 1e-3), g[..., 3:]], 2)
    im = Image.fromarray((im * 255).clip(0, 255).astype('u1')); im.save(f'{O}/garden-{h}.webp', quality=82, method=6, alpha_quality=92); im.resize((im.width // 2, im.height // 2), 1).save(f'{O}/garden-{h}-m.webp', quality=78, method=6, alpha_quality=90)
    # the same hour as one still picture, for a browser that cannot draw
    f = np.asarray(room).astype('f4') / 255; H, W = f.shape[:2]; t, b = [np.array(c) / 255 for c in SKY[h]]; y = np.linspace(0, 1, H)[:, None, None]; c = (t + (b - t) * (y / .6).clip(0, 1)) * np.ones((1, W, 1)); x0, y0 = round(P['garden'][0] * W), round(P['garden'][1] * H)
    x1, y1 = round(P['garden'][2] * W), round(P['garden'][3] * H); G = np.stack([np.asarray(Image.fromarray((g[..., i] * 255).clip(0, 255).astype('u1')).resize((x1 - x0, y1 - y0), 1)) for i in range(4)], -1) / 255
    if h in ('isha', 'fajr'):
        yy, xx = np.mgrid[:H, :W]; mx, my = (.315 + .88) / 3.12 * W, (1.30 - .90) / 1.52 * H; d = np.hypot(xx - mx, yy - my); r = .037 / 3.12 * W; c += (.42 * np.clip(1 - d / (r * 5.5), 0, 1) ** 2.4)[..., None] * np.array([.87, .9, .96]); m = np.clip(r - d + .5, 0, 1)[..., None]; c = c * (1 - m) + m * np.array([.95, .945, .9])
        rn = np.random.default_rng(4)
        for _ in range(160): sx, sy = int(rn.uniform(x0, x1)), int(rn.uniform(y0, y0 + (y1 - y0) * .7)); c[sy:sy + 2, sx:sx + 2] += rn.uniform(.1, .6)
    s = c[y0:y1, x0:x1]; s[:] = s * (1 - G[..., 3:]) + G[..., :3]; c = c * (1 - f[..., 3:]) + f[..., :3] * f[..., 3:]; c = 1 - (1 - c) * (1 - lampf * LAMP[h]); still = Image.fromarray((c * 255).clip(0, 255).astype('u1')); still.resize((1700, round(1700 * H / W)), 1).save(f'{O}/still-{h}.jpg', quality=80, optimize=True, progressive=True)
    if h == 'isha':
        a, b, c1, d = P['screen']; box = [round(a * W), round(b * H), round(c1 * W), round(d * H)]; s = Image.open(SCREEN).convert('RGB').resize((box[2] - box[0], box[3] - box[1]), 1); m = Image.new('L', (s.width * 4, s.height * 4)); ImageDraw.Draw(m).rounded_rectangle([0, 0, m.width - 1, m.height - 1], round(.054 / 3.12 * W * 4), fill=255); still.paste(s, box[:2], m.resize(s.size, 1))
        still.resize((2000, round(2000 * H / W)), 1).save(f'{O}/last.jpg', quality=82, optimize=True, progressive=True); w = round(H * 1200 / 630); still.crop((0, 0, w, H)).resize((1200, 630), 1).save(f'{O}/share.jpg', quality=86)
for n, w, h, x in (('tea-maghrib', 900, 1200, .54), ('beads-asr', 640, 800, .42)):
    n, hh = n.split('-'); im = Image.open(f'{R}/{hh}-{n}.png').convert('RGB'); cw = round(im.height * w / h); l = round((im.width - cw) * x); im.crop((l, 0, l + cw, im.height)).resize((w, h), 1).save(f'{O}/{n}.webp', quality=84, method=6)
