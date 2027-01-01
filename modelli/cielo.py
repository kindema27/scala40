import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
a=Image.open('out/cielo.png').convert('RGBA'); W,H=a.size; A=np.asarray(a).astype(float)/255; al=A[...,3]; L=(A[...,:3]@[.3,.55,.15])
m=al>.5; lo,hi=np.percentile(L[m],[3,97]); L=np.clip((L-lo)/(hi-lo),0,1)**1.15
# sfuma le nuvole nel cielo verso il basso di ogni massa, come in una stampa
v=al*(.28+.72*L); v=G(v,1.1)
y,x=np.mgrid[0:H,0:W]; rng=np.random.default_rng(4)
n=G(rng.normal(size=(H,W)),90); n=(n-n.min())/(n.max()-n.min()); v=np.maximum(v,.10+.14*n*(1-al))
p=6.2; c,s=np.cos(np.pi/4),np.sin(np.pi/4); u=(x*c+y*s)*2*np.pi/p; w=(-x*s+y*c)*2*np.pi/p; scr=.5+.25*(np.cos(u)+np.cos(w))
t=np.clip((v-scr)*3.2+.5,0,1); hi_=np.clip((v-.72)/.2,0,1); t=t*(1-hi_)+hi_*np.maximum(t,.97)
np.save('out/retino.npy',t.astype('float32'))
def colora(s0,s1,c0,c1,f,gr=5):
    k=(y/H)[...,None]; s0,s1,c0,c1=[np.array(q,float) for q in (s0,s1,c0,c1)]; sky=s0*(1-k)+s1*k; cr=c0*(1-k)+c1*k
    img=sky*(1-t[...,None])+cr*t[...,None]; img+=rng.normal(0,gr,(H,W,1)); Image.fromarray(np.clip(img,0,255).astype('uint8')).save(f)
colora((38,104,148),(63,132,170),(244,234,214),(244,234,214),'out/cielo-retino.png')
# caos: nuvole che diventano fumo e poi brace
colora((62,30,74),(176,70,48),(236,150,112),(255,190,128),'out/cielo-c1.png')
colora((30,10,26),(128,24,18),(150,52,40),(240,104,44),'out/cielo-c2.png')
colora((10,3,5),(70,6,8),(116,18,12),(255,112,24),'out/cielo-c3.png')
