"""Seats one person of Microsoft Rocketbox (MIT) and writes a small GLB for the village.

usage: python3 tool/people/build.py ROCKETBOX_FOLDER NUMBER MOTION FIRST LAST OUT.glb
Needs bpy. The person keeps the skeleton, the mouth and eyelid shapes, and one motion.
"""
import glob
import sys

import bpy

RB, number, motion, first, last, out = sys.argv[1:7]
first, last = int(first), int(last)
KEEP = {'AA_VI_10_aa': 'aa', 'AA_VI_11_E': 'ee', 'AA_VI_14_U': 'oo', 'AA_VI_01_PP': 'pp', 'AK_25_JawOpen': 'jaw', 'AU_45_Blink': 'blink', 'AU_12_LipCornerPuller': 'smile', 'AK_03_BrowInnerUp': 'brow'}
STEP, BLEND = 4, 24  # a key every fourth frame, and how many frames the end takes to become the beginning

bpy.ops.wm.read_factory_settings(use_empty=True)
home = f'{RB}/Assets/Avatars/Adults/Male_Adult_{number}'
bpy.ops.import_scene.fbx(filepath=glob.glob(f'{home}/Export/*_facial.fbx')[0], use_anim=False)
body = [o for o in bpy.data.objects if o.type == 'MESH']
bones = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
for o in body:
    for k in list(o.data.shape_keys.key_blocks)[1:]:
        if k.name in KEEP:
            k.name = KEEP[k.name]
        else:
            o.shape_key_remove(k)
scene = bpy.context.scene
before = set(bpy.data.objects)
bpy.ops.import_scene.fbx(filepath=f'{RB}/Assets/Animations/all_animations_max_motextr_static/m_sit_chair_{motion}.max.fbx')
other = next(o for o in set(bpy.data.objects) - before if o.type == 'ARMATURE')
ours = [b for b in bones.pose.bones if b.name in other.pose.bones and not any(w in b.name for w in ('Eye', 'Mouth', 'lip', 'Lip', 'Jaw', 'Tongue', 'Cheek', 'eyebrow', 'Nose', 'Masseter', 'Caninus'))]


def pose(frame):
    scene.frame_set(frame)
    return {b.name: other.matrix_world @ other.pose.bones[b.name].matrix for b in ours}


# The motion was made for a body like this one: each bone takes the direction it had there.
shots = []
for frame in range(first, last + 1, STEP):
    now, k = pose(frame), max(0, (frame - (last - BLEND)) / BLEND)
    if k:
        start = pose(first - (last - frame))
        now = {n: m.lerp(start[n], k * k * (3 - 2 * k)) for n, m in now.items()}
    shots.append(now)
for o in [other] + [o for o in other.children_recursive]:
    bpy.data.objects.remove(o)
bones.animation_data_clear()
back = bones.matrix_world.inverted()
for i, shot in enumerate(shots):
    for b in ours:  # parents come before their children
        m = back @ shot[b.name]
        turn = m.to_quaternion().to_matrix().to_4x4()
        turn.translation = m.translation if b.parent is None else b.matrix.translation
        b.matrix = turn
        bpy.context.view_layer.update()
        b.rotation_mode = 'QUATERNION'
        b.keyframe_insert('rotation_quaternion', frame=i * STEP)
        if b.parent is None:
            b.keyframe_insert('location', frame=i * STEP)
for a in list(bpy.data.actions):
    if a is not bones.animation_data.action:
        bpy.data.actions.remove(a)
scene.frame_start, scene.frame_end = 0, (len(shots) - 1) * STEP
if '--look' in sys.argv:
    from mathutils import Vector
    for m in bpy.data.materials:
        part = m.name.split('_')[-1]
        m.use_nodes = True
        n = m.node_tree.nodes
        n.clear()
        end, skin, ink = n.new('ShaderNodeOutputMaterial'), n.new('ShaderNodeBsdfDiffuse'), n.new('ShaderNodeTexImage')
        ink.image = bpy.data.images.load(glob.glob(f'{home}/Textures/*_{part}_color.tga')[0]) if glob.glob(f'{home}/Textures/*_{part}_color.tga') else None
        m.node_tree.links.new(ink.outputs[0], skin.inputs[0])
        m.node_tree.links.new(skin.outputs[0], end.inputs[0])
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c'))
    scene.collection.objects.link(cam)
    cam.location = (0.5, -2.7, 1.25)
    cam.rotation_euler = (Vector((0, 0, 0.72)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sun = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN'))
    sun.rotation_euler, sun.data.energy = (0.9, 0.2, 0.6), 3
    scene.collection.objects.link(sun)
    scene.world = bpy.data.worlds.new('w')
    scene.world.color = (0.5, 0.5, 0.55)
    scene.camera, scene.render.engine = cam, 'CYCLES'
    scene.cycles.samples, scene.render.resolution_x, scene.render.resolution_y, scene.render.filepath = 12, 520, 620, out + '.png'
    scene.frame_set(8)
    bpy.ops.render.render(write_still=True)
bpy.ops.object.select_all(action='DESELECT')
for o in body + [bones]:
    o.select_set(True)
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_image_format='NONE', export_materials='PLACEHOLDER', export_morph_normal=False, export_animations=True, export_force_sampling=False, export_optimize_animation_size=True, export_yup=True, export_def_bones=False, export_skins=True, export_all_influences=False)
