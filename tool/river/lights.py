
import numpy as np,json,os
from PIL import Image
from scipy.ndimage import gaussian_filter1d
P='/home/user/Aqim/site/public/river/';sc={}
for n in ['fajr','dhuhr','asr','maghrib','isha','shuruq']:
    f=f'out/lm-{n}.npy'
    if not os.path.exists(f): f='out/lm-asr.npy'
    a=np.load(f);a=gaussian_filter1d(a,1.8,axis=1,mode='nearest');k=float(np.percentile(a,99.7));sc[n]=round(k,3)
    q=(a/k).clip(0,1);q=np.where(q<=.0031308,q*12.92,1.055*q**(1/2.4)-.055);q=q*255+np.random.default_rng(1).uniform(-.5,.5,q.shape)
    Image.fromarray(q[::-1].clip(0,255).round().astype('uint8')).save(P+f'light-{n}.webp',quality=90,method=6)
json.dump(sc,open('scales.json','w'));print(sc)
