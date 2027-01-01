from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np, glob, os
D='../img/'
def sv(a,n,q=82): a.save(D+n,quality=q,method=6,alpha_quality=90); print(n,a.size,os.path.getsize(D+n)//1024)
for f in sorted(glob.glob('out/*-[01]-*.png')): a=Image.open(f); a=a.resize((520,520),Image.LANCZOS); sv(a,os.path.basename(f)[:-4]+'.webp',80)
for p in '01':
    sv(Image.open(f'out/fondo-{p}.png'),f'fondo-{p}.webp',80)
    a=Image.open(f'out/fronde-{p}.png').convert('RGBA'); W,H=a.size; m=Image.new('L',(W*2,H*2),0); d=ImageDraw.Draw(m); d.rounded_rectangle((0,-400,W*2-1,H*2-1),150,fill=255); a.putalpha(ImageChops.multiply(a.getchannel('A'),m.resize((W,H),Image.LANCZOS))); sv(a,f'fronde-{p}.webp',82)
    sv(Image.open(f'out/busta-{p}.png').crop((20,20,540,360)).resize((420,275),Image.LANCZOS),f'busta-{p}.webp',84)
sv(Image.open('out/sole.png').resize((420,420),Image.LANCZOS),'sole.webp'); a=Image.open('out/cappello.png'); b=a.getbbox(); s=max(b[2]-b[0],b[3]-b[1])+10; cx,cy=(b[0]+b[2])//2,(b[1]+b[3])//2; a=a.crop((cx-s//2,cy-s//2,cx+s//2,cy+s//2)); a.save('cap.png'); sv(a.resize((260,260),Image.LANCZOS),'cappello.webp')
a=Image.open('out/prato.png'); b=a.getbbox(); print(b); sv(a.crop((0,b[1],a.width,a.height)),'prato.webp',78)
c=Image.open('out/cielo-retino.png'); sv(c,'cielo.webp',42)
z=c.crop((140,330,900,930)).resize((620,490),Image.LANCZOS); sv(z,'cielo-0.webp',45)
g=np.asarray(z.convert('L')).astype(float)/255; t=np.clip((g-.36)/.52,0,1)[...,None]; k=np.linspace(0,1,490)[:,None,None]; lo=np.array([226,98,84.])*(1-k)+np.array([244,160,124.])*k; im=lo*(1-t)+np.array([255,232,208.])*t; sv(Image.fromarray(im.astype('uint8')),'cielo-1.webp',45)
# icona dell'app
for n in (192,512):
    s=Image.open('out/cielo-retino.png').crop((0,300,1080,1380)).resize((1024,1024),Image.LANCZOS).convert('RGBA'); so=Image.open('out/sole.png').resize((1000,1000),Image.LANCZOS); s.alpha_composite(so,(12,12)); q=Image.open('cap.png').resize((700,700),Image.LANCZOS); sh=Image.new('RGBA',q.size,(10,30,50,0)); sh.putalpha(q.getchannel('A').point(lambda v:int(v*.45))); s2=Image.new('RGBA',s.size); s2.alpha_composite(sh,(170,200)); s.alpha_composite(s2.filter(ImageFilter.GaussianBlur(18))); s.alpha_composite(q,(162,162)); s.convert('RGB').resize((n,n),Image.LANCZOS).save(f'../icona-{n}.png')
