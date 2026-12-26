import sys,os,math,json,numpy as np,bpy,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import gate
n=sys.argv[1];SP=int(sys.argv[2]);D=os.path.dirname(os.path.abspath(__file__))+'/out/'
SUN={'fajr':(6,5,.25,(1,.62,.62),12),'dhuhr':(138,46,2.7,(1,.95,.86),1.5),'asr':(104,19,4.4,(1,.74,.42),1.5),'maghrib':(3,3.5,2.6,(1,.46,.24),3),'isha':(-140,38,.34,(.55,.72,1),3),'shuruq':(-24,15,3.0,(1,.78,.55),2)}[n]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=SP;sc.cycles.device='CPU';sc.cycles.max_bounces=5;sc.render.threads_mode='FIXED';sc.render.threads=4
P=gate.profile();cum=[0]
for a,b in zip(P,P[1:]):cum.append(cum[-1]+math.dist(a,b))
N=260;S=[i/N for i in range(N+1)]
V=[];F=[];U=[]
for j in range(len(P)-1): # each strip has its own corners so the faces stay flat
    b=len(V)
    for s in S:
        for k in(j,j+1):
            x,y=gate.at(s,P[k][0]);V.append((x,-P[k][1],y)) # blender: y forward, z up
    for i in range(N):
        a=b+i*2;F.append((a,a+1,a+3,a+2));U.append([(S[i],cum[j]),(S[i],cum[j+1]),(S[i+1],cum[j+1]),(S[i+1],cum[j])])
m=bpy.data.meshes.new('g');m.from_pydata(V,[],F);uv=m.uv_layers.new()
for f,u in zip(m.polygons,U):
    f.use_smooth=True
    for l,q in zip(f.loop_indices,u): uv.data[l].uv=(q[0],q[1]/cum[-1])
m.update();g=bpy.data.objects.new('g',m);sc.collection.objects.link(g)
# outward check: the outside of the ring must look outwards
mid=[f for f in m.polygons if abs(U[f.index][0][1])<.01][0];print('outer normal',tuple(round(c,2) for c in mid.normal),'at',tuple(round(c,1) for c in mid.center))
def mat(name,col,rough=1,metal=0):
    q=bpy.data.materials.new(name);q.use_nodes=True;b=q.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;return q
mg=mat('m',(.80,.79,.77));g.data.materials.append(mg)
bpy.ops.mesh.primitive_plane_add(size=900);w=bpy.context.object;w.data.materials.append(mat('w',(.30,.34,.38),.35,.6))
# neighbours up and down the river
for y in(-46,46,92): o=bpy.data.objects.new('n',m);o.location=(0,y,0);sc.collection.objects.link(o)
env=np.load(D+f'env-{n}.npy');env=np.roll(env,-env.shape[1]//4,1)[::-1];im=bpy.data.images.new('e',1024,512,float_buffer=True,is_data=True)
im.pixels.foreach_set(np.concatenate([env,np.ones((512,1024,1),'float32')],2).astype('float32').ravel());im.update()
wo=bpy.data.worlds.new('w');sc.world=wo;wo.use_nodes=True;t=wo.node_tree;e=t.nodes.new('ShaderNodeTexEnvironment');e.image=im;t.links.new(e.outputs[0],t.nodes['Background'].inputs[0])
az,el,power,col,ang=SUN;l=bpy.data.lights.new('s','SUN');l.energy=power;l.color=col;l.angle=math.radians(ang);so=bpy.data.objects.new('s',l);sc.collection.objects.link(so)
so.rotation_euler=(math.radians(90-el),0,math.radians(180-az)) 
from mathutils import Vector
d=Vector((math.sin(math.radians(az))*math.cos(math.radians(el)),math.cos(math.radians(az))*math.cos(math.radians(el)),math.sin(math.radians(el))));so.rotation_euler=d.to_track_quat('Z','Y').to_euler()
bi=bpy.data.images.new('b',1280,512,float_buffer=True,is_data=True);nt=mg.node_tree;x=nt.nodes.new('ShaderNodeTexImage');x.image=bi;nt.nodes.active=x
bpy.context.view_layer.objects.active=g
for o in sc.objects:o.select_set(o==g)
T=time.time();sc.render.bake.use_pass_direct=True;sc.render.bake.use_pass_indirect=True;sc.render.bake.use_pass_color=False;sc.render.bake.margin=2
bpy.ops.object.bake(type='DIFFUSE');a=np.empty(1280*512*4,'float32');bi.pixels.foreach_get(a);a=a.reshape(512,1280,4)[...,:3];np.save(D+f'lm-{n}.npy',a);print(n,'bake',round(time.time()-T),'s max',a.max(),'mean',a.mean((0,1)))
json.dump({'P':P,'cum':cum},open(D+'profile.json','w'))
