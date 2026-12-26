"""Shrinks the people's pictures for the web, and dresses the young one in the village's colours.
usage: python3 tool/people/textures.py ROCKETBOX_FOLDER OUT_FOLDER"""
import glob, sys
import numpy as np
from PIL import Image, ImageFilter
RB, out = sys.argv[1:3]
for number, name in (('15', 'ahmad'), ('19', 'khalid'), ('17', 'omar')):
    for f in sorted(glob.glob(f'{RB}/Assets/Avatars/Adults/Male_Adult_{number}/Textures/*.tga')):
        part, kind = f[:-4].split('_')[-2:]
        if kind == 'specular': continue
        im = Image.open(f).convert('RGB')
        if name == 'omar' and part == 'body' and kind == 'color':
            a = np.asarray(im).astype(float); hi, lo = a.max(2), a.min(2)
            h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w] / h
            jeans = (y < .432) & ((x < .30) | (x > .70))
            blue = np.clip(((hi - lo) / (hi + 8) - .28) / .25, 0, 1) * (a[..., 2] >= hi - 1) * ~jeans  # the jacket's bright blue becomes earth
            blue = np.asarray(Image.fromarray((blue * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2)))[..., None] / 255
            a = a * (1 - blue) + (hi[..., None] / 150 * np.array([124, 97, 66])).clip(0, 255) * blue
            a[int(.497 * h):int(.519 * h), int(.518 * w):int(.566 * w)] = a[int(.512 * h), int(.505 * w)]  # no maker's name on it
            im = Image.fromarray(a.clip(0, 255).astype('uint8'))
        side = 1024 if (part, kind) != ('keffiyeh', 'normal') else 512
        im.resize((side, side), Image.LANCZOS).save(f'{out}/{name}-{part}-{"n" if kind == "normal" else "c"}.webp', quality=82 if kind == 'color' else 74, method=6)
