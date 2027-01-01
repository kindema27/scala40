from scene3d import *
FU={0:('#4a22c9','#4f7dff','#c4f1ff'),1:('#d3240d','#ff7a12','#ffe066')}
def lingua(h,w,b,n=16):
    L=[];R=[]
    for i in range(n+1):
        t=i/n; hw=w*1.75*(t+.06)**.5*(1-t)**.85+.004; c=b*h*math.sin(t*math.pi*1.15)*t; z=h*t; L.append((c-hw,z)); R.append((c+hw,z))
    return L+R[::-1]
def fiamma(p,h,f,rr=random,s=1):
    """fuoco di pasta modellata: tre gusci uno dentro l'altro, sempre più chiari"""
    for j,(c,k,dy,e) in enumerate(zip(FU[f],(1,.68,.38),(0,-.12,-.22),(.55,.95,1.25))):
        m=mat(c,.5,bump=0,emit=e); q=rr.uniform(-.14,.14)
        for dx,hh,ww,b in ((0,1,.27,q),(-.24,.66,.19,.18),(.25,.58,.18,-.2)):
            plate(lingua(h*k*hh,h*k*ww,b),.02*h,m,.05*h**.5,(p[0]+dx*h*k*s,p[1]+dy*h**.5-(.03 if dx else 0),p[2]),vox=.035*max(.6,h**.5))
def spunzone(p,h,m,b=0): tube([p,(p[0]+b*.25*h,p[1],p[2]+h*.5),(p[0]+b*h,p[1]-.05,p[2]+h)],.2*h**.6,m,taper=[1.25,.75,.03])
def albero(p,h,m):
    tube([p,(p[0]+.05*h,p[1],p[2]+h*.5),(p[0]-.06*h,p[1],p[2]+h)],.07*h**.6,m,taper=[1.3,.8,.2])
    for t,d,l in ((.35,1,.42),(.5,-1,.45),(.68,1,.3),(.8,-1,.22)): tube([(p[0],p[1],p[2]+h*t),(p[0]+d*l*h*.55,p[1],p[2]+h*(t+.1)),(p[0]+d*l*h*.8,p[1],p[2]+h*(t+.34))],.04*h**.6,m,taper=[1,.7,.1])
def vulcano(p,r,h,m,f,colate=3):
    n=72;vs=[];fs=[];rr=random.Random(4); K=14
    for i in range(K+1):
        t=i/K; R=r*(1-t)**1.35+r*.17
        for j in range(n): a=2*math.pi*j/n; q=R*(1+.07*math.sin(a*7+t*5)+.04*math.sin(a*13)); vs.append((p[0]+math.cos(a)*q,p[1]+math.sin(a)*q*.7,p[2]+h*t+(.06*math.sin(a*5) if i==K else 0)))
    for i in range(K):
        for j in range(n): fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    merge([(vs,fs,Matrix())],m,0); L=mat(FU[f][1],.4,bump=0,emit=1.1); Y=mat(FU[f][2],.4,bump=0,emit=1.2)
    sph((p[0],p[1],p[2]+h-.03),(r*.19,r*.14,.1),Y)
    for k in range(colate):
        a=-math.pi/2+(k-(colate-1)/2)*.6; pt=[]
        for i in range(8): t=1-i/7*.95; R=r*(1-t)**1.35+r*.175; pt.append((p[0]+math.cos(a+.12*math.sin(i*1.7+k))*R,p[1]+math.sin(a)*R*.72,p[2]+h*t+.02))
        tube(pt,.05*r,L,taper=[1,.8,.95,1.1,1,1.2,1.4,1.7])
def teschio(p,s):
    o=mat('#eadcc4',.6,bump=.15); d=mat('#1a0d0c',.8,bump=0); blob([(p,(s*.5,s*.46,s*.46)),((p[0],p[1]-.1*s,p[2]-.36*s),(s*.3,s*.3,s*.24))],o,.035*s,4)
    for q in (-1,1): sph((p[0]+q*s*.19,p[1]-.4*s,p[2]-.06*s),(s*.13,s*.1,s*.15),d)
    sph((p[0],p[1]-.44*s,p[2]-.24*s),(s*.05,s*.06,s*.08),d)
    for q in (-1,0,1): sph((p[0]+q*s*.1,p[1]-.4*s,p[2]-.52*s),(s*.045,s*.04,s*.07),o,seg=12)
def pipistrello(p,s,m,r=0):
    w=[(0,.1),(.35,.42),(.95,.5),(1.15,.1),(.92,.16),(.78,-.12),(.55,.06),(.38,-.18),(.15,.0)]; e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e)
    for q in (-1,1): o=plate(w,.005,m,.02,vox=.025); o.scale=(q,1,1); o.parent=e; c=cone((q*.09,0,.27),.06,.005,.16,m,bev=0); c.parent=e
    b=sph((0,-.02,.06),(.13,.1,.2),m); b.parent=e; e.location=p; e.scale=(s,)*3; e.rotation_euler=(0,r,0)
def fumo(p,s,m,seed): cloud(p,s,m,seed,7)
def scenaI(p,l,layer,f,W=900,H=760,spp=40):
    M.clear(); random.seed(20+p*7+l); reset(W,H,spp); fc=[(.4,.5,1),(1,.42,.12)][p]; world([(.5,.5,.9),(1,.6,.45)][p],[.5,.36,.27][l-1])
    area((-5,-6,7),(0,0,0),3.5,[700,430,300][l-1],(1,.82,.74) if p else (.86,.84,1)); area((0,-5,-4.5),(0,1,0),7,[220,480,760][l-1],fc); area((3,6,5),(0,1,0),4,[500,600,700][l-1],fc)
    cam((0,-13,1.1),(0,0,.55),62,13,2.0 if layer=='fondo' else 3)
    H_=[[('#77739f','#5c5788','#474273','#3a345f'),('#564a86','#40356c','#30265a','#281f4b'),('#37265f','#281a4b','#1e1339','#170e2d')],[('#c96a4c','#a84a36','#863428','#6d2822'),('#8f3326','#6f221b','#541613','#421010'),('#55160f','#3e0e0b','#2b0908','#200706')]][p][l-1]
    rk=mat(['#4b4470','#2c2347','#1b1330'][l-1] if p==0 else ['#6a3026','#4a1411','#380b0c'][l-1],.75,bump=.5,scale=6); nero=mat('#1d1014' if p else '#15102a',.7,bump=.3)
    sm=mat(['#b9a7b4','#6b5570','#3d2c48'][l-1] if p==0 else ['#d9a890','#7d4a42','#472423'][l-1],.95,bump=.3,scale=4)
    if layer=='fondo':
        if l>1: vulcano((1.9 if p==0 else -1.9,7.5,-.9),2.6+.5*l,2.4+.75*l,mat(H_[0],.9,bump=.5,scale=3),p,1+l)
        hill((-3.2,6.6,-1.7),(4.6,2,2.8),mat(H_[0],.9,bump=.4,scale=4)); hill((3.6,6,-2.1),(4.4,2,2.8),mat(H_[1],.9,bump=.4,scale=4)); hill((.4,4.5,-2.35),(5.2,1.8,2.45),mat(H_[2],.85,bump=.4,scale=5)); hill((-3,2.8,-2.6),(3.8,1.5,2.35),mat(H_[3],.8,bump=.4,scale=5)); hill((3.2,2,-2.8),(4,1.5,2.35),mat(H_[3],.8,bump=.4,scale=5))
        for x,y,z,h in ((-3.15,2.9,-.3,1.5),(3.2,2.1,-.5,1.7),(-2.45,3,-.35,1.0))[:3]: albero((x,y,z),h,nero)
        for i,(x,y,z,h) in enumerate(((2.45,2.2,-.55,.85),(-3.75,2.8,-.35,.8),(-1.9,4.3,.0,.8),(3.9,2.0,-.65,1.25),(1.0,4.4,.05,.9),(-2.8,2.7,-.35,1.3),(.1,4.6,.05,1.1))[:[2,4,7][l-1]]): fiamma((x,y,z),h*(1+.12*l),p)
        for x,y,z,s in ((-2.6,5,3.0,.95),(2.9,5.5,3.3,1.1),(3.5,4.5,2.2,.7)): fumo((x,y,z),s,sm,int(x*9+40))
        if l>1:
            for x,z,s,r in ((-2.2,2.15,.42,.2),(1.5,3.1,.34,-.25),(-.9,3.5,.3,.1),(2.5,2.5,.4,-.15))[:2*(l-1)]: pipistrello((x,3,z),s,nero,r)
    else:
        hill((-2.9,0,-3.05),(2.3,1,1.25),rk,.22); hill((2.9,0,-3.1),(2.4,1,1.3),rk,.22); hill((0,.1,-3.4),(3.2,.8,1.25),rk,.2); lv=mat(FU[p][1],.4,bump=0,emit=1.1)
        if l==1:
            albero((-3.25,-.1,-2.3),2.9,nero); albero((3.25,-.1,-2.3),2.5,nero)
            for x in (-2.2,-1.8,2.1,2.5,-2.7): tuft((x,-.8,-2.45),random.uniform(.6,.9),mat('#6b3a1e' if p else '#4c4163',.8,bump=0),55,.9,.035)
            for x,h in ((-2.75,1.0),(2.8,1.15),(-1.35,.5),(1.55,.5)): fiamma((x,-.9,-2.5),h,p)
        else:
            for x,h,b in ((-3.5,2.3,.12),(-2.7,1.35,.2),(3.45,2.5,-.1),(2.65,1.4,-.22),(-1.7,.6,.1),(1.75,.65,-.1))+(((-3.0,2.9,.08),(3.0,2.9,-.1)) if l==3 else ()): spunzone((x,.1,-2.6),h,nero,b)
            for x,h in (((-3.05,1.5),(3.05,1.6),(-2.1,.85),(2.15,.9),(-1.1,.45),(1.05,.45)) if l==2 else ((-3.3,2.6),(3.3,2.75),(-2.5,1.7),(2.5,1.75),(-1.75,1.0),(1.75,1.05),(-.95,.6),(.95,.6),(0,.42))): fiamma((x,-.95,-2.65),h,p)
            for pt in ([(-3.6,-1.0,-2.2),(-2.6,-1.15,-2.35),(-1.6,-1.0,-2.5),(-.6,-.9,-2.62)],[(3.6,-1.0,-2.25),(2.5,-1.15,-2.3),(1.5,-1.0,-2.5),(.5,-.9,-2.6)]): tube(pt,.07*l,lv,taper=[1.3,.8,1.1,.4])
            teschio((1.45 if p==0 else -1.45,-1.45,-2.0),.62)
            if l==3: teschio((-2.35 if p==0 else 2.35,-1.5,-1.98),.5)
    out(f)
def terra(l,f,W=1600,H=460,spp=40):
    M.clear(); random.seed(30+l); reset(W,H,spp); world((1,.62,.5),[.5,.36,.28][l-1]); area((-5,-6,7),(0,0,0),3.5,[800,480,300][l-1],(1,.84,.74)); area((0,-5,-4),(0,1,-1),9,[260,620,1000][l-1],(1,.4,.1)); area((3,6,5),(0,1,0),4,600,(1,.45,.2))
    zf=lambda x:-1.15+.4*math.sin(x*.62+2.2)+.18*math.sin(x*1.9+l); rk=mat(['#4f2a20','#43120f','#330a0b'][l-1],.85,bump=.6,scale=5); nero=mat('#1d1014',.7,bump=.3); lv=mat('#ff6a12',.4,bump=.05,emit=1.1); gi=mat('#ffd24a',.4,bump=0,emit=1.25)
    vs=[];fs=[];n=160; z=lambda x,y:zf(x)-.15-1.35*(1.5-y)/5+.1*math.sin(x*5+y*3)*math.sin(y*4+x)
    for i in range(n+1):
        for j in range(21): x=-7.6+15.2*i/n; y=1.5-5*j/20; vs.append((x,y,z(x,y) if j<20 else -4))
    for i in range(n):
        for j in range(20): a=i*21+j; fs.append((a,a+1,a+22,a+21))
    merge([(vs,fs,Matrix())],rk,0)
    if l==1:
        for c in ('#5a3420','#3b2117','#7a4722'):
            P=[]
            for i in range(3600): x=random.uniform(-7.3,7.3); y=random.uniform(-3.3,1.4); P.append((*leafmesh(1,.05,random.uniform(.1,.6),3),T((x,y,z(x,y)-.03),ry=random.uniform(-.6,.6),rx=math.pi/2+random.uniform(-.3,.2),rz=random.uniform(-.7,.7),s=random.uniform(.16,.34))))
            merge(P,mat(c,.8,bump=0),0)
    for i in range([5,10,18][l-1]):
        x=-7+14*(i+.5)/[5,10,18][l-1]+random.uniform(-.3,.3); y=random.uniform(-1.2,.8); fiamma((x,y,z(x,y)-.06),random.uniform(.6,.95)*[.95,1.25,1.5][l-1],1)
    for i in range([40,60,50][l-1]): x=random.uniform(-7,7); y=random.uniform(-3,1); sph((x,y,z(x,y)+.02),random.uniform(.025,.06),random.choice([lv,gi]),seg=10)
    if l>1:
        for i in range(7+4*l): x=random.uniform(-7,7); y=random.uniform(.2,1.3); spunzone((x,y,z(x,y)-.15),random.uniform(.5,1.0)*(.7+.25*l),nero,random.uniform(-.25,.25))
        for k in range(3*l): 
            x=random.uniform(-7,6); y=random.uniform(-2.6,.6); pt=[]
            for i in range(6): pt.append((x,y,z(x,y)+.01)); x+=random.uniform(.25,.6); y+=random.uniform(-.35,.35); y=max(-3.2,min(1.2,y))
            tube(pt,random.uniform(.05,.1)*(l*.6),lv,taper=[.3,1,1.3,.9,1.2,.2])
        for x,y,s in ((-4.6,-1.4,.7),(3.4,-1.7,.8),(.2,-2.0,.6))[:l]: teschio((x,y,z(x,y)+.3),s)
    cam((0,-16,1.2),(0,0,-1.0),42); out(f)
def corona(f):
    M.clear(); reset(640,640,48); world((1,.7,.5),.6); luci()
    for i in range(14):
        a=2*math.pi*i/14; h=1.35 if i%2 else .95
        for c,k,dy,e in zip(FU[1],(1,.66,.36),(0,-.1,-.2),(.6,1,1.25)):
            pl=[(x*math.cos(a)-(y+1.2)*math.sin(a),x*math.sin(a)+(y+1.2)*math.cos(a)) for x,y in lingua(h*k,h*k*.23,.16*(1 if i%2 else -1))]; plate(pl,.03,mat(c,.5,bump=0,emit=e),.05,(0,dy,0),vox=.03)
    torus((0,0,0),1.28,.15,mat('#ff7a12',.4,bump=0,emit=.9),(math.pi/2,0,0)); cam((0,-14,0),(0,0,0),84); out(f)
if __name__=='__main__':
    import time
    for a in sys.argv[1:]:
        n,*x=a.split(','); t=time.time()
        if n in('fondo','fronde'): scenaI(int(x[0]),int(x[1]),n,f'out/{n}-{x[0]}-c{x[1]}.png')
        elif n=='terra': terra(int(x[0]),f'out/prato-c{x[0]}.png')
        else: corona('out/sole-c.png')
        print(a,round(time.time()-t,1),flush=True)
