import sys,numpy as np
from PIL import Image,ImageFilter
Image.MAX_IMAGE_PIXELS=None
import os; S=os.environ.get('SKIES','.')+'/'
def lin(a): return np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
def srgb(a): a=a.clip(0,1);return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)
def sm(a,b,x): t=((x-a)/(b-a)).clip(0,1);return t*t*(3-2*t)
def lum(c): return (c@np.array([.2126,.7152,.0722]))[...,None]
def sat(c,k): l=lum(c);return l+(c-l)*k
# name, file, longitude (0..1 of the photo) placed straight ahead, lift of the horizon in degrees
def fajr(c,e,l):
    c=sat(c,1.25)*np.array([.60,.68,1.02]); up=sm(2,58,e); c=c*(1-up*.62)*np.array([1,1,1])
    glow=np.exp(-(e/15)**2)*np.exp(-(l/62)**2); c=c*(1-.30*sm(14,50,e)); return c*(.46+.68*glow)+glow*np.array([.24,.085,.05])*.75
def duha(c,e,l): return sat(c,.80)**1.0*np.array([1.03,1.05,1.0])*1.05
def asr(c,e,l): 
    g=np.exp(-(e/30)**2);c=c/(1+.42*lum(c));return sat(c,1.4)*np.array([1.13,.92,.80])*(1+.14*g)+g*np.array([.15,.06,.0])
def maghrib(c,e,l):
    g=np.exp(-(e/13)**2);c=c/(1+.75*lum(c));c=sat(c,1.5)*np.array([.86,.60,.80]);return c*(1-.55*sm(6,56,e))+g*np.array([.13,.022,.012])
def isha(c,e,l):
    L=lum(c);c=(c-.012).clip(0)*1.0;c=sat(c,.75)**1.3*np.array([.62,.86,1.45])*1.0
    g=np.exp(-(e/16)**2);return c*(1-.35*g)+g*np.array([.008,.026,.066])+np.array([.002,.005,.016])
def shuruq(c,e,l): g=np.exp(-(e/24)**2)*np.exp(-(l/70)**2);c=c/(1+.55*lum(c));return sat(c,1.35)*np.array([.98,.90,.92])*(1-.25*sm(10,60,e))+g*np.array([.06,.01,.0])
K={'fajr':('qwantani_dusk_2_puresky',.575,0,fajr),'dhuhr':('kloofendal_48d_partly_cloudy_puresky',.42,0,duha),'asr':('table_mountain_2_puresky',.52,0,asr),
 'maghrib':('belfast_sunset_puresky',.665,0,maghrib),'isha':('rogland_clear_night',.445,13.5,isha),'shuruq':('rosendal_park_sunset_puresky',.60,0,shuruq)}
n=sys.argv[1];f,u0,lift,fn=K[n]
src=np.asarray(Image.open(S+'sky/'+f+'.jpg').convert('RGB'));H,W=src.shape[:2]
def samp(l,e):
    x=((l/360+u0)%1)*W;y=((90-e)/180*H).clip(0,H-2);x0=np.floor(x).astype(int);y0=np.floor(y).astype(int);fx=(x-x0)[...,None];fy=(y-y0)[...,None];g=lambda a,b:src[b,a%W].astype(np.float32)/255
    return lin((g(x0,y0)*(1-fx)+g(x0+1,y0)*fx)*(1-fy)+(g(x0,y0+1)*(1-fx)+g(x0+1,y0+1)*fx)*fy)
def make(w,h,l0,l1,e0,e1):
    l,e=np.meshgrid(np.linspace(l0,l1,w,endpoint=False)+(l1-l0)/w/2,np.linspace(e1,e0,h))
    a=abs(e);src_e=lift+a*(1-lift/90) # below the horizon the sky is mirrored
    return fn(samp(l,src_e),a[...,None],l[...,None])
b=make(4096,1408,-100,100,-2,66);im=Image.fromarray((srgb(b)*255+np.random.default_rng(1).uniform(0,1,b.shape)).clip(0,255).astype('uint8'))
im.save(f'out/{n}.png');im.save(f'out/sky-{n}.webp',quality=46 if n=='isha' else 80,method=6);im.resize((2048,704),1).save(f'out/sky-{n}-m.webp',quality=50 if n=='isha' else 78,method=6)
full=make(1024,512,-180,180,-90,90);np.save(f'out/env-{n}.npy',full.astype('float32'))
Image.fromarray((srgb(full)*255).astype('uint8')).resize((512,256),1).save(f'out/env-{n}.webp',quality=86)
