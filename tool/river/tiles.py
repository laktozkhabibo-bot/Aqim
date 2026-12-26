import numpy as np
from PIL import Image
D='out/';rng=np.random.default_rng(7)
def noise(n,beta,seed,lo=1): # tileable
    r=np.random.default_rng(seed);f=np.fft.fftfreq(n)*n;k=np.hypot(*np.meshgrid(f,f));k[0,0]=1;a=k**(-beta);a[k<lo]=0;z=np.fft.ifft2(np.fft.fft2(r.normal(size=(n,n)))*a).real;return (z-z.mean())/z.std()
def at(a,x,y): # periodic bilinear
    n=len(a);x%=n;y%=n;i=x.astype(int);j=y.astype(int);u=x-i;v=y-j;g=lambda p,q:a[q%n,p%n];return (g(i,j)*(1-u)+g(i+1,j)*u)*(1-v)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*v
def save(a,name,q=88): Image.fromarray((a.clip(0,1)*255+.5).astype('uint8')).save(D+name,quality=q,method=6)
n=1024;Y,X=np.mgrid[0:n,0:n].astype(float)
w1,w2=noise(n,1.9,1),noise(n,1.9,2);v=noise(n,1.7,3)
def vein(sd,warp,width,p=1): 
    a=noise(n,1.75,sd,2);z=at(a,X+w1*warp,Y+w2*warp);return np.exp(-(abs(z)/width)**p)
big=vein(11,60,.045)*(.35+.65*(noise(n,1.6,21)>.2));fine=vein(12,40,.03)*.5+vein(13,30,.02)*.35;mask=(noise(n,1.5,22)*.5+.5).clip(0,1)
cloud=noise(n,1.6,5)*.5
L=.925+cloud*.022+rng.normal(size=(n,n))*.006
c=np.stack([L]*3,-1)*np.array([1,.985,.96]);g=(big*.62+fine*mask*.42)[...,None]
c=c*(1-g)+g*np.array([.50,.47,.44]);save(c,'marble.webp',84)
# the carved band: interlaced eight-fold strapwork, two cells to the tile
n=1024;Y,X=np.mgrid[0:n,0:n]/n*2;x=(X%1)-.5;y=(Y%1)-.5
def sq(x,y,a):
    qx,qy=abs(x)-a,abs(y)-a;return np.hypot(qx.clip(0),qy.clip(0))+np.minimum(np.maximum(qx,qy),0)
r=np.sqrt(.5);u,vv=(x+y)*r,(x-y)*r;a=.3536
star=np.minimum(sq(x,y,a),sq(u,vv,a));core=np.maximum(sq(x,y,.17),sq(u,vv,.17));mid=np.minimum(sq(x,y,.225),sq(u,vv,.225))
def strap(d,w): return (1-(abs(d)/w).clip(0,1)**2.4)
cx,cy=(X%1),(Y%1);cx=np.minimum(cx,1-cx);cy=np.minimum(cy,1-cy);oct=np.maximum(sq(cx,cy,.085),sq((cx+cy)*r,(cx-cy)*r,.085))
h=np.maximum.reduce([strap(star,.033),strap(mid,.022)*.8,strap(core,.016)*.65,strap(oct,.018)*.7])
h=np.maximum(h,(core<-.02)*(.35+.9*(-core-.02).clip(0,.12)))
from PIL import ImageFilter
def blur(z,s): 
    f=np.fft.fftfreq(n);k=np.exp(-2*(np.pi*s)**2*(f[:,None]**2+f[None]**2));return np.fft.ifft2(np.fft.fft2(z)*k).real
h=blur(h,1.3);ao=1-.62*(blur(h,16)-h).clip(0,1)-.22*(blur(h,6)-h).clip(0,1);gx=(np.roll(h,-1,1)-np.roll(h,1,1))*16;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*16
l=np.sqrt(gx**2+gy**2+1);save(np.stack([-gx/l*.5+.5,-gy/l*.5+.5,ao],-1),'carve.webp',90)
# water normals, and a soft noise for mist
n=512;h=noise(n,2.1,31,3)*.75+noise(n,2.0,32,12)*.30;gx=(np.roll(h,-1,1)-np.roll(h,1,1))*6;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*6;l=np.sqrt(gx**2+gy**2+1)
f=noise(n,1.8,41,2)*.18+.5;save(np.stack([gx/l*.5+.5,gy/l*.5+.5,f],-1),'wave.webp',88)
W=Image.new('RGB',(1536,512))
for i,t in enumerate(['marble','carve','wave']): W.paste(Image.open(D+t+'.webp').convert('RGB').resize((512,512)),(i*512,0))
W.save('tiles.png')
