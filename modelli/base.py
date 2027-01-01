import bpy, math, random, sys, os
from mathutils import Vector, Matrix
import numpy as np
def reset(w,h,spp=40,alpha=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=spp
    s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03
    try: s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception as e: print('den',e)
    s.cycles.max_bounces=5; s.cycles.diffuse_bounces=3; s.cycles.glossy_bounces=2; s.cycles.transmission_bounces=2
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.film_transparent=alpha
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    s.view_settings.view_transform='AgX' if False else 'Standard'
    w_=bpy.data.worlds.new('w'); s.world=w_; w_.use_nodes=True
    return s
def world(c,st=1):
    b=bpy.context.scene.world.node_tree.nodes.get('Background') or bpy.context.scene.world.node_tree.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value=(*c,1); b.inputs[1].default_value=st
def lin(h):
    h=h.lstrip('#'); r=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in r)
M={}
def mat(hexc,rough=.55,metal=0,sss=.0,bump=.12,scale=9,coat=0,emit=0):
    k=(hexc,rough,metal,sss,bump,scale,coat,emit)
    if k in M and M[k].name in bpy.data.materials: return M[k]
    m=bpy.data.materials.new('m'+hexc); m.use_nodes=True; nt=m.node_tree; b=nt.nodes.get('Principled BSDF')
    c=lin(hexc); b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.3,.12,.07); b.inputs['Subsurface Scale'].default_value=.25
    if coat: b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=emit
    if bump:
        t=nt.nodes.new('ShaderNodeTexCoord'); n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=4
        u=nt.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.08
        nt.links.new(t.outputs['Object'],n.inputs['Vector']); nt.links.new(n.outputs[0],u.inputs['Height']); nt.links.new(u.outputs[0],b.inputs['Normal'])
    M[k]=m; return m
def add(o,m=None,smooth=True):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if smooth and o.type=='MESH':
        o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
    return o
def sph(p,r,m=None,rot=(0,0,0),seg=40):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,location=p,rotation=rot); o=bpy.context.object
    o.scale=(r,r,r) if isinstance(r,(int,float)) else r; return add(o,m)
def cone(p,r1,r2,d,m=None,rot=(0,0,0),v=40,bev=.04):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r1,radius2=r2,depth=d,location=p,rotation=rot); o=bpy.context.object
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; b.limit_method='ANGLE'
    return add(o,m)
def torus(p,R,r,m=None,rot=(0,0,0),sc=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=64,minor_segments=18,location=p,rotation=rot); o=bpy.context.object; o.scale=sc; return add(o,m)
def blob(parts,m,vox=.05,it=6,noise=0,nscale=.6):
    """unione di sfere fusa in un unico volume morbido"""
    obs=[]
    for a in parts:
        p,r=a[0],a[1]; obs.append(sph(p,r,None,a[2] if len(a)>2 else (0,0,0),24))
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
    if len(obs)>1: bpy.ops.object.join()
    o=bpy.context.object; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox
    s=o.modifiers.new('s','SMOOTH'); s.iterations=it; s.factor=.6
    if noise:
        t=bpy.data.textures.new('n','CLOUDS'); t.noise_scale=nscale; t.noise_depth=3
        d=o.modifiers.new('d','DISPLACE'); d.texture=t; d.strength=noise; d.texture_coords='GLOBAL'
    bpy.ops.object.modifier_apply(modifier='r')
    return add(o,m)
def tube(pts,r,m,cyc=False,taper=None):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=6; c.use_fill_caps=True
    s=c.splines.new('NURBS' if len(pts)>2 else 'POLY'); s.points.add(len(pts)-1)
    for i,p in enumerate(pts):
        s.points[i].co=(*p,1)
        if taper: s.points[i].radius=taper[i]
    s.use_cyclic_u=cyc
    if len(pts)>2: s.order_u=min(4,len(pts)); s.use_endpoint_u=not cyc; s.resolution_u=12
    o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def plate(poly,z,m,bev=.03,loc=(0,0,0),rot=(math.pi/2,0,0),sc=1,vox=None):
    """sagoma piana estrusa e ammorbidita, come pasta modellata"""
    obs=[]
    for pl in (poly if isinstance(poly[0][0],(list,tuple)) else [poly]):
        n=len(pl); ar=sum(pl[i][0]*pl[(i+1)%n][1]-pl[(i+1)%n][0]*pl[i][1] for i in range(n))
        if ar<0: pl=pl[::-1]
        t=z+bev; vs=[(x*sc,y*sc,-t) for x,y in pl]+[(x*sc,y*sc,t) for x,y in pl]
        fs=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
        me=bpy.data.meshes.new('p'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('p',me); bpy.context.collection.objects.link(o); obs.append(o)
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
    if len(obs)>1: bpy.ops.object.join()
    o=bpy.context.object; r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox or max(bev*.35,.012)
    q=o.modifiers.new('s','SMOOTH'); q.iterations=5; q.factor=.5
    o.location=loc; o.rotation_euler=rot; return add(o,m)
def heart(n=60):
    return [(math.sin(t)**3*1.0,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/16) for t in [2*math.pi*(i+.5)/n for i in range(n)]]
def spade():
    h=[(x,-y+.15) for x,y in heart(80)]; k=min(range(80),key=lambda i:abs(h[i][0])+abs(h[i][1]+.16)); r=h[k:]+h[:k]
    r=[q for q in r if not(abs(q[0])<.13 and q[1]<.1)]
    st=[(.12,-.35),(.18,-.7),(.42,-1.05),(-.42,-1.05),(-.18,-.7),(-.12,-.35)]
    return r+(st if r[-1][0]>0 else st[::-1])
def area(p,t,size,e,c=(1,1,1)):
    d=bpy.data.lights.new('l','AREA'); d.energy=e; d.size=size; d.color=c; o=bpy.data.objects.new('l',d); o.location=p
    o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); return o
def cam(p,t,lens=70,dof=None,fst=2.8):
    d=bpy.data.cameras.new('c'); d.lens=lens; o=bpy.data.objects.new('c',d); o.location=p; o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler()
    bpy.context.collection.objects.link(o); bpy.context.scene.camera=o
    if dof: d.dof.use_dof=True; d.dof.focus_distance=dof; d.dof.aperture_fstop=fst
    return o
def out(f): bpy.context.scene.render.filepath=os.path.abspath(f); bpy.ops.render.render(write_still=True)
