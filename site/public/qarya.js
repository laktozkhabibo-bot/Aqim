(()=>{var Yd=0,su=1,Zd=2;var Ma=1,$d=2,lr=3,Qn=0,rn=1,xt=2,bi=0,cr=1,ei=2,ru=3,au=4,ur=5;var xs=100,Kd=101,Jd=102,jd=103,Qd=104,hr=200,ef=201,tf=202,nf=203,ou=204,lu=205,sf=206,rf=207,dr=208,af=209,of=210,lf=211,cf=212,uf=213,hf=214,Po=0,Io=1,Lo=2,ks=3,No=4,Do=5,Uo=6,Fo=7,cu=0,df=1,ff=2,wn=0,uu=1,hu=2,du=3,fu=4,pu=5,mu=6,gu=7,qc="attached",pf="detached",vu=300,wi=301,Bi=302,Sa=303,ba=304,Dn=1e3,yn=1001,Vs=1002,bt=1003,fr=1004;var wa=1005;var Ct=1006,ol=1007;var cn=1008;var un=1009,xu=1010,_u=1011,pr=1012,ll=1013,On=1014,Yt=1015,vn=1016,cl=1017,ul=1018,_s=1020,yu=35902,Mu=35899,Su=1021,bu=1022,An=1023,Yn=1026,ti=1027,mr=1028,hl=1029,zi=1030,dl=1031;var fl=1033,Aa=33776,Ta=33777,Ea=33778,Ra=33779,pl=35840,ml=35841,gl=35842,vl=35843,xl=36196,_l=37492,yl=37496,Ml=37488,Sl=37489,Ca=37490,bl=37491,wl=37808,Al=37809,Tl=37810,El=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Nl=37817,Dl=37818,Ul=37819,Fl=37820,Ol=37821,Bl=36492,zl=36494,kl=36495,Vl=36283,Gl=36284,Pa=36285,Hl=36286,mf=2200,gf=2201,vf=2202,rs=2300,as=2301,Ro=2302,Yc=2303,is=2400,ss=2401,Hr=2402,Wl=2500,xf=2501,wu=0,Ia=1,gr=2,_f=3200;var Xl=0,yf=1,Ai="",Ut="srgb",qt="srgb-linear",Wr="linear",vt="srgb";var Co=7680;var Mf=519,Sf=512,bf=513,wf=514,Au=515,Af=516,Tf=517,Tu=518,Eu=519,Ru=35044;var Cu="300 es",Mn=2e3,Gs=2001;function xm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _m={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_m.Float16Array=Float16Array);function ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ef(){let i=Hs("canvas");return i.style.display="block",i}var Jh={},Ws=null;function Xr(...i){let e="THREE."+i.shift();Ws?Ws("log",e,...i):console.log(e,...i)}function Rf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=Rf(i);let e="THREE."+i.shift();if(Ws)Ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Rf(i);let e="THREE."+i.shift();if(Ws)Ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Sn(...i){let e=i.join(" ");e in Jh||(Jh[e]=!0,He(...i))}function Cf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pf={[Po]:Po,[Lo]:Uo,[No]:No,[ks]:Do,[Io]:Io,[Uo]:Lo,[Fo]:Fo,[Do]:ks},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,zr=Math.PI/180,os=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Pu(i,e){return(i%e+e)%e}function Mm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sm(i,e,t){return i!==e?(t-i)/(e-i):0}function kr(i,e,t){return(1-t)*i+t*e}function bm(i,e,t,n){return kr(i,e,1-Math.exp(-t*n))}function wm(i,e=1){return e-Math.abs(Pu(i,e*2)-e)}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rm(i,e){return i+Math.random()*(e-i)}function Cm(i){return i*(.5-Math.random())}function Pm(i){i!==void 0&&(jh=i);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Im(i){return i*zr}function Lm(i){return i*os}function Nm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function La(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Um(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(l*u,o*h,o*d,l*c);break;case"YZY":i.set(o*d,l*u,o*h,l*c);break;case"ZXZ":i.set(o*h,o*d,l*u,l*c);break;case"XZX":i.set(l*u,o*m,o*f,l*c);break;case"YXY":i.set(o*f,l*u,o*m,l*c);break;case"ZYZ":i.set(o*m,o*f,l*u,l*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Yl={DEG2RAD:zr,RAD2DEG:os,generateUUID:Bn,clamp:at,euclideanModulo:Pu,mapLinear:Mm,inverseLerp:Sm,lerp:kr,damp:bm,pingpong:wm,smoothstep:Am,smootherstep:Tm,randInt:Em,randFloat:Rm,randFloatSpread:Cm,seededRandom:Pm,degToRad:Im,radToDeg:Lm,isPowerOfTwo:Nm,ceilPowerOfTwo:Dm,floorPowerOfTwo:La,setQuaternionFromProperEuler:Um,normalize:Lu,denormalize:Iu},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(h!==x||o!==d||c!==f||u!==m){let p=o*d+c*f+u*m+h*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-l;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,l=Math.sin(l*y)/w,o=o*g+d*l,c=c*g+f*l,u=u*g+m*l,h=h*g+x*l}else{o=o*g+d*l,c=c*g+f*l,u=u*g+m*l,h=h*g+x*l;let y=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=y,c*=y,u*=y,h*=y}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=l*m+u*h+o*f-c*d,e[t+1]=o*m+u*d+c*h-l*f,e[t+2]=c*m+u*f+l*d-o*h,e[t+3]=u*m-l*h-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),d=o(n/2),f=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],d=n+l+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),h=2*(r*n-a*t);return this.x=t+o*c+a*h-l*u,this.y=n+o*u+l*c-r*h,this.z=s+o*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new U,Qh=new Ft,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],w=s[4],M=s[7],R=s[2],b=s[5],v=s[8];return r[0]=a*x+l*y+o*R,r[3]=a*p+l*w+o*b,r[6]=a*g+l*M+o*v,r[1]=c*x+u*y+h*R,r[4]=c*p+u*w+h*b,r[7]=c*g+u*M+h*v,r[2]=d*x+f*y+m*R,r[5]=d*p+f*w+m*b,r[8]=d*g+f*M+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*a-l*c,d=l*o-u*r,f=c*r-a*o,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(l*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*o)*x,e[5]=(s*r-l*t)*x,e[6]=f*x,e[7]=(n*o-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(e,t)),this}rotate(e){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xc=new tt,ed=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let i={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qt]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var lt=Fm();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Hs("canvas")),As.width=e.width,As.height=e.height;let s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(_c(s[a].image)):r.push(_c(s[a]))}else r=_c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Bm=0,yc=new U,kt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,r=Ct,a=cn,l=An,o=un,c=i.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Bn(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=vu;kt.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],h=o[8],d=o[1],f=o[5],m=o[9],x=o[2],p=o[6],g=o[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,R=(g+1)/2,b=(u+d)/4,v=(h+x)/4,S=(m+p)/4;return w>M&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=v/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=v/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bo=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qr=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,o,c,u,h,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,h,d,f,m,x,p)}set(e,t,n,s,r,a,l,o,c,u,h,d,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,m=l*u,x=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-l*o,t[2]=x-d*c,t[6]=m+f*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,f=o*h,m=c*u,x=c*h;t[0]=d+x*l,t[4]=m*l-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-l,t[2]=f*l-m,t[6]=x+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,f=o*h,m=c*u,x=c*h;t[0]=d-x*l,t[4]=-a*h,t[8]=m+f*l,t[1]=f+m*l,t[5]=a*u,t[9]=x-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=l*u,x=l*h;t[0]=o*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=o*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*c,m=l*o,x=l*c;t[0]=o*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*o,f=a*c,m=l*o,x=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=l*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,km)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Pi.crossVectors(n,hn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Pi.crossVectors(n,hn)),Pi.normalize(),$a.crossVectors(hn,Pi),s[0]=Pi.x,s[4]=$a.x,s[8]=hn.x,s[1]=Pi.y,s[5]=$a.y,s[9]=hn.y,s[2]=Pi.z,s[6]=$a.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],w=n[7],M=n[11],R=n[15],b=s[0],v=s[4],S=s[8],O=s[12],P=s[1],I=s[5],N=s[9],E=s[13],C=s[2],L=s[6],V=s[10],F=s[14],z=s[3],k=s[7],W=s[11],X=s[15];return r[0]=a*b+l*P+o*C+c*z,r[4]=a*v+l*I+o*L+c*k,r[8]=a*S+l*N+o*V+c*W,r[12]=a*O+l*E+o*F+c*X,r[1]=u*b+h*P+d*C+f*z,r[5]=u*v+h*I+d*L+f*k,r[9]=u*S+h*N+d*V+f*W,r[13]=u*O+h*E+d*F+f*X,r[2]=m*b+x*P+p*C+g*z,r[6]=m*v+x*I+p*L+g*k,r[10]=m*S+x*N+p*V+g*W,r[14]=m*O+x*E+p*F+g*X,r[3]=y*b+w*P+M*C+R*z,r[7]=y*v+w*I+M*L+R*k,r[11]=y*S+w*N+M*V+R*W,r[15]=y*O+w*E+M*F+R*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=o*f-c*d,w=l*f-c*h,M=l*d-o*h,R=a*f-c*u,b=a*d-o*u,v=a*h-l*u;return t*(x*y-p*w+g*M)-n*(m*y-p*R+g*b)+s*(m*w-x*R+g*v)-r*(m*M-x*b+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=t*l-n*a,w=t*o-s*a,M=t*c-r*a,R=n*o-s*l,b=n*c-r*l,v=s*c-r*o,S=u*x-h*m,O=u*p-d*m,P=u*g-f*m,I=h*p-d*x,N=h*g-f*x,E=d*g-f*p,C=y*E-w*N+M*I+R*P-b*O+v*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=(l*E-o*N+c*I)*L,e[1]=(s*N-n*E-r*I)*L,e[2]=(x*v-p*b+g*R)*L,e[3]=(d*b-h*v-f*R)*L,e[4]=(o*P-a*E-c*O)*L,e[5]=(t*E-s*P+r*O)*L,e[6]=(p*M-m*v-g*w)*L,e[7]=(u*v-d*M+f*w)*L,e[8]=(a*N-l*P+c*S)*L,e[9]=(n*P-t*N-r*S)*L,e[10]=(m*b-x*M+g*y)*L,e[11]=(h*M-u*b-f*y)*L,e[12]=(l*O-a*I-o*S)*L,e[13]=(t*I-n*O+s*S)*L,e[14]=(x*w-m*R-p*y)*L,e[15]=(u*R-h*w+d*y)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,h=l+l,d=r*c,f=r*u,m=r*h,x=a*u,p=a*h,g=l*h,y=o*c,w=o*u,M=o*h,R=n.x,b=n.y,v=n.z;return s[0]=(1-(x+g))*R,s[1]=(f+M)*R,s[2]=(m-w)*R,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+g))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(m+w)*v,s[9]=(p-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),l=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let c=1/a,u=1/l,h=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=Mn,o=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(o)m=r/(a-r),x=a*r/(a-r);else if(l===Mn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Gs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Mn,o=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(o)m=1/(a-r),x=a/(a-r);else if(l===Mn)m=-2/(a-r),x=-(a+r)/(a-r);else if(l===Gs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new U,Rn=new st,zm=new U(0,0,0),km=new U(1,1,1),Pi=new U,$a=new U,hn=new U,nd=new st,id=new Ft,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vm=0,sd=new U,Es=new Ft,oi=new st,Ka=new U,Rr=new U,Gm=new U,Hm=new Ft,rd=new U(1,0,0),ad=new U(0,1,0),od=new U(0,0,1),ld={type:"added"},Wm={type:"removed"},Rs={type:"childadded",child:null},Mc={type:"childremoved",child:null},Sc=!0,bc=!0,It=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Fn,n=new Ft,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new tt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Rr,Ka,this.up):oi.lookAt(Ka,Rr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(oi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=e}};It.DEFAULT_UP=new U(0,1,0);var Tt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Pu(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wc(a,r,e+1/3),this.g=wc(a,r,e),this.b=wc(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=If[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return lt.workingToColorSpace(Jt.copy(this),e),Math.round(at(Jt.r*255,0,255))*65536+Math.round(at(Jt.g*255,0,255))*256+Math.round(at(Jt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let h=a-l;switch(c=u<=.5?h/(a+l):h/(2-a-l),a){case n:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-n)/h+2;break;case r:o=(n-s)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Ut){lt.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(ji),Cn.s===0&&(Cn.h=ji.h),ji.s===0&&(ji.h=Cn.h);let n=kr(Cn.h,ji.h,t),s=kr(Cn.s,ji.s,t),r=kr(Cn.l,ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ke;Ke.NAMES=If;var Ys=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new U,li=new U,Ac=new U,ci=new U,Cs=new U,Ps=new U,cd=new U,Tc=new U,Ec=new U,Rc=new U,Cc=new ct,Pc=new ct,Ic=new ct,Zr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),li.subVectors(n,t),Ac.subVectors(e,t);let a=Pn.dot(Pn),l=Pn.dot(li),o=Pn.dot(Ac),c=li.dot(li),u=li.dot(Ac),h=a*c-l*l;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*o-l*u)*d,m=(a*u-l*o)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,ci)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ci.x),o.addScaledVector(a,ci.y),o.addScaledVector(l,ci.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Ic.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),li.subVectors(e,t),Pn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Pn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Cs.subVectors(s,n),Ps.subVectors(r,n),Tc.subVectors(e,n);let o=Cs.dot(Tc),c=Ps.dot(Tc);if(o<=0&&c<=0)return t.copy(n);Ec.subVectors(e,s);let u=Cs.dot(Ec),h=Ps.dot(Ec);if(u>=0&&h<=u)return t.copy(s);let d=o*h-u*c;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(Cs,a);Rc.subVectors(e,r);let f=Cs.dot(Rc),m=Ps.dot(Rc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-o*m;if(x<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(Ps,l);let p=u*m-f*h;if(p<=0&&h-u>=0&&f-m>=0)return cd.subVectors(r,s),l=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(cd,l);let g=1/(p+x+d);return a=x*g,l=d*g,t.copy(n).addScaledVector(Cs,a).addScaledVector(Ps,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cr),ja.subVectors(this.max,Cr),Is.subVectors(e.a,Cr),Ls.subVectors(e.b,Cr),Ns.subVectors(e.c,Cr),!Lc(qm,Is,Ls,Ns,ja)))return!1;Ii.subVectors(Ls,Is),Li.subVectors(Ns,Ls),Qi.subVectors(Is,Ns);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return Lc(t,Is,Ls,Ns,ja)?(Qa.crossVectors(Ii,Li),t=[Qa.x,Qa.y,Qa.z],Lc(t,Is,Ls,Ns,ja)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new U,new U,new U,new U,new U,new U,new U,new U],In=new U,Ja=new fn,Is=new U,Ls=new U,Ns=new U,Ii=new U,Li=new U,Qi=new U,Cr=new U,ja=new U,Qa=new U,es=new U,qm=[1,0,0,0,1,0,0,0,1];function Lc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let l=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),o=e.dot(es),c=t.dot(es),u=n.dot(es);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Ot=new U,eo=new le,Ym=0,nt=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Yt,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lu(e,this.array)}};var Zs=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $s=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zm=new fn,Pr=new U,Nc=new U,an=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Nc)),this.expandByPoint(Pr.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$m=0,_n=new st,Dc=new It,Ds=new U,dn=new fn,Ir=new fn,Wn=new U,to=new U,no=new U,ft=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xm(e)?$s:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Dc.lookAt(e),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(to.addVectors(this.boundingBox.min,dn.min),no.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(to),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Ir.setFromBufferAttribute(l),this.morphTargetsRelative?(to.addVectors(dn.min,Ir.min),no.addVectors(dn.max,Ir.max),dn.expandByPoint(to),dn.expandByPoint(no)):(dn.expandByPoint(Ir.min),dn.expandByPoint(Ir.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Wn.fromBufferAttribute(l,c),o&&(Ds.fromBufferAttribute(e,c),Wn.add(Ds)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)l[O]=new U,o[O]=new U;let u=new U,h=new U,d=new U,f=new le,m=new le,x=new le,p=new U,g=new U;function y(O,P,I){c[O]=c[P]=c[I]=1,u.fromBufferAttribute(n,O),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,O),m.fromBufferAttribute(r,P),x.fromBufferAttribute(r,I),h.sub(u),d.sub(u),m.sub(f),x.sub(f);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(N),l[O].add(p),l[P].add(p),l[I].add(p),o[O].add(g),o[P].add(g),o[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,P=w.length;O<P;++O){let I=w[O],N=I.start,E=I.count;for(let C=N,L=Math.min(e.count,N+E);C<L;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new U,R=new U,b=new U,v=new U;function S(O){b.fromBufferAttribute(s,O),v.copy(b);let P=l[O];M.copy(P),M.sub(b.multiplyScalar(b.dot(P))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),R.crossVectors(v,P);let N=R.dot(o[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,N)}for(let O=0,P=n.count;O<P;++O)c[O]&&S(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,l=new U,o=new U,c=new U,u=new U,h=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),l.add(u),o.add(u),c.add(u),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(o.length*u),f=0,m=0;for(let x=0,p=o.length;x<p;x++){l.isInterleavedBufferAttribute?f=o[x]*l.data.stride+l.offset:f=o[x]*u;for(let g=0;g<u;g++)d[m++]=c[f++]}return new nt(d,u,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var tn=new U,Js=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lu(e,this.data.array)}},Uc=new U,Km=new U,Jm=new tt,Ln=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uc.subVectors(n,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jm.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jm=0,on=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=cr,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new U,Fc=new U,io=new U,so=new U,ls=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fc.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),so.copy(this.origin).sub(Fc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(io),l=so.dot(this.direction),o=-so.dot(io),c=so.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*o-l,d=a*l-o,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*l)+d*(a*h+d+2*o)+c}else d=r,h=Math.max(0,-(a*d+l)),f=-h*h+d*(d+2*o)+c;else d=-r,h=Math.max(0,-(a*d+l)),f=-h*h+d*(d+2*o)+c;else d<=-m?(h=Math.max(0,-(-a*r+l)),d=h>0?-r:Math.min(Math.max(-r,-o),r),f=-h*h+d*(d+2*o)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+c):(h=Math.max(0,-(a*r+l)),d=h>0?r:Math.min(Math.max(-r,-o),r),f=-h*h+d*(d+2*o)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+l)),f=-h*h+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fc).addScaledVector(io,d),f}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=n.x-a.x,y=n.y-a.y,w=n.z-a.z,M=Math.abs(o),R=Math.abs(c),b=Math.abs(u),v,S,O,P,I,N,E,C,L,V,F,z;if(M>=R&&M>=b?(O=o,N=h,L=m,z=g,o>=0?(v=c,S=u,P=d,I=f,E=x,C=p,V=y,F=w):(v=u,S=c,P=f,I=d,E=p,C=x,V=w,F=y)):R>=b?(O=c,N=d,L=x,z=y,c>=0?(v=u,S=o,P=f,I=h,E=p,C=m,V=w,F=g):(v=o,S=u,P=h,I=f,E=m,C=p,V=g,F=w)):(O=u,N=f,L=p,z=w,u>=0?(v=o,S=c,P=h,I=d,E=m,C=x,V=g,F=y):(v=c,S=o,P=d,I=h,E=x,C=m,V=y,F=g)),O===0)return null;let k=v/O,W=S/O,X=1/O,Y=P-k*N,se=I-W*N,q=E-k*L,oe=C-W*L,re=V-k*z,we=F-W*z,ge=re*oe-we*q,Le=Y*we-se*re,Xe=q*se-oe*Y;if(s){if(ge<0||Le<0||Xe<0)return null}else if((ge<0||Le<0||Xe<0)&&(ge>0||Le>0||Xe>0))return null;let Be=ge+Le+Xe;if(Be===0)return null;let We=X*(ge*N+Le*L+Xe*z);return(Be>0?We<0:We>0)?null:this.at(We/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hd=new st,ts=new ls,ro=new an,dd=new U,ao=new U,oo=new U,lo=new U,fd=new U,pd=new U,md=new U,co=new le,uo=new le,ho=new le,Oc=new ct,fo=new ct,gd=new U,po=new U,gt=class extends It{constructor(e=new ft,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){fo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=o[c];h!==0&&(Oc.fromBufferAttribute(a[c],t),l?fo.addScaledVector(Oc,h):fo.addScaledVector(Oc.sub(n),h))}n.add(fo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(ro.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ro,dd)===null||ts.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(hd.copy(r).invert(),ts.copy(e.ray).applyMatrix4(hd),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,R=w;M<R;M+=3){let b=l.getX(M),v=l.getX(M+1),S=l.getX(M+2);s=mo(this,g,e,n,c,u,h,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=l.getX(p),w=l.getX(p+1),M=l.getX(p+2);s=mo(this,a,e,n,c,u,h,y,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,R=w;M<R;M+=3){let b=M,v=M+1,S=M+2;s=mo(this,g,e,n,c,u,h,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=p,w=p+1,M=p+2;s=mo(this,a,e,n,c,u,h,y,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Qm(i,e,t,n,s,r,a,l){let o;if(e.side===rn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===Qn,l),o===null)return null;po.copy(l),po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,ao),i.getVertexAttribute("position",o,oo),i.getVertexAttribute("position",c,lo);let u=Qm(i,e,t,n,ao,oo,lo,gd);if(u){let h=new U;Zr.getBarycoord(gd,ao,oo,lo,h),s&&(i.getVertexAttribute("uv",l,co),i.getVertexAttribute("uv",o,uo),i.getVertexAttribute("uv",c,ho),u.uv=new le().addScaledVector(co,h.x).addScaledVector(uo,h.y).addScaledVector(ho,h.z)),r&&(i.getVertexAttribute("uv1",l,co),i.getVertexAttribute("uv1",o,uo),i.getVertexAttribute("uv1",c,ho),u.uv1=new le().addScaledVector(co,h.x).addScaledVector(uo,h.y).addScaledVector(ho,h.z)),a&&(i.getVertexAttribute("normal",l,fd),i.getVertexAttribute("normal",o,pd),i.getVertexAttribute("normal",c,md),u.normal=new U().addScaledVector(fd,h.x).addScaledVector(pd,h.y).addScaledVector(md,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new U,materialIndex:0};Zr.getNormal(ao,oo,lo,d.normal),u.face=d,u.barycoord=h}return u}var Lr=new ct,vd=new ct,xd=new ct,_d=new ct,Nr=new ct,go=new U,Bc=new an,yd=new st,zc=new ls,$r=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qc,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,go),this.boundingBox.expandByPoint(go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,go),this.boundingSphere.expandByPoint(go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bc.copy(this.boundingSphere),Bc.applyMatrix4(s),e.ray.intersectsSphere(Bc)!==!1&&(yd.copy(s).invert(),zc.copy(e.ray).applyMatrix4(yd),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Nr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Nr),n.x=Nr.x,n.y=Nr.y,n.z=Nr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pf?this.bindMatrixInverse.copy(this.bindMatrix).invert():He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vd.fromBufferAttribute(s.attributes.skinIndex,e),xd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Lr.copy(t),t.set(0,0,0,0)):(Lr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Lr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=xd.getComponent(r);if(a!==0){let l=vd.getComponent(r);_d.copy(Lr).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(_d,a)}}return t.isVector4&&(t.w=Lr.w),t.applyMatrix4(this.bindMatrixInverse)}},js=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},$n=class extends kt{constructor(e=null,t=1,n=1,s,r,a,l,o,c=bt,u=bt,h,d){super(null,a,l,o,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=new st,e0=new st,Kr=class i{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:e0;Md.multiplyMatrices(l,t[r]),Md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $n(t,e,e,An,Yt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(He("Skeleton: No bone found with UUID:",r),a=new js),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},Wt=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new st,Sd=new st,vo=[],bd=new fn,t0=new st,Dr=new gt,Ur=new an,Ui=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),bd.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Ur.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Sd.multiplyMatrices(n,Us),Dr.matrixWorld=Sd,Dr.raycast(e,vo);for(let a=0,l=vo.length;a<l;a++){let o=vo[a];o.instanceId=r,o.object=this,t.push(o)}vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $n(new Float32Array(s*this.count),s,this.count,mr,Yt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new an,n0=new le(.5,.5),xo=new U,Fi=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],w=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,g-m,R-y).normalize(),s[1].setComponents(c+a,f+u,g+m,R+y).normalize(),s[2].setComponents(c+l,f+h,g+x,R+w).normalize(),s[3].setComponents(c-l,f-h,g-x,R-w).normalize(),n)s[4].setComponents(o,d,p,M).normalize(),s[5].setComponents(c-o,f-d,g-p,R-M).normalize();else if(s[4].setComponents(c-o,f-d,g-p,R-M).normalize(),t===Mn)s[5].setComponents(c+o,f+d,g+p,R+M).normalize();else if(t===Gs)s[5].setComponents(o,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=n0.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new st,ko=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(wd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qs=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vo=new U,Go=new U,Ad=new st,Fr=new ls,_o=new an,kc=new U,Td=new U,cs=class extends It{constructor(e=new ft,t=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vo.fromBufferAttribute(t,s-1),Go.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Go);e.setAttribute("lineDistance",new _t(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Ad.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(Ad);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=u.getX(x),y=u.getX(x+1),w=yo(this,e,Fr,o,g,y,x);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(m-1),p=u.getX(f),g=yo(this,e,Fr,o,x,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=yo(this,e,Fr,o,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=yo(this,e,Fr,o,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function yo(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(Vo.fromBufferAttribute(l,s),Go.fromBufferAttribute(l,r),t.distanceSqToSegment(Vo,Go,kc,Td)>n)return;kc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:Td.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ed=new U,Rd=new U,Jr=class extends cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ed.fromBufferAttribute(t,s),Rd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ed.distanceTo(Rd);e.setAttribute("lineDistance",new _t(n,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jr=class extends cs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},er=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cd=new st,Zc=new ls,Mo=new an,So=new U,pi=class extends It{constructor(e=new ft,t=new er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;Cd.copy(s).invert(),Zc.copy(e.ray).applyMatrix4(Cd);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);So.fromBufferAttribute(h,p),Pd(So,p,o,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,x=f;m<x;m++)So.fromBufferAttribute(h,m),Pd(So,m,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Pd(i,e,t,n,s,r,a){let l=Zc.distanceSqToPoint(i);if(l<t){let o=new U;Zc.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends kt{constructor(e=[],t=wi,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},us=class extends kt{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends kt{constructor(e,t,n=On,s,r,a,l=bt,o=bt,c,u=Yn,h=1){if(u!==Yn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends mi{constructor(e,t=On,n=wi,s,r,a=bt,l=bt,o,c=Yn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pn=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function m(x,p,g,y,w,M,R,b,v,S,O){let P=M/v,I=R/S,N=M/2,E=R/2,C=b/2,L=v+1,V=S+1,F=0,z=0,k=new U;for(let W=0;W<V;W++){let X=W*I-E;for(let Y=0;Y<L;Y++){let se=Y*P-N;k[x]=se*y,k[p]=X*w,k[g]=C,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[g]=b>0?1:-1,u.push(k.x,k.y,k.z),h.push(Y/v),h.push(1-W/S),F+=1}}for(let W=0;W<S;W++)for(let X=0;X<v;X++){let Y=d+X+L*W,se=d+X+L*(W+1),q=d+(X+1)+L*(W+1),oe=d+(X+1)+L*W;o.push(Y,se,oe),o.push(se,q,oe),z+=6}l.addGroup(f,z,O),f+=z,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new le:new U);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],l=new U,o=new st;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends mn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,f=c-this.aY;o=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ho=class extends tr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,h){let d=(a-r)/c-(l-r)/(c+u)+(l-a)/u,f=(l-a)/u-(o-a)/(u+h)+(o-l)/h;d*=u,f*=u,s(a,l,d,f)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Id=new U,Ld=new U,Vc=new Nu,Gc=new Nu,Hc=new Nu,nr=class extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Ld.subVectors(s[0],s[1]).add(s[0]),c=Ld);let h=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Id.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Id),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Vc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,p),Gc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,p),Hc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Gc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Hc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Vc.calc(o),Gc.calc(o),Hc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function i0(i,e){let t=1-i;return t*t*e}function s0(i,e){return 2*(1-i)*i*e}function r0(i,e){return i*i*e}function Vr(i,e,t,n){return i0(i,e)+s0(i,t)+r0(i,n)}function a0(i,e){let t=1-i;return t*t*t*e}function o0(i,e){let t=1-i;return 3*t*t*i*e}function l0(i,e){return 3*(1-i)*i*i*e}function c0(i,e){return i*i*i*e}function Gr(i,e,t,n,s){return a0(i,e)+o0(i,t)+l0(i,n)+c0(i,s)}var na=class extends mn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Gr(e,s.x,r.x,a.x,l.x),Gr(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wo=class extends mn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Gr(e,s.x,r.x,a.x,l.x),Gr(e,s.y,r.y,a.y,l.y),Gr(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends mn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends mn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends mn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends mn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y),Vr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Nd(l,o.x,c.x,u.x,h.x),Nd(l,o.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},qo=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:nr,CubicBezierCurve:na,CubicBezierCurve3:Wo,EllipseCurve:tr,LineCurve:ia,LineCurve3:Xo,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:aa}),Yo=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new qo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hs=class extends Yo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ia(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new sa(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new na(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new tr(e,t,n,s,r,a,l,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gi=class extends hs{constructor(e){super(e),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new hs().fromJSON(s))}return this}};function u0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=m0(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let u=l,h=o;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<l&&(l=f),m<o&&(o=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-l,h-o),c=c!==0?32767/c:0}return oa(r,a,t,l,o,c,0),a}function Lf(i,e,t,n,s){let r;if(s===T0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Dd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Dd(a/n|0,i[a],i[a+1],r);return r&&ir(r,r.next)&&(ca(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ir(t,t.next)||Pt(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&y0(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?d0(i,n,s,r):h0(i)){e.push(o.i,i.i,c.i),ca(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=f0(ds(i),e),oa(i,e,t,n,s,r,2)):a===2&&p0(i,e,t,n,s,r):oa(ds(i),e,t,n,s,r,1);break}}}function h0(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(l,o,c),d=Math.max(s,r,a),f=Math.max(l,o,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Or(s,l,r,o,a,c,m.x,m.y)&&Pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function d0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(l,o,c),m=Math.min(u,h,d),x=Math.max(l,o,c),p=Math.max(u,h,d),g=$c(f,m,e,t,n),y=$c(x,p,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=g&&M&&M.z<=y;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Or(l,u,o,h,c,d,w.x,w.y)&&Pt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Or(l,u,o,h,c,d,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Or(l,u,o,h,c,d,w.x,w.y)&&Pt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Or(l,u,o,h,c,d,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function f0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ir(n,s)&&Df(n,t,t.next,s)&&la(n,s)&&la(s,n)&&(e.push(n.i,t.i,s.i),ca(t),ca(t.next),t=i=s),t=t.next}while(t!==i);return ds(t)}function p0(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&b0(a,l)){let o=Uf(a,l);a=ds(a,a.next),o=ds(o,o.next),oa(a,e,t,n,s,r,0),oa(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function m0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=Lf(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(S0(c))}s.sort(g0);for(let r=0;r<s.length;r++)t=v0(s[r],t);return t}function g0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function v0(i,e){let t=x0(i,e);if(!t)return e;let n=Uf(t,i);return ds(n,n.next),ds(t,t.next)}function x0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ir(i,t))return t;do{if(ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Nf(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);la(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&_0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==l);return a}function _0(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function y0(i,e,t,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function $c(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function S0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nf(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function Or(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Nf(i,e,t,n,s,r,a,l)}function b0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!w0(i,e)&&(la(i,e)&&la(e,i)&&A0(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||ir(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ir(i,e){return i.x===e.x&&i.y===e.y}function Df(i,e,t,n){let s=wo(Pt(i,e,t)),r=wo(Pt(i,e,n)),a=wo(Pt(t,n,i)),l=wo(Pt(t,n,e));return!!(s!==r&&a!==l||s===0&&bo(i,t,e)||r===0&&bo(i,n,e)||a===0&&bo(t,i,n)||l===0&&bo(t,e,n))}function bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wo(i){return i>0?1:i<0?-1:0}function w0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Df(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function la(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function A0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uf(i,e){let t=Kc(i.i,i.x,i.y),n=Kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dd(i,e,t,n){let s=Kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jc=class{static triangulate(e,t,n=2){return u0(e,t,n)}},Nn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ud(e),Fd(n,e);let a=e.length;t.forEach(Ud);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,Fd(n,t[o]);let l=Jc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Ud(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fs=class i extends ft{constructor(e=new gi([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:E0,w,M=!1,R,b,v,S;if(g){w=g.getSpacedPoints(u),M=!0,d=!1;let ae=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(u,ae),b=new U,v=new U,S=new U}d||(p=0,f=0,m=0,x=0);let O=l.extractPoints(c),P=O.shape,I=O.holes;!Nn.isClockWise(P)&&(P=P.reverse());for(let ae=0,xe=I.length;ae<xe;ae++){let Me=I[ae];Nn.isClockWise(Me)&&(I[ae]=Me.reverse())}function E(ae){let Me=10000000000000001e-36,Ne=ae[0];for(let $=1;$<=ae.length;$++){let ve=$%ae.length,Se=ae[ve],Ae=Se.x-Ne.x,Fe=Se.y-Ne.y,Ve=Ae*Ae+Fe*Fe,B=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(Ne.x),Math.abs(Ne.y)),et=Me*B*B;if(Ve<=et){ae.splice(ve,1),$--;continue}Ne=Se}}E(P),I.forEach(E);let C=I.length,L=P;for(let ae=0;ae<C;ae++){let xe=I[ae];P=P.concat(xe)}function V(ae,xe,Me){return xe||$e("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(xe,Me)}let F=P.length;function z(ae,xe,Me){let Ne,$,ve,Se=ae.x-xe.x,Ae=ae.y-xe.y,Fe=Me.x-ae.x,Ve=Me.y-ae.y,B=Se*Se+Ae*Ae,et=Se*Ve-Ae*Fe;if(Math.abs(et)>Number.EPSILON){let Je=Math.sqrt(B),rt=Math.sqrt(Fe*Fe+Ve*Ve),ie=xe.x-Ae/Je,ye=xe.y+Se/Je,de=Me.x-Ve/rt,be=Me.y+Fe/rt,T=((de-ie)*Ve-(be-ye)*Fe)/(Se*Ve-Ae*Fe);Ne=ie+Se*T-ae.x,$=ye+Ae*T-ae.y;let _=Ne*Ne+$*$;if(_<=2)return new le(Ne,$);ve=Math.sqrt(_/2)}else{let Je=!1;Se>Number.EPSILON?Fe>Number.EPSILON&&(Je=!0):Se<-Number.EPSILON?Fe<-Number.EPSILON&&(Je=!0):Math.sign(Ae)===Math.sign(Ve)&&(Je=!0),Je?(Ne=-Ae,$=Se,ve=Math.sqrt(B)):(Ne=Se,$=Ae,ve=Math.sqrt(B/2))}return new le(Ne/ve,$/ve)}let k=[];for(let ae=0,xe=L.length,Me=xe-1,Ne=ae+1;ae<xe;ae++,Me++,Ne++)Me===xe&&(Me=0),Ne===xe&&(Ne=0),k[ae]=z(L[ae],L[Me],L[Ne]);let W=[],X,Y=k.concat();for(let ae=0,xe=C;ae<xe;ae++){let Me=I[ae];X=[];for(let Ne=0,$=Me.length,ve=$-1,Se=Ne+1;Ne<$;Ne++,ve++,Se++)ve===$&&(ve=0),Se===$&&(Se=0),X[Ne]=z(Me[Ne],Me[ve],Me[Se]);W.push(X),Y=Y.concat(X)}let se;if(p===0)se=Nn.triangulateShape(L,I);else{let ae=[],xe=[];for(let Me=0;Me<p;Me++){let Ne=Me/p,$=f*Math.cos(Ne*Math.PI/2),ve=m*Math.sin(Ne*Math.PI/2)+x;for(let Se=0,Ae=L.length;Se<Ae;Se++){let Fe=V(L[Se],k[Se],ve);Le(Fe.x,Fe.y,-$),Ne===0&&ae.push(Fe)}for(let Se=0,Ae=C;Se<Ae;Se++){let Fe=I[Se];X=W[Se];let Ve=[];for(let B=0,et=Fe.length;B<et;B++){let Je=V(Fe[B],X[B],ve);Le(Je.x,Je.y,-$),Ne===0&&Ve.push(Je)}Ne===0&&xe.push(Ve)}}se=Nn.triangulateShape(ae,xe)}let q=se.length,oe=m+x;for(let ae=0;ae<F;ae++){let xe=d?V(P[ae],Y[ae],oe):P[ae];M?(v.copy(R.normals[0]).multiplyScalar(xe.x),b.copy(R.binormals[0]).multiplyScalar(xe.y),S.copy(w[0]).add(v).add(b),Le(S.x,S.y,S.z)):Le(xe.x,xe.y,0)}for(let ae=1;ae<=u;ae++)for(let xe=0;xe<F;xe++){let Me=d?V(P[xe],Y[xe],oe):P[xe];M?(v.copy(R.normals[ae]).multiplyScalar(Me.x),b.copy(R.binormals[ae]).multiplyScalar(Me.y),S.copy(w[ae]).add(v).add(b),Le(S.x,S.y,S.z)):Le(Me.x,Me.y,h/u*ae)}for(let ae=p-1;ae>=0;ae--){let xe=ae/p,Me=f*Math.cos(xe*Math.PI/2),Ne=m*Math.sin(xe*Math.PI/2)+x;for(let $=0,ve=L.length;$<ve;$++){let Se=V(L[$],k[$],Ne);Le(Se.x,Se.y,h+Me)}for(let $=0,ve=I.length;$<ve;$++){let Se=I[$];X=W[$];for(let Ae=0,Fe=Se.length;Ae<Fe;Ae++){let Ve=V(Se[Ae],X[Ae],Ne);M?Le(Ve.x,Ve.y+w[u-1].y,w[u-1].x+Me):Le(Ve.x,Ve.y,h+Me)}}}re(),we();function re(){let ae=s.length/3;if(d){let xe=0,Me=F*xe;for(let Ne=0;Ne<q;Ne++){let $=se[Ne];Xe($[2]+Me,$[1]+Me,$[0]+Me)}xe=u+p*2,Me=F*xe;for(let Ne=0;Ne<q;Ne++){let $=se[Ne];Xe($[0]+Me,$[1]+Me,$[2]+Me)}}else{for(let xe=0;xe<q;xe++){let Me=se[xe];Xe(Me[2],Me[1],Me[0])}for(let xe=0;xe<q;xe++){let Me=se[xe];Xe(Me[0]+F*u,Me[1]+F*u,Me[2]+F*u)}}n.addGroup(ae,s.length/3-ae,0)}function we(){let ae=s.length/3,xe=0;ge(L,xe),xe+=L.length;for(let Me=0,Ne=I.length;Me<Ne;Me++){let $=I[Me];ge($,xe),xe+=$.length}n.addGroup(ae,s.length/3-ae,1)}function ge(ae,xe){let Me=ae.length;for(;--Me>=0;){let Ne=Me,$=Me-1;$<0&&($=ae.length-1);for(let ve=0,Se=u+p*2;ve<Se;ve++){let Ae=F*ve,Fe=F*(ve+1),Ve=xe+Ne+Ae,B=xe+$+Ae,et=xe+$+Fe,Je=xe+Ne+Fe;Be(Ve,B,et,Je)}}}function Le(ae,xe,Me){o.push(ae),o.push(xe),o.push(Me)}function Xe(ae,xe,Me){We(ae),We(xe),We(Me);let Ne=s.length/3,$=y.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);je($[0]),je($[1]),je($[2])}function Be(ae,xe,Me,Ne){We(ae),We(xe),We(Ne),We(xe),We(Me),We(Ne);let $=s.length/3,ve=y.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);je(ve[0]),je(ve[1]),je(ve[3]),je(ve[1]),je(ve[2]),je(ve[3])}function We(ae){s.push(o[ae*3+0]),s.push(o[ae*3+1]),s.push(o[ae*3+2])}function je(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return R0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qo[s.type]().fromJSON(s)),new i(n,e.options)}},E0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new le(r,a),new le(l,o),new le(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(l-u)<Math.abs(a-c)?[new le(a,1-o),new le(c,1-h),new le(d,1-m),new le(x,1-g)]:[new le(l,1-o),new le(u,1-h),new le(f,1-m),new le(p,1-g)]}};function R0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bn=class i extends ft{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],u=1/t,h=new U,d=new le,f=new U,m=new U,x=new U,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),o.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),o.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=t;y++){let w=n+y*u*s,M=Math.sin(w),R=Math.cos(w);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*M,h.y=e[b].y,h.z=e[b].x*R,a.push(h.x,h.y,h.z),d.x=y/t,d.y=b/(e.length-1),l.push(d.x,d.y);let v=o[3*b+0]*M,S=o[3*b+1],O=o[3*b+0]*R;c.push(v,S,O)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let M=w+y*e.length,R=M,b=M+e.length,v=M+e.length+1,S=M+1;r.push(R,b,S),r.push(v,S,b)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(l,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var jt=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,h=e/l,d=t/o,f=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let y=g*d-a;for(let w=0;w<c;w++){let M=w*h-r;m.push(M,-y,0),x.push(0,0,1),p.push(w/l),p.push(1-g/o)}}for(let g=0;g<o;g++)for(let y=0;y<l;y++){let w=y+c*g,M=y+c*(g+1),R=y+1+c*(g+1),b=y+1+c*g;f.push(w,M,b),f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ua=class i extends ft{constructor(e=new gi([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(l,o,u),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(r,3)),this.setAttribute("uv",new _t(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;Nn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Nn.isClockWise(y)===!0&&(m[p]=y.reverse())}let x=Nn.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];f=f.concat(y)}for(let p=0,g=f.length;p<g;p++){let y=f[p];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],w=y[0]+h,M=y[1]+h,R=y[2]+h;n.push(w,M,R),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return C0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function C0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ps=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,u=[],h=new U,d=new U,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],w=g/n,M=a+w*l,R=e*Math.cos(M),b=Math.sqrt(e*e-R*R),v=0;g===0&&a===0?v=.5/t:g===n&&o===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let O=S/t,P=s+O*r;h.x=-b*Math.cos(P),h.y=R,h.z=b*Math.sin(P),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(O+v,1-w),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let w=u[g][y+1],M=u[g][y],R=u[g+1][y],b=u[g+1][y+1];(g!==0||a>0)&&f.push(w,M,b),(g!==n-1||o<Math.PI)&&f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ha=class i extends ft{constructor(e=new ra(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new U,o=new U,c=new le,u=new U,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function x(){for(let w=0;w<t;w++)p(w);p(r===!1?t:0),y(),g()}function p(w){u=e.getPointAt(w/t,u);let M=a.normals[w],R=a.binormals[w];for(let b=0;b<=s;b++){let v=b/s*Math.PI*2,S=Math.sin(v),O=-Math.cos(v);o.x=O*M.x+S*R.x,o.y=O*M.y+S*R.y,o.z=O*M.z+S*R.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,h.push(l.x,l.y,l.z)}}function g(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){let R=(s+1)*(w-1)+(M-1),b=(s+1)*w+(M-1),v=(s+1)*w+M,S=(s+1)*(w-1)+M;m.push(R,b,S),m.push(b,v,S)}}function y(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)c.x=w/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Od(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function P0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Du(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Ff={clone:ys,merge:Qt},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=P0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zo=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ms=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends ms{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $o=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Di(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Br(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function N0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[l+o]}return s}function D0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Kn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:is,endingEnd:is}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ss:r=e,l=2*t-n;break;case Hr:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case ss:a=e,o=2*n-t;break;case Hr:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*x+.5*m,M=f*p-f*x;for(let R=0;R!==l;++R)r[R]=g*a[u+R]+y*a[c+R]+w*a[o+R]+M*a[h+R];return r}},da=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==l;++d)r[d]=a[c+d]*h+a[o+d]*u;return r}},jo=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends Kn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==l;++p)r[p]=a[c+p]*x+a[o+p]*m;return r}let d=l*2,f=e-1;for(let m=0;m!==l;++m){let x=a[c+m],p=a[o+m],g=f*d+m*2,y=h[g],w=h[g+1],M=e*d+m*2,R=u[M],b=u[M+1],v=F0(n,t,y,R,s);r[m]=Of(v,x,w,b,p)}return r}};function Of(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function U0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function F0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Of(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=U0(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Di(t,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Di(e.times,Array),values:Di(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Br(e.settings)&&(n.settings={inTangents:Di(e.settings.inTangents,Array),outTangents:Di(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rs:t=this.InterpolantFactoryMethodDiscrete;break;case as:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break;case Yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return as;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Br(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Br(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){$e("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){$e("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&ym(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let h=l*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let h=l*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=as;var vi=class extends ln{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=rs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var xi=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};xi.prototype.ValueTypeName="number";var el=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Ft.slerpFlat(r,0,a,c-l,a,c,o);return r}},_i=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends ln{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=rs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";var gs=class{constructor(e="",t=-1,n=[],s=Wl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(B0(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let u=N0(o);o=Bd(o,1,u),c=Bd(c,1,u),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new xi(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function O0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return fa;case"quaternion":return _i;case"bool":case"boolean":return vi;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function B0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=O0(i.type);if(i.times===void 0){let n=[],s=[];D0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Br(i.settings)&&(t.settings={inTangents:Di(i.settings.inTangents,Float32Array),outTangents:Di(i.settings.outTangents,Float32Array)}),t}var qn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var tl=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new tl,Jn=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var di={},jc=class extends Error{constructor(e,t){super(e),this.response=t}},sr=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(di[e]!==void 0){di[e].push({onLoad:t,onProgress:n,onError:s});return}di[e]=[],di[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&He("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=di[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,p=new ReadableStream({start(g){y();function y(){h.read().then(({done:w,value:M})=>{if(w)g.close();else{x+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,v=u.length;b<v;b++){let S=u[b];S.onProgress&&S.onProgress(R)}g.enqueue(M),y()}},w=>{g.error(w)})}}});return new Response(p)}else throw new jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(l),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{qn.add(`file:${e}`,c);let u=di[e];delete di[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=di[e];if(u===void 0)throw this.manager.itemError(e),c;delete di[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fs=new WeakMap,nl=class extends Jn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Fs.get(a);h===void 0&&(h=[],Fs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let l=Hs("img");function o(){u(),t&&t(this);let h=Fs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Fs.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),qn.remove(`image:${e}`);let d=Fs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),qn.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var vs=class extends Jn{constructor(e){super(e)}load(e,t,n,s){let r=new kt,a=new nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},rr=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Wc=new st,Gd=new U,Hd=new U,ar=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ao=new U,To=new Ft,Xn=new U,pa=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ao,To,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,To,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ao,To,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,To,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new U,Wd=new le,Xd=new le,zt=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qc=class extends ar{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ma=class extends rr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},eu=class extends ar{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mi=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tu=class extends ar{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Si=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},jn=class extends ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xc=new WeakMap,xa=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&He("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&He("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Xc.has(a)===!0?(s&&s(Xc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Xc.set(o,c),qn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});qn.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Os=-90,Bs=1,or=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Os,Bs,e,t);s.layers=this.layers,this.add(s);let r=new zt(Os,Bs,e,t);r.layers=this.layers,this.add(r);let a=new zt(Os,Bs,e,t);a.layers=this.layers,this.add(a);let l=new zt(Os,Bs,e,t);l.layers=this.layers,this.add(l);let o=new zt(Os,Bs,e,t);o.layers=this.layers,this.add(o);let c=new zt(Os,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},il=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let l=0;l!==s;++l)n[r+l]=n[l];a=t}else{a+=t;let l=t/a;this._mixBufferRegion(n,r,0,l,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let o=t*this._origIndex;this._mixBufferRegion(n,s,o,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(n[o]!==n[o+t]){l.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ft.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ft.multiplyQuaternionsFlat(e,a,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let l=0;l!==r;++l){let o=t+l;e[o]=e[o]*a+e[n+l]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]+e[n+a]*s}}},Uu="\\[\\]\\.:\\/",z0=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",k0="[^"+Uu.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",Fu),G0=/(WCOD+)?/.source.replace("WCOD",k0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),X0=new RegExp("^"+V0+G0+H0+W0+"$"),q0=["material","materials","bones","map"],Eo=["__proto__","constructor","prototype"],nu=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=X0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(Eo.includes(n)||Eo.includes(t.objectIndex)||Eo.includes(s)||Eo.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=nu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,l=new Array(a),o={endingStart:is,endingEnd:is};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);l[c]=u,u.settings=o}this._interpolantSettings=o,this._interpolants=l,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=gf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,l=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(l,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,l=this._timeScaleInterpolant;l===null&&(l=s._lendControlInterpolant(),this._timeScaleInterpolant=l);let o=l.parameterPositions,c=l.sampleValues;return o[0]=r,o[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let o=(e-r)*n;o<0||n===0?t=0:(this._startTime=null,t=n*o)}t*=this._updateTimeScale(e);let a=this._updateTime(t),l=this._updateWeight(e);if(l>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case xf:for(let u=0,h=o.length;u!==h;++u)o[u].evaluate(a),c[u].accumulateAdditive(l);break;case Wl:default:for(let u=0,h=o.length;u!==h;++u)o[u].evaluate(a),c[u].accumulate(s,l)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===vf;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===mf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let l=Math.floor(s/t);s-=t*l,r+=Math.abs(l);let o=this.repetitions-r;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=ss,s.endingEnd=ss):(e?s.endingStart=this.zeroSlopeAtStart?ss:is:s.endingStart=Hr,t?s.endingEnd=this.zeroSlopeAtEnd?ss:is:s.endingEnd=Hr),s.endingStart!==r||s.endingEnd!==a){let l=this._interpolants;for(let o=0,c=l.length;o!==c;++o)l[o]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let l=a.parameterPositions,o=a.sampleValues;return l[0]=r,o[0]=t,l[1]=r+e,o[1]=n,this}},Y0=new Float32Array(1),_a=class extends Un{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,l=e._interpolants,o=n.uuid,c=this._bindingsByRootAndName,u=c.get(o);u===void 0&&(u=new Map,c.set(o,u));for(let h=0;h!==r;++h){let d=s[h],f=d.name,m=u.get(f);if(m!==void 0)++m.referenceCount,a[h]=m;else{if(m=a[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,o,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;m=new sl(St.create(n,f,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,o,f),a[h]=m}l[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let l=a.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,l=a.get(r),o=l.knownActions,c=o[o.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,o[u]=c,o.pop(),e._byClipCacheIndex=null;let h=l.actionByRoot,d=(e._localRoot||this._root).uuid;h.delete(d),o.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,l=a.get(s),o=t[t.length-1],c=e._cacheIndex;o._cacheIndex=c,t[c]=o,t.pop(),l.delete(r),l.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new da(new Float32Array(2),new Float32Array(2),1,Y0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?gs.findByName(s,e):e,l=a!==null?a.uuid:e,o=this._actionsByClip.get(l),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Wl),o!==void 0){let h=o.actionByRoot.get(r);if(h!==void 0&&h.blendMode===n)return h;c=o.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new rl(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,l,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?gs.findByName(n,e):e,a=r?r.uuid:e,l=this._actionsByClip.get(a);return l!==void 0&&l.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let l=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)l[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let l=0,o=a.length;l!==o;++l){let c=a[l];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let l=a.actionByRoot.get(t);l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var iu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},qd=new le,al=class{constructor(e=new le(1/0,1/0),t=new le(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var ya=class{constructor(){this.type="ShapePath",this.color=new Ke,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new hs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(o,c){let u=!1,h=c.length;for(let d=0,f=h-1;d<h;f=d++){let m=c[d],x=c[f];m.y>o.y!=x.y>o.y&&o.x<(x.x-m.x)*(o.y-m.y)/(x.y-m.y)+m.x&&(u=!u)}return u}function t(o,c){let u=c.getCenter(new le);if(e(u,o))return u;let h=u.y,d=[],f=o.length;for(let m=0;m<f;m++){let x=o[m],p=o[(m+1)%f];if(x.y>h!=p.y>h){let g=x.x+(h-x.y)*(p.x-x.x)/(p.y-x.y);d.push(g)}}return d.length>1&&(d.sort((m,x)=>m-x),u.x=(d[0]+d[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(He('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(o=>o!==0):(o=>(o&1)!==0),r=[];for(let o of this.subPaths){let c=o.getPoints();if(c.length<3)continue;let u=Nn.area(c);if(u===0)continue;let h=new al;for(let d=0;d<c.length;d++)h.expandByPoint(c[d]);r.push({subPath:o,points:c,boundingBox:h,interiorPoint:t(c,h),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((o,c)=>c.absArea-o.absArea);for(let o=0;o<r.length;o++){let c=r[o],u=0;for(let h=o-1;h>=0;h--){let d=r[h];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,u=d.winding,c.winding+=u;break}}s(c.winding)===s(u)&&(c.exclude=!0)}for(let o of r)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let a=[],l=new Map;for(let o of r){if(o.exclude||o.role!=="outer")continue;let c=new gi;c.curves=o.subPath.curves,a.push(c),l.set(o,c)}for(let o of r){if(o.exclude||o.role!=="hole")continue;let c=l.get(o.container);if(!c)continue;let u=new hs;u.curves=o.subPath.curves,c.holes.push(u)}return a}};function Ou(i,e,t,n){let s=Z0(n);switch(t){case Su:return i*e;case mr:return i*e/s.components*s.byteLength;case hl:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case dl:return i*e*2/s.components*s.byteLength;case bu:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case fl:return i*e*4/s.components*s.byteLength;case Aa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case vl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case xl:case _l:case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:case Ca:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pa:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z0(i){switch(i){case un:case xu:return{byteLength:1,components:1};case pr:case _u:case vn:return{byteLength:2,components:1};case cl:case ul:return{byteLength:2,components:4};case On:case ll:case Yt:return{byteLength:4,components:1};case yu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ap(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function K0(i){let e=new WeakMap;function t(o,c){let u=o.array,h=o.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),o.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let x=d[f],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ug=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,$g=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,av=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_v=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Av=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Uv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ix=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ux=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_x=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:J0,alphahash_pars_fragment:j0,alphamap_fragment:Q0,alphamap_pars_fragment:eg,alphatest_fragment:tg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:ag,begin_vertex:og,beginnormal_vertex:lg,bsdfs:cg,iridescence_fragment:ug,bumpmap_pars_fragment:hg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:vg,color_pars_vertex:xg,color_vertex:_g,common:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Sg,displacementmap_vertex:bg,emissivemap_fragment:wg,emissivemap_pars_fragment:Ag,colorspace_fragment:Tg,colorspace_pars_fragment:Eg,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Gg,envmap_vertex:Lg,fog_vertex:Ng,fog_pars_vertex:Dg,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:kg,lights_pars_begin:Vg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Zg,lights_fragment_begin:$g,lights_fragment_maps:Kg,lights_fragment_end:Jg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:tv,logdepthbuf_vertex:nv,map_fragment:iv,map_pars_fragment:sv,map_particle_fragment:rv,map_particle_pars_fragment:av,metalnessmap_fragment:ov,metalnessmap_pars_fragment:lv,morphinstance_vertex:cv,morphcolor_vertex:uv,morphnormal_vertex:hv,morphtarget_pars_vertex:dv,morphtarget_vertex:fv,normal_fragment_begin:pv,normal_fragment_maps:mv,normal_pars_fragment:gv,normal_pars_vertex:vv,normal_vertex:xv,normalmap_pars_fragment:_v,clearcoat_normal_fragment_begin:yv,clearcoat_normal_fragment_maps:Mv,clearcoat_pars_fragment:Sv,iridescence_pars_fragment:bv,opaque_fragment:wv,packing:Av,premultiplied_alpha_fragment:Tv,project_vertex:Ev,dithering_fragment:Rv,dithering_pars_fragment:Cv,roughnessmap_fragment:Pv,roughnessmap_pars_fragment:Iv,shadowmap_pars_fragment:Lv,shadowmap_pars_vertex:Nv,shadowmap_vertex:Dv,shadowmask_pars_fragment:Uv,skinbase_vertex:Fv,skinning_pars_vertex:Ov,skinning_vertex:Bv,skinnormal_vertex:zv,specularmap_fragment:kv,specularmap_pars_fragment:Vv,tonemapping_fragment:Gv,tonemapping_pars_fragment:Hv,transmission_fragment:Wv,transmission_pars_fragment:Xv,uv_pars_fragment:qv,uv_pars_vertex:Yv,uv_vertex:Zv,worldpos_vertex:$v,background_vert:Kv,background_frag:Jv,backgroundCube_vert:jv,backgroundCube_frag:Qv,cube_vert:ex,cube_frag:tx,depth_vert:nx,depth_frag:ix,distance_vert:sx,distance_frag:rx,equirect_vert:ax,equirect_frag:ox,linedashed_vert:lx,linedashed_frag:cx,meshbasic_vert:ux,meshbasic_frag:hx,meshlambert_vert:dx,meshlambert_frag:fx,meshmatcap_vert:px,meshmatcap_frag:mx,meshnormal_vert:gx,meshnormal_frag:vx,meshphong_vert:xx,meshphong_frag:_x,meshphysical_vert:yx,meshphysical_frag:Mx,meshtoon_vert:Sx,meshtoon_frag:bx,points_vert:wx,points_frag:Ax,shadow_vert:Tx,shadow_frag:Ex,sprite_vert:Rx,sprite_frag:Cx},Ua=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:bi});r.uniforms.tEquirect.value=t;let a=new gt(s,r),l=t.minFilter;return t.minFilter===cn&&(t.minFilter=Ct),new or(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new or(1,10,null),this._boxMesh=new gt(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jl(i,e,t){return new Ua(i,{minFilter:cn,generateMipmaps:e,type:vn,colorSpace:qt,depthBuffer:t})}function xr(i,e,t){return new gn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:rn,blending:bi,depthTest:!1,depthWrite:!1})}function zf(i){return xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kf(i){return xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Px=256,Vf=256,Ix=512,ku=class{constructor(e){this._cubeMapGenerator=new Kl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(La(6/r),16),Px),l=Math.min(2*a,Vf),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jl(a,!1,!1),n.texture.minFilter=Ct);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Lx());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(La(s),Vf),Ix);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Lx(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ie={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ii={basic:{uniforms:Qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Qt([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Qt([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Qt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Qt([Ie.points,Ie.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Qt([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Qt([Ie.common,Ie.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Qt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Qt([Ie.sprite,Ie.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Qt([Ie.common,Ie.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Qt([Ie.lights,Ie.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ii.physical={uniforms:Qt([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Zl={r:0,b:0,g:0},Nx=new st,op=new tt;op.set(-1,0,0,0,1,0,0,0,1);function Dx(i,e,t,n,s,r){let a=new Ke(0),l=s===!0?0:1,o,c,u=null,h=0,d=null,f=new WeakMap,m=null;function x(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let v=b.mapping;(v===wi||v===Bi||v===Sa||v===ba)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(R):b=e.get(b)}return b}function p(R){let b=R.background,v=f.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(R,v));let S=R.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let O=b.image;if(!(O&&(b.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;m===null&&(m=new ku(i)),v.renderTarget=m.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(R){let b=!1,v=x(R);v===null?w(a,l):v&&v.isColor&&(w(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new gt(new pn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ys(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=lt.getTransfer(v.colorSpace)!==vt,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new gt(new jt(2,2),new gn({name:"BackgroundMaterial",uniforms:ys(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=lt.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function w(R,b){R.getRGB(Zl,Du(i)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),l=b,w(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,w(a,l)},render:g,addToRenderList:y,dispose:M}}function Ux(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(I,N,E,C,L){let V=!1,F=h(I,C,E,N);r!==F&&(r=F,c(r.object)),V=f(I,C,E,L),V&&m(I,C,E,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(I,N,E,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function o(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,N,E,C){let L=C.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let F=I.isInstancedMesh===!0?I.id:0,z=V[F];z===void 0&&(z={},V[F]=z);let k=z[E.id];k===void 0&&(k={},z[E.id]=k);let W=k[L];return W===void 0&&(W=d(o()),k[L]=W),W}function d(I){let N=[],E=[],C=[];for(let L=0;L<t;L++)N[L]=0,E[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:E,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,N,E,C){let L=r.attributes,V=N.attributes,F=0,z=E.getAttributes();for(let k in z)if(z[k].location>=0){let X=L[k],Y=V[k];if(Y===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),X===void 0||X.attribute!==Y||Y&&X.data!==Y.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function m(I,N,E,C){let L={},V=N.attributes,F=0,z=E.getAttributes();for(let k in z)if(z[k].location>=0){let X=V[k];X===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));let Y={};Y.attribute=X,X&&X.data&&(Y.data=X.data),L[k]=Y,F++}r.attributes=L,r.attributesNum=F,r.index=C}function x(){let I=r.newAttributes;for(let N=0,E=I.length;N<E;N++)I[N]=0}function p(I){g(I,0)}function g(I,N){let E=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;E[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),L[I]!==N&&(i.vertexAttribDivisor(I,N),L[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let E=0,C=N.length;E<C;E++)N[E]!==I[E]&&(i.disableVertexAttribArray(E),N[E]=0)}function w(I,N,E,C,L,V,F){F===!0?i.vertexAttribIPointer(I,N,E,L,V):i.vertexAttribPointer(I,N,E,C,L,V)}function M(I,N,E,C){x();let L=C.attributes,V=E.getAttributes(),F=N.defaultAttributeValues;for(let z in V){let k=V[z];if(k.location>=0){let W=L[z];if(W===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let X=W.normalized,Y=W.itemSize,se=e.get(W);if(se===void 0)continue;let q=se.buffer,oe=se.type,re=se.bytesPerElement,we=oe===i.INT||oe===i.UNSIGNED_INT||W.gpuType===ll;if(W.isInterleavedBufferAttribute){let ge=W.data,Le=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Xe=W.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Be=0;Be<k.locationSize;Be++)g(k.location+Be,ge.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Be=0;Be<k.locationSize;Be++)p(k.location+Be);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Be=0;Be<k.locationSize;Be++)w(k.location+Be,Y/k.locationSize,oe,X,Le*re,(Xe+Y/k.locationSize*Be)*re,we)}else{if(W.isInstancedBufferAttribute){for(let ge=0;ge<k.locationSize;ge++)g(k.location+ge,W.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ge=0;ge<k.locationSize;ge++)p(k.location+ge);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ge=0;ge<k.locationSize;ge++)w(k.location+ge,Y/k.locationSize,oe,X,Y*re,Y/k.locationSize*ge*re,we)}}else if(F!==void 0){let X=F[z];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(k.location,X);break;case 3:i.vertexAttrib3fv(k.location,X);break;case 4:i.vertexAttrib4fv(k.location,X);break;default:i.vertexAttrib1fv(k.location,X)}}}}y()}function R(){O();for(let I in n){let N=n[I];for(let E in N){let C=N[E];for(let L in C){let V=C[L];for(let F in V)u(V[F].object),delete V[F];delete C[L]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let E in N){let C=N[E];for(let L in C){let V=C[L];for(let F in V)u(V[F].object),delete V[F];delete C[L]}}delete n[I.id]}function v(I){for(let N in n){let E=n[N];for(let C in E){let L=E[C];if(L[I.id]===void 0)continue;let V=L[I.id];for(let F in V)u(V[F].object),delete V[F];delete L[I.id]}}}function S(I){for(let N in n){let E=n[N],C=I.isInstancedMesh===!0?I.id:0,L=E[C];if(L!==void 0){for(let V in L){let F=L[V];for(let z in F)u(F[z].object),delete F[z];delete L[V]}delete E[C],Object.keys(E).length===0&&delete n[N]}}}function O(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Fx(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Ox(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==An&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let S=v===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==un&&v!==Yt&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(He("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:b}}function Bx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ln,l=new tt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,w=y*4,M=g.clippingState||null;o.value=M,M=u(m,d,w,f);for(let R=0;R!==w;++R)M[R]=t[R];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=o.value,m!==!0||p===null){let g=f+x*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,M=f;w!==x;++w,M+=4)a.copy(h[w]).applyMatrix4(y,l),a.normal.toArray(p,M),p[M+3]=a.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Gf=256,zx=3,kx=20,lp=256,cp=16,Vx=3,Gx=new U,Hx=new Ke,jl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Gx}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,m=o.autoClearStencil,x=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(e.background=o.getClearColor(Hx));let p=new or(n,s,u);return p.position.copy(l),p.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gf,La(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===Bi?this._setSize(e.image.length===0?Gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jl(e,!1,!1),n=Math.log2(e)-zx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wx(),this._integrationMaterial=Xx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Vx)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Wx(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xx(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qx(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Yx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sa||f===ba)if(e.has(d)){let m=e.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Ua(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),l(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Sa||f===ba,x=f===wi||f===Bi;if(m||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new jl(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&o(y)?(n===null&&(n=new jl(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function l(d,f){return f===Sa?d.mapping=wi:f===ba&&(d.mapping=Bi),d}function o(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sn("WebGLRenderer: "+n+" extension not supported."),s}}}function $x(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function h(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,w=p.count>=65535?$s:Zs,M=new w(Math.ceil(y/3)*6,1),R=M.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,O=0;S<y;S+=3){let P=v[S+0],I=v[S+1],N=v[S+2];R[O++]=P,R[O++]=I,R[O++]=I,R[O++]=N,R[O++]=N,R[O++]=P}}else{g=p.version;for(let v=0,S=0;v<y;v+=3){let O=v+0,P=v+1,I=v+2;R[S++]=O,R[S++]=P,R[S++]=P,R[S++]=I,R[S++]=I,R[S++]=O}}M.version=g;let b=r.get(m);b&&e.remove(b),r.set(m,M)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&o(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Kx(i,e,t){let n;function s(h){n=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function o(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function Jx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jx(i,e,t){let n=new WeakMap,s=new ct;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(l);if(d===void 0||d.count!==h){let O=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let M=l.attributes.position.count*w,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*R*4*h),v=new qr(b,M,R,h);v.type=Yt,v.needsUpdate=!0;let S=w*4;for(let P=0;P<h;P++){let I=p[P],N=g[P],E=y[P],C=M*R*4*P;for(let L=0;L<I.count;L++){let V=L*S;f===!0&&(s.fromBufferAttribute(I,L),b[C+V+0]=s.x,b[C+V+1]=s.y,b[C+V+2]=s.z,b[C+V+3]=0),m===!0&&(s.fromBufferAttribute(N,L),b[C+V+4]=s.x,b[C+V+5]=s.y,b[C+V+6]=s.z,b[C+V+7]=0),x===!0&&(s.fromBufferAttribute(E,L),b[C+V+8]=s.x,b[C+V+9]=s.y,b[C+V+10]=s.z,b[C+V+11]=E.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new le(M,R)},n.set(l,d),l.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Qx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var e_={[uu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function t_(i,e,t,n,s,r){let a=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new ft;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let h=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new gt(u,h),f=new Mi(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,w=[],M=!1,R=performance.now();this.setSize=function(b,v){a.setSize(b,v),l!==null&&l.setSize(b,v),o!==null&&o.setSize(b,v);for(let S=0;S<w.length;S++){let O=w[S];O.setSize&&O.setSize(b,v)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let v=a.width,S=a.height;w.length>0&&l===null&&(l=new nn(v,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}),o=new nn(v,S,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&w.some(P=>P.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new mi(v,S),r===!0&&(c.format=ti,c.type=_s)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let P=0;P<w.length;P++){let I=w[P];I.setSize&&I.setSize(v,S),O&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===wn&&w.length===0)return!1;if(y=v,v!==null){let S=v.width,O=v.height;(a.width!==S||a.height!==O)&&this.setSize(S,O)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=wn,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,p=!0;let v=performance.now(),S=(v-R)/1e3;R=v;let O=a,P=l;for(let I=0;I<w.length;I++){let N=w[I];N.enabled!==!1&&(N.render(b,P,O,S),N.needsSwap!==!1&&(O=P,P=P===l?o:l))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,h.defines={},lt.getTransfer(m)===vt&&(h.defines.SRGB_TRANSFER="");let I=e_[x];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=O.texture,b.setRenderTarget(y),b.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var up=new kt,hp=new mi(1,1),dp=new ea(1),fp=new qr,pp=new zo,mp=new Qr,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function _r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function a_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),Gt(t,n)}}function o_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),Gt(t,n)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),Gt(t,n)}}function c_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function f_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=Eu,i.needsUpdate=!0),i}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(hp):r=up,t.setTexture2D(e||r,s)}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pp,s)}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(dp):r=mp,t.setTextureCube(e||r,s)}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fp,s)}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return u_;case 35668:case 35672:return h_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return y_}}function S_(i,e){i.uniform1fv(this.addr,e)}function b_(i,e){let t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function w_(i,e){let t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function A_(i,e){let t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function T_(i,e){let t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E_(i,e){let t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R_(i,e){let t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C_(i,e){i.uniform1iv(this.addr,e)}function P_(i,e){i.uniform2iv(this.addr,e)}function I_(i,e){i.uniform3iv(this.addr,e)}function L_(i,e){i.uniform4iv(this.addr,e)}function N_(i,e){i.uniform1uiv(this.addr,e)}function D_(i,e){i.uniform2uiv(this.addr,e)}function U_(i,e){i.uniform3uiv(this.addr,e)}function F_(i,e){i.uniform4uiv(this.addr,e)}function O_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tc(hp):a=up;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function B_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pp,r[a])}function z_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tc(dp):a=mp;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function k_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fp,r[a])}function V_(i){switch(i){case 5126:return S_;case 35664:return b_;case 35665:return w_;case 35666:return A_;case 35674:return T_;case 35675:return E_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return I_;case 35669:case 35673:return L_;case 5125:return N_;case 36294:return D_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}var Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}},Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}},Hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function Zf(i,e){i.seq.push(e),i.map[e.id]=e}function G_(i,e,t){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Zf(t,c===void 0?new Vu(l,i,e):new Gu(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new Hu(l),Zf(t,h)),t=h}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);G_(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $f(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var H_=37297,W_=0;function X_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Kf=new tt;function q_(i){lt._getMatrix(Kf,lt.workingColorSpace,i);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X_(i.getShaderSource(e),l)}else return r}function Y_(i,e){let t=q_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z_={[uu]:"Linear",[hu]:"Reinhard",[du]:"Cineon",[fu]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function $_(i,e){let t=Z_[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $l=new U;function K_(){lt.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function j_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Da(i){return i!==""}function jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(ey,ty)}function ty(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wu(t)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(ny,iy)}function iy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var sy={[Ma]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function ry(i){return sy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ay={[Bi]:"ENVMAP_MODE_REFRACTION"};function oy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ay[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ly={[cu]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function cy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ly[i.combine]||"ENVMAP_BLENDING_NONE"}function uy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=ry(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oy(t),h=cy(t),d=J_(t),f=j_(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Da).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(x=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?ot.tonemapping_pars_fragment:"",t.toneMapping!==wn?$_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),K_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),a=Wu(a),a=jf(a,t),a=Qf(a,t),l=Wu(l),l=jf(l,t),l=Qf(l,t),a=ep(a),l=ep(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+a,w=g+p+l,M=$f(s,s.VERTEX_SHADER,y),R=$f(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(P){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",E=s.getShaderInfoLog(R)||"",C=I.trim(),L=N.trim(),V=E.trim(),F=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,R);else{let k=Jf(s,M,"vertex"),W=Jf(s,R,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+k+`
`+W)}else C!==""?He("WebGLProgram: Program Info Log:",C):(L===""||V==="")&&(z=!1);z&&(P.diagnostics={runnable:F,programLog:C,vertexShader:{log:L,prefix:x},fragmentShader:{log:V,prefix:p}})}s.deleteShader(M),s.deleteShader(R),v=new vr(s,m),S=Q_(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,H_)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var hy=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}};function dy(i){return i===zi||i===Ca||i===Pa}function fy(i,e,t,n,s,r){let a=new Yr,l=new Xu,o=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return o.add(v),v===0?"uv":`uv${v}`}function m(v,S,O,P,I,N){let E=P.fog,C=I.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||L,V),z=d[v.type],k=n.precision;v.precision!==null&&(k=n.getMaxPrecision(v.precision),k!==v.precision&&He("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,X=W!==void 0?W.length:0,Y=0;C.morphAttributes.position!==void 0&&(Y=1),C.morphAttributes.normal!==void 0&&(Y=2),C.morphAttributes.color!==void 0&&(Y=3);let se,q,oe,re;if(z){let he=ii[z];se=he.vertexShader,q=he.fragmentShader}else{se=v.vertexShader,q=v.fragmentShader;let he=l.getVertexShaderStage(v),Ye=l.getFragmentShaderStage(v);l.update(v,he,Ye),oe=he.id,re=Ye.id}let we=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,Xe=I.isBatchedMesh===!0,Be=!!v.map,We=!!v.matcap,je=!!F,ae=je&&F.isPMREMTexture===!0,xe=!!v.aoMap,Me=!!v.lightMap,Ne=!!v.bumpMap&&v.wireframe===!1,$=!!v.normalMap,ve=!!v.displacementMap,Se=!!v.emissiveMap,Ae=!!v.metalnessMap,Fe=!!v.roughnessMap,Ve=v.anisotropy>0,B=v.clearcoat>0,et=v.diffuseRoughness>0,Je=v.dispersion>0,rt=v.retroreflectivity>0,ie=v.iridescence>0,ye=v.sheen>0,de=v.transmission>0,be=Ve&&!!v.anisotropyMap,T=B&&!!v.clearcoatMap,_=B&&!!v.clearcoatNormalMap,H=B&&!!v.clearcoatRoughnessMap,K=et&&!!v.diffuseRoughnessMap,j=ie&&!!v.iridescenceMap,ce=ie&&!!v.iridescenceThicknessMap,ue=ye&&!!v.sheenColorMap,ee=ye&&!!v.sheenRoughnessMap,Q=!!v.specularMap,pe=!!v.specularColorMap,Pe=!!v.specularIntensityMap,D=de&&!!v.transmissionMap,te=de&&!!v.thicknessMap,fe=!!v.gradientMap,_e=!!v.alphaMap,Te=v.alphaTest>0,Ee=!!v.alphaHash,Ze=!!v.extensions,me=wn;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(me=i.toneMapping);let it=ae?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Oe={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:q,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Xe,batchingColor:Xe&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:We,envMap:je,envMapMode:je&&F.mapping,envMapPMREM:ae,envMapMaxLod:ae?it.length-1:null,envMapSize:ae?it[0].width:null,aoMap:xe,lightMap:Me,bumpMap:Ne,normalMap:$,displacementMap:ve,emissiveMap:Se,normalMapObjectSpace:$&&v.normalMapType===yf,normalMapTangentSpace:$&&v.normalMapType===Xl,packedNormalMap:$&&v.normalMapType===Xl&&dy(v.normalMap.format),metalnessMap:Ae,roughnessMap:Fe,anisotropy:Ve,anisotropyMap:be,clearcoat:B,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:H,diffuseRoughness:et,diffuseRoughnessMap:K,dispersion:Je,retroreflection:rt,iridescence:ie,iridescenceMap:j,iridescenceThicknessMap:ce,sheen:ye,sheenColorMap:ue,sheenRoughnessMap:ee,specularMap:Q,specularColorMap:pe,specularIntensityMap:Pe,transmission:de,transmissionMap:D,thicknessMap:te,gradientMap:fe,opaque:v.transparent===!1&&v.blending===cr&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:Te,alphaHash:Ee,combine:v.combine,mapUv:Be&&f(v.map.channel),aoMapUv:xe&&f(v.aoMap.channel),lightMapUv:Me&&f(v.lightMap.channel),bumpMapUv:Ne&&f(v.bumpMap.channel),normalMapUv:$&&f(v.normalMap.channel),displacementMapUv:ve&&f(v.displacementMap.channel),emissiveMapUv:Se&&f(v.emissiveMap.channel),metalnessMapUv:Ae&&f(v.metalnessMap.channel),roughnessMapUv:Fe&&f(v.roughnessMap.channel),anisotropyMapUv:be&&f(v.anisotropyMap.channel),clearcoatMapUv:T&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:pe&&f(v.specularColorMap.channel),specularIntensityMapUv:Pe&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:te&&f(v.thicknessMap.channel),alphaMapUv:_e&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&($||Ve),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Be||_e),fog:!!E,useFog:v.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&$===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Y,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:Se&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xt,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Oe.vertexUv1s=o.has(1),Oe.vertexUv2s=o.has(2),Oe.vertexUv3s=o.has(3),o.clear(),Oe}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)S.push(O),S.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=d[v.type],O;if(S){let P=ii[S];O=Ff.clone(P.uniforms)}else O=v.uniforms;return O}function w(v,S){let O=u.get(S);return O!==void 0?++O.usedTimes:(O=new uy(i,S,v,s),c.push(O),u.set(S,O)),O}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function R(v){l.remove(v)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:b}}function py(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function my(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,m,x,p,g){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=g),e++,y}function o(d,f,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let w=l(d,f,m,x,p,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(d,f,m,x,p,g){let y=l(d,f,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||my),n.length>1&&n.sort(f||np),s.length>1&&s.sort(f||np)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:u}}function gy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ip,i.set(n,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ke};break;case"SpotLight":t={position:new U,direction:new U,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function xy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _y=0;function yy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function My(i){let e=new vy,t=xy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new st,a=new st;function l(c){let u=0,h=0,d=0,f=0,m=0,x=0,p=0,g=0,y=0,w=0,M=0,R=0,b=0,v=0,S=0,O=0;c.sort(yy);for(let I=0,N=c.length;I<N;I++){let E=c[I],C=E.color,L=E.intensity,V=E.distance,F=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===zi?F=E.shadow.map.texture:F=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=C.r*L,h+=C.g*L,d+=C.b*L;else if(E.isSunLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,W=t.get(E);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=F;let X=k.getViewportCount();for(let Y=0;Y<X;Y++)n.sunShadowMatrix[x+Y]=k.getMatrix(Y),n.sunShadowCascade[x+Y]=k._cascadeData[Y];x+=X,m++}n.sun[f]=z,f++}else if(E.isDirectionalLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,W=t.get(E);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=E.shadow.matrix,R++}n.directional[p]=z,p++}else if(E.isSpotLight){let z=e.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(C).multiplyScalar(L),z.distance=V,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[y]=z;let k=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,k.updateMatrices(E),E.castShadow&&O++),n.spotLightMatrix[y]=k.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=F,v++}y++}else if(E.isRectAreaLight){let z=e.get(E);z.color.copy(C).multiplyScalar(L),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[w]=z,w++}else if(E.isPointLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let k=E.shadow,W=t.get(E);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=z,g++}else if(E.isHemisphereLight){let z=e.get(E);z.skyColor.copy(E.color).multiplyScalar(L),z.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[M]=z,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==w||P.hemiLength!==M||P.numSunShadows!==m||P.numDirectionalShadows!==R||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-O,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=O,P.sunLength=f,P.directionalLength=p,P.pointLength=g,P.spotLength=y,P.rectAreaLength=w,P.hemiLength=M,P.numSunShadows=m,P.numDirectionalShadows=R,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=S,n.version=_y++)}function o(c,u){let h=0,d=0,f=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:l,setupView:o,state:n}}function sp(i){let e=new My(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function o(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Sy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new sp(i),e.set(s,[l])):r>=a.length?(l=new sp(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ay=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ty=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],rp=new st,Na=new U,zu=new U;function Ey(i,e,t){let n=new Fi,s=new le,r=new le,a=new ct,l=new $o,o=new Ko,c={},u=t.maxTextureSize,h={[Qn]:rn,[rn]:Qn,[xt]:xt},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:by,fragmentShader:wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ft;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let g=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===$d&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);let O=i.getRenderTarget(),P=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let E=g!==this.type;E&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(L=>L.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,L=b.length;C<L;C++){let V=b[C],F=V.shadow;if(F===void 0){He("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||E===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===lr){if(V.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new nn(s.x,s.y,{format:zi,type:vn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new mi(s.x,s.y,Yt),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=Yn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt}else V.isPointLight?(F.map=new Ua(s.x),F.map.depthTexture=new ea(s.x,On)):(F.map=new nn(s.x,s.y),F.map.depthTexture=new mi(s.x,s.y,On)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=Yn,this.type===Ma?(F.map.depthTexture.compareFunction=k?Tu:Au,F.map.depthTexture.minFilter=Ct,F.map.depthTexture.magFilter=Ct):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bt,F.map.depthTexture.magFilter=bt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let W=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,S);let X=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let Y=0;Y<W;Y++){let se=F.getCamera(Y);if(V.isPointLight){let q=F.camera,oe=F.matrix,re=V.distance||q.far;re!==q.far&&(q.far=re,q.updateProjectionMatrix()),Na.setFromMatrixPosition(V.matrixWorld),q.position.copy(Na),zu.copy(q.position),zu.add(Ay[Y]),q.up.copy(Ty[Y]),q.lookAt(zu),q.updateMatrixWorld(),oe.makeTranslation(-Na.x,-Na.y,-Na.z),rp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(rp,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(F.map),i.clear());let q=F.getViewport(Y);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(a)}n=F.getFrustum(Y),M(v,S,se,V,X,this.type)}F.isPointLightShadow!==!0&&this.type===lr&&y(F,S),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(O,P,I)};function y(b,v){let S=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new nn(s.x,s.y,{format:zi,type:vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,S,f,x,null)}function w(b,v,S,O){let P=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)P=I;else if(P=S.isPointLight===!0?o:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=P.uuid,E=v.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let L=C[E];L===void 0&&(L=P.clone(),C[E]=L,v.addEventListener("dispose",R)),P=L}if(P.visible=v.visible,P.wireframe=v.wireframe,O===lr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:h[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=S}return P}function M(b,v,S,O,P,I){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===lr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let C=e.update(b),L=b.material;if(Array.isArray(L)){let V=C.groups;for(let F=0,z=V.length;F<z;F++){let k=V[F],W=L[k.materialIndex];if(W&&W.visible){let X=w(b,W,O,I);b.onBeforeShadow(i,b,v,S,C,X,k),i.renderBufferDirect(S,null,C,X,b,k),b.onAfterShadow(i,b,v,S,C,X,k)}}}else if(L.visible){let V=w(b,L,O,I);b.onBeforeShadow(i,b,v,S,C,V,null),i.renderBufferDirect(S,null,C,V,b,null),b.onAfterShadow(i,b,v,S,C,V,null)}}let E=b.children;for(let C=0,L=E.length;C<L;C++)M(E[C],v,S,O,P,I)}function R(b){b.target.removeEventListener("dispose",R);for(let S in c){let O=c[S],P=b.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function Ry(i,e){function t(){let D=!1,te=new ct,fe=null,_e=new ct(0,0,0,0);return{setMask:function(Te){fe!==Te&&!D&&(i.colorMask(Te,Te,Te,Te),fe=Te)},setLocked:function(Te){D=Te},setClear:function(Te,Ee,Ze,me,it){it===!0&&(Te*=me,Ee*=me,Ze*=me),te.set(Te,Ee,Ze,me),_e.equals(te)===!1&&(i.clearColor(Te,Ee,Ze,me),_e.copy(te))},reset:function(){D=!1,fe=null,_e.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,fe=null,_e=null,Te=null;return{setReversed:function(Ee){if(te!==Ee){let Ze=e.get("EXT_clip_control");Ee?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),te=Ee;let me=Te;Te=null,this.setClear(me)}},getReversed:function(){return te},setTest:function(Ee){Ee?ge(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Ee){fe!==Ee&&!D&&(i.depthMask(Ee),fe=Ee)},setFunc:function(Ee){if(te&&(Ee=Pf[Ee]),_e!==Ee){switch(Ee){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Ee}},setLocked:function(Ee){D=Ee},setClear:function(Ee){Te!==Ee&&(Te=Ee,te&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){D=!1,fe=null,_e=null,Te=null,te=!1}}}function s(){let D=!1,te=null,fe=null,_e=null,Te=null,Ee=null,Ze=null,me=null,it=null;return{setTest:function(Oe){D||(Oe?ge(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Oe){te!==Oe&&!D&&(i.stencilMask(Oe),te=Oe)},setFunc:function(Oe,he,Ye){(fe!==Oe||_e!==he||Te!==Ye)&&(i.stencilFunc(Oe,he,Ye),fe=Oe,_e=he,Te=Ye)},setOp:function(Oe,he,Ye){(Ee!==Oe||Ze!==he||me!==Ye)&&(i.stencilOp(Oe,he,Ye),Ee=Oe,Ze=he,me=Ye)},setLocked:function(Oe){D=Oe},setClear:function(Oe){it!==Oe&&(i.clearStencil(Oe),it=Oe)},reset:function(){D=!1,te=null,fe=null,_e=null,Te=null,Ee=null,Ze=null,me=null,it=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,w=null,M=null,R=null,b=null,v=null,S=new Ke(0,0,0),O=0,P=!1,I=null,N=null,E=null,C=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=z>=2);let W=null,X={},Y=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),q=new ct().fromArray(Y),oe=new ct().fromArray(se);function re(D,te,fe,_e){let Te=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(D,Ee),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<fe;Ze++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(te+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ee}let we={};we[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ge(i.DEPTH_TEST),a.setFunc(ks),$(!1),ve(su),ge(i.CULL_FACE),Me(bi);function ge(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Le(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Xe(D,te){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[D]===te?!1:(i.bindFramebuffer(D,te),d[D]=te,!0)}function Be(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function We(D,te){let fe=m,_e=!1;if(D){fe=f.get(te),fe===void 0&&(fe=[],f.set(te,fe));let Te=D.textures;if(fe.length!==Te.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ze=Te.length;Ee<Ze;Ee++)fe[Ee]=i.COLOR_ATTACHMENT0+Ee;fe.length=Te.length,_e=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(fe)}function je(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let ae={[xs]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};ae[jd]=i.MIN,ae[Qd]=i.MAX;let xe={[hr]:i.ZERO,[ef]:i.ONE,[tf]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[dr]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(D,te,fe,_e,Te,Ee,Ze,me,it,Oe){if(D===bi){p===!0&&(Le(i.BLEND),p=!1);return}if(p===!1&&(ge(i.BLEND),p=!0),D!==ur){if(D!==g||Oe!==P){if((y!==xs||R!==xs)&&(i.blendEquation(i.FUNC_ADD),y=xs,R=xs),Oe)switch(D){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",D);break}else switch(D){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",D);break}w=null,M=null,b=null,v=null,S.set(0,0,0),O=0,g=D,P=Oe}return}Te=Te||te,Ee=Ee||fe,Ze=Ze||_e,(te!==y||Te!==R)&&(i.blendEquationSeparate(ae[te],ae[Te]),y=te,R=Te),(fe!==w||_e!==M||Ee!==b||Ze!==v)&&(i.blendFuncSeparate(xe[fe],xe[_e],xe[Ee],xe[Ze]),w=fe,M=_e,b=Ee,v=Ze),(me.equals(S)===!1||it!==O)&&(i.blendColor(me.r,me.g,me.b,it),S.copy(me),O=it),g=D,P=!1}function Ne(D,te){D.side===xt?Le(i.CULL_FACE):ge(i.CULL_FACE);let fe=D.side===rn;te&&(fe=!fe),$(fe),D.blending===cr&&D.transparent===!1?Me(bi):Me(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let _e=D.stencilWrite;l.setTest(_e),_e&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function ve(D){D!==Yd?(ge(i.CULL_FACE),D!==N&&(D===su?i.cullFace(i.BACK):D===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),N=D}function Se(D){D!==E&&(F&&i.lineWidth(D),E=D)}function Ae(D,te,fe){D?(ge(i.POLYGON_OFFSET_FILL),(C!==te||L!==fe)&&(C=te,L=fe,a.getReversed()&&(te=-te,fe=-fe),i.polygonOffset(te,fe))):Le(i.POLYGON_OFFSET_FILL)}function Fe(D){D?ge(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Ve(D){D===void 0&&(D=i.TEXTURE0+V-1),W!==D&&(i.activeTexture(D),W=D)}function B(D,te,fe){fe===void 0&&(W===null?fe=i.TEXTURE0+V-1:fe=W);let _e=X[fe];_e===void 0&&(_e={type:void 0,texture:void 0},X[fe]=_e),(_e.type!==D||_e.texture!==te)&&(W!==fe&&(i.activeTexture(fe),W=fe),i.bindTexture(D,te||we[D]),_e.type=D,_e.texture=te)}function et(){let D=X[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function ie(){try{i.texSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function ye(){try{i.texSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function T(){try{i.texStorage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function _(){try{i.texStorage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function H(){try{i.texImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function K(){try{i.texImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function j(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function ce(D,te){h[D]!==te&&(i.pixelStorei(D,te),h[D]=te)}function ue(D){q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function ee(D){oe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),oe.copy(D))}function Q(D,te){let fe=c.get(te);fe===void 0&&(fe=new WeakMap,c.set(te,fe));let _e=fe.get(D);_e===void 0&&(_e=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,_e,_e),fe.set(D,_e))}function pe(D,te,fe){let Te=c.get(te).get(D);o[Te]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,fe),o[Te]=fe)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,X={},d={},o={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,w=null,M=null,R=null,b=null,v=null,S=new Ke(0,0,0),O=0,P=!1,I=null,N=null,E=null,C=null,L=null,q.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ge,disable:Le,bindFramebuffer:Xe,getBoundFramebuffer:Be,drawBuffers:We,useProgram:je,setBlending:Me,setMaterial:Ne,setFlipSided:$,setCullFace:ve,setLineWidth:Se,setPolygonOffset:Ae,setScissorTest:Fe,activeTexture:Ve,bindTexture:B,unbindTexture:et,compressedTexImage2D:Je,compressedTexImage3D:rt,texImage2D:H,texImage3D:K,pixelStorei:ce,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:pe,texStorage2D:T,texStorage3D:_,texSubImage2D:ie,texSubImage3D:ye,compressedTexSubImage2D:de,compressedTexSubImage3D:be,scissor:ue,viewport:ee,reset:Pe}}function Cy(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(T=>m.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return p?new OffscreenCanvas(T,_):Hs("canvas")}function y(T,_,H){let K=1,j=be(T);if((j.width>H||j.height>H)&&(K=H/Math.max(j.width,j.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ce=Math.floor(K*j.width),ue=Math.floor(K*j.height);d===void 0&&(d=g(ce,ue));let ee=_?g(ce,ue):d;return ee.width=ce,ee.height=ue,ee.getContext("2d").drawImage(T,0,0,ce,ue),He("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ce+"x"+ue+")."),ee}else return"data"in T&&He("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function w(T){return T.type===Yt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function M(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,_,H,K,j,ce=!1){if(T!==null){if(i[T]!==void 0)return i[T];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue;K&&(ue=e.get("EXT_texture_norm16"),ue||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=_;if(_===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.R16_EXT),H===i.SHORT&&ue&&(ee=ue.R16_SNORM_EXT)),_===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),_===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RG16_EXT),H===i.SHORT&&ue&&(ee=ue.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),_===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),_===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),_===i.RGB&&(H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RGB16_EXT),H===i.SHORT&&ue&&(ee=ue.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),_===i.RGBA){let Q=ce?Wr:lt.getTransfer(j);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=Q===vt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RGBA16_EXT),H===i.SHORT&&ue&&(ee=ue.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(T,_){let H;return T?_===null||_===On||_===_s?H=i.DEPTH24_STENCIL8:_===Yt?H=i.DEPTH32F_STENCIL8:_===pr&&(H=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===On||_===_s?H=i.DEPTH_COMPONENT24:_===Yt?H=i.DEPTH_COMPONENT32F:_===pr&&(H=i.DEPTH_COMPONENT16),H}function S(T,_){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==bt&&T.minFilter!==Ct?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function O(T){let _=new WeakRef(T);n.get(T).__ref=_,m.add(_),x.register(T,_,_)}function P(T){let _=n.get(T).__ref;_!==void 0&&(m.delete(_),x.unregister(_))}function I(T){E(T.target)}function N(T){C(T.target)}function E(T){T.removeEventListener("dispose",I),P(T),V(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function C(T){T.removeEventListener("dispose",N),P(T),z(T)}function L(){for(let T of m){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?C(_):E(_))}m.clear(),h.clear()}function V(T){let _=n.get(T);if(_.__webglInit===void 0)return;let H=T.source,K=f.get(H);if(K){let j=K[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&F(T),Object.keys(K).length===0&&f.delete(H)}n.remove(T)}function F(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let H=T.source,K=f.get(H);delete K[_.__cacheKey],a.memory.textures--}function z(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&E(H),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let ce=0;ce<_.__webglFramebuffer[j].length;ce++)i.deleteFramebuffer(_.__webglFramebuffer[j][ce]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let K=T.textures;for(let j=0,ce=K.length;j<ce;j++){let ue=n.get(K[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(K[j])}n.remove(T)}let k=0;function W(){k=0}function X(){return k}function Y(T){k=T}function se(){let T=k;return T>=s.maxTextures&&He("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function q(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function oe(T,_){let H=n.get(T);if(T.isVideoTexture&&ye(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let K=T.image;if(K===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(H,T,_);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+_)}function re(T,_){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Me(H,T,_);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+_)}function we(T,_){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Me(H,T,_);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+_)}function ge(T,_){let H=n.get(T);if(T.version>0&&H.__version!==T.version){Ne(H,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+_)}let Le={[Dn]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Vs]:i.MIRRORED_REPEAT},Xe={[bt]:i.NEAREST,[fr]:i.NEAREST_MIPMAP_NEAREST,[wa]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Be={[Sf]:i.NEVER,[Eu]:i.ALWAYS,[bf]:i.LESS,[Au]:i.LEQUAL,[wf]:i.EQUAL,[Tu]:i.GEQUAL,[Af]:i.GREATER,[Tf]:i.NOTEQUAL};function We(T,_){let H=_.magFilter,K=_.minFilter;if(_.type===Yt&&_.format!==Yn&&_.format!==ti&&e.has("OES_texture_float_linear")===!1&&((H!==bt||K!==bt&&K!==fr)&&Sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=bt,K=K!==bt&&K!==Ct&&_.mipmaps.length>0?fr:bt),i.texParameteri(T,i.TEXTURE_WRAP_S,Le[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Le[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Le[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Xe[H]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Xe[K]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===bt||_.minFilter!==wa&&_.minFilter!==cn||_.type===Yt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function je(T,_){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",I),O(_));let K=_.source,j=f.get(K);j===void 0&&(j={},f.set(K,j));let ce=q(_);if(ce!==T.__cacheKey){j[ce]===void 0&&(j[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[ce].usedTimes++;let ue=j[T.__cacheKey];ue!==void 0&&(j[T.__cacheKey].usedTimes--,ue.usedTimes===0&&F(_)),T.__cacheKey=ce,T.__webglTexture=j[ce].texture}return H}function ae(T,_,H){return Math.floor(Math.floor(T/H)/_)}function xe(T,_,H,K){let ce=T.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,H,K,_.data);else{ce.sort((Pe,D)=>Pe.start-D.start);let ue=0;for(let Pe=1;Pe<ce.length;Pe++){let D=ce[ue],te=ce[Pe],fe=D.start+D.count,_e=ae(te.start,_.width,4),Te=ae(D.start,_.width,4);te.start<=fe+1&&_e===Te&&ae(te.start+te.count-1,_.width,4)===_e?D.count=Math.max(D.count,te.start+te.count-D.start):(++ue,ce[ue]=te)}ce.length=ue+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Pe=0,D=ce.length;Pe<D;Pe++){let te=ce[Pe],fe=Math.floor(te.start/4),_e=Math.ceil(te.count/4),Te=fe%_.width,Ee=Math.floor(fe/_.width),Ze=_e,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Te,Ee,Ze,me,H,K,_.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Me(T,_,H){let K=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=i.TEXTURE_3D);let j=je(T,_),ce=_.source;t.bindTexture(K,T.__webglTexture,i.TEXTURE0+H);let ue=n.get(ce);if(ce.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let me=lt.getPrimaries(lt.workingColorSpace),it=_.colorSpace===Ai?null:lt.getPrimaries(_.colorSpace),Oe=_.colorSpace===Ai||me===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Q=y(_.image,!1,s.maxTextureSize);Q=de(_,Q);let pe=r.convert(_.format,_.colorSpace),Pe=r.convert(_.type),D=b(_.internalFormat,pe,Pe,_.normalized,_.colorSpace,_.isVideoTexture);We(K,_);let te,fe=_.mipmaps,_e=_.isVideoTexture!==!0,Te=ue.__version===void 0||j===!0,Ee=ce.dataReady,Ze=S(_,Q);if(_.isDepthTexture)D=v(_.format===ti,_.type),Te&&(_e?t.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,pe,Pe,null));else if(_.isDataTexture)if(fe.length>0){_e&&Te&&t.texStorage2D(i.TEXTURE_2D,Ze,D,fe[0].width,fe[0].height);for(let me=0,it=fe.length;me<it;me++)te=fe[me],_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,pe,Pe,te.data):t.texImage2D(i.TEXTURE_2D,me,D,te.width,te.height,0,pe,Pe,te.data);_.generateMipmaps=!1}else _e?(Te&&t.texStorage2D(i.TEXTURE_2D,Ze,D,Q.width,Q.height),Ee&&xe(_,Q,pe,Pe)):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,pe,Pe,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){_e&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,D,fe[0].width,fe[0].height,Q.depth);for(let me=0,it=fe.length;me<it;me++)if(te=fe[me],_.format!==An)if(pe!==null)if(_e){if(Ee)if(_.layerUpdates.size>0){let Oe=Ou(te.width,te.height,_.format,_.type);for(let he of _.layerUpdates){let Ye=te.data.subarray(he*Oe/te.data.BYTES_PER_ELEMENT,(he+1)*Oe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,he,te.width,te.height,1,pe,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,te.width,te.height,Q.depth,pe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,D,te.width,te.height,Q.depth,0,te.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,te.width,te.height,Q.depth,pe,Pe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,D,te.width,te.height,Q.depth,0,pe,Pe,te.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{_e&&Te&&t.texStorage2D(i.TEXTURE_2D,Ze,D,fe[0].width,fe[0].height);for(let me=0,it=fe.length;me<it;me++)te=fe[me],_.format!==An?pe!==null?_e?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,pe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,me,D,te.width,te.height,0,te.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,pe,Pe,te.data):t.texImage2D(i.TEXTURE_2D,me,D,te.width,te.height,0,pe,Pe,te.data)}else if(_.isDataArrayTexture)if(_e){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,D,Q.width,Q.height,Q.depth),Ee)if(_.layerUpdates.size>0){let me=Ou(Q.width,Q.height,_.format,_.type);for(let it of _.layerUpdates){let Oe=Q.data.subarray(it*me/Q.data.BYTES_PER_ELEMENT,(it+1)*me/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Q.width,Q.height,1,pe,Pe,Oe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,Pe,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,pe,Pe,Q.data);else if(_.isData3DTexture)_e?(Te&&t.texStorage3D(i.TEXTURE_3D,Ze,D,Q.width,Q.height,Q.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,Pe,Q.data)):t.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,pe,Pe,Q.data);else if(_.isFramebufferTexture){if(Te)if(_e)t.texStorage2D(i.TEXTURE_2D,Ze,D,Q.width,Q.height);else{let me=Q.width,it=Q.height;for(let Oe=0;Oe<Ze;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,D,me,it,0,pe,Pe,null),me>>=1,it>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==me){me.appendChild(Q),h.add(_),me.onpaint=Ye=>{let Mt=Ye.changedElements;for(let Xt of h)Mt.includes(Xt.image)&&(Xt.needsUpdate=!0)},me.requestPaint();return}let it;try{it=me.getElementImageDefaultSize(Q)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;me.requestPaint();return}let Oe=Math.ceil(it.width),he=Math.ceil(it.height);if(Oe===0||he===0)return;(Te||T.__width!==Oe||T.__height!==he)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,he,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Oe,T.__height=he),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Oe,height:he}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(_e&&Te){let me=be(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ze,D,me.width,me.height)}for(let me=0,it=fe.length;me<it;me++)te=fe[me],_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,pe,Pe,te):t.texImage2D(i.TEXTURE_2D,me,D,pe,Pe,te);_.generateMipmaps=!1}else if(_e){if(Te){let me=be(Q);t.texStorage2D(i.TEXTURE_2D,Ze,D,me.width,me.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Pe,Q)}else t.texImage2D(i.TEXTURE_2D,0,D,pe,Pe,Q);w(_)&&_.mipmapsAutoUpdate===!0&&M(K),ue.__version=ce.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ne(T,_,H){if(_.image.length!==6)return;let K=je(T,_),j=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let ce=n.get(j);if(j.version!==ce.__version||K===!0){t.activeTexture(i.TEXTURE0+H);let ue=lt.getPrimaries(lt.workingColorSpace),ee=_.colorSpace===Ai?null:lt.getPrimaries(_.colorSpace),Q=_.colorSpace===Ai||ue===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pe=_.isCompressedTexture||_.image[0].isCompressedTexture,Pe=_.image[0]&&_.image[0].isDataTexture,D=[];for(let he=0;he<6;he++)!pe&&!Pe?D[he]=y(_.image[he],!0,s.maxCubemapSize):D[he]=Pe?_.image[he].image:_.image[he],D[he]=de(_,D[he]);let te=D[0],fe=r.convert(_.format,_.colorSpace),_e=r.convert(_.type),Te=b(_.internalFormat,fe,_e,_.normalized,_.colorSpace),Ee=_.isVideoTexture!==!0,Ze=ce.__version===void 0||K===!0,me=j.dataReady,it=S(_,te);We(i.TEXTURE_CUBE_MAP,_);let Oe;if(_.isDepthTexture){if(Te=v(_.format===ti,_.type),Ze)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,te.width,te.height);else for(let he=0;he<6;he++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Te,te.width,te.height,0,fe,_e,null)}else if(pe){Ee&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Te,te.width,te.height);for(let he=0;he<6;he++){Oe=D[he].mipmaps;for(let Ye=0;Ye<Oe.length;Ye++){let Mt=Oe[Ye];_.format!==An?fe!==null?Ee?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,0,0,Mt.width,Mt.height,fe,Mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,Te,Mt.width,Mt.height,0,Mt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,0,0,Mt.width,Mt.height,fe,_e,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye,Te,Mt.width,Mt.height,0,fe,_e,Mt.data)}}}else{if(Oe=_.mipmaps,Ee&&Ze){Oe.length>0&&it++;let he=be(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Te,he.width,he.height)}for(let he=0;he<6;he++)if(Pe){Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,D[he].width,D[he].height,fe,_e,D[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Te,D[he].width,D[he].height,0,fe,_e,D[he].data);for(let Ye=0;Ye<Oe.length;Ye++){let Xt=Oe[Ye].image[he].image;Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,0,0,Xt.width,Xt.height,fe,_e,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,Te,Xt.width,Xt.height,0,fe,_e,Xt.data)}}else{Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,fe,_e,D[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Te,fe,_e,D[he]);for(let Ye=0;Ye<Oe.length;Ye++){let Mt=Oe[Ye];Ee?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,0,0,fe,_e,Mt.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ye+1,Te,fe,_e,Mt.image[he])}}}w(_)&&_.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ce.__version=j.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function $(T,_,H,K,j,ce){let ue=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),Q=b(H.internalFormat,ue,ee,H.normalized,H.colorSpace),pe=n.get(_),Pe=n.get(H);if(Pe.__renderTarget=_,!pe.__hasExternalTextures){let D=Math.max(1,_.width>>ce),te=Math.max(1,_.height>>ce);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ce,Q,D,te,_.depth,0,ue,ee,null):t.texImage2D(j,ce,Q,D,te,0,ue,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ie(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,j,Pe.__webglTexture,0,rt(_)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,j,Pe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(T,_,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let K=_.depthTexture,j=K&&K.isDepthTexture?K.type:null,ce=v(_.stencilBuffer,j),ue=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(_),ce,_.width,_.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(_),ce,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ce,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,T)}else{let K=_.textures;for(let j=0;j<K.length;j++){let ce=K[j],ue=r.convert(ce.format,ce.colorSpace),ee=r.convert(ce.type),Q=b(ce.internalFormat,ue,ee,ce.normalized,ce.colorSpace);ie(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(_),Q,_.width,_.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(_),Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(T,_,H){let K=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(_.depthTexture);j.__renderTarget=_;let ce=K?_.depthTexture.image[0]:_.depthTexture.image;(!j.__webglTexture||ce.width!==_.width||ce.height!==_.height)&&(ce.width=_.width,ce.height=_.height,_.depthTexture.needsUpdate=!0),K?ge(_.depthTexture,0):oe(_.depthTexture,0);let ue=j.__webglTexture,ee=rt(_),Q=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,pe=_.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Yn)ie(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Q,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Q,ue,0);else if(_.depthTexture.format===ti)ie(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Q,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Q,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(T){let _=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",j)};K.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=K}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(H)for(let K=0;K<6;K++)Se(_.__webglFramebuffer[K],T,K);else T.texture.mipmaps.length>0?Se(_.__webglFramebuffer[0],T,0):Se(_.__webglFramebuffer,T,0);else if(H){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=i.createRenderbuffer(),ve(_.__webglDepthbuffer[K],T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ce)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ve(_.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(T,_,H){let K=n.get(T);_!==void 0&&$(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ae(T)}function Ve(T){let _=T.texture,H=n.get(T),K=n.get(_);T.addEventListener("dispose",N),O(T);let j=T.textures,ce=T.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=_.version,a.memory.textures++),ce){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let Q=0;Q<_.mipmaps.length;Q++)H.__webglFramebuffer[ee][Q]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(_.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<_.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ue)for(let ee=0,Q=j.length;ee<Q;ee++){let pe=n.get(j[ee]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ie(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<j.length;ee++){let Q=j[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let pe=r.convert(Q.format,Q.colorSpace),Pe=r.convert(Q.type),D=b(Q.internalFormat,pe,Pe,Q.normalized,Q.colorSpace,T.isXRRenderTarget===!0),te=rt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,D,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),We(i.TEXTURE_CUBE_MAP,_);for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)$(H.__webglFramebuffer[ee][Q],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Q);else $(H.__webglFramebuffer[ee],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);w(_)?M(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let ee=0,Q=j.length;ee<Q;ee++){let pe=j[ee],Pe=n.get(pe),D=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(D=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Pe.__webglTexture),We(D,pe),$(H.__webglFramebuffer,T,pe,i.COLOR_ATTACHMENT0+ee,D,0),w(pe)&&M(D)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,K.__webglTexture),We(ee,_),_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)$(H.__webglFramebuffer[Q],T,_,i.COLOR_ATTACHMENT0,ee,Q);else $(H.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,ee,0);w(_)?M(ee):_.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ae(T)}function B(T){let _=T.textures;for(let H=0,K=_.length;H<K;H++){let j=_[H];if(w(j)&&j.mipmapsAutoUpdate===!0){let ce=R(T),ue=n.get(j).__webglTexture;t.bindTexture(ce,ue),M(ce),t.unbindTexture()}}}let et=[];function Je(T){if(T.samples>0){if(ie(T)===!1){let _=T.textures,H=T.width,K=T.height,j=i.COLOR_BUFFER_BIT,ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(T),ee=_.length>1;if(ee)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let Pe=n.get(_[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,j,i.NEAREST),o===!0&&(et.length=0,et.push(i.COLOR_ATTACHMENT0+pe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&et.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let Pe=n.get(_[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function rt(T){return Math.min(s.maxSamples,T.samples)}function ie(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ye(T){let _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function de(T,_){let H=T.colorSpace,K=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==qt&&H!==Ai&&(lt.getTransfer(H)===vt?(K!==An||j!==un)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",H)),_}function be(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=W,this.getTextureUnits=X,this.setTextureUnits=Y,this.setTexture2D=oe,this.setTexture2DArray=re,this.setTexture3D=we,this.setTextureCube=ge,this.rebindTextures=Fe,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ie,this.dispose=L}function Py(i,e){function t(n,s=Ai){let r,a=lt.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===_u)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Yt)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===bu)return i.RGB;if(n===An)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===mr)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===Aa||n===Ta||n===Ea||n===Ra)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===_l||n===yl||n===Ml||n===Sl||n===Ca||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===_l)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return r.COMPRESSED_R11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Al||n===Tl||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Gl||n===Pa||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Iy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Yu,g={},y=t.getContextAttributes(),w=null,M=null,R=[],b=[],v=new le,S=null,O=null,P=new zt;P.viewport=new ct;let I=new zt;I.viewport=new ct;let N=[P,I],E=new il,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=R[q];return oe===void 0&&(oe=new qs,R[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=R[q];return oe===void 0&&(oe=new qs,R[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=R[q];return oe===void 0&&(oe=new qs,R[q]=oe),oe.getHandSpace()};function V(q){let oe=b.indexOf(q.inputSource);if(oe===-1)return;let re=R[oe];re!==void 0&&(re.update(q.inputSource,q.frame,c||a),re.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let q=0;q<R.length;q++){let oe=b[q];oe!==null&&(b[q]=null,R[q].disconnect(oe))}C=null,L=null,p.reset();for(let q in g)delete g[q];if(e.setRenderTarget(w),f=null,d=null,h=null,s=null,M=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),O!==null){let q=O.camera;q.fov=O.fov,q.zoom=O.zoom,q.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,we=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?ti:Yn,we=y.stencil?_s:On);let Le={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new nn(d.textureWidth,d.textureHeight,{format:An,type:un,depthTexture:new mi(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new nn(f.framebufferWidth,f.framebufferHeight,{format:An,type:un,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(q){for(let oe=0;oe<q.removed.length;oe++){let re=q.removed[oe],we=b.indexOf(re);we>=0&&(b[we]=null,R[we].disconnect(re))}for(let oe=0;oe<q.added.length;oe++){let re=q.added[oe],we=b.indexOf(re);if(we===-1){for(let Le=0;Le<R.length;Le++)if(Le>=b.length){b.push(re),we=Le;break}else if(b[Le]===null){b[Le]=re,we=Le;break}if(we===-1)break}let ge=R[we];ge&&ge.connect(re)}}function k(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let oe=q.near,re=q.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(re=p.depthFar)),E.near=I.near=P.near=oe,E.far=I.far=P.far=re,(C!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,L=E.far),E.layers.mask=q.layers.mask|6,P.layers.mask=E.layers.mask&-5,I.layers.mask=E.layers.mask&-3;let we=q.parent,ge=E.cameras;k(E,we);for(let Le=0;Le<ge.length;Le++)k(ge[Le],we);E.projectionMatrix.copy(P.projectionMatrix),E.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&q.isPerspectiveCamera&&(O={camera:q,fov:q.fov,zoom:q.zoom}),W(q,E,we)};function W(q,oe,re){re===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(re.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=os*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(q){o=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)},this.getCameraTexture=function(q){return g[q]};let X=null;function Y(q,oe){if(u=oe.getViewerPose(c||a),m=oe,u!==null){let re=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let we=!1;re.length!==E.cameras.length&&(E.cameras.length=0,we=!0);for(let Be=0;Be<re.length;Be++){let We=re[Be],je=null;if(f!==null)je=f.getViewport(We);else{let xe=h.getViewSubImage(d,We);je=xe.viewport,Be===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let ae=N[Be];ae===void 0&&(ae=new zt,ae.layers.enable(Be),ae.viewport=new ct,N[Be]=ae),ae.matrix.fromArray(We.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(We.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(je.x,je.y,je.width,je.height),Be===0&&(E.matrix.copy(ae.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),we===!0&&E.cameras.push(ae)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Be=h.getDepthInformation(re[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Be=0;Be<re.length;Be++){let We=re[Be].camera;if(We){let je=g[We];je||(je=new ta,g[We]=je);let ae=h.getCameraImage(We);je.sourceTexture=ae}}}}for(let re=0;re<R.length;re++){let we=b[re],ge=R[re];we!==null&&ge!==void 0&&ge.update(we,oe,c||a)}X&&X(q,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let se=new ap;se.setAnimationLoop(Y),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}},Ny=new st,gp=new tt;gp.set(-1,0,0,0,1,0,0,0,1);function Dy(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Du(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?o(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===rn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===rn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,M=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function o(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uy(i,e,t,n){let s={},r={};function a(y,w){let M=w.program;n.uniformBlockBinding(y,M,s[y.id])}function l(y,w){let M=s[y.id];M===void 0&&(m(y),M=o(y),s[y.id]=M,y.addEventListener("dispose",p));let R=w.program;n.updateUBOMapping(y,R);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function o(y){let w=i.createBuffer(),M=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],M=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let O=0,P=S.length;O<P;O++)u(S[O],b,O,R);else u(S,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,M,R){if(d(y,w,M,R)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let O=0;O<v.length;O++){let P=v[O],I=x(P,!0);h(P,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function h(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,R){let b=y.value,v=w+"_"+M;if(Array.isArray(b)){R[v]===void 0&&(R[v]=[]);let S=R[v],O=!1;for(let P=0;P<b.length;P++)f(b[P],S,P)===!0&&(O=!0);return O}return f(b,R,v)}function f(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let R=w[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(y){let w=y.uniforms,M=0,R=16;for(let v=0,S=w.length;v<S;v++){let O=Array.isArray(w[v])?w[v]:[w[v]];for(let P=0,I=O.length;P<I;P++){let N=O[P],E=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(w[v])||Array.isArray(N.value),L=M;for(let F=0,z=E.length;F<z;F++){let k=E[F],W=x(k,C),X=M%R,Y=X%W.boundary,se=X+Y;M+=Y,se!==0&&R-se<W.storage&&(M+=R-se),F===0&&(L=M),M+=W.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((M-L)/Float32Array.BYTES_PER_ELEMENT),N.__offset=L}}let b=M%R;return b>0&&(M+=R-b),y.__size=M,y.__cache={},this}function x(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:g}}var Fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Oy(){return ni===null&&(ni=new $n(Fy,16,16,zi,vn),ni.name="DFG_LUT",ni.minFilter=Ct,ni.magFilter=Ct,ni.wrapS=yn,ni.wrapT=yn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Ql=class{constructor(e={}){let{canvas:t=Ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=un}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,p=new Set([fl,dl,hl]),g=new Set([un,On,pr,_s,cl,ul]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,v=[],S=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,N=null,E=null,C=null,L=null;this._outputColorSpace=Ut;let V=0,F=0,z=null,k=-1,W=null,X=new ct,Y=new ct,se=null,q=new Ke(0),oe=0,re=t.width,we=t.height,ge=1,Le=null,Xe=null,Be=new ct(0,0,re,we),We=new ct(0,0,re,we),je=!1,ae=new Fi,xe=new ko,Me=!1,Ne=!1,$=new st,ve=new U,Se=new ct,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ve(){return z===null?ge:1}let B=n;function et(A,G){return t.getContext(A,G)}let Je,rt,ie,ye,de,be,T,_,H,K,j,ce,ue,ee,Q,pe,Pe,D,te,fe,_e,Te,Ee;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",he,!1),B===null){let G="webgl2";if(B=et(G,A),B===null)throw et(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(A){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),$e("WebGLRenderer: "+A.message),A}function Ze(){Je=new Zx(B),Je.init(),_e=new Py(B,Je),rt=new Ox(B,Je,e,_e),ie=new Ry(B,Je),rt.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),E=B.createFramebuffer(),C=B.createFramebuffer(),L=B.createFramebuffer(),ye=new Jx(B),de=new py,be=new Cy(B,Je,ie,de,rt,_e,ye),T=new Yx(P),_=new K0(B),Te=new Ux(B,_),H=new $x(B,_,ye,Te),K=new Qx(B,H,_,Te,ye),D=new jx(B,rt,be),Q=new Bx(de),j=new fy(P,T,Je,rt,Te,Q),ce=new Dy(P,de),ue=new gy,ee=new Sy(Je),Pe=new Dx(P,T,ie,K,m,o),pe=new Ey(P,K,rt),Ee=new Uy(B,ye,rt,ie),te=new Fx(B,Je,ye),fe=new Kx(B,Je,ye),ye.programs=j.programs,P.capabilities=rt,P.extensions=Je,P.properties=de,P.renderLists=ue,P.shadowMap=pe,P.state=ie,P.info=ye}x!==un&&(O=new t_(x,t.width,t.height,l,s,r));let me=new Zu(P,B);this.xr=me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(A){A===void 0||A===ge||(ge=A,this.setSize(re,we,!1))},this.getSize=function(A){return A.set(re,we)},this.setSize=function(A,G,ne=!0){if(me.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}re=A,we=G,t.width=Math.floor(A*ge),t.height=Math.floor(G*ge),ne===!0&&(t.style.width=A+"px",t.style.height=G+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(re*ge,we*ge).floor()},this.setDrawingBufferSize=function(A,G,ne){re=A,we=G,ge=ne,t.width=Math.floor(A*ne),t.height=Math.floor(G*ne),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===un){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,G,ne,Z){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,G,ne,Z),ie.viewport(X.copy(Be).multiplyScalar(Ve()).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,G,ne,Z){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,G,ne,Z),ie.scissor(Y.copy(We).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){ie.setScissorTest(je=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){Xe=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ne=!0){let Z=0;if(A){let J=!1;if(z!==null){let Re=z.texture.format;J=p.has(Re)}if(J){let Re=z.texture.type,ze=g.has(Re),Ce=Pe.getClearColor(),De=Pe.getClearAlpha(),qe=Ce.r,Qe=Ce.g,dt=Ce.b;ze?(y[0]=qe,y[1]=Qe,y[2]=dt,y[3]=De,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=qe,w[1]=Qe,w[2]=dt,w[3]=De,B.clearBufferiv(B.COLOR,0,w))}else Z|=B.COLOR_BUFFER_BIT}G&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),O!==null&&O.dispose(),Pe.dispose(),ue.dispose(),ee.dispose(),be.dispose(),de.dispose(),T.dispose(),K.dispose(),H.dispose(),Te.dispose(),Ee.dispose(),j.dispose(),me.dispose(),me.removeEventListener("sessionstart",Vh),me.removeEventListener("sessionend",Gh),$i.stop()};function it(A){A.preventDefault(),Xr("WebGLRenderer: Context Lost."),I=!0}function Oe(){Xr("WebGLRenderer: Context Restored."),I=!1;let A=ye.autoReset,G=pe.enabled,ne=pe.autoUpdate,Z=pe.needsUpdate,J=pe.type;Ze(),ye.autoReset=A,pe.enabled=G,pe.autoUpdate=ne,pe.needsUpdate=Z,pe.type=J}function he(A){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ye(A){let G=A.target;G.removeEventListener("dispose",Ye),Mt(G)}function Mt(A){Xt(A),de.remove(A)}function Xt(A){let G=de.get(A).programs;G!==void 0&&(G.forEach(function(ne){j.releaseProgram(ne)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ne,Z,J,Re){G===null&&(G=Ae);let ze=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ce=mm(A,G,ne,Z,J);ie.setMaterial(Z,ze);let De=ne.index,qe=1;if(Z.wireframe===!0){if(De=H.getWireframeAttribute(ne),De===void 0)return;qe=2}let Qe=ne.drawRange,dt=ne.attributes.position,Ge=Qe.start*qe,ht=(Qe.start+Qe.count)*qe;Re!==null&&(Ge=Math.max(Ge,Re.start*qe),ht=Math.min(ht,(Re.start+Re.count)*qe)),De!==null?(Ge=Math.max(Ge,0),ht=Math.min(ht,De.count)):dt!=null&&(Ge=Math.max(Ge,0),ht=Math.min(ht,dt.count));let Dt=ht-Ge;if(Dt<0||Dt===1/0)return;Te.setup(J,Z,Ce,ne,De);let Et,At=te;if(De!==null&&(Et=_.get(De),At=fe,At.setIndex(Et)),J.isMesh)Z.wireframe===!0?(ie.setLineWidth(Z.wireframeLinewidth*Ve()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(J.isLine){let Zt=Z.linewidth;Zt===void 0&&(Zt=1),ie.setLineWidth(Zt*Ve()),J.isLineSegments?At.setMode(B.LINES):J.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else J.isPoints?At.setMode(B.POINTS):J.isSprite&&At.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))At.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Zt=J._multiDrawStarts,ke=J._multiDrawCounts,en=J._multiDrawCount,mt=De?_.get(De).bytesPerElement:1,Ki=de.get(Z).currentProgram.getUniforms();for(let $t=0;$t<en;$t++)Ki.setValue(B,"_gl_DrawID",$t),At.render(Zt[$t]/mt,ke[$t])}else if(J.isInstancedMesh)At.renderInstances(Ge,Dt,J.count);else if(ne.isInstancedBufferGeometry){let Zt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ke=Math.min(ne.instanceCount,Zt);At.renderInstances(Ge,Dt,ke)}else At.render(Ge,Dt)};function qa(A,G,ne,Z){N!==null&&A.isNodeMaterial&&N.setObject(Z,A),Me===!0&&Q.setState(A,ne,!1),A.transparent===!0&&A.side===xt&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Er(A,G,Z),A.side=Qn,A.needsUpdate=!0,Er(A,G,Z),A.side=xt):Er(A,G,Z)}this.compile=function(A,G,ne=null){ne===null&&(ne=A),N!==null&&N.renderStart(A,G,ne),b=ee.get(ne),b.init(G),S.push(b),ne.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),A!==ne&&A.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Ne=this.localClippingEnabled,Me=Q.init(this.clippingPlanes,Ne),Me===!0&&Q.setGlobalState(this.clippingPlanes,G),N!==null&&pe.render(b.state.shadowsArray,ne,G);let Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Re=J.material;if(Re)if(Array.isArray(Re))for(let ze=0;ze<Re.length;ze++){let Ce=Re[ze];qa(Ce,ne,G,J),Z.add(Ce)}else qa(Re,ne,G,J),Z.add(Re)}),b=S.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(A,G,ne=null){let Z=this.compile(A,G,ne);return new Promise(J=>{function Re(){if(Z.forEach(function(ze){let De=de.get(ze).currentProgram;(De===void 0||De.isReady())&&Z.delete(ze)}),Z.size===0){J(A);return}setTimeout(Re,10)}Je.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let mc=null;function fm(A){mc&&mc(A)}function Vh(){$i.stop()}function Gh(){$i.start()}let $i=new ap;$i.setAnimationLoop(fm),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(A){mc=A,me.setAnimationLoop(A),A===null?$i.stop():$i.start()},me.addEventListener("sessionstart",Vh),me.addEventListener("sessionend",Gh),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,G);let ne=me.enabled===!0&&me.isPresenting===!0,Z=O!==null&&(z===null||ne)&&O.begin(P,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(G),G=me.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,G,z),b=ee.get(A,S.length),b.init(G),b.state.textureUnits=be.getTextureUnits(),S.push(b),$.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?xe.setFromArrayCamera(G):ae.setFromProjectionMatrix($,Mn,G.reversedDepth),Ne=this.localClippingEnabled,Me=Q.init(this.clippingPlanes,Ne),R=ue.get(A,v.length),R.init(),v.push(R),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let ze=P.xr.getDepthSensingMesh();ze!==null&&gc(ze,G,-1/0,P.sortObjects)}gc(A,G,0,P.sortObjects),R.finish(),N!==null&&N.updateLights(b.state.lightsArray),P.sortObjects===!0&&R.sort(Le,Xe),Fe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Fe&&Pe.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),Me===!0&&Q.beginShadows();let J=b.state.shadowsArray;if(pe.render(J,A,G),Me===!0&&Q.endShadows(),(Z&&O.hasRenderPass())===!1){let ze=R.opaque,Ce=R.transmissive;if(b.setupLights(),G.isArrayCamera){let De=G.cameras;if(Ce.length>0)for(let qe=0,Qe=De.length;qe<Qe;qe++){let dt=De[qe];Wh(ze,Ce,A,dt)}Fe&&Pe.render(A);for(let qe=0,Qe=De.length;qe<Qe;qe++){let dt=De[qe];Hh(R,A,dt,dt.viewport)}}else Ce.length>0&&Wh(ze,Ce,A,G),Fe&&Pe.render(A),Hh(R,A,G)}z!==null&&F===0&&(be.updateMultisampleRenderTarget(z),be.updateRenderTargetMipmap(z)),Z&&O.end(P),A.isScene===!0&&A.onAfterRender(P,A,G),Te.resetDefaultState(),k=-1,W=null,S.pop(),S.length>0?(b=S[S.length-1],be.setTextureUnits(b.state.textureUnits),Me===!0&&Q.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,N!==null&&N.renderEnd()};function gc(A,G,ne,Z){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let ze=G.isArrayCamera?xe:ae;if(!A.frustumCulled||A.intersectsFrustum(ze)){Z&&Se.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);let Ce=K.update(A),De=A.material;De.visible&&R.push(A,Ce,De,ne,Se.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let ze=G.isArrayCamera?xe:ae;if(!A.frustumCulled||A.intersectsFrustum(ze)){let Ce=K.update(A),De=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Se.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Se.copy(Ce.boundingSphere.center)),Se.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(De)){let qe=Ce.groups;for(let Qe=0,dt=qe.length;Qe<dt;Qe++){let Ge=qe[Qe],ht=De[Ge.materialIndex];ht&&ht.visible&&R.push(A,Ce,ht,ne,Se.z,Ge,G)}}else De.visible&&R.push(A,Ce,De,ne,Se.z,null,G)}}}let Re=A.children;for(let ze=0,Ce=Re.length;ze<Ce;ze++)gc(Re[ze],G,ne,Z)}function Hh(A,G,ne,Z){let{opaque:J,transmissive:Re,transparent:ze}=A;b.setupLightsView(ne),Me===!0&&Q.setGlobalState(P.clippingPlanes,ne),Z&&ie.viewport(X.copy(Z)),J.length>0&&Ya(J,G,ne),Re.length>0&&Ya(Re,G,ne),ze.length>0&&Ya(ze,G,ne),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Wh(A,G,ne,Z){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Ge=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new nn(1,1,{generateMipmaps:!0,type:Ge?vn:un,minFilter:cn,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Re=b.state.transmissionRenderTarget[Z.id],ze=Z.viewport||X;Re.setSize(ze.z*P.transmissionResolutionScale,ze.w*P.transmissionResolutionScale);let Ce=P.getRenderTarget(),De=P.getActiveCubeFace(),qe=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(q),oe=P.getClearAlpha(),oe<1&&P.setClearColor(16777215,.5),P.clear(),Fe&&Pe.render(ne);let Qe=P.toneMapping;P.toneMapping=wn;let dt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),Me===!0&&Q.setGlobalState(P.clippingPlanes,Z),Ya(A,ne,Z),be.updateMultisampleRenderTarget(Re),be.updateRenderTargetMipmap(Re),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ht=0,Dt=G.length;ht<Dt;ht++){let Et=G[ht],{object:At,geometry:Zt,material:ke,group:en}=Et;if(ke.side===xt&&At.layers.test(Z.layers)){let mt=ke.side;ke.side=rn,ke.needsUpdate=!0,Xh(At,ne,Z,Zt,ke,en),ke.side=mt,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(be.updateMultisampleRenderTarget(Re),be.updateRenderTargetMipmap(Re))}P.setRenderTarget(Ce,De,qe),P.setClearColor(q,oe),dt!==void 0&&(Z.viewport=dt),P.toneMapping=Qe}function Ya(A,G,ne){let Z=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Re=A.length;J<Re;J++){let ze=A[J],{object:Ce,geometry:De,group:qe}=ze,Qe=ze.material;Qe.allowOverride===!0&&Z!==null&&(Qe=Z),Ce.layers.test(ne.layers)&&Xh(Ce,G,ne,De,Qe,qe)}}function Xh(A,G,ne,Z,J,Re){N!==null&&J.isNodeMaterial&&N.setObject(A,J),A.onBeforeRender(P,G,ne,Z,J,Re),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(P,G,ne,Z,A,Re),J.transparent===!0&&J.side===xt&&J.forceSinglePass===!1?(J.side=rn,J.needsUpdate=!0,P.renderBufferDirect(ne,G,Z,J,A,Re),J.side=Qn,J.needsUpdate=!0,P.renderBufferDirect(ne,G,Z,J,A,Re),J.side=xt):P.renderBufferDirect(ne,G,Z,J,A,Re),A.onAfterRender(P,G,ne,Z,J,Re)}function qh(A){let G=0;for(let ne of A)ne.texture!==null&&G++;return G}function Er(A,G,ne){G.isScene!==!0&&(G=Ae);let Z=de.get(A),J=b.state.lights,Re=b.state.shadowsArray,ze=J.state.version,Ce=j.getParameters(A,J.state,Re,G,ne,b.state.lightProbeGridArray),De=j.getProgramCacheKey(Ce),qe=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=T.get(A.envMap||Z.environment,Qe),Z.envMapRotation=Z.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",Ye),qe=new Map,Z.programs=qe,Z.programVariants=new Map);let dt=qe.get(De);if(dt!==void 0){if(Z.currentProgram===dt&&Z.lightsStateVersion===ze)return Zh(A,Ce),dt}else Ce.uniforms=j.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ne,Ce),A.onBeforeCompile(Ce,P),dt=j.acquireProgram(Ce,De),qe.set(De,dt),Z.uniforms=Ce.uniforms;let Ge=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=Q.uniform),Zh(A,Ce),Z.needsLights=vm(A),Z.lightsStateVersion=ze,Z.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.sunLights.value=J.state.sun,Ge.sunLightShadows.value=J.state.sunShadow,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.sunShadowMatrix.value=J.state.sunShadowMatrix,Ge.sunShadowCascade.value=J.state.sunShadowCascade,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=qh(b.state.lightProbeGridArray),Z.currentProgram=dt,Z.uniformsList=null,dt}function pm(A,G,ne,Z,J){let Re=de.get(A),ze=Re.currentProgram.id+","+Z+","+J,Ce=Re.programVariants.get(ze);return Ce===void 0?(Ce=Er(A,G,ne),Re.programVariants.set(ze,Ce)):(Re.currentProgram=Ce,Re.uniformsList=null,Re.outputColorSpace=Z,Re.toneMapping=J),Ce}function Yh(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=vr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Zh(A,G){let ne=de.get(A);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function mm(A,G,ne,Z,J){G.isScene!==!0&&(G=Ae),be.resetTextureUnits();let Re=G.fog,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Ce=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:lt.workingColorSpace,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qe=T.get(Z.envMap||ze,De),Qe=Z.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,dt=!!ne.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!ne.morphAttributes.position,ht=!!ne.morphAttributes.normal,Dt=!!ne.morphAttributes.color,Et=wn;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Et=P.toneMapping);let At=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Zt=At!==void 0?At.length:0,ke=de.get(Z),en=b.state.lights;if(Me===!0&&(Ne===!0||A!==W)){let Rt=A===W&&Z.id===k;Q.setState(Z,A,Rt)}let mt=!1,Ki=!1;Z.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==en.state.version||J.isBatchedMesh&&ke.batching===!1||!J.isBatchedMesh&&ke.batching===!0||J.isBatchedMesh&&ke.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ke.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ke.instancing===!1||!J.isInstancedMesh&&ke.instancing===!0||J.isSkinnedMesh&&ke.skinning===!1||!J.isSkinnedMesh&&ke.skinning===!0||J.isInstancedMesh&&ke.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ke.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ke.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ke.instancingMorph===!1&&J.morphTexture!==null||ke.envMap!==qe||Z.fog===!0&&ke.fog!==Re||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Q.numPlanes||ke.numIntersection!==Q.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==dt||ke.morphTargets!==Ge||ke.morphNormals!==ht||ke.morphColors!==Dt||ke.morphTargetsCount!==Zt||ke.numLightProbeGrids!==qh(b.state.lightProbeGridArray)?mt=!0:(ke.outputColorSpace!==Ce||ke.toneMapping!==Et)&&(Ki=!0):(mt=!0,ke.__version=Z.version);let $t=ke.currentProgram;(mt===!0||Ki===!0)&&($t=Ki===!0?pm(Z,G,J,Ce,Et):Er(Z,G,J),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,$t,ke));let Za=!1,Ci=!1,Ji=!1,pt=$t.getUniforms(),Ht=ke.uniforms;if(ie.useProgram($t.program)&&(Za=!0,Ci=!0,Ji=!0),Z.id!==k&&(k=Z.id,Ci=!0),Za||W!==A){ie.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(B,"projectionMatrix",A.projectionMatrix),pt.setValue(B,"viewMatrix",A.matrixWorldInverse);let Bt=pt.map.cameraPosition;Bt!==void 0&&Bt.setValue(B,ve.setFromMatrixPosition(A.matrixWorld)),rt.logarithmicDepthBuffer&&pt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&pt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Ci=!0,Ji=!0)}if(ke.needsLights&&(en.state.sunShadowMap.length>0&&pt.setValue(B,"sunShadowMap",en.state.sunShadowMap,be),en.state.directionalShadowMap.length>0&&pt.setValue(B,"directionalShadowMap",en.state.directionalShadowMap,be),en.state.spotShadowMap.length>0&&pt.setValue(B,"spotShadowMap",en.state.spotShadowMap,be),en.state.pointShadowMap.length>0&&pt.setValue(B,"pointShadowMap",en.state.pointShadowMap,be)),J.isSkinnedMesh){pt.setOptional(B,J,"bindMatrix"),pt.setOptional(B,J,"bindMatrixInverse");let Rt=J.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),pt.setValue(B,"boneTexture",Rt.boneTexture,be))}J.isBatchedMesh&&(pt.setOptional(B,J,"batchingTexture"),pt.setValue(B,"batchingTexture",J._matricesTexture,be),pt.setOptional(B,J,"batchingIdTexture"),pt.setValue(B,"batchingIdTexture",J._indirectTexture,be),pt.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&pt.setValue(B,"batchingColorTexture",J._colorsTexture,be));let En=ne.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&D.update(J,ne,$t),(Ci||ke.receiveShadow!==J.receiveShadow)&&(ke.receiveShadow=J.receiveShadow,pt.setValue(B,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(Ht.envMapIntensity.value=G.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Oy()),Ci){if(pt.setValue(B,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&gm(Ht,Ji),Re&&Z.fog===!0&&ce.refreshFogUniforms(Ht,Re),ce.refreshMaterialUniforms(Ht,Z,ge,we,b.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Rt=M,Bt=0;for(let Hn of b.state.lightProbeGridArray)Hn.texture!==null&&(Rt.textures[Bt]=Hn.texture,Rt.min[Bt]=Hn.boundingBox.min,Rt.max[Bt]=Hn.boundingBox.max,Rt.resolution[Bt]=Hn.resolution,Rt.intensity[Bt]=Hn.intensity,Bt++);for(let Hn in Rt)Rt[Hn].length=Bt;Ht.probesSH.value=Rt.textures,Ht.probesMin.value=Rt.min,Ht.probesMax.value=Rt.max,Ht.probesResolution.value=Rt.resolution,Ht.probesIntensity.value=Rt.intensity}vr.upload(B,Yh(ke),Ht,be)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(vr.upload(B,Yh(ke),Ht,be),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&pt.setValue(B,"center",J.center),pt.setValue(B,"modelViewMatrix",J.modelViewMatrix),pt.setValue(B,"normalMatrix",J.normalMatrix),pt.setValue(B,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Rt=Z.uniformsGroups;for(let Bt=0,Hn=Rt.length;Bt<Hn;Bt++){let Kh=Rt[Bt];Ee.update(Kh,$t),Ee.bind(Kh,$t)}}return $t}function gm(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function vm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,G,ne){let Z=de.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),de.get(A.texture).__webglTexture=G,de.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ne,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let ne=de.get(A);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ne=0){z=A,V=G,F=ne;let Z=null,J=!1,Re=!1;if(A){let Ce=de.get(A);if(Ce.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(B.FRAMEBUFFER,Ce.__webglFramebuffer),X.copy(A.viewport),Y.copy(A.scissor),se=A.scissorTest,ie.viewport(X),ie.scissor(Y),ie.setScissorTest(se),k=-1;return}else if(Ce.__webglFramebuffer===void 0)be.setupRenderTarget(A);else if(Ce.__hasExternalTextures)be.rebindTextures(A,de.get(A.texture).__webglTexture,de.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(Ce.__boundDepthTexture!==Qe){if(Qe!==null&&de.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Re=!0);let qe=de.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?Z=qe[G][ne]:Z=qe[G],J=!0):A.samples>0&&be.useMultisampledRTT(A)===!1?Z=de.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?Z=qe[ne]:Z=qe,X.copy(A.viewport),Y.copy(A.scissor),se=A.scissorTest}else X.copy(Be).multiplyScalar(ge).round(),Y.copy(We).multiplyScalar(ge).round(),se=je;if(ne!==0&&(Z=E),ie.bindFramebuffer(B.FRAMEBUFFER,Z)&&ie.drawBuffers(A,Z),ie.viewport(X),ie.scissor(Y),ie.setScissorTest(se),J){let Ce=de.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,ne)}else if(Re){let Ce=G;for(let De=0;De<A.textures.length;De++){let qe=de.get(A.textures[De]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+De,qe.__webglTexture,ne,Ce)}}else if(A!==null&&ne!==0){let Ce=de.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,ne)}k=-1};function $h(A){let G=de.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=rt.textureFormatReadable(A.format),G.__typeReadable=rt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ne,Z,J,Re,ze,Ce=0){if(!(A&&A.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=de.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De){let qe=ie.getBoundFramebuffer(B.READ_FRAMEBUFFER);ie.bindFramebuffer(B.READ_FRAMEBUFFER,De);try{let Qe=A.textures[Ce],dt=Qe.format,Ge=Qe.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce);let ht=$h(Qe);if(ht.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Z&&ne>=0&&ne<=A.height-J&&B.readPixels(G,ne,Z,J,_e.convert(dt),_e.convert(Ge),Re)}finally{ie.bindFramebuffer(B.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,G,ne,Z,J,Re,ze,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=de.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De)if(G>=0&&G<=A.width-Z&&ne>=0&&ne<=A.height-J){let qe=ie.getBoundFramebuffer(B.READ_FRAMEBUFFER);ie.bindFramebuffer(B.READ_FRAMEBUFFER,De);let Qe=A.textures[Ce],dt=Qe.format,Ge=Qe.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce);let ht=$h(Qe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Dt),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(G,ne,Z,J,_e.convert(dt),_e.convert(Ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(B.READ_FRAMEBUFFER,qe);let Et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cf(B,Et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Dt),B.deleteSync(Et),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ne=0){let Z=Math.pow(2,-ne),J=Math.floor(A.image.width*Z),Re=Math.floor(A.image.height*Z),ze=G!==null?G.x:0,Ce=G!==null?G.y:0;be.setTexture2D(A,0),ie.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ne,0,0,ze,Ce,J,Re),ie.unbindTexture()},this.copyTextureToTexture=function(A,G,ne=null,Z=null,J=0,Re=0){let ze,Ce,De,qe,Qe,dt,Ge,ht,Dt,Et=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(ne!==null)ze=ne.max.x-ne.min.x,Ce=ne.max.y-ne.min.y,De=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,Qe=ne.min.y,dt=ne.isBox3?ne.min.z:0;else{let pt=Math.pow(2,-J);ze=Math.floor(A.width*pt),Ce=Math.floor(A.height*pt),A.isDataArrayTexture?De=Et.depth:A.isData3DTexture?De=Math.floor(Et.depth*pt):De=1,qe=0,Qe=0,dt=0}Z!==null?(Ge=Z.x,ht=Z.y,Dt=Z.z):(Ge=0,ht=0,Dt=0);let At=_e.convert(G.format),Zt=_e.convert(G.type),ke;G.isData3DTexture?(be.setTexture3D(G,0),ke=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(be.setTexture2DArray(G,0),ke=B.TEXTURE_2D_ARRAY):(be.setTexture2D(G,0),ke=B.TEXTURE_2D),ie.activeTexture(B.TEXTURE0),ie.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),ie.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ie.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let en=ie.getParameter(B.UNPACK_ROW_LENGTH),mt=ie.getParameter(B.UNPACK_IMAGE_HEIGHT),Ki=ie.getParameter(B.UNPACK_SKIP_PIXELS),$t=ie.getParameter(B.UNPACK_SKIP_ROWS),Za=ie.getParameter(B.UNPACK_SKIP_IMAGES);ie.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),ie.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),ie.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),ie.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),ie.pixelStorei(B.UNPACK_SKIP_IMAGES,dt);let Ci=A.isDataArrayTexture||A.isData3DTexture,Ji=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let pt=de.get(A),Ht=de.get(G),En=de.get(pt.__renderTarget),Rt=de.get(Ht.__renderTarget);ie.bindFramebuffer(B.READ_FRAMEBUFFER,En.__webglFramebuffer),ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Bt=0;Bt<De;Bt++)Ci&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.get(A).__webglTexture,J,dt+Bt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.get(G).__webglTexture,Re,Dt+Bt)),B.blitFramebuffer(qe,Qe,qe+ze,Qe+Ce,Ge,ht,Ge+ze,ht+Ce,B.DEPTH_BUFFER_BIT,B.NEAREST);ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||de.has(A)){let pt=de.get(A),Ht=de.get(G);ie.bindFramebuffer(B.READ_FRAMEBUFFER,C),ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let En=0;En<De;En++)Ci?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.__webglTexture,J,dt+En):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,J),Ji?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ht.__webglTexture,Re,Dt+En):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ht.__webglTexture,Re),J!==0?B.blitFramebuffer(qe,Qe,qe+ze,Qe+Ce,Ge,ht,Ge+ze,ht+Ce,B.COLOR_BUFFER_BIT,B.NEAREST):Ji?B.copyTexSubImage3D(ke,Re,Ge,ht,Dt+En,qe,Qe,ze,Ce):B.copyTexSubImage2D(ke,Re,Ge,ht,qe,Qe,ze,Ce);ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ji?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(ke,Re,Ge,ht,Dt,ze,Ce,De,At,Zt,Et.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,Re,Ge,ht,Dt,Et.width,Et.height,De,At,Et.data):B.texSubImage3D(ke,Re,Ge,ht,Dt,ze,Ce,De,At,Zt,Et):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,Ge,ht,ze,Ce,At,Zt,Et.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,Ge,ht,Et.width,Et.height,At,Et.data):B.texSubImage2D(B.TEXTURE_2D,Re,Ge,ht,ze,Ce,At,Zt,Et);ie.pixelStorei(B.UNPACK_ROW_LENGTH,en),ie.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),ie.pixelStorei(B.UNPACK_SKIP_PIXELS,Ki),ie.pixelStorei(B.UNPACK_SKIP_ROWS,$t),ie.pixelStorei(B.UNPACK_SKIP_IMAGES,Za),Re===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(ke),ie.unbindTexture()},this.initRenderTarget=function(A){de.get(A).__webglFramebuffer===void 0&&be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?be.setTextureCube(A,0):A.isData3DTexture?be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?be.setTexture2DArray(A,0):be.setTexture2D(A,0),ie.unbindTexture()},this.resetState=function(){V=0,F=0,z=null,ie.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var vp=`
precision highp float;
uniform sampler2D skyA, skyB, envA, envB, wave;
uniform float blend, time, flip, fogDense, hush;
uniform vec3 eye, sunDir, sunCol, discCol;
uniform vec4 disc; // where the sun or moon stands, and its size
const float PI = 3.14159265;

vec2 sphere(vec3 d) { return vec2(atan(d.x, -d.z) / (2. * PI) + .5, 1. - acos(clamp(d.y, -1., 1.)) / PI); }
vec3 around(vec3 d, float lod) {
  vec2 p = sphere(d);
  return mix(textureLod(envA, p, lod).rgb, textureLod(envB, p, lod).rgb, blend);
}
float fromDisc(vec3 d) { return acos(clamp(dot(d, disc.xyz), -1., 1.)) / disc.w; }
vec3 discGlow(vec3 d) {
  if (disc.w <= 0.) return vec3(0.);
  float a = fromDisc(d);
  return discCol * (.17 * exp(-a * .8) + .07 * exp(-a * .25));
}
vec3 heaven(vec3 d) {
  float lon = atan(d.x, -d.z) * 180. / PI, up = asin(clamp(d.y, -1., 1.)) * 180. / PI;
  vec2 p = vec2((lon + 100.) / 200., (up + 2.) / 68.);
  vec3 c = mix(texture(skyA, p).rgb, texture(skyB, p).rgb, blend);
  float past = max(smoothstep(92., 99., abs(lon)), smoothstep(60., 66., up));
  if (past > 0.) c = mix(c, around(d, 0.), past);
  if (disc.w > 0.) { // a soft disc: whole, without rays
    float a = fromDisc(d), on = max(discCol.r, .001);
    c = mix(c + discGlow(d), discCol / on * (1.12 - .16 * a * a) + vec3(.10, .12, .10), smoothstep(1.05, .93, a) * min(on, 1.));
  }
  return c;
}
vec3 mistColor(vec3 d) {
  vec3 f = around(normalize(vec3(d.x, .05, d.z)), 3.5);
  return f + discGlow(normalize(vec3(d.x, max(d.y, .01), d.z))) * .55;
}
vec3 haze(vec3 c, vec3 p) {
  vec3 v = p - vec3(eye.x, eye.y * flip, eye.z);
  float far = length(v);
  float a = 1. - exp(-far * fogDense * (.22 + .78 * exp(-max(p.y, 0.) * .06)));
  return mix(c, mistColor(v / far), a);
}
// Light that the moving water throws on whatever stands over it.
float caustic(vec2 p, float t) {
  vec2 q = mod(p * 6.2831, 6.2831) - 250., i = q;
  float c = 1.;
  for (int n = 0; n < 4; n++) {
    float s = t * (1. - 3.5 / float(n + 1));
    i = q + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x));
    c += 1. / length(vec2(q.x / (sin(i.x + s) / .005), q.y / (cos(i.y + s) / .005)));
  }
  c = 1.17 - pow(c / 4., 1.4);
  return pow(abs(c), 8.);
}
`,ki=`
precision highp float;
uniform float flip;
varying vec3 vP, vN; varying vec2 vUv;
void main() {
  vec4 p = modelMatrix * vec4(position, 1.);
  vP = vec3(p.x, p.y * flip, p.z);
  vN = mat3(modelMatrix) * normal; vN.y *= flip;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * p;
}`;var yr=Math.PI/180,xn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Lt=(i,e,t)=>{let n=xn((t-i)/(e-i));return n*n*(3-2*n)},yt=(i,e,t)=>i+(e-i)*t,$u=(i,e)=>new U(Math.sin(i*yr)*Math.cos(e*yr),Math.sin(e*yr),-Math.cos(i*yr)*Math.cos(e*yr));function xp(i,{small:e,calm:t,hours:n,lights:s,scales:r,linear:a=!1}){let l;try{l=new Ql({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch{return null}l.toneMapping=wn,l.outputColorSpace=qt,l.autoClear=!1,l.info.autoReset=!1;let o=new vs,c=Math.min(8,l.capabilities.getMaxAnisotropy()),u=new us(Object.assign(document.createElement("canvas"),{width:2,height:2})),h=($,{srgb:ve=!0,repeat:Se=!1,mips:Ae=!0}={})=>new Promise(Fe=>{o.load($,Ve=>{ve&&(Ve.colorSpace=Ut),Se&&(Ve.wrapS=Ve.wrapT=Dn),Ve.generateMipmaps=Ae,Ve.minFilter=Ae?cn:Ct,Ve.anisotropy=Ae?c:1,l.initTexture(Ve),Fe(Ve)},void 0,()=>Fe(u))}),d=n,f=d.map(()=>null),m=d.map(()=>null),x=$=>m[$]??=Promise.all([h(`/river/sky-${d[$].name}${e?"-m":""}.webp`,{mips:!1}),h(`/river/env-${d[$].name}.webp`),...s.map(ve=>h(ve(d[$].name),{srgb:!a}))]).then(([ve,Se,...Ae])=>{Se.wrapS=Dn,f[$]={sky:ve,env:Se,light:Ae}}),p=$=>({value:$}),g={skyA:p(u),skyB:p(u),envA:p(u),envB:p(u),wave:p(u),blend:p(0),time:p(0),flip:p(1),fogDense:p(.01),eye:p(new U),sunDir:p(new U(0,1,0)),sunCol:p(new U),discCol:p(new U),disc:p(new ct)},y=($,ve={},Se={})=>new gn({vertexShader:ki,fragmentShader:vp+$,uniforms:{...g,...ve},...Se}),w=new Ys,M=new Tt;w.add(M);let R=new zt(38,1,.05,2400),b=($,ve,Se=M)=>{let Ae=new gt($,ve);return Ae.frustumCulled=!1,Se.add(Ae),Ae},v=b(new ps(900,32,20),y(`
    varying vec3 vP;
    void main() { gl_FragColor = vec4(heaven(normalize(vP - vec3(eye.x, eye.y * flip, eye.z))), 1.); }`,{},{side:xt,depthWrite:!1}));v.renderOrder=-10;let S=($,ve,Se,Ae)=>$.set(yt(ve[0],Se[0],Ae),yt(ve[1],Se[1],Ae),yt(ve[2],Se[2],Ae)),O=new le,P=s.map(()=>({A:p(u),B:p(u),powerA:p(1),powerB:p(1),of:""})),I=({bright:$=1},ve)=>ve?$:1+($-1)*.12;function N($,{ahead:ve=!1,from:Se=.18,to:Ae=.72,rise:Fe=1}={}){$=xn($,0,d.length-1);let Ve=Math.min(d.length-2,Math.floor($)),B=Lt(Se,Ae,$-Ve),et=d[Ve],Je=d[Ve+1];x(Ve),($-Ve>.02||ve)&&x(Ve+1);let rt=f[Ve]??f.find(Boolean),ie=f[Ve+1]??rt;rt&&(g.skyA.value=rt.sky,g.envA.value=rt.env),ie&&(g.skyB.value=ie.sky,g.envB.value=ie.env),P.forEach((_,H)=>{rt&&(_.A.value=rt.light[H],_.powerA.value=r[_.of+d[f.indexOf(rt)].name]??1,_.powerA.value*=I(d[f.indexOf(rt)],H)),ie&&(_.B.value=ie.light[H],_.powerB.value=r[_.of+d[f.indexOf(ie)].name]??1,_.powerB.value*=I(d[f.indexOf(ie)],H))}),g.blend.value=B,g.fogDense.value=yt(et.fog,Je.fog,B),g.sunDir.value.copy($u(...et.sun)).lerp($u(...Je.sun),B).normalize(),S(g.sunCol.value,et.light,Je.light,B).multiplyScalar(1-.55*Math.sin(B*Math.PI));let ye=et.disc,de=Je.disc,be=ye&&de?B<.5?ye:de:ye??de,T=(ye?1-B:0)+(de?B:0);if(be){let _=$u(be[0],be[1]-(1-T)*4-(1-Fe)*7);g.disc.value.set(_.x,_.y,_.z,be[2]*yr),g.discCol.value.set(...be[3]).multiplyScalar(T)}else g.disc.value.w=0;return{A:et,B:Je,k:B,of:_=>yt(et[_],Je[_],B)}}let E=new Mi(-1,1,1,-1,0,1),C=new jt(2,2),L=new gt(C),V=new Ys;L.frustumCulled=!1,V.add(L);let F=($,ve)=>new gn({depthTest:!1,depthWrite:!1,blending:bi,uniforms:ve,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float; varying vec2 vUv; ${$}`}),z=($,ve)=>{L.material=$,l.setRenderTarget(ve),l.render(V,E)},k=($,{shine:ve=.04,blur:Se=3,glow:Ae=0,sheen:Fe=0}={},Ve)=>y(`
    uniform vec3 color; uniform float shine, blur, glow, sheen, show; varying vec3 vP, vN;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      if (dot(N, V) > 0.) N = -N;
      vec3 l = around(normalize(N + vec3(0., .3, 0.)), 5.) + sunCol * max(dot(N, sunDir), 0.) * .8 + around(vec3(0., .2, 1.), 5.) * .25;
      float f = shine + (1. - shine) * pow(1. - clamp(-dot(N, V), 0., 1.), 5.);
      vec3 c = mix(color * l, around(reflect(V, N), blur) * mix(vec3(1.), color, sheen), f) + color * glow;
      gl_FragColor = vec4(haze(c, vP), show);
    }`,{color:p(new U(...$)),shine:p(ve),blur:p(Se),glow:p(Ae),sheen:p(Fe),show:p(1)},Ve),W,X=[],Y=0,se=0,q=1,oe=1,re=($,ve,Se)=>new nn(Math.max(2,Math.round($)),Math.max(2,Math.round(ve)),{type:vn,depthBuffer:!1,minFilter:Ct,magFilter:Ct,...Se}),we=F(`uniform sampler2D was; uniform vec2 px; uniform float first;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec3 s = texture(was, vUv + vec2(i, j) * px).rgb; if (!(dot(s, s) < 1e7)) s = vec3(0.); if (first > .5) { float l = max(s.r, max(s.g, s.b)); s = min(s, vec3(6.)) * smoothstep(.86, 1.7, l); } c += s * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); } gl_FragColor = vec4(c / 16., 1.); }`,{was:p(null),px:p(new le),first:p(0)}),ge=F(`uniform sampler2D was, own; uniform vec2 px;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture(was, vUv + vec2(i, j) * px * 1.2).rgb * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16. * .85 + texture(own, vUv).rgb, 1.); }`,{was:p(null),own:p(null),px:p(new le)}),Le=F(`uniform sampler2D was, glow, wave; uniform float time, veil, rush, dark, gold; uniform vec2 size; uniform vec3 veilCol;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 m = vUv - .5; float r = dot(m, m);
      vec2 s = m * r * rush;
      vec3 c = vec3(texture(was, vUv - s).r, texture(was, vUv).g, texture(was, vUv + s).b);
      c += texture(glow, vUv).rgb * .55;
      c *= 1. - r * .42;
      c *= mix(vec3(1.), vec3(.40, .46, .72), dark);
      c = mix(c, pow(max(c, 0.), vec3(.92)) * mix(vec3(2.1, 1.62, 1.10), vec3(2.1, 1.62, 1.28), smoothstep(.3, .8, vUv.y)), gold); // the first sun on everything below
      vec3 over = max(c - .72, 0.); c = min(c, .72) + over / (1. + over * 2.4); // a soft shoulder, nothing burns out
      if (veil > 0.) { // mist that comes over the road and leaves it elsewhere
        vec2 p = vUv * vec2(size.x / size.y, 1.); float n = texture(wave, p * .22 + vec2(time * .030, time * .008)).z * .6 + texture(wave, p * .55 - vec2(time * .024, 0.)).z * .4;
        c = mix(c, veilCol * (.90 + .22 * n), smoothstep(0., 1., clamp(veil * 1.75 - n * .75 - .30 * (1. - vUv.y) * (1. - veil), 0., 1.)));
      }
      c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (hash(gl_FragCoord.xy + fract(time) * 91.) - .5) * .018;
      gl_FragColor = vec4(c, 1.);
    }`,{was:p(null),glow:p(null),wave:g.wave,time:g.time,veil:p(0),dark:p(0),gold:p(0),rush:p(0),size:p(new le),veilCol:p(new U)});function Xe(){if(Y=i.clientWidth,se=i.clientHeight,!Y||!se)return;q=Math.min(devicePixelRatio||1,e?1.6:1.75)*oe,l.setPixelRatio(q),l.setSize(Y,se,!1);let $=Math.round(Y*q),ve=Math.round(se*q);W?.dispose(),X.forEach(Ae=>Ae.dispose()),W=re($,ve,{depthBuffer:!0,samples:oe>.7?4:2}),X=Array.from({length:5},(Ae,Fe)=>re($/2**(Fe+1),ve/2**(Fe+1))),Be.forEach(Ae=>Ae($,ve)),Le.uniforms.size.value.set($,ve),R.aspect=Y/se;let Se=Y<se;R.fov=Se?50:38,We(Se?.1:.145)}let Be=[];function We($){R.setViewOffset(Y,se,0,-se*$,Y,se),R.updateProjectionMatrix()}let je=0;function ae($,ve,Se){let Ae=W;X.forEach((B,et)=>{we.uniforms.was.value=Ae.texture,we.uniforms.px.value.set(1/Ae.width,1/Ae.height),we.uniforms.first.value=et?0:1,z(we,B),Ae=B});let Fe=X[X.length-1];for(let B=X.length-2;B>=0;B--){ge.uniforms.was.value=Fe.texture,ge.uniforms.own.value=X[B].texture,ge.uniforms.px.value.set(1/Fe.width,1/Fe.height);let et=Me(B);z(ge,et),Fe=et}let Ve=Se??Math.abs($-je)/Math.max(ve,1/120);je=$,Le.uniforms.rush.value=yt(Le.uniforms.rush.value,.006+xn(Ve*.05,0,.05),.1),Le.uniforms.was.value=W.texture,Le.uniforms.glow.value=Fe.texture,z(Le,null)}let xe=[];function Me($){let ve=X[$];return(!xe[$]||xe[$].width!==ve.width||xe[$].height!==ve.height)&&(xe[$]?.dispose(),xe[$]=re(ve.width,ve.height)),xe[$]}return{gl:l,canvas:i,small:e,calm:t,u:p,G:g,picture:h,blank:u,aniso:c,paint:y,solid:k,whole:F,run:z,scene:w,river:M,camera:R,add:b,dome:v,lit:P,setHour:N,askHour:x,sized:Be,resize:Xe,horizon:We,finish:ae,toScreen:$=>{let ve=$.clone().project(R);return{x:(ve.x*.5+.5)*Y,y:(.5-ve.y*.5)*se,front:ve.z<1}},last:Le,get W(){return Y},get H(){return se},get tall(){return Y<se},get target(){return W},lighten(){return oe<.5?!1:(oe*=.8,Xe(),!0)}}}function _p(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:l,blank:o,aniso:c,paint:u,solid:h,river:d,camera:f,add:m}=i,x=new Tt;d.add(x);let p=h([1,.97,.93],{shine:.06,blur:2.2,glow:1.15},{transparent:!0});{let g=new ya;for(let M of e.path.split("M").slice(1))M.replace("Z","").split("L").map(b=>b.trim().split(" ").map(Number)).forEach(([b,v],S)=>S?g.lineTo(b/1024,1-v/1024):g.moveTo(b/1024,1-v/1024));let y=g.toShapes(!0),w=new fs(y,{depth:.09,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelOffset:-.006,bevelSegments:n?2:4,curveSegments:1});w.translate(-.498,-.5,-.045),m(w,p,x),x.scale.setScalar(8.6)}return{group:x,stone:p}}function yp(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:l,blank:o,aniso:c,paint:u,solid:h,river:d,camera:f,add:m}=i,x=new Tt;d.add(x);let p=1.36,g=2.2,y=r(0),w=F=>.2*(1-Math.exp(-F*7))*(1-F*.62),M=`
    uniform sampler2D ink; uniform float show, side; varying vec3 vP, vN; varying vec2 vUv;
    void main() {
      vec3 N = normalize(vN);
      vec3 c = texture(ink, vUv).rgb;
      vec3 l = mix(vec3(1.), around(vec3(0., .8, .6), 6.) * 1.2, .30) * 1.06;
      float sun = max(dot(N, normalize(sunDir + vec3(0., .5, .5))), 0.);
      l *= .86 + .17 * sun;
      l *= 1. - .30 * exp(-(side > 0. ? vUv.x : 1. - vUv.x) * 16.);
      gl_FragColor = vec4(c * min(l, vec3(1.02)), show);
    }`,R=(F,z)=>{let k=new jt(1,1,36,1),W=k.attributes.position;for(let X=0;X<W.count;X++){let Y=F>0?W.getX(X)+.5:.5-W.getX(X);W.setXYZ(X,z?Y:F*Y*p,z?0:w(Y)+.004,-W.getY(X)*g)}return k.computeVertexNormals(),k},b=new $n(new Uint8Array([255,255,255,255]),1,1);b.needsUpdate=!0;let v=e.map(()=>r(b)),S=m(R(1),u(M,{ink:r(b),show:r(1),side:r(1)}),x),O=m(R(-1),u(M,{ink:r(b),show:r(1),side:r(-1)}),x),P=[1,-1].map(F=>{let z=new jt(1,1,40,1),k=z.attributes.position;for(let se=0;se<k.count;se++)k.setXYZ(se,k.getX(se)+.5,0,-k.getY(se)*g);let W=z.attributes.uv;if(F<0)for(let se=0;se<W.count;se++)W.setX(se,1-W.getX(se));let X=u(M,{ink:r(b),show:r(1),side:r(F),leafProgress:y,face:r(F)},{side:xt});X.vertexShader=`
      precision highp float; uniform float flip, leafProgress, face; varying vec3 vP, vN; varying vec2 vUv;
      vec2 bendAt(float t) {
        float a = 3.14159265 * (1. - leafProgress), lift = sin(leafProgress * 3.14159265);
        vec2 at = vec2(0.); const int K = 14;
        for (int i = 0; i < K; i++) { float s = (float(i) + .5) / float(K) * t; float th = a + (s - .42) * lift * 1.25; at += vec2(cos(th), sin(th)) * t / float(K); }
        float rest = .2 * (1. - exp(-t * 7.)) * (1. - t * .62);
        return vec2(at.x * ${p.toFixed(2)}, at.y * ${p.toFixed(2)} + mix(rest, .0, lift) + .012);
      }
      void main() {
        vec2 a = bendAt(position.x), b = bendAt(position.x + .01), d = normalize(b - a);
        vec3 n = vec3(-d.y, d.x, 0.) * face;
        vec4 p = modelMatrix * vec4(a.x, a.y, position.z, 1.);
        vP = vec3(p.x, p.y * flip, p.z); vN = mat3(modelMatrix) * n; vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,X.fragmentShader=X.fragmentShader.replace(`void main() {
      vec3 N`,`uniform float face; void main() {
      if (gl_FrontFacing == (face * flip < 0.)) discard;
      vec3 N`);let Y=m(z,X,x);return Y.visible=!1,Y});{let F=W=>{let X=new gi;X.moveTo(0,-.02);for(let se=0;se<=24;se++)X.lineTo(se/24*p,w(se/24));X.lineTo(p+.035,-.1),X.lineTo(0,-.13);let Y=new fs(X,{depth:g,bevelEnabled:!1}).translate(0,0,-g/2);return W<0&&(Y.scale(-1,1,1),Y.index||Y.computeVertexNormals()),Y},z=u(`varying vec3 vP, vN;
      void main() { vec3 N = normalize(vN); float line = .86 + .14 * sin(vP.y * 330. + vP.x * 40.);
        gl_FragColor = vec4(vec3(.93, .91, .86) * line * (around(normalize(N + vec3(0., .5, .3)), 5.) * .7 + .2), 1.); }`,{},{side:xt});m(F(1),z,x),m(F(-1),z,x);let k=h([.035,.11,.085],{shine:.06,blur:4},{side:xt});for(let W of[1,-1])m(new pn(p+.09,.045,g+.11),k,x).position.set(W*(p+.09)*.5,-.115,0)}let I=0,N=null,E=()=>{S.material.uniforms.ink.value=v[I*2].value,O.material.uniforms.ink.value=v[I*2+1].value};function C(F){if(N||F===I||F<0||F*2>=e.length)return!1;let z=F>I,k=Math.min(F,I);return P[0].material.uniforms.ink.value=v[k*2+2].value,P[1].material.uniforms.ink.value=v[k*2+1].value,S.material.uniforms.ink.value=v[k*2].value,O.material.uniforms.ink.value=v[k*2+3].value,N={t:0,on:z,to:F},P.forEach(W=>{W.visible=!0}),y.value=z?0:1,!0}function L(F){if(!N)return;N.t=s?1:Math.min(1,N.t+F/1.25);let z=N.t,k=z*z*(3-2*z);y.value=N.on?k:1-k,z===1&&(I=N.to,N=null,P.forEach(W=>{W.visible=!1}),E())}return{group:x,turn:C,update:L,load:()=>Promise.all(e.map((F,z)=>l(F).then(k=>{v[z].value=k===o?b:k,N||E()}))),get opened(){return I}}}function Mp(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:l,blank:o,aniso:c,paint:u,solid:h,river:d,camera:f,add:m}=i,x=new Tt,p=e.map(()=>r(o));d.add(x);let g=u(`
    uniform sampler2D now1, then1; uniform float turnTo; varying vec3 vP, vN; varying vec2 vUv;
    void main() {
      vec3 V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)), N = normalize(vN);
      vec3 a = texture(now1, vUv).rgb, b = texture(then1, vUv).rgb;
      float s = smoothstep(turnTo * 1.3 - .3, turnTo * 1.3, 1. - vUv.y);
      vec3 c = mix(b, a, s);
      float f = .02 + .5 * pow(1. - abs(dot(V, N)), 5.);
      gl_FragColor = vec4(haze(c * 1.02 + around(reflect(V, N), 1.) * f * .5, vP), 1.);
    }`,{now1:r(o),then1:r(o),turnTo:r(0)});{let v=(I,N,E)=>{let C=new gi,L=-I/2,V=-N/2;return C.moveTo(L+E,V),C.lineTo(L+I-E,V),C.quadraticCurveTo(L+I,V,L+I,V+E),C.lineTo(L+I,V+N-E),C.quadraticCurveTo(L+I,V+N,L+I-E,V+N),C.lineTo(L+E,V+N),C.quadraticCurveTo(L,V+N,L,V+N-E),C.lineTo(L,V+E),C.quadraticCurveTo(L,V,L+E,V),C};m(new fs(v(1.5,3.17,.2),{depth:.09,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:12}).translate(0,0,-.1),h([.05,.055,.07],{shine:.35,blur:1,sheen:0}),x);let S=new ua(v(1.42,3.075,.155),12),O=S.attributes.position,P=S.attributes.uv;for(let I=0;I<O.count;I++)P.setXY(I,O.getX(I)/1.42+.5,O.getY(I)/3.075+.5);m(S.translate(0,0,.026),g,x)}let y=0,w=-1,M=0;function R(v){M+=v,w<0&&M>3.2&&p.length>1&&(w=0,M=0,g.uniforms.then1.value=p[(y+1)%p.length].value),w>=0&&(w+=v/.9,w>=1&&(y=(y+1)%p.length,w=-1)),g.uniforms.now1.value=p[y].value,g.uniforms.turnTo.value=w<0?0:Lt(0,1,w)}return{group:x,update:R,load:()=>Promise.all(e.map((v,S)=>l(v).then(O=>{p[S].value=O})))}}function Sp(i){let{gl:e,small:t,calm:n,u:s,G:r,picture:a,blank:l,aniso:o,paint:c,solid:u,river:h,camera:d,add:f}=i;{let m=t?120:260,x=new ft,p=new Float32Array(m*3);for(let w=0;w<m*3;w++)p[w]=Math.random();x.setAttribute("position",new nt(p,3));let g=c("varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(1. - d, 0.), 2.) * vA; gl_FragColor = vec4((sunCol * .5 + around(vec3(0., .1, -1.), 5.)) * a, 1.); }",{dpr:s(1)},{transparent:!0,depthWrite:!1,blending:ei});g.vertexShader=`precision highp float; uniform float time, flip, dpr; uniform vec3 eye; varying float vA;
      void main() {
        vec3 box = vec3(26., 9., 34.), c = vec3(eye.x, 4.5, eye.z - 15.);
        vec3 p = position * box + vec3(sin(time * .11 + position.y * 40.), time * .05 * (.4 + position.x), time * .08);
        p = c + mod(p - c, box) - box * .5; p.y = abs(p.y);
        vec4 v = viewMatrix * vec4(p, 1.);
        vA = .5 * smoothstep(1., 5., -v.z) * (.5 + .5 * sin(time * .9 + position.x * 60.));
        gl_Position = projectionMatrix * v; gl_PointSize = dpr * (18. + 26. * position.z) / max(-v.z, 1.);
      }`;let y=new pi(x,g);y.frustumCulled=!1,y.renderOrder=8,y.userData.dry=!0,h.add(y)}return null}var Gi=33,nc=.0128,sc=.0246,Ku=.024,ic=.0085,Vi=[.036,.15],Ju=.017-sc/2,bp=8,wp=Gi-2;function Ap(i){let{small:e,calm:t,u:n,paint:s,solid:r,add:a,river:l}=i,o=new Tt,c={now:0,to:0,glow:0};l.add(o);let u=[Vi,[.0076,.1403],[-.03,.1355],[-.08,.125],[-.139,.094],[-.158,.022],[-.131,-.052],[-.082,-.108],[-.012,-.121],[.052,-.096],[.112,-.103],[.166,-.062],[.171,.008],[.145,.06],[.112,.092],[.078,.104],[.0528,.1237],Vi],h=Gi*sc+Ku+2*ic+2*Ju,d;for(let z=1,k=0;k<4;k++)d=new nr(u.map(([W,X])=>new U(Vi[0]+(W-Vi[0])*z,nc,Vi[1]+(X-Vi[1])*z)),!1,"centripetal"),d.arcLengthDivisions=600,z*=h/d.getLength();let f=d.getLength(),m=Array.from({length:Gi+1},()=>new ct),x=s(`
    varying vec3 vP, vN, vL; varying float vId; uniform float lit; uniform vec3 under;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      float c = clamp(-dot(N, V), 0., 1.), f = .055 + .945 * pow(1. - c, 5.);
      // Each bead was cut from another piece: clouds and veins inside, honey at the edge.
      vec3 q = vL * .5 + vId * 7.31;
      float cloud = texture(wave, q.xy * .55 + q.z * .21).z * .6 + texture(wave, q.zy * 1.5 + q.x * .4).z * .4;
      vec3 honey = mix(vec3(.215, .036, .006), vec3(.56, .165, .022), smoothstep(.34, .72, cloud + .12 * fract(vId * .618)));
      float touch = smoothstep(.62, .99, abs(vL.x)), low = smoothstep(.35, -.95, N.y);
      vec3 sky = around(normalize(N + vec3(0., .55, 0.)), 5.), floorLight = under * around(vec3(0., 1., 0.), 5.);
      float s = dot(N, sunDir), direct = smoothstep(-.25, 1., s) * (1. - .75 * touch);
      vec3 l = mix(sky, floorLight * .55, low) * (1. - .62 * touch) + sunCol * direct * .95;
      vec3 body = honey * l * .92;
      // Light that went in on the far side and comes out here.
      float out1 = pow(clamp(.5 - .5 * s, 0., 1.), 1.6) * (1. - .55 * low) + .35 * pow(1. - c, 2.);
      body += vec3(1., .27, .022) * (sunCol * .40 + sky * .16) * out1 * (.55 + .7 * cloud) * (1. - .5 * touch);
      body += vec3(1., .34, .05) * lit * .20 * (1. - touch);
      vec3 T = reflect(V, N);
      float seen = mix(1., .30, smoothstep(.1, -.35, T.y)) * (1. - .6 * touch);
      vec3 shineOf = mix(around(T, 1.2), floorLight * .6, smoothstep(.05, -.25, T.y));
      vec3 c3 = mix(body, shineOf * 1.1, f * seen) + sunCol * (pow(max(dot(T, sunDir), 0.), 340.) * 3.2 + pow(max(dot(T, sunDir), 0.), 26.) * .10) * (1. - touch);
      gl_FragColor = vec4(haze(c3, vP), 1.);
    }`,{lit:n(0),under:n(new U(.75,.68,.58))});x.vertexShader=ki.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL; varying float vId;").replace("modelMatrix * vec4(position, 1.)","modelMatrix * instanceMatrix * vec4(position, 1.)").replace("mat3(modelMatrix) * normal","mat3(modelMatrix) * mat3(instanceMatrix) * normal").replace("vUv = uv;","vUv = uv; vL = position; vId = float(gl_InstanceID);");let p=new ps(1,e?26:40,e?18:28).rotateZ(Math.PI/2),g=p.attributes.position;for(let z=0;z<g.count;z++){let k=g.getX(z),W=Math.hypot(g.getY(z),g.getZ(z));W<.2&&g.setX(z,Math.sign(k)*(.98-(.2-W)*1.4))}p.computeVertexNormals();let y=new Ui(p,x,Gi);y.frustumCulled=!1,o.add(y);let w=r([.8,.77,.7],{shine:.55,blur:2,sheen:.8}),M=new Ui(new bn([[0,-.5],[.72,-.5],[.86,-.22],[.86,.22],[.72,.5],[0,.5]].map(([z,k])=>new le(z,k)),24).rotateZ(Math.PI/2),w.clone(),2);Object.assign(M.material.uniforms,i.G),M.material.vertexShader=x.vertexShader,M.frustumCulled=!1,o.add(M);let R=r([.3,.13,.05],{shine:.03,blur:5});a(new ha(d,320,.0016,8,!1),R,o);let b=new U(Vi[0],nc*.98,Vi[1]),v=new U(.33,0,.944).normalize(),S=z=>b.clone().addScaledVector(v,z);{let z=[[0,0],[.0052,6e-4],[.0072,.004],[.0064,.0085],[.0088,.0125],[.0104,.019],[.0098,.027],[.0072,.034],[.0046,.0385],[0,.0395]].map(([Xe,Be])=>new le(Xe,Be)),k=new gt(new bn(z,30),x.clone());Object.assign(k.material.uniforms,i.G,{lit:x.uniforms.lit,under:x.uniforms.under}),k.material.vertexShader=ki.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL; varying float vId;").replace("vUv = uv;","vUv = uv; vL = vec3(0., position.y * 40., position.x * 60.); vId = 5.;"),k.quaternion.setFromUnitVectors(new U(0,1,0),v),k.position.copy(S(0)),k.frustumCulled=!1,o.add(k);let W=a(new bn([[0,0],[.0052,0],[.0062,.0025],[.005,.005],[.0064,.0085],[.007,.013],[0,.0128]].map(([Xe,Be])=>new le(Xe,Be)),22),w,o);W.quaternion.copy(k.quaternion),W.position.copy(S(.0388)),W.position.y-=.002;let X=a(new bn([[0,-.003],[.0044,-.003],[.0062,-.0012],[.0062,.0012],[.0046,.0032],[0,.0032]].map(([Xe,Be])=>new le(Xe,Be)),22),w,o);X.quaternion.copy(k.quaternion),X.position.copy(S(2e-4));let Y=e?90:170,se=[],q=[],oe=[],re=new U(v.z,0,-v.x),we=S(.051);for(let Xe=0;Xe<Y;Xe++){let Be=(Xe+.5)/Y,We=(Be-.5)*2,je=Xe*.618%1,ae=(Xe*.381+.17)%1,xe=Math.sqrt(1-We*We*.86)*je,Me=.074+.007*ae-.012*We*We,Ne=We*(.0135+.004*ae),$=(ae-.5)*.006+.004,ve;for(let Se=0;Se<=9;Se++){let Ae=Se/9,Fe=we.clone().addScaledVector(v,Ae*Me).addScaledVector(re,We*.0046+(Ne-We*.0046)*Ae**.8+$*Ae*Ae+Math.sin(Ae*7+Xe)*5e-4);Fe.y=yt(nc*.9+(je-.5)*.008,9e-4+xe*.0062*(1-.35*Ae),Math.min(1,Ae*2.3));let Ve=62e-5,B=new U(0,1,0).addScaledVector(re,We*.55+(ae-.5)*.9).normalize();se.push(Fe.x-re.x*Ve,Fe.y,Fe.z-re.z*Ve,Fe.x,Fe.y+Ve*1.3,Fe.z,Fe.x+re.x*Ve,Fe.y,Fe.z+re.z*Ve);for(let Je of[-.8,0,.8]){let rt=B.clone().addScaledVector(re,Je).normalize();q.push(rt.x,rt.y,rt.z)}let et=se.length/3-3;Se&&oe.push(ve,et,ve+1,ve+1,et,et+1,ve+1,et+1,ve+2,ve+2,et+1,et+2),ve=et}}let ge=new ft;ge.setAttribute("position",new nt(new Float32Array(se),3)),ge.setAttribute("normal",new nt(new Float32Array(q),3)),ge.setAttribute("uv",new nt(new Float32Array(se.length/3*2),2)),ge.setIndex(oe);let Le=s(`
      varying vec3 vP, vN;
      void main() {
        vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)); if (dot(N, V) > 0.) N = -N;
        float s = max(dot(N, sunDir), 0.), gleam = pow(max(dot(normalize(sunDir - V), N), 0.), 14.);
        vec3 l = around(normalize(N + vec3(0., .5, 0.)), 5.) + sunCol * s * .9;
        gl_FragColor = vec4(haze(vec3(.46, .16, .045) * l + (sunCol * .5 + around(reflect(V, N), 4.) * .3) * vec3(1., .62, .28) * gleam * .55, vP), 1.);
      }`);a(ge,Le,o)}m[Gi].set(S(.02).x,S(.02).z,.0105,.0105);let O=a(new jt(.62,.62).rotateX(-Math.PI/2),s(`
    uniform vec4 spots[${Gi+1}]; uniform vec3 lamp; varying vec3 vL;
    void main() {
      vec2 p = vL.xz; float dark = 1., sun = 0., near = 0.;
      vec3 toSun = normalize(lamp);
      for (int i = 0; i < ${Gi+1}; i++) {
        vec2 d = spots[i].xy - p; float h = spots[i].w, r = spots[i].z, dd = dot(d, d);
        dark *= 1. - .92 * r * r * h / pow(dd + h * h, 1.5) * .98;
        vec3 o = vec3(d.x, h, d.y); float along = dot(o, toSun), off = sqrt(max(dot(o, o) - along * along, 0.)), soft = .0012 + along * .06;
        sun = max(sun, smoothstep(r + soft, r - soft * 1.6, off) * step(0., along));
        near = max(near, smoothstep(r * .75, 0., off) * step(0., along));
      }
      // The tassel lies flat on it.
      vec2 a = p - vec2(${S(.055).x.toFixed(4)}, ${S(.055).z.toFixed(4)}), w = vec2(${v.x.toFixed(4)}, ${v.z.toFixed(4)}); float t = dot(a, w), s = abs(dot(a, vec2(w.y, -w.x)));
      dark *= 1. - .55 * smoothstep(.019, .007, s) * smoothstep(-.008, .004, t) * smoothstep(.088, .070, t);
      float strong = clamp(max(sunCol.r, sunCol.g) * smoothstep(.02, .2, toSun.y), 0., 1.) * .72;
      vec3 c = vec3(dark) * mix(vec3(1.), mix(vec3(.30, .24, .22), vec3(1.25, .74, .30), near * .85), sun * strong);
      gl_FragColor = vec4(c, 1.);
    }`,{spots:n(m),lamp:n(new U(0,1,0))},{transparent:!0,depthWrite:!1,blending:ur,blendSrc:dr,blendDst:hr,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o);O.material.vertexShader=ki.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL;").replace("vUv = uv;","vUv = uv; vL = position;"),O.position.y=4e-4,O.renderOrder=1;let P=new It,I=new U(1,0,0),N=new U,E=new U,C=new U;function L(z,k,W,X,Y,se){let q=Math.min(1,Math.max(0,W/f));d.getPointAt(q,E),d.getTangentAt(q,N),P.position.set(E.x,X,E.z),P.quaternion.setFromUnitVectors(I,N),P.rotateX(se),P.scale.set(X*Y,X,X),P.updateMatrix(),z.setMatrixAt(k,P.matrix)}function V(){let z=(c.now+bp-1)%wp+1,k=Math.floor(z+1e-4),W=Math.max(0,z-k),X=c.now+bp-1>wp-.001&&k===1,Y=se=>se<k?1:se===k?X?1:W:X?1-W:0;for(let se=0;se<Gi;se++){let q=Y(se),oe=Ju+sc*(se+.5)+(se>10?ic:0)+(se>21?ic:0)+(1-q)*Ku,re=nc*(.972+.05*(se*.618%1));L(y,se,oe,re,.955,se*2.4+q*2.6),m[se].set(P.position.x,P.position.z,re,re)}[10,21].forEach((se,q)=>L(M,q,Ju+sc*(se+1)+ic*(q+.5)+(1-Y(se))*Ku,.0092,.52,0)),y.instanceMatrix.needsUpdate=M.instanceMatrix.needsUpdate=!0}V();let F=-1;return{group:o,under:x.uniforms.under,count(){c.to+=1,c.glow=1},update(z){c.now=t?c.to:yt(c.now,c.to,1-Math.exp(-z*8)),Math.abs(c.to-c.now)<.002&&(c.now=c.to),c.glow*=Math.exp(-z*3.2),x.uniforms.lit.value=c.glow,F!==c.now&&(F=c.now,V()),C.copy(i.G.sunDir.value).applyQuaternion(o.getWorldQuaternion(P.quaternion).invert()),O.material.uniforms.lamp.value.copy(C)}}}function Tp(i,{make:e,hours:t,Name:n,village:s,small:r,calm:a,logo:l,names:o,pages:c,screens:u,scales:h,onload:d}){let f=r?"-m":"",m=xp(i,{small:r,calm:a,scales:h,linear:s,hours:t,lights:s?[v=>`/village/wall-${v}${f}.webp`,v=>`/village/ground-${v}${f}.webp`]:[v=>`/river/light-${v}.webp`]});if(!m)return null;s&&(m.lit[0].of="wall-",m.lit[1].of="ground-");let x={word:_p(m,l),book:yp(m,c),beads:Ap(m),phone:s?null:Mp(m,u),name:n(m,o)};Sp(m);let p=e(m,x),g=new le,y=!1,w=0,M=[m.askHour(0),m.picture("/river/wave.webp",{srgb:!1,repeat:!0}).then(v=>{m.G.wave.value=v}),...p.first],R=0;M.forEach(v=>v.then(()=>d?.(++R/M.length)));let b={frame(v,S,O){if(!m.target||y)return;m.G.time.value=S;let P=p.place(v,S,O,g);m.G.eye.value.copy(m.camera.position),p.draw(),m.finish(v,O,P)},resize:m.resize,write:v=>p.write?.(v),turn:x.book.turn,get opened(){return x.book.opened},aim:(v,S)=>g.set(v/m.W*2-1,1-S/m.H*2),touch:(v,S,O)=>p.touch?.(v,S,O)??!1,call:v=>p.call?.(v),step(v){p.heard=v},count:x.beads.count,over:p.over,speak:p.speak,seen:p.seen,settled:p.settled,lampAt:p.lampAt,light:p.light,everyLamp:p.everyLamp,choose:x.name.choose,nameAt:x.name.fit,letters:x.name.letters,lighten(){let v=m.lighten();return v&&p.thin?.(.8**++w),v},ask:m.askHour,stop(){y=!0},go(){y=!1},ready:Promise.all(M),rest:()=>Promise.all([x.book.load(),x.phone?.load(),p.load?.()])};return i.addEventListener("webglcontextlost",v=>{v.preventDefault(),b.onlost?.()}),m.resize(),b}function Ep(i,{bin:e,meta:t,land:n}){let{small:s,calm:r,u:a,G:l,paint:o,add:c,river:u}=i,h=(P,I,N,E=!0)=>{let[C,L]=t.plants.parts[P];return new nt(new N(e,C,L),I,E)},d=a(1),f=a(new le),m=`
    uniform float wind; vec2 gust(vec2 p) { float t = time * .16; return (texture(wave, p * .011 - vec2(t * .22, t * .09)).xy - .5) * 2.; }`,x=[];function p({many:P,wide:I,deep:N,ahead:E,joints:C,width:L,tall:V,thin:F}){let z=new jn,k=[],W=[];for(let q=0;q<C;q++){let oe=q/C;if(k.push(-1,oe,0,1,oe,0),q){let re=q*2;W.push(re-2,re-1,re,re-1,re+1,re)}}k.push(0,1,0),W.push(C*2-2,C*2-1,C*2),z.setAttribute("position",new nt(new Float32Array(k),3)),z.setIndex(W);let X=new Float32Array(P*4);for(let q=0;q<X.length;q++)X[q]=Math.random();z.setAttribute("seed",new Wt(X,4)),z.instanceCount=P;let Y=o(`
      varying vec3 vP, vN, vLight; varying vec3 vC; varying float vT, vShut;
      void main() {
        vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N;
        float through = pow(max(dot(V, sunDir), 0.), 5.) * vT;
        float open = clamp(dot(vLight, vec3(.33)) / max(dot(sunCol, vec3(.33)) * .5, .02), 0., 1.);
        vec3 l = vLight * mix(.34, 1.16, vT) * (.86 + .28 * abs(dot(N, sunDir)));
        vec3 c = vC * l + vC * vec3(1.25, 1.15, .5) * sunCol * through * open * 1.5;
        c += (sunCol * open * .10 + around(reflect(V, N), 4.) * .06) * pow(max(1. - abs(dot(N, V)), 0.), 3.) * vT;
        gl_FragColor = vec4(haze(c, vP), 1.);
      }`,{...n.uniforms,wind:d,span:a(new le(I,N)),ahead:a(E),size:a(new ct(L,V,F,0))},{side:xt});Y.vertexShader=`
      precision highp float; ${n.glsl}
      uniform float time; uniform sampler2D wave; uniform vec3 eye; uniform vec2 span; uniform float ahead; uniform vec4 size; attribute vec4 seed; ${m}
      varying vec3 vP, vN, vLight, vC; varying float vT, vShut;
      void main() {
        vec2 o = vec2(eye.x, eye.z - ahead), p = o + (fract(seed.xy + fract(-o / span)) - .5) * span;
        vec4 ground = mapAt(p); float dense = ground.g, wild = wildness(p.y);
        vec2 e = abs(p - o) / (span * .5); float edge = max(e.x, e.y), far = distance(p, eye.xz);
        float s = step(seed.z, dense * mix(.75, 1., wild)) * smoothstep(1., .8 - .2 * seed.w, edge) * smoothstep(size.z, size.z + .8, far + seed.w * .8);
        float patchy = texture(wave, p * .043).z, tuft = texture(wave, p * .31 + .3).z;
        float h = size.y * (.55 + .75 * seed.w) * mix(.50, 1.15, wild) * mix(.55, 1.25, tuft) * smoothstep(0., .55, dense) * s;
        float a = seed.w * 40. + seed.x * 17.; vec2 dir = vec2(cos(a), sin(a)), across = vec2(-dir.y, dir.x);
        vec3 V = vec3(p.x, 0., p.y) - vec3(eye.x, 0., eye.z); vec2 facing = normalize(vec2(-V.z, V.x)); across = normalize(mix(across, facing * sign(dot(across, facing) + .001), .62));
        float t = position.y, bow = (.25 + .5 * seed.z) * t * t;
        vec2 g = gust(p); float shiver = sin(time * 2.7 + seed.x * 30. + p.x * .7) * .06 * wind;
        vec2 lean = dir * bow * .8 + (g * 1.1 + vec2(.10, .05)) * wind * t * t + shiver * t * t * dir;
        float w = max(size.x * (.7 + .6 * seed.w), far * .00075) * (1. - t * t * .86);
        vec3 q = vec3(p.x, groundAt(p) - .015, p.y);
        q.xz += lean * h + across * position.x * w * step(.001, h); q.y += t * h * (1. - .28 * dot(lean, lean));
        vP = q; vT = t; vN = normalize(vec3(across.y, .35, -across.x) + vec3(dir.x, 0., dir.y) * .4);
        vLight = lightAt(p);
        float dry = smoothstep(.50, .78, patchy + .18 * seed.w - .10);
        vec3 root = vec3(.070, .125, .024), tip = mix(vec3(.33, .45, .085), vec3(.60, .50, .19), dry * .75);
        vC = mix(root, tip, t) * (.80 + .45 * seed.x);
        gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);
      }`;let se=new gt(z,Y);return se.frustumCulled=!1,u.add(se),x.push([z,P]),se}let g=s?.42:1;p({many:Math.round(46e3*g),wide:9.5,deep:9.5,ahead:3.9,joints:3,width:.0052,tall:.42,thin:.35}),p({many:Math.round(6e4*g),wide:34,deep:34,ahead:15.5,joints:2,width:.011,tall:.44,thin:3.6}),p({many:Math.round(46e3*g),wide:96,deep:84,ahead:39,joints:1,width:.034,tall:.46,thin:13});{let P=new jn,I=[],N=[],E=7,C=s?500:1300,L=(k,W,X,Y)=>{I.push(k,W,X),N.push(Y)};L(-.004,0,0,0),L(.004,0,0,0),L(0,1,0,.2);for(let k=0;k<E;k++){let W=k/E*6.2832,X=W+.42,Y=W-.42;L(0,1,0,1),L(Math.cos(Y)*.75,1,Math.sin(Y)*.75,2),L(Math.cos(W)*1.05,1,Math.sin(W)*1.05,2.4),L(0,1,0,1),L(Math.cos(W)*1.05,1,Math.sin(W)*1.05,2.4),L(Math.cos(X)*.75,1,Math.sin(X)*.75,2)}P.setAttribute("position",new nt(new Float32Array(I),3)),P.setAttribute("kind",new nt(new Float32Array(N),1));let V=new Float32Array(C*4);for(let k=0;k<V.length;k++)V[k]=Math.random();P.setAttribute("seed",new Wt(V,4)),P.instanceCount=C;let F=o(`varying vec3 vP, vC, vLight; varying float vK;
      void main() {
        vec3 V = normalize(vP - eye); float through = pow(max(dot(V, sunDir), 0.), 4.);
        gl_FragColor = vec4(haze(vC * (vLight * 1.1 + sunCol * through * .8), vP), 1.);
      }`,{...n.uniforms,wind:d},{side:xt});F.vertexShader=`
      precision highp float; ${n.glsl}
      uniform float time; uniform sampler2D wave; uniform vec3 eye; attribute vec4 seed; attribute float kind; ${m}
      varying vec3 vP, vC, vLight; varying float vK;
      void main() {
        vec2 span = vec2(30., 30.), o = vec2(eye.x, eye.z - 13.), p = o + (fract(seed.xy + fract(-o / span)) - .5) * span;
        float dense = mapAt(p).g, bed = smoothstep(.50, .66, texture(wave, p * .037 + .21).z), wild = wildness(p.y);
        float s = step(.92, dense) * step(seed.z, bed * mix(.35, 1., wild)) * smoothstep(1., .85, max(abs(p.x - o.x), abs(p.y - o.y)) / 15.);
        float h = mix(.20, .46, wild) * (.7 + .5 * seed.w) * s, t = position.y; vec2 g = gust(p);
        float r = (.013 + .008 * seed.x) * s; vec2 lean = (g + vec2(.1, .05)) * .8 * wind * t * h;
        vec3 q = vec3(p.x + lean.x, groundAt(p) + t * h, p.y + lean.y);
        q += kind < .5 ? vec3(position.x * s, 0., 0.) : vec3(position.x, 0., position.z) * r + vec3(0., 1., 0.) * r * .45 * (position.x * (seed.w - .5) + position.z * .8 + step(1.5, kind) * .5);
        float pick = fract(seed.x * 7. + floor(texture(wave, p * .02).z * 6.) * .37);
        vec3 petal = pick < .55 ? vec3(.93, .92, .86) : pick < .8 ? vec3(.80, .10, .05) : vec3(.93, .68, .10);
        vC = kind < .5 ? vec3(.12, .2, .05) : kind < 1.5 ? (pick < .55 ? vec3(.85, .58, .06) : petal * .4) : petal; vK = kind; vP = q; vLight = lightAt(p);
        gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);
      }`;let z=new gt(P,F);z.frustumCulled=!1,u.add(z)}let y=(P,I,N)=>{let E=new jn;E.index=P.index;for(let[L,V]of Object.entries(P.attributes))E.setAttribute(L,V);E.setAttribute("at",new Wt(new Float32Array(I.flatMap(L=>L[0])),4)),E.setAttribute("to",new Wt(new Float32Array(I.flatMap(L=>L[1])),4)),E.instanceCount=I.length;let C=new gt(E,N);return C.frustumCulled=!1,u.add(C),C},w=`
    precision highp float; uniform float time, wind, scale; uniform sampler2D wave; attribute vec4 at, to; varying vec3 vP, vN; varying vec2 vA;
    vec3 spin(vec3 v) { return vec3(v.x * to.x + v.z * to.y, v.y, -v.x * to.y + v.z * to.x); }`,M=(P,I)=>`
    varying vec3 vP, vN; varying vec2 vA;
    void main() {
      vec3 V = normalize(vP - eye), N = normalize(vN); if (!gl_FrontFacing) N = -N;
      float s = dot(N, sunDir), deep = vA.y;
      vec3 base = mix(${P}, ${I}, vA.x);
      vec3 l = around(normalize(N * .6 + vec3(0., .5, 0.)), 5.) * mix(.30, 1.05, deep) + sunCol * (max(s, 0.) * .95 + max(-s, 0.) * .30) * mix(.18, 1., deep * deep);
      vec3 c = base * l + base * vec3(1.6, 1.35, .45) * sunCol * pow(max(dot(V, sunDir), 0.), 4.) * deep * deep * .9;
      c += (sunCol * pow(max(dot(reflect(V, N), sunDir), 0.), 18.) * .20 + around(reflect(V, N), 4.) * .035) * deep;
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`,R=(P,I,N,E)=>{let C=new ft;return C.setAttribute("position",h(P,4,Int16Array)),C.setAttribute("normal",h(I,4,Int8Array)),C.setAttribute("aux",h(N,4,Uint8Array)),[C,E]},b=t.palms.map(([P,I,N,E,C,L,V,F])=>{let z=Math.cos(C),k=Math.sin(C),W=V*E,X=F*E;return{z:N,x:P,crown:[[P+W*z+X*k,I+E,N-W*k+X*z,L],[z,k,P*.7+N,0]],trunk:[[P,I,N,E],[z,k,V,F]]}}),v=(P,I)=>{let N=o(M("vec3(.075, .125, .030)","vec3(.17, .205, .055)"),{wind:d,scale:a(I)},{side:xt});return N.vertexShader=`${w} attribute vec4 aux;
      void main() {
        vec3 p = position.xyz * scale; vA = aux.xy; float r = length(p.xz), t = time * (1.1 + .2 * sin(to.z));
        p.y += (sin(t + p.x * .9 + to.z) * .05 + sin(t * 2.3 + p.z * 1.7) * .02) * r * wind; p.xz += vec2(sin(t * .7 + to.z), cos(t * .6 + to.z)) * .018 * r * wind;
        vN = spin(normal.xyz); vP = spin(p) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`,N};{let[P,I]=R("pp","pn","pa",4),[N,E]=R("qp","qn","qa",4),C=Y=>Math.abs(Y.x)>28;y(P,b.filter(Y=>!C(Y)).map(Y=>Y.crown),v(P,I)),y(N,b.filter(C).map(Y=>Y.crown),v(N,E));let L=s?30:46,V=s?10:14,F=[],z=[],k=[];for(let Y=0;Y<=L;Y++)for(let se=0;se<=V;se++){let q=se/V*Math.PI*2;if(F.push(Math.cos(q),Y/L,Math.sin(q)),z.push(se/V,Y),Y&&se){let oe=Y*(V+1)+se,re=oe-V-1;k.push(re-1,oe-1,re,re,oe-1,oe)}}let W=new ft;W.setAttribute("position",new nt(new Float32Array(F),3)),W.setAttribute("uv",new nt(new Float32Array(z),2)),W.setIndex(k);let X=o(`
      varying vec3 vP, vN; varying vec2 vA;
      void main() {
        vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N;
        float grain = texture(wave, vec2(vA.x * 2., vA.y * .11)).z, step1 = fract(vA.y), husk = smoothstep(0., .25, step1) * smoothstep(1., .75, step1);
        N = normalize(N + vec3(0., (step1 - .5) * .7, 0.));
        vec3 c = mix(vec3(.17, .115, .07), vec3(.40, .30, .20), grain * .9 * husk + .12);
        vec3 l = around(normalize(N + vec3(0., .35, 0.)), 5.) * (.55 + .45 * husk) + sunCol * max(dot(N, sunDir), 0.) * .9;
        gl_FragColor = vec4(haze(c * l, vP), 1.);
      }`,{wind:d,scale:a(1)},{side:xt});X.vertexShader=`${w}
      void main() {
        float t = position.y, r = (.17 - .055 * t + .13 * exp(-t * 16.)) * (1. + .16 * fract(uv.y * .5)) * (1. + .55 * exp(-pow((t - 1.) / .045, 2.)));
        r *= 1. + .10 * sin(uv.x * 44. + uv.y * 2.1); vec3 p = vec3(position.x * r + to.z * t * t * at.w, t * at.w, position.z * r + to.w * t * t * at.w);
        vN = spin(vec3(position.x, 0., position.z)); vA = uv; vP = spin(p) + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`,y(W,b.map(Y=>Y.trunk),X)}{let P=t.trees.map(([V,F,z,k,W])=>[[V,F,z,k],[Math.cos(W),Math.sin(W),V+z,0]]),[I,N]=R("lp","ln","la",8);s&&I.setDrawRange(0,Math.floor(I.attributes.position.count*.6/6)*6);let E=o(M("vec3(.085, .125, .032)","vec3(.165, .205, .055)"),{wind:d,scale:a(N)},{side:xt});E.vertexShader=`${w} attribute vec4 aux;
      void main() { vec3 p = position.xyz * scale; vA = aux.xy; float t = time * 1.4 + aux.x * 30.; p += vec3(sin(t), sin(t * 1.3) * .6, cos(t * .9)) * .022 * wind + vec3(sin(time * .8 + p.y + to.z), 0., cos(time * .7 + p.x)) * .03 * wind;
        vN = spin(normal.xyz); vP = spin(p) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,y(I,P,E);let C=new ft;C.setAttribute("position",h("tp",4,Int16Array)),C.setAttribute("normal",h("tn",4,Int8Array)),C.setIndex(h("ti",1,Uint16Array,!1));let L=o(`varying vec3 vP, vN; varying vec2 vA;
      void main() { vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float n = texture(wave, vec2((vP.x + vP.z) * 1.4, vP.y * .35)).z;
        vec3 l = around(normalize(N + vec3(0., .3, 0.)), 5.) * .62 + sunCol * max(dot(N, sunDir), 0.) * .42; gl_FragColor = vec4(haze(mix(vec3(.10, .075, .055), vec3(.30, .235, .17), n) * l, vP), 1.); }`,{wind:d,scale:a(N)},{side:xt});L.vertexShader=`${w} void main() { vA = vec2(0.); vN = spin(normal.xyz); vP = spin(position.xyz * scale) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,y(C,P,L)}let S=a(0),O=a(0);{let P=new jn,I=s?16:28;P.setAttribute("position",new nt(new Float32Array([0,0,-.5,0,0,.4,1,0,.1,0,0,.4,0,0,-.5,-1,0,.1]),3));let N=new Float32Array(I*4);for(let W=0;W<N.length;W++)N[W]=Math.random();P.setAttribute("seed",new Wt(N,4)),P.instanceCount=I;let E=o("varying vec3 vP; void main() { gl_FragColor = vec4(haze(vec3(.03, .03, .04) + around(vec3(0., -.3, -1.), 5.) * .12, vP), 1.); }",{flight:S},{side:xt});E.vertexShader=`precision highp float; uniform float time, flight; uniform vec3 eye; attribute vec4 seed; varying vec3 vP;
      void main() {
        float a = time * .055 + seed.x * 1.6, r = 46. + 34. * seed.y; vec3 c = eye + vec3(sin(a) * r * 1.1 - 6., 15. + 11. * seed.z + sin(time * .4 + seed.w * 9.) * 1.6, -74. + cos(a) * r * .55);
        vec2 d = normalize(vec2(cos(a) * 1.1, -sin(a) * .55)); float beat = sin(time * (8. + 3. * seed.w) + seed.x * 40.) * smoothstep(-.6, .5, sin(time * .8 + seed.y * 20.));
        vec3 p = vec3(position.x, abs(position.x) * beat * .75, position.z) * (.50 + .2 * seed.w) * flight; vP = c + vec3(p.x * d.y + p.z * d.x, p.y, -p.x * d.x + p.z * d.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`;let C=new gt(P,E);C.frustumCulled=!1,u.add(C);let L=new ft,V=s?60:130,F=new Float32Array(V*3);for(let W=0;W<F.length;W++)F[W]=Math.random();L.setAttribute("position",new nt(F,3));let z=o("varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .82, .30) * (pow(max(1. - d, 0.), 3.) * .7 + pow(max(1. - d * 3.4, 0.), 2.) * 1.6) * vA, 1.); }",{sparks:O,dpr:a(1)},{transparent:!0,depthWrite:!1,blending:ei});z.vertexShader=`precision highp float; ${n.glsl} uniform float time, sparks, dpr; uniform vec3 eye; varying float vA;
      void main() { vec2 span = vec2(26., 30.), o = vec2(eye.x, eye.z - 15.), p = o + (fract(position.xy + fract(-o / span)) - .5) * span; p += vec2(sin(time * .31 + position.z * 50.), cos(time * .27 + position.x * 50.)) * .9;
        vec3 q = vec3(p.x, groundAt(p) + .35 + 1.1 * position.z + sin(time * .5 + position.x * 30.) * .25, p.y); vec4 v = viewMatrix * vec4(q, 1.); vA = sparks * pow(max(sin(time * (.7 + position.z) + position.y * 60.), 0.), 3.);
        gl_Position = projectionMatrix * v; gl_PointSize = dpr * 95. / max(-v.z, 1.5); }`;let k=new pi(L,z);k.frustumCulled=!1,k.renderOrder=8,u.add(k),i.sized.push(()=>{z.uniforms.dpr.value=i.gl.getPixelRatio()})}return{flight:S,sparks:O,wind:P=>{d.value=r?0:P},thin(P){for(let[I,N]of x)I.instanceCount=Math.round(N*P)},walked:f}}var By=new Float64Array(1),ub=new Int32Array(By.buffer);function ju(i,e){if(e===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===gr||e===Ia){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===gr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Rp(i){let e=new Map,t=new Map,n=i.clone();return Cp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Cp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Cp(i.children[n],e.children[n],t)}var rc=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ac(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ac(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new _h(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Si.extractUrlBase(e);a=Si.resolveURL(c,this.path)}else a=Si.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},o=new sr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===Dp){try{a[ut.KHR_BINARY_GLTF]=new yh(e)}catch(h){s&&s(h);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Eh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ut.KHR_MATERIALS_UNLIT:a[h]=new ih;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[h]=new Mh(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[h]=new Sh;break;case ut.KHR_MESH_QUANTIZATION:a[h]=new bh;break;default:d.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function zy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nh=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ke(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],qt);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new va(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ga(u),c.distance=h;break;case"spot":c=new ma(u),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),si(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},ih=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Zn}extendParams(e,t,n){let s=[];e.color=new Ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}},sh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},rh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}},ah=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},oh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},lh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ch=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ut)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(r[0],r[1],r[2],qt),Promise.all(s)}},dh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(r[0],r[1],r[2],qt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ut)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?sn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},vh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},xh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},ac=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},_h=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Tn.TRIANGLES&&c.mode!==Tn.TRIANGLE_STRIP&&c.mode!==Tn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(u=>(o[c]=u,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let x=new st,p=new U,g=new Ft,y=new U(1,1,1),w=new Ui(m.geometry,m.material,d);for(let R=0;R<d;R++)o.TRANSLATION&&p.fromBufferAttribute(o.TRANSLATION,R),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,R),o.SCALE&&y.fromBufferAttribute(o.SCALE,R),w.setMatrixAt(R,x.compose(p,g,y));let M=null;for(let R in o)if(R==="_COLOR_0"){let b=o[R];w.instanceColor=new Wt(b.array,b.itemSize,b.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(M===null){let v=w.geometry;M=new ft,M.name=v.name;for(let S in v.attributes)M.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)M.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)M.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),w.geometry=M}let b=o[R];M.setAttribute(R,new Wt(b.array,b.itemSize,b.normalized))}It.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),f.push(w)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Dp="glTF",Fa=12,Pp={JSON:1313821514,BIN:5130562},yh=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Fa,r=new DataView(e,Fa),a=0;for(;a<s;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Pp.JSON){let c=new Uint8Array(e,Fa+a,l);this.content=n.decode(c)}else if(o===Pp.BIN){let c=Fa+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let u in a){let h=Ah[u]||u.toLowerCase();l[h]=a[u]}for(let u in e.attributes){let h=Ah[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Mr[d.componentType];c[h]=f.name,o[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],p=o[m];p!==void 0&&(x.normalized=p)}h(f)},l,c,qt,d)})})}},Sh=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bh=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},oc=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,x=m-c,p=-2*f+3*d,g=f-d,y=1-p,w=g-d+h;for(let M=0;M!==l;M++){let R=a[x+M+l],b=a[x+M+o]*u,v=a[m+M+l],S=a[m+M]*u;r[M]=y*R+w*b+p*v+g*S}return r}},ky=new Ft,wh=class extends oc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ky.fromArray(r).normalize().toArray(r),r}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ip={9728:bt,9729:Ct,9984:fr,9985:ol,9986:wa,9987:cn},Lp={33071:yn,33648:Vs,10497:Dn},Qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Vy={CUBICSPLINE:void 0,LINEAR:as,STEP:rs},eh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ms({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),i.DefaultMaterial}function Ms(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Hy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],l=[],o=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;o.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Wy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xy(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+th(t.attributes):e=i.indices+":"+th(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+th(i.targets[n]);return e}function th(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Th(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Yy=new st,Eh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new vs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ms(r,l,s),si(l,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,u]of a.children.entries())r(u,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Si.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Qu[s.type],l=Mr[s.componentType],o=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new nt(c,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=Qu[s.type],c=Mr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*o,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(f&&f!==h){let g=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,w=t.cache.get(y);w||(x=new c(l,g*f,s.count*f/u),w=new Ks(x,f/u),t.cache.add(y,w)),p=new Js(w,o,d%f/u,m)}else l===null?x=new c(s.count*o):x=new c(l,d,s.count*o),p=new nt(x,o,m);if(s.sparse!==void 0){let g=Qu.SCALAR,y=Mr[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,R=new y(a[1],w,s.sparse.count*g),b=new c(a[2],M,s.sparse.count*o);l!==null&&(p=new nt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let v=0,S=R.length;v<S;v++){let O=R[v];if(p.setX(O,b[v*o]),o>=2&&p.setY(O,b[v*o+1]),o>=3&&p.setZ(O,b[v*o+2]),o>=4&&p.setW(O,b[v*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Ip[d.magFilter]||Ct,u.minFilter=Ip[d.minFilter]||cn,u.wrapS=Lp[d.wrapS]||Dn,u.wrapT=Lp[d.wrapT]||Dn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==bt&&u.minFilter!==Ct,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return o=l.createObjectURL(f),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(d){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){let g=new kt(p);g.needsUpdate=!0,f(g)}),t.load(Si.resolveURL(d,r.path),x,void 0,m)})})}let h=u.then(function(d){return c===!0&&l.revokeObjectURL(o),si(d,a),d.userData.mimeType=a.mimeType||qy(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new er,on.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Qs,on.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(s||r||a){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return ms}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,l={},o=r.extensions||{},c=[];if(o[ut.KHR_MATERIALS_UNLIT]){let h=s[ut.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(l,r,t))}else{let h=r.pbrMetallicRoughness||{};if(l.color=new Ke(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],qt),l.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Ut)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=xt);let u=r.alphaMode||eh.OPAQUE;if(u===eh.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===eh.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Zn&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;l.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Zn&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Zn){let h=r.emissiveFactor;l.emissive=new Ke().setRGB(h[0],h[1],h[2],qt)}return r.emissiveTexture!==void 0&&a!==Zn&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){let h=new a(l);return r.name&&(h.name=r.name),si(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ms(s,h,r),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return Np(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],u=Xy(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Np(new ft,c,t),c.mode===Tn.TRIANGLE_STRIP?d=d.then(f=>ju(f,Ia)):c.mode===Tn.TRIANGLE_FAN&&(d=d.then(f=>ju(f,gr))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let u=a[o].material===void 0?Gy(this.cache):this.getDependency("material",a[o].material);l.push(u)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],p=a[f],g,y=c[f];if(p.mode===Tn.TRIANGLES||p.mode===Tn.TRIANGLE_STRIP||p.mode===Tn.TRIANGLE_FAN||p.mode===void 0){let w=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&M?new $r(x,y):new gt(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Tn.LINES)g=new Jr(x,y);else if(p.mode===Tn.LINE_STRIP)g=new cs(x,y);else if(p.mode===Tn.LINE_LOOP)g=new jr(x,y);else if(p.mode===Tn.POINTS)g=new pi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Wy(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),si(g,r),p.extensions&&Ms(s,g,p),t.assignFinalMaterial(g),h.push(g)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ms(s,h[0],r),h[0];let d=new Tt;r.extensions&&Ms(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Yl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,l=[],o=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){l.push(h);let d=new st;r!==null&&d.fromArray(r.array,c*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Kr(l,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],l=[],o=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],x=f.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),l.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",y)),c.push(m),u.push(x))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],p=h[4],g=[];for(let w=0,M=d.length;w<M;w++){let R=d[w],b=f[w],v=m[w],S=x[w],O=p[w];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let P=n._createAnimationTracks(R,b,v,S,O);if(P)for(let I=0;I<P.length;I++)g.push(P[I])}let y=new gs(r,void 0,g);return si(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=s.weights.length;o<c;o++)l.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,u=l.length;c<u;c++)a.push(n.getDependency("node",l[c]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Yy)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new U().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",l=[],o=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(r.isBone===!0?u=new js:c.length>1?u=new Tt:c.length===1?u=c[0]:u=new It,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),si(u,r),r.extensions&&Ms(n,u,r),r.matrix!==void 0){let h=new st;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Tt;n.name&&(r.name=s.createUniqueName(n.name)),si(r,n),n.extensions&&Ms(t,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(s.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let u=0,h=o.length;u<h;u++){let d=o[u];d.parent!==null?r.add(Rp(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof on||d instanceof kt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],l=e.name?e.name:e.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Hi[r.path]===Hi.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let u;switch(Hi[r.path]){case Hi.weights:u=xi;break;case Hi.rotation:u=_i;break;case Hi.translation:case Hi.scale:u=Oi;break;default:n.itemSize===1?u=xi:u=Oi;break}let h=s.interpolation!==void 0?Vy[s.interpolation]:as,d=this._getArrayFromAccessor(n);for(let f=0,m=o.length;f<m;f++){let x=new u(o[f]+"."+Hi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Th(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof _i?wh:oc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Zy(i,e,t){let n=e.attributes,s=new fn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(s.set(new U(o[0],o[1],o[2]),new U(c[0],c[1],c[2])),l.normalized){let u=Th(Mr[l.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new U,o=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Th(Mr[d.componentType]);o.multiplyScalar(x)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let a=new an;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Np(i,e,t){let n=e.attributes,s=[];function r(a,l){return t.getDependency("accessor",a).then(function(o){i.setAttribute(l,o)})}for(let a in n){let l=Ah[a]||a.toLowerCase();l in i.attributes||s.push(r(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(a)}return lt.workingColorSpace!==qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),si(i,e),Zy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Hy(i,e.targets,t):i})}var Up=["ahmad","khalid","omar"];function Fp(i,{unzip:e}){let{calm:t,u:n,G:s,picture:r,blank:a,paint:l,river:o}=i,c=new Tt,u=n(new U),h=n(1),d=[];o.add(c);let f=null,m=new U,x=-1,p=0,g=(I,N,E)=>{let C=l(`
      uniform sampler2D color, bumps; uniform vec3 lamp; uniform float flame; varying vec3 vP, vN; varying vec2 vUv;
      void main() {
        vec3 V = normalize(vP - eye), N = normalize(vN);
        vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 tx = dFdx(vUv), ty = dFdy(vUv); vec3 a = cross(dy, N), b = cross(N, dx), T = a * tx.x + b * ty.x, B = a * tx.y + b * ty.y;
        float k = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); vec3 n = texture(bumps, vUv).xyz * 2. - 1.; N = normalize(T * k * n.x + B * k * n.y + N * max(n.z, .2));
        vec3 c = texture(color, vUv).rgb; c = ${E==="head"?"c * vec3(1.12, 1.04, 1.0)":"c * .92"};
        vec3 to = lamp - vP; float d = length(to); to /= d; float wrap = ${E==="head"?".38":".18"}, near = clamp((dot(N, to) + wrap) / (1. + wrap), 0., 1.);
        vec3 l = around(normalize(N + vec3(0., .45, 0.)), 5.) * 1.25 + around(vec3(0., .25, 1.), 5.) * .35 + sunCol * clamp((dot(N, sunDir) + wrap * .6) / (1. + wrap * .6), 0., 1.) * .9;
        vec3 warm = vec3(1., .50, .19) * flame * near * 1.55 / (.45 + d * d);
        ${E==="head"?"warm *= mix(vec3(1.), vec3(1.15, .92, .85), smoothstep(.35, .0, near));":""}
        float rim = pow(1. - clamp(-dot(N, V), 0., 1.), 3.6), gloss = ${E==="head"?".35":".10"};
        vec3 s = around(reflect(V, N), 3.5) * rim * (.25 + gloss) + sunCol * rim * max(dot(V, sunDir), 0.) * .55 + vec3(1., .5, .2) * flame * pow(max(dot(reflect(V, N), to), 0.), 24.) * gloss / (.5 + d * d);
        gl_FragColor = vec4(haze(c * (l + warm) + s, vP), 1.);
      }`,{color:n(a),bumps:n(a),lamp:u,flame:h});return C.vertexShader=`
      #include <common>
      #include <morphtarget_pars_vertex>
      #include <skinning_pars_vertex>
      varying vec3 vP, vN; varying vec2 vUv;
      void main() {
        vUv = uv; vec3 objectNormal = normal, transformed = position;
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <morphtarget_vertex>
        #include <skinning_vertex>
        vec4 p = modelMatrix * vec4(transformed, 1.); vP = p.xyz; vN = normalize(mat3(modelMatrix) * objectNormal); gl_Position = projectionMatrix * viewMatrix * p;
      }`,I.then(L=>{C.uniforms.color.value=L}),N.then(L=>{C.uniforms.bumps.value=L}),C},y=()=>f??=Promise.all(Up.map(async(I,N)=>{let E=await e(`/friends/${I}.bin`),C=await new rc().parseAsync(E,""),L=C.scene,V=[],F=[];L.traverse(X=>{X.isMesh&&F.push(X)});for(let[X,Y]of F.entries()){let se=["body","head","keffiyeh"][X],q=r(`/friends/${I}-${se}-c.webp`),oe=r(`/friends/${I}-${se}-n.webp`,{srgb:!1});V.push(q,oe);for(let re of[q,oe])re.then(we=>{we.flipY=!1,we.needsUpdate=!0});Y.material=g(q,oe,se),Y.frustumCulled=!1}let z=new _a(L);z.clipAction(C.animations[0]).play(),z.setTime(N*2.7);let k=X=>L.getObjectByName(X.replace(/ /g,"_"));await Promise.all(V),L.updateMatrixWorld(!0);let W=k("Bip01 L Thigh").getWorldPosition(new U).add(k("Bip01 R Thigh").getWorldPosition(new U)).multiplyScalar(.5);return{who:I,body:L,meshes:F,mixer:z,head:k("Bip01 Head"),neck:k("Bip01 Neck"),look:new Ft,mouth:{},next:1+N*1.3,shut:0,seed:N*4.1,rest:null,hip:W}})).then(I=>{for(let N of I)c.add(N.body),d.push(N);M()}),w=null;function M(){!w||!d.length||d.forEach((I,N)=>{let[E,C,L,V]=w[N],F=Math.cos(V),z=Math.sin(V);I.body.position.set(E-I.hip.x*F-I.hip.z*z,C,L+I.hip.x*z-I.hip.z*F),I.body.rotation.y=V})}let R=new U,b=new U,v=new Ft,S=new Ft,O=new Fn(0,0,0,"YXZ"),P=(I,N,E)=>{let C=I.morphTargetDictionary?.[N];C!==void 0&&(I.morphTargetInfluences[C]=E)};return{group:c,load:y,WHO:Up,place(I,N){w=I,u.value.copy(N),M()},get ready(){return d.length>0},speak(I,N){x=I,p=N},over(I){let N=d[I];return N?(N.head.getWorldPosition(R),R.y+=.3,i.toScreen(R)):null},update(I,N,E){d.length&&(m.copy(E),h.value=t?1:1+.07*Math.sin(I*7.3)+.05*Math.sin(I*13.1),d.forEach((C,L)=>{C.rest??=[C.neck.quaternion.clone(),C.head.quaternion.clone()],C.neck.quaternion.copy(C.rest[0]),C.head.quaternion.copy(C.rest[1]),C.mixer.update(t?0:N),C.rest[0].copy(C.neck.quaternion),C.rest[1].copy(C.head.quaternion),C.body.updateMatrixWorld(!0);let V=x>=0&&x!==L?d[x]:null;V?V.head.getWorldPosition(b):(b.copy(m),(x===L&&Math.sin(I*.7+C.seed)>.75||x<0&&Math.sin(I*.23+C.seed)>.55)&&d[(L+1)%3].head.getWorldPosition(b)),C.head.getWorldPosition(R),b.sub(R);let F=xn(Math.atan2(b.x,b.z)-C.body.rotation.y,-.85,.85),z=xn(Math.atan2(b.y,Math.hypot(b.x,b.z)),-.35,.35),k=x===L?Math.sin(I*5.1)*.035*p+Math.sin(I*2.3)*.03:V?Math.max(0,Math.sin(I*1.9+C.seed))**6*.09:0;v.setFromEuler(O.set(-z+k,F,x===L?Math.sin(I*1.3)*.04:0)),C.look.slerp(v,t?1:1-Math.exp(-N*3.2));for(let[re,we]of[[C.neck,.4],[C.head,.6]]){S.identity().slerp(C.look,we),C.body.getWorldQuaternion(v);let ge=re.parent.getWorldQuaternion(new Ft),Le=ge.clone().invert().multiply(v);re.quaternion.premultiply(Le.clone().multiply(S).multiply(Le.clone().invert())),re.updateMatrixWorld(!0)}C.next-=N,C.next<0&&(C.next=2.2+Math.random()*3.4,C.shut=.16),C.shut=Math.max(0,C.shut-N);let W=x===L?p:0,X=C.mouth,Y=1-Math.exp(-N*20),se=.5+.5*Math.sin(I*11+C.seed),q=.5+.5*Math.sin(I*7.3+1),oe={aa:W*.75*se,ee:W*.5*(1-se),oo:W*.6*q*(1-se*.5),jaw:W*.3,smile:x===L?.12:.22,blink:Math.sin(xn(C.shut/.16)*Math.PI),brow:x===L?.25*q:.05,pp:0};for(let[re,we]of Object.entries(oe)){X[re]=re==="blink"?we:yt(X[re]??0,we,Y);for(let ge of C.meshes)P(ge,re,X[re])}}))}}}var ri={village:{lo:[-49.365142822265625,-.3715786635875702,-374.66094970703125],hi:[49.9481201171875,16.26301383972168,-65.76168823242188],parts:{p:[0,726112,"uint16"],n:[1452224,726112,"int8"],l:[2178336,363056,"uint16"],k:[2904448,726112,"uint8"],o:[3630560,726112,"int16"],i:[5082784,718299,"uint32"]}},plants:{parts:{qp:[0,29952,"int16"],qn:[59904,29952,"int8"],qa:[89856,29952,"uint8"],pp:[119808,112608,"int16"],pn:[345024,112608,"int8"],pa:[457632,112608,"uint8"],lp:[570240,216e3,"int16"],ln:[1002240,216e3,"int8"],la:[1218240,216e3,"uint8"],tp:[1434240,25428,"int16"],tn:[1485096,25428,"int8"],ti:[1510524,29598,"uint16"]}},ground:{nx:200,nz:420,area:[-80,80,-420,40],parts:{y:[0,84621,"int16"],h:[169244,74221,"int16"]}},path:[0,.57,1.082,1.537,1.937,2.285,2.582,2.832,3.035,3.193,3.31,3.387,3.425,3.428,3.397,3.335,3.242,3.123,2.977,2.808,2.618,2.409,2.182,1.941,1.686,1.42,1.146,.864,.578,.289,0,-.288,-.572,-.851,-1.122,-1.383,-1.632,-1.868,-2.087,-2.288,-2.47,-2.628,-2.763,-2.871,-2.951,-3,-3.017,-3.003,-2.958,-2.885,-2.783,-2.655,-2.501,-2.324,-2.123,-1.9,-1.657,-1.394,-1.113,-.814,-.5,-.171,.169,.518,.873,1.231,1.588,1.943,2.291,2.63,2.957,3.269,3.563,3.837,4.086,4.308,4.5,4.66,4.787,4.881,4.942,4.97,4.964,4.926,4.855,4.75,4.613,4.442,4.237,4,3.73,3.43,3.103,2.753,2.384,1.998,1.6,1.192,.778,.362,-.054,-.465,-.869,-1.262,-1.64,-2,-2.339,-2.654,-2.943,-3.203,-3.432,-3.626,-3.784,-3.903,-3.98,-4.014,-4,-3.938,-3.832,-3.685,-3.502,-3.288,-3.047,-2.783,-2.501,-2.206,-1.901,-1.591,-1.281,-.975,-.677,-.393,-.126,.12,.342,.541,.72,.877,1.016,1.136,1.239,1.326,1.398,1.455,1.5,1.532,1.552,1.558,1.549,1.525,1.485,1.427,1.352,1.258,1.144,1.01,.854,.676,.475,.25,0,-.274,-.57,-.88,-1.202,-1.528,-1.856,-2.179,-2.492,-2.791,-3.071,-3.326,-3.551,-3.742,-3.893,-4,-4.058,-4.07,-4.039,-3.968,-3.86,-3.718,-3.546,-3.346,-3.123,-2.879,-2.617,-2.341,-2.054,-1.759,-1.459,-1.157,-.858,-.563,-.276,0,.262,.509,.743,.964,1.171,1.366,1.548,1.719,1.877,2.025,2.161,2.287,2.402,2.508,2.604,2.691,2.769,2.839,2.9,2.954,3,3.039,3.071,3.097,3.117,3.132,3.141,3.144,3.144,3.139,3.13,3.117,3.102,3.083,3.062,3.039,3.014,2.987,2.959,2.931,2.902,2.873,2.845,2.817,2.79,2.764,2.74,2.718,2.699,2.682,2.668,2.658,2.652,2.65,2.652,2.659,2.671,2.689,2.713,2.743,2.78,2.824,2.875,2.933,3],palms:[[-11.47,4.755,-20,8,5.888,1.035,.002,.081],[-16.655,2.345,-42,9.5,.056,.916,-.043,-.036],[6.676,1.603,-46,7.5,2.611,1.112,-.075,-.047],[16.186,.546,-58,10,1.487,1.067,.08,.002],[-23.482,.446,-66,9,2.545,.966,.055,.055],[-26.043,.201,-80,11,4.42,.977,.007,-.028],[10.063,.09,-84,8,2.335,1.091,.023,.071],[-1.75,-.012,-110,7,3.11,1.096,-.031,.088],[23.237,.002,-116,10.5,3.242,.94,.067,-.038],[-20.27,-.017,-120,9,2.786,1.118,.082,-.053],[9.192,.009,-134,8,3.548,1.141,-.067,-0],[-21.067,.125,-145,10,.007,.985,-.045,.08],[14.29,-.017,-163,9,4.83,1.072,.066,.064],[-22.763,-.047,-177,10,3.523,1.066,.06,-.025],[13.794,.044,-190,8.5,5.504,1.071,.035,.057],[-16.766,.167,-207,9.5,3.437,1.041,.012,-.012],[-6.602,.051,-224,8,4.185,.981,.062,-.061],[9.955,.103,-226,7,4.204,1.054,-.018,.039],[-9.475,.093,-238,9.5,4.936,1.02,-.014,.077],[14.258,.109,-246,9,.17,1.034,-.04,-.007],[-15.146,.512,-252,8,5.386,1.06,.051,.019],[19.475,.364,-256,10.5,4.041,.998,-.024,-.054],[-20.515,.263,-240,11,2.239,1.08,.035,.025],[25.532,.015,-230,9,.488,1.117,-.031,-.017],[-28.202,.098,-268,9,5.503,1.141,-.061,-.09],[25.508,1.674,-276,9,.852,.929,-.002,-.048],[-29.036,-.097,-104,10,5.614,1,.036,-.034],[37.787,-.077,-96,9,1.698,.996,.063,.069],[35.946,.082,-140,10,4.142,.94,-.081,.001],[-38,-.075,-150,9.5,3.059,1.065,-.048,-.013],[30.498,-.063,-180,9,4.526,.903,.073,-.078],[-35.206,.138,-190,10,5.092,1.009,-.061,.013],[-9.856,9.378,-386,6.5,2.737,1.041,-.01,.012],[20.102,8.768,-396,7.5,1.759,1.122,-.089,.067],[-22.986,7.668,-404,8,1.332,1.036,-.029,-.007]],trees:[[-6.6,.024,-118.5,1.25,1.055],[9.669,.49,-64,.95,3.869],[-10.613,.825,-56,.85,5.664],[-12.133,.112,-161,.8,5.543],[7.741,.079,-210,.85,.846],[-15.274,.637,-262,1,3.924],[10.144,1.319,-272,1.1,5.605],[-14.632,5.677,-12,1,1.258],[12.372,3.954,-22,1.15,2.605],[-10,6.78,-330,.9,4.479],[20.241,4.193,-318,1.2,4.635],[-35.86,2.589,-300,1.2,2.833],[31.549,.206,-236,1,4.011],[-26.468,.13,-230,1,4.201]],lamps:[[-6.84,2.121,-93.6,1,1],[-4.7,13.251,-99.1,2.2,0],[9.851,2.248,-73.45,1,1],[13.516,2.157,-91.258,1,1],[13.388,2.04,-108.712,1,1],[-10.533,2.073,-125.223,1,1],[11.87,2.115,-126.958,1,1],[-11.508,2.183,-139.998,1,1],[6.595,2.16,-142.85,1,1],[-9.06,2.143,-153.95,1,1],[3.995,2.154,-153.46,1,1],[2.296,2.17,-167.45,1,1],[-14.012,2.122,-167.557,1,1],[2.996,2.161,-184.412,1,1],[-10.107,2.162,-184.95,1,1],[-6.237,2.232,-199.35,1,1],[5.127,2.237,-198.45,1,1],[9.526,2.177,-216.573,1,1],[-8.904,2.276,-217.533,1,1],[12.32,2.178,-234.221,1,1],[4.966,3.95,-101.5,1.5,2],[-.533,3.304,-201,1.5,2]],finials:[[-12,10.651,-92,.5],[-4.7,16.251,-99.1,.42]],stops:[0,-60,-118,-172,-228,-290,-372],rock:[2.15,10.609786058653025,-373.15],well:[7.5030694597191765,.11661888326091527,-124],seat:[-6.6,.07363755186137645,-118.5]};var[Oa,Op,Ba,Bp]=ri.ground.area,Rh=1.66,Ti=ri.stops,za=Ti.length,Wi=-231.7,lc=-294.6,Ch=ri.path,ai=i=>{let e=xn((60-i)/2,0,Ch.length-1.001),t=Math.floor(e);return yt(Ch[t],Ch[t+1],e-t)},Ph=[{name:"fajr",veil:[.2,.19,.3],bright:1.5,sun:[6,5],light:[.07,.044,.044],fog:.006,disc:null,mist:1,dusk:.62},{name:"dhuhr",veil:[.8,.86,.92],bright:1.8,sun:[132,50],light:[.99,.94,.85],fog:.0016,disc:null,mist:0,dusk:0},{name:"asr",veil:[.86,.74,.56],bright:1.42,sun:[98,24],light:[1.4,1.06,.64],fog:.0024,disc:null,mist:0,dusk:0},{name:"maghrib",veil:[.62,.36,.27],sun:[3,5.5],light:[.89,.41,.2],fog:.0036,disc:[0,5.4,2.4,[1,.6,.27]],mist:.25,dusk:.8},{name:"isha",veil:[.04,.05,.095],sun:[-140,38],light:[.052,.069,.095],fog:.0026,disc:null,mist:.35,dusk:1},{name:"shuruq",veil:[.9,.68,.5],sun:[-14,9],light:[1.02,.73,.47],fog:.0042,disc:[-3,5.2,2.6,[1,.8,.52]],mist:1,dusk:.16}];function zp(i,{word:e,book:t,beads:n,name:s}){let{gl:r,small:a,calm:l,u:o,G:c,picture:u,blank:h,paint:d,solid:f,scene:m,river:x,camera:p,add:g,dome:y,lit:w}=i,[M,R]=w,b=o(0),v=null,S=null,O,P=o(h),I=o(h),N=[Op-Oa,Bp-Ba],E={uniforms:{high:P,map:I,floorA:R.A,floorB:R.B,floorPA:R.powerA,floorPB:R.powerB},glsl:`
      uniform sampler2D high, map, floorA, floorB; uniform float floorPA, floorPB, blend;
      vec2 onMap(vec2 p) { return (p - vec2(${Oa.toFixed(1)}, ${Ba.toFixed(1)})) / vec2(${N[0].toFixed(1)}, ${N[1].toFixed(1)}); }
      vec4 mapAt(vec2 p) { vec2 q = onMap(p); return textureLod(map, vec2(q.x, 1. - q.y), 0.); }
      float groundAt(vec2 p) {
        vec2 q = clamp(p - vec2(${Oa.toFixed(1)}, ${Ba.toFixed(1)}), vec2(0.), vec2(${(N[0]-.01).toFixed(2)}, ${(N[1]-.01).toFixed(2)})), f = fract(q); ivec2 i = ivec2(q);
        return mix(mix(texelFetch(high, i, 0).r, texelFetch(high, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(high, i + ivec2(0, 1), 0).r, texelFetch(high, i + ivec2(1, 1), 0).r, f.x), f.y);
      }
      vec3 lightAt(vec2 p) { vec2 q = clamp(onMap(p), .004, .996); vec3 a = textureLod(floorA, q, 0.).rgb, b = textureLod(floorB, q, 0.).rgb; return mix(a * a * floorPA, b * b * floorPB, blend); }
      float wildness(float z) { return max(smoothstep(-62., -34., z), smoothstep(-240., -268., z)); }`},C=(ie,ye)=>{if(!v)return 0;let de=N[0]+1,be=xn(ie-Oa,0,N[0]-.01),T=xn(ye-Ba,0,N[1]-.01),_=Math.floor(be),H=Math.floor(T),K=be-_,j=T-H,ce=(ue,ee)=>v[ee*de+ue]/200;return yt(yt(ce(_,H),ce(_+1,H),K),yt(ce(_,H+1),ce(_+1,H+1),K),j)},L=Object.fromEntries(["clay","clay-n","stone","stone-n","wood","dirt","dirt-n","lawn"].map(ie=>[ie,o(h)])),V=Object.entries(L).map(([ie,ye])=>u(`/village/${ie}.webp`,{srgb:!ie.endsWith("-n"),repeat:!0}).then(de=>{ye.value=de})),F=`
    vec3 tri(sampler2D t, vec3 p, vec3 w) { return texture(t, p.zy).rgb * w.x + texture(t, p.xz).rgb * w.y + texture(t, p.xy).rgb * w.z; }
    vec3 bump(sampler2D t, vec3 p, vec3 w) { vec2 a = texture(t, p.zy).xy * 2. - 1., b = texture(t, p.xz).xy * 2. - 1., c = texture(t, p.xy).xy * 2. - 1.; return vec3(0., a.y, a.x) * w.x + vec3(b.x, 0., -b.y) * w.y + vec3(c.x, c.y, 0.) * w.z; }`,z=d(`
    uniform sampler2D lightA, lightB, clay, clayN, stone, stoneN, wood; uniform float powerA, powerB, dusk; ${F}
    varying vec3 vP, vN, vO; varying vec2 vL; varying vec4 vK;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - eye);
      vec3 a = texture(lightA, vL).rgb, b = texture(lightB, vL).rgb, light = mix(a * a * powerA, b * b * powerB, blend);
      float kind = floor(vK.x * 255. / 36. + .5), tint = vK.y, up = vK.z * 10.;
      vec3 w = pow(abs(N), vec3(5.)); w /= w.x + w.y + w.z;
      vec3 c = vec3(.5), dN = vec3(0.); float glossy = .02; vec3 own = vec3(0.);
      float broad = texture(wave, vP.xy * .043 + vP.zz * .031).z, fine = texture(wave, vP.zy * .19 + vP.xx * .13).z;
      if (kind < .5 || kind > 4.5 && kind < 5.5) { // clay, and lime wash on the mosque
        vec3 t = tri(clay, vP * .47 + tint * 3.7, w) * tri(clay, vP * .13 + tint, w) * 4.;
        c = kind > 4.5 ? vec3(.86, .81, .71) : tint > .995 ? vec3(.60, .32, .19) : mix(vec3(.70, .535, .375), vec3(.60, .425, .28), tint);
        c *= mix(vec3(1.), t, kind > 4.5 ? .45 : .85) * (.86 + .28 * broad);
        dN = bump(clayN, vP * .47 + tint * 3.7, w) * (kind > 4.5 ? .45 : .8);
        if (tint < .995) {
          c = mix(c, c * vec3(.70, .66, .62), smoothstep(.75, .0, up + (fine - .5) * .7) * .75); // damp from the ground
          float run = smoothstep(.52, .78, texture(wave, vec2((vP.x + vP.z) * .33, vP.y * .035)).z) * (1. - abs(N.y));
          c *= 1. - .20 * run; c = mix(c, c * vec3(1.06, .98, .86), broad);
        }
      } else if (kind < 1.5) {
        c = tri(stone, vP * .62, w) * vec3(2.15, 2.5, 3.1) * (.8 + .4 * broad); c = mix(vec3(dot(c, vec3(.33))), c, .75);
        dN = bump(stoneN, vP * .62, w) * 1.25; c = mix(c, c * vec3(.72, .78, .55), smoothstep(.5, .75, fine) * smoothstep(.2, .8, N.y + .4) * .5);
      } else if (kind < 2.5) { c = texture(wood, vO.xy * vec2(1.3, .5) + tint).rgb * 2.6; dN = N * 0.; }
      else if (kind < 3.5) { // a wooden lattice, and the room behind it
        vec2 q = vO.xy / .098, e = abs(fract(q) - .5), fw = fwidth(q); vec2 r = abs(fract(q + .5) - .5);
        float bar = max(smoothstep(.36 - fw.x, .36 + fw.x, e.x), smoothstep(.36 - fw.y, .36 + fw.y, e.y)), knot = smoothstep(.21 + fw.x, .21 - fw.x, length(r)); bar = mix(max(bar, knot), .55, clamp(max(fw.x, fw.y) * 1.6 - .5, 0., 1.));
        c = texture(wood, vO.xy * vec2(1.3, .5) + tint).rgb * 2.2 * bar;
        float deep = 1. - bar, warm = dusk * (.62 + .5 * fract(tint * 7.3)) * step(.22, fract(tint * 3.1) + .3);
        own = vec3(1.55, .72, .22) * deep * warm * (.75 + .5 * smoothstep(.5, .0, length(vO.xy - vec2(0., .45)))) + vec3(.9, .35, .09) * bar * warm * .10;
        c += vec3(.012, .012, .014) * deep;
      } else if (kind < 4.5) { c = vec3(.055, .05, .045); glossy = .3; }
      else { // a door of planks, its paint worn where hands have been
        float plank = vO.x / .165, seam = smoothstep(.06, .0, abs(fract(plank) - .5) - .44); vec3 t = texture(wood, vec2(vO.x * 1.3 + floor(plank) * .37, vO.y * .5)).rgb;
        vec3 paint1 = tint < .33 ? vec3(.09, .20, .19) : tint < .66 ? vec3(.10, .17, .26) : vec3(.22, .13, .075); float worn = smoothstep(.40, .66, fine * .6 + t.g * 4. * .4 + .1 * smoothstep(1.4, .9, abs(vO.y - 1.05) * 3.));
        c = mix(paint1 * (.5 + 5. * t.g), t * 2.8, worn * .75) * (.35 + .65 * seam); vec2 band = vec2(fract(plank) - .5, abs(vO.y - .45) < .3 ? vO.y - .35 : vO.y - 1.55);
        c = mix(c, vec3(.05), step(length(band * vec2(.165, 1.)), .012)); c *= .55 + .45 * smoothstep(.0, .1, vO.y);
      }
      vec3 from = normalize(sunDir + vec3(0., .5, 0.));
      float relief = clamp(1. + dot(dN, from) * 1.15 + dN.y * .15, .45, 1.6);
      c *= light * relief;
      if (glossy > .1) c += around(reflect(V, N), 3.) * .12;
      gl_FragColor = vec4(haze(c + own, vP), 1.);
    }`,{lightA:M.A,lightB:M.B,powerA:M.powerA,powerB:M.powerB,clay:L.clay,clayN:L["clay-n"],stone:L.stone,stoneN:L["stone-n"],wood:L.wood,dusk:b,lo:o(new U(...ri.village.lo)),hi:o(new U(...ri.village.hi))});z.vertexShader=`precision highp float; uniform vec3 lo, hi; attribute vec4 k, o; attribute vec2 l; varying vec3 vP, vN, vO; varying vec2 vL; varying vec4 vK;
    void main() { vP = mix(lo, hi, position); vN = normal; vO = o.xyz * 16.3835; vL = l; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;let k=d(`
    uniform sampler2D dirt, dirtN, lawn, stone; ${E.glsl.replace("uniform float floorPA, floorPB, blend;","uniform float floorPA, floorPB;")} varying vec3 vP, vN;
    void main() {
      vec3 V = vP - eye; float far = length(V); V /= far; vec2 p = vP.xz, q = onMap(p);
      vec2 e = min(q, 1. - q) * vec2(${N[0].toFixed(1)}, ${N[1].toFixed(1)}); float in1 = smoothstep(1., 9., min(e.x, e.y));
      vec3 m = in1 > 0. ? texture(map, vec2(q.x, 1. - q.y)).rgb : vec3(0., 1., 1.); m = mix(vec3(0., 1., 1.), m, in1);
      vec3 N = normalize(vN);
      float broad = texture(wave, p * .011).z, mid = texture(wave, p * .043).z, fine = texture(wave, p * .31 + .3).z;
      float near = smoothstep(26., 4., far);
      // The path: beaten earth, small stones, two faint tracks.
      vec3 soil = mix(texture(dirt, p * .23).rgb, texture(dirt, p.yx * .061 + .3).rgb, .45) * vec3(1.42, 1.28, 1.12) * (.78 + .4 * mid);
      vec2 dn = (texture(dirtN, p * .23).xy * 2. - 1.) * near;
      soil *= mix(1., .82, smoothstep(.45, .1, m.b));
      // Meadow: dark at the root near by, and far away the green of all its tips.
      float dry = smoothstep(.50, .78, mid + .02), wild = wildness(p.y);
      vec3 turf = texture(lawn, p * .36).rgb; turf = mix(vec3(dot(turf, vec3(.4, .5, .1))), turf, .5) * vec3(.42, .56, .24);
      vec3 blades = mix(vec3(.118, .185, .036), vec3(.265, .245, .088), dry * .8) * (.72 + .5 * fine) * (.82 + .36 * broad);
      vec3 grass = mix(turf, blades, smoothstep(5., 34., far) * .85 + .1);
      float cover = smoothstep(.15, .75, m.g + (fine - .5) * .5);
      vec3 c = mix(soil, grass, cover);
      vec3 inside = lightAt(p), open = around(normalize(N + vec3(0., .5, 0.)), 5.) * .92 + sunCol * max(dot(N, sunDir), 0.);
      vec3 l = mix(open, inside, in1);
      l *= clamp(1. + dot(vec3(dn.x, 0., -dn.y), normalize(sunDir)) * 1.1 * (1. - cover), .5, 1.5);
      l *= mix(1., mix(.62, 1.08, smoothstep(3., 30., far)), cover);
      c *= l; c += vec3(.30, .34, .10) * sunCol * pow(max(dot(V, sunDir), 0.), 6.) * cover * smoothstep(8., 40., far) * .35 * clamp(dot(l, vec3(.4)) / max(dot(sunCol, vec3(.33)), .05), 0., 1.);
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`,{...E.uniforms,dirt:L.dirt,dirtN:L["dirt-n"],lawn:L.lawn,stone:L.stone}),W=async ie=>new Response((await fetch(ie)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),X=new U,Y=[W("/village/village.bin").then(ie=>{let ye=new ft,de=(T,_)=>{let[H,K]=ri.village.parts[T];return new _(ie,H,K)};ye.setAttribute("position",new nt(de("p",Uint16Array),4,!0)),ye.setAttribute("normal",new nt(de("n",Int8Array),4,!0)),ye.setAttribute("l",new nt(de("l",Uint16Array),2,!0)),ye.setAttribute("k",new nt(de("k",Uint8Array),4,!0)),ye.setAttribute("o",new nt(de("o",Int16Array),4,!0)),ye.setIndex(new nt(de("i",Uint32Array),1));let be=new gt(ye,z);be.frustumCulled=!1,x.add(be)}),W("/village/ground.bin").then(ie=>{let{nx:ye,nz:de,parts:be}=ri.ground,T=new Int16Array(ie,be.y[0],be.y[1]);v=new Int16Array(ie,be.h[0],be.h[1]);let _=new $n(Float32Array.from(v,ce=>ce/200),N[0]+1,N[1]+1,mr,Yt);_.minFilter=_.magFilter=bt,_.needsUpdate=!0,P.value=_;let H=new Float32Array((ye+1)*(de+1)*3),K=new Uint32Array(ye*de*6);for(let ce=0,ue=0,ee=0;ce<=de;ce++){let Q=ce/de,pe=60-(500*Q+1150*Q**7);for(let Pe=0;Pe<=ye;Pe++,ue++){let D=Pe/ye*2-1,te=Math.sign(D)*(62*Math.abs(D)+760*Math.abs(D)**4.2);te+=ai(pe)*Math.exp(-((te/60)**2)),H.set([te,te>Oa&&te<Op&&pe>Ba&&pe<Bp?C(te,pe):T[ue]/50,pe],ue*3),Pe<ye&&ce<de&&(K.set([ue,ue+1,ue+ye+2,ue,ue+ye+2,ue+ye+1],ee),ee+=6)}}let j=new ft;j.setAttribute("position",new nt(H,3)),j.setIndex(new nt(K,1)),j.computeVertexNormals(),O=g(j,k),Be(),Je()}),u("/village/map.webp",{srgb:!1,mips:!1}).then(ie=>{I.value=ie}),W("/village/plants.bin").then(ie=>{S=Ep(i,{bin:ie,meta:ri,land:E})})],se=d(`uniform sampler2D wood; ${F} varying vec3 vP, vN, vL;
    void main() { vec3 N = normalize(vN), V = normalize(vP - eye); vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; vec3 c = tri(wood, vL * vec3(1.9, 1.9, 1.9), w) * vec3(2.3, 1.95, 1.6);
      vec3 l = around(normalize(N + vec3(0., .4, 0.)), 5.) * .95 + sunCol * max(dot(N, sunDir), 0.) * .9; float f = .03 + .4 * pow(1. - clamp(-dot(V, N), 0., 1.), 5.);
      gl_FragColor = vec4(haze(mix(c * l, around(reflect(V, N), 4.), f * .7), vP), 1.); }`,{wood:L.wood});se.vertexShader=ki.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL;").replace("vUv = uv;","vUv = uv; vL = position;");let q=d(`uniform sampler2D clay, clayN; ${F} varying vec3 vP, vN, vL;
    void main() { vec3 N = normalize(vN), V = normalize(vP - eye); vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; vec3 t = tri(clay, vL * 1.9, w) * 2.; float g = texture(wave, vL.xz * 1.3 + vL.y).z, s = texture(wave, vL.xz * 5.1 + .4).z;
      vec3 c = vec3(.68, .61, .50) * mix(vec3(1.), t, .9) * (.80 + .34 * g) * (.94 + .12 * s); vec3 dN = bump(clayN, vL * 1.9, w);
      vec3 l = around(normalize(N + vec3(0., .4, 0.)), 5.) + sunCol * max(dot(normalize(N + dN * .45), sunDir), 0.);
      gl_FragColor = vec4(haze(c * l, vP), 1.); }`,{clay:L.clay,clayN:L["clay-n"]});q.vertexShader=se.vertexShader;let oe=(ie,ye,de=0)=>{let be=ie.attributes.position;for(let T=0;T<be.count;T++){let _=be.getX(T),H=be.getY(T),K=be.getZ(T),j=Math.sin(_*41+de)*Math.cos(K*37+de)+Math.sin(H*53+_*23)*.6;be.setXYZ(T,_+j*ye,H+(Math.abs(H)<.6?0:j*ye*.5),K+j*ye)}return ie.computeVertexNormals(),ie},re=new Tt,we=new Tt,ge=new Tt,Le=(ie,ye,de)=>{let be=d("uniform float dark; varying vec3 vP; varying vec2 vUv; void main() { float d = length(vUv - .5) * 2.; gl_FragColor = vec4(vec3(1. - dark * pow(max(1. - d, 0.), 1.5)), 1.); }",{dark:o(de)},{transparent:!0,depthWrite:!1,blending:ur,blendSrc:dr,blendDst:hr,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),T=new gt(new jt(ie,ye).rotateX(-Math.PI/2),be);return T.renderOrder=1,T};x.add(re,we,ge);{let ie=[[0,0],[.19,0],[.195,.022],[.17,.04],[.09,.058],[.05,.085],[.036,.13],[.052,.17],[.036,.21],[.03,.4],[.044,.47],[.052,.5],[.044,.53],[.029,.6],[.028,.82],[.045,.87],[.06,.9],[0,.9]].map(([T,_])=>new le(T,_));g(new bn(ie,36),se,re);let ye=g(new pn(.47,.022,.36),se,re),de=g(new pn(.47,.034,.016),se,re);ye.rotation.x=de.rotation.x=.56,ye.position.set(0,.945,0),de.position.set(0,.945+.018-Math.sin(.56)*.178,Math.cos(.56)*.182);let be=Le(.9,.9,.75);be.position.y=.006,re.add(be),g(oe(new pn(.56,.055,.5,26,3,24),.0011),q,we);for(let T=0;T<3;T++){let _=g(oe(new pn(.56,.43,.44,22,16,18),.0045,T*3.1),q,ge);_.name=`seat${T}`;let H=Le(1.5,1.3,.8);ge.add(H)}x.add(t.group,n.group)}Promise.all(V).then(()=>{s.clay.value=L.clay.value,s.clayN.value=L["clay-n"].value});let Xe={};function Be(){let ye=ai(-119.35)-.55;re.position.set(ye,C(ye,-119.35),-119.35);let de=-173,be=ai(de)-2.9;we.position.set(be,C(be,de)+.985,de),we.rotation.y=.06;let T=ai(Wi)-1,_=(Q,pe)=>C(Q,pe),H=i.tall?.9:1,K=[[T+.02,Wi-.52,.02],[T-1.02*H,Wi+.06,.5],[T+.98*H,Wi-.02,-.46]];K.forEach(([Q,pe,Pe],D)=>{let te=ge.children[D*2],fe=ge.children[D*2+1],_e=.02;te.position.set(Q-Math.sin(Pe)*_e,_(Q,pe)+.2,pe-Math.cos(Pe)*_e),te.rotation.y=Pe+.06*(D-1),fe.position.set(Q+Math.sin(Pe)*.16,_(Q,pe)+.03,pe+Math.cos(Pe)*.16)});let j=new U(T-.02,_(T,Wi+.75)+.27,Wi+.75);je.place(K.map(([Q,pe,Pe])=>[Q,_(Q,pe)+.005,pe,Pe]),j.clone().add(X.set(0,.12,.05)));let ce=ai(lc)-.1,ue=new U(ce,_(ce,lc)-.05,lc),ee=new U(ce-(i.tall?.62:1.5),0,lc+1.5);ee.y=_(ee.x,ee.z)+.25,s.place(ue,i.tall?.84:.98,i.tall?1.95:1.86,ee),Object.assign(Xe,{book:re.position,beads:we.position,bench:new U(T,_(T,Wi),Wi),light:j,wall:ue,glow:ee}),Me()}let We=[],je=Fp(i,{unzip:W}),ae,xe;function Me(){We.push({at:Xe.light,size:1.35,want:1.25,lit:1.25,seed:0},{at:Xe.glow,size:1.3,want:1.1,lit:1.1,seed:2.7}),ri.lamps.forEach(([K,j,ce,ue,ee],Q)=>We.push({at:new U(K,j,ce),size:ee===2?1.7:ee===0?.01:1,want:.8+ue*.2,lit:.9,seed:Q*1.7,far:ee===0?2.6:1}));let ie=We.length;ae=new Wt(new Float32Array(ie*4),4),xe=new Wt(new Float32Array(ie*3),3);let ye=(K,j,ce=0)=>{let ue=new jn;ue.index=K.index;for(let[Q,pe]of Object.entries(K.attributes))ue.setAttribute(Q,pe);ue.setAttribute("place",ae),ue.setAttribute("live",xe),ue.instanceCount=ie;let ee=new gt(ue,j);ee.frustumCulled=!1,ee.renderOrder=ce,x.add(ee)},de="float live2(vec3 l, float t) { return l.x * (.90 + .07 * sin(t * 7.3 + l.y * 9.) + .05 * sin(t * 13.1 + l.y * 5.)); }",be="precision highp float; attribute vec4 place; attribute vec3 live; varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vP = position * place.w + place.xyz; vN = normal; vL = position; vUv = uv; vLive = live; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",T=d("varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vec3 N = normalize(vN), V = normalize(vP - eye); if (dot(N, V) > 0.) N = -N; vec3 l = around(normalize(N + vec3(0., .3, 0.)), 4.) + sunCol * max(dot(N, sunDir), 0.); gl_FragColor = vec4(haze(vec3(.20, .135, .075) * l + around(reflect(V, N), 2.5) * vec3(.9, .66, .4) * .25 + vec3(1., .45, .12) * vLive.x * .035 * smoothstep(.2, -.1, vL.y), vP), 1.); }",{},{side:xt});T.vertexShader=be,ye(new bn([[0,-.175],[.085,-.175],[.09,-.16],[.078,-.145],[.078,-.13],[.074,-.13],[.074,.075],[.095,.08],[.098,.09],[.07,.125],[.045,.15],[.022,.165],[.018,.185],[.026,.2],[.014,.215],[0,.218]].map(([K,j])=>new le(K,j)),6),(()=>{let K=T.clone();return Object.assign(K.uniforms,c),K.fragmentShader=T.fragmentShader.replace("void main() {","void main() { if (vL.y > -.128 && vL.y < .073) { float k = fract(vUv.x * 6.); if (k > .085 && k < .915 && abs(vL.y + .028) > .004) discard; }"),K})());let _=d(`${de} varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vec3 N = normalize(vN), V = normalize(vP - eye); if (dot(N, V) > 0.) N = -N; float on = live2(vLive, time), c = clamp(-dot(N, V), 0., 1.);
      float a = exp(-dot(vL.xy - vec2(0., -.05), vL.xy - vec2(0., -.05)) * 160.); vec3 col = mix(vec3(.75, .24, .05), vec3(2.0, 1.12, .42), a * c) * on * (.30 + .9 * c) + around(reflect(V, N), .8) * (.06 + .5 * pow(1. - c, 3.)); gl_FragColor = vec4(haze(col + around(V, 2.) * .22 * (1. - min(on, 1.)), vP), 1.); }`,{},{side:xt});_.vertexShader=be,ye(new bn([[.069,-.13],[.069,.075]].map(([K,j])=>new le(K,j)),6),_);let H=d(`${de} varying vec2 vUv; varying vec3 vLive; varying float vFar; void main() { float d = length(vUv - .5) * 2., a = pow(max(1. - d, 0.), 3.4) * .42 + pow(max(1. - d * 4., 0.), 2.) * .55; gl_FragColor = vec4(vec3(1., .49, .15) * a * live2(vLive, time) * exp(-vFar * fogDense * .5), 1.); }`,{},{transparent:!0,depthWrite:!1,blending:ei});H.vertexShader="precision highp float; attribute vec4 place; attribute vec3 live; varying vec2 vUv; varying vec3 vLive; varying float vFar; void main() { vec4 c = viewMatrix * vec4(place.xyz + vec3(0., -.03 * place.w, 0.), 1.); vFar = -c.z; c.xy += position.xy * max(1.7 * place.w, vFar * .022 * live.z); c.z += .1; vUv = uv; vLive = live; gl_Position = projectionMatrix * c; }",ye(new jt(1,1),H,6)}let Ne=o(1);{let ie=[];for(let ye=0;ye<(a?5:8);ye++)ie.push([ye*53%60-30,5.5,-72-ye*24,200,13,0]);for(let ye=0;ye<(a?7:11);ye++)ie.push([ye*71%90-45,6+ye*.7,-440-ye*ye*6-ye*26,420+ye*60,24+ye*2,1]);ie.forEach(([ye,de,be,T,_,H],K)=>{let j=g(new jt(T,_),d(`
        uniform float mist, seed; varying vec3 vP; varying vec2 vUv;
        void main() {
          vec3 v = vP - eye; float far = length(v); vec2 p = vP.xy * vec2(.0062, .019) + vec2(time * .005 + seed, seed * 1.7 - time * .0012);
          float n = texture(wave, p).z * .6 + texture(wave, p * 2.3 + .4).z * .4;
          float a = smoothstep(.34, .74, n) * smoothstep(0., .25, vUv.y) * pow(max(1. - vUv.y, 0.), 1.7) * smoothstep(0., .2, vUv.x) * smoothstep(1., .8, vUv.x) * mist * smoothstep(14., 50., far) * .62;
          if (a < .003) discard; gl_FragColor = vec4(mistColor(v / far) * 1.05, a);
        }`,{mist:Ne,seed:o(K*.37%1)},{transparent:!0,depthWrite:!1}));j.position.set(ye,de,be),j.renderOrder=4})}let $=new le,ve=new U,Se=new U,Ae={was:null,gone:0,speed:0,foot:0},Fe={};function Ve(ie,ye,de,be){let{stop:T,z:_,lift:H}=ie,K=i.tall,j=ai(_),ce=he=>T===he?ie.lean:0,ue=T===za;$.x=yt($.x,be.x,1-Math.exp(-de*2.4)),$.y=yt($.y,be.y,1-Math.exp(-de*2.4));let ee=Ae.was===null||Math.abs(_-Ae.was)>1?0:Math.abs(_-Ae.was);Ae.was=_,Ae.speed=yt(Ae.speed,ee/Math.max(de,1/120),1-Math.exp(-de*7)),Ae.gone+=ee/.7;let Q=l?0:Lt(.1,.9,Ae.speed),pe=Math.floor(Ae.gone);pe!==Ae.foot&&(Ae.foot=pe,Q>.3&&Fe.heard?.(pe%2,rt(_)));let Pe=-(Math.abs(Math.sin(Ae.gone*Math.PI))**.8)*.034*Q+.016*Q,D=Math.sin(Ae.gone*Math.PI)*.02*Q,te=l?0:1;ve.set(j+D+$.x*.1,C(j,_)+Rh+Pe+$.y*.05+Math.sin(ye*.9)*.006*te,_);let fe=0,_e=Math.atan2(ai(_+4)-ai(_-9),13)*.75,Te=K?.08:.1,Ee=(he,Ye,Mt,Xt,qa)=>{he<=0||!v||(ve.lerp(Ye,he),fe=yt(fe,Mt,he),_e=yt(_e,Xt,he),Te=yt(Te,qa,he))},Ze=1+$.y*.02;if(Ee(ce(0),Se.set($.x*.12,C(0,_)+Rh+.05+$.y*.05+Pe+Math.sin(ye*.9)*.006*te,_),0,0,K?.1:.13),Xe.book){let he=Xe.book,Ye=Xe.beads,Mt=Xe.bench,Xt=Xe.wall;Ee(ce(2),Se.set(he.x+(K?0:.24)+$.x*.05,he.y+(K?1.52:1.36)*Ze,he.z+(K?1.22:.92)),K?-.28:-.25,$.x*-.03,K?-.05:0),Ee(ce(3),Se.set(Ye.x+(K?0:.31)+$.x*.04,Ye.y+(K?.56:.44)*Ze,Ye.z+(K?1.22:.88)),K?-.34:-.33,$.x*-.03,K?-.05:0),Ee(ce(4),Se.set(Mt.x+(K?0:.7)+$.x*.1,Mt.y+1.3+$.y*.04+Math.sin(ye*.9)*.006*te,Mt.z+(K?6.3:4.2)),-.03,$.x*-.02,K?.04:.03),Ee(ce(5),Se.set(Xt.x+$.x*.14,Xt.y+1.62+$.y*.05+Math.sin(ye*.9)*.006*te,Xt.z+(K?5.4:5.7)),0,$.x*-.025,K?innerHeight<innerWidth*1.95?-.07:-.005:innerHeight<470?-.13:-.02)}if(ue){let he=H,Ye=Lt(.08,.92,he),Mt=C(j,_)+Rh+.02;ve.set(j+Math.sin(Ye*Math.PI)*-26+yt(0,K?0:-9,he)+$.x*1.2,Mt+(K?74:60)*he*(.6+.4*he)+$.y*.8+Math.sin(ye*.35)*.35*he*te,_-26*Math.sin(he*Math.PI*.5)),_e=-(Math.PI+(K?0:.17))*Ye+$.x*.012,fe=yt(0,K?-.5:-.385,Lt(.15,.9,he)),Te=yt(K?.08:.1,K?-.05:0,he)}p.position.copy(ve),p.rotation.set(fe-$.y*.012,_e-$.x*.03,D*.1,"YXZ"),i.horizon(Te),p.updateMatrixWorld();let me=i.setHour(Math.min(T,6)-1,{ahead:T>0,from:.12,to:.8,rise:T===6?Lt(0,9,ie.since):1});b.value=me.of("dusk"),Ne.value=me.of("mist")*(T===0?1:.6)*(1-.6*H),c.fogDense.value*=1-.8*H,i.last.uniforms.gold.value=ue?Lt(.1,.9,H):0,i.last.uniforms.dark.value=T===0?.55:0;let it=Ph[xn(T-1,0,5)].veil;i.last.uniforms.veil.value=ie.veil,i.last.uniforms.veilCol.value.set(...it),S&&(S.flight.value=T===1||T===2||T===6||ue?1:T===4?.8:0,S.sparks.value=T===5?1:0);let Oe=e.group;if(e.stone.uniforms.show.value=ie.phase==="leave"?1-ie.veil:1,Oe.visible=T===0,Oe.visible&&(Oe.position.set(0,C(0,-20)+5.2,-20),Oe.scale.setScalar(K?3.3:4.1),Oe.rotation.y=Math.sin(ye*.32)*.08+$.x*.1),t.group.visible=re.visible=T===2,re.visible){let he=re.position;t.group.position.set(he.x,he.y+.988,he.z-.004),t.group.rotation.set(.56,0,0),t.group.scale.setScalar(.128),t.update(de)}return n.group.visible=we.visible=T===3,we.visible&&(n.group.position.copy(we.position),n.group.position.y+=.0285,n.group.rotation.y=.14,n.update(de)),je.group.visible=ge.visible=T===4,ge.visible&&je.update(ye,de,ve),s.update(T===5,de),B&&(B.visible=ue,ue?(et=l?1:xn(et+(H>.62?de/3.6:0)),B.material.uniforms.grow.value=et):et=0),We.forEach((he,Ye)=>{he.lit=yt(he.lit,he.want,1-Math.exp(-de*1.6)),ae.setXYZW(Ye,he.at.x,he.at.y,he.at.z,he.size),xe.setXYZ(Ye,he.lit*(Ye===1?T===5?1:0:Math.max(b.value,0)),he.seed,he.far??1)}),We.length&&(ae.needsUpdate=xe.needsUpdate=!0),y.position.set(p.position.x,p.position.y-1.7,p.position.z),0}let B=null,et=0;function Je(){let ie=Ti[1]+6,ye=Ti[6]+4,de=220,be=[],T=[],_=[];for(let j=0;j<=de;j++){let ce=yt(ie,ye,j/de),ue=ai(ce),ee=C(ue,ce)+.6;if(be.push(ue,ee,ce,ue,ee,ce),T.push(j/de,-1,j/de,1),j){let Q=j*2;_.push(Q-2,Q-1,Q,Q-1,Q+1,Q)}}let H=new ft;H.setAttribute("position",new nt(new Float32Array(be),3)),H.setAttribute("along",new nt(new Float32Array(T),2)),H.setIndex(_);let K=d("varying vec2 vS; uniform float grow; void main() { float d = abs(vS.y), a = smoothstep(grow, grow - .015, vS.x), head = exp(-abs(vS.x - grow) * 60.) * step(grow, .999); gl_FragColor = vec4(vec3(1., .80, .46) * (smoothstep(.30, .12, d) * 1.5 + pow(max(1. - d, 0.), 2.2) * .55) * a + vec3(1., .9, .7) * head * pow(max(1. - d, 0.), 2.) * 2., 1.); }",{grow:o(0)},{transparent:!0,depthWrite:!1,depthTest:!1,blending:ei,side:xt});K.vertexShader="precision highp float; attribute vec2 along; varying vec2 vS; uniform vec3 eye; void main() { vS = along; vec4 p = viewMatrix * vec4(position, 1.); p.x += along.y * max(.5, -p.z * .0062); gl_Position = projectionMatrix * p; }",B=g(H,K),B.renderOrder=7,B.visible=!1}let rt=ie=>Math.max(Lt(-62,-34,ie),Lt(-240,-268,ie));return Object.assign(Fe,{place:Ve,first:[...Y,...V],draw(){x.updateMatrixWorld(),r.setRenderTarget(i.target),r.clear(),r.render(m,p)},over:je.over,speak:je.speak,load:je.load,settled:()=>je.ready,seen(ie){let ye=Ti[ie],de=ai(ye);return{...i.toScreen(Se.set(de,C(de,ye)+.6,ye)),on:et>(Ti[1]+6-ye)/(Ti[1]+2-Ti[6])}},thin:ie=>S?.thin(ie)})}function kp(i,e){let{small:t,calm:n,u:s,blank:r,paint:a,river:l}=i,o=new Tt,c=t?768:1024;l.add(o);let u=()=>{let X=Object.assign(document.createElement("canvas"),{width:c,height:c}),Y=new us(X);return Y.minFilter=cn,Y.magFilter=Ct,Y.generateMipmaps=!0,{ctx:X.getContext("2d"),t:Y}},h=[u(),u()],d=s(r),f=s(r),m=s(new le(0,9)),x=s(0),p=s(new U),g=s(new U),y=s(0),w=11,M=3.5,R=t?110:180,b=t?40:60,v=[],S=[],O=(X,Y)=>Math.sin(X*1.7+Y*.6)*.035+Math.sin(X*4.3-Y*3.1)*.014+Math.sin(X*9.7+Y*8.3)*.005,P=X=>M-.25+Math.sin(X*.9+1)*.14+Math.sin(X*2.7)*.06+Math.sin(X*7.1)*.025-.5*Lt(3.4,5.5,Math.abs(X));for(let X=0;X<=b+6;X++)for(let Y=0;Y<=R;Y++){let se=(Y/R-.5)*w,q=Math.max(0,X-b),oe=Math.min(1,X/b)*P(se);if(v.push(se,q?oe+Math.sin(q/6*Math.PI)*.07:oe-(q?0:.35*(1-X/b)),q?-(q/6)*.55:O(se,oe)-.05*Lt(P(se)-.12,P(se),oe)),Y&&X){let re=X*(R+1)+Y,we=re-R-1;S.push(we-1,we,re,we-1,re,re-1)}}let I=new ft;I.setAttribute("position",new nt(new Float32Array(v),3)),I.setIndex(S),I.computeVertexNormals();let N=s(r),E=s(r),C=new gt(I,a(`
    uniform sampler2D clay, clayN, inkA, inkB; uniform vec2 slide; uniform vec3 centre, lampAt; uniform float soft, on, size, blurry; varying vec3 vP, vN;
    float cut(sampler2D t, vec2 q, float lod) { vec2 v = q * .5 + .5; float in1 = step(0., v.x) * step(v.x, 1.) * step(0., v.y) * step(v.y, 1.); return in1 * textureLod(t, v, lod).a; }
    float light(sampler2D t, vec2 q, float lod) { float s = 0.; float r = .0022 * exp2(lod); for (int i = 0; i < 6; i++) { float a = float(i) * 1.0472 + .4; s += cut(t, q + vec2(cos(a), sin(a)) * r, lod); } return s / 6.; }
    void main() {
      vec3 V = normalize(vP - eye), N = normalize(vN), w = pow(abs(N), vec3(5.)); w /= w.x + w.y + w.z;
      vec3 p = vP * .52; vec3 t = texture(clay, p.zy).rgb * w.x + texture(clay, p.xz).rgb * w.y + texture(clay, p.xy).rgb * w.z, t2 = texture(clay, vP.xy * .17 + .3).rgb;
      vec2 b = texture(clayN, p.xy).xy * 2. - 1.; vec3 M = normalize(N + vec3(b * .75, 0.));
      float broad = texture(wave, vP.xy * .09).z, fine = texture(wave, vP.xy * .47 + .2).z;
      vec3 c = mix(vec3(.74, .60, .44), vec3(.62, .47, .32), broad) * mix(vec3(1.), t * t2 * 4., .8);
      float lime = smoothstep(.44, .60, broad * .6 + fine * .4 + .08); c = mix(c, vec3(.80, .74, .64) * (.72 + .5 * t.g), lime * .55); // what is left of its whitewash
      c *= 1. - .35 * smoothstep(.7, 0., vP.y - centre.z + (fine - .5) * .5);
      vec3 to = lampAt - vP; float d = length(to); to /= d;
      float near = max(dot(M, to), 0.), pool = 1. / (1. + d * d * .16);
      vec2 q = (vP.xy - centre.xy) / size, sway = vec2(sin(time * .55), cos(time * .43)) * .006 * blurry;
      q += sway; float lod = soft + .35 + dot(q, q) * .55;
      float seen = smoothstep(2.3, .7, abs(q.x));
      float ink = light(inkA, q + vec2(slide.x, 0.), lod) + light(inkB, q + vec2(slide.y, 0.), lod);
      // Small round holes in the copper, in rows about it.
      float turn = slide.y < 5. ? slide.y : 0.; vec2 e = vec2(q.x + turn, q.y); float r = length(q);
      vec2 cell = vec2((e.x) * 3.2, e.y * 3.2); cell.x += .5 * mod(floor(cell.y), 2.); vec2 f = fract(cell) - .5; float hole = smoothstep(.13 + .05 * r, .05, length(f)) * smoothstep(1.18, 1.5, r) * smoothstep(3.4, 1.5, r);
      float flick = 1. + (.035 * sin(time * 7.3) + .025 * sin(time * 13.1)) * blurry;
      vec3 warm = vec3(1., .56, .22), gold = vec3(1., .74, .40);
      vec3 l = around(normalize(N + vec3(0., .35, .3)), 5.) * 1.15 + sunCol * max(dot(M, sunDir), 0.);
      vec3 lit = warm * near * pool * .30 * on * flick + (gold * ink * 2.5 * seen + warm * hole * .22) * on * flick * mix(.55, 1., near) * mix(1., .72 + .56 * (t.g * 2.), .5);
      gl_FragColor = vec4(haze(c * (l + lit), vP), 1.);
    }`,{clay:N,clayN:E,inkA:d,inkB:f,slide:m,soft:x,centre:p,lampAt:g,on:y,size:s(1),blurry:s(n?0:1)}));C.frustumCulled=!1,o.add(C);let L=0,V=1,F=!1,z=1;function k(X){let{ctx:Y,t:se}=h[1],q=e[X][0];Y.clearRect(0,0,c,c),Y.fillStyle="#fff",Y.font=`${c*.3}px Names`;let oe=Y.measureText(q),[re,we,ge,Le]=[oe.actualBoundingBoxLeft,oe.actualBoundingBoxRight,oe.actualBoundingBoxAscent,oe.actualBoundingBoxDescent],Xe=Math.min(c*.92/Math.max(re+we,ge+Le),c*1.12/Math.hypot(re+we,ge+Le));Y.font=`${c*.3*Xe}px Names`,Y.fillText(q,c/2+(re-we)/2*Xe,c/2+(ge-Le)/2*Xe),se.needsUpdate=!0}function W(X,Y=1){F&&X===L||(L=X,V=Y,F&&(h.reverse(),k(X),d.value=h[0].t,f.value=h[1].t,z=n?1:0))}return{group:o,choose:W,clay:N,clayN:E,letters(){F=!0;let X=L;L=-1,W(X),z=1},place(X,Y,se,q){o.position.copy(X),p.value.set(X.x,X.y+se,X.y),g.value.copy(q),C.material.uniforms.size.value=Y},update(X,Y){if(o.visible=X,!X){y.value=0;return}y.value=yt(y.value,1,n?1:1-Math.exp(-Y*.9)),z=Math.min(1,z+Y/1.7);let se=z*z*z*(z*(z*6-15)+10),q=Math.sin(z*Math.PI);m.value.set(V*se*3,-V*(1-se)*3),x.value=q*3.2+(1-y.value)*4,z===1&&(m.value.x=9)}}}var Ih=1.28,Ky=2.3,Jy=4.4;function Vp(i,{calm:e,far:t}){let n={stop:0,goal:0,z:i[0],lean:1,veil:0,words:1,since:0,lift:0,phase:"stand"},s=0,r=0,a=0,l=o=>{n.stop=o,n.z=i[Math.min(o,i.length-1)],n.lean=1,n.since=0,n.lift=o===t?1:0};return n.jump=o=>{n.goal=o,l(o),n.phase="stand",n.veil=0,n.words=1,n.since=99},n.go=o=>{e?o!==n.stop&&n.jump(o):n.goal=o},n.tick=o=>{if(r+=o,n.since+=o,n.phase!=="leave"&&n.goal!==n.stop&&(n.phase==="stand"||n.veil<.25)&&(n.stop===t-1&&n.goal===t?(n.stop=t,n.phase="rise",r=0,n.since=0,n.words=0):(n.phase="leave",r=0,a=n.veil,n.ahead=n.goal>n.stop&&n.stop<t-1)),n.phase==="leave"){let c=n.ahead?Ky:1.3;s+=((n.ahead?Ih:0)-s)*(1-Math.exp(-o*2.6)),n.z-=s*o,n.lean=Math.min(n.lean,1-Lt(0,1.5,r)),n.ahead||(n.lean=1),n.words=Math.min(n.words,1-Lt(0,.7,r)),n.veil=Math.max(a,Lt(n.ahead?.9:0,c-.1,r)),r>=c&&(l(n.goal),r=0,n.veil=1,n.phase="arrive",n.stop===t?(n.phase="rise",r=5.2,n.lift=0):n.stop&&(n.z+=Jy,n.lean=0,s=Ih))}else if(n.phase==="arrive"){let c=n.z-i[n.stop];s=Math.min(Ih,.06+Math.sqrt(Math.max(0,c)*.95)),n.z=Math.max(i[n.stop],n.z-s*o),n.lean=Math.max(n.lean,n.stop?Lt(2.4,.05,c):1),n.veil=1-Lt(.15,1.9,r),n.words=Lt(.9,2.1,r),c<.002&&r>2.1&&(n.phase="stand",n.lean=1,s=0)}else if(n.phase==="rise"){let c=Math.min(1,r/11);n.lift=c*c*c*(c*(c*6-15)+10),n.veil=Math.max(0,Math.min(n.veil,1-Lt(5.3,7,r))),n.words=Lt(8.2,9.8,r),n.lean=1,c===1&&(n.phase="stand")}},n}var Sr={zones:["Asia/Riyadh","Asia/Jerusalem","Asia/Gaza","Asia/Amman","Asia/Damascus","Asia/Kuwait","Asia/Bahrain","Africa/Casablanca","Asia/Baghdad","Africa/Mogadishu","Africa/Bamako","Pacific/Honolulu","Atlantic/Reykjavik","America/Anchorage","Asia/Shanghai","Africa/Kinshasa","Europe/Istanbul","Africa/Lagos","Asia/Ho_Chi_Minh","Asia/Karachi","Asia/Kolkata","America/Sao_Paulo","America/Mexico_City","Europe/Moscow","Asia/Dhaka","Asia/Seoul","Asia/Tokyo","Africa/Cairo","Africa/Johannesburg","Europe/London","America/New_York","Asia/Jakarta","Asia/Bangkok","Asia/Taipei","America/Lima","America/Bogota","Asia/Tehran","Africa/Abidjan","Australia/Sydney","Asia/Singapore","Australia/Melbourne","Africa/Dar_es_Salaam","America/Santiago","Asia/Yangon","Asia/Kabul","Africa/Nairobi","Africa/Addis_Ababa","America/Los_Angeles","Asia/Dubai","Europe/Berlin","Europe/Madrid","America/Caracas","Europe/Kiev","America/Argentina/Buenos_Aires","America/Toronto","America/Guayaquil","Australia/Brisbane","Africa/Luanda","America/Chicago","Africa/Dakar","Africa/Accra","Africa/Ouagadougou","America/Fortaleza","Australia/Perth","Africa/Algiers","Asia/Baku","Europe/Rome","Africa/Lubumbashi","America/Manaus","Africa/Lusaka","America/Havana","Europe/Paris","America/Argentina/Cordoba","America/La_Paz","Asia/Tashkent","Asia/Almaty","Africa/Khartoum","Asia/Aden","Europe/Bucharest","Asia/Manila","Europe/Minsk","Europe/Budapest","Europe/Warsaw","Africa/Kampala","America/Phoenix","Asia/Novosibirsk","Pacific/Auckland","Africa/Harare","Africa/Monrovia","Europe/Stockholm","America/Ojinaga","Asia/Yekaterinburg","America/Asuncion","Australia/Adelaide","Asia/Kuala_Lumpur","Africa/Ndjamena","Indian/Antananarivo","Africa/Douala","Asia/Tbilisi","Africa/Niamey","America/Edmonton","Africa/Tripoli","Europe/Belgrade","Africa/Maputo","America/Port-au-Prince","Africa/Nouakchott","Asia/Omsk","Europe/Copenhagen","Africa/Kigali","Africa/Blantyre","Asia/Krasnoyarsk","Europe/Oslo","Africa/Brazzaville","Asia/Ashgabat","Europe/Dublin","Europe/Volgograd","America/Guatemala","America/Managua","Asia/Bishkek","Asia/Makassar","Africa/Libreville","Europe/Saratov","Asia/Ulaanbaatar","Asia/Vientiane","Africa/Freetown","Asia/Muscat","America/Winnipeg","Europe/Riga","Europe/Sarajevo","Africa/Tunis","Asia/Pontianak","Europe/Athens","America/Vancouver","Asia/Colombo","Europe/Chisinau","Africa/Djibouti","Asia/Kathmandu","Asia/Samarkand","Africa/Asmara","Europe/Lisbon","Asia/Aqtobe","America/Halifax","Africa/Juba","Africa/Bissau","Europe/Tirane","America/Puerto_Rico","Africa/Windhoek","Africa/Maseru","Asia/Qyzylorda","Africa/Bangui","Asia/Qatar","Africa/Banjul","America/Costa_Rica","Asia/Pyongyang","Pacific/Port_Moresby","Asia/Dushanbe","Europe/Ljubljana","America/Regina","Europe/Helsinki","Australia/Hobart","America/Guyana","America/Nassau","America/Paramaribo","America/Santo_Domingo","Africa/El_Aaiun","Indian/Mauritius","Asia/Phnom_Penh","Atlantic/Cape_Verde","Africa/Lome","America/Montevideo","America/Barbados","Pacific/Noumea","Europe/Prague","Africa/Gaborone","America/Panama","Pacific/Fiji","Indian/Comoro","America/Port_of_Spain","America/Belize","Asia/Brunei","America/Cayenne","Pacific/Guadalcanal","America/Guadeloupe","Africa/Sao_Tome","Asia/Choibalsan","Pacific/Apia","Europe/Zagreb","Asia/Nicosia","Europe/Malta","America/Cayman","Pacific/Tahiti","Asia/Beirut","Indian/Mahe","Africa/Conakry","Pacific/Efate","Pacific/Kwajalein","Pacific/Guam","America/Godthab","Pacific/Palau","Pacific/Rarotonga","Atlantic/Faroe","Indian/Maldives","Atlantic/St_Helena"],methods:["makkah","egypt","jordan","kuwait","gulf","morocco","league","america","turkiye","karachi","russia","moonsighting","indonesia","tehran","singapore","dubai","algeria","france","tunisia","portugal","qatar"],cities:[["\u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629",21.43,39.83,0,0],["\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u0648\u0631\u0629",24.47,39.61,0,0],["\u0627\u0644\u0642\u062F\u0633",31.77,35.22,1,1],["\u062C\u062F\u0629",21.49,39.19,0,0],["\u063A\u0632\u0629",31.5,34.47,2,1],["\u0639\u0645\u0651\u0627\u0646",31.96,35.95,3,2],["\u062F\u0645\u0634\u0642",33.51,36.29,4,1],["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0643\u0648\u064A\u062A",29.37,47.97,5,3],["\u0627\u0644\u0645\u0646\u0627\u0645\u0629",26.23,50.59,6,4],["\u0627\u0644\u0631\u0628\u0627\u0637",34.01,-6.83,7,5],["\u0627\u0644\u0645\u0648\u0635\u0644",36.34,43.12,8,6],["\u0647\u0631\u062C\u064A\u0633\u0629",9.56,44.06,9,6],["\u062A\u0645\u0628\u0643\u062A\u0648",16.77,-3.01,10,6],["\u0647\u0648\u0646\u0648\u0644\u0648\u0644\u0648",21.31,-157.86,11,7],["\u0631\u064A\u0643\u064A\u0627\u0641\u064A\u0643",64.14,-21.9,12,6],["\u0623\u0646\u0643\u0648\u0631\u064A\u062C",61.22,-149.9,13,7],["\u0634\u0627\u0646\u063A\u0647\u0627\u064A",31.22,121.46,14,6],["\u062A\u0634\u0648\u0646\u063A\u062A\u0634\u064A\u0646\u063A",29.56,106.56,14,6],["\u0628\u0643\u064A\u0646",39.91,116.4,14,6],["\u063A\u0648\u0627\u0646\u0632\u0648",23.12,113.25,14,6],["\u0643\u064A\u0646\u0634\u0627\u0633\u0627",-4.33,15.31,15,6],["\u0627\u0633\u0637\u0646\u0628\u0648\u0644",41.01,28.95,16,8],["\u0644\u0627\u063A\u0648\u0633",6.45,3.39,17,6],["\u0645\u062F\u064A\u0646\u0629 \u0647\u0648 \u062A\u0634\u064A \u0645\u064A\u0646\u0647",10.82,106.63,18,6],["\u0648\u0648\u0647\u0627\u0646",30.58,114.27,14,6],["\u0644\u0627\u0647\u0648\u0631",31.56,74.35,19,9],["\u0634\u064A\u0622\u0646",34.26,108.93,14,6],["\u0645\u0648\u0645\u0628\u0627\u064A",19.07,72.88,20,9],["\u0633\u0627\u0648 \u0628\u0627\u0648\u0644\u0648",-23.55,-46.64,21,6],["\u0645\u062F\u064A\u0646\u0629 \u0645\u0643\u0633\u064A\u0643\u0648",19.43,-99.13,22,6],["\u0643\u0631\u0627\u062A\u0634\u064A",24.86,67.01,19,9],["\u062F\u0644\u0647\u064A",28.65,77.23,20,9],["\u0645\u0648\u0633\u0643\u0648",55.75,37.62,23,10],["\u062F\u0643\u0627",23.71,90.41,24,9],["\u0633\u064A\u0648\u0644",37.57,126.98,25,6],["\u0647\u0627\u0631\u0628\u0646",45.75,126.65,14,6],["\u0637\u0648\u0643\u064A\u0648",35.69,139.69,26,6],["\u0627\u0644\u0642\u0627\u0647\u0631\u0629",30.06,31.25,27,1],["\u062E\u0641\u064A",31.86,117.28,14,6],["\u062C\u0648\u0647\u0627\u0646\u0633\u0628\u0631\u063A",-26.2,28.04,28,6],["\u0634\u0646\u064A\u0627\u0646\u063A",41.79,123.43,14,6],["\u0644\u0646\u062F\u0646",51.51,-.13,29,11],["\u0646\u064A\u0648\u064A\u0648\u0631\u0643",40.71,-74.01,30,7],["\u062C\u0627\u0643\u0627\u0631\u062A\u0627",-6.21,106.85,31,12],["\u0628\u0646\u063A\u0627\u0644\u0648\u0631",12.97,77.59,20,9],["\u0647\u0627\u0646\u0648\u064A",21.02,105.84,32,6],["\u062A\u0627\u064A\u0628\u064A\u0647",25.05,121.53,33,6],["\u0644\u064A\u0645\u0627",-12.04,-77.03,34,6],["\u0628\u0648\u063A\u0648\u062A\u0627",4.61,-74.08,35,6],["\u0628\u063A\u062F\u0627\u062F",33.34,44.4,8,6],["\u0637\u0647\u0631\u0627\u0646",35.69,51.42,36,13],["\u062D\u064A\u062F\u0631 \u0622\u0628\u0627\u062F",17.38,78.46,20,9],["\u0631\u064A\u0648 \u062F\u064A \u062C\u0627\u0646\u064A\u0631\u0648",-22.91,-43.18,21,6],["\u0623\u062D\u0645\u062F \u0622\u0628\u0627\u062F",23.03,72.59,20,9],["\u0623\u0628\u064A\u062F\u062C\u0627\u0646",5.35,-4,37,6],["\u0633\u064A\u062F\u0646\u064A",-33.87,151.21,38,6],["\u0633\u0646\u063A\u0627\u0641\u0648\u0631\u0629",1.29,103.85,39,14],["\u0645\u0644\u0628\u0648\u0631\u0646",-37.81,144.96,40,6],["\u062F\u0627\u0631 \u0627\u0644\u0633\u0644\u0627\u0645",-6.82,39.27,41,6],["\u0633\u0627\u0646\u062A \u0628\u0637\u0631\u0633\u0628\u0631\u063A",59.94,30.31,23,10],["\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629",31.2,29.92,27,1],["\u0628\u0627\u0646\u0643\u0648\u0643",13.75,100.5,32,6],["\u0643\u0627\u0646\u0648",12,8.52,17,6],["\u0633\u0627\u0646\u062A\u064A\u0627\u063A\u0648",-33.46,-70.65,42,6],["\u0643\u064A\u0628 \u062A\u0627\u0648\u0646",-33.93,18.42,28,6],["\u0628\u064A\u0634\u0627\u0648\u0631",34.01,71.58,19,9],["\u064A\u0627\u0646\u063A\u0648\u0646",16.81,96.16,43,6],["\u0643\u0627\u0628\u0644",34.53,69.17,44,9],["\u0646\u064A\u0631\u0648\u0628\u064A",-1.28,36.82,45,6],["\u0628\u0627\u0645\u0627\u0643\u0648",12.61,-7.98,10,6],["\u0627\u0644\u0631\u064A\u0627\u0636",24.69,46.72,0,0],["\u0634\u064A\u062A\u0627\u063A\u0648\u0646\u063A",22.34,91.83,24,9],["\u0623\u062F\u064A\u0633 \u0623\u0628\u0627\u0628\u0627",9.03,38.75,46,6],["\u0644\u0648\u0633 \u0623\u0646\u062C\u0644\u0648\u0633",34.05,-118.24,47,7],["\u0641\u064A\u0635\u0644 \u0622\u0628\u0627\u062F",31.42,73.09,19,9],["\u062F\u0628\u064A",25.08,55.31,48,15],["\u0625\u0628\u0627\u062F\u0627\u0646",7.38,3.91,17,6],["\u0623\u0646\u0642\u0631\u0629",39.92,32.85,16,8],["\u0628\u0631\u0644\u064A\u0646",52.52,13.41,49,6],["\u0631\u0627\u0648\u0644\u0628\u0646\u062F\u064A",33.6,73.05,19,9],["\u062F\u064A\u0631\u0628\u0627\u0646",-29.86,31.03,28,6],["\u0628\u0648\u0633\u0627\u0646",35.1,129.03,25,6],["\u0645\u062F\u0631\u064A\u062F",40.42,-3.7,50,6],["\u0628\u0648\u0631\u0635\u0629",40.2,29.06,16,8],["\u0633\u0648\u0631\u0627\u0628\u0627\u064A\u0627",-7.25,112.75,31,12],["\u0643\u0627\u0631\u0627\u0643\u0627\u0633",10.49,-66.88,51,6],["\u0643\u064A\u064A\u0641",50.45,30.52,52,6],["\u0625\u0632\u0645\u064A\u0631",38.41,27.14,16,8],["\u0628\u0648\u064A\u0646\u0633 \u0622\u064A\u0631\u0633",-34.61,-58.38,53,6],["\u062A\u0648\u0631\u0648\u0646\u062A\u0648",43.65,-79.38,54,7],["\u0643\u064A\u062A\u0648",-.23,-78.53,55,6],["\u0628\u0631\u064A\u0632\u0628\u0646",-27.47,153.03,56,6],["\u0644\u0648\u0627\u0646\u062F\u0627",-8.84,13.23,57,6],["\u0623\u0648\u0633\u0627\u0643\u0627",34.69,135.5,26,6],["\u0628\u064A\u0644\u0648 \u0647\u0648\u0631\u064A\u0632\u0648\u0646\u062A\u064A",-19.92,-43.94,21,6],["\u0623\u0628\u0648\u062C\u0627",9.06,7.5,17,6],["\u0634\u064A\u0643\u0627\u063A\u0648",41.85,-87.65,58,7],["\u062F\u0627\u0643\u0627\u0631",14.69,-17.44,59,6],["\u0645\u0642\u062F\u064A\u0634\u0648",2.04,45.34,9,6],["\u0643\u0648\u0645\u0627\u0633\u064A",6.69,-1.62,60,6],["\u0628\u0627\u0646\u062F\u0648\u0646\u062C",-6.92,107.61,31,12],["\u0645\u064A\u062F\u0627\u0646",3.58,98.67,31,12],["\u0644\u0643\u0647\u0646\u0624",26.84,80.92,20,9],["\u0648\u0627\u063A\u0627\u062F\u0648\u063A\u0648",12.37,-1.53,61,6],["\u0646\u0627\u063A\u0628\u0648\u0631",21.15,79.08,20,9],["\u0641\u0648\u0631\u062A\u0627\u0644\u064A\u0632\u0627",-3.72,-38.54,62,6],["\u0643\u0627\u0644\u064A",3.43,-76.52,35,6],["\u0628\u064A\u0631\u062B",-31.95,115.86,63,6],["\u0627\u0644\u062C\u0632\u0627\u0626\u0631",36.73,3.09,64,16],["\u0628\u0627\u0643\u0648",40.38,49.89,65,6],["\u0631\u0648\u0645\u0627",41.89,12.51,66,6],["\u0647\u064A\u0648\u0633\u062A\u0646",29.76,-95.36,58,7],["\u0645\u0634\u0647\u062F",36.3,59.61,36,13],["\u0639\u0646\u062A\u0627\u0628",37.06,37.38,16,8],["\u0644\u0648\u0628\u0648\u0645\u0628\u0627\u0634\u064A",-11.66,27.48,67,6],["\u0645\u0627\u0646\u0627\u0648\u0633",-3.1,-60.02,68,6],["\u0644\u0648\u0633\u0627\u0643\u0627",-15.41,28.29,69,6],["\u0628\u0631\u0627\u0632\u064A\u0644\u064A\u0627",-15.78,-47.93,21,6],["\u0647\u0627\u0641\u0627\u0646\u0627",23.13,-82.38,70,6],["\u0628\u0627\u0631\u064A\u0633",48.85,2.35,71,17],["\u0628\u0648\u0631\u062A \u0647\u0627\u0631\u0643\u0648\u0631\u062A",4.78,7.01,17,6],["\u0643\u0648\u0631\u062F\u0648\u0628\u0627",-31.41,-64.19,72,6],["\u062D\u0644\u0628",36.2,37.16,4,1],["\u0644\u0627\u0628\u0627\u0632",-16.5,-68.15,73,6],["\u0625\u0646\u062F\u0648\u0631",22.72,75.83,20,9],["\u0637\u0634\u0642\u0646\u062F",41.26,69.22,74,6],["\u0623\u0644\u0645\u0627\u062A\u064A",43.25,76.91,75,6],["\u0627\u0644\u062E\u0631\u0637\u0648\u0645",15.55,32.53,76,1],["\u0643\u0648\u0631\u064A\u062A\u064A\u0628\u0627",-25.43,-49.27,21,6],["\u0635\u0646\u0639\u0627\u0621",15.35,44.21,77,0],["\u0628\u0648\u062E\u0627\u0631\u0633\u062A",44.43,26.11,78,6],["\u0643\u0627\u062F\u0648\u0646\u0627",10.53,7.44,17,6],["\u062F\u0627\u0641\u0627\u0648",7.07,125.61,79,6],["\u062F\u064A\u0627\u0631 \u0628\u0643\u0631",37.91,40.22,16,8],["\u0633\u0627\u0646\u062A\u0627 \u0643\u0631\u0648\u0632 \u062F\u064A \u0644\u0627 \u0633\u064A\u0631\u0627",-17.79,-63.18,73,6],["\u0623\u0636\u0646\u0629",36.99,35.33,16,8],["\u0623\u0628\u0648\u0638\u0628\u064A",24.45,54.4,48,15],["\u0628\u0627\u0644\u064A\u0645\u0628\u0627\u0646\u062C",-2.92,104.75,31,12],["\u0645\u0648\u0646\u062A\u0631\u064A\u0627\u0644",45.51,-73.59,54,7],["\u0645\u0627\u0631\u0627\u0643\u0627\u064A\u0628\u0648",10.64,-71.61,51,6],["\u0645\u064A\u0646\u0633\u0643",53.9,27.57,80,6],["\u0628\u0648\u062F\u0627\u0628\u0633\u062A",47.5,19.04,81,6],["\u0648\u0627\u0631\u0633\u0648",52.23,21.01,82,6],["\u0633\u064A\u0645\u0627\u0631\u0627\u0646\u062C",-6.99,110.42,31,12],["\u0628\u0631\u0634\u0644\u0648\u0646\u0629",41.39,2.16,50,6],["\u0628\u0627\u062A\u0646\u0627",25.59,85.14,20,9],["\u0643\u0645\u0628\u0627\u0644\u0627",.32,32.58,83,6],["\u0641\u064A\u0646\u064A\u0643\u0633",33.45,-112.07,84,7],["\u0646\u0648\u0641\u0648\u0633\u064A\u0628\u064A\u0631\u0633\u0643",55.02,82.93,85,10],["\u0645\u0627\u0646\u064A\u0644\u0627",14.6,120.98,79,6],["\u0643\u0648\u064A\u062A\u0647",30.18,67,19,9],["\u0623\u0648\u0643\u0644\u0627\u0646\u062F",-36.85,174.76,86,6],["\u0623\u0635\u0641\u0647\u0627\u0646",32.65,51.67,36,13],["\u0647\u0631\u0627\u0631\u064A",-17.83,31.05,87,6],["\u0645\u0648\u0646\u0631\u0648\u0641\u064A\u0627",6.3,-10.8,88,6],["\u0633\u0627\u0646 \u0623\u0646\u0637\u0648\u0646\u064A\u0648",29.42,-98.49,58,7],["\u0633\u062A\u0648\u0643\u0647\u0648\u0644\u0645",59.33,18.07,89,6],["\u0633\u064A\u0648\u062F\u0627\u062F \u062E\u0648\u0627\u0631\u064A\u0632",31.72,-106.46,90,6],["\u0645\u064A\u0648\u0646\u062E",48.14,11.58,49,6],["\u062E\u0648\u0644\u0646\u0627",22.81,89.56,24,9],["\u064A\u0643\u0627\u062A\u0631\u064A\u0646\u0628\u0631\u062C",56.86,60.62,91,10],["\u0623\u0633\u0648\u0646\u0633\u064A\u0648\u0646",-25.29,-57.65,92,6],["\u0623\u062F\u064A\u0644\u064A\u062F",-34.93,138.6,93,6],["\u0645\u0627\u062F\u0648\u0631\u0627\u064A",9.92,78.12,20,9],["\u0643\u0648\u0627\u0644\u0627\u0644\u0645\u0628\u0648\u0631",3.14,101.69,94,14],["\u0642\u064A\u0635\u0631\u064A\u0629",38.73,35.49,16,8],["\u062A\u0628\u0631\u064A\u0632",38.08,46.29,36,13],["\u062E\u0627\u0631\u0643\u0648\u0641",49.98,36.25,52,6],["\u063A\u0648\u0627\u062F\u0627\u0644\u0627\u062E\u0627\u0631\u0627",20.68,-103.35,22,6],["\u0645\u064A\u0644\u0627\u0646",45.46,9.19,66,6],["\u0627\u0646\u062C\u0645\u064A\u0646\u0627",12.11,15.04,95,6],["\u0623\u0646\u062A\u0627\u0646\u0627\u0646\u0627\u0631\u064A\u0641\u0648",-18.91,47.54,96,6],["\u062C\u0645\u0634\u064A\u062F\u0628\u0648\u0631",22.8,86.19,20,9],["\u062F\u0648\u0627\u0644\u0627",4.05,9.7,97,6],["\u062A\u0628\u0644\u064A\u0633\u064A",41.69,44.83,98,6],["\u0627\u0644\u0628\u0635\u0631\u0629",30.51,47.78,8,6],["\u062F\u0627\u0644\u0627\u0633",32.78,-96.81,58,7],["\u0646\u064A\u0627\u0645\u064A",13.51,2.11,99,6],["\u0643\u0627\u0644\u063A\u0627\u0631\u064A",51.05,-114.09,100,7],["\u0637\u0631\u0627\u0628\u0644\u0633",32.89,13.19,101,1],["\u0628\u0644\u063A\u0631\u0627\u062F",44.8,20.47,102,6],["\u0646\u064A\u062C\u0646\u064A \u0646\u0648\u0641\u063A\u0648\u0631\u0648\u062F",56.33,44,23,10],["\u0645\u0627\u0628\u0648\u062A\u0648",-25.97,32.58,103,6],["\u0634\u064A\u0631\u0627\u0632",29.61,52.53,36,13],["\u0642\u0627\u0632\u0627\u0646",55.79,49.12,23,10],["\u0628\u0648\u0631\u062A \u0623\u0648 \u0628\u0631\u0627\u0646\u0633",18.54,-72.34,104,6],["\u0645\u0648\u0645\u0628\u0627\u0633\u0627",-4.05,39.66,45,6],["\u0645\u0627\u0646\u062F\u0627\u0644\u0627\u064A",21.97,96.08,43,6],["\u0634\u064A\u0645\u0643\u0646\u062A",42.31,69.6,75,6],["\u0623\u0631\u064A\u0643\u064A\u0628\u0627",-16.4,-71.54,34,6],["\u0641\u0627\u0633",34.03,-5,7,5],["\u0646\u0648\u0627\u0643\u0634\u0648\u0637",18.09,-15.98,105,6],["\u0623\u0648\u0645\u0633\u0643",54.99,73.37,106,10],["\u0643\u0648\u0628\u0646\u0647\u0627\u063A\u0646",55.68,12.57,107,6],["\u0643\u064A\u063A\u0627\u0644\u064A",-1.95,30.06,108,6],["\u0631\u0648\u0633\u062A\u0648\u0641-\u0646\u0627-\u062F\u0648\u0646\u0648",47.22,39.71,23,10],["\u0623\u0648\u0641\u0627",54.74,55.97,91,10],["\u0644\u064A\u0644\u0648\u0646\u063A\u0648\u064A",-13.97,33.79,109,6],["\u0645\u0648\u0627\u0646\u0632\u0627",-2.52,32.9,41,6],["\u0643\u0631\u0627\u0633\u0646\u0648\u064A\u0627\u0631\u0633\u0643",56.04,92.93,110,10],["\u0623\u0648\u0633\u0644\u0648",59.91,10.75,111,6],["\u0639\u062F\u0646",12.78,45.04,77,0],["\u0641\u0634\u0627\u0643\u0627\u0628\u0627\u062A\u0646\u0645",17.68,83.2,20,9],["\u062C\u0648\u062F\u0628\u0648\u0631",26.27,73.01,20,9],["\u0628\u0648\u0631\u062A \u0625\u0644\u064A\u0632\u0627\u0628\u064A\u062B",-33.96,25.61,28,6],["\u0637\u0646\u062C\u0629",35.77,-5.8,7,5],["\u0628\u0648\u0627\u0646\u062A \u0646\u0648\u0627\u0631",-4.78,11.86,112,6],["\u0631\u0627\u0646\u062C\u0628\u0648\u0631",25.75,89.25,24,9],["\u0643\u0631\u0643\u0648\u0643",35.47,44.39,8,6],["\u0639\u0634\u0642 \u0622\u0628\u0627\u062F",37.95,58.38,113,6],["\u0642\u0644\u0648\u0646\u064A\u0629",50.93,6.95,49,6],["\u062F\u0628\u0644\u0646",53.33,-6.25,114,11],["\u0641\u0648\u0644\u063A\u0648\u063A\u0631\u0627\u062F",48.71,44.5,115,10],["\u062C\u0627\u0643\u0633\u0648\u0646\u0641\u064A\u0644",30.33,-81.66,30,7],["\u0633\u0627\u0646 \u0647\u0648\u0632\u064A\u0647",37.34,-121.89,47,7],["\u0645\u0631\u0627\u0643\u0634",31.63,-8,7,5],["\u0645\u062F\u064A\u0646\u0629 \u063A\u0648\u0627\u062A\u064A\u0645\u0627\u0644\u0627",14.64,-90.51,116,6],["\u0645\u0627\u0646\u0627\u063A\u0648\u0627",12.13,-86.25,117,6],["\u0628\u0627\u062F\u0627\u0646\u063A",-.95,100.35,31,12],["\u062A\u0639\u0632",13.58,44.02,77,0],["\u0643\u0648\u0644\u0648\u0645\u0628\u0648\u0633",39.96,-83,30,7],["\u0628\u0648\u0628\u0648\u062F\u064A\u0648\u0644\u0627\u0633\u0648",11.18,-4.29,61,6],["\u0642\u0645",34.64,50.88,36,13],["\u0628\u064A\u0634\u0643\u0643",42.87,74.59,118,6],["\u0627\u0644\u0633\u0644\u064A\u0645\u0627\u0646\u064A\u0629",35.56,45.43,8,6],["\u0645\u0631\u0633\u064A\u0644\u064A\u0627",43.3,5.38,71,17],["\u0633\u0627\u0645\u0627\u0631\u064A\u0646\u062F\u0627",-.49,117.15,119,12],["\u0627\u0644\u0639\u064A\u0646",24.19,55.76,48,15],["\u0644\u064A\u0628\u0631\u0641\u064A\u0644",.39,9.45,120,6],["\u0633\u0627\u0631\u0627\u062A\u0648\u0641",51.54,45.99,121,10],["\u0623\u0648\u0644\u0627\u0646 \u0628\u0627\u062A\u0648\u0631",47.91,106.88,122,6],["\u0627\u0644\u0623\u0647\u0648\u0627\u0632",31.32,48.68,36,13],["\u0641\u064A\u064A\u0646\u062A\u064A\u0627\u0646",17.97,102.6,123,6],["\u0648\u0647\u0631\u0627\u0646",35.7,-.64,64,16],["\u0641\u0631\u064A\u062A\u0648\u0646",8.49,-13.24,124,6],["\u0645\u0633\u0642\u0637",23.58,58.41,125,9],["\u0628\u0648\u0631\u0633\u0639\u064A\u062F",31.27,32.3,27,1],["\u062D\u0645\u0635",34.72,36.73,4,1],["\u0646\u0627\u0645\u0628\u0648\u0644\u0627",-15.12,39.27,103,6],["\u062F\u0648\u062F\u0648\u0645\u0627",-6.17,35.74,41,6],["\u0627\u064A\u0628\u0648\u0647",4.58,101.08,94,14],["\u0628\u0646\u063A\u0627\u0632\u064A",32.11,20.07,101,1],["\u0648\u064A\u0646\u064A\u0628\u064A\u063A",49.88,-97.15,126,7],["\u0623\u0646\u062F\u064A\u062C\u0627\u0646",40.78,72.35,74,6],["\u0628\u0631\u064A\u062F\u0629",26.33,43.98,0,0],["\u0631\u064A\u063A\u0627",56.95,24.11,127,6],["\u0627\u0644\u062D\u062F\u064A\u062F\u0629",14.8,42.95,77,0],["\u0645\u0638\u0641\u0631 \u0622\u0628\u0627\u062F",34.37,73.47,19,9],["\u0627\u0644\u0644\u0627\u0630\u0642\u064A\u0629",35.53,35.79,4,1],["\u0627\u0644\u0633\u0648\u064A\u0633",29.97,32.53,27,1],["\u0623\u0643\u0627\u062F\u064A\u0631",30.42,-9.6,7,5],["\u0633\u0631\u0627\u064A\u064A\u0641\u0648",43.85,18.36,128,6],["\u062A\u0648\u0646\u0633",36.82,10.17,129,18],["\u0628\u0648\u0646\u062A\u064A\u0627\u0646\u0627\u0643",-.03,109.33,130,12],["\u062A\u0628\u0648\u0643",28.4,36.57,0,0],["\u0628\u0648\u0644\u0627\u0648\u0627\u064A\u0648",-20.15,28.58,87,6],["\u0623\u062B\u064A\u0646\u0627",37.98,23.73,131,6],["\u0641\u0627\u0646\u0643\u0648\u0641\u0631",49.25,-123.12,132,7],["\u0643\u0648\u0644\u0645\u0628\u0648",6.94,79.85,133,6],["\u0643\u064A\u0634\u064A\u0646\u0627\u0648",47.01,28.86,134,6],["\u062C\u0627\u0645\u0628\u064A",-1.6,103.62,31,12],["\u062C\u064A\u0628\u0648\u062A\u064A",11.59,43.15,135,6],["\u063A\u0644\u0627\u0633\u0643\u0648",55.87,-4.26,29,11],["\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629",31.04,31.38,27,1],["\u062D\u0627\u0626\u0644",27.52,41.69,0,0],["\u0644\u0648\u0628\u0627\u0646\u063A\u0648",-14.92,13.49,57,6],["\u0628\u0648\u062E\u0627\u0631\u0627",28.27,83.97,136,6],["\u0633\u0645\u0631\u0642\u0646\u062F",39.65,66.96,137,6],["\u0627\u0644\u0645\u0643\u0644\u0627",14.54,49.12,77,0],["\u0645\u0627\u0631\u064A\u0647 \u062F\u064A\u0644 \u0628\u0644\u0627\u062A\u0627",-38,-57.56,53,6],["\u0645\u0644\u0642\u0627",2.2,102.24,94,14],["\u0647\u0631\u0627\u0629",34.35,62.2,44,9],["\u0643\u0648\u062A\u0627 \u0628\u0647\u0627\u0631\u0648",6.12,102.24,94,14],["\u0646\u064A\u0627\u0644\u0627",12.05,24.88,76,1],["\u0623\u0633\u0645\u0631\u0629",15.34,38.93,138,6],["\u0627\u0644\u0646\u0627\u0635\u0631\u064A\u0629",31.06,46.26,8,6],["\u0633\u0627\u0646\u062A\u064A\u0627\u063A\u0648 \u062F\u064A \u0643\u0648\u0628\u0627",20.02,-75.82,70,6],["\u0628\u0631\u064A\u0634\u062A\u064A\u0646\u0627",42.67,21.17,102,6],["\u0646\u064A\u0644\u0648\u0631",14.45,79.99,20,9],["\u0648\u062C\u062F\u0629",34.68,-1.91,7,5],["\u0623\u0633\u064A\u0648\u0637",27.18,31.18,27,1],["\u0645\u0632\u0627\u0631 \u0634\u0631\u064A\u0641",36.71,67.11,44,9],["\u0642\u0646\u062F\u0647\u0627\u0631",31.61,65.71,44,9],["\u0627\u0644\u0641\u064A\u0648\u0645",29.31,30.84,27,1],["\u0644\u0634\u0628\u0648\u0646\u0629",38.73,-9.15,139,19],["\u0646\u062C\u0631\u0627\u0646",17.49,44.13,0,0],["\u0623\u0643\u062A\u0648\u0628\u064A",50.28,57.21,140,6],["\u0642\u0631\u0627\u063A\u0646\u062F\u0629",49.8,73.1,75,6],["\u0628\u0648\u0631\u062A\u0633\u0648\u062F\u0627\u0646",19.62,37.22,76,1],["\u0647\u0627\u0644\u064A\u0641\u0627\u0643\u0633",44.64,-63.58,141,7],["\u062C\u0648\u0628\u0627",4.85,31.58,142,6],["\u0642\u0633\u0646\u0637\u064A\u0646\u0629",36.37,6.61,64,16],["\u0645\u0627\u062A\u0627\u0631\u0627\u0645",-8.58,116.12,119,12],["\u0628\u064A\u0633\u0627\u0648",11.86,-15.6,143,6],["\u062F\u0627\u0644\u0648\u0627",6.88,-6.45,37,6],["\u0643\u0631\u0627\u064A\u0633\u062A\u0634\u0631\u0634",-43.53,172.63,86,6],["\u062A\u064A\u0631\u0627\u0646\u0627",41.33,19.82,144,6],["\u0633\u0627\u0646 \u062E\u0648\u0627\u0646",18.47,-66.11,145,6],["\u0643\u0633\u0644\u0627",15.45,36.4,76,1],["\u0623\u0646\u062A\u0648\u0641\u0627\u063A\u0627\u0633\u062A\u0627",-23.65,-70.4,42,6],["\u0628\u0646\u062C\u0643\u0648\u0644\u0648",-3.8,102.27,31,12],["\u0627\u0644\u062D\u0633\u064A\u0645\u0629",35.25,-3.94,7,5],["\u0627\u0644\u0623\u0628\u064A",13.18,30.22,76,1],["\u062E\u0645\u064A\u0633 \u0645\u0634\u064A\u0637",18.3,42.73,0,0],["\u0648\u064A\u0646\u062F\u0647\u0648\u0643",-22.56,17.08,146,6],["\u064A\u0648\u062C\u064A\u0627\u0643\u0631\u062A\u0627",-7.8,110.36,31,12],["\u0627\u0644\u0642\u0636\u0627\u0631\u0641",14.03,35.38,76,1],["\u0645\u0631\u0627\u062F\u064A",13.5,7.1,99,6],["\u0645\u0627\u0633\u064A\u0631\u0648",-29.32,27.48,147,6],["\u0637\u0631\u0627\u0632",42.9,71.37,75,6],["\u0645\u0635\u0631\u0627\u062A\u0629",32.38,15.09,101,1],["\u0643\u064A\u0632\u064A\u0644\u0648\u0631\u062F\u0627",44.85,65.51,148,6],["\u0631\u0623\u0633 \u0627\u0644\u062E\u064A\u0645\u0629",25.79,55.94,48,15],["\u0628\u062D\u0631 \u062F\u0627\u0631",11.59,37.39,46,6],["\u0633\u064A\u0643\u0627\u0633\u0648",11.32,-5.67,10,6],["\u0628\u064A\u0645\u0628\u0648",4.26,18.42,149,6],["\u0627\u0644\u062F\u0648\u062D\u0629",25.29,51.53,150,20],["\u0639\u0646\u0627\u0628\u0629",36.9,7.77,64,16],["\u0633\u064A\u0631\u064A\u0643\u0648\u0646\u062F\u0627",13.44,-16.68,151,6],["\u0633\u0627\u0646 \u062E\u0648\u0633\u064A\u0647",9.93,-84.08,152,6],["\u0646\u0648\u0643\u0627\u062B",42.46,59.61,137,6],["\u0643\u0646\u062C\u0647",40.68,46.36,65,6],["\u062A\u0634\u0648\u0646\u063A\u062C\u064A\u0646",41.8,129.78,153,6],["\u0646\u0627\u0646\u062A",47.22,-1.55,71,17],["\u0632\u064A\u0646\u062F\u0631",13.81,8.99,99,6],["\u0633\u064A\u0648\u062F\u0627\u062F \u062F\u064A\u0644 \u0625\u0633\u062A\u0647",-25.5,-54.65,92,6],["\u0643\u0627\u0648\u0644\u0627\u0643",14.15,-16.07,59,6],["\u0628\u0631\u063A\u0646",60.39,5.32,111,6],["\u0627\u0644\u0647\u0641\u0648\u0641",25.36,49.59,0,0],["\u0628\u0627\u062A\u0646\u0629",35.56,6.17,64,16],["\u0645\u0627\u062A\u0634\u0627\u0644\u0627",-3.26,-79.96,55,6],["\u0643\u0644\u0648\u062C \u0646\u0627\u0628\u0648\u0643\u0627",46.77,23.6,78,6],["\u0628\u0648\u0631\u062A \u0645\u0648\u0631\u0633\u0628\u064A",-9.48,147.15,154,6],["\u0635\u0641\u0627\u0642\u0633",34.74,10.76,129,18],["\u0627\u0633\u0641\u0631\u0629",40.13,70.63,155,6],["\u0644\u064A\u0648\u0628\u0644\u064A\u0627\u0646\u0627",46.05,14.51,156,6],["\u0633\u0627\u0633\u0643\u0627\u062A\u0648\u0646",52.13,-106.67,157,7],["\u0627\u0644\u062C\u0644\u0641\u0629",34.67,3.26,64,16],["\u062A\u0627\u0645\u0628\u064A\u0631\u064A",61.5,23.79,158,6],["\u0645\u0627\u062C\u0646\u0643\u0627",-15.72,46.32,96,6],["\u0628\u0644\u064A\u0645\u0648\u062B",50.37,-4.14,29,11],["\u063A\u062F\u064A\u0646\u064A\u0627",54.52,18.53,82,6],["\u0643\u064A\u0646\u064A\u0645\u0627",7.88,-11.19,124,6],["\u0647\u0648\u0628\u0627\u0631\u062A",-42.88,147.33,159,6],["\u0633\u0627\u0646\u062A \u0644\u0648\u064A\u0633",16.02,-16.49,59,6],["\u0633\u0637\u064A\u0641",36.19,5.41,64,16],["\u0628\u0631\u0628\u0631\u0629",10.44,45.01,9,6],["\u0646\u0642\u0627\u0648\u0646\u062F\u0631\u064A",7.33,13.58,97,6],["\u062C\u0648\u0631\u062C \u062A\u0648\u063A\u0646",6.8,-58.16,160,6],["\u0643\u0633\u0645\u0627\u064A\u0648",-.36,42.55,9,6],["\u062A\u0631\u0643\u0645\u064A\u0646\u0627\u0628\u0627\u062A",39.07,63.58,113,6],["\u0646\u0627\u0633\u0627\u0648",25.06,-77.34,161,6],["\u0628\u0627\u0631\u0627\u0645\u0627\u0631\u064A\u0628\u0648",5.87,-55.17,162,6],["\u0633\u0648\u0633\u0629",35.83,10.64,129,18],["\u0628\u0627\u0646\u064A\u0627 \u0644\u0648\u0643\u0627",44.78,17.21,128,6],["\u0633\u0627\u0646 \u0628\u064A\u062F\u0631\u0648 \u062F\u064A \u0645\u0627\u0643\u0648\u0631\u064A\u0633",18.45,-69.31,163,6],["\u0623\u0648\u0644\u0648",65.01,25.47,158,6],["\u0632\u064A\u063A\u0646\u0634\u0648\u0631",12.57,-16.27,59,6],["\u0633\u064A\u063A\u0648",13.44,-6.26,10,6],["\u0627\u0644\u0639\u064A\u0648\u0646",27.14,-13.19,164,6],["\u0645\u0648\u0646\u062F\u0648",8.57,16.08,95,6],["\u0628\u0631\u0627\u063A\u0627",41.55,-8.42,139,19],["\u0643\u0627\u0633\u0645\u0627",-10.21,31.18,69,6],["\u0645\u0627\u0631\u064A",37.59,61.83,113,6],["\u0635\u0644\u0627\u0644\u0629",17.02,54.09,125,9],["\u0645\u0644\u0643\u0627\u0644",9.53,31.66,76,6],["\u0643\u0648\u062F\u0648\u063A\u0648",12.25,-2.37,61,6],["\u062A\u0627\u0647\u0648\u0627",14.89,5.27,99,6],["\u0628\u0648\u0631 \u0644\u0648\u064A\u0633",-20.16,57.5,165,6],["\u062F\u064A\u0644\u064A",-8.56,125.57,119,6],["\u0633\u0628\u0647\u0627",27.04,14.43,101,1],["\u0643\u0644\u064A\u0631\u0645\u0648\u0646 \u0641\u064A\u0631\u0627\u0646",45.78,3.09,71,17],["\u0646\u0648\u0627\u0630\u064A\u0628\u0648",20.94,-17.04,105,6],["\u0637\u0628\u0631\u0642",32.09,23.95,101,1],["\u0623\u0628\u0634\u064A",13.83,20.83,95,6],["\u0633\u064A\u0627\u0645 \u0631\u064A\u0628",13.36,103.86,166,6],["\u0635\u0627\u0631\u062D",9.15,18.38,95,6],["\u0628\u0631\u0627\u064A\u0627",14.93,-23.51,167,6],["\u0641\u0631\u0627\u0646\u0633\u0641\u064A\u0644",-1.63,13.58,120,6],["\u0648\u0627\u0647\u064A\u063A\u0648\u064A\u0627",13.58,-2.42,61,6],["\u0627\u0644\u0631\u0633\u062A\u0627\u0642",23.39,57.42,125,9],["\u0633\u0648\u0643\u0648\u062F\u064A\u0647",8.98,1.13,168,6],["\u0641\u0644\u0648\u0631\u0647",40.47,19.48,144,6],["\u0628\u062E\u062A\u0627\u0631",37.84,68.78,155,6],["\u0642\u0627\u0628\u0633",33.88,10.1,129,18],["\u0627\u0644\u062F\u0627\u062E\u0644\u0629",23.68,-15.96,164,6],["\u0645\u0627\u0644\u062F\u0648\u0646\u0627\u062F\u0648",-34.9,-54.95,169,6],["\u0628\u0631\u064A\u062F\u062C \u062A\u0627\u0648\u0646",13.11,-59.62,170,6],["\u0646\u0627\u062E\u062A\u0634\u064A\u0641\u0627\u0646",39.21,45.41,65,6],["\u0627\u0644\u0639\u0642\u0628\u0629",29.53,35.01,3,2],["\u0646\u0648\u0645\u064A\u0627",-22.27,166.45,171,6],["\u062A\u0631\u0643\u0645\u0627\u0646\u0628\u0627\u0634\u064A",40.02,52.96,113,6],["\u0647\u0631\u0627\u062F\u062A\u0633 \u0643\u0631\u0627\u0644\u0648\u0641\u0647",50.21,15.83,172,6],["\u0644\u0646\u0643\u0627\u0631\u0627\u0646",38.75,48.85,65,6],["\u0645\u0627\u0648\u0646",-19.98,23.42,173,6],["\u0645\u0627\u0643\u064A\u0646\u064A",8.89,-12.04,124,6],["\u0627\u0644\u0631\u0651\u0643\u0628\u0627\u0646",33.31,38.7,3,2],["\u0631\u064A\u0641\u064A\u0631\u0627",-30.91,-55.55,169,6],["\u0641\u064A\u0644\u0647\u0644\u0645\u0633\u0647\u0627\u0641\u0646",53.55,8.1,49,6],["\u0642\u0631\u0647 \u0642\u0648\u0644",42.49,78.39,118,6],["\u0628\u0627\u0645\u0628\u0627\u0631\u064A",5.77,20.68,149,6],["\u0641\u0648\u0643\u064A\u062A",7.89,98.4,32,6],["\u0643\u0648\u0644\u0648\u0646",9.36,-79.9,174,6],["\u0633\u0648\u0641\u0627",-18.14,178.43,175,6],["\u0644\u0627\u064A",-6.72,147,154,6],["\u0628\u064A\u062E\u0627\u062A\u0634",44.82,15.87,128,6],["\u0645\u0648\u0644\u0628\u0648\u0644\u0648\u0644",-24.41,25.5,173,6],["\u0645\u0648\u0631\u0648\u0646\u064A",-11.7,43.26,176,6],["\u0633\u064A\u0647\u0627\u0646\u0648\u0643\u0641\u064A\u0644",10.61,103.53,166,6],["\u062A\u0634\u0627\u063A\u0648\u0627\u0646\u064A\u0627\u0633",10.52,-61.42,177,6],["\u0645\u062F\u064A\u0646\u0629 \u0628\u0644\u064A\u0632",17.5,-88.2,178,6],["\u0628\u0646\u062F\u0631 \u0633\u0631\u064A \u0628\u0643\u0627\u0648\u0627\u0646",4.89,114.94,179,14],["\u0643\u064A\u0641\u0629",16.62,-11.4,105,6],["\u0633\u0643\u0627\u0631\u0628\u0648\u0631\u0648",54.28,-.4,29,11],["\u0643\u0627\u064A\u064A\u0646",4.94,-52.33,180,6],["\u0627\u0644\u0646\u0639\u0645\u0629",16.62,-7.26,105,6],["\u0642\u0648\u0631\u062A\u0634\u0629",40.62,20.78,144,6],["\u0633\u0646\u062F\u0633\u0641\u0627\u0644",62.39,17.31,89,6],["\u0647\u0648\u0646\u064A\u0627\u0631\u0627",-9.43,159.95,181,6],["\u0642\u0648\u0644\u0629",40.94,24.41,131,6],["\u0644\u0632\u0627\u0628\u064A\u0645",16.27,-61.51,182,6],["\u0633\u0627\u0648 \u062A\u0648\u0645\u064A",.34,6.73,183,6],["\u0645\u0639\u0627\u0646",30.2,35.73,3,2],["\u0634\u0646\u0627\u0635",24.74,56.47,125,9],["\u062A\u0634\u0648\u064A\u0628\u0627\u0644\u0633\u0627\u0646",48.07,114.53,184,6],["\u0623\u0648\u0634\u0627\u0643\u0627\u062A\u064A",-17.79,15.7,146,6],["\u0628\u0627\u0644\u064A\u0643\u062A\u0634\u064A",42.46,76.19,118,6],["\u0646\u0627\u0631\u064A\u0646",41.43,76,118,6],["\u0623\u0648\u064A\u0633\u0648",1.61,16.05,112,6],["\u0623\u0628\u064A\u0627",-13.83,-171.77,185,6],["\u0628\u0631\u062A\u0634\u0643\u0648",44.87,18.82,186,6],["\u062C\u064A\u0646\u062A\u0634\u064A\u0646\u063A",24.43,118.32,33,6],["\u0643\u0648\u0643\u064A\u0633",42.08,20.42,144,6],["\u0628\u0627\u0641\u0648\u0633",34.78,32.42,187,6],["\u0647\u0627\u0631\u0628\u0631",4.38,-7.71,88,6],["\u0628\u0648\u064A\u0631\u062A\u0648 \u0643\u0627\u0628\u064A\u0632\u0627\u0633",14.04,-83.39,117,6],["\u062F\u062E\u064A\u0644",11.1,42.37,46,6],["\u0633\u0627\u0646 \u0628\u0627\u0648\u0644 \u0625\u0644 \u0628\u062D\u0631",35.95,14.42,188,6],["\u062E\u0631\u0648\u063A",37.49,71.55,155,6],["\u062C\u0648\u0631\u062C \u062A\u0627\u0648\u0646",19.29,-81.37,189,6],["\u0628\u0627\u0628\u064A\u062A\u064A",-17.53,-149.57,190,6],["\u0645\u0648\u062A\u0633\u0627\u0645\u0648\u062F\u0648",-12.17,44.4,176,6],["\u0627\u0644\u0646\u0627\u0642\u0648\u0631\u0629",33.12,35.14,191,1],["\u0641\u064A\u0643\u062A\u0648\u0631\u064A\u0627",-4.62,55.45,192,6],["\u062C\u0628\u064A\u0644",34.12,35.65,191,1],["\u0633\u064A\u0643\u0648\u0646\u062C",15.35,106.72,123,6],["\u0643\u0627\u0628\u0627\u0644\u0627",9.59,-11.55,193,6],["\u0644\u0648\u063A\u0627\u0646\u0641\u064A\u0644",-15.52,167.16,194,6],["\u0625\u0628\u0627\u064A",8.77,167.74,195,6],["\u0642\u0631\u064A\u0629 \u0633\u0627\u0646 \u062E\u0648\u0633\u064A\u0647",14.97,145.62,196,6],["\u0646\u0648\u0643",64.18,-51.72,197,6],["\u0643\u0648\u0631\u0648\u0631",7.34,134.47,198,6],["\u0622\u0648\u0627\u0631\u0648\u0622",-21.21,-159.78,199,6],["\u062A\u064A\u0645\u0628\u0648",10.63,-11.83,193,6],["\u062A\u0648\u0634\u0647\u0627\u0641\u0646",62.01,-6.77,200,6],["\u063A\u0627\u063A\u0631\u0627",43.28,40.27,98,6],["\u0641\u0648\u0641\u0627\u0647\u0645\u0648\u0644\u0627\u0647",-.3,73.42,201,6],["\u0628\u0627\u0646\u0633\u0627\u0646\u063A",13.43,-14.65,59,6],["\u0643\u0648\u0644 \u0647\u0648\u062F \u0641\u0648\u0634\u064A",6.62,73.07,201,6],["\u0628\u0648\u0631\u062A \u0645\u0627\u062B\u0648\u0631\u064A\u0646",-19.68,63.42,165,6],["\u062C\u064A\u0632\u0648",-8.1,156.84,181,6],["\u062B\u064A\u0646\u0627\u062F\u0647\u0648",.53,73,201,6],["\u0633\u064A\u0633\u064A\u0645\u064A\u0648\u062A",66.94,-53.67,197,6],["\u0646\u0627\u064A\u0641\u0627\u0631\u0648",5.44,73.37,201,6],["\u062C\u0648\u0631\u062C\u062A\u0627\u0648\u0646",-7.93,-14.41,202,6],["\u0648\u0631\u0632\u0627\u0628",38.77,68.82,155,6],["\u062F\u0631\u0629",12.15,42.48,135,6],["\u0623\u0628\u0648 \u0633\u0645\u0631\u0629",24.74,50.83,0,20]]};var Ss=(()=>{let i=Math.PI/180,e={makkah:[18.5,[90]],egypt:[19.5,17.5,1],league:[18,17,1],karachi:[18,18,1],dubai:[18.2,18.2,3,3,3],kuwait:[18,17.5],qatar:[18,[90]],gulf:[19.5,[90]],jordan:[18,18,0,0,5],morocco:[19,17,5,0,5],algeria:[18,17],tunisia:[18,18],turkiye:[18,17,5,4,7],indonesia:[20,18,1],singapore:[20,18,1],america:[15,15,1],moonsighting:[18,18,5,0,3],france:[12,12],portugal:[18,[77],0,0,3],russia:[16,15],tehran:[17.7,14]};function t(l){let o=l/1440-10957.5,c=(357.529+.98560028*o)*i,u=280.459+.98564736*o,h=(u+1.915*Math.sin(c)+.02*Math.sin(2*c))*i,d=(23.439-36e-8*o)*i,f=Math.atan2(Math.cos(d)*Math.sin(h),Math.cos(h))/i,m=((u-f)%360+540)%360-180,x=-((l%1440+1440)%1440)/4+180-m;return[Math.asin(Math.sin(d)*Math.sin(h))/i,((x+180)%360+360)%360-180]}function n(l,o,[c,u,h,d]){let f=Math.abs(l)/55,m=[75+c*f,75+u*f,75+h*f,75+d*f],[x,p,g,y]=m;return o<91?x+(p-x)/91*o:o<137?p+(g-p)/46*(o-91):o<183?g+(y-g)/46*(o-137):o<229?y+(g-y)/46*(o-183):o<275?g+(p-g)/46*(o-229):p+(x-p)/91*(o-275)}function s([,l,o,,c],u){let h=Math.max(-64,Math.min(64,l)),d=Sr.methods[c],[f,m,x=0,p=0,g=0]=e[d],y=u*1440+720-o*4;for(let I=0;I<2;I++)y+=(((o-t(y)[1])*-4+720)%1440+1440)%1440-720;let w=(I,N)=>{let E=y+N*360;for(let C=0;C<4;C++){let[L,V]=t(E),F=(Math.sin(I*i)-Math.sin(h*i)*Math.sin(L*i))/(Math.cos(h*i)*Math.cos(L*i));if(Math.abs(F)>1)return NaN;let z=((o-V)%360+540)%360-180;E+=(N*Math.acos(F)/i-z)*4}return E},M=w(-.833,-1),R=w(-.833,1),b=Math.abs(h-t(y+180)[0]),v=w(Math.atan(1/(1+Math.tan(b*i)))/i,1),S=M+1440-R,O=w(-f,-1),P=Array.isArray(m)?R+m[0]:w(-m,1);if(d==="moonsighting"){let I=new Date(u*864e5),N=Math.floor((I-Date.UTC(I.getUTCFullYear(),0,0))/864e5),E=new Date(Date.UTC(I.getUTCFullYear(),1,29)).getUTCMonth()===1?366:365,C=h>=0?(N+10)%E:(N-(E===366?173:172)+E)%E;h>=55&&([O,P]=[M-S/7,R+S/7]);let L=M-n(h,C,[28.65,19.44,32.74,48.1]),V=R+n(h,C,[25.6,2.05,-9.21,6.14]);O>L||(O=L),P<V||(P=V)}else{let I=N=>(Math.abs(l)>48?N/60:.5)*S;O>M-I(f)||(O=M-I(f)),!Array.isArray(m)&&!(P<R+I(m))&&(P=R+I(m))}if(d==="tehran"){let I=w(-4.5,1);if(I>R&&P>I)return[O,y+x,v+p,I,P]}return[O,y+x,v+p,R+g,P]}function r(l,o){let c=Math.floor((o+l[2]*4)/1440),u=[];for(let d of[c-1,c,c+1])s(l,d).forEach((f,m)=>u.push({at:f,prayer:m}));let h=u.findIndex(d=>d.at>o);return{last:u[h-1],next:u[h],today:s(l,c)}}function a([,l,o]){let[c,u,h]=[l*i,21.4225241*i,(39.8261818-o)*i];return(Math.atan2(Math.sin(h),Math.cos(c)*Math.tan(u)-Math.sin(c)*Math.cos(h))/i+360)%360}return{sun:t,dayAt:s,around:r,qibla:a}})();var zn=Math.PI/180,cc=[[-18,[6,9,27],[12,18,46],[22,30,66]],[-12,[11,17,46],[28,36,82],[58,60,108]],[-6,[22,34,78],[82,70,122],[206,124,92]],[-2,[38,62,116],[142,98,126],[236,150,86]],[3,[44,88,148],[150,126,134],[246,184,112]],[9,[38,94,162],[92,142,184],[232,200,150]],[25,[24,84,160],[52,124,194],[140,188,222]],[90,[18,76,156],[40,112,190],[120,176,220]]];function Gp(i){let e=1;for(;e<cc.length-1&&i>cc[e][0];)e++;let t=cc[e-1],n=cc[e],s=Math.min(1,Math.max(0,(i-t[0])/(n[0]-t[0])));return[1,2,3].map(r=>`rgb(${t[r].map((a,l)=>Math.round(a+(n[r][l]-a)*s)).join(" ")})`)}var Hp=i=>i.replace(/[\u064b-\u0652]/g,"").replace(/[أإآ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A"),Wp=([,i,e],[,t,n])=>Math.acos(Math.min(1,Math.sin(i*zn)*Math.sin(t*zn)+Math.cos(i*zn)*Math.cos(t*zn)*Math.cos((e-n)*zn)));function Xp(i,{cities:e,calm:t,hoursOf:n,nameOf:s,clockOf:r,toward:a,picked:l}){let o=i.querySelector("#lands"),c=i.querySelector("#find"),u=i.querySelector("#none"),h=i.querySelector("#locate"),d=e.map((E,C)=>C).sort((E,C)=>e[C][2]-e[E][2]),f=[],m=-1,x=(E,C,L)=>Object.assign(document.createElement(E),{className:C,textContent:L??""}),p=new IntersectionObserver(E=>E.forEach(C=>{C.isIntersecting&&I(+C.target.dataset.i)}),{root:o,rootMargin:"300px"});function g(){for(let E of d){let C=x("li",""),L=x("button","land"),V=x("div","inside");C.dataset.i=E,L.type="button",L.setAttribute("aria-expanded","false"),L.append(x("b","",e[E][0]),x("time",""),x("span","")),L.addEventListener("click",()=>N(m===E?-1:E)),C.append(L,V),f[E]=C,o.append(C),p.observe(C)}}let y=(E,C)=>{let[L,V]=Ss.sun(C),[,F,z]=e[E];return Math.asin(Math.sin(F*zn)*Math.sin(L*zn)+Math.cos(F*zn)*Math.cos(L*zn)*Math.cos((z-V)*zn))/zn},w=i.querySelector("#ribbon"),M=w.firstElementChild;function R(){let E=Math.floor(Date.now()/6e4),C=60;w.style.background=`linear-gradient(${Array.from({length:C+1},(L,V)=>Gp(y(d[Math.min(d.length-1,Math.round(V/C*d.length))],E))[1]).join(",")})`}let b=()=>{let E=o.scrollHeight||1;M.style.top=`${o.scrollTop/E*100}%`,M.style.height=`${Math.max(5,o.clientHeight/E*100)}%`};o.addEventListener("scroll",b,{passive:!0});let v=E=>{let C=w.getBoundingClientRect();O(),o.scrollTop=(E.clientY-C.top)/C.height*o.scrollHeight-o.clientHeight/2};w.addEventListener("pointerdown",E=>{w.setPointerCapture(E.pointerId),v(E)}),w.addEventListener("pointermove",E=>{w.hasPointerCapture(E.pointerId)&&v(E)});let S=0,O=()=>{cancelAnimationFrame(S),S=0};for(let E of["wheel","touchstart","keydown"])i.addEventListener(E,O,{passive:!0});function P(E){let C=o.scrollTop,L=Math.floor(Date.now()/6e4),V=d.indexOf(E),F=y(E,L);if(t)return;let z=V,k=1/0;d.forEach((q,oe)=>{let re=y(q,L),we=Math.abs(oe-V);(F<8?re>14:we>14)&&we<k&&(k=we,z=oe)});let W=f[d[z]].offsetTop-o.clientHeight/2,X=1500+Math.min(1300,k*9),Y=0;o.scrollTop=W;let se=q=>{Y||=q;let oe=Math.min(1,(q-Y)/X),re=oe<.5?4*oe**3:1-(2-2*oe)**3/2;o.scrollTop=W+(C-W)*re,S=oe<1?requestAnimationFrame(se):0};S=requestAnimationFrame(se)}function I(E){let C=f[E],L=Math.floor(Date.now()/6e4);if(C.now===L)return;C.now=L;let V=y(E,L),F=Gp(V);C.style.setProperty("--a",F[0]),C.style.setProperty("--b",F[1]),C.style.setProperty("--c",F[2]),C.classList.toggle("stars",V<-9),C.classList.toggle("sun",V>-3),C.style.setProperty("--h",`${72-Math.min(1,Math.max(0,(V+3)/55))*60}%`),C.style.setProperty("--x",`${14+E*37%60}%`);let{next:z}=Ss.around(e[E],Date.now()/6e4);C.querySelector("time").textContent=r(Date.now()/6e4,E),C.querySelector("span").textContent=`${s(z.at,z.prayer,E)} ${r(z.at,E)}`}function N(E,C){if(m>=0&&(f[m].classList.remove("open"),f[m].firstChild.setAttribute("aria-expanded","false")),m=E,E<0)return;let L=f[E],V=L.lastChild;if(I(E),!V.children.length){let F=x("ol","five"),z=x("button","act",`\u0627\u062E\u062A\u0631 ${e[E][0]}`);z.type="button",z.addEventListener("click",()=>l(E));let k=x("div","");k.append(F,x("p","",a(E)),z),V.append(k)}n(E,V.querySelector("ol")),L.classList.add("open"),L.firstChild.setAttribute("aria-expanded","true"),C?L.scrollIntoView({block:"center",behavior:"instant"}):setTimeout(()=>L.scrollIntoView({block:"nearest",behavior:t?"instant":"smooth"}),t?0:320)}return c.addEventListener("input",()=>{O();let E=Hp(c.value.trim()),C=V=>V===E||V===`\u0627\u0644${E}`?0:V.startsWith(E)||V.startsWith(`\u0627\u0644${E}`)?1:2,L=0;for(let V of d){let F=Hp(e[V][0]),z=!E||F.includes(E);f[V].hidden=!z,f[V].style.order=E?C(F):"",z&&L++}u.textContent=L?"":"\u0644\u064A\u0633\u062A \u0641\u064A \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u0627\u0628\u062D\u062B \u0639\u0646 \u0623\u0642\u0631\u0628 \u0645\u062F\u064A\u0646\u0629 \u0643\u0628\u064A\u0631\u0629 \u0625\u0644\u064A\u0643.",E?o.scrollTop=0:m>=0&&f[m].scrollIntoView({block:"center",behavior:"instant"})}),c.addEventListener("keydown",E=>{if(E.key!=="Enter")return;E.preventDefault();let C=d.filter(L=>!f[L].hidden).sort((L,V)=>(+f[L].style.order||0)-(+f[V].style.order||0))[0];C!==void 0&&c.value.trim()&&(c.blur(),N(C))}),h.addEventListener("click",()=>{if(!navigator.geolocation){u.textContent="\u0647\u0627\u062A\u0641\u0643 \u0644\u0627 \u064A\u0639\u0637\u064A \u0627\u0644\u0645\u0648\u0642\u0639 \u0644\u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629. \u0627\u062E\u062A\u0631 \u0645\u062F\u064A\u0646\u062A\u0643 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629.";return}u.textContent="\u0623\u0628\u062D\u062B \u0639\u0646 \u0623\u0642\u0631\u0628 \u0645\u062F\u064A\u0646\u0629 \u0625\u0644\u064A\u0643...",navigator.geolocation.getCurrentPosition(({coords:E})=>{let C=[0,E.latitude,E.longitude],L=0;e.forEach((V,F)=>{Wp(V,C)<Wp(e[L],C)&&(L=F)}),c.value="",c.dispatchEvent(new Event("input")),u.textContent=`\u0623\u0642\u0631\u0628 \u0645\u062F\u064A\u0646\u0629 \u0625\u0644\u064A\u0643: ${e[L][0]}`,N(L,!0)},()=>{u.textContent="\u0644\u0645 \u064A\u064F\u0633\u0645\u062D \u0628\u0627\u0644\u0645\u0648\u0642\u0639. \u0627\u062E\u062A\u0631 \u0645\u062F\u064A\u0646\u062A\u0643 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629."},{timeout:12e3,maximumAge:6e5})}),{open(E){f.length||g(),c.value="",c.dispatchEvent(new Event("input")),u.textContent="";for(let C of f)C.now=0;R(),i.showModal(),document.activeElement.blur(),N(E,!0),I(E),b(),P(E)}}}function qp(i){let e=i==="village",t=e?.11:.16,n={},s,r,a,l,o,c,u,h=null;function d(){if(r)return r.resume();r=new(window.AudioContext||window.webkitAudioContext);let x=r.sampleRate*6,p=r.createBuffer(2,x,r.sampleRate);for(let g=0;g<2;g++){let y=p.getChannelData(g),w=0;for(let M=0;M<x;M++)w=(w+.05*(Math.random()*2-1))/1.02,y[M]=w*3;for(let M=0;M<4e3;M++){let R=M/4e3;y[M]=y[M]*R+y[x-4e3+M]*(1-R)}}s=p,a=r.createGain(),a.gain.value=0,a.connect(r.destination);for(let[g,y,w,M,R,b]of e?[["lowpass",300,.5,.7,170,.06],["bandpass",760,.7,.34,420,.11],["highpass",3800,.4,.16,1200,.17]]:[["bandpass",420,.6,.8,160,.09],["bandpass",1500,1.4,.32,700,.23],["lowpass",190,.4,.55,60,.05]]){let v=r.createBufferSource(),S=r.createBiquadFilter(),O=r.createGain(),P=r.createOscillator(),I=r.createGain();v.buffer=p,v.loop=!0,v.loopEnd=(x-4e3)/r.sampleRate,S.type=g,S.frequency.value=y,S.Q.value=w,O.gain.value=M,P.frequency.value=b,I.gain.value=R,P.connect(I).connect(S.frequency),v.connect(S).connect(O).connect(a),v.start(0,Math.random()*3),P.start()}return r.resume()}let f=(x,p=1.2)=>a?.gain.setTargetAtTime(x,r.currentTime,p/3),m=!1;return{get flows(){return m},water(x){d(),m=x,f(x?t:0)},drop(x){if(!m||!r||e)return;let p=r.createOscillator(),g=r.createGain(),y=r.currentTime,w=520+Math.random()*500;p.frequency.setValueAtTime(w,y),p.frequency.exponentialRampToValueAtTime(w*2.1,y+.07),g.gain.setValueAtTime(x?.05:.02,y),g.gain.exponentialRampToValueAtTime(1e-4,y+.16),p.connect(g).connect(r.destination),p.start(y),p.stop(y+.2)},step(x,p){if(!m||!r||!s)return;let g=r.currentTime+.01;for(let[y,w,M,R,b]of[[0,150+30*x,.9,1.5,.09],[.035,900+260*Math.random(),.7,.42*(1-p*.6),.1],[.05,3300+900*Math.random(),.6,.22+.55*p,.13+.14*p]]){let v=r.createBufferSource(),S=r.createBiquadFilter(),O=r.createGain(),P=r.createStereoPanner?.();v.buffer=s,S.type="bandpass",S.frequency.value=w,S.Q.value=M,O.gain.setValueAtTime(1e-4,g+y),O.gain.linearRampToValueAtTime(R*.5,g+y+.014),O.gain.exponentialRampToValueAtTime(1e-4,g+y+b),v.connect(S).connect(O),P?(P.pan.value=x?.18:-.18,O.connect(P).connect(r.destination)):O.connect(r.destination),v.start(g+y,Math.random()*5),v.stop(g+y+b+.05)}},get playing(){return!!o&&!o.paused},adhan(x){if(!o){d(),o=new Audio("/adhan.mp3");try{l=r.createAnalyser(),l.fftSize=512,c=new Uint8Array(l.fftSize),r.createMediaElementSource(o).connect(l),l.connect(r.destination)}catch{l=null}o.addEventListener("play",()=>{m&&f(.04),x(!0)});for(let p of["pause","ended","error"])o.addEventListener(p,()=>{m&&f(t),x(!1)})}r.resume(),o.paused?(o.currentTime=0,o.play().catch(()=>x(!1))):o.pause()},hush(){o?.pause()},async voice(x,p=0){let g=n[x]??=new Audio(`/friends/${x}.mp3`);if(!g.ear&&r){g.ear=r.createAnalyser(),g.ear.fftSize=512;let y=r.createStereoPanner?.();r.createMediaElementSource(g).connect(g.ear),y?(y.pan.value=p,g.ear.connect(y).connect(r.destination)):g.ear.connect(r.destination)}if(!r)return!1;await r.resume(),g.currentTime=0;try{await g.play()}catch{return!1}return h=g,m&&f(t*.35),await new Promise(y=>{g.onended=g.onpause=g.onerror=y}),h===g&&(h=null),m&&f(t),!0},quiet(){h?.pause()},wake:()=>{try{d()}catch{}},saying(){if(!h?.ear)return null;let x=u??=new Uint8Array(512);h.ear.getByteTimeDomainData(x);let p=0;for(let g of x)p+=(g-128)**2;return{at:h.duration?h.currentTime/h.duration:0,loud:Math.min(1,Math.sqrt(p/x.length)/22)}},level(){if(!l||o.paused)return 0;l.getByteTimeDomainData(c);let x=0;for(let p of c)x+=(p-128)**2;return Math.min(1,Math.sqrt(x/c.length)/42)}}}var Yp={"ground-asr":.324,"ground-dhuhr":.47,"ground-fajr":.134,"ground-isha":.119,"ground-maghrib":.197,"ground-shuruq":.386,"wall-asr":1.787,"wall-dhuhr":1.269,"wall-fajr":1.306,"wall-isha":2.365,"wall-maghrib":1.935,"wall-shuruq":1.226};var Ue=i=>document.getElementById(i),br=document.documentElement,wr=matchMedia("(prefers-reduced-motion: reduce)").matches,Qy=Math.min(screen.width,innerWidth)<860,Jp=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Uh=i=>new Promise(e=>setTimeout(e,i)),Ri=qp("village"),Vn=Vp(Ti,{calm:wr,far:za}),jp=0,Gn=()=>{jp=performance.now()+1500},wt=Tp(Ue("river"),{make:zp,hours:Ph,Name:kp,village:!0,small:Qy,calm:wr,logo:AQIM.logo,names:AQIM.names,scales:Yp,pages:[1,2,293,294,603,604].map(i=>`/img/page-${i}.webp`),onload:i=>{Ue("fill").style.setProperty("--k",i),Gn()}}),Zp=()=>{br.classList.add("plain"),br.classList.remove("waiting")};wt?wt.onlost=Zp:Zp();var Qp=[...document.querySelectorAll(".stop")],em=[...document.querySelectorAll("#hours a")],tm=[...document.querySelectorAll("#road a")],Yi=[...document.querySelectorAll("#heads p")],Wa=[],Fh=0;function fc(){Wa=Qp.map(i=>{let e=i.getBoundingClientRect();return[e.top+scrollY,e.bottom+scrollY]}),Fh=Ue("more").getBoundingClientRect().top+scrollY}var Oh=()=>{let i=scrollY+innerHeight*.5,e=0;for(;e<Wa.length-1&&i>=Wa[e][1];)e++;return e},e1=(i,e)=>scrollTo({top:i?Wa[i][0]+2:0,behavior:wr||e?"auto":"smooth"}),nm=1,Ar=!1,ka=0,Lh=0,uc=0,$p=0,Nh=-1;function im(i){if(requestAnimationFrame(im),document.hidden){ka=0;return}let e=(ka?Math.min(.05,(i-ka)/1e3):1/60)*nm,t=i-ka;ka=i,Lh||=i,Vn.go(Oh()),Ar||Vn.tick(e),!(scrollY>Fh+innerHeight*.1||!wt||Ar)&&(!wr||i<jp)&&(wt.frame(Vn,wr?12:(i-Lh)/1e3+4,e),i-Lh>2500&&t<200&&(uc=uc*.94+t*.06,++$p>70&&uc>27&&($p=0,uc=16,wt.lighten()))),t1()}function t1(){let i=Vn.stop;Qp.forEach((e,t)=>{let n=t===i?Vn.words:0,s=e.firstElementChild;e.seen!==n&&(e.seen=n,s.style.opacity=n,s.style.visibility=n>.02?"visible":"hidden",s.style.translate=n<1&&n>0?`0 ${(1-n)*14}px`:"none")}),i!==Nh&&(Nh===4&&u1(),Nh=i,br.dataset.at=i,em.forEach((e,t)=>{t===i?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")})),wt&&(i===4&&Vn.words>.6&&(!kh&&wt.settled()&&pc(),c1()),i===za&&tm.forEach((e,t)=>{let n=wt.seen(t+1);e.style.transform=`translate(${n.x}px,${n.y}px)`,e.classList.toggle("on",n.on&&Vn.words>0)})),Ue("road").style.visibility=i===za?"visible":"hidden",Ue("heads").style.visibility=i===4&&Vn.words>.3?"visible":"hidden",br.classList.toggle("past",scrollY>Fh-innerHeight*.4)}addEventListener("scroll",Gn,{passive:!0});addEventListener("resize",()=>{fc(),wt?.resize(),Gn()});new ResizeObserver(fc).observe(document.body);fc();Vn.jump(Oh());addEventListener("pointermove",i=>{wt&&i.pointerType==="mouse"&&wt.aim(i.clientX,i.clientY)},{passive:!0});[...em.map((i,e)=>[i,e]),...tm.map((i,e)=>[i,e+1])].forEach(([i,e])=>i.addEventListener("click",t=>{t.preventDefault(),e1(e)}));wt?.step((i,e)=>Ri.step(i,e));Ue("water").addEventListener("click",()=>{Ri.water(!Ri.flows),Ue("water").setAttribute("aria-pressed",String(Ri.flows))});var n1=["\u0627\u0644\u0641\u062C\u0631","\u0627\u0644\u0638\u0647\u0631","\u0627\u0644\u0639\u0635\u0631","\u0627\u0644\u0645\u063A\u0631\u0628","\u0627\u0644\u0639\u0634\u0627\u0621"],Zi=Sr.cities,i1=Sr.zones.indexOf(Intl.DateTimeFormat().resolvedOptions().timeZone),Tr=Math.max(0,Zi.findIndex(i=>i[3]===i1)),Va=null,Bh=(i,e,t=Tr)=>e===1&&new Date((i+Zi[t][2]*4)*6e4).getUTCDay()===5?"\u0627\u0644\u062C\u0645\u0639\u0629":n1[e],sm=(i,e=Tr)=>new Date(i*6e4).toLocaleTimeString("ar-EG-u-nu-latn",{timeZone:Sr.zones[Zi[e][3]],hour:"numeric",minute:"2-digit"});function rm(i,e){let{next:t,today:n}=Ss.around(Zi[i],Date.now()/6e4);return e.replaceChildren(...n.map((s,r)=>{let a=document.createElement("li");return a.textContent=Bh(s,r,i),a.append(Object.assign(document.createElement("b"),{textContent:sm(s,i)})),Math.abs(s-t.at)<1&&(a.className="on"),a})),t}function am(){Va=rm(Tr,Ue("five")),Ue("which").textContent=Bh(Va.at,Va.prayer)}var om=i=>i===0?"\u0623\u0646\u062A \u0641\u064A \u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629\u060C \u0648\u0627\u0644\u0643\u0639\u0628\u0629 \u0623\u0645\u0627\u0645\u0643":`\u0627\u0644\u0642\u0628\u0644\u0629 \u0639\u0644\u0649 ${Math.round(Ss.qibla(Zi[i]))} \u062F\u0631\u062C\u0629 \u0645\u0646 \u0627\u0644\u0634\u0645\u0627\u0644`;function lm(i){Tr=i,Ue("chosen").textContent=Zi[i][0],Ue("needle").style.transform=`rotate(${Ss.qibla(Zi[i])}deg)`,Ue("bearing").textContent=om(i),am(),cm()}function cm(){let i=Math.ceil(Va.at*60-Date.now()/1e3);i<=0&&(am(),i=Math.ceil(Va.at*60-Date.now()/1e3));let e=t=>String(t).padStart(2,"0");Ue("clock").textContent=`${Math.floor(i/3600)}:${e(Math.floor(i/60)%60)}:${e(i%60)}`}lm(Tr);setInterval(cm,1e3);Ue("hear").addEventListener("click",()=>Ri.adhan(i=>{Ue("hear").textContent=i?"\u0623\u0648\u0642\u0641 \u0627\u0644\u0623\u0630\u0627\u0646":"\u0627\u0633\u0645\u0639 \u0627\u0644\u0623\u0630\u0627\u0646"}));var s1=Xp(Ue("skies"),{cities:Zi,calm:wr,hoursOf:rm,nameOf:Bh,clockOf:sm,toward:om,picked:i=>{lm(i),Ue("skies").close()}});Ue("city").addEventListener("click",()=>{Ar=!0,s1.open(Tr)});Ue("skies").addEventListener("close",()=>{Ar=!1,Gn()});for(let i of document.querySelectorAll("[data-how]"))i.addEventListener("click",()=>{let e=Ue(`how-${i.dataset.how}`);e.showModal(),e.scrollTop=0});for(let i of document.querySelectorAll("[data-close]"))i.addEventListener("click",()=>i.closest("dialog").close());for(let i of document.querySelectorAll(".how-it"))i.addEventListener("click",e=>{e.target===i&&i.close()});var r1=["\u0627\u0644\u0641\u0627\u062A\u062D\u0629 \u0648\u0623\u0648\u0644 \u0627\u0644\u0628\u0642\u0631\u0629","\u0622\u062E\u0631 \u0627\u0644\u0625\u0633\u0631\u0627\u0621 \u0648\u0623\u0648\u0644 \u0627\u0644\u0643\u0647\u0641","\u0645\u0646 \u0627\u0644\u0643\u0627\u0641\u0631\u0648\u0646 \u0625\u0644\u0649 \u0627\u0644\u0646\u0627\u0633"],Dh=[1,2,293,294,603,604],ws=0,Xi=0;function um(i){i<0||i>2||wt&&!wt.turn(i)||(ws=i,Ue("where").textContent=r1[ws],Ue("before").disabled=ws===0,Ue("after").disabled=ws===2,Gn())}Ue("before").addEventListener("click",()=>um(ws-1));Ue("after").addEventListener("click",()=>um(ws+1));Ue("before").disabled=!0;var Ga=Ue("reader");function zh(i){Xi=Jp(i,0,5),Ue("sheet").src=`/img/page-${Dh[Xi]}.webp`,Ue("sheet").alt=`\u0627\u0644\u0635\u0641\u062D\u0629 ${Dh[Xi]} \u0645\u0646 \u0645\u0635\u062D\u0641 \u0627\u0644\u062A\u0637\u0628\u064A\u0642`,Ue("word").hidden=Dh[Xi]!==293,Ue("sense").hidden=!0,Ue("word").setAttribute("aria-expanded","false"),Ue("prev").disabled=Xi===0,Ue("next").disabled=Xi===5}Ue("enlarge").addEventListener("click",()=>{zh(ws*2),Ga.showModal()});Ue("prev").addEventListener("click",()=>zh(Xi-1));Ue("next").addEventListener("click",()=>zh(Xi+1));Ue("shut").addEventListener("click",()=>Ga.close());Ga.addEventListener("click",i=>{i.target===Ga&&Ga.close()});Ue("word").addEventListener("click",()=>{Ue("sense").hidden=!Ue("sense").hidden,Ue("word").setAttribute("aria-expanded",String(!Ue("sense").hidden))});var dc=AQIM.adhkar.map(()=>0),qi=2,a1=i=>i===1?"\u0645\u0631\u0629":i===2?"\u0645\u0631\u062A\u0627\u0646":i<=10?"\u0645\u0631\u0627\u062A":"\u0645\u0631\u0629";function hm(){let i=AQIM.adhkar[qi][4],e=i-dc[qi];Ue("rest").textContent=e||"\u2713",Ue("tell").textContent=e?e===i?`${a1(e)}\u060C \u0627\u0644\u0645\u0633 \u0644\u062A\u0639\u062F\u0651`:"\u0628\u0642\u064A":"\u062A\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647",Ue("bead").setAttribute("aria-label",e?`\u0633\u0628\u0651\u062D\u060C \u0628\u0642\u064A ${e}`:"\u062A\u0645\u0651\u060C \u0627\u0628\u062F\u0623 \u0645\u0646 \u062C\u062F\u064A\u062F")}function dm(i){qi=i;let[,,,e,,t]=AQIM.adhkar[i];Ue("text").textContent=e,Ue("text").classList.toggle("long",e.length>90),Ue("note").textContent=t,Ue("door").value=i,hm()}Ue("door").append(...AQIM.adhkar.map(([,i],e)=>new Option(i,e)));Ue("door").addEventListener("change",()=>dm(+Ue("door").value));Ue("bead").addEventListener("click",()=>{dc[qi]=(dc[qi]+1)%(AQIM.adhkar[qi][4]+1),navigator.vibrate?.(dc[qi]===AQIM.adhkar[qi][4]?60:12),wt?.count(),hm(),Gn()});dm(2);var Kp=["\u0623\u062D\u0645\u062F","\u062E\u0627\u0644\u062F","\u0639\u0645\u0631"],o1={salam:[0,"\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645 \u0648\u0631\u062D\u0645\u0629 \u0627\u0644\u0644\u0647. \u062D\u064A\u0651\u0627\u0643 \u0627\u0644\u0644\u0647\u060C \u0627\u062C\u0644\u0633 \u0645\u0639\u0646\u0627.",5],wird:[1,"\u0647\u0644 \u0623\u062A\u0645\u0645\u062A\u064E \u0648\u0631\u062F\u0643 \u0627\u0644\u064A\u0648\u0645\u061F",1.9],done:[2,"\u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647\u060C \u062A\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647 \u0645\u0646\u0643.",2.2],left:[1,"\u0644\u0627 \u0628\u0623\u0633\u060C \u0627\u0642\u0631\u0623 \u0639\u0644\u0649 \u0645\u0647\u0644\u0643\u060C \u0648\u0646\u062D\u0646 \u0645\u0639\u0643.",3.1],kahf:[2,"\u0646\u062C\u062A\u0645\u0639 \u0639\u0644\u0649 \u0633\u0648\u0631\u0629 \u0627\u0644\u0643\u0647\u0641 \u064A\u0648\u0645 \u0627\u0644\u062C\u0645\u0639\u0629\u061F",2.9],yes:[0,"\u0646\u0639\u0645\u060C \u0628\u0639\u062F \u0627\u0644\u0641\u062C\u0631 \u0625\u0646 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647.",2.4],remind:[2,"\u0623\u0628\u0634\u0631\u060C \u0633\u0623\u0630\u0643\u0651\u0631\u0643 \u0625\u0646 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647.",2.1],bye:[0,"\u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647 \u0641\u064A\u0643\u0645. \u0647\u0643\u0630\u0627 \u0645\u062C\u0644\u0633\u0646\u0627\u060C \u0646\u0642\u0631\u0623 \u0648\u0631\u062F\u0646\u0627\u060C \u0648\u064A\u0633\u0623\u0644 \u0628\u0639\u0636\u0646\u0627 \u0639\u0646 \u0628\u0639\u0636.",7]},l1=[0,-.35,.3],kh=!1,Ha=0,kn=null;function hc(i){Ue("say").replaceChildren(...i.map(([e,t])=>{let n=Object.assign(document.createElement("button"),{type:"button",textContent:e});return n.addEventListener("click",()=>{Ri.wake(),Ue("say").replaceChildren(),t()}),n}))}async function bs(i,e){let[t,n,s]=o1[i],r=n.split(" ");Yi.forEach((l,o)=>{l.classList.toggle("on",o===t)}),Yi[t].replaceChildren(Object.assign(document.createElement("b"),{textContent:Kp[t]}),...r.flatMap(l=>[Object.assign(document.createElement("span"),{textContent:l})," "])),Ue("heard").textContent=`${Kp[t]}: ${n}`,kn={who:t,words:[...Yi[t].querySelectorAll("span")],since:performance.now(),long:s};let a=await Ri.voice(i,l1[t]).catch(()=>!1);return e!==Ha||(a||await Uh(Math.max(0,s*1e3-(performance.now()-kn.since))),e!==Ha)?!1:(kn.words.forEach(l=>l.classList.add("on")),kn=null,wt?.speak(-1,0),await Uh(350),e===Ha)}function c1(){for(let n=0;n<3;n++){let s=wt.over(n);s&&(Yi[n].style.transform=`translate(${Jp(s.x,Yi[n].offsetWidth/2+12,innerWidth-Yi[n].offsetWidth/2-12)}px,${Math.max(s.y,120)}px) translate(-50%,-100%)`)}if(!kn)return;let i=Ri.saying(),e=(performance.now()-kn.since)/1e3,t=i?i.at:e/kn.long;kn.words.forEach((n,s)=>{t*1.06>=s/kn.words.length&&n.classList.add("on")}),wt.speak(kn.who,i?i.loud:.35+.35*Math.abs(Math.sin(e*9)))}async function pc(){kh=!0;let i=++Ha;if(hc([]),!await bs("salam",i)||!await bs("wird",i))return;let e=async n=>{!await bs(n,i)||!await bs("kahf",i)||hc([["\u0646\u0639\u0645\u060C \u0646\u062C\u062A\u0645\u0639 \u0639\u0644\u064A\u0647\u0627",()=>t("yes")],["\u0630\u0643\u0651\u0631\u0646\u064A \u064A\u0627 \u0639\u0645\u0631",()=>t("remind")]])},t=async n=>{!await bs(n,i)||!await bs("bye",i)||hc([["\u0627\u062C\u0644\u0633 \u0645\u0639\u0647\u0645 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649",pc]])};hc([["\u0623\u062A\u0645\u0645\u062A\u0647 \u0648\u0627\u0644\u062D\u0645\u062F \u0644\u0644\u0647",()=>e("done")],["\u0628\u0642\u064A\u062A \u0644\u064A \u0635\u0641\u062D\u062A\u0627\u0646",()=>e("left")]])}function u1(){Ha++,kh=!1,kn=null,Ri.quiet(),wt?.speak(-1,0),Yi.forEach(i=>i.classList.remove("on"))}wt||(Yi.forEach(i=>i.remove()),pc());var Ei=0;function Xa(i,e=1){Ei=(i+AQIM.names.length)%AQIM.names.length;let[,t,n]=AQIM.names[Ei];Ue("name").textContent=t,Ue("brief").textContent=n,Ue("brief").classList.toggle("long",n.length>170),wt?.choose(Ei,e),wt||(Ue("sky").textContent=AQIM.names[Ei][0]),Gn()}Xa(0);Ue("earlier").addEventListener("click",()=>Xa(Ei-1,-1));Ue("later").addEventListener("click",()=>Xa(Ei+1,1));{let i=Ue("sky"),e=null;i.addEventListener("pointerdown",t=>{e=[t.clientX,t.clientY]}),i.addEventListener("pointerup",t=>{if(!e)return;let n=t.clientX-e[0],s=t.clientY-e[1];e=null,Math.abs(n)>40&&Math.abs(n)>Math.abs(s)?Xa(Ei+(n>0?1:-1),n>0?1:-1):Math.abs(n)+Math.abs(s)<12&&Xa(Ei+1)}),Ue("all").addEventListener("click",()=>{let t=Ue("grid");t.children.length||t.append(...AQIM.names.map(([n,s,r])=>{let a=document.createElement("li"),l=(c,u,h)=>Object.assign(document.createElement(c),{className:u,textContent:h}),o=l("i","",n);return o.setAttribute("aria-hidden","true"),a.append(o,l("h3","",s),l("p","",r)),a})),Ue("names").showModal(),Ar=!0,t.children[Ei].scrollIntoView({block:"center"})}),Ue("names").addEventListener("close",()=>{Ar=!1,Gn()})}if(wt){requestAnimationFrame(im);let i=document.fonts?document.fonts.load("40px Names",AQIM.names[0][0]).catch(()=>{}):Promise.resolve();wt.ready.then(async()=>{await Promise.race([i,Uh(4e3)]),wt.letters(),fc(),Gn(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),br.classList.remove("waiting");for(let e of[1,2,3,4,5])await wt.ask(e).then(Gn);await wt.rest(),Gn()}),setTimeout(()=>br.classList.remove("waiting"),15e3)}location.hash==="#debug"&&(window.aqim={set warp(i){nm=i},world:wt,walker:Vn,go:i=>{scrollTo({top:Wa[i][0]+2,behavior:"instant"}),Vn.jump(i)},wanted:Oh,say:bs,meet:pc});})();
