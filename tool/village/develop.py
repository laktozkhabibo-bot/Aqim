"""Cleans the baked light of its grain and writes the pictures the site loads. usage: develop.py OUT SITE_DIR [HOUR…]"""
import json, os, sys
import numpy as np, bpy
from PIL import Image
O, P = sys.argv[1] + '/', sys.argv[2] + '/'; os.makedirs(P, exist_ok=True); sc = {}; HOURS = sys.argv[3:] or ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'shuruq']; EXR = O + f'clean-{HOURS[0]}.exr'
def clean(a):
    h, w = a.shape[:2]; bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; im = bpy.data.images.new('i', w, h, float_buffer=True, is_data=True); im.pixels.foreach_set(np.concatenate([a, np.ones((h, w, 1), 'f4')], 2).astype('f4').ravel()); im.update()
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(c); s.camera = c; s.render.resolution_x, s.render.resolution_y = w, h; s.render.engine = 'CYCLES'; s.render.compositor_device = 'CPU'; s.render.compositor_denoise_device = 'CPU'; s.cycles.samples = 1; s.view_settings.view_transform = 'Raw'
    t = bpy.data.node_groups.new('n', 'CompositorNodeTree'); s.compositing_node_group = t; n = t.nodes.new('CompositorNodeImage'); n.image = im; d = t.nodes.new('CompositorNodeDenoise'); g = t.nodes.new('NodeGroupOutput'); t.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor'); t.links.new(n.outputs[0], d.inputs[0]); t.links.new(d.outputs[0], g.inputs[0])
    s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_depth = '32'; s.render.image_settings.color_mode = 'RGB'; s.render.filepath = EXR; bpy.ops.render.render(write_still=True); q = bpy.data.images.load(EXR); b = np.empty(w * h * q.channels, 'f4'); q.pixels.foreach_get(b); return b.reshape(h, w, -1)[..., :3]
for n in HOURS:
    for part in ('wall', 'ground'):
        f = O + f'lm-{part}-{n}.npy'
        if not os.path.exists(f): continue
        a = np.load(f).astype('f4'); b = clean(a)
        if part == 'wall': # colour runs over the empty places, so no dark line shows at a seam
            from scipy.ndimage import distance_transform_edt
            hole = a.sum(2) <= 0; i = distance_transform_edt(hole, return_distances=False, return_indices=True); b = np.where(hole[..., None], a[i[0], i[1]], b)
        k = float(np.percentile(b, 99.8)); q = np.sqrt((b / k).clip(0, 1)); q = q * 255 + np.random.default_rng(1).uniform(-.5, .5, q.shape); im = Image.fromarray(q[::-1].clip(0, 255).round().astype('u1')); im.save(P + f'{part}-{n}.webp', quality=82, method=6); im.resize((im.width // 2, im.height // 2), 1).save(P + f'{part}-{n}-m.webp', quality=80, method=6); sc[f'{part}-{n}'] = round(k, 3)
json.dump(sc, open(O + f'scale-{HOURS[0]}.json', 'w')); os.remove(EXR)
import glob; every = {k: v for f in glob.glob(O + 'scale-*.json') for k, v in json.load(open(f)).items()}; json.dump(every, open(O + 'scales.json', 'w'), indent=1, sort_keys=True); print(sc)
