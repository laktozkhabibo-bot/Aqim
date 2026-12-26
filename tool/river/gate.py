import json,math
W,C,H0,DEEP=5.,1.7,10.5,1.; R=W+C
def profile():
    P=[(3.3,0),(3.3,1.9),(2.85,1.9),(2.85,2.5),(.85,2.5),(.85,2.0),(.42,2.0),(.42,1.5),(0,1.5),(0,0)]
    half=P[:]; full=half+[(r,-z) for r,z in reversed(P)][1:]
    out=[] # chamfer every corner
    n=len(full)
    for i,(r,z) in enumerate(full):
        if i in(0,n-1): out.append((r,z));continue
        a,b=full[i-1],full[i+1]
        def toward(q,d):
            L=math.hypot(q[0]-r,q[1]-z); 
            return (r+(q[0]-r)/L*d,z+(q[1]-z)/L*d) if L>1e-6 else (r,z)
        if (r,z)==(0,0): out.append((r,z));continue
        d=.05;out+= [toward(a,d),toward(b,d)]
    return out
def at(s,r):
    side=-1 if s<.5 else 1;t=1-abs(2*s-1) # 0 at the foot, 1 at the crown
    a1=math.acos(C/R);straight=H0+DEEP;arc=R*a1;u=t*(straight+arc)
    if u<straight: return side*(W+r),u-DEEP
    amax=math.acos(C/(R+r));a=(u-straight)/arc*amax
    return side*((R+r)*math.cos(a)-C),H0+(R+r)*math.sin(a)
