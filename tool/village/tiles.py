"""Makes the village's surfaces from Poly Haven photographs (CC0). usage: python3 -I tiles.py TEXTURES SITE_DIR"""
import os, sys
import numpy as np
from PIL import Image
T, P = sys.argv[1] + '/', sys.argv[2] + '/'; os.makedirs(P, exist_ok=True)
def load(n, m, s): return np.asarray(Image.open(f'{T}{n}/{m}.jpg').convert('RGB').resize((s, s), 1), 'f4') / 255
def save(a, n, q): Image.fromarray((a.clip(0, 1) * 255).round().astype('u1')).save(P + n, quality=q, method=6); print(n, os.path.getsize(P + n) >> 10)
for name, src, s, target in (('clay', 'clay_plaster', 1024, None), ('stone', 'rustic_stone_wall_02', 1024, None), ('wood', 'old_planks_02', 512, None), ('dirt', 'brown_mud_dry', 1024, (.52, .41, .29)), ('lawn', 'leafy_grass', 1024, None)):
    c = load(src, 'Diffuse', s) ** 2.2 * load(src, 'AO', s)
    if name == 'clay': g = c.mean(2, keepdims=True); c = g / g.mean() * .5 * (1 + .25 * (c / c.mean((0, 1)) / (g / g.mean()) - 1)) # its pattern only; the colour is given where it is used
    if target: c = c / c.mean((0, 1)) * np.array(target) ** 1.0 * .62
    print(name, c.mean((0, 1))); save(c ** (1 / 2.2), name + '.webp', 80)
    if name in ('clay', 'stone', 'dirt'): save(load(src, 'nor_gl', s // (1 if name != 'dirt' else 2)), name + '-n.webp', 78)
