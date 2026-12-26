"""The window of the calm page: a teal wall, a white arch onto a garden, and a marble sill
with a lantern, tea and a masbaha. Rendered once for every hour by Cycles.

usage: scene.py OBJECTS TEXTURES SKIES HOUR PART WIDTH SAMPLES OUT
  OBJECTS  Poly Haven .blend folders, TEXTURES their .jpg maps, SKIES env-HOUR.npy
  HOUR     fajr dhuhr asr maghrib isha, or lamp (the lantern's light alone)
  PART     room (the garden left clear), garden (the sky left clear), or a close look: tea, beads
Writes OUT, and beside it place.json: where the phone's screen, the arch and the lantern fall.
"""
import json, math, os, sys, time
import bpy, bmesh, numpy as np
from mathutils import Matrix, Vector

PM, TX, SK, HOUR, PART, WIDTH, SPP, OUT = [a for a in sys.argv[1:]]
WIDTH, SPP = int(WIDTH), int(SPP)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'village'))
import plants

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; col = sc.collection
rnd = np.random.default_rng(7)


# ---- Matter ------------------------------------------------------------------------------------
def matter(name, color=(.5, .5, .5), rough=.6, metal=0, tex=None, size=1., tint=None, bump=.6, gain=1., glow=None, coat=0, sheen=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; L = t.links.new
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if coat: b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .16
    if glow: b.inputs['Emission Color'].default_value = (*glow[0], 1); b.inputs['Emission Strength'].default_value = glow[1]
    if tex:
        g = t.nodes.new('ShaderNodeNewGeometry'); mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / size,) * 3; L(g.outputs['Position'], mp.inputs[0])
        def im(k, data):
            n = t.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(f'{TX}/{tex}-{k}.jpg', check_existing=True); n.projection = 'BOX'; n.projection_blend = .25
            if data: n.image.colorspace_settings.name = 'Non-Color'
            L(mp.outputs[0], n.inputs[0]); return n
        d, n, r = im('d', 0), im('n', 1), im('r', 1)
        if tint: # only the pattern of the photograph; the colour is ours
            bw = t.nodes.new('ShaderNodeRGBToBW'); L(d.outputs[0], bw.inputs[0]); rng = t.nodes.new('ShaderNodeMapRange'); rng.inputs[1].default_value, rng.inputs[2].default_value, rng.inputs[3].default_value, rng.inputs[4].default_value = tint[1]
            L(bw.outputs[0], rng.inputs[0]); mul = t.nodes.new('ShaderNodeVectorMath'); mul.operation = 'SCALE'; mul.inputs[0].default_value = tint[0]; L(rng.outputs[0], mul.inputs[3]); L(mul.outputs[0], b.inputs['Base Color'])
        else:
            mul = t.nodes.new('ShaderNodeVectorMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = tuple(c * gain * 2 for c in color); L(d.outputs[0], mul.inputs[0]); L(mul.outputs[0], b.inputs['Base Color'])
        rr = t.nodes.new('ShaderNodeMapRange'); rr.inputs[3].default_value, rr.inputs[4].default_value = rough - .12, rough + .16; L(r.outputs[0], rr.inputs[0]); L(rr.outputs[0], b.inputs['Roughness'])
        h = t.nodes.new('ShaderNodeBump'); h.inputs['Strength'].default_value = bump; h.inputs['Distance'].default_value = .002; bw2 = t.nodes.new('ShaderNodeRGBToBW'); L(n.outputs[0], bw2.inputs[0]); L(d.outputs[0], h.inputs['Height']); L(h.outputs[0], b.inputs['Normal'])
    return m


def put(o, m=None):
    col.objects.link(o)
    if m: o.data.materials.clear(); o.data.materials.append(m)
    return o


def mesh(name, V, F, m, smooth=True):
    d = bpy.data.meshes.new(name); d.from_pydata([tuple(v) for v in V], [], [tuple(f) for f in F]); d.validate()
    if smooth: d.shade_smooth()
    return put(bpy.data.objects.new(name, d), m)


def lathe(name, prof, m, n=96, at=(0, 0, 0)):
    V = [(r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), z) for r, z in prof for k in range(n)]
    F = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(len(prof) - 1) for k in range(n)]
    o = mesh(name, V, F, m); o.location = at; return o


def bevel(o, w, n=4):
    b = o.modifiers.new('b', 'BEVEL'); b.width = w; b.segments = n; b.limit_method = 'ANGLE'; o.data.shade_smooth(); return o


def box(name, a, b, m, w=.004):
    V = [(x, y, z) for x in (a[0], b[0]) for y in (a[1], b[1]) for z in (a[2], b[2])]
    return bevel(mesh(name, V, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m, False), w)


def bring(a, keep, at=(0, 0, 0), k=1., turn=0., lie=None):
    """The named parts of a Poly Haven object, stood where it is wanted."""
    with bpy.data.libraries.load(f'{PM}/{a}/{a}.blend') as (src, dst): dst.objects = [n for n in src.objects if keep(n)]
    M = Matrix.Translation(at) @ Matrix.Rotation(turn, 4, 'Z') @ (lie or Matrix()) @ Matrix.Scale(k, 4); out = []
    for o in dst.objects:
        if o.name not in col.objects: col.objects.link(o)
        o.hide_render = False; o.matrix_world = M @ o.matrix_basis if not o.parent else M @ o.matrix_world; o.parent = None; o.animation_data_clear(); out.append(o)
    return out


teal = matter('teal', rough=.42, tex='white_plaster_02', size=1.5, tint=((.050, .108, .126), (.35, .85, .62, 1.30)), bump=.55)
lime = matter('lime', rough=.62, tex='white_plaster_02', size=.9, tint=((.60, .54, .45), (.35, .85, .84, 1.06)), bump=.45)
marble = matter('marble', (.50, .47, .42), rough=.26, tex='marble_01', size=.75, bump=.05, gain=1.0)
gold = matter('gold', (.83, .56, .22), rough=.24, metal=1)

# ---- The wall and its arch ---------------------------------------------------------------------
HALF, SPRING, DEEP = .54, .52, .30


def arch(half, spring, grow=0., n=48):
    """The outline from the left foot over the point to the right foot: two arcs, gently pointed."""
    off = half * .10; R = half + off; a1 = math.acos(off / R)
    left = [(off - R * math.cos(a), spring + R * math.sin(a)) for a in np.linspace(0, a1, n)]
    return [(-half, 0)] + [(x, z) for x, z in left] + [(-x, z) for x, z in left[::-1][1:]] + [(half, 0)]


def ribbon(a, ya, b, yb, m, name):
    """A band between two outlines of the same number of points."""
    n = len(a); V = [(x, ya, z) for x, z in a] + [(x, yb, z) for x, z in b]; F = [(i, i + 1, n + i + 1, n + i) for i in range(n - 1)]; return mesh(name, V, F, m)


def grown(half, spring, g): # the same arch, a little larger all round
    p = arch(half, spring); q = [Vector(v) for v in p]; out = []
    for i, v in enumerate(q):
        d = (q[min(i + 1, len(q) - 1)] - q[max(i - 1, 0)]); n = Vector((-d.y, d.x)); n.normalize(); out.append((v.x + n.x * g, v.y + n.y * g if 0 < i < len(q) - 1 else 0))
    return out


# the frame: a flat band, a groove, a rounded lip, and a thread of gold
prof = [(.0, DEEP), (.0, .012), (.006, .0), (.020, -.002), (.024, .006), (.032, .006), (.036, -.006), (.050, -.012), (.064, -.006), (.068, .002)]
rings = [(grown(HALF, SPRING, g), y) for g, y in prof]
for (a, ya), (b, yb) in zip(rings, rings[1:]): ribbon(a, ya, b, yb, lime, 'frame')
tube = bpy.data.curves.new('thread', 'CURVE'); tube.dimensions = '3D'; tube.bevel_depth = .0022; tube.bevel_resolution = 4; s = tube.splines.new('POLY'); g = grown(HALF, SPRING, .028); s.points.add(len(g) - 1)
for p, (x, z) in zip(s.points, g): p.co = (x, .004, z, 1)
put(bpy.data.objects.new('thread', tube), gold)
# the wall round it, a fan from the frame's edge to a large rectangle
edge = grown(HALF, SPRING, .068); big = []
for x, z in edge:
    if z <= 0: big.append((math.copysign(5, x), -.0)); continue
    dx, dz = x, z - .35; k = min(5 / max(abs(dx), 1e-6), (4 - .35) / max(dz, 1e-6) if dz > 0 else 1e9, .35 / max(-dz, 1e-6) if dz < 0 else 1e9); big.append((dx * k, .35 + dz * k))
ribbon(edge, .002, big, .002, teal, 'wall')
mesh('low', [(-5, .002, -3), (5, .002, -3), (5, .002, 0), (-5, .002, 0)], [(0, 1, 2, 3)], teal)
# the sill, through the wall and a hand's breadth out
SX0, SX1 = -.98, 1.02
box('sill', (-HALF, -.02, -.045), (HALF, DEEP + .06, 0), marble, .003)
box('shelf', (SX0, -.24, -.045), (SX1, .0, 0), marble, .008)
box('under', (SX0 + .02, -.20, -.075), (SX1 - .02, .0, -.045), lime, .008)

# ---- On the sill -------------------------------------------------------------------------------
LX, LY, LK = .425, -.075, 2.6
lamp = bring('brass_diya_lantern', lambda n: n in ('brass_diya_lantern', 'brass_diya_lantern_connection'), (LX, LY, 0), LK, 1.02)
flame = Vector((LX + .005 * LK / 1.75, LY + .004, .088 * LK / 1.75))
bring('brass_vase_02', lambda n: True, (-.415, .05, 0), 1.0, 2.5)
bowl, BK = (-.385, -.145, 0), 1.85
bring('wooden_bowl_02', lambda n: True, bowl, BK, .6)
for i, (x, y, z, k, t, a) in enumerate(((-.026, .008, .030, .60, .3, .5), (.030, -.010, .032, .56, 2.1, -.5), (.004, .010, .078, .50, 4., .25))):
    bring('food_pomegranate_01', lambda n: True, (bowl[0] + x * BK / 1.18, bowl[1] + y * BK / 1.18, z * BK / 1.18), k * BK / 1.18, t, Matrix.Rotation(a, 4, 'X'))
bring('potted_plant_02', lambda n: True, (-.735, -.09, 0), .54, 2.2)
# the phone, upright in a slim brass foot; its screen is filled in by the page
PW, PH, PZ, PY, PT = .478, 1.0, .016, -.055, .036
def slab(name, w, h, r, y0, y1, z, m, e=0):
    P = [(sx * (w / 2 - r) + r * math.cos(a), z + h / 2 + sz * (h / 2 - r) + r * math.sin(a)) for sx, sz, q in ((1, 1, 0), (-1, 1, 1), (-1, -1, 2), (1, -1, 3)) for a in np.linspace(q * math.pi / 2, (q + 1) * math.pi / 2, 20)]
    n = len(P); V = [(x, y0, c) for x, c in P] + [(x, y1, c) for x, c in P]; F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)]
    o = mesh(name, V, F, m, False)
    if e: bevel(o, e, 6)
    return o
steel = matter('steel', (.30, .36, .39), rough=.28, metal=1); black = matter('black', (.006, .007, .008), rough=.08, coat=1)
slab('body', PW, PH, .070, PY, PY + PT, PZ, steel, .009); slab('face', PW - .012, PH - .012, .064, PY - .0012, PY + .004, PZ + .006, black, .001)
SW, SH = PW - .036, (PW - .036) * 1169 / 540
box('key', (PW / 2 - .004, PY + .012, PZ + .60), (PW / 2 + .004, PY + .022, PZ + .70), steel, .002); box('key', (-PW / 2 - .004, PY + .012, PZ + .56), (-PW / 2 + .004, PY + .022, PZ + .72), steel, .002)
box('foot', (-.13, PY - .034, 0), (.13, PY + PT + .034, .014), gold, .005); box('lip', (-.13, PY - .016, .010), (.13, PY - .005, .030), gold, .003)


def grow(old, x, y, k): # everything new, larger, about its place on the marble
    M = Matrix.Translation((x, y, 0)) @ Matrix.Scale(k, 4) @ Matrix.Translation((-x, -y, 0))
    bpy.context.view_layer.update()
    for o in set(col.objects) - old: o.matrix_world = M @ o.matrix_world


def glass(x, y):
    old = set(col.objects)
    g = bpy.data.materials.new('glass'); g.use_nodes = True; b = g.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value = 1; b.inputs['Roughness'].default_value = .02; b.inputs['IOR'].default_value = 1.47; b.inputs['Base Color'].default_value = (.98, .99, .98, 1)
    t = bpy.data.materials.new('tea'); t.use_nodes = True; b = t.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value = 1; b.inputs['Roughness'].default_value = .0; b.inputs['IOR'].default_value = 1.33; b.inputs['Base Color'].default_value = (.62, .10, .010, 1)
    out = [(0, .012), (.017, .012), (.0205, .014), (.0225, .022), (.0225, .032), (.0200, .044), (.0190, .054), (.0205, .068), (.0245, .084), (.0262, .092)]
    inn = [(.0252, .0915), (.0232, .083), (.0190, .068), (.0175, .054), (.0186, .044), (.0210, .032), (.0208, .023), (.018, .0175), (0, .0165)]
    def fine(p, n=6): # rounded between the given points
        P = [Vector(v) for v in p]; o = []
        for i in range(len(P) - 1):
            a, b, c, d = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
            for k in range(n): u = k / n; o.append(.5 * ((2 * b) + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3))
        return [(max(0, v.x), v.y) for v in o] + [p[-1]]
    lathe('glass', fine(out) + fine(inn), g, at=(x, y, 0))
    fill = [(r + .0004, z) for r, z in fine(inn)[::-1] if z < .076]; lathe('tea', fill + [(fill[-1][0], .0762), (0, .0762)], t, at=(x, y, 0))
    white = matter('china', (.86, .84, .79), rough=.12, coat=.6); lathe('saucer', fine([(0, .004), (.024, .004), (.030, .0055), (.044, .0105), (.052, .0150), (.0525, .0160), (.050, .0160), (.043, .0128), (.028, .0085), (.022, .0100), (0, .0100)]), white, at=(x, y, 0))
    r = bpy.data.curves.new('rim', 'CURVE'); r.dimensions = '3D'; r.bevel_depth = .0007; q = r.splines.new('POLY'); q.points.add(95); q.use_cyclic_u = True
    for i, p in enumerate(q.points): a = 2 * math.pi * i / 96; p.co = (x + .0516 * math.cos(a), y + .0516 * math.sin(a), .0162, 1)
    put(bpy.data.objects.new('rim', r), gold)
    # a small spoon on the saucer
    sp = bpy.data.curves.new('spoon', 'CURVE'); sp.dimensions = '3D'; sp.bevel_depth = .0011; q = sp.splines.new('POLY'); q.points.add(8)
    for i, p in enumerate(q.points): u = i / 8; p.co = (x - .036 + .072 * u, y - .040 + .012 * u, .0168 + .006 * u * u, 1)
    put(bpy.data.objects.new('spoon', sp), gold)
    grow(old, x, y, 1.75)


def masbaha(cx, cy):
    old = set(col.objects)
    m = bpy.data.materials.new('amber'); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .16; b.inputs['Subsurface Weight'].default_value = .35; b.inputs['Subsurface Radius'].default_value = (.012, .004, .001); b.inputs['Coat Weight'].default_value = .5
    n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 90; n.inputs['Detail'].default_value = 4; r = t.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = (.16, .022, .004, 1); r.color_ramp.elements[1].color = (.62, .17, .022, 1); r.color_ramp.elements[0].position = .32; r.color_ramp.elements[1].position = .68; c = t.nodes.new('ShaderNodeTexCoord'); t.links.new(c.outputs['Object'], n.inputs[0]); t.links.new(n.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], b.inputs['Base Color'])
    path = [(.062 - .062 * math.cos(a) * (1 + .08 * math.sin(2 * a + .6)), .037 * math.sin(a) * (1 + .13 * math.cos(3 * a) + .10 * math.sin(a + 1))) for a in np.linspace(0, 2 * math.pi, 16, endpoint=False)]
    cu = bpy.data.curves.new('cord', 'CURVE'); cu.dimensions = '3D'; q = cu.splines.new('NURBS'); q.points.add(len(path) - 1); q.use_cyclic_u = True; q.order_u = 4
    for p, (x, y) in zip(q.points, path): p.co = (cx + x, cy + y, .0062, 1)
    cu.resolution_u = 40; cu.bevel_depth = .0007; o = put(bpy.data.objects.new('cord', cu), matter('cord', (.25, .10, .03), rough=.8)); dg = bpy.context.evaluated_depsgraph_get()
    cu.bevel_depth = 0; dg.update(); P = [Vector(v.co) for v in o.evaluated_get(dg).to_mesh().vertices]; cu.bevel_depth = .0007
    L = [0]
    for a, b2 in zip(P, P[1:] + P[:1]): L.append(L[-1] + (b2 - a).length)
    n = 34; step = L[-1] / n; bead = bpy.data.meshes.new('bead'); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=step * .485); bm.to_mesh(bead); bm.free(); bead.shade_smooth(); bead.materials.append(m); head = None
    for i in range(n):
        s = i * step; k = max(j for j in range(len(L)) if L[j] <= s); a, b2 = P[k % len(P)], P[(k + 1) % len(P)]; p = a + (b2 - a) * ((s - L[k]) / max(1e-9, L[k + 1] - L[k])); o = bpy.data.objects.new('bead', bead); o.location = (p.x, p.y, step * .485); o.rotation_euler = rnd.uniform(0, 6, 3); col.objects.link(o)
        if head is None: head = p
    d = Vector((-.8, -.55, 0)).normalized(); silver = matter('silver', (.82, .80, .76), rough=.22, metal=1)
    o = bpy.data.objects.new('imam', bead); o.location = (head.x + d.x * .0105, head.y + d.y * .0105, .0055); o.scale = (1.75, .9, .9); o.rotation_euler = (0, 0, math.atan2(d.y, d.x)); col.objects.link(o)
    silk = matter('silk', (.30, .055, .020), rough=.55, sheen=1)
    for i in range(150):
        c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .00032; q = c.splines.new('BEZIER'); q.bezier_points.add(2); a = rnd.uniform(-1, 1); e = rnd.uniform(-1, 1); side = Vector((-d.y, d.x, 0)); b0 = head + d * .0185
        for p, u in zip(q.bezier_points, (0, .5, 1)): v = b0 + d * (.040 * u * rnd.uniform(.94, 1.03)) + side * a * (.0012 + .0085 * u * u) ; p.co = (v.x, v.y, .0045 + abs(e) * .0035 * (1 - u) + .0006 + .002 * abs(e)); p.handle_left_type = p.handle_right_type = 'AUTO'
        put(bpy.data.objects.new('t', c), silk)
    grow(old, cx, cy, 1.6)


glass(.320, -.180)
masbaha(.665, -.13)

# a flowering climber round the arch
leafy = [o for o in bring('periwinkle_plant', lambda n: n.endswith('LOD1'))]
for o in leafy: col.objects.unlink(o)
outer = grown(HALF, SPRING, .078); m = len(outer); stem = bpy.data.curves.new('stem', 'CURVE'); stem.dimensions = '3D'; stem.bevel_depth = .0045; q = stem.splines.new('NURBS'); way = []
for i in range(1, int(m * .80), 2):
    x, z = outer[i]; way.append((x - .012 * math.sin(i * .5), -.012 - .006 * math.sin(i * .9), z + .008 * math.sin(i * .7)))
way = [(outer[1][0] - .02, -.01, u) for u in np.linspace(0, .46, 9)] + way
q.points.add(len(way) - 1); q.use_endpoint_u = True
for i, (p, w) in enumerate(zip(q.points, way)): p.co = (*w, 1); p.radius = 1.25 - i / len(way)
put(bpy.data.objects.new('stem', stem), matter('stem', (.13, .085, .045), rough=.9))
for i in range(330):
    u = rnd.uniform(0, 1) ** .8; w = Vector(way[min(len(way) - 1, int(u * len(way)))]); full = .45 + .75 * math.exp(-((u - .42) / .20) ** 2) + .25 * math.exp(-((u - .75) / .1) ** 2)
    out = Vector((w.x, 0, w.z - .45)); out.normalize(); d = (out * rnd.uniform(-.25, .9) + Vector((rnd.uniform(-.5, .5), -rnd.uniform(.25, .9), rnd.uniform(-.5, .35)))).normalized(); o = leafy[rnd.integers(len(leafy))].copy()
    o.matrix_world = Matrix.Translation(w + Vector((rnd.normal(0, .012), -.004, rnd.normal(0, .012)))) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(rnd.uniform(0, 6.3), 4, 'Z') @ Matrix.Scale(rnd.uniform(.26, .46) * full, 4); col.objects.link(o)

# a pierced brass lamp on its chain, that throws its stars on the wall
HX, HY, HZ = .805, -.17, 1.02
def pierced(R, n=560, m=280):
    shape = lambda t: (R * math.sin(math.pi * t) ** .72 * (1.02 - .12 * t), R * 1.12 * -math.cos(math.pi * t) * (1 + .18 * t ** 4))
    ts = np.linspace(.05, .95, m + 1); V = [(shape(t)[0] * math.cos(2 * math.pi * k / n), shape(t)[0] * math.sin(2 * math.pi * k / n), shape(t)[1]) for t in ts for k in range(n)]; F = []; rows, around = 9, 20
    for i in range(m):
        v = (ts[i] + ts[i + 1]) / 2; q = (v - .08) / .84 * rows; row = math.floor(q)
        for k in range(n):
            u = (k + .5) / n * around + .5 * (row % 2); du, dv = (u % 1 - .5) * 2, (q - row - .5) * 2; w = max(.35, math.sin(math.pi * v)); du *= w ** .5; a = math.atan2(dv, du); d = math.hypot(du, dv)
            star = .60 * (.70 + .30 * abs(math.cos(4 * a)) ** 1.6); ring = d < star if 0 <= row < rows else False
            du2, dv2 = min(abs(du - 1), abs(du + 1)), min(abs(dv - 1), abs(dv + 1)); dot = math.hypot(du2, dv2) < .20 and 0 < q < rows
            if not (ring or dot): F.append((i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k))
    return V, F
old = set(col.objects); V, F = pierced(.098); shell = mesh('pierced', V, F, gold); so2 = shell.modifiers.new('s', 'SOLIDIFY'); so2.thickness = .0018
lathe('cap', [(.0, .175), (.006, .172), (.008, .160), (.022, .150), (.030, .135), (.046, .122), (.052, .108), (.040, .100)], gold); lathe('drop', [(.040, -.106), (.030, -.120), (.012, -.130), (.014, -.142), (.006, -.156), (0, -.166)], gold)
for z in (-.106, .104): lathe('band', [(.042, z - .006), (.052, z - .004), (.054, z), (.052, z + .004), (.042, z + .006)], gold)
for i in range(16): # its chain
    t = bpy.data.curves.new('link', 'CURVE'); t.dimensions = '3D'; t.bevel_depth = .0016; q = t.splines.new('POLY'); q.points.add(23); q.use_cyclic_u = True
    for j, p in enumerate(q.points): a = 2 * math.pi * j / 24; p.co = (.0055 * math.cos(a), 0, .0115 * math.sin(a) + (.004 if math.sin(a) > 0 else -.004), 1)
    o = put(bpy.data.objects.new('link', t), gold); o.location = (0, 0, .188 + i * .0245); o.rotation_euler = (0, 0, (i % 2) * math.pi / 2)
bpy.context.view_layer.update()
for o in set(col.objects) - old: o.matrix_world = Matrix.Translation((HX, HY, HZ)) @ o.matrix_world
room = list(col.objects)

# ---- Outside: a garden, palms, and a mosque far off --------------------------------------------
GZ = -1.0
grass = matter('grass', (.10, .13, .035), rough=.95); n = 90; X, Y = np.meshgrid(np.linspace(-90, 90, n), np.linspace(1.2, 260, n)); hill = lambda x, y: GZ + .25 * np.sin(x * .31 + 1) * np.cos(y * .23) + 16 * np.exp(-((y - 210) / 60) ** 2) * (1 + .55 * np.sin(x * .045 + 2) + .25 * np.sin(x * .11)) * np.clip((y - 90) / 90, 0, 1)
mesh('ground', np.stack([X, Y, hill(X, Y)], -1).reshape(-1, 3), [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(n - 1) for i in range(n - 1)], grass)
tree = bring('island_tree_02', lambda s: s == 'island_tree_02_LOD1', (0, 0, 0))[0]


def plant(o, x, y, k, t, z=None): c = o.copy(); c.matrix_world = Matrix.Translation((x, y, float(hill(x, y)) if z is None else z)) @ Matrix.Rotation(t, 4, 'Z') @ Matrix.Scale(k, 4); col.objects.link(c); return c


for x, y, k, t in ((-3.5, 10, .62, 1.2), (3.3, 12, .70, 3.9), (-5.2, 17, .85, .4), (7.5, 21, 1.2, 2.2), (-12.5, 29, 1.1, 5), (1.2, 26, 1.1, .9), (15, 34, 1.6, 3), (-5, 42, 1.2, 4.1)): plant(tree, x, y, k, t)
col.objects.unlink(tree)
frond = matter('frond', (.085, .125, .030), rough=.55); bark = matter('bark', (.20, .13, .08), rough=.95)
for i, (x, y, h, s) in enumerate(((3.9, 21, 4.6, 3), (6.4, 27, 6.2, 4), (-8.4, 30, 5.6, 5), (9.5, 34, 7.2, 6), (-2.6, 30, 6.4, 7), (13, 46, 9, 8), (-16.5, 44, 8, 9))):
    P, N, A = plants.palm(s); V, F, top = plants.trunk(h, s); Z = float(hill(x, y)); f = lambda a: np.stack([a[:, 0], -a[:, 2], a[:, 1]], -1)
    mesh('trunk', f(V) + [x, y, Z], F, bark); mesh('fronds', f(P + top) + [x, y, Z], np.arange(len(P)).reshape(-1, 3), frond, False)
house = matter('house', (.62, .50, .37), rough=.95); LIT = {'fajr': 2.2, 'isha': 4.5, 'maghrib': 1.6}.get(HOUR, 0); pane = matter('pane', (.05, .04, .03), rough=.4, glow=((1, .55, .20), LIT) if LIT else None)
mx, my = 4.6, 62.; mz = float(hill(mx, my)) - .3
box('hall', (mx - 5, my - 4, mz), (mx + 5, my + 4, mz + 4.6), house, .05); lathe('drum', [(2.7, mz + 4.6), (2.7, mz + 5.6)], house, at=(mx, my, 0)); lathe('dome', [(2.6 * math.cos(a) * (1 + .06 * math.sin(2 * a)), mz + 5.6 + 3.1 * math.sin(a)) for a in np.linspace(0, math.pi / 2, 24)], house, at=(mx, my, 0)); lathe('tip', [(.10, mz + 8.6), (.16, mz + 8.9), (.05, mz + 9.2), (.12, mz + 9.45), (.02, mz + 10.3), (0, mz + 10.3)], gold, 16, at=(mx, my, 0))
tx, ty = -10.4, my + 1; box('wall', (tx, my - 1, mz), (mx - 4, my - .4, mz + 2.4), house, .05); lathe('minaret', [(1.15, mz), (1.05, mz + 8.6), (1.55, mz + 9.0), (1.55, mz + 9.9), (1.42, mz + 9.9), (1.42, mz + 9.1), (.82, mz + 9.1), (.78, mz + 12.2), (1.02, mz + 12.4), (1.02, mz + 12.7), (.76, mz + 12.8), (.72, mz + 13.4), (.40, mz + 14.2), (.06, mz + 14.6), (.05, mz + 15.8), (0, mz + 15.8)], house, 40, at=(tx, ty, 0))
for x in (-3.4, -1.7, 0, 1.7, 3.4): box('w', (mx + x - .32, my - 4.03, mz + 1.6), (mx + x + .32, my - 3.9, mz + 3.2), pane, .01)
box('w', (tx - .22, ty - .86, mz + 10.4), (tx + .22, ty - .6, mz + 11.7), pane, .01)
garden = [o for o in col.objects if o not in room]

# ---- Light --------------------------------------------------------------------------------------
# azimuth from straight ahead, height, power, colour, softness; the sky's strength; the lantern
SUN, SKY, LAMP, EXPO = {
    'fajr': ((8, 4, .35, (1, .56, .50), 14), .95, 0, 1.45), 'dhuhr': ((-146, 50, 4.2, (1, .94, .84), 1.3), 1.05, 0, -.10), 'asr': ((-128, 27, 5.2, (1, .79, .54), 1.3), .85, 0, .0),
    'maghrib': ((7, 5, 3.6, (1, .44, .18), 2.5), 1.0, 0, .75), 'isha': ((-24, 40, .34, (.55, .70, 1), 1.5), 1.25, 0, 1.3), 'lamp': (None, 0, 1.0, .6)}[HOUR]
if PART in ('tea', 'beads'): LAMP = 1.0
wo = bpy.data.worlds.new('w'); sc.world = wo; wo.use_nodes = True; t = wo.node_tree; bg = t.nodes['Background']; bg.inputs[1].default_value = SKY
if SKY:
    env = np.load(f'{SK}/env-{HOUR}.npy'); env = np.roll(env, -env.shape[1] // 4, 1)[::-1]; im = bpy.data.images.new('e', 1024, 512, float_buffer=True, is_data=True); im.pixels.foreach_set(np.concatenate([env, np.ones((512, 1024, 1), 'float32')], 2).astype('float32').ravel()); im.update(); e = t.nodes.new('ShaderNodeTexEnvironment'); e.image = im; t.links.new(e.outputs[0], bg.inputs[0])
if SUN:
    az, el, power, c, ang = SUN; l = bpy.data.lights.new('sun', 'SUN'); l.energy = power; l.color = c; l.angle = math.radians(ang); so = bpy.data.objects.new('sun', l); col.objects.link(so); A, E = math.radians(az), math.radians(el); to = Vector((math.sin(A) * math.cos(E), math.cos(A) * math.cos(E), math.sin(E))); so.rotation_euler = to.to_track_quat('Z', 'Y').to_euler()
    if abs(az) > 90: # an olive tree behind us throws its leaves' shadow on the wall
        for d, off, k, r in ((3.2, (1.55, 0, 1.15), .62, .7), (4.2, (.35, 0, 1.5), .55, 2.6)): p = Vector((off[0], 0, off[2])) + to * d; c1 = plant(tree, p.x, p.y, k, r, p.z - 2.3 * k); c1.visible_camera = False
if LAMP:
    l = bpy.data.lights.new('flame', 'POINT'); l.energy = 12 * LAMP; l.color = (1, .47, .14); l.shadow_soft_size = .012; o = bpy.data.objects.new('flame', l); o.location = flame; col.objects.link(o)
if LAMP:
    l = bpy.data.lights.new('inner', 'POINT'); l.energy = 11; l.color = (1, .46, .13); l.shadow_soft_size = .0035; o = bpy.data.objects.new('inner', l); o.location = (HX, HY, HZ - .01); col.objects.link(o)
FILL = {'fajr': (11, (.62, .66, 1)), 'dhuhr': (6, (.9, .95, 1)), 'asr': (7, (1, .86, .70)), 'maghrib': (13, (.92, .80, .74)), 'isha': (11, (.55, .74, 1))}.get(HOUR)
if FILL: # what the rest of the room gives back
    l = bpy.data.lights.new('fill', 'AREA'); l.energy = FILL[0]; l.color = FILL[1]; l.size = 2.6; o = bpy.data.objects.new('fill', l); o.location = (1.9, -3.2, 2.4); o.rotation_euler = (Vector((.5, 0, .3)) - o.location).to_track_quat('-Z', 'Y').to_euler(); col.objects.link(o)
for m in bpy.data.materials: # the candle in the lantern burns only with the lamp
    if 'flame' in m.name and m.use_nodes:
        b = m.node_tree.nodes['Principled BSDF']; b.inputs['Emission Strength'].default_value = 16 * LAMP; b.inputs['Base Color'].default_value = (0, 0, 0, 1)

# ---- The eye ------------------------------------------------------------------------------------
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); col.objects.link(co); sc.camera = co; cam.sensor_fit = 'HORIZONTAL'
X0, X1, Z0, Z1, D = -.88, 2.24, -.22, 1.30, 2.8; EX, EZ = .16, .45 # the picture, measured on the wall; the eye before it
if PART in ('room', 'garden'):
    co.location = (EX, -D, EZ); view = X1 - X0; cam.lens = 36 * D / view; cam.shift_x = ((X0 + X1) / 2 - EX) / view; cam.shift_y = ((Z0 + Z1) / 2 - EZ) / view; H = round(WIDTH * (Z1 - Z0) / view); co.rotation_euler = (math.radians(90), 0, 0); focus = D + PY
    to = lambda x, y, z: [((EX + (x - EX) * D / (D + y)) - X0) / view, 1 - ((EZ + (z - EZ) * D / (D + y)) - Z0) / (Z1 - Z0)]
    mid = PZ + PH / 2; a, b = to(-SW / 2, PY, mid + SH / 2), to(SW / 2, PY, mid - SH / 2); c, d = to(-HALF - .01, .0, 1.15), to(HALF + .01, 0, -.0)
    json.dump({'size': [view, Z1 - Z0], 'screen': a + b, 'garden': c + d, 'lamp': to(HX, HY, HZ), 'flame': to(*flame), 'lantern': to(LX - .13, LY, .40) + to(LX + .14, LY, 0), 'tea': to(.320, -.180, .16), 'arch': [to(0, 0, 0)[0], to(0, 0, 0)[1], to(0, 0, 1.12)[1]], 'edge': [to(-.62, 0, 0)[0], to(.62, 0, 0)[0]], 'sill': to(0, -.24, -.05)[1]}, open(os.path.join(os.path.dirname(OUT) or '.', 'place.json'), 'w'))
else:
    look, frm, lens = {'tea': ((.30, -.13, .16), (.02, -1.05, .30), 62), 'beads': ((.715, -.150, .012), (.64, -.66, .27), 72)}[PART]; co.location = frm; v = Vector(look) - Vector(frm); co.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler(); cam.lens = lens; H = round(WIDTH * .75); focus = v.length
cam.dof.use_dof = PART != 'garden'; cam.dof.focus_distance = focus; cam.dof.aperture_fstop = 2.2 if PART == 'room' else 2.4; cam.dof.aperture_blades = 0
if PART == 'room':
    for o in garden: o.visible_camera = False
if PART == 'garden':
    for o in room: o.visible_camera = False
    sc.render.use_border = sc.render.use_crop_to_border = True; sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = c[0], d[0], 1 - d[1], 1 - c[1]

if os.environ.get('PATCH'): # only a part of the picture, as left, right, bottom, top
    sc.render.use_border = sc.render.use_crop_to_border = True; sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = map(float, os.environ['PATCH'].split(','))
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .012; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 9; cy.transparent_max_bounces = 24; cy.sample_clamp_indirect = 6; cy.caustics_reflective = False; cy.blur_glossy = .6
sc.render.film_transparent = PART in ('room', 'garden'); sc.render.resolution_x, sc.render.resolution_y = WIDTH, H; sc.render.threads_mode = 'FIXED'; sc.render.threads = 4
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast' ; sc.view_settings.exposure = EXPO
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '8'; sc.render.filepath = OUT
T = time.time(); bpy.ops.render.render(write_still=True); print('done', HOUR, PART, round(time.time() - T), 's')
