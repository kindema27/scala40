from base import *
from PIL import Image
def leafmesh(L=1,W=.28,bend=.4,n=7):
    vs=[];fs=[]
    for i in range(n+1):
        t=i/n; w=W*math.sin(math.pi*min(1,t*.96+.04))**.8; y=L*t; z=-bend*L*t*t
        vs+=[(-w,y,z+.18*w),(0,y,z-.02),(w,y,z+.18*w)]
    for i in range(n):
        for q in (0,1): a=i*3+q; fs.append((a,a+1,a+4,a+3))
    return vs,fs
def merge(parts,m,thick=.02):
    """parts: lista di (vs,fs,Matrix)"""
    V=[];F_=[]
    for vs,fs,mx in parts:
        o=len(V); V+=[tuple(mx@Vector(v)) for v in vs]; F_+=[tuple(i+o for i in f) for f in fs]
    me=bpy.data.meshes.new('g'); me.from_pydata(V,[],F_); ob=bpy.data.objects.new('g',me); bpy.context.collection.objects.link(ob); add(ob,m)
    if thick: s=ob.modifiers.new('s','SOLIDIFY'); s.thickness=thick
    return ob
def T(p,ry=0,rx=0,rz=0,s=1): return Matrix.Translation(p)@Matrix.Rotation(rz,4,'Z')@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rx,4,'X')@Matrix.Scale(s,4)
def fern(p,h,m,ms,lean=0,n=9,l=.42,w=.3,round_=False):
    pts=[(p[0]+lean*(t**1.6),p[1]-.05*t,p[2]+h*t) for t in np.linspace(0,1,7)]; tube(pts,.028*h**.5,ms,taper=[1,1,.9,.8,.7,.6,.4]); P=[]
    for i in range(n):
        t=.22+.78*i/(n-1); x=p[0]+lean*t**1.6; z=p[2]+h*t; s=l*(1.15-.6*t)*h**.5
        for sd in (-1,1): P.append((*leafmesh(1,w*(1.5 if round_ else 1),.25),Matrix.Translation((x,p[1]-.05*t,z))@Matrix.Rotation(-sd*(1.05-.35*t),4,'Y')@Matrix.Rotation(math.pi/2,4,'X')@Matrix.Rotation(sd*.25,4,'Y')@Matrix.Scale(s,4)))
    P.append((*leafmesh(1,w*1.1,.1),Matrix.Translation((x,p[1],z))@Matrix.Rotation(lean*.3,4,'Y')@Matrix.Rotation(math.pi/2,4,'X')@Matrix.Scale(l*.6,4))); merge(P,m,.03)
def rosette(p,r,m,n=3):
    P=[]
    for k in range(n):
        c=7-k
        for i in range(c): P.append((*leafmesh(1,.34,-.55),T(p,rz=2*math.pi*(i+.5*k)/c)@Matrix.Rotation(.15+.42*k,4,'X')@Matrix.Scale(r*(1-.22*k),4)))
    merge(P,m,.05*r)
def tuft(p,h,m,n=60,sp=.5,w=.035):
    P=[]
    for i in range(n):
        a=random.uniform(-1,1); P.append((*leafmesh(1,w/h,random.uniform(.05,.5)),T((p[0]+a*sp*.35,p[1]+random.uniform(-.2,.2),p[2]),ry=a*.95,rx=math.pi/2,s=h*random.uniform(.6,1.05)*(1-.25*abs(a)))))
    merge(P,m,0)
def flower(p,h,c,y,ms):
    q=(p[0]+random.uniform(-.1,.1),p[1],p[2]+h); tube([p,(p[0],p[1],p[2]+h*.5),q],.02,ms)
    for i in range(6): a=i*math.pi/3; sph((q[0]+math.cos(a)*.11,q[1]-.03,q[2]+math.sin(a)*.11),(.085,.05,.085),c,seg=16)
    sph((q[0],q[1]-.08,q[2]),.065,y,seg=16)
def cloud(p,s,m,seed=0,n=9):
    rr=random.Random(seed); blob([((p[0]+x*s*.34,p[1]+rr.uniform(-.1,.1)*s,p[2]+s*(.30*(1-abs(x)/3.2)+rr.uniform(-.05,.1))),(s*rr.uniform(.28,.4)*(1-abs(x)*.14),)*3) for x in np.linspace(-2.2,2.2,n)]+[((p[0],p[1],p[2]),(s*.95,s*.3,s*.17))],m,.05*s,4)
def hill(p,r,m,noise=.12): o=sph(p,r,None,seg=96); add(o,m); t=bpy.data.textures.new('n','CLOUDS'); t.noise_scale=.9; d=o.modifiers.new('d','DISPLACE'); d.texture=t; d.strength=noise; d.texture_coords='GLOBAL'; return o
def luci(w=(1,.93,.82)): area((-5,-6,7),(0,0,0),3.5,900,w); area((6,-4,3),(0,0,0),5,220,(.8,.88,1)); area((3,6,5),(0,1,0),4,500,(1,.88,.7))
def scena(p,layer,f,W=900,H=760,spp=40):
    M.clear(); random.seed(5+p); reset(W,H,spp); world((.8,.86,.95) if p==0 else (1,.84,.78),.6); luci((1,.94,.84) if p==0 else (1,.86,.72)); cam((0,-13,1.1),(0,0,.55),62,13,2.0 if layer=='fondo' else 3)
    if layer=='fondo':
        cw=mat('#fffaf0',.85,bump=.2,scale=4)
        if p==0:
            hill((-3.2,7,-1.6),(4.6,2,2.9),mat('#7fb3b4',.9)); hill((3.6,6.5,-1.9),(4.4,2,2.9),mat('#6aa3a3',.9)); hill((.4,4.5,-2.2),(5.2,1.8,2.45),mat('#3f8580',.85)); hill((-3,2.8,-2.5),(3.8,1.5,2.35),mat('#2f6f5e',.8)); hill((3.2,2,-2.7),(4,1.5,2.35),mat('#3b7f4f',.8))
            for x,y,z,s in ((-3.1,3,-.15,.55),(-2.5,2.9,-.2,.42),(-3.75,2.9,-.3,.4),(2.5,2.2,-.35,.5),(3.2,2.1,-.3,.66),(3.9,2.2,-.45,.44)):
                tube([(x,y,z-.3),(x,y,z+.3)],.05,mat('#5a3a26')); blob([((x,y,z+.45*s+.25),(s*.5,)*3),((x-.25*s,y,z+.2*s+.25),(s*.38,)*3),((x+.27*s,y,z+.25*s+.25),(s*.36,)*3)],mat('#2f8f63',.8,bump=.5,scale=8),.04,2,.05,.15)
            cloud((-2.6,5,3.0),.95,cw,1); cloud((2.7,5.5,2.5),1.25,cw,2); cloud((3.3,4,3.9),.6,cw,3)
        else:
            hill((-3.4,7,-1.3),(4.4,2,2.9),mat('#f3a58c',.9)); hill((3.4,6.5,-1.4),(4.6,2,3.1),mat('#ee8b74',.9)); hill((-.6,4.5,-2),(5.2,1.8,2.5),mat('#dd6350',.85)); hill((3.3,3,-2.4),(3.9,1.5,2.5),mat('#c14742',.8)); hill((-3.3,2.2,-2.6),(3.9,1.5,2.35),mat('#a8323c',.8))
            for x,y,z,h in ((-3.3,2.3,-.25,.9),(-2.7,2.2,-.3,.6),(3.1,3,.05,.8),(3.7,3,-.05,1.1)):
                m=mat('#2f8a86',.75,bump=.3); tube([(x,y,z-.3),(x,y,z+h)],.13,m); tube([(x,y,z+h*.35),(x+.32,y,z+h*.4),(x+.34,y,z+h*.75)],.085,m); tube([(x,y,z+h*.25),(x-.3,y,z+h*.3),(x-.31,y,z+h*.58)],.08,m)
            cloud((2.8,5,3.0),1.05,cw,4); cloud((-3.1,5.5,2.5),.8,cw,6)
            # farfalla
            D=mat('#3a1f3f',.5); wv=[(0,0),(.25,.55),(.7,.72),(.85,.45),(.55,.1),(.62,-.25),(.35,-.5),(.08,-.2)]
            e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e)
            for s in (-1,1): o=plate([(x,y) for x,y in wv],.005,D,.02,vox=.02); o.rotation_euler=(math.pi/2,0,s*.0); o.scale=(s*.9,1,1); o.parent=e; q=sph((s*.45,-.06,.35),(.13,.02,.16),mat('#f08a5d')); q.parent=e
            b=sph((0,-.03,0),(.05,.05,.3),D); b.parent=e; e.location=(-2.35,1.5,2.95); e.scale=(.85,)*3; e.rotation_euler=(.2,-.5,.35)
    else:
        if p==0:
            g,g2,g3=mat('#1f7a5c',.55,bump=.1),mat('#34a06b',.55,bump=.1),mat('#155a4b',.55,bump=.1); st=mat('#3a5a2f',.7); au=mat('#f0a921',.6,bump=0); 
            hill((-2.9,0,-3.05),(2.3,1,1.25),mat('#2f7a48',.85,bump=.5,scale=9)); hill((2.9,0,-3.1),(2.4,1,1.3),mat('#2a6e44',.85,bump=.5,scale=9)); hill((0,.1,-3.4),(3.2,.8,1.25),mat('#358653',.85,bump=.5,scale=9))
            fern((-3.35,-.1,-2.2),3.3,g,st,.35,11,.5,.34,True); fern((-2.75,-.5,-2.4),1.9,g2,st,-.25,9,.45); fern((3.3,-.1,-2.2),2.7,g3,st,-.3,10,.5,.34,True); fern((2.75,-.4,-2.4),1.6,g2,st,.4,8,.42)
            for x in (-2.1,-1.75,-2.45): tuft((x,-.7,-2.35),random.uniform(.75,1.0),au,70,.9,.035)
            tuft((2.15,-.7,-2.4),.8,au,80,1,.035); 
            for x in np.linspace(-3.6,3.6,20): tuft((x,-.9,-2.72),random.uniform(.4,.62),[g2,g,g2][int(x*7)%3],26,.7,.04)
            for x,h,c in ((-1.25,.55,'#fff6e6'),(1.35,.6,'#f26b5b'),(1.75,.85,'#fff6e6'),(-3.0,1.0,'#f26b5b'),(3.05,.75,'#ffd23f')): flower((x,-1,-2.55),h,mat(c,.6,bump=0),mat('#ffb81c',.5),st)
            sph((2.5,-1.1,-2.15),(.33,.3,.2),mat('#d8432f',.35,coat=.5)); cone((2.5,-1.1,-2.42),.1,.12,.45,mat('#fff3e0',.7))
            for a,b in ((-.15,.1),(.1,.13),(0,.02)): sph((2.5+a,-1.36+abs(a)*.2,-2.16+b),.045,mat('#ffffff',.6,bump=0),seg=12)
        else:
            r1,r2,r3=mat('#b3202e',.55,bump=.1),mat('#e04a3f',.55,bump=.1),mat('#7c1730',.55,bump=.1); t1,t2=mat('#2f9a96',.5,bump=.1),mat('#58c0ae',.5,bump=.1); st=mat('#5a1f24',.7)
            hill((-2.9,0,-3.05),(2.3,1,1.25),mat('#8f2a3a',.85,bump=.4,scale=6)); hill((2.9,0,-3.1),(2.4,1,1.35),mat('#a3323c',.85,bump=.4,scale=6)); hill((0,.1,-3.4),(3.2,.8,1.25),mat('#b53f42',.85,bump=.4,scale=6))
            fern((3.35,-.1,-2.2),3.2,r1,st,-.35,12,.46,.2); fern((2.75,-.5,-2.4),2.0,r2,st,.3,10,.44,.22); fern((-3.3,-.1,-2.2),2.6,r3,st,.3,11,.46,.2); fern((-2.7,-.45,-2.4),1.6,r2,st,-.35,9,.42,.22)
            for x,y,r,m in ((-2.15,-1,.62,t1),(-1.35,-1.1,.4,t2),(2.1,-1,.66,t1),(2.95,-1.15,.48,t2),(1.35,-1.1,.36,t1),(-3.1,-1.1,.5,t2)): rosette((x,y,-2.35),r,m)
            for x in np.linspace(-3.6,3.6,18): tuft((x,-.85,-2.75),random.uniform(.35,.55),[r2,r1,r3][int(x*5)%3],22,.7,.045)
            for x,h in ((-.9,.45),(.95,.5),(-2.4,1.1),(2.45,1.15)): flower((x,-1.1,-2.55),h,mat('#ffe1c9',.6,bump=0),mat('#ffb81c',.5),st)
    out(f)
def cielo(f,W=1080,H=1900,spp=24):
    M.clear(); random.seed(3); reset(W,H,spp); world((.5,.66,.95),.38); area((-7,-8,12),(0,0,2),3,1500,(1,.95,.85)); area((8,-6,-2),(0,0,0),6,200,(.7,.8,1)); c=mat('#ffffff',.95,bump=.3,scale=2.2)
    def cum(x,z,s,seed,y=0,wd=1.0):
        r=random.Random(seed); P=[]; L=[(0,.95,1)]+[(r.uniform(-1.5,1.5)*wd,r.uniform(.25,.7),r.uniform(.55,.85)) for _ in range(5)]
        for cx,cz,cr in L:
            P.append(((x+cx*s,y,z+cz*s),(cr*s*.72,cr*s*.6,cr*s*.72)))
            for i in range(26):
                a=r.uniform(-.35,math.pi+.35); e=r.uniform(-.9,.25); q=cr*s*.66
                P.append(((x+cx*s+math.cos(a)*q*math.cos(e),y+math.sin(e)*q*.9,z+cz*s+math.sin(a)*q),(cr*s*r.uniform(.14,.3),)*3))
        for i in range(14): P.append(((x+(i/13*2-1)*s*1.75*wd,y+r.uniform(-.3,.1)*s,z+.06*s),(s*.34,s*.4,s*r.uniform(.16,.3))))
        blob(P,c,.06*s**.5,3,.13*s,.3*s)
    cum(1.5,4.6,2.6,11); cum(-3.9,2.4,2.0,12,2); cum(4.3,.9,1.7,15,2.5); cum(-1.6,-3.0,2.5,13,-1,.9); cum(3.9,-5.6,2.2,14); cum(-3.6,-8.6,2.3,16,0); cum(3.2,-10.2,2.0,17,2)
    d=cam((0,-30,0),(0,0,0),50); d.data.type='ORTHO'; d.data.ortho_scale=19; out(f)
def prato(f,W=1600,H=460,spp=40):
    M.clear(); random.seed(9); reset(W,H,spp); world((.8,.88,1),.5); luci(); 
    g=[mat(c,.6,bump=0) for c in ('#3f7d2c','#5b9a35','#2f6626','#7fb043')]; zf=lambda x:-1.15+.5*math.sin(x*.62+2.2)+.16*math.sin(x*1.7)
    vs=[];fs=[];n=120
    for i in range(n+1): x=-7.5+15*i/n; vs+=[(x,1.5,zf(x)-.15),(x,-3.5,zf(x)-1.5),(x,-3.5,-4)]
    for i in range(n): a=i*3; fs+=[(a,a+1,a+4,a+3),(a+1,a+2,a+5,a+4)]
    merge([(vs,fs,Matrix())],mat('#2c5c22',.9),0)
    for k in range(4):
        P=[]
        for i in range(5200):
            x=random.uniform(-7.3,7.3); y=random.uniform(-3.4,1.45); z=zf(x)-.15-1.35*(1.5-y)/5; P.append((*leafmesh(1,.055,random.uniform(.1,.6),3),T((x,y,z),ry=random.uniform(-.5,.5),rx=math.pi/2+random.uniform(-.3,.2),rz=random.uniform(-.7,.7),s=random.uniform(.24,.46))))
        merge(P,g[k],0)
    for i in range(34): x=random.uniform(-7,7); y=random.uniform(-2.6,1.2); flower((x,y,zf(x)-.15-1.35*(1.5-y)/5),random.uniform(.3,.5),mat(random.choice(['#fff6e6','#ffd23f','#f26b5b','#fff6e6']),.6,bump=0),mat('#ffb81c',.5),g[2])
    cam((0,-16,1.2),(0,0,-1.15),42); out(f)
def sole(f):
    M.clear(); reset(640,640,48); world((1,.95,.85),.7); luci(); Y=mat('#ffc62b',.35,bump=.08,coat=.4)
    for i in range(16):
        a=2*math.pi*i/16; L=1.25 if i%2 else .85; n=14; lf=[];rg=[]
        for j in range(n+1):
            t=j/n; w=.24*(1-t)**.8+.004; o=.16*math.sin(t*math.pi*2)*L*t**.4; r=1.25+L*t; lf.append((r,o+w)); rg.append((r,o-w))
        pl=[(x*math.cos(a)-y*math.sin(a),x*math.sin(a)+y*math.cos(a)) for x,y in lf+rg[::-1]]; plate(pl,.03,Y,.05,vox=.03)
    torus((0,0,0),1.28,.13,Y,(math.pi/2,0,0)); cam((0,-14,0),(0,0,0),84); out(f)
def busta(p,f):
    M.clear(); reset(560,380,48); world((.9,.93,1),.7); luci(); C,D=[('#2f5bd0','#2348ab'),('#d83a48','#ae2536')][p]; m,d=mat(C,.6,bump=.2,scale=6),mat(D,.6,bump=.2,scale=6); G=mat('#f6b92c',.3,.6,bump=.08)
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(4.6,.3,3); b=o.modifiers.new('b','BEVEL'); b.width=.09; b.segments=5; add(o,d)
    bpy.ops.object.transform_apply(scale=True)
    for s in (-1,1): plate([(s*2.2,-1.36),(s*2.2,1.2),(s*.35,-.1),(s*.35,-.3)],.03,m,.05,(0,-.17,0))
    plate([(-2.2,-1.42),(2.2,-1.42),(.22,.1),(-.22,.1)],.03,m,.05,(0,-.24,0)); plate([(-2.24,1.44),(2.24,1.44),(.28,-.34),(-.28,-.34)],.04,mat(['#4a76e8','#ee5b62'][p],.6,bump=.2,scale=6),.06,(0,-.34,0))
    blob([((math.cos(a)*.42,-.5,math.sin(a)*.42-.25),(.2,.11,.2)) for a in np.linspace(0,6.28,11)]+[((0,-.5,-.25),(.5,.13,.5))],G,.03,3); plate(heart() if p else spade(),.02,mat('#b87a10',.4,.6,bump=0),.03,(0,-.64,-.22),sc=.27,vox=.015)
    area((-2,-6,3),(0,0,0),1.5,120); cam((0,-14,.0),(0,0,0),86); out(f)
def cappello(f,res=640):
    M.clear(); reset(res,res,48); world((.85,.9,1),.6); luci(); R,B,Y,G=mat('#d3303f',.5,bump=.2),mat('#2a55c9',.5,bump=.2),mat('#ffc62b',.5,bump=.2),mat('#f6b92c',.22,.85,bump=.04)
    def corno(pts,rs,m,g=True):
        P=[]
        for i in range(26): t=i/25*(len(pts)-1); k=min(int(t),len(pts)-2); u=t-k; P.append(((tuple(Vector(pts[k]).lerp(Vector(pts[k+1]),u))),rs[k]+(rs[k+1]-rs[k])*u))
        blob(P,m,.05,8); sph(pts[-1],.24,G)
    corno([(0,.15,-.5),(0,.1,.6),(-.1,0,1.5),(.25,-.1,2.1)],[.85,.68,.4,.14],Y); corno([(-.45,0,-.5),(-1.1,-.1,.45),(-1.85,-.2,.75),(-2.3,-.3,.05)],[.82,.62,.36,.14],R); corno([(.45,-.05,-.5),(1.1,-.15,.45),(1.85,-.25,.75),(2.3,-.35,.05)],[.82,.62,.36,.14],B)
    for i in range(9): a=math.pi+(i+.5)*math.pi/9; cone((math.cos(a)*1.22,math.sin(a)*1.05,-1.28),.28,.02,.6,[Y,R,B][i%3],(math.pi+.25*math.sin(a),0,0),bev=.03); sph((math.cos(a)*1.27,math.sin(a)*1.1,-1.62),.11,G)
    torus((0,0,-.98),1.15,.2,Y,sc=(1,.9,1)); cam((0,-15,.6),(0,0,.12),84); out(f)
if __name__=='__main__':
    for a in sys.argv[1:]:
        n,*x=a.split(','); import time; t=time.time()
        {'fondo':lambda:scena(int(x[0]),'fondo',f'out/fondo-{x[0]}.png'),'fronde':lambda:scena(int(x[0]),'fronde',f'out/fronde-{x[0]}.png'),'cielo':lambda:cielo('out/cielo.png'),'prato':lambda:prato('out/prato.png'),'sole':lambda:sole('out/sole.png'),'busta':lambda:busta(int(x[0]),f'out/busta-{x[0]}.png'),'cappello':lambda:cappello('out/cappello.png')}[n]()
        print(a,round(time.time()-t,1),flush=True)
