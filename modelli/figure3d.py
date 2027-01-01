from base import *
def figura(k,p,u,f,res=560,spp=40,inf=False):
    M.clear(); reset(res,res,spp); world((.75,.82,.95) if not inf else [(.5,.42,.85),(.95,.45,.35)][p],.55 if not inf else .42)
    C=['#2a55c9','#d3303f'][p]; D=['#1a3486','#971b2c'][p]
    G=mat('#f6b92c',.28,.75,bump=.05); W=mat('#f7f1e8',.8,bump=.35,scale=14); I=mat('#1c1512',.18,bump=0,coat=1)
    S=mat('#f2bd96',.5,sss=.35,bump=.06); R=mat(C,.5,bump=.18,scale=7); Rd=mat(D,.5,bump=.18,scale=7)
    HC={'re':'#5b3320','regina':'#b04a20','fante':'#e0a03c','gatto':['#6d7890','#e88a3a'][p]}[k]; HM=mat(HC,.6,bump=.3,scale=5)
    cat=k=='gatto'
    if cat: S=mat(HC,.65,bump=.25,scale=8); S2=mat('#fbf3e6',.7,bump=.2)
    # busto
    blob([((0,.1,-2.05),(1.35,.78,.95)),((-.95,.1,-1.95),(.62,.6,.75)),((.95,.1,-1.95),(.62,.6,.75)),((0,.1,-2.9),(1.6,.8,.9))],R,.06,8)
    plate(heart() if p else spade(),.05,G,.05,(0,-.82,-1.98),(math.radians(80),0,0),.3)
    for x in (-.78,.78): tube([(x*.62,-.55,-1.35),(x*.95,-.78,-1.9),(x*1.05,-.8,-2.8)],.085,G)
    # colletto d'ermellino
    if not cat:
        cone((0,.05,-1.15),.42,.38,.5,S,bev=0)
        blob([((math.cos(a)*.8,math.sin(a)*.62+.02,-1.27-.1*(math.sin(a)<0)*-math.sin(a)),.25) for a in [i*2*math.pi/16 for i in range(16)]],W,.045,3)
        for i in range(9):
            a=math.pi+(i+.5)*math.pi/9; sph((math.cos(a)*.93,math.sin(a)*.8,-1.33-.0*i),(.045,.03,.08),I,seg=16)
    else:
        torus((0,0,-1.1),.72,.13,Rd if p==0 else mat('#1f6f63',.5),sc=(1,.9,1)); sph((0,-.74,-1.25),.17,G); tube([(-.1,-.9,-1.27),(.1,-.9,-1.27)],.018,I)
    # testa
    if cat:
        blob([((0,0,-.05),(1.12,.92,.92)),((0,-.1,-.35),(.98,.85,.6))],S,.045,6)
        for s in (-1,1):
            cone((s*.72,.05,.82),.42,.04,.78,S,(0,s*.38,0),bev=.03); cone((s*.72,-.1,.79),.26,.02,.58,mat('#f2a0a0',.6),(.1,s*.38,0),bev=.02)
            sph((s*.25,-.84,-.38),(.31,.24,.24),S2)
            for j in (-1,0,1): tube([(s*.42,-.98,-.38+j*.06),(s*.95,-1.02,-.36+j*.14),(s*1.35,-.9,-.36+j*.24)],.014,W)
        sph((0,-.9,-.58),(.22,.18,.16),S2); sph((0,-1.07,-.24),(.13,.09,.09),mat('#e7747c',.3,coat=.6,bump=0))
        for s in (-1,0,1): sph((s*.24,-.5,.66-abs(s)*.03),(.07,.3,.1),mat(['#4b556b','#b85f1e'][p],.65),(.75,0,0),seg=20)
    else:
        blob([((0,0,.08),(.92,.84,.95)),((0,-.05,-.42),(.72,.7,.58))],S,.045,6)
        for s in (-1,1): sph((s*.93,.05,-.08),(.14,.16,.22),S)
        sph((0,-.9,-.14),(.15,.19,.17),S)
    for s in (-1,1): sph((s*.5,-.72 if not cat else -.8,-.3 if not cat else -.22),(.17,.05,.12),mat('#ee7f70',.6,bump=0),(0,0,s*.55))
    # occhi e bocca
    ex,ez,ey=(.33,.1,-.79) if not cat else (.42,.08,-.86); BR=mat('#3a2013' if k!='fante' else '#a8702a',.6)
    for s in (-1,1):
        if u>0: tube([(s*(ex-.15),ey-.03,ez-.03),(s*ex,ey-.07,ez+.15),(s*(ex+.15),ey+.03,ez-.03)],.042,I)
        else:
            r=.125 if not cat else .17
            if cat: sph((s*ex,ey+.03,ez),(r*1.15,.09,r*1.25),mat('#ffd84a' if p==0 else '#9fd36a',.15,coat=1,bump=0)); sph((s*ex,ey-.05,ez),(.07 if u==0 else .12,.05,.17),I)
            else: sph((s*ex,ey,ez),(r,.09,r*1.15),I)
            sph((s*ex+.05,ey-.12,ez+.07),.033,mat('#ffffff',.3,emit=.8,bump=0),seg=16)
        if not cat or u<0:
            zi,zo=(.36,.34) if u>=0 else (.46,.3)
            tube([(s*(ex-.17),ey-.03,ez+zi-.06),(s*ex,ey-.05,ez+(zi+zo)/2+.03),(s*(ex+.19),ey+.05,ez+zo-.06)],.05,BR if not cat else mat(['#3f485c','#9a4c16'][p],.6))
    mz=-.47 if not cat else -.5; my=-.79 if not cat else -1.02; LM=mat('#8e1c2b',.4,bump=0)
    if u>0:
        o=sph((0,my+.02,mz),(.25 if not cat else .17,.09,.17),LM); o.data.update()
        sph((0,my-.03,mz-.08),(.14 if not cat else .1,.06,.07),mat('#f0808a',.4,bump=0))
        sph((0,my+.0,mz+.14),(.3 if not cat else .0001,.1,.085),S) if not cat else None
    elif cat:
        q=-1 if u<0 else 1
        for s in (-1,1): tube([(0,-1.1,-.4),(s*.1,-1.1,-.4-.1*q if q>0 else -.48),(s*.21,-1.05,-.38 if q>0 else -.55)],.022,I)
    else:
        q=.07 if u>=0 else -.08; tube([(-.2,my,mz+q),(0,my-.05,mz-q),(.2,my,mz+q)],.042,LM)
    # capelli, barba, copricapo
    if k=='re':
        b=[((s*.78,-.12,-.2-.22*i),(.24,.3,.24)) for s in (-1,1) for i in range(3)]
        b+=[((math.sin(a)*.66,-.42-.22*math.cos(a),-.72-.12*math.cos(a)),(.27,.27,.27)) for a in np.linspace(-1.35,1.35,9)]
        b+=[((x,-.66,-.98-.16*(1-abs(x)*2.5)),(.2,.2,.3)) for x in (-.34,-.17,0,.17,.34)]+[((0,-.6,-1.3),(.16,.17,.26))]
        blob(b,HM,.04,2)
        for s in (-1,1): blob([((s*(.1+.11*i),-.92+.035*i,-.335-.02*i+.035*(i==3)),(.11-.012*i,.1-.01*i,.085-.012*i)) for i in range(4)],HM,.02,2)
        blob([((math.cos(a)*.84,math.sin(a)*.72+.14,.42),(.22,.24,.34)) for a in np.linspace(-.35,math.pi+.35,15)]+[((0,.3,.45),(.8,.6,.6))],HM,.05,3)
    if k=='regina':
        b=[((0,.22,.35),(.98,.82,.82))]
        for s in (-1,1):
            b+=[((s*(.9+.1*math.sin(i*1.1)),.02-.05*i*(i<4),.25-.27*i),(.27,.34,.27)) for i in range(8)]
            b+=[((s*(.2+.2*i),-.7+.16*i*i*.5,.66-.1*i*i*.45),(.26,.2,.2)) for i in range(4)]
        blob(b,HM,.045,2)
        for s in (-1,1): sph((s*.98,-.28,-.5),.085,G)
        for i in range(13):
            a=math.pi+(i+.5)*math.pi/13; sph((math.cos(a)*.66,math.sin(a)*.74-.04,-1.16-.2*-math.sin(a)*.6),.075,mat('#fffaf2',.15,coat=1,bump=0),seg=20)
    if k=='fante':
        b=[((0,.25,.2),(.97,.8,.8))]
        for s in (-1,1): b+=[((s*.88,-.02+.1*(i%2),.25-.22*i),(.25,.34,.22)) for i in range(5)]+[((s*(.14+.19*i),-.72+.1*i,.5-.05*i),(.18,.16,.2)) for i in range(4)]
        blob(b,HM,.045,2)
        blob([((.06,.05,.86),(1.14,.95,.34)),((.4,.1,1.0),(.75,.7,.36)),((-.4,.05,.84),(.7,.7,.26))],R,.05,4)
        torus((0,.02,.66),.93,.12,G,(0,-.04,0),(1.02,.94,1)); sph((.72,-.66,.78),.15,mat('#fffaf2',.15,coat=1,bump=0))
        pts=[(.75,-.55,.85),(1.05,-.3,1.5),(.95,0,2.0),(.45,.1,2.25)]
        for j,(w,l) in enumerate(((.18,1),(.14,.9),(.13,.85))): tube([(x+dx*(.1*(j-1)),y-.03*j,z+.1*(j-1)*dx) for (x,y,z),dx in zip(pts,(0,1,1.4,1.6))],w,W,taper=[.25,1,1.05,.15])
    if k!='fante':
        sc=1 if k=='re' else .74 if k=='regina' else .62; z0=.72 if k=='re' else .9 if k=='regina' else .8; n=8
        vs=[];fs=[];N=96
        for i in range(N):
            a=2*math.pi*i/N; t=(i*n/N)%1; h=.22+.62*(1-abs(t*2-1))**1.25
            for z,r in ((0,.86),(h*.5,.9),(h,.9+.14*h)): vs.append((math.cos(a)*r,math.sin(a)*r,z))
        for i in range(N):
            j=(i+1)%N
            for q in (0,1): fs.append((i*3+q,j*3+q,j*3+q+1,i*3+q+1))
        me=bpy.data.meshes.new('cr'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('cr',me); bpy.context.collection.objects.link(o); add(o,G)
        m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.09; m.offset=0; m=o.modifiers.new('b','BEVEL'); m.width=.03; m.segments=3
        par=[o]
        for i in range(n):
            a=2*math.pi*(i+.5)/n; par.append(sph((math.cos(a)*1.02,math.sin(a)*1.02,.9),.105,G,seg=20)); b=2*math.pi*i/n
            par.append(sph((math.cos(b)*.93,math.sin(b)*.93,.13),(.1,.1,.1),mat([C,'#1fa37a'][i%2],.1,coat=1,bump=0),seg=20))
        par.append(torus((0,0,0),.88,.075,G)); par.append(sph((0,0,.18),(.82,.82,.5),Rd))
        e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e)
        for q in par: q.parent=e
        e.scale=(sc,sc*.92,sc); e.location=(0 if not cat else .12,.06,z0); e.rotation_euler=(.1,.03 if not cat else .2,math.pi/8)
    if inf:
        # corna e luce dal basso
        hm=mat(['#3b2a78','#7a0f1c'][p],.28,bump=.25,scale=14,coat=.5); q={'re':(.86,.42),'regina':(1.02,.55),'fante':(.98,.42),'gatto':(1.02,.3)}[k]
        for sd in (-1,1):
            x,z=q; tube([(sd*(x-.25),-.2,z-.1),(sd*(x+.28),-.34,z+.12),(sd*(x+.62),-.4,z+.55),(sd*(x+.5),-.42,z+1.12),(sd*(x+.2),-.45,z+1.42)],.25,hm,taper=[1.05,1,.78,.42,.05])
        fc=[(.35,.5,1),(1,.35,.08)][p]; area((-4,-5,5),(0,0,0),3,300,(1,.86,.8)); area((0,-6,-4.5),(0,0,-.3),4,520,fc); area((4,3,1),(0,0,0),2.5,520,fc); area((-4,3,1),(0,0,0),2.5,520,fc)
    else:
        area((-4,-5,5),(0,0,0),3,520,(1,.95,.86)); area((5,-4,1),(0,0,-.3),4,150,(.8,.88,1)); area((2.5,4,4),(0,0,.3),2.5,520,(1,.9,.75)); area((-4,3,1),(0,0,0),2,200,(.75,.88,1))
    cam((0,-13,.35),(0,0,-.22),92); out(f)
if __name__=='__main__':
    import time
    for a in sys.argv[1:]:
        k,p,u,*i=a.split(','); t=time.time(); figura(k,int(p),int(u),f'out/{k}-{p}-{u}'+('-i' if i else '')+'.png',inf=bool(i)); print(a,round(time.time()-t,1),flush=True)
