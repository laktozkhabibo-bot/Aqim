"""Bakes the light of one hour onto the village and its ground, or takes a look at it.
usage: light.py OUT SKIES HOUR bake SAMPLES | light.py OUT SKIES HOUR look FILE X Y Z YAW PITCH"""
import json, math, os, sys, time
import numpy as np, bpy
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import layout
O, SK, n, job = sys.argv[1] + '/', sys.argv[2] + '/', sys.argv[3], sys.argv[4]
# azimuth, height, power, colour, softness of the sun; power of lamps; sky
SUN, LAMP, SKY = {'fajr': ((6, 5, .22, (1, .62, .62), 12), .55, 1.0), 'dhuhr': ((132, 50, 3.1, (1, .95, .86), 1.2), 0, 1.0), 'asr': ((98, 24, 4.4, (1, .76, .46), 1.2), 0, 1.0), 'maghrib': ((3, 5.5, 2.8, (1, .46, .22), 2.5), .8, 1.0), 'isha': ((-140, 38, .30, (.55, .72, 1), 2), 1, 1.0), 'shuruq': ((-14, 9, 3.2, (1, .72, .46), 2), .12, 1.0)}[n]
bpy.ops.wm.open_mainfile(filepath=O + 'village.blend'); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.max_bounces = 4; sc.render.threads_mode = 'FIXED'; sc.render.threads = 4
meta = json.load(open(O + 'village.json'))
def mat(name, col, em=None):
    q = bpy.data.materials.new(name); q.use_nodes = True; b = q.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; return q
vil = bpy.data.objects['village']; mv = mat('v', (.62, .50, .37)); nt = mv.node_tree; at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'mat'; at.attribute_type = 'GEOMETRY'
is_pane = nt.nodes.new('ShaderNodeMath'); is_pane.operation = 'COMPARE'; is_pane.inputs[1].default_value = 3; is_pane.inputs[2].default_value = .4; nt.links.new(at.outputs['Fac'], is_pane.inputs[0]); b = nt.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = (1, .52, .18, 1); mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 3.2 * LAMP; nt.links.new(is_pane.outputs[0], mul.inputs[0])
if LAMP: nt.links.new(mul.outputs[0], b.inputs['Emission Strength'])
vil.data.materials.clear(); vil.data.materials.append(mv); gr = bpy.data.objects['ground']; mg = mat('g', (.20, .21, .10)); gr.data.materials.clear(); gr.data.materials.append(mg)
if job == 'look':
    im = bpy.data.images.load(O + 'map.webp'); t = mg.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; r = mg.node_tree.nodes.new('ShaderNodeSeparateColor'); mx = mg.node_tree.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['A'].default_value = (.36, .27, .17, 1); mx.inputs['B'].default_value = (.13, .20, .045, 1); fl = mg.node_tree.nodes.new('ShaderNodeMapping'); fl.inputs['Scale'].default_value = (1, -1, 1); uvn = mg.node_tree.nodes.new('ShaderNodeUVMap'); uvn.uv_map = 'light'; L = mg.node_tree.links; L.new(uvn.outputs[0], fl.inputs[0]); L.new(fl.outputs[0], t.inputs[0]); L.new(t.outputs[0], r.inputs[0]); L.new(r.outputs[1], mx.inputs['Factor']); L.new(mx.outputs['Result'], mg.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
for k, c in (('fronds', (.10, .16, .035)), ('leaves', (.10, .15, .035)), ('limbs', (.16, .11, .07))): d = bpy.data.meshes[k]; d.materials.clear(); d.materials.append(mat(k, c))
for d in bpy.data.meshes:
    if d.name.startswith('trunk'): d.materials.clear(); d.materials.append(bpy.data.materials.get('trunk') or mat('trunk', (.24, .17, .11)))
env = np.load(SK + f'env-{n}.npy'); env = np.roll(env, -env.shape[1] // 4, 1)[::-1]; im = bpy.data.images.new('e', 1024, 512, float_buffer=True, is_data=True); im.pixels.foreach_set(np.concatenate([env, np.ones((512, 1024, 1), 'float32')], 2).astype('float32').ravel()); im.update()
wo = bpy.data.worlds.new('w'); sc.world = wo; wo.use_nodes = True; t = wo.node_tree; e = t.nodes.new('ShaderNodeTexEnvironment'); e.image = im; t.links.new(e.outputs[0], t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value = SKY
az, el, power, col, ang = SUN; l = bpy.data.lights.new('s', 'SUN'); l.energy = power; l.color = col; l.angle = math.radians(ang); so = bpy.data.objects.new('s', l); sc.collection.objects.link(so)
A, E = math.radians(az), math.radians(el); so.rotation_euler = Vector((math.sin(A) * math.cos(E), math.cos(A) * math.cos(E), math.sin(E))).to_track_quat('Z', 'Y').to_euler()
if LAMP:
    for x, y, z, p, kind in meta['lamps']: l = bpy.data.lights.new('l', 'POINT'); l.energy = 26 * p * LAMP; l.color = (1, .50, .17); l.shadow_soft_size = .09; o = bpy.data.objects.new('l', l); o.location = (x, -z, y); sc.collection.objects.link(o)
T = time.time()
if job == 'look':
    f, x, y, z, yaw, pitch = sys.argv[5], *map(float, sys.argv[6:11]); c = bpy.data.cameras.new('c'); c.angle = math.radians(62); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); sc.camera = o; h = float(layout.height(x, z)); o.location = (x, -z, h + y); o.rotation_euler = (math.radians(90 + pitch), 0, math.radians(yaw))
    sc.render.resolution_x, sc.render.resolution_y = 800, 450; sc.cycles.samples = 24; sc.cycles.use_denoising = True; sc.view_settings.view_transform = 'AgX'; sc.view_settings.exposure = .3 if n != 'isha' else 1.8; sc.render.filepath = f; bpy.ops.render.render(write_still=True); print(f, round(time.time() - T)); sys.exit()
sc.cycles.samples = int(sys.argv[5]); sc.render.bake.use_pass_direct = sc.render.bake.use_pass_indirect = True; sc.render.bake.use_pass_color = False
for name, w, h, m, o in (('wall', 2048, 2048, mv, vil), ('ground', 1280, 3680, mg, gr)):
    T = time.time(); bi = bpy.data.images.new(name, w, h, float_buffer=True, is_data=True); x = m.node_tree.nodes.new('ShaderNodeTexImage'); x.image = bi; m.node_tree.nodes.active = x; bpy.context.view_layer.objects.active = o
    for q in sc.objects: q.select_set(q == o)
    sc.render.bake.margin = 6 if name == 'wall' else 0; bpy.ops.object.bake(type='DIFFUSE'); a = np.empty(w * h * 4, 'float32'); bi.pixels.foreach_get(a); a = a.reshape(h, w, 4)[..., :3]; np.save(O + f'lm-{name}-{n}.npy', a.astype('f2')); print(n, name, 'bake', round(time.time() - T), 's max', a.max(), 'mean', a.mean((0, 1)), flush=True)
