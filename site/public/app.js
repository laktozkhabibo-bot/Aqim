(()=>{var Wh=0,Bl=1,Xh=2;var mr=1,qh=2,ws=3,xi=0,Ht=1,Ft=2,Kn=0,As=1,pn=2,zl=3,kl=4,Za=5;var qi=100,Yh=101,Zh=102,$h=103,Jh=104,$a=200,Kh=201,Qh=202,jh=203,Vl=204,Gl=205,eu=206,tu=207,Ja=208,nu=209,iu=210,su=211,ru=212,au=213,ou=214,da=0,fa=1,pa=2,ds=3,ma=4,ga=5,va=6,xa=7,Hl=0,lu=1,cu=2,jt=0,Wl=1,Xl=2,ql=3,Yl=4,Zl=5,$l=6,Jl=7;var Kl=300,Qn=301,_i=302,gr=303,vr=304,Oi=1e3,Pn=1001,_a=1002,At=1003,Ka=1004;var Ql=1005;var xt=1006,hu=1007;var jn=1008;var hn=1009,jl=1010,ec=1011,Ts=1012,Qa=1013,wn=1014,un=1015,$t=1016,ja=1017,eo=1018,Yi=1020,tc=35902,nc=35899,ic=1021,sc=1022,An=1023,Ln=1026,Bn=1027,to=1028,no=1029,yi=1030,io=1031;var so=1033,xr=33776,_r=33777,yr=33778,Mr=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,Sr=37490,mo=37491,go=37808,vo=37809,xo=37810,_o=37811,yo=37812,Mo=37813,So=37814,bo=37815,wo=37816,Ao=37817,To=37818,Eo=37819,Co=37820,Ro=37821,Po=36492,Io=36494,Lo=36495,No=36283,Do=36284,br=36285,Uo=36286;var Ys=2300,ya=2301,ca=2302,El=2303,Cl=2400,Rl=2401,Pl=2402;var uu=3200;var rc=0,du=1,ei="",Vt="srgb",Yn="srgb-linear",Zs="linear",mt="srgb";var ha=7680;var fu=519,pu=512,mu=513,gu=514,ac=515,vu=516,xu=517,oc=518,lc=519,_u=35044;var cc="300 es",fn=2e3,$s=2001;function sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var rf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rf.Float16Array=Float16Array);function af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yu(){let i=fs("canvas");return i.style.display="block",i}var ah={},ps=null;function hc(...i){let e="THREE."+i.shift();ps?ps("log",e,...i):console.log(e,...i)}function Mu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Mu(i);let e="THREE."+i.shift();if(ps)ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=Mu(i);let e="THREE."+i.shift();if(ps)ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function In(...i){let e=i.join(" ");e in ah||(ah[e]=!0,Ze(...i))}function Su(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bu={[da]:da,[pa]:va,[ma]:ma,[ds]:ga,[fa]:fa,[va]:pa,[xa]:xa,[ga]:ds},Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,Ma=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function of(i,e){return(i%e+e)%e}function nl(i,e,t){return(1-t)*i+t*e}function Fo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var de=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==m||h!==v){let d=l*u+c*m+h*v+f*_;d<0&&(u=-u,m=-m,v=-v,_=-_,d=-d);let p=1-o;if(d<.9995){let y=Math.acos(d),T=Math.sin(y);p=Math.sin(p*y)/T,o=Math.sin(o*y)/T,l=l*p+u*o,c=c*p+m*o,h=h*p+v*o,f=f*p+_*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+v*o,f=f*p+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+h*f+l*m-c*u,e[t+1]=l*v+h*u+c*f-o*m,e[t+2]=c*v+h*m+o*u-l*f,e[t+3]=h*v-o*f-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f+u*m*v;break;case"YZX":this._x=u*h*f+c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f-u*m*v;break;case"XZY":this._x=u*h*f-c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f+u*m*v;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new U,oh=new Dn,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],v=n[8],_=s[0],d=s[3],p=s[6],y=s[1],T=s[4],b=s[7],C=s[2],A=s[5],g=s[8];return r[0]=a*_+o*y+l*C,r[3]=a*d+o*T+l*A,r[6]=a*p+o*b+l*g,r[1]=c*_+h*y+f*C,r[4]=c*d+h*T+f*A,r[7]=c*p+h*b+f*g,r[2]=u*_+m*y+v*C,r[5]=u*d+m*T+v*A,r[8]=u*p+m*b+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,v=t*f+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sl=new Qe,lh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hf(){let i={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yn]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var at=hf();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,Sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=fs("canvas")),Ji.width=e.width,Ji.height=e.height;let s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uf=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var df=0,al=new U,Zt=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=xt,a=jn,o=An,l=hn,c=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Es(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oi:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oi:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Kl;Zt.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],v=l[9],_=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(v-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(v+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(m+1)/2,C=(p+1)/2,A=(h+u)/4,g=(f+_)/4,S=(v+d)/4;return T>b&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=g/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=S/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((d-v)*(d-v)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-v)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Js=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,m,v,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,m,v,_,d)}set(e,t,n,s,r,a,o,l,c,h,f,u,m,v,_,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=v,p[11]=_,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*f,v=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+v*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*f,v=c*h,_=c*f;t[0]=u+_*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-v,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*f,v=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*f,v=o*h,_=o*f;t[0]=l*h,t[4]=v*c-m,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=v*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*f+v,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,m=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=m*f-v,t[2]=v*f-m,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(n,sn),si.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(n,sn)),si.normalize(),Nr.crossVectors(sn,si),s[0]=si.x,s[4]=Nr.x,s[8]=sn.x,s[1]=si.y,s[5]=Nr.y,s[9]=sn.y,s[2]=si.z,s[6]=Nr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],v=n[2],_=n[6],d=n[10],p=n[14],y=n[3],T=n[7],b=n[11],C=n[15],A=s[0],g=s[4],S=s[8],N=s[12],E=s[1],R=s[5],z=s[9],L=s[13],B=s[2],V=s[6],H=s[10],F=s[14],G=s[3],k=s[7],X=s[11],ne=s[15];return r[0]=a*A+o*E+l*B+c*G,r[4]=a*g+o*R+l*V+c*k,r[8]=a*S+o*z+l*H+c*X,r[12]=a*N+o*L+l*F+c*ne,r[1]=h*A+f*E+u*B+m*G,r[5]=h*g+f*R+u*V+m*k,r[9]=h*S+f*z+u*H+m*X,r[13]=h*N+f*L+u*F+m*ne,r[2]=v*A+_*E+d*B+p*G,r[6]=v*g+_*R+d*V+p*k,r[10]=v*S+_*z+d*H+p*X,r[14]=v*N+_*L+d*F+p*ne,r[3]=y*A+T*E+b*B+C*G,r[7]=y*g+T*R+b*V+C*k,r[11]=y*S+T*z+b*H+C*X,r[15]=y*N+T*L+b*F+C*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],m=e[14],v=e[3],_=e[7],d=e[11],p=e[15],y=l*m-c*u,T=o*m-c*f,b=o*u-l*f,C=a*m-c*h,A=a*u-l*h,g=a*f-o*h;return t*(_*y-d*T+p*b)-n*(v*y-d*C+p*A)+s*(v*T-_*C+p*g)-r*(v*b-_*A+d*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],m=e[11],v=e[12],_=e[13],d=e[14],p=e[15],y=t*o-n*a,T=t*l-s*a,b=t*c-r*a,C=n*l-s*o,A=n*c-r*o,g=s*c-r*l,S=h*_-f*v,N=h*d-u*v,E=h*p-m*v,R=f*d-u*_,z=f*p-m*_,L=u*p-m*d,B=y*L-T*z+b*R+C*E-A*N+g*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(o*L-l*z+c*R)*V,e[1]=(s*z-n*L-r*R)*V,e[2]=(_*g-d*A+p*C)*V,e[3]=(u*A-f*g-m*C)*V,e[4]=(l*E-a*L-c*N)*V,e[5]=(t*L-s*E+r*N)*V,e[6]=(d*b-v*g-p*T)*V,e[7]=(h*g-u*b+m*T)*V,e[8]=(a*z-o*E+c*S)*V,e[9]=(n*E-t*z-r*S)*V,e[10]=(v*A-_*b+p*y)*V,e[11]=(f*b-h*A-m*y)*V,e[12]=(o*N-a*R-l*S)*V,e[13]=(t*R-n*N+s*S)*V,e[14]=(_*T-v*C-d*y)*V,e[15]=(h*C-f*T+u*y)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,v=r*f,_=a*h,d=a*f,p=o*f,y=l*c,T=l*h,b=l*f,C=n.x,A=n.y,g=n.z;return s[0]=(1-(_+p))*C,s[1]=(m+b)*C,s[2]=(v-T)*C,s[3]=0,s[4]=(m-b)*A,s[5]=(1-(u+p))*A,s[6]=(d+y)*A,s[7]=0,s[8]=(v+T)*g,s[9]=(d-y)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);let c=1/a,h=1/o,f=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,t.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),v,_;if(l)v=r/(a-r),_=a*r/(a-r);else if(o===fn)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===$s)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),v,_;if(l)v=1/(a-r),_=a/(a-r);else if(o===fn)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===$s)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new U,vn=new gt,ff=new U(0,0,0),pf=new U(1,1,1),si=new U,Nr=new U,sn=new U,hh=new gt,uh=new Dn,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mf=0,dh=new U,Qi=new Dn,Vn=new gt,Dr=new U,Bs=new U,gf=new U,vf=new Dn,fh=new U(1,0,0),ph=new U(0,1,0),mh=new U(0,0,1),gh={type:"added"},xf={type:"removed"},ji={type:"childadded",child:null},ol={type:"childremoved",child:null},ll=!0,cl=!0,on=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new li,n=new Dn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Qe}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=ll,this.matrixWorldAutoUpdate=cl,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Bs,Dr,this.up):Vn.lookAt(Dr,Bs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),ji.child=e,this.dispatchEvent(ji),ji.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl=e}};on.DEFAULT_UP=new U(0,1,0);var Ut=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},_f={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let d=t.getJointPose(_,n),p=this._getHandJoint(c,_);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},Li={h:0,s:0,l:0};function hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=of(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hl(a,r,e+1/3),this.g=hl(a,r,e),this.b=hl(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=wu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return at.workingToColorSpace(Yt.copy(this),e),Math.round(it(Yt.r*255,0,255))*65536+Math.round(it(Yt.g*255,0,255))*256+Math.round(it(Yt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Vt){at.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(Li),xn.s===0&&(xn.h=Li.h),Li.s===0&&(Li.h=xn.h);let n=nl(xn.h,Li.h,t),s=nl(xn.s,Li.s,t),r=nl(xn.l,Li.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new ot;ot.NAMES=wu;var ci=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new U,Gn=new U,ul=new U,Hn=new U,es=new U,ts=new U,vh=new U,dl=new U,fl=new U,pl=new U,ml=new dt,gl=new dt,vl=new dt,Ks=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Gn.subVectors(n,t),ul.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(Gn),l=_n.dot(ul),c=Gn.dot(Gn),h=Gn.dot(ul),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,v=(a*h-o*l)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ml.setScalar(0),gl.setScalar(0),vl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Gn.subVectors(e,t),_n.cross(Gn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),_n.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ts.subVectors(r,n),dl.subVectors(e,n);let l=es.dot(dl),c=ts.dot(dl);if(l<=0&&c<=0)return t.copy(n);fl.subVectors(e,s);let h=es.dot(fl),f=ts.dot(fl);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(es,a);pl.subVectors(e,r);let m=es.dot(pl),v=ts.dot(pl);if(v>=0&&m<=v)return t.copy(r);let _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(ts,o);let d=h*v-m*f;if(d<=0&&f-h>=0&&m-v>=0)return vh.subVectors(r,s),o=(f-h)/(f-h+(m-v)),t.copy(s).addScaledVector(vh,o);let p=1/(d+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zs),Fr.subVectors(this.max,zs),ns.subVectors(e.a,zs),is.subVectors(e.b,zs),ss.subVectors(e.c,zs),!xl(yf,ns,is,ss,Fr)))return!1;ri.subVectors(is,ns),ai.subVectors(ss,is),Ni.subVectors(ns,ss);let t=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Ni.z,Ni.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Ni.z,0,-Ni.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Ni.y,Ni.x,0];return xl(t,ns,is,ss,Fr)?(Or.crossVectors(ri,ai),t=[Or.x,Or.y,Or.z],xl(t,ns,is,ss,Fr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wn=[new U,new U,new U,new U,new U,new U,new U,new U],yn=new U,Ur=new Un,ns=new U,is=new U,ss=new U,ri=new U,ai=new U,Ni=new U,zs=new U,Fr=new U,Or=new U,Di=new U,yf=[1,0,0,0,1,0,0,0,1];function xl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=e.dot(Di),c=t.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Lt=new U,Br=new de,Mf=0,ht=class extends Nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cf(e,this.array)}};var Qs=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sf=new Un,ks=new U,_l=new U,Sn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(_l)),this.expandByPoint(ks.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bf=0,dn=new gt,yl=new on,rs=new U,rn=new Un,Vs=new Un,Cn=new U,zr=new U,kr=new U,_t=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?js:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,rn.min),kr.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(rn.min,Vs.min),kr.addVectors(rn.max,Vs.max),rn.expandByPoint(zr),rn.expandByPoint(kr)):(rn.expandByPoint(Vs.min),rn.expandByPoint(Vs.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(e,c),Cn.add(rs)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new U,l[N]=new U;let h=new U,f=new U,u=new U,m=new de,v=new de,_=new de,d=new U,p=new U;function y(N,E,R){c[N]=c[E]=c[R]=1,h.fromBufferAttribute(n,N),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),m.fromBufferAttribute(r,N),v.fromBufferAttribute(r,E),_.fromBufferAttribute(r,R),f.sub(h),u.sub(h),v.sub(m),_.sub(m);let z=1/(v.x*_.y-_.x*v.y);isFinite(z)&&(d.copy(f).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(z),p.copy(u).multiplyScalar(v.x).addScaledVector(f,-_.x).multiplyScalar(z),o[N].add(d),o[E].add(d),o[R].add(d),l[N].add(p),l[E].add(p),l[R].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,E=T.length;N<E;++N){let R=T[N],z=R.start,L=R.count;for(let B=z,V=Math.min(e.count,z+L);B<V;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new U,C=new U,A=new U,g=new U;function S(N){A.fromBufferAttribute(s,N),g.copy(A);let E=o[N];b.copy(E),b.sub(A.multiplyScalar(A.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),C.crossVectors(g,E);let z=C.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,z)}for(let N=0,E=n.count;N<E;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),_=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,v=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)u[v++]=c[m++]}return new ht(u,h,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=e(u,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ml=new U,wf=new U,Af=new Qe,an=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ml.subVectors(n,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Af.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tf=0,hi=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=As,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Gl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new an().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xn=new U,Sl=new U,Vr=new U,Gr=new U,xs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Gr.dot(this.direction),l=-Gr.dot(Vr),c=Gr.lengthSq(),h=Math.abs(1-a*a),f,u,m,v;if(h>0)if(f=a*l-o,u=a*o-l,v=r*h,f>=0)if(u>=-v)if(u<=v){let _=1/h;f*=_,u*=_,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sl).addScaledVector(Vr,u),m}intersectSphere(e,t){if(e.radius<0)return null;Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,m=e.z-a.z,v=t.x-a.x,_=t.y-a.y,d=t.z-a.z,p=n.x-a.x,y=n.y-a.y,T=n.z-a.z,b=Math.abs(l),C=Math.abs(c),A=Math.abs(h),g,S,N,E,R,z,L,B,V,H,F,G;if(b>=C&&b>=A?(N=l,z=f,V=v,G=p,l>=0?(g=c,S=h,E=u,R=m,L=_,B=d,H=y,F=T):(g=h,S=c,E=m,R=u,L=d,B=_,H=T,F=y)):C>=A?(N=c,z=u,V=_,G=y,c>=0?(g=h,S=l,E=m,R=f,L=d,B=v,H=T,F=p):(g=l,S=h,E=f,R=m,L=v,B=d,H=p,F=T)):(N=h,z=m,V=d,G=T,h>=0?(g=l,S=c,E=f,R=u,L=v,B=_,H=p,F=y):(g=c,S=l,E=u,R=f,L=_,B=v,H=y,F=p)),N===0)return null;let k=g/N,X=S/N,ne=1/N,ue=E-k*z,fe=R-X*z,J=L-k*V,ye=B-X*V,me=H-k*G,Ne=F-X*G,Me=me*ye-Ne*J,Re=ue*Ne-fe*me,Je=J*fe-ye*ue;if(s){if(Me<0||Re<0||Je<0)return null}else if((Me<0||Re<0||Je<0)&&(Me>0||Re>0||Je>0))return null;let Le=Me+Re+Je;if(Le===0)return null;let Ve=ne*(Me*z+Re*V+Je*G);return(Le>0?Ve<0:Ve>0)?null:this.at(Ve/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Aa=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xh=new gt,Ui=new xs,Hr=new Sn,_h=new U,Wr=new U,Xr=new U,qr=new U,yh=new U,Mh=new U,Sh=new U,Yr=new de,Zr=new de,$r=new de,bl=new dt,Jr=new dt,bh=new U,Kr=new U,Tt=class extends on{constructor(e=new _t,t=new Aa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Jr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(bl.fromBufferAttribute(a[c],t),o?Jr.addScaledVector(bl,f):Jr.addScaledVector(bl.sub(n),f))}n.add(Jr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(Hr.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Hr,_h)===null||Ui.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(xh.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(xh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let d=u[v],p=a[d.materialIndex],y=Math.max(d.start,m.start),T=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let b=y,C=T;b<C;b+=3){let A=o.getX(b),g=o.getX(b+1),S=o.getX(b+2);s=Qr(this,p,e,n,c,h,f,A,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let d=v,p=_;d<p;d+=3){let y=o.getX(d),T=o.getX(d+1),b=o.getX(d+2);s=Qr(this,a,e,n,c,h,f,y,T,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let d=u[v],p=a[d.materialIndex],y=Math.max(d.start,m.start),T=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let b=y,C=T;b<C;b+=3){let A=b,g=b+1,S=b+2;s=Qr(this,p,e,n,c,h,f,A,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=v,p=_;d<p;d+=3){let y=d,T=d+1,b=d+2;s=Qr(this,a,e,n,c,h,f,y,T,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Ef(i,e,t,n,s,r,a,o){let l;if(e.side===Ht?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===xi,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:i}}function Qr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",l,Xr),i.getVertexAttribute("position",c,qr);let h=Ef(i,e,t,n,Wr,Xr,qr,bh);if(h){let f=new U;Ks.getBarycoord(bh,Wr,Xr,qr,f),s&&(i.getVertexAttribute("uv",o,Yr),i.getVertexAttribute("uv",l,Zr),i.getVertexAttribute("uv",c,$r),h.uv=new de().addScaledVector(Yr,f.x).addScaledVector(Zr,f.y).addScaledVector($r,f.z)),r&&(i.getVertexAttribute("uv1",o,Yr),i.getVertexAttribute("uv1",l,Zr),i.getVertexAttribute("uv1",c,$r),h.uv1=new de().addScaledVector(Yr,f.x).addScaledVector(Zr,f.y).addScaledVector($r,f.z)),a&&(i.getVertexAttribute("normal",o,yh),i.getVertexAttribute("normal",l,Mh),i.getVertexAttribute("normal",c,Sh),h.normal=new U().addScaledVector(yh,f.x).addScaledVector(Mh,f.y).addScaledVector(Sh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Ks.getNormal(Wr,Xr,qr,u.normal),h.face=u,h.barycoord=f}return h}var Bi=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=At,h=At,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},as=new gt,wh=new gt,jr=[],Ah=new Un,Cf=new gt,Gs=new Tt,Hs=new Sn,di=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Ah.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(Ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Hs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),wh.multiplyMatrices(n,as),Gs.matrixWorld=wh,Gs.raycast(e,jr);for(let a=0,o=jr.length;a<o;a++){let l=jr[a];l.instanceId=r,l.object=this,t.push(l)}jr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,to,un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fi=new Sn,Rf=new de(.5,.5),ea=new U,zi=class{constructor(e=new an,t=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],v=r[8],_=r[9],d=r[10],p=r[11],y=r[12],T=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,m-h,p-v,C-y).normalize(),s[1].setComponents(c+a,m+h,p+v,C+y).normalize(),s[2].setComponents(c+o,m+f,p+_,C+T).normalize(),s[3].setComponents(c-o,m-f,p-_,C-T).normalize(),n)s[4].setComponents(l,u,d,b).normalize(),s[5].setComponents(c-l,m-u,p-d,C-b).normalize();else if(s[4].setComponents(c-l,m-u,p-d,C-b).normalize(),t===fn)s[5].setComponents(c+l,m+u,p+d,C+b).normalize();else if(t===$s)s[5].setComponents(l,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=Rf.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ea.x=s.normal.x>0?e.max.x:e.min.x,ea.y=s.normal.y>0?e.max.y:e.min.y,ea.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new gt,Ta=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ea=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eh=new gt,Il=new xs,ta=new Sn,na=new U,Fn=class extends on{constructor(e=new _t,t=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;Eh.copy(s).invert(),Il.copy(e.ray).applyMatrix4(Eh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=u,_=m;v<_;v++){let d=c.getX(v);na.fromBufferAttribute(f,d),Ch(na,d,l,s,e,t,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=u,_=m;v<_;v++)na.fromBufferAttribute(f,v),Ch(na,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ch(i,e,t,n,s,r,a){let o=Il.distanceSqToPoint(i);if(o<t){let l=new U;Il.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var er=class extends Zt{constructor(e=[],t=Qn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zn=class extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends Zt{constructor(e,t,n=wn,s,r,a,o=At,l=At,c,h=Ln,f=1){if(h!==Ln&&h!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tr=class extends $n{constructor(e,t=wn,n=Qn,s,r,a=At,o=At,l,c=Ln){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nr=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function v(_,d,p,y,T,b,C,A,g,S,N){let E=b/g,R=C/S,z=b/2,L=C/2,B=A/2,V=g+1,H=S+1,F=0,G=0,k=new U;for(let X=0;X<H;X++){let ne=X*R-L;for(let ue=0;ue<V;ue++){let fe=ue*E-z;k[_]=fe*y,k[d]=ne*T,k[p]=B,c.push(k.x,k.y,k.z),k[_]=0,k[d]=0,k[p]=A>0?1:-1,h.push(k.x,k.y,k.z),f.push(ue/g),f.push(1-X/S),F+=1}}for(let X=0;X<S;X++)for(let ne=0;ne<g;ne++){let ue=u+ne+V*X,fe=u+ne+V*(X+1),J=u+(ne+1)+V*(X+1),ye=u+(ne+1)+V*X;l.push(ue,fe,ye),l.push(fe,J,ye),G+=6}o.addGroup(m,G,N),m+=G,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new gt;for(let m=0;m<=e;m++){let v=m/e;s[m]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(it(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(it(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_s=class extends ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*f+this.aX,c=u*f+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ca=class extends _s{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Rh=new U,Ph=new U,wl=new dc,Al=new dc,Tl=new dc,pi=class extends ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ph.subVectors(s[0],s[1]).add(s[0]),c=Ph);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(h),m);_<1e-4&&(_=1),v<1e-4&&(v=_),d<1e-4&&(d=_),wl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,_,d),Al.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,_,d),Tl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,_,d)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Al.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Tl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(wl.calc(l),Al.calc(l),Tl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ih(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Pf(i,e){let t=1-i;return t*t*e}function If(i,e){return 2*(1-i)*i*e}function Lf(i,e){return i*i*e}function Xs(i,e,t,n){return Pf(i,e)+If(i,t)+Lf(i,n)}function Nf(i,e){let t=1-i;return t*t*t*e}function Df(i,e){let t=1-i;return 3*t*t*i*e}function Uf(i,e){return 3*(1-i)*i*i*e}function Ff(i,e){return i*i*i*e}function qs(i,e,t,n,s){return Nf(i,e)+Df(i,t)+Uf(i,n)+Ff(i,s)}var ir=class extends ln{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends ln{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(e,s.x,r.x,a.x,o.x),qs(e,s.y,r.y,a.y,o.y),qs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sr=class extends ln{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends ln{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rr=class extends ln{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends ln{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y),Xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ih(o,l.x,c.x,h.x,f.x),Ih(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:pi,CubicBezierCurve:ir,CubicBezierCurve3:Ra,EllipseCurve:_s,LineCurve:sr,LineCurve3:Pa,QuadraticBezierCurve:rr,QuadraticBezierCurve3:ar,SplineCurve:or}),La=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ia[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ki=class extends La{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sr(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new rr(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ir(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new _s(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends ki{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ki().fromJSON(s))}return this}};function Of(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Au(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Gf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let m=i[u],v=i[u+1];m<o&&(o=m),v<l&&(l=v),m>h&&(h=m),v>f&&(f=v)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return lr(r,a,t,o,l,c,0),a}function Au(i,e,t,n,s){let r;if(s===jf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Lh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Lh(a/n|0,i[a],i[a+1],r);return r&&ys(r,r.next)&&(hr(r),r=r.next),r}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ys(t,t.next)||wt(t.prev,t,t.next)===0)){if(hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Yf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?zf(i,n,s,r):Bf(i)){e.push(l.i,i.i,c.i),hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=kf(Vi(i),e),lr(i,e,t,n,s,r,2)):a===2&&Vf(i,e,t,n,s,r):lr(Vi(i),e,t,n,s,r,1);break}}}function Bf(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=u&&v.y>=f&&v.y<=m&&Ws(s,o,r,l,a,c,v.x,v.y)&&wt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function zf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,m=Math.min(o,l,c),v=Math.min(h,f,u),_=Math.max(o,l,c),d=Math.max(h,f,u),p=Ll(m,v,e,t,n),y=Ll(_,d,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=p&&b&&b.z<=y;){if(T.x>=m&&T.x<=_&&T.y>=v&&T.y<=d&&T!==s&&T!==a&&Ws(o,h,l,f,c,u,T.x,T.y)&&wt(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=m&&b.x<=_&&b.y>=v&&b.y<=d&&b!==s&&b!==a&&Ws(o,h,l,f,c,u,b.x,b.y)&&wt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=p;){if(T.x>=m&&T.x<=_&&T.y>=v&&T.y<=d&&T!==s&&T!==a&&Ws(o,h,l,f,c,u,T.x,T.y)&&wt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=y;){if(b.x>=m&&b.x<=_&&b.y>=v&&b.y<=d&&b!==s&&b!==a&&Ws(o,h,l,f,c,u,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function kf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ys(n,s)&&Eu(n,t,t.next,s)&&cr(n,s)&&cr(s,n)&&(e.push(n.i,t.i,s.i),hr(t),hr(t.next),t=i=s),t=t.next}while(t!==i);return Vi(t)}function Vf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jf(a,o)){let l=Cu(a,o);a=Vi(a,a.next),l=Vi(l,l.next),lr(a,e,t,n,s,r,0),lr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Au(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($f(c))}s.sort(Hf);for(let r=0;r<s.length;r++)t=Wf(s[r],t);return t}function Hf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Wf(i,e){let t=Xf(i,e);if(!t)return e;let n=Cu(t,i);return Vi(n,n.next),Vi(t,t.next)}function Xf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ys(i,t))return t;do{if(ys(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Tu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);cr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&qf(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function qf(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function Yf(i,e,t,n){let s=i;do s.z===0&&(s.z=Ll(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zf(s)}function Zf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ll(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $f(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Tu(i,e,t,n,s,r,a,o)}function Jf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kf(i,e)&&(cr(i,e)&&cr(e,i)&&Qf(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||ys(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ys(i,e){return i.x===e.x&&i.y===e.y}function Eu(i,e,t,n){let s=sa(wt(i,e,t)),r=sa(wt(i,e,n)),a=sa(wt(t,n,i)),o=sa(wt(t,n,e));return!!(s!==r&&a!==o||s===0&&ia(i,t,e)||r===0&&ia(i,n,e)||a===0&&ia(t,i,n)||o===0&&ia(t,e,n))}function ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sa(i){return i>0?1:i<0?-1:0}function Kf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Eu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function cr(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function Qf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cu(i,e){let t=Nl(i.i,i.x,i.y),n=Nl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lh(i,e,t,n){let s=Nl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dl=class{static triangulate(e,t,n=2){return Of(e,t,n)}},Mn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nh(e),Dh(n,e);let a=e.length;t.forEach(Nh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Dh(n,t[l]);let o=Dl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gi=class i extends _t{constructor(e=new Jn([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ep,T,b=!1,C,A,g,S;if(p){T=p.getSpacedPoints(h),b=!0,u=!1;let ie=p.isCatmullRomCurve3?p.closed:!1;C=p.computeFrenetFrames(h,ie),A=new U,g=new U,S=new U}u||(d=0,m=0,v=0,_=0);let N=o.extractPoints(c),E=N.shape,R=N.holes;!Mn.isClockWise(E)&&(E=E.reverse());for(let ie=0,q=R.length;ie<q;ie++){let se=R[ie];Mn.isClockWise(se)&&(R[ie]=se.reverse())}function L(ie){let se=10000000000000001e-36,ge=ie[0];for(let Y=1;Y<=ie.length;Y++){let ae=Y%ie.length,oe=ie[ae],ve=oe.x-ge.x,we=oe.y-ge.y,Fe=ve*ve+we*we,I=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(ge.x),Math.abs(ge.y)),je=se*I*I;if(Fe<=je){ie.splice(ae,1),Y--;continue}ge=oe}}L(E),R.forEach(L);let B=R.length,V=E;for(let ie=0;ie<B;ie++){let q=R[ie];E=E.concat(q)}function H(ie,q,se){return q||Ye("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(q,se)}let F=E.length;function G(ie,q,se){let ge,Y,ae,oe=ie.x-q.x,ve=ie.y-q.y,we=se.x-ie.x,Fe=se.y-ie.y,I=oe*oe+ve*ve,je=oe*Fe-ve*we;if(Math.abs(je)>Number.EPSILON){let qe=Math.sqrt(I),et=Math.sqrt(we*we+Fe*Fe),Se=q.x-ve/qe,pt=q.y+oe/qe,He=se.x-Fe/et,We=se.y+we/et,M=((He-Se)*Fe-(We-pt)*we)/(oe*Fe-ve*we);ge=Se+oe*M-ie.x,Y=pt+ve*M-ie.y;let x=ge*ge+Y*Y;if(x<=2)return new de(ge,Y);ae=Math.sqrt(x/2)}else{let qe=!1;oe>Number.EPSILON?we>Number.EPSILON&&(qe=!0):oe<-Number.EPSILON?we<-Number.EPSILON&&(qe=!0):Math.sign(ve)===Math.sign(Fe)&&(qe=!0),qe?(ge=-ve,Y=oe,ae=Math.sqrt(I)):(ge=oe,Y=ve,ae=Math.sqrt(I/2))}return new de(ge/ae,Y/ae)}let k=[];for(let ie=0,q=V.length,se=q-1,ge=ie+1;ie<q;ie++,se++,ge++)se===q&&(se=0),ge===q&&(ge=0),k[ie]=G(V[ie],V[se],V[ge]);let X=[],ne,ue=k.concat();for(let ie=0,q=B;ie<q;ie++){let se=R[ie];ne=[];for(let ge=0,Y=se.length,ae=Y-1,oe=ge+1;ge<Y;ge++,ae++,oe++)ae===Y&&(ae=0),oe===Y&&(oe=0),ne[ge]=G(se[ge],se[ae],se[oe]);X.push(ne),ue=ue.concat(ne)}let fe;if(d===0)fe=Mn.triangulateShape(V,R);else{let ie=[],q=[];for(let se=0;se<d;se++){let ge=se/d,Y=m*Math.cos(ge*Math.PI/2),ae=v*Math.sin(ge*Math.PI/2)+_;for(let oe=0,ve=V.length;oe<ve;oe++){let we=H(V[oe],k[oe],ae);Re(we.x,we.y,-Y),ge===0&&ie.push(we)}for(let oe=0,ve=B;oe<ve;oe++){let we=R[oe];ne=X[oe];let Fe=[];for(let I=0,je=we.length;I<je;I++){let qe=H(we[I],ne[I],ae);Re(qe.x,qe.y,-Y),ge===0&&Fe.push(qe)}ge===0&&q.push(Fe)}}fe=Mn.triangulateShape(ie,q)}let J=fe.length,ye=v+_;for(let ie=0;ie<F;ie++){let q=u?H(E[ie],ue[ie],ye):E[ie];b?(g.copy(C.normals[0]).multiplyScalar(q.x),A.copy(C.binormals[0]).multiplyScalar(q.y),S.copy(T[0]).add(g).add(A),Re(S.x,S.y,S.z)):Re(q.x,q.y,0)}for(let ie=1;ie<=h;ie++)for(let q=0;q<F;q++){let se=u?H(E[q],ue[q],ye):E[q];b?(g.copy(C.normals[ie]).multiplyScalar(se.x),A.copy(C.binormals[ie]).multiplyScalar(se.y),S.copy(T[ie]).add(g).add(A),Re(S.x,S.y,S.z)):Re(se.x,se.y,f/h*ie)}for(let ie=d-1;ie>=0;ie--){let q=ie/d,se=m*Math.cos(q*Math.PI/2),ge=v*Math.sin(q*Math.PI/2)+_;for(let Y=0,ae=V.length;Y<ae;Y++){let oe=H(V[Y],k[Y],ge);Re(oe.x,oe.y,f+se)}for(let Y=0,ae=R.length;Y<ae;Y++){let oe=R[Y];ne=X[Y];for(let ve=0,we=oe.length;ve<we;ve++){let Fe=H(oe[ve],ne[ve],ge);b?Re(Fe.x,Fe.y+T[h-1].y,T[h-1].x+se):Re(Fe.x,Fe.y,f+se)}}}me(),Ne();function me(){let ie=s.length/3;if(u){let q=0,se=F*q;for(let ge=0;ge<J;ge++){let Y=fe[ge];Je(Y[2]+se,Y[1]+se,Y[0]+se)}q=h+d*2,se=F*q;for(let ge=0;ge<J;ge++){let Y=fe[ge];Je(Y[0]+se,Y[1]+se,Y[2]+se)}}else{for(let q=0;q<J;q++){let se=fe[q];Je(se[2],se[1],se[0])}for(let q=0;q<J;q++){let se=fe[q];Je(se[0]+F*h,se[1]+F*h,se[2]+F*h)}}n.addGroup(ie,s.length/3-ie,0)}function Ne(){let ie=s.length/3,q=0;Me(V,q),q+=V.length;for(let se=0,ge=R.length;se<ge;se++){let Y=R[se];Me(Y,q),q+=Y.length}n.addGroup(ie,s.length/3-ie,1)}function Me(ie,q){let se=ie.length;for(;--se>=0;){let ge=se,Y=se-1;Y<0&&(Y=ie.length-1);for(let ae=0,oe=h+d*2;ae<oe;ae++){let ve=F*ae,we=F*(ae+1),Fe=q+ge+ve,I=q+Y+ve,je=q+Y+we,qe=q+ge+we;Le(Fe,I,je,qe)}}}function Re(ie,q,se){l.push(ie),l.push(q),l.push(se)}function Je(ie,q,se){Ve(ie),Ve(q),Ve(se);let ge=s.length/3,Y=y.generateTopUV(n,s,ge-3,ge-2,ge-1);Ke(Y[0]),Ke(Y[1]),Ke(Y[2])}function Le(ie,q,se,ge){Ve(ie),Ve(q),Ve(ge),Ve(q),Ve(se),Ve(ge);let Y=s.length/3,ae=y.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);Ke(ae[0]),Ke(ae[1]),Ke(ae[3]),Ke(ae[1]),Ke(ae[2]),Ke(ae[3])}function Ve(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Ke(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ia[s.type]().fromJSON(s)),new i(n,e.options)}},ep={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],m=e[s*3+1],v=e[s*3+2],_=e[r*3],d=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-f),new de(u,1-v),new de(_,1-p)]:[new de(o,1-l),new de(h,1-f),new de(m,1-v),new de(d,1-p)]}};function tp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bn=class i extends _t{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=it(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new U,u=new de,m=new U,v=new U,_=new U,d=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:d=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,m.x=p*1,m.y=-d,m.z=p*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,m.x=p*1,m.y=-d,m.z=p*0,v.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(v)}for(let y=0;y<=t;y++){let T=n+y*h*s,b=Math.sin(T),C=Math.cos(T);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*b,f.y=e[A].y,f.z=e[A].x*C,a.push(f.x,f.y,f.z),u.x=y/t,u.y=A/(e.length-1),o.push(u.x,u.y);let g=l[3*A+0]*b,S=l[3*A+1],N=l[3*A+0]*C;c.push(g,S,N)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let b=T+y*e.length,C=b,A=b+e.length,g=b+e.length+1,S=b+1;r.push(C,A,S),r.push(g,S,A)}this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nt=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,m=[],v=[],_=[],d=[];for(let p=0;p<h;p++){let y=p*u-a;for(let T=0;T<c;T++){let b=T*f-r;v.push(b,-y,0),_.push(0,0,1),d.push(T/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let T=y+c*p,b=y+c*(p+1),C=y+1+c*(p+1),A=y+1+c*p;m.push(T,b,A),m.push(b,C,A)}this.setIndex(m),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ur=class i extends _t{constructor(e=new Jn([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),m=u.shape,v=u.holes;Mn.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,p=v.length;d<p;d++){let y=v[d];Mn.isClockWise(y)===!0&&(v[d]=y.reverse())}let _=Mn.triangulateShape(m,v);for(let d=0,p=v.length;d<p;d++){let y=v[d];m=m.concat(y)}for(let d=0,p=m.length;d<p;d++){let y=m[d];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let d=0,p=_.length;d<p;d++){let y=_[d],T=y[0]+f,b=y[1]+f,C=y[2]+f;n.push(T,b,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return np(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function np(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var On=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,m=[],v=[],_=[],d=[];for(let p=0;p<=n;p++){let y=[],T=p/n,b=a+T*o,C=e*Math.cos(b),A=Math.sqrt(e*e-C*C),g=0;p===0&&a===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let N=S/t,E=s+N*r;f.x=-A*Math.cos(E),f.y=C,f.z=A*Math.sin(E),v.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),d.push(N+g,1-T),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let T=h[p][y+1],b=h[p][y],C=h[p+1][y],A=h[p+1][y+1];(p!==0||a>0)&&m.push(T,b,A),(p!==n-1||l<Math.PI)&&m.push(b,C,A)}this.setIndex(m),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hi=class i extends _t{constructor(e=new ar(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new de,h=new U,f=[],u=[],m=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(m,2));function _(){for(let T=0;T<t;T++)d(T);d(r===!1?t:0),y(),p()}function d(T){h=e.getPointAt(T/t,h);let b=a.normals[T],C=a.binormals[T];for(let A=0;A<=s;A++){let g=A/s*Math.PI*2,S=Math.sin(g),N=-Math.cos(g);l.x=N*b.x+S*C.x,l.y=N*b.y+S*C.y,l.z=N*b.z+S*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let T=1;T<=t;T++)for(let b=1;b<=s;b++){let C=(s+1)*(T-1)+(b-1),A=(s+1)*T+(b-1),g=(s+1)*T+b,S=(s+1)*(T-1)+b;v.push(C,A,S),v.push(A,g,S)}}function y(){for(let T=0;T<=t;T++)for(let b=0;b<=s;b++)c.x=T/t,c.y=b/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uh(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function Uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ru={clone:Zi,merge:Jt},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Na=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Da=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rl:r=e,o=2*t-n;break;case Pl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rl:a=e,l=2*n-t;break;case Pl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),_=v*v,d=_*v,p=-u*d+2*u*_-u*v,y=(1+u)*d+(-1.5-2*u)*_+(-.5+u)*v+1,T=(-1-m)*d+(1.5+m)*_+.5*v,b=m*d-m*_;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+y*a[c+C]+T*a[l+C]+b*a[f+C];return r}},Oa=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ba=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},za=class extends mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-t)/(s-t),_=1-v;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*v;return r}let u=o*2,m=e-1;for(let v=0;v!==o;++v){let _=a[c+v],d=a[l+v],p=m*u+v*2,y=f[p],T=f[p+1],b=e*u+v*2,C=h[b],A=h[b+1],g=op(n,t,y,C,s);r[v]=Pu(g,_,T,A,d)}return r}};function Pu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ap(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function op(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Pu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ap(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ra(e.settings)&&(n.settings={inTangents:os(e.settings.inTangents,Array),outTangents:os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case ya:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case El:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ra(this.settings)&&(Fh(this.settings.inTangents,e),Fh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ra(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&af(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let v=0;v!==n;++v){let _=t[f+v];if(_!==t[u+v]||_!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=ya;var gi=class extends cn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ys;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="color";var Va=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="number";var Ga=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends cn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ys;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="vector";var ua={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],v=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Iu=new Wa,Ms=class{constructor(e){this.manager=e!==void 0?e:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=new WeakMap,Xa=class extends Ms{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ua.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ls.get(a);f===void 0&&(f=[],ls.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=fs("img");function l(){h(),t&&t(this);let f=ls.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onLoad&&m.onLoad(this)}ls.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),ua.remove(`image:${e}`);let u=ls.get(this)||[];for(let m=0;m<u.length;m++){let v=u[m];v.onError&&v.onError(f)}ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ua.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Wi=class extends Ms{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new Xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var aa=new U,oa=new Dn,Rn=new U,fr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(aa,oa,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(aa,oa,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,Rn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},oi=new U,zh=new de,kh=new de,Gt=class extends fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,zh,kh),t.subVectors(kh,zh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ss=class extends fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var cs=-90,hs=1,bs=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(cs,hs,e,t);s.layers=this.layers,this.add(s);let r=new Gt(cs,hs,e,t);r.layers=this.layers,this.add(r);let a=new Gt(cs,hs,e,t);a.layers=this.layers,this.add(a);let o=new Gt(cs,hs,e,t);o.layers=this.layers,this.add(o);let l=new Gt(cs,hs,e,t);l.layers=this.layers,this.add(l);let c=new Gt(cs,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},qa=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pc="\\[\\]\\.:\\/",lp=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",cp="[^"+pc.replace("\\.","")+"]",hp=/((?:WC+[\/:])*)/.source.replace("WC",mc),up=/(WCOD+)?/.source.replace("WCOD",cp),dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),pp=new RegExp("^"+hp+up+dp+fp+"$"),mp=["material","materials","bones","map"],la=["__proto__","constructor","prototype"],Ul=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lp,"")}static parseTrackName(e){let t=pp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(la.includes(n)||la.includes(t.objectIndex)||la.includes(s)||la.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Ul;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);var Vh=new gt,Xi=class{constructor(e,t,n=0,s=1/0){this.ray=new xs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vh),this}intersectObject(e,t=!0,n=[]){return Fl(e,this,n,t),n.sort(Gh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fl(e[s],this,n,t);return n.sort(Gh),n}};function Gh(i,e){return i.distance-e.distance}function Fl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Fl(r[a],e,t,!0)}}var Ol=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Hh=new de,Ya=class{constructor(e=new de(1/0,1/0),t=new de(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var pr=class{constructor(){this.type="ShapePath",this.color=new ot,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ki,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let u=0,m=f-1;u<f;m=u++){let v=c[u],_=c[m];v.y>l.y!=_.y>l.y&&l.x<(_.x-v.x)*(l.y-v.y)/(_.y-v.y)+v.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new de);if(e(h,l))return h;let f=h.y,u=[],m=l.length;for(let v=0;v<m;v++){let _=l[v],d=l[(v+1)%m];if(_.y>f!=d.y>f){let p=_.x+(f-_.y)*(d.x-_.x)/(d.y-_.y);u.push(p)}}return u.length>1&&(u.sort((v,_)=>v-_),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ze('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Mn.area(c);if(h===0)continue;let f=new Ya;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Jn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new ki;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function gc(i,e,t,n){let s=gp(n);switch(t){case ic:return i*e;case to:return i*e/s.components*s.byteLength;case no:return i*e/s.components*s.byteLength;case yi:return i*e*2/s.components*s.byteLength;case io:return i*e*2/s.components*s.byteLength;case sc:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case so:return i*e*4/s.components*s.byteLength;case xr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(e,8)/4;case ro:case oo:return Math.max(i,8)*Math.max(e,8)/2;case co:case ho:case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case Sr:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Po:case Io:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case No:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*8;case br:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gp(i){switch(i){case hn:case jl:return{byteLength:1,components:1};case Ts:case ec:case $t:return{byteLength:2,components:1};case ja:case eo:return{byteLength:2,components:4};case wn:case Qa:case un:return{byteLength:4,components:1};case tc:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ju(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xp(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let _=u[m],d=u[v];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++m,u[m]=d)}u.length=m+1;for(let v=0,_=u.length;v<_;v++){let d=u[v];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hm=`#ifdef USE_ANISOTROPY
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`uniform sampler2D dfgLUT;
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
}`,vm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform float backgroundBlurriness;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,G0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:Mp,alphamap_pars_fragment:Sp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Ap,aomap_pars_fragment:Tp,batching_pars_vertex:Ep,batching_vertex:Cp,begin_vertex:Rp,beginnormal_vertex:Pp,bsdfs:Ip,iridescence_fragment:Lp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:kp,color_vertex:Vp,common:Gp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:Zp,colorspace_pars_fragment:$p,envmap_fragment:Jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:Qp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:hm,envmap_vertex:em,fog_vertex:tm,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:dm,lights_phong_fragment:fm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:vm,lights_fragment_maps:xm,lights_fragment_end:_m,lightprobes_pars_fragment:ym,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:wm,map_fragment:Am,map_pars_fragment:Tm,map_particle_fragment:Em,map_particle_pars_fragment:Cm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Im,morphcolor_vertex:Lm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Um,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:zm,normal_vertex:km,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:$m,dithering_fragment:Jm,dithering_pars_fragment:Km,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:t0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:a0,skinnormal_vertex:o0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:v0,background_vert:x0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:M0,cube_vert:S0,cube_frag:b0,depth_vert:w0,depth_frag:A0,distance_vert:T0,distance_frag:E0,equirect_vert:C0,equirect_frag:R0,linedashed_vert:P0,linedashed_frag:I0,meshbasic_vert:L0,meshbasic_frag:N0,meshlambert_vert:D0,meshlambert_frag:U0,meshmatcap_vert:F0,meshmatcap_frag:O0,meshnormal_vert:B0,meshnormal_frag:z0,meshphong_vert:k0,meshphong_frag:V0,meshphysical_vert:G0,meshphysical_frag:H0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Y0,shadow_vert:Z0,shadow_frag:$0,sprite_vert:J0,sprite_frag:K0},Tr=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Kn});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=xt),new bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bs(1,10,null),this._boxMesh=new Tt(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qn||e.mapping===_i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ko(i,e,t){return new Tr(i,{minFilter:jn,generateMipmaps:e,type:$t,colorSpace:Yn,depthBuffer:t})}function Ps(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Ht,blending:Kn,depthTest:!1,depthWrite:!1})}function Lu(i){return Ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nu(i){return Ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q0=256,Du=256,j0=512,_c=class{constructor(e){this._cubeMapGenerator=new zo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fo(6/r),16),Q0),o=Math.min(2*a,Du),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ko(a,!1,!1),n.texture.minFilter=xt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qn||e.mapping===_i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Fo(s),Du),j0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eg(){return Ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},kn={basic:{uniforms:Jt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Jt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Jt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Jt([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Jt([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ot(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Jt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Jt([Ie.points,Ie.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Jt([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Jt([Ie.common,Ie.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Jt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Jt([Ie.sprite,Ie.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Jt([Ie.common,Ie.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Jt([Ie.lights,Ie.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};kn.physical={uniforms:Jt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Oo={r:0,b:0,g:0},tg=new gt,ed=new Qe;ed.set(-1,0,0,0,1,0,0,0,1);function ng(i,e,t,n,s,r){let a=new ot(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,v=null;function _(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let g=A.mapping;(g===Qn||g===_i||g===gr||g===vr)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=d(C):A=e.get(A)}return A}function d(C){let A=C.background,g=m.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(C,g));let S=C.backgroundBlurriness;if(g.texture!==A||g.version!==A.pmremVersion||g.blurriness!==S){let N=A.image;if(!(N&&(A.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;v===null&&(v=new _c(i)),g.renderTarget=v.fromTexture(A,S,g.renderTarget),g.texture!==A&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),A.addEventListener("dispose",g.onTextureDispose),g.texture=A),g.version=A.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function p(C){let A=!1,g=_(C);g===null?T(a,o):g&&g.isColor&&(T(g,1),A=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,A){let g=_(A);g&&g.isCubeTexture?(c===void 0&&(c=new Tt(new fi(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Zi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,N,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(A.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ed),c.material.toneMapped=at.getTransfer(g.colorSpace)!==mt,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Tt(new Nt(2,2),new Pt({name:"BackgroundMaterial",uniforms:Zi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=at.getTransfer(g.colorSpace)!==mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,A){C.getRGB(Oo,fc(i)),t.buffers.color.setClear(Oo.r,Oo.g,Oo.b,A,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(C,A=1){a.set(C),o=A,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:p,addToRenderList:y,dispose:b}}function ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,z,L,B,V){let H=!1,F=f(R,B,L,z);r!==F&&(r=F,c(r.object)),H=m(R,B,L,V),H&&v(R,B,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(R,z,L,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,z,L,B){let V=B.wireframe===!0,H=n[z.id];H===void 0&&(H={},n[z.id]=H);let F=R.isInstancedMesh===!0?R.id:0,G=H[F];G===void 0&&(G={},H[F]=G);let k=G[L.id];k===void 0&&(k={},G[L.id]=k);let X=k[V];return X===void 0&&(X=u(l()),k[V]=X),X}function u(R){let z=[],L=[],B=[];for(let V=0;V<t;V++)z[V]=0,L[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:B,object:R,attributes:{},index:null}}function m(R,z,L,B){let V=r.attributes,H=z.attributes,F=0,G=L.getAttributes();for(let k in G)if(G[k].location>=0){let ne=V[k],ue=H[k];if(ue===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(ue=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(ue=R.instanceColor)),ne===void 0||ne.attribute!==ue||ue&&ne.data!==ue.data)return!0;F++}return r.attributesNum!==F||r.index!==B}function v(R,z,L,B){let V={},H=z.attributes,F=0,G=L.getAttributes();for(let k in G)if(G[k].location>=0){let ne=H[k];ne===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor));let ue={};ue.attribute=ne,ne&&ne.data&&(ue.data=ne.data),V[k]=ue,F++}r.attributes=V,r.attributesNum=F,r.index=B}function _(){let R=r.newAttributes;for(let z=0,L=R.length;z<L;z++)R[z]=0}function d(R){p(R,0)}function p(R,z){let L=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;L[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),V[R]!==z&&(i.vertexAttribDivisor(R,z),V[R]=z)}function y(){let R=r.newAttributes,z=r.enabledAttributes;for(let L=0,B=z.length;L<B;L++)z[L]!==R[L]&&(i.disableVertexAttribArray(L),z[L]=0)}function T(R,z,L,B,V,H,F){F===!0?i.vertexAttribIPointer(R,z,L,V,H):i.vertexAttribPointer(R,z,L,B,V,H)}function b(R,z,L,B){_();let V=B.attributes,H=L.getAttributes(),F=z.defaultAttributeValues;for(let G in H){let k=H[G];if(k.location>=0){let X=V[G];if(X===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let ne=X.normalized,ue=X.itemSize,fe=e.get(X);if(fe===void 0)continue;let J=fe.buffer,ye=fe.type,me=fe.bytesPerElement,Ne=ye===i.INT||ye===i.UNSIGNED_INT||X.gpuType===Qa;if(X.isInterleavedBufferAttribute){let Me=X.data,Re=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Je=X.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Le=0;Le<k.locationSize;Le++)p(k.location+Le,Me.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Le=0;Le<k.locationSize;Le++)d(k.location+Le);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Le=0;Le<k.locationSize;Le++)T(k.location+Le,ue/k.locationSize,ye,ne,Re*me,(Je+ue/k.locationSize*Le)*me,Ne)}else{if(X.isInstancedBufferAttribute){for(let Me=0;Me<k.locationSize;Me++)p(k.location+Me,X.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Me=0;Me<k.locationSize;Me++)d(k.location+Me);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Me=0;Me<k.locationSize;Me++)T(k.location+Me,ue/k.locationSize,ye,ne,ue*me,ue/k.locationSize*Me*me,Ne)}}else if(F!==void 0){let ne=F[G];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(k.location,ne);break;case 3:i.vertexAttrib3fv(k.location,ne);break;case 4:i.vertexAttrib4fv(k.location,ne);break;default:i.vertexAttrib1fv(k.location,ne)}}}}y()}function C(){N();for(let R in n){let z=n[R];for(let L in z){let B=z[L];for(let V in B){let H=B[V];for(let F in H)h(H[F].object),delete H[F];delete B[V]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;let z=n[R.id];for(let L in z){let B=z[L];for(let V in B){let H=B[V];for(let F in H)h(H[F].object),delete H[F];delete B[V]}}delete n[R.id]}function g(R){for(let z in n){let L=n[z];for(let B in L){let V=L[B];if(V[R.id]===void 0)continue;let H=V[R.id];for(let F in H)h(H[F].object),delete H[F];delete V[R.id]}}}function S(R){for(let z in n){let L=n[z],B=R.isInstancedMesh===!0?R.id:0,V=L[B];if(V!==void 0){for(let H in V){let F=V[H];for(let G in F)h(F[G].object),delete F[G];delete V[H]}delete L[B],Object.keys(L).length===0&&delete n[z]}}}function N(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:d,disableUnusedAttributes:y}}function sg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==An&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==hn&&g!==un&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,maxSamples:C,samples:A}}function ag(i){let e=this,t=null,n=0,s=!1,r=!1,a=new an,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let v=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||r&&!d)r?h(null):c();else{let y=r?0:n,T=y*4,b=p.clippingState||null;l.value=b,b=h(v,u,T,m);for(let C=0;C!==T;++C)b[C]=t[C];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,v){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,v!==!0||d===null){let p=m+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<p)&&(d=new Float32Array(p));for(let T=0,b=m;T!==_;++T,b+=4)a.copy(f[T]).applyMatrix4(y,o),a.normal.toArray(d,b),d[b+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}var Uu=256,og=3,lg=20,td=256,nd=16,cg=3,hg=new U,ug=new ot,Vo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=hg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(ug));let d=new bs(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=v,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uu,Fo(e))}_fromTexture(e,t){e.mapping===Qn||e.mapping===_i?this._setSize(e.image.length===0?Uu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ko(e,!1,!1),n=Math.log2(e)-og;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ko(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=fg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dg(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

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
	`)}function fg(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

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
	`)}function pg(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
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
	`)}function mg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===gr||m===vr)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new Tr(v.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===gr||m===vr,_=m===Qn||m===_i;if(v||_){let d=t.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Vo(i)),d=v?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let y=u.image;return v&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Vo(i)),d=v?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===gr?u.mapping=Qn:m===vr&&(u.mapping=_i),u}function l(u){let m=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&m++;return m===v}function c(u){let m=u.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function gg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function vg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let _=r.get(v);_&&(e.remove(_),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(v){let _=v.attributes;for(let d in _)e.update(_[d],i.ARRAY_BUFFER)}function f(v){let _=v.index,d=v.attributes.position,p=0;if(d===void 0)return;let y=_!==null?_.count:d.count-1,T=d.count>=65535?js:Qs,b=new T(Math.ceil(y/3)*6,1),C=b.array;if(_!==null){let g=_.array;p=_.version;for(let S=0,N=0;S<y;S+=3){let E=g[S+0],R=g[S+1],z=g[S+2];C[N++]=E,C[N++]=R,C[N++]=R,C[N++]=z,C[N++]=z,C[N++]=E}}else{p=d.version;for(let g=0,S=0;g<y;g+=3){let N=g+0,E=g+1,R=g+2;C[S++]=N,C[S++]=E,C[S++]=E,C[S++]=R,C[S++]=R,C[S++]=N}}b.version=p;let A=r.get(v);A&&e.remove(A),r.set(v,b)}function u(v){let _=r.get(v);if(_){let d=v.index;d!==null&&_.version<d.version&&f(v)}else f(v);return r.get(v)}function m(){for(let v in s){let _=s[v].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function xg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let _=0;for(let d=0;d<m;d++)_+=u[d];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _g(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yg(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;m===!0&&(T=1),v===!0&&(T=2),_===!0&&(T=3);let b=o.attributes.position.count*T,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*C*4*f),g=new Js(A,b,C,f);g.type=un,g.needsUpdate=!0;let S=T*4;for(let E=0;E<f;E++){let R=d[E],z=p[E],L=y[E],B=b*C*4*E;for(let V=0;V<R.count;V++){let H=V*S;m===!0&&(s.fromBufferAttribute(R,V),A[B+H+0]=s.x,A[B+H+1]=s.y,A[B+H+2]=s.z,A[B+H+3]=0),v===!0&&(s.fromBufferAttribute(z,V),A[B+H+4]=s.x,A[B+H+5]=s.y,A[B+H+6]=s.z,A[B+H+7]=0),_===!0&&(s.fromBufferAttribute(L,V),A[B+H+8]=s.x,A[B+H+9]=s.y,A[B+H+10]=s.z,A[B+H+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new de(b,C)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Mg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Sg={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function bg(i,e,t,n,s,r){let a=new kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let f=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Tt(h,f),m=new Ss(-1,1,1,-1,0,1),v=null,_=null,d=!1,p,y=null,T=[],b=!1,C=performance.now();this.setSize=function(A,g){a.setSize(A,g),o!==null&&o.setSize(A,g),l!==null&&l.setSize(A,g);for(let S=0;S<T.length;S++){let N=T[S];N.setSize&&N.setSize(A,g)}},this.setEffects=function(A){T=A,b=T.length>0&&T[0].isRenderPass===!0;let g=a.width,S=a.height;T.length>0&&o===null&&(o=new kt(g,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}),l=new kt(g,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(E=>E.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new $n(g,S),r===!0&&(c.format=Bn,c.type=Yi)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let E=0;E<T.length;E++){let R=T[E];R.setSize&&R.setSize(g,S),N&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,g){if(d||A.toneMapping===jt&&T.length===0)return!1;if(y=g,g!==null){let S=g.width,N=g.height;(a.width!==S||a.height!==N)&&this.setSize(S,N)}return b===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=jt,!0},this.hasRenderPass=function(){return b},this.end=function(A){A.toneMapping=p,d=!0;let g=performance.now(),S=(g-C)/1e3;C=g;let N=a,E=o;for(let R=0;R<T.length;R++){let z=T[R];z.enabled!==!1&&(z.render(A,E,N,S),z.needsSwap!==!1&&(N=E,E=E===o?l:o))}if(v!==A.outputColorSpace||_!==A.toneMapping){v=A.outputColorSpace,_=A.toneMapping,f.defines={},at.getTransfer(v)===mt&&(f.defines.SRGB_TRANSFER="");let R=Sg[_];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,A.setRenderTarget(y),A.render(u,m),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var id=new Zt,sd=new $n(1,1),rd=new tr(1),ad=new Js,od=new wa,ld=new er,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function Is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Go(i,e){let t=Ou[e];t===void 0&&(t=new Int32Array(e),Ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),Bt(t,n)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Bt(t,n)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),Bt(t,n)}}function Ig(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Ho(i){return i.version===0&&(i.compareFunction=lc,i.needsUpdate=!0),i}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ho(sd):r=id,t.setTexture2D(e||r,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||od,s)}function Vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ho(rd):r=ld,t.setTextureCube(e||r,s)}function Gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ad,s)}function Hg(i){switch(i){case 5126:return wg;case 35664:return Ag;case 35665:return Tg;case 35666:return Eg;case 35674:return Cg;case 35675:return Rg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Ng;case 35669:case 35673:return Dg;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(i,e){i.uniform1fv(this.addr,e)}function Xg(i,e){let t=Is(e,this.size,2);i.uniform2fv(this.addr,t)}function qg(i,e){let t=Is(e,this.size,3);i.uniform3fv(this.addr,t)}function Yg(i,e){let t=Is(e,this.size,4);i.uniform4fv(this.addr,t)}function Zg(i,e){let t=Is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $g(i,e){let t=Is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jg(i,e){let t=Is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kg(i,e){i.uniform1iv(this.addr,e)}function Qg(i,e){i.uniform2iv(this.addr,e)}function jg(i,e){i.uniform3iv(this.addr,e)}function ev(i,e){i.uniform4iv(this.addr,e)}function tv(i,e){i.uniform1uiv(this.addr,e)}function nv(i,e){i.uniform2uiv(this.addr,e)}function iv(i,e){i.uniform3uiv(this.addr,e)}function sv(i,e){i.uniform4uiv(this.addr,e)}function rv(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ho(sd):a=id;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function av(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||od,r[a])}function ov(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ho(rd):a=ld;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ad,r[a])}function cv(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return $g;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}var yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hg(t.type)}},Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cv(t.type)}},Sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function Vu(i,e){i.seq.push(e),i.map[e.id]=e}function hv(i,e,t){let n=i.name,s=n.length;for(vc.lastIndex=0;;){let r=vc.exec(n),a=vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vu(t,c===void 0?new yc(o,i,e):new Mc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Sc(o),Vu(t,f)),t=f}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uv=37297,dv=0;function fv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Hu=new Qe;function pv(i){at._getMatrix(Hu,at.workingColorSpace,i);let e=`mat3( ${Hu.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Zs:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fv(i.getShaderSource(e),o)}else return r}function mv(i,e){let t=pv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gv={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[Yl]:"ACESFilmic",[$l]:"AgX",[Jl]:"Neutral",[Zl]:"Custom"};function vv(i,e){let t=gv[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bo=new U;function xv(){at.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ar(i){return i!==""}function Xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(Sv,bv)}function bv(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bc(t)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(wv,Av)}function Av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Tv={[mr]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function Ev(i){return Tv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cv={[_i]:"ENVMAP_MODE_REFRACTION"};function Rv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pv={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[lu]:"ENVMAP_BLENDING_MIX",[cu]:"ENVMAP_BLENDING_ADD"};function Iv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pv[i.combine]||"ENVMAP_BLENDING_NONE"}function Lv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ev(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rv(t),f=Iv(t),u=_v(t),m=yv(r),v=s.createProgram(),_,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ar).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ar).join(`
`),d.length>0&&(d+=`
`)):(_=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),d=[Zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jt?"#define TONE_MAPPING":"",t.toneMapping!==jt?nt.tonemapping_pars_fragment:"",t.toneMapping!==jt?vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,mv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ar).join(`
`)),a=bc(a),a=Xu(a,t),a=qu(a,t),o=bc(o),o=Xu(o,t),o=qu(o,t),a=Yu(a),o=Yu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=p+_+a,T=p+d+o,b=Gu(s,s.VERTEX_SHADER,y),C=Gu(s,s.FRAGMENT_SHADER,T);s.attachShader(v,b),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(C)||"",B=R.trim(),V=z.trim(),H=L.trim(),F=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,C);else{let k=Wu(s,b,"vertex"),X=Wu(s,C,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+k+`
`+X)}else B!==""?Ze("WebGLProgram: Program Info Log:",B):(V===""||H==="")&&(G=!1);G&&(E.diagnostics={runnable:F,programLog:B,vertexShader:{log:V,prefix:_},fragmentShader:{log:H,prefix:d}})}s.deleteShader(b),s.deleteShader(C),g=new Cs(s,v),S=Mv(s,v)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(v,uv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=C,this}var Nv=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ac(e),t.set(e,n)),n}},Ac=class{constructor(e){this.id=Nv++,this.code=e,this.usedTimes=0}};function Dv(i){return i===yi||i===Sr||i===br}function Uv(i,e,t,n,s,r){let a=new gs,o=new wc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,S,N,E,R,z){let L=E.fog,B=R.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=e.get(g.envMap||V,H),G=u[g.type],k=n.precision;g.precision!==null&&(k=n.getMaxPrecision(g.precision),k!==g.precision&&Ze("WebGLProgram.getParameters:",g.precision,"not supported, using",k,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ne=X!==void 0?X.length:0,ue=0;B.morphAttributes.position!==void 0&&(ue=1),B.morphAttributes.normal!==void 0&&(ue=2),B.morphAttributes.color!==void 0&&(ue=3);let fe,J,ye,me;if(G){let Ae=kn[G];fe=Ae.vertexShader,J=Ae.fragmentShader}else{fe=g.vertexShader,J=g.fragmentShader;let Ae=o.getVertexShaderStage(g),tt=o.getFragmentShaderStage(g);o.update(g,Ae,tt),ye=Ae.id,me=tt.id}let Ne=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Re=R.isInstancedMesh===!0,Je=R.isBatchedMesh===!0,Le=!!g.map,Ve=!!g.matcap,Ke=!!F,ie=Ke&&F.isPMREMTexture===!0,q=!!g.aoMap,se=!!g.lightMap,ge=!!g.bumpMap&&g.wireframe===!1,Y=!!g.normalMap,ae=!!g.displacementMap,oe=!!g.emissiveMap,ve=!!g.metalnessMap,we=!!g.roughnessMap,Fe=g.anisotropy>0,I=g.clearcoat>0,je=g.diffuseRoughness>0,qe=g.dispersion>0,et=g.retroreflectivity>0,Se=g.iridescence>0,pt=g.sheen>0,He=g.transmission>0,We=Fe&&!!g.anisotropyMap,M=I&&!!g.clearcoatMap,x=I&&!!g.clearcoatNormalMap,D=I&&!!g.clearcoatRoughnessMap,j=je&&!!g.diffuseRoughnessMap,K=Se&&!!g.iridescenceMap,pe=Se&&!!g.iridescenceThicknessMap,he=pt&&!!g.sheenColorMap,Q=pt&&!!g.sheenRoughnessMap,te=!!g.specularMap,xe=!!g.specularColorMap,Pe=!!g.specularIntensityMap,P=He&&!!g.transmissionMap,Z=He&&!!g.thicknessMap,re=!!g.gradientMap,ce=!!g.alphaMap,_e=g.alphaTest>0,be=!!g.alphaHash,Oe=!!g.extensions,le=jt;g.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ue=ie?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Be={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:fe,fragmentShader:J,defines:g.defines,customVertexShaderID:ye,customFragmentShaderID:me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:k,batching:Je,batchingColor:Je&&R._colorsTexture!==null,instancing:Re,instancingColor:Re&&R.instanceColor!==null,instancingMorph:Re&&R.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Le,matcap:Ve,envMap:Ke,envMapMode:Ke&&F.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ue.length-1:null,envMapSize:ie?Ue[0].width:null,aoMap:q,lightMap:se,bumpMap:ge,normalMap:Y,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:Y&&g.normalMapType===du,normalMapTangentSpace:Y&&g.normalMapType===rc,packedNormalMap:Y&&g.normalMapType===rc&&Dv(g.normalMap.format),metalnessMap:ve,roughnessMap:we,anisotropy:Fe,anisotropyMap:We,clearcoat:I,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:D,diffuseRoughness:je,diffuseRoughnessMap:j,dispersion:qe,retroreflection:et,iridescence:Se,iridescenceMap:K,iridescenceThicknessMap:pe,sheen:pt,sheenColorMap:he,sheenRoughnessMap:Q,specularMap:te,specularColorMap:xe,specularIntensityMap:Pe,transmission:He,transmissionMap:P,thicknessMap:Z,gradientMap:re,opaque:g.transparent===!1&&g.blending===As&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:_e,alphaHash:be,combine:g.combine,mapUv:Le&&m(g.map.channel),aoMapUv:q&&m(g.aoMap.channel),lightMapUv:se&&m(g.lightMap.channel),bumpMapUv:ge&&m(g.bumpMap.channel),normalMapUv:Y&&m(g.normalMap.channel),displacementMapUv:ae&&m(g.displacementMap.channel),emissiveMapUv:oe&&m(g.emissiveMap.channel),metalnessMapUv:ve&&m(g.metalnessMap.channel),roughnessMapUv:we&&m(g.roughnessMap.channel),anisotropyMapUv:We&&m(g.anisotropyMap.channel),clearcoatMapUv:M&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:he&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(g.sheenRoughnessMap.channel),specularMapUv:te&&m(g.specularMap.channel),specularColorMapUv:xe&&m(g.specularColorMap.channel),specularIntensityMapUv:Pe&&m(g.specularIntensityMap.channel),transmissionMapUv:P&&m(g.transmissionMap.channel),thicknessMapUv:Z&&m(g.thicknessMap.channel),alphaMapUv:ce&&m(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Y||Fe),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(Le||ce),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&Y===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ue,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Le&&g.map.isVideoTexture===!0&&at.getTransfer(g.map.colorSpace)===mt,decodeVideoTextureEmissive:oe&&g.emissiveMap.isVideoTexture===!0&&at.getTransfer(g.emissiveMap.colorSpace)===mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ft,flipSided:g.side===Ht,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Oe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&g.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)S.push(N),S.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(d(S,g),p(S,g)),S.push(g.customProgramCacheKey),S.join()}function d(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let S=u[g.type],N;if(S){let E=kn[S];N=Ru.clone(E.uniforms)}else N=g.uniforms;return N}function T(g,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new Lv(i,S,g,s),c.push(N),h.set(S,N)),N}function b(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:A}}function Fv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ju(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,_,d,p){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:d,group:p},i[e]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=v,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=d,y.group=p),e++,y}function l(u,m,v,_,d,p,y){y.reversedDepth===!0&&(d=-d);let T=o(u,m,v,_,d,p);v.transmission>0?n.push(T):v.transparent===!0?s.push(T):t.push(T)}function c(u,m,v,_,d,p){let y=o(u,m,v,_,d,p);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,m){t.length>1&&t.sort(u||Ov),n.length>1&&n.sort(m||$u),s.length>1&&s.sort(m||$u)}function f(){for(let u=e,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ju,i.set(n,[a])):s>=r.length?(a=new Ju,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ot};break;case"SpotLight":t={position:new U,direction:new U,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vv=0;function Gv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hv(i){let e=new zv,t=kv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new gt,a=new gt;function o(c){let h=0,f=0,u=0,m=0,v=0,_=0,d=0,p=0,y=0,T=0,b=0,C=0,A=0,g=0,S=0,N=0;c.sort(Gv);for(let R=0,z=c.length;R<z;R++){let L=c[R],B=L.color,V=L.intensity,H=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===yi?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*V,f+=B.g*V,u+=B.b*V;else if(L.isSunLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,X=t.get(L);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[v]=X,n.sunShadowMap[v]=F;let ne=k.getViewportCount();for(let ue=0;ue<ne;ue++)n.sunShadowMatrix[_+ue]=k.getMatrix(ue),n.sunShadowCascade[_+ue]=k._cascadeData[ue];_+=ne,v++}n.sun[m]=G,m++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,X=t.get(L);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=L.shadow.matrix,C++}n.directional[d]=G,d++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(B).multiplyScalar(V),G.distance=H,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[y]=G;let k=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,k.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[y]=k.matrix,L.castShadow){let X=t.get(L);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=F,g++}y++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(B).multiplyScalar(V),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=G,T++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let k=L.shadow,X=t.get(L);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=L.shadow.matrix,A++}n.point[p]=G,p++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(V),G.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[b]=G,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==m||E.directionalLength!==d||E.pointLength!==p||E.spotLength!==y||E.rectAreaLength!==T||E.hemiLength!==b||E.numSunShadows!==v||E.numDirectionalShadows!==C||E.numPointShadows!==A||E.numSpotShadows!==g||E.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=d,n.spot.length=y,n.rectArea.length=T,n.point.length=p,n.hemi.length=b,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,E.sunLength=m,E.directionalLength=d,E.pointLength=p,E.spotLength=y,E.rectAreaLength=T,E.hemiLength=b,E.numSunShadows=v,E.numDirectionalShadows=C,E.numPointShadows=A,E.numSpotShadows=g,E.numSpotMaps=S,n.version=Vv++)}function l(c,h){let f=0,u=0,m=0,v=0,_=0,d=0,p=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let b=c[y];if(b.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),u++}else if(b.isSpotLight){let C=n.spot[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),v++}else if(b.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let C=n.hemi[d];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function Ku(i){let e=new Hv(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ku(i),e.set(s,[o])):r>=a.length?(o=new Ku(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`,Yv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Zv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Qu=new gt,wr=new U,xc=new U;function $v(i,e,t){let n=new zi,s=new de,r=new de,a=new dt,o=new Da,l=new Ua,c={},h=t.maxTextureSize,f={[xi]:Ht,[Ht]:xi,[Ft]:Ft},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new _t;v.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Tt(v,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let p=this.type;this.render=function(A,g,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===qh&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let N=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Kn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=p!==this.type;L&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=A.length;B<V;B++){let H=A[B],F=H.shadow;if(F===void 0){Ze("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ws){if(H.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new kt(s.x,s.y,{format:yi,type:$t,minFilter:xt,magFilter:xt,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new $n(s.x,s.y,un),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=Ln,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=At,F.map.depthTexture.magFilter=At}else H.isPointLight?(F.map=new Tr(s.x),F.map.depthTexture=new tr(s.x,wn)):(F.map=new kt(s.x,s.y),F.map.depthTexture=new $n(s.x,s.y,wn)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=Ln,this.type===mr?(F.map.depthTexture.compareFunction=k?oc:ac,F.map.depthTexture.minFilter=xt,F.map.depthTexture.magFilter=xt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=At,F.map.depthTexture.magFilter=At);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let X=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,S);let ne=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let ue=0;ue<X;ue++){let fe=F.getCamera(ue);if(H.isPointLight){let J=F.camera,ye=F.matrix,me=H.distance||J.far;me!==J.far&&(J.far=me,J.updateProjectionMatrix()),wr.setFromMatrixPosition(H.matrixWorld),J.position.copy(wr),xc.copy(J.position),xc.add(Yv[ue]),J.up.copy(Zv[ue]),J.lookAt(xc),J.updateMatrixWorld(),ye.makeTranslation(-wr.x,-wr.y,-wr.z),Qu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Qu,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(F.map),i.clear());let J=F.getViewport(ue);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),z.viewport(a)}n=F.getFrustum(ue),b(g,S,fe,H,ne,this.type)}F.isPointLightShadow!==!0&&this.type===ws&&y(F,S),F.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(N,E,R)};function y(A,g){let S=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new kt(s.x,s.y,{format:yi,type:$t}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,S,m,_,null)}function T(A,g,S,N){let E=null,R=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)E=R;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=E.uuid,L=g.uuid,B=c[z];B===void 0&&(B={},c[z]=B);let V=B[L];V===void 0&&(V=E.clone(),B[L]=V,g.addEventListener("dispose",C)),E=V}if(E.visible=g.visible,E.wireframe=g.wireframe,N===ws?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:f[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let z=i.properties.get(E);z.light=S}return E}function b(A,g,S,N,E,R){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===ws)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let B=e.update(A),V=A.material;if(Array.isArray(V)){let H=B.groups;for(let F=0,G=H.length;F<G;F++){let k=H[F],X=V[k.materialIndex];if(X&&X.visible){let ne=T(A,X,N,R);A.onBeforeShadow(i,A,g,S,B,ne,k),i.renderBufferDirect(S,null,B,ne,A,k),A.onAfterShadow(i,A,g,S,B,ne,k)}}}else if(V.visible){let H=T(A,V,N,R);A.onBeforeShadow(i,A,g,S,B,H,null),i.renderBufferDirect(S,null,B,H,A,null),A.onAfterShadow(i,A,g,S,B,H,null)}}let L=A.children;for(let B=0,V=L.length;B<V;B++)b(L[B],g,S,N,E,R)}function C(A){A.target.removeEventListener("dispose",C);for(let S in c){let N=c[S],E=A.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}}function Jv(i,e){function t(){let P=!1,Z=new dt,re=null,ce=new dt(0,0,0,0);return{setMask:function(_e){re!==_e&&!P&&(i.colorMask(_e,_e,_e,_e),re=_e)},setLocked:function(_e){P=_e},setClear:function(_e,be,Oe,le,Ue){Ue===!0&&(_e*=le,be*=le,Oe*=le),Z.set(_e,be,Oe,le),ce.equals(Z)===!1&&(i.clearColor(_e,be,Oe,le),ce.copy(Z))},reset:function(){P=!1,re=null,ce.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,re=null,ce=null,_e=null;return{setReversed:function(be){if(Z!==be){let Oe=e.get("EXT_clip_control");be?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Z=be;let le=_e;_e=null,this.setClear(le)}},getReversed:function(){return Z},setTest:function(be){be?Me(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(be){re!==be&&!P&&(i.depthMask(be),re=be)},setFunc:function(be){if(Z&&(be=bu[be]),ce!==be){switch(be){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=be}},setLocked:function(be){P=be},setClear:function(be){_e!==be&&(_e=be,Z&&(be=1-be),i.clearDepth(be))},reset:function(){P=!1,re=null,ce=null,_e=null,Z=!1}}}function s(){let P=!1,Z=null,re=null,ce=null,_e=null,be=null,Oe=null,le=null,Ue=null;return{setTest:function(Be){P||(Be?Me(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Be){Z!==Be&&!P&&(i.stencilMask(Be),Z=Be)},setFunc:function(Be,Ae,tt){(re!==Be||ce!==Ae||_e!==tt)&&(i.stencilFunc(Be,Ae,tt),re=Be,ce=Ae,_e=tt)},setOp:function(Be,Ae,tt){(be!==Be||Oe!==Ae||le!==tt)&&(i.stencilOp(Be,Ae,tt),be=Be,Oe=Ae,le=tt)},setLocked:function(Be){P=Be},setClear:function(Be){Ue!==Be&&(i.clearStencil(Be),Ue=Be)},reset:function(){P=!1,Z=null,re=null,ce=null,_e=null,be=null,Oe=null,le=null,Ue=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,v=[],_=null,d=!1,p=null,y=null,T=null,b=null,C=null,A=null,g=null,S=new ot(0,0,0),N=0,E=!1,R=null,z=null,L=null,B=null,V=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=G>=2);let X=null,ne={},ue=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),J=new dt().fromArray(ue),ye=new dt().fromArray(fe);function me(P,Z,re,ce){let _e=new Uint8Array(4),be=i.createTexture();i.bindTexture(P,be),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<re;Oe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Z+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return be}let Ne={};Ne[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(ds),Y(!1),ae(Bl),Me(i.CULL_FACE),se(Kn);function Me(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Re(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Je(P,Z){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(i.bindFramebuffer(P,Z),u[P]=Z,!0)}function Le(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Ve(P,Z){let re=v,ce=!1;if(P){re=m.get(Z),re===void 0&&(re=[],m.set(Z,re));let _e=P.textures;if(re.length!==_e.length||re[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Oe=_e.length;be<Oe;be++)re[be]=i.COLOR_ATTACHMENT0+be;re.length=_e.length,ce=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ce=!0);ce&&i.drawBuffers(re)}function Ke(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let ie={[qi]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};ie[$h]=i.MIN,ie[Jh]=i.MAX;let q={[$a]:i.ZERO,[Kh]:i.ONE,[Qh]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[iu]:i.SRC_ALPHA_SATURATE,[Ja]:i.DST_COLOR,[eu]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[Gl]:i.ONE_MINUS_SRC_ALPHA,[nu]:i.ONE_MINUS_DST_COLOR,[tu]:i.ONE_MINUS_DST_ALPHA,[su]:i.CONSTANT_COLOR,[ru]:i.ONE_MINUS_CONSTANT_COLOR,[au]:i.CONSTANT_ALPHA,[ou]:i.ONE_MINUS_CONSTANT_ALPHA};function se(P,Z,re,ce,_e,be,Oe,le,Ue,Be){if(P===Kn){d===!0&&(Re(i.BLEND),d=!1);return}if(d===!1&&(Me(i.BLEND),d=!0),P!==Za){if(P!==p||Be!==E){if((y!==qi||C!==qi)&&(i.blendEquation(i.FUNC_ADD),y=qi,C=qi),Be)switch(P){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",P);break}else switch(P){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",P);break}T=null,b=null,A=null,g=null,S.set(0,0,0),N=0,p=P,E=Be}return}_e=_e||Z,be=be||re,Oe=Oe||ce,(Z!==y||_e!==C)&&(i.blendEquationSeparate(ie[Z],ie[_e]),y=Z,C=_e),(re!==T||ce!==b||be!==A||Oe!==g)&&(i.blendFuncSeparate(q[re],q[ce],q[be],q[Oe]),T=re,b=ce,A=be,g=Oe),(le.equals(S)===!1||Ue!==N)&&(i.blendColor(le.r,le.g,le.b,Ue),S.copy(le),N=Ue),p=P,E=!1}function ge(P,Z){P.side===Ft?Re(i.CULL_FACE):Me(i.CULL_FACE);let re=P.side===Ht;Z&&(re=!re),Y(re),P.blending===As&&P.transparent===!1?se(Kn):se(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ce=P.stencilWrite;o.setTest(ce),ce&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ve(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(P){R!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),R=P)}function ae(P){P!==Wh?(Me(i.CULL_FACE),P!==z&&(P===Bl?i.cullFace(i.BACK):P===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),z=P}function oe(P){P!==L&&(F&&i.lineWidth(P),L=P)}function ve(P,Z,re){P?(Me(i.POLYGON_OFFSET_FILL),(B!==Z||V!==re)&&(B=Z,V=re,a.getReversed()&&(Z=-Z,re=-re),i.polygonOffset(Z,re))):Re(i.POLYGON_OFFSET_FILL)}function we(P){P?Me(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Fe(P){P===void 0&&(P=i.TEXTURE0+H-1),X!==P&&(i.activeTexture(P),X=P)}function I(P,Z,re){re===void 0&&(X===null?re=i.TEXTURE0+H-1:re=X);let ce=ne[re];ce===void 0&&(ce={type:void 0,texture:void 0},ne[re]=ce),(ce.type!==P||ce.texture!==Z)&&(X!==re&&(i.activeTexture(re),X=re),i.bindTexture(P,Z||Ne[P]),ce.type=P,ce.texture=Z)}function je(){let P=ne[X];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function Se(){try{i.texSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function pt(){try{i.texSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function M(){try{i.texStorage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function D(){try{i.texImage2D(...arguments)}catch(P){Ye("WebGLState:",P)}}function j(){try{i.texImage3D(...arguments)}catch(P){Ye("WebGLState:",P)}}function K(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function pe(P,Z){f[P]!==Z&&(i.pixelStorei(P,Z),f[P]=Z)}function he(P){J.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function Q(P){ye.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ye.copy(P))}function te(P,Z){let re=c.get(Z);re===void 0&&(re=new WeakMap,c.set(Z,re));let ce=re.get(P);ce===void 0&&(ce=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,ce,ce),re.set(P,ce))}function xe(P,Z,re){let _e=c.get(Z).get(P);l[_e]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,re),l[_e]=re)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,ne={},u={},l={},m=new WeakMap,v=[],_=null,d=!1,p=null,y=null,T=null,b=null,C=null,A=null,g=null,S=new ot(0,0,0),N=0,E=!1,R=null,z=null,L=null,B=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Re,bindFramebuffer:Je,getBoundFramebuffer:Le,drawBuffers:Ve,useProgram:Ke,setBlending:se,setMaterial:ge,setFlipSided:Y,setCullFace:ae,setLineWidth:oe,setPolygonOffset:ve,setScissorTest:we,activeTexture:Fe,bindTexture:I,unbindTexture:je,compressedTexImage2D:qe,compressedTexImage3D:et,texImage2D:D,texImage3D:j,pixelStorei:pe,getParameter:K,updateUBOMapping:te,uniformBlockBinding:xe,texStorage2D:M,texStorage3D:x,texSubImage2D:Se,texSubImage3D:pt,compressedTexSubImage2D:He,compressedTexSubImage3D:We,scissor:he,viewport:Q,reset:Pe}}function Kv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,f=new Set,u,m=new WeakMap,v=new Set,_=new FinalizationRegistry(M=>v.delete(M)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,x){return d?new OffscreenCanvas(M,x):fs("canvas")}function y(M,x,D){let j=1,K=We(M);if((K.width>D||K.height>D)&&(j=D/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let pe=Math.floor(j*K.width),he=Math.floor(j*K.height);u===void 0&&(u=p(pe,he));let Q=x?p(pe,he):u;return Q.width=pe,Q.height=he,Q.getContext("2d").drawImage(M,0,0,pe,he),Ze("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+pe+"x"+he+")."),Q}else return"data"in M&&Ze("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),M;return M}function T(M){return M.type===un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function b(M){i.generateMipmap(M)}function C(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(M,x,D,j,K,pe=!1){if(M!==null){if(i[M]!==void 0)return i[M];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let he;j&&(he=e.get("EXT_texture_norm16"),he||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(D===i.FLOAT&&(Q=i.R32F),D===i.HALF_FLOAT&&(Q=i.R16F),D===i.UNSIGNED_BYTE&&(Q=i.R8),D===i.UNSIGNED_SHORT&&he&&(Q=he.R16_EXT),D===i.SHORT&&he&&(Q=he.R16_SNORM_EXT)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.R8UI),D===i.UNSIGNED_SHORT&&(Q=i.R16UI),D===i.UNSIGNED_INT&&(Q=i.R32UI),D===i.BYTE&&(Q=i.R8I),D===i.SHORT&&(Q=i.R16I),D===i.INT&&(Q=i.R32I)),x===i.RG&&(D===i.FLOAT&&(Q=i.RG32F),D===i.HALF_FLOAT&&(Q=i.RG16F),D===i.UNSIGNED_BYTE&&(Q=i.RG8),D===i.UNSIGNED_SHORT&&he&&(Q=he.RG16_EXT),D===i.SHORT&&he&&(Q=he.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RG8UI),D===i.UNSIGNED_SHORT&&(Q=i.RG16UI),D===i.UNSIGNED_INT&&(Q=i.RG32UI),D===i.BYTE&&(Q=i.RG8I),D===i.SHORT&&(Q=i.RG16I),D===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),D===i.UNSIGNED_INT&&(Q=i.RGB32UI),D===i.BYTE&&(Q=i.RGB8I),D===i.SHORT&&(Q=i.RGB16I),D===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),D===i.UNSIGNED_INT&&(Q=i.RGBA32UI),D===i.BYTE&&(Q=i.RGBA8I),D===i.SHORT&&(Q=i.RGBA16I),D===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(D===i.UNSIGNED_SHORT&&he&&(Q=he.RGB16_EXT),D===i.SHORT&&he&&(Q=he.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){let te=pe?Zs:at.getTransfer(K);D===i.FLOAT&&(Q=i.RGBA32F),D===i.HALF_FLOAT&&(Q=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Q=te===mt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&he&&(Q=he.RGBA16_EXT),D===i.SHORT&&he&&(Q=he.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(M,x){let D;return M?x===null||x===wn||x===Yi?D=i.DEPTH24_STENCIL8:x===un?D=i.DEPTH32F_STENCIL8:x===Ts&&(D=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===wn||x===Yi?D=i.DEPTH_COMPONENT24:x===un?D=i.DEPTH_COMPONENT32F:x===Ts&&(D=i.DEPTH_COMPONENT16),D}function S(M,x){return T(M)===!0||M.isFramebufferTexture&&M.minFilter!==At&&M.minFilter!==xt?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function N(M){let x=new WeakRef(M);n.get(M).__ref=x,v.add(x),_.register(M,x,x)}function E(M){let x=n.get(M).__ref;x!==void 0&&(v.delete(x),_.unregister(x))}function R(M){L(M.target)}function z(M){B(M.target)}function L(M){M.removeEventListener("dispose",R),E(M),H(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&f.delete(M)}function B(M){M.removeEventListener("dispose",z),E(M),G(M)}function V(){for(let M of v){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):L(x))}v.clear(),f.clear()}function H(M){let x=n.get(M);if(x.__webglInit===void 0)return;let D=M.source,j=m.get(D);if(j){let K=j[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&F(M),Object.keys(j).length===0&&m.delete(D)}n.remove(M)}function F(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let D=M.source,j=m.get(D);delete j[x.__cacheKey],a.memory.textures--}function G(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let D=M.depthTexture;if(D&&D.renderTarget===M&&L(D),M.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let pe=0;pe<x.__webglFramebuffer[K].length;pe++)i.deleteFramebuffer(x.__webglFramebuffer[K][pe]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=M.textures;for(let K=0,pe=j.length;K<pe;K++){let he=n.get(j[K]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(j[K])}n.remove(M)}let k=0;function X(){k=0}function ne(){return k}function ue(M){k=M}function fe(){let M=k;return M>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,M}function J(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function ye(M,x){let D=n.get(M);if(M.isVideoTexture&&pt(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&D.__version!==M.version){let j=M.image;if(j===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{se(D,M,x);return}}else M.isExternalTexture&&(D.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function me(M,x){let D=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&D.__version!==M.version){se(D,M,x);return}else M.isExternalTexture&&(D.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function Ne(M,x){let D=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&D.__version!==M.version){se(D,M,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function Me(M,x){let D=n.get(M);if(M.version>0&&D.__version!==M.version){ge(D,M,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let Re={[Oi]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},Je={[At]:i.NEAREST,[Ka]:i.NEAREST_MIPMAP_NEAREST,[Ql]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[hu]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Le={[pu]:i.NEVER,[lc]:i.ALWAYS,[mu]:i.LESS,[ac]:i.LEQUAL,[gu]:i.EQUAL,[oc]:i.GEQUAL,[vu]:i.GREATER,[xu]:i.NOTEQUAL};function Ve(M,x){let D=x.magFilter,j=x.minFilter;if(x.type===un&&x.format!==Ln&&x.format!==Bn&&e.has("OES_texture_float_linear")===!1&&((D!==At||j!==At&&j!==Ka)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=At,j=j!==At&&j!==xt&&x.mipmaps.length>0?Ka:At),i.texParameteri(M,i.TEXTURE_WRAP_S,Re[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Re[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Re[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,Je[D]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,Je[j]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Le[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===At||x.minFilter!==Ql&&x.minFilter!==jn||x.type===un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ke(M,x){let D=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",R),N(x));let j=x.source,K=m.get(j);K===void 0&&(K={},m.set(j,K));let pe=J(x);if(pe!==M.__cacheKey){K[pe]===void 0&&(K[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),K[pe].usedTimes++;let he=K[M.__cacheKey];he!==void 0&&(K[M.__cacheKey].usedTimes--,he.usedTimes===0&&F(x)),M.__cacheKey=pe,M.__webglTexture=K[pe].texture}return D}function ie(M,x,D){return Math.floor(Math.floor(M/D)/x)}function q(M,x,D,j){let pe=M.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,D,j,x.data);else{pe.sort((Pe,P)=>Pe.start-P.start);let he=0;for(let Pe=1;Pe<pe.length;Pe++){let P=pe[he],Z=pe[Pe],re=P.start+P.count,ce=ie(Z.start,x.width,4),_e=ie(P.start,x.width,4);Z.start<=re+1&&ce===_e&&ie(Z.start+Z.count-1,x.width,4)===ce?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++he,pe[he]=Z)}pe.length=he+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Pe=0,P=pe.length;Pe<P;Pe++){let Z=pe[Pe],re=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),_e=re%x.width,be=Math.floor(re/x.width),Oe=ce,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,_e,be,Oe,le,D,j,x.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function se(M,x,D){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let K=Ke(M,x),pe=x.source;t.bindTexture(j,M.__webglTexture,i.TEXTURE0+D);let he=n.get(pe);if(pe.version!==he.__version||K===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let le=at.getPrimaries(at.workingColorSpace),Ue=x.colorSpace===ei?null:at.getPrimaries(x.colorSpace),Be=x.colorSpace===ei||le===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let te=y(x.image,!1,s.maxTextureSize);te=He(x,te);let xe=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),P=A(x.internalFormat,xe,Pe,x.normalized,x.colorSpace,x.isVideoTexture);Ve(j,x);let Z,re=x.mipmaps,ce=x.isVideoTexture!==!0,_e=he.__version===void 0||K===!0,be=pe.dataReady,Oe=S(x,te);if(x.isDepthTexture)P=g(x.format===Bn,x.type),_e&&(ce?t.texStorage2D(i.TEXTURE_2D,1,P,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,P,te.width,te.height,0,xe,Pe,null));else if(x.isDataTexture)if(re.length>0){ce&&_e&&t.texStorage2D(i.TEXTURE_2D,Oe,P,re[0].width,re[0].height);for(let le=0,Ue=re.length;le<Ue;le++)Z=re[le],ce?be&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Pe,Z.data):t.texImage2D(i.TEXTURE_2D,le,P,Z.width,Z.height,0,xe,Pe,Z.data);x.generateMipmaps=!1}else ce?(_e&&t.texStorage2D(i.TEXTURE_2D,Oe,P,te.width,te.height),be&&q(x,te,xe,Pe)):t.texImage2D(i.TEXTURE_2D,0,P,te.width,te.height,0,xe,Pe,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ce&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,P,re[0].width,re[0].height,te.depth);for(let le=0,Ue=re.length;le<Ue;le++)if(Z=re[le],x.format!==An)if(xe!==null)if(ce){if(be)if(x.layerUpdates.size>0){let Be=gc(Z.width,Z.height,x.format,x.type);for(let Ae of x.layerUpdates){let tt=Z.data.subarray(Ae*Be/Z.data.BYTES_PER_ELEMENT,(Ae+1)*Be/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ae,Z.width,Z.height,1,xe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,te.depth,xe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,P,Z.width,Z.height,te.depth,0,Z.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,te.depth,xe,Pe,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,P,Z.width,Z.height,te.depth,0,xe,Pe,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ce&&_e&&t.texStorage2D(i.TEXTURE_2D,Oe,P,re[0].width,re[0].height);for(let le=0,Ue=re.length;le<Ue;le++)Z=re[le],x.format!==An?xe!==null?ce?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,P,Z.width,Z.height,0,Z.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?be&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Pe,Z.data):t.texImage2D(i.TEXTURE_2D,le,P,Z.width,Z.height,0,xe,Pe,Z.data)}else if(x.isDataArrayTexture)if(ce){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,P,te.width,te.height,te.depth),be)if(x.layerUpdates.size>0){let le=gc(te.width,te.height,x.format,x.type);for(let Ue of x.layerUpdates){let Be=te.data.subarray(Ue*le/te.data.BYTES_PER_ELEMENT,(Ue+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,te.width,te.height,1,xe,Pe,Be)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,xe,Pe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,te.width,te.height,te.depth,0,xe,Pe,te.data);else if(x.isData3DTexture)ce?(_e&&t.texStorage3D(i.TEXTURE_3D,Oe,P,te.width,te.height,te.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,xe,Pe,te.data)):t.texImage3D(i.TEXTURE_3D,0,P,te.width,te.height,te.depth,0,xe,Pe,te.data);else if(x.isFramebufferTexture){if(_e)if(ce)t.texStorage2D(i.TEXTURE_2D,Oe,P,te.width,te.height);else{let le=te.width,Ue=te.height;for(let Be=0;Be<Oe;Be++)t.texImage2D(i.TEXTURE_2D,Be,P,le,Ue,0,xe,Pe,null),le>>=1,Ue>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),f.add(x),le.onpaint=tt=>{let It=tt.changedElements;for(let mn of f)It.includes(mn.image)&&(mn.needsUpdate=!0)},le.requestPaint();return}let Ue;try{Ue=le.getElementImageDefaultSize(te)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;le.requestPaint();return}let Be=Math.ceil(Ue.width),Ae=Math.ceil(Ue.height);if(Be===0||Ae===0)return;(_e||M.__width!==Be||M.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=Be,M.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Be,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ce&&_e){let le=We(re[0]);t.texStorage2D(i.TEXTURE_2D,Oe,P,le.width,le.height)}for(let le=0,Ue=re.length;le<Ue;le++)Z=re[le],ce?be&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe,Pe,Z):t.texImage2D(i.TEXTURE_2D,le,P,xe,Pe,Z);x.generateMipmaps=!1}else if(ce){if(_e){let le=We(te);t.texStorage2D(i.TEXTURE_2D,Oe,P,le.width,le.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Pe,te)}else t.texImage2D(i.TEXTURE_2D,0,P,xe,Pe,te);T(x)&&x.mipmapsAutoUpdate===!0&&b(j),he.__version=pe.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function ge(M,x,D){if(x.image.length!==6)return;let j=Ke(M,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+D);let pe=n.get(K);if(K.version!==pe.__version||j===!0){t.activeTexture(i.TEXTURE0+D);let he=at.getPrimaries(at.workingColorSpace),Q=x.colorSpace===ei?null:at.getPrimaries(x.colorSpace),te=x.colorSpace===ei||he===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let xe=x.isCompressedTexture||x.image[0].isCompressedTexture,Pe=x.image[0]&&x.image[0].isDataTexture,P=[];for(let Ae=0;Ae<6;Ae++)!xe&&!Pe?P[Ae]=y(x.image[Ae],!0,s.maxCubemapSize):P[Ae]=Pe?x.image[Ae].image:x.image[Ae],P[Ae]=He(x,P[Ae]);let Z=P[0],re=r.convert(x.format,x.colorSpace),ce=r.convert(x.type),_e=A(x.internalFormat,re,ce,x.normalized,x.colorSpace),be=x.isVideoTexture!==!0,Oe=pe.__version===void 0||j===!0,le=K.dataReady,Ue=S(x,Z);Ve(i.TEXTURE_CUBE_MAP,x);let Be;if(x.isDepthTexture){if(_e=g(x.format===Bn,x.type),Oe)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Z.width,Z.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,Z.width,Z.height,0,re,ce,null)}else if(xe){be&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,_e,Z.width,Z.height);for(let Ae=0;Ae<6;Ae++){Be=P[Ae].mipmaps;for(let tt=0;tt<Be.length;tt++){let It=Be[tt];x.format!==An?re!==null?be?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,0,0,It.width,It.height,re,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,_e,It.width,It.height,0,It.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,0,0,It.width,It.height,re,ce,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,_e,It.width,It.height,0,re,ce,It.data)}}}else{if(Be=x.mipmaps,be&&Oe){Be.length>0&&Ue++;let Ae=We(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,_e,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Pe){be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,P[Ae].width,P[Ae].height,re,ce,P[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,P[Ae].width,P[Ae].height,0,re,ce,P[Ae].data);for(let tt=0;tt<Be.length;tt++){let mn=Be[tt].image[Ae].image;be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,0,0,mn.width,mn.height,re,ce,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,_e,mn.width,mn.height,0,re,ce,mn.data)}}else{be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,re,ce,P[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,re,ce,P[Ae]);for(let tt=0;tt<Be.length;tt++){let It=Be[tt];be?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,0,0,re,ce,It.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,_e,re,ce,It.image[Ae])}}}T(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),pe.__version=K.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Y(M,x,D,j,K,pe){let he=r.convert(D.format,D.colorSpace),Q=r.convert(D.type),te=A(D.internalFormat,he,Q,D.normalized,D.colorSpace),xe=n.get(x),Pe=n.get(D);if(Pe.__renderTarget=x,!xe.__hasExternalTextures){let P=Math.max(1,x.width>>pe),Z=Math.max(1,x.height>>pe);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,pe,te,P,Z,x.depth,0,he,Q,null):t.texImage2D(K,pe,te,P,Z,0,he,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,K,Pe.__webglTexture,0,et(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,K,Pe.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(M,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let j=x.depthTexture,K=j&&j.isDepthTexture?j.type:null,pe=g(x.stencilBuffer,K),he=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(x),pe,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(x),pe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,M)}else{let j=x.textures;for(let K=0;K<j.length;K++){let pe=j[K],he=r.convert(pe.format,pe.colorSpace),Q=r.convert(pe.type),te=A(pe.internalFormat,he,Q,pe.normalized,pe.colorSpace);Se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(x),te,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(x),te,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,te,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(M,x,D){let j=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let pe=j?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||pe.width!==x.width||pe.height!==x.height)&&(pe.width=x.width,pe.height=x.height,x.depthTexture.needsUpdate=!0),j?Me(x.depthTexture,0):ye(x.depthTexture,0);let he=K.__webglTexture,Q=et(x),te=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,xe=x.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ln)Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,he,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,he,0);else if(x.depthTexture.format===Bn)Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,he,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(M){let x=n.get(M),D=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let j=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=j}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let j=0;j<6;j++)oe(x.__webglFramebuffer[j],M,j);else M.texture.mipmaps.length>0?oe(x.__webglFramebuffer[0],M,0):oe(x.__webglFramebuffer,M,0);else if(D){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),ae(x.__webglDepthbuffer[j],M,!1);else{let K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,pe)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ae(x.__webglDepthbuffer,M,!1);else{let K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(M,x,D){let j=n.get(M);x!==void 0&&Y(j.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&ve(M)}function Fe(M){let x=M.texture,D=n.get(M),j=n.get(x);M.addEventListener("dispose",z),N(M);let K=M.textures,pe=M.isWebGLCubeRenderTarget===!0,he=K.length>1;if(he||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),pe){D.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){D.__webglFramebuffer[Q]=[];for(let te=0;te<x.mipmaps.length;te++)D.__webglFramebuffer[Q][te]=i.createFramebuffer()}else D.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){D.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)D.__webglFramebuffer[Q]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(he)for(let Q=0,te=K.length;Q<te;Q++){let xe=n.get(K[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&Se(M)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Q=0;Q<K.length;Q++){let te=K[Q];D.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[Q]);let xe=r.convert(te.format,te.colorSpace),Pe=r.convert(te.type),P=A(te.internalFormat,xe,Pe,te.normalized,te.colorSpace,M.isXRRenderTarget===!0),Z=et(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,D.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(D.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let te=0;te<x.mipmaps.length;te++)Y(D.__webglFramebuffer[Q][te],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else Y(D.__webglFramebuffer[Q],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Q=0,te=K.length;Q<te;Q++){let xe=K[Q],Pe=n.get(xe),P=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(P=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Pe.__webglTexture),Ve(P,xe),Y(D.__webglFramebuffer,M,xe,i.COLOR_ATTACHMENT0+Q,P,0),T(xe)&&b(P)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Q=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,j.__webglTexture),Ve(Q,x),x.mipmaps.length>0)for(let te=0;te<x.mipmaps.length;te++)Y(D.__webglFramebuffer[te],M,x,i.COLOR_ATTACHMENT0,Q,te);else Y(D.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,Q,0);T(x)?b(Q):x.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&ve(M)}function I(M){let x=M.textures;for(let D=0,j=x.length;D<j;D++){let K=x[D];if(T(K)&&K.mipmapsAutoUpdate===!0){let pe=C(M),he=n.get(K).__webglTexture;t.bindTexture(pe,he),b(pe),t.unbindTexture()}}}let je=[];function qe(M){if(M.samples>0){if(Se(M)===!1){let x=M.textures,D=M.width,j=M.height,K=i.COLOR_BUFFER_BIT,pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(M),Q=x.length>1;if(Q)for(let xe=0;xe<x.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let xe=0;xe<x.length;xe++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[xe]);let Pe=n.get(x[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,D,j,0,0,D,j,K,i.NEAREST),l===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+xe),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&je.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<x.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,he.__webglColorRenderbuffer[xe]);let Pe=n.get(x[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function et(M){return Math.min(s.maxSamples,M.samples)}function Se(M){let x=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pt(M){let x=a.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function He(M,x){let D=M.colorSpace,j=M.format,K=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||D!==Yn&&D!==ei&&(at.getTransfer(D)===mt?(j!==An||K!==hn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",D)),x}function We(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=X,this.getTextureUnits=ne,this.setTextureUnits=ue,this.setTexture2D=ye,this.setTexture2DArray=me,this.setTexture3D=Ne,this.setTextureCube=Me,this.rebindTextures=we,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Se,this.dispose=V}function Qv(i,e){function t(n,s=ei){let r,a=at.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===ec)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===An)return i.RGBA;if(n===Ln)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===to)return i.RED;if(n===no)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===xr||n===_r||n===yr||n===Mr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===ao||n===oo||n===lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===Sr||n===mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===ho)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fo)return r.COMPRESSED_R11_EAC;if(n===po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sr)return r.COMPRESSED_RG11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===bo||n===wo||n===Ao||n===To||n===Eo||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Io||n===Lo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Do||n===br||n===Uo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:jv,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends Nn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,v=null,_=typeof XRWebGLBinding<"u",d=new Tc,p={},y=t.getContextAttributes(),T=null,b=null,C=[],A=[],g=new de,S=null,N=null,E=new Gt;E.viewport=new dt;let R=new Gt;R.viewport=new dt;let z=[E,R],L=new qa,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ye=C[J];return ye===void 0&&(ye=new vs,C[J]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(J){let ye=C[J];return ye===void 0&&(ye=new vs,C[J]=ye),ye.getGripSpace()},this.getHand=function(J){let ye=C[J];return ye===void 0&&(ye=new vs,C[J]=ye),ye.getHandSpace()};function H(J){let ye=A.indexOf(J.inputSource);if(ye===-1)return;let me=C[ye];me!==void 0&&(me.update(J.inputSource,J.frame,c||a),me.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let J=0;J<C.length;J++){let ye=A[J];ye!==null&&(A[J]=null,C[J].disconnect(ye))}B=null,V=null,d.reset();for(let J in p)delete p[J];if(e.setRenderTarget(T),m=null,u=null,f=null,s=null,b=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ne=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?Bn:Ln,Ne=y.stencil?Yi:wn);let Re={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new kt(u.textureWidth,u.textureHeight,{format:An,type:hn,depthTexture:new $n(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new kt(m.framebufferWidth,m.framebufferHeight,{format:An,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G(J){for(let ye=0;ye<J.removed.length;ye++){let me=J.removed[ye],Ne=A.indexOf(me);Ne>=0&&(A[Ne]=null,C[Ne].disconnect(me))}for(let ye=0;ye<J.added.length;ye++){let me=J.added[ye],Ne=A.indexOf(me);if(Ne===-1){for(let Re=0;Re<C.length;Re++)if(Re>=A.length){A.push(me),Ne=Re;break}else if(A[Re]===null){A[Re]=me,Ne=Re;break}if(Ne===-1)break}let Me=C[Ne];Me&&Me.connect(me)}}function k(J,ye){ye===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ye.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ye=J.near,me=J.far;d.texture!==null&&(d.depthNear>0&&(ye=d.depthNear),d.depthFar>0&&(me=d.depthFar)),L.near=R.near=E.near=ye,L.far=R.far=E.far=me,(B!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,V=L.far),L.layers.mask=J.layers.mask|6,E.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Ne=J.parent,Me=L.cameras;k(L,Ne);for(let Re=0;Re<Me.length;Re++)k(Me[Re],Ne);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),X(J,L,Ne)};function X(J,ye,me){me===null?J.matrix.copy(ye.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(ye.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ma*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(J){return p[J]};let ne=null;function ue(J,ye){if(h=ye.getViewerPose(c||a),v=ye,h!==null){let me=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Ne=!1;me.length!==L.cameras.length&&(L.cameras.length=0,Ne=!0);for(let Le=0;Le<me.length;Le++){let Ve=me[Le],Ke=null;if(m!==null)Ke=m.getViewport(Ve);else{let q=f.getViewSubImage(u,Ve);Ke=q.viewport,Le===0&&(e.setRenderTargetTextures(b,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(b))}let ie=z[Le];ie===void 0&&(ie=new Gt,ie.layers.enable(Le),ie.viewport=new dt,z[Le]=ie),ie.matrix.fromArray(Ve.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ve.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Le===0&&(L.matrix.copy(ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ne===!0&&L.cameras.push(ie)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Le=f.getDepthInformation(me[0]);Le&&Le.isValid&&Le.texture&&d.init(Le,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<me.length;Le++){let Ve=me[Le].camera;if(Ve){let Ke=p[Ve];Ke||(Ke=new nr,p[Ve]=Ke);let ie=f.getCameraImage(Ve);Ke.sourceTexture=ie}}}}for(let me=0;me<C.length;me++){let Ne=A[me],Me=C[me];Ne!==null&&Me!==void 0&&Me.update(Ne,ye,c||a)}ne&&ne(J,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),v=null}let fe=new ju;fe.setAnimationLoop(ue),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}},tx=new gt,cd=new Qe;cd.set(-1,0,0,0,1,0,0,0,1);function nx(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,fc(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,y,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),v(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),_(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,y,T):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Ht&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Ht&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let y=e.get(p),T=y.envMap,b=y.envMapRotation;T&&(d.envMap.value=T,d.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(cd),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,y,T){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*y,d.scale.value=T*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,y){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,p){p.matcap&&(d.matcap.value=p.matcap)}function _(d,p){let y=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ix(i,e,t,n){let s={},r={};function a(y,T){let b=T.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,T){let b=s[y.id];b===void 0&&(v(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",d));let C=T.program;n.updateUBOMapping(y,C);let A=e.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let T=i.createBuffer(),b=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],b=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,g=b.length;A<g;A++){let S=b[A];if(Array.isArray(S))for(let N=0,E=S.length;N<E;N++)h(S[N],A,N,C);else h(S,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,b,C){if(u(y,T,b,C)===!0){let A=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let N=0;N<g.length;N++){let E=g[N],R=_(E,!0);f(E,y.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function f(y,T,b){typeof y=="number"||typeof y=="boolean"?T[b]=y:y.isMatrix3?(T[b]=y.elements[0],T[b+1]=y.elements[1],T[b+2]=y.elements[2],T[b+3]=0,T[b+4]=y.elements[3],T[b+5]=y.elements[4],T[b+6]=y.elements[5],T[b+7]=0,T[b+8]=y.elements[6],T[b+9]=y.elements[7],T[b+10]=y.elements[8],T[b+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-b),b):y.toArray(T,b)}function u(y,T,b,C){let A=y.value,g=T+"_"+b;if(Array.isArray(A)){C[g]===void 0&&(C[g]=[]);let S=C[g],N=!1;for(let E=0;E<A.length;E++)m(A[E],S,E)===!0&&(N=!0);return N}return m(A,C,g)}function m(y,T,b){if(T[b]===void 0)return typeof y=="number"||typeof y=="boolean"?T[b]=y:ArrayBuffer.isView(y)?T[b]=y.slice():T[b]=y.clone(),!0;{let C=T[b];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return T[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function v(y){let T=y.uniforms,b=0,C=16;for(let g=0,S=T.length;g<S;g++){let N=Array.isArray(T[g])?T[g]:[T[g]];for(let E=0,R=N.length;E<R;E++){let z=N[E],L=Array.isArray(z.value)?z.value:[z.value],B=Array.isArray(T[g])||Array.isArray(z.value),V=b;for(let F=0,G=L.length;F<G;F++){let k=L[F],X=_(k,B),ne=b%C,ue=ne%X.boundary,fe=ne+ue;b+=ue,fe!==0&&C-fe<X.storage&&(b+=C-fe),F===0&&(V=b),b+=X.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((b-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let A=b%C;return A>0&&(b+=C-A),y.__size=b,y.__cache={},this}function _(y,T){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(y){let T=y.target;T.removeEventListener("dispose",d),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function rx(){return zn===null&&(zn=new Bi(sx,16,16,yi,$t),zn.name="DFG_LUT",zn.minFilter=xt,zn.magFilter=xt,zn.wrapS=Pn,zn.wrapT=Pn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var Rs=class{constructor(e={}){let{canvas:t=yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=hn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let _=m,d=new Set([so,io,no]),p=new Set([hn,wn,Ts,Yi,ja,eo]),y=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,g=[],S=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,z=null,L=null,B=null,V=null;this._outputColorSpace=Vt;let H=0,F=0,G=null,k=-1,X=null,ne=new dt,ue=new dt,fe=null,J=new ot(0),ye=0,me=t.width,Ne=t.height,Me=1,Re=null,Je=null,Le=new dt(0,0,me,Ne),Ve=new dt(0,0,me,Ne),Ke=!1,ie=new zi,q=new Ta,se=!1,ge=!1,Y=new gt,ae=new U,oe=new dt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Fe(){return G===null?Me:1}let I=n;function je(w,O){return t.getContext(w,O)}let qe,et,Se,pt,He,We,M,x,D,j,K,pe,he,Q,te,xe,Pe,P,Z,re,ce,_e,be;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),I===null){let O="webgl2";if(I=je(O,w),I===null)throw je(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(w){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ye("WebGLRenderer: "+w.message),w}function Oe(){qe=new gg(I),qe.init(),ce=new Qv(I,qe),et=new rg(I,qe,e,ce),Se=new Jv(I,qe),et.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),L=I.createFramebuffer(),B=I.createFramebuffer(),V=I.createFramebuffer(),pt=new _g(I),He=new Fv,We=new Kv(I,qe,Se,He,et,ce,pt),M=new mg(E),x=new xp(I),_e=new ig(I,x),D=new vg(I,x,pt,_e),j=new Mg(I,D,x,_e,pt),P=new yg(I,et,We),te=new ag(He),K=new Uv(E,M,qe,et,_e,te),pe=new nx(E,He),he=new Bv,Q=new Wv(qe),Pe=new ng(E,M,Se,j,v,l),xe=new $v(E,j,et),be=new ix(I,pt,et,Se),Z=new sg(I,qe,pt),re=new xg(I,qe,pt),pt.programs=K.programs,E.capabilities=et,E.extensions=qe,E.properties=He,E.renderLists=he,E.shadowMap=xe,E.state=Se,E.info=pt}_!==hn&&(N=new bg(_,t.width,t.height,o,s,r));let le=new Ec(E,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w===void 0||w===Me||(Me=w,this.setSize(me,Ne,!1))},this.getSize=function(w){return w.set(me,Ne)},this.setSize=function(w,O,ee=!0){if(le.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}me=w,Ne=O,t.width=Math.floor(w*Me),t.height=Math.floor(O*Me),ee===!0&&(t.style.width=w+"px",t.style.height=O+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(me*Me,Ne*Me).floor()},this.setDrawingBufferSize=function(w,O,ee){me=w,Ne=O,Me=ee,t.width=Math.floor(w*ee),t.height=Math.floor(O*ee),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===hn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ne)},this.getViewport=function(w){return w.copy(Le)},this.setViewport=function(w,O,ee,W){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,O,ee,W),Se.viewport(ne.copy(Le).multiplyScalar(Fe()).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,O,ee,W){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,O,ee,W),Se.scissor(ue.copy(Ve).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(w){Se.setScissorTest(Ke=w)},this.setOpaqueSort=function(w){Re=w},this.setTransparentSort=function(w){Je=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,ee=!0){let W=0;if(w){let $=!1;if(G!==null){let Te=G.texture.format;$=d.has(Te)}if($){let Te=G.texture.type,ze=p.has(Te),Ee=Pe.getClearColor(),De=Pe.getClearAlpha(),Xe=Ee.r,$e=Ee.g,rt=Ee.b;ze?(y[0]=Xe,y[1]=$e,y[2]=rt,y[3]=De,I.clearBufferuiv(I.COLOR,0,y)):(T[0]=Xe,T[1]=$e,T[2]=rt,T[3]=De,I.clearBufferiv(I.COLOR,0,T))}else W|=I.COLOR_BUFFER_BIT}O&&(W|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),z=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),N!==null&&N.dispose(),Pe.dispose(),he.dispose(),Q.dispose(),We.dispose(),He.dispose(),M.dispose(),j.dispose(),D.dispose(),_e.dispose(),be.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",Jc),le.removeEventListener("sessionend",Kc),Ri.stop()};function Ue(w){w.preventDefault(),hc("WebGLRenderer: Context Lost."),R=!0}function Be(){hc("WebGLRenderer: Context Restored."),R=!1;let w=pt.autoReset,O=xe.enabled,ee=xe.autoUpdate,W=xe.needsUpdate,$=xe.type;Oe(),pt.autoReset=w,xe.enabled=O,xe.autoUpdate=ee,xe.needsUpdate=W,xe.type=$}function Ae(w){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){let O=w.target;O.removeEventListener("dispose",tt),It(O)}function It(w){mn(w),He.remove(w)}function mn(w){let O=He.get(w).programs;O!==void 0&&(O.forEach(function(ee){K.releaseProgram(ee)}),(w.isShaderMaterial||w.isNodeMaterial)&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,ee,W,$,Te){O===null&&(O=ve);let ze=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=ef(w,O,ee,W,$);Se.setMaterial(W,ze);let De=ee.index,Xe=1;if(W.wireframe===!0){if(De=D.getWireframeAttribute(ee),De===void 0)return;Xe=2}let $e=ee.drawRange,rt=ee.attributes.position,Ge=$e.start*Xe,st=($e.start+$e.count)*Xe;Te!==null&&(Ge=Math.max(Ge,Te.start*Xe),st=Math.min(st,(Te.start+Te.count)*Xe)),De!==null?(Ge=Math.max(Ge,0),st=Math.min(st,De.count)):rt!=null&&(Ge=Math.max(Ge,0),st=Math.min(st,rt.count));let Ct=st-Ge;if(Ct<0||Ct===1/0)return;_e.setup($,W,Ee,ee,De);let yt,vt=Z;if(De!==null&&(yt=x.get(De),vt=re,vt.setIndex(yt)),$.isMesh)W.wireframe===!0?(Se.setLineWidth(W.wireframeLinewidth*Fe()),vt.setMode(I.LINES)):vt.setMode(I.TRIANGLES);else if($.isLine){let Wt=W.linewidth;Wt===void 0&&(Wt=1),Se.setLineWidth(Wt*Fe()),$.isLineSegments?vt.setMode(I.LINES):$.isLineLoop?vt.setMode(I.LINE_LOOP):vt.setMode(I.LINE_STRIP)}else $.isPoints?vt.setMode(I.POINTS):$.isSprite&&vt.setMode(I.TRIANGLES);if($.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))vt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Wt=$._multiDrawStarts,ke=$._multiDrawCounts,Kt=$._multiDrawCount,ut=De?x.get(De).bytesPerElement:1,Pi=He.get(W).currentProgram.getUniforms();for(let Xt=0;Xt<Kt;Xt++)Pi.setValue(I,"_gl_DrawID",Xt),vt.render(Wt[Xt]/ut,ke[Xt])}else if($.isInstancedMesh)vt.renderInstances(Ge,Ct,$.count);else if(ee.isInstancedBufferGeometry){let Wt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ke=Math.min(ee.instanceCount,Wt);vt.renderInstances(Ge,Ct,ke)}else vt.render(Ge,Ct)};function $c(w,O,ee,W){z!==null&&w.isNodeMaterial&&z.setObject(W,w),se===!0&&te.setState(w,ee,!1),w.transparent===!0&&w.side===Ft&&w.forceSinglePass===!1?(w.side=Ht,w.needsUpdate=!0,Os(w,O,W),w.side=xi,w.needsUpdate=!0,Os(w,O,W),w.side=Ft):Os(w,O,W)}this.compile=function(w,O,ee=null){ee===null&&(ee=w),z!==null&&z.renderStart(w,O,ee),A=Q.get(ee),A.init(O),S.push(A),ee.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),w!==ee&&w.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),ge=this.localClippingEnabled,se=te.init(this.clippingPlanes,ge),se===!0&&te.setGlobalState(this.clippingPlanes,O),z!==null&&xe.render(A.state.shadowsArray,ee,O);let W=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Te=$.material;if(Te)if(Array.isArray(Te))for(let ze=0;ze<Te.length;ze++){let Ee=Te[ze];$c(Ee,ee,O,$),W.add(Ee)}else $c(Te,ee,O,$),W.add(Te)}),A=S.pop(),z!==null&&z.renderEnd(),W},this.compileAsync=function(w,O,ee=null){let W=this.compile(w,O,ee);return new Promise($=>{function Te(){if(W.forEach(function(ze){let De=He.get(ze).currentProgram;(De===void 0||De.isReady())&&W.delete(ze)}),W.size===0){$(w);return}setTimeout(Te,10)}qe.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let jo=null;function Qd(w){jo&&jo(w)}function Jc(){Ri.stop()}function Kc(){Ri.start()}let Ri=new ju;Ri.setAnimationLoop(Qd),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(w){jo=w,le.setAnimationLoop(w),w===null?Ri.stop():Ri.start()},le.addEventListener("sessionstart",Jc),le.addEventListener("sessionend",Kc),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;z!==null&&z.renderStart(w,O);let ee=le.enabled===!0&&le.isPresenting===!0,W=N!==null&&(G===null||ee)&&N.begin(E,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,O,G),A=Q.get(w,S.length),A.init(O),A.state.textureUnits=We.getTextureUnits(),S.push(A),Y.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?q.setFromArrayCamera(O):ie.setFromProjectionMatrix(Y,fn,O.reversedDepth),ge=this.localClippingEnabled,se=te.init(this.clippingPlanes,ge),C=he.get(w,g.length),C.init(),g.push(C),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let ze=E.xr.getDepthSensingMesh();ze!==null&&el(ze,O,-1/0,E.sortObjects)}el(w,O,0,E.sortObjects),C.finish(),z!==null&&z.updateLights(A.state.lightsArray),E.sortObjects===!0&&C.sort(Re,Je),we=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,we&&Pe.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),se===!0&&te.beginShadows();let $=A.state.shadowsArray;if(xe.render($,w,O),se===!0&&te.endShadows(),(W&&N.hasRenderPass())===!1){let ze=C.opaque,Ee=C.transmissive;if(A.setupLights(),O.isArrayCamera){let De=O.cameras;if(Ee.length>0)for(let Xe=0,$e=De.length;Xe<$e;Xe++){let rt=De[Xe];jc(ze,Ee,w,rt)}we&&Pe.render(w);for(let Xe=0,$e=De.length;Xe<$e;Xe++){let rt=De[Xe];Qc(C,w,rt,rt.viewport)}}else Ee.length>0&&jc(ze,Ee,w,O),we&&Pe.render(w),Qc(C,w,O)}G!==null&&F===0&&(We.updateMultisampleRenderTarget(G),We.updateRenderTargetMipmap(G)),W&&N.end(E),w.isScene===!0&&w.onAfterRender(E,w,O),_e.resetDefaultState(),k=-1,X=null,S.pop(),S.length>0?(A=S[S.length-1],We.setTextureUnits(A.state.textureUnits),se===!0&&te.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,z!==null&&z.renderEnd()};function el(w,O,ee,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let ze=O.isArrayCamera?q:ie;if(!w.frustumCulled||w.intersectsFrustum(ze)){W&&oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Y);let Ee=j.update(w),De=w.material;De.visible&&C.push(w,Ee,De,ee,oe.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let ze=O.isArrayCamera?q:ie;if(!w.frustumCulled||w.intersectsFrustum(ze)){let Ee=j.update(w),De=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),oe.copy(w.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),oe.copy(Ee.boundingSphere.center)),oe.applyMatrix4(w.matrixWorld).applyMatrix4(Y)),Array.isArray(De)){let Xe=Ee.groups;for(let $e=0,rt=Xe.length;$e<rt;$e++){let Ge=Xe[$e],st=De[Ge.materialIndex];st&&st.visible&&C.push(w,Ee,st,ee,oe.z,Ge,O)}}else De.visible&&C.push(w,Ee,De,ee,oe.z,null,O)}}}let Te=w.children;for(let ze=0,Ee=Te.length;ze<Ee;ze++)el(Te[ze],O,ee,W)}function Qc(w,O,ee,W){let{opaque:$,transmissive:Te,transparent:ze}=w;A.setupLightsView(ee),se===!0&&te.setGlobalState(E.clippingPlanes,ee),W&&Se.viewport(ne.copy(W)),$.length>0&&Ir($,O,ee),Te.length>0&&Ir(Te,O,ee),ze.length>0&&Ir(ze,O,ee),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function jc(w,O,ee,W){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){let Ge=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new kt(1,1,{generateMipmaps:!0,type:Ge?$t:hn,minFilter:jn,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Te=A.state.transmissionRenderTarget[W.id],ze=W.viewport||ne;Te.setSize(ze.z*E.transmissionResolutionScale,ze.w*E.transmissionResolutionScale);let Ee=E.getRenderTarget(),De=E.getActiveCubeFace(),Xe=E.getActiveMipmapLevel();E.setRenderTarget(Te),E.getClearColor(J),ye=E.getClearAlpha(),ye<1&&E.setClearColor(16777215,.5),E.clear(),we&&Pe.render(ee);let $e=E.toneMapping;E.toneMapping=jt;let rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),se===!0&&te.setGlobalState(E.clippingPlanes,W),Ir(w,ee,W),We.updateMultisampleRenderTarget(Te),We.updateRenderTargetMipmap(Te),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let st=0,Ct=O.length;st<Ct;st++){let yt=O[st],{object:vt,geometry:Wt,material:ke,group:Kt}=yt;if(ke.side===Ft&&vt.layers.test(W.layers)){let ut=ke.side;ke.side=Ht,ke.needsUpdate=!0,eh(vt,ee,W,Wt,ke,Kt),ke.side=ut,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(We.updateMultisampleRenderTarget(Te),We.updateRenderTargetMipmap(Te))}E.setRenderTarget(Ee,De,Xe),E.setClearColor(J,ye),rt!==void 0&&(W.viewport=rt),E.toneMapping=$e}function Ir(w,O,ee){let W=O.isScene===!0?O.overrideMaterial:null;for(let $=0,Te=w.length;$<Te;$++){let ze=w[$],{object:Ee,geometry:De,group:Xe}=ze,$e=ze.material;$e.allowOverride===!0&&W!==null&&($e=W),Ee.layers.test(ee.layers)&&eh(Ee,O,ee,De,$e,Xe)}}function eh(w,O,ee,W,$,Te){z!==null&&$.isNodeMaterial&&z.setObject(w,$),w.onBeforeRender(E,O,ee,W,$,Te),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(E,O,ee,W,w,Te),$.transparent===!0&&$.side===Ft&&$.forceSinglePass===!1?($.side=Ht,$.needsUpdate=!0,E.renderBufferDirect(ee,O,W,$,w,Te),$.side=xi,$.needsUpdate=!0,E.renderBufferDirect(ee,O,W,$,w,Te),$.side=Ft):E.renderBufferDirect(ee,O,W,$,w,Te),w.onAfterRender(E,O,ee,W,$,Te)}function th(w){let O=0;for(let ee of w)ee.texture!==null&&O++;return O}function Os(w,O,ee){O.isScene!==!0&&(O=ve);let W=He.get(w),$=A.state.lights,Te=A.state.shadowsArray,ze=$.state.version,Ee=K.getParameters(w,$.state,Te,O,ee,A.state.lightProbeGridArray),De=K.getProgramCacheKey(Ee),Xe=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let $e=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=M.get(w.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Xe===void 0&&(w.addEventListener("dispose",tt),Xe=new Map,W.programs=Xe,W.programVariants=new Map);let rt=Xe.get(De);if(rt!==void 0){if(W.currentProgram===rt&&W.lightsStateVersion===ze)return ih(w,Ee),rt}else Ee.uniforms=K.getUniforms(w),z!==null&&w.isNodeMaterial&&z.build(w,ee,Ee),w.onBeforeCompile(Ee,E),rt=K.acquireProgram(Ee,De),Xe.set(De,rt),W.uniforms=Ee.uniforms;let Ge=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ge.clippingPlanes=te.uniform),ih(w,Ee),W.needsLights=nf(w),W.lightsStateVersion=ze,W.needsLights&&(Ge.ambientLightColor.value=$.state.ambient,Ge.sunLights.value=$.state.sun,Ge.sunLightShadows.value=$.state.sunShadow,Ge.directionalLights.value=$.state.directional,Ge.directionalLightShadows.value=$.state.directionalShadow,Ge.spotLights.value=$.state.spot,Ge.spotLightShadows.value=$.state.spotShadow,Ge.rectAreaLights.value=$.state.rectArea,Ge.ltc_1.value=$.state.rectAreaLTC1,Ge.ltc_2.value=$.state.rectAreaLTC2,Ge.pointLights.value=$.state.point,Ge.pointLightShadows.value=$.state.pointShadow,Ge.hemisphereLights.value=$.state.hemi,Ge.sunShadowMatrix.value=$.state.sunShadowMatrix,Ge.sunShadowCascade.value=$.state.sunShadowCascade,Ge.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ge.spotLightMatrix.value=$.state.spotLightMatrix,Ge.spotLightMap.value=$.state.spotLightMap,Ge.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=th(A.state.lightProbeGridArray),W.currentProgram=rt,W.uniformsList=null,rt}function jd(w,O,ee,W,$){let Te=He.get(w),ze=Te.currentProgram.id+","+W+","+$,Ee=Te.programVariants.get(ze);return Ee===void 0?(Ee=Os(w,O,ee),Te.programVariants.set(ze,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=W,Te.toneMapping=$),Ee}function nh(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Cs.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ih(w,O){let ee=He.get(w);ee.outputColorSpace=O.outputColorSpace,ee.batching=O.batching,ee.batchingColor=O.batchingColor,ee.instancing=O.instancing,ee.instancingColor=O.instancingColor,ee.instancingMorph=O.instancingMorph,ee.skinning=O.skinning,ee.morphTargets=O.morphTargets,ee.morphNormals=O.morphNormals,ee.morphColors=O.morphColors,ee.morphTargetsCount=O.morphTargetsCount,ee.numClippingPlanes=O.numClippingPlanes,ee.numIntersection=O.numClipIntersection,ee.vertexAlphas=O.vertexAlphas,ee.vertexTangents=O.vertexTangents,ee.toneMapping=O.toneMapping}function ef(w,O,ee,W,$){O.isScene!==!0&&(O=ve),We.resetTextureUnits();let Te=O.fog,ze=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Ee=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:at.workingColorSpace,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xe=M.get(W.envMap||ze,De),$e=W.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,rt=!!ee.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ge=!!ee.morphAttributes.position,st=!!ee.morphAttributes.normal,Ct=!!ee.morphAttributes.color,yt=jt;W.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(yt=E.toneMapping);let vt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Wt=vt!==void 0?vt.length:0,ke=He.get(W),Kt=A.state.lights;if(se===!0&&(ge===!0||w!==X)){let St=w===X&&W.id===k;te.setState(W,w,St)}let ut=!1,Pi=!1;W.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Kt.state.version||$.isBatchedMesh&&ke.batching===!1||!$.isBatchedMesh&&ke.batching===!0||$.isBatchedMesh&&ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ke.instancing===!1||!$.isInstancedMesh&&ke.instancing===!0||$.isSkinnedMesh&&ke.skinning===!1||!$.isSkinnedMesh&&ke.skinning===!0||$.isInstancedMesh&&ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ke.instancingMorph===!1&&$.morphTexture!==null||ke.envMap!==Xe||W.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==te.numPlanes||ke.numIntersection!==te.numIntersection)||ke.vertexAlphas!==$e||ke.vertexTangents!==rt||ke.morphTargets!==Ge||ke.morphNormals!==st||ke.morphColors!==Ct||ke.morphTargetsCount!==Wt||ke.numLightProbeGrids!==th(A.state.lightProbeGridArray)?ut=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==yt)&&(Pi=!0):(ut=!0,ke.__version=W.version);let Xt=ke.currentProgram;(ut===!0||Pi===!0)&&(Xt=Pi===!0?jd(W,O,$,Ee,yt):Os(W,O,$),z&&W.isNodeMaterial&&z.onUpdateProgram(W,Xt,ke));let Lr=!1,ii=!1,Ii=!1,ct=Xt.getUniforms(),zt=ke.uniforms;if(Se.useProgram(Xt.program)&&(Lr=!0,ii=!0,Ii=!0),W.id!==k&&(k=W.id,ii=!0),Lr||X!==w){Se.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ct.setValue(I,"projectionMatrix",w.projectionMatrix),ct.setValue(I,"viewMatrix",w.matrixWorldInverse);let Dt=ct.map.cameraPosition;Dt!==void 0&&Dt.setValue(I,ae.setFromMatrixPosition(w.matrixWorld)),et.logarithmicDepthBuffer&&ct.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ct.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,ii=!0,Ii=!0)}if(ke.needsLights&&(Kt.state.sunShadowMap.length>0&&ct.setValue(I,"sunShadowMap",Kt.state.sunShadowMap,We),Kt.state.directionalShadowMap.length>0&&ct.setValue(I,"directionalShadowMap",Kt.state.directionalShadowMap,We),Kt.state.spotShadowMap.length>0&&ct.setValue(I,"spotShadowMap",Kt.state.spotShadowMap,We),Kt.state.pointShadowMap.length>0&&ct.setValue(I,"pointShadowMap",Kt.state.pointShadowMap,We)),$.isSkinnedMesh){ct.setOptional(I,$,"bindMatrix"),ct.setOptional(I,$,"bindMatrixInverse");let St=$.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ct.setValue(I,"boneTexture",St.boneTexture,We))}$.isBatchedMesh&&(ct.setOptional(I,$,"batchingTexture"),ct.setValue(I,"batchingTexture",$._matricesTexture,We),ct.setOptional(I,$,"batchingIdTexture"),ct.setValue(I,"batchingIdTexture",$._indirectTexture,We),ct.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&ct.setValue(I,"batchingColorTexture",$._colorsTexture,We));let gn=ee.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&P.update($,ee,Xt),(ii||ke.receiveShadow!==$.receiveShadow)&&(ke.receiveShadow=$.receiveShadow,ct.setValue(I,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(zt.envMapIntensity.value=O.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=rx()),ii){if(ct.setValue(I,"toneMappingExposure",E.toneMappingExposure),ke.needsLights&&tf(zt,Ii),Te&&W.fog===!0&&pe.refreshFogUniforms(zt,Te),pe.refreshMaterialUniforms(zt,W,Me,Ne,A.state.transmissionRenderTarget[w.id]),ke.needsLights&&ke.numLightProbeGrids>0){let St=b,Dt=0;for(let En of A.state.lightProbeGridArray)En.texture!==null&&(St.textures[Dt]=En.texture,St.min[Dt]=En.boundingBox.min,St.max[Dt]=En.boundingBox.max,St.resolution[Dt]=En.resolution,St.intensity[Dt]=En.intensity,Dt++);for(let En in St)St[En].length=Dt;zt.probesSH.value=St.textures,zt.probesMin.value=St.min,zt.probesMax.value=St.max,zt.probesResolution.value=St.resolution,zt.probesIntensity.value=St.intensity}Cs.upload(I,nh(ke),zt,We)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cs.upload(I,nh(ke),zt,We),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ct.setValue(I,"center",$.center),ct.setValue(I,"modelViewMatrix",$.modelViewMatrix),ct.setValue(I,"normalMatrix",$.normalMatrix),ct.setValue(I,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){let St=W.uniformsGroups;for(let Dt=0,En=St.length;Dt<En;Dt++){let rh=St[Dt];be.update(rh,Xt),be.bind(rh,Xt)}}return Xt}function tf(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function nf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,O,ee){let W=He.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=O,He.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:ee,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let ee=He.get(w);ee.__webglFramebuffer=O,ee.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,ee=0){G=w,H=O,F=ee;let W=null,$=!1,Te=!1;if(w){let Ee=He.get(w);if(Ee.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(I.FRAMEBUFFER,Ee.__webglFramebuffer),ne.copy(w.viewport),ue.copy(w.scissor),fe=w.scissorTest,Se.viewport(ne),Se.scissor(ue),Se.setScissorTest(fe),k=-1;return}else if(Ee.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(Ee.__hasExternalTextures)We.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let $e=w.depthTexture;if(Ee.__boundDepthTexture!==$e){if($e!==null&&He.has($e)&&(w.width!==$e.image.width||w.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Te=!0);let Xe=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?W=Xe[O][ee]:W=Xe[O],$=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?W=He.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?W=Xe[ee]:W=Xe,ne.copy(w.viewport),ue.copy(w.scissor),fe=w.scissorTest}else ne.copy(Le).multiplyScalar(Me).round(),ue.copy(Ve).multiplyScalar(Me).round(),fe=Ke;if(ee!==0&&(W=L),Se.bindFramebuffer(I.FRAMEBUFFER,W)&&Se.drawBuffers(w,W),Se.viewport(ne),Se.scissor(ue),Se.setScissorTest(fe),$){let Ee=He.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,ee)}else if(Te){let Ee=O;for(let De=0;De<w.textures.length;De++){let Xe=He.get(w.textures[De]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+De,Xe.__webglTexture,ee,Ee)}}else if(w!==null&&ee!==0){let Ee=He.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,ee)}k=-1};function sh(w){let O=He.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=et.textureFormatReadable(w.format),O.__typeReadable=et.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,ee,W,$,Te,ze,Ee=0){if(!(w&&w.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De){let Xe=Se.getBoundFramebuffer(I.READ_FRAMEBUFFER);Se.bindFramebuffer(I.READ_FRAMEBUFFER,De);try{let $e=w.textures[Ee],rt=$e.format,Ge=$e.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ee);let st=sh($e);if(st.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&ee>=0&&ee<=w.height-$&&I.readPixels(O,ee,W,$,ce.convert(rt),ce.convert(Ge),Te)}finally{Se.bindFramebuffer(I.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(w,O,ee,W,$,Te,ze,Ee=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De)if(O>=0&&O<=w.width-W&&ee>=0&&ee<=w.height-$){let Xe=Se.getBoundFramebuffer(I.READ_FRAMEBUFFER);Se.bindFramebuffer(I.READ_FRAMEBUFFER,De);let $e=w.textures[Ee],rt=$e.format,Ge=$e.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ee);let st=sh($e);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.bufferData(I.PIXEL_PACK_BUFFER,Te.byteLength,I.STREAM_READ),I.readPixels(O,ee,W,$,ce.convert(rt),ce.convert(Ge),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(I.READ_FRAMEBUFFER,Xe);let yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Su(I,yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Te),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ct),I.deleteSync(yt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,ee=0){let W=Math.pow(2,-ee),$=Math.floor(w.image.width*W),Te=Math.floor(w.image.height*W),ze=O!==null?O.x:0,Ee=O!==null?O.y:0;We.setTexture2D(w,0),Se.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,ze,Ee,$,Te),Se.unbindTexture()},this.copyTextureToTexture=function(w,O,ee=null,W=null,$=0,Te=0){let ze,Ee,De,Xe,$e,rt,Ge,st,Ct,yt=w.isCompressedTexture?w.mipmaps[Te]:w.image;if(ee!==null)ze=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,Xe=ee.min.x,$e=ee.min.y,rt=ee.isBox3?ee.min.z:0;else{let ct=Math.pow(2,-$);ze=Math.floor(w.width*ct),Ee=Math.floor(w.height*ct),w.isDataArrayTexture?De=yt.depth:w.isData3DTexture?De=Math.floor(yt.depth*ct):De=1,Xe=0,$e=0,rt=0}W!==null?(Ge=W.x,st=W.y,Ct=W.z):(Ge=0,st=0,Ct=0);let vt=ce.convert(O.format),Wt=ce.convert(O.type),ke;O.isData3DTexture?(We.setTexture3D(O,0),ke=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),ke=I.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),ke=I.TEXTURE_2D),Se.activeTexture(I.TEXTURE0),Se.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),Se.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Se.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let Kt=Se.getParameter(I.UNPACK_ROW_LENGTH),ut=Se.getParameter(I.UNPACK_IMAGE_HEIGHT),Pi=Se.getParameter(I.UNPACK_SKIP_PIXELS),Xt=Se.getParameter(I.UNPACK_SKIP_ROWS),Lr=Se.getParameter(I.UNPACK_SKIP_IMAGES);Se.pixelStorei(I.UNPACK_ROW_LENGTH,yt.width),Se.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yt.height),Se.pixelStorei(I.UNPACK_SKIP_PIXELS,Xe),Se.pixelStorei(I.UNPACK_SKIP_ROWS,$e),Se.pixelStorei(I.UNPACK_SKIP_IMAGES,rt);let ii=w.isDataArrayTexture||w.isData3DTexture,Ii=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ct=He.get(w),zt=He.get(O),gn=He.get(ct.__renderTarget),St=He.get(zt.__renderTarget);Se.bindFramebuffer(I.READ_FRAMEBUFFER,gn.__webglFramebuffer),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Dt=0;Dt<De;Dt++)ii&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.get(w).__webglTexture,$,rt+Dt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.get(O).__webglTexture,Te,Ct+Dt)),I.blitFramebuffer(Xe,$e,Xe+ze,$e+Ee,Ge,st,Ge+ze,st+Ee,I.DEPTH_BUFFER_BIT,I.NEAREST);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||He.has(w)){let ct=He.get(w),zt=He.get(O);Se.bindFramebuffer(I.READ_FRAMEBUFFER,B),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let gn=0;gn<De;gn++)ii?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ct.__webglTexture,$,rt+gn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ct.__webglTexture,$),Ii?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,Te,Ct+gn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,Te),$!==0?I.blitFramebuffer(Xe,$e,Xe+ze,$e+Ee,Ge,st,Ge+ze,st+Ee,I.COLOR_BUFFER_BIT,I.NEAREST):Ii?I.copyTexSubImage3D(ke,Te,Ge,st,Ct+gn,Xe,$e,ze,Ee):I.copyTexSubImage2D(ke,Te,Ge,st,Xe,$e,ze,Ee);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ii?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(ke,Te,Ge,st,Ct,ze,Ee,De,vt,Wt,yt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(ke,Te,Ge,st,Ct,yt.width,yt.height,De,vt,yt.data):I.texSubImage3D(ke,Te,Ge,st,Ct,ze,Ee,De,vt,Wt,yt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Te,Ge,st,ze,Ee,vt,Wt,yt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Te,Ge,st,yt.width,yt.height,vt,yt.data):I.texSubImage2D(I.TEXTURE_2D,Te,Ge,st,ze,Ee,vt,Wt,yt);Se.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),Se.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ut),Se.pixelStorei(I.UNPACK_SKIP_PIXELS,Pi),Se.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),Se.pixelStorei(I.UNPACK_SKIP_IMAGES,Lr),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&I.generateMipmap(ke),Se.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),Se.unbindTexture()},this.resetState=function(){H=0,F=0,G=null,Se.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Wo=`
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
`,Mi=`
precision highp float;
uniform float flip;
varying vec3 vP, vN; varying vec2 vUv;
void main() {
  vec4 p = modelMatrix * vec4(position, 1.);
  vP = vec3(p.x, p.y * flip, p.z);
  vN = mat3(modelMatrix) * normal; vN.y *= flip;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * p;
}`;var Et=Math.PI/180,Qt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Rt=(i,e,t)=>{let n=Qt((t-i)/(e-i));return n*n*(3-2*n)},lt=(i,e,t)=>i+(e-i)*t,Cc=(i,e)=>new U(Math.sin(i*Et)*Math.cos(e*Et),Math.sin(e*Et),-Math.cos(i*Et)*Math.cos(e*Et));function hd(i,{small:e,calm:t,hours:n,lights:s,scales:r,linear:a=!1}){let o;try{o=new Rs({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch{return null}o.toneMapping=jt,o.outputColorSpace=Yn,o.autoClear=!1,o.info.autoReset=!1;let l=new Wi,c=Math.min(8,o.capabilities.getMaxAnisotropy()),h=new Zn(Object.assign(document.createElement("canvas"),{width:2,height:2})),f=(Y,{srgb:ae=!0,repeat:oe=!1,mips:ve=!0}={})=>new Promise(we=>{l.load(Y,Fe=>{ae&&(Fe.colorSpace=Vt),oe&&(Fe.wrapS=Fe.wrapT=Oi),Fe.generateMipmaps=ve,Fe.minFilter=ve?jn:xt,Fe.anisotropy=ve?c:1,o.initTexture(Fe),we(Fe)},void 0,()=>we(h))}),u=n,m=u.map(()=>null),v=u.map(()=>null),_=Y=>v[Y]??=Promise.all([f(`/river/sky-${u[Y].name}${e?"-m":""}.webp`,{mips:!1}),f(`/river/env-${u[Y].name}.webp`),...s.map(ae=>f(ae(u[Y].name),{srgb:!a}))]).then(([ae,oe,...ve])=>{oe.wrapS=Oi,m[Y]={sky:ae,env:oe,light:ve}}),d=Y=>({value:Y}),p={skyA:d(h),skyB:d(h),envA:d(h),envB:d(h),wave:d(h),blend:d(0),time:d(0),flip:d(1),fogDense:d(.01),eye:d(new U),sunDir:d(new U(0,1,0)),sunCol:d(new U),discCol:d(new U),disc:d(new dt)},y=(Y,ae={},oe={})=>new Pt({vertexShader:Mi,fragmentShader:Wo+Y,uniforms:{...p,...ae},...oe}),T=new ci,b=new Ut;T.add(b);let C=new Gt(38,1,.05,2400),A=(Y,ae,oe=b)=>{let ve=new Tt(Y,ae);return ve.frustumCulled=!1,oe.add(ve),ve},g=A(new On(900,32,20),y(`
    varying vec3 vP;
    void main() { gl_FragColor = vec4(heaven(normalize(vP - vec3(eye.x, eye.y * flip, eye.z))), 1.); }`,{},{side:Ft,depthWrite:!1}));g.renderOrder=-10;let S=(Y,ae,oe,ve)=>Y.set(lt(ae[0],oe[0],ve),lt(ae[1],oe[1],ve),lt(ae[2],oe[2],ve)),N=new de,E=s.map(()=>({A:d(h),B:d(h),powerA:d(1),powerB:d(1),of:""})),R=({bright:Y=1},ae)=>ae?Y:1+(Y-1)*.12;function z(Y,{ahead:ae=!1,from:oe=.18,to:ve=.72,rise:we=1}={}){Y=Qt(Y,0,u.length-1);let Fe=Math.min(u.length-2,Math.floor(Y)),I=Rt(oe,ve,Y-Fe),je=u[Fe],qe=u[Fe+1];_(Fe),(Y-Fe>.02||ae)&&_(Fe+1);let et=m[Fe]??m.find(Boolean),Se=m[Fe+1]??et;et&&(p.skyA.value=et.sky,p.envA.value=et.env),Se&&(p.skyB.value=Se.sky,p.envB.value=Se.env),E.forEach((x,D)=>{et&&(x.A.value=et.light[D],x.powerA.value=r[x.of+u[m.indexOf(et)].name]??1,x.powerA.value*=R(u[m.indexOf(et)],D)),Se&&(x.B.value=Se.light[D],x.powerB.value=r[x.of+u[m.indexOf(Se)].name]??1,x.powerB.value*=R(u[m.indexOf(Se)],D))}),p.blend.value=I,p.fogDense.value=lt(je.fog,qe.fog,I),p.sunDir.value.copy(Cc(...je.sun)).lerp(Cc(...qe.sun),I).normalize(),S(p.sunCol.value,je.light,qe.light,I).multiplyScalar(1-.55*Math.sin(I*Math.PI));let pt=je.disc,He=qe.disc,We=pt&&He?I<.5?pt:He:pt??He,M=(pt?1-I:0)+(He?I:0);if(We){let x=Cc(We[0],We[1]-(1-M)*4-(1-we)*7);p.disc.value.set(x.x,x.y,x.z,We[2]*Et),p.discCol.value.set(...We[3]).multiplyScalar(M)}else p.disc.value.w=0;return{A:je,B:qe,k:I,of:x=>lt(je[x],qe[x],I)}}let L=new Ss(-1,1,1,-1,0,1),B=new Nt(2,2),V=new Tt(B),H=new ci;V.frustumCulled=!1,H.add(V);let F=(Y,ae)=>new Pt({depthTest:!1,depthWrite:!1,blending:Kn,uniforms:ae,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float; varying vec2 vUv; ${Y}`}),G=(Y,ae)=>{V.material=Y,o.setRenderTarget(ae),o.render(H,L)},k=(Y,{shine:ae=.04,blur:oe=3,glow:ve=0,sheen:we=0}={},Fe)=>y(`
    uniform vec3 color; uniform float shine, blur, glow, sheen, show; varying vec3 vP, vN;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z));
      if (dot(N, V) > 0.) N = -N;
      vec3 l = around(normalize(N + vec3(0., .3, 0.)), 5.) + sunCol * max(dot(N, sunDir), 0.) * .8 + around(vec3(0., .2, 1.), 5.) * .25;
      float f = shine + (1. - shine) * pow(1. - clamp(-dot(N, V), 0., 1.), 5.);
      vec3 c = mix(color * l, around(reflect(V, N), blur) * mix(vec3(1.), color, sheen), f) + color * glow;
      gl_FragColor = vec4(haze(c, vP), show);
    }`,{color:d(new U(...Y)),shine:d(ae),blur:d(oe),glow:d(ve),sheen:d(we),show:d(1)},Fe),X,ne=[],ue=0,fe=0,J=1,ye=1,me=(Y,ae,oe)=>new kt(Math.max(2,Math.round(Y)),Math.max(2,Math.round(ae)),{type:$t,depthBuffer:!1,minFilter:xt,magFilter:xt,...oe}),Ne=F(`uniform sampler2D was; uniform vec2 px; uniform float first;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec3 s = texture(was, vUv + vec2(i, j) * px).rgb; if (!(dot(s, s) < 1e7)) s = vec3(0.); if (first > .5) { float l = max(s.r, max(s.g, s.b)); s = min(s, vec3(6.)) * smoothstep(.86, 1.7, l); } c += s * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); } gl_FragColor = vec4(c / 16., 1.); }`,{was:d(null),px:d(new de),first:d(0)}),Me=F(`uniform sampler2D was, own; uniform vec2 px;
    void main() { vec3 c = vec3(0.); for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) c += texture(was, vUv + vec2(i, j) * px * 1.2).rgb * (i == 0 ? 2. : 1.) * (j == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16. * .85 + texture(own, vUv).rgb, 1.); }`,{was:d(null),own:d(null),px:d(new de)}),Re=F(`uniform sampler2D was, glow, wave; uniform float time, veil, rush, dark, gold; uniform vec2 size; uniform vec3 veilCol;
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
    }`,{was:d(null),glow:d(null),wave:p.wave,time:p.time,veil:d(0),dark:d(0),gold:d(0),rush:d(0),size:d(new de),veilCol:d(new U)});function Je(){if(ue=i.clientWidth,fe=i.clientHeight,!ue||!fe)return;J=Math.min(devicePixelRatio||1,e?1.6:1.75)*ye,o.setPixelRatio(J),o.setSize(ue,fe,!1);let Y=Math.round(ue*J),ae=Math.round(fe*J);X?.dispose(),ne.forEach(ve=>ve.dispose()),X=me(Y,ae,{depthBuffer:!0,samples:ye>.7?4:2}),ne=Array.from({length:5},(ve,we)=>me(Y/2**(we+1),ae/2**(we+1))),Le.forEach(ve=>ve(Y,ae)),Re.uniforms.size.value.set(Y,ae),C.aspect=ue/fe;let oe=ue<fe;C.fov=oe?50:38,Ve(oe?.1:.145)}let Le=[];function Ve(Y){C.setViewOffset(ue,fe,0,-fe*Y,ue,fe),C.updateProjectionMatrix()}let Ke=0;function ie(Y,ae,oe){let ve=X;ne.forEach((I,je)=>{Ne.uniforms.was.value=ve.texture,Ne.uniforms.px.value.set(1/ve.width,1/ve.height),Ne.uniforms.first.value=je?0:1,G(Ne,I),ve=I});let we=ne[ne.length-1];for(let I=ne.length-2;I>=0;I--){Me.uniforms.was.value=we.texture,Me.uniforms.own.value=ne[I].texture,Me.uniforms.px.value.set(1/we.width,1/we.height);let je=se(I);G(Me,je),we=je}let Fe=oe??Math.abs(Y-Ke)/Math.max(ae,1/120);Ke=Y,Re.uniforms.rush.value=lt(Re.uniforms.rush.value,.006+Qt(Fe*.05,0,.05),.1),Re.uniforms.was.value=X.texture,Re.uniforms.glow.value=we.texture,G(Re,null)}let q=[];function se(Y){let ae=ne[Y];return(!q[Y]||q[Y].width!==ae.width||q[Y].height!==ae.height)&&(q[Y]?.dispose(),q[Y]=me(ae.width,ae.height)),q[Y]}return{gl:o,canvas:i,small:e,calm:t,u:d,G:p,picture:f,blank:h,aniso:c,paint:y,solid:k,whole:F,run:G,scene:T,river:b,camera:C,add:A,dome:g,lit:E,setHour:z,askHour:_,sized:Le,resize:Je,horizon:Ve,finish:ie,toScreen:Y=>{let ae=Y.clone().project(C);return{x:(ae.x*.5+.5)*ue,y:(.5-ae.y*.5)*fe,front:ae.z<1}},last:Re,get W(){return ue},get H(){return fe},get tall(){return ue<fe},get target(){return X},lighten(){return ye<.5?!1:(ye*=.8,Je(),!0)}}}function ud(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:o,blank:l,aniso:c,paint:h,solid:f,river:u,camera:m,add:v}=i,_=new Ut;u.add(_);let d=f([1,.97,.93],{shine:.06,blur:2.2,glow:1.15},{transparent:!0});{let p=new pr;for(let b of e.path.split("M").slice(1))b.replace("Z","").split("L").map(A=>A.trim().split(" ").map(Number)).forEach(([A,g],S)=>S?p.lineTo(A/1024,1-g/1024):p.moveTo(A/1024,1-g/1024));let y=p.toShapes(!0),T=new Gi(y,{depth:.09,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelOffset:-.006,bevelSegments:n?2:4,curveSegments:1});T.translate(-.498,-.5,-.045),v(T,d,_),_.scale.setScalar(8.6)}return{group:_,stone:d}}function dd(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:o,blank:l,aniso:c,paint:h,solid:f,river:u,camera:m,add:v}=i,_=new Ut;u.add(_);let d=1.36,p=2.2,y=r(0),T=F=>.2*(1-Math.exp(-F*7))*(1-F*.62),b=`
    uniform sampler2D ink; uniform float show, side; varying vec3 vP, vN; varying vec2 vUv;
    void main() {
      vec3 N = normalize(vN);
      vec3 c = texture(ink, vUv).rgb;
      vec3 l = mix(vec3(1.), around(vec3(0., .8, .6), 6.) * 1.2, .30) * 1.06;
      float sun = max(dot(N, normalize(sunDir + vec3(0., .5, .5))), 0.);
      l *= .86 + .17 * sun;
      l *= 1. - .30 * exp(-(side > 0. ? vUv.x : 1. - vUv.x) * 16.);
      gl_FragColor = vec4(c * min(l, vec3(1.02)), show);
    }`,C=(F,G)=>{let k=new Nt(1,1,36,1),X=k.attributes.position;for(let ne=0;ne<X.count;ne++){let ue=F>0?X.getX(ne)+.5:.5-X.getX(ne);X.setXYZ(ne,G?ue:F*ue*d,G?0:T(ue)+.004,-X.getY(ne)*p)}return k.computeVertexNormals(),k},A=new Bi(new Uint8Array([255,255,255,255]),1,1);A.needsUpdate=!0;let g=e.map(()=>r(A)),S=v(C(1),h(b,{ink:r(A),show:r(1),side:r(1)}),_),N=v(C(-1),h(b,{ink:r(A),show:r(1),side:r(-1)}),_),E=[1,-1].map(F=>{let G=new Nt(1,1,40,1),k=G.attributes.position;for(let fe=0;fe<k.count;fe++)k.setXYZ(fe,k.getX(fe)+.5,0,-k.getY(fe)*p);let X=G.attributes.uv;if(F<0)for(let fe=0;fe<X.count;fe++)X.setX(fe,1-X.getX(fe));let ne=h(b,{ink:r(A),show:r(1),side:r(F),leafProgress:y,face:r(F)},{side:Ft});ne.vertexShader=`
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
      }`,ne.fragmentShader=ne.fragmentShader.replace(`void main() {
      vec3 N`,`uniform float face; void main() {
      if (gl_FrontFacing == (face * flip < 0.)) discard;
      vec3 N`);let ue=v(G,ne,_);return ue.visible=!1,ue});{let F=X=>{let ne=new Jn;ne.moveTo(0,-.02);for(let fe=0;fe<=24;fe++)ne.lineTo(fe/24*d,T(fe/24));ne.lineTo(d+.035,-.1),ne.lineTo(0,-.13);let ue=new Gi(ne,{depth:p,bevelEnabled:!1}).translate(0,0,-p/2);return X<0&&(ue.scale(-1,1,1),ue.index||ue.computeVertexNormals()),ue},G=h(`varying vec3 vP, vN;
      void main() { vec3 N = normalize(vN); float line = .86 + .14 * sin(vP.y * 330. + vP.x * 40.);
        gl_FragColor = vec4(vec3(.93, .91, .86) * line * (around(normalize(N + vec3(0., .5, .3)), 5.) * .7 + .2), 1.); }`,{},{side:Ft});v(F(1),G,_),v(F(-1),G,_);let k=f([.035,.11,.085],{shine:.06,blur:4},{side:Ft});for(let X of[1,-1])v(new fi(d+.09,.045,p+.11),k,_).position.set(X*(d+.09)*.5,-.115,0)}let R=0,z=null,L=()=>{S.material.uniforms.ink.value=g[R*2].value,N.material.uniforms.ink.value=g[R*2+1].value};function B(F){if(z||F===R||F<0||F*2>=e.length)return!1;let G=F>R,k=Math.min(F,R);return E[0].material.uniforms.ink.value=g[k*2+2].value,E[1].material.uniforms.ink.value=g[k*2+1].value,S.material.uniforms.ink.value=g[k*2].value,N.material.uniforms.ink.value=g[k*2+3].value,z={t:0,on:G,to:F},E.forEach(X=>{X.visible=!0}),y.value=G?0:1,!0}function V(F){if(!z)return;z.t=s?1:Math.min(1,z.t+F/1.25);let G=z.t,k=G*G*(3-2*G);y.value=z.on?k:1-k,G===1&&(R=z.to,z=null,E.forEach(X=>{X.visible=!1}),L())}return{group:_,turn:B,update:V,load:()=>Promise.all(e.map((F,G)=>o(F).then(k=>{g[G].value=k===l?A:k,z||L()}))),get opened(){return R}}}function fd(i,e){let{gl:t,small:n,calm:s,u:r,G:a,picture:o,blank:l,aniso:c,paint:h,solid:f,river:u,camera:m,add:v}=i,_=new Ut,d=e.map(()=>r(l));u.add(_);let p=h(`
    uniform sampler2D now1, then1; uniform float turnTo; varying vec3 vP, vN; varying vec2 vUv;
    void main() {
      vec3 V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)), N = normalize(vN);
      vec3 a = texture(now1, vUv).rgb, b = texture(then1, vUv).rgb;
      float s = smoothstep(turnTo * 1.3 - .3, turnTo * 1.3, 1. - vUv.y);
      vec3 c = mix(b, a, s);
      float f = .02 + .5 * pow(1. - abs(dot(V, N)), 5.);
      gl_FragColor = vec4(haze(c * 1.02 + around(reflect(V, N), 1.) * f * .5, vP), 1.);
    }`,{now1:r(l),then1:r(l),turnTo:r(0)});{let g=(R,z,L)=>{let B=new Jn,V=-R/2,H=-z/2;return B.moveTo(V+L,H),B.lineTo(V+R-L,H),B.quadraticCurveTo(V+R,H,V+R,H+L),B.lineTo(V+R,H+z-L),B.quadraticCurveTo(V+R,H+z,V+R-L,H+z),B.lineTo(V+L,H+z),B.quadraticCurveTo(V,H+z,V,H+z-L),B.lineTo(V,H+L),B.quadraticCurveTo(V,H,V+L,H),B};v(new Gi(g(1.5,3.17,.2),{depth:.09,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:12}).translate(0,0,-.1),f([.05,.055,.07],{shine:.35,blur:1,sheen:0}),_);let S=new ur(g(1.42,3.075,.155),12),N=S.attributes.position,E=S.attributes.uv;for(let R=0;R<N.count;R++)E.setXY(R,N.getX(R)/1.42+.5,N.getY(R)/3.075+.5);v(S.translate(0,0,.026),p,_)}let y=0,T=-1,b=0;function C(g){b+=g,T<0&&b>3.2&&d.length>1&&(T=0,b=0,p.uniforms.then1.value=d[(y+1)%d.length].value),T>=0&&(T+=g/.9,T>=1&&(y=(y+1)%d.length,T=-1)),p.uniforms.now1.value=d[y].value,p.uniforms.turnTo.value=T<0?0:Rt(0,1,T)}return{group:_,update:C,load:()=>Promise.all(e.map((g,S)=>o(g).then(N=>{d[S].value=N})))}}function pd(i){let{gl:e,small:t,calm:n,u:s,G:r,picture:a,blank:o,aniso:l,paint:c,solid:h,river:f,camera:u,add:m}=i;{let v=t?120:260,_=new _t,d=new Float32Array(v*3);for(let T=0;T<v*3;T++)d[T]=Math.random();_.setAttribute("position",new ht(d,3));let p=c("varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(1. - d, 0.), 2.) * vA; gl_FragColor = vec4((sunCol * .5 + around(vec3(0., .1, -1.), 5.)) * a, 1.); }",{dpr:s(1)},{transparent:!0,depthWrite:!1,blending:pn});p.vertexShader=`precision highp float; uniform float time, flip, dpr; uniform vec3 eye; varying float vA;
      void main() {
        vec3 box = vec3(26., 9., 34.), c = vec3(eye.x, 4.5, eye.z - 15.);
        vec3 p = position * box + vec3(sin(time * .11 + position.y * 40.), time * .05 * (.4 + position.x), time * .08);
        p = c + mod(p - c, box) - box * .5; p.y = abs(p.y);
        vec4 v = viewMatrix * vec4(p, 1.);
        vA = .5 * smoothstep(1., 5., -v.z) * (.5 + .5 * sin(time * .9 + position.x * 60.));
        gl_Position = projectionMatrix * v; gl_PointSize = dpr * (18. + 26. * position.z) / max(-v.z, 1.);
      }`;let y=new Fn(_,p);y.frustumCulled=!1,y.renderOrder=8,y.userData.dry=!0,f.add(y)}return null}var bi=33,Xo=.0128,Yo=.0246,Rc=.024,qo=.0085,Si=[.036,.15],Pc=.017-Yo/2,md=8,gd=bi-2;function vd(i){let{small:e,calm:t,u:n,paint:s,solid:r,add:a,river:o}=i,l=new Ut,c={now:0,to:0,glow:0};o.add(l);let h=[Si,[.0076,.1403],[-.03,.1355],[-.08,.125],[-.139,.094],[-.158,.022],[-.131,-.052],[-.082,-.108],[-.012,-.121],[.052,-.096],[.112,-.103],[.166,-.062],[.171,.008],[.145,.06],[.112,.092],[.078,.104],[.0528,.1237],Si],f=bi*Yo+Rc+2*qo+2*Pc,u;for(let G=1,k=0;k<4;k++)u=new pi(h.map(([X,ne])=>new U(Si[0]+(X-Si[0])*G,Xo,Si[1]+(ne-Si[1])*G)),!1,"centripetal"),u.arcLengthDivisions=600,G*=f/u.getLength();let m=u.getLength(),v=Array.from({length:bi+1},()=>new dt),_=s(`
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
    }`,{lit:n(0),under:n(new U(.75,.68,.58))});_.vertexShader=Mi.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL; varying float vId;").replace("modelMatrix * vec4(position, 1.)","modelMatrix * instanceMatrix * vec4(position, 1.)").replace("mat3(modelMatrix) * normal","mat3(modelMatrix) * mat3(instanceMatrix) * normal").replace("vUv = uv;","vUv = uv; vL = position; vId = float(gl_InstanceID);");let d=new On(1,e?26:40,e?18:28).rotateZ(Math.PI/2),p=d.attributes.position;for(let G=0;G<p.count;G++){let k=p.getX(G),X=Math.hypot(p.getY(G),p.getZ(G));X<.2&&p.setX(G,Math.sign(k)*(.98-(.2-X)*1.4))}d.computeVertexNormals();let y=new di(d,_,bi);y.frustumCulled=!1,l.add(y);let T=r([.8,.77,.7],{shine:.55,blur:2,sheen:.8}),b=new di(new bn([[0,-.5],[.72,-.5],[.86,-.22],[.86,.22],[.72,.5],[0,.5]].map(([G,k])=>new de(G,k)),24).rotateZ(Math.PI/2),T.clone(),2);Object.assign(b.material.uniforms,i.G),b.material.vertexShader=_.vertexShader,b.frustumCulled=!1,l.add(b);let C=r([.3,.13,.05],{shine:.03,blur:5});a(new Hi(u,320,.0016,8,!1),C,l);let A=new U(Si[0],Xo*.98,Si[1]),g=new U(.33,0,.944).normalize(),S=G=>A.clone().addScaledVector(g,G);{let G=[[0,0],[.0052,6e-4],[.0072,.004],[.0064,.0085],[.0088,.0125],[.0104,.019],[.0098,.027],[.0072,.034],[.0046,.0385],[0,.0395]].map(([Je,Le])=>new de(Je,Le)),k=new Tt(new bn(G,30),_.clone());Object.assign(k.material.uniforms,i.G,{lit:_.uniforms.lit,under:_.uniforms.under}),k.material.vertexShader=Mi.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL; varying float vId;").replace("vUv = uv;","vUv = uv; vL = vec3(0., position.y * 40., position.x * 60.); vId = 5.;"),k.quaternion.setFromUnitVectors(new U(0,1,0),g),k.position.copy(S(0)),k.frustumCulled=!1,l.add(k);let X=a(new bn([[0,0],[.0052,0],[.0062,.0025],[.005,.005],[.0064,.0085],[.007,.013],[0,.0128]].map(([Je,Le])=>new de(Je,Le)),22),T,l);X.quaternion.copy(k.quaternion),X.position.copy(S(.0388)),X.position.y-=.002;let ne=a(new bn([[0,-.003],[.0044,-.003],[.0062,-.0012],[.0062,.0012],[.0046,.0032],[0,.0032]].map(([Je,Le])=>new de(Je,Le)),22),T,l);ne.quaternion.copy(k.quaternion),ne.position.copy(S(2e-4));let ue=e?90:170,fe=[],J=[],ye=[],me=new U(g.z,0,-g.x),Ne=S(.051);for(let Je=0;Je<ue;Je++){let Le=(Je+.5)/ue,Ve=(Le-.5)*2,Ke=Je*.618%1,ie=(Je*.381+.17)%1,q=Math.sqrt(1-Ve*Ve*.86)*Ke,se=.074+.007*ie-.012*Ve*Ve,ge=Ve*(.0135+.004*ie),Y=(ie-.5)*.006+.004,ae;for(let oe=0;oe<=9;oe++){let ve=oe/9,we=Ne.clone().addScaledVector(g,ve*se).addScaledVector(me,Ve*.0046+(ge-Ve*.0046)*ve**.8+Y*ve*ve+Math.sin(ve*7+Je)*5e-4);we.y=lt(Xo*.9+(Ke-.5)*.008,9e-4+q*.0062*(1-.35*ve),Math.min(1,ve*2.3));let Fe=62e-5,I=new U(0,1,0).addScaledVector(me,Ve*.55+(ie-.5)*.9).normalize();fe.push(we.x-me.x*Fe,we.y,we.z-me.z*Fe,we.x,we.y+Fe*1.3,we.z,we.x+me.x*Fe,we.y,we.z+me.z*Fe);for(let qe of[-.8,0,.8]){let et=I.clone().addScaledVector(me,qe).normalize();J.push(et.x,et.y,et.z)}let je=fe.length/3-3;oe&&ye.push(ae,je,ae+1,ae+1,je,je+1,ae+1,je+1,ae+2,ae+2,je+1,je+2),ae=je}}let Me=new _t;Me.setAttribute("position",new ht(new Float32Array(fe),3)),Me.setAttribute("normal",new ht(new Float32Array(J),3)),Me.setAttribute("uv",new ht(new Float32Array(fe.length/3*2),2)),Me.setIndex(ye);let Re=s(`
      varying vec3 vP, vN;
      void main() {
        vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)); if (dot(N, V) > 0.) N = -N;
        float s = max(dot(N, sunDir), 0.), gleam = pow(max(dot(normalize(sunDir - V), N), 0.), 14.);
        vec3 l = around(normalize(N + vec3(0., .5, 0.)), 5.) + sunCol * s * .9;
        gl_FragColor = vec4(haze(vec3(.46, .16, .045) * l + (sunCol * .5 + around(reflect(V, N), 4.) * .3) * vec3(1., .62, .28) * gleam * .55, vP), 1.);
      }`);a(Me,Re,l)}v[bi].set(S(.02).x,S(.02).z,.0105,.0105);let N=a(new Nt(.62,.62).rotateX(-Math.PI/2),s(`
    uniform vec4 spots[${bi+1}]; uniform vec3 lamp; varying vec3 vL;
    void main() {
      vec2 p = vL.xz; float dark = 1., sun = 0., near = 0.;
      vec3 toSun = normalize(lamp);
      for (int i = 0; i < ${bi+1}; i++) {
        vec2 d = spots[i].xy - p; float h = spots[i].w, r = spots[i].z, dd = dot(d, d);
        dark *= 1. - .92 * r * r * h / pow(dd + h * h, 1.5) * .98;
        vec3 o = vec3(d.x, h, d.y); float along = dot(o, toSun), off = sqrt(max(dot(o, o) - along * along, 0.)), soft = .0012 + along * .06;
        sun = max(sun, smoothstep(r + soft, r - soft * 1.6, off) * step(0., along));
        near = max(near, smoothstep(r * .75, 0., off) * step(0., along));
      }
      // The tassel lies flat on it.
      vec2 a = p - vec2(${S(.055).x.toFixed(4)}, ${S(.055).z.toFixed(4)}), w = vec2(${g.x.toFixed(4)}, ${g.z.toFixed(4)}); float t = dot(a, w), s = abs(dot(a, vec2(w.y, -w.x)));
      dark *= 1. - .55 * smoothstep(.019, .007, s) * smoothstep(-.008, .004, t) * smoothstep(.088, .070, t);
      float strong = clamp(max(sunCol.r, sunCol.g) * smoothstep(.02, .2, toSun.y), 0., 1.) * .72;
      vec3 c = vec3(dark) * mix(vec3(1.), mix(vec3(.30, .24, .22), vec3(1.25, .74, .30), near * .85), sun * strong);
      gl_FragColor = vec4(c, 1.);
    }`,{spots:n(v),lamp:n(new U(0,1,0))},{transparent:!0,depthWrite:!1,blending:Za,blendSrc:Ja,blendDst:$a,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l);N.material.vertexShader=Mi.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL;").replace("vUv = uv;","vUv = uv; vL = position;"),N.position.y=4e-4,N.renderOrder=1;let E=new on,R=new U(1,0,0),z=new U,L=new U,B=new U;function V(G,k,X,ne,ue,fe){let J=Math.min(1,Math.max(0,X/m));u.getPointAt(J,L),u.getTangentAt(J,z),E.position.set(L.x,ne,L.z),E.quaternion.setFromUnitVectors(R,z),E.rotateX(fe),E.scale.set(ne*ue,ne,ne),E.updateMatrix(),G.setMatrixAt(k,E.matrix)}function H(){let G=(c.now+md-1)%gd+1,k=Math.floor(G+1e-4),X=Math.max(0,G-k),ne=c.now+md-1>gd-.001&&k===1,ue=fe=>fe<k?1:fe===k?ne?1:X:ne?1-X:0;for(let fe=0;fe<bi;fe++){let J=ue(fe),ye=Pc+Yo*(fe+.5)+(fe>10?qo:0)+(fe>21?qo:0)+(1-J)*Rc,me=Xo*(.972+.05*(fe*.618%1));V(y,fe,ye,me,.955,fe*2.4+J*2.6),v[fe].set(E.position.x,E.position.z,me,me)}[10,21].forEach((fe,J)=>V(b,J,Pc+Yo*(fe+1)+qo*(J+.5)+(1-ue(fe))*Rc,.0092,.52,0)),y.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=!0}H();let F=-1;return{group:l,under:_.uniforms.under,count(){c.to+=1,c.glow=1},update(G){c.now=t?c.to:lt(c.now,c.to,1-Math.exp(-G*8)),Math.abs(c.to-c.now)<.002&&(c.now=c.to),c.glow*=Math.exp(-G*3.2),_.uniforms.lit.value=c.glow,F!==c.now&&(F=c.now,H()),B.copy(i.G.sunDir.value).applyQuaternion(l.getWorldQuaternion(E.quaternion).invert()),N.material.uniforms.lamp.value.copy(B)}}}function xd(i,{make:e,hours:t,Name:n,village:s,small:r,calm:a,logo:o,names:l,pages:c,screens:h,scales:f,onload:u}){let m=r?"-m":"",v=hd(i,{small:r,calm:a,scales:f,linear:s,hours:t,lights:s?[g=>`/village/wall-${g}${m}.webp`,g=>`/village/ground-${g}${m}.webp`]:[g=>`/river/light-${g}.webp`]});if(!v)return null;s&&(v.lit[0].of="wall-",v.lit[1].of="ground-");let _={word:ud(v,o),book:dd(v,c),beads:vd(v),phone:s?null:fd(v,h),name:n(v,l)};pd(v);let d=e(v,_),p=new de,y=!1,T=0,b=[v.askHour(0),v.picture("/river/wave.webp",{srgb:!1,repeat:!0}).then(g=>{v.G.wave.value=g}),...d.first],C=0;b.forEach(g=>g.then(()=>u?.(++C/b.length)));let A={frame(g,S,N){if(!v.target||y)return;v.G.time.value=S;let E=d.place(g,S,N,p);v.G.eye.value.copy(v.camera.position),d.draw(),v.finish(g,N,E)},resize:v.resize,write:g=>d.write?.(g),turn:_.book.turn,get opened(){return _.book.opened},aim:(g,S)=>p.set(g/v.W*2-1,1-S/v.H*2),touch:(g,S,N)=>d.touch?.(g,S,N)??!1,call:g=>d.call?.(g),step(g){d.heard=g},count:_.beads.count,over:d.over,speak:d.speak,seen:d.seen,settled:d.settled,lampAt:d.lampAt,light:d.light,everyLamp:d.everyLamp,choose:_.name.choose,nameAt:_.name.fit,letters:_.name.letters,lighten(){let g=v.lighten();return g&&d.thin?.(.8**++T),g},ask:v.askHour,stop(){y=!0},go(){y=!1},ready:Promise.all(b),rest:()=>Promise.all([_.book.load(),_.phone?.load(),d.load?.()])};return i.addEventListener("webglcontextlost",g=>{g.preventDefault(),A.onlost?.()}),v.resize(),A}var _d=5,Zo=1.7,Lc=10.5,Nc=1,Ls=_d+Zo,yd=Math.acos(Zo/Ls),Md=Lc+Nc+Ls*yd;function ax(){let i=[[3.3,0],[3.3,1.9],[2.85,1.9],[2.85,2.5],[.85,2.5],[.85,2],[.42,2],[.42,1.5],[0,1.5],[0,0]],e=[...i,...i.map(([n,s])=>[n,-s]).reverse().slice(1)],t=[];return e.forEach(([n,s],r)=>{if(r===0||r===e.length-1||n===0&&s===0)return t.push([n,s]);for(let[a,o]of[e[r-1],e[r+1]]){let l=.05/Math.hypot(a-n,o-s);t.push([n+(a-n)*l,s+(o-s)*l])}}),t}function Ic(i,e){let t=i<.5?-1:1,n=(1-Math.abs(2*i-1))*Md,s=Lc+Nc;if(n<s)return[t*(_d+e),n-Nc];let r=(n-s)/(Ls*yd)*Math.acos(Zo/(Ls+e));return[t*((Ls+e)*Math.cos(r)-Zo),Lc+(Ls+e)*Math.sin(r)]}function Sd(i){let e=ax(),t=[0];for(let u=1;u<e.length;u++)t.push(t[u-1]+Math.hypot(e[u][0]-e[u-1][0],e[u][1]-e[u-1][1]));let n=t[t.length-1],s=[],r=[],a=[],o=[],l=[],c=[];for(let u=0;u<e.length-1;u++){let m=s.length/3,v=Math.abs(e[u][1]-e[u+1][1])<1e-6&&Math.abs(Math.abs(e[u][1])-2.5)<1e-6?1:0;for(let _=0;_<=i;_++){let d=_/i,p=d<.5?-1:1;for(let y of[u,u+1]){let[T,b]=e[y],[C,A]=Ic(d,T),[g,S]=Ic(Math.min(.9999,Math.max(1e-4,d+p*8e-4)),T),[N,E]=Ic(d,T+.01),R=Math.hypot(g-C,S-A)||1,z=Math.hypot(N-C,E-A);s.push(C,A,b),r.push(d,t[y]/n),a.push(Math.abs(2*d-1)*Md*p,T,v,t[y]),o.push((g-C)/R*p,(S-A)/R*p,0),l.push((N-C)/z,(E-A)/z,0)}if(_<i){let y=m+_*2;c.push(y,y+1,y+3,y,y+3,y+2)}}}let h=new _t,f=(u,m,v)=>h.setAttribute(u,new ht(new Float32Array(m),v));return f("position",s,3),f("uv",r,2),f("place",a,4),f("way",o,3),f("out1",l,3),h.setIndex(c),h.computeVertexNormals(),h}var $o=[-52,-112,-172,-232,-292],wi=[0,-61,-121,-181,-241,-301,-372],bd=[{name:"fajr",sun:[6,5],light:[.5,.24,.26],fog:.0074,deep:[.012,.016,.05],clear:0,disc:null,mist:1,caustic:.1},{name:"dhuhr",sun:[138,46],light:[1.25,1.16,1],fog:.0036,deep:[.004,.075,.1],clear:.62,disc:null,mist:.12,caustic:.62},{name:"asr",sun:[104,19],light:[1.5,1.05,.55],fog:.0048,deep:[.018,.05,.055],clear:.25,disc:null,mist:.3,caustic:.5},{name:"maghrib",sun:[0,3.4],light:[1,.36,.16],fog:.0052,deep:[.022,.009,.03],clear:0,disc:[0,4.6,2.5,[1,.6,.27]],mist:.45,caustic:.25},{name:"isha",sun:[-140,38],light:[.1,.15,.26],fog:.0042,deep:[.002,.005,.016],clear:0,disc:null,mist:.5,caustic:.06},{name:"shuruq",sun:[0,6.2],light:[1.2,.86,.6],fog:.0062,deep:[.02,.045,.07],clear:.1,disc:[0,6.2,2.9,[1,.8,.52]],mist:.5,caustic:.3}];function wd(i,{word:e,book:t,beads:n,phone:s,name:r}){let{gl:a,small:o,calm:l,u:c,G:h,picture:f,blank:u,paint:m,scene:v,river:_,camera:d,add:p,dome:y,lit:T,whole:b,run:C}=i,[{A,B:g,powerA:S,powerB:N}]=T,E=c(u),R=c(u),z=c(0),L=new Pt({uniforms:{...h,lightA:A,lightB:g,powerA:S,powerB:N,marble:E,carve:R,shimmer:z},vertexShader:`
      precision highp float;
      uniform float flip; attribute vec4 place; attribute vec3 way, out1;
      varying vec3 vP, vN, vT, vB; varying vec2 vUv; varying vec4 vPlace; varying float vSeed;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vP = vec3(p.x, p.y * flip, p.z); vN = normal; vT = way; vB = out1; vUv = uv; vPlace = place; vSeed = p.z;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`${Wo}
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
      }`}),B=Sd(o?96:160);for(let M of $o)p(B,L).position.z=M;{let M=(Z,re)=>{let ce=Math.sin(Z*127.1+re*311.7)*43758.5453;return ce-Math.floor(ce)},x=(Z,re)=>{let ce=Math.floor(Z),_e=Math.floor(re),be=Z-ce,Oe=re-_e,le=be*be*(3-2*be),Ue=Oe*Oe*(3-2*Oe);return lt(lt(M(ce,_e),M(ce+1,_e),le),lt(M(ce,_e+1),M(ce+1,_e+1),le),Ue)*2-1},D=(Z,re)=>{let ce=1-Math.abs(x(Z,re));return ce*ce*(3-2*ce)*.35+ce*.65},j=(Z,re)=>{let ce=Math.abs(Z),_e=27+7*x(re*.013+(Z>0?9:2),.5)+4*x(re*.05,Z>0?5:8),be=Qt((ce-_e)/95),Oe=x(Z*.008,re*.008)*.9,le=D(Z*.0105+Oe+3,re*.0062+Oe*.6),Ue=D(Z*.027+re*.01+7,re*.017+Oe);return-1.2+Qt((ce-_e)/9)*1.5+(le*25+Ue*6-9)*Rt(0,1,be)+Math.max(0,ce-200)*.05},K=o?110:190,pe=o?170:300,he=[],Q=[],te=[],xe=[],Pe=Z=>{let re=Z/K*2-1;return Math.sign(re)*(16+404*Math.pow(Math.abs(re),1.75))};for(let Z=0;Z<=pe;Z++){let re=90-830*Math.pow(Z/pe,1.12);for(let ce=0;ce<=K;ce++){let _e=Pe(ce),be=j(_e,re),Oe=.9,le=new U(j(_e-Oe,re)-j(_e+Oe,re),2*Oe,j(_e,re-Oe)-j(_e,re+Oe)).normalize();if(he.push(_e,be,re),Q.push(le.x,le.y,le.z),te.push(_e,re),ce<K&&Z<pe){let Ue=Z*(K+1)+ce;xe.push(Ue,Ue+1,Ue+K+2,Ue,Ue+K+2,Ue+K+1)}}}let P=new _t;P.setAttribute("position",new ht(new Float32Array(he),3)),P.setAttribute("normal",new ht(new Float32Array(Q),3)),P.setAttribute("uv",new ht(new Float32Array(te),2)),P.setIndex(xe),p(P,m(`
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
      }`))}let V=o?192:256,H=40,F=()=>new kt(V,V,{type:$t,minFilter:xt,magFilter:xt,depthBuffer:!1}),G=F(),k=F(),X=Array.from({length:6},()=>new dt(0,0,0,0)),ne=b(`
    uniform sampler2D was; uniform vec2 moved; uniform float px; uniform vec4 drops[6];
    void main() {
      vec2 p = vUv + moved;
      vec4 c = texture(was, p);
      float s = (texture(was, p + vec2(px, 0.)).r + texture(was, p - vec2(px, 0.)).r + texture(was, p + vec2(0., px)).r + texture(was, p - vec2(0., px)).r) * .25;
      float v = (c.g + (s - c.r) * 1.7) * .986, h = (c.r + v) * .996;
      for (int i = 0; i < 6; i++) { float d = length(vUv - drops[i].xy) / max(drops[i].z, 1e-4); h += drops[i].w * exp(-d * d); }
      vec2 e = smoothstep(0., .06, vUv) * smoothstep(1., .94, vUv);
      gl_FragColor = vec4(vec2(h, v) * e.x * e.y, 0., 1.);
    }`,{was:c(null),moved:c(new de),px:c(1/V),drops:c(X)}),ue=new de,fe=[],J=(M,x,D=.5,j=.2)=>{fe.length<24&&fe.push([M,x,D,j])},ye=new kt(4,4,{type:$t,minFilter:xt,magFilter:xt}),me=p(new Nt(1600,1600).rotateX(-Math.PI/2),m(`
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
    }`,{mirror:c(ye.texture),rings:c(null),size:c(new de),middle:c(ue),deep:c(new U),span:c(H),clear:c(0),px:c(1/V),restless:c(.8)}));me.renderOrder=1;let Ne=c(1);{let M=new Nt(170,15);for(let x=0;x<(o?9:15);x++){let D=p(M,m(`
        uniform float mist, seed; varying vec3 vP; varying vec2 vUv;
        void main() {
          vec3 v = vP - eye; float far = length(v);
          vec2 p = vP.xy * vec2(.0075, .021) + vec2(time * .006 + seed, seed * 1.7 - time * .0017);
          float n = texture(wave, p).z * .6 + texture(wave, p * 2.3 + .4).z * .4;
          float a = smoothstep(.36, .74, n) * smoothstep(0., .1, vUv.y) * pow(max(1. - vUv.y, 0.), 2.) * smoothstep(0., .2, vUv.x) * smoothstep(1., .8, vUv.x);
          a *= mist * smoothstep(9., 34., far) * .5;
          if (a < .003) discard;
          gl_FragColor = vec4(mistColor(v / far) * 1.06, a);
        }`,{mist:Ne,seed:c(x*.37%1)},{transparent:!0,depthWrite:!1}));D.position.set(x*53%60-30,6.6,-26-x*(o?40:25)),D.renderOrder=4,D.userData.dry=!0}}let Me=(M,x)=>{let D=Object.assign(document.createElement("canvas"),{width:M,height:x}),j=new Zn(D);j.minFilter=xt,j.generateMipmaps=!1;let K=c(0),pe=p(new Nt(1,x/M),m(`
      uniform sampler2D ink; uniform float show; varying vec2 vUv; varying vec3 vP;
      void main() { float a = texture(ink, vUv).a * show; if (a < .004) discard; gl_FragColor = vec4(vec3(1.02, 1., .96), a); }`,{ink:c(j),show:K},{transparent:!0,depthWrite:!1,side:Ft}));return pe.renderOrder=5,{mesh:pe,ctx:D.getContext("2d"),texture:j,show:K,w:M,h:x}},Re=$o.map(M=>{let x=Me(1024,640);return x.mesh.position.set(0,7.9,M),x.mesh.scale.setScalar(9),x.mesh.userData.dry=!0,x});function Je(M){M.forEach(([x,D],j)=>{let{ctx:K,texture:pe,w:he,h:Q}=Re[j];K.clearRect(0,0,he,Q),K.fillStyle="#fff",K.textAlign="center",K.direction="rtl",K.font="260px Ruqaa",K.fillText(x,he/2,300),K.font="600 118px Alexandria",K.fillText(D,he/2,500),pe.needsUpdate=!0})}let Le=p(new bn([[0,0],[1.3,0],[1.345,-.012],[1.36,-.045],[1.345,-.085],[1.3,-.1],[1.27,-.12],[1.255,-.2],[1.255,-1.6]].reverse().map(([M,x])=>new de(M,x)),o?72:120),m(`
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
    }`,{marble:E,shimmer:z}));Le.material.vertexShader=Mi.replace("varying vec2 vUv;","varying vec2 vUv; varying vec3 vL;").replace("vUv = uv;","vUv = uv; vL = position;");let Ve=o?30:46,Ke=3,ie=Array.from({length:Ve},(M,x)=>{let D=j=>{let K=Math.sin(x*78.233+j*12.9898)*43758.5453;return K-Math.floor(K)};return{x:(D(1)<.5?-1:1)*(3+13.5*Math.sqrt(D(2))),z:-26-(x+D(3))/Ve*392,want:.7+.45*D(4),seed:D(5)*9,size:1.25+.5*D(6),at:new U,lit:.9}}),q=()=>{let M=i.tall,x=M?[-.2,3.1,-3.6]:[-7.6,-3.4,-12.6],D=M?[23,28,26]:[24,28,25.5];for(let j=0;j<Ke;j++)Object.assign(ie[j],{x:x[j],z:wi[4]-D[j],size:2,want:ie[j].told??(j<2?1.1:.14)})};i.sized.push(q);let se=new ui(new Float32Array(Ve*4),4),ge=new ui(new Float32Array(Ve*2),2),Y=new Ut;_.add(Y);let ae=(M,x,D=0)=>{M.setAttribute("place",se),M.setAttribute("live",ge);let j=new di(M,x,Ve),K=new gt;for(let pe=0;pe<Ve;pe++)j.setMatrixAt(pe,K);return j.frustumCulled=!1,j.renderOrder=D,Y.add(j),j},oe="float live1(vec2 l, float t) { return l.x * (.88 + .08 * sin(t * 7.3 + l.y * 9.) + .06 * sin(t * 13.1 + l.y * 5.)); }",ve=m(`
    ${oe} varying vec3 vP, vN, vL; varying vec2 vUv, vLive;
    void main() {
      vec3 N = normalize(vN), V = normalize(vP - vec3(eye.x, eye.y * flip, eye.z)); if (dot(N, V) > 0.) N = -N;
      float on = live1(vLive, time), c = clamp(-dot(N, V), 0., 1.), rim = pow(1. - c, 2.4);
      // Wax stands in the glass, warm where the flame shines through it.
      float wax = smoothstep(.20, .185, vL.y) * smoothstep(-.02, .0, vL.y);
      vec3 through = mix(vec3(.50, .15, .03), vec3(1.7, .86, .30), exp(-pow((vL.y - .16) / .11, 2.))) * (.35 + .65 * c) * on;
      vec3 col = through * (1. - .35 * wax * (1. - on)) + around(reflect(V, N), 1.) * (.06 + .8 * rim) + around(V, 2.) * .10;
      gl_FragColor = vec4(haze(col, vP), 1.);
    }`,{},{side:Ft});ve.vertexShader=`precision highp float; uniform float flip; attribute vec4 place; attribute vec2 live; varying vec3 vP, vN, vL; varying vec2 vUv, vLive;
    void main() { vec4 p = modelMatrix * vec4(position * place.w + place.xyz, 1.); vP = vec3(p.x, p.y * flip, p.z); vN = normal; vN.y *= flip; vL = position; vUv = uv; vLive = live; gl_Position = projectionMatrix * viewMatrix * p; }`,ae(new bn([[0,-.07],[.13,-.07],[.165,-.05],[.18,0],[.185,.16],[.18,.3],[.19,.335],[.178,.335],[.168,.3],[.17,.03],[0,.02]].map(([M,x])=>new de(M,x)),o?16:28),ve);let we=(M,x,D,j,K)=>{let pe=m(`${oe} varying vec2 vUv, vLive; varying vec3 vP; varying float vFar; ${M}`,{},{transparent:!0,depthWrite:!1,blending:pn});return pe.vertexShader=`precision highp float; uniform float flip; attribute vec4 place; attribute vec2 live; varying vec2 vUv, vLive; varying vec3 vP; varying float vFar;
      void main() {
        vec4 c = viewMatrix * modelMatrix * vec4(place.xyz + vec3(0., ${j.toFixed(3)} * place.w, 0.), 1.); vFar = -c.z; float s = max(place.w, vFar * ${K.toFixed(5)});
        c.xy += position.xy * vec2(${x.toFixed(3)}, ${D.toFixed(3)} * flip) * s; vUv = uv; vLive = live; vP = place.xyz; gl_Position = projectionMatrix * c;
      }`,pe};ae(new Nt(1,1),we(`void main() {
      vec2 p = (vUv - vec2(.5, .06)) * vec2(3.1, 1.15); p.x += sin(time * 6. + vLive.y * 11. + vUv.y * 5.) * .12 * vUv.y * vUv.y;
      float w = .44 * sqrt(max(p.y, 0.)) * pow(max(1. - p.y, 0.), .72) * 1.25, a = smoothstep(w, w * .25, abs(p.x)) * step(.001, w);
      vec3 c = mix(vec3(.35, .5, 1.3) * .5, mix(vec3(2.6, 1.85, .95), vec3(1.9, .72, .14), smoothstep(.45, 1., p.y)), smoothstep(.02, .22, p.y));
      gl_FragColor = vec4(c * a * live1(vLive, time) * exp(-vFar * fogDense * .5), 1.);
    }`,.12,.26,.28,.006),7),ae(new Nt(1,1),we(`void main() {
      float d = length(vUv - .5) * 2., a = pow(max(1. - d, 0.), 3.2) * .62 + pow(max(1. - d * 3.2, 0.), 2.) * .8;
      gl_FragColor = vec4(vec3(1., .47, .14) * a * live1(vLive, time) * exp(-vFar * fogDense * .35), 1.);
    }`,2.3,2.3,.24,.026),6);function Fe(M,x,D,j,K){let pe=i.tall?6.5:14.2,he=Rt(4.55,4.12,K);ie.forEach((Q,te)=>{let xe=M*(l?0:1)+Q.seed*7,Pe=Q.x+Math.sin(xe*.11)*.35,P=Q.z+Math.cos(xe*.09)*.35,Z=Math.abs(P-D.z),re=Pe<0?-1:1,ce=Rt(52,24,Z)*(te<Ke?1-he:1);Pe=re*lt(Math.abs(Pe),Math.max(Math.abs(Pe),pe),ce),Q.lit=lt(Q.lit,Q.want,1-Math.exp(-x*1.6)),Q.at.set(Pe,.07+Math.sin(xe*.9)*.02,P),se.setXYZW(te,Pe,Q.at.y,P,Q.size),ge.setXY(te,Q.lit*j,Q.seed)}),se.needsUpdate=ge.needsUpdate=!0}let I=new de;function je(M,x,D,j){M=Qt(M,0,wi.length-1);let K=Math.min(wi.length-2,Math.floor(M)),pe=M-K,he=i.tall;I.x=lt(I.x,j.x,1-Math.exp(-D*2.4)),I.y=lt(I.y,j.y,1-Math.exp(-D*2.4));let Q=l?0:1,te=Rt(.36,.02,Math.abs(M-3));d.position.set(I.x*.55*(1-.6*te)+Math.sin(x*.21)*.1*Q*(1-te),2.15+.35*te+I.y*.3*(1-.6*te)+Math.sin(x*.33)*.05*Q*(1-.7*te)+Math.sin(pe*Math.PI)*.5,lt(wi[K],wi[K+1],pe)),d.rotation.set(-I.y*.012-te*(he?.1:.155),-I.x*.035,0),i.horizon(lt(lt(he?.1:.145,he?-.06:0,te),he?.25:.27,Rt(.45,.06,Math.abs(M-5)))),d.updateMatrixWorld();let xe=i.setHour(M-1,{ahead:M>.3,rise:Rt(5.25,5.95,M)}),{A:Pe,B:P,k:Z}=xe;me.material.uniforms.deep.value.set(lt(Pe.deep[0],P.deep[0],Z),lt(Pe.deep[1],P.deep[1],Z),lt(Pe.deep[2],P.deep[2],Z)),me.material.uniforms.clear.value=xe.of("clear"),z.value=xe.of("caustic"),Ne.value=xe.of("mist"),i.last.uniforms.dark.value=(1-Rt(0,.9,M))*.75;let re=(Ue,Be=.75)=>Rt(Be,Be*.35,Math.abs(M-Ue)),ce=Ue=>Math.abs(M-Ue)<.95,_e=Ue=>(1-re(Ue,.9))*-5,be=e.group;e.stone.uniforms.show.value=1-Rt(.18,.46,M),be.visible=M<.95&&e.stone.uniforms.show.value>.01,be.visible&&(be.position.set(0,(he?11.2:10.9)+Math.sin(x*.5)*.08,$o[0]+5),be.scale.setScalar(he?4.6:4.9),be.rotation.y=Math.sin(x*.32)*.1+I.x*.12),Re.forEach((Ue,Be)=>{let Ae=d.position.z-$o[Be];Ue.show.value=Ae>0&&Ae<175?Rt(9,24,Ae)*Rt(150,66,Ae)*(Be===0?Rt(.3,.55,M):1)*(he||i.W<1200?Rt(.12,.3,Math.abs(M-Math.round(M))):1)*(1-re(5,.3)):0,Ue.mesh.visible=Ue.show.value>.004,Ue.mesh.scale.setScalar(he?7.6:8.4),Ue.mesh.position.y=Be===4?11.2:he?8.6:7.8});let Oe=t.group;if(Oe.visible=ce(2),Oe.visible){let Ue=re(2,.9);Oe.position.set(he?0:-2.62,(he?1.72:2.3)+Math.sin(x*.7)*.05+_e(2)*.55,wi[2]-(he?9.2:7.4)),Oe.rotation.set(lt(1.25,he?.94:.92,Ue)-I.y*.05,I.x*.12+(he?0:.16),(1-Ue)*.5),t.update(D)}Le.visible=n.group.visible=Math.abs(M-3)<.95,Le.visible&&(Le.position.set(he?0:-1.72,.98,wi[3]-(he?5.7:4.75)),n.group.position.copy(Le.position),n.group.position.y+=.002,n.group.position.x+=he?-.05:.02,n.group.scale.setScalar(he?4.6:4.9),n.group.rotation.y=.12,n.update(D)),Fe(x,D,d.position,lt(1,.62,Rt(1.2,1.8,M)*Rt(3.6,3.1,M)),M),r.update(re(5,.62),D);let le=s.group;if(le.visible=M>5.2,le.visible){let Ue=Rt(5.35,6,M);le.position.set(he?0:-2.5,lt(-2.2,he?1.5:2.2,Ue)+Math.sin(x*.6)*.05,wi[6]-(he?9.4:7.4)),le.rotation.set(-.03,.26+I.x*.25+Math.sin(x*.4)*.06+(1-Ue)*1.4,0),Ue>.02&&Ue<.9&&Math.random()<D*9&&J(le.position.x+(Math.random()-.5)*1.4,le.position.z,.5,.22),s.update(D)}et(D),y.position.set(d.position.x,0,d.position.z),me.position.set(0,0,d.position.z-500)}i.sized.push((M,x)=>{let D=o?.5:.6;ye.setSize(Math.round(M*D),Math.round(x*D)),me.material.uniforms.size.value.set(M,x)});let qe=0;function et(M){let x=d.position.x,D=d.position.z-13,j=H/V,K=Math.round(x/j)*j,pe=Math.round(D/j)*j,he=ne.uniforms,Q=[(K-ue.x)/H,-(pe-ue.y)/H];for(ue.set(K,pe),qe=Math.min(qe+M,.05);qe>0||Q[0]||Q[1];){for(let te of X){let xe=fe.shift();xe?te.set((xe[0]-K)/H+.5,.5-(xe[1]-pe)/H,xe[2]/H,xe[3]):te.set(0,0,.001,0)}he.was.value=G.texture,he.moved.value.set(Q[0],Q[1]),C(ne,k),[G,k]=[k,G],Q=[0,0],qe-=1/60}me.material.uniforms.rings.value=G.texture}function Se(){let M=[];_.traverse(D=>{D.userData.dry&&D.visible&&(D.visible=!1,M.push(D))});let x=t.group.visible;t.group.visible=!1,me.visible=!1,h.flip.value=-1,_.scale.y=-1,_.updateMatrixWorld(),a.setRenderTarget(ye),a.clear(),a.render(v,d),h.flip.value=1,_.scale.y=1,me.visible=!0,t.group.visible=x,M.forEach(D=>{D.visible=!0}),_.updateMatrixWorld(),a.setRenderTarget(i.target),a.clear(),a.render(v,d)}let pt=new Xi,He=new an(new U(0,1,0),0),We=new U;return{place:je,draw:Se,write:Je,first:[f("/river/marble.webp",{repeat:!0}).then(M=>{E.value=M}),f("/river/carve.webp",{srgb:!1,repeat:!0}).then(M=>{R.value=M})],touch(M,x,D){pt.setFromCamera(new de(M/i.W*2-1,1-x/i.H*2),d);let j=pt.ray.intersectPlane(He,We)&&We.distanceTo(d.position)<34?We:null;return j&&J(j.x,j.z,D?.55:.32,D?.5:.085),!!j},call(M){J(0,d.position.z-15,.9,.25+M*.9)},lampAt:M=>i.toScreen(ie[M].at.clone().add(new U(0,1.05,0))),light(M,x=1){ie[M].want=ie[M].told=x,J(ie[M].at.x,ie[M].at.z,.5,.5)},everyLamp(){ie.forEach((M,x)=>{M.want=1.35,x<Ke&&(M.told=1.35)})}}}function Ad(i,e){let{small:t,calm:n,u:s,G:r,blank:a,paint:o,river:l,camera:c}=i,h=new Ut,f=t?640:1024,u=t?1500:3400;h.userData.dry=!0,l.add(h);let m=()=>{let L=Object.assign(document.createElement("canvas"),{width:f,height:f}),B=new Zn(L);return B.minFilter=xt,B.generateMipmaps=!1,{ctx:L.getContext("2d",{willReadFrequently:!0}),t:B}},v=[m(),m()],_=s(0),d=s(1),p=new Tt(new Nt(2,2),o(`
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
    }`,{inkA:s(a),inkB:s(a),show:_,step1:d},{transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0}));p.renderOrder=7,p.frustumCulled=!1,h.add(p);let y=new Float32Array(u*3),T=new Float32Array(u*3),b=new Float32Array(u*3),C=new _t;for(let L=0;L<u*3;L++)b[L]=Math.random();for(let L=0;L<u;L++){let B=L*2.39996,V=1.1+1.6*b[L*3];T.set([Math.cos(B)*V,Math.sin(B)*V,0],L*3)}y.set(T),C.setAttribute("position",new ht(y,3)),C.setAttribute("to",new ht(T,3)),C.setAttribute("seed",new ht(b,3));let A=new Fn(C,o("varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.3, 1.06, .74) * pow(max(1. - d, 0.), 1.8) * vA, 1.); }",{show:_,step1:d,px:s(1)},{transparent:!0,depthWrite:!1,depthTest:!1,blending:pn}));A.material.vertexShader=`precision highp float; uniform float time, step1, show, px; attribute vec3 to, seed; varying float vA;
    void main() {
      float t = clamp(step1 * 1.35 - seed.x * .35, 0., 1.), e = t * t * (3. - 2. * t), arc = sin(e * 3.14159);
      vec2 p = mix(position.xy, to.xy, e), v = vec2(-p.y, p.x);
      p += (v * .55 * (seed.y - .3) + (seed.yz - .5) * .9) * arc;
      p += vec2(sin(time * .7 + seed.x * 40.), cos(time * .6 + seed.y * 40.)) * .004;
      vA = show * (.10 + .8 * arc + .10 * pow(max(sin(time * 1.3 + seed.z * 50.), 0.), 8.));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0., 1.); gl_PointSize = px * (1.6 + 2.6 * seed.z * seed.z);
    }`,A.renderOrder=8,A.frustumCulled=!1,h.add(A);let g=0,S=!1;function N(L){let{ctx:B,t:V}=v[1],H=e[L][0];B.clearRect(0,0,f,f),B.fillStyle="#fff",B.font=`${f*.3}px Names`;let F=B.measureText(H),[G,k,X,ne]=[F.actualBoundingBoxLeft,F.actualBoundingBoxRight,F.actualBoundingBoxAscent,F.actualBoundingBoxDescent],ue=f*.8/Math.hypot(G+k,X+ne);B.font=`${f*.3*ue}px Names`,B.fillText(H,f/2+(G-k)/2*ue,f/2+(X-ne)/2*ue),V.needsUpdate=!0;let{data:fe}=B.getImageData(0,0,f,f),J=[];for(let me=1;me<f;me+=4)for(let Ne=1;Ne<f;Ne+=4)fe[(me*f+Ne)*4+3]>120&&J.push(Ne,me);let ye=J.length/2;for(let me=0;me<u;me++){let Ne=me%9===0||!ye,Me=Math.floor(b[me*3+1]*ye)*2,Re=me*2.39996;T[me*3]=Ne?Math.cos(Re)*.955:J[Me]/f*2-1,T[me*3+1]=Ne?Math.sin(Re)*.955:1-J[Me+1]/f*2}}function E(L){S&&L===g||(g=L,S&&(v.reverse(),y.set(T),N(L),C.attributes.position.needsUpdate=C.attributes.to.needsUpdate=!0,p.material.uniforms.inkA.value=v[0].t,p.material.uniforms.inkB.value=v[1].t,d.value=n?1:0))}let R=new U,z={x:0,y:0,r:0};return{group:h,choose:E,letters(){S=!0;let L=g;g=-1,E(L)},fit(L,B,V){Object.assign(z,{x:L,y:B,r:V})},update(L,B){let V=L>.3;if(_.value=lt(_.value,V?1:0,n?1:1-Math.exp(-B*(V?1.6:4))),h.visible=S&&_.value>.01&&z.r>4,!h.visible){n||(d.value=Math.min(d.value,.02));return}d.value=Math.min(1,d.value+B/1.9),A.material.uniforms.px.value=i.gl.getPixelRatio()*(z.r/190);let H=60,F=c.projectionMatrix.elements,G=z.x/i.W*2-1,k=1-z.y/i.H*2;R.set((G+F[8])/F[0],(k+F[9])/F[5],-1).multiplyScalar(H),h.position.copy(R).applyMatrix4(c.matrixWorld),h.quaternion.copy(c.quaternion),h.scale.setScalar(z.r*2/i.H/F[5]*H)}}}var Ns={zones:["Asia/Riyadh","Asia/Jerusalem","Asia/Gaza","Asia/Amman","Asia/Damascus","Asia/Kuwait","Asia/Bahrain","Africa/Casablanca","Asia/Baghdad","Africa/Mogadishu","Africa/Bamako","Pacific/Honolulu","Atlantic/Reykjavik","America/Anchorage","Asia/Shanghai","Africa/Kinshasa","Europe/Istanbul","Africa/Lagos","Asia/Ho_Chi_Minh","Asia/Karachi","Asia/Kolkata","America/Sao_Paulo","America/Mexico_City","Europe/Moscow","Asia/Dhaka","Asia/Seoul","Asia/Tokyo","Africa/Cairo","Africa/Johannesburg","Europe/London","America/New_York","Asia/Jakarta","Asia/Bangkok","Asia/Taipei","America/Lima","America/Bogota","Asia/Tehran","Africa/Abidjan","Australia/Sydney","Asia/Singapore","Australia/Melbourne","Africa/Dar_es_Salaam","America/Santiago","Asia/Yangon","Asia/Kabul","Africa/Nairobi","Africa/Addis_Ababa","America/Los_Angeles","Asia/Dubai","Europe/Berlin","Europe/Madrid","America/Caracas","Europe/Kiev","America/Argentina/Buenos_Aires","America/Toronto","America/Guayaquil","Australia/Brisbane","Africa/Luanda","America/Chicago","Africa/Dakar","Africa/Accra","Africa/Ouagadougou","America/Fortaleza","Australia/Perth","Africa/Algiers","Asia/Baku","Europe/Rome","Africa/Lubumbashi","America/Manaus","Africa/Lusaka","America/Havana","Europe/Paris","America/Argentina/Cordoba","America/La_Paz","Asia/Tashkent","Asia/Almaty","Africa/Khartoum","Asia/Aden","Europe/Bucharest","Asia/Manila","Europe/Minsk","Europe/Budapest","Europe/Warsaw","Africa/Kampala","America/Phoenix","Asia/Novosibirsk","Pacific/Auckland","Africa/Harare","Africa/Monrovia","Europe/Stockholm","America/Ojinaga","Asia/Yekaterinburg","America/Asuncion","Australia/Adelaide","Asia/Kuala_Lumpur","Africa/Ndjamena","Indian/Antananarivo","Africa/Douala","Asia/Tbilisi","Africa/Niamey","America/Edmonton","Africa/Tripoli","Europe/Belgrade","Africa/Maputo","America/Port-au-Prince","Africa/Nouakchott","Asia/Omsk","Europe/Copenhagen","Africa/Kigali","Africa/Blantyre","Asia/Krasnoyarsk","Europe/Oslo","Africa/Brazzaville","Asia/Ashgabat","Europe/Dublin","Europe/Volgograd","America/Guatemala","America/Managua","Asia/Bishkek","Asia/Makassar","Africa/Libreville","Europe/Saratov","Asia/Ulaanbaatar","Asia/Vientiane","Africa/Freetown","Asia/Muscat","America/Winnipeg","Europe/Riga","Europe/Sarajevo","Africa/Tunis","Asia/Pontianak","Europe/Athens","America/Vancouver","Asia/Colombo","Europe/Chisinau","Africa/Djibouti","Asia/Kathmandu","Asia/Samarkand","Africa/Asmara","Europe/Lisbon","Asia/Aqtobe","America/Halifax","Africa/Juba","Africa/Bissau","Europe/Tirane","America/Puerto_Rico","Africa/Windhoek","Africa/Maseru","Asia/Qyzylorda","Africa/Bangui","Asia/Qatar","Africa/Banjul","America/Costa_Rica","Asia/Pyongyang","Pacific/Port_Moresby","Asia/Dushanbe","Europe/Ljubljana","America/Regina","Europe/Helsinki","Australia/Hobart","America/Guyana","America/Nassau","America/Paramaribo","America/Santo_Domingo","Africa/El_Aaiun","Indian/Mauritius","Asia/Phnom_Penh","Atlantic/Cape_Verde","Africa/Lome","America/Montevideo","America/Barbados","Pacific/Noumea","Europe/Prague","Africa/Gaborone","America/Panama","Pacific/Fiji","Indian/Comoro","America/Port_of_Spain","America/Belize","Asia/Brunei","America/Cayenne","Pacific/Guadalcanal","America/Guadeloupe","Africa/Sao_Tome","Asia/Choibalsan","Pacific/Apia","Europe/Zagreb","Asia/Nicosia","Europe/Malta","America/Cayman","Pacific/Tahiti","Asia/Beirut","Indian/Mahe","Africa/Conakry","Pacific/Efate","Pacific/Kwajalein","Pacific/Guam","America/Godthab","Pacific/Palau","Pacific/Rarotonga","Atlantic/Faroe","Indian/Maldives","Atlantic/St_Helena"],methods:["makkah","egypt","jordan","kuwait","gulf","morocco","league","america","turkiye","karachi","russia","moonsighting","indonesia","tehran","singapore","dubai","algeria","france","tunisia","portugal","qatar"],cities:[["\u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629",21.43,39.83,0,0],["\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u0648\u0631\u0629",24.47,39.61,0,0],["\u0627\u0644\u0642\u062F\u0633",31.77,35.22,1,1],["\u062C\u062F\u0629",21.49,39.19,0,0],["\u063A\u0632\u0629",31.5,34.47,2,1],["\u0639\u0645\u0651\u0627\u0646",31.96,35.95,3,2],["\u062F\u0645\u0634\u0642",33.51,36.29,4,1],["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0643\u0648\u064A\u062A",29.37,47.97,5,3],["\u0627\u0644\u0645\u0646\u0627\u0645\u0629",26.23,50.59,6,4],["\u0627\u0644\u0631\u0628\u0627\u0637",34.01,-6.83,7,5],["\u0627\u0644\u0645\u0648\u0635\u0644",36.34,43.12,8,6],["\u0647\u0631\u062C\u064A\u0633\u0629",9.56,44.06,9,6],["\u062A\u0645\u0628\u0643\u062A\u0648",16.77,-3.01,10,6],["\u0647\u0648\u0646\u0648\u0644\u0648\u0644\u0648",21.31,-157.86,11,7],["\u0631\u064A\u0643\u064A\u0627\u0641\u064A\u0643",64.14,-21.9,12,6],["\u0623\u0646\u0643\u0648\u0631\u064A\u062C",61.22,-149.9,13,7],["\u0634\u0627\u0646\u063A\u0647\u0627\u064A",31.22,121.46,14,6],["\u062A\u0634\u0648\u0646\u063A\u062A\u0634\u064A\u0646\u063A",29.56,106.56,14,6],["\u0628\u0643\u064A\u0646",39.91,116.4,14,6],["\u063A\u0648\u0627\u0646\u0632\u0648",23.12,113.25,14,6],["\u0643\u064A\u0646\u0634\u0627\u0633\u0627",-4.33,15.31,15,6],["\u0627\u0633\u0637\u0646\u0628\u0648\u0644",41.01,28.95,16,8],["\u0644\u0627\u063A\u0648\u0633",6.45,3.39,17,6],["\u0645\u062F\u064A\u0646\u0629 \u0647\u0648 \u062A\u0634\u064A \u0645\u064A\u0646\u0647",10.82,106.63,18,6],["\u0648\u0648\u0647\u0627\u0646",30.58,114.27,14,6],["\u0644\u0627\u0647\u0648\u0631",31.56,74.35,19,9],["\u0634\u064A\u0622\u0646",34.26,108.93,14,6],["\u0645\u0648\u0645\u0628\u0627\u064A",19.07,72.88,20,9],["\u0633\u0627\u0648 \u0628\u0627\u0648\u0644\u0648",-23.55,-46.64,21,6],["\u0645\u062F\u064A\u0646\u0629 \u0645\u0643\u0633\u064A\u0643\u0648",19.43,-99.13,22,6],["\u0643\u0631\u0627\u062A\u0634\u064A",24.86,67.01,19,9],["\u062F\u0644\u0647\u064A",28.65,77.23,20,9],["\u0645\u0648\u0633\u0643\u0648",55.75,37.62,23,10],["\u062F\u0643\u0627",23.71,90.41,24,9],["\u0633\u064A\u0648\u0644",37.57,126.98,25,6],["\u0647\u0627\u0631\u0628\u0646",45.75,126.65,14,6],["\u0637\u0648\u0643\u064A\u0648",35.69,139.69,26,6],["\u0627\u0644\u0642\u0627\u0647\u0631\u0629",30.06,31.25,27,1],["\u062E\u0641\u064A",31.86,117.28,14,6],["\u062C\u0648\u0647\u0627\u0646\u0633\u0628\u0631\u063A",-26.2,28.04,28,6],["\u0634\u0646\u064A\u0627\u0646\u063A",41.79,123.43,14,6],["\u0644\u0646\u062F\u0646",51.51,-.13,29,11],["\u0646\u064A\u0648\u064A\u0648\u0631\u0643",40.71,-74.01,30,7],["\u062C\u0627\u0643\u0627\u0631\u062A\u0627",-6.21,106.85,31,12],["\u0628\u0646\u063A\u0627\u0644\u0648\u0631",12.97,77.59,20,9],["\u0647\u0627\u0646\u0648\u064A",21.02,105.84,32,6],["\u062A\u0627\u064A\u0628\u064A\u0647",25.05,121.53,33,6],["\u0644\u064A\u0645\u0627",-12.04,-77.03,34,6],["\u0628\u0648\u063A\u0648\u062A\u0627",4.61,-74.08,35,6],["\u0628\u063A\u062F\u0627\u062F",33.34,44.4,8,6],["\u0637\u0647\u0631\u0627\u0646",35.69,51.42,36,13],["\u062D\u064A\u062F\u0631 \u0622\u0628\u0627\u062F",17.38,78.46,20,9],["\u0631\u064A\u0648 \u062F\u064A \u062C\u0627\u0646\u064A\u0631\u0648",-22.91,-43.18,21,6],["\u0623\u062D\u0645\u062F \u0622\u0628\u0627\u062F",23.03,72.59,20,9],["\u0623\u0628\u064A\u062F\u062C\u0627\u0646",5.35,-4,37,6],["\u0633\u064A\u062F\u0646\u064A",-33.87,151.21,38,6],["\u0633\u0646\u063A\u0627\u0641\u0648\u0631\u0629",1.29,103.85,39,14],["\u0645\u0644\u0628\u0648\u0631\u0646",-37.81,144.96,40,6],["\u062F\u0627\u0631 \u0627\u0644\u0633\u0644\u0627\u0645",-6.82,39.27,41,6],["\u0633\u0627\u0646\u062A \u0628\u0637\u0631\u0633\u0628\u0631\u063A",59.94,30.31,23,10],["\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629",31.2,29.92,27,1],["\u0628\u0627\u0646\u0643\u0648\u0643",13.75,100.5,32,6],["\u0643\u0627\u0646\u0648",12,8.52,17,6],["\u0633\u0627\u0646\u062A\u064A\u0627\u063A\u0648",-33.46,-70.65,42,6],["\u0643\u064A\u0628 \u062A\u0627\u0648\u0646",-33.93,18.42,28,6],["\u0628\u064A\u0634\u0627\u0648\u0631",34.01,71.58,19,9],["\u064A\u0627\u0646\u063A\u0648\u0646",16.81,96.16,43,6],["\u0643\u0627\u0628\u0644",34.53,69.17,44,9],["\u0646\u064A\u0631\u0648\u0628\u064A",-1.28,36.82,45,6],["\u0628\u0627\u0645\u0627\u0643\u0648",12.61,-7.98,10,6],["\u0627\u0644\u0631\u064A\u0627\u0636",24.69,46.72,0,0],["\u0634\u064A\u062A\u0627\u063A\u0648\u0646\u063A",22.34,91.83,24,9],["\u0623\u062F\u064A\u0633 \u0623\u0628\u0627\u0628\u0627",9.03,38.75,46,6],["\u0644\u0648\u0633 \u0623\u0646\u062C\u0644\u0648\u0633",34.05,-118.24,47,7],["\u0641\u064A\u0635\u0644 \u0622\u0628\u0627\u062F",31.42,73.09,19,9],["\u062F\u0628\u064A",25.08,55.31,48,15],["\u0625\u0628\u0627\u062F\u0627\u0646",7.38,3.91,17,6],["\u0623\u0646\u0642\u0631\u0629",39.92,32.85,16,8],["\u0628\u0631\u0644\u064A\u0646",52.52,13.41,49,6],["\u0631\u0627\u0648\u0644\u0628\u0646\u062F\u064A",33.6,73.05,19,9],["\u062F\u064A\u0631\u0628\u0627\u0646",-29.86,31.03,28,6],["\u0628\u0648\u0633\u0627\u0646",35.1,129.03,25,6],["\u0645\u062F\u0631\u064A\u062F",40.42,-3.7,50,6],["\u0628\u0648\u0631\u0635\u0629",40.2,29.06,16,8],["\u0633\u0648\u0631\u0627\u0628\u0627\u064A\u0627",-7.25,112.75,31,12],["\u0643\u0627\u0631\u0627\u0643\u0627\u0633",10.49,-66.88,51,6],["\u0643\u064A\u064A\u0641",50.45,30.52,52,6],["\u0625\u0632\u0645\u064A\u0631",38.41,27.14,16,8],["\u0628\u0648\u064A\u0646\u0633 \u0622\u064A\u0631\u0633",-34.61,-58.38,53,6],["\u062A\u0648\u0631\u0648\u0646\u062A\u0648",43.65,-79.38,54,7],["\u0643\u064A\u062A\u0648",-.23,-78.53,55,6],["\u0628\u0631\u064A\u0632\u0628\u0646",-27.47,153.03,56,6],["\u0644\u0648\u0627\u0646\u062F\u0627",-8.84,13.23,57,6],["\u0623\u0648\u0633\u0627\u0643\u0627",34.69,135.5,26,6],["\u0628\u064A\u0644\u0648 \u0647\u0648\u0631\u064A\u0632\u0648\u0646\u062A\u064A",-19.92,-43.94,21,6],["\u0623\u0628\u0648\u062C\u0627",9.06,7.5,17,6],["\u0634\u064A\u0643\u0627\u063A\u0648",41.85,-87.65,58,7],["\u062F\u0627\u0643\u0627\u0631",14.69,-17.44,59,6],["\u0645\u0642\u062F\u064A\u0634\u0648",2.04,45.34,9,6],["\u0643\u0648\u0645\u0627\u0633\u064A",6.69,-1.62,60,6],["\u0628\u0627\u0646\u062F\u0648\u0646\u062C",-6.92,107.61,31,12],["\u0645\u064A\u062F\u0627\u0646",3.58,98.67,31,12],["\u0644\u0643\u0647\u0646\u0624",26.84,80.92,20,9],["\u0648\u0627\u063A\u0627\u062F\u0648\u063A\u0648",12.37,-1.53,61,6],["\u0646\u0627\u063A\u0628\u0648\u0631",21.15,79.08,20,9],["\u0641\u0648\u0631\u062A\u0627\u0644\u064A\u0632\u0627",-3.72,-38.54,62,6],["\u0643\u0627\u0644\u064A",3.43,-76.52,35,6],["\u0628\u064A\u0631\u062B",-31.95,115.86,63,6],["\u0627\u0644\u062C\u0632\u0627\u0626\u0631",36.73,3.09,64,16],["\u0628\u0627\u0643\u0648",40.38,49.89,65,6],["\u0631\u0648\u0645\u0627",41.89,12.51,66,6],["\u0647\u064A\u0648\u0633\u062A\u0646",29.76,-95.36,58,7],["\u0645\u0634\u0647\u062F",36.3,59.61,36,13],["\u0639\u0646\u062A\u0627\u0628",37.06,37.38,16,8],["\u0644\u0648\u0628\u0648\u0645\u0628\u0627\u0634\u064A",-11.66,27.48,67,6],["\u0645\u0627\u0646\u0627\u0648\u0633",-3.1,-60.02,68,6],["\u0644\u0648\u0633\u0627\u0643\u0627",-15.41,28.29,69,6],["\u0628\u0631\u0627\u0632\u064A\u0644\u064A\u0627",-15.78,-47.93,21,6],["\u0647\u0627\u0641\u0627\u0646\u0627",23.13,-82.38,70,6],["\u0628\u0627\u0631\u064A\u0633",48.85,2.35,71,17],["\u0628\u0648\u0631\u062A \u0647\u0627\u0631\u0643\u0648\u0631\u062A",4.78,7.01,17,6],["\u0643\u0648\u0631\u062F\u0648\u0628\u0627",-31.41,-64.19,72,6],["\u062D\u0644\u0628",36.2,37.16,4,1],["\u0644\u0627\u0628\u0627\u0632",-16.5,-68.15,73,6],["\u0625\u0646\u062F\u0648\u0631",22.72,75.83,20,9],["\u0637\u0634\u0642\u0646\u062F",41.26,69.22,74,6],["\u0623\u0644\u0645\u0627\u062A\u064A",43.25,76.91,75,6],["\u0627\u0644\u062E\u0631\u0637\u0648\u0645",15.55,32.53,76,1],["\u0643\u0648\u0631\u064A\u062A\u064A\u0628\u0627",-25.43,-49.27,21,6],["\u0635\u0646\u0639\u0627\u0621",15.35,44.21,77,0],["\u0628\u0648\u062E\u0627\u0631\u0633\u062A",44.43,26.11,78,6],["\u0643\u0627\u062F\u0648\u0646\u0627",10.53,7.44,17,6],["\u062F\u0627\u0641\u0627\u0648",7.07,125.61,79,6],["\u062F\u064A\u0627\u0631 \u0628\u0643\u0631",37.91,40.22,16,8],["\u0633\u0627\u0646\u062A\u0627 \u0643\u0631\u0648\u0632 \u062F\u064A \u0644\u0627 \u0633\u064A\u0631\u0627",-17.79,-63.18,73,6],["\u0623\u0636\u0646\u0629",36.99,35.33,16,8],["\u0623\u0628\u0648\u0638\u0628\u064A",24.45,54.4,48,15],["\u0628\u0627\u0644\u064A\u0645\u0628\u0627\u0646\u062C",-2.92,104.75,31,12],["\u0645\u0648\u0646\u062A\u0631\u064A\u0627\u0644",45.51,-73.59,54,7],["\u0645\u0627\u0631\u0627\u0643\u0627\u064A\u0628\u0648",10.64,-71.61,51,6],["\u0645\u064A\u0646\u0633\u0643",53.9,27.57,80,6],["\u0628\u0648\u062F\u0627\u0628\u0633\u062A",47.5,19.04,81,6],["\u0648\u0627\u0631\u0633\u0648",52.23,21.01,82,6],["\u0633\u064A\u0645\u0627\u0631\u0627\u0646\u062C",-6.99,110.42,31,12],["\u0628\u0631\u0634\u0644\u0648\u0646\u0629",41.39,2.16,50,6],["\u0628\u0627\u062A\u0646\u0627",25.59,85.14,20,9],["\u0643\u0645\u0628\u0627\u0644\u0627",.32,32.58,83,6],["\u0641\u064A\u0646\u064A\u0643\u0633",33.45,-112.07,84,7],["\u0646\u0648\u0641\u0648\u0633\u064A\u0628\u064A\u0631\u0633\u0643",55.02,82.93,85,10],["\u0645\u0627\u0646\u064A\u0644\u0627",14.6,120.98,79,6],["\u0643\u0648\u064A\u062A\u0647",30.18,67,19,9],["\u0623\u0648\u0643\u0644\u0627\u0646\u062F",-36.85,174.76,86,6],["\u0623\u0635\u0641\u0647\u0627\u0646",32.65,51.67,36,13],["\u0647\u0631\u0627\u0631\u064A",-17.83,31.05,87,6],["\u0645\u0648\u0646\u0631\u0648\u0641\u064A\u0627",6.3,-10.8,88,6],["\u0633\u0627\u0646 \u0623\u0646\u0637\u0648\u0646\u064A\u0648",29.42,-98.49,58,7],["\u0633\u062A\u0648\u0643\u0647\u0648\u0644\u0645",59.33,18.07,89,6],["\u0633\u064A\u0648\u062F\u0627\u062F \u062E\u0648\u0627\u0631\u064A\u0632",31.72,-106.46,90,6],["\u0645\u064A\u0648\u0646\u062E",48.14,11.58,49,6],["\u062E\u0648\u0644\u0646\u0627",22.81,89.56,24,9],["\u064A\u0643\u0627\u062A\u0631\u064A\u0646\u0628\u0631\u062C",56.86,60.62,91,10],["\u0623\u0633\u0648\u0646\u0633\u064A\u0648\u0646",-25.29,-57.65,92,6],["\u0623\u062F\u064A\u0644\u064A\u062F",-34.93,138.6,93,6],["\u0645\u0627\u062F\u0648\u0631\u0627\u064A",9.92,78.12,20,9],["\u0643\u0648\u0627\u0644\u0627\u0644\u0645\u0628\u0648\u0631",3.14,101.69,94,14],["\u0642\u064A\u0635\u0631\u064A\u0629",38.73,35.49,16,8],["\u062A\u0628\u0631\u064A\u0632",38.08,46.29,36,13],["\u062E\u0627\u0631\u0643\u0648\u0641",49.98,36.25,52,6],["\u063A\u0648\u0627\u062F\u0627\u0644\u0627\u062E\u0627\u0631\u0627",20.68,-103.35,22,6],["\u0645\u064A\u0644\u0627\u0646",45.46,9.19,66,6],["\u0627\u0646\u062C\u0645\u064A\u0646\u0627",12.11,15.04,95,6],["\u0623\u0646\u062A\u0627\u0646\u0627\u0646\u0627\u0631\u064A\u0641\u0648",-18.91,47.54,96,6],["\u062C\u0645\u0634\u064A\u062F\u0628\u0648\u0631",22.8,86.19,20,9],["\u062F\u0648\u0627\u0644\u0627",4.05,9.7,97,6],["\u062A\u0628\u0644\u064A\u0633\u064A",41.69,44.83,98,6],["\u0627\u0644\u0628\u0635\u0631\u0629",30.51,47.78,8,6],["\u062F\u0627\u0644\u0627\u0633",32.78,-96.81,58,7],["\u0646\u064A\u0627\u0645\u064A",13.51,2.11,99,6],["\u0643\u0627\u0644\u063A\u0627\u0631\u064A",51.05,-114.09,100,7],["\u0637\u0631\u0627\u0628\u0644\u0633",32.89,13.19,101,1],["\u0628\u0644\u063A\u0631\u0627\u062F",44.8,20.47,102,6],["\u0646\u064A\u062C\u0646\u064A \u0646\u0648\u0641\u063A\u0648\u0631\u0648\u062F",56.33,44,23,10],["\u0645\u0627\u0628\u0648\u062A\u0648",-25.97,32.58,103,6],["\u0634\u064A\u0631\u0627\u0632",29.61,52.53,36,13],["\u0642\u0627\u0632\u0627\u0646",55.79,49.12,23,10],["\u0628\u0648\u0631\u062A \u0623\u0648 \u0628\u0631\u0627\u0646\u0633",18.54,-72.34,104,6],["\u0645\u0648\u0645\u0628\u0627\u0633\u0627",-4.05,39.66,45,6],["\u0645\u0627\u0646\u062F\u0627\u0644\u0627\u064A",21.97,96.08,43,6],["\u0634\u064A\u0645\u0643\u0646\u062A",42.31,69.6,75,6],["\u0623\u0631\u064A\u0643\u064A\u0628\u0627",-16.4,-71.54,34,6],["\u0641\u0627\u0633",34.03,-5,7,5],["\u0646\u0648\u0627\u0643\u0634\u0648\u0637",18.09,-15.98,105,6],["\u0623\u0648\u0645\u0633\u0643",54.99,73.37,106,10],["\u0643\u0648\u0628\u0646\u0647\u0627\u063A\u0646",55.68,12.57,107,6],["\u0643\u064A\u063A\u0627\u0644\u064A",-1.95,30.06,108,6],["\u0631\u0648\u0633\u062A\u0648\u0641-\u0646\u0627-\u062F\u0648\u0646\u0648",47.22,39.71,23,10],["\u0623\u0648\u0641\u0627",54.74,55.97,91,10],["\u0644\u064A\u0644\u0648\u0646\u063A\u0648\u064A",-13.97,33.79,109,6],["\u0645\u0648\u0627\u0646\u0632\u0627",-2.52,32.9,41,6],["\u0643\u0631\u0627\u0633\u0646\u0648\u064A\u0627\u0631\u0633\u0643",56.04,92.93,110,10],["\u0623\u0648\u0633\u0644\u0648",59.91,10.75,111,6],["\u0639\u062F\u0646",12.78,45.04,77,0],["\u0641\u0634\u0627\u0643\u0627\u0628\u0627\u062A\u0646\u0645",17.68,83.2,20,9],["\u062C\u0648\u062F\u0628\u0648\u0631",26.27,73.01,20,9],["\u0628\u0648\u0631\u062A \u0625\u0644\u064A\u0632\u0627\u0628\u064A\u062B",-33.96,25.61,28,6],["\u0637\u0646\u062C\u0629",35.77,-5.8,7,5],["\u0628\u0648\u0627\u0646\u062A \u0646\u0648\u0627\u0631",-4.78,11.86,112,6],["\u0631\u0627\u0646\u062C\u0628\u0648\u0631",25.75,89.25,24,9],["\u0643\u0631\u0643\u0648\u0643",35.47,44.39,8,6],["\u0639\u0634\u0642 \u0622\u0628\u0627\u062F",37.95,58.38,113,6],["\u0642\u0644\u0648\u0646\u064A\u0629",50.93,6.95,49,6],["\u062F\u0628\u0644\u0646",53.33,-6.25,114,11],["\u0641\u0648\u0644\u063A\u0648\u063A\u0631\u0627\u062F",48.71,44.5,115,10],["\u062C\u0627\u0643\u0633\u0648\u0646\u0641\u064A\u0644",30.33,-81.66,30,7],["\u0633\u0627\u0646 \u0647\u0648\u0632\u064A\u0647",37.34,-121.89,47,7],["\u0645\u0631\u0627\u0643\u0634",31.63,-8,7,5],["\u0645\u062F\u064A\u0646\u0629 \u063A\u0648\u0627\u062A\u064A\u0645\u0627\u0644\u0627",14.64,-90.51,116,6],["\u0645\u0627\u0646\u0627\u063A\u0648\u0627",12.13,-86.25,117,6],["\u0628\u0627\u062F\u0627\u0646\u063A",-.95,100.35,31,12],["\u062A\u0639\u0632",13.58,44.02,77,0],["\u0643\u0648\u0644\u0648\u0645\u0628\u0648\u0633",39.96,-83,30,7],["\u0628\u0648\u0628\u0648\u062F\u064A\u0648\u0644\u0627\u0633\u0648",11.18,-4.29,61,6],["\u0642\u0645",34.64,50.88,36,13],["\u0628\u064A\u0634\u0643\u0643",42.87,74.59,118,6],["\u0627\u0644\u0633\u0644\u064A\u0645\u0627\u0646\u064A\u0629",35.56,45.43,8,6],["\u0645\u0631\u0633\u064A\u0644\u064A\u0627",43.3,5.38,71,17],["\u0633\u0627\u0645\u0627\u0631\u064A\u0646\u062F\u0627",-.49,117.15,119,12],["\u0627\u0644\u0639\u064A\u0646",24.19,55.76,48,15],["\u0644\u064A\u0628\u0631\u0641\u064A\u0644",.39,9.45,120,6],["\u0633\u0627\u0631\u0627\u062A\u0648\u0641",51.54,45.99,121,10],["\u0623\u0648\u0644\u0627\u0646 \u0628\u0627\u062A\u0648\u0631",47.91,106.88,122,6],["\u0627\u0644\u0623\u0647\u0648\u0627\u0632",31.32,48.68,36,13],["\u0641\u064A\u064A\u0646\u062A\u064A\u0627\u0646",17.97,102.6,123,6],["\u0648\u0647\u0631\u0627\u0646",35.7,-.64,64,16],["\u0641\u0631\u064A\u062A\u0648\u0646",8.49,-13.24,124,6],["\u0645\u0633\u0642\u0637",23.58,58.41,125,9],["\u0628\u0648\u0631\u0633\u0639\u064A\u062F",31.27,32.3,27,1],["\u062D\u0645\u0635",34.72,36.73,4,1],["\u0646\u0627\u0645\u0628\u0648\u0644\u0627",-15.12,39.27,103,6],["\u062F\u0648\u062F\u0648\u0645\u0627",-6.17,35.74,41,6],["\u0627\u064A\u0628\u0648\u0647",4.58,101.08,94,14],["\u0628\u0646\u063A\u0627\u0632\u064A",32.11,20.07,101,1],["\u0648\u064A\u0646\u064A\u0628\u064A\u063A",49.88,-97.15,126,7],["\u0623\u0646\u062F\u064A\u062C\u0627\u0646",40.78,72.35,74,6],["\u0628\u0631\u064A\u062F\u0629",26.33,43.98,0,0],["\u0631\u064A\u063A\u0627",56.95,24.11,127,6],["\u0627\u0644\u062D\u062F\u064A\u062F\u0629",14.8,42.95,77,0],["\u0645\u0638\u0641\u0631 \u0622\u0628\u0627\u062F",34.37,73.47,19,9],["\u0627\u0644\u0644\u0627\u0630\u0642\u064A\u0629",35.53,35.79,4,1],["\u0627\u0644\u0633\u0648\u064A\u0633",29.97,32.53,27,1],["\u0623\u0643\u0627\u062F\u064A\u0631",30.42,-9.6,7,5],["\u0633\u0631\u0627\u064A\u064A\u0641\u0648",43.85,18.36,128,6],["\u062A\u0648\u0646\u0633",36.82,10.17,129,18],["\u0628\u0648\u0646\u062A\u064A\u0627\u0646\u0627\u0643",-.03,109.33,130,12],["\u062A\u0628\u0648\u0643",28.4,36.57,0,0],["\u0628\u0648\u0644\u0627\u0648\u0627\u064A\u0648",-20.15,28.58,87,6],["\u0623\u062B\u064A\u0646\u0627",37.98,23.73,131,6],["\u0641\u0627\u0646\u0643\u0648\u0641\u0631",49.25,-123.12,132,7],["\u0643\u0648\u0644\u0645\u0628\u0648",6.94,79.85,133,6],["\u0643\u064A\u0634\u064A\u0646\u0627\u0648",47.01,28.86,134,6],["\u062C\u0627\u0645\u0628\u064A",-1.6,103.62,31,12],["\u062C\u064A\u0628\u0648\u062A\u064A",11.59,43.15,135,6],["\u063A\u0644\u0627\u0633\u0643\u0648",55.87,-4.26,29,11],["\u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0629",31.04,31.38,27,1],["\u062D\u0627\u0626\u0644",27.52,41.69,0,0],["\u0644\u0648\u0628\u0627\u0646\u063A\u0648",-14.92,13.49,57,6],["\u0628\u0648\u062E\u0627\u0631\u0627",28.27,83.97,136,6],["\u0633\u0645\u0631\u0642\u0646\u062F",39.65,66.96,137,6],["\u0627\u0644\u0645\u0643\u0644\u0627",14.54,49.12,77,0],["\u0645\u0627\u0631\u064A\u0647 \u062F\u064A\u0644 \u0628\u0644\u0627\u062A\u0627",-38,-57.56,53,6],["\u0645\u0644\u0642\u0627",2.2,102.24,94,14],["\u0647\u0631\u0627\u0629",34.35,62.2,44,9],["\u0643\u0648\u062A\u0627 \u0628\u0647\u0627\u0631\u0648",6.12,102.24,94,14],["\u0646\u064A\u0627\u0644\u0627",12.05,24.88,76,1],["\u0623\u0633\u0645\u0631\u0629",15.34,38.93,138,6],["\u0627\u0644\u0646\u0627\u0635\u0631\u064A\u0629",31.06,46.26,8,6],["\u0633\u0627\u0646\u062A\u064A\u0627\u063A\u0648 \u062F\u064A \u0643\u0648\u0628\u0627",20.02,-75.82,70,6],["\u0628\u0631\u064A\u0634\u062A\u064A\u0646\u0627",42.67,21.17,102,6],["\u0646\u064A\u0644\u0648\u0631",14.45,79.99,20,9],["\u0648\u062C\u062F\u0629",34.68,-1.91,7,5],["\u0623\u0633\u064A\u0648\u0637",27.18,31.18,27,1],["\u0645\u0632\u0627\u0631 \u0634\u0631\u064A\u0641",36.71,67.11,44,9],["\u0642\u0646\u062F\u0647\u0627\u0631",31.61,65.71,44,9],["\u0627\u0644\u0641\u064A\u0648\u0645",29.31,30.84,27,1],["\u0644\u0634\u0628\u0648\u0646\u0629",38.73,-9.15,139,19],["\u0646\u062C\u0631\u0627\u0646",17.49,44.13,0,0],["\u0623\u0643\u062A\u0648\u0628\u064A",50.28,57.21,140,6],["\u0642\u0631\u0627\u063A\u0646\u062F\u0629",49.8,73.1,75,6],["\u0628\u0648\u0631\u062A\u0633\u0648\u062F\u0627\u0646",19.62,37.22,76,1],["\u0647\u0627\u0644\u064A\u0641\u0627\u0643\u0633",44.64,-63.58,141,7],["\u062C\u0648\u0628\u0627",4.85,31.58,142,6],["\u0642\u0633\u0646\u0637\u064A\u0646\u0629",36.37,6.61,64,16],["\u0645\u0627\u062A\u0627\u0631\u0627\u0645",-8.58,116.12,119,12],["\u0628\u064A\u0633\u0627\u0648",11.86,-15.6,143,6],["\u062F\u0627\u0644\u0648\u0627",6.88,-6.45,37,6],["\u0643\u0631\u0627\u064A\u0633\u062A\u0634\u0631\u0634",-43.53,172.63,86,6],["\u062A\u064A\u0631\u0627\u0646\u0627",41.33,19.82,144,6],["\u0633\u0627\u0646 \u062E\u0648\u0627\u0646",18.47,-66.11,145,6],["\u0643\u0633\u0644\u0627",15.45,36.4,76,1],["\u0623\u0646\u062A\u0648\u0641\u0627\u063A\u0627\u0633\u062A\u0627",-23.65,-70.4,42,6],["\u0628\u0646\u062C\u0643\u0648\u0644\u0648",-3.8,102.27,31,12],["\u0627\u0644\u062D\u0633\u064A\u0645\u0629",35.25,-3.94,7,5],["\u0627\u0644\u0623\u0628\u064A",13.18,30.22,76,1],["\u062E\u0645\u064A\u0633 \u0645\u0634\u064A\u0637",18.3,42.73,0,0],["\u0648\u064A\u0646\u062F\u0647\u0648\u0643",-22.56,17.08,146,6],["\u064A\u0648\u062C\u064A\u0627\u0643\u0631\u062A\u0627",-7.8,110.36,31,12],["\u0627\u0644\u0642\u0636\u0627\u0631\u0641",14.03,35.38,76,1],["\u0645\u0631\u0627\u062F\u064A",13.5,7.1,99,6],["\u0645\u0627\u0633\u064A\u0631\u0648",-29.32,27.48,147,6],["\u0637\u0631\u0627\u0632",42.9,71.37,75,6],["\u0645\u0635\u0631\u0627\u062A\u0629",32.38,15.09,101,1],["\u0643\u064A\u0632\u064A\u0644\u0648\u0631\u062F\u0627",44.85,65.51,148,6],["\u0631\u0623\u0633 \u0627\u0644\u062E\u064A\u0645\u0629",25.79,55.94,48,15],["\u0628\u062D\u0631 \u062F\u0627\u0631",11.59,37.39,46,6],["\u0633\u064A\u0643\u0627\u0633\u0648",11.32,-5.67,10,6],["\u0628\u064A\u0645\u0628\u0648",4.26,18.42,149,6],["\u0627\u0644\u062F\u0648\u062D\u0629",25.29,51.53,150,20],["\u0639\u0646\u0627\u0628\u0629",36.9,7.77,64,16],["\u0633\u064A\u0631\u064A\u0643\u0648\u0646\u062F\u0627",13.44,-16.68,151,6],["\u0633\u0627\u0646 \u062E\u0648\u0633\u064A\u0647",9.93,-84.08,152,6],["\u0646\u0648\u0643\u0627\u062B",42.46,59.61,137,6],["\u0643\u0646\u062C\u0647",40.68,46.36,65,6],["\u062A\u0634\u0648\u0646\u063A\u062C\u064A\u0646",41.8,129.78,153,6],["\u0646\u0627\u0646\u062A",47.22,-1.55,71,17],["\u0632\u064A\u0646\u062F\u0631",13.81,8.99,99,6],["\u0633\u064A\u0648\u062F\u0627\u062F \u062F\u064A\u0644 \u0625\u0633\u062A\u0647",-25.5,-54.65,92,6],["\u0643\u0627\u0648\u0644\u0627\u0643",14.15,-16.07,59,6],["\u0628\u0631\u063A\u0646",60.39,5.32,111,6],["\u0627\u0644\u0647\u0641\u0648\u0641",25.36,49.59,0,0],["\u0628\u0627\u062A\u0646\u0629",35.56,6.17,64,16],["\u0645\u0627\u062A\u0634\u0627\u0644\u0627",-3.26,-79.96,55,6],["\u0643\u0644\u0648\u062C \u0646\u0627\u0628\u0648\u0643\u0627",46.77,23.6,78,6],["\u0628\u0648\u0631\u062A \u0645\u0648\u0631\u0633\u0628\u064A",-9.48,147.15,154,6],["\u0635\u0641\u0627\u0642\u0633",34.74,10.76,129,18],["\u0627\u0633\u0641\u0631\u0629",40.13,70.63,155,6],["\u0644\u064A\u0648\u0628\u0644\u064A\u0627\u0646\u0627",46.05,14.51,156,6],["\u0633\u0627\u0633\u0643\u0627\u062A\u0648\u0646",52.13,-106.67,157,7],["\u0627\u0644\u062C\u0644\u0641\u0629",34.67,3.26,64,16],["\u062A\u0627\u0645\u0628\u064A\u0631\u064A",61.5,23.79,158,6],["\u0645\u0627\u062C\u0646\u0643\u0627",-15.72,46.32,96,6],["\u0628\u0644\u064A\u0645\u0648\u062B",50.37,-4.14,29,11],["\u063A\u062F\u064A\u0646\u064A\u0627",54.52,18.53,82,6],["\u0643\u064A\u0646\u064A\u0645\u0627",7.88,-11.19,124,6],["\u0647\u0648\u0628\u0627\u0631\u062A",-42.88,147.33,159,6],["\u0633\u0627\u0646\u062A \u0644\u0648\u064A\u0633",16.02,-16.49,59,6],["\u0633\u0637\u064A\u0641",36.19,5.41,64,16],["\u0628\u0631\u0628\u0631\u0629",10.44,45.01,9,6],["\u0646\u0642\u0627\u0648\u0646\u062F\u0631\u064A",7.33,13.58,97,6],["\u062C\u0648\u0631\u062C \u062A\u0648\u063A\u0646",6.8,-58.16,160,6],["\u0643\u0633\u0645\u0627\u064A\u0648",-.36,42.55,9,6],["\u062A\u0631\u0643\u0645\u064A\u0646\u0627\u0628\u0627\u062A",39.07,63.58,113,6],["\u0646\u0627\u0633\u0627\u0648",25.06,-77.34,161,6],["\u0628\u0627\u0631\u0627\u0645\u0627\u0631\u064A\u0628\u0648",5.87,-55.17,162,6],["\u0633\u0648\u0633\u0629",35.83,10.64,129,18],["\u0628\u0627\u0646\u064A\u0627 \u0644\u0648\u0643\u0627",44.78,17.21,128,6],["\u0633\u0627\u0646 \u0628\u064A\u062F\u0631\u0648 \u062F\u064A \u0645\u0627\u0643\u0648\u0631\u064A\u0633",18.45,-69.31,163,6],["\u0623\u0648\u0644\u0648",65.01,25.47,158,6],["\u0632\u064A\u063A\u0646\u0634\u0648\u0631",12.57,-16.27,59,6],["\u0633\u064A\u063A\u0648",13.44,-6.26,10,6],["\u0627\u0644\u0639\u064A\u0648\u0646",27.14,-13.19,164,6],["\u0645\u0648\u0646\u062F\u0648",8.57,16.08,95,6],["\u0628\u0631\u0627\u063A\u0627",41.55,-8.42,139,19],["\u0643\u0627\u0633\u0645\u0627",-10.21,31.18,69,6],["\u0645\u0627\u0631\u064A",37.59,61.83,113,6],["\u0635\u0644\u0627\u0644\u0629",17.02,54.09,125,9],["\u0645\u0644\u0643\u0627\u0644",9.53,31.66,76,6],["\u0643\u0648\u062F\u0648\u063A\u0648",12.25,-2.37,61,6],["\u062A\u0627\u0647\u0648\u0627",14.89,5.27,99,6],["\u0628\u0648\u0631 \u0644\u0648\u064A\u0633",-20.16,57.5,165,6],["\u062F\u064A\u0644\u064A",-8.56,125.57,119,6],["\u0633\u0628\u0647\u0627",27.04,14.43,101,1],["\u0643\u0644\u064A\u0631\u0645\u0648\u0646 \u0641\u064A\u0631\u0627\u0646",45.78,3.09,71,17],["\u0646\u0648\u0627\u0630\u064A\u0628\u0648",20.94,-17.04,105,6],["\u0637\u0628\u0631\u0642",32.09,23.95,101,1],["\u0623\u0628\u0634\u064A",13.83,20.83,95,6],["\u0633\u064A\u0627\u0645 \u0631\u064A\u0628",13.36,103.86,166,6],["\u0635\u0627\u0631\u062D",9.15,18.38,95,6],["\u0628\u0631\u0627\u064A\u0627",14.93,-23.51,167,6],["\u0641\u0631\u0627\u0646\u0633\u0641\u064A\u0644",-1.63,13.58,120,6],["\u0648\u0627\u0647\u064A\u063A\u0648\u064A\u0627",13.58,-2.42,61,6],["\u0627\u0644\u0631\u0633\u062A\u0627\u0642",23.39,57.42,125,9],["\u0633\u0648\u0643\u0648\u062F\u064A\u0647",8.98,1.13,168,6],["\u0641\u0644\u0648\u0631\u0647",40.47,19.48,144,6],["\u0628\u062E\u062A\u0627\u0631",37.84,68.78,155,6],["\u0642\u0627\u0628\u0633",33.88,10.1,129,18],["\u0627\u0644\u062F\u0627\u062E\u0644\u0629",23.68,-15.96,164,6],["\u0645\u0627\u0644\u062F\u0648\u0646\u0627\u062F\u0648",-34.9,-54.95,169,6],["\u0628\u0631\u064A\u062F\u062C \u062A\u0627\u0648\u0646",13.11,-59.62,170,6],["\u0646\u0627\u062E\u062A\u0634\u064A\u0641\u0627\u0646",39.21,45.41,65,6],["\u0627\u0644\u0639\u0642\u0628\u0629",29.53,35.01,3,2],["\u0646\u0648\u0645\u064A\u0627",-22.27,166.45,171,6],["\u062A\u0631\u0643\u0645\u0627\u0646\u0628\u0627\u0634\u064A",40.02,52.96,113,6],["\u0647\u0631\u0627\u062F\u062A\u0633 \u0643\u0631\u0627\u0644\u0648\u0641\u0647",50.21,15.83,172,6],["\u0644\u0646\u0643\u0627\u0631\u0627\u0646",38.75,48.85,65,6],["\u0645\u0627\u0648\u0646",-19.98,23.42,173,6],["\u0645\u0627\u0643\u064A\u0646\u064A",8.89,-12.04,124,6],["\u0627\u0644\u0631\u0651\u0643\u0628\u0627\u0646",33.31,38.7,3,2],["\u0631\u064A\u0641\u064A\u0631\u0627",-30.91,-55.55,169,6],["\u0641\u064A\u0644\u0647\u0644\u0645\u0633\u0647\u0627\u0641\u0646",53.55,8.1,49,6],["\u0642\u0631\u0647 \u0642\u0648\u0644",42.49,78.39,118,6],["\u0628\u0627\u0645\u0628\u0627\u0631\u064A",5.77,20.68,149,6],["\u0641\u0648\u0643\u064A\u062A",7.89,98.4,32,6],["\u0643\u0648\u0644\u0648\u0646",9.36,-79.9,174,6],["\u0633\u0648\u0641\u0627",-18.14,178.43,175,6],["\u0644\u0627\u064A",-6.72,147,154,6],["\u0628\u064A\u062E\u0627\u062A\u0634",44.82,15.87,128,6],["\u0645\u0648\u0644\u0628\u0648\u0644\u0648\u0644",-24.41,25.5,173,6],["\u0645\u0648\u0631\u0648\u0646\u064A",-11.7,43.26,176,6],["\u0633\u064A\u0647\u0627\u0646\u0648\u0643\u0641\u064A\u0644",10.61,103.53,166,6],["\u062A\u0634\u0627\u063A\u0648\u0627\u0646\u064A\u0627\u0633",10.52,-61.42,177,6],["\u0645\u062F\u064A\u0646\u0629 \u0628\u0644\u064A\u0632",17.5,-88.2,178,6],["\u0628\u0646\u062F\u0631 \u0633\u0631\u064A \u0628\u0643\u0627\u0648\u0627\u0646",4.89,114.94,179,14],["\u0643\u064A\u0641\u0629",16.62,-11.4,105,6],["\u0633\u0643\u0627\u0631\u0628\u0648\u0631\u0648",54.28,-.4,29,11],["\u0643\u0627\u064A\u064A\u0646",4.94,-52.33,180,6],["\u0627\u0644\u0646\u0639\u0645\u0629",16.62,-7.26,105,6],["\u0642\u0648\u0631\u062A\u0634\u0629",40.62,20.78,144,6],["\u0633\u0646\u062F\u0633\u0641\u0627\u0644",62.39,17.31,89,6],["\u0647\u0648\u0646\u064A\u0627\u0631\u0627",-9.43,159.95,181,6],["\u0642\u0648\u0644\u0629",40.94,24.41,131,6],["\u0644\u0632\u0627\u0628\u064A\u0645",16.27,-61.51,182,6],["\u0633\u0627\u0648 \u062A\u0648\u0645\u064A",.34,6.73,183,6],["\u0645\u0639\u0627\u0646",30.2,35.73,3,2],["\u0634\u0646\u0627\u0635",24.74,56.47,125,9],["\u062A\u0634\u0648\u064A\u0628\u0627\u0644\u0633\u0627\u0646",48.07,114.53,184,6],["\u0623\u0648\u0634\u0627\u0643\u0627\u062A\u064A",-17.79,15.7,146,6],["\u0628\u0627\u0644\u064A\u0643\u062A\u0634\u064A",42.46,76.19,118,6],["\u0646\u0627\u0631\u064A\u0646",41.43,76,118,6],["\u0623\u0648\u064A\u0633\u0648",1.61,16.05,112,6],["\u0623\u0628\u064A\u0627",-13.83,-171.77,185,6],["\u0628\u0631\u062A\u0634\u0643\u0648",44.87,18.82,186,6],["\u062C\u064A\u0646\u062A\u0634\u064A\u0646\u063A",24.43,118.32,33,6],["\u0643\u0648\u0643\u064A\u0633",42.08,20.42,144,6],["\u0628\u0627\u0641\u0648\u0633",34.78,32.42,187,6],["\u0647\u0627\u0631\u0628\u0631",4.38,-7.71,88,6],["\u0628\u0648\u064A\u0631\u062A\u0648 \u0643\u0627\u0628\u064A\u0632\u0627\u0633",14.04,-83.39,117,6],["\u062F\u062E\u064A\u0644",11.1,42.37,46,6],["\u0633\u0627\u0646 \u0628\u0627\u0648\u0644 \u0625\u0644 \u0628\u062D\u0631",35.95,14.42,188,6],["\u062E\u0631\u0648\u063A",37.49,71.55,155,6],["\u062C\u0648\u0631\u062C \u062A\u0627\u0648\u0646",19.29,-81.37,189,6],["\u0628\u0627\u0628\u064A\u062A\u064A",-17.53,-149.57,190,6],["\u0645\u0648\u062A\u0633\u0627\u0645\u0648\u062F\u0648",-12.17,44.4,176,6],["\u0627\u0644\u0646\u0627\u0642\u0648\u0631\u0629",33.12,35.14,191,1],["\u0641\u064A\u0643\u062A\u0648\u0631\u064A\u0627",-4.62,55.45,192,6],["\u062C\u0628\u064A\u0644",34.12,35.65,191,1],["\u0633\u064A\u0643\u0648\u0646\u062C",15.35,106.72,123,6],["\u0643\u0627\u0628\u0627\u0644\u0627",9.59,-11.55,193,6],["\u0644\u0648\u063A\u0627\u0646\u0641\u064A\u0644",-15.52,167.16,194,6],["\u0625\u0628\u0627\u064A",8.77,167.74,195,6],["\u0642\u0631\u064A\u0629 \u0633\u0627\u0646 \u062E\u0648\u0633\u064A\u0647",14.97,145.62,196,6],["\u0646\u0648\u0643",64.18,-51.72,197,6],["\u0643\u0648\u0631\u0648\u0631",7.34,134.47,198,6],["\u0622\u0648\u0627\u0631\u0648\u0622",-21.21,-159.78,199,6],["\u062A\u064A\u0645\u0628\u0648",10.63,-11.83,193,6],["\u062A\u0648\u0634\u0647\u0627\u0641\u0646",62.01,-6.77,200,6],["\u063A\u0627\u063A\u0631\u0627",43.28,40.27,98,6],["\u0641\u0648\u0641\u0627\u0647\u0645\u0648\u0644\u0627\u0647",-.3,73.42,201,6],["\u0628\u0627\u0646\u0633\u0627\u0646\u063A",13.43,-14.65,59,6],["\u0643\u0648\u0644 \u0647\u0648\u062F \u0641\u0648\u0634\u064A",6.62,73.07,201,6],["\u0628\u0648\u0631\u062A \u0645\u0627\u062B\u0648\u0631\u064A\u0646",-19.68,63.42,165,6],["\u062C\u064A\u0632\u0648",-8.1,156.84,181,6],["\u062B\u064A\u0646\u0627\u062F\u0647\u0648",.53,73,201,6],["\u0633\u064A\u0633\u064A\u0645\u064A\u0648\u062A",66.94,-53.67,197,6],["\u0646\u0627\u064A\u0641\u0627\u0631\u0648",5.44,73.37,201,6],["\u062C\u0648\u0631\u062C\u062A\u0627\u0648\u0646",-7.93,-14.41,202,6],["\u0648\u0631\u0632\u0627\u0628",38.77,68.82,155,6],["\u062F\u0631\u0629",12.15,42.48,135,6],["\u0623\u0628\u0648 \u0633\u0645\u0631\u0629",24.74,50.83,0,20]]};var Ds=(()=>{let i=Math.PI/180,e={makkah:[18.5,[90]],egypt:[19.5,17.5,1],league:[18,17,1],karachi:[18,18,1],dubai:[18.2,18.2,3,3,3],kuwait:[18,17.5],qatar:[18,[90]],gulf:[19.5,[90]],jordan:[18,18,0,0,5],morocco:[19,17,5,0,5],algeria:[18,17],tunisia:[18,18],turkiye:[18,17,5,4,7],indonesia:[20,18,1],singapore:[20,18,1],america:[15,15,1],moonsighting:[18,18,5,0,3],france:[12,12],portugal:[18,[77],0,0,3],russia:[16,15],tehran:[17.7,14]};function t(o){let l=o/1440-10957.5,c=(357.529+.98560028*l)*i,h=280.459+.98564736*l,f=(h+1.915*Math.sin(c)+.02*Math.sin(2*c))*i,u=(23.439-36e-8*l)*i,m=Math.atan2(Math.cos(u)*Math.sin(f),Math.cos(f))/i,v=((h-m)%360+540)%360-180,_=-((o%1440+1440)%1440)/4+180-v;return[Math.asin(Math.sin(u)*Math.sin(f))/i,((_+180)%360+360)%360-180]}function n(o,l,[c,h,f,u]){let m=Math.abs(o)/55,v=[75+c*m,75+h*m,75+f*m,75+u*m],[_,d,p,y]=v;return l<91?_+(d-_)/91*l:l<137?d+(p-d)/46*(l-91):l<183?p+(y-p)/46*(l-137):l<229?y+(p-y)/46*(l-183):l<275?p+(d-p)/46*(l-229):d+(_-d)/91*(l-275)}function s([,o,l,,c],h){let f=Math.max(-64,Math.min(64,o)),u=Ns.methods[c],[m,v,_=0,d=0,p=0]=e[u],y=h*1440+720-l*4;for(let R=0;R<2;R++)y+=(((l-t(y)[1])*-4+720)%1440+1440)%1440-720;let T=(R,z)=>{let L=y+z*360;for(let B=0;B<4;B++){let[V,H]=t(L),F=(Math.sin(R*i)-Math.sin(f*i)*Math.sin(V*i))/(Math.cos(f*i)*Math.cos(V*i));if(Math.abs(F)>1)return NaN;let G=((l-H)%360+540)%360-180;L+=(z*Math.acos(F)/i-G)*4}return L},b=T(-.833,-1),C=T(-.833,1),A=Math.abs(f-t(y+180)[0]),g=T(Math.atan(1/(1+Math.tan(A*i)))/i,1),S=b+1440-C,N=T(-m,-1),E=Array.isArray(v)?C+v[0]:T(-v,1);if(u==="moonsighting"){let R=new Date(h*864e5),z=Math.floor((R-Date.UTC(R.getUTCFullYear(),0,0))/864e5),L=new Date(Date.UTC(R.getUTCFullYear(),1,29)).getUTCMonth()===1?366:365,B=f>=0?(z+10)%L:(z-(L===366?173:172)+L)%L;f>=55&&([N,E]=[b-S/7,C+S/7]);let V=b-n(f,B,[28.65,19.44,32.74,48.1]),H=C+n(f,B,[25.6,2.05,-9.21,6.14]);N>V||(N=V),E<H||(E=H)}else{let R=z=>(Math.abs(o)>48?z/60:.5)*S;N>b-R(m)||(N=b-R(m)),!Array.isArray(v)&&!(E<C+R(v))&&(E=C+R(v))}if(u==="tehran"){let R=T(-4.5,1);if(R>C&&E>R)return[N,y+_,g+d,R,E]}return[N,y+_,g+d,C+p,E]}function r(o,l){let c=Math.floor((l+o[2]*4)/1440),h=[];for(let u of[c-1,c,c+1])s(o,u).forEach((m,v)=>h.push({at:m,prayer:v}));let f=h.findIndex(u=>u.at>l);return{last:h[f-1],next:h[f],today:s(o,c)}}function a([,o,l]){let[c,h,f]=[o*i,21.4225241*i,(39.8261818-l)*i];return(Math.atan2(Math.sin(f),Math.cos(c)*Math.tan(h)-Math.sin(c)*Math.cos(f))/i+360)%360}return{sun:t,dayAt:s,around:r,qibla:a}})();function Td(i){let e=i==="village",t=e?.11:.16,n={},s,r,a,o,l,c,h,f=null;function u(){if(r)return r.resume();r=new(window.AudioContext||window.webkitAudioContext);let _=r.sampleRate*6,d=r.createBuffer(2,_,r.sampleRate);for(let p=0;p<2;p++){let y=d.getChannelData(p),T=0;for(let b=0;b<_;b++)T=(T+.05*(Math.random()*2-1))/1.02,y[b]=T*3;for(let b=0;b<4e3;b++){let C=b/4e3;y[b]=y[b]*C+y[_-4e3+b]*(1-C)}}s=d,a=r.createGain(),a.gain.value=0,a.connect(r.destination);for(let[p,y,T,b,C,A]of e?[["lowpass",300,.5,.7,170,.06],["bandpass",760,.7,.34,420,.11],["highpass",3800,.4,.16,1200,.17]]:[["bandpass",420,.6,.8,160,.09],["bandpass",1500,1.4,.32,700,.23],["lowpass",190,.4,.55,60,.05]]){let g=r.createBufferSource(),S=r.createBiquadFilter(),N=r.createGain(),E=r.createOscillator(),R=r.createGain();g.buffer=d,g.loop=!0,g.loopEnd=(_-4e3)/r.sampleRate,S.type=p,S.frequency.value=y,S.Q.value=T,N.gain.value=b,E.frequency.value=A,R.gain.value=C,E.connect(R).connect(S.frequency),g.connect(S).connect(N).connect(a),g.start(0,Math.random()*3),E.start()}return r.resume()}let m=(_,d=1.2)=>a?.gain.setTargetAtTime(_,r.currentTime,d/3),v=!1;return{get flows(){return v},water(_){u(),v=_,m(_?t:0)},drop(_){if(!v||!r||e)return;let d=r.createOscillator(),p=r.createGain(),y=r.currentTime,T=520+Math.random()*500;d.frequency.setValueAtTime(T,y),d.frequency.exponentialRampToValueAtTime(T*2.1,y+.07),p.gain.setValueAtTime(_?.05:.02,y),p.gain.exponentialRampToValueAtTime(1e-4,y+.16),d.connect(p).connect(r.destination),d.start(y),d.stop(y+.2)},step(_,d){if(!v||!r||!s)return;let p=r.currentTime+.01;for(let[y,T,b,C,A]of[[0,150+30*_,.9,1.5,.09],[.035,900+260*Math.random(),.7,.42*(1-d*.6),.1],[.05,3300+900*Math.random(),.6,.22+.55*d,.13+.14*d]]){let g=r.createBufferSource(),S=r.createBiquadFilter(),N=r.createGain(),E=r.createStereoPanner?.();g.buffer=s,S.type="bandpass",S.frequency.value=T,S.Q.value=b,N.gain.setValueAtTime(1e-4,p+y),N.gain.linearRampToValueAtTime(C*.5,p+y+.014),N.gain.exponentialRampToValueAtTime(1e-4,p+y+A),g.connect(S).connect(N),E?(E.pan.value=_?.18:-.18,N.connect(E).connect(r.destination)):N.connect(r.destination),g.start(p+y,Math.random()*5),g.stop(p+y+A+.05)}},get playing(){return!!l&&!l.paused},adhan(_){if(!l){u(),l=new Audio("/adhan.mp3");try{o=r.createAnalyser(),o.fftSize=512,c=new Uint8Array(o.fftSize),r.createMediaElementSource(l).connect(o),o.connect(r.destination)}catch{o=null}l.addEventListener("play",()=>{v&&m(.04),_(!0)});for(let d of["pause","ended","error"])l.addEventListener(d,()=>{v&&m(t),_(!1)})}r.resume(),l.paused?(l.currentTime=0,l.play().catch(()=>_(!1))):l.pause()},hush(){l?.pause()},async voice(_,d=0){let p=n[_]??=new Audio(`/friends/${_}.mp3`);if(!p.ear&&r){p.ear=r.createAnalyser(),p.ear.fftSize=512;let y=r.createStereoPanner?.();r.createMediaElementSource(p).connect(p.ear),y?(y.pan.value=d,p.ear.connect(y).connect(r.destination)):p.ear.connect(r.destination)}if(!r)return!1;await r.resume(),p.currentTime=0;try{await p.play()}catch{return!1}return f=p,v&&m(t*.35),await new Promise(y=>{p.onended=p.onpause=p.onerror=y}),f===p&&(f=null),v&&m(t),!0},quiet(){f?.pause()},wake:()=>{try{u()}catch{}},saying(){if(!f?.ear)return null;let _=h??=new Uint8Array(512);f.ear.getByteTimeDomainData(_);let d=0;for(let p of _)d+=(p-128)**2;return{at:f.duration?f.currentTime/f.duration:0,loud:Math.min(1,Math.sqrt(d/_.length)/22)}},level(){if(!o||l.paused)return 0;o.getByteTimeDomainData(c);let _=0;for(let d of c)_+=(d-128)**2;return Math.min(1,Math.sqrt(_/c.length)/42)}}}var Ed={fajr:.22,dhuhr:1.15,asr:1.895,maghrib:1.083,isha:.179,shuruq:1.31};var Er=(i,e,t=1)=>new U(-Math.cos((e+180)*Et)*Math.cos(i*Et),Math.sin(i*Et),Math.sin((e+180)*Et)*Math.cos(i*Et)).multiplyScalar(t);function lx(i=Date.now()){let e=i/864e5-10957.5,t=(357.529+.98560028*e)*Et,n=280.459+.98564736*e+1.915*Math.sin(t)+.02*Math.sin(2*t),s=23.439*Et,r=Math.atan2(Math.cos(s)*Math.sin(n*Et),Math.cos(n*Et))/Et,a=280.46061837+360.98564736629*e;return[Math.asin(Math.sin(s)*Math.sin(n*Et))/Et,((r-a+540)%360+360)%360-180]}function Cd(i,e,{cities:t,small:n,calm:s,picked:r}){let a;try{a=new Rs({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{return null}a.toneMapping=jt,a.outputColorSpace=Yn;let o=new ci,l=new Gt(32,1,.01,60),c=q=>({value:q}),h=new Wi,f=c(new U),u=c(0),m=c(new U),v=(q,se)=>{let ge=h.load(q,()=>{_+=1,d=90});return se&&(ge.colorSpace=Vt),ge.anisotropy=Math.min(8,a.capabilities.getMaxAnisotropy()),ge},_=0,d=90,p="vec3 seen(vec3 c) { vec3 o = max(c - .75, 0.); c = min(c, .75) + o / (1. + o * 2.2); return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }",y=new Tt(new On(1,n?96:160,n?64:110),new Pt({uniforms:{day:c(v(`/earth/day${n?"-m":""}.webp`,!0)),night:c(v("/earth/night.webp",!0)),relief:c(v("/earth/relief.webp")),sun:f,eye:m,time:u},vertexShader:"varying vec3 vP; varying vec2 vUv; void main() { vP = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; uniform sampler2D day, night, relief; uniform vec3 sun, eye; uniform float time; varying vec3 vP; varying vec2 vUv; ${p}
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
      }`}));o.add(y),o.add(new Tt(new On(1.085,96,64),new Pt({side:Ht,transparent:!0,depthWrite:!1,blending:pn,uniforms:{sun:f,eye:m},vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; uniform vec3 sun, eye; varying vec3 vP; void main() { vec3 V = normalize(vP - eye); float b = length(cross(eye, V)); float h = max(b - 1., 0.) / .085; vec3 at = normalize(eye + V * -dot(eye, V)); float s = dot(at, sun);
      float a = pow(max(1. - h, 0.), 3.1) * smoothstep(-.45, .3, s); vec3 c = mix(vec3(.16, .40, 1.), vec3(1., .42, .20), .65 * exp(-pow((s + .02) * 5.5, 2.))); gl_FragColor = vec4(c * a * .80, 1.); }`})));{let q=n?1400:3200,se=new Float32Array(q*3),ge=new Float32Array(q);for(let ae=0;ae<q;ae++){let oe=Math.random()*2-1,ve=Math.random()*6.2832,we=Math.sqrt(1-oe*oe);se.set([Math.cos(ve)*we*30,oe*30,Math.sin(ve)*we*30],ae*3),ge[ae]=Math.random()**7}let Y=new _t;Y.setAttribute("position",new ht(se,3)),Y.setAttribute("k",new ht(ge,1)),o.add(new Fn(Y,new Pt({transparent:!0,depthWrite:!1,blending:pn,uniforms:{dpr:c(Math.min(devicePixelRatio,2))},vertexShader:"attribute float k; uniform float dpr; varying float vA; void main() { vA = .22 + .78 * k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_PointSize = dpr * (1.1 + 1.9 * k); }",fragmentShader:"precision highp float; varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.86, .92, 1.) * vA * smoothstep(1., .2, d), 1.); }"})))}let T=t.map(q=>Er(q[1],q[2],1.0015)),b=c(1),C=c(-1);{let q=new _t,se=new Float32Array(T.length*3),ge=new Float32Array(T.length);T.forEach((ae,oe)=>{se.set([ae.x,ae.y,ae.z],oe*3),ge[oe]=oe}),q.setAttribute("position",new ht(se,3)),q.setAttribute("id",new ht(ge,1));let Y=new Fn(q,new Pt({transparent:!0,depthWrite:!1,uniforms:{size:b,marked:C,time:u,dpr:c(1),eye:m},vertexShader:"attribute float id; uniform float size, marked, dpr; uniform vec3 eye; varying float vOn, vA; void main() { vOn = 1. - min(abs(id - marked), 1.); vA = smoothstep(.02, .18, dot(normalize(position), normalize(eye - position))); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); p.z -= .0006 * p.w; gl_Position = p; gl_PointSize = dpr * (vOn > .5 ? 54. : size); }",fragmentShader:"precision highp float; uniform float time; varying float vOn, vA; void main() { float d = length(gl_PointCoord - .5) * 2.; if (vOn > .5) { float w = fract(time * .55), ring = exp(-pow((d - .22 - w * .70) * 16., 2.)) * (1. - w), core = smoothstep(.20, .15, d); gl_FragColor = vec4(mix(vec3(1., .80, .46), vec3(1., .97, .90), core), max(core, ring * .9)); } else { float core = smoothstep(.62, .40, d); gl_FragColor = vec4(mix(vec3(.10, .07, .05), vec3(1., .85, .58), core), smoothstep(1., .72, d) * vA * .95); } }"}));Y.renderOrder=3,Y.name="cities",o.add(Y)}let A=Er(21.4225,39.8262),g=new Pt({transparent:!0,depthWrite:!1,uniforms:{time:u,drawn:c(0)},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; uniform float time, drawn; varying vec2 vUv; void main() { if (vUv.x > drawn) discard; float run = pow(fract(vUv.x * 2.2 - time * .32), 5.); gl_FragColor = vec4(mix(vec3(.97, .74, .36), vec3(1.), run), .55 + .45 * run); }"}),S=null;function N(q){S&&(o.remove(S),S.geometry.dispose(),S=null),g.uniforms.drawn.value=s?1:0;let se=Er(t[q][1],t[q][2]),ge=se.angleTo(A);if(ge<.004)return;let Y=Array.from({length:65},(ae,oe)=>{let ve=oe/64;return se.clone().multiplyScalar(Math.sin((1-ve)*ge)).addScaledVector(A,Math.sin(ve*ge)).normalize().multiplyScalar(1.002+Math.sin(Math.PI*ve)*ge*.055)});S=new Tt(new Hi(new pi(Y),120,.0011+.0012*Math.min(1,ge),6),g),S.renderOrder=2,o.add(S)}let E={lat:20,lon:40,far:7.5},R={lat:20,lon:40,far:3.9},z={lat:0,lon:0},L=new de,B=new Xi,V=new Sn(new U,1),H=new U,F=1,G=1,k=!1,X=0,ne=-1,ue=0,fe=3.9,J=Array.from({length:n?9:18},()=>{let q=document.createElement("span");return e.append(q),q});function ye(){if(F=i.clientWidth,G=i.clientHeight,!F||!G)return;let q=Math.min(devicePixelRatio||1,2);a.setPixelRatio(q),a.setSize(F,G,!1),o.getObjectByName("cities").material.uniforms.dpr.value=q,l.aspect=F/G;let se=F<G;L.set(se?0:F*.15,se?G*.12:0),l.setViewOffset(F,G,L.x,L.y,F,G),l.updateProjectionMatrix(),fe=se?.78/Math.sin(Math.atan(Math.tan(16*Et)*l.aspect)):2.95,d=90}let me=q=>{let se=q.clone().project(l);return[(se.x*.5+.5)*F,(.5-se.y*.5)*G]};function Ne(){let q=l.position,se=q.clone().normalize(),ge=Math.acos(Qt(1/q.length())),Y=[];T.forEach((oe,ve)=>{let we=oe.angleTo(se);we<ge*.8&&Y.push([ve===ne?-1:we,ve])}),Y.sort((oe,ve)=>oe[0]-ve[0]);let ae=[];for(let[,oe]of Y){if(ae.length===J.length)break;let[ve,we]=me(T[oe]),Fe=t[oe][0].length*8.5+26;oe!==ne&&ae.some(I=>Math.abs(I.x-ve)<(I.w+Fe)/2&&Math.abs(I.y-we)<(I.i===ne?46:30))||ae.push({x:ve,y:we,w:Fe,i:oe})}J.forEach((oe,ve)=>{let we=ae[ve];oe.hidden=!we,we&&(oe.textContent!==t[we.i][0]&&(oe.textContent=t[we.i][0]),oe.className=we.i===ne?"on":"",oe.style.transform=`translate(${we.x.toFixed(1)}px,${we.y.toFixed(1)}px) translate(-50%,${we.i===ne?"-175%":"-135%"})`)})}function Me(q){if(!k)return;requestAnimationFrame(Me);let se=X?Math.min(.05,(q-X)/1e3):.016;if(X=q,d-=1,s&&d<0)return;if(u.value=q/1e3,!Re.size){R.lon+=z.lon*se,R.lat=Qt(R.lat+z.lat*se,-72,78);let ae=Math.exp(-se*3);z.lon*=ae,z.lat*=ae}let ge=s?1:1-Math.exp(-se*4.2),Y=R.lon-E.lon;E.lon+=Y*ge,E.lat=lt(E.lat,R.lat,ge),E.far=lt(E.far,R.far,s?1:1-Math.exp(-se*2.8)),l.position.copy(Er(E.lat,E.lon,E.far)),l.up.set(0,1,0),l.lookAt(0,0,0),l.updateMatrixWorld(),m.value.copy(l.position),b.value=lt(15,8,Rt(1.4,4,E.far)),g.uniforms.drawn.value=Math.min(1,g.uniforms.drawn.value+se/1.6),a.render(o,l),((ue=(ue+1)%2)===0||s)&&Ne()}let Re=new Map,Je=0,Le=0,Ve=()=>(E.far-1)/G*2*Math.tan(16*Et)/Et;i.addEventListener("pointerdown",q=>{i.setPointerCapture?.(q.pointerId),Re.set(q.pointerId,[q.clientX,q.clientY]),Re.size===1&&(Je=0),Le=0,z.lat=z.lon=0,d=90}),i.addEventListener("pointermove",q=>{let se=Re.get(q.pointerId);if(!se)return;let ge=q.clientX-se[0],Y=q.clientY-se[1];if(Re.set(q.pointerId,[q.clientX,q.clientY]),Je+=Math.abs(ge)+Math.abs(Y),d=90,Re.size===1){let ae=Ve(),oe=Math.max(.3,Math.cos(R.lat*Et));R.lon-=ge*ae/oe,R.lat=Qt(R.lat+Y*ae,-72,78),E.lon=lt(E.lon,R.lon,.7),E.lat=lt(E.lat,R.lat,.7),z.lon=-(ge*ae)/oe*22,z.lat=Y*ae*22}else{let[ae,oe]=[...Re.values()],ve=Math.hypot(ae[0]-oe[0],ae[1]-oe[1]);Le&&ie(Le/ve),Le=ve}});let Ke=q=>{if(!Re.delete(q.pointerId)||(Le=0,d=90,q.type!=="pointerup"||Je>9||Re.size))return;let se=-1,ge=1e9,Y=Math.acos(Qt(1/E.far)),ae=l.position.clone().normalize();if(T.forEach((oe,ve)=>{if(oe.angleTo(ae)>Y)return;let[we,Fe]=me(oe),I=Math.hypot(we-q.clientX,Fe-q.clientY);I<ge&&(ge=I,se=ve)}),ge>40){if(B.setFromCamera(new de(q.clientX/F*2-1,1-q.clientY/G*2),l),!B.ray.intersectSphere(V,H))return;let oe=1e9;T.forEach((ve,we)=>{let Fe=ve.angleTo(H);Fe<oe&&(oe=Fe,se=we)})}se>=0&&r(se)};i.addEventListener("pointerup",Ke),i.addEventListener("pointercancel",Ke);function ie(q){R.far=Qt(1+(R.far-1)*q,1.32,fe*1.7),d=90}return i.addEventListener("wheel",q=>{q.preventDefault(),ie(Math.exp(Qt(q.deltaY,-120,120)*.0016))},{passive:!1}),addEventListener("resize",()=>{k&&ye()}),{zoom:ie,select(q,se){ne=q,C.value=q,N(q),d=90,z.lat=z.lon=0,R.lat=Qt(t[q][1],-60,66),R.lon=E.lon+((t[q][2]-E.lon)%360+540)%360-180,se&&(R.far=Math.min(R.far,F<G?3:2.3))},open(q){k=!0,X=0;let se=Er(...lx());f.value.copy(se).normalize(),ye(),R.far=fe,E.far=s?fe:fe*1.9,E.lon=t[q][2]-(s?0:75),E.lat=12,this.select(q),requestAnimationFrame(Me)},close(){k=!1}}}var Ce=i=>document.getElementById(i),Fs=document.documentElement,ni=matchMedia("(prefers-reduced-motion: reduce)").matches,Ud=Math.min(screen.width,innerWidth)<860,Wc=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Rd=(i,e,t)=>{let n=Wc((t-i)/(e-i));return n*n*(3-2*n)},kc=i=>new Promise(e=>setTimeout(e,i)),Ci=Td("river"),Fd=0,nn=()=>{Fd=performance.now()+1500},ft=xd(Ce("river"),{make:wd,hours:bd,Name:Ad,small:Ud,calm:ni,logo:AQIM.logo,names:AQIM.names,scales:Ed,pages:[1,2,293,294,603,604].map(i=>`/img/page-${i}.webp`),screens:["times","quran","ayah","tasbih","qibla"].map(i=>`/img/${i}.webp`),onload:i=>{Ce("fill").style.setProperty("--k",i),nn()}}),Pd=()=>{Fs.classList.add("plain"),Fs.classList.remove("waiting")};ft?ft.onlost=Pd:Pd();var Od=[...document.querySelectorAll(".stop")],Bd=[...document.querySelectorAll("#hours a")],Ti=[],Xc=0;function Qo(){let i=innerHeight,e=scrollY;Ti=Od.map(s=>{let r=s.getBoundingClientRect();return[r.top+e,r.bottom+e-i]}),Xc=Ce("more").getBoundingClientRect().top+e;let t=Ce("ring").getBoundingClientRect(),n=Ce("isha").firstElementChild.getBoundingClientRect();ft?.nameAt(t.left+t.width/2,t.top-n.top+t.height/2,t.width/2)}function qc(i){let e=0;for(;e<Ti.length-1&&i>=Ti[e+1][0];)e++;let[t,n]=Ti[e];if(i<=n||e===Ti.length-1)return e+(Wc((i-t)/Math.max(1,n-t))-(e?.5:0))*(e?.07:.041);let s=(i-n)/(Ti[e+1][0]-n),r=e+(e?.035:.041),a=e+1-.035;return r+(a-r)*(s*s*(3-2*s)*.55+s*.45)}var Pr=!1,tn=0,Cr=0,Dc=0,Jo=0,Id=0,Ld=-1,Uc=0;function zd(i){if(requestAnimationFrame(zd),document.hidden){Cr=0;return}let e=Cr?Math.min(.05,(i-Cr)/1e3):1/60,t=i-Cr;Cr=i,Dc||=i;let n=qc(scrollY);if(tn=ni?Math.round(n):tn+(n-tn)*(1-Math.exp(-e*5.5)),!(scrollY>Xc+innerHeight*.1||!ft||Pr)&&(!ni||i<Fd)){if(Ci.playing){Uc-=e;let r=Ci.level();Uc<0&&r>.08&&(Uc=.42-r*.2,ft.call(r))}ft.frame(tn,ni?12:(i-Dc)/1e3+4,e),i-Dc>2500&&t<200&&(Jo=Jo*.94+t*.06,++Id>70&&Jo>27&&(Id=0,Jo=16,ft.lighten()))}Vc(n)}function Vc(i){let e=Math.round(ni?i:tn);if(Od.forEach((t,n)=>{let s=Math.abs((ni?i:tn)-n),r=1-Rd(.06,.34,s),a=t.firstElementChild;t.seen!==r&&(t.seen=r,a.style.opacity=r,a.style.visibility=r?"visible":"hidden")}),Math.abs(tn-4)<.5&&ft){let t=1-Rd(.05,.25,Math.abs(tn-4));[...Ce("lamps").children].forEach((n,s)=>{let r=ft.lampAt(s);n.style.transform=`translate(${r.x}px,${r.y}px) translate(-50%,-100%)`,n.style.opacity=t})}Ce("lamps").style.visibility=Math.abs(tn-4)<.3?"visible":"hidden",e!==Ld&&(Ld=e,Bd.forEach((t,n)=>{n===e?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current")}),Fs.dataset.at=e),Fs.classList.toggle("past",scrollY>Xc-innerHeight*.4)}addEventListener("scroll",nn,{passive:!0});addEventListener("resize",()=>{Qo(),ft?.resize(),nn()});new ResizeObserver(Qo).observe(document.body);Qo();tn=qc(scrollY);{let i=null;addEventListener("pointermove",e=>{ft&&(e.pointerType==="mouse"&&ft.aim(e.clientX,e.clientY),(!i||Math.hypot(e.clientX-i[0],e.clientY-i[1])>14)&&(i=[e.clientX,e.clientY],ni||ft.touch(...i,!1)))},{passive:!0}),addEventListener("pointerdown",e=>{!ft||e.target.closest("button,a,select,summary,dialog,#more")||(ft.touch(e.clientX,e.clientY,!0)&&Ci.drop(!0),nn())},{passive:!0})}Bd.forEach((i,e)=>i.addEventListener("click",t=>{t.preventDefault(),scrollTo({top:e?(Ti[e][0]+Ti[e][1])/2:0,behavior:ni?"auto":"smooth"})}));ft?.step((i,e)=>Ci.step(i,e));Ce("water").addEventListener("click",()=>{Ci.water(!Ci.flows),Ce("water").setAttribute("aria-pressed",String(Ci.flows))});var cx=["\u0627\u0644\u0641\u062C\u0631","\u0627\u0644\u0638\u0647\u0631","\u0627\u0644\u0639\u0635\u0631","\u0627\u0644\u0645\u063A\u0631\u0628","\u0627\u0644\u0639\u0634\u0627\u0621"],en=Ns.cities,hx=Ns.zones.indexOf(Intl.DateTimeFormat().resolvedOptions().timeZone),Tn=Math.max(0,en.findIndex(i=>i[3]===hx)),Gc=null,Yc=(i,e,t=Tn)=>e===1&&new Date((i+en[t][2]*4)*6e4).getUTCDay()===5?"\u0627\u0644\u062C\u0645\u0639\u0629":cx[e],kd=(i,e=Tn)=>new Date(i*6e4).toLocaleTimeString("ar-EG-u-nu-latn",{timeZone:Ns.zones[en[e][3]],hour:"numeric",minute:"2-digit"});function Vd(i,e){let{next:t,today:n}=Ds.around(en[i],Date.now()/6e4);e.replaceChildren(...n.map((s,r)=>{let a=document.createElement("li");return a.textContent=Yc(s,r,i),a.append(Object.assign(document.createElement("b"),{textContent:kd(s,i)})),Math.abs(s-t.at)<1&&(a.className="on"),a}))}function Gd(){let{next:i}=Ds.around(en[Tn],Date.now()/6e4);Gc=i,Ce("which").textContent=Yc(i.at,i.prayer),Vd(Tn,Ce("five")),Wd()}var Hd=!1;function Wd(){if(!Hd||!ft)return;let{today:i}=Ds.around(en[Tn],Date.now()/6e4);ft.write(i.map((e,t)=>[Yc(e,t),kd(e)])),nn()}function Xd(i){Tn=i,Ce("chosen").textContent=en[i][0];let e=Ds.qibla(en[i]);Ce("needle").style.transform=`rotate(${e}deg)`,Ce("bearing").textContent=i===0?"\u0623\u0646\u062A \u0641\u064A \u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629\u060C \u0648\u0627\u0644\u0643\u0639\u0628\u0629 \u0623\u0645\u0627\u0645\u0643":`\u0627\u0644\u0642\u0628\u0644\u0629 \u0639\u0644\u0649 ${Math.round(e)} \u062F\u0631\u062C\u0629 \u0645\u0646 \u0627\u0644\u0634\u0645\u0627\u0644`,Gd(),qd()}function qd(){let i=Math.ceil(Gc.at*60-Date.now()/1e3);i<=0&&(Gd(),i=Math.ceil(Gc.at*60-Date.now()/1e3));let e=t=>String(t).padStart(2,"0");Ce("clock").textContent=`${Math.floor(i/3600)}:${e(Math.floor(i/60)%60)}:${e(i%60)}`}Xd(Tn);{let i=Ce("planet"),e=Ce("found"),t=Ce("find"),n=c=>c.replace(/[\u064b-\u0652]/g,"").replace(/[أإآ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A"),s=([,c,h])=>{let f=Math.PI/180,u=Math.sin(c*f)*Math.sin(21.4225*f)+Math.cos(c*f)*Math.cos(21.4225*f)*Math.cos((h-39.8262)*f);return Math.round(6371*Math.acos(Math.min(1,u)))},r=null,a=Tn,o=(c,h)=>{a=c,Ce("there").textContent=en[c][0],Ce("toward").textContent=c===0?"\u0647\u0646\u0627 \u0627\u0644\u0643\u0639\u0628\u0629\u060C \u0642\u0628\u0644\u0629 \u0627\u0644\u0645\u0633\u0644\u0645\u064A\u0646":`\u0627\u0644\u0642\u0628\u0644\u0629 \u0639\u0644\u0649 ${Math.round(Ds.qibla(en[c]))} \u062F\u0631\u062C\u0629 \u0645\u0646 \u0627\u0644\u0634\u0645\u0627\u0644\u060C \u0648\u0627\u0644\u0643\u0639\u0628\u0629 \u0639\u0644\u0649 \u0628\u064F\u0639\u062F ${s(en[c])} \u0643\u0645`,Vd(c,Ce("theirs")),Ce("settle").textContent=c===Tn?"\u0647\u0630\u0647 \u0645\u062F\u064A\u0646\u062A\u064A":"\u0627\u062E\u062A\u0631 \u0647\u0630\u0647 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",r?.select(c,h)};Ce("city").addEventListener("click",()=>{i.showModal(),Pr=!0,r??=Cd(Ce("globe"),Ce("labels"),{cities:en,small:Ud,calm:ni,picked:c=>o(c)}),t.value="",e.hidden=!0,r?.open(Tn),o(Tn),matchMedia("(hover:none)").matches||t.focus()});let l=()=>{let c=n(t.value.trim()),h=u=>u===c||u===`\u0627\u0644${c}`?0:u.startsWith(`\u0627\u0644${c}`)||u.startsWith(c)?1:2,f=c?en.map((u,m)=>[n(u[0]),m]).filter(([u])=>u.includes(c)).sort((u,m)=>h(u[0])-h(m[0])||u[1]-m[1]).slice(0,8):[];e.hidden=!c,e.replaceChildren(...f.length?f.map(([,u])=>{let m=document.createElement("li"),v=Object.assign(document.createElement("button"),{type:"button",textContent:en[u][0]});return v.addEventListener("click",()=>{t.value="",e.hidden=!0,o(u,!0),t.blur()}),m.append(v),m}):[Object.assign(document.createElement("li"),{textContent:"\u0644\u064A\u0633\u062A \u0641\u064A \u0627\u0644\u0642\u0627\u0626\u0645\u0629. \u0627\u0644\u0645\u0633 \u0623\u0642\u0631\u0628 \u0645\u062F\u064A\u0646\u0629 \u0625\u0644\u064A\u0643."})])};t.addEventListener("input",l),t.addEventListener("keydown",c=>{c.key==="Enter"&&(c.preventDefault(),e.querySelector("button")?.click())}),Ce("settle").addEventListener("click",()=>{Xd(a),i.close()}),Ce("land").addEventListener("click",()=>i.close()),Ce("closer").addEventListener("click",()=>r?.zoom(.62)),Ce("farther").addEventListener("click",()=>r?.zoom(1.6)),i.addEventListener("close",()=>{Pr=!1,r?.close(),nn()})}for(let i of document.querySelectorAll("[data-how]"))i.addEventListener("click",()=>{let e=Ce(`how-${i.dataset.how}`);e.showModal(),e.scrollTop=0});for(let i of document.querySelectorAll("[data-close]"))i.addEventListener("click",()=>i.closest("dialog").close());for(let i of document.querySelectorAll(".how-it"))i.addEventListener("click",e=>{e.target===i&&i.close()});setInterval(qd,1e3);Ce("hear").addEventListener("click",()=>Ci.adhan(i=>{Ce("hear").textContent=i?"\u0623\u0648\u0642\u0641 \u0627\u0644\u0623\u0630\u0627\u0646":"\u0627\u0633\u0645\u0639 \u0627\u0644\u0623\u0630\u0627\u0646"}));var ux=["\u0627\u0644\u0641\u0627\u062A\u062D\u0629 \u0648\u0623\u0648\u0644 \u0627\u0644\u0628\u0642\u0631\u0629","\u0622\u062E\u0631 \u0627\u0644\u0625\u0633\u0631\u0627\u0621 \u0648\u0623\u0648\u0644 \u0627\u0644\u0643\u0647\u0641","\u0645\u0646 \u0627\u0644\u0643\u0627\u0641\u0631\u0648\u0646 \u0625\u0644\u0649 \u0627\u0644\u0646\u0627\u0633"],Fc=[1,2,293,294,603,604],$i=0,Ai=0;function Yd(i){i<0||i>2||ft&&!ft.turn(i)||($i=i,Ce("where").textContent=ux[$i],Ce("before").disabled=$i===0,Ce("after").disabled=$i===2,nn())}Ce("before").addEventListener("click",()=>Yd($i-1));Ce("after").addEventListener("click",()=>Yd($i+1));Ce("before").disabled=!0;var Rr=Ce("reader");function Zc(i){Ai=Wc(i,0,5),Ce("sheet").src=`/img/page-${Fc[Ai]}.webp`,Ce("sheet").alt=`\u0627\u0644\u0635\u0641\u062D\u0629 ${Fc[Ai]} \u0645\u0646 \u0645\u0635\u062D\u0641 \u0627\u0644\u062A\u0637\u0628\u064A\u0642`,Ce("word").hidden=Fc[Ai]!==293,Ce("sense").hidden=!0,Ce("word").setAttribute("aria-expanded","false"),Ce("prev").disabled=Ai===0,Ce("next").disabled=Ai===5}Ce("enlarge").addEventListener("click",()=>{Zc($i*2),Rr.showModal()});Ce("prev").addEventListener("click",()=>Zc(Ai-1));Ce("next").addEventListener("click",()=>Zc(Ai+1));Ce("shut").addEventListener("click",()=>Rr.close());Rr.addEventListener("click",i=>{i.target===Rr&&Rr.close()});Ce("word").addEventListener("click",()=>{Ce("sense").hidden=!Ce("sense").hidden,Ce("word").setAttribute("aria-expanded",String(!Ce("sense").hidden))});var Ko=AQIM.adhkar.map(()=>0),Ei=2,dx=i=>i===1?"\u0645\u0631\u0629":i===2?"\u0645\u0631\u062A\u0627\u0646":i<=10?"\u0645\u0631\u0627\u062A":"\u0645\u0631\u0629";function Zd(){let i=AQIM.adhkar[Ei][4],e=i-Ko[Ei];Ce("rest").textContent=e||"\u2713",Ce("tell").textContent=e?e===i?`${dx(e)}\u060C \u0627\u0644\u0645\u0633 \u0644\u062A\u0639\u062F\u0651`:"\u0628\u0642\u064A":"\u062A\u0642\u0628\u0651\u0644 \u0627\u0644\u0644\u0647",Ce("bead").setAttribute("aria-label",e?`\u0633\u0628\u0651\u062D\u060C \u0628\u0642\u064A ${e}`:"\u062A\u0645\u0651\u060C \u0627\u0628\u062F\u0623 \u0645\u0646 \u062C\u062F\u064A\u062F")}function $d(i){Ei=i;let[,,,e,,t]=AQIM.adhkar[i];Ce("text").textContent=e,Ce("text").classList.toggle("long",e.length>90),Ce("note").textContent=t,Ce("door").value=i,Zd()}Ce("door").append(...AQIM.adhkar.map(([,i],e)=>new Option(i,e)));Ce("door").addEventListener("change",()=>$d(+Ce("door").value));Ce("bead").addEventListener("click",()=>{Ko[Ei]=(Ko[Ei]+1)%(AQIM.adhkar[Ei][4]+1),navigator.vibrate?.(Ko[Ei]===AQIM.adhkar[Ei][4]?60:12),ft?.count(),Zd(),nn()});$d(2);var Nd=[{to:"\u062E\u0627\u0644\u062F",text:"\u0643\u0645 \u0628\u0642\u064A \u0644\u0643 \u0645\u0646 \u0648\u0631\u062F\u0643\u061F",by:"\u062E\u0627\u0644\u062F",back:"\u0635\u0641\u062D\u062A\u0627\u0646\u060C \u0633\u0623\u062A\u0645\u0651\u0647\u0645\u0627 \u0627\u0644\u0622\u0646 \u0625\u0646 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647",then:"\u0623\u062A\u0645\u0645\u062A\u0647 \u0648\u0627\u0644\u062D\u0645\u062F \u0644\u0644\u0647",ends:!0},{to:"\u0623\u062D\u0645\u062F",text:"\u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647 \u0641\u064A\u0643",by:"\u0623\u062D\u0645\u062F",back:"\u0648\u0641\u064A\u0643 \u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647"},{to:"\u0627\u0644\u062C\u0645\u064A\u0639",text:"\u0646\u0628\u062F\u0623 \u0633\u0648\u0631\u0629 \u0627\u0644\u0643\u0647\u0641 \u0645\u0639\u064B\u0627 \u064A\u0648\u0645 \u0627\u0644\u062C\u0645\u0639\u0629\u061F",by:"\u0623\u062D\u0645\u062F",back:"\u0646\u0639\u0645\u060C \u0628\u0639\u062F \u0627\u0644\u0641\u062C\u0631 \u0625\u0646 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647"}],Oc=Ce("talk"),Bc=(i,...e)=>{let t=document.createElement("p");for(t.className=i,t.append(...e),Oc.append(t);Oc.children.length>3;)Oc.firstElementChild.remove();return t},zc=(i,e)=>Object.assign(document.createElement(i),{textContent:e}),Hc=Nd.map(i=>{let e=zc("button",`@${i.to} ${i.text}`);return e.type="button",e.addEventListener("click",async()=>{Hc.forEach(t=>{t.disabled=!0}),i.used=!0,Bc("me",zc("em",`@${i.to}`),` ${i.text}`);for(let t of[i.back,i.then].filter(Boolean)){await kc(600);let n=Bc("in dots","...");await kc(1100),n.remove(),Bc("in",zc("b",i.by),t)}i.ends&&(ft?.light(2,1.1),Ce("khalid").classList.add("on"),setTimeout(()=>ft?.everyLamp(),700),nn()),Hc.forEach((t,n)=>{t.hidden=!!Nd[n].used,t.disabled=!1})}),e});Ce("say").append(...Hc);var ti=0,Jd=document.fonts?document.fonts.load("40px Names",AQIM.names[0][0]).catch(()=>{}):Promise.resolve(),Dd=document.createElement("canvas").getContext("2d");function Kd(i){Dd.font="100px Names";let e=Dd.measureText(i),[t,n,s,r]=[e.actualBoundingBoxLeft,e.actualBoundingBoxRight,e.actualBoundingBoxAscent,e.actualBoundingBoxDescent],a=80/Math.hypot(t+n,s+r);return`<svg viewBox="0 0 100 100" aria-hidden="true"><text font-family="Names" font-size="${(100*a).toFixed(2)}" x="${(50+(t-n)/2*a).toFixed(2)}" y="${(50+(s-r)/2*a).toFixed(2)}" direction="ltr">${i}</text></svg>`}function Us(i){ti=(i+AQIM.names.length)%AQIM.names.length;let[,e,t]=AQIM.names[ti];Ce("name").textContent=e,Ce("brief").textContent=t,Ce("brief").classList.toggle("long",t.length>170),ft?.choose(ti),ft||Jd.then(()=>{Ce("ring").innerHTML=Kd(AQIM.names[ti][0])}),nn()}Us(0);Ce("earlier").addEventListener("click",()=>Us(ti-1));Ce("later").addEventListener("click",()=>Us(ti+1));{let i=Ce("sky"),e=null;i.addEventListener("pointerdown",t=>{e=[t.clientX,t.clientY]}),i.addEventListener("pointerup",t=>{if(!e)return;let n=t.clientX-e[0],s=t.clientY-e[1];e=null,Math.abs(n)>40&&Math.abs(n)>Math.abs(s)?Us(ti+(n>0?1:-1)):Math.abs(n)+Math.abs(s)<12&&Us(ti+1)}),Ce("all").addEventListener("click",async()=>{let t=Ce("grid");if(!t.children.length){await Jd;let n=(s,r)=>Object.assign(document.createElement(s),{textContent:r});t.append(...AQIM.names.map(([s,r,a],o)=>{let l=document.createElement("li"),c=document.createElement("button"),h=document.createElement("i");return h.innerHTML=Kd(s),c.type="button",c.append(h,n("b",r),n("span",a)),c.addEventListener("click",()=>{Ce("names").close(),Us(o)}),l.append(c),l}))}Ce("names").showModal(),Pr=!0,t.children[ti].scrollIntoView({block:"center"})}),Ce("names").addEventListener("close",()=>{Pr=!1,nn()})}if(ft){requestAnimationFrame(zd);let i=document.fonts?Promise.all([document.fonts.load("40px Ruqaa","\u0627\u0644\u0638\u0647\u0631"),document.fonts.load("600 40px Alexandria","\u0635 \u0645 12:34"),document.fonts.load("40px Names",AQIM.names[0][0])]).catch(()=>{}):Promise.resolve();ft.ready.then(async()=>{await Promise.race([i,kc(4e3)]),Hd=!0,Wd(),ft.letters(),Qo(),nn(),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),Fs.classList.remove("waiting");for(let e of[1,2,3,4,5])await ft.ask(e).then(nn);await ft.rest(),nn()}),setTimeout(()=>Fs.classList.remove("waiting"),15e3)}else addEventListener("scroll",()=>requestAnimationFrame(()=>{tn=qc(scrollY),Vc(tn)}),{passive:!0}),Vc(tn);location.hash==="#debug"&&(window.aqim={world:ft,go:i=>{tn=i}});})();
