"""Builds the village in Blender and writes what the site needs. usage: python3 build.py OUT"""
import gzip, json, math, os, sys, time
import numpy as np, bpy
from mathutils import Matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import layout, solids, plants
OUT = sys.argv[1] + '/'; T0 = time.time()
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; B = lambda v: np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)  # site axes to Blender's
CLAY, STONE, WOOD, PANE, METAL, WHITE, DOOR = range(7)


def add(name, v, f, mat=0, tint=.5, target=None):
    if name not in ('face', 'frame'): # turned outwards
        a, b, c = [np.asarray(v, float)[np.asarray(f)[:, k]] - np.mean(v, 0) for k in range(3)]
        if np.einsum('ij,ij->', a, np.cross(b, c)) < 0: f = np.asarray(f)[:, ::-1]
    if name in ('house', 'wall', 'gate'): # nothing under the ground
        f = np.asarray(f); v = np.asarray(v, float); f = f[(v[f, 1] - layout.height(v[f, 0], v[f, 2])).max(1) > -.18]; u, i = np.unique(f, return_inverse=True); v, f = v[u], i.reshape(-1, 3)
    m = bpy.data.meshes.new(name); m.from_pydata(B(np.asarray(v, float)).tolist(), [], np.asarray(f).tolist()); o = bpy.data.objects.new(name, m); sc.collection.objects.link(o)
    if target and len(f) > target:
        d = o.modifiers.new('d', 'DECIMATE'); d.ratio = target / len(f); dg = bpy.context.evaluated_depsgraph_get(); n = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = n; m = n
    for p in m.polygons: p.use_smooth = True
    m.attributes.new('mat', 'FLOAT', 'POINT').data.foreach_set('value', np.full(len(m.vertices), mat, 'f4')); m.attributes.new('tint', 'FLOAT', 'POINT').data.foreach_set('value', np.full(len(m.vertices), tint, 'f4'))
    a = m.attributes.new('own', 'FLOAT_VECTOR', 'POINT'); return o


def own(o, uvw): o.data.attributes['own'].data.foreach_set('vector', np.asarray(uvw, 'f4').ravel())


def outline(w, h, n=9):
    """The pointed arch of solids.arch as points, from the foot up and round."""
    s = h - w * .62; r = w * .86; c = r - w / 2; top = math.acos(c / r); right = [(-c + r * math.cos(top * i / n), s + r * math.sin(top * i / n)) for i in range(n + 1)]
    return [(w / 2, 0)] + right + [(-x, y) for x, y in right[-2::-1]] + [(-w / 2, 0)]


stands, lamps, finials = [], [], []; rot = lambda q: np.array([[math.cos(q), 0, math.sin(q)], [0, 1, 0], [-math.sin(q), 0, math.cos(q)]])


def opening(what, at, q, w, h, tint, frame=.07):
    """A window or a door set in its hole: a face, and a wooden frame around it."""
    R = rot(q); o = np.array(outline(w - .02, h - .01)); k = len(o); inner = o * [1 - 2 * frame / w, 1] ; inner[:, 1] = np.where(o[:, 1] > 0, o[:, 1] - frame, frame if what == 'window' else 0)
    face = np.vstack([[0, h * .45], inner]); v = np.column_stack([face, np.full(len(face), -.20)]); f = [(0, i, i + 1) for i in range(1, k)] + [(0, k, 1)]
    a = add('face', v @ R.T + at, f, PANE if what == 'window' else DOOR, tint); own(a, np.column_stack([face[:, 0], face[:, 1], np.full(len(face), w)]))
    v = np.vstack([np.column_stack([o, np.full(k, -.11)]), np.column_stack([inner, np.full(k, -.11)]), np.column_stack([inner, np.full(k, -.21)])]); f = []
    for i in range(k if what == 'window' else k - 1): j = (i + 1) % k; f += [(i, j, k + j), (i, k + j, k + i), (k + i, k + j, 2 * k + j), (k + i, 2 * k + j, 2 * k + i)]
    b = add('frame', v @ R.T + at, f, WOOD, tint); own(b, np.column_stack([v[:, 0] + v[:, 2], v[:, 1], np.zeros(len(v))]))
    for p in b.data.polygons: p.use_smooth = False


def rod(a, b, r, sides=8, mat=WOOD, tint=.5):
    a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d); d /= L; x = np.cross(d, [0, 1, .01] if abs(d[1]) < .9 else [1, 0, 0]); x /= np.linalg.norm(x); y = np.cross(d, x); V, F, U = [], [], []
    for i, p in enumerate((a, b)):
        for k in range(sides): w = 2 * math.pi * k / sides; V.append(p + (x * math.cos(w) + y * math.sin(w)) * r); U.append((k / sides * 2 * math.pi * r, i * L, 0))
    V += [b]; U += [(0, L, 0)]
    for k in range(sides): j = (k + 1) % sides; F += [(k, j, sides + j), (k, sides + j, sides + k), (sides + k, sides + j, 2 * sides)]
    o = add('rod', V, F, mat, tint); own(o, U)


rng = np.random.default_rng(3)
for i, (kind, off, z, turn, w, d, h) in enumerate(layout.HOUSES):
    x = float(layout.path(z)) + off; slope = -math.degrees(math.atan2(float(layout.path(z + 1) - layout.path(z - 1)), 2)) * (-1); q = math.radians(turn); R = rot(q)
    corners = np.array([[a * w / 2, 0, b * d / 2] for a in (-1, 0, 1) for b in (-1, 0, 1)]) @ R.T; y = float(layout.height(x + corners[:, 0], z + corners[:, 2]).min()) + .02
    (v, f), ops = solids.house(kind, w, d, h, i + 3); near = abs(off) < 20; tint = float(rng.uniform(0, 1)); at = np.array([x, y, z])
    add('house', v @ R.T + at, f, WHITE if kind == 'mosque' else CLAY, tint, 16000 if kind == 'mosque' else (4600 if near else 2200)); stands.append((x, z, w, d, q))
    for n, (what, a, b, c, t, ow, oh) in enumerate(ops):
        p = np.array([a, b, c]) @ R.T + at
        if what in ('door', 'window'): opening(what, p, q + math.radians(t), ow, oh, tint)
        elif what == 'finial': finials.append([*p, ow])
        else: lamps.append([*p, 2.2, 0])
        if what == 'door' and near: # a lantern beside the door, on an iron arm
            s = np.array([.95 if kind != 'mosque' else 1.6, 2.25, .06]) + [a, b, c]; e = s + [0, .12, .42]; g = lambda u: np.array(u) @ R.T + at
            rod(g(s), g(e), .014, 5, METAL); lamps.append([*(g(e) - [0, .30, 0]), 1, 1])
    if kind in ('cube', 'two', 'vault') :
        for k in range(5 if kind != 'vault' else 0):
            a = (k - 2) * w * .19; g = lambda u: np.array(u) @ R.T + at; rod(g([a, h - .32, d / 2 - .3]), g([a, h - .33, d / 2 + .42]), .062, 8, WOOD, tint)
for z, w, h in layout.ARCHES:
    x = float(layout.path(z)); y = float(layout.height(x, z)); q = math.atan2(float(layout.path(z + 1) - layout.path(z - 1)), 2); v, f = solids.gateway(w, h, 1.6 if z > -150 else 4.4, 14 if z > -150 else 13.2); add('gate', v @ rot(q).T + [x, y, z], f, CLAY, .7, 6000)
    lamps.append([x, y + h - .75, z, 1.5, 2]); rod([x, y + h + .05, z], [x, y + h - .5, z], .01, 4, METAL)
for i, (z0, z1, off, h) in enumerate(layout.WALLS):
    zs = np.arange(z0, z1 - .1, -1.5); xs = layout.path(zs) + off; ys = layout.height(xs, zs); smooth = i == 2
    v, f = solids.wall(np.column_stack([xs, ys, zs]), h, .62 if smooth else .46, .015 if smooth else .03, i, smooth); add('wall', v, f, STONE, .5, int(len(zs) * 520))
# the round seat of stone under the great tree
tx, tz, ts = layout.TREES[0]; ty = float(layout.height(tx, tz)); a = np.linspace(0, 2 * np.pi, 25); v, f = solids.wall(np.column_stack([tx + 1.75 * np.cos(a), 0 * a + ty, tz + 1.75 * np.sin(a)]), .52, .62, .02, 21, True); add('wall', v, f, STONE, .6, 9000)
# a flat-topped rock on the crest, where the phone stands at sunrise
RX, RZ = float(layout.path(-372)) - .85, -373.15; ry = float(layout.height(RX, RZ)); v, f = solids.wall([(RX - .25, ry, RZ), (RX + .2, ry, RZ - .1)], 1.02, .95, .10, 41, True); add('wall', v, f, STONE, .7, 2600); v, f = solids.wall([(RX - .7, ry, RZ - .75), (RX - .2, ry, RZ - .95)], .62, 1.0, .14, 47); add('wall', v, f, STONE, .2, 2000)
# clay jars by the doors, and a well in the square
def lathe(at, prof, sides, mat, tint, s=1):
    V = [[r * s * math.cos(2 * math.pi * k / sides), y * s, r * s * math.sin(2 * math.pi * k / sides)] for r, y in prof for k in range(sides)]; F = []
    for i in range(len(prof) - 1):
        for k in range(sides): a, b = i * sides + k, i * sides + (k + 1) % sides; F += [(a, a + sides, b), (b, a + sides, b + sides)]
    add('jar', np.array(V) + at, F, mat, tint)
JAR = [(.12, 0), (.2, .06), (.29, .22), (.31, .36), (.26, .52), (.15, .62), (.12, .68), (.16, .74), (.17, .76), (.13, .75), (.10, .68), (.10, .5)]; BOWL = [(.14, 0), (.22, .03), (.33, .2), (.36, .3), (.33, .31), (.29, .2), (.1, .08), (0, .07)]
for i, (kind, off, z, turn, w, d, h) in enumerate(layout.HOUSES):
    if abs(off) > 20 or kind == 'mosque': continue
    x = float(layout.path(z)) + off; R = rot(math.radians(turn))
    for k in range(rng.integers(1, 4)): p = np.array([rng.choice([-1, 1]) * w * rng.uniform(.33, .46) , 0, d / 2 + .42 + .1 * k + k * .32]) @ R.T + [x, 0, z]; p[1] = layout.height(p[0], p[2]) - .02; lathe(p, JAR if rng.random() < .7 else BOWL, 16, CLAY, 1.0, rng.uniform(.7, 1.35))
WX, WZ = float(layout.path(-124)) + 4.4, -124.; wy = float(layout.height(WX, WZ)); v, f = solids.wall(np.column_stack([WX + .85 * np.cos(a), 0 * a + wy, WZ + .85 * np.sin(a)]), .82, .34, .02, 31, True); add('wall', v, f, STONE, .4, 3600)
for s in (-1, 1): rod([WX + s * 1.0, wy, WZ], [WX + s * .92, wy + 2.2, WZ], .06, 8, WOOD, .3)
rod([WX - 1.15, wy + 2.1, WZ], [WX + 1.15, wy + 2.1, WZ], .055, 8, WOOD, .3); rod([WX, wy + 2.1, WZ], [WX, wy + .9, WZ], .012, 5, WOOD, .8); lathe(np.array([WX, wy + .62, WZ]), [(.09, 0), (.13, .02), (.16, .28), (.15, .28), (.0, .05)], 12, WOOD, .5)
print('solids', round(time.time() - T0), flush=True)
objs = [o for o in sc.objects]
for o in sc.objects: o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); vil = bpy.context.object; vil.name = 'village'
m = vil.data; uv = m.uv_layers.new(name='light'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.0008, area_weight=0, scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin_method='FRACTION', margin=.0009, rotate=True, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
_u = np.empty(len(m.loops) * 2, 'f4'); m.uv_layers['light'].data.foreach_get('uv', _u); _u = _u.reshape(-1, 2); _s = np.array([p.loop_start for p in m.polygons]); _e = [_u[_s + k] for k in range(3)]; print('atlas used', round(float(np.abs((_e[1] - _e[0])[:, 0] * (_e[2] - _e[0])[:, 1] - (_e[1] - _e[0])[:, 1] * (_e[2] - _e[0])[:, 0]).sum() / 2), 3), _u.min(), _u.max())
print('unwrapped', len(m.vertices), len(m.polygons), round(time.time() - T0), flush=True)
# trees that stand still while the light is baked
pP, pN, pA = plants.palm(); tV, tF, lP, lN, lA = plants.tree()
def still(name, v, f): m = bpy.data.meshes.new(name); m.from_pydata(B(np.asarray(v, float)).tolist(), [], np.asarray(f).tolist()); return m
mp = still('fronds', pP, np.arange(len(pP)).reshape(-1, 3)); ml = still('leaves', lP, np.arange(len(lP)).reshape(-1, 3)); mt = still('limbs', tV, tF); palms = []; trees = []
def put(name, mesh, at, s, turn): o = bpy.data.objects.new(name, mesh); o.location = (at[0], -at[2], at[1]); o.scale = (s, s, s); o.rotation_euler = (0, 0, turn); sc.collection.objects.link(o)
trunks = [plants.trunk(1, k) for k in range(3)]
for i, (off, z, h) in enumerate(layout.PALMS):
    x = float(layout.path(z)) + off; y = float(layout.height(x, z)) - .1; turn = float(rng.uniform(0, 6.28)); V, F, top = plants.trunk(h, i + 1); mm = still('trunk', V, F); c, s = math.cos(turn), math.sin(turn); put('trunk', mm, (x, y, z), 1, turn)
    t = np.array([top[0] * c + top[2] * s, h, -top[0] * s + top[2] * c]); size = float(rng.uniform(.9, 1.15)); put('fronds', mp, np.array([x, y, z]) + t, size, turn); palms.append([x, y, z, h, turn, size, float(top[0] / h), float(top[2] / h)])
for off, z, s in layout.TREES:
    x = float(layout.path(z)) + off if off != layout.TREES[0][0] else off; y = float(layout.height(x, z)) - .05; turn = float(rng.uniform(0, 6.28)); put('limbs', mt, (x, y, z), s, turn); put('leaves', ml, (x, y, z), s, turn); trees.append([x, y, z, s, turn])
# the ground: one grid, dense near the path
nx, nz = 200, 420; cx = lambda t: np.sign(t) * (62 * np.abs(t) + 760 * np.abs(t) ** 4.2); gx = cx(np.linspace(-1, 1, nx + 1)); u = np.linspace(0, 1, nz + 1); gz = 60 - (500 * u + 1150 * u ** 7)
GX, GZ = np.meshgrid(gx, gz); GX = GX + layout.path(GZ) * np.exp(-(GX / 60) ** 2); GY = layout.height(GX, GZ); v = np.column_stack([GX.ravel(), GY.ravel(), GZ.ravel()]); I = np.arange(nx * nz) ; r, c = I // nx, I % nx; a = r * (nx + 1) + c; f = np.column_stack([a, a + 1, a + nx + 2, a + nx + 1])[:, ::-1]
g = bpy.data.objects.new('ground', still('ground', v, f)); sc.collection.objects.link(g); [setattr(p, 'use_smooth', True) for p in g.data.polygons]; x0, x1, z0, z1 = layout.AREA
l = g.data.uv_layers.new(name='light'); idx = np.empty(len(g.data.loops), 'i4'); g.data.loops.foreach_get('vertex_index', idx); w = np.column_stack([(v[idx, 0] - x0) / (x1 - x0), (v[idx, 2] - z0) / (z1 - z0)]); l.data.foreach_set('uv', w.astype('f4').ravel())
bpy.ops.wm.save_as_mainfile(filepath=OUT + 'village.blend')
# ---- What the site loads
def pack(name, parts, meta):
    blob, at = b'', {}
    for k, a in parts.items(): blob += b'\0' * (-len(blob) % 4); at[k] = [len(blob), len(a.ravel()), str(a.dtype)]; blob += a.tobytes()
    open(OUT + name + '.bin', 'wb').write(gzip.compress(blob, 9, mtime=0)); return {**meta, 'parts': at}
m = vil.data; m.calc_loop_triangles(); nt = len(m.loop_triangles); tl = np.empty(nt * 3, 'i4'); m.loop_triangles.foreach_get('loops', tl); n = len(m.loops); vi = np.empty(n, 'i4'); m.loops.foreach_get('vertex_index', vi); co = np.empty(len(m.vertices) * 3, 'f4'); m.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
nn = np.empty(n * 3, 'f4'); m.corner_normals.foreach_get('vector', nn); nn = nn.reshape(-1, 3); lu = np.empty(n * 2, 'f4'); m.uv_layers['light'].data.foreach_get('uv', lu); lu = lu.reshape(-1, 2); ma = np.empty(len(co), 'f4'); m.attributes['mat'].data.foreach_get('value', ma); ti = np.empty(len(co), 'f4'); m.attributes['tint'].data.foreach_get('value', ti); ow = np.empty(len(co) * 3, 'f4'); m.attributes['own'].data.foreach_get('vector', ow); ow = ow.reshape(-1, 3)
pos = co[vi][:, [0, 2, 1]] * [1, 1, -1]; nor = nn[:, [0, 2, 1]] * [1, 1, -1]; key = np.column_stack([vi, np.round(nor * 20), np.round(lu * 8192)]).astype('i4'); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel()
lo, hi = pos.min(0), pos.max(0); q = ((pos[first] - lo) / (hi - lo) * 65535).round().astype('u2'); above = np.clip(pos[first][:, 1] - layout.height(pos[first][:, 0], pos[first][:, 2]), 0, 10) / 10
tri = inv[tl].reshape(-1, 3); order = np.argsort(-pos[first][tri[:, 0], 2] // 12, kind='stable'); tri = tri[order]; od = ow[vi][first]
print('village', len(first), 'corners', nt, 'triangles')
meta = {'village': pack('village', {'p': np.column_stack([q, np.zeros(len(q), 'u2')]).astype('u2'), 'n': np.column_stack([(nor[first] * 127).round().astype('i1'), np.zeros(len(q), 'i1')]).astype('i1'), 'l': (lu[first].clip(0, 1) * 65535).round().astype('u2'), 'k': np.column_stack([ma[vi][first] * 36, ti[vi][first] * 255, above * 255, 0 * above]).round().astype('u1'), 'o': np.column_stack([(od.clip(-16, 16) * 2000).round(), np.zeros(len(q))]).astype('i2'), 'i': tri.astype('u4')}, {'lo': lo.tolist(), 'hi': hi.tolist()})}
i8 = lambda a: np.column_stack([(a * 127).round(), np.zeros(len(a))]).astype('i1'); i16 = lambda a, s: np.column_stack([(a / s * 32767).round(), np.zeros(len(a))]).astype('i2'); u8 = lambda a: np.column_stack([(a * 255).round(), np.zeros((len(a), 2))]).astype('u1')
def smooth(V, F): N = np.zeros_like(V); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); [np.add.at(N, F[:, k], c) for k in range(3)]; return N / np.linalg.norm(N, axis=1, keepdims=True).clip(1e-9)
V, F, _ = plants.trunk(1, 1); V = V * [1, 1, 1]
qP, qN, qA = plants.palm(3, 26, 15, 2.5)
meta['plants'] = pack('plants', {'qp': i16(qP, 4), 'qn': i8(qN), 'qa': u8(qA), 'pp': i16(pP, 4), 'pn': i8(pN), 'pa': u8(pA), 'lp': i16(lP, 8), 'ln': i8(lN), 'la': u8(lA), 'tp': i16(tV, 8), 'tn': i8(-smooth(tV, tF)), 'ti': tF.astype('u2')}, {})
mx, mz = np.arange(x0, x1 + .5), np.arange(z0, z1 + .5); HX, HZ = np.meshgrid(mx, mz); hh = layout.height(HX, HZ); meta['ground'] = pack('ground', {'y': (GY * 50).round().astype('i2'), 'h': (hh * 200).round().astype('i2')}, {'nx': nx, 'nz': nz, 'area': layout.AREA})
zz = np.arange(60, -461, -2.); meta['path'] = np.round(layout.path(zz), 3).tolist(); meta.update(palms=np.round(palms, 3).tolist(), trees=np.round(trees, 3).tolist(), lamps=np.round(lamps, 3).tolist(), finials=np.round(finials, 3).tolist(), stops=layout.STOPS, rock=[RX, ry + 1.02, RZ], well=[WX, wy, WZ], seat=[tx, ty, tz])
json.dump(meta, open(OUT + 'village.json', 'w'), separators=(',', ':'))
# the map of the ground: path, grass, damp foot of walls
from PIL import Image
S = 4; px = np.arange(x0, x1, 1 / S) + .5 / S; pz = np.arange(z0, z1, 1 / S) + .5 / S; X, Z = np.meshgrid(px, pz); d = np.abs(X - layout.path(Z)) + layout.noise(X / 1.3, Z / 1.3, 9) * .35 + layout.noise(X / .4, Z / .4, 10) * .12; wide = 1.15 + .35 * layout.sm(-60, -90, Z) * 0 + .9 * np.exp(-((Z + 118) / 9) ** 2)
way = 1 - layout.sm(wide - .35, wide + .45, d); near = np.full(X.shape, 9.)
for x, z, w, dd, q in stands: a, b = X - x, Z - z; u1 = a * math.cos(q) - b * math.sin(q); w1 = a * math.sin(q) + b * math.cos(q); e = np.hypot(np.maximum(np.abs(u1) - w / 2, 0), np.maximum(np.abs(w1) - dd / 2, 0)); near = np.minimum(near, e)
near = np.minimum(near, (np.hypot(X - RX, Z - RZ) - .6).clip(0)); near = np.minimum(near, np.abs(np.hypot(X - WX, Z - WZ) - .85)); near = np.minimum(near, np.abs(np.hypot(X - tx, Z - tz) - 1.75) * 1.0); yard = layout.sm(-48, -75, Z) * 0
grass = (1 - layout.sm(wide - .15, wide + .6, d) * -1 - 1).clip(0, 1); town = np.where((Z < -62) & (Z > -238), 1, 0); bare = .5 + .5 * layout.noise(X / 5, Z / 5, 14); grass = layout.sm(wide - .2, wide + .7, d) * layout.sm(.02, .35, near) * (1 - town * .45 * layout.sm(.35, .7, bare))
Image.fromarray((np.stack([way, grass, np.clip(near / 4, 0, 1)], -1).clip(0, 1) * 255).round().astype('u1')).save(OUT + 'map.webp', quality=88, method=6)
print('done', round(time.time() - T0), {f: os.path.getsize(OUT + f) >> 10 for f in ('village.bin', 'plants.bin', 'ground.bin', 'map.webp', 'village.json')})
