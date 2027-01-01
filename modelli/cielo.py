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
sky0,sky1=np.array([38,104,148.]),np.array([63,132,170.]); k=(y/H)[...,None]; sky=sky0*(1-k)+sky1*k; cr=np.array([244,234,214.])
img=sky*(1-t[...,None])+cr*t[...,None]; img+=rng.normal(0,5,(H,W,1)); Image.fromarray(np.clip(img,0,255).astype('uint8')).save('out/cielo-retino.png')
