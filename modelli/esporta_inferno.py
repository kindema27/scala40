from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np, glob, os, sys
D='../img/'
def sv(a,n,q=82): a.save(D+n,quality=q,method=6,alpha_quality=90); print(n,a.size,os.path.getsize(D+n)//1024)
W0=Image.open
for f in sorted(glob.glob('out/*-i.png')): sv(W0(f).resize((520,520),Image.LANCZOS),os.path.basename(f)[:-4]+'.webp',78)
t=np.load('out/retino.npy'); H,W=t.shape
for l in '123':
    for p in '01':
        sv(W0(f'out/fondo-{p}-c{l}.png'),f'fondo-{p}-c{l}.webp',78); sv(W0(f'out/fronde-{p}-c{l}.png'),f'fronde-{p}-c{l}.webp',80)
    a=W0(f'out/prato-c{l}.png'); b=a.getbbox(); sv(a.crop((0,b[1],a.width,a.height)),f'prato-c{l}.webp',78)
    sv(W0(f'out/cielo-c{l}.png').resize((900,1583),Image.LANCZOS),f'cielo-c{l}.webp',34)
    z=np.asarray(Image.fromarray((t*255).astype('uint8')).crop((140,330,900,930)).resize((620,490),Image.LANCZOS)).astype(float)[...,None]/255; k=np.linspace(0,1,490)[:,None,None]
    P={'0':{'1':((62,48,110),(130,98,160),(196,178,220)),'2':((26,18,62),(70,48,130),(120,104,200)),'3':((8,5,24),(38,24,92),(84,92,220))},'1':{'1':((120,40,44),(214,110,66),(255,200,140)),'2':((44,10,16),(140,34,20),(226,92,40)),'3':((14,3,5),(96,12,8),(255,108,24))}}
    for p in '01':
        lo,hi,cl=[np.array(q,float) for q in P[p][l]]; im=(lo*(1-k)+hi*k)*(1-z)+cl*z; sv(Image.fromarray(im.astype('uint8')),f'cielo-{p}-c{l}.webp',42)
sv(W0('out/sole-c.png').resize((420,420),Image.LANCZOS),'sole-c.webp')
