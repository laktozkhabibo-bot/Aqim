(()=>{var jh=0,Wl=1,Qh=2;var Sr=1,eu=2,Es=3,bi=0,Xt=1,yt=2,si=0,Cs=1,Kt=2,Xl=3,ql=4,Rs=5;var Yi=100,tu=101,nu=102,iu=103,su=104,Ps=200,ru=201,au=202,ou=203,Yl=204,$l=205,lu=206,cu=207,Is=208,hu=209,uu=210,du=211,fu=212,pu=213,mu=214,Ma=0,Sa=1,ba=2,ms=3,wa=4,Aa=5,Ta=6,Ea=7,Zl=0,gu=1,vu=2,sn=0,Jl=1,Kl=2,jl=3,Ql=4,ec=5,tc=6,nc=7;var ic=300,ri=301,wi=302,br=303,wr=304,zi=1e3,Un=1001,Ca=1002,Et=1003,so=1004;var sc=1005;var bt=1006,xu=1007;var ai=1008;var pn=1009,rc=1010,ac=1011,Ls=1012,ro=1013,En=1014,tn=1015,jt=1016,ao=1017,oo=1018,$i=1020,oc=35902,lc=35899,cc=1021,hc=1022,Cn=1023,On=1026,Hn=1027,Ns=1028,lo=1029,Ai=1030,co=1031;var ho=1033,Ar=33776,Tr=33777,Er=33778,Cr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,vo=37492,xo=37496,_o=37488,yo=37489,Rr=37490,Mo=37491,So=37808,bo=37809,wo=37810,Ao=37811,To=37812,Eo=37813,Co=37814,Ro=37815,Po=37816,Io=37817,Lo=37818,No=37819,Do=37820,Uo=37821,Fo=36492,Oo=36494,Bo=36495,zo=36283,ko=36284,Pr=36285,Vo=36286;var Qs=2300,Ra=2301,xa=2302,Nl=2303,Dl=2400,Ul=2401,Fl=2402;var _u=3200;var uc=0,yu=1,oi="",Gt="srgb",Qn="srgb-linear",er="linear",xt="srgb";var _a=7680;var Mu=519,Su=512,bu=513,wu=514,dc=515,Au=516,Tu=517,fc=518,pc=519,Eu=35044;var mc="300 es",gn=2e3,tr=2001;function vf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xf.Float16Array=Float16Array);function _f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){let i=gs("canvas");return i.style.display="block",i}var ph={},vs=null;function gc(...i){let e="THREE."+i.shift();vs?vs("log",e,...i):console.log(e,...i)}function Ru(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Ru(i);let e="THREE."+i.shift();if(vs)vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Ru(i);let e="THREE."+i.shift();if(vs)vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fn(...i){let e=i.join(" ");e in ph||(ph[e]=!0,Ke(...i))}function Pu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Iu={[Ma]:Ma,[ba]:Ta,[wa]:wa,[ms]:Aa,[Sa]:Sa,[Ta]:ba,[Ea]:Ea,[Aa]:ms},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,Pa=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function yf(i,e){return(i%e+e)%e}function ll(i,e,t){return(1-t)*i+t*e}function Go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],v=r[a+2],y=r[a+3];if(f!==y||l!==h||c!==p||u!==v){let d=l*h+c*p+u*v+f*y;d<0&&(h=-h,p=-p,v=-v,y=-y,d=-d);let m=1-o;if(d<.9995){let _=Math.acos(d),A=Math.sin(_);m=Math.sin(m*_)/A,o=Math.sin(o*_)/A,l=l*m+h*o,c=c*m+p*o,u=u*m+v*o,f=f*m+y*o}else{l=l*m+h*o,c=c*m+p*o,u=u*m+v*o,f=f*m+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+u*f+l*p-c*h,e[t+1]=l*v+u*h+c*f-o*p,e[t+2]=c*v+u*p+o*h-l*f,e[t+3]=u*v-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*v,this._y=c*p*f-h*u*v,this._z=c*u*v+h*p*f,this._w=c*u*f-h*p*v;break;case"YXZ":this._x=h*u*f+c*p*v,this._y=c*p*f-h*u*v,this._z=c*u*v-h*p*f,this._w=c*u*f+h*p*v;break;case"ZXY":this._x=h*u*f-c*p*v,this._y=c*p*f+h*u*v,this._z=c*u*v+h*p*f,this._w=c*u*f-h*p*v;break;case"ZYX":this._x=h*u*f-c*p*v,this._y=c*p*f+h*u*v,this._z=c*u*v-h*p*f,this._w=c*u*f+h*p*v;break;case"YZX":this._x=h*u*f+c*p*v,this._y=c*p*f+h*u*v,this._z=c*u*v-h*p*f,this._w=c*u*f-h*p*v;break;case"XZY":this._x=h*u*f-c*p*v,this._y=c*p*f-h*u*v,this._z=c*u*v+h*p*f,this._w=c*u*f+h*p*v;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new O,mh=new zn,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],v=n[8],y=s[0],d=s[3],m=s[6],_=s[1],A=s[4],S=s[7],E=s[2],b=s[5],g=s[8];return r[0]=a*y+o*_+l*E,r[3]=a*d+o*A+l*b,r[6]=a*m+o*S+l*g,r[1]=c*y+u*_+f*E,r[4]=c*d+u*A+f*b,r[7]=c*m+u*S+f*g,r[2]=h*y+p*_+v*E,r[5]=h*d+p*A+v*b,r[8]=h*m+p*S+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,v=t*f+n*h+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=f*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new nt,gh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){let i={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qn]:{primaries:e,whitePoint:n,transfer:er,toXYZ:gh,fromXYZ:vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:gh,fromXYZ:vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var ut=bf();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,Ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=gs("canvas")),Qi.width=e.width,Qi.height=e.height;let s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wf=0,xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ul(s[a].image)):r.push(ul(s[a]))}else r=ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Af=0,dl=new O,Jt=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=bt,a=ai,o=Cn,l=pn,c=i.DEFAULT_ANISOTROPY,u=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Ds(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=ic;Jt.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],v=l[9],y=l[2],d=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(v-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(v+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(p+1)/2,E=(m+1)/2,b=(u+h)/4,g=(f+y)/4,w=(v+d)/4;return A>S&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=g/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((d-v)*(d-v)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(d-v)/_,this.y=(f-y)/_,this.z=(h-u)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,f,h,p,v,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,p,v,y,d)}set(e,t,n,s,r,a,o,l,c,u,f,h,p,v,y,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=v,m[11]=y,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*f,v=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+v*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=v+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,v=c*u,y=c*f;t[0]=h+y*o,t[4]=v*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,v=c*u,y=c*f;t[0]=h-y*o,t[4]=-a*f,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*f,v=o*u,y=o*f;t[0]=l*u,t[4]=v*c-p,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,v=o*l,y=o*c;t[0]=l*u,t[4]=y-h*f,t[8]=v*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+v,t[10]=h-y*f}else if(e.order==="XZY"){let h=a*l,p=a*c,v=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=a*u,t[9]=p*f-v,t[2]=v*f-p,t[6]=o*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tf,e,Ef)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ui.crossVectors(n,ln),ui.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ui.crossVectors(n,ln)),ui.normalize(),Gr.crossVectors(ln,ui),s[0]=ui.x,s[4]=Gr.x,s[8]=ln.x,s[1]=ui.y,s[5]=Gr.y,s[9]=ln.y,s[2]=ui.z,s[6]=Gr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],v=n[2],y=n[6],d=n[10],m=n[14],_=n[3],A=n[7],S=n[11],E=n[15],b=s[0],g=s[4],w=s[8],D=s[12],C=s[1],R=s[5],U=s[9],P=s[13],F=s[2],z=s[6],H=s[10],B=s[14],V=s[3],k=s[7],W=s[11],te=s[15];return r[0]=a*b+o*C+l*F+c*V,r[4]=a*g+o*R+l*z+c*k,r[8]=a*w+o*U+l*H+c*W,r[12]=a*D+o*P+l*B+c*te,r[1]=u*b+f*C+h*F+p*V,r[5]=u*g+f*R+h*z+p*k,r[9]=u*w+f*U+h*H+p*W,r[13]=u*D+f*P+h*B+p*te,r[2]=v*b+y*C+d*F+m*V,r[6]=v*g+y*R+d*z+m*k,r[10]=v*w+y*U+d*H+m*W,r[14]=v*D+y*P+d*B+m*te,r[3]=_*b+A*C+S*F+E*V,r[7]=_*g+A*R+S*z+E*k,r[11]=_*w+A*U+S*H+E*W,r[15]=_*D+A*P+S*B+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],v=e[3],y=e[7],d=e[11],m=e[15],_=l*p-c*h,A=o*p-c*f,S=o*h-l*f,E=a*p-c*u,b=a*h-l*u,g=a*f-o*u;return t*(y*_-d*A+m*S)-n*(v*_-d*E+m*b)+s*(v*A-y*E+m*g)-r*(v*S-y*b+d*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],v=e[12],y=e[13],d=e[14],m=e[15],_=t*o-n*a,A=t*l-s*a,S=t*c-r*a,E=n*l-s*o,b=n*c-r*o,g=s*c-r*l,w=u*y-f*v,D=u*d-h*v,C=u*m-p*v,R=f*d-h*y,U=f*m-p*y,P=h*m-p*d,F=_*P-A*U+S*R+E*C-b*D+g*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return e[0]=(o*P-l*U+c*R)*z,e[1]=(s*U-n*P-r*R)*z,e[2]=(y*g-d*b+m*E)*z,e[3]=(h*b-f*g-p*E)*z,e[4]=(l*C-a*P-c*D)*z,e[5]=(t*P-s*C+r*D)*z,e[6]=(d*S-v*g-m*A)*z,e[7]=(u*g-h*S+p*A)*z,e[8]=(a*U-o*C+c*w)*z,e[9]=(n*C-t*U-r*w)*z,e[10]=(v*b-y*S+m*_)*z,e[11]=(f*S-u*b-p*_)*z,e[12]=(o*D-a*R-l*w)*z,e[13]=(t*R-n*D+s*w)*z,e[14]=(y*A-v*E-d*_)*z,e[15]=(u*E-f*A+h*_)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,v=r*f,y=a*u,d=a*f,m=o*f,_=l*c,A=l*u,S=l*f,E=n.x,b=n.y,g=n.z;return s[0]=(1-(y+m))*E,s[1]=(p+S)*E,s[2]=(v-A)*E,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(h+m))*b,s[6]=(d+_)*b,s[7]=0,s[8]=(v+A)*g,s[9]=(d-_)*g,s[10]=(1-(h+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,u=1/o,f=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=gn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===gn)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===tr)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===gn)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===tr)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},es=new O,Mn=new _t,Tf=new O(0,0,0),Ef=new O(1,1,1),ui=new O,Gr=new O,ln=new O,xh=new _t,_h=new zn,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cf=0,yh=new O,ts=new zn,Yn=new _t,Hr=new O,Ws=new O,Rf=new O,Pf=new zn,Mh=new O(1,0,0),Sh=new O(0,1,0),bh=new O(0,0,1),wh={type:"added"},If={type:"removed"},ns={type:"childadded",child:null},fl={type:"childremoved",child:null},pl=!0,ml=!0,un=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new mi,n=new zn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new nt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ws,Hr,this.up):Yn.lookAt(Hr,Ws,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Yn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wh),ns.child=e,this.dispatchEvent(ns),ns.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(If),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wh),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,Rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=e}};un.DEFAULT_UP=new O(0,1,0);var Pt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lf={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,n),m=this._getHandJoint(c,y);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&h>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Di={h:0,s:0,l:0};function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=yf(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gl(a,r,e+1/3),this.g=gl(a,r,e),this.b=gl(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return ut.workingToColorSpace(Zt.copy(this),e),Math.round(rt(Zt.r*255,0,255))*65536+Math.round(rt(Zt.g*255,0,255))*256+Math.round(rt(Zt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Gt){ut.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Di),Sn.s===0&&(Sn.h=Di.h),Di.s===0&&(Di.h=Sn.h);let n=ll(Sn.h,Di.h,t),s=ll(Sn.s,Di.s,t),r=ll(Sn.l,Di.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new dt;dt.NAMES=Lu;var gi=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new O,$n=new O,vl=new O,Zn=new O,is=new O,ss=new O,Ah=new O,xl=new O,_l=new O,yl=new O,Ml=new pt,Sl=new pt,bl=new pt,ir=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),$n.subVectors(n,t),vl.subVectors(e,t);let a=bn.dot(bn),o=bn.dot($n),l=bn.dot(vl),c=$n.dot($n),u=$n.dot(vl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,v=(a*u-o*l)*h;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),$n.subVectors(e,t),bn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),bn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,n),ss.subVectors(r,n),xl.subVectors(e,n);let l=is.dot(xl),c=ss.dot(xl);if(l<=0&&c<=0)return t.copy(n);_l.subVectors(e,s);let u=is.dot(_l),f=ss.dot(_l);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(is,a);yl.subVectors(e,r);let p=is.dot(yl),v=ss.dot(yl);if(v>=0&&p<=v)return t.copy(r);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(ss,o);let d=u*v-p*f;if(d<=0&&f-u>=0&&p-v>=0)return Ah.subVectors(r,s),o=(f-u)/(f-u+(p-v)),t.copy(s).addScaledVector(Ah,o);let m=1/(d+y+h);return a=y*m,o=h*m,t.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xs),Xr.subVectors(this.max,Xs),rs.subVectors(e.a,Xs),as.subVectors(e.b,Xs),os.subVectors(e.c,Xs),!wl(Nf,rs,as,os,Xr)))return!1;di.subVectors(as,rs),fi.subVectors(os,as),Ui.subVectors(rs,os);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ui.z,Ui.y,di.z,0,-di.x,fi.z,0,-fi.x,Ui.z,0,-Ui.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ui.y,Ui.x,0];return wl(t,rs,as,os,Xr)?(qr.crossVectors(di,fi),t=[qr.x,qr.y,qr.z],wl(t,rs,as,os,Xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new O,new O,new O,new O,new O,new O,new O,new O],wn=new O,Wr=new kn,rs=new O,as=new O,os=new O,di=new O,fi=new O,Ui=new O,Xs=new O,Xr=new O,qr=new O,Fi=new O,Nf=[1,0,0,0,1,0,0,0,1];function wl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ft=new O,Yr=new ve,Df=0,je=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sf(e,this.array)}};var sr=class extends je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends je{constructor(e,t,n){super(new Float32Array(e),t,n)}},Uf=new kn,qs=new O,Al=new O,Tn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Al)),this.expandByPoint(qs.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ff=0,mn=new _t,Tl=new un,ls=new O,cn=new kn,Ys=new kn,Nn=new O,$r=new O,Zr=new O,ct=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vf(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Tl.lookAt(e),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?($r.addVectors(this.boundingBox.min,cn.min),Zr.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint($r),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?($r.addVectors(cn.min,Ys.min),Zr.addVectors(cn.max,Ys.max),cn.expandByPoint($r),cn.expandByPoint(Zr)):(cn.expandByPoint(Ys.min),cn.expandByPoint(Ys.max))}cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Nn.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(e,c),Nn.add(ls)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,l[D]=new O;let u=new O,f=new O,h=new O,p=new ve,v=new ve,y=new ve,d=new O,m=new O;function _(D,C,R){c[D]=c[C]=c[R]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),p.fromBufferAttribute(r,D),v.fromBufferAttribute(r,C),y.fromBufferAttribute(r,R),f.sub(u),h.sub(u),v.sub(p),y.sub(p);let U=1/(v.x*y.y-y.x*v.y);isFinite(U)&&(d.copy(f).multiplyScalar(y.y).addScaledVector(h,-v.y).multiplyScalar(U),m.copy(h).multiplyScalar(v.x).addScaledVector(f,-y.x).multiplyScalar(U),o[D].add(d),o[C].add(d),o[R].add(d),l[D].add(m),l[C].add(m),l[R].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,C=A.length;D<C;++D){let R=A[D],U=R.start,P=R.count;for(let F=U,z=Math.min(e.count,U+P);F<z;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new O,E=new O,b=new O,g=new O;function w(D){b.fromBufferAttribute(s,D),g.copy(b);let C=o[D];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),E.crossVectors(g,C);let U=E.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,C=n.count;D<C;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){let v=e.getX(h+0),y=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,d),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,v=0;for(let y=0,d=l.length;y<d;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let m=0;m<u;m++)h[v++]=c[p++]}return new je(h,u,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var El=new O,Of=new O,Bf=new nt,hn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=El.subVectors(n,t).cross(Of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(El),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bf.getNormalMatrix(e),s=this.coplanarPoint(El).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zf=0,vi=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Cs,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=$l,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Kn=new O,Cl=new O,Jr=new O,Kr=new O,Ms=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jr),o=Kr.dot(this.direction),l=-Kr.dot(Jr),c=Kr.lengthSq(),u=Math.abs(1-a*a),f,h,p,v;if(u>0)if(f=a*l-o,h=a*o-l,v=r*u,f>=0)if(h>=-v)if(h<=v){let y=1/u;f*=y,h*=y,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-v?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=v?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cl).addScaledVector(Jr,h),p}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,p=e.z-a.z,v=t.x-a.x,y=t.y-a.y,d=t.z-a.z,m=n.x-a.x,_=n.y-a.y,A=n.z-a.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(u),g,w,D,C,R,U,P,F,z,H,B,V;if(S>=E&&S>=b?(D=l,U=f,z=v,V=m,l>=0?(g=c,w=u,C=h,R=p,P=y,F=d,H=_,B=A):(g=u,w=c,C=p,R=h,P=d,F=y,H=A,B=_)):E>=b?(D=c,U=h,z=y,V=_,c>=0?(g=u,w=l,C=p,R=f,P=d,F=v,H=A,B=m):(g=l,w=u,C=f,R=p,P=v,F=d,H=m,B=A)):(D=u,U=p,z=d,V=A,u>=0?(g=l,w=c,C=f,R=h,P=v,F=y,H=m,B=_):(g=c,w=l,C=h,R=f,P=y,F=v,H=_,B=m)),D===0)return null;let k=g/D,W=w/D,te=1/D,se=C-k*U,fe=R-W*U,Y=P-k*z,xe=F-W*z,me=H-k*V,Ie=B-W*V,Ae=me*xe-Ie*Y,Ce=se*Ie-fe*me,Qe=Y*fe-xe*se;if(s){if(Ae<0||Ce<0||Qe<0)return null}else if((Ae<0||Ce<0||Qe<0)&&(Ae>0||Ce>0||Qe>0))return null;let Oe=Ae+Ce+Qe;if(Oe===0)return null;let He=te*(Ae*U+Ce*z+Qe*V);return(Oe>0?He<0:He>0)?null:this.at(He/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Da=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Th=new _t,Oi=new Ms,jr=new Tn,Eh=new O,Qr=new O,ea=new O,ta=new O,Ch=new O,Rh=new O,Ph=new O,na=new ve,ia=new ve,sa=new ve,Rl=new pt,ra=new pt,Ih=new O,aa=new O,mt=class extends un{constructor(e=new ct,t=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ra.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Rl.fromBufferAttribute(a[c],t),o?ra.addScaledVector(Rl,f):ra.addScaledVector(Rl.sub(n),f))}n.add(ra)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(jr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(jr,Eh)===null||Oi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Th.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(Th),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let d=h[v],m=a[d.materialIndex],_=Math.max(d.start,p.start),A=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let S=_,E=A;S<E;S+=3){let b=o.getX(S),g=o.getX(S+1),w=o.getX(S+2);s=oa(this,m,e,n,c,u,f,b,g,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let d=v,m=y;d<m;d+=3){let _=o.getX(d),A=o.getX(d+1),S=o.getX(d+2);s=oa(this,a,e,n,c,u,f,_,A,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let d=h[v],m=a[d.materialIndex],_=Math.max(d.start,p.start),A=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let S=_,E=A;S<E;S+=3){let b=S,g=S+1,w=S+2;s=oa(this,m,e,n,c,u,f,b,g,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let d=v,m=y;d<m;d+=3){let _=d,A=d+1,S=d+2;s=oa(this,a,e,n,c,u,f,_,A,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function kf(i,e,t,n,s,r,a,o){let l;if(e.side===Xt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(aa);return c<t.near||c>t.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qr),i.getVertexAttribute("position",l,ea),i.getVertexAttribute("position",c,ta);let u=kf(i,e,t,n,Qr,ea,ta,Ih);if(u){let f=new O;ir.getBarycoord(Ih,Qr,ea,ta,f),s&&(i.getVertexAttribute("uv",o,na),i.getVertexAttribute("uv",l,ia),i.getVertexAttribute("uv",c,sa),u.uv=new ve().addScaledVector(na,f.x).addScaledVector(ia,f.y).addScaledVector(sa,f.z)),r&&(i.getVertexAttribute("uv1",o,na),i.getVertexAttribute("uv1",l,ia),i.getVertexAttribute("uv1",c,sa),u.uv1=new ve().addScaledVector(na,f.x).addScaledVector(ia,f.y).addScaledVector(sa,f.z)),a&&(i.getVertexAttribute("normal",o,Ch),i.getVertexAttribute("normal",l,Rh),i.getVertexAttribute("normal",c,Ph),u.normal=new O().addScaledVector(Ch,f.x).addScaledVector(Rh,f.y).addScaledVector(Ph,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};ir.getNormal(Qr,ea,ta,h.normal),u.face=h,u.barycoord=f}return u}var ei=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Et,u=Et,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class extends je{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new _t,Lh=new _t,la=[],Nh=new kn,Vf=new _t,$s=new mt,Zs=new Tn,xi=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Nh.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(Nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Zs.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),Lh.multiplyMatrices(n,cs),$s.matrixWorld=Lh,$s.raycast(e,la);for(let a=0,o=la.length;a<o;a++){let l=la[a];l.instanceId=r,l.object=this,t.push(l)}la.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(s*this.count),s,this.count,Ns,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bi=new Tn,Gf=new ve(.5,.5),ca=new O,ki=class{constructor(e=new hn,t=new hn,n=new hn,s=new hn,r=new hn,a=new hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],v=r[8],y=r[9],d=r[10],m=r[11],_=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,p-u,m-v,E-_).normalize(),s[1].setComponents(c+a,p+u,m+v,E+_).normalize(),s[2].setComponents(c+o,p+f,m+y,E+A).normalize(),s[3].setComponents(c-o,p-f,m-y,E-A).normalize(),n)s[4].setComponents(l,h,d,S).normalize(),s[5].setComponents(c-l,p-h,m-d,E-S).normalize();else if(s[4].setComponents(c-l,p-h,m-d,E-S).normalize(),t===gn)s[5].setComponents(c+l,p+h,m+d,E+S).normalize();else if(t===tr)s[5].setComponents(l,h,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);let t=Gf.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dh=new _t,Ua=class i{constructor(){this.coordinateSystem=gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(Dh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ki),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fa=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uh=new _t,Ol=new Ms,ha=new Tn,ua=new O,vn=class extends un{constructor(e=new ct,t=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;Uh.copy(s).invert(),Ol.copy(e.ray).applyMatrix4(Uh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=h,y=p;v<y;v++){let d=c.getX(v);ua.fromBufferAttribute(f,d),Fh(ua,d,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=h,y=p;v<y;v++)ua.fromBufferAttribute(f,v),Fh(ua,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fh(i,e,t,n,s,r,a){let o=Ol.distanceSqToPoint(i);if(o<t){let l=new O;Ol.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ar=class extends Jt{constructor(e=[],t=ri,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ti=class extends Jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends Jt{constructor(e,t,n=En,s,r,a,o=Et,l=Et,c,u=On,f=1){if(u!==On&&u!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},or=class extends ni{constructor(e,t=En,n=ri,s,r,a=Et,o=Et,l,c=On){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lr=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,p=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function v(y,d,m,_,A,S,E,b,g,w,D){let C=S/g,R=E/w,U=S/2,P=E/2,F=b/2,z=g+1,H=w+1,B=0,V=0,k=new O;for(let W=0;W<H;W++){let te=W*R-P;for(let se=0;se<z;se++){let fe=se*C-U;k[y]=fe*_,k[d]=te*A,k[m]=F,c.push(k.x,k.y,k.z),k[y]=0,k[d]=0,k[m]=b>0?1:-1,u.push(k.x,k.y,k.z),f.push(se/g),f.push(1-W/w),B+=1}}for(let W=0;W<w;W++)for(let te=0;te<g;te++){let se=h+te+z*W,fe=h+te+z*(W+1),Y=h+(te+1)+z*(W+1),xe=h+(te+1)+z*W;l.push(se,fe,xe),l.push(fe,Y,xe),V+=6}o.addGroup(p,V,D),p+=V,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Oa=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new O,S=new O,E=new O;for(let b=0;b<t.length;b+=3)p(t[b+0],A),p(t[b+1],S),p(t[b+2],E),l(A,S,E,_)}function l(_,A,S,E){let b=E+1,g=[];for(let w=0;w<=b;w++){g[w]=[];let D=_.clone().lerp(S,w/b),C=A.clone().lerp(S,w/b),R=b-w;for(let U=0;U<=R;U++)U===0&&w===b?g[w][U]=D:g[w][U]=D.clone().lerp(C,U/R)}for(let w=0;w<b;w++)for(let D=0;D<2*(b-w)-1;D++){let C=Math.floor(D/2);D%2===0?(h(g[w][C+1]),h(g[w+1][C]),h(g[w][C])):(h(g[w][C+1]),h(g[w+1][C+1]),h(g[w+1][C]))}}function c(_){let A=new O;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(_),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function u(){let _=new O;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let S=d(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(S,1-E)}v(),f()}function f(){for(let _=0;_<a.length;_+=6){let A=a[_+0],S=a[_+2],E=a[_+4],b=Math.max(A,S,E),g=Math.min(A,S,E);b>.9&&g<.1&&(A<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function p(_,A){let S=_*3;A.x=e[S+0],A.y=e[S+1],A.z=e[S+2]}function v(){let _=new O,A=new O,S=new O,E=new O,b=new ve,g=new ve,w=new ve;for(let D=0,C=0;D<r.length;D+=9,C+=6){_.set(r[D+0],r[D+1],r[D+2]),A.set(r[D+3],r[D+4],r[D+5]),S.set(r[D+6],r[D+7],r[D+8]),b.set(a[C+0],a[C+1]),g.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),E.copy(_).add(A).add(S).divideScalar(3);let R=d(E);y(b,C+0,_,R),y(g,C+2,A,R),y(w,C+4,S,R)}}function y(_,A,S,E){E<0&&_.x===1&&(a[A]=_.x-1),S.x===0&&S.z===0&&(a[A]=E/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new _t;for(let p=0;p<=e;p++){let v=p/e;s[p]=this.getTangentAt(v,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ss=class extends dn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ba=class extends Ss{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Oh=new O,Bh=new O,Pl=new xc,Il=new xc,Ll=new xc,_i=class extends dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Bh.subVectors(s[0],s[1]).add(s[0]),c=Bh);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Oh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(h),p),d=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),v<1e-4&&(v=y),d<1e-4&&(d=y),Pl.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,v,y,d),Il.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,v,y,d),Ll.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,v,y,d)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Il.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Ll.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Pl.calc(l),Il.calc(l),Ll.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Hf(i,e){let t=1-i;return t*t*e}function Wf(i,e){return 2*(1-i)*i*e}function Xf(i,e){return i*i*e}function Ks(i,e,t,n){return Hf(i,e)+Wf(i,t)+Xf(i,n)}function qf(i,e){let t=1-i;return t*t*t*e}function Yf(i,e){let t=1-i;return 3*t*t*i*e}function $f(i,e){return 3*(1-i)*i*i*e}function Zf(i,e){return i*i*i*e}function js(i,e,t,n,s){return qf(i,e)+Yf(i,t)+$f(i,n)+Zf(i,s)}var cr=class extends dn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(e,s.x,r.x,a.x,o.x),js(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends dn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(e,s.x,r.x,a.x,o.x),js(e,s.y,r.y,a.y,o.y),js(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hr=class extends dn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends dn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends dn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(e,s.x,r.x,a.x),Ks(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dr=class extends dn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(e,s.x,r.x,a.x),Ks(e,s.y,r.y,a.y),Ks(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(zh(o,l.x,c.x,u.x,f.x),zh(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Va=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:_i,CubicBezierCurve:cr,CubicBezierCurve3:za,EllipseCurve:Ss,LineCurve:hr,LineCurve3:ka,QuadraticBezierCurve:ur,QuadraticBezierCurve3:dr,SplineCurve:fr}),Ga=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Va[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vi=class extends Ga{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hr(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ur(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new cr(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ss(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ii=class extends Vi{constructor(e){super(e),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vi().fromJSON(s))}return this}};function Jf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let h=t;h<s;h+=t){let p=i[h],v=i[h+1];p<o&&(o=p),v<l&&(l=v),p>u&&(u=p),v>f&&(f=v)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return pr(r,a,t,o,l,c,0),a}function Nu(i,e,t,n,s){let r;if(s===dp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=kh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=kh(a/n|0,i[a],i[a+1],r);return r&&bs(r,r.next)&&(gr(r),r=r.next),r}function Gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bs(t,t.next)||Rt(t.prev,t,t.next)===0)){if(gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ap(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jf(i,n,s,r):Kf(i)){e.push(l.i,i.i,c.i),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qf(Gi(i),e),pr(i,e,t,n,s,r,2)):a===2&&ep(i,e,t,n,s,r):pr(Gi(i),e,t,n,s,r,1);break}}}function Kf(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),p=Math.max(o,l,c),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=f&&v.y<=p&&Js(s,o,r,l,a,c,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function jf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,p=Math.min(o,l,c),v=Math.min(u,f,h),y=Math.max(o,l,c),d=Math.max(u,f,h),m=Bl(p,v,e,t,n),_=Bl(y,d,e,t,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=m&&S&&S.z<=_;){if(A.x>=p&&A.x<=y&&A.y>=v&&A.y<=d&&A!==s&&A!==a&&Js(o,u,l,f,c,h,A.x,A.y)&&Rt(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=p&&S.x<=y&&S.y>=v&&S.y<=d&&S!==s&&S!==a&&Js(o,u,l,f,c,h,S.x,S.y)&&Rt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=m;){if(A.x>=p&&A.x<=y&&A.y>=v&&A.y<=d&&A!==s&&A!==a&&Js(o,u,l,f,c,h,A.x,A.y)&&Rt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=_;){if(S.x>=p&&S.x<=y&&S.y>=v&&S.y<=d&&S!==s&&S!==a&&Js(o,u,l,f,c,h,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Qf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!bs(n,s)&&Uu(n,t,t.next,s)&&mr(n,s)&&mr(s,n)&&(e.push(n.i,t.i,s.i),gr(t),gr(t.next),t=i=s),t=t.next}while(t!==i);return Gi(t)}function ep(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cp(a,o)){let l=Fu(a,o);a=Gi(a,a.next),l=Gi(l,l.next),pr(a,e,t,n,s,r,0),pr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Nu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(lp(c))}s.sort(np);for(let r=0;r<s.length;r++)t=ip(s[r],t);return t}function np(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ip(i,e){let t=sp(i,e);if(!t)return e;let n=Fu(t,i);return Gi(n,n.next),Gi(t,t.next)}function sp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(bs(i,t))return t;do{if(bs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Du(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);mr(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&rp(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function rp(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function ap(i,e,t,n){let s=i;do s.z===0&&(s.z=Bl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,op(s)}function op(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Bl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function lp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Du(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Js(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Du(i,e,t,n,s,r,a,o)}function cp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!hp(i,e)&&(mr(i,e)&&mr(e,i)&&up(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||bs(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bs(i,e){return i.x===e.x&&i.y===e.y}function Uu(i,e,t,n){let s=fa(Rt(i,e,t)),r=fa(Rt(i,e,n)),a=fa(Rt(t,n,i)),o=fa(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&da(i,t,e)||r===0&&da(i,n,e)||a===0&&da(t,i,n)||o===0&&da(t,e,n))}function da(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fa(i){return i>0?1:i<0?-1:0}function hp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Uu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mr(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function up(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fu(i,e){let t=zl(i.i,i.x,i.y),n=zl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kh(i,e,t,n){let s=zl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kl=class{static triangulate(e,t,n=2){return Jf(e,t,n)}},An=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Vh(e),Gh(n,e);let a=e.length;t.forEach(Vh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gh(n,t[l]);let o=kl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hi=class i extends ct{constructor(e=new ii([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:fp,A,S=!1,E,b,g,w;if(m){A=m.getSpacedPoints(u),S=!0,h=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,ae),b=new O,g=new O,w=new O}h||(d=0,p=0,v=0,y=0);let D=o.extractPoints(c),C=D.shape,R=D.holes;!An.isClockWise(C)&&(C=C.reverse());for(let ae=0,J=R.length;ae<J;ae++){let oe=R[ae];An.isClockWise(oe)&&(R[ae]=oe.reverse())}function P(ae){let oe=10000000000000001e-36,ye=ae[0];for(let q=1;q<=ae.length;q++){let ue=q%ae.length,ce=ae[ue],Me=ce.x-ye.x,Te=ce.y-ye.y,Ge=Me*Me+Te*Te,I=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(ye.x),Math.abs(ye.y)),at=oe*I*I;if(Ge<=at){ae.splice(ue,1),q--;continue}ye=ce}}P(C),R.forEach(P);let F=R.length,z=C;for(let ae=0;ae<F;ae++){let J=R[ae];C=C.concat(J)}function H(ae,J,oe){return J||Ze("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(J,oe)}let B=C.length;function V(ae,J,oe){let ye,q,ue,ce=ae.x-J.x,Me=ae.y-J.y,Te=oe.x-ae.x,Ge=oe.y-ae.y,I=ce*ce+Me*Me,at=ce*Ge-Me*Te;if(Math.abs(at)>Number.EPSILON){let pe=Math.sqrt(I),be=Math.sqrt(Te*Te+Ge*Ge),le=J.x-Me/pe,We=J.y+ce/pe,Re=oe.x-Ge/be,Se=oe.y+Te/be,M=((Re-le)*Ge-(Se-We)*Te)/(ce*Ge-Me*Te);ye=le+ce*M-ae.x,q=We+Me*M-ae.y;let x=ye*ye+q*q;if(x<=2)return new ve(ye,q);ue=Math.sqrt(x/2)}else{let pe=!1;ce>Number.EPSILON?Te>Number.EPSILON&&(pe=!0):ce<-Number.EPSILON?Te<-Number.EPSILON&&(pe=!0):Math.sign(Me)===Math.sign(Ge)&&(pe=!0),pe?(ye=-Me,q=ce,ue=Math.sqrt(I)):(ye=ce,q=Me,ue=Math.sqrt(I/2))}return new ve(ye/ue,q/ue)}let k=[];for(let ae=0,J=z.length,oe=J-1,ye=ae+1;ae<J;ae++,oe++,ye++)oe===J&&(oe=0),ye===J&&(ye=0),k[ae]=V(z[ae],z[oe],z[ye]);let W=[],te,se=k.concat();for(let ae=0,J=F;ae<J;ae++){let oe=R[ae];te=[];for(let ye=0,q=oe.length,ue=q-1,ce=ye+1;ye<q;ye++,ue++,ce++)ue===q&&(ue=0),ce===q&&(ce=0),te[ye]=V(oe[ye],oe[ue],oe[ce]);W.push(te),se=se.concat(te)}let fe;if(d===0)fe=An.triangulateShape(z,R);else{let ae=[],J=[];for(let oe=0;oe<d;oe++){let ye=oe/d,q=p*Math.cos(ye*Math.PI/2),ue=v*Math.sin(ye*Math.PI/2)+y;for(let ce=0,Me=z.length;ce<Me;ce++){let Te=H(z[ce],k[ce],ue);Ce(Te.x,Te.y,-q),ye===0&&ae.push(Te)}for(let ce=0,Me=F;ce<Me;ce++){let Te=R[ce];te=W[ce];let Ge=[];for(let I=0,at=Te.length;I<at;I++){let pe=H(Te[I],te[I],ue);Ce(pe.x,pe.y,-q),ye===0&&Ge.push(pe)}ye===0&&J.push(Ge)}}fe=An.triangulateShape(ae,J)}let Y=fe.length,xe=v+y;for(let ae=0;ae<B;ae++){let J=h?H(C[ae],se[ae],xe):C[ae];S?(g.copy(E.normals[0]).multiplyScalar(J.x),b.copy(E.binormals[0]).multiplyScalar(J.y),w.copy(A[0]).add(g).add(b),Ce(w.x,w.y,w.z)):Ce(J.x,J.y,0)}for(let ae=1;ae<=u;ae++)for(let J=0;J<B;J++){let oe=h?H(C[J],se[J],xe):C[J];S?(g.copy(E.normals[ae]).multiplyScalar(oe.x),b.copy(E.binormals[ae]).multiplyScalar(oe.y),w.copy(A[ae]).add(g).add(b),Ce(w.x,w.y,w.z)):Ce(oe.x,oe.y,f/u*ae)}for(let ae=d-1;ae>=0;ae--){let J=ae/d,oe=p*Math.cos(J*Math.PI/2),ye=v*Math.sin(J*Math.PI/2)+y;for(let q=0,ue=z.length;q<ue;q++){let ce=H(z[q],k[q],ye);Ce(ce.x,ce.y,f+oe)}for(let q=0,ue=R.length;q<ue;q++){let ce=R[q];te=W[q];for(let Me=0,Te=ce.length;Me<Te;Me++){let Ge=H(ce[Me],te[Me],ye);S?Ce(Ge.x,Ge.y+A[u-1].y,A[u-1].x+oe):Ce(Ge.x,Ge.y,f+oe)}}}me(),Ie();function me(){let ae=s.length/3;if(h){let J=0,oe=B*J;for(let ye=0;ye<Y;ye++){let q=fe[ye];Qe(q[2]+oe,q[1]+oe,q[0]+oe)}J=u+d*2,oe=B*J;for(let ye=0;ye<Y;ye++){let q=fe[ye];Qe(q[0]+oe,q[1]+oe,q[2]+oe)}}else{for(let J=0;J<Y;J++){let oe=fe[J];Qe(oe[2],oe[1],oe[0])}for(let J=0;J<Y;J++){let oe=fe[J];Qe(oe[0]+B*u,oe[1]+B*u,oe[2]+B*u)}}n.addGroup(ae,s.length/3-ae,0)}function Ie(){let ae=s.length/3,J=0;Ae(z,J),J+=z.length;for(let oe=0,ye=R.length;oe<ye;oe++){let q=R[oe];Ae(q,J),J+=q.length}n.addGroup(ae,s.length/3-ae,1)}function Ae(ae,J){let oe=ae.length;for(;--oe>=0;){let ye=oe,q=oe-1;q<0&&(q=ae.length-1);for(let ue=0,ce=u+d*2;ue<ce;ue++){let Me=B*ue,Te=B*(ue+1),Ge=J+ye+Me,I=J+q+Me,at=J+q+Te,pe=J+ye+Te;Oe(Ge,I,at,pe)}}}function Ce(ae,J,oe){l.push(ae),l.push(J),l.push(oe)}function Qe(ae,J,oe){He(ae),He(J),He(oe);let ye=s.length/3,q=_.generateTopUV(n,s,ye-3,ye-2,ye-1);Je(q[0]),Je(q[1]),Je(q[2])}function Oe(ae,J,oe,ye){He(ae),He(J),He(ye),He(J),He(oe),He(ye);let q=s.length/3,ue=_.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);Je(ue[0]),Je(ue[1]),Je(ue[3]),Je(ue[1]),Je(ue[2]),Je(ue[3])}function He(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Je(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return pp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Va[s.type]().fromJSON(s)),new i(n,e.options)}},fp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],p=e[s*3+1],v=e[s*3+2],y=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-f),new ve(h,1-v),new ve(y,1-m)]:[new ve(o,1-l),new ve(u,1-f),new ve(p,1-v),new ve(d,1-m)]}};function pp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vr=class i extends Oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},nn=class i extends ct{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,f=new O,h=new ve,p=new O,v=new O,y=new O,d=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:d=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,p.x=m*1,p.y=-d,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:d=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,p.x=m*1,p.y=-d,p.z=m*0,v.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(v)}for(let _=0;_<=t;_++){let A=n+_*u*s,S=Math.sin(A),E=Math.cos(A);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*S,f.y=e[b].y,f.z=e[b].x*E,a.push(f.x,f.y,f.z),h.x=_/t,h.y=b/(e.length-1),o.push(h.x,h.y);let g=l[3*b+0]*S,w=l[3*b+1],D=l[3*b+0]*E;c.push(g,w,D)}}for(let _=0;_<t;_++)for(let A=0;A<e.length-1;A++){let S=A+_*e.length,E=S,b=S+e.length,g=S+e.length+1,w=S+1;r.push(E,b,w),r.push(g,w,b)}this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ct=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,p=[],v=[],y=[],d=[];for(let m=0;m<u;m++){let _=m*h-a;for(let A=0;A<c;A++){let S=A*f-r;v.push(S,-_,0),y.push(0,0,1),d.push(A/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let A=_+c*m,S=_+c*(m+1),E=_+1+c*(m+1),b=_+1+c*m;p.push(A,S,b),p.push(S,E,b)}this.setIndex(p),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xr=class i extends ct{constructor(e=new ii([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(a,2));function c(u){let f=s.length/3,h=u.extractPoints(t),p=h.shape,v=h.holes;An.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=v.length;d<m;d++){let _=v[d];An.isClockWise(_)===!0&&(v[d]=_.reverse())}let y=An.triangulateShape(p,v);for(let d=0,m=v.length;d<m;d++){let _=v[d];p=p.concat(_)}for(let d=0,m=p.length;d<m;d++){let _=p[d];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let d=0,m=y.length;d<m;d++){let _=y[d],A=_[0]+f,S=_[1]+f,E=_[2]+f;n.push(A,S,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return mp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function mp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Vn=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new O,h=new O,p=[],v=[],y=[],d=[];for(let m=0;m<=n;m++){let _=[],A=m/n,S=a+A*o,E=e*Math.cos(S),b=Math.sqrt(e*e-E*E),g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let D=w/t,C=s+D*r;f.x=-b*Math.cos(C),f.y=E,f.z=b*Math.sin(C),v.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),d.push(D+g,1-A),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let A=u[m][_+1],S=u[m][_],E=u[m+1][_],b=u[m+1][_+1];(m!==0||a>0)&&p.push(A,S,b),(m!==n-1||l<Math.PI)&&p.push(S,E,b)}this.setIndex(p),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wi=class i extends ct{constructor(e=new dr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new ve,u=new O,f=[],h=[],p=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function y(){for(let A=0;A<t;A++)d(A);d(r===!1?t:0),_(),m()}function d(A){u=e.getPointAt(A/t,u);let S=a.normals[A],E=a.binormals[A];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,w=Math.sin(g),D=-Math.cos(g);l.x=D*S.x+w*E.x,l.y=D*S.y+w*E.y,l.z=D*S.z+w*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=t;A++)for(let S=1;S<=s;S++){let E=(s+1)*(A-1)+(S-1),b=(s+1)*A+(S-1),g=(s+1)*A+S,w=(s+1)*(A-1)+S;v.push(E,b,w),v.push(b,g,w)}}function _(){for(let A=0;A<=t;A++)for(let S=0;S<=s;S++)c.x=A/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Va[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hh(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function Hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ou={clone:Zi,merge:Qt},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wa=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ul:r=e,o=2*t-n;break;case Fl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:a=e,l=2*n-t;break;case Fl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),y=v*v,d=y*v,m=-h*d+2*h*y-h*v,_=(1+h)*d+(-1.5-2*h)*y+(-.5+h)*v+1,A=(-1-p)*d+(1.5+p)*y+.5*v,S=p*d-p*y;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+_*a[c+E]+A*a[l+E]+S*a[f+E];return r}},Ya=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},$a=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Za=class extends yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(s-t),y=1-v;for(let d=0;d!==o;++d)r[d]=a[c+d]*y+a[l+d]*v;return r}let h=o*2,p=e-1;for(let v=0;v!==o;++v){let y=a[c+v],d=a[l+v],m=p*h+v*2,_=f[m],A=f[m+1],S=e*h+v*2,E=u[S],b=u[S+1],g=yp(n,t,_,E,s);r[v]=Bu(g,y,A,b,d)}return r}};function Bu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _p(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function yp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Bu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_p(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pa(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case Ra:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case Nl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pa(this.settings)&&(Wh(this.settings.inTangents,e),Wh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pa(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_f(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,p=f+n;for(let v=0;v!==n;++v){let y=t[f+v];if(y!==t[h+v]||y!==t[p+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Ra;var Mi=class extends fn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Qs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var ja=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_r=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends fn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Qs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="vector";var ya={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var eo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new eo,ws=class{constructor(e){this.manager=e!==void 0?e:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=new WeakMap,to=class extends ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ya.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=us.get(a);f===void 0&&(f=[],us.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=gs("img");function l(){u(),t&&t(this);let f=us.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}us.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),ya.remove(`image:${e}`);let h=us.get(this)||[];for(let p=0;p<h.length;p++){let v=h[p];v.onError&&v.onError(f)}us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ya.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Xi=class extends ws{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,a=new to(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ma=new O,ga=new zn,Dn=new O,yr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ma,ga,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new O,Yh=new ve,$h=new ve,Ht=class extends yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Yh,$h),t.subVectors($h,Yh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var As=class extends yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Gn=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ds=-90,fs=1,Ts=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(ds,fs,e,t);s.layers=this.layers,this.add(s);let r=new Ht(ds,fs,e,t);r.layers=this.layers,this.add(r);let a=new Ht(ds,fs,e,t);a.layers=this.layers,this.add(a);let o=new Ht(ds,fs,e,t);o.layers=this.layers,this.add(o);let l=new Ht(ds,fs,e,t);l.layers=this.layers,this.add(l);let c=new Ht(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},no=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yc="\\[\\]\\.:\\/",Mp=new RegExp("["+yc+"]","g"),Mc="[^"+yc+"]",Sp="[^"+yc.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",Mc),wp=/(WCOD+)?/.source.replace("WCOD",Sp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),Ep=new RegExp("^"+bp+wp+Ap+Tp+"$"),Cp=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],Vl=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(e){let t=Ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(n)||va.includes(t.objectIndex)||va.includes(s)||va.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Vl;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);var Zh=new _t,qi=class{constructor(e,t,n=0,s=1/0){this.ray=new Ms(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(e,t=!0,n=[]){return Gl(e,this,n,t),n.sort(Jh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gl(e[s],this,n,t);return n.sort(Jh),n}};function Jh(i,e){return i.distance-e.distance}function Gl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Gl(r[a],e,t,!0)}}var Hl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Kh=new ve,io=class{constructor(e=new ve(1/0,1/0),t=new ve(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Mr=class{constructor(){this.type="ShapePath",this.color=new dt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Vi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let u=!1,f=c.length;for(let h=0,p=f-1;h<f;p=h++){let v=c[h],y=c[p];v.y>l.y!=y.y>l.y&&l.x<(y.x-v.x)*(l.y-v.y)/(y.y-v.y)+v.x&&(u=!u)}return u}function t(l,c){let u=c.getCenter(new ve);if(e(u,l))return u;let f=u.y,h=[],p=l.length;for(let v=0;v<p;v++){let y=l[v],d=l[(v+1)%p];if(y.y>f!=d.y>f){let m=y.x+(f-y.y)*(d.x-y.x)/(d.y-y.y);h.push(m)}}return h.length>1&&(h.sort((v,y)=>v-y),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ke('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let u=An.area(c);if(u===0)continue;let f=new io;for(let h=0;h<c.length;h++)f.expandByPoint(c[h]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],u=0;for(let f=l-1;f>=0;f--){let h=r[f];if(h.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,h.points)){c.container=h.exclude?h.container:h,u=h.winding,c.winding+=u;break}}s(c.winding)===s(u)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new ii;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let u=new Vi;u.curves=l.subPath.curves,c.holes.push(u)}return a}};function Sc(i,e,t,n){let s=Rp(n);switch(t){case cc:return i*e;case Ns:return i*e/s.components*s.byteLength;case lo:return i*e/s.components*s.byteLength;case Ai:return i*e*2/s.components*s.byteLength;case co:return i*e*2/s.components*s.byteLength;case hc:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case Ar:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Er:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(e,8)/4;case uo:case po:return Math.max(i,8)*Math.max(e,8)/2;case go:case vo:case _o:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case Rr:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fo:case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pr:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rp(i){switch(i){case pn:case rc:return{byteLength:1,components:1};case Ls:case ac:case jt:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case En:case ro:case tn:return{byteLength:4,components:1};case oc:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function od(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let v=1;v<h.length;v++){let y=h[p],d=h[v];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++p,h[p]=d)}h.length=p+1;for(let v=0,y=h.length;v<y;v++){let d=h[v];i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bm=`#ifdef USE_ANISOTROPY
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Rm=`uniform sampler2D dfgLUT;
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
}`,Pm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform float backgroundBlurriness;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Lp,alphahash_pars_fragment:Np,alphamap_fragment:Dp,alphamap_pars_fragment:Up,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:zp,batching_pars_vertex:kp,batching_vertex:Vp,begin_vertex:Gp,beginnormal_vertex:Hp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:Kp,color_pars_fragment:jp,color_pars_vertex:Qp,color_vertex:em,common:tm,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:dm,envmap_physical_pars_fragment:bm,envmap_vertex:fm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:vm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:Sm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Tm,lights_phong_pars_fragment:Em,lights_physical_fragment:Cm,lights_physical_pars_fragment:Rm,lights_fragment_begin:Pm,lights_fragment_maps:Im,lights_fragment_end:Lm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:km,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:$m,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:Km,normal_pars_vertex:jm,normal_vertex:Qm,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:_0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:w0,transmission_fragment:A0,transmission_pars_fragment:T0,uv_pars_fragment:E0,uv_pars_vertex:C0,uv_vertex:R0,worldpos_vertex:P0,background_vert:I0,background_frag:L0,backgroundCube_vert:N0,backgroundCube_frag:D0,cube_vert:U0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distance_vert:z0,distance_frag:k0,equirect_vert:V0,equirect_frag:G0,linedashed_vert:H0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:$0,meshmatcap_vert:Z0,meshmatcap_frag:J0,meshnormal_vert:K0,meshnormal_frag:j0,meshphong_vert:Q0,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Nr=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:si});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=bt),new Ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Xo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new mt(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ri||e.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ku(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qo(i,e,t){return new Nr(i,{minFilter:ai,generateMipmaps:e,type:jt,colorSpace:Qn,depthBuffer:t})}function Os(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Xt,blending:si,depthTest:!1,depthWrite:!1})}function ku(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ug=256,Gu=256,dg=512,Ac=class{constructor(e){this._cubeMapGenerator=new Xo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Go(6/r),16),ug),o=Math.min(2*a,Gu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qo(a,!1,!1),n.texture.minFilter=bt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ri||e.mapping===wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Go(s),Gu),dg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fg(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Xn={basic:{uniforms:Qt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Qt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Qt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Qt([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Qt([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new dt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Qt([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Qt([Be.points,Be.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Qt([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Qt([Be.common,Be.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Qt([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Qt([Be.sprite,Be.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Qt([Be.common,Be.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Qt([Be.lights,Be.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Xn.physical={uniforms:Qt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Ho={r:0,b:0,g:0},pg=new _t,ld=new nt;ld.set(-1,0,0,0,1,0,0,0,1);function mg(i,e,t,n,s,r){let a=new dt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,v=null;function y(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let g=b.mapping;(g===ri||g===wi||g===br||g===wr)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(E):b=e.get(b)}return b}function d(E){let b=E.background,g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));let w=E.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==w){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;v===null&&(v=new Ac(i)),g.renderTarget=v.fromTexture(b,w,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function m(E){let b=!1,g=y(E);g===null?A(a,o):g&&g.isColor&&(A(g,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,b){let g=y(b);g&&g.isCubeTexture?(c===void 0&&(c=new mt(new xn(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Zi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ld),c.material.toneMapped=ut.getTransfer(g.colorSpace)!==xt,(u!==g||f!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new mt(new Ct(2,2),new Nt({name:"BackgroundMaterial",uniforms:Zi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ut.getTransfer(g.colorSpace)!==xt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,b){E.getRGB(Ho,_c(i)),t.buffers.color.setClear(Ho.r,Ho.g,Ho.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:m,addToRenderList:_,dispose:S}}function gg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(R,U,P,F,z){let H=!1,B=f(R,F,P,U);r!==B&&(r=B,c(r.object)),H=p(R,F,P,z),H&&v(R,F,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(R,U,P,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function f(R,U,P,F){let z=F.wireframe===!0,H=n[U.id];H===void 0&&(H={},n[U.id]=H);let B=R.isInstancedMesh===!0?R.id:0,V=H[B];V===void 0&&(V={},H[B]=V);let k=V[P.id];k===void 0&&(k={},V[P.id]=k);let W=k[z];return W===void 0&&(W=h(l()),k[z]=W),W}function h(R){let U=[],P=[],F=[];for(let z=0;z<t;z++)U[z]=0,P[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:F,object:R,attributes:{},index:null}}function p(R,U,P,F){let z=r.attributes,H=U.attributes,B=0,V=P.getAttributes();for(let k in V)if(V[k].location>=0){let te=z[k],se=H[k];if(se===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(se=R.instanceColor)),te===void 0||te.attribute!==se||se&&te.data!==se.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function v(R,U,P,F){let z={},H=U.attributes,B=0,V=P.getAttributes();for(let k in V)if(V[k].location>=0){let te=H[k];te===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let se={};se.attribute=te,te&&te.data&&(se.data=te.data),z[k]=se,B++}r.attributes=z,r.attributesNum=B,r.index=F}function y(){let R=r.newAttributes;for(let U=0,P=R.length;U<P;U++)R[U]=0}function d(R){m(R,0)}function m(R,U){let P=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;P[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),z[R]!==U&&(i.vertexAttribDivisor(R,U),z[R]=U)}function _(){let R=r.newAttributes,U=r.enabledAttributes;for(let P=0,F=U.length;P<F;P++)U[P]!==R[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function A(R,U,P,F,z,H,B){B===!0?i.vertexAttribIPointer(R,U,P,z,H):i.vertexAttribPointer(R,U,P,F,z,H)}function S(R,U,P,F){y();let z=F.attributes,H=P.getAttributes(),B=U.defaultAttributeValues;for(let V in H){let k=H[V];if(k.location>=0){let W=z[V];if(W===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){let te=W.normalized,se=W.itemSize,fe=e.get(W);if(fe===void 0)continue;let Y=fe.buffer,xe=fe.type,me=fe.bytesPerElement,Ie=xe===i.INT||xe===i.UNSIGNED_INT||W.gpuType===ro;if(W.isInterleavedBufferAttribute){let Ae=W.data,Ce=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Qe=W.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Oe=0;Oe<k.locationSize;Oe++)m(k.location+Oe,Ae.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Oe=0;Oe<k.locationSize;Oe++)d(k.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Oe=0;Oe<k.locationSize;Oe++)A(k.location+Oe,se/k.locationSize,xe,te,Ce*me,(Qe+se/k.locationSize*Oe)*me,Ie)}else{if(W.isInstancedBufferAttribute){for(let Ae=0;Ae<k.locationSize;Ae++)m(k.location+Ae,W.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ae=0;Ae<k.locationSize;Ae++)d(k.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ae=0;Ae<k.locationSize;Ae++)A(k.location+Ae,se/k.locationSize,xe,te,se*me,se/k.locationSize*Ae*me,Ie)}}else if(B!==void 0){let te=B[V];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(k.location,te);break;case 3:i.vertexAttrib3fv(k.location,te);break;case 4:i.vertexAttrib4fv(k.location,te);break;default:i.vertexAttrib1fv(k.location,te)}}}}_()}function E(){D();for(let R in n){let U=n[R];for(let P in U){let F=U[P];for(let z in F){let H=F[z];for(let B in H)u(H[B].object),delete H[B];delete F[z]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let P in U){let F=U[P];for(let z in F){let H=F[z];for(let B in H)u(H[B].object),delete H[B];delete F[z]}}delete n[R.id]}function g(R){for(let U in n){let P=n[U];for(let F in P){let z=P[F];if(z[R.id]===void 0)continue;let H=z[R.id];for(let B in H)u(H[B].object),delete H[B];delete z[R.id]}}}function w(R){for(let U in n){let P=n[U],F=R.isInstancedMesh===!0?R.id:0,z=P[F];if(z!==void 0){for(let H in z){let B=z[H];for(let V in B)u(B[V].object),delete B[V];delete z[H]}delete P[F],Object.keys(P).length===0&&delete n[U]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:d,disableUnusedAttributes:_}}function vg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Cn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==pn&&g!==tn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:b}}function _g(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hn,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let v=f.clippingPlanes,y=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||v===null||v.length===0||r&&!d)r?u(null):c();else{let _=r?0:n,A=_*4,S=m.clippingState||null;l.value=S,S=u(v,h,A,p);for(let E=0;E!==A;++E)S[E]=t[E];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,v){let y=f!==null?f.length:0,d=null;if(y!==0){if(d=l.value,v!==!0||d===null){let m=p+y*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let A=0,S=p;A!==y;++A,S+=4)a.copy(f[A]).applyMatrix4(_,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var Hu=256,yg=3,Mg=20,cd=256,hd=16,Sg=3,bg=new O,wg=new dt,Yo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=bg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(wg));let d=new Ts(n,s,u);return d.position.copy(o),d.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=v,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hu,Go(e))}_fromTexture(e,t){e.mapping===ri||e.mapping===wi?this._setSize(e.image.length===0?Hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qo(e,!1,!1),n=Math.log2(e)-yg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=Tg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Sg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ag(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cd}u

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
	`)}function Tg(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function Eg(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mg}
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
	`)}function Cg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===br||p===wr)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let y=new Nr(v.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,v=p===br||p===wr,y=p===ri||p===wi;if(v||y){let d=t.get(h),m=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Yo(i)),d=v?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let _=h.image;return v&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Yo(i)),d=v?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,p){return p===br?h.mapping=ri:p===wr&&(h.mapping=wi),h}function l(h){let p=0,v=6;for(let y=0;y<v;y++)h[y]!==void 0&&p++;return p===v}function c(h){let p=h.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(e.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(v){let y=v.attributes;for(let d in y)e.update(y[d],i.ARRAY_BUFFER)}function f(v){let y=v.index,d=v.attributes.position,m=0;if(d===void 0)return;let _=y!==null?y.count:d.count-1,A=d.count>=65535?rr:sr,S=new A(Math.ceil(_/3)*6,1),E=S.array;if(y!==null){let g=y.array;m=y.version;for(let w=0,D=0;w<_;w+=3){let C=g[w+0],R=g[w+1],U=g[w+2];E[D++]=C,E[D++]=R,E[D++]=R,E[D++]=U,E[D++]=U,E[D++]=C}}else{m=d.version;for(let g=0,w=0;g<_;g+=3){let D=g+0,C=g+1,R=g+2;E[w++]=D,E[w++]=C,E[w++]=C,E[w++]=R,E[w++]=R,E[w++]=D}}S.version=m;let b=r.get(v);b&&e.remove(b),r.set(v,S)}function h(v){let y=r.get(v);if(y){let d=v.index;d!==null&&y.version<d.version&&f(v)}else f(v);return r.get(v)}function p(){for(let v in s){let y=s[v].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function Ig(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let y=0;for(let d=0;d<p;d++)y+=h[d];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;p===!0&&(A=1),v===!0&&(A=2),y===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*E*4*f),g=new nr(b,S,E,f);g.type=tn,g.needsUpdate=!0;let w=A*4;for(let C=0;C<f;C++){let R=d[C],U=m[C],P=_[C],F=S*E*4*C;for(let z=0;z<R.count;z++){let H=z*w;p===!0&&(s.fromBufferAttribute(R,z),b[F+H+0]=s.x,b[F+H+1]=s.y,b[F+H+2]=s.z,b[F+H+3]=0),v===!0&&(s.fromBufferAttribute(U,z),b[F+H+4]=s.x,b[F+H+5]=s.y,b[F+H+6]=s.z,b[F+H+7]=0),y===!0&&(s.fromBufferAttribute(P,z),b[F+H+8]=s.x,b[F+H+9]=s.y,b[F+H+10]=s.z,b[F+H+11]=P.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new ve(S,E)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Dg(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Ug={[Jl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[nc]:"NEUTRAL_TONE_MAPPING",[ec]:"CUSTOM_TONE_MAPPING"};function Fg(i,e,t,n,s,r){let a=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ct;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let f=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new mt(u,f),p=new As(-1,1,1,-1,0,1),v=null,y=null,d=!1,m,_=null,A=[],S=!1,E=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let w=0;w<A.length;w++){let D=A[w];D.setSize&&D.setSize(b,g)}},this.setEffects=function(b){A=b,S=A.length>0&&A[0].isRenderPass===!0;let g=a.width,w=a.height;A.length>0&&o===null&&(o=new Vt(g,w,{type:jt,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(g,w,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ni(g,w),r===!0&&(c.format=Hn,c.type=$i)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<A.length;C++){let R=A[C];R.setSize&&R.setSize(g,w),D&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,g){if(d||b.toneMapping===sn&&A.length===0)return!1;if(_=g,g!==null){let w=g.width,D=g.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return S===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=sn,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=m,d=!0;let g=performance.now(),w=(g-E)/1e3;E=g;let D=a,C=o;for(let R=0;R<A.length;R++){let U=A[R];U.enabled!==!1&&(U.render(b,C,D,w),U.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(v!==b.outputColorSpace||y!==b.toneMapping){v=b.outputColorSpace,y=b.toneMapping,f.defines={},ut.getTransfer(v)===xt&&(f.defines.SRGB_TRANSFER="");let R=Ug[y];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(_),b.render(h,p),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ud=new Jt,dd=new ni(1,1),fd=new or(1),pd=new nr,md=new Na,gd=new ar,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),$u=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $o(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),zt(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),zt(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),zt(t,n)}}function Wg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Zo(i){return i.version===0&&(i.compareFunction=pc,i.needsUpdate=!0),i}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zo(dd):r=ud,t.setTexture2D(e||r,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||md,s)}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zo(fd):r=gd,t.setTextureCube(e||r,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pd,s)}function nv(i){switch(i){case 5126:return Og;case 35664:return Bg;case 35665:return zg;case 35666:return kg;case 35674:return Vg;case 35675:return Gg;case 35676:return Hg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return $g;case 36294:return Zg;case 36295:return Jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function iv(i,e){i.uniform1fv(this.addr,e)}function sv(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function rv(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function av(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function ov(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lv(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cv(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hv(i,e){i.uniform1iv(this.addr,e)}function uv(i,e){i.uniform2iv(this.addr,e)}function dv(i,e){i.uniform3iv(this.addr,e)}function fv(i,e){i.uniform4iv(this.addr,e)}function pv(i,e){i.uniform1uiv(this.addr,e)}function mv(i,e){i.uniform2uiv(this.addr,e)}function gv(i,e){i.uniform3uiv(this.addr,e)}function vv(i,e){i.uniform4uiv(this.addr,e)}function xv(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zo(dd):a=ud;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _v(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||md,r[a])}function yv(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zo(fd):a=gd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Mv(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pd,r[a])}function Sv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return av;case 35674:return ov;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}var Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}},Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},Cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Zu(i,e){i.seq.push(e),i.map[e.id]=e}function bv(i,e,t){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zu(t,c===void 0?new Tc(o,i,e):new Ec(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Cc(o),Zu(t,f)),t=f}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);bv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wv=37297,Av=0;function Tv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ku=new nt;function Ev(i){ut._getMatrix(Ku,ut.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case er:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tv(i.getShaderSource(e),o)}else return r}function Cv(i,e){let t=Ev(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[Jl]:"Linear",[Kl]:"Reinhard",[jl]:"Cineon",[Ql]:"ACESFilmic",[tc]:"AgX",[nc]:"Neutral",[ec]:"Custom"};function Pv(i,e){let t=Rv[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wo=new O;function Iv(){ut.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),e=Wo.y.toFixed(4),t=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Lr(i){return i!==""}function Qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(Uv,Fv)}function Fv(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rc(t)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(Ov,Bv)}function Bv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zv={[Sr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function kv(i){return zv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vv={[wi]:"ENVMAP_MODE_REFRACTION"};function Gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hv={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[gu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function Wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hv[i.combine]||"ENVMAP_BLENDING_NONE"}function Xv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=kv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Gv(t),f=Wv(t),h=Lv(t),p=Nv(r),v=s.createProgram(),y,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Lr).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Lr).join(`
`),d.length>0&&(d+=`
`)):(y=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),d=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sn?"#define TONE_MAPPING":"",t.toneMapping!==sn?st.tonemapping_pars_fragment:"",t.toneMapping!==sn?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Cv("linearToOutputTexel",t.outputColorSpace),Iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Rc(a),a=Qu(a,t),a=ed(a,t),o=Rc(o),o=Qu(o,t),o=ed(o,t),a=td(a),o=td(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+y+a,A=m+d+o,S=Ju(s,s.VERTEX_SHADER,_),E=Ju(s,s.FRAGMENT_SHADER,A);s.attachShader(v,S),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(E)||"",F=R.trim(),z=U.trim(),H=P.trim(),B=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,E);else{let k=ju(s,S,"vertex"),W=ju(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+k+`
`+W)}else F!==""?Ke("WebGLProgram: Program Info Log:",F):(z===""||H==="")&&(V=!1);V&&(C.diagnostics={runnable:B,programLog:F,vertexShader:{log:z,prefix:y},fragmentShader:{log:H,prefix:d}})}s.deleteShader(S),s.deleteShader(E),g=new Us(s,v),w=Dv(s,v)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,wv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}var qv=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ic(e),t.set(e,n)),n}},Ic=class{constructor(e){this.id=qv++,this.code=e,this.usedTimes=0}};function Yv(i){return i===Ai||i===Rr||i===Pr}function $v(i,e,t,n,s,r){let a=new _s,o=new Pc,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,w,D,C,R,U){let P=C.fog,F=R.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||z,H),V=h[g.type],k=n.precision;g.precision!==null&&(k=n.getMaxPrecision(g.precision),k!==g.precision&&Ke("WebGLProgram.getParameters:",g.precision,"not supported, using",k,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,te=W!==void 0?W.length:0,se=0;F.morphAttributes.position!==void 0&&(se=1),F.morphAttributes.normal!==void 0&&(se=2),F.morphAttributes.color!==void 0&&(se=3);let fe,Y,xe,me;if(V){let Ne=Xn[V];fe=Ne.vertexShader,Y=Ne.fragmentShader}else{fe=g.vertexShader,Y=g.fragmentShader;let Ne=o.getVertexShaderStage(g),it=o.getFragmentShaderStage(g);o.update(g,Ne,it),xe=Ne.id,me=it.id}let Ie=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ce=R.isInstancedMesh===!0,Qe=R.isBatchedMesh===!0,Oe=!!g.map,He=!!g.matcap,Je=!!B,ae=Je&&B.isPMREMTexture===!0,J=!!g.aoMap,oe=!!g.lightMap,ye=!!g.bumpMap&&g.wireframe===!1,q=!!g.normalMap,ue=!!g.displacementMap,ce=!!g.emissiveMap,Me=!!g.metalnessMap,Te=!!g.roughnessMap,Ge=g.anisotropy>0,I=g.clearcoat>0,at=g.diffuseRoughness>0,pe=g.dispersion>0,be=g.retroreflectivity>0,le=g.iridescence>0,We=g.sheen>0,Re=g.transmission>0,Se=Ge&&!!g.anisotropyMap,M=I&&!!g.clearcoatMap,x=I&&!!g.clearcoatNormalMap,N=I&&!!g.clearcoatRoughnessMap,Z=at&&!!g.diffuseRoughnessMap,X=le&&!!g.iridescenceMap,he=le&&!!g.iridescenceThicknessMap,de=We&&!!g.sheenColorMap,$=We&&!!g.sheenRoughnessMap,Q=!!g.specularMap,_e=!!g.specularColorMap,Pe=!!g.specularIntensityMap,L=Re&&!!g.transmissionMap,K=Re&&!!g.thicknessMap,re=!!g.gradientMap,ge=!!g.alphaMap,we=g.alphaTest>0,Ee=!!g.alphaHash,Ve=!!g.extensions,ne=sn;g.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Le=ae?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ke={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:fe,fragmentShader:Y,defines:g.defines,customVertexShaderID:xe,customFragmentShaderID:me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:k,batching:Qe,batchingColor:Qe&&R._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&R.instanceColor!==null,instancingMorph:Ce&&R.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:He,envMap:Je,envMapMode:Je&&B.mapping,envMapPMREM:ae,envMapMaxLod:ae?Le.length-1:null,envMapSize:ae?Le[0].width:null,aoMap:J,lightMap:oe,bumpMap:ye,normalMap:q,displacementMap:ue,emissiveMap:ce,normalMapObjectSpace:q&&g.normalMapType===yu,normalMapTangentSpace:q&&g.normalMapType===uc,packedNormalMap:q&&g.normalMapType===uc&&Yv(g.normalMap.format),metalnessMap:Me,roughnessMap:Te,anisotropy:Ge,anisotropyMap:Se,clearcoat:I,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:N,diffuseRoughness:at,diffuseRoughnessMap:Z,dispersion:pe,retroreflection:be,iridescence:le,iridescenceMap:X,iridescenceThicknessMap:he,sheen:We,sheenColorMap:de,sheenRoughnessMap:$,specularMap:Q,specularColorMap:_e,specularIntensityMap:Pe,transmission:Re,transmissionMap:L,thicknessMap:K,gradientMap:re,opaque:g.transparent===!1&&g.blending===Cs&&g.alphaToCoverage===!1,alphaMap:ge,alphaTest:we,alphaHash:Ee,combine:g.combine,mapUv:Oe&&p(g.map.channel),aoMapUv:J&&p(g.aoMap.channel),lightMapUv:oe&&p(g.lightMap.channel),bumpMapUv:ye&&p(g.bumpMap.channel),normalMapUv:q&&p(g.normalMap.channel),displacementMapUv:ue&&p(g.displacementMap.channel),emissiveMapUv:ce&&p(g.emissiveMap.channel),metalnessMapUv:Me&&p(g.metalnessMap.channel),roughnessMapUv:Te&&p(g.roughnessMap.channel),anisotropyMapUv:Se&&p(g.anisotropyMap.channel),clearcoatMapUv:M&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:X&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(g.sheenRoughnessMap.channel),specularMapUv:Q&&p(g.specularMap.channel),specularColorMapUv:_e&&p(g.specularColorMap.channel),specularIntensityMapUv:Pe&&p(g.specularIntensityMap.channel),transmissionMapUv:L&&p(g.transmissionMap.channel),thicknessMapUv:K&&p(g.thicknessMap.channel),alphaMapUv:ge&&p(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(q||Ge),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Oe||ge),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&q===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:se,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&ut.getTransfer(g.map.colorSpace)===xt,decodeVideoTextureEmissive:ce&&g.emissiveMap.isVideoTexture===!0&&ut.getTransfer(g.emissiveMap.colorSpace)===xt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===yt,flipSided:g.side===Xt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ve&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&g.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function y(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)w.push(D),w.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(d(w,g),m(w,g)),w.push(g.customProgramCacheKey),w.join()}function d(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let w=h[g.type],D;if(w){let C=Xn[w];D=Ou.clone(C.uniforms)}else D=g.uniforms;return D}function A(g,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new Xv(i,w,g,s),c.push(D),u.set(w,D)),D}function S(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function b(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:b}}function Zv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,v,y,d,m){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:p,material:v,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:d,group:m},i[e]=_):(_.id=h.id,_.object=h,_.geometry=p,_.material=v,_.materialVariant=a(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=d,_.group=m),e++,_}function l(h,p,v,y,d,m,_){_.reversedDepth===!0&&(d=-d);let A=o(h,p,v,y,d,m);v.transmission>0?n.push(A):v.transparent===!0?s.push(A):t.push(A)}function c(h,p,v,y,d,m){let _=o(h,p,v,y,d,m);v.transmission>0?n.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,p){t.length>1&&t.sort(h||Jv),n.length>1&&n.sort(p||id),s.length>1&&s.sort(p||id)}function f(){for(let h=e,p=i.length;h<p;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Kv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sd,i.set(n,[a])):s>=r.length?(a=new sd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new dt};break;case"SpotLight":t={position:new O,direction:new O,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ex=0;function tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nx(i){let e=new jv,t=Qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new _t,a=new _t;function o(c){let u=0,f=0,h=0,p=0,v=0,y=0,d=0,m=0,_=0,A=0,S=0,E=0,b=0,g=0,w=0,D=0;c.sort(tx);for(let R=0,U=c.length;R<U;R++){let P=c[R],F=P.color,z=P.intensity,H=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ai?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*z,f+=F.g*z,h+=F.b*z;else if(P.isSunLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,W=t.get(P);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[v]=W,n.sunShadowMap[v]=B;let te=k.getViewportCount();for(let se=0;se<te;se++)n.sunShadowMatrix[y+se]=k.getMatrix(se),n.sunShadowCascade[y+se]=k._cascadeData[se];y+=te,v++}n.sun[p]=V,p++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,W=t.get(P);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=P.shadow.matrix,E++}n.directional[d]=V,d++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(F).multiplyScalar(z),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;let k=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,k.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[_]=k.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=B,g++}_++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(F).multiplyScalar(z),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=V,A++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let k=P.shadow,W=t.get(P);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=V,m++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(z),V.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[S]=V,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==A||C.hemiLength!==S||C.numSunShadows!==v||C.numDirectionalShadows!==E||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=d,n.spot.length=_,n.rectArea.length=A,n.point.length=m,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,C.sunLength=p,C.directionalLength=d,C.pointLength=m,C.spotLength=_,C.rectAreaLength=A,C.hemiLength=S,C.numSunShadows=v,C.numDirectionalShadows=E,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=w,n.version=ex++)}function l(c,u){let f=0,h=0,p=0,v=0,y=0,d=0,m=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let S=c[_];if(S.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(S.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),v++}else if(S.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function rd(i){let e=new nx(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ix(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rd(i),e.set(s,[o])):r>=a.length?(o=new rd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`,ax=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ox=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ad=new _t,Ir=new O,wc=new O;function lx(i,e,t){let n=new ki,s=new ve,r=new ve,a=new pt,o=new Wa,l=new Xa,c={},u=t.maxTextureSize,f={[bi]:Xt,[Xt]:bi,[yt]:yt},h=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let v=new ct;v.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new mt(v,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let m=this.type;this.render=function(b,g,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===eu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(si),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=m!==this.type;P&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=b.length;F<z;F++){let H=b[F],B=H.shadow;if(B===void 0){Ke("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let V=B.getFrameExtents();s.multiply(V),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,B.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Es){if(H.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vt(s.x,s.y,{format:Ai,type:jt,minFilter:bt,magFilter:bt,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new ni(s.x,s.y,tn),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=On,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et}else H.isPointLight?(B.map=new Nr(s.x),B.map.depthTexture=new or(s.x,En)):(B.map=new Vt(s.x,s.y),B.map.depthTexture=new ni(s.x,s.y,En)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=On,this.type===Sr?(B.map.depthTexture.compareFunction=k?fc:dc,B.map.depthTexture.minFilter=bt,B.map.depthTexture.magFilter=bt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,w);let te=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let se=0;se<W;se++){let fe=B.getCamera(se);if(H.isPointLight){let Y=B.camera,xe=B.matrix,me=H.distance||Y.far;me!==Y.far&&(Y.far=me,Y.updateProjectionMatrix()),Ir.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Ir),wc.copy(Y.position),wc.add(ax[se]),Y.up.copy(ox[se]),Y.lookAt(wc),Y.updateMatrixWorld(),xe.makeTranslation(-Ir.x,-Ir.y,-Ir.z),ad.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ad,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,se),i.clear();else{se===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(se);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=B.getFrustum(se),S(g,w,fe,H,te,this.type)}B.isPointLightShadow!==!0&&this.type===Es&&_(B,w),B.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(D,C,R)};function _(b,g){let w=e.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Vt(s.x,s.y,{format:Ai,type:jt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,w,h,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,w,p,y,null)}function A(b,g,w,D){let C=null,R=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)C=R;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=C.uuid,P=g.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let z=F[P];z===void 0&&(z=C.clone(),F[P]=z,g.addEventListener("dispose",E)),C=z}if(C.visible=g.visible,C.wireframe=g.wireframe,D===Es?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:f[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=w}return C}function S(b,g,w,D,C,R){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Es)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let F=e.update(b),z=b.material;if(Array.isArray(z)){let H=F.groups;for(let B=0,V=H.length;B<V;B++){let k=H[B],W=z[k.materialIndex];if(W&&W.visible){let te=A(b,W,D,R);b.onBeforeShadow(i,b,g,w,F,te,k),i.renderBufferDirect(w,null,F,te,b,k),b.onAfterShadow(i,b,g,w,F,te,k)}}}else if(z.visible){let H=A(b,z,D,R);b.onBeforeShadow(i,b,g,w,F,H,null),i.renderBufferDirect(w,null,F,H,b,null),b.onAfterShadow(i,b,g,w,F,H,null)}}let P=b.children;for(let F=0,z=P.length;F<z;F++)S(P[F],g,w,D,C,R)}function E(b){b.target.removeEventListener("dispose",E);for(let w in c){let D=c[w],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function cx(i,e){function t(){let L=!1,K=new pt,re=null,ge=new pt(0,0,0,0);return{setMask:function(we){re!==we&&!L&&(i.colorMask(we,we,we,we),re=we)},setLocked:function(we){L=we},setClear:function(we,Ee,Ve,ne,Le){Le===!0&&(we*=ne,Ee*=ne,Ve*=ne),K.set(we,Ee,Ve,ne),ge.equals(K)===!1&&(i.clearColor(we,Ee,Ve,ne),ge.copy(K))},reset:function(){L=!1,re=null,ge.set(-1,0,0,0)}}}function n(){let L=!1,K=!1,re=null,ge=null,we=null;return{setReversed:function(Ee){if(K!==Ee){let Ve=e.get("EXT_clip_control");Ee?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),K=Ee;let ne=we;we=null,this.setClear(ne)}},getReversed:function(){return K},setTest:function(Ee){Ee?Ae(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!L&&(i.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(K&&(Ee=Iu[Ee]),ge!==Ee){switch(Ee){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ee}},setLocked:function(Ee){L=Ee},setClear:function(Ee){we!==Ee&&(we=Ee,K&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){L=!1,re=null,ge=null,we=null,K=!1}}}function s(){let L=!1,K=null,re=null,ge=null,we=null,Ee=null,Ve=null,ne=null,Le=null;return{setTest:function(ke){L||(ke?Ae(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ke){K!==ke&&!L&&(i.stencilMask(ke),K=ke)},setFunc:function(ke,Ne,it){(re!==ke||ge!==Ne||we!==it)&&(i.stencilFunc(ke,Ne,it),re=ke,ge=Ne,we=it)},setOp:function(ke,Ne,it){(Ee!==ke||Ve!==Ne||ne!==it)&&(i.stencilOp(ke,Ne,it),Ee=ke,Ve=Ne,ne=it)},setLocked:function(ke){L=ke},setClear:function(ke){Le!==ke&&(i.clearStencil(ke),Le=ke)},reset:function(){L=!1,K=null,re=null,ge=null,we=null,Ee=null,Ve=null,ne=null,Le=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,v=[],y=null,d=!1,m=null,_=null,A=null,S=null,E=null,b=null,g=null,w=new dt(0,0,0),D=0,C=!1,R=null,U=null,P=null,F=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=V>=2);let W=null,te={},se=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Y=new pt().fromArray(se),xe=new pt().fromArray(fe);function me(L,K,re,ge){let we=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(L,Ee),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<re;Ve++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(K+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ee}let Ie={};Ie[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(ms),q(!1),ue(Wl),Ae(i.CULL_FACE),oe(si);function Ae(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ce(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Qe(L,K){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[L]===K?!1:(i.bindFramebuffer(L,K),h[L]=K,!0)}function Oe(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function He(L,K){let re=v,ge=!1;if(L){re=p.get(K),re===void 0&&(re=[],p.set(K,re));let we=L.textures;if(re.length!==we.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ve=we.length;Ee<Ve;Ee++)re[Ee]=i.COLOR_ATTACHMENT0+Ee;re.length=we.length,ge=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ge=!0);ge&&i.drawBuffers(re)}function Je(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let ae={[Yi]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};ae[iu]=i.MIN,ae[su]=i.MAX;let J={[Ps]:i.ZERO,[ru]:i.ONE,[au]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[uu]:i.SRC_ALPHA_SATURATE,[Is]:i.DST_COLOR,[lu]:i.DST_ALPHA,[ou]:i.ONE_MINUS_SRC_COLOR,[$l]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[du]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[pu]:i.CONSTANT_ALPHA,[mu]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(L,K,re,ge,we,Ee,Ve,ne,Le,ke){if(L===si){d===!0&&(Ce(i.BLEND),d=!1);return}if(d===!1&&(Ae(i.BLEND),d=!0),L!==Rs){if(L!==m||ke!==C){if((_!==Yi||E!==Yi)&&(i.blendEquation(i.FUNC_ADD),_=Yi,E=Yi),ke)switch(L){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kt:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",L);break}else switch(L){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",L);break}A=null,S=null,b=null,g=null,w.set(0,0,0),D=0,m=L,C=ke}return}we=we||K,Ee=Ee||re,Ve=Ve||ge,(K!==_||we!==E)&&(i.blendEquationSeparate(ae[K],ae[we]),_=K,E=we),(re!==A||ge!==S||Ee!==b||Ve!==g)&&(i.blendFuncSeparate(J[re],J[ge],J[Ee],J[Ve]),A=re,S=ge,b=Ee,g=Ve),(ne.equals(w)===!1||Le!==D)&&(i.blendColor(ne.r,ne.g,ne.b,Le),w.copy(ne),D=Le),m=L,C=!1}function ye(L,K){L.side===yt?Ce(i.CULL_FACE):Ae(i.CULL_FACE);let re=L.side===Xt;K&&(re=!re),q(re),L.blending===Cs&&L.transparent===!1?oe(si):oe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ge=L.stencilWrite;o.setTest(ge),ge&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Me(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(L){R!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),R=L)}function ue(L){L!==jh?(Ae(i.CULL_FACE),L!==U&&(L===Wl?i.cullFace(i.BACK):L===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),U=L}function ce(L){L!==P&&(B&&i.lineWidth(L),P=L)}function Me(L,K,re){L?(Ae(i.POLYGON_OFFSET_FILL),(F!==K||z!==re)&&(F=K,z=re,a.getReversed()&&(K=-K,re=-re),i.polygonOffset(K,re))):Ce(i.POLYGON_OFFSET_FILL)}function Te(L){L?Ae(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Ge(L){L===void 0&&(L=i.TEXTURE0+H-1),W!==L&&(i.activeTexture(L),W=L)}function I(L,K,re){re===void 0&&(W===null?re=i.TEXTURE0+H-1:re=W);let ge=te[re];ge===void 0&&(ge={type:void 0,texture:void 0},te[re]=ge),(ge.type!==L||ge.texture!==K)&&(W!==re&&(i.activeTexture(re),W=re),i.bindTexture(L,K||Ie[L]),ge.type=L,ge.texture=K)}function at(){let L=te[W];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function le(){try{i.texSubImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function We(){try{i.texSubImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function M(){try{i.texStorage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function N(){try{i.texImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Z(){try{i.texImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function X(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function he(L,K){f[L]!==K&&(i.pixelStorei(L,K),f[L]=K)}function de(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function $(L){xe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),xe.copy(L))}function Q(L,K){let re=c.get(K);re===void 0&&(re=new WeakMap,c.set(K,re));let ge=re.get(L);ge===void 0&&(ge=i.getUniformBlockIndex(K,L.name),i.uniformBlockBinding(K,ge,ge),re.set(L,ge))}function _e(L,K,re){let we=c.get(K).get(L);l[we]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,re),l[we]=re)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},W=null,te={},h={},l={},p=new WeakMap,v=[],y=null,d=!1,m=null,_=null,A=null,S=null,E=null,b=null,g=null,w=new dt(0,0,0),D=0,C=!1,R=null,U=null,P=null,F=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:Ce,bindFramebuffer:Qe,getBoundFramebuffer:Oe,drawBuffers:He,useProgram:Je,setBlending:oe,setMaterial:ye,setFlipSided:q,setCullFace:ue,setLineWidth:ce,setPolygonOffset:Me,setScissorTest:Te,activeTexture:Ge,bindTexture:I,unbindTexture:at,compressedTexImage2D:pe,compressedTexImage3D:be,texImage2D:N,texImage3D:Z,pixelStorei:he,getParameter:X,updateUBOMapping:Q,uniformBlockBinding:_e,texStorage2D:M,texStorage3D:x,texSubImage2D:le,texSubImage3D:We,compressedTexSubImage2D:Re,compressedTexSubImage3D:Se,scissor:de,viewport:$,reset:Pe}}function hx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,f=new Set,h,p=new WeakMap,v=new Set,y=new FinalizationRegistry(M=>v.delete(M)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,x){return d?new OffscreenCanvas(M,x):gs("canvas")}function _(M,x,N){let Z=1,X=Se(M);if((X.width>N||X.height>N)&&(Z=N/Math.max(X.width,X.height)),Z<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let he=Math.floor(Z*X.width),de=Math.floor(Z*X.height);h===void 0&&(h=m(he,de));let $=x?m(he,de):h;return $.width=he,$.height=de,$.getContext("2d").drawImage(M,0,0,he,de),Ke("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+he+"x"+de+")."),$}else return"data"in M&&Ke("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),M;return M}function A(M){return M.type===tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function S(M){i.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(M,x,N,Z,X,he=!1){if(M!==null){if(i[M]!==void 0)return i[M];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let de;Z&&(de=e.get("EXT_texture_norm16"),de||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(N===i.FLOAT&&($=i.R32F),N===i.HALF_FLOAT&&($=i.R16F),N===i.UNSIGNED_BYTE&&($=i.R8),N===i.UNSIGNED_SHORT&&de&&($=de.R16_EXT),N===i.SHORT&&de&&($=de.R16_SNORM_EXT)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.R8UI),N===i.UNSIGNED_SHORT&&($=i.R16UI),N===i.UNSIGNED_INT&&($=i.R32UI),N===i.BYTE&&($=i.R8I),N===i.SHORT&&($=i.R16I),N===i.INT&&($=i.R32I)),x===i.RG&&(N===i.FLOAT&&($=i.RG32F),N===i.HALF_FLOAT&&($=i.RG16F),N===i.UNSIGNED_BYTE&&($=i.RG8),N===i.UNSIGNED_SHORT&&de&&($=de.RG16_EXT),N===i.SHORT&&de&&($=de.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RG8UI),N===i.UNSIGNED_SHORT&&($=i.RG16UI),N===i.UNSIGNED_INT&&($=i.RG32UI),N===i.BYTE&&($=i.RG8I),N===i.SHORT&&($=i.RG16I),N===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RGB8UI),N===i.UNSIGNED_SHORT&&($=i.RGB16UI),N===i.UNSIGNED_INT&&($=i.RGB32UI),N===i.BYTE&&($=i.RGB8I),N===i.SHORT&&($=i.RGB16I),N===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RGBA8UI),N===i.UNSIGNED_SHORT&&($=i.RGBA16UI),N===i.UNSIGNED_INT&&($=i.RGBA32UI),N===i.BYTE&&($=i.RGBA8I),N===i.SHORT&&($=i.RGBA16I),N===i.INT&&($=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_SHORT&&de&&($=de.RGB16_EXT),N===i.SHORT&&de&&($=de.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let Q=he?er:ut.getTransfer(X);N===i.FLOAT&&($=i.RGBA32F),N===i.HALF_FLOAT&&($=i.RGBA16F),N===i.UNSIGNED_BYTE&&($=Q===xt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&de&&($=de.RGBA16_EXT),N===i.SHORT&&de&&($=de.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(M,x){let N;return M?x===null||x===En||x===$i?N=i.DEPTH24_STENCIL8:x===tn?N=i.DEPTH32F_STENCIL8:x===Ls&&(N=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===En||x===$i?N=i.DEPTH_COMPONENT24:x===tn?N=i.DEPTH_COMPONENT32F:x===Ls&&(N=i.DEPTH_COMPONENT16),N}function w(M,x){return A(M)===!0||M.isFramebufferTexture&&M.minFilter!==Et&&M.minFilter!==bt?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function D(M){let x=new WeakRef(M);n.get(M).__ref=x,v.add(x),y.register(M,x,x)}function C(M){let x=n.get(M).__ref;x!==void 0&&(v.delete(x),y.unregister(x))}function R(M){P(M.target)}function U(M){F(M.target)}function P(M){M.removeEventListener("dispose",R),C(M),H(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&f.delete(M)}function F(M){M.removeEventListener("dispose",U),C(M),V(M)}function z(){for(let M of v){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?F(x):P(x))}v.clear(),f.clear()}function H(M){let x=n.get(M);if(x.__webglInit===void 0)return;let N=M.source,Z=p.get(N);if(Z){let X=Z[x.__cacheKey];X.usedTimes--,X.usedTimes===0&&B(M),Object.keys(Z).length===0&&p.delete(N)}n.remove(M)}function B(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let N=M.source,Z=p.get(N);delete Z[x.__cacheKey],a.memory.textures--}function V(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let N=M.depthTexture;if(N&&N.renderTarget===M&&P(N),M.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let he=0;he<x.__webglFramebuffer[X].length;he++)i.deleteFramebuffer(x.__webglFramebuffer[X][he]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Z=M.textures;for(let X=0,he=Z.length;X<he;X++){let de=n.get(Z[X]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(Z[X])}n.remove(M)}let k=0;function W(){k=0}function te(){return k}function se(M){k=M}function fe(){let M=k;return M>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,M}function Y(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function xe(M,x){let N=n.get(M);if(M.isVideoTexture&&We(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&N.__version!==M.version){let Z=M.image;if(Z===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(N,M,x);return}}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function me(M,x){let N=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){oe(N,M,x);return}else M.isExternalTexture&&(N.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function Ie(M,x){let N=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){oe(N,M,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function Ae(M,x){let N=n.get(M);if(M.version>0&&N.__version!==M.version){ye(N,M,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let Ce={[zi]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},Qe={[Et]:i.NEAREST,[so]:i.NEAREST_MIPMAP_NEAREST,[sc]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[xu]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Oe={[Su]:i.NEVER,[pc]:i.ALWAYS,[bu]:i.LESS,[dc]:i.LEQUAL,[wu]:i.EQUAL,[fc]:i.GEQUAL,[Au]:i.GREATER,[Tu]:i.NOTEQUAL};function He(M,x){let N=x.magFilter,Z=x.minFilter;if(x.type===tn&&x.format!==On&&x.format!==Hn&&e.has("OES_texture_float_linear")===!1&&((N!==Et||Z!==Et&&Z!==so)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Et,Z=Z!==Et&&Z!==bt&&x.mipmaps.length>0?so:Et),i.texParameteri(M,i.TEXTURE_WRAP_S,Ce[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Ce[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Ce[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,Qe[N]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,Qe[Z]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Oe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Et||x.minFilter!==sc&&x.minFilter!==ai||x.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Je(M,x){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",R),D(x));let Z=x.source,X=p.get(Z);X===void 0&&(X={},p.set(Z,X));let he=Y(x);if(he!==M.__cacheKey){X[he]===void 0&&(X[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),X[he].usedTimes++;let de=X[M.__cacheKey];de!==void 0&&(X[M.__cacheKey].usedTimes--,de.usedTimes===0&&B(x)),M.__cacheKey=he,M.__webglTexture=X[he].texture}return N}function ae(M,x,N){return Math.floor(Math.floor(M/N)/x)}function J(M,x,N,Z){let he=M.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,Z,x.data);else{he.sort((Pe,L)=>Pe.start-L.start);let de=0;for(let Pe=1;Pe<he.length;Pe++){let L=he[de],K=he[Pe],re=L.start+L.count,ge=ae(K.start,x.width,4),we=ae(L.start,x.width,4);K.start<=re+1&&ge===we&&ae(K.start+K.count-1,x.width,4)===ge?L.count=Math.max(L.count,K.start+K.count-L.start):(++de,he[de]=K)}he.length=de+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Pe=0,L=he.length;Pe<L;Pe++){let K=he[Pe],re=Math.floor(K.start/4),ge=Math.ceil(K.count/4),we=re%x.width,Ee=Math.floor(re/x.width),Ve=ge,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,we,Ee,Ve,ne,N,Z,x.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function oe(M,x,N){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let X=Je(M,x),he=x.source;t.bindTexture(Z,M.__webglTexture,i.TEXTURE0+N);let de=n.get(he);if(he.version!==de.__version||X===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ne=ut.getPrimaries(ut.workingColorSpace),Le=x.colorSpace===oi?null:ut.getPrimaries(x.colorSpace),ke=x.colorSpace===oi||ne===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=_(x.image,!1,s.maxTextureSize);Q=Re(x,Q);let _e=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),L=b(x.internalFormat,_e,Pe,x.normalized,x.colorSpace,x.isVideoTexture);He(Z,x);let K,re=x.mipmaps,ge=x.isVideoTexture!==!0,we=de.__version===void 0||X===!0,Ee=he.dataReady,Ve=w(x,Q);if(x.isDepthTexture)L=g(x.format===Hn,x.type),we&&(ge?t.texStorage2D(i.TEXTURE_2D,1,L,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,_e,Pe,null));else if(x.isDataTexture)if(re.length>0){ge&&we&&t.texStorage2D(i.TEXTURE_2D,Ve,L,re[0].width,re[0].height);for(let ne=0,Le=re.length;ne<Le;ne++)K=re[ne],ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,K.width,K.height,_e,Pe,K.data):t.texImage2D(i.TEXTURE_2D,ne,L,K.width,K.height,0,_e,Pe,K.data);x.generateMipmaps=!1}else ge?(we&&t.texStorage2D(i.TEXTURE_2D,Ve,L,Q.width,Q.height),Ee&&J(x,Q,_e,Pe)):t.texImage2D(i.TEXTURE_2D,0,L,Q.width,Q.height,0,_e,Pe,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ge&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,L,re[0].width,re[0].height,Q.depth);for(let ne=0,Le=re.length;ne<Le;ne++)if(K=re[ne],x.format!==Cn)if(_e!==null)if(ge){if(Ee)if(x.layerUpdates.size>0){let ke=Sc(K.width,K.height,x.format,x.type);for(let Ne of x.layerUpdates){let it=K.data.subarray(Ne*ke/K.data.BYTES_PER_ELEMENT,(Ne+1)*ke/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ne,K.width,K.height,1,_e,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,Q.depth,_e,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,L,K.width,K.height,Q.depth,0,K.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,Q.depth,_e,Pe,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,L,K.width,K.height,Q.depth,0,_e,Pe,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ge&&we&&t.texStorage2D(i.TEXTURE_2D,Ve,L,re[0].width,re[0].height);for(let ne=0,Le=re.length;ne<Le;ne++)K=re[ne],x.format!==Cn?_e!==null?ge?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,K.width,K.height,_e,K.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,L,K.width,K.height,0,K.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,K.width,K.height,_e,Pe,K.data):t.texImage2D(i.TEXTURE_2D,ne,L,K.width,K.height,0,_e,Pe,K.data)}else if(x.isDataArrayTexture)if(ge){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,L,Q.width,Q.height,Q.depth),Ee)if(x.layerUpdates.size>0){let ne=Sc(Q.width,Q.height,x.format,x.type);for(let Le of x.layerUpdates){let ke=Q.data.subarray(Le*ne/Q.data.BYTES_PER_ELEMENT,(Le+1)*ne/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,Q.width,Q.height,1,_e,Pe,ke)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_e,Pe,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,_e,Pe,Q.data);else if(x.isData3DTexture)ge?(we&&t.texStorage3D(i.TEXTURE_3D,Ve,L,Q.width,Q.height,Q.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_e,Pe,Q.data)):t.texImage3D(i.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,_e,Pe,Q.data);else if(x.isFramebufferTexture){if(we)if(ge)t.texStorage2D(i.TEXTURE_2D,Ve,L,Q.width,Q.height);else{let ne=Q.width,Le=Q.height;for(let ke=0;ke<Ve;ke++)t.texImage2D(i.TEXTURE_2D,ke,L,ne,Le,0,_e,Pe,null),ne>>=1,Le>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ne){ne.appendChild(Q),f.add(x),ne.onpaint=it=>{let Ut=it.changedElements;for(let _n of f)Ut.includes(_n.image)&&(_n.needsUpdate=!0)},ne.requestPaint();return}let Le;try{Le=ne.getElementImageDefaultSize(Q)}catch(it){if(it.name!=="InvalidStateError")throw it;ne.requestPaint();return}let ke=Math.ceil(Le.width),Ne=Math.ceil(Le.height);if(ke===0||Ne===0)return;(we||M.__width!==ke||M.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=ke,M.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:ke,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ge&&we){let ne=Se(re[0]);t.texStorage2D(i.TEXTURE_2D,Ve,L,ne.width,ne.height)}for(let ne=0,Le=re.length;ne<Le;ne++)K=re[ne],ge?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,_e,Pe,K):t.texImage2D(i.TEXTURE_2D,ne,L,_e,Pe,K);x.generateMipmaps=!1}else if(ge){if(we){let ne=Se(Q);t.texStorage2D(i.TEXTURE_2D,Ve,L,ne.width,ne.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Pe,Q)}else t.texImage2D(i.TEXTURE_2D,0,L,_e,Pe,Q);A(x)&&x.mipmapsAutoUpdate===!0&&S(Z),de.__version=he.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function ye(M,x,N){if(x.image.length!==6)return;let Z=Je(M,x),X=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+N);let he=n.get(X);if(X.version!==he.__version||Z===!0){t.activeTexture(i.TEXTURE0+N);let de=ut.getPrimaries(ut.workingColorSpace),$=x.colorSpace===oi?null:ut.getPrimaries(x.colorSpace),Q=x.colorSpace===oi||de===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _e=x.isCompressedTexture||x.image[0].isCompressedTexture,Pe=x.image[0]&&x.image[0].isDataTexture,L=[];for(let Ne=0;Ne<6;Ne++)!_e&&!Pe?L[Ne]=_(x.image[Ne],!0,s.maxCubemapSize):L[Ne]=Pe?x.image[Ne].image:x.image[Ne],L[Ne]=Re(x,L[Ne]);let K=L[0],re=r.convert(x.format,x.colorSpace),ge=r.convert(x.type),we=b(x.internalFormat,re,ge,x.normalized,x.colorSpace),Ee=x.isVideoTexture!==!0,Ve=he.__version===void 0||Z===!0,ne=X.dataReady,Le=w(x,K);He(i.TEXTURE_CUBE_MAP,x);let ke;if(x.isDepthTexture){if(we=g(x.format===Hn,x.type),Ve)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,K.width,K.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,K.width,K.height,0,re,ge,null)}else if(_e){Ee&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,we,K.width,K.height);for(let Ne=0;Ne<6;Ne++){ke=L[Ne].mipmaps;for(let it=0;it<ke.length;it++){let Ut=ke[it];x.format!==Cn?re!==null?Ee?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it,0,0,Ut.width,Ut.height,re,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it,we,Ut.width,Ut.height,0,Ut.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it,0,0,Ut.width,Ut.height,re,ge,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it,we,Ut.width,Ut.height,0,re,ge,Ut.data)}}}else{if(ke=x.mipmaps,Ee&&Ve){ke.length>0&&Le++;let Ne=Se(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,we,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Pe){Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,L[Ne].width,L[Ne].height,re,ge,L[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,L[Ne].width,L[Ne].height,0,re,ge,L[Ne].data);for(let it=0;it<ke.length;it++){let _n=ke[it].image[Ne].image;Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it+1,0,0,_n.width,_n.height,re,ge,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it+1,we,_n.width,_n.height,0,re,ge,_n.data)}}else{Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,re,ge,L[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,re,ge,L[Ne]);for(let it=0;it<ke.length;it++){let Ut=ke[it];Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it+1,0,0,re,ge,Ut.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it+1,we,re,ge,Ut.image[Ne])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),he.__version=X.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function q(M,x,N,Z,X,he){let de=r.convert(N.format,N.colorSpace),$=r.convert(N.type),Q=b(N.internalFormat,de,$,N.normalized,N.colorSpace),_e=n.get(x),Pe=n.get(N);if(Pe.__renderTarget=x,!_e.__hasExternalTextures){let L=Math.max(1,x.width>>he),K=Math.max(1,x.height>>he);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,he,Q,L,K,x.depth,0,de,$,null):t.texImage2D(X,he,Q,L,K,0,de,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,X,Pe.__webglTexture,0,be(x)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,X,Pe.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(M,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let Z=x.depthTexture,X=Z&&Z.isDepthTexture?Z.type:null,he=g(x.stencilBuffer,X),de=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(x),he,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,M)}else{let Z=x.textures;for(let X=0;X<Z.length;X++){let he=Z[X],de=r.convert(he.format,he.colorSpace),$=r.convert(he.type),Q=b(he.internalFormat,de,$,he.normalized,he.colorSpace);le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(x),Q,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(M,x,N){let Z=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(x.depthTexture);X.__renderTarget=x;let he=Z?x.depthTexture.image[0]:x.depthTexture.image;(!X.__webglTexture||he.width!==x.width||he.height!==x.height)&&(he.width=x.width,he.height=x.height,x.depthTexture.needsUpdate=!0),Z?Ae(x.depthTexture,0):xe(x.depthTexture,0);let de=X.__webglTexture,$=be(x),Q=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,_e=x.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===On)le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,Q,de,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,_e,Q,de,0);else if(x.depthTexture.format===Hn)le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,Q,de,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,_e,Q,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(M){let x=n.get(M),N=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let Z=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let X=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",X)};Z.addEventListener("dispose",X),x.__depthDisposeCallback=X}x.__boundDepthTexture=Z}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(N)for(let Z=0;Z<6;Z++)ce(x.__webglFramebuffer[Z],M,Z);else M.texture.mipmaps.length>0?ce(x.__webglFramebuffer[0],M,0):ce(x.__webglFramebuffer,M,0);else if(N){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),ue(x.__webglDepthbuffer[Z],M,!1);else{let X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,he)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ue(x.__webglDepthbuffer,M,!1);else{let X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(M,x,N){let Z=n.get(M);x!==void 0&&q(Z.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Me(M)}function Ge(M){let x=M.texture,N=n.get(M),Z=n.get(x);M.addEventListener("dispose",U),D(M);let X=M.textures,he=M.isWebGLCubeRenderTarget===!0,de=X.length>1;if(de||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),he){N.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){N.__webglFramebuffer[$]=[];for(let Q=0;Q<x.mipmaps.length;Q++)N.__webglFramebuffer[$][Q]=i.createFramebuffer()}else N.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps.length>0){N.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)N.__webglFramebuffer[$]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(de)for(let $=0,Q=X.length;$<Q;$++){let _e=n.get(X[$]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&le(M)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let $=0;$<X.length;$++){let Q=X[$];N.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[$]);let _e=r.convert(Q.format,Q.colorSpace),Pe=r.convert(Q.type),L=b(Q.internalFormat,_e,Pe,Q.normalized,Q.colorSpace,M.isXRRenderTarget===!0),K=be(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,L,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,N.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(N.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),He(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)q(N.__webglFramebuffer[$][Q],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else q(N.__webglFramebuffer[$],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(de){for(let $=0,Q=X.length;$<Q;$++){let _e=X[$],Pe=n.get(_e),L=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(L=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Pe.__webglTexture),He(L,_e),q(N.__webglFramebuffer,M,_e,i.COLOR_ATTACHMENT0+$,L,0),A(_e)&&S(L)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&($=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,Z.__webglTexture),He($,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)q(N.__webglFramebuffer[Q],M,x,i.COLOR_ATTACHMENT0,$,Q);else q(N.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,$,0);A(x)?S($):x.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&Me(M)}function I(M){let x=M.textures;for(let N=0,Z=x.length;N<Z;N++){let X=x[N];if(A(X)&&X.mipmapsAutoUpdate===!0){let he=E(M),de=n.get(X).__webglTexture;t.bindTexture(he,de),S(he),t.unbindTexture()}}}let at=[];function pe(M){if(M.samples>0){if(le(M)===!1){let x=M.textures,N=M.width,Z=M.height,X=i.COLOR_BUFFER_BIT,he=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(M),$=x.length>1;if($)for(let _e=0;_e<x.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let _e=0;_e<x.length;_e++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[_e]);let Pe=n.get(x[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,N,Z,0,0,N,Z,X,i.NEAREST),l===!0&&(at.length=0,at.push(i.COLOR_ATTACHMENT0+_e),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&at.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let _e=0;_e<x.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,de.__webglColorRenderbuffer[_e]);let Pe=n.get(x[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function be(M){return Math.min(s.maxSamples,M.samples)}function le(M){let x=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function We(M){let x=a.render.frame;u.get(M)!==x&&(u.set(M,x),M.update())}function Re(M,x){let N=M.colorSpace,Z=M.format,X=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||N!==Qn&&N!==oi&&(ut.getTransfer(N)===xt?(Z!==Cn||X!==pn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",N)),x}function Se(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=W,this.getTextureUnits=te,this.setTextureUnits=se,this.setTexture2D=xe,this.setTexture2DArray=me,this.setTexture3D=Ie,this.setTextureCube=Ae,this.rebindTextures=Te,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=q,this.useMultisampledRTT=le,this.dispose=z}function ux(i,e){function t(n,s=oi){let r,a=ut.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rc)return i.BYTE;if(n===ac)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===ro)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===cc)return i.ALPHA;if(n===hc)return i.RGB;if(n===Cn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===Ns)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Ar||n===Tr||n===Er||n===Cr)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===vo||n===xo||n===_o||n===yo||n===Rr||n===Mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===vo)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_o)return r.COMPRESSED_R11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===So||n===bo||n===wo||n===Ao||n===To||n===Eo||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===No||n===Do||n===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===Oo||n===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fo)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===ko||n===Pr||n===Vo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,v=null,y=typeof XRWebGLBinding<"u",d=new Lc,m={},_=t.getContextAttributes(),A=null,S=null,E=[],b=[],g=new ve,w=null,D=null,C=new Ht;C.viewport=new pt;let R=new Ht;R.viewport=new pt;let U=[C,R],P=new no,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xe=E[Y];return xe===void 0&&(xe=new ys,E[Y]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Y){let xe=E[Y];return xe===void 0&&(xe=new ys,E[Y]=xe),xe.getGripSpace()},this.getHand=function(Y){let xe=E[Y];return xe===void 0&&(xe=new ys,E[Y]=xe),xe.getHandSpace()};function H(Y){let xe=b.indexOf(Y.inputSource);if(xe===-1)return;let me=E[xe];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||a),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<E.length;Y++){let xe=b[Y];xe!==null&&(b[Y]=null,E[Y].disconnect(xe))}F=null,z=null,d.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(A),p=null,h=null,f=null,s=null,S=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,Ae=null;_.depth&&(Ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=_.stencil?Hn:On,Ie=_.stencil?$i:En);let Ce={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Vt(h.textureWidth,h.textureHeight,{format:Cn,type:pn,depthTexture:new ni(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Vt(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(Y){for(let xe=0;xe<Y.removed.length;xe++){let me=Y.removed[xe],Ie=b.indexOf(me);Ie>=0&&(b[Ie]=null,E[Ie].disconnect(me))}for(let xe=0;xe<Y.added.length;xe++){let me=Y.added[xe],Ie=b.indexOf(me);if(Ie===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=b.length){b.push(me),Ie=Ce;break}else if(b[Ce]===null){b[Ce]=me,Ie=Ce;break}if(Ie===-1)break}let Ae=E[Ie];Ae&&Ae.connect(me)}}function k(Y,xe){xe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let xe=Y.near,me=Y.far;d.texture!==null&&(d.depthNear>0&&(xe=d.depthNear),d.depthFar>0&&(me=d.depthFar)),P.near=R.near=C.near=xe,P.far=R.far=C.far=me,(F!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,z=P.far),P.layers.mask=Y.layers.mask|6,C.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let Ie=Y.parent,Ae=P.cameras;k(P,Ie);for(let Ce=0;Ce<Ae.length;Ce++)k(Ae[Ce],Ie);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,P,Ie)};function W(Y,xe,me){me===null?Y.matrix.copy(xe.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xe.projectionMatrix),Y.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Pa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(Y){return m[Y]};let te=null;function se(Y,xe){if(u=xe.getViewerPose(c||a),v=xe,u!==null){let me=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Ie=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Ie=!0);for(let Oe=0;Oe<me.length;Oe++){let He=me[Oe],Je=null;if(p!==null)Je=p.getViewport(He);else{let J=f.getViewSubImage(h,He);Je=J.viewport,Oe===0&&(e.setRenderTargetTextures(S,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(S))}let ae=U[Oe];ae===void 0&&(ae=new Ht,ae.layers.enable(Oe),ae.viewport=new pt,U[Oe]=ae),ae.matrix.fromArray(He.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(He.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Je.x,Je.y,Je.width,Je.height),Oe===0&&(P.matrix.copy(ae.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ie===!0&&P.cameras.push(ae)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Oe=f.getDepthInformation(me[0]);Oe&&Oe.isValid&&Oe.texture&&d.init(Oe,s.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Oe=0;Oe<me.length;Oe++){let He=me[Oe].camera;if(He){let Je=m[He];Je||(Je=new lr,m[He]=Je);let ae=f.getCameraImage(He);Je.sourceTexture=ae}}}}for(let me=0;me<E.length;me++){let Ie=b[me],Ae=E[me];Ie!==null&&Ae!==void 0&&Ae.update(Ie,xe,c||a)}te&&te(Y,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),v=null}let fe=new od;fe.setAnimationLoop(se),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},px=new _t,vd=new nt;vd.set(-1,0,0,0,1,0,0,0,1);function mx(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,_c(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),h(d,m),m.isMeshPhysicalMaterial&&p(d,m,S)):m.isMeshMatcapMaterial?(r(d,m),v(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),y(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,_,A):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Xt&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Xt&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=e.get(m),A=_.envMap,S=_.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(vd),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,_,A){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=A*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function h(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,m){m.matcap&&(d.matcap.value=m.matcap)}function y(d,m){let _=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,e,t,n){let s={},r={};function a(_,A){let S=A.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,A){let S=s[_.id];S===void 0&&(v(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",d));let E=A.program;n.updateUBOMapping(_,E);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let A=i.createBuffer(),S=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,g=S.length;b<g;b++){let w=S[b];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)u(w[D],b,D,E);else u(w,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,A,S,E){if(h(_,A,S,E)===!0){let b=_.__offset,g=_.value;if(Array.isArray(g)){let w=0;for(let D=0;D<g.length;D++){let C=g[D],R=y(C,!0);f(C,_.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function f(_,A,S){typeof _=="number"||typeof _=="boolean"?A[S]=_:_.isMatrix3?(A[S]=_.elements[0],A[S+1]=_.elements[1],A[S+2]=_.elements[2],A[S+3]=0,A[S+4]=_.elements[3],A[S+5]=_.elements[4],A[S+6]=_.elements[5],A[S+7]=0,A[S+8]=_.elements[6],A[S+9]=_.elements[7],A[S+10]=_.elements[8],A[S+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-S),S):_.toArray(A,S)}function h(_,A,S,E){let b=_.value,g=A+"_"+S;if(Array.isArray(b)){E[g]===void 0&&(E[g]=[]);let w=E[g],D=!1;for(let C=0;C<b.length;C++)p(b[C],w,C)===!0&&(D=!0);return D}return p(b,E,g)}function p(_,A,S){if(A[S]===void 0)return typeof _=="number"||typeof _=="boolean"?A[S]=_:ArrayBuffer.isView(_)?A[S]=_.slice():A[S]=_.clone(),!0;{let E=A[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return A[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function v(_){let A=_.uniforms,S=0,E=16;for(let g=0,w=A.length;g<w;g++){let D=Array.isArray(A[g])?A[g]:[A[g]];for(let C=0,R=D.length;C<R;C++){let U=D[C],P=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(A[g])||Array.isArray(U.value),z=S;for(let B=0,V=P.length;B<V;B++){let k=P[B],W=y(k,F),te=S%E,se=te%W.boundary,fe=te+se;S+=se,fe!==0&&E-fe<W.storage&&(S+=E-fe),B===0&&(z=S),S+=W.storage}let H=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new H((S-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let b=S%E;return b>0&&(S+=E-b),_.__size=S,_.__cache={},this}function y(_,A){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(_){let A=_.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function xx(){return Wn===null&&(Wn=new ei(vx,16,16,Ai,jt),Wn.name="DFG_LUT",Wn.minFilter=bt,Wn.magFilter=bt,Wn.wrapS=Un,Wn.wrapT=Un,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var Fs=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=pn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let y=p,d=new Set([ho,co,lo]),m=new Set([pn,En,Ls,$i,ao,oo]),_=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,g=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,U=null,P=null,F=null,z=null;this._outputColorSpace=Gt;let H=0,B=0,V=null,k=-1,W=null,te=new pt,se=new pt,fe=null,Y=new dt(0),xe=0,me=t.width,Ie=t.height,Ae=1,Ce=null,Qe=null,Oe=new pt(0,0,me,Ie),He=new pt(0,0,me,Ie),Je=!1,ae=new ki,J=new Ua,oe=!1,ye=!1,q=new _t,ue=new O,ce=new pt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ge(){return V===null?Ae:1}let I=n;function at(T,G){return t.getContext(T,G)}let pe,be,le,We,Re,Se,M,x,N,Z,X,he,de,$,Q,_e,Pe,L,K,re,ge,we,Ee;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),I===null){let G="webgl2";if(I=at(G,T),I===null)throw at(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(T){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ze("WebGLRenderer: "+T.message),T}function Ve(){pe=new Rg(I),pe.init(),ge=new ux(I,pe),be=new xg(I,pe,e,ge),le=new cx(I,pe),be.reversedDepthBuffer&&h&&le.buffers.depth.setReversed(!0),P=I.createFramebuffer(),F=I.createFramebuffer(),z=I.createFramebuffer(),We=new Lg(I),Re=new Zv,Se=new hx(I,pe,le,Re,be,ge,We),M=new Cg(C),x=new Ip(I),we=new gg(I,x),N=new Pg(I,x,We,we),Z=new Dg(I,N,x,we,We),L=new Ng(I,be,Se),Q=new _g(Re),X=new $v(C,M,pe,be,we,Q),he=new mx(C,Re),de=new Kv,$=new ix(pe),Pe=new mg(C,M,le,Z,v,l),_e=new lx(C,Z,be),Ee=new gx(I,We,be,le),K=new vg(I,pe,We),re=new Ig(I,pe,We),We.programs=X.programs,C.capabilities=be,C.extensions=pe,C.properties=Re,C.renderLists=de,C.shadowMap=_e,C.state=le,C.info=We}y!==pn&&(D=new Fg(y,t.width,t.height,o,s,r));let ne=new Nc(C,I);this.xr=ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(T){T===void 0||T===Ae||(Ae=T,this.setSize(me,Ie,!1))},this.getSize=function(T){return T.set(me,Ie)},this.setSize=function(T,G,ie=!0){if(ne.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}me=T,Ie=G,t.width=Math.floor(T*Ae),t.height=Math.floor(G*Ae),ie===!0&&(t.style.width=T+"px",t.style.height=G+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(me*Ae,Ie*Ae).floor()},this.setDrawingBufferSize=function(T,G,ie){me=T,Ie=G,Ae=ie,t.width=Math.floor(T*ie),t.height=Math.floor(G*ie),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,G)},this.setEffects=function(T){if(y===pn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let G=0;G<T.length;G++)if(T[G].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(Oe)},this.setViewport=function(T,G,ie,j){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,G,ie,j),le.viewport(te.copy(Oe).multiplyScalar(Ge()).round())},this.getScissor=function(T){return T.copy(He)},this.setScissor=function(T,G,ie,j){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,G,ie,j),le.scissor(se.copy(He).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(T){le.setScissorTest(Je=T)},this.setOpaqueSort=function(T){Ce=T},this.setTransparentSort=function(T){Qe=T},this.getClearColor=function(T){return T.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,ie=!0){let j=0;if(T){let ee=!1;if(V!==null){let De=V.texture.format;ee=d.has(De)}if(ee){let De=V.texture.type,Xe=m.has(De),Ue=Pe.getClearColor(),ze=Pe.getClearAlpha(),$e=Ue.r,et=Ue.g,ht=Ue.b;Xe?(_[0]=$e,_[1]=et,_[2]=ht,_[3]=ze,I.clearBufferuiv(I.COLOR,0,_)):(A[0]=$e,A[1]=et,A[2]=ht,A[3]=ze,I.clearBufferiv(I.COLOR,0,A))}else j|=I.COLOR_BUFFER_BIT}G&&(j|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),D!==null&&D.dispose(),Pe.dispose(),de.dispose(),$.dispose(),Se.dispose(),Re.dispose(),M.dispose(),Z.dispose(),N.dispose(),we.dispose(),Ee.dispose(),X.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",sh),ne.removeEventListener("sessionend",rh),Ii.stop()};function Le(T){T.preventDefault(),gc("WebGLRenderer: Context Lost."),R=!0}function ke(){gc("WebGLRenderer: Context Restored."),R=!1;let T=We.autoReset,G=_e.enabled,ie=_e.autoUpdate,j=_e.needsUpdate,ee=_e.type;Ve(),We.autoReset=T,_e.enabled=G,_e.autoUpdate=ie,_e.needsUpdate=j,_e.type=ee}function Ne(T){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function it(T){let G=T.target;G.removeEventListener("dispose",it),Ut(G)}function Ut(T){_n(T),Re.remove(T)}function _n(T){let G=Re.get(T).programs;G!==void 0&&(G.forEach(function(ie){X.releaseProgram(ie)}),(T.isShaderMaterial||T.isNodeMaterial)&&X.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,ie,j,ee,De){G===null&&(G=Me);let Xe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ue=pf(T,G,ie,j,ee);le.setMaterial(j,Xe);let ze=ie.index,$e=1;if(j.wireframe===!0){if(ze=N.getWireframeAttribute(ie),ze===void 0)return;$e=2}let et=ie.drawRange,ht=ie.attributes.position,Ye=et.start*$e,ot=(et.start+et.count)*$e;De!==null&&(Ye=Math.max(Ye,De.start*$e),ot=Math.min(ot,(De.start+De.count)*$e)),ze!==null?(Ye=Math.max(Ye,0),ot=Math.min(ot,ze.count)):ht!=null&&(Ye=Math.max(Ye,0),ot=Math.min(ot,ht.count));let Lt=ot-Ye;if(Lt<0||Lt===1/0)return;we.setup(ee,j,Ue,ie,ze);let wt,St=K;if(ze!==null&&(wt=x.get(ze),St=re,St.setIndex(wt)),ee.isMesh)j.wireframe===!0?(le.setLineWidth(j.wireframeLinewidth*Ge()),St.setMode(I.LINES)):St.setMode(I.TRIANGLES);else if(ee.isLine){let qt=j.linewidth;qt===void 0&&(qt=1),le.setLineWidth(qt*Ge()),ee.isLineSegments?St.setMode(I.LINES):ee.isLineLoop?St.setMode(I.LINE_LOOP):St.setMode(I.LINE_STRIP)}else ee.isPoints?St.setMode(I.POINTS):ee.isSprite&&St.setMode(I.TRIANGLES);if(ee.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))St.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let qt=ee._multiDrawStarts,qe=ee._multiDrawCounts,en=ee._multiDrawCount,gt=ze?x.get(ze).bytesPerElement:1,Li=Re.get(j).currentProgram.getUniforms();for(let Yt=0;Yt<en;Yt++)Li.setValue(I,"_gl_DrawID",Yt),St.render(qt[Yt]/gt,qe[Yt])}else if(ee.isInstancedMesh)St.renderInstances(Ye,Lt,ee.count);else if(ie.isInstancedBufferGeometry){let qt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,qe=Math.min(ie.instanceCount,qt);St.renderInstances(Ye,Lt,qe)}else St.render(Ye,Lt)};function ih(T,G,ie,j){U!==null&&T.isNodeMaterial&&U.setObject(j,T),oe===!0&&Q.setState(T,ie,!1),T.transparent===!0&&T.side===yt&&T.forceSinglePass===!1?(T.side=Xt,T.needsUpdate=!0,Hs(T,G,j),T.side=bi,T.needsUpdate=!0,Hs(T,G,j),T.side=yt):Hs(T,G,j)}this.compile=function(T,G,ie=null){ie===null&&(ie=T),U!==null&&U.renderStart(T,G,ie),b=$.get(ie),b.init(G),w.push(b),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),T!==ie&&T.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),ye=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,ye),oe===!0&&Q.setGlobalState(this.clippingPlanes,G),U!==null&&_e.render(b.state.shadowsArray,ie,G);let j=new Set;return T.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let De=ee.material;if(De)if(Array.isArray(De))for(let Xe=0;Xe<De.length;Xe++){let Ue=De[Xe];ih(Ue,ie,G,ee),j.add(Ue)}else ih(De,ie,G,ee),j.add(De)}),b=w.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(T,G,ie=null){let j=this.compile(T,G,ie);return new Promise(ee=>{function De(){if(j.forEach(function(Xe){let ze=Re.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&j.delete(Xe)}),j.size===0){ee(T);return}setTimeout(De,10)}pe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let rl=null;function df(T){rl&&rl(T)}function sh(){Ii.stop()}function rh(){Ii.start()}let Ii=new od;Ii.setAnimationLoop(df),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(T){rl=T,ne.setAnimationLoop(T),T===null?Ii.stop():Ii.start()},ne.addEventListener("sessionstart",sh),ne.addEventListener("sessionend",rh),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(T,G);let ie=ne.enabled===!0&&ne.isPresenting===!0,j=D!==null&&(V===null||ie)&&D.begin(C,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(G),G=ne.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,G,V),b=$.get(T,w.length),b.init(G),b.state.textureUnits=Se.getTextureUnits(),w.push(b),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?J.setFromArrayCamera(G):ae.setFromProjectionMatrix(q,gn,G.reversedDepth),ye=this.localClippingEnabled,oe=Q.init(this.clippingPlanes,ye),E=de.get(T,g.length),E.init(),g.push(E),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Xe=C.xr.getDepthSensingMesh();Xe!==null&&al(Xe,G,-1/0,C.sortObjects)}al(T,G,0,C.sortObjects),E.finish(),U!==null&&U.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(Ce,Qe),Te=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Te&&Pe.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Q.beginShadows();let ee=b.state.shadowsArray;if(_e.render(ee,T,G),oe===!0&&Q.endShadows(),(j&&D.hasRenderPass())===!1){let Xe=E.opaque,Ue=E.transmissive;if(b.setupLights(),G.isArrayCamera){let ze=G.cameras;if(Ue.length>0)for(let $e=0,et=ze.length;$e<et;$e++){let ht=ze[$e];oh(Xe,Ue,T,ht)}Te&&Pe.render(T);for(let $e=0,et=ze.length;$e<et;$e++){let ht=ze[$e];ah(E,T,ht,ht.viewport)}}else Ue.length>0&&oh(Xe,Ue,T,G),Te&&Pe.render(T),ah(E,T,G)}V!==null&&B===0&&(Se.updateMultisampleRenderTarget(V),Se.updateRenderTargetMipmap(V)),j&&D.end(C),T.isScene===!0&&T.onAfterRender(C,T,G),we.resetDefaultState(),k=-1,W=null,w.pop(),w.length>0?(b=w[w.length-1],Se.setTextureUnits(b.state.textureUnits),oe===!0&&Q.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,U!==null&&U.renderEnd()};function al(T,G,ie,j){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Xe=G.isArrayCamera?J:ae;if(!T.frustumCulled||T.intersectsFrustum(Xe)){j&&ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);let Ue=Z.update(T),ze=T.material;ze.visible&&E.push(T,Ue,ze,ie,ce.z,null,G)}}else if(T.isMesh||T.isLine||T.isPoints){let Xe=G.isArrayCamera?J:ae;if(!T.frustumCulled||T.intersectsFrustum(Xe)){let Ue=Z.update(T),ze=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ce.copy(T.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ce.copy(Ue.boundingSphere.center)),ce.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(ze)){let $e=Ue.groups;for(let et=0,ht=$e.length;et<ht;et++){let Ye=$e[et],ot=ze[Ye.materialIndex];ot&&ot.visible&&E.push(T,Ue,ot,ie,ce.z,Ye,G)}}else ze.visible&&E.push(T,Ue,ze,ie,ce.z,null,G)}}}let De=T.children;for(let Xe=0,Ue=De.length;Xe<Ue;Xe++)al(De[Xe],G,ie,j)}function ah(T,G,ie,j){let{opaque:ee,transmissive:De,transparent:Xe}=T;b.setupLightsView(ie),oe===!0&&Q.setGlobalState(C.clippingPlanes,ie),j&&le.viewport(te.copy(j)),ee.length>0&&kr(ee,G,ie),De.length>0&&kr(De,G,ie),Xe.length>0&&kr(Xe,G,ie),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function oh(T,G,ie,j){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let Ye=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Vt(1,1,{generateMipmaps:!0,type:Ye?jt:pn,minFilter:ai,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let De=b.state.transmissionRenderTarget[j.id],Xe=j.viewport||te;De.setSize(Xe.z*C.transmissionResolutionScale,Xe.w*C.transmissionResolutionScale);let Ue=C.getRenderTarget(),ze=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(De),C.getClearColor(Y),xe=C.getClearAlpha(),xe<1&&C.setClearColor(16777215,.5),C.clear(),Te&&Pe.render(ie);let et=C.toneMapping;C.toneMapping=sn;let ht=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),oe===!0&&Q.setGlobalState(C.clippingPlanes,j),kr(T,ie,j),Se.updateMultisampleRenderTarget(De),Se.updateRenderTargetMipmap(De),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ot=0,Lt=G.length;ot<Lt;ot++){let wt=G[ot],{object:St,geometry:qt,material:qe,group:en}=wt;if(qe.side===yt&&St.layers.test(j.layers)){let gt=qe.side;qe.side=Xt,qe.needsUpdate=!0,lh(St,ie,j,qt,qe,en),qe.side=gt,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Se.updateMultisampleRenderTarget(De),Se.updateRenderTargetMipmap(De))}C.setRenderTarget(Ue,ze,$e),C.setClearColor(Y,xe),ht!==void 0&&(j.viewport=ht),C.toneMapping=et}function kr(T,G,ie){let j=G.isScene===!0?G.overrideMaterial:null;for(let ee=0,De=T.length;ee<De;ee++){let Xe=T[ee],{object:Ue,geometry:ze,group:$e}=Xe,et=Xe.material;et.allowOverride===!0&&j!==null&&(et=j),Ue.layers.test(ie.layers)&&lh(Ue,G,ie,ze,et,$e)}}function lh(T,G,ie,j,ee,De){U!==null&&ee.isNodeMaterial&&U.setObject(T,ee),T.onBeforeRender(C,G,ie,j,ee,De),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ee.onBeforeRender(C,G,ie,j,T,De),ee.transparent===!0&&ee.side===yt&&ee.forceSinglePass===!1?(ee.side=Xt,ee.needsUpdate=!0,C.renderBufferDirect(ie,G,j,ee,T,De),ee.side=bi,ee.needsUpdate=!0,C.renderBufferDirect(ie,G,j,ee,T,De),ee.side=yt):C.renderBufferDirect(ie,G,j,ee,T,De),T.onAfterRender(C,G,ie,j,ee,De)}function ch(T){let G=0;for(let ie of T)ie.texture!==null&&G++;return G}function Hs(T,G,ie){G.isScene!==!0&&(G=Me);let j=Re.get(T),ee=b.state.lights,De=b.state.shadowsArray,Xe=ee.state.version,Ue=X.getParameters(T,ee.state,De,G,ie,b.state.lightProbeGridArray),ze=X.getProgramCacheKey(Ue),$e=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;let et=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=M.get(T.envMap||j.environment,et),j.envMapRotation=j.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",it),$e=new Map,j.programs=$e,j.programVariants=new Map);let ht=$e.get(ze);if(ht!==void 0){if(j.currentProgram===ht&&j.lightsStateVersion===Xe)return uh(T,Ue),ht}else Ue.uniforms=X.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,ie,Ue),T.onBeforeCompile(Ue,C),ht=X.acquireProgram(Ue,ze),$e.set(ze,ht),j.uniforms=Ue.uniforms;let Ye=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ye.clippingPlanes=Q.uniform),uh(T,Ue),j.needsLights=gf(T),j.lightsStateVersion=Xe,j.needsLights&&(Ye.ambientLightColor.value=ee.state.ambient,Ye.sunLights.value=ee.state.sun,Ye.sunLightShadows.value=ee.state.sunShadow,Ye.directionalLights.value=ee.state.directional,Ye.directionalLightShadows.value=ee.state.directionalShadow,Ye.spotLights.value=ee.state.spot,Ye.spotLightShadows.value=ee.state.spotShadow,Ye.rectAreaLights.value=ee.state.rectArea,Ye.ltc_1.value=ee.state.rectAreaLTC1,Ye.ltc_2.value=ee.state.rectAreaLTC2,Ye.pointLights.value=ee.state.point,Ye.pointLightShadows.value=ee.state.pointShadow,Ye.hemisphereLights.value=ee.state.hemi,Ye.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ye.sunShadowCascade.value=ee.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ee.state.spotLightMatrix,Ye.spotLightMap.value=ee.state.spotLightMap,Ye.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=ch(b.state.lightProbeGridArray),j.currentProgram=ht,j.uniformsList=null,ht}function ff(T,G,ie,j,ee){let De=Re.get(T),Xe=De.currentProgram.id+","+j+","+ee,Ue=De.programVariants.get(Xe);return Ue===void 0?(Ue=Hs(T,G,ie),De.programVariants.set(Xe,Ue)):(De.currentProgram=Ue,De.uniformsList=null,De.outputColorSpace=j,De.toneMapping=ee),Ue}function hh(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Us.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function uh(T,G){let ie=Re.get(T);ie.outputColorSpace=G.outputColorSpace,ie.batching=G.batching,ie.batchingColor=G.batchingColor,ie.instancing=G.instancing,ie.instancingColor=G.instancingColor,ie.instancingMorph=G.instancingMorph,ie.skinning=G.skinning,ie.morphTargets=G.morphTargets,ie.morphNormals=G.morphNormals,ie.morphColors=G.morphColors,ie.morphTargetsCount=G.morphTargetsCount,ie.numClippingPlanes=G.numClippingPlanes,ie.numIntersection=G.numClipIntersection,ie.vertexAlphas=G.vertexAlphas,ie.vertexTangents=G.vertexTangents,ie.toneMapping=G.toneMapping}function pf(T,G,ie,j,ee){G.isScene!==!0&&(G=Me),Se.resetTextureUnits();let De=G.fog,Xe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,Ue=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ut.workingColorSpace,ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,$e=M.get(j.envMap||Xe,ze),et=j.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ht=!!ie.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ye=!!ie.morphAttributes.position,ot=!!ie.morphAttributes.normal,Lt=!!ie.morphAttributes.color,wt=sn;j.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(wt=C.toneMapping);let St=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,qt=St!==void 0?St.length:0,qe=Re.get(j),en=b.state.lights;if(oe===!0&&(ye===!0||T!==W)){let At=T===W&&j.id===k;Q.setState(j,T,At)}let gt=!1,Li=!1;j.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==en.state.version||ee.isBatchedMesh&&qe.batching===!1||!ee.isBatchedMesh&&qe.batching===!0||ee.isBatchedMesh&&qe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&qe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&qe.instancing===!1||!ee.isInstancedMesh&&qe.instancing===!0||ee.isSkinnedMesh&&qe.skinning===!1||!ee.isSkinnedMesh&&qe.skinning===!0||ee.isInstancedMesh&&qe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&qe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&qe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&qe.instancingMorph===!1&&ee.morphTexture!==null||qe.envMap!==$e||j.fog===!0&&qe.fog!==De||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Q.numPlanes||qe.numIntersection!==Q.numIntersection)||qe.vertexAlphas!==et||qe.vertexTangents!==ht||qe.morphTargets!==Ye||qe.morphNormals!==ot||qe.morphColors!==Lt||qe.morphTargetsCount!==qt||qe.numLightProbeGrids!==ch(b.state.lightProbeGridArray)?gt=!0:(qe.outputColorSpace!==Ue||qe.toneMapping!==wt)&&(Li=!0):(gt=!0,qe.__version=j.version);let Yt=qe.currentProgram;(gt===!0||Li===!0)&&(Yt=Li===!0?ff(j,G,ee,Ue,wt):Hs(j,G,ee),U&&j.isNodeMaterial&&U.onUpdateProgram(j,Yt,qe));let Vr=!1,hi=!1,Ni=!1,ft=Yt.getUniforms(),kt=qe.uniforms;if(le.useProgram(Yt.program)&&(Vr=!0,hi=!0,Ni=!0),j.id!==k&&(k=j.id,hi=!0),Vr||W!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(I,"projectionMatrix",T.projectionMatrix),ft.setValue(I,"viewMatrix",T.matrixWorldInverse);let Ot=ft.map.cameraPosition;Ot!==void 0&&Ot.setValue(I,ue.setFromMatrixPosition(T.matrixWorld)),be.logarithmicDepthBuffer&&ft.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ft.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,hi=!0,Ni=!0)}if(qe.needsLights&&(en.state.sunShadowMap.length>0&&ft.setValue(I,"sunShadowMap",en.state.sunShadowMap,Se),en.state.directionalShadowMap.length>0&&ft.setValue(I,"directionalShadowMap",en.state.directionalShadowMap,Se),en.state.spotShadowMap.length>0&&ft.setValue(I,"spotShadowMap",en.state.spotShadowMap,Se),en.state.pointShadowMap.length>0&&ft.setValue(I,"pointShadowMap",en.state.pointShadowMap,Se)),ee.isSkinnedMesh){ft.setOptional(I,ee,"bindMatrix"),ft.setOptional(I,ee,"bindMatrixInverse");let At=ee.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ft.setValue(I,"boneTexture",At.boneTexture,Se))}ee.isBatchedMesh&&(ft.setOptional(I,ee,"batchingTexture"),ft.setValue(I,"batchingTexture",ee._matricesTexture,Se),ft.setOptional(I,ee,"batchingIdTexture"),ft.setValue(I,"batchingIdTexture",ee._indirectTexture,Se),ft.setOptional(I,ee,"batchingColorTexture"),ee._colorsTexture!==null&&ft.setValue(I,"batchingColorTexture",ee._colorsTexture,Se));let yn=ie.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&L.update(ee,ie,Yt),(hi||qe.receiveShadow!==ee.receiveShadow)&&(qe.receiveShadow=ee.receiveShadow,ft.setValue(I,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(kt.envMapIntensity.value=G.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=xx()),hi){if(ft.setValue(I,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&mf(kt,Ni),De&&j.fog===!0&&he.refreshFogUniforms(kt,De),he.refreshMaterialUniforms(kt,j,Ae,Ie,b.state.transmissionRenderTarget[T.id]),qe.needsLights&&qe.numLightProbeGrids>0){let At=S,Ot=0;for(let Ln of b.state.lightProbeGridArray)Ln.texture!==null&&(At.textures[Ot]=Ln.texture,At.min[Ot]=Ln.boundingBox.min,At.max[Ot]=Ln.boundingBox.max,At.resolution[Ot]=Ln.resolution,At.intensity[Ot]=Ln.intensity,Ot++);for(let Ln in At)At[Ln].length=Ot;kt.probesSH.value=At.textures,kt.probesMin.value=At.min,kt.probesMax.value=At.max,kt.probesResolution.value=At.resolution,kt.probesIntensity.value=At.intensity}Us.upload(I,hh(qe),kt,Se)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Us.upload(I,hh(qe),kt,Se),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ft.setValue(I,"center",ee.center),ft.setValue(I,"modelViewMatrix",ee.modelViewMatrix),ft.setValue(I,"normalMatrix",ee.normalMatrix),ft.setValue(I,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){let At=j.uniformsGroups;for(let Ot=0,Ln=At.length;Ot<Ln;Ot++){let fh=At[Ot];Ee.update(fh,Yt),Ee.bind(fh,Yt)}}return Yt}function mf(T,G){T.ambientLightColor.needsUpdate=G,T.sunLights.needsUpdate=G,T.sunLightShadows.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function gf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,G,ie){let j=Re.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Re.get(T.texture).__webglTexture=G,Re.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ie,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let ie=Re.get(T);ie.__webglFramebuffer=G,ie.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,ie=0){V=T,H=G,B=ie;let j=null,ee=!1,De=!1;if(T){let Ue=Re.get(T);if(Ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(I.FRAMEBUFFER,Ue.__webglFramebuffer),te.copy(T.viewport),se.copy(T.scissor),fe=T.scissorTest,le.viewport(te),le.scissor(se),le.setScissorTest(fe),k=-1;return}else if(Ue.__webglFramebuffer===void 0)Se.setupRenderTarget(T);else if(Ue.__hasExternalTextures)Se.rebindTextures(T,Re.get(T.texture).__webglTexture,Re.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let et=T.depthTexture;if(Ue.__boundDepthTexture!==et){if(et!==null&&Re.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(De=!0);let $e=Re.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[G])?j=$e[G][ie]:j=$e[G],ee=!0):T.samples>0&&Se.useMultisampledRTT(T)===!1?j=Re.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?j=$e[ie]:j=$e,te.copy(T.viewport),se.copy(T.scissor),fe=T.scissorTest}else te.copy(Oe).multiplyScalar(Ae).round(),se.copy(He).multiplyScalar(Ae).round(),fe=Je;if(ie!==0&&(j=P),le.bindFramebuffer(I.FRAMEBUFFER,j)&&le.drawBuffers(T,j),le.viewport(te),le.scissor(se),le.setScissorTest(fe),ee){let Ue=Re.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ue.__webglTexture,ie)}else if(De){let Ue=G;for(let ze=0;ze<T.textures.length;ze++){let $e=Re.get(T.textures[ze]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ze,$e.__webglTexture,ie,Ue)}}else if(T!==null&&ie!==0){let Ue=Re.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ue.__webglTexture,ie)}k=-1};function dh(T){let G=Re.get(T);return(G.__readFormat!==T.format||G.__readType!==T.type)&&(G.__readFormat=T.format,G.__readType=T.type,G.__formatReadable=be.textureFormatReadable(T.format),G.__typeReadable=be.textureTypeReadable(T.type)),G}this.readRenderTargetPixels=function(T,G,ie,j,ee,De,Xe,Ue=0){if(!(T&&T.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze){let $e=le.getBoundFramebuffer(I.READ_FRAMEBUFFER);le.bindFramebuffer(I.READ_FRAMEBUFFER,ze);try{let et=T.textures[Ue],ht=et.format,Ye=et.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue);let ot=dh(et);if(ot.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-j&&ie>=0&&ie<=T.height-ee&&I.readPixels(G,ie,j,ee,ge.convert(ht),ge.convert(Ye),De)}finally{le.bindFramebuffer(I.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(T,G,ie,j,ee,De,Xe,Ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(G>=0&&G<=T.width-j&&ie>=0&&ie<=T.height-ee){let $e=le.getBoundFramebuffer(I.READ_FRAMEBUFFER);le.bindFramebuffer(I.READ_FRAMEBUFFER,ze);let et=T.textures[Ue],ht=et.format,Ye=et.type;T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue);let ot=dh(et);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,De.byteLength,I.STREAM_READ),I.readPixels(G,ie,j,ee,ge.convert(ht),ge.convert(Ye),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(I.READ_FRAMEBUFFER,$e);let wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pu(I,wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,De),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Lt),I.deleteSync(wt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,ie=0){let j=Math.pow(2,-ie),ee=Math.floor(T.image.width*j),De=Math.floor(T.image.height*j),Xe=G!==null?G.x:0,Ue=G!==null?G.y:0;Se.setTexture2D(T,0),le.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,ie,0,0,Xe,Ue,ee,De),le.unbindTexture()},this.copyTextureToTexture=function(T,G,ie=null,j=null,ee=0,De=0){let Xe,Ue,ze,$e,et,ht,Ye,ot,Lt,wt=T.isCompressedTexture?T.mipmaps[De]:T.image;if(ie!==null)Xe=ie.max.x-ie.min.x,Ue=ie.max.y-ie.min.y,ze=ie.isBox3?ie.max.z-ie.min.z:1,$e=ie.min.x,et=ie.min.y,ht=ie.isBox3?ie.min.z:0;else{let ft=Math.pow(2,-ee);Xe=Math.floor(T.width*ft),Ue=Math.floor(T.height*ft),T.isDataArrayTexture?ze=wt.depth:T.isData3DTexture?ze=Math.floor(wt.depth*ft):ze=1,$e=0,et=0,ht=0}j!==null?(Ye=j.x,ot=j.y,Lt=j.z):(Ye=0,ot=0,Lt=0);let St=ge.convert(G.format),qt=ge.convert(G.type),qe;G.isData3DTexture?(Se.setTexture3D(G,0),qe=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Se.setTexture2DArray(G,0),qe=I.TEXTURE_2D_ARRAY):(Se.setTexture2D(G,0),qe=I.TEXTURE_2D),le.activeTexture(I.TEXTURE0),le.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),le.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),le.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let en=le.getParameter(I.UNPACK_ROW_LENGTH),gt=le.getParameter(I.UNPACK_IMAGE_HEIGHT),Li=le.getParameter(I.UNPACK_SKIP_PIXELS),Yt=le.getParameter(I.UNPACK_SKIP_ROWS),Vr=le.getParameter(I.UNPACK_SKIP_IMAGES);le.pixelStorei(I.UNPACK_ROW_LENGTH,wt.width),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,wt.height),le.pixelStorei(I.UNPACK_SKIP_PIXELS,$e),le.pixelStorei(I.UNPACK_SKIP_ROWS,et),le.pixelStorei(I.UNPACK_SKIP_IMAGES,ht);let hi=T.isDataArrayTexture||T.isData3DTexture,Ni=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let ft=Re.get(T),kt=Re.get(G),yn=Re.get(ft.__renderTarget),At=Re.get(kt.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,yn.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ot=0;Ot<ze;Ot++)hi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(T).__webglTexture,ee,ht+Ot),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(G).__webglTexture,De,Lt+Ot)),I.blitFramebuffer($e,et,$e+Xe,et+Ue,Ye,ot,Ye+Xe,ot+Ue,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ee!==0||T.isRenderTargetTexture||Re.has(T)){let ft=Re.get(T),kt=Re.get(G);le.bindFramebuffer(I.READ_FRAMEBUFFER,F),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,z);for(let yn=0;yn<ze;yn++)hi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.__webglTexture,ee,ht+yn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ft.__webglTexture,ee),Ni?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kt.__webglTexture,De,Lt+yn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kt.__webglTexture,De),ee!==0?I.blitFramebuffer($e,et,$e+Xe,et+Ue,Ye,ot,Ye+Xe,ot+Ue,I.COLOR_BUFFER_BIT,I.NEAREST):Ni?I.copyTexSubImage3D(qe,De,Ye,ot,Lt+yn,$e,et,Xe,Ue):I.copyTexSubImage2D(qe,De,Ye,ot,$e,et,Xe,Ue);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ni?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(qe,De,Ye,ot,Lt,Xe,Ue,ze,St,qt,wt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(qe,De,Ye,ot,Lt,wt.width,wt.height,ze,St,wt.data):I.texSubImage3D(qe,De,Ye,ot,Lt,Xe,Ue,ze,St,qt,wt):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,De,Ye,ot,Xe,Ue,St,qt,wt.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,De,Ye,ot,wt.width,wt.height,St,wt.data):I.texSubImage2D(I.TEXTURE_2D,De,Ye,ot,Xe,Ue,St,qt,wt);le.pixelStorei(I.UNPACK_ROW_LENGTH,en),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gt),le.pixelStorei(I.UNPACK_SKIP_PIXELS,Li),le.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),le.pixelStorei(I.UNPACK_SKIP_IMAGES,Vr),De===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&I.generateMipmap(qe),le.unbindTexture()},this.initRenderTarget=function(T){Re.get(T).__webglFramebuffer===void 0&&Se.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Se.setTextureCube(T,0):T.isData3DTexture?Se.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Se.setTexture2DArray(T,0):Se.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){H=0,B=0,V=null,le.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Jo=`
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
`,qn=`
precision highp float;
uniform float flip;
varying vec3 vP, vN; varying vec2 vUv;
void main() {
  vec4 p = modelMatrix * vec4(position, 1.);
  vP = vec3(p.x, p.y * flip, p.z);
  vN = mat3(modelMatrix) * normal; vN.y *= flip;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * p;
}`;var It=Math.PI/180,Dt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),lt=(i,e,t)=>{let n=Dt((t-i)/(e-i));return n*n*(3-2*n)},tt=(i,e,t)=>i+(e-i)*t,Dc=(i,e)=>new O(Math.sin(i*It)*Math.cos(e*It),Math.sin(e*It),-Math.cos(i*It)*Math.cos(e*It));function xd(i,{small:e,calm:t,hours:n,lights:s,scales:r,linear:a=!1}){let o;try{o=new Fs({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch{return null}o.toneMapping=sn,o.outputColorSpace=Qn,o.autoClear=!1,o.info.autoReset=!1;let l=new Xi,c=Math.min(8,o.capabilities.getMaxAnisotropy()),u=new ti(Object.assign(document.createElement("canvas"),{width:2,height:2})),f=(q,{srgb:ue=!0,repeat:ce=!1,mips:Me=!0}={})=>new Promise(Te=>{l.load(q,Ge=>{ue&&(Ge.colorSpace=Gt),ce&&(Ge.wrapS=Ge.wrapT=zi),Ge.generateMipmaps=Me,Ge.minFilter=Me?ai:bt,Ge.anisotropy=Me?c:1,o.initTexture(Ge),Te(Ge)},void 0,()=>Te(u))}),h=n,p=h.map(()=>null),v=h.map(()=>null),y=q=>v[q]??=Promise.all([f(`/river/sky-${h[q].name}${e?"-m":""}.webp`,{mips:!1}),f(`/river/env-${h[q].name}.webp`),...s.map(ue=>f(ue(h[q].name),{srgb:!a}))]).then(([ue,ce,...Me])=>{ce.wrapS=zi,p[q]={sky:ue,env:ce,light:Me}}),d=q=>({value:q}),m={skyA:d(u),skyB:d(u),envA:d(u),envB:d(u),wave:d(u),blend:d(0),time:d(0),flip:d(1),fogDense:d(.01),eye:d(new O),sunDir:d(new O(0,1,0)),sunCol:d(new O),discCol:d(new O),disc:d(new pt)},_=(q,ue={},ce={})=>new Nt({vertexShader:qn,fragmentShader:Jo+q,uniforms:{...m,...ue},...ce}),A=new gi,S=new Pt;A.add(S);let E=new Ht(38,1,.05,2400),b=(q,ue,ce=S)=>{let Me=new mt(q,ue);return Me.frustumCulled=!1,ce.add(Me),Me},g=b(new Vn(900,32,20),_(`
    varying vec3 vP;
    void main() { gl_FragColor = vec4(heaven(normalize(vP - vec3(eye.x, eye.y * flip, eye.z))), 1.); }`,{},{side:yt,depthWrite:!1}));g.renderOrder=-10;let w=(q,ue,ce,Me)=>q.set(tt(ue[0],ce[0],Me),tt(ue[1],ce[1],Me),tt(ue[2],ce[2],Me)),D=new ve,C=s.map(()=>({A:d(u),B:d(u),powerA:d(1),powerB:d(1),of:""})),R=({bright:q=1},ue)=>ue?q:1+(q-1)*.12;function U(q,{ahead:ue=!1,from:ce=.18,to:Me=.72,rise:Te=1}={}){q=Dt(q,0,h.length-1);let Ge=Math.min(h.length-2,Math.floor(q)),I=lt(ce,Me,q-Ge),at=h[Ge],pe=h[Ge+1];y(Ge),(q-Ge>.02||ue)&&y(Ge+1);let be=p[Ge]??p.find(Boolean),le=p[Ge+1]??be;be&&(m.skyA.value=be.sky,m.envA.value=be.env),le&&(m.skyB.value=le.sky,m.envB.value=le.env),C.forEach((x,N)=>{be&&(x.A.value=be.light[N],x.powerA.value=r[x.of+h[p.indexOf(be)].name]??1,x.powerA.value*=R(h[p.indexOf(be)],N)),le&&(x.B.value=le.light[N],x.powerB.value=r[x.of+h[p.indexOf(le)].name]??1,x.powerB.value*=R(h[p.indexOf(le)],N))}),m.blend.value=I,m.fogDense.value=tt(at.fog,pe.fog,I),m.sunDir.value.copy(Dc(...at.sun)).lerp(Dc(...pe.sun),I).normalize(),w(m.sunCol.value,at.light,pe.light,I).multiplyScalar(1-.55*Math.sin(I*Math.PI));let We=at.disc,Re=pe.disc,Se=We&&Re?I<.5?We:Re:We??Re,M=(We?1-I:0)+(Re?I:0);if(Se){let x=Dc(Se[0],Se[1]-(1-M)*4-(1-Te)*7);m.disc.value.set(x.x,x.y,x.z,Se[2]*It),m.discCol.value.set(...Se[3]).multiplyScalar(M)}else m.disc.value.w=0;return{A:at,B:pe,k:I,of:x=>tt(at[x],pe[x],I)}}let P=new As(-1,1,1,-1,0,1),F=new Ct(2,2),z=new mt(F),H=new gi;z.frustumCulled=!1,H.add(z);let B=(q,ue)=>new Nt({depthTest:!1,depthWrite:!1,blending:si,uniforms:ue,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float; varying vec2 vUv; ${q}`}),V=(q,ue)=>{z.material=q,o.setRenderTarget(ue),o.render(H,P)},k=(q,{shine:ue=.04,blur:ce=3,glow:Me=0,sheen:Te=0}={},Ge)=>_(`
    uniform vec3 color; uniform float shine, blur, glow, sheen, show; varying vec3 vP, vN;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      if (dot(N, V) > 0.) N = -N;
      vec3 l = around(normalize(N + vec3(0., .3, 0.)), 5.) + sunCol * max(dot(N, sunDir), 0.) * .8 + around(vec3(0., .2, 1.), 5.) * .25;
      float f = shine + (1. - shine) * pow(1. - clamp(-dot(N, V), 0., 1.), 5.);
      vec3 c = mix(color * l, around(reflect(V, N), blur) * mix(vec3(1.), color, sheen), f) + color * glow;
      gl_FragColor = vec4(haze(c, vP), show);
    }`,{color:d(new O(...q)),shine:d(ue),blur:d(ce),glow:d(Me),sheen:d(Te),show:d(1)},Ge),W,te=[],se=0,fe=0,Y=1,xe=1,me=(q,ue,ce)=>new Vt(Math.max(2,Math.round(q)),Math.max(2,Math.round(ue)),{type:jt,depthBuffer:!1,minFilter:bt,magFilter:bt,...ce}),Ie=B(`uniform sampler2D was; uniform vec2 px; uniform float first;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec3 s = texture(was, vUv + vec2(i, j) * px).rgb; if (first > .5) { float l = max(s.r, max(s.g, s.b)); s = min(s, vec3(6.)) * smoothstep(.86, 1.7, l); } c += s * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); } gl_FragColor = vec4(c / 16., 1.); }`,{was:d(null),px:d(new ve),first:d(0)}),Ae=B(`uniform sampler2D was, own; uniform vec2 px;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture(was, vUv + vec2(i, j) * px * 1.2).rgb * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16. * .85 + texture(own, vUv).rgb, 1.); }`,{was:d(null),own:d(null),px:d(new ve)}),Ce=B(`uniform sampler2D was, glow; uniform float time, veil, rush, dark; uniform vec2 size; uniform vec3 veilCol;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec2 m = vUv - .5; float r = dot(m, m);
      vec2 s = m * r * rush;
      vec3 c = vec3(texture(was, vUv - s).r, texture(was, vUv).g, texture(was, vUv + s).b);
      c += texture(glow, vUv).rgb * .55;
      c *= 1. - r * .42;
      c *= mix(vec3(1.), vec3(.40, .46, .72), dark);
      vec3 over = max(c - .72, 0.); c = min(c, .72) + over / (1. + over * 2.4); // a soft shoulder, nothing burns out
      c = mix(c, veilCol, veil);
      c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (hash(gl_FragCoord.xy + fract(time) * 91.) - .5) * .018;
      gl_FragColor = vec4(c, 1.);
    }`,{was:d(null),glow:d(null),time:m.time,veil:d(0),dark:d(0),rush:d(0),size:d(new ve),veilCol:d(new O)});function Qe(){if(se=i.clientWidth,fe=i.clientHeight,!se||!fe)return;Y=Math.min(devicePixelRatio||1,e?1.6:1.75)*xe,o.setPixelRatio(Y),o.setSize(se,fe,!1);let q=Math.round(se*Y),ue=Math.round(fe*Y);W?.dispose(),te.forEach(Me=>Me.dispose()),W=me(q,ue,{depthBuffer:!0,samples:xe>.7?4:2}),te=Array.from({length:5},(Me,Te)=>me(q/2**(Te+1),ue/2**(Te+1))),Oe.forEach(Me=>Me(q,ue)),Ce.uniforms.size.value.set(q,ue),E.aspect=se/fe;let ce=se<fe;E.fov=ce?50:38,He(ce?.1:.145)}let Oe=[];function He(q){E.setViewOffset(se,fe,0,-fe*q,se,fe),E.updateProjectionMatrix()}let Je=0;function ae(q,ue,ce){let Me=W;te.forEach((I,at)=>{Ie.uniforms.was.value=Me.texture,Ie.uniforms.px.value.set(1/Me.width,1/Me.height),Ie.uniforms.first.value=at?0:1,V(Ie,I),Me=I});let Te=te[te.length-1];for(let I=te.length-2;I>=0;I--){Ae.uniforms.was.value=Te.texture,Ae.uniforms.own.value=te[I].texture,Ae.uniforms.px.value.set(1/Te.width,1/Te.height);let at=oe(I);V(Ae,at),Te=at}let Ge=ce??Math.abs(q-Je)/Math.max(ue,1/120);Je=q,Ce.uniforms.rush.value=tt(Ce.uniforms.rush.value,.006+Dt(Ge*.05,0,.05),.1),Ce.uniforms.was.value=W.texture,Ce.uniforms.glow.value=Te.texture,V(Ce,null)}let J=[];function oe(q){let ue=te[q];return(!J[q]||J[q].width!==ue.width||J[q].height!==ue.height)&&(J[q]?.dispose(),J[q]=me(ue.width,ue.height)),J[q]}return{gl:o,canvas:i,small:e,calm:t,u:d,G:m,picture:f,blank:u,aniso:c,paint:_,solid:k,whole:B,run:V,scene:A,river:S,camera:E,add:b,dome:g,lit:C,setHour:U,askHour:y,sized:Oe,resize:Qe,horizon:He,finish:ae,toScreen:q=>{let ue=q.clone().project(E);return{x:(ue.x*.5+.5)*se,y:(.5-ue.y*.5)*fe,front:ue.z<1}},last:Ce,get W(){return se},get H(){return fe},get tall(){return se<fe},get target(){return W},lighten(){return xe<.5?!1:(xe*=.8,Qe(),!0)}}}function _d(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:o,blank:l,aniso:c,paint:u,solid:f,river:h,camera:p,add:v}=i,y=new Pt;h.add(y);let d=f([1,.97,.93],{shine:.06,blur:2.2,glow:1.15},{transparent:!0});{let m=new Mr;for(let S of e.path.split("M").slice(1))S.replace("Z","").split("L").map(b=>b.trim().split(" ").map(Number)).forEach(([b,g],w)=>w?m.lineTo(b/1024,1-g/1024):m.moveTo(b/1024,1-g/1024));let _=m.toShapes(!0),A=new Hi(_,{depth:.09,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelOffset:-.006,bevelSegments:n?2:4,curveSegments:1});A.translate(-.498,-.5,-.045),v(A,d,y),y.scale.setScalar(8.6)}return{group:y,stone:d}}function yd(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:o,blank:l,aniso:c,paint:u,solid:f,river:h,camera:p,add:v}=i,y=new Pt;h.add(y);let d=1.36,m=2.2,_=r(0),A=B=>.2*(1-Math.exp(-B*7))*(1-B*.62),S=`
    uniform sampler2D ink; uniform float show, side; varying vec3 vP, vN; varying vec2 vUv;
    void main() {
      vec3 N = normalize(vN);
      vec3 c = texture(ink, vUv).rgb;
      vec3 l = mix(vec3(1.), around(vec3(0., .8, .6), 6.) * 1.2, .30) * 1.06;
      float sun = max(dot(N, normalize(sunDir + vec3(0., .5, .5))), 0.);
      l *= .86 + .17 * sun;
      l *= 1. - .30 * exp(-(side > 0. ? vUv.x : 1. - vUv.x) * 16.);
      gl_FragColor = vec4(c * min(l, vec3(1.02)), show);
    }`,E=(B,V)=>{let k=new Ct(1,1,36,1),W=k.attributes.position;for(let te=0;te<W.count;te++){let se=B>0?W.getX(te)+.5:.5-W.getX(te);W.setXYZ(te,V?se:B*se*d,V?0:A(se)+.004,-W.getY(te)*m)}return k.computeVertexNormals(),k},b=new ei(new Uint8Array([255,255,255,255]),1,1);b.needsUpdate=!0;let g=e.map(()=>r(b)),w=v(E(1),u(S,{ink:r(b),show:r(1),side:r(1)}),y),D=v(E(-1),u(S,{ink:r(b),show:r(1),side:r(-1)}),y),C=[1,-1].map(B=>{let V=new Ct(1,1,40,1),k=V.attributes.position;for(let fe=0;fe<k.count;fe++)k.setXYZ(fe,k.getX(fe)+.5,0,-k.getY(fe)*m);let W=V.attributes.uv;if(B<0)for(let fe=0;fe<W.count;fe++)W.setX(fe,1-W.getX(fe));let te=u(S,{ink:r(b),show:r(1),side:r(B),leafProgress:_,face:r(B)},{side:yt});te.vertexShader=`
      precision highp float; uniform float flip, leafProgress, face; varying vec3 vP, vN; varying vec2 vUv;
      vec2 bendAt(float t) {
        float a = 3.14159265 * (1. - leafProgress), lift = sin(leafProgress * 3.14159265);
        vec2 at = vec2(0.); const int K = 14;
        for (int i = 0; i < K; i++) { float s = (float(i) + .5) / float(K) * t; float th = a + (s - .42) * lift * 1.25; at += vec2(cos(th), sin(th)) * t / float(K); }
        float rest = .2 * (1. - exp(-t * 7.)) * (1. - t * .62);
        return vec2(at.x * ${d.toFixed(2)}, at.y * ${d.toFixed(2)} + mix(rest, .0, lift) + .012);
      }
      void main() {
        vec2 a = bendAt(position.x), b = bendAt(position.x + .01), d = normalize(b - a);
        vec3 n = vec3(-d.y, d.x, 0.) * face;
        vec4 p = modelMatrix * vec4(a.x, a.y, position.z, 1.);
        vP = vec3(p.x, p.y * flip, p.z); vN = mat3(modelMatrix) * n; vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,te.fragmentShader=te.fragmentShader.replace(`void main() {
      vec3 N`,`uniform float face; void main() {
      if (gl_FrontFacing == (face * flip < 0.)) discard;
      vec3 N`);let se=v(V,te,y);return se.visible=!1,se});{let B=W=>{let te=new ii;te.moveTo(0,-.02);for(let fe=0;fe<=24;fe++)te.lineTo(fe/24*d,A(fe/24));te.lineTo(d+.035,-.1),te.lineTo(0,-.13);let se=new Hi(te,{depth:m,bevelEnabled:!1}).translate(0,0,-m/2);return W<0&&(se.scale(-1,1,1),se.index||se.computeVertexNormals()),se},V=u(`varying vec3 vP, vN;
      void main() { vec3 N = normalize(vN); float line = .86 + .14 * sin(vP.y * 330. + vP.x * 40.);
        gl_FragColor = vec4(vec3(.93, .91, .86) * line * (around(normalize(N + vec3(0., .5, .3)), 5.) * .7 + .2), 1.); }`,{},{side:yt});v(B(1),V,y),v(B(-1),V,y);let k=f([.035,.11,.085],{shine:.06,blur:4},{side:yt});for(let W of[1,-1])v(new xn(d+.09,.045,m+.11),k,y).position.set(W*(d+.09)*.5,-.115,0)}let R=0,U=null,P=()=>{w.material.uniforms.ink.value=g[R*2].value,D.material.uniforms.ink.value=g[R*2+1].value};function F(B){if(U||B===R||B<0||B*2>=e.length)return!1;let V=B>R,k=Math.min(B,R);return C[0].material.uniforms.ink.value=g[k*2+2].value,C[1].material.uniforms.ink.value=g[k*2+1].value,w.material.uniforms.ink.value=g[k*2].value,D.material.uniforms.ink.value=g[k*2+3].value,U={t:0,on:V,to:B},C.forEach(W=>{W.visible=!0}),_.value=V?0:1,!0}function z(B){if(!U)return;U.t=s?1:Math.min(1,U.t+B/1.25);let V=U.t,k=V*V*(3-2*V);_.value=U.on?k:1-k,V===1&&(R=U.to,U=null,C.forEach(W=>{W.visible=!1}),P())}return{group:y,turn:F,update:z,load:()=>Promise.all(e.map((B,V)=>o(B).then(k=>{g[V].value=k===l?b:k,U||P()}))),get opened(){return R}}}function Md(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:o,blank:l,aniso:c,paint:u,solid:f,river:h,camera:p,add:v}=i,y=new Pt,d=e.map(()=>r(l));h.add(y);let m=u(`
    uniform sampler2D now1, then1; uniform float turnTo; varying vec3 vP, vN; varying vec2 vUv;
    void main() {
      vec3 V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)), N = normalize(vN);
      vec3 a = texture(now1, vUv).rgb, b = texture(then1, vUv).rgb;
      float s = smoothstep(turnTo * 1.3 - .3, turnTo * 1.3, 1. - vUv.y);
      vec3 c = mix(b, a, s);
      float f = .02 + .5 * pow(1. - abs(dot(V, N)), 5.);
      gl_FragColor = vec4(haze(c * 1.02 + around(reflect(V, N), 1.) * f * .5, vP), 1.);
    }`,{now1:r(l),then1:r(l),turnTo:r(0)});{let g=(R,U,P)=>{let F=new ii,z=-R/2,H=-U/2;return F.moveTo(z+P,H),F.lineTo(z+R-P,H),F.quadraticCurveTo(z+R,H,z+R,H+P),F.lineTo(z+R,H+U-P),F.quadraticCurveTo(z+R,H+U,z+R-P,H+U),F.lineTo(z+P,H+U),F.quadraticCurveTo(z,H+U,z,H+U-P),F.lineTo(z,H+P),F.quadraticCurveTo(z,H,z+P,H),F};v(new Hi(g(1.5,3.17,.2),{depth:.09,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:12}).translate(0,0,-.1),f([.05,.055,.07],{shine:.35,blur:1,sheen:0}),y);let w=new xr(g(1.42,3.075,.155),12),D=w.attributes.position,C=w.attributes.uv;for(let R=0;R<D.count;R++)C.setXY(R,D.getX(R)/1.42+.5,D.getY(R)/3.075+.5);v(w.translate(0,0,.026),m,y)}let _=0,A=-1,S=0;function E(g){S+=g,A<0&&S>3.2&&d.length>1&&(A=0,S=0,m.uniforms.then1.value=d[(_+1)%d.length].value),A>=0&&(A+=g/.9,A>=1&&(_=(_+1)%d.length,A=-1)),m.uniforms.now1.value=d[_].value,m.uniforms.turnTo.value=A<0?0:lt(0,1,A)}return{group:y,update:E,load:()=>Promise.all(e.map((g,w)=>o(g).then(D=>{d[w].value=D})))}}function Sd(i){let{gl:e,small:t,calm:n,u:s,G:r,picture:a,blank:o,aniso:l,paint:c,solid:u,river:f,camera:h,add:p}=i;{let v=t?120:260,y=new ct,d=new Float32Array(v*3);for(let A=0;A<v*3;A++)d[A]=Math.random();y.setAttribute("position",new je(d,3));let m=c("varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(1. - d, 0.), 2.) * vA; gl_FragColor = vec4((sunCol * .5 + around(vec3(0., .1, -1.), 5.)) * a, 1.); }",{dpr:s(1)},{transparent:!0,depthWrite:!1,blending:Kt});m.vertexShader=`precision highp float; uniform float time, flip, dpr; uniform vec3 eye; varying float vA;
      void main() {
        vec3 box = vec3(26., 9., 34.), c = vec3(eye.x, 4.5, eye.z - 15.);
        vec3 p = position * box + vec3(sin(time * .11 + position.y * 40.), time * .05 * (.4 + position.x), time * .08);
        p = c + mod(p - c, box) - box * .5; p.y = abs(p.y);
        vec4 v = viewMatrix * vec4(p, 1.);
        vA = .5 * smoothstep(1., 5., -v.z) * (.5 + .5 * sin(time * .9 + position.x * 60.));
        gl_Position = projectionMatrix * v; gl_PointSize = dpr * (18. + 26. * position.z) / max(-v.z, 1.);
      }`;let _=new vn(y,m);_.frustumCulled=!1,_.renderOrder=8,_.userData.dry=!0,f.add(_)}return null}var Rn=33,Ko=.0128,Uc=.0246,Fc=.036,jo=.0085;function bd(i){let{small:e,calm:t,u:n,paint:s,solid:r,add:a,river:o}=i,l=new Pt,c={now:0,to:0,glow:0};o.add(l);let u=[[.026,.146],[-.012,.15],[-.075,.139],[-.139,.094],[-.158,.022],[-.131,-.052],[-.082,-.108],[-.012,-.121],[.052,-.096],[.112,-.103],[.166,-.062],[.171,.008],[.139,.062],[.128,.113],[.087,.148],[.044,.153]],f=Rn*Uc+Fc+2*jo+.022,h;for(let V=1,k=0;k<4;k++)h=new _i(u.map(([W,te])=>new O(W*V,Ko,te*V)),!1,"centripetal"),h.arcLengthDivisions=600,V*=f/h.getLength();let p=h.getLength(),v=Array.from({length:Rn+1},()=>new pt),y=s(`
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
    }`,{lit:n(0),under:n(new O(.75,.68,.58))});y.vertexShader=qn.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL; varying float vId;").replace("modelMatrix * vec4(position, 1.)","modelMatrix * instanceMatrix * vec4(position, 1.)").replace("mat3(modelMatrix) * normal","mat3(modelMatrix) * mat3(instanceMatrix) * normal").replace("vUv = uv;","vUv = uv; vL = position; vId = float(gl_InstanceID);");let d=new Vn(1,e?26:40,e?18:28).rotateZ(Math.PI/2),m=d.attributes.position;for(let V=0;V<m.count;V++){let k=m.getX(V),W=Math.hypot(m.getY(V),m.getZ(V));W<.2&&m.setX(V,Math.sign(k)*(.98-(.2-W)*1.4))}d.computeVertexNormals();let _=new xi(d,y,Rn);_.frustumCulled=!1,l.add(_);let A=r([.8,.77,.7],{shine:.55,blur:2,sheen:.8}),S=new xi(new nn([[0,-.5],[.72,-.5],[.86,-.22],[.86,.22],[.72,.5],[0,.5]].map(([V,k])=>new ve(V,k)),24).rotateZ(Math.PI/2),A.clone(),2);Object.assign(S.material.uniforms,i.G),S.material.vertexShader=y.vertexShader,S.frustumCulled=!1,l.add(S);let E=r([.3,.13,.05],{shine:.03,blur:5});a(new Wi(h,200,.0011,6,!1),E,l);let b=new O(.036,Ko*.98,.15),g=new O(.33,0,.944).normalize(),w=V=>b.clone().addScaledVector(g,V);{let V=[[0,0],[.0052,6e-4],[.0072,.004],[.0064,.0085],[.0088,.0125],[.0104,.019],[.0098,.027],[.0072,.034],[.0046,.0385],[0,.0395]].map(([Ce,Qe])=>new ve(Ce,Qe)),k=new mt(new nn(V,30),y.clone());Object.assign(k.material.uniforms,i.G,{lit:y.uniforms.lit,under:y.uniforms.under}),k.material.vertexShader=qn.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL; varying float vId;").replace("vUv = uv;","vUv = uv; vL = vec3(0., position.y * 40., position.x * 60.); vId = 5.;"),k.quaternion.setFromUnitVectors(new O(0,1,0),g),k.position.copy(w(0)),k.frustumCulled=!1,l.add(k);let W=a(new nn([[0,0],[.0052,0],[.0062,.0025],[.005,.005],[.0064,.0085],[.007,.013],[0,.0128]].map(([Ce,Qe])=>new ve(Ce,Qe)),22),A,l);W.quaternion.copy(k.quaternion),W.position.copy(w(.0388)),W.position.y-=.002;let te=e?90:170,se=[],fe=[],Y=[],xe=new O(g.z,0,-g.x),me=w(.051);for(let Ce=0;Ce<te;Ce++){let Qe=(Ce+.5)/te,Oe=(Qe-.5)*2,He=Ce*.618%1,Je=(Ce*.381+.17)%1,ae=Math.sqrt(1-Oe*Oe*.86)*He,J=.074+.007*Je-.012*Oe*Oe,oe=Oe*(.0135+.004*Je),ye=(Je-.5)*.006+.004,q;for(let ue=0;ue<=9;ue++){let ce=ue/9,Me=me.clone().addScaledVector(g,ce*J).addScaledVector(xe,Oe*.0046+(oe-Oe*.0046)*ce**.8+ye*ce*ce+Math.sin(ce*7+Ce)*5e-4);Me.y=tt(Ko*.9+(He-.5)*.008,9e-4+ae*.0062*(1-.35*ce),Math.min(1,ce*2.3));let Te=62e-5,Ge=new O(0,1,0).addScaledVector(xe,Oe*.55+(Je-.5)*.9).normalize();se.push(Me.x-xe.x*Te,Me.y,Me.z-xe.z*Te,Me.x,Me.y+Te*1.3,Me.z,Me.x+xe.x*Te,Me.y,Me.z+xe.z*Te);for(let at of[-.8,0,.8]){let pe=Ge.clone().addScaledVector(xe,at).normalize();fe.push(pe.x,pe.y,pe.z)}let I=se.length/3-3;ue&&Y.push(q,I,q+1,q+1,I,I+1,q+1,I+1,q+2,q+2,I+1,I+2),q=I}}let Ie=new ct;Ie.setAttribute("position",new je(new Float32Array(se),3)),Ie.setAttribute("normal",new je(new Float32Array(fe),3)),Ie.setAttribute("uv",new je(new Float32Array(se.length/3*2),2)),Ie.setIndex(Y);let Ae=s(`
      varying vec3 vP, vN;
      void main() {
        vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)); if (dot(N, V) > 0.) N = -N;
        float s = max(dot(N, sunDir), 0.), gleam = pow(max(dot(normalize(sunDir - V), N), 0.), 14.);
        vec3 l = around(normalize(N + vec3(0., .5, 0.)), 5.) + sunCol * s * .9;
        gl_FragColor = vec4(haze(vec3(.46, .16, .045) * l + (sunCol * .5 + around(reflect(V, N), 4.) * .3) * vec3(1., .62, .28) * gleam * .55, vP), 1.);
      }`);a(Ie,Ae,l)}v[Rn].set(w(.02).x,w(.02).z,.0105,.0105);let D=a(new Ct(.62,.62).rotateX(-Math.PI/2),s(`
    uniform vec4 spots[${Rn+1}]; uniform vec3 lamp; varying vec3 vL;
    void main() {
      vec2 p = vL.xz; float dark = 1., sun = 0., near = 0.;
      vec3 toSun = normalize(lamp);
      for (int i = 0; i < ${Rn+1}; i++) {
        vec2 d = spots[i].xy - p; float h = spots[i].w, r = spots[i].z, dd = dot(d, d);
        dark *= 1. - .92 * r * r * h / pow(dd + h * h, 1.5) * .98;
        vec3 o = vec3(d.x, h, d.y); float along = dot(o, toSun), off = sqrt(max(dot(o, o) - along * along, 0.)), soft = .0012 + along * .06;
        sun = max(sun, smoothstep(r + soft, r - soft * 1.6, off) * step(0., along));
        near = max(near, smoothstep(r * .75, 0., off) * step(0., along));
      }
      // The tassel lies flat on it.
      vec2 a = p - vec2(${w(.055).x.toFixed(4)}, ${w(.055).z.toFixed(4)}), w = vec2(${g.x.toFixed(4)}, ${g.z.toFixed(4)}); float t = dot(a, w), s = abs(dot(a, vec2(w.y, -w.x)));
      dark *= 1. - .55 * smoothstep(.019, .007, s) * smoothstep(-.008, .004, t) * smoothstep(.088, .070, t);
      float strong = clamp(max(sunCol.r, sunCol.g) * smoothstep(.02, .2, toSun.y), 0., 1.) * .72;
      vec3 c = vec3(dark) * mix(vec3(1.), mix(vec3(.30, .24, .22), vec3(1.25, .74, .30), near * .85), sun * strong);
      gl_FragColor = vec4(c, 1.);
    }`,{spots:n(v),lamp:n(new O(0,1,0))},{transparent:!0,depthWrite:!1,blending:Rs,blendSrc:Is,blendDst:Ps,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l);D.material.vertexShader=qn.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL;").replace("vUv = uv;","vUv = uv; vL = position;"),D.position.y=4e-4,D.renderOrder=1;let C=new un,R=new O(1,0,0),U=new O,P=new O,F=new O;function z(V,k,W,te,se,fe){let Y=Math.min(1,Math.max(0,W/p));h.getPointAt(Y,P),h.getTangentAt(Y,U),C.position.set(P.x,te,P.z),C.quaternion.setFromUnitVectors(R,U),C.rotateX(fe),C.scale.set(te*se,te,te),C.updateMatrix(),V.setMatrixAt(k,C.matrix)}function H(){let V=(c.now%Rn+Rn)%Rn,k=Math.floor(V+1e-4),W=V-k,te=c.now>Rn-.001&&k===0?1-W:0,se=fe=>fe<k?1:fe===k?W:0;for(let fe=0;fe<Rn;fe++){let Y=Math.max(se(fe),fe?te:0),xe=.01+Uc*(fe+.5)+(fe>10?jo:0)+(fe>21?jo:0)+(1-Y)*Fc,me=Ko*(.972+.05*(fe*.618%1));z(_,fe,xe,me,.955,fe*2.4+Y*2.6),v[fe].set(C.position.x,C.position.z,me,me)}[10,21].forEach((fe,Y)=>z(S,Y,.01+Uc*(fe+1)+jo*(Y+.5)+(1-Math.max(se(fe),te))*Fc,.0092,.52,0)),_.instanceMatrix.needsUpdate=S.instanceMatrix.needsUpdate=!0}H();let B=-1;return{group:l,under:y.uniforms.under,count(){c.to+=1,c.glow=1},update(V){c.now=t?c.to:tt(c.now,c.to,1-Math.exp(-V*8)),Math.abs(c.to-c.now)<.002&&(c.now=c.to),c.glow*=Math.exp(-V*3.2),y.uniforms.lit.value=c.glow,B!==c.now&&(B=c.now,H()),F.copy(i.G.sunDir.value).applyQuaternion(l.getWorldQuaternion(C.quaternion).invert()),D.material.uniforms.lamp.value.copy(F)}}}function wd(i,e){let{small:t,calm:n,u:s,G:r,blank:a,paint:o,river:l,camera:c}=i,u=new Pt,f=t?640:1024,h=t?1500:3400;u.userData.dry=!0,l.add(u);let p=()=>{let P=Object.assign(document.createElement("canvas"),{width:f,height:f}),F=new ti(P);return F.minFilter=bt,F.generateMipmaps=!1,{ctx:P.getContext("2d",{willReadFrequently:!0}),t:F}},v=[p(),p()],y=s(0),d=s(1),m=new mt(new Ct(2,2),o(`
    uniform sampler2D inkA, inkB; uniform float show, step1; varying vec2 vUv;
    void main() {
      vec2 p = vUv * 2. - 1.; float r = length(p), w = fwidth(r);
      float speck = texture(wave, vUv * 1.7).z;
      float a = texture(inkA, vUv).a * (1. - smoothstep(speck * .03, .22 + speck * .03, step1)), b = texture(inkB, vUv).a * smoothstep(.50 + speck * .05, .90 + speck * .05, step1);
      float ring = smoothstep(w * 1.5, 0., abs(r - .955) - .0012), halo = exp(-pow((r - .955) * 9., 2.)) * .05 + exp(-r * r * 2.2) * .03 * step(r, .955);
      float ink = a + b;
      vec3 c = vec3(1.02, .90, .70) * ink + vec3(1., .84, .58) * ring * .62 + vec3(.55, .62, .95) * halo;
      float calmSky = smoothstep(.955, .93, r) * .66;
      gl_FragColor = vec4(c * show, max(clamp(ink, 0., 1.), calmSky) * show);
    }`,{inkA:s(a),inkB:s(a),show:y,step1:d},{transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0}));m.renderOrder=7,m.frustumCulled=!1,u.add(m);let _=new Float32Array(h*3),A=new Float32Array(h*3),S=new Float32Array(h*3),E=new ct;for(let P=0;P<h*3;P++)S[P]=Math.random();for(let P=0;P<h;P++){let F=P*2.39996,z=1.1+1.6*S[P*3];A.set([Math.cos(F)*z,Math.sin(F)*z,0],P*3)}_.set(A),E.setAttribute("position",new je(_,3)),E.setAttribute("to",new je(A,3)),E.setAttribute("seed",new je(S,3));let b=new vn(E,o("varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.3, 1.06, .74) * pow(max(1. - d, 0.), 1.8) * vA, 1.); }",{show:y,step1:d,px:s(1)},{transparent:!0,depthWrite:!1,depthTest:!1,blending:Kt}));b.material.vertexShader=`precision highp float; uniform float time, step1, show, px; attribute vec3 to, seed; varying float vA;
    void main() {
      float t = clamp(step1 * 1.35 - seed.x * .35, 0., 1.), e = t * t * (3. - 2. * t), arc = sin(e * 3.14159);
      vec2 p = mix(position.xy, to.xy, e), v = vec2(-p.y, p.x);
      p += (v * .55 * (seed.y - .3) + (seed.yz - .5) * .9) * arc;
      p += vec2(sin(time * .7 + seed.x * 40.), cos(time * .6 + seed.y * 40.)) * .004;
      vA = show * (.10 + .8 * arc + .10 * pow(max(sin(time * 1.3 + seed.z * 50.), 0.), 8.));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0., 1.); gl_PointSize = px * (1.6 + 2.6 * seed.z * seed.z);
    }`,b.renderOrder=8,b.frustumCulled=!1,u.add(b);let g=0,w=!1;function D(P){let{ctx:F,t:z}=v[1],H=e[P][0];F.clearRect(0,0,f,f),F.fillStyle="#fff",F.font=`${f*.3}px Names`;let B=F.measureText(H),[V,k,W,te]=[B.actualBoundingBoxLeft,B.actualBoundingBoxRight,B.actualBoundingBoxAscent,B.actualBoundingBoxDescent],se=f*.8/Math.hypot(V+k,W+te);F.font=`${f*.3*se}px Names`,F.fillText(H,f/2+(V-k)/2*se,f/2+(W-te)/2*se),z.needsUpdate=!0;let{data:fe}=F.getImageData(0,0,f,f),Y=[];for(let me=1;me<f;me+=4)for(let Ie=1;Ie<f;Ie+=4)fe[(me*f+Ie)*4+3]>120&&Y.push(Ie,me);let xe=Y.length/2;for(let me=0;me<h;me++){let Ie=me%9===0||!xe,Ae=Math.floor(S[me*3+1]*xe)*2,Ce=me*2.39996;A[me*3]=Ie?Math.cos(Ce)*.955:Y[Ae]/f*2-1,A[me*3+1]=Ie?Math.sin(Ce)*.955:1-Y[Ae+1]/f*2}}function C(P){w&&P===g||(g=P,w&&(v.reverse(),_.set(A),D(P),E.attributes.position.needsUpdate=E.attributes.to.needsUpdate=!0,m.material.uniforms.inkA.value=v[0].t,m.material.uniforms.inkB.value=v[1].t,d.value=n?1:0))}let R=new O,U={x:0,y:0,r:0};return{group:u,choose:C,letters(){w=!0;let P=g;g=-1,C(P)},fit(P,F,z){Object.assign(U,{x:P,y:F,r:z})},update(P,F){let z=P>.3;if(y.value=tt(y.value,z?1:0,n?1:1-Math.exp(-F*(z?1.6:4))),u.visible=w&&y.value>.01&&U.r>4,!u.visible){n||(d.value=Math.min(d.value,.02));return}d.value=Math.min(1,d.value+F/1.9),b.material.uniforms.px.value=i.gl.getPixelRatio()*(U.r/190);let H=60,B=c.projectionMatrix.elements,V=U.x/i.W*2-1,k=1-U.y/i.H*2;R.set((V+B[8])/B[0],(k+B[9])/B[5],-1).multiplyScalar(H),u.position.copy(R).applyMatrix4(c.matrixWorld),u.quaternion.copy(c.quaternion),u.scale.setScalar(U.r*2/i.H/B[5]*H)}}}var Ad=5,Qo=1.7,Bc=10.5,zc=1,zs=Ad+Qo,Td=Math.acos(Qo/zs),Ed=Bc+zc+zs*Td;function _x(){let i=[[3.3,0],[3.3,1.9],[2.85,1.9],[2.85,2.5],[.85,2.5],[.85,2],[.42,2],[.42,1.5],[0,1.5],[0,0]],e=[...i,...i.map(([n,s])=>[n,-s]).reverse().slice(1)],t=[];return e.forEach(([n,s],r)=>{if(r===0||r===e.length-1||n===0&&s===0)return t.push([n,s]);for(let[a,o]of[e[r-1],e[r+1]]){let l=.05/Math.hypot(a-n,o-s);t.push([n+(a-n)*l,s+(o-s)*l])}}),t}function Oc(i,e){let t=i<.5?-1:1,n=(1-Math.abs(2*i-1))*Ed,s=Bc+zc;if(n<s)return[t*(Ad+e),n-zc];let r=(n-s)/(zs*Td)*Math.acos(Qo/(zs+e));return[t*((zs+e)*Math.cos(r)-Qo),Bc+(zs+e)*Math.sin(r)]}function Cd(i){let e=_x(),t=[0];for(let h=1;h<e.length;h++)t.push(t[h-1]+Math.hypot(e[h][0]-e[h-1][0],e[h][1]-e[h-1][1]));let n=t[t.length-1],s=[],r=[],a=[],o=[],l=[],c=[];for(let h=0;h<e.length-1;h++){let p=s.length/3,v=Math.abs(e[h][1]-e[h+1][1])<1e-6&&Math.abs(Math.abs(e[h][1])-2.5)<1e-6?1:0;for(let y=0;y<=i;y++){let d=y/i,m=d<.5?-1:1;for(let _ of[h,h+1]){let[A,S]=e[_],[E,b]=Oc(d,A),[g,w]=Oc(Math.min(.9999,Math.max(1e-4,d+m*8e-4)),A),[D,C]=Oc(d,A+.01),R=Math.hypot(g-E,w-b)||1,U=Math.hypot(D-E,C-b);s.push(E,b,S),r.push(d,t[_]/n),a.push(Math.abs(2*d-1)*Ed*m,A,v,t[_]),o.push((g-E)/R*m,(w-b)/R*m,0),l.push((D-E)/U,(C-b)/U,0)}if(y<i){let _=p+y*2;c.push(_,_+1,_+3,_,_+3,_+2)}}}let u=new ct,f=(h,p,v)=>u.setAttribute(h,new je(new Float32Array(p),v));return f("position",s,3),f("uv",r,2),f("place",a,4),f("way",o,3),f("out1",l,3),u.setIndex(c),u.computeVertexNormals(),u}var el=[-52,-112,-172,-232,-292],Ti=[0,-61,-121,-181,-241,-301,-372],Rd=[{name:"fajr",sun:[6,5],light:[.5,.24,.26],fog:.0074,deep:[.012,.016,.05],clear:0,disc:null,mist:1,caustic:.1},{name:"dhuhr",sun:[138,46],light:[1.25,1.16,1],fog:.0036,deep:[.004,.075,.1],clear:.62,disc:null,mist:.12,caustic:.62},{name:"asr",sun:[104,19],light:[1.5,1.05,.55],fog:.0048,deep:[.018,.05,.055],clear:.25,disc:null,mist:.3,caustic:.5},{name:"maghrib",sun:[0,3.4],light:[1,.36,.16],fog:.0052,deep:[.022,.009,.03],clear:0,disc:[0,4.6,2.5,[1,.6,.27]],mist:.45,caustic:.25},{name:"isha",sun:[-140,38],light:[.1,.15,.26],fog:.0042,deep:[.002,.005,.016],clear:0,disc:null,mist:.5,caustic:.06},{name:"shuruq",sun:[0,6.2],light:[1.2,.86,.6],fog:.0062,deep:[.02,.045,.07],clear:.1,disc:[0,6.2,2.9,[1,.8,.52]],mist:.5,caustic:.3}];function Pd(i,{word:e,book:t,beads:n,phone:s,name:r}){let{gl:a,small:o,calm:l,u:c,G:u,picture:f,blank:h,paint:p,scene:v,river:y,camera:d,add:m,dome:_,lit:A,whole:S,run:E}=i,[{A:b,B:g,powerA:w,powerB:D}]=A,C=c(h),R=c(h),U=c(0),P=new Nt({uniforms:{...u,lightA:b,lightB:g,powerA:w,powerB:D,marble:C,carve:R,shimmer:U},vertexShader:`
      precision highp float;
      uniform float flip; attribute vec4 place; attribute vec3 way, out1;
      varying vec3 vP, vN, vT, vB; varying vec2 vUv; varying vec4 vPlace; varying float vSeed;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vP = vec3(p.x, p.y * flip, p.z); vN = normal; vT = way; vB = out1; vUv = uv; vPlace = place; vSeed = p.z;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`${Jo}
      uniform sampler2D lightA, lightB, marble, carve; uniform float powerA, powerB, shimmer;
      varying vec3 vP, vN, vT, vB; varying vec2 vUv; varying vec4 vPlace; varying float vSeed;
      void main() {
        if (vP.y < 0.) discard;
        vec3 N = normalize(vN);
        vec3 light = mix(texture(lightA, vUv).rgb * powerA, texture(lightB, vUv).rgb * powerB, blend);
        vec2 on = vec2(vPlace.x, vPlace.w) / 4.6 + vSeed * .137;
        vec3 rock = texture(marble, on).rgb;
        // The blocks it is built of, and a different vein in each.
        float n = (vPlace.x + .8) / 1.6, cell = floor(n), edge = abs(fract(n) - .5);
        rock = mix(rock, texture(marble, on.yx * 1.3 + fract(cell * .381)).rgb, .65) * (.965 + .05 * fract(cell * .618 + vSeed));
        float w = max(fwidth(n), .0001), seam = smoothstep(.5 - .007 - w, .5 - .002, edge) * clamp(.03 / w, 0., 1.);
        // Carving on the wide band.
        float r = (vPlace.y - .97) / 1.76, inside = vPlace.z * smoothstep(0., .012, r) * smoothstep(1., .988, r);
        vec3 cut = texture(carve, vec2(vPlace.x / 1.76, r)).rgb;
        vec2 lean = (cut.xy - .502) * 2. * inside;
        float rim = vPlace.z * (smoothstep(-.035, -.01, r) * smoothstep(.012, 0., r) + smoothstep(1.035, 1.01, r) * smoothstep(.988, 1., r));
        vec3 dN = normalize(vT) * lean.x + normalize(vB) * lean.y;
        vec3 from = normalize(sunDir + vec3(0., .55, .25));
        float relief = clamp(dot(dN, from) * 1.35, -.6, .7);
        light *= (1. + relief) * mix(1., cut.z, inside) * (1. - .45 * rim) * (1. - .42 * seam);
        vec3 c = rock * light;
        // The water plays on the stone above it.
        float low = exp(-max(vP.y, 0.) * .13) * (1. - .75 * max(N.y, 0.));
        vec2 q = abs(N.x) > .5 ? vP.zy : vP.xy + vP.zz;
        float net = caustic(q * .085 + .013 * vSeed, time * .55) * (.35 + .65 * clamp(.6 - N.y, 0., 1.));
        c += rock * net * low * shimmer * (sunCol + .15);
        vec3 V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)), nn = normalize(N + dN * .5);
        float f = .04 + .5 * pow(1. - clamp(-dot(V, nn), 0., 1.), 5.);
        c += around(reflect(V, nn), 3.) * f * .75 * (.4 + .6 * cut.z);
        c *= mix(.52, 1., smoothstep(.02, .55, vP.y + .16 * texture(wave, vP.xz * .21 + vP.y * .1).z));
        gl_FragColor = vec4(haze(c, vP), 1.);
      }`}),F=Cd(o?96:160);for(let M of el)m(F,P).position.z=M;{let M=(K,re)=>{let ge=Math.sin(K*127.1+re*311.7)*43758.5453;return ge-Math.floor(ge)},x=(K,re)=>{let ge=Math.floor(K),we=Math.floor(re),Ee=K-ge,Ve=re-we,ne=Ee*Ee*(3-2*Ee),Le=Ve*Ve*(3-2*Ve);return tt(tt(M(ge,we),M(ge+1,we),ne),tt(M(ge,we+1),M(ge+1,we+1),ne),Le)*2-1},N=(K,re)=>{let ge=1-Math.abs(x(K,re));return ge*ge*(3-2*ge)*.35+ge*.65},Z=(K,re)=>{let ge=Math.abs(K),we=27+7*x(re*.013+(K>0?9:2),.5)+4*x(re*.05,K>0?5:8),Ee=Dt((ge-we)/95),Ve=x(K*.008,re*.008)*.9,ne=N(K*.0105+Ve+3,re*.0062+Ve*.6),Le=N(K*.027+re*.01+7,re*.017+Ve);return-1.2+Dt((ge-we)/9)*1.5+(ne*25+Le*6-9)*lt(0,1,Ee)+Math.max(0,ge-200)*.05},X=o?110:190,he=o?170:300,de=[],$=[],Q=[],_e=[],Pe=K=>{let re=K/X*2-1;return Math.sign(re)*(16+404*Math.pow(Math.abs(re),1.75))};for(let K=0;K<=he;K++){let re=90-830*Math.pow(K/he,1.12);for(let ge=0;ge<=X;ge++){let we=Pe(ge),Ee=Z(we,re),Ve=.9,ne=new O(Z(we-Ve,re)-Z(we+Ve,re),2*Ve,Z(we,re-Ve)-Z(we,re+Ve)).normalize();if(de.push(we,Ee,re),$.push(ne.x,ne.y,ne.z),Q.push(we,re),ge<X&&K<he){let Le=K*(X+1)+ge;_e.push(Le,Le+1,Le+X+2,Le,Le+X+2,Le+X+1)}}}let L=new ct;L.setAttribute("position",new je(new Float32Array(de),3)),L.setAttribute("normal",new je(new Float32Array($),3)),L.setAttribute("uv",new je(new Float32Array(Q),2)),L.setIndex(_e),m(L,p(`
      varying vec3 vP, vN; varying vec2 vUv;
      void main() {
        if (vP.y < -.02) discard;
        vec3 N = normalize(vN), v = vP - eye;
        float far = length(v);
        // Wind ripples, only as far as the eye can tell them.
        float bend = texture(wave, vUv * .006).z * 26., p = (vUv.x * .55 + vUv.y) * 5.2 + bend, k = smoothstep(150., 12., far) * smoothstep(1., .82, N.y + .12);
        N = normalize(N + vec3(.55, 0., 1.) * cos(p) * .13 * k + (texture(wave, vUv * .06).xyx - .5) * vec3(.14, 0., .14));
        float grain = texture(wave, vUv * .31).z;
        vec3 sand = vec3(.80, .70, .57) * (.90 + .22 * grain);
        float sun = max(dot(N, sunDir), 0.);
        vec3 c = sand * (around(normalize(N + vec3(0., .6, 0.)), 5.) * 1.05 + sunCol * sun * 1.15);
        c *= mix(.42, 1., smoothstep(.0, .5, vP.y));
        gl_FragColor = vec4(haze(c, vP), 1.);
      }`))}let z=o?192:256,H=40,B=()=>new Vt(z,z,{type:jt,minFilter:bt,magFilter:bt,depthBuffer:!1}),V=B(),k=B(),W=Array.from({length:6},()=>new pt(0,0,0,0)),te=S(`
    uniform sampler2D was; uniform vec2 moved; uniform float px; uniform vec4 drops[6];
    void main() {
      vec2 p = vUv + moved;
      vec4 c = texture(was, p);
      float s = (texture(was, p + vec2(px, 0.)).r + texture(was, p - vec2(px, 0.)).r + texture(was, p + vec2(0., px)).r + texture(was, p - vec2(0., px)).r) * .25;
      float v = (c.g + (s - c.r) * 1.7) * .986, h = (c.r + v) * .996;
      for (int i = 0; i < 6; i++) { float d = length(vUv - drops[i].xy) / max(drops[i].z, 1e-4); h += drops[i].w * exp(-d * d); }
      vec2 e = smoothstep(0., .06, vUv) * smoothstep(1., .94, vUv);
      gl_FragColor = vec4(vec2(h, v) * e.x * e.y, 0., 1.);
    }`,{was:c(null),moved:c(new ve),px:c(1/z),drops:c(W)}),se=new ve,fe=[],Y=(M,x,N=.5,Z=.2)=>{fe.length<24&&fe.push([M,x,N,Z])},xe=new Vt(4,4,{type:jt,minFilter:bt,magFilter:bt}),me=m(new Ct(1600,1600).rotateX(-Math.PI/2),p(`
    uniform sampler2D mirror, rings; uniform vec2 size; uniform vec2 middle; uniform vec3 deep; uniform float span, clear, px, restless;
    varying vec3 vP;
    void main() {
      vec3 v = vP - eye; float far = length(v); vec3 V = v / far;
      vec2 p = vP.xz;
      float t = time * .035;
      vec3 a = texture(wave, p * .045 + vec2(t * .5, t)).xyz - .5, b = texture(wave, p.yx * .13 + vec2(-t, t * .7)).xyz - .5, c2 = texture(wave, p * .012 - t * .2).xyz - .5;
      vec2 n = (a.xy * .55 + b.xy * .30 + c2.xy * .35) * restless;
      vec2 q = (p - middle) / span + .5; q.y = 1. - q.y;
      float ring = 0.; vec2 g = vec2(0.);
      if (all(greaterThan(q, vec2(0.))) && all(lessThan(q, vec2(1.)))) {
        float h = texture(rings, q).r;
        g = vec2(texture(rings, q + vec2(px, 0.)).r - texture(rings, q - vec2(px, 0.)).r, texture(rings, q - vec2(0., px)).r - texture(rings, q + vec2(0., px)).r);
        ring = h;
      }
      g = clamp(g * 3.2, -.9, .9);
      vec3 N = normalize(vec3(n.x * .16 + g.x, 1., n.y * .16 + g.y));
      float cosv = clamp(-dot(V, N), 0., 1.);
      float fresnel = .035 + .965 * pow(1. - cosv, 4.2);
      // What stands over the water, broken up by the waves.
      vec2 s = gl_FragCoord.xy / size, wob = vec2(N.x * .22, N.z * .34) * mix(1., .16, smoothstep(6., 120., far));
      vec3 up = vec3(0.); float sum = 0.;
      float smear = .0035 + .010 * smoothstep(4., 60., far) * restless;
      for (int i = -3; i <= 3; i++) {
        float k = exp(-float(i * i) * .22);
        vec2 at = s + wob + vec2(0., float(i) * smear);
        up += texture(mirror, clamp(at, .002, .998)).rgb * k; sum += k;
      }
      up /= sum;
      vec3 below = deep;
      if (clear > .01) { // sunlit sand under the shallows
        vec3 T = refract(V, N, .75); float down = 1.5; vec2 f = p + T.xz / max(-T.y, .12) * down;
        float net = caustic(f * .16, time * .6);
        vec3 sand = vec3(.66, .60, .46) * (.8 + .35 * texture(wave, f * .16).z) * (.42 + net * 1.0) * (sunCol * .55 + .12);
        below = mix(deep, sand * exp(-vec3(.95, .30, .24) * (down / max(-T.y, .2)) * .75), clear * smoothstep(60., 6., far));
      }
      vec3 c = mix(below, up, clamp(fresnel * 1.06 + .05, 0., 1.));
      // The glitter road under a low sun.
      vec3 M = normalize(vec3(N.x * 1.4 + (b.x + a.y) * .10, 1., N.z * 1.4 + (b.y + a.x) * .10));
      float glint = pow(max(dot(reflect(V, M), sunDir), 0.), 420.);
      c += sunCol * glint * 2.4 * smoothstep(2., 24., far);
      c += (sunCol * .35 + around(vec3(0., 1., 0.), 5.) * .5) * max(ring, 0.) * .35;
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`,{mirror:c(xe.texture),rings:c(null),size:c(new ve),middle:c(se),deep:c(new O),span:c(H),clear:c(0),px:c(1/z),restless:c(.8)}));me.renderOrder=1;let Ie=c(1);{let M=new Ct(170,15);for(let x=0;x<(o?9:15);x++){let N=m(M,p(`
        uniform float mist, seed; varying vec3 vP; varying vec2 vUv;
        void main() {
          vec3 v = vP - eye; float far = length(v);
          vec2 p = vP.xy * vec2(.0075, .021) + vec2(time * .006 + seed, seed * 1.7 - time * .0017);
          float n = texture(wave, p).z * .6 + texture(wave, p * 2.3 + .4).z * .4;
          float a = smoothstep(.36, .74, n) * smoothstep(0., .1, vUv.y) * pow(1. - vUv.y, 2.) * smoothstep(0., .2, vUv.x) * smoothstep(1., .8, vUv.x);
          a *= mist * smoothstep(9., 34., far) * .5;
          if (a < .003) discard;
          gl_FragColor = vec4(mistColor(v / far) * 1.06, a);
        }`,{mist:Ie,seed:c(x*.37%1)},{transparent:!0,depthWrite:!1}));N.position.set(x*53%60-30,6.6,-26-x*(o?40:25)),N.renderOrder=4,N.userData.dry=!0}}let Ae=(M,x)=>{let N=Object.assign(document.createElement("canvas"),{width:M,height:x}),Z=new ti(N);Z.minFilter=bt,Z.generateMipmaps=!1;let X=c(0),he=m(new Ct(1,x/M),p(`
      uniform sampler2D ink; uniform float show; varying vec2 vUv; varying vec3 vP;
      void main() { float a = texture(ink, vUv).a * show; if (a < .004) discard; gl_FragColor = vec4(vec3(1.02, 1., .96), a); }`,{ink:c(Z),show:X},{transparent:!0,depthWrite:!1,side:yt}));return he.renderOrder=5,{mesh:he,ctx:N.getContext("2d"),texture:Z,show:X,w:M,h:x}},Ce=el.map(M=>{let x=Ae(1024,640);return x.mesh.position.set(0,7.9,M),x.mesh.scale.setScalar(9),x.mesh.userData.dry=!0,x});function Qe(M){M.forEach(([x,N],Z)=>{let{ctx:X,texture:he,w:de,h:$}=Ce[Z];X.clearRect(0,0,de,$),X.fillStyle="#fff",X.textAlign="center",X.direction="rtl",X.font="260px Ruqaa",X.fillText(x,de/2,300),X.font="600 118px Alexandria",X.fillText(N,de/2,500),he.needsUpdate=!0})}let Oe=m(new nn([[0,0],[1.3,0],[1.345,-.012],[1.36,-.045],[1.345,-.085],[1.3,-.1],[1.27,-.12],[1.255,-.2],[1.255,-1.6]].reverse().map(([M,x])=>new ve(M,x)),o?72:120),p(`
    uniform sampler2D marble; uniform float shimmer; varying vec3 vP, vN; varying vec3 vL;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      if (vP.y < 0.) discard;
      vec2 on = N.y > .7 ? vL.xz * .34 + .31 : vec2(atan(vL.x, vL.z) * .42, vL.y * .4);
      vec3 rock = texture(marble, on).rgb;
      vec3 l = around(normalize(N + vec3(0., .45, 0.)), 5.) * 1.02 + sunCol * max(dot(N, sunDir), 0.) * .95;
      vec3 c = rock * l;
      float side = 1. - smoothstep(.2, .6, N.y);
      c *= mix(1., .62, side); c += rock * min(caustic(vec2(atan(vL.x, vL.z) * 1.1, vP.y * .8), time * .55), 1.2) * side * smoothstep(.95, .1, vP.y) * shimmer * (sunCol + .15) * .22;
      float f = .035 + .6 * pow(1. - clamp(-dot(V, N), 0., 1.), 5.);
      c = mix(c, around(reflect(V, N), 2.6), f * .8);
      c *= mix(.5, 1., smoothstep(.01, .30, vP.y));
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`,{marble:C,shimmer:U}));Oe.material.vertexShader=qn.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL;").replace("vUv = uv;","vUv = uv; vL = position;");let He=o?30:46,Je=3,ae=Array.from({length:He},(M,x)=>{let N=Z=>{let X=Math.sin(x*78.233+Z*12.9898)*43758.5453;return X-Math.floor(X)};return{x:(N(1)<.5?-1:1)*(3+13.5*Math.sqrt(N(2))),z:-26-(x+N(3))/He*392,want:.7+.45*N(4),seed:N(5)*9,size:1.25+.5*N(6),at:new O,lit:.9}}),J=()=>{let M=i.tall,x=M?[-.2,3.1,-3.6]:[-7.6,-3.4,-12.6],N=M?[23,28,26]:[24,28,25.5];for(let Z=0;Z<Je;Z++)Object.assign(ae[Z],{x:x[Z],z:Ti[4]-N[Z],size:2,want:ae[Z].told??(Z<2?1.1:.14)})};i.sized.push(J);let oe=new Wt(new Float32Array(He*4),4),ye=new Wt(new Float32Array(He*2),2),q=new Pt;y.add(q);let ue=(M,x,N=0)=>{M.setAttribute("place",oe),M.setAttribute("live",ye);let Z=new xi(M,x,He),X=new _t;for(let he=0;he<He;he++)Z.setMatrixAt(he,X);return Z.frustumCulled=!1,Z.renderOrder=N,q.add(Z),Z},ce="float live1(vec2 l, float t) { return l.x * (.88 + .08 * sin(t * 7.3 + l.y * 9.) + .06 * sin(t * 13.1 + l.y * 5.)); }",Me=p(`
    ${ce} varying vec3 vP, vN, vL; varying vec2 vUv, vLive;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)); if (dot(N, V) > 0.) N = -N;
      float on = live1(vLive, time), c = clamp(-dot(N, V), 0., 1.), rim = pow(1. - c, 2.4);
      // Wax stands in the glass, warm where the flame shines through it.
      float wax = smoothstep(.20, .185, vL.y) * smoothstep(-.02, .0, vL.y);
      vec3 through = mix(vec3(.50, .15, .03), vec3(1.7, .86, .30), exp(-pow((vL.y - .16) / .11, 2.))) * (.35 + .65 * c) * on;
      vec3 col = through * (1. - .35 * wax * (1. - on)) + around(reflect(V, N), 1.) * (.06 + .8 * rim) + around(V, 2.) * .10;
      gl_FragColor = vec4(haze(col, vP), 1.);
    }`,{},{side:yt});Me.vertexShader=`precision highp float; uniform float flip; attribute vec4 place; attribute vec2 live; varying vec3 vP, vN, vL; varying vec2 vUv, vLive;
    void main() { vec4 p = modelMatrix * vec4(position * place.w + place.xyz, 1.); vP = vec3(p.x, p.y * flip, p.z); vN = normal; vN.y *= flip; vL = position; vUv = uv; vLive = live; gl_Position = projectionMatrix * viewMatrix * p; }`,ue(new nn([[0,-.07],[.13,-.07],[.165,-.05],[.18,0],[.185,.16],[.18,.3],[.19,.335],[.178,.335],[.168,.3],[.17,.03],[0,.02]].map(([M,x])=>new ve(M,x)),o?16:28),Me);let Te=(M,x,N,Z,X)=>{let he=p(`${ce} varying vec2 vUv, vLive; varying vec3 vP; varying float vFar; ${M}`,{},{transparent:!0,depthWrite:!1,blending:Kt});return he.vertexShader=`precision highp float; uniform float flip; attribute vec4 place; attribute vec2 live; varying vec2 vUv, vLive; varying vec3 vP; varying float vFar;
      void main() {
        vec4 c = viewMatrix * modelMatrix * vec4(place.xyz + vec3(0., ${Z.toFixed(3)} * place.w, 0.), 1.); vFar = -c.z; float s = max(place.w, vFar * ${X.toFixed(5)});
        c.xy += position.xy * vec2(${x.toFixed(3)}, ${N.toFixed(3)} * flip) * s; vUv = uv; vLive = live; vP = place.xyz; gl_Position = projectionMatrix * c;
      }`,he};ue(new Ct(1,1),Te(`void main() {
      vec2 p = (vUv - vec2(.5, .06)) * vec2(3.1, 1.15); p.x += sin(time * 6. + vLive.y * 11. + vUv.y * 5.) * .12 * vUv.y * vUv.y;
      float w = .44 * sqrt(max(p.y, 0.)) * pow(max(1. - p.y, 0.), .72) * 1.25, a = smoothstep(w, w * .25, abs(p.x)) * step(.001, w);
      vec3 c = mix(vec3(.35, .5, 1.3) * .5, mix(vec3(2.6, 1.85, .95), vec3(1.9, .72, .14), smoothstep(.45, 1., p.y)), smoothstep(.02, .22, p.y));
      gl_FragColor = vec4(c * a * live1(vLive, time) * exp(-vFar * fogDense * .5), 1.);
    }`,.12,.26,.28,.006),7),ue(new Ct(1,1),Te(`void main() {
      float d = length(vUv - .5) * 2., a = pow(max(1. - d, 0.), 3.2) * .62 + pow(max(1. - d * 3.2, 0.), 2.) * .8;
      gl_FragColor = vec4(vec3(1., .47, .14) * a * live1(vLive, time) * exp(-vFar * fogDense * .35), 1.);
    }`,2.3,2.3,.24,.026),6);function Ge(M,x,N,Z,X){let he=i.tall?6.5:14.2,de=lt(4.55,4.12,X);ae.forEach(($,Q)=>{let _e=M*(l?0:1)+$.seed*7,Pe=$.x+Math.sin(_e*.11)*.35,L=$.z+Math.cos(_e*.09)*.35,K=Math.abs(L-N.z),re=Pe<0?-1:1,ge=lt(52,24,K)*(Q<Je?1-de:1);Pe=re*tt(Math.abs(Pe),Math.max(Math.abs(Pe),he),ge),$.lit=tt($.lit,$.want,1-Math.exp(-x*1.6)),$.at.set(Pe,.07+Math.sin(_e*.9)*.02,L),oe.setXYZW(Q,Pe,$.at.y,L,$.size),ye.setXY(Q,$.lit*Z,$.seed)}),oe.needsUpdate=ye.needsUpdate=!0}let I=new ve;function at(M,x,N,Z){M=Dt(M,0,Ti.length-1);let X=Math.min(Ti.length-2,Math.floor(M)),he=M-X,de=i.tall;I.x=tt(I.x,Z.x,1-Math.exp(-N*2.4)),I.y=tt(I.y,Z.y,1-Math.exp(-N*2.4));let $=l?0:1,Q=lt(.36,.02,Math.abs(M-3));d.position.set(I.x*.55*(1-.6*Q)+Math.sin(x*.21)*.1*$*(1-Q),2.15+.35*Q+I.y*.3*(1-.6*Q)+Math.sin(x*.33)*.05*$*(1-.7*Q)+Math.sin(he*Math.PI)*.5,tt(Ti[X],Ti[X+1],he)),d.rotation.set(-I.y*.012-Q*(de?.1:.155),-I.x*.035,0),i.horizon(tt(tt(de?.1:.145,de?-.06:0,Q),de?.25:.27,lt(.45,.06,Math.abs(M-5)))),d.updateMatrixWorld();let _e=i.setHour(M-1,{ahead:M>.3,rise:lt(5.25,5.95,M)}),{A:Pe,B:L,k:K}=_e;me.material.uniforms.deep.value.set(tt(Pe.deep[0],L.deep[0],K),tt(Pe.deep[1],L.deep[1],K),tt(Pe.deep[2],L.deep[2],K)),me.material.uniforms.clear.value=_e.of("clear"),U.value=_e.of("caustic"),Ie.value=_e.of("mist"),i.last.uniforms.dark.value=(1-lt(0,.9,M))*.75;let re=(Le,ke=.75)=>lt(ke,ke*.35,Math.abs(M-Le)),ge=Le=>Math.abs(M-Le)<.95,we=Le=>(1-re(Le,.9))*-5,Ee=e.group;e.stone.uniforms.show.value=1-lt(.18,.46,M),Ee.visible=M<.95&&e.stone.uniforms.show.value>.01,Ee.visible&&(Ee.position.set(0,(de?11.2:10.9)+Math.sin(x*.5)*.08,el[0]+5),Ee.scale.setScalar(de?4.6:4.9),Ee.rotation.y=Math.sin(x*.32)*.1+I.x*.12),Ce.forEach((Le,ke)=>{let Ne=d.position.z-el[ke];Le.show.value=Ne>0&&Ne<175?lt(9,24,Ne)*lt(150,66,Ne)*(ke===0?lt(.3,.55,M):1)*(de||i.W<1200?lt(.12,.3,Math.abs(M-Math.round(M))):1)*(1-re(5,.3)):0,Le.mesh.visible=Le.show.value>.004,Le.mesh.scale.setScalar(de?7.6:8.4),Le.mesh.position.y=ke===4?11.2:de?8.6:7.8});let Ve=t.group;if(Ve.visible=ge(2),Ve.visible){let Le=re(2,.9);Ve.position.set(de?0:-2.62,(de?1.72:2.3)+Math.sin(x*.7)*.05+we(2)*.55,Ti[2]-(de?9.2:7.4)),Ve.rotation.set(tt(1.25,de?.94:.92,Le)-I.y*.05,I.x*.12+(de?0:.16),(1-Le)*.5),t.update(N)}Oe.visible=n.group.visible=Math.abs(M-3)<.95,Oe.visible&&(Oe.position.set(de?0:-1.72,.98,Ti[3]-(de?5.7:4.75)),n.group.position.copy(Oe.position),n.group.position.y+=.002,n.group.position.x+=de?-.05:.02,n.group.scale.setScalar(de?4.6:4.9),n.group.rotation.y=.12,n.update(N)),Ge(x,N,d.position,tt(1,.62,lt(1.2,1.8,M)*lt(3.6,3.1,M)),M),r.update(re(5,.62),N);let ne=s.group;if(ne.visible=M>5.2,ne.visible){let Le=lt(5.35,6,M);ne.position.set(de?0:-2.5,tt(-2.2,de?1.5:2.2,Le)+Math.sin(x*.6)*.05,Ti[6]-(de?9.4:7.4)),ne.rotation.set(-.03,.26+I.x*.25+Math.sin(x*.4)*.06+(1-Le)*1.4,0),Le>.02&&Le<.9&&Math.random()<N*9&&Y(ne.position.x+(Math.random()-.5)*1.4,ne.position.z,.5,.22),s.update(N)}be(N),_.position.set(d.position.x,0,d.position.z),me.position.set(0,0,d.position.z-500)}i.sized.push((M,x)=>{let N=o?.5:.6;xe.setSize(Math.round(M*N),Math.round(x*N)),me.material.uniforms.size.value.set(M,x)});let pe=0;function be(M){let x=d.position.x,N=d.position.z-13,Z=H/z,X=Math.round(x/Z)*Z,he=Math.round(N/Z)*Z,de=te.uniforms,$=[(X-se.x)/H,-(he-se.y)/H];for(se.set(X,he),pe=Math.min(pe+M,.05);pe>0||$[0]||$[1];){for(let Q of W){let _e=fe.shift();_e?Q.set((_e[0]-X)/H+.5,.5-(_e[1]-he)/H,_e[2]/H,_e[3]):Q.set(0,0,.001,0)}de.was.value=V.texture,de.moved.value.set($[0],$[1]),E(te,k),[V,k]=[k,V],$=[0,0],pe-=1/60}me.material.uniforms.rings.value=V.texture}function le(){let M=[];y.traverse(N=>{N.userData.dry&&N.visible&&(N.visible=!1,M.push(N))});let x=t.group.visible;t.group.visible=!1,me.visible=!1,u.flip.value=-1,y.scale.y=-1,y.updateMatrixWorld(),a.setRenderTarget(xe),a.clear(),a.render(v,d),u.flip.value=1,y.scale.y=1,me.visible=!0,t.group.visible=x,M.forEach(N=>{N.visible=!0}),y.updateMatrixWorld(),a.setRenderTarget(i.target),a.clear(),a.render(v,d)}let We=new qi,Re=new hn(new O(0,1,0),0),Se=new O;return{place:at,draw:le,write:Qe,first:[f("/river/marble.webp",{repeat:!0}).then(M=>{C.value=M}),f("/river/carve.webp",{srgb:!1,repeat:!0}).then(M=>{R.value=M})],touch(M,x,N){We.setFromCamera(new ve(M/i.W*2-1,1-x/i.H*2),d);let Z=We.ray.intersectPlane(Re,Se)&&Se.distanceTo(d.position)<34?Se:null;return Z&&Y(Z.x,Z.z,N?.55:.32,N?.5:.085),!!Z},call(M){Y(0,d.position.z-15,.9,.25+M*.9)},lampAt:M=>i.toScreen(ae[M].at.clone().add(new O(0,1.05,0))),light(M,x=1){ae[M].want=ae[M].told=x,Y(ae[M].at.x,ae[M].at.z,.5,.5)},everyLamp(){ae.forEach((M,x)=>{M.want=1.35,x<Je&&(M.told=1.35)})}}}function Id(i,{bin:e,meta:t,land:n}){let{small:s,calm:r,u:a,G:o,paint:l,add:c,river:u}=i,f=(C,R,U,P=!0)=>{let[F,z]=t.plants.parts[C];return new je(new U(e,F,z),R,P)},h=a(1),p=a(new ve),v=`
    uniform float wind; vec2 gust(vec2 p) { float t = time * .16; return (texture(wave, p * .011 - vec2(t * .22, t * .09)).xy - .5) * 2.; }`,y=[];function d({many:C,wide:R,deep:U,ahead:P,joints:F,width:z,tall:H,thin:B}){let V=new Gn,k=[],W=[];for(let Y=0;Y<F;Y++){let xe=Y/F;if(k.push(-1,xe,0,1,xe,0),Y){let me=Y*2;W.push(me-2,me-1,me,me-1,me+1,me)}}k.push(0,1,0),W.push(F*2-2,F*2-1,F*2),V.setAttribute("position",new je(new Float32Array(k),3)),V.setIndex(W);let te=new Float32Array(C*4);for(let Y=0;Y<te.length;Y++)te[Y]=Math.random();V.setAttribute("seed",new Wt(te,4)),V.instanceCount=C;let se=l(`
      varying vec3 vP, vN, vLight; varying vec3 vC; varying float vT, vShut;
      void main() {
        vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N;
        float through = pow(max(dot(V, sunDir), 0.), 5.) * vT;
        float open = clamp(dot(vLight, vec3(.33)) / max(dot(sunCol, vec3(.33)) * .5, .02), 0., 1.);
        vec3 l = vLight * mix(.34, 1.16, vT) * (.86 + .28 * abs(dot(N, sunDir)));
        vec3 c = vC * l + vC * vec3(1.25, 1.15, .5) * sunCol * through * open * 1.5;
        c += (sunCol * open * .10 + around(reflect(V, N), 4.) * .06) * pow(1. - abs(dot(N, V)), 3.) * vT;
        gl_FragColor = vec4(haze(c, vP), 1.);
      }`,{...n.uniforms,wind:h,span:a(new ve(R,U)),ahead:a(P),size:a(new pt(z,H,B,0))},{side:yt});se.vertexShader=`
      precision highp float; ${n.glsl}
      uniform float time; uniform sampler2D wave; uniform vec3 eye; uniform vec2 span; uniform float ahead; uniform vec4 size; attribute vec4 seed; ${v}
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
      }`;let fe=new mt(V,se);return fe.frustumCulled=!1,u.add(fe),y.push([V,C]),fe}let m=s?.42:1;d({many:Math.round(46e3*m),wide:9.5,deep:9.5,ahead:3.9,joints:3,width:.0052,tall:.42,thin:.35}),d({many:Math.round(6e4*m),wide:34,deep:34,ahead:15.5,joints:2,width:.011,tall:.44,thin:3.6}),d({many:Math.round(46e3*m),wide:96,deep:84,ahead:39,joints:1,width:.034,tall:.46,thin:13});{let C=new Gn,R=[],U=[],P=7,F=s?500:1300,z=(k,W,te,se)=>{R.push(k,W,te),U.push(se)};z(-.004,0,0,0),z(.004,0,0,0),z(0,1,0,.2);for(let k=0;k<P;k++){let W=k/P*6.2832,te=W+.42,se=W-.42;z(0,1,0,1),z(Math.cos(se)*.75,1,Math.sin(se)*.75,2),z(Math.cos(W)*1.05,1,Math.sin(W)*1.05,2.4),z(0,1,0,1),z(Math.cos(W)*1.05,1,Math.sin(W)*1.05,2.4),z(Math.cos(te)*.75,1,Math.sin(te)*.75,2)}C.setAttribute("position",new je(new Float32Array(R),3)),C.setAttribute("kind",new je(new Float32Array(U),1));let H=new Float32Array(F*4);for(let k=0;k<H.length;k++)H[k]=Math.random();C.setAttribute("seed",new Wt(H,4)),C.instanceCount=F;let B=l(`varying vec3 vP, vC, vLight; varying float vK;
      void main() {
        vec3 V = normalize(vP - eye); float through = pow(max(dot(V, sunDir), 0.), 4.);
        gl_FragColor = vec4(haze(vC * (vLight * 1.1 + sunCol * through * .8), vP), 1.);
      }`,{...n.uniforms,wind:h},{side:yt});B.vertexShader=`
      precision highp float; ${n.glsl}
      uniform float time; uniform sampler2D wave; uniform vec3 eye; attribute vec4 seed; attribute float kind; ${v}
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
      }`;let V=new mt(C,B);V.frustumCulled=!1,u.add(V)}let _=(C,R,U)=>{let P=new Gn;P.index=C.index;for(let[z,H]of Object.entries(C.attributes))P.setAttribute(z,H);P.setAttribute("at",new Wt(new Float32Array(R.flatMap(z=>z[0])),4)),P.setAttribute("to",new Wt(new Float32Array(R.flatMap(z=>z[1])),4)),P.instanceCount=R.length;let F=new mt(P,U);return F.frustumCulled=!1,u.add(F),F},A=`
    precision highp float; uniform float time, wind, scale; uniform sampler2D wave; attribute vec4 at, to; varying vec3 vP, vN; varying vec2 vA;
    vec3 spin(vec3 v) { return vec3(v.x * to.x + v.z * to.y, v.y, -v.x * to.y + v.z * to.x); }`,S=(C,R)=>`
    varying vec3 vP, vN; varying vec2 vA;
    void main() {
      vec3 V = normalize(vP - eye), N = normalize(vN); if (!gl_FrontFacing) N = -N;
      float s = dot(N, sunDir), deep = vA.y;
      vec3 base = mix(${C}, ${R}, vA.x);
      vec3 l = around(normalize(N * .6 + vec3(0., .5, 0.)), 5.) * mix(.30, 1.05, deep) + sunCol * (max(s, 0.) * .95 + max(-s, 0.) * .30) * mix(.18, 1., deep * deep);
      vec3 c = base * l + base * vec3(1.6, 1.35, .45) * sunCol * pow(max(dot(V, sunDir), 0.), 4.) * deep * deep * .9;
      c += (sunCol * pow(max(dot(reflect(V, N), sunDir), 0.), 18.) * .20 + around(reflect(V, N), 4.) * .035) * deep;
      gl_FragColor = vec4(haze(c, vP), 1.);
    }`,E=(C,R,U,P)=>{let F=new ct;return F.setAttribute("position",f(C,4,Int16Array)),F.setAttribute("normal",f(R,4,Int8Array)),F.setAttribute("aux",f(U,4,Uint8Array)),[F,P]},b=t.palms.map(([C,R,U,P,F,z,H,B])=>{let V=Math.cos(F),k=Math.sin(F),W=H*P,te=B*P;return{z:U,x:C,crown:[[C+W*V+te*k,R+P,U-W*k+te*V,z],[V,k,C*.7+U,0]],trunk:[[C,R,U,P],[V,k,H,B]]}}),g=(C,R)=>{let U=l(S("vec3(.075, .125, .030)","vec3(.17, .205, .055)"),{wind:h,scale:a(R)},{side:yt});return U.vertexShader=`${A} attribute vec4 aux;
      void main() {
        vec3 p = position.xyz * scale; vA = aux.xy; float r = length(p.xz), t = time * (1.1 + .2 * sin(to.z));
        p.y += (sin(t + p.x * .9 + to.z) * .05 + sin(t * 2.3 + p.z * 1.7) * .02) * r * wind; p.xz += vec2(sin(t * .7 + to.z), cos(t * .6 + to.z)) * .018 * r * wind;
        vN = spin(normal.xyz); vP = spin(p) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`,U};{let[C,R]=E("pp","pn","pa",4),[U,P]=E("qp","qn","qa",4),F=se=>Math.abs(se.x)>28;_(C,b.filter(se=>!F(se)).map(se=>se.crown),g(C,R)),_(U,b.filter(F).map(se=>se.crown),g(U,P));let z=s?30:46,H=s?10:14,B=[],V=[],k=[];for(let se=0;se<=z;se++)for(let fe=0;fe<=H;fe++){let Y=fe/H*Math.PI*2;if(B.push(Math.cos(Y),se/z,Math.sin(Y)),V.push(fe/H,se),se&&fe){let xe=se*(H+1)+fe,me=xe-H-1;k.push(me-1,xe-1,me,me,xe-1,xe)}}let W=new ct;W.setAttribute("position",new je(new Float32Array(B),3)),W.setAttribute("uv",new je(new Float32Array(V),2)),W.setIndex(k);let te=l(`
      varying vec3 vP, vN; varying vec2 vA;
      void main() {
        vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N;
        float grain = texture(wave, vec2(vA.x * 2., vA.y * .11)).z, step1 = fract(vA.y), husk = smoothstep(0., .25, step1) * smoothstep(1., .75, step1);
        N = normalize(N + vec3(0., (step1 - .5) * .7, 0.));
        vec3 c = mix(vec3(.17, .115, .07), vec3(.40, .30, .20), grain * .9 * husk + .12);
        vec3 l = around(normalize(N + vec3(0., .35, 0.)), 5.) * (.55 + .45 * husk) + sunCol * max(dot(N, sunDir), 0.) * .9;
        gl_FragColor = vec4(haze(c * l, vP), 1.);
      }`,{wind:h,scale:a(1)},{side:yt});te.vertexShader=`${A}
      void main() {
        float t = position.y, r = (.17 - .055 * t + .13 * exp(-t * 16.)) * (1. + .16 * fract(uv.y * .5)) * (1. + .55 * exp(-pow((t - 1.) / .045, 2.)));
        r *= 1. + .10 * sin(uv.x * 44. + uv.y * 2.1); vec3 p = vec3(position.x * r + to.z * t * t * at.w, t * at.w, position.z * r + to.w * t * t * at.w);
        vN = spin(vec3(position.x, 0., position.z)); vA = uv; vP = spin(p) + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`,_(W,b.map(se=>se.trunk),te)}{let C=t.trees.map(([H,B,V,k,W])=>[[H,B,V,k],[Math.cos(W),Math.sin(W),H+V,0]]),[R,U]=E("lp","ln","la",8);s&&R.setDrawRange(0,Math.floor(R.attributes.position.count*.6/6)*6);let P=l(S("vec3(.085, .125, .032)","vec3(.165, .205, .055)"),{wind:h,scale:a(U)},{side:yt});P.vertexShader=`${A} attribute vec4 aux;
      void main() { vec3 p = position.xyz * scale; vA = aux.xy; float t = time * 1.4 + aux.x * 30.; p += vec3(sin(t), sin(t * 1.3) * .6, cos(t * .9)) * .022 * wind + vec3(sin(time * .8 + p.y + to.z), 0., cos(time * .7 + p.x)) * .03 * wind;
        vN = spin(normal.xyz); vP = spin(p) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,_(R,C,P);let F=new ct;F.setAttribute("position",f("tp",4,Int16Array)),F.setAttribute("normal",f("tn",4,Int8Array)),F.setIndex(f("ti",1,Uint16Array,!1));let z=l(`varying vec3 vP, vN; varying vec2 vA;
      void main() { vec3 V = normalize(vP - eye), N = normalize(vN); if (dot(N, V) > 0.) N = -N; float n = texture(wave, vec2((vP.x + vP.z) * 1.4, vP.y * .35)).z;
        vec3 l = around(normalize(N + vec3(0., .3, 0.)), 5.) * .62 + sunCol * max(dot(N, sunDir), 0.) * .42; gl_FragColor = vec4(haze(mix(vec3(.10, .075, .055), vec3(.30, .235, .17), n) * l, vP), 1.); }`,{wind:h,scale:a(U)},{side:yt});z.vertexShader=`${A} void main() { vA = vec2(0.); vN = spin(normal.xyz); vP = spin(position.xyz * scale) * at.w + at.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,_(F,C,z)}let w=a(0),D=a(0);{let C=new Gn,R=s?16:28;C.setAttribute("position",new je(new Float32Array([0,0,-.5,0,0,.4,1,0,.1,0,0,.4,0,0,-.5,-1,0,.1]),3));let U=new Float32Array(R*4);for(let W=0;W<U.length;W++)U[W]=Math.random();C.setAttribute("seed",new Wt(U,4)),C.instanceCount=R;let P=l("varying vec3 vP; void main() { gl_FragColor = vec4(haze(vec3(.03, .03, .04) + around(vec3(0., -.3, -1.), 5.) * .12, vP), 1.); }",{flight:w},{side:yt});P.vertexShader=`precision highp float; uniform float time, flight; uniform vec3 eye; attribute vec4 seed; varying vec3 vP;
      void main() {
        float a = time * .055 + seed.x * 1.6, r = 46. + 34. * seed.y; vec3 c = eye + vec3(sin(a) * r * 1.1 - 6., 15. + 11. * seed.z + sin(time * .4 + seed.w * 9.) * 1.6, -74. + cos(a) * r * .55);
        vec2 d = normalize(vec2(cos(a) * 1.1, -sin(a) * .55)); float beat = sin(time * (8. + 3. * seed.w) + seed.x * 40.) * smoothstep(-.6, .5, sin(time * .8 + seed.y * 20.));
        vec3 p = vec3(position.x, abs(position.x) * beat * .75, position.z) * (.50 + .2 * seed.w) * flight; vP = c + vec3(p.x * d.y + p.z * d.x, p.y, -p.x * d.x + p.z * d.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
      }`;let F=new mt(C,P);F.frustumCulled=!1,u.add(F);let z=new ct,H=s?60:130,B=new Float32Array(H*3);for(let W=0;W<B.length;W++)B[W]=Math.random();z.setAttribute("position",new je(B,3));let V=l("varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1., .82, .30) * (pow(max(1. - d, 0.), 3.) * .7 + pow(max(1. - d * 3.4, 0.), 2.) * 1.6) * vA, 1.); }",{sparks:D,dpr:a(1)},{transparent:!0,depthWrite:!1,blending:Kt});V.vertexShader=`precision highp float; ${n.glsl} uniform float time, sparks, dpr; uniform vec3 eye; varying float vA;
      void main() { vec2 span = vec2(26., 30.), o = vec2(eye.x, eye.z - 15.), p = o + (fract(position.xy + fract(-o / span)) - .5) * span; p += vec2(sin(time * .31 + position.z * 50.), cos(time * .27 + position.x * 50.)) * .9;
        vec3 q = vec3(p.x, groundAt(p) + .35 + 1.1 * position.z + sin(time * .5 + position.x * 30.) * .25, p.y); vec4 v = viewMatrix * vec4(q, 1.); vA = sparks * pow(max(sin(time * (.7 + position.z) + position.y * 60.), 0.), 3.);
        gl_Position = projectionMatrix * v; gl_PointSize = dpr * 95. / max(-v.z, 1.5); }`;let k=new vn(z,V);k.frustumCulled=!1,k.renderOrder=8,u.add(k),i.sized.push(()=>{V.uniforms.dpr.value=i.gl.getPixelRatio()})}return{flight:w,sparks:D,wind:C=>{h.value=r?0:C},thin(C){for(let[R,U]of y)R.instanceCount=Math.round(U*C)},walked:p}}var Pn={village:{lo:[-49.365142822265625,-.3715786635875702,-374.66094970703125],hi:[49.9481201171875,16.26301383972168,-65.76168823242188],parts:{p:[0,726112,"uint16"],n:[1452224,726112,"int8"],l:[2178336,363056,"uint16"],k:[2904448,726112,"uint8"],o:[3630560,726112,"int16"],i:[5082784,718299,"uint32"]}},plants:{parts:{qp:[0,29952,"int16"],qn:[59904,29952,"int8"],qa:[89856,29952,"uint8"],pp:[119808,112608,"int16"],pn:[345024,112608,"int8"],pa:[457632,112608,"uint8"],lp:[570240,216e3,"int16"],ln:[1002240,216e3,"int8"],la:[1218240,216e3,"uint8"],tp:[1434240,25428,"int16"],tn:[1485096,25428,"int8"],ti:[1510524,29598,"uint16"]}},ground:{nx:200,nz:420,area:[-80,80,-420,40],parts:{y:[0,84621,"int16"],h:[169244,74221,"int16"]}},path:[0,.57,1.082,1.537,1.937,2.285,2.582,2.832,3.035,3.193,3.31,3.387,3.425,3.428,3.397,3.335,3.242,3.123,2.977,2.808,2.618,2.409,2.182,1.941,1.686,1.42,1.146,.864,.578,.289,0,-.288,-.572,-.851,-1.122,-1.383,-1.632,-1.868,-2.087,-2.288,-2.47,-2.628,-2.763,-2.871,-2.951,-3,-3.017,-3.003,-2.958,-2.885,-2.783,-2.655,-2.501,-2.324,-2.123,-1.9,-1.657,-1.394,-1.113,-.814,-.5,-.171,.169,.518,.873,1.231,1.588,1.943,2.291,2.63,2.957,3.269,3.563,3.837,4.086,4.308,4.5,4.66,4.787,4.881,4.942,4.97,4.964,4.926,4.855,4.75,4.613,4.442,4.237,4,3.73,3.43,3.103,2.753,2.384,1.998,1.6,1.192,.778,.362,-.054,-.465,-.869,-1.262,-1.64,-2,-2.339,-2.654,-2.943,-3.203,-3.432,-3.626,-3.784,-3.903,-3.98,-4.014,-4,-3.938,-3.832,-3.685,-3.502,-3.288,-3.047,-2.783,-2.501,-2.206,-1.901,-1.591,-1.281,-.975,-.677,-.393,-.126,.12,.342,.541,.72,.877,1.016,1.136,1.239,1.326,1.398,1.455,1.5,1.532,1.552,1.558,1.549,1.525,1.485,1.427,1.352,1.258,1.144,1.01,.854,.676,.475,.25,0,-.274,-.57,-.88,-1.202,-1.528,-1.856,-2.179,-2.492,-2.791,-3.071,-3.326,-3.551,-3.742,-3.893,-4,-4.058,-4.07,-4.039,-3.968,-3.86,-3.718,-3.546,-3.346,-3.123,-2.879,-2.617,-2.341,-2.054,-1.759,-1.459,-1.157,-.858,-.563,-.276,0,.262,.509,.743,.964,1.171,1.366,1.548,1.719,1.877,2.025,2.161,2.287,2.402,2.508,2.604,2.691,2.769,2.839,2.9,2.954,3,3.039,3.071,3.097,3.117,3.132,3.141,3.144,3.144,3.139,3.13,3.117,3.102,3.083,3.062,3.039,3.014,2.987,2.959,2.931,2.902,2.873,2.845,2.817,2.79,2.764,2.74,2.718,2.699,2.682,2.668,2.658,2.652,2.65,2.652,2.659,2.671,2.689,2.713,2.743,2.78,2.824,2.875,2.933,3],palms:[[-11.47,4.755,-20,8,5.888,1.035,.002,.081],[-16.655,2.345,-42,9.5,.056,.916,-.043,-.036],[6.676,1.603,-46,7.5,2.611,1.112,-.075,-.047],[16.186,.546,-58,10,1.487,1.067,.08,.002],[-23.482,.446,-66,9,2.545,.966,.055,.055],[-26.043,.201,-80,11,4.42,.977,.007,-.028],[10.063,.09,-84,8,2.335,1.091,.023,.071],[-1.75,-.012,-110,7,3.11,1.096,-.031,.088],[23.237,.002,-116,10.5,3.242,.94,.067,-.038],[-20.27,-.017,-120,9,2.786,1.118,.082,-.053],[9.192,.009,-134,8,3.548,1.141,-.067,-0],[-21.067,.125,-145,10,.007,.985,-.045,.08],[14.29,-.017,-163,9,4.83,1.072,.066,.064],[-22.763,-.047,-177,10,3.523,1.066,.06,-.025],[13.794,.044,-190,8.5,5.504,1.071,.035,.057],[-16.766,.167,-207,9.5,3.437,1.041,.012,-.012],[-6.602,.051,-224,8,4.185,.981,.062,-.061],[9.955,.103,-226,7,4.204,1.054,-.018,.039],[-9.475,.093,-238,9.5,4.936,1.02,-.014,.077],[14.258,.109,-246,9,.17,1.034,-.04,-.007],[-15.146,.512,-252,8,5.386,1.06,.051,.019],[19.475,.364,-256,10.5,4.041,.998,-.024,-.054],[-20.515,.263,-240,11,2.239,1.08,.035,.025],[25.532,.015,-230,9,.488,1.117,-.031,-.017],[-28.202,.098,-268,9,5.503,1.141,-.061,-.09],[25.508,1.674,-276,9,.852,.929,-.002,-.048],[-29.036,-.097,-104,10,5.614,1,.036,-.034],[37.787,-.077,-96,9,1.698,.996,.063,.069],[35.946,.082,-140,10,4.142,.94,-.081,.001],[-38,-.075,-150,9.5,3.059,1.065,-.048,-.013],[30.498,-.063,-180,9,4.526,.903,.073,-.078],[-35.206,.138,-190,10,5.092,1.009,-.061,.013],[-9.856,9.378,-386,6.5,2.737,1.041,-.01,.012],[20.102,8.768,-396,7.5,1.759,1.122,-.089,.067],[-22.986,7.668,-404,8,1.332,1.036,-.029,-.007]],trees:[[-6.6,.024,-118.5,1.25,1.055],[9.669,.49,-64,.95,3.869],[-10.613,.825,-56,.85,5.664],[-12.133,.112,-161,.8,5.543],[7.741,.079,-210,.85,.846],[-15.274,.637,-262,1,3.924],[10.144,1.319,-272,1.1,5.605],[-14.632,5.677,-12,1,1.258],[12.372,3.954,-22,1.15,2.605],[-10,6.78,-330,.9,4.479],[20.241,4.193,-318,1.2,4.635],[-35.86,2.589,-300,1.2,2.833],[31.549,.206,-236,1,4.011],[-26.468,.13,-230,1,4.201]],lamps:[[-6.84,2.121,-93.6,1,1],[-4.7,13.251,-99.1,2.2,0],[9.851,2.248,-73.45,1,1],[13.516,2.157,-91.258,1,1],[13.388,2.04,-108.712,1,1],[-10.533,2.073,-125.223,1,1],[11.87,2.115,-126.958,1,1],[-11.508,2.183,-139.998,1,1],[6.595,2.16,-142.85,1,1],[-9.06,2.143,-153.95,1,1],[3.995,2.154,-153.46,1,1],[2.296,2.17,-167.45,1,1],[-14.012,2.122,-167.557,1,1],[2.996,2.161,-184.412,1,1],[-10.107,2.162,-184.95,1,1],[-6.237,2.232,-199.35,1,1],[5.127,2.237,-198.45,1,1],[9.526,2.177,-216.573,1,1],[-8.904,2.276,-217.533,1,1],[12.32,2.178,-234.221,1,1],[4.966,3.95,-101.5,1.5,2],[-.533,3.304,-201,1.5,2]],finials:[[-12,10.651,-92,.5],[-4.7,16.251,-99.1,.42]],stops:[0,-60,-118,-172,-228,-290,-372],rock:[2.15,10.609786058653025,-373.15],well:[7.5030694597191765,.11661888326091527,-124],seat:[-6.6,.07363755186137645,-118.5]};var[Dr,Ld,Ur,Nd]=Pn.ground.area,tl=Pn.stops,Dd=1.66,kc=Pn.path,Ji=i=>{let e=Dt((60-i)/2,0,kc.length-1.001),t=Math.floor(e);return tt(kc[t],kc[t+1],e-t)},Ud=[{name:"fajr",bright:1.5,sun:[6,5],light:[.07,.044,.044],fog:.006,disc:null,mist:1,dusk:.62},{name:"dhuhr",bright:1.8,sun:[132,50],light:[.99,.94,.85],fog:.0016,disc:null,mist:0,dusk:0},{name:"asr",bright:1.42,sun:[98,24],light:[1.4,1.06,.64],fog:.0024,disc:null,mist:0,dusk:0},{name:"maghrib",sun:[3,5.5],light:[.89,.41,.2],fog:.0036,disc:[0,5.4,2.4,[1,.6,.27]],mist:.25,dusk:.8},{name:"isha",sun:[-140,38],light:[.052,.069,.095],fog:.0026,disc:null,mist:.35,dusk:1},{name:"shuruq",sun:[-14,9],light:[1.02,.73,.47],fog:.0042,disc:[-3,5.2,2.6,[1,.8,.52]],mist:1,dusk:.16}];function Fd(i,{word:e,book:t,beads:n,phone:s,name:r}){let{gl:a,small:o,calm:l,u:c,G:u,picture:f,blank:h,paint:p,solid:v,scene:y,river:d,camera:m,add:_,dome:A,lit:S}=i,[E,b]=S,g=c(0),w=null,D=null,C,R=c(h),U=c(h),P=[Ld-Dr,Nd-Ur],F={uniforms:{high:R,map:U,floorA:b.A,floorB:b.B,floorPA:b.powerA,floorPB:b.powerB},glsl:`
      uniform sampler2D high, map, floorA, floorB; uniform float floorPA, floorPB, blend;
      vec2 onMap(vec2 p) { return (p - vec2(${Dr.toFixed(1)}, ${Ur.toFixed(1)})) / vec2(${P[0].toFixed(1)}, ${P[1].toFixed(1)}); }
      vec4 mapAt(vec2 p) { vec2 q = onMap(p); return textureLod(map, vec2(q.x, 1. - q.y), 0.); }
      float groundAt(vec2 p) {
        vec2 q = clamp(p - vec2(${Dr.toFixed(1)}, ${Ur.toFixed(1)}), vec2(0.), vec2(${(P[0]-.01).toFixed(2)}, ${(P[1]-.01).toFixed(2)})), f = fract(q); ivec2 i = ivec2(q);
        return mix(mix(texelFetch(high, i, 0).r, texelFetch(high, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(high, i + ivec2(0, 1), 0).r, texelFetch(high, i + ivec2(1, 1), 0).r, f.x), f.y);
      }
      vec3 lightAt(vec2 p) { vec2 q = clamp(onMap(p), .004, .996); vec3 a = textureLod(floorA, q, 0.).rgb, b = textureLod(floorB, q, 0.).rgb; return mix(a * a * floorPA, b * b * floorPB, blend); }
      float wildness(float z) { return max(smoothstep(-62., -34., z), smoothstep(-240., -268., z)); }`},z=(pe,be)=>{if(!w)return 0;let le=P[0]+1,We=Dt(pe-Dr,0,P[0]-.01),Re=Dt(be-Ur,0,P[1]-.01),Se=Math.floor(We),M=Math.floor(Re),x=We-Se,N=Re-M,Z=(X,he)=>w[he*le+X]/200;return tt(tt(Z(Se,M),Z(Se+1,M),x),tt(Z(Se,M+1),Z(Se+1,M+1),x),N)},H=Object.fromEntries(["clay","clay-n","stone","stone-n","wood","dirt","dirt-n","lawn"].map(pe=>[pe,c(h)])),B=Object.entries(H).map(([pe,be])=>f(`/village/${pe}.webp`,{srgb:!pe.endsWith("-n"),repeat:!0}).then(le=>{be.value=le})),V=`
    vec3 tri(sampler2D t, vec3 p, vec3 w) { return texture(t, p.zy).rgb * w.x + texture(t, p.xz).rgb * w.y + texture(t, p.xy).rgb * w.z; }
    vec3 bump(sampler2D t, vec3 p, vec3 w) { vec2 a = texture(t, p.zy).xy * 2. - 1., b = texture(t, p.xz).xy * 2. - 1., c = texture(t, p.xy).xy * 2. - 1.; return vec3(0., a.y, a.x) * w.x + vec3(b.x, 0., -b.y) * w.y + vec3(c.x, c.y, 0.) * w.z; }`,k=p(`
    uniform sampler2D lightA, lightB, clay, clayN, stone, stoneN, wood; uniform float powerA, powerB, dusk; ${V}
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
    }`,{lightA:E.A,lightB:E.B,powerA:E.powerA,powerB:E.powerB,clay:H.clay,clayN:H["clay-n"],stone:H.stone,stoneN:H["stone-n"],wood:H.wood,dusk:g,lo:c(new O(...Pn.village.lo)),hi:c(new O(...Pn.village.hi))});k.vertexShader=`precision highp float; uniform vec3 lo, hi; attribute vec4 k, o; attribute vec2 l; varying vec3 vP, vN, vO; varying vec2 vL; varying vec4 vK;
    void main() { vP = mix(lo, hi, position); vN = normal; vO = o.xyz * 16.3835; vL = l; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;let W=p(`
    uniform sampler2D dirt, dirtN, lawn, stone; ${F.glsl.replace("uniform float floorPA, floorPB, blend;","uniform float floorPA, floorPB;")} varying vec3 vP, vN;
    void main() {
      vec3 V = vP - eye; float far = length(V); V /= far; vec2 p = vP.xz, q = onMap(p);
      vec2 e = min(q, 1. - q) * vec2(${P[0].toFixed(1)}, ${P[1].toFixed(1)}); float in1 = smoothstep(1., 9., min(e.x, e.y));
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
    }`,{...F.uniforms,dirt:H.dirt,dirtN:H["dirt-n"],lawn:H.lawn,stone:H.stone}),te=async pe=>new Response((await fetch(pe)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),se=[te("/village/village.bin").then(pe=>{let be=new ct,le=(Re,Se)=>{let[M,x]=Pn.village.parts[Re];return new Se(pe,M,x)};be.setAttribute("position",new je(le("p",Uint16Array),4,!0)),be.setAttribute("normal",new je(le("n",Int8Array),4,!0)),be.setAttribute("l",new je(le("l",Uint16Array),2,!0)),be.setAttribute("k",new je(le("k",Uint8Array),4,!0)),be.setAttribute("o",new je(le("o",Int16Array),4,!0)),be.setIndex(new je(le("i",Uint32Array),1));let We=new mt(be,k);We.frustumCulled=!1,d.add(We)}),te("/village/ground.bin").then(pe=>{let{nx:be,nz:le,parts:We}=Pn.ground,Re=new Int16Array(pe,We.y[0],We.y[1]);w=new Int16Array(pe,We.h[0],We.h[1]);let Se=new ei(Float32Array.from(w,Z=>Z/200),P[0]+1,P[1]+1,Ns,tn);Se.minFilter=Se.magFilter=Et,Se.needsUpdate=!0,R.value=Se;let M=new Float32Array((be+1)*(le+1)*3),x=new Uint32Array(be*le*6);for(let Z=0,X=0,he=0;Z<=le;Z++){let de=Z/le,$=60-(500*de+1150*de**7);for(let Q=0;Q<=be;Q++,X++){let _e=Q/be*2-1,Pe=Math.sign(_e)*(62*Math.abs(_e)+760*Math.abs(_e)**4.2);Pe+=Ji($)*Math.exp(-((Pe/60)**2)),M.set([Pe,Pe>Dr&&Pe<Ld&&$>Ur&&$<Nd?z(Pe,$):Re[X]/50,$],X*3),Q<be&&Z<le&&(x.set([X,X+1,X+be+2,X,X+be+2,X+be+1],he),he+=6)}}let N=new ct;N.setAttribute("position",new je(M,3)),N.setIndex(new je(x,1)),N.computeVertexNormals(),C=_(N,W),Oe()}),f("/village/map.webp",{srgb:!1,mips:!1}).then(pe=>{U.value=pe}),te("/village/plants.bin").then(pe=>{D=Id(i,{bin:pe,meta:Pn,land:F})})],fe=p(`uniform sampler2D wood; ${V} varying vec3 vP, vN, vL;
    void main() { vec3 N = normalize(vN), V = normalize(vP - eye); vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; vec3 c = tri(wood, vL * vec3(1.9, 1.9, 1.9), w) * vec3(2.3, 1.95, 1.6);
      vec3 l = around(normalize(N + vec3(0., .4, 0.)), 5.) * .95 + sunCol * max(dot(N, sunDir), 0.) * .9; float f = .03 + .4 * pow(1. - clamp(-dot(V, N), 0., 1.), 5.);
      gl_FragColor = vec4(haze(mix(c * l, around(reflect(V, N), 4.), f * .7), vP), 1.); }`,{wood:H.wood});fe.vertexShader=qn.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL;").replace("vUv = uv;","vUv = uv; vL = position;");let Y=p(`uniform sampler2D clay, clayN; ${V} varying vec3 vP, vN, vL;
    void main() { vec3 N = normalize(vN), V = normalize(vP - eye); vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; vec3 t = tri(clay, vL * 1.9, w) * 2.; float g = texture(wave, vL.xz * 1.3 + vL.y).z, s = texture(wave, vL.xz * 5.1 + .4).z;
      vec3 c = vec3(.68, .61, .50) * mix(vec3(1.), t, .9) * (.80 + .34 * g) * (.94 + .12 * s); vec3 dN = bump(clayN, vL * 1.9, w);
      vec3 l = around(normalize(N + vec3(0., .4, 0.)), 5.) + sunCol * max(dot(normalize(N + dN * .45), sunDir), 0.);
      gl_FragColor = vec4(haze(c * l, vP), 1.); }`,{clay:H.clay,clayN:H["clay-n"]});Y.vertexShader=fe.vertexShader;let xe=(pe,be,le=0)=>{let We=pe.attributes.position;for(let Re=0;Re<We.count;Re++){let Se=We.getX(Re),M=We.getY(Re),x=We.getZ(Re),N=Math.sin(Se*41+le)*Math.cos(x*37+le)+Math.sin(M*53+Se*23)*.6;We.setXYZ(Re,Se+N*be,M+(Math.abs(M)<.6?0:N*be*.5),x+N*be)}return pe.computeVertexNormals(),pe},me=new Pt,Ie=new Pt,Ae=new Pt,Ce=(pe,be,le)=>{let We=p("uniform float dark; varying vec3 vP; varying vec2 vUv; void main() { float d = length(vUv - .5) * 2.; gl_FragColor = vec4(vec3(1. - dark * pow(max(1. - d, 0.), 1.5)), 1.); }",{dark:c(le)},{transparent:!0,depthWrite:!1,blending:Rs,blendSrc:Is,blendDst:Ps,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Re=new mt(new Ct(pe,be).rotateX(-Math.PI/2),We);return Re.renderOrder=1,Re};d.add(me,Ie,Ae);{let pe=[[0,0],[.19,0],[.195,.022],[.17,.04],[.09,.058],[.05,.085],[.036,.13],[.052,.17],[.036,.21],[.03,.4],[.044,.47],[.052,.5],[.044,.53],[.029,.6],[.028,.82],[.045,.87],[.06,.9],[0,.9]].map(([Re,Se])=>new ve(Re,Se));_(new nn(pe,36),fe,me);let be=_(new xn(.47,.022,.36),fe,me),le=_(new xn(.47,.034,.016),fe,me);be.rotation.x=le.rotation.x=.56,be.position.set(0,.945,0),le.position.set(0,.945+.018-Math.sin(.56)*.178,Math.cos(.56)*.182);let We=Ce(.9,.9,.75);We.position.y=.006,me.add(We),_(xe(new xn(.56,.055,.5,26,3,24),.0011),Y,Ie),_(xe(new vr(.05,5).scale(.95,1,.8),.003,3),Y,Ae),d.add(t.group,n.group,s.group)}let Qe={};function Oe(){let be=Ji(-119.35)-.55;me.position.set(be,z(be,-119.35),-119.35);let le=-173,We=Ji(le)-2.9;Ie.position.set(We,z(We,le)+.985,le),Ie.rotation.y=.06;let[Re,Se,M]=Pn.rock;Ae.position.set(Re-.005,Se+.03,M-.055),Object.assign(Qe,{book:me.position,beads:Ie.position,phone:new O(Re,Se,M)}),oe()}let He=[],Je=3,ae,J;function oe(){let pe=i.tall,be=(X,he,de)=>{let $=Ji(X)+he;return[$,z($,X)+de,X]};(pe?[be(-237.4,-1.42,.18),be(-238.2,1.36,.18),be(-247,.05,.18)]:[be(-238.6,-3.8,.98),be(-235.6,-3.8,.98),be(-245.2,-3.7,.98)]).forEach((X,he)=>He.push({at:new O(...X),size:pe?1.5:1.25,want:he<2?1.2:.1,lit:he<2?1.2:.1,seed:he*2.7})),Pn.lamps.forEach(([X,he,de,$,Q],_e)=>He.push({at:new O(X,he,de),size:Q===2?1.7:Q===0?.01:1,want:.8+$*.2,lit:.9,seed:_e*1.7,far:Q===0?2.6:1}));let We=He.length;ae=new Wt(new Float32Array(We*4),4),J=new Wt(new Float32Array(We*3),3);let Re=(X,he,de=0)=>{let $=new Gn;$.index=X.index;for(let[_e,Pe]of Object.entries(X.attributes))$.setAttribute(_e,Pe);$.setAttribute("place",ae),$.setAttribute("live",J),$.instanceCount=We;let Q=new mt($,he);Q.frustumCulled=!1,Q.renderOrder=de,d.add(Q)},Se="float live2(vec3 l, float t) { return l.x * (.90 + .07 * sin(t * 7.3 + l.y * 9.) + .05 * sin(t * 13.1 + l.y * 5.)); }",M="precision highp float; attribute vec4 place; attribute vec3 live; varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vP = position * place.w + place.xyz; vN = normal; vL = position; vUv = uv; vLive = live; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",x=p("varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vec3 N = normalize(vN), V = normalize(vP - eye); if (dot(N, V) > 0.) N = -N; vec3 l = around(normalize(N + vec3(0., .3, 0.)), 4.) + sunCol * max(dot(N, sunDir), 0.); gl_FragColor = vec4(haze(vec3(.20, .135, .075) * l + around(reflect(V, N), 2.5) * vec3(.9, .66, .4) * .25 + vec3(1., .45, .12) * vLive.x * .035 * smoothstep(.2, -.1, vL.y), vP), 1.); }",{},{side:yt});x.vertexShader=M,Re(new nn([[0,-.175],[.085,-.175],[.09,-.16],[.078,-.145],[.078,-.13],[.074,-.13],[.074,.075],[.095,.08],[.098,.09],[.07,.125],[.045,.15],[.022,.165],[.018,.185],[.026,.2],[.014,.215],[0,.218]].map(([X,he])=>new ve(X,he)),6),(()=>{let X=x.clone();return Object.assign(X.uniforms,u),X.fragmentShader=x.fragmentShader.replace("void main() {","void main() { if (vL.y > -.128 && vL.y < .073) { float k = fract(vUv.x * 6.); if (k > .085 && k < .915 && abs(vL.y + .028) > .004) discard; }"),X})());let N=p(`${Se} varying vec3 vP, vN, vL, vLive; varying vec2 vUv; void main() { vec3 N = normalize(vN), V = normalize(vP - eye); if (dot(N, V) > 0.) N = -N; float on = live2(vLive, time), c = clamp(-dot(N, V), 0., 1.);
      float a = exp(-dot(vL.xy - vec2(0., -.05), vL.xy - vec2(0., -.05)) * 160.); vec3 col = mix(vec3(.75, .24, .05), vec3(2.0, 1.12, .42), a * c) * on * (.30 + .9 * c) + around(reflect(V, N), .8) * (.06 + .5 * pow(1. - c, 3.)); gl_FragColor = vec4(haze(col + around(V, 2.) * .22 * (1. - min(on, 1.)), vP), 1.); }`,{},{side:yt});N.vertexShader=M,Re(new nn([[.069,-.13],[.069,.075]].map(([X,he])=>new ve(X,he)),6),N);let Z=p(`${Se} varying vec2 vUv; varying vec3 vLive; varying float vFar; void main() { float d = length(vUv - .5) * 2., a = pow(max(1. - d, 0.), 3.4) * .42 + pow(max(1. - d * 4., 0.), 2.) * .55; gl_FragColor = vec4(vec3(1., .49, .15) * a * live2(vLive, time) * exp(-vFar * fogDense * .5), 1.); }`,{},{transparent:!0,depthWrite:!1,blending:Kt});Z.vertexShader="precision highp float; attribute vec4 place; attribute vec3 live; varying vec2 vUv; varying vec3 vLive; varying float vFar; void main() { vec4 c = viewMatrix * vec4(place.xyz + vec3(0., -.03 * place.w, 0.), 1.); vFar = -c.z; c.xy += position.xy * max(1.7 * place.w, vFar * .022 * live.z); c.z += .1; vUv = uv; vLive = live; gl_Position = projectionMatrix * c; }",Re(new Ct(1,1),Z,6)}let ye=c(1);{let pe=[];for(let be=0;be<(o?5:8);be++)pe.push([be*53%60-30,5.5,-72-be*24,200,13,0]);for(let be=0;be<(o?7:11);be++)pe.push([be*71%90-45,6+be*.7,-440-be*be*6-be*26,420+be*60,24+be*2,1]);pe.forEach(([be,le,We,Re,Se,M],x)=>{let N=_(new Ct(Re,Se),p(`
        uniform float mist, seed; varying vec3 vP; varying vec2 vUv;
        void main() {
          vec3 v = vP - eye; float far = length(v); vec2 p = vP.xy * vec2(.0062, .019) + vec2(time * .005 + seed, seed * 1.7 - time * .0012);
          float n = texture(wave, p).z * .6 + texture(wave, p * 2.3 + .4).z * .4;
          float a = smoothstep(.34, .74, n) * smoothstep(0., .25, vUv.y) * pow(1. - vUv.y, 1.7) * smoothstep(0., .2, vUv.x) * smoothstep(1., .8, vUv.x) * mist * smoothstep(14., 50., far) * .62;
          if (a < .003) discard; gl_FragColor = vec4(mistColor(v / far) * 1.05, a);
        }`,{mist:ye,seed:c(x*.37%1)},{transparent:!0,depthWrite:!1}));N.position.set(be,le,We),N.renderOrder=4})}let q=new ve,ue=new O,ce=new O,Me=new O,Te={was:null,gone:0,speed:0,foot:0},Ge={};function I(pe,be,le,We){pe=Dt(pe,0,tl.length-1);let Re=Math.min(tl.length-2,Math.floor(pe)),Se=i.tall,M=tt(tl[Re],tl[Re+1],pe-Re);q.x=tt(q.x,We.x,1-Math.exp(-le*2.4)),q.y=tt(q.y,We.y,1-Math.exp(-le*2.4));let x=(ne,Le=.34)=>lt(Le,.045,Math.abs(pe-ne)),N=Ji(M),Z=Te.was===null?0:Math.abs(M-Te.was);Te.was=M,Te.speed=tt(Te.speed,Z/Math.max(le,1/120),1-Math.exp(-le*7));let X=.74+Dt(Te.speed/14,0,1)*1.5;Te.gone+=Z/X;let he=l?0:lt(.12,1.1,Te.speed),de=Math.floor(Te.gone);de!==Te.foot&&(Te.foot=de,he>.3&&Ge.heard?.(de%2,at(M)));let $=-(Math.abs(Math.sin(Te.gone*Math.PI))**.8)*.046*he+.02*he,Q=Math.sin(Te.gone*Math.PI)*.026*he,_e=l?0:1;ue.set(N+Q+q.x*.1,z(N,M)+Dd+$+q.y*.05+Math.sin(be*.9)*.006*_e,M);let Pe=0,L=Math.atan2(Ji(M+4)-Ji(M-9),13)*.75,K=Se?.08:.1,re=(ne,Le,ke,Ne,it)=>{ne<=0||!w||(ue.lerp(Le,ne),Pe=tt(Pe,ke,ne),L=tt(L,Ne,ne),K=tt(K,it,ne))},ge=1+q.y*.02;if(re(x(0,.3),ce.set(q.x*.12,z(0,0)+Dd+.05+q.y*.05+Math.sin(be*.9)*.006*_e,0),0,0,Se?.1:.13),Qe.book){let ne=Qe.book,Le=Qe.beads,ke=Qe.phone;re(x(2),ce.set(ne.x+(Se?0:.24)+q.x*.05,ne.y+(Se?1.52:1.36)*ge,ne.z+(Se?1.22:.92)),Se?-.28:-.25,q.x*-.03,Se?-.05:0),re(x(3),ce.set(Le.x+(Se?0:.31)+q.x*.04,Le.y+(Se?.56:.44)*ge,Le.z+(Se?1.22:.88)),Se?-.34:-.33,q.x*-.03,Se?-.05:0),re(x(6,.3),ce.set(ke.x+(Se?0:.2)+q.x*.03,ke.y+(Se?.3:.21)*ge,ke.z+(Se?.92:.66)),0,Se?0:.02-q.x*.02,Se?.02:-.01)}re(x(5,.4)*.999,ce.copy(ue),0,0,Se?.24:.26),m.position.copy(ue),m.rotation.set(Pe-q.y*.012,L-q.x*.03,Q*.1,"YXZ"),i.horizon(K),m.updateMatrixWorld();let we=i.setHour(pe-1,{ahead:pe>.3,from:.12,to:.8,rise:lt(5.35,5.97,pe)});g.value=we.of("dusk"),ye.value=we.of("mist")*tt(1,.55,lt(.3,1,pe)*(1-lt(4.5,5.2,pe))),i.last.uniforms.dark.value=(1-lt(0,.95,pe))*.55,D&&(D.flight.value=Math.max(lt(.35,.05,Math.abs(pe-6)),lt(.6,.2,Math.abs(pe-4))*.8,lt(.9,.3,Math.abs(pe-1.5))*.8),D.sparks.value=lt(4.35,4.8,pe)*(1-lt(5.2,5.6,pe)));let Ee=e.group;e.stone.uniforms.show.value=1-lt(.1,.26,pe),Ee.visible=e.stone.uniforms.show.value>.01,Ee.visible&&(Ee.position.set(0,z(0,-20)+(Se?5:4.7),-20),Ee.scale.setScalar(Se?3.3:4.1),Ee.rotation.y=Math.sin(be*.32)*.08+q.x*.1);let Ve=(ne,Le=.75)=>Math.abs(pe-ne)<Le;if(t.group.visible=me.visible=Ve(2),me.visible){let ne=me.position;t.group.position.set(ne.x,ne.y+.988,ne.z-.004),t.group.rotation.set(.56,0,0),t.group.scale.setScalar(.128),t.update(le)}if(n.group.visible=Ie.visible=Ve(3),Ie.visible&&(n.group.position.copy(Ie.position),n.group.position.y+=.0285,n.group.rotation.y=.14,n.update(le)),s.group.visible=Ae.visible=pe>5.3,Ae.visible&&Qe.phone){let ne=Qe.phone;s.group.position.set(ne.x,ne.y+.118,ne.z+.01),s.group.scale.setScalar(.071),s.group.rotation.set(-.17,Se?0:.16,0),s.update(le)}return He.forEach((ne,Le)=>{ne.lit=tt(ne.lit,ne.want,1-Math.exp(-le*1.6)),ae.setXYZW(Le,ne.at.x,ne.at.y,ne.at.z,ne.size),J.setXYZ(Le,ne.lit*Math.max(g.value,0),ne.seed,ne.far??1)}),He.length&&(ae.needsUpdate=J.needsUpdate=!0),r.update(lt(.42,.2,Math.abs(pe-5)),le),A.position.set(m.position.x,m.position.y-1.7,m.position.z),Math.min(.03,Te.speed*.002)}let at=pe=>Math.max(lt(-62,-34,pe),lt(-240,-268,pe));return Object.assign(Ge,{place:I,first:[...se,...B],draw(){d.updateMatrixWorld(),a.setRenderTarget(i.target),a.clear(),a.render(y,m)},lampAt:pe=>He[pe]?i.toScreen(He[pe].at.clone().add(Me.set(0,.31*He[pe].size,0))):{x:-999,y:-999},light(pe,be=1.2){He[pe].want=be},everyLamp(){He.forEach(pe=>{pe.want=Math.max(pe.want,1.35)})},thin:pe=>D?.thin(pe)})}function Od(i,{land:e,small:t,calm:n,logo:s,names:r,pages:a,screens:o,scales:l,onload:c}){let u=e==="village",f=t?"-m":"",h=xd(i,{small:t,calm:n,scales:l,linear:u,hours:u?Ud:Rd,lights:u?[E=>`/village/wall-${E}${f}.webp`,E=>`/village/ground-${E}${f}.webp`]:[E=>`/river/light-${E}.webp`]});if(!h)return null;u&&(h.lit[0].of="wall-",h.lit[1].of="ground-");let p={word:_d(h,s),book:yd(h,a),beads:bd(h),phone:Md(h,o),name:wd(h,r)};Sd(h);let v=(u?Fd:Pd)(h,p),y=new ve,d=!1,m=0,_=[h.askHour(0),h.picture("/river/wave.webp",{srgb:!1,repeat:!0}).then(E=>{h.G.wave.value=E}),...v.first],A=0;_.forEach(E=>E.then(()=>c?.(++A/_.length)));let S={frame(E,b,g){if(!h.target||d)return;h.G.time.value=b;let w=v.place(E,b,g,y);h.G.eye.value.copy(h.camera.position),v.draw(),h.finish(E,g,w)},resize:h.resize,write:E=>v.write?.(E),turn:p.book.turn,get opened(){return p.book.opened},aim:(E,b)=>y.set(E/h.W*2-1,1-b/h.H*2),touch:(E,b,g)=>v.touch?.(E,b,g)??!1,call:E=>v.call?.(E),step(E){v.heard=E},count:p.beads.count,lampAt:v.lampAt,light:v.light,everyLamp:v.everyLamp,choose:p.name.choose,nameAt:p.name.fit,letters:p.name.letters,lighten(){let E=h.lighten();return E&&v.thin?.(.8**++m),E},ask:h.askHour,stop(){d=!0},go(){d=!1},ready:Promise.all(_),rest:()=>Promise.all([p.book.load(),p.phone.load()])};return i.addEventListener("webglcontextlost",E=>{E.preventDefault(),S.onlost?.()}),h.resize(),S}var ks={zones:["Asia/Riyadh","Asia/Jerusalem","Asia/Gaza","Asia/Amman","Asia/Damascus","Asia/Kuwait","Asia/Bahrain","Africa/Casablanca","Asia/Baghdad","Africa/Mogadishu","Africa/Bamako","Pacific/Honolulu","Atlantic/Reykjavik","America/Anchorage","Asia/Shanghai","Africa/Kinshasa","Europe/Istanbul","Africa/Lagos","Asia/Ho_Chi_Minh","Asia/Karachi","Asia/Kolkata","America/Sao_Paulo","America/Mexico_City","Europe/Moscow","Asia/Dhaka","Asia/Seoul","Asia/Tokyo","Africa/Cairo","Africa/Johannesburg","Europe/London","America/New_York","Asia/Jakarta","Asia/Bangkok","Asia/Taipei","America/Lima","America/Bogota","Asia/Tehran","Africa/Abidjan","Australia/Sydney","Asia/Singapore","Australia/Melbourne","Africa/Dar_es_Salaam","America/Santiago","Asia/Yangon","Asia/Kabul","Africa/Nairobi","Africa/Addis_Ababa","America/Los_Angeles","Asia/Dubai","Europe/Berlin","Europe/Madrid","America/Caracas","Europe/Kiev","America/Argentina/Buenos_Aires","America/Toronto","America/Guayaquil","Australia/Brisbane","Africa/Luanda","America/Chicago","Africa/Dakar","Africa/Accra","Africa/Ouagadougou","America/Fortaleza","Australia/Perth","Africa/Algiers","Asia/Baku","Europe/Rome","Africa/Lubumbashi","America/Manaus","Africa/Lusaka","America/Havana","Europe/Paris","America/Argentina/Cordoba","America/La_Paz","Asia/Tashkent","Asia/Almaty","Africa/Khartoum","Asia/Aden","Europe/Bucharest","Asia/Manila","Europe/Minsk","Europe/Budapest","Europe/Warsaw","Africa/Kampala","America/Phoenix","Asia/Novosibirsk","Pacific/Auckland","Africa/Harare","Africa/Monrovia","Europe/Stockholm","America/Ojinaga","Asia/Yekaterinburg","America/Asuncion","Australia/Adelaide","Asia/Kuala_Lumpur","Africa/Ndjamena","Indian/Antananarivo","Africa/Douala","Asia/Tbilisi","Africa/Niamey","America/Edmonton","Africa/Tripoli","Europe/Belgrade","Africa/Maputo","America/Port-au-Prince","Africa/Nouakchott","Asia/Omsk","Europe/Copenhagen","Africa/Kigali","Africa/Blantyre","Asia/Krasnoyarsk","Europe/Oslo","Africa/Brazzaville","Asia/Ashgabat","Europe/Dublin","Europe/Volgograd","America/Guatemala","America/Managua","Asia/Bishkek","Asia/Makassar","Africa/Libreville","Europe/Saratov","Asia/Ulaanbaatar","Asia/Vientiane","Africa/Freetown","Asia/Muscat","America/Winnipeg","Europe/Riga","Europe/Sarajevo","Africa/Tunis","Asia/Pontianak","Europe/Athens","America/Vancouver","Asia/Colombo","Europe/Chisinau","Africa/Djibouti","Asia/Kathmandu","Asia/Samarkand","Africa/Asmara","Europe/Lisbon","Asia/Aqtobe","America/Halifax","Africa/Juba","Africa/Bissau","Europe/Tirane","America/Puerto_Rico","Africa/Windhoek","Africa/Maseru","Asia/Qyzylorda","Africa/Bangui","Asia/Qatar","Africa/Banjul","America/Costa_Rica","Asia/Pyongyang","Pacific/Port_Moresby","Asia/Dushanbe","Europe/Ljubljana","America/Regina","Europe/Helsinki","Australia/Hobart","America/Guyana","America/Nassau","America/Paramaribo","America/Santo_Domingo","Africa/El_Aaiun","Indian/Mauritius","Asia/Phnom_Penh","Atlantic/Cape_Verde","Africa/Lome","America/Montevideo","America/Barbados","Pacific/Noumea","Europe/Prague","Africa/Gaborone","America/Panama","Pacific/Fiji","Indian/Comoro","America/Port_of_Spain","America/Belize","Asia/Brunei","America/Cayenne","Pacific/Guadalcanal","America/Guadeloupe","Africa/Sao_Tome","Asia/Choibalsan","Pacific/Apia","Europe/Zagreb","Asia/Nicosia","Europe/Malta","America/Cayman","Pacific/Tahiti","Asia/Beirut","Indian/Mahe","Africa/Conakry","Pacific/Efate","Pacific/Kwajalein","Pacific/Guam","America/Godthab","Pacific/Palau","Pacific/Rarotonga","Atlantic/Faroe","Indian/Maldives","Atlantic/St_Helena"],methods:["makkah","egypt","jordan","kuwait","gulf","morocco","league","america","turkiye","karachi","russia","moonsighting","indonesia","tehran","singapore","dubai","algeria","france","tunisia","portugal","qatar"],cities:[["\u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629",21.43,39.83,0,0],["\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u0648\u0631\u0629",24.47,39.61,0,0],["\u0627\u0644\u0642\u062F\u0633",31.77,35.22,1,1],["\u062C\u062F\u0629",21.49,39.19,0,0],["\u063A\u0632\u0629",31.5,34.47,2,1],["\u0639\u0645\u0651\u0627\u0646",31.96,35.95,3,2],["\u062F\u0645\u0634\u0642",33.51,36.29,4,1],["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0643\u0648\u064A\u062A",29.37,47.97,5,3],["\u0627\u0644\u0645\u0646\u0627\u0645\u0629",26.23,50.59,6,4],["\u0627\u0644\u0631\u0628\u0627\u0637",34.01,-6.83,7,5],["\u0627\u0644\u0645\u0648\u0635\u0644",36.34,43.12,8,6],["\u0647\u0631\u062C\u064A\u0633\u0629",9.56,44.06,9,6],["\u062A\u0645\u0628\u0643\u062A\u0648",16.77,-3.01,10,6],["\u0647\u0648\u0646\u0648\u0644\u0648\u0644\u0648",21.31,-157.86,11,7],["\u0631\u064A\u0643\u064A\u0627\u0641\u064A\u0643",64.14,-21.9,12,6],["\u0623\u0646\u0643\u0648\u0631\u064A\u062C",61.22,-149.9,13,7],["\u0634\u0627\u0646\u063A\u0647\u0627\u064A",31.22,121.46,14,6],["\u062A\u0634\u0648\u0646\u063A\u062A\u0634\u064A\u0646\u063A",29.56,106.56,14,6],["\u0628\u0643\u064A\u0646",39.91,116.4,14,6],["\u063A\u0648\u0627\u0646\u0632\u0648",23.12,113.25,14,6],["\u0643\u064A\u0646\u0634\u0627\u0633\u0627",-4.33,15.31,15,6],["\u0627\u0633\u0637\u0646\u0628\u0648\u0644",41.01,28.95,16,8],["\u0644\u0627\u063A\u0648\u0633",6.45,3.39,17,6],["\u0645\u062F\u064A\u0646\u0629 \u0647\u0648 \u062A\u0634\u064A \u0645\u064A\u0646\u0647",10.82,106.63,18,6],["\u0648\u0648\u0647\u0627\u0646",30.58,114.27,14,6],["\u0644\u0627\u0647\u0648\u0631",31.56,74.35,19,9],["\u0634\u064A\u0622\u0646",34.26,108.93,14,6],["\u0645\u0648\u0645\u0628\u0627\u064A",19.07,72.88,20,9],["\u0633\u0627\u0648 \u0628\u0627\u0648\u0644\u0648",-23.55,-46.64,21,6],["\u0645\u062F\u064A\u0646\u0629 \u0645\u0643\u0633\u064A\u0643\u0648",19.43,-99.13,22,6],["\u0643\u0631\u0627\u062A\u0634\u064A",24.86,67.01,19,9],["\u062F\u0644\u0647\u064A",28.65,77.23,20,9],["\u0645\u0648\u0633\u0643\u0648",55.75,37.62,23,10],["\u062F\u0643\u0627",23.71,90.41,24,9],["\u0633\u064A\u0648\u0644",37.57,126.98,25,6],["\u0647\u0627\u0631\u0628\u0646",45.75,126.65,14,6],["\u0637\u0648\u0643\u064A\u0648",35.69,139.69,26,6],["\u0627\u0644\u0642\u0627\u0647\u0631\u0629",30.06,31.25,27,1],["\u062E\u0641\u064A",31.86,117.28,14,6],["\u062C\u0648\u0647\u0627\u0646\u0633\u0628\u0631\u063A",-26.2,28.04,28,6],["\u0634\u0646\u064A\u0627\u0646\u063A",41.79,123.43,14,6],["\u0644\u0646\u062F\u0646",51.51,-.13,29,11],["\u0646\u064A\u0648\u064A\u0648\u0631\u0643",40.71,-74.01,30,7],["\u062C\u0627\u0643\u0627\u0631\u062A\u0627",-6.21,106.85,31,12],["\u0628\u0646\u063A\u0627\u0644\u0648\u0631",12.97,77.59,20,9],["\u0647\u0627\u0646\u0648\u064A",21.02,105.84,32,6],["\u062A\u0627\u064A\u0628\u064A\u0647",25.05,121.53,33,6],["\u0644\u064A\u0645\u0627",-12.04,-77.03,34,6],["\u0628\u0648\u063A\u0648\u062A\u0627",4.61,-74.08,35,6],["\u0628\u063A\u062F\u0627\u062F",33.34,44.4,8,6],["\u0637\u0647\u0631\u0627\u0646",35.69,51.42,36,13],["\u062D\u064A\u062F\u0631 \u0622\u0628\u0627\u062F",17.38,78.46,20,9],["\u0631\u064A\u0648 \u062F\u064A \u062C\u0627\u0646\u064A\u0631\u0648",-22.91,-43.18,21,6],["\u0623\u062D\u0645\u062F \u0622\u0628\u0627\u062F",23.03,72.59,20,9],["\u0623\u0628\u064A\u062F\u062C\u0627\u0646",5.35,-4,37,6],["\u0633\u064A\u062F\u0646\u064A",-33.87,151.21,38,6],["\u0633\u0646\u063A\u0627\u0641\u0648\u0631\u0629",1.29,103.85,39,14],["\u0645\u0644\u0628\u0648\u0631\u0646",-37.81,144.96,40,6],["\u062F\u0627\u0631 \u0627\u0644\u0633\u0644\u0627\u0645",-6.82,39.27,41,6],["\u0633\u0627\u0646\u062A \u0628\u0637\u0631\u0633\u0628\u0631\u063A",59.94,30.31,23,10],["\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629",31.2,29.92,27,1],["\u0628\u0627\u0646\u0643\u0648\u0643",13.75,100.5,32,6],["\u0643\u0627\u0646\u0648",12,8.52,17,6],["\u0633\u0627\u0646\u062A\u064A\u0627\u063A\u0648",-33.46,-70.65,42,6],["\u0643\u064A\u0628 \u062A\u0627\u0648\u0646",-33.93,18.42,28,6],["\u0628\u064A\u0634\u0627\u0648\u0631",34.01,71.58,19,9],["\u064A\u0627\u0646\u063A\u0648\u0646",16.81,96.16,43,6],["\u0643\u0627\u0628\u0644",34.53,69.17,44,9],["\u0646\u064A\u0631\u0648\u0628\u064A",-1.28,36.82,45,6],["\u0628\u0627\u0645\u0627\u0643\u0648",12.61,-7.98,10,6],["\u0627\u0644\u0631\u064A\u0627\u0636",24.69,46.72,0,0],["\u0634\u064A\u062A\u0627\u063A\u0648\u0646\u063A",22.34,91.83,24,9],["\u0623\u062F\u064A\u0633 \u0623\u0628\u0627\u0628\u0627",9.03,38.75,46,6],["\u0644\u0648\u0633 \u0623\u0646\u062C\u0644\u0648\u0633",34.05,-118.24,47,7],["\u0641\u064A\u0635\u0644 \u0622\u0628\u0627\u062F",31.42,73.09,19,9],["\u062F\u0628\u064A",25.08,55.31,48,15],["\u0625\u0628\u0627\u062F\u0627\u0646",7.38,3.91,17,6],["\u0623\u0646\u0642\u0631\u0629",39.92,32.85,16,8],["\u0628\u0631\u0644\u064A\u0646",52.52,13.41,49,6],["\u0631\u0627\u0648\u0644\u0628\u0646\u062F\u064A",33.6,73.05,19,9],["\u062F\u064A\u0631\u0628\u0627\u0646",-29.86,31.03,28,6],["\u0628\u0648\u0633\u0627\u0646",35.1,129.03,25,6],["\u0645\u062F\u0631\u064A\u062F",40.42,-3.7,50,6],["\u0628\u0648\u0631\u0635\u0629",40.2,29.06,16,8],["\u0633\u0648\u0631\u0627\u0628\u0627\u064A\u0627",-7.25,112.75,31,12],["\u0643\u0627\u0631\u0627\u0643\u0627\u0633",10.49,-66.88,51,6],["\u0643\u064A\u064A\u0641",50.45,30.52,52,6],["\u0625\u0632\u0645\u064A\u0631",38.41,27.14,16,8],["\u0628\u0648\u064A\u0646\u0633 \u0622\u064A\u0631\u0633",-34.61,-58.38,53,6],["\u062A\u0648\u0631\u0648\u0646\u062A\u0648",43.65,-79.38,54,7],["\u0643\u064A\u062A\u0648",-.23,-78.53,55,6],["\u0628\u0631\u064A\u0632\u0628\u0646",-27.47,153.03,56,6],["\u0644\u0648\u0627\u0646\u062F\u0627",-8.84,13.23,57,6],["\u0623\u0648\u0633\u0627\u0643\u0627",34.69,135.5,26,6],["\u0628\u064A\u0644\u0648 \u0647\u0648\u0631\u064A\u0632\u0648\u0646\u062A\u064A",-19.92,-43.94,21,6],["\u0623\u0628\u0648\u062C\u0627",9.06,7.5,17,6],["\u0634\u064A\u0643\u0627\u063A\u0648",41.85,-87.65,58,7],["\u062F\u0627\u0643\u0627\u0631",14.69,-17.44,59,6],["\u0645\u0642\u062F\u064A\u0634\u0648",2.04,45.34,9,6],["\u0643\u0648\u0645\u0627\u0633\u064A",6.69,-1.62,60,6],["\u0628\u0627\u0646\u062F\u0648\u0646\u062C",-6.92,107.61,31,12],["\u0645\u064A\u062F\u0627\u0646",3.58,98.67,31,12],["\u0644\u0643\u0647\u0646\u0624",26.84,80.92,20,9],["\u0648\u0627\u063A\u0627\u062F\u0648\u063A\u0648",12.37,-1.53,61,6],["\u0646\u0627\u063A\u0628\u0648\u0631",21.15,79.08,20,9],["\u0641\u0648\u0631\u062A\u0627\u0644\u064A\u0632\u0627",-3.72,-38.54,62,6],["\u0643\u0627\u0644\u064A",3.43,-76.52,35,6],["\u0628\u064A\u0631\u062B",-31.95,115.86,63,6],["\u0627\u0644\u062C\u0632\u0627\u0626\u0631",36.73,3.09,64,16],["\u0628\u0627\u0643\u0648",40.38,49.89,65,6],["\u0631\u0648\u0645\u0627",41.89,12.51,66,6],["\u0647\u064A\u0648\u0633\u062A\u0646",29.76,-95.36,58,7],["\u0645\u0634\u0647\u062F",36.3,59.61,36,13],["\u0639\u0646\u062A\u0627\u0628",37.06,37.38,16,8],["\u0644\u0648\u0628\u0648\u0645\u0628\u0627\u0634\u064A",-11.66,27.48,67,6],["\u0645\u0627\u0646\u0627\u0648\u0633",-3.1,-60.02,68,6],["\u0644\u0648\u0633\u0627\u0643\u0627",-15.41,28.29,69,6],["\u0628\u0631\u0627\u0632\u064A\u0644\u064A\u0627",-15.78,-47.93,21,6],["\u0647\u0627\u0641\u0627\u0646\u0627",23.13,-82.38,70,6],["\u0628\u0627\u0631\u064A\u0633",48.85,2.35,71,17],["\u0628\u0648\u0631\u062A \u0647\u0627\u0631\u0643\u0648\u0631\u062A",4.78,7.01,17,6],["\u0643\u0648\u0631\u062F\u0648\u0628\u0627",-31.41,-64.19,72,6],["\u062D\u0644\u0628",36.2,37.16,4,1],["\u0644\u0627\u0628\u0627\u0632",-16.5,-68.15,73,6],["\u0625\u0646\u062F\u0648\u0631",22.72,75.83,20,9],["\u0637\u0634\u0642\u0646\u062F",41.26,69.22,74,6],["\u0623\u0644\u0645\u0627\u062A\u064A",43.25,76.91,75,6],["\u0627\u0644\u062E\u0631\u0637\u0648\u0645",15.55,32.53,76,1],["\u0643\u0648\u0631\u064A\u062A\u064A\u0628\u0627",-25.43,-49.27,21,6],["\u0635\u0646\u0639\u0627\u0621",15.35,44.21,77,0],["\u0628\u0648\u062E\u0627\u0631\u0633\u062A",44.43,26.11,78,6],["\u0643\u0627\u062F\u0648\u0646\u0627",10.53,7.44,17,6],["\u062F\u0627\u0641\u0627\u0648",7.07,125.61,79,6],["\u062F\u064A\u0627\u0631 \u0628\u0643\u0631",37.91,40.22,16,8],["\u0633\u0627\u0646\u062A\u0627 \u0643\u0631\u0648\u0632 \u062F\u064A \u0644\u0627 \u0633\u064A\u0631\u0627",-17.79,-63.18,73,6],["\u0623\u0636\u0646\u0629",36.99,35.33,16,8],["\u0623\u0628\u0648\u0638\u0628\u064A",24.45,54.4,48,15],["\u0628\u0627\u0644\u064A\u0645\u0628\u0627\u0646\u062C",-2.92,104.75,31,12],["\u0645\u0648\u0646\u062A\u0631\u064A\u0627\u0644",45.51,-73.59,54,7],["\u0645\u0627\u0631\u0627\u0643\u0627\u064A\u0628\u0648",10.64,-71.61,51,6],["\u0645\u064A\u0646\u0633\u0643",53.9,27.57,80,6],["\u0628\u0648\u062F\u0627\u0628\u0633\u062A",47.5,19.04,81,6],["\u0648\u0627\u0631\u0633\u0648",52.23,21.01,82,6],["\u0633\u064A\u0645\u0627\u0631\u0627\u0646\u062C",-6.99,110.42,31,12],["\u0628\u0631\u0634\u0644\u0648\u0646\u0629",41.39,2.16,50,6],["\u0628\u0627\u062A\u0646\u0627",25.59,85.14,20,9],["\u0643\u0645\u0628\u0627\u0644\u0627",.32,32.58,83,6],["\u0641\u064A\u0646\u064A\u0643\u0633",33.45,-112.07,84,7],["\u0646\u0648\u0641\u0648\u0633\u064A\u0628\u064A\u0631\u0633\u0643",55.02,82.93,85,10],["\u0645\u0627\u0646\u064A\u0644\u0627",14.6,120.98,79,6],["\u0643\u0648\u064A\u062A\u0647",30.18,67,19,9],["\u0623\u0648\u0643\u0644\u0627\u0646\u062F",-36.85,174.76,86,6],["\u0623\u0635\u0641\u0647\u0627\u0646",32.65,51.67,36,13],["\u0647\u0631\u0627\u0631\u064A",-17.83,31.05,87,6],["\u0645\u0648\u0646\u0631\u0648\u0641\u064A\u0627",6.3,-10.8,88,6],["\u0633\u0627\u0646 \u0623\u0646\u0637\u0648\u0646\u064A\u0648",29.42,-98.49,58,7],["\u0633\u062A\u0648\u0643\u0647\u0648\u0644\u0645",59.33,18.07,89,6],["\u0633\u064A\u0648\u062F\u0627\u062F \u062E\u0648\u0627\u0631\u064A\u0632",31.72,-106.46,90,6],["\u0645\u064A\u0648\u0646\u062E",48.14,11.58,49,6],["\u062E\u0648\u0644\u0646\u0627",22.81,89.56,24,9],["\u064A\u0643\u0627\u062A\u0631\u064A\u0646\u0628\u0631\u062C",56.86,60.62,91,10],["\u0623\u0633\u0648\u0646\u0633\u064A\u0648\u0646",-25.29,-57.65,92,6],["\u0623\u062F\u064A\u0644\u064A\u062F",-34.93,138.6,93,6],["\u0645\u0627\u062F\u0648\u0631\u0627\u064A",9.92,78.12,20,9],["\u0643\u0648\u0627\u0644\u0627\u0644\u0645\u0628\u0648\u0631",3.14,101.69,94,14],["\u0642\u064A\u0635\u0631\u064A\u0629",38.73,35.49,16,8],["\u062A\u0628\u0631\u064A\u0632",38.08,46.29,36,13],["\u062E\u0627\u0631\u0643\u0648\u0641",49.98,36.25,52,6],["\u063A\u0648\u0627\u062F\u0627\u0644\u0627\u062E\u0627\u0631\u0627",20.68,-103.35,22,6],["\u0645\u064A\u0644\u0627\u0646",45.46,9.19,66,6],["\u0627\u0646\u062C\u0645\u064A\u0646\u0627",12.11,15.04,95,6],["\u0623\u0646\u062A\u0627\u0646\u0627\u0646\u0627\u0631\u064A\u0641\u0648",-18.91,47.54,96,6],["\u062C\u0645\u0634\u064A\u062F\u0628\u0648\u0631",22.8,86.19,20,9],["\u062F\u0648\u0627\u0644\u0627",4.05,9.7,97,6],["\u062A\u0628\u0644\u064A\u0633\u064A",41.69,44.83,98,6],["\u0627\u0644\u0628\u0635\u0631\u0629",30.51,47.78,8,6],["\u062F\u0627\u0644\u0627\u0633",32.78,-96.81,58,7],["\u0646\u064A\u0627\u0645\u064A",13.51,2.11,99,6],["\u0643\u0627\u0644\u063A\u0627\u0631\u064A",51.05,-114.09,100,7],["\u0637\u0631\u0627\u0628\u0644\u0633",32.89,13.19,101,1],["\u0628\u0644\u063A\u0631\u0627\u062F",44.8,20.47,102,6],["\u0646\u064A\u062C\u0646\u064A \u0646\u0648\u0641\u063A\u0648\u0631\u0648\u062F",56.33,44,23,10],["\u0645\u0627\u0628\u0648\u062A\u0648",-25.97,32.58,103,6],["\u0634\u064A\u0631\u0627\u0632",29.61,52.53,36,13],["\u0642\u0627\u0632\u0627\u0646",55.79,49.12,23,10],["\u0628\u0648\u0631\u062A \u0623\u0648 \u0628\u0631\u0627\u0646\u0633",18.54,-72.34,104,6],["\u0645\u0648\u0645\u0628\u0627\u0633\u0627",-4.05,39.66,45,6],["\u0645\u0627\u0646\u062F\u0627\u0644\u0627\u064A",21.97,96.08,43,6],["\u0634\u064A\u0645\u0643\u0646\u062A",42.31,69.6,75,6],["\u0623\u0631\u064A\u0643\u064A\u0628\u0627",-16.4,-71.54,34,6],["\u0641\u0627\u0633",34.03,-5,7,5],["\u0646\u0648\u0627\u0643\u0634\u0648\u0637",18.09,-15.98,105,6],["\u0623\u0648\u0645\u0633\u0643",54.99,73.37,106,10],["\u0643\u0648\u0628\u0646\u0647\u0627\u063A\u0646",55.68,12.57,107,6],["\u0643\u064A\u063A\u0627\u0644\u064A",-1.95,30.06,108,6],["\u0631\u0648\u0633\u062A\u0648\u0641-\u0646\u0627-\u062F\u0648\u0646\u0648",47.22,39.71,23,10],["\u0623\u0648\u0641\u0627",54.74,55.97,91,10],["\u0644\u064A\u0644\u0648\u0646\u063A\u0648\u064A",-13.97,33.79,109,6],["\u0645\u0648\u0627\u0646\u0632\u0627",-2.52,32.9,41,6],["\u0643\u0631\u0627\u0633\u0646\u0648\u064A\u0627\u0631\u0633\u0643",56.04,92.93,110,10],["\u0623\u0648\u0633\u0644\u0648",59.91,10.75,111,6],["\u0639\u062F\u0646",12.78,45.04,77,0],["\u0641\u0634\u0627\u0643\u0627\u0628\u0627\u062A\u0646\u0645",17.68,83.2,20,9],["\u062C\u0648\u062F\u0628\u0648\u0631",26.27,73.01,20,9],["\u0628\u0648\u0631\u062A \u0625\u0644\u064A\u0632\u0627\u0628\u064A\u062B",-33.96,25.61,28,6],["\u0637\u0646\u062C\u0629",35.77,-5.8,7,5],["\u0628\u0648\u0627\u0646\u062A \u0646\u0648\u0627\u0631",-4.78,11.86,112,6],["\u0631\u0627\u0646\u062C\u0628\u0648\u0631",25.75,89.25,24,9],["\u0643\u0631\u0643\u0648\u0643",35.47,44.39,8,6],["\u0639\u0634\u0642 \u0622\u0628\u0627\u062F",37.95,58.38,113,6],["\u0642\u0644\u0648\u0646\u064A\u0629",50.93,6.95,49,6],["\u062F\u0628\u0644\u0646",53.33,-6.25,114,11],["\u0641\u0648\u0644\u063A\u0648\u063A\u0631\u0627\u062F",48.71,44.5,115,10],["\u062C\u0627\u0643\u0633\u0648\u0646\u0641\u064A\u0644",30.33,-81.66,30,7],["\u0633\u0627\u0646 \u0647\u0648\u0632\u064A\u0647",37.34,-121.89,47,7],["\u0645\u0631\u0627\u0643\u0634",31.63,-8,7,5],["\u0645\u062F\u064A\u0646\u0629 \u063A\u0648\u0627\u062A\u064A\u0645\u0627\u0644\u0627",14.64,-90.51,116,6],["\u0645\u0627\u0646\u0627\u063A\u0648\u0627",12.13,-86.25,117,6],["\u0628\u0627\u062F\u0627\u0646\u063A",-.95,100.35,31,12],["\u062A\u0639\u0632",13.58,44.02,77,0],["\u0643\u0648\u0644\u0648\u0645\u0628\u0648\u0633",39.96,-83,30,7],["\u0628\u0648\u0628\u0648\u062F\u064A\u0648\u0644\u0627\u0633\u0648",11.18,-4.29,61,6],["\u0642\u0645",34.64,50.88,36,13],["\u0628\u064A\u0634\u0643\u0643",42.87,74.59,118,6],["\u0627\u0644\u0633\u0644\u064A\u0645\u0627\u0646\u064A\u0629",35.56,45.43,8,6],["\u0645\u0631\u0633\u064A\u0644\u064A\u0627",43.3,5.38,71,17],["\u0633\u0627\u0645\u0627\u0631\u064A\u0646\u062F\u0627",-.49,117.15,119,12],["\u0627\u0644\u0639\u064A\u0646",24.19,55.76,48,15],["\u0644\u064A\u0628\u0631\u0641\u064A\u0644",.39,9.45,120,6],["\u0633\u0627\u0631\u0627\u062A\u0648\u0641",51.54,45.99,121,10],["\u0623\u0648\u0644\u0627\u0646 \u0628\u0627\u062A\u0648\u0631",47.91,106.88,122,6],["\u0627\u0644\u0623\u0647\u0648\u0627\u0632",31.32,48.68,36,13],["\u0641\u064A\u064A\u0646\u062A\u064A\u0627\u0646",17.97,102.6,123,6],["\u0648\u0647\u0631\u0627\u0646",35.7,-.64,64,16],["\u0641\u0631\u064A\u062A\u0648\u0646",8.49,-13.24,124,6],["\u0645\u0633\u0642\u0637",23.58,58.41,125,9],["\u0628\u0648\u0631\u0633\u0639\u064A\u062F",31.27,32.3,27,1],["\u062D\u0645\u0635",34.72,36.73,4,1],["\u0646\u0627\u0645\u0628\u0648\u0644\u0627",-15.12,39.27,103,6],["\u062F\u0648\u062F\u0648\u0645\u0627",-6.17,35.74,41,6],["\u0627\u064A\u0628\u0648\u0647",4.58,101.08,94,14],["\u0628\u0646\u063A\u0627\u0632\u064A",32.11,20.07,101,1],["\u0648\u064A\u0646\u064A\u0628\u064A\u063A",49.88,-97.15,126,7],["\u0623\u0646\u062F\u064A\u062C\u0627\u0646",40.78,72.35,74,6],["\u0628\u0631\u064A\u062F\u0629",26.33,43.98,0,0],["\u0631\u064A\u063A\u0627",56.95,24.11,127,6],["\u0627\u0644\u062D\u062F\u064A\u062F\u0629",14.8,42.95,77,0],["\u0645\u0638\u0641\u0631 \u0622\u0628\u0627\u062F",34.37,73.47,19,9],["\u0627\u0644\u0644\u0627\u0630\u0642\u064A\u0629",35.53,35.79,4,1],["\u0627\u0644\u0633\u0648\u064A\u0633",29.97,32.53,27,1],["\u0623\u0643\u0627\u062F\u064A\u0631",30.42,-9.6,7,5],["\u0633\u0631\u0627\u064A\u064A\u0641\u0648",43.85,18.36,128,6],["\u062A\u0648\u0646\u0633",36.82,10.17,129,18],["\u0628\u0648\u0646\u062A\u064A\u0627\u0646\u0627\u0643",-.03,109.33,130,12],["\u062A\u0628\u0648\u0643",28.4,36.57,0,0],["\u0628\u0648\u0644\u0627\u0648\u0627\u064A\u0648",-20.15,28.58,87,6],["\u0623\u062B\u064A\u0646\u0627",37.98,23.73,131,6],["\u0641\u0627\u0646\u0643\u0648\u0641\u0631",49.25,-123.12,132,7],["\u0643\u0648\u0644\u0645\u0628\u0648",6.94,79.85,133,6],["\u0643\u064A\u0634\u064A\u0646\u0627\u0648",47.01,28.86,134,6],["\u062C\u0627\u0645\u0628\u064A",-1.6,103.62,31,12],["\u062C\u064A\u0628\u0648\u062A\u064A",11.59,43.15,135,6],["\u063A\u0644\u0627\u0633\u0643\u0648",55.87,-4.26,29,11],["\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629",31.04,31.38,27,1],["\u062D\u0627\u0626\u0644",27.52,41.69,0,0],["\u0644\u0648\u0628\u0627\u0646\u063A\u0648",-14.92,13.49,57,6],["\u0628\u0648\u062E\u0627\u0631\u0627",28.27,83.97,136,6],["\u0633\u0645\u0631\u0642\u0646\u062F",39.65,66.96,137,6],["\u0627\u0644\u0645\u0643\u0644\u0627",14.54,49.12,77,0],["\u0645\u0627\u0631\u064A\u0647 \u062F\u064A\u0644 \u0628\u0644\u0627\u062A\u0627",-38,-57.56,53,6],["\u0645\u0644\u0642\u0627",2.2,102.24,94,14],["\u0647\u0631\u0627\u0629",34.35,62.2,44,9],["\u0643\u0648\u062A\u0627 \u0628\u0647\u0627\u0631\u0648",6.12,102.24,94,14],["\u0646\u064A\u0627\u0644\u0627",12.05,24.88,76,1],["\u0623\u0633\u0645\u0631\u0629",15.34,38.93,138,6],["\u0627\u0644\u0646\u0627\u0635\u0631\u064A\u0629",31.06,46.26,8,6],["\u0633\u0627\u0646\u062A\u064A\u0627\u063A\u0648 \u062F\u064A \u0643\u0648\u0628\u0627",20.02,-75.82,70,6],["\u0628\u0631\u064A\u0634\u062A\u064A\u0646\u0627",42.67,21.17,102,6],["\u0646\u064A\u0644\u0648\u0631",14.45,79.99,20,9],["\u0648\u062C\u062F\u0629",34.68,-1.91,7,5],["\u0623\u0633\u064A\u0648\u0637",27.18,31.18,27,1],["\u0645\u0632\u0627\u0631 \u0634\u0631\u064A\u0641",36.71,67.11,44,9],["\u0642\u0646\u062F\u0647\u0627\u0631",31.61,65.71,44,9],["\u0627\u0644\u0641\u064A\u0648\u0645",29.31,30.84,27,1],["\u0644\u0634\u0628\u0648\u0646\u0629",38.73,-9.15,139,19],["\u0646\u062C\u0631\u0627\u0646",17.49,44.13,0,0],["\u0623\u0643\u062A\u0648\u0628\u064A",50.28,57.21,140,6],["\u0642\u0631\u0627\u063A\u0646\u062F\u0629",49.8,73.1,75,6],["\u0628\u0648\u0631\u062A\u0633\u0648\u062F\u0627\u0646",19.62,37.22,76,1],["\u0647\u0627\u0644\u064A\u0641\u0627\u0643\u0633",44.64,-63.58,141,7],["\u062C\u0648\u0628\u0627",4.85,31.58,142,6],["\u0642\u0633\u0646\u0637\u064A\u0646\u0629",36.37,6.61,64,16],["\u0645\u0627\u062A\u0627\u0631\u0627\u0645",-8.58,116.12,119,12],["\u0628\u064A\u0633\u0627\u0648",11.86,-15.6,143,6],["\u062F\u0627\u0644\u0648\u0627",6.88,-6.45,37,6],["\u0643\u0631\u0627\u064A\u0633\u062A\u0634\u0631\u0634",-43.53,172.63,86,6],["\u062A\u064A\u0631\u0627\u0646\u0627",41.33,19.82,144,6],["\u0633\u0627\u0646 \u062E\u0648\u0627\u0646",18.47,-66.11,145,6],["\u0643\u0633\u0644\u0627",15.45,36.4,76,1],["\u0623\u0646\u062A\u0648\u0641\u0627\u063A\u0627\u0633\u062A\u0627",-23.65,-70.4,42,6],["\u0628\u0646\u062C\u0643\u0648\u0644\u0648",-3.8,102.27,31,12],["\u0627\u0644\u062D\u0633\u064A\u0645\u0629",35.25,-3.94,7,5],["\u0627\u0644\u0623\u0628\u064A",13.18,30.22,76,1],["\u062E\u0645\u064A\u0633 \u0645\u0634\u064A\u0637",18.3,42.73,0,0],["\u0648\u064A\u0646\u062F\u0647\u0648\u0643",-22.56,17.08,146,6],["\u064A\u0648\u062C\u064A\u0627\u0643\u0631\u062A\u0627",-7.8,110.36,31,12],["\u0627\u0644\u0642\u0636\u0627\u0631\u0641",14.03,35.38,76,1],["\u0645\u0631\u0627\u062F\u064A",13.5,7.1,99,6],["\u0645\u0627\u0633\u064A\u0631\u0648",-29.32,27.48,147,6],["\u0637\u0631\u0627\u0632",42.9,71.37,75,6],["\u0645\u0635\u0631\u0627\u062A\u0629",32.38,15.09,101,1],["\u0643\u064A\u0632\u064A\u0644\u0648\u0631\u062F\u0627",44.85,65.51,148,6],["\u0631\u0623\u0633 \u0627\u0644\u062E\u064A\u0645\u0629",25.79,55.94,48,15],["\u0628\u062D\u0631 \u062F\u0627\u0631",11.59,37.39,46,6],["\u0633\u064A\u0643\u0627\u0633\u0648",11.32,-5.67,10,6],["\u0628\u064A\u0645\u0628\u0648",4.26,18.42,149,6],["\u0627\u0644\u062F\u0648\u062D\u0629",25.29,51.53,150,20],["\u0639\u0646\u0627\u0628\u0629",36.9,7.77,64,16],["\u0633\u064A\u0631\u064A\u0643\u0648\u0646\u062F\u0627",13.44,-16.68,151,6],["\u0633\u0627\u0646 \u062E\u0648\u0633\u064A\u0647",9.93,-84.08,152,6],["\u0646\u0648\u0643\u0627\u062B",42.46,59.61,137,6],["\u0643\u0646\u062C\u0647",40.68,46.36,65,6],["\u062A\u0634\u0648\u0646\u063A\u062C\u064A\u0646",41.8,129.78,153,6],["\u0646\u0627\u0646\u062A",47.22,-1.55,71,17],["\u0632\u064A\u0646\u062F\u0631",13.81,8.99,99,6],["\u0633\u064A\u0648\u062F\u0627\u062F \u062F\u064A\u0644 \u0625\u0633\u062A\u0647",-25.5,-54.65,92,6],["\u0643\u0627\u0648\u0644\u0627\u0643",14.15,-16.07,59,6],["\u0628\u0631\u063A\u0646",60.39,5.32,111,6],["\u0627\u0644\u0647\u0641\u0648\u0641",25.36,49.59,0,0],["\u0628\u0627\u062A\u0646\u0629",35.56,6.17,64,16],["\u0645\u0627\u062A\u0634\u0627\u0644\u0627",-3.26,-79.96,55,6],["\u0643\u0644\u0648\u062C \u0646\u0627\u0628\u0648\u0643\u0627",46.77,23.6,78,6],["\u0628\u0648\u0631\u062A \u0645\u0648\u0631\u0633\u0628\u064A",-9.48,147.15,154,6],["\u0635\u0641\u0627\u0642\u0633",34.74,10.76,129,18],["\u0627\u0633\u0641\u0631\u0629",40.13,70.63,155,6],["\u0644\u064A\u0648\u0628\u0644\u064A\u0627\u0646\u0627",46.05,14.51,156,6],["\u0633\u0627\u0633\u0643\u0627\u062A\u0648\u0646",52.13,-106.67,157,7],["\u0627\u0644\u062C\u0644\u0641\u0629",34.67,3.26,64,16],["\u062A\u0627\u0645\u0628\u064A\u0631\u064A",61.5,23.79,158,6],["\u0645\u0627\u062C\u0646\u0643\u0627",-15.72,46.32,96,6],["\u0628\u0644\u064A\u0645\u0648\u062B",50.37,-4.14,29,11],["\u063A\u062F\u064A\u0646\u064A\u0627",54.52,18.53,82,6],["\u0643\u064A\u0646\u064A\u0645\u0627",7.88,-11.19,124,6],["\u0647\u0648\u0628\u0627\u0631\u062A",-42.88,147.33,159,6],["\u0633\u0627\u0646\u062A \u0644\u0648\u064A\u0633",16.02,-16.49,59,6],["\u0633\u0637\u064A\u0641",36.19,5.41,64,16],["\u0628\u0631\u0628\u0631\u0629",10.44,45.01,9,6],["\u0646\u0642\u0627\u0648\u0646\u062F\u0631\u064A",7.33,13.58,97,6],["\u062C\u0648\u0631\u062C \u062A\u0648\u063A\u0646",6.8,-58.16,160,6],["\u0643\u0633\u0645\u0627\u064A\u0648",-.36,42.55,9,6],["\u062A\u0631\u0643\u0645\u064A\u0646\u0627\u0628\u0627\u062A",39.07,63.58,113,6],["\u0646\u0627\u0633\u0627\u0648",25.06,-77.34,161,6],["\u0628\u0627\u0631\u0627\u0645\u0627\u0631\u064A\u0628\u0648",5.87,-55.17,162,6],["\u0633\u0648\u0633\u0629",35.83,10.64,129,18],["\u0628\u0627\u0646\u064A\u0627 \u0644\u0648\u0643\u0627",44.78,17.21,128,6],["\u0633\u0627\u0646 \u0628\u064A\u062F\u0631\u0648 \u062F\u064A \u0645\u0627\u0643\u0648\u0631\u064A\u0633",18.45,-69.31,163,6],["\u0623\u0648\u0644\u0648",65.01,25.47,158,6],["\u0632\u064A\u063A\u0646\u0634\u0648\u0631",12.57,-16.27,59,6],["\u0633\u064A\u063A\u0648",13.44,-6.26,10,6],["\u0627\u0644\u0639\u064A\u0648\u0646",27.14,-13.19,164,6],["\u0645\u0648\u0646\u062F\u0648",8.57,16.08,95,6],["\u0628\u0631\u0627\u063A\u0627",41.55,-8.42,139,19],["\u0643\u0627\u0633\u0645\u0627",-10.21,31.18,69,6],["\u0645\u0627\u0631\u064A",37.59,61.83,113,6],["\u0635\u0644\u0627\u0644\u0629",17.02,54.09,125,9],["\u0645\u0644\u0643\u0627\u0644",9.53,31.66,76,6],["\u0643\u0648\u062F\u0648\u063A\u0648",12.25,-2.37,61,6],["\u062A\u0627\u0647\u0648\u0627",14.89,5.27,99,6],["\u0628\u0648\u0631 \u0644\u0648\u064A\u0633",-20.16,57.5,165,6],["\u062F\u064A\u0644\u064A",-8.56,125.57,119,6],["\u0633\u0628\u0647\u0627",27.04,14.43,101,1],["\u0643\u0644\u064A\u0631\u0645\u0648\u0646 \u0641\u064A\u0631\u0627\u0646",45.78,3.09,71,17],["\u0646\u0648\u0627\u0630\u064A\u0628\u0648",20.94,-17.04,105,6],["\u0637\u0628\u0631\u0642",32.09,23.95,101,1],["\u0623\u0628\u0634\u064A",13.83,20.83,95,6],["\u0633\u064A\u0627\u0645 \u0631\u064A\u0628",13.36,103.86,166,6],["\u0635\u0627\u0631\u062D",9.15,18.38,95,6],["\u0628\u0631\u0627\u064A\u0627",14.93,-23.51,167,6],["\u0641\u0631\u0627\u0646\u0633\u0641\u064A\u0644",-1.63,13.58,120,6],["\u0648\u0627\u0647\u064A\u063A\u0648\u064A\u0627",13.58,-2.42,61,6],["\u0627\u0644\u0631\u0633\u062A\u0627\u0642",23.39,57.42,125,9],["\u0633\u0648\u0643\u0648\u062F\u064A\u0647",8.98,1.13,168,6],["\u0641\u0644\u0648\u0631\u0647",40.47,19.48,144,6],["\u0628\u062E\u062A\u0627\u0631",37.84,68.78,155,6],["\u0642\u0627\u0628\u0633",33.88,10.1,129,18],["\u0627\u0644\u062F\u0627\u062E\u0644\u0629",23.68,-15.96,164,6],["\u0645\u0627\u0644\u062F\u0648\u0646\u0627\u062F\u0648",-34.9,-54.95,169,6],["\u0628\u0631\u064A\u062F\u062C \u062A\u0627\u0648\u0646",13.11,-59.62,170,6],["\u0646\u0627\u062E\u062A\u0634\u064A\u0641\u0627\u0646",39.21,45.41,65,6],["\u0627\u0644\u0639\u0642\u0628\u0629",29.53,35.01,3,2],["\u0646\u0648\u0645\u064A\u0627",-22.27,166.45,171,6],["\u062A\u0631\u0643\u0645\u0627\u0646\u0628\u0627\u0634\u064A",40.02,52.96,113,6],["\u0647\u0631\u0627\u062F\u062A\u0633 \u0643\u0631\u0627\u0644\u0648\u0641\u0647",50.21,15.83,172,6],["\u0644\u0646\u0643\u0627\u0631\u0627\u0646",38.75,48.85,65,6],["\u0645\u0627\u0648\u0646",-19.98,23.42,173,6],["\u0645\u0627\u0643\u064A\u0646\u064A",8.89,-12.04,124,6],["\u0627\u0644\u0631\u0651\u0643\u0628\u0627\u0646",33.31,38.7,3,2],["\u0631\u064A\u0641\u064A\u0631\u0627",-30.91,-55.55,169,6],["\u0641\u064A\u0644\u0647\u0644\u0645\u0633\u0647\u0627\u0641\u0646",53.55,8.1,49,6],["\u0642\u0631\u0647 \u0642\u0648\u0644",42.49,78.39,118,6],["\u0628\u0627\u0645\u0628\u0627\u0631\u064A",5.77,20.68,149,6],["\u0641\u0648\u0643\u064A\u062A",7.89,98.4,32,6],["\u0643\u0648\u0644\u0648\u0646",9.36,-79.9,174,6],["\u0633\u0648\u0641\u0627",-18.14,178.43,175,6],["\u0644\u0627\u064A",-6.72,147,154,6],["\u0628\u064A\u062E\u0627\u062A\u0634",44.82,15.87,128,6],["\u0645\u0648\u0644\u0628\u0648\u0644\u0648\u0644",-24.41,25.5,173,6],["\u0645\u0648\u0631\u0648\u0646\u064A",-11.7,43.26,176,6],["\u0633\u064A\u0647\u0627\u0646\u0648\u0643\u0641\u064A\u0644",10.61,103.53,166,6],["\u062A\u0634\u0627\u063A\u0648\u0627\u0646\u064A\u0627\u0633",10.52,-61.42,177,6],["\u0645\u062F\u064A\u0646\u0629 \u0628\u0644\u064A\u0632",17.5,-88.2,178,6],["\u0628\u0646\u062F\u0631 \u0633\u0631\u064A \u0628\u0643\u0627\u0648\u0627\u0646",4.89,114.94,179,14],["\u0643\u064A\u0641\u0629",16.62,-11.4,105,6],["\u0633\u0643\u0627\u0631\u0628\u0648\u0631\u0648",54.28,-.4,29,11],["\u0643\u0627\u064A\u064A\u0646",4.94,-52.33,180,6],["\u0627\u0644\u0646\u0639\u0645\u0629",16.62,-7.26,105,6],["\u0642\u0648\u0631\u062A\u0634\u0629",40.62,20.78,144,6],["\u0633\u0646\u062F\u0633\u0641\u0627\u0644",62.39,17.31,89,6],["\u0647\u0648\u0646\u064A\u0627\u0631\u0627",-9.43,159.95,181,6],["\u0642\u0648\u0644\u0629",40.94,24.41,131,6],["\u0644\u0632\u0627\u0628\u064A\u0645",16.27,-61.51,182,6],["\u0633\u0627\u0648 \u062A\u0648\u0645\u064A",.34,6.73,183,6],["\u0645\u0639\u0627\u0646",30.2,35.73,3,2],["\u0634\u0646\u0627\u0635",24.74,56.47,125,9],["\u062A\u0634\u0648\u064A\u0628\u0627\u0644\u0633\u0627\u0646",48.07,114.53,184,6],["\u0623\u0648\u0634\u0627\u0643\u0627\u062A\u064A",-17.79,15.7,146,6],["\u0628\u0627\u0644\u064A\u0643\u062A\u0634\u064A",42.46,76.19,118,6],["\u0646\u0627\u0631\u064A\u0646",41.43,76,118,6],["\u0623\u0648\u064A\u0633\u0648",1.61,16.05,112,6],["\u0623\u0628\u064A\u0627",-13.83,-171.77,185,6],["\u0628\u0631\u062A\u0634\u0643\u0648",44.87,18.82,186,6],["\u062C\u064A\u0646\u062A\u0634\u064A\u0646\u063A",24.43,118.32,33,6],["\u0643\u0648\u0643\u064A\u0633",42.08,20.42,144,6],["\u0628\u0627\u0641\u0648\u0633",34.78,32.42,187,6],["\u0647\u0627\u0631\u0628\u0631",4.38,-7.71,88,6],["\u0628\u0648\u064A\u0631\u062A\u0648 \u0643\u0627\u0628\u064A\u0632\u0627\u0633",14.04,-83.39,117,6],["\u062F\u062E\u064A\u0644",11.1,42.37,46,6],["\u0633\u0627\u0646 \u0628\u0627\u0648\u0644 \u0625\u0644 \u0628\u062D\u0631",35.95,14.42,188,6],["\u062E\u0631\u0648\u063A",37.49,71.55,155,6],["\u062C\u0648\u0631\u062C \u062A\u0627\u0648\u0646",19.29,-81.37,189,6],["\u0628\u0627\u0628\u064A\u062A\u064A",-17.53,-149.57,190,6],["\u0645\u0648\u062A\u0633\u0627\u0645\u0648\u062F\u0648",-12.17,44.4,176,6],["\u0627\u0644\u0646\u0627\u0642\u0648\u0631\u0629",33.12,35.14,191,1],["\u0641\u064A\u0643\u062A\u0648\u0631\u064A\u0627",-4.62,55.45,192,6],["\u062C\u0628\u064A\u0644",34.12,35.65,191,1],["\u0633\u064A\u0643\u0648\u0646\u062C",15.35,106.72,123,6],["\u0643\u0627\u0628\u0627\u0644\u0627",9.59,-11.55,193,6],["\u0644\u0648\u063A\u0627\u0646\u0641\u064A\u0644",-15.52,167.16,194,6],["\u0625\u0628\u0627\u064A",8.77,167.74,195,6],["\u0642\u0631\u064A\u0629 \u0633\u0627\u0646 \u062E\u0648\u0633\u064A\u0647",14.97,145.62,196,6],["\u0646\u0648\u0643",64.18,-51.72,197,6],["\u0643\u0648\u0631\u0648\u0631",7.34,134.47,198,6],["\u0622\u0648\u0627\u0631\u0648\u0622",-21.21,-159.78,199,6],["\u062A\u064A\u0645\u0628\u0648",10.63,-11.83,193,6],["\u062A\u0648\u0634\u0647\u0627\u0641\u0646",62.01,-6.77,200,6],["\u063A\u0627\u063A\u0631\u0627",43.28,40.27,98,6],["\u0641\u0648\u0641\u0627\u0647\u0645\u0648\u0644\u0627\u0647",-.3,73.42,201,6],["\u0628\u0627\u0646\u0633\u0627\u0646\u063A",13.43,-14.65,59,6],["\u0643\u0648\u0644 \u0647\u0648\u062F \u0641\u0648\u0634\u064A",6.62,73.07,201,6],["\u0628\u0648\u0631\u062A \u0645\u0627\u062B\u0648\u0631\u064A\u0646",-19.68,63.42,165,6],["\u062C\u064A\u0632\u0648",-8.1,156.84,181,6],["\u062B\u064A\u0646\u0627\u062F\u0647\u0648",.53,73,201,6],["\u0633\u064A\u0633\u064A\u0645\u064A\u0648\u062A",66.94,-53.67,197,6],["\u0646\u0627\u064A\u0641\u0627\u0631\u0648",5.44,73.37,201,6],["\u062C\u0648\u0631\u062C\u062A\u0627\u0648\u0646",-7.93,-14.41,202,6],["\u0648\u0631\u0632\u0627\u0628",38.77,68.82,155,6],["\u062F\u0631\u0629",12.15,42.48,135,6],["\u0623\u0628\u0648 \u0633\u0645\u0631\u0629",24.74,50.83,0,20]]};var Vs=(()=>{let i=Math.PI/180,e={makkah:[18.5,[90]],egypt:[19.5,17.5,1],league:[18,17,1],karachi:[18,18,1],dubai:[18.2,18.2,3,3,3],kuwait:[18,17.5],qatar:[18,[90]],gulf:[19.5,[90]],jordan:[18,18,0,0,5],morocco:[19,17,5,0,5],algeria:[18,17],tunisia:[18,18],turkiye:[18,17,5,4,7],indonesia:[20,18,1],singapore:[20,18,1],america:[15,15,1],moonsighting:[18,18,5,0,3],france:[12,12],portugal:[18,[77],0,0,3],russia:[16,15],tehran:[17.7,14]};function t(o){let l=o/1440-10957.5,c=(357.529+.98560028*l)*i,u=280.459+.98564736*l,f=(u+1.915*Math.sin(c)+.02*Math.sin(2*c))*i,h=(23.439-36e-8*l)*i,p=Math.atan2(Math.cos(h)*Math.sin(f),Math.cos(f))/i,v=((u-p)%360+540)%360-180,y=-((o%1440+1440)%1440)/4+180-v;return[Math.asin(Math.sin(h)*Math.sin(f))/i,((y+180)%360+360)%360-180]}function n(o,l,[c,u,f,h]){let p=Math.abs(o)/55,v=[75+c*p,75+u*p,75+f*p,75+h*p],[y,d,m,_]=v;return l<91?y+(d-y)/91*l:l<137?d+(m-d)/46*(l-91):l<183?m+(_-m)/46*(l-137):l<229?_+(m-_)/46*(l-183):l<275?m+(d-m)/46*(l-229):d+(y-d)/91*(l-275)}function s([,o,l,,c],u){let f=Math.max(-64,Math.min(64,o)),h=ks.methods[c],[p,v,y=0,d=0,m=0]=e[h],_=u*1440+720-l*4;for(let R=0;R<2;R++)_+=(((l-t(_)[1])*-4+720)%1440+1440)%1440-720;let A=(R,U)=>{let P=_+U*360;for(let F=0;F<4;F++){let[z,H]=t(P),B=(Math.sin(R*i)-Math.sin(f*i)*Math.sin(z*i))/(Math.cos(f*i)*Math.cos(z*i));if(Math.abs(B)>1)return NaN;let V=((l-H)%360+540)%360-180;P+=(U*Math.acos(B)/i-V)*4}return P},S=A(-.833,-1),E=A(-.833,1),b=Math.abs(f-t(_+180)[0]),g=A(Math.atan(1/(1+Math.tan(b*i)))/i,1),w=S+1440-E,D=A(-p,-1),C=Array.isArray(v)?E+v[0]:A(-v,1);if(h==="moonsighting"){let R=new Date(u*864e5),U=Math.floor((R-Date.UTC(R.getUTCFullYear(),0,0))/864e5),P=new Date(Date.UTC(R.getUTCFullYear(),1,29)).getUTCMonth()===1?366:365,F=f>=0?(U+10)%P:(U-(P===366?173:172)+P)%P;f>=55&&([D,C]=[S-w/7,E+w/7]);let z=S-n(f,F,[28.65,19.44,32.74,48.1]),H=E+n(f,F,[25.6,2.05,-9.21,6.14]);D>z||(D=z),C<H||(C=H)}else{let R=U=>(Math.abs(o)>48?U/60:.5)*w;D>S-R(p)||(D=S-R(p)),!Array.isArray(v)&&!(C<E+R(v))&&(C=E+R(v))}if(h==="tehran"){let R=A(-4.5,1);if(R>E&&C>R)return[D,_+y,g+d,R,C]}return[D,_+y,g+d,E+m,C]}function r(o,l){let c=Math.floor((l+o[2]*4)/1440),u=[];for(let h of[c-1,c,c+1])s(o,h).forEach((p,v)=>u.push({at:p,prayer:v}));let f=u.findIndex(h=>h.at>l);return{last:u[f-1],next:u[f],today:s(o,c)}}function a([,o,l]){let[c,u,f]=[o*i,21.4225241*i,(39.8261818-l)*i];return(Math.atan2(Math.sin(f),Math.cos(c)*Math.tan(u)-Math.sin(c)*Math.cos(f))/i+360)%360}return{sun:t,dayAt:s,around:r,qibla:a}})();function Bd(i){let e=i==="village",t=e?.11:.16,n,s,r,a,o,l;function c(){if(s)return s.resume();s=new(window.AudioContext||window.webkitAudioContext);let h=s.sampleRate*6,p=s.createBuffer(2,h,s.sampleRate);for(let v=0;v<2;v++){let y=p.getChannelData(v),d=0;for(let m=0;m<h;m++)d=(d+.05*(Math.random()*2-1))/1.02,y[m]=d*3;for(let m=0;m<4e3;m++){let _=m/4e3;y[m]=y[m]*_+y[h-4e3+m]*(1-_)}}n=p,r=s.createGain(),r.gain.value=0,r.connect(s.destination);for(let[v,y,d,m,_,A]of e?[["lowpass",300,.5,.7,170,.06],["bandpass",760,.7,.34,420,.11],["highpass",3800,.4,.16,1200,.17]]:[["bandpass",420,.6,.8,160,.09],["bandpass",1500,1.4,.32,700,.23],["lowpass",190,.4,.55,60,.05]]){let S=s.createBufferSource(),E=s.createBiquadFilter(),b=s.createGain(),g=s.createOscillator(),w=s.createGain();S.buffer=p,S.loop=!0,S.loopEnd=(h-4e3)/s.sampleRate,E.type=v,E.frequency.value=y,E.Q.value=d,b.gain.value=m,g.frequency.value=A,w.gain.value=_,g.connect(w).connect(E.frequency),S.connect(E).connect(b).connect(r),S.start(0,Math.random()*3),g.start()}return s.resume()}let u=(h,p=1.2)=>r?.gain.setTargetAtTime(h,s.currentTime,p/3),f=!1;return{get flows(){return f},water(h){c(),f=h,u(h?t:0)},drop(h){if(!f||!s||e)return;let p=s.createOscillator(),v=s.createGain(),y=s.currentTime,d=520+Math.random()*500;p.frequency.setValueAtTime(d,y),p.frequency.exponentialRampToValueAtTime(d*2.1,y+.07),v.gain.setValueAtTime(h?.05:.02,y),v.gain.exponentialRampToValueAtTime(1e-4,y+.16),p.connect(v).connect(s.destination),p.start(y),p.stop(y+.2)},step(h,p){if(!f||!s||!n)return;let v=s.currentTime+.01;for(let[y,d,m,_,A]of[[0,150+30*h,.9,1.5,.09],[.035,900+260*Math.random(),.7,.42*(1-p*.6),.1],[.05,3300+900*Math.random(),.6,.22+.55*p,.13+.14*p]]){let S=s.createBufferSource(),E=s.createBiquadFilter(),b=s.createGain(),g=s.createStereoPanner?.();S.buffer=n,E.type="bandpass",E.frequency.value=d,E.Q.value=m,b.gain.setValueAtTime(1e-4,v+y),b.gain.linearRampToValueAtTime(_*.5,v+y+.014),b.gain.exponentialRampToValueAtTime(1e-4,v+y+A),S.connect(E).connect(b),g?(g.pan.value=h?.18:-.18,b.connect(g).connect(s.destination)):b.connect(s.destination),S.start(v+y,Math.random()*5),S.stop(v+y+A+.05)}},get playing(){return!!o&&!o.paused},adhan(h){if(!o){c(),o=new Audio("/adhan.mp3");try{a=s.createAnalyser(),a.fftSize=512,l=new Uint8Array(a.fftSize),s.createMediaElementSource(o).connect(a),a.connect(s.destination)}catch{a=null}o.addEventListener("play",()=>{f&&u(.04),h(!0)});for(let p of["pause","ended","error"])o.addEventListener(p,()=>{f&&u(t),h(!1)})}s.resume(),o.paused?(o.currentTime=0,o.play().catch(()=>h(!1))):o.pause()},hush(){o?.pause()},level(){if(!a||o.paused)return 0;a.getByteTimeDomainData(l);let h=0;for(let p of l)h+=(p-128)**2;return Math.min(1,Math.sqrt(h/l.length)/42)}}}var zd={fajr:.22,dhuhr:1.15,asr:1.895,maghrib:1.083,isha:.179,shuruq:1.31};var kd={"ground-asr":.324,"ground-dhuhr":.47,"ground-fajr":.134,"ground-isha":.119,"ground-maghrib":.197,"ground-shuruq":.386,"wall-asr":1.787,"wall-dhuhr":1.269,"wall-fajr":1.306,"wall-isha":2.365,"wall-maghrib":1.935,"wall-shuruq":1.226};var Fr=(i,e,t=1)=>new O(-Math.cos((e+180)*It)*Math.cos(i*It),Math.sin(i*It),Math.sin((e+180)*It)*Math.cos(i*It)).multiplyScalar(t);function bx(i=Date.now()){let e=i/864e5-10957.5,t=(357.529+.98560028*e)*It,n=280.459+.98564736*e+1.915*Math.sin(t)+.02*Math.sin(2*t),s=23.439*It,r=Math.atan2(Math.cos(s)*Math.sin(n*It),Math.cos(n*It))/It,a=280.46061837+360.98564736629*e;return[Math.asin(Math.sin(s)*Math.sin(n*It))/It,((r-a+540)%360+360)%360-180]}function Vd(i,e,{cities:t,small:n,calm:s,picked:r}){let a;try{a=new Fs({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{return null}a.toneMapping=sn,a.outputColorSpace=Qn;let o=new gi,l=new Ht(32,1,.01,60),c=J=>({value:J}),u=new Xi,f=c(new O),h=c(0),p=c(new O),v=(J,oe)=>{let ye=u.load(J,()=>{y+=1,d=90});return oe&&(ye.colorSpace=Gt),ye.anisotropy=Math.min(8,a.capabilities.getMaxAnisotropy()),ye},y=0,d=90,m="vec3 seen(vec3 c) { vec3 o = max(c - .75, 0.); c = min(c, .75) + o / (1. + o * 2.2); return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }",_=new mt(new Vn(1,n?96:160,n?64:110),new Nt({uniforms:{day:c(v(`/earth/day${n?"-m":""}.webp`,!0)),night:c(v("/earth/night.webp",!0)),relief:c(v("/earth/relief.webp")),sun:f,eye:p,time:h},vertexShader:"varying vec3 vP; varying vec2 vUv; void main() { vP = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; uniform sampler2D day, night, relief; uniform vec3 sun, eye; uniform float time; varying vec3 vP; varying vec2 vUv; ${m}
      void main() {
        vec3 N = normalize(vP), V = normalize(vP - eye); vec2 px = vec2(1. / 2048., 1. / 1024.);
        vec3 east = normalize(cross(vec3(0., 1., 0.), N)), north = cross(N, east);
        float hx = texture(relief, vUv + vec2(px.x, 0.)).r - texture(relief, vUv - vec2(px.x, 0.)).r, hy = texture(relief, vUv + vec2(0., px.y)).r - texture(relief, vUv - vec2(0., px.y)).r;
        float sea = smoothstep(.35, .65, texture(relief, vUv).g); vec3 n = normalize(N - (east * hx + north * hy) * 2.6 * (1. - sea));
        float s = dot(N, sun), lit = smoothstep(-.09, .30, s), high = max(dot(n, sun), 0.);
        vec3 land = texture(day, vUv).rgb; land = mix(vec3(dot(land, vec3(.3, .6, .1))), land, 1.12) * 1.30;
        vec3 c = land * (.05 + 1.25 * mix(high, max(s, 0.), .45)) * mix(vec3(1.25, .72, .48), vec3(1.), smoothstep(.0, .34, s));
        vec3 R = reflect(V, N); c += vec3(1., .9, .74) * sea * (pow(max(dot(R, sun), 0.), 90.) * .55 + pow(max(dot(R, sun), 0.), 14.) * .09) * lit;
        vec3 lamps = texture(night, vUv).rgb; float l = max(lamps.r - .02, 0.); c += (vec3(1.35, .78, .34) * l * l * 9. + vec3(1.3, .82, .42) * l * 1.6) * (1. - smoothstep(-.12, .10, s)); c += land * vec3(.20, .25, .40) * (1. - lit) * (.55 + .45 * max(-dot(V, n), 0.));
        float rim = pow(1. - max(-dot(V, N), 0.), 3.4); vec3 air = mix(vec3(.05, .07, .19), vec3(.26, .52, 1.0), smoothstep(-.25, .35, s)); air = mix(air, vec3(1., .46, .24), .5 * exp(-pow((s - .02) * 7., 2.)));
        c = mix(c, air, rim * .72 * smoothstep(-.42, .2, s)) + air * .035 * lit;
        gl_FragColor = vec4(seen(c), 1.);
      }`}));o.add(_),o.add(new mt(new Vn(1.085,96,64),new Nt({side:Xt,transparent:!0,depthWrite:!1,blending:Kt,uniforms:{sun:f,eye:p},vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; uniform vec3 sun, eye; varying vec3 vP; void main() { vec3 V = normalize(vP - eye); float b = length(cross(eye, V)); float h = max(b - 1., 0.) / .085; vec3 at = normalize(eye + V * -dot(eye, V)); float s = dot(at, sun);
      float a = pow(max(1. - h, 0.), 3.1) * smoothstep(-.45, .3, s); vec3 c = mix(vec3(.16, .40, 1.), vec3(1., .42, .20), .65 * exp(-pow((s + .02) * 5.5, 2.))); gl_FragColor = vec4(c * a * .80, 1.); }`})));{let J=n?1400:3200,oe=new Float32Array(J*3),ye=new Float32Array(J);for(let ue=0;ue<J;ue++){let ce=Math.random()*2-1,Me=Math.random()*6.2832,Te=Math.sqrt(1-ce*ce);oe.set([Math.cos(Me)*Te*30,ce*30,Math.sin(Me)*Te*30],ue*3),ye[ue]=Math.random()**7}let q=new ct;q.setAttribute("position",new je(oe,3)),q.setAttribute("k",new je(ye,1)),o.add(new vn(q,new Nt({transparent:!0,depthWrite:!1,blending:Kt,uniforms:{dpr:c(Math.min(devicePixelRatio,2))},vertexShader:"attribute float k; uniform float dpr; varying float vA; void main() { vA = .22 + .78 * k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = dpr * (1.1 + 1.9 * k); }",fragmentShader:"precision highp float; varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.86, .92, 1.) * vA * smoothstep(1., .2, d), 1.); }"})))}let A=t.map(J=>Fr(J[1],J[2],1.0015)),S=c(1),E=c(-1);{let J=new ct,oe=new Float32Array(A.length*3),ye=new Float32Array(A.length);A.forEach((ue,ce)=>{oe.set([ue.x,ue.y,ue.z],ce*3),ye[ce]=ce}),J.setAttribute("position",new je(oe,3)),J.setAttribute("id",new je(ye,1));let q=new vn(J,new Nt({transparent:!0,depthWrite:!1,uniforms:{size:S,marked:E,time:h,dpr:c(1),eye:p},vertexShader:"attribute float id; uniform float size, marked, dpr; uniform vec3 eye; varying float vOn, vA; void main() { vOn = 1. - min(abs(id - marked), 1.); vA = smoothstep(.02, .18, dot(normalize(position), normalize(eye - position))); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); p.z -= .0006 * p.w; gl_Position = p; gl_PointSize = dpr * (vOn > .5 ? 54. : size); }",fragmentShader:"precision highp float; uniform float time; varying float vOn, vA; void main() { float d = length(gl_PointCoord - .5) * 2.; if (vOn > .5) { float w = fract(time * .55), ring = exp(-pow((d - .22 - w * .70) * 16., 2.)) * (1. - w), core = smoothstep(.20, .15, d); gl_FragColor = vec4(mix(vec3(1., .80, .46), vec3(1., .97, .90), core), max(core, ring * .9)); } else { float core = smoothstep(.62, .40, d); gl_FragColor = vec4(mix(vec3(.10, .07, .05), vec3(1., .85, .58), core), smoothstep(1., .72, d) * vA * .95); } }"}));q.renderOrder=3,q.name="cities",o.add(q)}let b=Fr(21.4225,39.8262),g=new Nt({transparent:!0,depthWrite:!1,uniforms:{time:h,drawn:c(0)},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; uniform float time, drawn; varying vec2 vUv; void main() { if (vUv.x > drawn) discard; float run = pow(fract(vUv.x * 2.2 - time * .32), 5.); gl_FragColor = vec4(mix(vec3(.97, .74, .36), vec3(1.), run), .55 + .45 * run); }"}),w=null;function D(J){w&&(o.remove(w),w.geometry.dispose(),w=null),g.uniforms.drawn.value=s?1:0;let oe=Fr(t[J][1],t[J][2]),ye=oe.angleTo(b);if(ye<.004)return;let q=Array.from({length:65},(ue,ce)=>{let Me=ce/64;return oe.clone().multiplyScalar(Math.sin((1-Me)*ye)).addScaledVector(b,Math.sin(Me*ye)).normalize().multiplyScalar(1.002+Math.sin(Math.PI*Me)*ye*.055)});w=new mt(new Wi(new _i(q),120,.0011+.0012*Math.min(1,ye),6),g),w.renderOrder=2,o.add(w)}let C={lat:20,lon:40,far:7.5},R={lat:20,lon:40,far:3.9},U={lat:0,lon:0},P=new ve,F=new qi,z=new Tn(new O,1),H=new O,B=1,V=1,k=!1,W=0,te=-1,se=0,fe=3.9,Y=Array.from({length:n?9:18},()=>{let J=document.createElement("span");return e.append(J),J});function xe(){if(B=i.clientWidth,V=i.clientHeight,!B||!V)return;let J=Math.min(devicePixelRatio||1,2);a.setPixelRatio(J),a.setSize(B,V,!1),o.getObjectByName("cities").material.uniforms.dpr.value=J,l.aspect=B/V;let oe=B<V;P.set(oe?0:B*.15,oe?V*.12:0),l.setViewOffset(B,V,P.x,P.y,B,V),l.updateProjectionMatrix(),fe=oe?.78/Math.sin(Math.atan(Math.tan(16*It)*l.aspect)):2.95,d=90}let me=J=>{let oe=J.clone().project(l);return[(oe.x*.5+.5)*B,(.5-oe.y*.5)*V]};function Ie(){let J=l.position,oe=J.clone().normalize(),ye=Math.acos(Dt(1/J.length())),q=[];A.forEach((ce,Me)=>{let Te=ce.angleTo(oe);Te<ye*.8&&q.push([Me===te?-1:Te,Me])}),q.sort((ce,Me)=>ce[0]-Me[0]);let ue=[];for(let[,ce]of q){if(ue.length===Y.length)break;let[Me,Te]=me(A[ce]),Ge=t[ce][0].length*8.5+26;ce!==te&&ue.some(I=>Math.abs(I.x-Me)<(I.w+Ge)/2&&Math.abs(I.y-Te)<(I.i===te?46:30))||ue.push({x:Me,y:Te,w:Ge,i:ce})}Y.forEach((ce,Me)=>{let Te=ue[Me];ce.hidden=!Te,Te&&(ce.textContent!==t[Te.i][0]&&(ce.textContent=t[Te.i][0]),ce.className=Te.i===te?"on":"",ce.style.transform=`translate(${Te.x.toFixed(1)}px,${Te.y.toFixed(1)}px) translate(-50%,${Te.i===te?"-175%":"-135%"})`)})}function Ae(J){if(!k)return;requestAnimationFrame(Ae);let oe=W?Math.min(.05,(J-W)/1e3):.016;if(W=J,d-=1,s&&d<0)return;if(h.value=J/1e3,!Ce.size){R.lon+=U.lon*oe,R.lat=Dt(R.lat+U.lat*oe,-72,78);let ue=Math.exp(-oe*3);U.lon*=ue,U.lat*=ue}let ye=s?1:1-Math.exp(-oe*4.2),q=R.lon-C.lon;C.lon+=q*ye,C.lat=tt(C.lat,R.lat,ye),C.far=tt(C.far,R.far,s?1:1-Math.exp(-oe*2.8)),l.position.copy(Fr(C.lat,C.lon,C.far)),l.up.set(0,1,0),l.lookAt(0,0,0),l.updateMatrixWorld(),p.value.copy(l.position),S.value=tt(15,8,lt(1.4,4,C.far)),g.uniforms.drawn.value=Math.min(1,g.uniforms.drawn.value+oe/1.6),a.render(o,l),((se=(se+1)%2)===0||s)&&Ie()}let Ce=new Map,Qe=0,Oe=0,He=()=>(C.far-1)/V*2*Math.tan(16*It)/It;i.addEventListener("pointerdown",J=>{i.setPointerCapture?.(J.pointerId),Ce.set(J.pointerId,[J.clientX,J.clientY]),Ce.size===1&&(Qe=0),Oe=0,U.lat=U.lon=0,d=90}),i.addEventListener("pointermove",J=>{let oe=Ce.get(J.pointerId);if(!oe)return;let ye=J.clientX-oe[0],q=J.clientY-oe[1];if(Ce.set(J.pointerId,[J.clientX,J.clientY]),Qe+=Math.abs(ye)+Math.abs(q),d=90,Ce.size===1){let ue=He(),ce=Math.max(.3,Math.cos(R.lat*It));R.lon-=ye*ue/ce,R.lat=Dt(R.lat+q*ue,-72,78),C.lon=tt(C.lon,R.lon,.7),C.lat=tt(C.lat,R.lat,.7),U.lon=-(ye*ue)/ce*22,U.lat=q*ue*22}else{let[ue,ce]=[...Ce.values()],Me=Math.hypot(ue[0]-ce[0],ue[1]-ce[1]);Oe&&ae(Oe/Me),Oe=Me}});let Je=J=>{if(!Ce.delete(J.pointerId)||(Oe=0,d=90,J.type!=="pointerup"||Qe>9||Ce.size))return;let oe=-1,ye=1e9,q=Math.acos(Dt(1/C.far)),ue=l.position.clone().normalize();if(A.forEach((ce,Me)=>{if(ce.angleTo(ue)>q)return;let[Te,Ge]=me(ce),I=Math.hypot(Te-J.clientX,Ge-J.clientY);I<ye&&(ye=I,oe=Me)}),ye>40){if(F.setFromCamera(new ve(J.clientX/B*2-1,1-J.clientY/V*2),l),!F.ray.intersectSphere(z,H))return;let ce=1e9;A.forEach((Me,Te)=>{let Ge=Me.angleTo(H);Ge<ce&&(ce=Ge,oe=Te)})}oe>=0&&r(oe)};i.addEventListener("pointerup",Je),i.addEventListener("pointercancel",Je);function ae(J){R.far=Dt(1+(R.far-1)*J,1.32,fe*1.7),d=90}return i.addEventListener("wheel",J=>{J.preventDefault(),ae(Math.exp(Dt(J.deltaY,-120,120)*.0016))},{passive:!1}),addEventListener("resize",()=>{k&&xe()}),{zoom:ae,select(J,oe){te=J,E.value=J,D(J),d=90,U.lat=U.lon=0,R.lat=Dt(t[J][1],-60,66),R.lon=C.lon+((t[J][2]-C.lon)%360+540)%360-180,oe&&(R.far=Math.min(R.far,B<V?3:2.3))},open(J){k=!0,W=0;let oe=Fr(...bx());f.value.copy(oe).normalize(),xe(),R.far=fe,C.far=s?fe:fe*1.9,C.lon=t[J][2]-(s?0:75),C.lat=12,this.select(J),requestAnimationFrame(Ae)},close(){k=!1}}}var Fe=i=>document.getElementById(i),ji=document.documentElement,ci=matchMedia("(prefers-reduced-motion: reduce)").matches,$d=Math.min(screen.width,innerWidth)<860,Kc=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Gd=(i,e,t)=>{let n=Kc((t-i)/(e-i));return n*n*(3-2*n)},Yc=i=>new Promise(e=>setTimeout(e,i)),jc=ji.dataset.land??"river",wx=jc==="village",Pi=Bd(jc),Zd=0,on=()=>{Zd=performance.now()+1500},vt=Od(Fe("river"),{land:jc,small:$d,calm:ci,logo:AQIM.logo,names:AQIM.names,scales:wx?kd:zd,pages:[1,2,293,294,603,604].map(i=>`/img/page-${i}.webp`),screens:["times","quran","ayah","tasbih","qibla"].map(i=>`/img/${i}.webp`),onload:i=>{Fe("fill").style.setProperty("--k",i),on()}}),Hd=()=>{ji.classList.add("plain"),ji.classList.remove("waiting")};vt?vt.onlost=Hd:Hd();var Jd=[...document.querySelectorAll(".stop")],Kd=[...document.querySelectorAll("#hours a")],Ci=[],Qc=0;function sl(){let i=innerHeight,e=scrollY;Ci=Jd.map(s=>{let r=s.getBoundingClientRect();return[r.top+e,r.bottom+e-i]}),Qc=Fe("more").getBoundingClientRect().top+e;let t=Fe("ring").getBoundingClientRect(),n=Fe("isha").firstElementChild.getBoundingClientRect();vt?.nameAt(t.left+t.width/2,t.top-n.top+t.height/2,t.width/2)}function eh(i){let e=0;for(;e<Ci.length-1&&i>=Ci[e+1][0];)e++;let[t,n]=Ci[e];if(i<=n||e===Ci.length-1)return e+(Kc((i-t)/Math.max(1,n-t))-(e?.5:0))*(e?.07:.041);let s=(i-n)/(Ci[e+1][0]-n),r=e+(e?.035:.041),a=e+1-.035;return r+(a-r)*(s*s*(3-2*s)*.55+s*.45)}var zr=!1,an=0,Or=0,Vc=0,nl=0,Wd=0,Xd=-1,Gc=0;function jd(i){if(requestAnimationFrame(jd),document.hidden){Or=0;return}let e=Or?Math.min(.05,(i-Or)/1e3):1/60,t=i-Or;Or=i,Vc||=i;let n=eh(scrollY);if(an=ci?Math.round(n):an+(n-an)*(1-Math.exp(-e*5.5)),!(scrollY>Qc+innerHeight*.1||!vt||zr)&&(!ci||i<Zd)){if(Pi.playing){Gc-=e;let r=Pi.level();Gc<0&&r>.08&&(Gc=.42-r*.2,vt.call(r))}vt.frame(an,ci?12:(i-Vc)/1e3+4,e),i-Vc>2500&&t<200&&(nl=nl*.94+t*.06,++Wd>70&&nl>27&&(Wd=0,nl=16,vt.lighten()))}$c(n)}function $c(i){let e=Math.round(ci?i:an);if(Jd.forEach((t,n)=>{let s=Math.abs((ci?i:an)-n),r=1-Gd(.06,.34,s),a=t.firstElementChild;t.seen!==r&&(t.seen=r,a.style.opacity=r,a.style.visibility=r?"visible":"hidden")}),Math.abs(an-4)<.5&&vt){let t=1-Gd(.05,.25,Math.abs(an-4));[...Fe("lamps").children].forEach((n,s)=>{let r=vt.lampAt(s);n.style.transform=`translate(${r.x}px,${r.y}px) translate(-50%,-100%)`,n.style.opacity=t})}Fe("lamps").style.visibility=Math.abs(an-4)<.3?"visible":"hidden",e!==Xd&&(Xd=e,Kd.forEach((t,n)=>{n===e?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current")}),ji.dataset.at=e),ji.classList.toggle("past",scrollY>Qc-innerHeight*.4)}addEventListener("scroll",on,{passive:!0});addEventListener("resize",()=>{sl(),vt?.resize(),on()});new ResizeObserver(sl).observe(document.body);sl();an=eh(scrollY);{let i=null;addEventListener("pointermove",e=>{vt&&(e.pointerType==="mouse"&&vt.aim(e.clientX,e.clientY),(!i||Math.hypot(e.clientX-i[0],e.clientY-i[1])>14)&&(i=[e.clientX,e.clientY],ci||vt.touch(...i,!1)))},{passive:!0}),addEventListener("pointerdown",e=>{!vt||e.target.closest("button,a,select,summary,dialog,#more")||(vt.touch(e.clientX,e.clientY,!0)&&Pi.drop(!0),on())},{passive:!0})}Kd.forEach((i,e)=>i.addEventListener("click",t=>{t.preventDefault(),scrollTo({top:e?(Ci[e][0]+Ci[e][1])/2:0,behavior:ci?"auto":"smooth"})}));vt?.step((i,e)=>Pi.step(i,e));Fe("water").addEventListener("click",()=>{Pi.water(!Pi.flows),Fe("water").setAttribute("aria-pressed",String(Pi.flows))});var Ax=["\u0627\u0644\u0641\u062C\u0631","\u0627\u0644\u0638\u0647\u0631","\u0627\u0644\u0639\u0635\u0631","\u0627\u0644\u0645\u063A\u0631\u0628","\u0627\u0644\u0639\u0634\u0627\u0621"],rn=ks.cities,Tx=ks.zones.indexOf(Intl.DateTimeFormat().resolvedOptions().timeZone),In=Math.max(0,rn.findIndex(i=>i[3]===Tx)),Zc=null,th=(i,e,t=In)=>e===1&&new Date((i+rn[t][2]*4)*6e4).getUTCDay()===5?"\u0627\u0644\u062C\u0645\u0639\u0629":Ax[e],Qd=(i,e=In)=>new Date(i*6e4).toLocaleTimeString("ar-EG-u-nu-latn",{timeZone:ks.zones[rn[e][3]],hour:"numeric",minute:"2-digit"});function ef(i,e){let{next:t,today:n}=Vs.around(rn[i],Date.now()/6e4);e.replaceChildren(...n.map((s,r)=>{let a=document.createElement("li");return a.textContent=th(s,r,i),a.append(Object.assign(document.createElement("b"),{textContent:Qd(s,i)})),Math.abs(s-t.at)<1&&(a.className="on"),a}))}function tf(){let{next:i}=Vs.around(rn[In],Date.now()/6e4);Zc=i,Fe("which").textContent=th(i.at,i.prayer),ef(In,Fe("five")),sf()}var nf=!1;function sf(){if(!nf||!vt)return;let{today:i}=Vs.around(rn[In],Date.now()/6e4);vt.write(i.map((e,t)=>[th(e,t),Qd(e)])),on()}function rf(i){In=i,Fe("chosen").textContent=rn[i][0];let e=Vs.qibla(rn[i]);Fe("needle").style.transform=`rotate(${e}deg)`,Fe("bearing").textContent=i===0?"\u0623\u0646\u062A \u0641\u064A \u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629\u060C \u0648\u0627\u0644\u0643\u0639\u0628\u0629 \u0623\u0645\u0627\u0645\u0643":`\u0627\u0644\u0642\u0628\u0644\u0629 \u0639\u0644\u0649 ${Math.round(e)} \u062F\u0631\u062C\u0629 \u0645\u0646 \u0627\u0644\u0634\u0645\u0627\u0644`,tf(),af()}function af(){let i=Math.ceil(Zc.at*60-Date.now()/1e3);i<=0&&(tf(),i=Math.ceil(Zc.at*60-Date.now()/1e3));let e=t=>String(t).padStart(2,"0");Fe("clock").textContent=`${Math.floor(i/3600)}:${e(Math.floor(i/60)%60)}:${e(i%60)}`}rf(In);{let i=Fe("planet"),e=Fe("found"),t=Fe("find"),n=c=>c.replace(/[\u064b-\u0652]/g,"").replace(/[أإآ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A"),s=([,c,u])=>{let f=Math.PI/180,h=Math.sin(c*f)*Math.sin(21.4225*f)+Math.cos(c*f)*Math.cos(21.4225*f)*Math.cos((u-39.8262)*f);return Math.round(6371*Math.acos(Math.min(1,h)))},r=null,a=In,o=(c,u)=>{a=c,Fe("there").textContent=rn[c][0],Fe("toward").textContent=c===0?"\u0647\u0646\u0627 \u0627\u0644\u0643\u0639\u0628\u0629\u060C \u0642\u0628\u0644\u0629 \u0627\u0644\u0645\u0633\u0644\u0645\u064A\u0646":`\u0627\u0644\u0642\u0628\u0644\u0629 \u0639\u0644\u0649 ${Math.round(Vs.qibla(rn[c]))} \u062F\u0631\u062C\u0629 \u0645\u0646 \u0627\u0644\u0634\u0645\u0627\u0644\u060C \u0648\u0627\u0644\u0643\u0639\u0628\u0629 \u0639\u0644\u0649 \u0628\u064F\u0639\u062F ${s(rn[c])} \u0643\u0645`,ef(c,Fe("theirs")),Fe("settle").textContent=c===In?"\u0647\u0630\u0647 \u0645\u062F\u064A\u0646\u062A\u064A":"\u0627\u062E\u062A\u0631 \u0647\u0630\u0647 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",r?.select(c,u)};Fe("city").addEventListener("click",()=>{i.showModal(),zr=!0,r??=Vd(Fe("globe"),Fe("labels"),{cities:rn,small:$d,calm:ci,picked:c=>o(c)}),t.value="",e.hidden=!0,r?.open(In),o(In),matchMedia("(hover:none)").matches||t.focus()});let l=()=>{let c=n(t.value.trim()),u=h=>h===c||h===`\u0627\u0644${c}`?0:h.startsWith(`\u0627\u0644${c}`)||h.startsWith(c)?1:2,f=c?rn.map((h,p)=>[n(h[0]),p]).filter(([h])=>h.includes(c)).sort((h,p)=>u(h[0])-u(p[0])||h[1]-p[1]).slice(0,8):[];e.hidden=!c,e.replaceChildren(...f.length?f.map(([,h])=>{let p=document.createElement("li"),v=Object.assign(document.createElement("button"),{type:"button",textContent:rn[h][0]});return v.addEventListener("click",()=>{t.value="",e.hidden=!0,o(h,!0),t.blur()}),p.append(v),p}):[Object.assign(document.createElement("li"),{textContent:"\u0644\u064A\u0633\u062A \u0641\u064A \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u0627\u0644\u0645\u0633 \u0623\u0642\u0631\u0628 \u0645\u062F\u064A\u0646\u0629 \u0625\u0644\u064A\u0643."})])};t.addEventListener("input",l),t.addEventListener("keydown",c=>{c.key==="Enter"&&(c.preventDefault(),e.querySelector("button")?.click())}),Fe("settle").addEventListener("click",()=>{rf(a),i.close()}),Fe("land").addEventListener("click",()=>i.close()),Fe("closer").addEventListener("click",()=>r?.zoom(.62)),Fe("farther").addEventListener("click",()=>r?.zoom(1.6)),i.addEventListener("close",()=>{zr=!1,r?.close(),on()})}for(let i of document.querySelectorAll("[data-how]"))i.addEventListener("click",()=>{let e=Fe(`how-${i.dataset.how}`);e.showModal(),e.scrollTop=0});for(let i of document.querySelectorAll("[data-close]"))i.addEventListener("click",()=>i.closest("dialog").close());for(let i of document.querySelectorAll(".how-it"))i.addEventListener("click",e=>{e.target===i&&i.close()});setInterval(af,1e3);Fe("hear").addEventListener("click",()=>Pi.adhan(i=>{Fe("hear").textContent=i?"\u0623\u0648\u0642\u0641 \u0627\u0644\u0623\u0630\u0627\u0646":"\u0627\u0633\u0645\u0639 \u0627\u0644\u0623\u0630\u0627\u0646"}));var Ex=["\u0627\u0644\u0641\u0627\u062A\u062D\u0629 \u0648\u0623\u0648\u0644 \u0627\u0644\u0628\u0642\u0631\u0629","\u0622\u062E\u0631 \u0627\u0644\u0625\u0633\u0631\u0627\u0621 \u0648\u0623\u0648\u0644 \u0627\u0644\u0643\u0647\u0641","\u0645\u0646 \u0627\u0644\u0643\u0627\u0641\u0631\u0648\u0646 \u0625\u0644\u0649 \u0627\u0644\u0646\u0627\u0633"],Hc=[1,2,293,294,603,604],Ki=0,Ei=0;function of(i){i<0||i>2||vt&&!vt.turn(i)||(Ki=i,Fe("where").textContent=Ex[Ki],Fe("before").disabled=Ki===0,Fe("after").disabled=Ki===2,on())}Fe("before").addEventListener("click",()=>of(Ki-1));Fe("after").addEventListener("click",()=>of(Ki+1));Fe("before").disabled=!0;var Br=Fe("reader");function nh(i){Ei=Kc(i,0,5),Fe("sheet").src=`/img/page-${Hc[Ei]}.webp`,Fe("sheet").alt=`\u0627\u0644\u0635\u0641\u062D\u0629 ${Hc[Ei]} \u0645\u0646 \u0645\u0635\u062D\u0641 \u0627\u0644\u062A\u0637\u0628\u064A\u0642`,Fe("word").hidden=Hc[Ei]!==293,Fe("sense").hidden=!0,Fe("word").setAttribute("aria-expanded","false"),Fe("prev").disabled=Ei===0,Fe("next").disabled=Ei===5}Fe("enlarge").addEventListener("click",()=>{nh(Ki*2),Br.showModal()});Fe("prev").addEventListener("click",()=>nh(Ei-1));Fe("next").addEventListener("click",()=>nh(Ei+1));Fe("shut").addEventListener("click",()=>Br.close());Br.addEventListener("click",i=>{i.target===Br&&Br.close()});Fe("word").addEventListener("click",()=>{Fe("sense").hidden=!Fe("sense").hidden,Fe("word").setAttribute("aria-expanded",String(!Fe("sense").hidden))});var il=AQIM.adhkar.map(()=>0),Ri=2,Cx=i=>i===1?"\u0645\u0631\u0629":i===2?"\u0645\u0631\u062A\u0627\u0646":i<=10?"\u0645\u0631\u0627\u062A":"\u0645\u0631\u0629";function lf(){let i=AQIM.adhkar[Ri][4],e=i-il[Ri];Fe("rest").textContent=e||"\u2713",Fe("tell").textContent=e?e===i?`${Cx(e)}\u060C \u0627\u0644\u0645\u0633 \u0644\u062A\u0639\u062F\u0651`:"\u0628\u0642\u064A":"\u062A\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647",Fe("bead").setAttribute("aria-label",e?`\u0633\u0628\u0651\u062D\u060C \u0628\u0642\u064A ${e}`:"\u062A\u0645\u0651\u060C \u0627\u0628\u062F\u0623 \u0645\u0646 \u062C\u062F\u064A\u062F")}function cf(i){Ri=i;let[,,,e,,t]=AQIM.adhkar[i];Fe("text").textContent=e,Fe("text").classList.toggle("long",e.length>90),Fe("note").textContent=t,Fe("door").value=i,lf()}Fe("door").append(...AQIM.adhkar.map(([,i],e)=>new Option(i,e)));Fe("door").addEventListener("change",()=>cf(+Fe("door").value));Fe("bead").addEventListener("click",()=>{il[Ri]=(il[Ri]+1)%(AQIM.adhkar[Ri][4]+1),navigator.vibrate?.(il[Ri]===AQIM.adhkar[Ri][4]?60:12),vt?.count(),lf(),on()});cf(2);var qd=[{to:"\u062E\u0627\u0644\u062F",text:"\u0643\u0645 \u0628\u0642\u064A \u0644\u0643 \u0645\u0646 \u0648\u0631\u062F\u0643\u061F",by:"\u062E\u0627\u0644\u062F",back:"\u0635\u0641\u062D\u062A\u0627\u0646\u060C \u0633\u0623\u062A\u0645\u0651\u0647\u0645\u0627 \u0627\u0644\u0622\u0646 \u0625\u0646 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647",then:"\u0623\u062A\u0645\u0645\u062A\u0647 \u0648\u0627\u0644\u062D\u0645\u062F \u0644\u0644\u0647",ends:!0},{to:"\u0623\u062D\u0645\u062F",text:"\u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647 \u0641\u064A\u0643",by:"\u0623\u062D\u0645\u062F",back:"\u0648\u0641\u064A\u0643 \u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647"},{to:"\u0627\u0644\u062C\u0645\u064A\u0639",text:"\u0646\u0628\u062F\u0623 \u0633\u0648\u0631\u0629 \u0627\u0644\u0643\u0647\u0641 \u0645\u0639\u064B\u0627 \u064A\u0648\u0645 \u0627\u0644\u062C\u0645\u0639\u0629\u061F",by:"\u0623\u062D\u0645\u062F",back:"\u0646\u0639\u0645\u060C \u0628\u0639\u062F \u0627\u0644\u0641\u062C\u0631 \u0625\u0646 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647"}],Wc=Fe("talk"),Xc=(i,...e)=>{let t=document.createElement("p");for(t.className=i,t.append(...e),Wc.append(t);Wc.children.length>3;)Wc.firstElementChild.remove();return t},qc=(i,e)=>Object.assign(document.createElement(i),{textContent:e}),Jc=qd.map(i=>{let e=qc("button",`@${i.to} ${i.text}`);return e.type="button",e.addEventListener("click",async()=>{Jc.forEach(t=>{t.disabled=!0}),i.used=!0,Xc("me",qc("em",`@${i.to}`),` ${i.text}`);for(let t of[i.back,i.then].filter(Boolean)){await Yc(600);let n=Xc("in dots","...");await Yc(1100),n.remove(),Xc("in",qc("b",i.by),t)}i.ends&&(vt?.light(2,1.1),Fe("khalid").classList.add("on"),setTimeout(()=>vt?.everyLamp(),700),on()),Jc.forEach((t,n)=>{t.hidden=!!qd[n].used,t.disabled=!1})}),e});Fe("say").append(...Jc);var li=0,hf=document.fonts?document.fonts.load("40px Names",AQIM.names[0][0]).catch(()=>{}):Promise.resolve(),Yd=document.createElement("canvas").getContext("2d");function uf(i){Yd.font="100px Names";let e=Yd.measureText(i),[t,n,s,r]=[e.actualBoundingBoxLeft,e.actualBoundingBoxRight,e.actualBoundingBoxAscent,e.actualBoundingBoxDescent],a=80/Math.hypot(t+n,s+r);return`<svg viewBox="0 0 100 100" aria-hidden="true"><text font-family="Names" font-size="${(100*a).toFixed(2)}" x="${(50+(t-n)/2*a).toFixed(2)}" y="${(50+(s-r)/2*a).toFixed(2)}" direction="ltr">${i}</text></svg>`}function Gs(i){li=(i+AQIM.names.length)%AQIM.names.length;let[,e,t]=AQIM.names[li];Fe("name").textContent=e,Fe("brief").textContent=t,Fe("brief").classList.toggle("long",t.length>170),vt?.choose(li),vt||hf.then(()=>{Fe("ring").innerHTML=uf(AQIM.names[li][0])}),on()}Gs(0);Fe("earlier").addEventListener("click",()=>Gs(li-1));Fe("later").addEventListener("click",()=>Gs(li+1));{let i=Fe("sky"),e=null;i.addEventListener("pointerdown",t=>{e=[t.clientX,t.clientY]}),i.addEventListener("pointerup",t=>{if(!e)return;let n=t.clientX-e[0],s=t.clientY-e[1];e=null,Math.abs(n)>40&&Math.abs(n)>Math.abs(s)?Gs(li+(n>0?1:-1)):Math.abs(n)+Math.abs(s)<12&&Gs(li+1)}),Fe("all").addEventListener("click",async()=>{let t=Fe("grid");if(!t.children.length){await hf;let n=(s,r)=>Object.assign(document.createElement(s),{textContent:r});t.append(...AQIM.names.map(([s,r,a],o)=>{let l=document.createElement("li"),c=document.createElement("button"),u=document.createElement("i");return u.innerHTML=uf(s),c.type="button",c.append(u,n("b",r),n("span",a)),c.addEventListener("click",()=>{Fe("names").close(),Gs(o)}),l.append(c),l}))}Fe("names").showModal(),zr=!0,t.children[li].scrollIntoView({block:"center"})}),Fe("names").addEventListener("close",()=>{zr=!1,on()})}if(vt){requestAnimationFrame(jd);let i=document.fonts?Promise.all([document.fonts.load("40px Ruqaa","\u0627\u0644\u0638\u0647\u0631"),document.fonts.load("600 40px Alexandria","\u0635 \u0645 12:34"),document.fonts.load("40px Names",AQIM.names[0][0])]).catch(()=>{}):Promise.resolve();vt.ready.then(async()=>{await Promise.race([i,Yc(4e3)]),nf=!0,sf(),vt.letters(),sl(),on(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),ji.classList.remove("waiting");for(let e of[1,2,3,4,5])await vt.ask(e).then(on);await vt.rest(),on()}),setTimeout(()=>ji.classList.remove("waiting"),15e3)}else addEventListener("scroll",()=>requestAnimationFrame(()=>{an=eh(scrollY),$c(an)}),{passive:!0}),$c(an);location.hash==="#debug"&&(window.aqim={world:vt,go:i=>{an=i}});})();
