var ElitisScene=(()=>{var Ll=Object.defineProperty;var pf=Object.getOwnPropertyDescriptor;var mf=Object.getOwnPropertyNames;var gf=Object.prototype.hasOwnProperty;var _f=(i,e)=>{for(var t in e)Ll(i,t,{get:e[t],enumerable:!0})},xf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of mf(e))!gf.call(i,s)&&s!==t&&Ll(i,s,{get:()=>e[s],enumerable:!(n=pf(e,s))||n.enumerable});return i};var vf=i=>xf(Ll({},"__esModule",{value:!0}),i);var Jx={};_f(Jx,{creerPromenade:()=>lf,creerScene:()=>tf,creerSiege:()=>rf});var mu=0,vc=1,gu=2;var ts=1,_u=2,qs=3,Si=0,Gt=1,Jt=2,ns=0,Ys=1,bi=2,yc=3,Mc=4,xu=5;var is=100,vu=101,yu=102,Mu=103,Su=104,bu=200,Eu=201,Tu=202,wu=203,Sc=204,bc=205,Au=206,Ru=207,Cu=208,Iu=209,Pu=210,Lu=211,Du=212,Nu=213,Uu=214,qa=0,Ya=1,Za=2,Rs=3,Ja=4,$a=5,Ka=6,Qa=7,Ec=0,Fu=1,Ou=2,qn=0,Tc=1,wc=2,Ac=3,ri=4,Rc=5,Cc=6,Ic=7;var Pc=300,ai=301,Ei=302,Xr=303,qr=304,Pn=1e3,zn=1001,ja=1002,Tt=1003,Co=1004;var Lc=1005;var qt=1006,Bu=1007;var oi=1008;var cn=1009,Dc=1010,Nc=1011,Zs=1012,Io=1013,Dn=1014,on=1015,Nn=1016,Po=1017,Lo=1018,ss=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,Un=1023,Hn=1026,Yn=1027,Do=1028,No=1029,Ti=1030,Uo=1031;var Fo=1033,Yr=33776,Zr=33777,Jr=33778,$r=33779,Oo=35840,Bo=35841,zo=35842,Ho=35843,Go=36196,Vo=37492,ko=37496,Wo=37488,Xo=37489,Kr=37490,qo=37491,Yo=37808,Zo=37809,Jo=37810,$o=37811,Ko=37812,Qo=37813,jo=37814,el=37815,tl=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Qr=36285,dl=36286;var _r=2300,eo=2301,Wa=2302,ac=2303,oc=2400,lc=2401,cc=2402;var zu=3200;var fl=0,Hu=1,li="",xt="srgb",xr="srgb-linear",vr="linear",mt="srgb";var Xa=7680;var Gu=519,Vu=512,ku=513,Wu=514,zc=515,Xu=516,qu=517,Hc=518,Gc=519,Vc=35044;var kc="300 es",vn=2e3,Cs=2001;function yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Mf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mf.Float16Array=Float16Array);function Sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){let i=yr("canvas");return i.style.display="block",i}var Th={},Is=null;function Mr(...i){let e="THREE."+i.shift();Is?Is("log",e,...i):console.log(e,...i)}function Zu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Zu(i);let e="THREE."+i.shift();if(Is)Is("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Zu(i);let e="THREE."+i.shift();if(Is)Is("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yn(...i){let e=i.join(" ");e in Th||(Th[e]=!0,ke(...i))}function Ju(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $u={[qa]:qa,[Za]:Ka,[Ja]:Ja,[Rs]:$a,[Ya]:Ya,[Ka]:Za,[Qa]:Qa,[$a]:Rs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=1234567,fr=Math.PI/180,Gi=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Wc(i,e){return(i%e+e)%e}function bf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ef(i,e,t){return i!==e?(t-i)/(e-i):0}function pr(i,e,t){return(1-t)*i+t*e}function Tf(i,e,t,n){return pr(i,e,1-Math.exp(-t*n))}function wf(i,e=1){return e-Math.abs(Wc(i,e*2)-e)}function Af(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function If(i,e){return i+Math.random()*(e-i)}function Pf(i){return i*(.5-Math.random())}function Lf(i){i!==void 0&&(wh=i);let e=wh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Df(i){return i*fr}function Nf(i){return i*Gi}function Uf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ff(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function jr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Of(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),f=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function qc(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gn={DEG2RAD:fr,RAD2DEG:Gi,generateUUID:ci,clamp:tt,euclideanModulo:Wc,mapLinear:bf,inverseLerp:Ef,lerp:pr,damp:Tf,pingpong:wf,smoothstep:Af,smootherstep:Rf,randInt:Cf,randFloat:If,randFloatSpread:Pf,seededRandom:Lf,degToRad:Df,radToDeg:Nf,isPowerOfTwo:Uf,ceilPowerOfTwo:Ff,floorPowerOfTwo:jr,setQuaternionFromProperEuler:Of,normalize:qc,denormalize:Xc},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==p||h!==f){let m=l*u+c*p+h*f+d*x;m<0&&(u=-u,p=-p,f=-f,x=-x,m=-m);let _=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);_=Math.sin(_*v)/E,o=Math.sin(o*v)/E,l=l*_+u*o,c=c*_+p*o,h=h*_+f*o,d=d*_+x*o}else{l=l*_+u*o,c=c*_+p*o,h=h*_+f*o,d=d*_+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new I,Ah=new ln,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],x=s[0],m=s[3],_=s[6],v=s[1],E=s[4],S=s[7],w=s[2],M=s[5],g=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*m+o*E+l*M,r[6]=a*_+o*S+l*g,r[1]=c*x+h*v+d*w,r[4]=c*m+h*E+d*M,r[7]=c*_+h*S+d*g,r[2]=u*x+p*v+f*w,r[5]=u*m+p*E+f*M,r[8]=u*_+p*S+f*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=t*d+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new $e,Rh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){let i={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xr]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var lt=Bf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,to=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cs===void 0&&(cs=yr("canvas")),cs.width=e.width,cs.height=e.height;let s=cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zf=0,Vi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Hf=0,Fl=new I,Yt=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=qt,a=oi,o=Un,l=cn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=ci(),this.name="",this.source=new Vi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Pc;Yt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(p+1)/2,w=(_+1)/2,M=(h+u)/4,g=(d+x)/4,y=(f+m)/4;return E>S&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=g/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends no{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,f,x,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,f,x,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=p,_[7]=f,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,x=c*d;t[0]=u+x*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,x=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gf,e,Vf)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ui.crossVectors(n,un),ui.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ui.crossVectors(n,un)),ui.normalize(),ca.crossVectors(un,ui),s[0]=ui.x,s[4]=ca.x,s[8]=un.x,s[1]=ui.y,s[5]=ca.y,s[9]=un.y,s[2]=ui.z,s[6]=ca.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],x=n[6],m=n[10],_=n[14],v=n[3],E=n[7],S=n[11],w=n[15],M=s[0],g=s[4],y=s[8],R=s[12],A=s[1],P=s[5],N=s[9],L=s[13],G=s[2],U=s[6],k=s[10],B=s[14],O=s[3],F=s[7],W=s[11],ae=s[15];return r[0]=a*M+o*A+l*G+c*O,r[4]=a*g+o*P+l*U+c*F,r[8]=a*y+o*N+l*k+c*W,r[12]=a*R+o*L+l*B+c*ae,r[1]=h*M+d*A+u*G+p*O,r[5]=h*g+d*P+u*U+p*F,r[9]=h*y+d*N+u*k+p*W,r[13]=h*R+d*L+u*B+p*ae,r[2]=f*M+x*A+m*G+_*O,r[6]=f*g+x*P+m*U+_*F,r[10]=f*y+x*N+m*k+_*W,r[14]=f*R+x*L+m*B+_*ae,r[3]=v*M+E*A+S*G+w*O,r[7]=v*g+E*P+S*U+w*F,r[11]=v*y+E*N+S*k+w*W,r[15]=v*R+E*L+S*B+w*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],f=e[3],x=e[7],m=e[11],_=e[15],v=l*p-c*u,E=o*p-c*d,S=o*u-l*d,w=a*p-c*h,M=a*u-l*h,g=a*d-o*h;return t*(x*v-m*E+_*S)-n*(f*v-m*w+_*M)+s*(f*E-x*w+_*g)-r*(f*S-x*M+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],x=e[13],m=e[14],_=e[15],v=t*o-n*a,E=t*l-s*a,S=t*c-r*a,w=n*l-s*o,M=n*c-r*o,g=s*c-r*l,y=h*x-d*f,R=h*m-u*f,A=h*_-p*f,P=d*m-u*x,N=d*_-p*x,L=u*_-p*m,G=v*L-E*N+S*P+w*A-M*R+g*y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/G;return e[0]=(o*L-l*N+c*P)*U,e[1]=(s*N-n*L-r*P)*U,e[2]=(x*g-m*M+_*w)*U,e[3]=(u*M-d*g-p*w)*U,e[4]=(l*A-a*L-c*R)*U,e[5]=(t*L-s*A+r*R)*U,e[6]=(m*S-f*g-_*E)*U,e[7]=(h*g-u*S+p*E)*U,e[8]=(a*N-o*A+c*y)*U,e[9]=(n*A-t*N-r*y)*U,e[10]=(f*M-x*S+_*v)*U,e[11]=(d*S-h*M-p*v)*U,e[12]=(o*R-a*P-l*y)*U,e[13]=(t*P-n*R+s*y)*U,e[14]=(x*E-f*w-m*v)*U,e[15]=(h*w-d*E+u*v)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,x=a*h,m=a*d,_=o*d,v=l*c,E=l*h,S=l*d,w=n.x,M=n.y,g=n.z;return s[0]=(1-(x+_))*w,s[1]=(p+S)*w,s[2]=(f-E)*w,s[3]=0,s[4]=(p-S)*M,s[5]=(1-(u+_))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(f+E)*g,s[9]=(m-v)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,d=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===vn)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Cs)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===vn)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Cs)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new I,wn=new ct,Gf=new I(0,0,0),Vf=new I(1,1,1),ui=new I,ca=new I,un=new I,Ih=new ct,Ph=new ln,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kf=0,Lh=new I,us=new ln,$n=new ct,ha=new I,nr=new I,Wf=new I,Xf=new ln,Dh=new I(1,0,0),Nh=new I(0,1,0),Uh=new I(0,0,1),Fh={type:"added"},qf={type:"removed"},ds={type:"childadded",child:null},Ol={type:"childremoved",child:null},Bl=!0,zl=!0,Nt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new ni,n=new ln,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new $e}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(nr,ha,this.up):$n.lookAt(ha,nr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),us.setFromRotationMatrix($n),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fh),ds.child=e,this.dispatchEvent(ds),ds.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qf),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fh),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,Wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=e}};Nt.DEFAULT_UP=new I(0,1,0);var Et=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yf={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Wc(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Hl(a,r,e+1/3),this.g=Hl(a,r,e),this.b=Hl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return lt.workingToColorSpace(jt.copy(this),e),Math.round(tt(jt.r*255,0,255))*65536+Math.round(tt(jt.g*255,0,255))*256+Math.round(tt(jt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=xt){lt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(Ui),An.s===0&&(An.h=Ui.h),Ui.s===0&&(Ui.h=An.h);let n=pr(An.h,Ui.h,t),s=pr(An.s,Ui.s,t),r=pr(An.l,Ui.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Le;Le.NAMES=Ku;var Er=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mn=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new I,Kn=new I,Gl=new I,Qn=new I,fs=new I,ps=new I,Oh=new I,Vl=new I,kl=new I,Wl=new I,Xl=new gt,ql=new gt,Yl=new gt,Ls=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Kn.subVectors(n,t),Gl.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(Kn),l=Rn.dot(Gl),c=Kn.dot(Kn),h=Kn.dot(Gl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(Yl,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Kn.subVectors(e,t),Rn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Rn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),Vl.subVectors(e,n);let l=fs.dot(Vl),c=ps.dot(Vl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,s);let h=fs.dot(kl),d=ps.dot(kl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(fs,a);Wl.subVectors(e,r);let p=fs.dot(Wl),f=ps.dot(Wl);if(f>=0&&p<=f)return t.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ps,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return Oh.subVectors(r,s),o=(d-h)/(d-h+(p-f)),t.copy(s).addScaledVector(Oh,o);let _=1/(m+x+u);return a=x*_,o=u*_,t.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),da.subVectors(this.max,ir),ms.subVectors(e.a,ir),gs.subVectors(e.b,ir),_s.subVectors(e.c,ir),!Zl(Zf,ms,gs,_s,da)))return!1;di.subVectors(gs,ms),fi.subVectors(_s,gs),Fi.subVectors(ms,_s);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Fi.z,Fi.y,di.z,0,-di.x,fi.z,0,-fi.x,Fi.z,0,-Fi.x,-di.y,di.x,0,-fi.y,fi.x,0,-Fi.y,Fi.x,0];return Zl(t,ms,gs,_s,da)?(fa.crossVectors(di,fi),t=[fa.x,fa.y,fa.z],Zl(t,ms,gs,_s,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new I,new I,new I,new I,new I,new I,new I,new I],Cn=new I,ua=new Vn,ms=new I,gs=new I,_s=new I,di=new I,fi=new I,Fi=new I,ir=new I,da=new I,fa=new I,Oi=new I,Zf=[1,0,0,0,1,0,0,0,1];function Zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bt=new I,pa=new ce,Jf=0,yt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qc(e,this.array)}};var Ds=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$f=new Vn,sr=new I,Jl=new I,kn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$f.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Jl)),this.expandByPoint(sr.copy(e.center).sub(Jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kf=0,xn=new ct,$l=new Nt,xs=new I,dn=new Vn,rr=new Vn,On=new I,ma=new I,ga=new I,dt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yf(e)?Ns:Ds)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,dn.min),ga.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(ma.addVectors(dn.min,rr.min),ga.addVectors(dn.max,rr.max),dn.expandByPoint(ma),dn.expandByPoint(ga)):(dn.expandByPoint(rr.min),dn.expandByPoint(rr.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)On.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(On));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)On.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(e,c),On.add(xs)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;let h=new I,d=new I,u=new I,p=new ce,f=new ce,x=new ce,m=new I,_=new I;function v(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),d.sub(h),u.sub(h),f.sub(p),x.sub(p);let N=1/(f.x*x.y-x.x*f.y);isFinite(N)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(N),_.copy(u).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(N),o[R].add(m),o[A].add(m),o[P].add(m),l[R].add(_),l[A].add(_),l[P].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,A=E.length;R<A;++R){let P=E[R],N=P.start,L=P.count;for(let G=N,U=Math.min(e.count,N+L);G<U;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let S=new I,w=new I,M=new I,g=new I;function y(R){M.fromBufferAttribute(s,R),g.copy(M);let A=o[R];S.copy(A),S.sub(M.multiplyScalar(M.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),w.crossVectors(g,A);let N=w.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,N)}for(let R=0,A=n.count;R<A;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let _=0;_<h;_++)u[f++]=c[p++]}return new yt(u,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rn=new I,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?pl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qc(e,this.data.array)}},Kl=new I,Qf=new I,jf=new $e,In=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kl.subVectors(n,t).cross(Qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jf.getNormalMatrix(e),s=this.coplanarPoint(Kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ep=0,Ln=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Ys,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=bc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=class extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vs,ar=new I,ys=new I,Ms=new I,Ss=new ce,or=new ce,Qu=new ct,_a=new I,lr=new I,xa=new I,zh=new ce,Ql=new ce,Hh=new ce,Fs=class extends Nt{constructor(e=new ki){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tr(t,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Us(n,3,0,!1)),vs.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=vs,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),Qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;va(_a.set(-.5,-.5,0),Ms,a,ys,s,r),va(lr.set(.5,-.5,0),Ms,a,ys,s,r),va(xa.set(.5,.5,0),Ms,a,ys,s,r),zh.set(0,0),Ql.set(1,0),Hh.set(1,1);let o=e.ray.intersectTriangle(_a,lr,xa,!1,ar);if(o===null&&(va(lr.set(-.5,.5,0),Ms,a,ys,s,r),Ql.set(0,1),o=e.ray.intersectTriangle(_a,xa,lr,!1,ar),o===null))return;let l=e.ray.origin.distanceTo(ar);l<e.near||l>e.far||t.push({distance:l,point:ar.clone(),uv:Ls.getInterpolation(ar,_a,lr,xa,zh,Ql,Hh,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function va(i,e,t,n,s,r){Ss.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(or.x=r*Ss.x-s*Ss.y,or.y=s*Ss.x+r*Ss.y):or.copy(Ss),i.copy(e),i.x+=or.x,i.y+=or.y,i.applyMatrix4(Qu)}var ei=new I,jl=new I,ya=new I,Ma=new I,Os=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ya),o=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jl).addScaledVector(ya,u),p}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,f=t.x-a.x,x=t.y-a.y,m=t.z-a.z,_=n.x-a.x,v=n.y-a.y,E=n.z-a.z,S=Math.abs(l),w=Math.abs(c),M=Math.abs(h),g,y,R,A,P,N,L,G,U,k,B,O;if(S>=w&&S>=M?(R=l,N=d,U=f,O=_,l>=0?(g=c,y=h,A=u,P=p,L=x,G=m,k=v,B=E):(g=h,y=c,A=p,P=u,L=m,G=x,k=E,B=v)):w>=M?(R=c,N=u,U=x,O=v,c>=0?(g=h,y=l,A=p,P=d,L=m,G=f,k=E,B=_):(g=l,y=h,A=d,P=p,L=f,G=m,k=_,B=E)):(R=h,N=p,U=m,O=E,h>=0?(g=l,y=c,A=d,P=u,L=f,G=x,k=_,B=v):(g=c,y=l,A=u,P=d,L=x,G=f,k=v,B=_)),R===0)return null;let F=g/R,W=y/R,ae=1/R,me=A-F*N,Te=P-W*N,V=L-F*U,ie=G-W*U,oe=k-F*O,pe=B-W*O,le=oe*ie-pe*V,Q=me*pe-Te*oe,we=V*Te-ie*me;if(s){if(le<0||Q<0||we<0)return null}else if((le<0||Q<0||we<0)&&(le>0||Q>0||we>0))return null;let re=le+Q+we;if(re===0)return null;let Z=ae*(le*N+Q*U+we*O);return(re>0?Z<0:Z>0)?null:this.at(Z/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new ct,Bi=new Os,Sa=new kn,Vh=new I,ba=new I,Ea=new I,Ta=new I,kh=new I,Wh=new I,Xh=new I,wa=new ce,Aa=new ce,Ra=new ce,ec=new gt,Ca=new gt,qh=new I,Ia=new I,Oe=class extends Nt{constructor(e=new dt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ca.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ec.fromBufferAttribute(a[c],t),o?Ca.addScaledVector(ec,d):Ca.addScaledVector(ec.sub(n),d))}n.add(Ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(Sa.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Sa,Vh)===null||Bi.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],_=a[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,w=E;S<w;S+=3){let M=o.getX(S),g=o.getX(S+1),y=o.getX(S+2);s=Pa(this,_,e,n,c,h,d,M,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,_=x;m<_;m+=3){let v=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=Pa(this,a,e,n,c,h,d,v,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],_=a[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,w=E;S<w;S+=3){let M=S,g=S+1,y=S+2;s=Pa(this,_,e,n,c,h,d,M,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,_=x;m<_;m+=3){let v=m,E=m+1,S=m+2;s=Pa(this,a,e,n,c,h,d,v,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function tp(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Si,o),l===null)return null;Ia.copy(o),Ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:i}}function Pa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ba),i.getVertexAttribute("position",l,Ea),i.getVertexAttribute("position",c,Ta);let h=tp(i,e,t,n,ba,Ea,Ta,qh);if(h){let d=new I;Ls.getBarycoord(qh,ba,Ea,Ta,d),s&&(i.getVertexAttribute("uv",o,wa),i.getVertexAttribute("uv",l,Aa),i.getVertexAttribute("uv",c,Ra),h.uv=new ce().addScaledVector(wa,d.x).addScaledVector(Aa,d.y).addScaledVector(Ra,d.z)),r&&(i.getVertexAttribute("uv1",o,wa),i.getVertexAttribute("uv1",l,Aa),i.getVertexAttribute("uv1",c,Ra),h.uv1=new ce().addScaledVector(wa,d.x).addScaledVector(Aa,d.y).addScaledVector(Ra,d.z)),a&&(i.getVertexAttribute("normal",o,kh),i.getVertexAttribute("normal",l,Wh),i.getVertexAttribute("normal",c,Xh),h.normal=new I().addScaledVector(kh,d.x).addScaledVector(Wh,d.y).addScaledVector(Xh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Ls.getNormal(ba,Ea,Ta,u.normal),h.face=u,h.barycoord=d}return h}var wr=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Tt,h=Tt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new ct,Yh=new ct,La=[],Zh=new Vn,np=new ct,cr=new Oe,hr=new kn,Wi=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Zh.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),hr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Yh.multiplyMatrices(n,bs),cr.matrixWorld=Yh,cr.raycast(e,La);for(let a=0,o=La.length;a<o;a++){let l=La[a];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wr(new Float32Array(s*this.count),s,this.count,Do,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zi=new kn,ip=new ce(.5,.5),Da=new I,mi=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],f=r[8],x=r[9],m=r[10],_=r[11],v=r[12],E=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,_-f,w-v).normalize(),s[1].setComponents(c+a,p+h,_+f,w+v).normalize(),s[2].setComponents(c+o,p+d,_+x,w+E).normalize(),s[3].setComponents(c-o,p-d,_-x,w-E).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,p-u,_-m,w-S).normalize();else if(s[4].setComponents(c-l,p-u,_-m,w-S).normalize(),t===vn)s[5].setComponents(c+l,p+u,_+m,w+S).normalize();else if(t===Cs)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=ip.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jh=new ct,so=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(Jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zs=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ro=new I,ao=new I,$h=new ct,ur=new Os,Na=new kn,tc=new I,Kh=new I,oo=class extends Nt{constructor(e=new dt,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ro.fromBufferAttribute(t,s-1),ao.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ro.distanceTo(ao);e.setAttribute("lineDistance",new Ze(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;$h.copy(s).invert(),ur.copy(e.ray).applyMatrix4($h);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let _=h.getX(x),v=h.getX(x+1),E=Ua(this,e,ur,l,_,v,x);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(f-1),m=h.getX(p),_=Ua(this,e,ur,l,x,m,f-1);_&&t.push(_)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let _=Ua(this,e,ur,l,x,x+1,x);_&&t.push(_)}if(this.isLineLoop){let x=Ua(this,e,ur,l,f-1,p,f-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ua(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ro.fromBufferAttribute(o,s),ao.fromBufferAttribute(o,r),t.distanceSqToSegment(ro,ao,tc,Kh)>n)return;tc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tc);if(!(c<e.near||c>e.far))return{distance:c,point:Kh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qh=new I,jh=new I,Ar=class extends oo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qh.fromBufferAttribute(t,s),jh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qh.distanceTo(jh);e.setAttribute("lineDistance",new Ze(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gi=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eu=new ct,hc=new Os,Fa=new kn,Oa=new I,Xi=class extends Nt{constructor(e=new dt,t=new gi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;eu.copy(s).invert(),hc.copy(e.ray).applyMatrix4(eu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=u,x=p;f<x;f++){let m=c.getX(f);Oa.fromBufferAttribute(d,m),tu(Oa,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,x=p;f<x;f++)Oa.fromBufferAttribute(d,f),tu(Oa,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tu(i,e,t,n,s,r,a){let o=hc.distanceSqToPoint(i);if(o<t){let l=new I;hc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rr=class extends Yt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Tt,this.minFilter=Tt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Vi(Object.assign({},e.image)),this}};var Cr=class extends Yt{constructor(e=[],t=ai,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zt=class extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Yt{constructor(e,t,n=Dn,s,r,a,o=Tt,l=Tt,c,h=Hn,d=1){if(h!==Hn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ir=class extends ii{constructor(e,t=Dn,n=ai,s,r,a=Tt,o=Tt,l,c=Hn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wt=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function f(x,m,_,v,E,S,w,M,g,y,R){let A=S/g,P=w/y,N=S/2,L=w/2,G=M/2,U=g+1,k=y+1,B=0,O=0,F=new I;for(let W=0;W<k;W++){let ae=W*P-L;for(let me=0;me<U;me++){let Te=me*A-N;F[x]=Te*v,F[m]=ae*E,F[_]=G,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[_]=M>0?1:-1,h.push(F.x,F.y,F.z),d.push(me/g),d.push(1-W/y),B+=1}}for(let W=0;W<y;W++)for(let ae=0;ae<g;ae++){let me=u+ae+U*W,Te=u+ae+U*(W+1),V=u+(ae+1)+U*(W+1),ie=u+(ae+1)+U*W;l.push(me,Te,ie),l.push(Te,V,ie),O+=6}o.addGroup(p,O,R),p+=O,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Hs=class i extends dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,f=n*2+r,x=s+1,m=new I,_=new I;for(let v=0;v<=f;v++){let E=0,S=0,w=0,M=0;if(v<=n){let R=v/n,A=R*Math.PI/2;S=-h-e*Math.cos(A),w=e*Math.sin(A),M=-e*Math.cos(A),E=R*d}else if(v<=n+r){let R=(v-n)/r;S=-h+R*t,w=e,M=0,E=d+R*u}else{let R=(v-n-r)/n,A=R*Math.PI/2;S=h+e*Math.sin(A),w=e*Math.cos(A),M=e*Math.sin(A),E=d+u+R*d}let g=Math.max(0,Math.min(1,E/p)),y=0;v===0?y=-.5/s:v===f&&(y=.5/s);for(let R=0;R<=s;R++){let A=R/s,P=A*Math.PI*2,N=Math.sin(P),L=Math.cos(P);_.x=-w*L,_.y=S,_.z=w*N,o.push(_.x,_.y,_.z),m.set(-w*L,M,w*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+y,g)}if(v>0){let R=(v-1)*x;for(let A=0;A<s;A++){let P=R+A,N=R+A+1,L=v*x+A,G=v*x+A+1;a.push(P,N,L),a.push(N,G,L)}}}this.setIndex(a),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Wn=class i extends dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},At=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,x=[],m=n/2,_=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(p,2));function v(){let S=new I,w=new I,M=0,g=(t-e)/n;for(let y=0;y<=r;y++){let R=[],A=y/r,P=A*(t-e)+e;for(let N=0;N<=s;N++){let L=N/s,G=L*l+o,U=Math.sin(G),k=Math.cos(G);w.x=P*U,w.y=-A*n+m,w.z=P*k,d.push(w.x,w.y,w.z),S.set(U,g,k).normalize(),u.push(S.x,S.y,S.z),p.push(L,1-A),R.push(f++)}x.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let A=x[R][y],P=x[R+1][y],N=x[R+1][y+1],L=x[R][y+1];(e>0||R!==0)&&(h.push(A,P,L),M+=3),(t>0||R!==r-1)&&(h.push(P,N,L),M+=3)}c.addGroup(_,M,0),_+=M}function E(S){let w=f,M=new ce,g=new I,y=0,R=S===!0?e:t,A=S===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*A,0),u.push(0,A,0),p.push(.5,.5),f++;let P=f;for(let N=0;N<=s;N++){let G=N/s*l+o,U=Math.cos(G),k=Math.sin(G);g.x=R*k,g.y=m*A,g.z=R*U,d.push(g.x,g.y,g.z),u.push(0,A,0),M.x=U*.5+.5,M.y=k*.5*A+.5,p.push(M.x,M.y),f++}for(let N=0;N<s;N++){let L=w+N,G=P+N;S===!0?h.push(G,G+1,L):h.push(G+1,G,L),y+=3}c.addGroup(_,y,S===!0?1:2),_+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qi=class i extends At{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lo=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new I,S=new I,w=new I;for(let M=0;M<t.length;M+=3)p(t[M+0],E),p(t[M+1],S),p(t[M+2],w),l(E,S,w,v)}function l(v,E,S,w){let M=w+1,g=[];for(let y=0;y<=M;y++){g[y]=[];let R=v.clone().lerp(S,y/M),A=E.clone().lerp(S,y/M),P=M-y;for(let N=0;N<=P;N++)N===0&&y===M?g[y][N]=R:g[y][N]=R.clone().lerp(A,N/P)}for(let y=0;y<M;y++)for(let R=0;R<2*(M-y)-1;R++){let A=Math.floor(R/2);R%2===0?(u(g[y][A+1]),u(g[y+1][A]),u(g[y][A])):(u(g[y][A+1]),u(g[y+1][A+1]),u(g[y+1][A]))}}function c(v){let E=new I;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(v),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){let v=new I;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let S=m(v)/2/Math.PI+.5,w=_(v)/Math.PI+.5;a.push(S,1-w)}f(),d()}function d(){for(let v=0;v<a.length;v+=6){let E=a[v+0],S=a[v+2],w=a[v+4],M=Math.max(E,S,w),g=Math.min(E,S,w);M>.9&&g<.1&&(E<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,E){let S=v*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function f(){let v=new I,E=new I,S=new I,w=new I,M=new ce,g=new ce,y=new ce;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),M.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),w.copy(v).add(E).add(S).divideScalar(3);let P=m(w);x(M,A+0,v,P),x(g,A+2,E,P),x(y,A+4,S,P)}}function x(v,E,S,w){w<0&&v.x===1&&(a[E]=v.x-1),S.x===0&&S.z===0&&(a[E]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new ct;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gs=class extends pn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},co=class extends Gs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var nu=new I,iu=new I,nc=new Yc,ic=new Yc,sc=new Yc,si=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(iu.subVectors(s[0],s[1]).add(s[0]),c=iu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),nc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,x,m),ic.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,x,m),sc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ic.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),sc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(nc.calc(l),ic.calc(l),sc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function sp(i,e){let t=1-i;return t*t*e}function rp(i,e){return 2*(1-i)*i*e}function ap(i,e){return i*i*e}function mr(i,e,t,n){return sp(i,e)+rp(i,t)+ap(i,n)}function op(i,e){let t=1-i;return t*t*t*e}function lp(i,e){let t=1-i;return 3*t*t*i*e}function cp(i,e){return 3*(1-i)*i*i*e}function hp(i,e){return i*i*i*e}function gr(i,e,t,n,s){return op(i,e)+lp(i,t)+cp(i,n)+hp(i,s)}var Lr=class extends pn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends pn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y),gr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dr=class extends pn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends pn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends pn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends pn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y),mr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(su(o,l.x,c.x,h.x,d.x),su(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},fo=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:si,CubicBezierCurve:Lr,CubicBezierCurve3:ho,EllipseCurve:Gs,LineCurve:Dr,LineCurve3:uo,QuadraticBezierCurve:Nr,QuadraticBezierCurve3:Ur,SplineCurve:Fr}),po=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Or=class extends po{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dr(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Nr(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Lr(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Gs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_i=class extends Or{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Or().fromJSON(s))}return this}};function up(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ju(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let p=i[u],f=i[u+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Br(r,a,t,o,l,c,0),a}function ju(i,e,t,n,s){let r;if(s===Ap(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ru(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ru(a/n|0,i[a],i[a+1],r);return r&&Vs(r,r.next)&&(Hr(r),r=r.next),r}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vs(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Hr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Br(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Mp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fp(i,n,s,r):dp(i)){e.push(l.i,i.i,c.i),Hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=pp(Yi(i),e),Br(i,e,t,n,s,r,2)):a===2&&mp(i,e,t,n,s,r):Br(Yi(i),e,t,n,s,r,1);break}}}function dp(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&dr(s,o,r,l,a,c,f.x,f.y)&&Pt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function fp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),f=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),_=uc(p,f,e,t,n),v=uc(x,m,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=_&&S&&S.z<=v;){if(E.x>=p&&E.x<=x&&E.y>=f&&E.y<=m&&E!==s&&E!==a&&dr(o,h,l,d,c,u,E.x,E.y)&&Pt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=p&&S.x<=x&&S.y>=f&&S.y<=m&&S!==s&&S!==a&&dr(o,h,l,d,c,u,S.x,S.y)&&Pt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=_;){if(E.x>=p&&E.x<=x&&E.y>=f&&E.y<=m&&E!==s&&E!==a&&dr(o,h,l,d,c,u,E.x,E.y)&&Pt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=f&&S.y<=m&&S!==s&&S!==a&&dr(o,h,l,d,c,u,S.x,S.y)&&Pt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function pp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Vs(n,s)&&td(n,t,t.next,s)&&zr(n,s)&&zr(s,n)&&(e.push(n.i,t.i,s.i),Hr(t),Hr(t.next),t=i=s),t=t.next}while(t!==i);return Yi(t)}function mp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ep(a,o)){let l=nd(a,o);a=Yi(a,a.next),l=Yi(l,l.next),Br(a,e,t,n,s,r,0),Br(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=ju(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(bp(c))}s.sort(_p);for(let r=0;r<s.length;r++)t=xp(s[r],t);return t}function _p(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xp(i,e){let t=vp(i,e);if(!t)return e;let n=nd(t,i);return Yi(n,n.next),Yi(t,t.next)}function vp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Vs(i,t))return t;do{if(Vs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ed(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);zr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&yp(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function yp(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Mp(i,e,t,n){let s=i;do s.z===0&&(s.z=uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sp(s)}function Sp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ed(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function dr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ed(i,e,t,n,s,r,a,o)}function Ep(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tp(i,e)&&(zr(i,e)&&zr(e,i)&&wp(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Vs(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vs(i,e){return i.x===e.x&&i.y===e.y}function td(i,e,t,n){let s=za(Pt(i,e,t)),r=za(Pt(i,e,n)),a=za(Pt(t,n,i)),o=za(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ba(i,t,e)||r===0&&Ba(i,n,e)||a===0&&Ba(t,i,n)||o===0&&Ba(t,e,n))}function Ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function Tp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&td(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zr(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nd(i,e){let t=dc(i.i,i.x,i.y),n=dc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ru(i,e,t,n){let s=dc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fc=class{static triangulate(e,t,n=2){return up(e,t,n)}},Hi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];au(e),ou(n,e);let a=e.length;t.forEach(au);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ou(n,t[l]);let o=fc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function au(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ou(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zi=class i extends dt{constructor(e=new _i([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Rp,E,S=!1,w,M,g,y;if(_){E=_.getSpacedPoints(h),S=!0,u=!1;let J=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(h,J),M=new I,g=new I,y=new I}u||(m=0,p=0,f=0,x=0);let R=o.extractPoints(c),A=R.shape,P=R.holes;!Hi.isClockWise(A)&&(A=A.reverse());for(let J=0,te=P.length;J<te;J++){let se=P[J];Hi.isClockWise(se)&&(P[J]=se.reverse())}function L(J){let se=10000000000000001e-36,ye=J[0];for(let fe=1;fe<=J.length;fe++){let Be=fe%J.length,Ne=J[Be],Je=Ne.x-ye.x,Qe=Ne.y-ye.y,rt=Je*Je+Qe*Qe,z=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(ye.x),Math.abs(ye.y)),It=se*z*z;if(rt<=It){J.splice(Be,1),fe--;continue}ye=Ne}}L(A),P.forEach(L);let G=P.length,U=A;for(let J=0;J<G;J++){let te=P[J];A=A.concat(te)}function k(J,te,se){return te||Xe("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(te,se)}let B=A.length;function O(J,te,se){let ye,fe,Be,Ne=J.x-te.x,Je=J.y-te.y,Qe=se.x-J.x,rt=se.y-J.y,z=Ne*Ne+Je*Je,It=Ne*rt-Je*Qe;if(Math.abs(It)>Number.EPSILON){let je=Math.sqrt(z),pt=Math.sqrt(Qe*Qe+rt*rt),_e=te.x-Je/je,Mt=te.y+Ne/je,Ge=se.x-rt/pt,We=se.y+Qe/pt,C=((Ge-_e)*rt-(We-Mt)*Qe)/(Ne*rt-Je*Qe);ye=_e+Ne*C-J.x,fe=Mt+Je*C-J.y;let b=ye*ye+fe*fe;if(b<=2)return new ce(ye,fe);Be=Math.sqrt(b/2)}else{let je=!1;Ne>Number.EPSILON?Qe>Number.EPSILON&&(je=!0):Ne<-Number.EPSILON?Qe<-Number.EPSILON&&(je=!0):Math.sign(Je)===Math.sign(rt)&&(je=!0),je?(ye=-Je,fe=Ne,Be=Math.sqrt(z)):(ye=Ne,fe=Je,Be=Math.sqrt(z/2))}return new ce(ye/Be,fe/Be)}let F=[];for(let J=0,te=U.length,se=te-1,ye=J+1;J<te;J++,se++,ye++)se===te&&(se=0),ye===te&&(ye=0),F[J]=O(U[J],U[se],U[ye]);let W=[],ae,me=F.concat();for(let J=0,te=G;J<te;J++){let se=P[J];ae=[];for(let ye=0,fe=se.length,Be=fe-1,Ne=ye+1;ye<fe;ye++,Be++,Ne++)Be===fe&&(Be=0),Ne===fe&&(Ne=0),ae[ye]=O(se[ye],se[Be],se[Ne]);W.push(ae),me=me.concat(ae)}let Te;if(m===0)Te=Hi.triangulateShape(U,P);else{let J=[],te=[];for(let se=0;se<m;se++){let ye=se/m,fe=p*Math.cos(ye*Math.PI/2),Be=f*Math.sin(ye*Math.PI/2)+x;for(let Ne=0,Je=U.length;Ne<Je;Ne++){let Qe=k(U[Ne],F[Ne],Be);Q(Qe.x,Qe.y,-fe),ye===0&&J.push(Qe)}for(let Ne=0,Je=G;Ne<Je;Ne++){let Qe=P[Ne];ae=W[Ne];let rt=[];for(let z=0,It=Qe.length;z<It;z++){let je=k(Qe[z],ae[z],Be);Q(je.x,je.y,-fe),ye===0&&rt.push(je)}ye===0&&te.push(rt)}}Te=Hi.triangulateShape(J,te)}let V=Te.length,ie=f+x;for(let J=0;J<B;J++){let te=u?k(A[J],me[J],ie):A[J];S?(g.copy(w.normals[0]).multiplyScalar(te.x),M.copy(w.binormals[0]).multiplyScalar(te.y),y.copy(E[0]).add(g).add(M),Q(y.x,y.y,y.z)):Q(te.x,te.y,0)}for(let J=1;J<=h;J++)for(let te=0;te<B;te++){let se=u?k(A[te],me[te],ie):A[te];S?(g.copy(w.normals[J]).multiplyScalar(se.x),M.copy(w.binormals[J]).multiplyScalar(se.y),y.copy(E[J]).add(g).add(M),Q(y.x,y.y,y.z)):Q(se.x,se.y,d/h*J)}for(let J=m-1;J>=0;J--){let te=J/m,se=p*Math.cos(te*Math.PI/2),ye=f*Math.sin(te*Math.PI/2)+x;for(let fe=0,Be=U.length;fe<Be;fe++){let Ne=k(U[fe],F[fe],ye);Q(Ne.x,Ne.y,d+se)}for(let fe=0,Be=P.length;fe<Be;fe++){let Ne=P[fe];ae=W[fe];for(let Je=0,Qe=Ne.length;Je<Qe;Je++){let rt=k(Ne[Je],ae[Je],ye);S?Q(rt.x,rt.y+E[h-1].y,E[h-1].x+se):Q(rt.x,rt.y,d+se)}}}oe(),pe();function oe(){let J=s.length/3;if(u){let te=0,se=B*te;for(let ye=0;ye<V;ye++){let fe=Te[ye];we(fe[2]+se,fe[1]+se,fe[0]+se)}te=h+m*2,se=B*te;for(let ye=0;ye<V;ye++){let fe=Te[ye];we(fe[0]+se,fe[1]+se,fe[2]+se)}}else{for(let te=0;te<V;te++){let se=Te[te];we(se[2],se[1],se[0])}for(let te=0;te<V;te++){let se=Te[te];we(se[0]+B*h,se[1]+B*h,se[2]+B*h)}}n.addGroup(J,s.length/3-J,0)}function pe(){let J=s.length/3,te=0;le(U,te),te+=U.length;for(let se=0,ye=P.length;se<ye;se++){let fe=P[se];le(fe,te),te+=fe.length}n.addGroup(J,s.length/3-J,1)}function le(J,te){let se=J.length;for(;--se>=0;){let ye=se,fe=se-1;fe<0&&(fe=J.length-1);for(let Be=0,Ne=h+m*2;Be<Ne;Be++){let Je=B*Be,Qe=B*(Be+1),rt=te+ye+Je,z=te+fe+Je,It=te+fe+Qe,je=te+ye+Qe;re(rt,z,It,je)}}}function Q(J,te,se){l.push(J),l.push(te),l.push(se)}function we(J,te,se){Z(J),Z(te),Z(se);let ye=s.length/3,fe=v.generateTopUV(n,s,ye-3,ye-2,ye-1);Pe(fe[0]),Pe(fe[1]),Pe(fe[2])}function re(J,te,se,ye){Z(J),Z(te),Z(ye),Z(te),Z(se),Z(ye);let fe=s.length/3,Be=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Pe(Be[0]),Pe(Be[1]),Pe(Be[3]),Pe(Be[1]),Pe(Be[2]),Pe(Be[3])}function Z(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Pe(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fo[s.type]().fromJSON(s)),new i(n,e.options)}},Rp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],f=e[s*3+2],x=e[r*3],m=e[r*3+1],_=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(u,1-f),new ce(x,1-_)]:[new ce(o,1-l),new ce(h,1-d),new ce(p,1-f),new ce(m,1-_)]}};function Cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ji=class i extends lo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xi=class i extends dt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new I,u=new ce,p=new I,f=new I,x=new I,m=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,p.x=_*1,p.y=-m,p.z=_*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,p.x=_*1,p.y=-m,p.z=_*0,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let v=0;v<=t;v++){let E=n+v*h*s,S=Math.sin(E),w=Math.cos(E);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*S,d.y=e[M].y,d.z=e[M].x*w,a.push(d.x,d.y,d.z),u.x=v/t,u.y=M/(e.length-1),o.push(u.x,u.y);let g=l[3*M+0]*S,y=l[3*M+1],R=l[3*M+0]*w;c.push(g,y,R)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let S=E+v*e.length,w=S,M=S+e.length,g=S+e.length+1,y=S+1;r.push(w,M,y),r.push(g,y,M)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(o,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ut=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],x=[],m=[];for(let _=0;_<h;_++){let v=_*u-a;for(let E=0;E<c;E++){let S=E*d-r;f.push(S,-v,0),x.push(0,0,1),m.push(E/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let E=v+c*_,S=v+c*(_+1),w=v+1+c*(_+1),M=v+1+c*_;p.push(E,S,M),p.push(S,w,M)}this.setIndex(p),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var en=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,p=[],f=[],x=[],m=[];for(let _=0;_<=n;_++){let v=[],E=_/n,S=a+E*o,w=e*Math.cos(S),M=Math.sqrt(e*e-w*w),g=0;_===0&&a===0?g=.5/t:_===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let R=y/t,A=s+R*r;d.x=-M*Math.cos(A),d.y=w,d.z=M*Math.sin(A),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(R+g,1-E),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let E=h[_][v+1],S=h[_][v],w=h[_+1][v],M=h[_+1][v+1];(_!==0||a>0)&&p.push(E,S,M),(_!==n-1||l<Math.PI)&&p.push(S,w,M)}this.setIndex(p),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xn=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new I,p=new I,f=new I;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let _=0;_<=s;_++){let v=_/s*r;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(p,u).normalize(),h.push(f.x,f.y,f.z),d.push(_/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let _=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,E=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(_,v,S),l.push(v,E,S)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Gr=class i extends dt{constructor(e=new Ur(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ce,h=new I,d=[],u=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(p,2));function x(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),v(),_()}function m(E){h=e.getPointAt(E/t,h);let S=a.normals[E],w=a.binormals[E];for(let M=0;M<=s;M++){let g=M/s*Math.PI*2,y=Math.sin(g),R=-Math.cos(g);l.x=R*S.x+y*w.x,l.y=R*S.y+y*w.y,l.z=R*S.z+y*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function _(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let w=(s+1)*(E-1)+(S-1),M=(s+1)*E+(S-1),g=(s+1)*E+S,y=(s+1)*(E-1)+S;f.push(w,M,y),f.push(M,g,y)}}function v(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)c.x=E/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lu(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var id={clone:rs,merge:tn},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mo=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ks=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var go=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lc:r=e,o=2*t-n;break;case cc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:a=e,l=2*n-t;break;case cc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-t)/(s-t),x=f*f,m=x*f,_=-u*m+2*u*x-u*f,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*f+1,E=(-1-p)*m+(1.5+p)*x+.5*f,S=p*m-p*x;for(let w=0;w!==o;++w)r[w]=_*a[h+w]+v*a[c+w]+E*a[l+w]+S*a[d+w];return r}},vo=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},yo=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(n-t)/(s-t),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let u=o*2,p=e-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],_=p*u+f*2,v=d[_],E=d[_+1],S=e*u+f*2,w=h[S],M=h[S+1],g=Np(n,t,v,w,s);r[f]=sd(g,x,E,M,m)}return r}};function sd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Dp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Np(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=sd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ha(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ha(this.settings)&&(cu(this.settings.inTangents,e),cu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ha(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let f=0;f!==n;++f){let x=t[d+f];if(x!==t[u+f]||x!==t[p+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=eo;var yi=class extends mn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=_r;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="color";var bo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="number";var Eo=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends mn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=_r;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="vector";var wo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new wo,Ao=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ki=class extends $i{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rc=new ct,uu=new I,du=new I,Ws=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Cs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ga=new I,Va=new ln,Bn=new I,kr=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ga,Va,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ga,Va,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new I,fu=new ce,pu=new ce,Dt=class extends kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,fu,pu),t.subVectors(pu,fu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pc=class extends Ws{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wr=class extends $i{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mc=class extends Ws{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0}},Qi=class extends $i{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ji=class extends kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gc=class extends Ws{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends $i{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ts=-90,ws=1,Xs=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(Ts,ws,e,t);s.layers=this.layers,this.add(s);let r=new Dt(Ts,ws,e,t);r.layers=this.layers,this.add(r);let a=new Dt(Ts,ws,e,t);a.layers=this.layers,this.add(a);let o=new Dt(Ts,ws,e,t);o.layers=this.layers,this.add(o);let l=new Dt(Ts,ws,e,t);l.layers=this.layers,this.add(l);let c=new Dt(Ts,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ro=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",Up=new RegExp("["+Jc+"]","g"),$c="[^"+Jc+"]",Fp="[^"+Jc.replace("\\.","")+"]",Op=/((?:WC+[\/:])*)/.source.replace("WC",$c),Bp=/(WCOD+)?/.source.replace("WCOD",Fp),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),Hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),Gp=new RegExp("^"+Op+Bp+zp+Hp+"$"),Vp=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],_c=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Up,"")}static parseTrackName(e){let t=Gp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(t.objectIndex)||ka.includes(s)||ka.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=_c;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var xc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Kc(i,e,t,n){let s=kp(n);switch(t){case Oc:return i*e;case Do:return i*e/s.components*s.byteLength;case No:return i*e/s.components*s.byteLength;case Ti:return i*e*2/s.components*s.byteLength;case Uo:return i*e*2/s.components*s.byteLength;case Bc:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case Fo:return i*e*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Ho:return Math.max(i,16)*Math.max(e,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(e,8)/2;case Go:case Vo:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case Kr:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qr:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kp(i){switch(i){case cn:case Dc:return{byteLength:1,components:1};case Zs:case Nc:case Nn:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case Dn:case Io:case on:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ad(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zp(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let f=1;f<u.length;f++){let x=u[p],m=u[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){let m=u[f];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hm=`#ifdef USE_ANISOTROPY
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
}`,Ym=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dg=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,n0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,M0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Jp,alphahash_pars_fragment:$p,alphamap_fragment:Kp,alphamap_pars_fragment:Qp,alphatest_fragment:jp,alphatest_pars_fragment:em,aomap_fragment:tm,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:am,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:xm,defaultnormal_vertex:vm,displacementmap_pars_vertex:ym,displacementmap_vertex:Mm,emissivemap_fragment:Sm,emissivemap_pars_fragment:bm,colorspace_fragment:Em,colorspace_pars_fragment:Tm,envmap_fragment:wm,envmap_common_pars_fragment:Am,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:Hm,envmap_vertex:Im,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Nm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:zm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Vm,lights_phong_fragment:km,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:Jm,lightprobes_pars_fragment:$m,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:eg,map_fragment:tg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:Eg,project_vertex:Tg,dithering_fragment:wg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Pg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ng,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:zg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Gg,transmission_fragment:Vg,transmission_pars_fragment:kg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:$g,backgroundCube_frag:Kg,cube_vert:Qg,cube_frag:jg,depth_vert:e0,depth_frag:t0,distance_vert:n0,distance_frag:i0,equirect_vert:s0,equirect_frag:r0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:d0,meshmatcap_frag:f0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:_0,meshphysical_vert:x0,meshphysical_frag:v0,meshtoon_vert:y0,meshtoon_frag:M0,points_vert:S0,points_frag:b0,shadow_vert:E0,shadow_frag:T0,sprite_vert:w0,sprite_frag:A0},na=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wt(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:ns});r.uniforms.tEquirect.value=t;let a=new Oe(s,r),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=qt),new Xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},_l=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new Oe(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ai||e.mapping===Ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=od(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xl(i,e,t){return new na(i,{minFilter:oi,generateMipmaps:e,type:Nn,colorSpace:xr,depthBuffer:t})}function Ks(i,e,t){return new an({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Gt,blending:ns,depthTest:!1,depthWrite:!1})}function ad(i){return Ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function od(i){return Ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R0=256,ld=256,C0=512,eh=class{constructor(e){this._cubeMapGenerator=new _l(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jr(6/r),16),R0),o=Math.min(2*a,ld),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xl(a,!1,!1),n.texture.minFilter=qt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=I0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ai||e.mapping===Ei?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(jr(s),ld),C0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function I0(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Jn={basic:{uniforms:tn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:tn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:tn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:tn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:tn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:tn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:tn([Ce.points,Ce.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:tn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:tn([Ce.common,Ce.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:tn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:tn([Ce.sprite,Ce.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:tn([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:tn([Ce.lights,Ce.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Jn.physical={uniforms:tn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ml={r:0,b:0,g:0},P0=new ct,Rd=new $e;Rd.set(-1,0,0,0,1,0,0,0,1);function L0(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,f=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let g=M.mapping;(g===ai||g===Ei||g===Xr||g===qr)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=e.get(M)}return M}function m(w){let M=w.background,g=p.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(w,g));let y=w.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==y){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;f===null&&(f=new eh(i)),g.renderTarget=f.fromTexture(M,y,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function _(w){let M=!1,g=x(w);g===null?E(a,o):g&&g.isColor&&(E(g,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,M){let g=x(M);g&&g.isCubeTexture?(c===void 0&&(c=new Oe(new wt(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:rs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rd),c.material.toneMapped=lt.getTransfer(g.colorSpace)!==mt,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Oe(new Ut(2,2),new an({name:"BackgroundMaterial",uniforms:rs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(g.colorSpace)!==mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,M){w.getRGB(ml,Zc(i)),t.buffers.color.setClear(ml.r,ml.g,ml.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:_,addToRenderList:v,dispose:S}}function D0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,N,L,G,U){let k=!1,B=d(P,G,L,N);r!==B&&(r=B,c(r.object)),k=p(P,G,L,U),k&&f(P,G,L,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(P,N,L,G),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,N,L,G){let U=G.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let B=P.isInstancedMesh===!0?P.id:0,O=k[B];O===void 0&&(O={},k[B]=O);let F=O[L.id];F===void 0&&(F={},O[L.id]=F);let W=F[U];return W===void 0&&(W=u(l()),F[U]=W),W}function u(P){let N=[],L=[],G=[];for(let U=0;U<t;U++)N[U]=0,L[U]=0,G[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:G,object:P,attributes:{},index:null}}function p(P,N,L,G){let U=r.attributes,k=N.attributes,B=0,O=L.getAttributes();for(let F in O)if(O[F].location>=0){let ae=U[F],me=k[F];if(me===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(me=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(me=P.instanceColor)),ae===void 0||ae.attribute!==me||me&&ae.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function f(P,N,L,G){let U={},k=N.attributes,B=0,O=L.getAttributes();for(let F in O)if(O[F].location>=0){let ae=k[F];ae===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor));let me={};me.attribute=ae,ae&&ae.data&&(me.data=ae.data),U[F]=me,B++}r.attributes=U,r.attributesNum=B,r.index=G}function x(){let P=r.newAttributes;for(let N=0,L=P.length;N<L;N++)P[N]=0}function m(P){_(P,0)}function _(P,N){let L=r.newAttributes,G=r.enabledAttributes,U=r.attributeDivisors;L[P]=1,G[P]===0&&(i.enableVertexAttribArray(P),G[P]=1),U[P]!==N&&(i.vertexAttribDivisor(P,N),U[P]=N)}function v(){let P=r.newAttributes,N=r.enabledAttributes;for(let L=0,G=N.length;L<G;L++)N[L]!==P[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function E(P,N,L,G,U,k,B){B===!0?i.vertexAttribIPointer(P,N,L,U,k):i.vertexAttribPointer(P,N,L,G,U,k)}function S(P,N,L,G){x();let U=G.attributes,k=L.getAttributes(),B=N.defaultAttributeValues;for(let O in k){let F=k[O];if(F.location>=0){let W=U[O];if(W===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){let ae=W.normalized,me=W.itemSize,Te=e.get(W);if(Te===void 0)continue;let V=Te.buffer,ie=Te.type,oe=Te.bytesPerElement,pe=ie===i.INT||ie===i.UNSIGNED_INT||W.gpuType===Io;if(W.isInterleavedBufferAttribute){let le=W.data,Q=le.isInterleavedBuffer===!0?le.stride:le.itemSize,we=W.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let re=0;re<F.locationSize;re++)_(F.location+re,le.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let re=0;re<F.locationSize;re++)m(F.location+re);i.bindBuffer(i.ARRAY_BUFFER,V);for(let re=0;re<F.locationSize;re++)E(F.location+re,me/F.locationSize,ie,ae,Q*oe,(we+me/F.locationSize*re)*oe,pe)}else{if(W.isInstancedBufferAttribute){for(let le=0;le<F.locationSize;le++)_(F.location+le,W.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let le=0;le<F.locationSize;le++)m(F.location+le);i.bindBuffer(i.ARRAY_BUFFER,V);for(let le=0;le<F.locationSize;le++)E(F.location+le,me/F.locationSize,ie,ae,me*oe,me/F.locationSize*le*oe,pe)}}else if(B!==void 0){let ae=B[O];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(F.location,ae);break;case 3:i.vertexAttrib3fv(F.location,ae);break;case 4:i.vertexAttrib4fv(F.location,ae);break;default:i.vertexAttrib1fv(F.location,ae)}}}}v()}function w(){R();for(let P in n){let N=n[P];for(let L in N){let G=N[L];for(let U in G){let k=G[U];for(let B in k)h(k[B].object),delete k[B];delete G[U]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let L in N){let G=N[L];for(let U in G){let k=G[U];for(let B in k)h(k[B].object),delete k[B];delete G[U]}}delete n[P.id]}function g(P){for(let N in n){let L=n[N];for(let G in L){let U=L[G];if(U[P.id]===void 0)continue;let k=U[P.id];for(let B in k)h(k[B].object),delete k[B];delete U[P.id]}}}function y(P){for(let N in n){let L=n[N],G=P.isInstancedMesh===!0?P.id:0,U=L[G];if(U!==void 0){for(let k in U){let B=U[k];for(let O in B)h(B[O].object),delete B[O];delete U[k]}delete L[G],Object.keys(L).length===0&&delete n[N]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function N0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Un&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==cn&&g!==on&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:w,samples:M}}function F0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,_=i.get(d);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,E=v*4,S=_.clippingState||null;l.value=S,S=h(f,u,E,p);for(let w=0;w!==E;++w)S[w]=t[w];_.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,f){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let _=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let E=0,S=p;E!==x;++E,S+=4)a.copy(d[E]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var cd=256,O0=3,B0=20,Cd=256,Id=16,z0=3,H0=new I,G0=new Le,$s=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _l(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=H0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(G0));let m=new Xs(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cd,jr(e))}_fromTexture(e,t){e.mapping===ai||e.mapping===Ei?this._setSize(e.image.length===0?cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xl(e,!1,!1),n=Math.log2(e)-O0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V0(),this._integrationMaterial=k0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Id);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-z0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Cd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function V0(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function k0(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function W0(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B0}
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
	`)}function X0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Xr||p===qr)if(e.has(u)){let f=e.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let x=new na(f.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===Xr||p===qr,x=p===ai||p===Ei;if(f||x){let m=t.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new $s(i)),m=f?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return f&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new $s(i)),m=f?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Xr?u.mapping=ai:p===qr&&(u.mapping=Ei),u}function l(u){let p=0,f=6;for(let x=0;x<f;x++)u[x]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function q0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yn("WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(e.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(f){let x=f.index,m=f.attributes.position,_=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,E=m.count>=65535?Ns:Ds,S=new E(Math.ceil(v/3)*6,1),w=S.array;if(x!==null){let g=x.array;_=x.version;for(let y=0,R=0;y<v;y+=3){let A=g[y+0],P=g[y+1],N=g[y+2];w[R++]=A,w[R++]=P,w[R++]=P,w[R++]=N,w[R++]=N,w[R++]=A}}else{_=m.version;for(let g=0,y=0;g<v;g+=3){let R=g+0,A=g+1,P=g+2;w[y++]=R,w[y++]=A,w[y++]=A,w[y++]=P,w[y++]=P,w[y++]=R}}S.version=_;let M=r.get(f);M&&e.remove(M),r.set(f,S)}function u(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Z0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $0(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;p===!0&&(E=1),f===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*w*4*d),g=new Sr(M,S,w,d);g.type=on,g.needsUpdate=!0;let y=E*4;for(let A=0;A<d;A++){let P=m[A],N=_[A],L=v[A],G=S*w*4*A;for(let U=0;U<P.count;U++){let k=U*y;p===!0&&(s.fromBufferAttribute(P,U),M[G+k+0]=s.x,M[G+k+1]=s.y,M[G+k+2]=s.z,M[G+k+3]=0),f===!0&&(s.fromBufferAttribute(N,U),M[G+k+4]=s.x,M[G+k+5]=s.y,M[G+k+6]=s.z,M[G+k+7]=0),x===!0&&(s.fromBufferAttribute(L,U),M[G+k+8]=s.x,M[G+k+9]=s.y,M[G+k+10]=s.z,M[G+k+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new ce(S,w)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function K0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Q0={[Tc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[ri]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function j0(i,e,t,n,s,r){let a=new fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dt;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let d=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,d),p=new ji(-1,1,1,-1,0,1),f=null,x=null,m=!1,_,v=null,E=[],S=!1,w=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let y=0;y<E.length;y++){let R=E[y];R.setSize&&R.setSize(M,g)}},this.setEffects=function(M){E=M,S=E.length>0&&E[0].isRenderPass===!0;let g=a.width,y=a.height;E.length>0&&o===null&&(o=new fn(g,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(g,y,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&E.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ii(g,y),r===!0&&(c.format=Yn,c.type=ss)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<E.length;A++){let P=E[A];P.setSize&&P.setSize(g,y),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,g){if(m||M.toneMapping===qn&&E.length===0)return!1;if(v=g,g!==null){let y=g.width,R=g.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return S===!1&&M.setRenderTarget(a),_=M.toneMapping,M.toneMapping=qn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=_,m=!0;let g=performance.now(),y=(g-w)/1e3;w=g;let R=a,A=o;for(let P=0;P<E.length;P++){let N=E[P];N.enabled!==!1&&(N.render(M,A,R,y),N.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(f!==M.outputColorSpace||x!==M.toneMapping){f=M.outputColorSpace,x=M.toneMapping,d.defines={},lt.getTransfer(f)===mt&&(d.defines.SRGB_TRANSFER="");let P=Q0[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Pd=new Yt,Ld=new ii(1,1),Dd=new Ir(1),Nd=new Sr,Ud=new io,Fd=new Cr,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function Qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function s_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Vt(t,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),kt(t,n)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Vt(t,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),kt(t,n)}}function a_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Vt(t,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),kt(t,n)}}function o_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function u_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function yl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yl(Ld):r=Pd,t.setTexture2D(e||r,s)}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ud,s)}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yl(Dd):r=Fd,t.setTextureCube(e||r,s)}function x_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nd,s)}function v_(i){switch(i){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}function y_(i,e){i.uniform1fv(this.addr,e)}function M_(i,e){let t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function S_(i,e){let t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function b_(i,e){let t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function E_(i,e){let t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T_(i,e){let t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w_(i,e){let t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A_(i,e){i.uniform1iv(this.addr,e)}function R_(i,e){i.uniform2iv(this.addr,e)}function C_(i,e){i.uniform3iv(this.addr,e)}function I_(i,e){i.uniform4iv(this.addr,e)}function P_(i,e){i.uniform1uiv(this.addr,e)}function L_(i,e){i.uniform2uiv(this.addr,e)}function D_(i,e){i.uniform3uiv(this.addr,e)}function N_(i,e){i.uniform4uiv(this.addr,e)}function U_(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yl(Ld):a=Pd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function F_(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ud,r[a])}function O_(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yl(Dd):a=Fd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function B_(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nd,r[a])}function z_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return E_;case 35675:return T_;case 35676:return w_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z_(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function md(i,e){i.seq.push(e),i.map[e.id]=e}function H_(i,e,t){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){md(t,c===void 0?new th(o,i,e):new nh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ih(o),md(t,d)),t=d}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);H_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var G_=37297,V_=0;function k_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _d=new $e;function W_(i){lt._getMatrix(_d,lt.workingColorSpace,i);let e=`mat3( ${_d.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case vr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+k_(i.getShaderSource(e),o)}else return r}function X_(i,e){let t=W_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q_={[Tc]:"Linear",[wc]:"Reinhard",[Ac]:"Cineon",[ri]:"ACESFilmic",[Cc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function Y_(i,e){let t=q_[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gl=new I;function Z_(){lt.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),e=gl.y.toFixed(4),t=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function $_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ta(i){return i!==""}function vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(Q_,j_)}function j_(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace(ex,tx)}function tx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var nx={[ts]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function ix(i){return nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sx={[Ei]:"ENVMAP_MODE_REFRACTION"};function rx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ax={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function ox(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ax[i.combine]||"ENVMAP_BLENDING_NONE"}function lx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ix(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rx(t),d=ox(t),u=J_(t),p=$_(r),f=s.createProgram(),x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ta).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(x=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?it.tonemapping_pars_fragment:"",t.toneMapping!==qn?Y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),a=sh(a),a=vd(a,t),a=yd(a,t),o=sh(o),o=vd(o,t),o=yd(o,t),a=Md(a),o=Md(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+x+a,E=_+m+o,S=gd(s,s.VERTEX_SHADER,v),w=gd(s,s.FRAGMENT_SHADER,E);s.attachShader(f,S),s.attachShader(f,w),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(f)||"",N=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(w)||"",G=P.trim(),U=N.trim(),k=L.trim(),B=!0,O=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,S,w);else{let F=xd(s,S,"vertex"),W=xd(s,w,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+F+`
`+W)}else G!==""?ke("WebGLProgram: Program Info Log:",G):(U===""||k==="")&&(O=!1);O&&(A.diagnostics={runnable:B,programLog:G,vertexShader:{log:U,prefix:x},fragmentShader:{log:k,prefix:m}})}s.deleteShader(S),s.deleteShader(w),g=new Js(s,f),y=K_(s,f)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,G_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V_++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=w,this}var cx=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ah(e),t.set(e,n)),n}},ah=class{constructor(e){this.id=cx++,this.code=e,this.usedTimes=0}};function hx(i){return i===Ti||i===Kr||i===Qr}function ux(i,e,t,n,s,r){let a=new br,o=new rh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,y,R,A,P,N){let L=A.fog,G=P.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||U,k),O=u[g.type],F=n.precision;g.precision!==null&&(F=n.getMaxPrecision(g.precision),F!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",F,"instead."));let W=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=W!==void 0?W.length:0,me=0;G.morphAttributes.position!==void 0&&(me=1),G.morphAttributes.normal!==void 0&&(me=2),G.morphAttributes.color!==void 0&&(me=3);let Te,V,ie,oe;if(O){let Re=Jn[O];Te=Re.vertexShader,V=Re.fragmentShader}else{Te=g.vertexShader,V=g.fragmentShader;let Re=o.getVertexShaderStage(g),nt=o.getFragmentShaderStage(g);o.update(g,Re,nt),ie=Re.id,oe=nt.id}let pe=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Q=P.isInstancedMesh===!0,we=P.isBatchedMesh===!0,re=!!g.map,Z=!!g.matcap,Pe=!!B,J=Pe&&B.isPMREMTexture===!0,te=!!g.aoMap,se=!!g.lightMap,ye=!!g.bumpMap&&g.wireframe===!1,fe=!!g.normalMap,Be=!!g.displacementMap,Ne=!!g.emissiveMap,Je=!!g.metalnessMap,Qe=!!g.roughnessMap,rt=g.anisotropy>0,z=g.clearcoat>0,It=g.diffuseRoughness>0,je=g.dispersion>0,pt=g.retroreflectivity>0,_e=g.iridescence>0,Mt=g.sheen>0,Ge=g.transmission>0,We=rt&&!!g.anisotropyMap,C=z&&!!g.clearcoatMap,b=z&&!!g.clearcoatNormalMap,X=z&&!!g.clearcoatRoughnessMap,he=It&&!!g.diffuseRoughnessMap,ne=_e&&!!g.iridescenceMap,xe=_e&&!!g.iridescenceThicknessMap,Me=Mt&&!!g.sheenColorMap,j=Mt&&!!g.sheenRoughnessMap,ee=!!g.specularMap,ve=!!g.specularColorMap,De=!!g.specularIntensityMap,D=Ge&&!!g.transmissionMap,K=Ge&&!!g.thicknessMap,ue=!!g.gradientMap,ge=!!g.alphaMap,Ee=g.alphaTest>0,Ae=!!g.alphaHash,qe=!!g.extensions,de=qn;g.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(de=i.toneMapping);let et=J?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,He={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:Te,fragmentShader:V,defines:g.defines,customVertexShaderID:ie,customFragmentShaderID:oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:F,batching:we,batchingColor:we&&P._colorsTexture!==null,instancing:Q,instancingColor:Q&&P.instanceColor!==null,instancingMorph:Q&&P.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:re,matcap:Z,envMap:Pe,envMapMode:Pe&&B.mapping,envMapPMREM:J,envMapMaxLod:J?et.length-1:null,envMapSize:J?et[0].width:null,aoMap:te,lightMap:se,bumpMap:ye,normalMap:fe,displacementMap:Be,emissiveMap:Ne,normalMapObjectSpace:fe&&g.normalMapType===Hu,normalMapTangentSpace:fe&&g.normalMapType===fl,packedNormalMap:fe&&g.normalMapType===fl&&hx(g.normalMap.format),metalnessMap:Je,roughnessMap:Qe,anisotropy:rt,anisotropyMap:We,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:It,diffuseRoughnessMap:he,dispersion:je,retroreflection:pt,iridescence:_e,iridescenceMap:ne,iridescenceThicknessMap:xe,sheen:Mt,sheenColorMap:Me,sheenRoughnessMap:j,specularMap:ee,specularColorMap:ve,specularIntensityMap:De,transmission:Ge,transmissionMap:D,thicknessMap:K,gradientMap:ue,opaque:g.transparent===!1&&g.blending===Ys&&g.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ee,alphaHash:Ae,combine:g.combine,mapUv:re&&p(g.map.channel),aoMapUv:te&&p(g.aoMap.channel),lightMapUv:se&&p(g.lightMap.channel),bumpMapUv:ye&&p(g.bumpMap.channel),normalMapUv:fe&&p(g.normalMap.channel),displacementMapUv:Be&&p(g.displacementMap.channel),emissiveMapUv:Ne&&p(g.emissiveMap.channel),metalnessMapUv:Je&&p(g.metalnessMap.channel),roughnessMapUv:Qe&&p(g.roughnessMap.channel),anisotropyMapUv:We&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(g.sheenRoughnessMap.channel),specularMapUv:ee&&p(g.specularMap.channel),specularColorMapUv:ve&&p(g.specularColorMap.channel),specularIntensityMapUv:De&&p(g.specularIntensityMap.channel),transmissionMapUv:D&&p(g.transmissionMap.channel),thicknessMapUv:K&&p(g.thicknessMap.channel),alphaMapUv:ge&&p(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(fe||rt),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(re||ge),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&fe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:re&&g.map.isVideoTexture===!0&&lt.getTransfer(g.map.colorSpace)===mt,decodeVideoTextureEmissive:Ne&&g.emissiveMap.isVideoTexture===!0&&lt.getTransfer(g.emissiveMap.colorSpace)===mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Jt,flipSided:g.side===Gt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&g.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function x(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)y.push(R),y.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(y,g),_(y,g)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function _(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let y=u[g.type],R;if(y){let A=Jn[y];R=id.clone(A.uniforms)}else R=g.uniforms;return R}function E(g,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new lx(i,y,g,s),c.push(R),h.set(y,R)),R}function S(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function M(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:M}}function dx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,x,m,_){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:f,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:_},i[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=f,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=_),e++,v}function l(u,p,f,x,m,_,v){v.reversedDepth===!0&&(m=-m);let E=o(u,p,f,x,m,_);f.transmission>0?n.push(E):f.transparent===!0?s.push(E):t.push(E)}function c(u,p,f,x,m,_){let v=o(u,p,f,x,m,_);f.transmission>0?n.unshift(v):f.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,p){t.length>1&&t.sort(u||fx),n.length>1&&n.sort(p||bd),s.length>1&&s.sort(p||bd)}function d(){for(let u=e,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function px(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ed,i.set(n,[a])):s>=r.length?(a=new Ed,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Le};break;case"SpotLight":t={position:new I,direction:new I,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _x=0;function xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vx(i){let e=new mx,t=gx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ct,a=new ct;function o(c){let h=0,d=0,u=0,p=0,f=0,x=0,m=0,_=0,v=0,E=0,S=0,w=0,M=0,g=0,y=0,R=0;c.sort(xx);for(let P=0,N=c.length;P<N;P++){let L=c[P],G=L.color,U=L.intensity,k=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ti?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*U,d+=G.g*U,u+=G.b*U;else if(L.isSunLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,W=t.get(L);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[f]=W,n.sunShadowMap[f]=B;let ae=F.getViewportCount();for(let me=0;me<ae;me++)n.sunShadowMatrix[x+me]=F.getMatrix(me),n.sunShadowCascade[x+me]=F._cascadeData[me];x+=ae,f++}n.sun[p]=O,p++}else if(L.isDirectionalLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,W=t.get(L);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=O,m++}else if(L.isSpotLight){let O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(G).multiplyScalar(U),O.distance=k,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[v]=O;let F=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,F.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=F.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=B,g++}v++}else if(L.isRectAreaLight){let O=e.get(L);O.color.copy(G).multiplyScalar(U),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=O,E++}else if(L.isPointLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let F=L.shadow,W=t.get(L);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,W.shadowCameraNear=F.camera.near,W.shadowCameraFar=F.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=L.shadow.matrix,M++}n.point[_]=O,_++}else if(L.isHemisphereLight){let O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(U),O.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[S]=O,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==_||A.spotLength!==v||A.rectAreaLength!==E||A.hemiLength!==S||A.numSunShadows!==f||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==g||A.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=_,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=m,A.pointLength=_,A.spotLength=v,A.rectAreaLength=E,A.hemiLength=S,A.numSunShadows=f,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=g,A.numSpotMaps=y,n.version=_x++)}function l(c,h){let d=0,u=0,p=0,f=0,x=0,m=0,_=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),d++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),u++}else if(S.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),f++}else if(S.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),a.identity(),r.copy(S.matrixWorld),r.premultiply(_),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(_),p++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function Td(i){let e=new vx(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Td(i),e.set(s,[o])):r>=a.length?(o=new Td(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`,bx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Ex=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],wd=new ct,ea=new I,jc=new I;function Tx(i,e,t){let n=new mi,s=new ce,r=new ce,a=new gt,o=new go,l=new _o,c={},h=t.maxTextureSize,d={[Si]:Gt,[Gt]:Si,[Jt]:Jt},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Mx,fragmentShader:Sx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new dt;f.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let _=this.type;this.render=function(M,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===_u&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ns),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=_!==this.type;L&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(U=>U.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,U=M.length;G<U;G++){let k=M[G],B=k.shadow;if(B===void 0){ke("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let O=B.getFrameExtents();s.multiply(O),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,B.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=F,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===qs){if(k.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new fn(s.x,s.y,{format:Ti,type:Nn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new ii(s.x,s.y,on),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=Hn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Tt,B.map.depthTexture.magFilter=Tt}else k.isPointLight?(B.map=new na(s.x),B.map.depthTexture=new Ir(s.x,Dn)):(B.map=new fn(s.x,s.y),B.map.depthTexture=new ii(s.x,s.y,Dn)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=Hn,this.type===ts?(B.map.depthTexture.compareFunction=F?Hc:zc,B.map.depthTexture.minFilter=qt,B.map.depthTexture.magFilter=qt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Tt,B.map.depthTexture.magFilter=Tt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,y);let ae=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let me=0;me<W;me++){let Te=B.getCamera(me);if(k.isPointLight){let V=B.camera,ie=B.matrix,oe=k.distance||V.far;oe!==V.far&&(V.far=oe,V.updateProjectionMatrix()),ea.setFromMatrixPosition(k.matrixWorld),V.position.copy(ea),jc.copy(V.position),jc.add(bx[me]),V.up.copy(Ex[me]),V.lookAt(jc),V.updateMatrixWorld(),ie.makeTranslation(-ea.x,-ea.y,-ea.z),wd.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),B._frustum.setFromProjectionMatrix(wd,V.coordinateSystem,V.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,me),i.clear();else{me===0&&(i.setRenderTarget(B.map),i.clear());let V=B.getViewport(me);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(a)}n=B.getFrustum(me),S(g,y,Te,k,ae,this.type)}B.isPointLightShadow!==!0&&this.type===qs&&v(B,y),B.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,P)};function v(M,g){let y=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new fn(s.x,s.y,{format:Ti,type:Nn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,y,p,x,null)}function E(M,g,y,R){let A=null,P=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=A.uuid,L=g.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let U=G[L];U===void 0&&(U=A.clone(),G[L]=U,g.addEventListener("dispose",w)),A=U}if(A.visible=g.visible,A.wireframe=g.wireframe,R===qs?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=y}return A}function S(M,g,y,R,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===qs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let G=e.update(M),U=M.material;if(Array.isArray(U)){let k=G.groups;for(let B=0,O=k.length;B<O;B++){let F=k[B],W=U[F.materialIndex];if(W&&W.visible){let ae=E(M,W,R,P);M.onBeforeShadow(i,M,g,y,G,ae,F),i.renderBufferDirect(y,null,G,ae,M,F),M.onAfterShadow(i,M,g,y,G,ae,F)}}}else if(U.visible){let k=E(M,U,R,P);M.onBeforeShadow(i,M,g,y,G,k,null),i.renderBufferDirect(y,null,G,k,M,null),M.onAfterShadow(i,M,g,y,G,k,null)}}let L=M.children;for(let G=0,U=L.length;G<U;G++)S(L[G],g,y,R,A,P)}function w(M){M.target.removeEventListener("dispose",w);for(let y in c){let R=c[y],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function wx(i,e){function t(){let D=!1,K=new gt,ue=null,ge=new gt(0,0,0,0);return{setMask:function(Ee){ue!==Ee&&!D&&(i.colorMask(Ee,Ee,Ee,Ee),ue=Ee)},setLocked:function(Ee){D=Ee},setClear:function(Ee,Ae,qe,de,et){et===!0&&(Ee*=de,Ae*=de,qe*=de),K.set(Ee,Ae,qe,de),ge.equals(K)===!1&&(i.clearColor(Ee,Ae,qe,de),ge.copy(K))},reset:function(){D=!1,ue=null,ge.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,ue=null,ge=null,Ee=null;return{setReversed:function(Ae){if(K!==Ae){let qe=e.get("EXT_clip_control");Ae?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),K=Ae;let de=Ee;Ee=null,this.setClear(de)}},getReversed:function(){return K},setTest:function(Ae){Ae?le(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Ae){ue!==Ae&&!D&&(i.depthMask(Ae),ue=Ae)},setFunc:function(Ae){if(K&&(Ae=$u[Ae]),ge!==Ae){switch(Ae){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ae}},setLocked:function(Ae){D=Ae},setClear:function(Ae){Ee!==Ae&&(Ee=Ae,K&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){D=!1,ue=null,ge=null,Ee=null,K=!1}}}function s(){let D=!1,K=null,ue=null,ge=null,Ee=null,Ae=null,qe=null,de=null,et=null;return{setTest:function(He){D||(He?le(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(He){K!==He&&!D&&(i.stencilMask(He),K=He)},setFunc:function(He,Re,nt){(ue!==He||ge!==Re||Ee!==nt)&&(i.stencilFunc(He,Re,nt),ue=He,ge=Re,Ee=nt)},setOp:function(He,Re,nt){(Ae!==He||qe!==Re||de!==nt)&&(i.stencilOp(He,Re,nt),Ae=He,qe=Re,de=nt)},setLocked:function(He){D=He},setClear:function(He){et!==He&&(i.clearStencil(He),et=He)},reset:function(){D=!1,K=null,ue=null,ge=null,Ee=null,Ae=null,qe=null,de=null,et=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,f=[],x=null,m=!1,_=null,v=null,E=null,S=null,w=null,M=null,g=null,y=new Le(0,0,0),R=0,A=!1,P=null,N=null,L=null,G=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,O=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=O>=2);let W=null,ae={},me=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),V=new gt().fromArray(me),ie=new gt().fromArray(Te);function oe(D,K,ue,ge){let Ee=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(D,Ae),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ue;qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(K+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ae}let pe={};pe[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(Rs),fe(!1),Be(vc),le(i.CULL_FACE),se(ns);function le(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Q(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function we(D,K){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[D]===K?!1:(i.bindFramebuffer(D,K),u[D]=K,!0)}function re(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Z(D,K){let ue=f,ge=!1;if(D){ue=p.get(K),ue===void 0&&(ue=[],p.set(K,ue));let Ee=D.textures;if(ue.length!==Ee.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,qe=Ee.length;Ae<qe;Ae++)ue[Ae]=i.COLOR_ATTACHMENT0+Ae;ue.length=Ee.length,ge=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ue)}function Pe(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let J={[is]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};J[Mu]=i.MIN,J[Su]=i.MAX;let te={[bu]:i.ZERO,[Eu]:i.ONE,[Tu]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(D,K,ue,ge,Ee,Ae,qe,de,et,He){if(D===ns){m===!0&&(Q(i.BLEND),m=!1);return}if(m===!1&&(le(i.BLEND),m=!0),D!==xu){if(D!==_||He!==A){if((v!==is||w!==is)&&(i.blendEquation(i.FUNC_ADD),v=is,w=is),He)switch(D){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",D);break}E=null,S=null,M=null,g=null,y.set(0,0,0),R=0,_=D,A=He}return}Ee=Ee||K,Ae=Ae||ue,qe=qe||ge,(K!==v||Ee!==w)&&(i.blendEquationSeparate(J[K],J[Ee]),v=K,w=Ee),(ue!==E||ge!==S||Ae!==M||qe!==g)&&(i.blendFuncSeparate(te[ue],te[ge],te[Ae],te[qe]),E=ue,S=ge,M=Ae,g=qe),(de.equals(y)===!1||et!==R)&&(i.blendColor(de.r,de.g,de.b,et),y.copy(de),R=et),_=D,A=!1}function ye(D,K){D.side===Jt?Q(i.CULL_FACE):le(i.CULL_FACE);let ue=D.side===Gt;K&&(ue=!ue),fe(ue),D.blending===Ys&&D.transparent===!1?se(ns):se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ge=D.stencilWrite;o.setTest(ge),ge&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Je(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function Be(D){D!==mu?(le(i.CULL_FACE),D!==N&&(D===vc?i.cullFace(i.BACK):D===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),N=D}function Ne(D){D!==L&&(B&&i.lineWidth(D),L=D)}function Je(D,K,ue){D?(le(i.POLYGON_OFFSET_FILL),(G!==K||U!==ue)&&(G=K,U=ue,a.getReversed()&&(K=-K,ue=-ue),i.polygonOffset(K,ue))):Q(i.POLYGON_OFFSET_FILL)}function Qe(D){D?le(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function rt(D){D===void 0&&(D=i.TEXTURE0+k-1),W!==D&&(i.activeTexture(D),W=D)}function z(D,K,ue){ue===void 0&&(W===null?ue=i.TEXTURE0+k-1:ue=W);let ge=ae[ue];ge===void 0&&(ge={type:void 0,texture:void 0},ae[ue]=ge),(ge.type!==D||ge.texture!==K)&&(W!==ue&&(i.activeTexture(ue),W=ue),i.bindTexture(D,K||pe[D]),ge.type=D,ge.texture=K)}function It(){let D=ae[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function _e(){try{i.texSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function X(){try{i.texImage2D(...arguments)}catch(D){Xe("WebGLState:",D)}}function he(){try{i.texImage3D(...arguments)}catch(D){Xe("WebGLState:",D)}}function ne(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function xe(D,K){d[D]!==K&&(i.pixelStorei(D,K),d[D]=K)}function Me(D){V.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),V.copy(D))}function j(D){ie.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ie.copy(D))}function ee(D,K){let ue=c.get(K);ue===void 0&&(ue=new WeakMap,c.set(K,ue));let ge=ue.get(D);ge===void 0&&(ge=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,ge,ge),ue.set(D,ge))}function ve(D,K,ue){let Ee=c.get(K).get(D);l[Ee]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,ue),l[Ee]=ue)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,ae={},u={},l={},p=new WeakMap,f=[],x=null,m=!1,_=null,v=null,E=null,S=null,w=null,M=null,g=null,y=new Le(0,0,0),R=0,A=!1,P=null,N=null,L=null,G=null,U=null,V.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Q,bindFramebuffer:we,getBoundFramebuffer:re,drawBuffers:Z,useProgram:Pe,setBlending:se,setMaterial:ye,setFlipSided:fe,setCullFace:Be,setLineWidth:Ne,setPolygonOffset:Je,setScissorTest:Qe,activeTexture:rt,bindTexture:z,unbindTexture:It,compressedTexImage2D:je,compressedTexImage3D:pt,texImage2D:X,texImage3D:he,pixelStorei:xe,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:ve,texStorage2D:C,texStorage3D:b,texSubImage2D:_e,texSubImage3D:Mt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:We,scissor:Me,viewport:j,reset:De}}function Ax(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,d=new Set,u,p=new WeakMap,f=new Set,x=new FinalizationRegistry(C=>f.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,b){return m?new OffscreenCanvas(C,b):yr("canvas")}function v(C,b,X){let he=1,ne=We(C);if((ne.width>X||ne.height>X)&&(he=X/Math.max(ne.width,ne.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xe=Math.floor(he*ne.width),Me=Math.floor(he*ne.height);u===void 0&&(u=_(xe,Me));let j=b?_(xe,Me):u;return j.width=xe,j.height=Me,j.getContext("2d").drawImage(C,0,0,xe,Me),ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+xe+"x"+Me+")."),j}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function E(C){return C.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,b,X,he,ne,xe=!1){if(C!==null){if(i[C]!==void 0)return i[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;he&&(Me=e.get("EXT_texture_norm16"),Me||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&Me&&(j=Me.R16_EXT),X===i.SHORT&&Me&&(j=Me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),b===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&Me&&(j=Me.RG16_EXT),X===i.SHORT&&Me&&(j=Me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_SHORT&&Me&&(j=Me.RGB16_EXT),X===i.SHORT&&Me&&(j=Me.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let ee=xe?vr:lt.getTransfer(ne);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=ee===mt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Me&&(j=Me.RGBA16_EXT),X===i.SHORT&&Me&&(j=Me.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(C,b){let X;return C?b===null||b===Dn||b===ss?X=i.DEPTH24_STENCIL8:b===on?X=i.DEPTH32F_STENCIL8:b===Zs&&(X=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Dn||b===ss?X=i.DEPTH_COMPONENT24:b===on?X=i.DEPTH_COMPONENT32F:b===Zs&&(X=i.DEPTH_COMPONENT16),X}function y(C,b){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Tt&&C.minFilter!==qt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,f.add(b),x.register(C,b,b)}function A(C){let b=n.get(C).__ref;b!==void 0&&(f.delete(b),x.unregister(b))}function P(C){L(C.target)}function N(C){G(C.target)}function L(C){C.removeEventListener("dispose",P),A(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function G(C){C.removeEventListener("dispose",N),A(C),O(C)}function U(){for(let C of f){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):L(b))}f.clear(),d.clear()}function k(C){let b=n.get(C);if(b.__webglInit===void 0)return;let X=C.source,he=p.get(X);if(he){let ne=he[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&B(C),Object.keys(he).length===0&&p.delete(X)}n.remove(C)}function B(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let X=C.source,he=p.get(X);delete he[b.__cacheKey],a.memory.textures--}function O(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&L(X),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let xe=0;xe<b.__webglFramebuffer[ne].length;xe++)i.deleteFramebuffer(b.__webglFramebuffer[ne][xe]);else i.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[ne]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let he=C.textures;for(let ne=0,xe=he.length;ne<xe;ne++){let Me=n.get(he[ne]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(he[ne])}n.remove(C)}let F=0;function W(){F=0}function ae(){return F}function me(C){F=C}function Te(){let C=F;return C>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function V(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ie(C,b){let X=n.get(C);if(C.isVideoTexture&&Mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let he=C.image;if(he===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{se(X,C,b);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function oe(C,b){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){se(X,C,b);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function pe(C,b){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){se(X,C,b);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function le(C,b){let X=n.get(C);if(C.version>0&&X.__version!==C.version){ye(X,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let Q={[Pn]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},we={[Tt]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Bu]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},re={[Vu]:i.NEVER,[Gc]:i.ALWAYS,[ku]:i.LESS,[zc]:i.LEQUAL,[Wu]:i.EQUAL,[Hc]:i.GEQUAL,[Xu]:i.GREATER,[qu]:i.NOTEQUAL};function Z(C,b){let X=b.magFilter,he=b.minFilter;if(b.type===on&&b.format!==Hn&&b.format!==Yn&&e.has("OES_texture_float_linear")===!1&&((X!==Tt||he!==Tt&&he!==Co)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Tt,he=he!==Tt&&he!==qt&&b.mipmaps.length>0?Co:Tt),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,we[X]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,we[he]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tt||b.minFilter!==Lc&&b.minFilter!==oi||b.type===on&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(C,b){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P),R(b));let he=b.source,ne=p.get(he);ne===void 0&&(ne={},p.set(he,ne));let xe=V(b);if(xe!==C.__cacheKey){ne[xe]===void 0&&(ne[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[xe].usedTimes++;let Me=ne[C.__cacheKey];Me!==void 0&&(ne[C.__cacheKey].usedTimes--,Me.usedTimes===0&&B(b)),C.__cacheKey=xe,C.__webglTexture=ne[xe].texture}return X}function J(C,b,X){return Math.floor(Math.floor(C/X)/b)}function te(C,b,X,he){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,he,b.data);else{xe.sort((De,D)=>De.start-D.start);let Me=0;for(let De=1;De<xe.length;De++){let D=xe[Me],K=xe[De],ue=D.start+D.count,ge=J(K.start,b.width,4),Ee=J(D.start,b.width,4);K.start<=ue+1&&ge===Ee&&J(K.start+K.count-1,b.width,4)===ge?D.count=Math.max(D.count,K.start+K.count-D.start):(++Me,xe[Me]=K)}xe.length=Me+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let De=0,D=xe.length;De<D;De++){let K=xe[De],ue=Math.floor(K.start/4),ge=Math.ceil(K.count/4),Ee=ue%b.width,Ae=Math.floor(ue/b.width),qe=ge,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ae,qe,de,X,he,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function se(C,b,X){let he=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(he=i.TEXTURE_3D);let ne=Pe(C,b),xe=b.source;t.bindTexture(he,C.__webglTexture,i.TEXTURE0+X);let Me=n.get(xe);if(xe.version!==Me.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let de=lt.getPrimaries(lt.workingColorSpace),et=b.colorSpace===li?null:lt.getPrimaries(b.colorSpace),He=b.colorSpace===li||de===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=v(b.image,!1,s.maxTextureSize);ee=Ge(b,ee);let ve=r.convert(b.format,b.colorSpace),De=r.convert(b.type),D=M(b.internalFormat,ve,De,b.normalized,b.colorSpace,b.isVideoTexture);Z(he,b);let K,ue=b.mipmaps,ge=b.isVideoTexture!==!0,Ee=Me.__version===void 0||ne===!0,Ae=xe.dataReady,qe=y(b,ee);if(b.isDepthTexture)D=g(b.format===Yn,b.type),Ee&&(ge?t.texStorage2D(i.TEXTURE_2D,1,D,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,D,ee.width,ee.height,0,ve,De,null));else if(b.isDataTexture)if(ue.length>0){ge&&Ee&&t.texStorage2D(i.TEXTURE_2D,qe,D,ue[0].width,ue[0].height);for(let de=0,et=ue.length;de<et;de++)K=ue[de],ge?Ae&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,ve,De,K.data):t.texImage2D(i.TEXTURE_2D,de,D,K.width,K.height,0,ve,De,K.data);b.generateMipmaps=!1}else ge?(Ee&&t.texStorage2D(i.TEXTURE_2D,qe,D,ee.width,ee.height),Ae&&te(b,ee,ve,De)):t.texImage2D(i.TEXTURE_2D,0,D,ee.width,ee.height,0,ve,De,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ge&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,D,ue[0].width,ue[0].height,ee.depth);for(let de=0,et=ue.length;de<et;de++)if(K=ue[de],b.format!==Un)if(ve!==null)if(ge){if(Ae)if(b.layerUpdates.size>0){let He=Kc(K.width,K.height,b.format,b.type);for(let Re of b.layerUpdates){let nt=K.data.subarray(Re*He/K.data.BYTES_PER_ELEMENT,(Re+1)*He/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Re,K.width,K.height,1,ve,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,K.width,K.height,ee.depth,ve,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,D,K.width,K.height,ee.depth,0,K.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,K.width,K.height,ee.depth,ve,De,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,D,K.width,K.height,ee.depth,0,ve,De,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ge&&Ee&&t.texStorage2D(i.TEXTURE_2D,qe,D,ue[0].width,ue[0].height);for(let de=0,et=ue.length;de<et;de++)K=ue[de],b.format!==Un?ve!==null?ge?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,ve,K.data):t.compressedTexImage2D(i.TEXTURE_2D,de,D,K.width,K.height,0,K.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ae&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,K.width,K.height,ve,De,K.data):t.texImage2D(i.TEXTURE_2D,de,D,K.width,K.height,0,ve,De,K.data)}else if(b.isDataArrayTexture)if(ge){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,D,ee.width,ee.height,ee.depth),Ae)if(b.layerUpdates.size>0){let de=Kc(ee.width,ee.height,b.format,b.type);for(let et of b.layerUpdates){let He=ee.data.subarray(et*de/ee.data.BYTES_PER_ELEMENT,(et+1)*de/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ee.width,ee.height,1,ve,De,He)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,De,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,ve,De,ee.data);else if(b.isData3DTexture)ge?(Ee&&t.texStorage3D(i.TEXTURE_3D,qe,D,ee.width,ee.height,ee.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,De,ee.data)):t.texImage3D(i.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,ve,De,ee.data);else if(b.isFramebufferTexture){if(Ee)if(ge)t.texStorage2D(i.TEXTURE_2D,qe,D,ee.width,ee.height);else{let de=ee.width,et=ee.height;for(let He=0;He<qe;He++)t.texImage2D(i.TEXTURE_2D,He,D,de,et,0,ve,De,null),de>>=1,et>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==de){de.appendChild(ee),d.add(b),de.onpaint=nt=>{let Ot=nt.changedElements;for(let En of d)Ot.includes(En.image)&&(En.needsUpdate=!0)},de.requestPaint();return}let et;try{et=de.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;de.requestPaint();return}let He=Math.ceil(et.width),Re=Math.ceil(et.height);if(He===0||Re===0)return;(Ee||C.__width!==He||C.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=He,C.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:He,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ge&&Ee){let de=We(ue[0]);t.texStorage2D(i.TEXTURE_2D,qe,D,de.width,de.height)}for(let de=0,et=ue.length;de<et;de++)K=ue[de],ge?Ae&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ve,De,K):t.texImage2D(i.TEXTURE_2D,de,D,ve,De,K);b.generateMipmaps=!1}else if(ge){if(Ee){let de=We(ee);t.texStorage2D(i.TEXTURE_2D,qe,D,de.width,de.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,De,ee)}else t.texImage2D(i.TEXTURE_2D,0,D,ve,De,ee);E(b)&&b.mipmapsAutoUpdate===!0&&S(he),Me.__version=xe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ye(C,b,X){if(b.image.length!==6)return;let he=Pe(C,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let xe=n.get(ne);if(ne.version!==xe.__version||he===!0){t.activeTexture(i.TEXTURE0+X);let Me=lt.getPrimaries(lt.workingColorSpace),j=b.colorSpace===li?null:lt.getPrimaries(b.colorSpace),ee=b.colorSpace===li||Me===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=b.isCompressedTexture||b.image[0].isCompressedTexture,De=b.image[0]&&b.image[0].isDataTexture,D=[];for(let Re=0;Re<6;Re++)!ve&&!De?D[Re]=v(b.image[Re],!0,s.maxCubemapSize):D[Re]=De?b.image[Re].image:b.image[Re],D[Re]=Ge(b,D[Re]);let K=D[0],ue=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),Ee=M(b.internalFormat,ue,ge,b.normalized,b.colorSpace),Ae=b.isVideoTexture!==!0,qe=xe.__version===void 0||he===!0,de=ne.dataReady,et=y(b,K);Z(i.TEXTURE_CUBE_MAP,b);let He;if(b.isDepthTexture){if(Ee=g(b.format===Yn,b.type),qe)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,K.width,K.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,K.width,K.height,0,ue,ge,null)}else if(ve){Ae&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Ee,K.width,K.height);for(let Re=0;Re<6;Re++){He=D[Re].mipmaps;for(let nt=0;nt<He.length;nt++){let Ot=He[nt];b.format!==Un?ue!==null?Ae?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Ot.width,Ot.height,ue,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,Ee,Ot.width,Ot.height,0,Ot.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Ot.width,Ot.height,ue,ge,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,Ee,Ot.width,Ot.height,0,ue,ge,Ot.data)}}}else{if(He=b.mipmaps,Ae&&qe){He.length>0&&et++;let Re=We(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Ee,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(De){Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,D[Re].width,D[Re].height,ue,ge,D[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,D[Re].width,D[Re].height,0,ue,ge,D[Re].data);for(let nt=0;nt<He.length;nt++){let En=He[nt].image[Re].image;Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,En.width,En.height,ue,ge,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,Ee,En.width,En.height,0,ue,ge,En.data)}}else{Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ue,ge,D[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ee,ue,ge,D[Re]);for(let nt=0;nt<He.length;nt++){let Ot=He[nt];Ae?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,ue,ge,Ot.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,Ee,ue,ge,Ot.image[Re])}}}E(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),xe.__version=ne.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function fe(C,b,X,he,ne,xe){let Me=r.convert(X.format,X.colorSpace),j=r.convert(X.type),ee=M(X.internalFormat,Me,j,X.normalized,X.colorSpace),ve=n.get(b),De=n.get(X);if(De.__renderTarget=b,!ve.__hasExternalTextures){let D=Math.max(1,b.width>>xe),K=Math.max(1,b.height>>xe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,xe,ee,D,K,b.depth,0,Me,j,null):t.texImage2D(ne,xe,ee,D,K,0,Me,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ne,De.__webglTexture,0,pt(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ne,De.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(C,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let he=b.depthTexture,ne=he&&he.isDepthTexture?he.type:null,xe=g(b.stencilBuffer,ne),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(b),xe,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{let he=b.textures;for(let ne=0;ne<he.length;ne++){let xe=he[ne],Me=r.convert(xe.format,xe.colorSpace),j=r.convert(xe.type),ee=M(xe.internalFormat,Me,j,xe.normalized,xe.colorSpace);_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(b),ee,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(b),ee,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ee,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(C,b,X){let he=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(b.depthTexture);ne.__renderTarget=b;let xe=he?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),he?le(b.depthTexture,0):ie(b.depthTexture,0);let Me=ne.__webglTexture,j=pt(b),ee=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ve=b.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Hn)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ee,Me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ee,Me,0);else if(b.depthTexture.format===Yn)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ee,Me,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ee,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(C){let b=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),he){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",ne)};he.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=he}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let he=0;he<6;he++)Ne(b.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?Ne(b.__webglFramebuffer[0],C,0):Ne(b.__webglFramebuffer,C,0);else if(X){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=i.createRenderbuffer(),Be(b.__webglDepthbuffer[he],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Be(b.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(C,b,X){let he=n.get(C);b!==void 0&&fe(he.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Je(C)}function rt(C){let b=C.texture,X=n.get(C),he=n.get(b);C.addEventListener("dispose",N),R(C);let ne=C.textures,xe=C.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=b.version,a.memory.textures++),xe){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let ee=0;ee<b.mipmaps.length;ee++)X.__webglFramebuffer[j][ee]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Me)for(let j=0,ee=ne.length;j<ee;j++){let ve=n.get(ne[j]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&_e(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let ee=ne[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let ve=r.convert(ee.format,ee.colorSpace),De=r.convert(ee.type),D=M(ee.internalFormat,ve,De,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),K=pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Z(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)fe(X.__webglFramebuffer[j][ee],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else fe(X.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let j=0,ee=ne.length;j<ee;j++){let ve=ne[j],De=n.get(ve),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,De.__webglTexture),Z(D,ve),fe(X.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+j,D,0),E(ve)&&S(D)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,he.__webglTexture),Z(j,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)fe(X.__webglFramebuffer[ee],C,b,i.COLOR_ATTACHMENT0,j,ee);else fe(X.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,j,0);E(b)?S(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Je(C)}function z(C){let b=C.textures;for(let X=0,he=b.length;X<he;X++){let ne=b[X];if(E(ne)&&ne.mipmapsAutoUpdate===!0){let xe=w(C),Me=n.get(ne).__webglTexture;t.bindTexture(xe,Me),S(xe),t.unbindTexture()}}}let It=[];function je(C){if(C.samples>0){if(_e(C)===!1){let b=C.textures,X=C.width,he=C.height,ne=i.COLOR_BUFFER_BIT,xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),j=b.length>1;if(j)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let De=n.get(b[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,X,he,0,0,X,he,ne,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&It.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let De=n.get(b[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pt(C){return Math.min(s.maxSamples,C.samples)}function _e(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Mt(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Ge(C,b){let X=C.colorSpace,he=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==xr&&X!==li&&(lt.getTransfer(X)===mt?(he!==Un||ne!==cn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",X)),b}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=W,this.getTextureUnits=ae,this.setTextureUnits=me,this.setTexture2D=ie,this.setTexture2DArray=oe,this.setTexture3D=pe,this.setTextureCube=le,this.rebindTextures=Qe,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=_e,this.dispose=U}function Rx(i,e){function t(n,s=li){let r,a=lt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===Un)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===Yr||n===Zr||n===Jr||n===$r)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===Ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Vo||n===ko||n===Wo||n===Xo||n===Kr||n===qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Vo)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Kr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===el)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Qr||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:Cx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new oh,_={},v=t.getContextAttributes(),E=null,S=null,w=[],M=[],g=new ce,y=null,R=null,A=new Dt;A.viewport=new gt;let P=new Dt;P.viewport=new gt;let N=[A,P],L=new Ro,G=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ie=w[V];return ie===void 0&&(ie=new Ps,w[V]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(V){let ie=w[V];return ie===void 0&&(ie=new Ps,w[V]=ie),ie.getGripSpace()},this.getHand=function(V){let ie=w[V];return ie===void 0&&(ie=new Ps,w[V]=ie),ie.getHandSpace()};function k(V){let ie=M.indexOf(V.inputSource);if(ie===-1)return;let oe=w[ie];oe!==void 0&&(oe.update(V.inputSource,V.frame,c||a),oe.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",O);for(let V=0;V<w.length;V++){let ie=M[V];ie!==null&&(M[V]=null,w[V].disconnect(ie))}G=null,U=null,m.reset();for(let V in _)delete _[V];if(e.setRenderTarget(E),p=null,u=null,d=null,s=null,S=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,pe=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Yn:Hn,pe=v.stencil?ss:Dn);let Q={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Q),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new fn(u.textureWidth,u.textureHeight,{format:Un,type:cn,depthTexture:new ii(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new fn(p.framebufferWidth,p.framebufferHeight,{format:Un,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(V){for(let ie=0;ie<V.removed.length;ie++){let oe=V.removed[ie],pe=M.indexOf(oe);pe>=0&&(M[pe]=null,w[pe].disconnect(oe))}for(let ie=0;ie<V.added.length;ie++){let oe=V.added[ie],pe=M.indexOf(oe);if(pe===-1){for(let Q=0;Q<w.length;Q++)if(Q>=M.length){M.push(oe),pe=Q;break}else if(M[Q]===null){M[Q]=oe,pe=Q;break}if(pe===-1)break}let le=w[pe];le&&le.connect(oe)}}function F(V,ie){ie===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ie.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ie=V.near,oe=V.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),L.near=P.near=A.near=ie,L.far=P.far=A.far=oe,(G!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,U=L.far),L.layers.mask=V.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let pe=V.parent,le=L.cameras;F(L,pe);for(let Q=0;Q<le.length;Q++)F(le[Q],pe);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),W(V,L,pe)};function W(V,ie,oe){oe===null?V.matrix.copy(ie.matrixWorld):(V.matrix.copy(oe.matrixWorld),V.matrix.invert(),V.matrix.multiply(ie.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ie.projectionMatrix),V.projectionMatrixInverse.copy(ie.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Gi*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(V){return _[V]};let ae=null;function me(V,ie){if(h=ie.getViewerPose(c||a),f=ie,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let pe=!1;oe.length!==L.cameras.length&&(L.cameras.length=0,pe=!0);for(let re=0;re<oe.length;re++){let Z=oe[re],Pe=null;if(p!==null)Pe=p.getViewport(Z);else{let te=d.getViewSubImage(u,Z);Pe=te.viewport,re===0&&(e.setRenderTargetTextures(S,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(S))}let J=N[re];J===void 0&&(J=new Dt,J.layers.enable(re),J.viewport=new gt,N[re]=J),J.matrix.fromArray(Z.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Z.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),re===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),pe===!0&&L.cameras.push(J)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let re=d.getDepthInformation(oe[0]);re&&re.isValid&&re.texture&&m.init(re,s.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let re=0;re<oe.length;re++){let Z=oe[re].camera;if(Z){let Pe=_[Z];Pe||(Pe=new Pr,_[Z]=Pe);let J=d.getCameraImage(Z);Pe.sourceTexture=J}}}}for(let oe=0;oe<w.length;oe++){let pe=M[oe],le=w[oe];pe!==null&&le!==void 0&&le.update(pe,ie,c||a)}ae&&ae(V,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),f=null}let Te=new Ad;Te.setAnimationLoop(me),this.setAnimationLoop=function(V){ae=V},this.dispose=function(){}}},Px=new ct,Od=new $e;Od.set(-1,0,0,0,1,0,0,0,1);function Lx(i,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Zc(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,v,E,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&p(m,_,S)):_.isMeshMatcapMaterial?(r(m,_),f(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),x(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,v,E):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Gt&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Gt&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=e.get(_),E=v.envMap,S=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Od),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,E){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=E*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Gt&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let v=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dx(i,e,t,n){let s={},r={};function a(v,E){let S=E.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,E){let S=s[v.id];S===void 0&&(f(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let w=E.program;n.updateUBOMapping(v,w);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let E=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],S=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,g=S.length;M<g;M++){let y=S[M];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)h(y[R],M,R,w);else h(y,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,S,w){if(u(v,E,S,w)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let R=0;R<g.length;R++){let A=g[R],P=x(A,!0);d(A,v.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function u(v,E,S,w){let M=v.value,g=E+"_"+S;if(Array.isArray(M)){w[g]===void 0&&(w[g]=[]);let y=w[g],R=!1;for(let A=0;A<M.length;A++)p(M[A],y,A)===!0&&(R=!0);return R}return p(M,w,g)}function p(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let w=E[S];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function f(v){let E=v.uniforms,S=0,w=16;for(let g=0,y=E.length;g<y;g++){let R=Array.isArray(E[g])?E[g]:[E[g]];for(let A=0,P=R.length;A<P;A++){let N=R[A],L=Array.isArray(N.value)?N.value:[N.value],G=Array.isArray(E[g])||Array.isArray(N.value),U=S;for(let B=0,O=L.length;B<O;B++){let F=L[B],W=x(F,G),ae=S%w,me=ae%W.boundary,Te=ae+me;S+=me,Te!==0&&w-Te<W.storage&&(S+=w-Te),B===0&&(U=S),S+=W.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((S-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let M=S%w;return M>0&&(S+=w-M),v.__size=S,v.__cache={},this}function x(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:_}}var Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function Ux(){return Zn===null&&(Zn=new wr(Nx,16,16,Ti,Nn),Zn.name="DFG_LUT",Zn.minFilter=qt,Zn.magFilter=qt,Zn.wrapS=zn,Zn.wrapT=zn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var wi=class{constructor(e={}){let{canvas:t=Yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=cn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=p,m=new Set([Fo,Uo,No]),_=new Set([cn,Dn,Zs,ss,Po,Lo]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,g=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,L=null,G=null,U=null;this._outputColorSpace=xt;let k=0,B=0,O=null,F=-1,W=null,ae=new gt,me=new gt,Te=null,V=new Le(0),ie=0,oe=t.width,pe=t.height,le=1,Q=null,we=null,re=new gt(0,0,oe,pe),Z=new gt(0,0,oe,pe),Pe=!1,J=new mi,te=new so,se=!1,ye=!1,fe=new ct,Be=new I,Ne=new gt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function rt(){return O===null?le:1}let z=n;function It(T,H){return t.getContext(T,H)}let je,pt,_e,Mt,Ge,We,C,b,X,he,ne,xe,Me,j,ee,ve,De,D,K,ue,ge,Ee,Ae;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Re,!1),z===null){let H="webgl2";if(z=It(H,T),z===null)throw It(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(T){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Xe("WebGLRenderer: "+T.message),T}function qe(){je=new q0(z),je.init(),ge=new Rx(z,je),pt=new U0(z,je,e,ge),_e=new wx(z,je),pt.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),L=z.createFramebuffer(),G=z.createFramebuffer(),U=z.createFramebuffer(),Mt=new J0(z),Ge=new dx,We=new Ax(z,je,_e,Ge,pt,ge,Mt),C=new X0(A),b=new Zp(z),Ee=new D0(z,b),X=new Y0(z,b,Mt,Ee),he=new K0(z,X,b,Ee,Mt),D=new $0(z,pt,We),ee=new F0(Ge),ne=new ux(A,C,je,pt,Ee,ee),xe=new Lx(A,Ge),Me=new px,j=new yx(je),De=new L0(A,C,_e,he,f,l),ve=new Tx(A,he,pt),Ae=new Dx(z,Mt,pt,_e),K=new N0(z,je,Mt),ue=new Z0(z,je,Mt),Mt.programs=ne.programs,A.capabilities=pt,A.extensions=je,A.properties=Ge,A.renderLists=Me,A.shadowMap=ve,A.state=_e,A.info=Mt}x!==cn&&(R=new j0(x,t.width,t.height,o,s,r));let de=new lh(A,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T===void 0||T===le||(le=T,this.setSize(oe,pe,!1))},this.getSize=function(T){return T.set(oe,pe)},this.setSize=function(T,H,$=!0){if(de.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=T,pe=H,t.width=Math.floor(T*le),t.height=Math.floor(H*le),$===!0&&(t.style.width=T+"px",t.style.height=H+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(oe*le,pe*le).floor()},this.setDrawingBufferSize=function(T,H,$){oe=T,pe=H,le=$,t.width=Math.floor(T*$),t.height=Math.floor(H*$),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(x===cn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ae)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,H,$,q){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,H,$,q),_e.viewport(ae.copy(re).multiplyScalar(rt()).round())},this.getScissor=function(T){return T.copy(Z)},this.setScissor=function(T,H,$,q){T.isVector4?Z.set(T.x,T.y,T.z,T.w):Z.set(T,H,$,q),_e.scissor(me.copy(Z).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(T){_e.setScissorTest(Pe=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){we=T},this.getClearColor=function(T){return T.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,$=!0){let q=0;if(T){let Y=!1;if(O!==null){let Se=O.texture.format;Y=m.has(Se)}if(Y){let Se=O.texture.type,Ue=_.has(Se),be=De.getClearColor(),Ie=De.getClearAlpha(),Ve=be.r,Ye=be.g,ot=be.b;Ue?(v[0]=Ve,v[1]=Ye,v[2]=ot,v[3]=Ie,z.clearBufferuiv(z.COLOR,0,v)):(E[0]=Ve,E[1]=Ye,E[2]=ot,E[3]=Ie,z.clearBufferiv(z.COLOR,0,E))}else q|=z.COLOR_BUFFER_BIT}H&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),R!==null&&R.dispose(),De.dispose(),Me.dispose(),j.dispose(),We.dispose(),Ge.dispose(),C.dispose(),he.dispose(),X.dispose(),Ee.dispose(),Ae.dispose(),ne.dispose(),de.dispose(),de.removeEventListener("sessionstart",mh),de.removeEventListener("sessionend",gh),Li.stop()};function et(T){T.preventDefault(),Mr("WebGLRenderer: Context Lost."),P=!0}function He(){Mr("WebGLRenderer: Context Restored."),P=!1;let T=Mt.autoReset,H=ve.enabled,$=ve.autoUpdate,q=ve.needsUpdate,Y=ve.type;qe(),Mt.autoReset=T,ve.enabled=H,ve.autoUpdate=$,ve.needsUpdate=q,ve.type=Y}function Re(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let H=T.target;H.removeEventListener("dispose",nt),Ot(H)}function Ot(T){En(T),Ge.remove(T)}function En(T){let H=Ge.get(T).programs;H!==void 0&&(H.forEach(function($){ne.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,$,q,Y,Se){H===null&&(H=Je);let Ue=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,be=uf(T,H,$,q,Y);_e.setMaterial(q,Ue);let Ie=$.index,Ve=1;if(q.wireframe===!0){if(Ie=X.getWireframeAttribute($),Ie===void 0)return;Ve=2}let Ye=$.drawRange,ot=$.attributes.position,ze=Ye.start*Ve,at=(Ye.start+Ye.count)*Ve;Se!==null&&(ze=Math.max(ze,Se.start*Ve),at=Math.min(at,(Se.start+Se.count)*Ve)),Ie!==null?(ze=Math.max(ze,0),at=Math.min(at,Ie.count)):ot!=null&&(ze=Math.max(ze,0),at=Math.min(at,ot.count));let Lt=at-ze;if(Lt<0||Lt===1/0)return;Ee.setup(Y,q,be,$,Ie);let vt,_t=K;if(Ie!==null&&(vt=b.get(Ie),_t=ue,_t.setIndex(vt)),Y.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*rt()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(Y.isLine){let $t=q.linewidth;$t===void 0&&($t=1),_e.setLineWidth($t*rt()),Y.isLineSegments?_t.setMode(z.LINES):Y.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else Y.isPoints?_t.setMode(z.POINTS):Y.isSprite&&_t.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(je.get("WEBGL_multi_draw"))_t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let $t=Y._multiDrawStarts,Fe=Y._multiDrawCounts,sn=Y._multiDrawCount,ft=Ie?b.get(Ie).bytesPerElement:1,Di=Ge.get(q).currentProgram.getUniforms();for(let Kt=0;Kt<sn;Kt++)Di.setValue(z,"_gl_DrawID",Kt),_t.render($t[Kt]/ft,Fe[Kt])}else if(Y.isInstancedMesh)_t.renderInstances(ze,Lt,Y.count);else if($.isInstancedBufferGeometry){let $t=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,$t);_t.renderInstances(ze,Lt,Fe)}else _t.render(ze,Lt)};function ph(T,H,$,q){N!==null&&T.isNodeMaterial&&N.setObject(q,T),se===!0&&ee.setState(T,$,!1),T.transparent===!0&&T.side===Jt&&T.forceSinglePass===!1?(T.side=Gt,T.needsUpdate=!0,tr(T,H,q),T.side=Si,T.needsUpdate=!0,tr(T,H,q),T.side=Jt):tr(T,H,q)}this.compile=function(T,H,$=null){$===null&&($=T),N!==null&&N.renderStart(T,H,$),M=j.get($),M.init(H),y.push(M),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),T!==$&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),ye=this.localClippingEnabled,se=ee.init(this.clippingPlanes,ye),se===!0&&ee.setGlobalState(this.clippingPlanes,H),N!==null&&ve.render(M.state.shadowsArray,$,H);let q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Se=Y.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){let be=Se[Ue];ph(be,$,H,Y),q.add(be)}else ph(Se,$,H,Y),q.add(Se)}),M=y.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(T,H,$=null){let q=this.compile(T,H,$);return new Promise(Y=>{function Se(){if(q.forEach(function(Ue){let Ie=Ge.get(Ue).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(Ue)}),q.size===0){Y(T);return}setTimeout(Se,10)}je.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Il=null;function cf(T){Il&&Il(T)}function mh(){Li.stop()}function gh(){Li.start()}let Li=new Ad;Li.setAnimationLoop(cf),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(T){Il=T,de.setAnimationLoop(T),T===null?Li.stop():Li.start()},de.addEventListener("sessionstart",mh),de.addEventListener("sessionend",gh),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(T,H);let $=de.enabled===!0&&de.isPresenting===!0,q=R!==null&&(O===null||$)&&R.begin(A,O);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(H),H=de.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,H,O),M=j.get(T,y.length),M.init(H),M.state.textureUnits=We.getTextureUnits(),y.push(M),fe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?te.setFromArrayCamera(H):J.setFromProjectionMatrix(fe,vn,H.reversedDepth),ye=this.localClippingEnabled,se=ee.init(this.clippingPlanes,ye),w=Me.get(T,g.length),w.init(),g.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ue=A.xr.getDepthSensingMesh();Ue!==null&&Pl(Ue,H,-1/0,A.sortObjects)}Pl(T,H,0,A.sortObjects),w.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Q,we),Qe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Qe&&De.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),se===!0&&ee.beginShadows();let Y=M.state.shadowsArray;if(ve.render(Y,T,H),se===!0&&ee.endShadows(),(q&&R.hasRenderPass())===!1){let Ue=w.opaque,be=w.transmissive;if(M.setupLights(),H.isArrayCamera){let Ie=H.cameras;if(be.length>0)for(let Ve=0,Ye=Ie.length;Ve<Ye;Ve++){let ot=Ie[Ve];xh(Ue,be,T,ot)}Qe&&De.render(T);for(let Ve=0,Ye=Ie.length;Ve<Ye;Ve++){let ot=Ie[Ve];_h(w,T,ot,ot.viewport)}}else be.length>0&&xh(Ue,be,T,H),Qe&&De.render(T),_h(w,T,H)}O!==null&&B===0&&(We.updateMultisampleRenderTarget(O),We.updateRenderTargetMipmap(O)),q&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,H),Ee.resetDefaultState(),F=-1,W=null,y.pop(),y.length>0?(M=y[y.length-1],We.setTextureUnits(M.state.textureUnits),se===!0&&ee.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,N!==null&&N.renderEnd()};function Pl(T,H,$,q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ue=H.isArrayCamera?te:J;if(!T.frustumCulled||T.intersectsFrustum(Ue)){q&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(fe);let be=he.update(T),Ie=T.material;Ie.visible&&w.push(T,be,Ie,$,Ne.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Ue=H.isArrayCamera?te:J;if(!T.frustumCulled||T.intersectsFrustum(Ue)){let be=he.update(T),Ie=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ne.copy(be.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(fe)),Array.isArray(Ie)){let Ve=be.groups;for(let Ye=0,ot=Ve.length;Ye<ot;Ye++){let ze=Ve[Ye],at=Ie[ze.materialIndex];at&&at.visible&&w.push(T,be,at,$,Ne.z,ze,H)}}else Ie.visible&&w.push(T,be,Ie,$,Ne.z,null,H)}}}let Se=T.children;for(let Ue=0,be=Se.length;Ue<be;Ue++)Pl(Se[Ue],H,$,q)}function _h(T,H,$,q){let{opaque:Y,transmissive:Se,transparent:Ue}=T;M.setupLightsView($),se===!0&&ee.setGlobalState(A.clippingPlanes,$),q&&_e.viewport(ae.copy(q)),Y.length>0&&oa(Y,H,$),Se.length>0&&oa(Se,H,$),Ue.length>0&&oa(Ue,H,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function xh(T,H,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let ze=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new fn(1,1,{generateMipmaps:!0,type:ze?Nn:cn,minFilter:oi,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Se=M.state.transmissionRenderTarget[q.id],Ue=q.viewport||ae;Se.setSize(Ue.z*A.transmissionResolutionScale,Ue.w*A.transmissionResolutionScale);let be=A.getRenderTarget(),Ie=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(V),ie=A.getClearAlpha(),ie<1&&A.setClearColor(16777215,.5),A.clear(),Qe&&De.render($);let Ye=A.toneMapping;A.toneMapping=qn;let ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),se===!0&&ee.setGlobalState(A.clippingPlanes,q),oa(T,$,q),We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se),je.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let at=0,Lt=H.length;at<Lt;at++){let vt=H[at],{object:_t,geometry:$t,material:Fe,group:sn}=vt;if(Fe.side===Jt&&_t.layers.test(q.layers)){let ft=Fe.side;Fe.side=Gt,Fe.needsUpdate=!0,vh(_t,$,q,$t,Fe,sn),Fe.side=ft,Fe.needsUpdate=!0,ze=!0}}ze===!0&&(We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se))}A.setRenderTarget(be,Ie,Ve),A.setClearColor(V,ie),ot!==void 0&&(q.viewport=ot),A.toneMapping=Ye}function oa(T,H,$){let q=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,Se=T.length;Y<Se;Y++){let Ue=T[Y],{object:be,geometry:Ie,group:Ve}=Ue,Ye=Ue.material;Ye.allowOverride===!0&&q!==null&&(Ye=q),be.layers.test($.layers)&&vh(be,H,$,Ie,Ye,Ve)}}function vh(T,H,$,q,Y,Se){N!==null&&Y.isNodeMaterial&&N.setObject(T,Y),T.onBeforeRender(A,H,$,q,Y,Se),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(A,H,$,q,T,Se),Y.transparent===!0&&Y.side===Jt&&Y.forceSinglePass===!1?(Y.side=Gt,Y.needsUpdate=!0,A.renderBufferDirect($,H,q,Y,T,Se),Y.side=Si,Y.needsUpdate=!0,A.renderBufferDirect($,H,q,Y,T,Se),Y.side=Jt):A.renderBufferDirect($,H,q,Y,T,Se),T.onAfterRender(A,H,$,q,Y,Se)}function yh(T){let H=0;for(let $ of T)$.texture!==null&&H++;return H}function tr(T,H,$){H.isScene!==!0&&(H=Je);let q=Ge.get(T),Y=M.state.lights,Se=M.state.shadowsArray,Ue=Y.state.version,be=ne.getParameters(T,Y.state,Se,H,$,M.state.lightProbeGridArray),Ie=ne.getProgramCacheKey(be),Ve=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=C.get(T.envMap||q.environment,Ye),q.envMapRotation=q.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",nt),Ve=new Map,q.programs=Ve,q.programVariants=new Map);let ot=Ve.get(Ie);if(ot!==void 0){if(q.currentProgram===ot&&q.lightsStateVersion===Ue)return Sh(T,be),ot}else be.uniforms=ne.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,$,be),T.onBeforeCompile(be,A),ot=ne.acquireProgram(be,Ie),Ve.set(Ie,ot),q.uniforms=be.uniforms;let ze=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=ee.uniform),Sh(T,be),q.needsLights=ff(T),q.lightsStateVersion=Ue,q.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.sunLights.value=Y.state.sun,ze.sunLightShadows.value=Y.state.sunShadow,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.sunShadowMatrix.value=Y.state.sunShadowMatrix,ze.sunShadowCascade.value=Y.state.sunShadowCascade,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=yh(M.state.lightProbeGridArray),q.currentProgram=ot,q.uniformsList=null,ot}function hf(T,H,$,q,Y){let Se=Ge.get(T),Ue=Se.currentProgram.id+","+q+","+Y,be=Se.programVariants.get(Ue);return be===void 0?(be=tr(T,H,$),Se.programVariants.set(Ue,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=q,Se.toneMapping=Y),be}function Mh(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Js.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Sh(T,H){let $=Ge.get(T);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function uf(T,H,$,q,Y){H.isScene!==!0&&(H=Je),We.resetTextureUnits();let Se=H.fog,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,be=O===null?A.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:lt.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ve=C.get(q.envMap||Ue,Ie),Ye=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ot=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ze=!!$.morphAttributes.position,at=!!$.morphAttributes.normal,Lt=!!$.morphAttributes.color,vt=qn;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(vt=A.toneMapping);let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,$t=_t!==void 0?_t.length:0,Fe=Ge.get(q),sn=M.state.lights;if(se===!0&&(ye===!0||T!==W)){let St=T===W&&q.id===F;ee.setState(q,T,St)}let ft=!1,Di=!1;q.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==sn.state.version||Y.isBatchedMesh&&Fe.batching===!1||!Y.isBatchedMesh&&Fe.batching===!0||Y.isBatchedMesh&&Fe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Fe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Fe.instancing===!1||!Y.isInstancedMesh&&Fe.instancing===!0||Y.isSkinnedMesh&&Fe.skinning===!1||!Y.isSkinnedMesh&&Fe.skinning===!0||Y.isInstancedMesh&&Fe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Fe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Fe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Fe.instancingMorph===!1&&Y.morphTexture!==null||Fe.envMap!==Ve||q.fog===!0&&Fe.fog!==Se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ee.numPlanes||Fe.numIntersection!==ee.numIntersection)||Fe.vertexAlphas!==Ye||Fe.vertexTangents!==ot||Fe.morphTargets!==ze||Fe.morphNormals!==at||Fe.morphColors!==Lt||Fe.morphTargetsCount!==$t||Fe.numLightProbeGrids!==yh(M.state.lightProbeGridArray)?ft=!0:(Fe.outputColorSpace!==be||Fe.toneMapping!==vt)&&(Di=!0):(ft=!0,Fe.__version=q.version);let Kt=Fe.currentProgram;(ft===!0||Di===!0)&&(Kt=Di===!0?hf(q,H,Y,be,vt):tr(q,H,Y),N&&q.isNodeMaterial&&N.onUpdateProgram(q,Kt,Fe));let la=!1,hi=!1,Ni=!1,ht=Kt.getUniforms(),Xt=Fe.uniforms;if(_e.useProgram(Kt.program)&&(la=!0,hi=!0,Ni=!0),q.id!==F&&(F=q.id,hi=!0),la||W!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ht.setValue(z,"projectionMatrix",T.projectionMatrix),ht.setValue(z,"viewMatrix",T.matrixWorldInverse);let zt=ht.map.cameraPosition;zt!==void 0&&zt.setValue(z,Be.setFromMatrixPosition(T.matrixWorld)),pt.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ht.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,hi=!0,Ni=!0)}if(Fe.needsLights&&(sn.state.sunShadowMap.length>0&&ht.setValue(z,"sunShadowMap",sn.state.sunShadowMap,We),sn.state.directionalShadowMap.length>0&&ht.setValue(z,"directionalShadowMap",sn.state.directionalShadowMap,We),sn.state.spotShadowMap.length>0&&ht.setValue(z,"spotShadowMap",sn.state.spotShadowMap,We),sn.state.pointShadowMap.length>0&&ht.setValue(z,"pointShadowMap",sn.state.pointShadowMap,We)),Y.isSkinnedMesh){ht.setOptional(z,Y,"bindMatrix"),ht.setOptional(z,Y,"bindMatrixInverse");let St=Y.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ht.setValue(z,"boneTexture",St.boneTexture,We))}Y.isBatchedMesh&&(ht.setOptional(z,Y,"batchingTexture"),ht.setValue(z,"batchingTexture",Y._matricesTexture,We),ht.setOptional(z,Y,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",Y._indirectTexture,We),ht.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",Y._colorsTexture,We));let Tn=$.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&D.update(Y,$,Kt),(hi||Fe.receiveShadow!==Y.receiveShadow)&&(Fe.receiveShadow=Y.receiveShadow,ht.setValue(z,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(Xt.envMapIntensity.value=H.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Ux()),hi){if(ht.setValue(z,"toneMappingExposure",A.toneMappingExposure),Fe.needsLights&&df(Xt,Ni),Se&&q.fog===!0&&xe.refreshFogUniforms(Xt,Se),xe.refreshMaterialUniforms(Xt,q,le,pe,M.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let St=S,zt=0;for(let Fn of M.state.lightProbeGridArray)Fn.texture!==null&&(St.textures[zt]=Fn.texture,St.min[zt]=Fn.boundingBox.min,St.max[zt]=Fn.boundingBox.max,St.resolution[zt]=Fn.resolution,St.intensity[zt]=Fn.intensity,zt++);for(let Fn in St)St[Fn].length=zt;Xt.probesSH.value=St.textures,Xt.probesMin.value=St.min,Xt.probesMax.value=St.max,Xt.probesResolution.value=St.resolution,Xt.probesIntensity.value=St.intensity}Js.upload(z,Mh(Fe),Xt,We)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Js.upload(z,Mh(Fe),Xt,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ht.setValue(z,"center",Y.center),ht.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ht.setValue(z,"normalMatrix",Y.normalMatrix),ht.setValue(z,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let St=q.uniformsGroups;for(let zt=0,Fn=St.length;zt<Fn;zt++){let Eh=St[zt];Ae.update(Eh,Kt),Ae.bind(Eh,Kt)}}return Kt}function df(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function ff(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(T,H,$){let q=Ge.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ge.get(T.texture).__webglTexture=H,Ge.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let $=Ge.get(T);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,$=0){O=T,k=H,B=$;let q=null,Y=!1,Se=!1;if(T){let be=Ge.get(T);if(be.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),ae.copy(T.viewport),me.copy(T.scissor),Te=T.scissorTest,_e.viewport(ae),_e.scissor(me),_e.setScissorTest(Te),F=-1;return}else if(be.__webglFramebuffer===void 0)We.setupRenderTarget(T);else if(be.__hasExternalTextures)We.rebindTextures(T,Ge.get(T.texture).__webglTexture,Ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(be.__boundDepthTexture!==Ye){if(Ye!==null&&Ge.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(T)}}let Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Se=!0);let Ve=Ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?q=Ve[H][$]:q=Ve[H],Y=!0):T.samples>0&&We.useMultisampledRTT(T)===!1?q=Ge.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?q=Ve[$]:q=Ve,ae.copy(T.viewport),me.copy(T.scissor),Te=T.scissorTest}else ae.copy(re).multiplyScalar(le).round(),me.copy(Z).multiplyScalar(le).round(),Te=Pe;if($!==0&&(q=L),_e.bindFramebuffer(z.FRAMEBUFFER,q)&&_e.drawBuffers(T,q),_e.viewport(ae),_e.scissor(me),_e.setScissorTest(Te),Y){let be=Ge.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,$)}else if(Se){let be=H;for(let Ie=0;Ie<T.textures.length;Ie++){let Ve=Ge.get(T.textures[Ie]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ie,Ve.__webglTexture,$,be)}}else if(T!==null&&$!==0){let be=Ge.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,$)}F=-1};function bh(T){let H=Ge.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=pt.textureFormatReadable(T.format),H.__typeReadable=pt.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,$,q,Y,Se,Ue,be=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ve=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);try{let Ye=T.textures[be],ot=Ye.format,ze=Ye.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let at=bh(Ye);if(at.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-q&&$>=0&&$<=T.height-Y&&z.readPixels(H,$,q,Y,ge.convert(ot),ge.convert(ze),Se)}finally{_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,H,$,q,Y,Se,Ue,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(H>=0&&H<=T.width-q&&$>=0&&$<=T.height-Y){let Ve=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);let Ye=T.textures[be],ot=Ye.format,ze=Ye.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let at=bh(Ye);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Lt),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(H,$,q,Y,ge.convert(ot),ge.convert(ze),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ve);let vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ju(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Lt),z.deleteSync(vt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,$=0){let q=Math.pow(2,-$),Y=Math.floor(T.image.width*q),Se=Math.floor(T.image.height*q),Ue=H!==null?H.x:0,be=H!==null?H.y:0;We.setTexture2D(T,0),_e.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ue,be,Y,Se),_e.unbindTexture()},this.copyTextureToTexture=function(T,H,$=null,q=null,Y=0,Se=0){let Ue,be,Ie,Ve,Ye,ot,ze,at,Lt,vt=T.isCompressedTexture?T.mipmaps[Se]:T.image;if($!==null)Ue=$.max.x-$.min.x,be=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,Ye=$.min.y,ot=$.isBox3?$.min.z:0;else{let ht=Math.pow(2,-Y);Ue=Math.floor(T.width*ht),be=Math.floor(T.height*ht),T.isDataArrayTexture?Ie=vt.depth:T.isData3DTexture?Ie=Math.floor(vt.depth*ht):Ie=1,Ve=0,Ye=0,ot=0}q!==null?(ze=q.x,at=q.y,Lt=q.z):(ze=0,at=0,Lt=0);let _t=ge.convert(H.format),$t=ge.convert(H.type),Fe;H.isData3DTexture?(We.setTexture3D(H,0),Fe=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(We.setTexture2DArray(H,0),Fe=z.TEXTURE_2D_ARRAY):(We.setTexture2D(H,0),Fe=z.TEXTURE_2D),_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);let sn=_e.getParameter(z.UNPACK_ROW_LENGTH),ft=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),Di=_e.getParameter(z.UNPACK_SKIP_PIXELS),Kt=_e.getParameter(z.UNPACK_SKIP_ROWS),la=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Ve),_e.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,ot);let hi=T.isDataArrayTexture||T.isData3DTexture,Ni=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let ht=Ge.get(T),Xt=Ge.get(H),Tn=Ge.get(ht.__renderTarget),St=Ge.get(Xt.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Tn.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let zt=0;zt<Ie;zt++)hi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(T).__webglTexture,Y,ot+zt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.get(H).__webglTexture,Se,Lt+zt)),z.blitFramebuffer(Ve,Ye,Ve+Ue,Ye+be,ze,at,ze+Ue,at+be,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Ge.has(T)){let ht=Ge.get(T),Xt=Ge.get(H);_e.bindFramebuffer(z.READ_FRAMEBUFFER,G),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Tn=0;Tn<Ie;Tn++)hi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,Y,ot+Tn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,Y),Ni?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.__webglTexture,Se,Lt+Tn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,Se),Y!==0?z.blitFramebuffer(Ve,Ye,Ve+Ue,Ye+be,ze,at,ze+Ue,at+be,z.COLOR_BUFFER_BIT,z.NEAREST):Ni?z.copyTexSubImage3D(Fe,Se,ze,at,Lt+Tn,Ve,Ye,Ue,be):z.copyTexSubImage2D(Fe,Se,ze,at,Ve,Ye,Ue,be);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ni?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Fe,Se,ze,at,Lt,Ue,be,Ie,_t,$t,vt.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,Se,ze,at,Lt,vt.width,vt.height,Ie,_t,vt.data):z.texSubImage3D(Fe,Se,ze,at,Lt,Ue,be,Ie,_t,$t,vt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,ze,at,Ue,be,_t,$t,vt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,ze,at,vt.width,vt.height,_t,vt.data):z.texSubImage2D(z.TEXTURE_2D,Se,ze,at,Ue,be,_t,$t,vt);_e.pixelStorei(z.UNPACK_ROW_LENGTH,sn),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ft),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Di),_e.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,la),Se===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&z.generateMipmap(Fe),_e.unbindTexture()},this.initRenderTarget=function(T){Ge.get(T).__webglFramebuffer===void 0&&We.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?We.setTextureCube(T,0):T.isData3DTexture?We.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?We.setTexture2DArray(T,0):We.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){k=0,B=0,O=null,_e.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var ia="data:image/webp;base64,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";var Bd="data:image/webp;base64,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";var zd="data:image/webp;base64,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";var os=15,Ml=3.75,Sl=2.55,Vd=[3.23,4.63,12.08],js=.53,ch="#b7a88b",zx=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),Ri=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Ci=(i,e=!0)=>{let t=new Zt(i);return e&&(t.colorSpace=xt),t.anisotropy=8,t},Ai=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Hd(i,e,t){let n=t,s=t/4,r=n/os,a=Ri(n,s),o=a.getContext("2d"),l=Ri(n/2,s/2),c=l.getContext("2d"),h=Ri(n/2,s/2),d=h.getContext("2d"),u=w=>(e?w:os-w)*r,p=w=>s-w*r;c.scale(.5,.5),d.scale(.5,.5);let f=(w,M)=>{w.beginPath(),M.forEach((g,y)=>g.length===2?w[y?"lineTo":"moveTo"](u(g[0]),p(g[1])):w.bezierCurveTo(u(g[0]),p(g[1]),u(g[2]),p(g[3]),u(g[4]),p(g[5]))),w.closePath()},x=(w,M,g,y,R=.012,A="rgba(40,30,20,.75)")=>{o.strokeStyle=A,o.lineWidth=R*r,o.beginPath(),o.moveTo(u(w),p(M)),o.lineTo(u(g),p(y)),o.stroke()},m=o.createLinearGradient(0,0,0,s);m.addColorStop(0,"#c6b899"),m.addColorStop(.55,ch),m.addColorStop(1,"#8d7f67"),o.fillStyle=m,o.fillRect(0,0,n,s),c.fillStyle="rgb(0,78,120)",c.fillRect(0,0,n,s),d.fillStyle="#000",d.fillRect(0,0,n,s),[[[.12,2.42],[11.02,2.42],[10.86,3.32],[.22,3.32]],[[11.36,2.44],[11.9,2.34,12.6,1.9,13.56,1.78],[15.2,1.7],[15.2,3.32],[11.14,3.32]]].forEach(w=>{f(o,w),o.fillStyle="#0d1116",o.fill(),f(c,w),c.fillStyle="rgb(0,14,60)",c.fill()}),o.strokeStyle="#e9e5da",o.lineWidth=.07*r,o.beginPath(),o.moveTo(u(11),p(3.32)),o.lineTo(u(11.2),p(2.44)),o.bezierCurveTo(u(11.8),p(2.3),u(12.6),p(1.85),u(13.6),p(1.72)),o.stroke();for(let w=1.6;w<10.6;w+=1.52)x(w,2.42,w,3.32,.03,"#20262c");for(let w=.3;w<10.6;w+=1.52){let M=p(3.24),g=p(2.5),y=d.createLinearGradient(0,M,0,g);y.addColorStop(0,"#ffd99a"),y.addColorStop(1,"#7a3a10"),d.fillStyle=y;let R=u(w+.06),A=u(Math.min(w+1.24,10.75));d.fillRect(Math.min(R,A),M,Math.abs(A-R),g-M),d.fillStyle="rgba(30,8,2,.8)";for(let P of[.2,.78]){let N=u(w+P+.15);d.beginPath(),d.roundRect(N-.15*r,p(2.86),.3*r,.5*r,.08*r),d.fill()}}o.strokeStyle="#15110d",o.lineWidth=.055*r,o.lineJoin="round",e&&(f(o,[[13.68,.36],[14.62,.36],[14.62,3.1],[13.68,3.1]]),o.stroke(),f(o,[[13.76,1.55],[14.54,1.4],[14.54,3],[13.76,3]]),o.fillStyle="#1b242b",o.fill(),f(c,[[13.76,1.55],[14.54,1.4],[14.54,3],[13.76,3]]),c.fill(),f(o,[[6.77,.36],[7.66,.36],[7.66,2.38],[6.77,2.38]]),o.stroke()),x(.35,1.74,e?6.74:11.35,1.74),x(11.35,1.74,13.4,1.74),e&&x(7.7,1.74,11.35,1.74),[1.9,2.53,3.93,5.64,8.97,11.35,12.85].forEach(w=>x(w,.4,w,1.74)),x(.1,.4,14.9,.4,.03),[[3.2,1.38],[4.76,1.38],[2.1,1.07],[.5,1.07],[6.1,1.14],[12.1,1.38],[10.95,1.06],[13.1,.8]].forEach(([w,M])=>{o.fillStyle="#171310",o.beginPath(),o.roundRect(u(w)-.075*r,p(M)-.045*r,.15*r,.09*r,.02*r),o.fill()}),[[.14,.9],[3.8,.92],[6.42,.9],[10.15,.88],[13.32,.99]].forEach(([w,M])=>{o.fillStyle="#ff7a14",o.beginPath(),o.ellipse(u(w),p(M),.065*r,.035*r,0,0,7),o.fill()}),o.fillStyle="#f3ec55",f(o,[[5.2,.7],[6.6,.72,7.6,.84,8.4,.92],[9.3,1,10.2,.97,11.42,.9],[11.2,.84],[11.36,.8],[11.05,.74],[11.2,.69],[10.75,.66],[10.9,.6],[10.4,.6,9.2,.56,8.4,.54],[7.6,.5,6.8,.46,5.9,.5],[6.6,.56,7,.57,7.3,.6],[6.5,.62,5.8,.62,5.2,.7]]),o.fill(),o.strokeStyle=ch,o.lineWidth=.025*r,[[.66,6.2],[.76,7.1]].forEach(([w,M])=>{o.beginPath(),o.moveTo(u(M),p(w-.04)),o.quadraticCurveTo(u(M+1),p(w),u(M+2.1),p(w+.06)),o.stroke()});let E=3.41/807;if(e)o.drawImage(i.logo,7.79*r,p(2.29),3.41*r,286*E*r);else{let w=os-11.35;o.save(),o.translate((w+1.67)*r,p(2.29)),o.scale(-1,1),o.drawImage(i.gazelle,412,0,395,286,0,0,395*E*r,286*E*r),o.restore(),o.drawImage(i.texte,0,0,590,286,(w+1.42)*r,p(2.29),590*E*r,286*E*r)}o.fillStyle="#2a140b",o.textBaseline="top";let S=e?4.25:os-6.4;return o.font=`700 ${.2*r}px Archivo, sans-serif`,o.fillText("OUAGA-BOBO-OUAGA",S*r,p(2.3)),o.font=`600 ${.14*r}px Archivo, sans-serif`,o.fillText("3440 & 3444",S*r,p(2.06)),o.fillText("www.elitisexpress.com",S*r,p(1.88)),Vd.forEach(w=>{o.strokeStyle="#d6cbb3",o.lineWidth=.09*r,o.beginPath(),o.arc(u(w),p(.55),.7*r,Math.PI,0),o.stroke(),o.globalCompositeOperation="destination-out",o.beginPath(),o.arc(u(w),p(.55),.655*r,0,7),o.fill(),o.fillRect(u(w)-.655*r,p(.55),1.31*r,r),o.globalCompositeOperation="source-over"}),{map:Ci(a),mat:Ci(l,!1),emi:Ci(h)}}function Gd(i,e){let s=1024/Sl,r=Ri(1024,1506),a=r.getContext("2d"),o=Ri(1024/2,1506/2),l=o.getContext("2d"),c=Ri(1024/2,1506/2),h=c.getContext("2d");l.scale(.5,.5),h.scale(.5,.5);let d=x=>1506-x*s,u=1024/2,p=a.createLinearGradient(0,0,0,1506);p.addColorStop(0,"#cabc9d"),p.addColorStop(.6,ch),p.addColorStop(1,"#877a63"),a.fillStyle=p,a.fillRect(0,0,1024,1506),l.fillStyle="rgb(0,78,120)",l.fillRect(0,0,1024,1506),h.fillStyle="#000",h.fillRect(0,0,1024,1506);let f=(x,m)=>{a.fillStyle=m,a.fill(x),l.fillStyle="rgb(0,12,60)",l.fill(x)};if(e){let x=new Path2D;x.moveTo(-20,d(3.2)),x.quadraticCurveTo(u,d(3.46),1044,d(3.2)),x.lineTo(1044,d(1.75)),x.quadraticCurveTo(984,d(1.42),u,d(1.3)),x.quadraticCurveTo(40,d(1.42),-20,d(1.75)),x.closePath(),f(x,"#0b0f14"),a.fillStyle="#050505",a.beginPath(),a.roundRect(u-300,d(3.2),600,82,10),a.fill(),[[a,"#ffe9b0"],[h,"#ffdf9a"]].forEach(([m,_])=>{m.fillStyle=_,m.font="italic 700 44px Archivo, sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText("Elitis, la passion du voyage",u,d(3.2)+43)}),a.strokeStyle="#000",a.lineWidth=9,[[-60,-250],[60,250]].forEach(([m,_])=>{a.beginPath(),a.moveTo(u+m,d(1.4)),a.lineTo(u+_*.55,d(2.5)),a.stroke()}),[-1,1].forEach(m=>{let _=new Path2D;_.moveTo(u+m*270,d(.86)),_.quadraticCurveTo(u+m*420,d(1),u+m*530,d(1.24)),_.lineTo(u+m*530,d(.82)),_.quadraticCurveTo(u+m*400,d(.68),u+m*270,d(.76)),_.closePath(),a.fillStyle="#3a3d42",a.fill(_),l.fillStyle="rgb(0,20,120)",l.fill(_),[[330,.82,24],[400,.88,30],[472,.96,28]].forEach(([v,E,S])=>{[a,h].forEach(w=>{let M=w.createRadialGradient(u+m*v,d(E),2,u+m*v,d(E),S);M.addColorStop(0,"#fff"),M.addColorStop(.6,"#dfe9ff"),M.addColorStop(1,w===a?"#6b7078":"#000"),w.fillStyle=M,w.beginPath(),w.arc(u+m*v,d(E),S,0,7),w.fill()})})}),a.fillStyle="#17130f",a.beginPath(),a.roundRect(u-235,d(.95),470,20,10),a.roundRect(u-205,d(.86),410,16,8),a.fill(),a.fillStyle="#1c1814",a.fillRect(0,d(.42),1024,80),a.fillStyle="#f3f1e8",a.beginPath(),a.roundRect(u-95,d(.68),190,60,8),a.fill(),a.fillStyle="#20120a",a.font="800 36px Archivo",a.textAlign="center",a.fillText("ELITIS",u,d(.68)+32),a.drawImage(i.logo,u-150,d(3.72),300,106)}else{let x=new Path2D;x.roundRect(110,d(3.3),804,.92*s,70),f(x,"#0c1015"),a.fillStyle="#1d1813";for(let m=0;m<5;m++)a.beginPath(),a.roundRect(170,d(2.2-m*.1),684,18,9),a.fill();a.drawImage(i.logo,u-190,d(1.62),380,135),[-1,1].forEach(m=>[a,h].forEach(_=>{_.fillStyle=_===a?"#c5161c":"#ff2418",_.beginPath(),_.roundRect(u+m*440-48,d(1.75),96,.85*s,34),_.fill()})),a.fillStyle="#ffb02e",[-1,1].forEach(m=>{a.beginPath(),a.roundRect(u+m*440-34,d(1.08),68,46,14),a.fill()}),a.fillStyle="#1c1814",a.fillRect(0,d(.42),1024,80)}return{map:Ci(r),mat:Ci(o,!1),emi:Ci(c)}}function Hx(){let i=new wt(2,2,2,96,28,22),e=i.attributes.position,t=i.attributes.uv,n=[os/2,1.71,Sl/2],s=2.03,r=.24,a=e.count,o=f=>f*.25+Math.sin(f*Math.PI/2)*.75,l=new Uint8Array(a);i.groups.forEach(f=>{for(let x=f.start;x<f.start+f.count;x++)l[i.index.getX(x)]=f.materialIndex});let c=new I,h=new I;for(let f=0;f<a;f++){c.set(o(e.getX(f))*n[0],o(e.getY(f))*n[1],o(e.getZ(f))*n[2]),h.set(...["x","y","z"].map((g,y)=>gn.clamp(c[g],-n[y]+r,n[y]-r))),c.sub(h),c.lengthSq()>0&&c.normalize().multiplyScalar(r),c.add(h);let x=c.x,m=c.y+s,_=c.z,v=Math.abs(_/n[2]),E=l[f];E===4?t.setXY(f,(x+7.5)/os,m/Ml):E===5?t.setXY(f,(7.5-x)/os,m/Ml):E===0?t.setXY(f,.5-_/Sl,m/Ml):E===1&&t.setXY(f,.5+_/Sl,m/Ml);let S=Ai(4.6,7.5,x),w=Ai(-6.2,-7.5,x),M=Math.max(0,(m-1.2)/2.5);x-=S*(.42*v**2.4+1*M**2.1+.12*Ai(.9,.3,m)),x+=w*(.16*v**2.4+.22*M*M),_*=1-.05*Ai(2.4,3.7,m)-.04*S,m+=.07*Ai(1,5,x)*Ai(3,3.7,m)-.2*Ai(5.6,7.5,x)*Ai(3,3.7,m),e.setXYZ(f,x,m,_)}i.computeVertexNormals();let d=i.attributes.normal,u=new Map,p=f=>`${e.getX(f).toFixed(3)},${e.getY(f).toFixed(3)},${e.getZ(f).toFixed(3)}`;for(let f=0;f<a;f++){let x=p(f),m=u.get(x)||new I;m.x+=d.getX(f),m.y+=d.getY(f),m.z+=d.getZ(f),u.set(x,m)}for(let f=0;f<a;f++){let x=c.copy(u.get(p(f))).normalize();d.setXYZ(f,x.x,x.y,x.z)}return i}async function kd({leger:i}){let[e,t,n]=await Promise.all([ia,Bd,zd].map(zx)),s={logo:e,gazelle:t,texte:n},r=i?2048:4096,a=new Et,o=[],l=(O,F)=>{let W=new ks({map:O.map,roughnessMap:O.mat,metalnessMap:O.mat,roughness:1,metalness:1,clearcoat:i?0:.7,clearcoatRoughness:.08,emissive:"#fff",emissiveMap:O.emi,emissiveIntensity:0,alphaTest:F?.5:0});return o.push(W),W},c=new ks({color:"#c3b596",metalness:.45,roughness:.32,clearcoat:i?0:.7,clearcoatRoughness:.08}),h=new Rt({color:"#0b0a09",roughness:.9}),d=new Rt({color:"#e4e4e2",metalness:1,roughness:.16}),u=new Rt({color:"#17161a",roughness:.85}),p=l(Gd(s,!0)),f=l(Gd(s,!1)),x=new Oe(Hx(),[p,f,c,h,l(Hd(s,!0,r),!0),l(Hd(s,!1,r),!0)]);x.castShadow=!0,a.add(x);let m=new Oe(new wt(12.6,2.6,1.6),h);m.position.set(-.5,1.8,0),a.add(m);let _=new Oe(new Hs(.6,3.2,6,18),c);_.rotation.z=Math.PI/2,_.scale.set(.28,1,1.3),_.position.set(-2,3.72,0),a.add(_);let v=[],E=[[.3,-.15],[.44,-.17],[js-.02,-.15],[js,-.1],[js,.1],[js-.02,.15],[.44,.17],[.33,.15]].map(O=>new ce(...O)),S=new xi(E,40).rotateX(Math.PI/2),w=new xi([[0,.1],[.11,.1],[.13,.05],[.2,.03],[.27,.06],[.31,.15],[.34,.16]].map(O=>new ce(...O)),40).rotateX(Math.PI/2),M=new At(.028,.028,.02,10).rotateX(Math.PI/2),g=new At(.014,.014,.05,6).rotateX(Math.PI/2);Vd.forEach(O=>[1,-1].forEach(F=>{let W=new Et,ae=new Oe(S,u);ae.castShadow=!0,W.add(ae);let me=new Et;me.add(new Oe(w,d));for(let Te=0;Te<10;Te++){let V=Te/10*Math.PI*2,ie=new Oe(M,h);ie.position.set(Math.cos(V)*.235,Math.sin(V)*.235,.045);let oe=new Oe(g,d);oe.position.set(Math.cos(V+.3)*.165,Math.sin(V+.3)*.165,.05),me.add(ie,oe)}d.side=Jt,F<0&&(me.rotation.y=Math.PI),W.add(me),W.position.set(O-7.5,js,F*1.06),a.add(W),v.push(W)}));let y=(O,F,W,ae=28)=>{let me=new Oe(new Gr(new si(O.map(Te=>new I(...Te))),ae,F,10),W);return me.castShadow=!0,a.add(me),me};[1,-1].forEach(O=>{y([[5.75,3.38,O*1],[6.5,3.5,O*1.3],[7.2,3.36,O*1.52],[7.42,3.05,O*1.56]],.065,c);let F=new Oe(new Hs(.12,.42,6,14),c);F.scale.set(.75,1,1.15),F.position.set(7.42,2.72,O*1.56),F.castShadow=!0,a.add(F);let W=new Oe(new Ut(.2,.46),new Rt({color:"#aebdc8",metalness:1,roughness:.05}));W.rotation.y=-Math.PI/2,W.position.set(7.325,2.72,O*1.56),a.add(W),y([[7.1,.5,O*1.22],[7.5,.55,O*1.12],[7.62,1,O*1.05],[7.66,1.12,O*.85],[7.68,.95,O*.6],[7.72,.6,O*.55]],.032,d)}),y([[7.74,.55,-.55],[7.76,1.05,-.52],[7.78,1.2,-.35],[7.8,1.22,0],[7.78,1.2,.35],[7.76,1.05,.52],[7.74,.55,.55]],.036,d,44),y([[7.2,.52,-1.2],[7.66,.52,-.8],[7.76,.52,0],[7.66,.52,.8],[7.2,.52,1.2]],.05,d,40);let R=Ri(128,128),A=R.getContext("2d"),P=A.createRadialGradient(64,64,0,64,64,64);P.addColorStop(0,"rgba(255,255,255,1)"),P.addColorStop(.18,"rgba(255,240,205,.55)"),P.addColorStop(1,"rgba(255,220,160,0)"),A.fillStyle=P,A.fillRect(0,0,128,128);let N=Ci(R),L=[];[1,-1].forEach(O=>{let F=new Fs(new ki({map:N,blending:bi,depthWrite:!1,transparent:!0,fog:!1}));F.position.set(7.45,.9,O*.98),F.scale.setScalar(1.7),a.add(F),L.push(F);let W=new Fs(new ki({map:N,color:"#ff2a18",blending:bi,depthWrite:!1,transparent:!0,fog:!1}));W.position.set(-7.55,1.3,O*1.05),W.scale.setScalar(1.3),a.add(W),L.push(W)});let G=new Wr("#ffe9c4",0,60,.42,.7,1.2);G.position.set(7.4,1.1,0),G.add(G.target),G.target.position.set(18.6,-1.7,0);let U=Ri(256,64),k=U.getContext("2d");k.filter="blur(9px)",k.fillStyle="#000",k.fillRect(20,18,216,28);let B=new Oe(new Ut(17.6,4.6),new Ht({map:Ci(U),transparent:!0,opacity:.75,depthWrite:!1}));return B.rotation.x=-Math.PI/2,B.position.y=.035,B.renderOrder=1,a.add(B),{groupe:a,logo:e,spot:G,tourner:O=>v.forEach(F=>{F.rotation.z-=O/js}),nuit:O=>{o.forEach(F=>{F.emissiveIntensity=.15+O*1.5}),L.forEach(F=>{F.material.opacity=.12+O*.88}),G.intensity=O*260}}}function hn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Wd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let f=Wd(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Wd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?on:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new yt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<t;f++){let x=h.getComponent(u,f);o.setComponent(u+d,f,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Gx=new Float64Array(1),KM=new Int32Array(Gx.buffer);var st=(i,e,t)=>new I(i,e,t),_n="#15100e",bl=4,Ft=(i,e,t=0)=>{let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Le(e),a=i.attributes.uv,o=t%bl/bl,l=Math.floor(t/bl)/2;for(let c=0;c<n;c++)r.toArray(s,c*3),t?a.setXY(c,o+(.02+a.getX(c)*.96)/bl,l+(.02+a.getY(c)*.96)/2):a.setXY(c,.1,.1);return i.setAttribute("color",new yt(s,3)),i},Ct=(i,e,t,n,s,r,a,o=12,l)=>Ft(new en(1,o,Math.ceil(o*.7)).scale(n,s,r).translate(i,e,t),a,l),Vx=st(0,1,0),nn=(i,e,t,n,s,r)=>{let a=e.clone().sub(i),o=new At(n,t,a.length(),12,1,!0);o.applyQuaternion(new ln().setFromUnitVectors(Vx,a.clone().normalize()));let l=i.clone().add(e).multiplyScalar(.5);return o.translate(l.x,l.y,l.z),[Ft(o,s,r),Ct(i.x,i.y,i.z,t,t,t,s,10,r),Ct(e.x,e.y,e.z,n,n,n,s,10,r)]};function sa(i,e=20){let t=[],n=[],s=[],r=new si(i.map(([c,h,d])=>st(c,h,d))),a=new si(i.map(c=>st(c[3],c[1],0))),o=i.length*3;for(let c=0;c<=o;c++){let h=r.getPoint(c/o),d=a.getPoint(c/o);for(let u=0;u<=e;u++){let p=u/e*Math.PI*2;if(t.push(h.x+Math.cos(p)*h.z,h.y,-Math.sin(p)*d.x),n.push(u/e,c/o),c<o&&u<e){let f=c*(e+1)+u;s.push(f,f+1,f+e+1,f+1,f+e+2,f+e+1)}}}let l=new dt;return l.setAttribute("position",new Ze(t,3)),l.setAttribute("uv",new Ze(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function hh({peau:i,coiffe:e="court",tissu:t=1,dort:n,lunettes:s,casque:r,casquette:a="#f2c21d"}){let o=[],l=new en(1,22,16),c=l.attributes.position;for(let f=0;f<c.count;f++){let x=c.getY(f),m=Math.max(0,-x);c.setXYZ(f,c.getX(f)*(1-.1*m)*.092,x*.118,c.getZ(f)*(1-.3*m*m)*.078)}l.computeVertexNormals(),o.push(Ft(l,i));let h="#"+new Le(i).multiplyScalar(.62).getHexString(),d="#"+new Le(i).lerp(new Le("#a3383a"),.45).getHexString();o.push(Ct(.09,-.016,0,.0125,.013,.0165,i,10),...nn(st(.083,.024,0),st(.092,-.012,0),.006,.0085,i)),[1,-1].forEach(f=>{o.push(Ct(-.004,-.004,f*.077,.02,.03,.01,i,8)),n?o.push(Ct(.079,.015,f*.031,.0075,.004,.016,h,8)):o.push(Ct(.0785,.017,f*.031,.0085,.0105,.0165,"#fbf6ee",10),Ct(.0835,.017,f*.0305,.0055,.0085,.0085,"#1d110b",8)),o.push(...nn(st(.0862,.047,f*.017),st(.0765,.043,f*.047),.0036,.0026,_n)),s&&o.push(Ft(new Xn(.021,.0025,6,18).rotateY(Math.PI/2-f*.28).translate(.094,.015,f*.031),_n),...nn(st(.086,.018,f*.05),st(0,.012,f*.083),.0025,.0025,_n))});let u=2.3;o.push(Ft(new Xn(.025,.0052,6,14,u).rotateZ(-Math.PI/2-u/2).rotateY(Math.PI/2).translate(.0775,-.036,0),d));let p=(f,x,m=.5,_)=>{let v=new en(1,32,24),E=v.attributes.position;for(let S=0;S<E.count;S++){let w=E.getX(S),M=E.getY(S),g=E.getZ(S),y=M>(w>0?.02+(m-.02)*Math.min(1,w*1.5):.02+w*.62)?1:.86;E.setXYZ(S,w*.092*f*y,M*.118*f*y,g*.078*f*y)}return v.computeVertexNormals(),Ft(v,x,_)};if(e!=="chauve"&&e!=="foulard"&&o.push(p(1.06,_n)),e==="afro"&&o.push(Ct(-.04,.05,0,.118,.115,.12,_n,16)),e==="chignon"&&o.push(Ct(-.07,.115,0,.05,.048,.052,_n,12)),e==="tresses")for(let f=0;f<9;f++){let x=1.75+f/8*2.78,m=Math.cos(x)*.088,_=Math.sin(x)*.085;o.push(...nn(st(m,.02,_),st(m-.012,-.19,_*1.1),.013,.008,f%3?_n:"#6b2f16"))}return e==="foulard"&&o.push(p(1.13,"#fff",.46,t),Ct(-.055,.11,0,.07,.05,.075,"#fff",14,t),Ct(-.02,.15,.028,.03,.034,.034,"#fff",10,t),Ct(-.02,.15,-.028,.03,.034,.034,"#fff",10,t)),e==="hotesse"&&o.push(Ct(.034,.1,0,.05,.042,.062,_n,18),Ct(-.01,.122,0,.068,.044,.064,_n,18),Ct(-.055,.08,0,.058,.062,.07,_n,18)),e==="casquette"&&o.push(p(1.14,a,.42),Ft(new At(.078,.078,.006,20,1,!1,0,Math.PI).scale(1,1,1).rotateZ(-.12).translate(.055,.06,0),a)),r&&(o.push(Ft(new Xn(.1,.008,6,20,Math.PI).rotateY(Math.PI/2).scale(1,1.32,.9).translate(-.012,.005,0),"#e9e4da")),[1,-1].forEach(f=>o.push(Ct(-.012,0,f*.092,.032,.038,.016,"#e9e4da",12)))),o}var El=i=>hn(i);function Xd(i,e){let{peau:t,haut:n="#fff",motif:s=0,bas:r="#26304a",jupe:a,pose:o="genoux",cap:l=0,tangue:c=0,incline:h=0,manches:d}=i,u=[];if(u.push(Ft(sa([[.16,.46,.12,.165],[.15,.55,.135,.178],[.12,.7,.115,.158],[.09,.85,.118,.172],[.062,.97,.1,.186],[.05,1.035,.07,.125],[.046,1.07,.045,.055]]),n,s),...nn(st(.045,1.03,0),st(.055,1.18,0),.047,.045,t)),!e){let f=El(hh(i));f.rotateZ(-h).rotateX(c).rotateY(l).translate(.062,1.245,c*.09),u.push(f)}if([1,-1].forEach(f=>{let x=st(.055,.985,f*.172),m=o==="tel"||o==="livre",[_,v]=o==="volant"?[st(.25,.79,f*.27),st(.5,.9,f*.2)]:m?[st(.13,.76,f*.205),st(.33,.87,f*.055)]:o==="bras"?[st(.13,.77,f*.2),st(.27,.82,-f*.07)]:[st(.12,.755,f*.212),st(.33,.665,f*.1)];u.push(...nn(x,_,.056,.045,n,s),...nn(_,v,d?.04:.034,.027,d?n:t,d?s:0),Ct(v.x+.02,v.y,v.z,.042,.022,.032,t,10)),a||u.push(...nn(st(.15,.555,f*.088),st(.52,.565,f*.1),.08,.062,r)),u.push(...nn(st(.52,.56,f*(a?.06:.1)),st(.55,.11,f*(a?.06:.1)),a?.045:.056,a?.032:.044,a?t:r),Ct(.6,.045,f*(a?.06:.1),.115,.042,.046,_n,10))}),a){let f=sa([[0,0,.1,.18],[0,.15,.1,.185],[0,.32,.082,.165],[0,.42,.075,.15]]);f.rotateZ(-Math.PI/2).translate(.14,.565,0),u.push(Ft(f,n,s))}if(o==="tel"&&u.push(Ft(new wt(.012,.14,.072).rotateZ(-.6).translate(.36,.9,0),_n),Ft(new wt(.004,.125,.062).rotateZ(-.6).translate(.352,.904,0),"#bfe4ff")),o==="livre"&&[1,-1].forEach(f=>u.push(Ft(new wt(.012,.2,.14).rotateZ(-.7).rotateX(f*.12).translate(.37,.89,f*.072),"#fff9ea"))),e)return u;let p=El(u);return i.taille&&p.scale(i.taille,i.taille,i.taille),p}function kx(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1024,512);let t=(a,o)=>{e.save(),e.translate(a%4*256,a<4?256:0),e.beginPath(),e.rect(0,0,256,256),e.clip(),o(),e.restore()},n=(a,o,l,c)=>{e.fillStyle=c,e.beginPath(),e.arc(a,o,l,0,7),e.fill()},s=(a,o,l,c,h)=>t(a,()=>{e.fillStyle=o,e.fillRect(0,0,256,256);for(let d=0;d<9;d++)for(let u=-1;u<9;u++){let p=u*32+d%2*16,f=d*32;h?(e.fillStyle=l,e.beginPath(),e.moveTo(p,f-14),e.lineTo(p+13,f),e.lineTo(p,f+14),e.lineTo(p-13,f),e.fill(),n(p,f,5,c)):(n(p,f,13,l),n(p,f,8,o),n(p,f,4.5,c))}});s(1,"#0f4c81","#f5b52e","#fff",0),s(2,"#b3261e","#f7d23e","#1d6b3f",1),s(3,"#1d6b3f","#f7e8c0","#e2711d",0),s(4,"#5b2a86","#f29e38","#fff",1),t(5,()=>{e.fillStyle="#f3ead6",e.fillRect(0,0,256,256);for(let a=0;a<16;a++)e.fillStyle=["#1c2a4a","#8c2f1b","#1c2a4a","#c98d2e"][a%4],e.fillRect(a*16,0,a%2?3:8,256)}),t(6,()=>{e.fillStyle="#dfe9f2",e.fillRect(0,0,256,256),e.fillStyle="rgb(38 84 140 / .55)";for(let a=0;a<16;a++)e.fillRect(a*16,0,5,256),e.fillRect(0,a*16,256,5)}),t(7,()=>{e.fillStyle="#d9a545",e.fillRect(0,0,256,256);for(let a=0;a<32;a++)e.fillStyle=a%2?"#5d2716":"#f0d9a0",e.fillRect(a*8,0,a%2?3.4:1.6,256)});let r=new Zt(i);return r.colorSpace=xt,r.anisotropy=4,r}var ut=["#5b3521","#75462a","#472818","#875433","#3a2116"],Wx=[[0,1,{peau:ut[1],coiffe:"foulard",tissu:2,motif:2,jupe:1,cap:.5}],[0,0,{peau:ut[2],haut:"#e9e2d2",pose:"bras",cap:-.5,taille:1.04}],[0,3,{peau:ut[3],coiffe:"tresses",haut:"#c2452d",pose:"tel",incline:.3}],[1,2,{peau:ut[0],coiffe:"casquette",casquette:"#1c2a4a",haut:"#2f6d8c",pose:"tel",incline:.3,taille:1.03}],[1,0,{peau:ut[4],motif:5,dort:1,tangue:-.3,incline:.15}],[2,1,{peau:ut[2],haut:"#f4f0e6",pose:"livre",lunettes:1,incline:.35,manches:1,bas:"#4a3a2c"}],[2,2,{peau:ut[1],coiffe:"chignon",motif:3,jupe:1,cap:-.35}],[2,3,{peau:ut[0],coiffe:"afro",haut:"#e0a21f",cap:.55}],[3,0,{peau:ut[3],coiffe:"tresses",haut:"#2b7a5b",casque:1,tangue:-.15}],[3,2,{peau:ut[4],motif:6,manches:1,pose:"bras",dort:1,incline:.28,taille:1.03}],[4,1,{peau:ut[0],coiffe:"afro",haut:"#d9572b",pose:"tel",incline:.3}],[4,3,{peau:ut[2],coiffe:"foulard",tissu:1,motif:1,jupe:1}],[6,0,{peau:ut[1],coiffe:"chignon",haut:"#d8b23c",cap:-.3}],[6,1,{peau:ut[4],haut:"#f2efe8",manches:1,cap:.45,taille:1.03}],[6,3,{peau:ut[2],coiffe:"tresses",motif:4,jupe:1,tangue:.08}],[7,2,{peau:ut[3],coiffe:"afro",haut:"#3d6fa5",casque:1,taille:1.03}],[7,0,{peau:ut[2],motif:5,manches:1}],[7,1,{peau:ut[0],coiffe:"foulard",tissu:4,motif:4,jupe:1,cap:.3}],[8,1,{peau:ut[2],coiffe:"casquette",haut:"#8f2d2a"}],[8,3,{peau:ut[1],coiffe:"chauve",haut:"#ece4d0",manches:1,lunettes:1,taille:1.04}],[8,2,{peau:ut[4],coiffe:"tresses",haut:"#e8c9b0",cap:-.5}],[9,0,{peau:ut[3],coiffe:"foulard",tissu:3,motif:3,jupe:1}],[9,2,{peau:ut[1],motif:6,manches:1,taille:1.03}],[10,1,{peau:ut[2],haut:"#3f7f6b"}],[10,3,{peau:ut[0],coiffe:"chignon",haut:"#c94f6d"}],[10,0,{peau:ut[4],coiffe:"afro",motif:1}],[11,2,{peau:ut[3],coiffe:"tresses",haut:"#f0b429",cap:-.3}],[11,1,{peau:ut[1],haut:"#253a5e",manches:1,taille:1.04}],[12,0,{peau:ut[2],coiffe:"foulard",tissu:2,motif:2,jupe:1}],[12,3,{peau:ut[0],haut:"#e7e2d4",lunettes:1}]],Xx=[-.93,-.44,.44,.93],qd=null,qx=null;function Yd(i,e){let t=new Et,n=new Rt({vertexColors:!0,map:qx??=kx(),roughness:.78}),s=(g,y,R=0,A=0,P=0)=>{let N=new Oe(El(g),n);return N.position.set(R,A,P),y.add(N),N},r=(g,y,R,A)=>{let P=new Et;return P.position.set(y,R,A),g.add(P),P};qd??=El(Wx.map(([g,y,R])=>Xd(R).translate(-6.3+g*.86,1.3,Xx[y]))),t.add(new Oe(qd,n));let a=r(t,4.94,1.3,-.62),o=new Oe(i,e);o.position.x=-.02,a.add(o);let l={peau:ut[2],haut:"#f7f5ee",bas:"#1d2230",pose:"volant",manches:1};{let g=Xd(l,!0);g.push(Ft(new wt(.01,.24,.045).rotateZ(-.12).translate(.205,.86,0),"#8c2f1b")),[1,-1].forEach(y=>g.push(Ct(.055,1.04,y*.15,.045,.012,.04,"#1d2230",10))),s(g,a)}let c=r(a,.062,1.245,0);s(hh({peau:ut[2],coiffe:"casquette",casquette:"#1d2230"}),c);let h=r(t,4.78,1.3,.5),d=ut[1],u="#3a1a10",p=[Ft(sa([[0,.46,.1,.15],[0,.6,.112,.168],[-.006,.86,.122,.176],[0,1.01,.092,.128],[.01,1.15,.108,.148],[0,1.28,.094,.162],[0,1.35,.068,.118],[0,1.38,.046,.052]],26),"#fff",7),Ft(sa([[.004,1.265,.099,.166],[0,1.31,.09,.156],[0,1.352,.073,.124],[0,1.386,.049,.056]],22),u),Ft(sa([[0,.99,.099,.136],[.002,1.01,.098,.134],[.004,1.05,.101,.136]],22),u),...nn(st(0,1.34,0),st(.008,1.47,0),.043,.041,d),Ft(new Xn(.052,.019,8,20).rotateX(Math.PI/2+.12).rotateZ(-.1).translate(.006,1.392,0),"#f6c51c"),Ct(.07,1.365,.012,.022,.02,.024,"#f6c51c",10),...nn(st(.072,1.36,.015),st(.108,1.25,.04),.012,.024,"#f6c51c"),...nn(st(.072,1.36,.008),st(.112,1.27,-.012),.012,.02,"#eab413"),...[.6,.72,.84,.94].map((g,y)=>Ct([.106,.115,.112,.098][y],g,.055,.008,.018,.018,u,10))];s(p,h);let f=r(h,.012,1.535,0);s(hh({peau:d,coiffe:"hotesse"}),f);let x=[1,-1].map(g=>{let y=r(h,0,1.3,g*.168);s([...nn(st(0,0,0),st(0,-.12,g*.012),.05,.05,"#fff",7),...nn(st(0,-.1,g*.012),st(0,-.27,g*.012),.036,.032,d)],y);let R=r(y,0,-.27,g*.012);return s([...nn(st(0,0,0),st(0,-.22,0),.032,.023,d),Ct(0,-.275,0,.02,.05,.03,d,10),Ct(.014,-.25,-g*.022,.01,.026,.01,d,8)],R),{e:y,c:R,s:g}}),m=[1,-1].map(g=>{let y=r(h,0,.84,g*.062);return s([...nn(st(0,-.33,0),st(0,-.77,0),.046,.03,d),Ct(.035,-.805,0,.1,.034,.038,_n,12)],y),y}),_=r(h,.33,1.085,0);s([Ft(new At(.17,.16,.014,28).scale(.8,1,1),"#4a2a18"),...[[.03,.08,"#fffdf6","#3b1c0c"],[.04,-.07,"#f26a1b","#ff9a4a"],[-.06,.01,"#fffdf6","#3b1c0c"]].flatMap(([g,y,R,A])=>[Ft(new At(.034,.026,.08,16).translate(g,.047,y),R),Ft(new Wn(.029,14).rotateX(-Math.PI/2).translate(g,.0885,y),A)])],_);let v=0,E=0,S=null,w=0,M=(g,y,R)=>g+Math.atan2(Math.sin(y-g),Math.cos(y-g))*R;return h.rotation.y=Math.PI,{groupe:t,hotesse:h,chauffeur:a,entrer(g){h.position.set(g,1.3,0)},appeler(g){S=g},animer(g,y,R){let A=S===null?0:S-h.position.x,P=Math.abs(A)>.02;P&&(h.position.x+=Math.sign(A)*Math.min(Math.abs(A),y*.8)),v+=((P?1:0)-v)*Math.min(1,y*7),P&&(w+=y*7.2);let N=R?Math.atan2(-(R.z-h.position.z),R.x-h.position.x):Math.PI,L=P?A>0?0:Math.PI:M(Math.PI,N,.55);h.rotation.y=M(h.rotation.y,L,Math.min(1,y*4)),f.rotation.y=P?0:M(0,N-h.rotation.y,.8),f.rotation.z=Math.sin(g*1.3)*.02-.05,f.rotation.x=Math.sin(g*.7)*.04;let G=Math.sin(w)*v;m.forEach((k,B)=>{k.rotation.z=(B?1:-1)*G*.2}),h.position.y=1.3+Math.abs(Math.cos(w))*.014*v+Math.sin(g*1.7)*.002;let U=!P&&S!==null&&g%9>1&&g%9<4.2?1:0;E+=(U-E)*Math.min(1,y*5),x.forEach(({e:k,c:B,s:O})=>{let F=O>0?0:E;k.rotation.set(-O*.16*(1-F)+F*.5,0,.2+F*.55),B.rotation.set(F*(Math.sin(g*7)*.28+.1),0,1.32+F*1.05)}),_.position.y=1.085+G*.004,c.rotation.y=Math.sin(g*.5)**5*.5,c.rotation.z=Math.sin(g*.9)*.025,h.visible=!R||Math.hypot(R.x-h.position.x,R.z-h.position.z)>.5}}}var ra=new I;function Sn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ra.copy(e),ra[n]=0,ra.normalize();let c=.5*a/(a+o),h=1-ra.angleTo(i)/l;return Math.sign(ra[t])===1?h*c:o/(a+o)+c+c*(1-h)}var er=class i extends wt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=d.length/6,x=new I,m=.5/a;for(let _=0,v=0;_<d.length;_+=3,v+=2)switch(l.fromArray(d,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[_+0]=h.x*Math.sign(l.x)+c.x*r,d[_+1]=h.y*Math.sign(l.y)+c.y*r,d[_+2]=h.z*Math.sign(l.z)+c.z*r,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/f)){case 0:x.set(1,0,0),p[v+0]=Sn(x,c,"z","y",r,n),p[v+1]=1-Sn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[v+0]=1-Sn(x,c,"z","y",r,n),p[v+1]=1-Sn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[v+0]=1-Sn(x,c,"x","z",r,e),p[v+1]=Sn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[v+0]=1-Sn(x,c,"x","z",r,e),p[v+1]=1-Sn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[v+0]=1-Sn(x,c,"x","y",r,e),p[v+1]=1-Sn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[v+0]=Sn(x,c,"x","y",r,e),p[v+1]=1-Sn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Zd=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},Jd=i=>{let e=new Zt(i);return e.colorSpace=xt,e.wrapS=e.wrapT=Pn,e.anisotropy=4,e};function Tl(i){let e=new Et;e.visible=!1;let t=(U,k={})=>new Rt({color:U,roughness:.6,...k}),n=(U,k,B,O,F,W,ae,me=.03)=>{let Te=new Oe(new er(U,k,B,3,me),O);return Te.position.set(F,W,ae),e.add(Te),Te},s=t("#efe9dd",{roughness:.45}),r=t("#b9a78a"),a=t("#17130f",{roughness:.5}),o=Zd(256,256),l=o.getContext("2d");l.fillStyle="#6d6052",l.fillRect(0,0,256,256);for(let U=0;U<8;U++)l.fillStyle=`rgba(${U%2?"255,240,215":"20,12,6"},.1)`,l.fillRect(0,U*32,256,30),l.fillStyle="rgba(0,0,0,.4)",l.fillRect(0,U*32+30,256,2),l.fillRect(U*97%256,U*32,2,30);let c=Jd(o);c.repeat.set(10,1);let h=new Oe(new Ut(14,2.4),t("#fff",{map:c,roughness:.35}));h.rotation.x=-Math.PI/2,h.position.set(-.4,1.3,0),e.add(h),[1,-1].forEach(U=>{n(13.6,.86,.05,r,-.5,1.72,U*1.2),n(13.6,.2,.06,s,-.5,3.2,U*1.18);for(let F=-7;F<6.4;F+=1.62)n(.1,1.1,.07,a,F,2.65,U*1.2);let k=new _i;k.moveTo(0,0),k.lineTo(.5,.06),k.quadraticCurveTo(.62,.1,.6,.2),k.lineTo(.5,.36),k.lineTo(0,.36),k.closePath();let B=new Oe(new Zi(k,{depth:12.6,bevelEnabled:!1,curveSegments:8}),s);B.rotation.y=U>0?Math.PI/2:-Math.PI/2,B.position.set(U>0?-7:5.6,2.98,U*1.2),e.add(B);let O=new Oe(new wt(12.4,.02,.05),new Ht({color:"#fff3d6"}));O.position.set(-.7,3.36,U*.56),e.add(O);for(let F=-6.2;F<5.2;F+=.9){let W=new Oe(new Wn(.035,14),new Ht({color:"#cfe0ff"}));W.rotation.x=Math.PI/2,W.position.set(F,3,U*.85),e.add(W)}});let d=new Oe(new Ut(13,1.3),t("#fffaf0",{emissive:"#fff4de",emissiveIntensity:.5}));d.rotation.x=Math.PI/2,d.position.set(-.6,3.4,0),e.add(d),n(.08,2.1,2.4,a,-7.15,2.3,0);let u=(U,k)=>{let B=U.index?U.toNonIndexed():U,O=B.attributes.position.count,F=new Float32Array(O*3),W=new Le(k);for(let ae=0;ae<O;ae++)W.toArray(F,ae*3);return B.setAttribute("color",new yt(F,3)),B},p=(U,k,B,O,F,W,ae,me,Te=0)=>{let V=new er(U,k,B,3,O);return Te&&V.rotateZ(Te),V.translate(F,W,ae),u(V,me)},f=hn([p(.13,.7,.47,.06,-.06,.72,0,"#c98d2e",.16),p(.15,.34,.44,.07,-.16,1.12,0,"#e0a53f",.16),p(.03,.3,.36,.012,-.15,.62,0,"#1c1410",.16),p(.05,.56,.36,.02,.02,.72,0,"#cf4a17",.16),p(.46,.13,.46,.05,.2,.42,0,"#cf4a17"),p(.4,.3,.4,.03,.18,.2,0,"#241a14"),p(.36,.05,.05,.02,.14,.66,.245,"#241a14"),p(.36,.05,.05,.02,.14,.66,-.245,"#241a14")]),x=[];for(let U=-6.3;U<4.8;U+=.86)[-.93,-.44,.44,.93].forEach(k=>x.push([U,k]));let m=new Wi(f,new Rt({vertexColors:!0,roughness:.42}),x.length),_=new ct;x.forEach(([U,k],B)=>m.setMatrixAt(B,_.makeTranslation(U,1.3,k))),m.frustumCulled=!1,e.add(m);let v=new Ut(.42,.92,26,1),E=v.attributes.position;for(let U=0;U<E.count;U++){let k=E.getX(U);E.setZ(U,Math.sin(k*95)*.025),E.setX(U,k*(E.getY(U)<0?.72:1))}v.computeVertexNormals();let S=0;for(let U=-6.7;U<5.6;U+=1.62)[1,-1].forEach(k=>{let B=new Oe(v,t(S++%4<2?"#a5121c":"#d99a22",{side:Jt,roughness:.8}));B.position.set(U,2.62,k*1.13),k>0&&(B.rotation.y=Math.PI),e.add(B)});n(.7,.7,2.3,a,6,1.62,0,.12);let w=new Oe(new Xn(.24,.02,10,36),a);w.position.set(5.5,2.1,-.62),w.rotation.set(0,Math.PI/2-.2,0),e.add(w),[1,-1].forEach(U=>{let k=n(.09,2,.09,a,6.2,2.4,U*1.14);k.rotation.z=.3}),n(.12,.22,2.4,a,5.75,3.34,0);let M=Zd(512,288),g=M.getContext("2d"),y=g.createLinearGradient(0,0,512,288);y.addColorStop(0,"#f7f46a"),y.addColorStop(1,"#f6b23a"),g.fillStyle=y,g.fillRect(0,0,512,288),g.drawImage(i,66,50,380,135),g.fillStyle="#4a1d0c",g.font="italic 600 34px Archivo, sans-serif",g.textAlign="center",g.fillText("La passion du voyage",256,240),n(.05,.36,.6,a,4.9,3.12,0,.015);let R=new Oe(new Ut(.56,.315),new Ht({map:Jd(M),toneMapped:!1}));R.rotation.y=-Math.PI/2,R.position.set(4.87,3.12,0),e.add(R);let A=new Et,P=(U,k,B,O,F)=>{let W=new Oe(U,k);return W.position.set(B,O,F),A.add(W),W},N=t("#fffdf6",{roughness:.2});P(new er(.3,.02,.4,2,.01),t("#3a2a20"),0,0,0),P(new At(.1,.07,.025,32),N,.02,.025,.06),P(new en(.07,20,10,0,7,0,1.4).scale(1,.5,1),t("#e0912c"),.02,.03,.05),[[.05,.1,"#4f8a2c"],[-.02,.11,"#c8321c"],[.06,.03,"#4f8a2c"]].forEach(([U,k,B])=>P(new en(.02,10,8),t(B),U,.05,k)),P(new At(.035,.026,.075,24),N,0,.05,-.09),P(new Wn(.031,20).rotateX(-Math.PI/2),t("#3b1c0c",{roughness:.1}),0,.084,-.09),P(new At(.028,.028,.13,20),new Rt({color:"#f26a1b",roughness:.1,transparent:!0,opacity:.88}),.09,.075,-.15);let L=A.clone();A.position.set(-.45,2.02,.44),L.position.set(1.27,2.02,-.44);let G=Yd(f,m.material);return e.add(G.groupe),e.userData.gens=G,e.add(A,L),e}var uh=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},dh=7,Ke=(i=0,e=1)=>(dh=dh*16807%2147483647,i+(e-i)*dh/2147483647),Wt=(i,e,t=0)=>{let n=i.index?i.toNonIndexed():i;n.deleteAttribute("uv");let s=n.attributes.position.count,r=new Float32Array(s*3),a=new Le(e),o=new Le;for(let l=0;l<s;l+=3){o.copy(a).multiplyScalar(1+Ke(-t,t));for(let c=0;c<3;c++)o.toArray(r,(l+c)*3)}return n.setAttribute("color",new yt(r,3)),n.computeVertexNormals(),n},ls=(i,e)=>{let t=i.attributes.position,n=new Map;for(let s=0;s<t.count;s++){let r=[t.getX(s),t.getY(s),t.getZ(s)].map(o=>o.toFixed(3)).join();n.has(r)||n.set(r,1+Ke(-e,e));let a=n.get(r);t.setXYZ(s,t.getX(s)*a,t.getY(s)*a,t.getZ(s)*a)}return i},wl=(i,e,t,n)=>{let s=new I(...i),r=new I(...e),a=r.clone().sub(s),o=new At(n,t,a.length(),7);return o.translate(0,a.length()/2,0),o.applyQuaternion(new ln().setFromUnitVectors(new I(0,1,0),a.normalize())),o.translate(...i),o},Al=[[0,"#2f7ddb","#ffd9a0","#ffd09a",4,1.25,0],[.22,"#3f8fd6","#f1d9b4","#ffeccb",3.6,1.05,0],[.45,"#3a83cc","#f4d5a0","#ffe2b0",3.5,1,0],[.68,"#4a3f7a","#ff8a34","#ff9a4c",3.4,.75,.12],[.79,"#2a2358","#d4573a","#ff7a44",1.7,.6,.45],[.86,"#141338","#6b3558","#b98ac0",.9,.6,.85],[.92,"#070816","#3a1c33","#a9bcf0",1,.6,1],[1,"#04050f","#241532","#a9bcf0",1.1,.6,1]].map(i=>[i[0],...i.slice(1,4).map(e=>new Le(e)),...i.slice(4)]);function $d(){let i={haut:{value:new Le},bas:{value:new Le},soleil:{value:new Le},dir:{value:new I(0,1,0)},nuit:{value:0}},e=new an({side:Gt,depthWrite:!1,fog:!1,uniforms:i,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 haut, bas, soleil, dir; uniform float nuit;
      float h3(vec3 p){ return fract(sin(dot(p, vec3(12.98,78.23,45.16)))*43758.54); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=h3(vec3(i,1.)), b=h3(vec3(i+vec2(1,0),1.)), c=h3(vec3(i+vec2(0,1),1.)), e=h3(vec3(i+vec2(1,1),1.)); return mix(mix(a,b,f.x),mix(c,e,f.x),f.y); }
      void main(){ vec3 v = normalize(d); float y = max(v.y, 0.);
        vec3 c = mix(bas, haut, 1.-exp(-y*4.2));
        float s = max(dot(v, normalize(dir)), 0.);
        c += soleil * (pow(s, 900.)*6.*(1.-nuit*.6) + pow(s, 60.)*.4*(1.-nuit*.8) + pow(s, 6.)*.22*(1.-nuit));
        vec2 q = v.xz/(y+.12); float n = n2(q*vec2(1.1,2.6))*.6 + n2(q*vec2(2.7,6.))*.3 + n2(q*vec2(6.,13.))*.1;
        c = mix(c, mix(bas*1.12, vec3(1.), .25*(1.-nuit)), smoothstep(.52,.85,n)*.5*smoothstep(.02,.25,y)*(1.-nuit*.8));
        vec3 sp = v*70., g = floor(sp); float st = step(.955, h3(g)) * smoothstep(.16, .02, length(fract(sp)-.5)); c += st*nuit*smoothstep(.03,.3,y)*(.4+.9*h3(g+3.));
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new Oe(new en(400,32,20),e);t.renderOrder=-10,t.frustumCulled=!1;let n={soleil:new Le,int:1,amb:1,nuit:0,dir:i.dir.value,bas:i.bas.value,haut:i.haut.value};return n.regler=s=>{let r=0;for(;r<Al.length-2&&s>Al[r+1][0];)r++;let a=Al[r],o=Al[r+1],l=Math.min(1,Math.max(0,(s-a[0])/(o[0]-a[0])));if(i.haut.value.lerpColors(a[1],o[1],l),i.bas.value.lerpColors(a[2],o[2],l),i.soleil.value.lerpColors(a[3],o[3],l),n.soleil.copy(i.soleil.value),[n.int,n.amb,n.nuit]=[4,5,6].map(c=>a[c]+(o[c]-a[c])*l),i.nuit.value=n.nuit,s<.86){let c=Math.PI*(.12+s/.8*.86);n.dir.set(-Math.cos(c),Math.sin(c)*.75+.035,.55*(1-Ii(.5,.75,s))+.12).normalize()}else n.dir.set(-.3,.6,.75).normalize()},{dome:t,etat:n}}var Ii=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Kd({leger:i,brume:e}){let t=new Et,n=320,s=[],r=V=>new Rt({roughness:1,...V}),a=uh(512,512),o=a.getContext("2d");o.fillStyle="#b8683a",o.fillRect(0,0,512,512);for(let V=0;V<5200;V++){let ie=Ke(.6,V%60?3:34),oe=V%60?.3:.1;o.fillStyle=["rgba(120,58,28,A)","rgba(214,140,84,A)","rgba(150,120,60,A)"][V%3].replace("A",oe);let pe=Ke(0,512),le=Ke(0,512);for(let Q of[-512,0,512])for(let we of[-512,0,512])Math.abs(pe+Q-256)>300||Math.abs(le+we-256)>300||(o.beginPath(),o.arc(pe+Q,le+we,ie,0,7),o.fill())}let l=(V,ie,oe)=>{let pe=new Zt(V);return pe.colorSpace=xt,pe.wrapS=pe.wrapT=Pn,pe.repeat.set(ie,oe),pe.anisotropy=8,pe},c=l(a,640/14,640/14),h=new Oe(new Ut(640,640),r({map:c}));h.rotation.x=-Math.PI/2,h.position.y=-.02,h.receiveShadow=!0,t.add(h),s.push([c,14]);let d=uh(1024,512),u=d.getContext("2d");u.clearRect(0,0,1024,512),u.fillStyle="#4a4543",u.fillRect(0,26,1024,460);for(let V=0;V<9e3;V++)u.fillStyle=`rgba(${Ke()>.5?"150,135,120":"10,8,8"},.16)`,u.fillRect(Ke(0,1024),Ke(26,486),2,2);u.fillStyle="rgba(20,16,14,.18)",[95,185,325,415].forEach(V=>u.fillRect(0,V-16,1024,32));for(let V=0;V<500;V++){u.fillStyle="rgba(178,100,56,.5)";let ie=Ke()>.5;u.beginPath(),u.ellipse(Ke(0,1024),ie?Ke(16,36):Ke(476,496),Ke(4,22),Ke(3,9),0,0,7),u.fill()}u.fillStyle="rgba(245,240,225,.85)",u.fillRect(0,252,512,8),u.fillRect(0,48,1024,6),u.fillRect(0,458,1024,6);let p=l(d,640/12,1),f=new Oe(new Ut(640,8.6),r({map:p,transparent:!0,roughness:.82}));f.rotation.x=-Math.PI/2,f.position.set(0,0,-1.9),f.receiveShadow=!0,t.add(f),s.push([p,12]);let x=()=>hn([Wt(wl([0,0,0],[.2,2.4,0],.2,.13),"#5b4030"),...[[1.6,4.1,.5],[-1.3,4.2,.7],[.3,4.3,-1.5]].map(V=>Wt(wl([.2,2.3,0],V,.11,.05),"#5b4030")),...[[1.5,4.35,.4,1.9],[-1.4,4.5,.7,1.7],[.2,4.6,-1.3,1.9],[.1,4.95,.1,1.7]].map(([V,ie,oe,pe])=>Wt(ls(new Ji(1,2),.16).scale(pe,pe*.33,pe).translate(V,ie,oe),"#66802f",.2))]),m=()=>hn([Wt(wl([0,0,0],[0,2,0],.26,.18),"#4d382b"),...[[0,3.3,0,1.7],[1,2.8,.5,1.1],[-.9,2.9,-.5,1.2]].map(([V,ie,oe,pe])=>Wt(ls(new Ji(1,2),.2).scale(pe,pe*.85,pe).translate(V,ie,oe),"#4c7430",.22))]),_=()=>{let V=new xi([[1.5,0],[1.25,.5],[1.2,2.5],[1.05,4.4],[.55,5.3],[.05,5.6]].map(oe=>new ce(...oe)),14),ie=[Wt(ls(V,.05),"#8c7566",.06)];for(let oe=0;oe<8;oe++){let pe=oe/8*6.28+Ke(0,.4),le=[Math.cos(pe)*Ke(2,3),Ke(6.2,7.6),Math.sin(pe)*Ke(2,3)];ie.push(Wt(wl([Math.cos(pe)*.5,4.7,Math.sin(pe)*.5],le,.3,.08),"#8c7566")),ie.push(Wt(ls(new Ji(.8,1),.25).scale(1.2,.6,1.2).translate(...le),"#6d8a3a",.2))}return hn(ie)},v=()=>hn([Wt(new At(1.5,1.6,2,18).translate(0,1,0),"#b26a3f",.05),Wt(new qi(2.2,1.7,18).translate(0,2.8,0),"#a88a4e",.12),Wt(new wt(.7,1.4,.3).translate(0,.7,1.5),"#2b170e")]),E=()=>hn([[0,0,.55,1.9],[.5,.2,.35,1.1],[-.4,.3,.3,.9]].map(([V,ie,oe,pe])=>Wt(ls(new qi(oe,pe,8,3),.12).translate(V,pe/2,ie),"#a4532b",.1))),S=()=>{let V=[];for(let ie=0;ie<9;ie++){let oe=Ke(0,6.28),pe=Ke(.35,.8),le=new dt,Q=Math.cos(oe)*.16,we=Math.sin(oe)*.16;le.setAttribute("position",new Ze([Q-.03,0,we,Q+.03,0,we,Q*3,pe,we*3],3)),le.setAttribute("uv",new Ze([0,0,0,0,0,0],2)),le.computeVertexNormals(),V.push(Wt(le,ie%3?"#c9a24a":"#8f9a3e",.15))}return hn(V)},w=()=>hn([Wt(new At(.09,.13,8,8).translate(0,4,0),"#6d5a4a"),Wt(new wt(.1,.1,1.8).translate(0,7.5,0),"#4c4038")]),M=new Rt({vertexColors:!0,roughness:.95,side:Jt}),g=[new Et,new Et],y=new ct,R=new Nt,A=i?.5:1,P={proche:()=>Ke()>.45?Ke(40,60):-Ke(12,40),loin:()=>Ke()>.5?Ke(40,130):-Ke(34,130)},N=(V,ie,oe,pe,le,Q)=>{let we=Array.from({length:ie},(re,Z)=>(R.position.set(typeof oe=="function"?Ke(0,n):Z*n/ie,0,typeof oe=="function"?oe():oe),R.rotation.y=typeof oe=="function"?Ke(0,6.28):0,R.scale.setScalar(Ke(pe,le)),R.updateMatrix(),R.matrix.clone()));g.forEach(re=>{let Z=new Wi(V,M,ie);we.forEach((Pe,J)=>Z.setMatrixAt(J,Pe)),Z.castShadow=!!Q,Z.frustumCulled=!1,re.add(Z)})};N(x(),26*A|0,P.proche,.8,1.4,!0),N(x(),70*A|0,P.loin,.9,1.7),N(m(),20*A|0,P.proche,.8,1.5,!0),N(m(),80*A|0,P.loin,.8,1.8),N(_(),7,()=>Ke()>.5?Ke(44,70):-Ke(20,70),.9,1.5,!0),N(v(),9,()=>Ke()>.5?Ke(44,70):-Ke(26,70),.9,1.3),N(E(),24,P.proche,.6,1.3,!0),N(S(),900*A|0,()=>Ke()>.5?Ke(3.2,24):-Ke(7.2,28),.7,1.7),N(w(),8,-10.5,1,1),g.forEach(V=>t.add(V));let L=[];for(let V=-8;V<8;V++)for(let ie of[-.8,.8])for(let oe=0;oe<8;oe++)for(let pe of[oe/8,(oe+1)/8])L.push(new I((V+pe)*40,7.55-1.1*4*pe*(1-pe),-10.5+ie));let G=new Ar(new dt().setFromPoints(L),new zs({color:"#2b211b",transparent:!0,opacity:.55}));G.frustumCulled=!1,t.add(G);let U=new Et;for(let V=0;V<26;V++){let ie=Ke(7,20),oe=ls(new At(Ke(14,30),Ke(26,48),ie,11,2),.07),pe=new Oe(Wt(oe,"#8e5a44",.06),M);pe.position.set(-300+V*24+Ke(-8,8),ie/2-1,(V%2?1:-1)*Ke(170,230)),U.add(pe)}t.add(U);let k=i?90:220,B=new Float32Array(k*3),O=Array.from({length:k},()=>[Ke(),Ke(-1,1),Ke(.3,1)]),F=uh(64,64),W=F.getContext("2d"),ae=W.createRadialGradient(32,32,0,32,32,32);ae.addColorStop(0,"rgba(255,255,255,.5)"),ae.addColorStop(1,"rgba(255,255,255,0)"),W.fillStyle=ae,W.fillRect(0,0,64,64);let me=new dt;me.setAttribute("position",new yt(B,3));let Te=new Xi(me,new gi({map:new Zt(F),size:1.9,transparent:!0,opacity:0,depthWrite:!1,color:"#d9925c"}));return Te.frustumCulled=!1,t.add(Te),{groupe:t,maj(V,ie,oe){s.forEach(([le,Q])=>{le.offset.x=V/Q%1});let pe=-((V%n+n)%n);g[0].position.x=pe-0,g[1].position.x=pe+(pe>-n/2?-n:n),G.position.x=-((V%40+40)%40),U.position.x=-(V*.04%60);for(let le=0;le<k;le++){let[Q,we,re]=O[le],Z=(Q+V/26)%1;B[le*3]=-5-Z*22,B[le*3+1]=.15+Z*2.2*re,B[le*3+2]=we*(1+Z*2.6)}me.attributes.position.needsUpdate=!0,Te.material.opacity=Math.min(.17,ie/22*.17)*(.25+.75*oe),Te.material.color.copy(e).lerp(new Le("#d9925c"),.5)}}}function Qd(){let i=new Et,e=new Rt({color:"#ece0c4",roughness:.75}),t=new Rt({color:"#c98a4b",roughness:.8}),n=new Rt({color:"#7d9270",roughness:.6}),s=(l,c,h)=>{let d=new _i;d.moveTo(...l[0]),l.slice(1).forEach(p=>p.length===2?d.lineTo(...p):d.quadraticCurveTo(...p)),d.closePath();let u=new Zi(d,{depth:c,bevelEnabled:!1,curveSegments:20});return u.translate(0,0,-c/2),new Oe(u,h)};for(let l=0;l<4;l++){let c=new Et;c.rotation.y=l*Math.PI/2+Math.PI/4,c.add(s([[3,17],[6.5,17],[9,6,21,0],[13,0],[5.5,5,3,13]],5,e)),c.add(s([[1,19],[4.2,19],[2.8,30,6.2,39.5],[3,38],[1,38]],4.4,e));let h=s([[1,19],[3.1,19],[2.1,30,3.4,37],[1,37]],4.8,n);c.add(h),i.add(c)}let r=(l,c,h,d,u)=>{let p=new Oe(new At(l,c,h,48),u);p.position.y=d,i.add(p)};r(12.5,11.5,2.4,16.6,t),r(12.8,12.8,.5,18,e),r(9.5,11.6,1.2,14.9,e),r(4,4.6,15,8,t),r(4.4,3.4,2,39,e),r(3.4,3.8,1.6,40.8,t);let a=new Oe(new en(3.2,28,14,0,7,0,1.6),n);a.position.y=41.4,i.add(a);let o=new Oe(new qi(.25,4,8),e);return o.position.y=46,i.add(o),i}function jd(){let i=new Et,e=[],t=[],n=(r,a,o,l)=>{e.push(Wt(ls(new At(l*.32,l,o,10,5),.035).translate(r,o/2,a),"#efe3cb",.035)),e.push(Wt(new en(l*.34,10,8).scale(1,1.7,1).translate(r,o,a),"#efe3cb"));for(let c=2;c<o-.4;c+=1.15)for(let h=0;h<3;h++){let d=h/3*6.28+c,u=l*(1-.68*c/o)+.3;t.push(new At(.055,.055,.9,5).rotateZ(Math.PI/2).rotateY(-d).translate(r+Math.cos(d)*u,c,a+Math.sin(d)*u))}};e.push(Wt(new wt(26,6.4,15,26,6,15).translate(0,3.2,0),"#eaddc2",.03));for(let r=0;r<=8;r++)n(-13+r*3.25,7.6,r%2?8:8.8,.85),n(-13+r*3.25,-7.6,8.2,.85);for(let r=1;r<4;r++)n(-13.2,-7.6+r*3.8,8.4,.85),n(13.2,-7.6+r*3.8,8.4,.85);[[-7.5,4.6,15.5],[8.5,1.5,13]].forEach(([r,a,o])=>n(r,a,o,3));let s=new Oe(hn(e),new Rt({vertexColors:!0,roughness:.95}));return i.add(s,new Oe(hn(t),new Rt({color:"#4a2f1d"}))),[-6.5,0,6.5].forEach(r=>{let a=new Oe(new wt(1.5,2.7,.3),new Rt({color:"#5b371f"}));a.position.set(r*1+1.6,1.35,7.55),i.add(a)}),{groupe:i}}var Rl=[[0,[15.5,1.55,9.2],[1.6,2.35,0],34,1],[.1,[14,1.7,10.4],[1.8,2.2,0],35,1],[.2,[1.6,1.9,17],[1.2,3.5,0],37,0],[.29,[-1.8,1.6,15.5],[.4,3.3,0],38,0],[.37,[-15,4.2,6],[0,2.4,0],40,0],[.425,[-8.6,2.75,.4],[2,2.6,0],48,0],[.4251,[-6.3,2.72,0],[6,2.62,0],62,0],[.52,[-2.9,2.72,0],[7,2.5,.1],62,0],[.63,[4.1,2.62,0],[20,2.35,0],58,0],[.6301,[9.5,2.5,-1.6],[30,2.6,-1],52,0],[.7,[16.5,1.15,-6.6],[1.6,2.25,0],36,-1.3],[.78,[14,1.35,-9.4],[1.4,2.3,0],36,-1.3],[.87,[-17,9.5,11],[7,.6,0],42,0],[.95,[-2.5,2.2,21],[1.5,5,-4],40,.4],[1,[.6,2,22],[2.2,5.3,-4],39,.4]],ef=[.42505,.63005];async function tf(i,{reduit:e}){let t=Math.min(innerWidth,innerHeight)<700||(navigator.hardwareConcurrency||8)<=4,n=new wi({canvas:i,antialias:!0,powerPreference:"high-performance"});n.toneMapping=ri,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=ts;let s=Math.min(devicePixelRatio||1,t?1.5:1.75),r=new Mn,a=new Dt(36,1,.05,900);r.fog=new Er("#ffc48c",.0072);let{dome:o,etat:l}=$d();r.add(o);let c=new es("#fff",3);c.castShadow=!0,c.shadow.mapSize.setScalar(t?1024:2048),Object.assign(c.shadow.camera,{left:-24,right:24,top:18,bottom:-18,near:1,far:120}),c.shadow.bias=-5e-4,c.shadow.normalBias=.05;let h=new Ki("#fff","#b8683a",1);r.add(c,c.target,h);let d=await kd({leger:t});r.add(d.groupe);let u=Tl(d.logo);r.add(u);let p=Kd({leger:t,brume:r.fog.color});r.add(p.groupe);let f=Qd();f.scale.setScalar(.62),r.add(f);let x=jd();r.add(x.groupe),r.add(d.spot);let m=[0,1].map(()=>new Qi("#ffe2b0",0,7,1.6));r.add(...m);let _=new $s(n),v=new Mn,E=new Oe(o.geometry,o.material),S=new Oe(new Wn(390,24).rotateX(-Math.PI/2),new Ht({color:"#7a4526"}));S.position.y=-3,v.add(E,S);let w=null,M=-1,g=Z=>{if(Math.abs(Z-M)<.06)return;M=Z,S.material.color.set("#94552f").multiplyScalar(Math.max(.06,1-l.nuit));let Pe=_.fromScene(v,0,.1,1e3);r.environment=Pe.texture,w?.dispose(),w=Pe},y=new I,R=new I,A=new I,P=new I,N=0,L=0,G=0,U=0,k=0,B=0,O=0,F=0,W=0,ae=0,me=!0,Te=0,V=0,ie=0;function oe(){N=i.clientWidth,L=i.clientHeight,!(!N||!L)&&(n.setPixelRatio(s),n.setSize(N,L,!1),a.aspect=N/L)}let pe=Z=>21*Ii(.03,.16,Z)*(1-Ii(.9,.985,Z));function le(Z){let Pe=0;for(;Pe<Rl.length-2&&Z>Rl[Pe+1][0];)Pe++;let J=Rl[Pe],te=Rl[Pe+1],se=(Z-J[0])/(te[0]-J[0]);se=gn.clamp(se,0,1),se=se*se*(3-2*se)*.6+se*.4,y.set(...J[1]).lerp(A.set(...te[1]),se),R.set(...J[2]).lerp(P.set(...te[2]),se);let ye=Z>ef[0]&&Z<ef[1];if(!ye&&Pe!==4&&Pe!==9){let Je=A.set(...J[1]).distanceTo(P.set(...J[2])),Qe=A.set(...te[1]).distanceTo(P.set(...te[2])),rt=y.clone().sub(R);y.copy(R).add(rt.setLength(Je+(Qe-Je)*se)),y.y=Math.max(y.y,.9)}let fe=N/L<.9||N<=700&&L>480,Be=J[3]+(te[3]-J[3])*se;if(fe&&!ye){let Je=gn.clamp(1.35/(N/L)*.62,N/L>.8?1.3:1,1.75);y.sub(R).multiplyScalar(Je).add(R),y.y=Math.min(y.y,13)}a.fov=fe?Be+9:Be,a.position.copy(y),a.position.x+=O*.35,a.position.y=Math.max(.7,a.position.y-F*.18),ye&&!e&&(a.position.y+=Math.sin(B*5.1)*.005,a.position.z+=Math.sin(B*1.7)*.008),a.lookAt(R);let Ne=J[4]+(te[4]-J[4])*se;fe?a.setViewOffset(N,L,0,ye?L*.06:L*(L<660?.2:.13),N,L):a.setViewOffset(N,L,-Ne*N*(L<480?.2:.17),0,N,L),a.updateProjectionMatrix(),d.groupe.visible=!ye,u.visible=ye,o.position.copy(a.position)}function Q(Z){B+=Z,G+=(U-G)*(e?1:1-Math.exp(-Z*5.5)),Math.abs(U-G)<1e-5&&(G=U),O+=(W-O)*.05,F+=(ae-F)*.05;let Pe=e?0:pe(G),J=Pe*Z;k+=J,d.tourner(J),l.regler(G),le(G),r.fog.color.copy(l.bas).lerp(l.haut,.12),r.fog.density=.0066+l.nuit*.004;let te=u.visible;te&&u.userData.gens.hotesse.position.set(...N/L<.9?[5.42,1.3,.33]:[4.78,1.3,.5]),te&&u.userData.gens.animer(e?0:B,Z,a.position),c.color.copy(l.soleil),c.intensity=l.int*(te?.75:1),c.position.copy(l.dir).multiplyScalar(60),h.color.copy(l.haut).lerp(new Le("#fff"),.5),h.groundColor.set(te?"#e9d2b4":"#b8683a").lerp(new Le("#4a4668"),te?0:l.nuit),h.intensity=l.amb*(te?1.5:1.15),r.environmentIntensity=te?.35:.95+l.nuit*.8,g(G),d.nuit(Ii(.62,.86,G)),p.maj(k,Pe,1-l.nuit),f.position.set(-78-Ii(.03,.4,G)*240,-.5,-24),f.visible=G<.33,x.groupe.position.set(9+(1-Ii(.8,.985,G))*150,0,-25),x.groupe.visible=G>.8;let se=Ii(.84,.95,G),ye=x.groupe.position.x;m.forEach((fe,Be)=>{te?(fe.color.set("#ffe2b0"),fe.intensity=5,fe.distance=7,fe.position.set(Be?2.5:-3,3.1,0)):(fe.color.set("#ffb765"),fe.intensity=se*130,fe.distance=38,fe.position.set(ye+(Be?9:-5),1.4,-11))}),n.render(r,a)}function we(Z){if(!me)return;requestAnimationFrame(we);let Pe=Math.min(.05,(Z-Te)/1e3||.016);Te&&++ie>20&&(Z-Te>30&&V++,ie>80&&(V>30&&s>.75&&(s=Math.max(.75,s*.8),oe()),ie=0,V=0)),Te=Z,Q(Pe)}oe(),addEventListener("resize",oe),!e&&matchMedia("(hover:hover)").matches&&addEventListener("pointermove",Z=>{W=Z.clientX/innerWidth-.5,ae=Z.clientY/innerHeight-.5},{passive:!0}),await document.fonts.ready,Q(.016);let re=[];return[d.groupe,u,f,x.groupe].forEach(Z=>{Z.visible=!0}),r.traverse(Z=>{Z.frustumCulled&&(Z.frustumCulled=!1,re.push(Z))}),n.compile(r,a),n.render(r,a),re.forEach(Z=>{Z.frustumCulled=!0}),Q(.016),requestAnimationFrame(we),{aller:Z=>{U=Z},activer(Z){Z!==me&&(me=Z,Z&&(Te=0,requestAnimationFrame(we)))},figer(Z){me=!1,U=G=Z;for(let Pe=0;Pe<3;Pe++)Q(.016);O=F=0}}}var Pi=[["C\xF4t\xE9 hublot",[-2.05,2.84,.9],-76,-9],["C\xF4t\xE9 couloir",[-2.05,2.84,-.42],-94,-9],["Au fond du car",[-6.5,2.86,0],-90,-8],["Pr\xE8s du chauffeur",[4.35,2.8,.42],-44,-11]],aa=[{nom:"Votre h\xF4tesse",texte:"Une h\xF4tesse vous accueille et sert le repas \xE0 votre place.",p:[0,0,0]},{nom:"Les \xE9crans",texte:"Quatre \xE9crans \xE0 bord pour voir des films pendant le trajet.",p:[4.85,3.14,0]},{nom:"Le repas servi",texte:"Un repas, une boisson chaude et une boisson fra\xEEche sont compris dans le billet.",p:[-1.5,2.2,.8]},{nom:"Les porte-bagages",texte:"Votre bagage \xE0 main reste au-dessus de vous.",p:[.9,3.12,-.72]},{nom:"Le chauffeur",texte:"Deux chauffeurs se relaient, sans arr\xEAt en cours de route.",p:[5.14,2.12,-.5]}];function nf(i){let e=new Mn,t=Tl(i);t.visible=!0;let[n,s]=t.children.slice(-2);t.children.forEach(O=>{O.position.z>1.1&&Math.abs(O.position.x+1.84)<.05&&(O.visible=!1)}),n.position.set(-1.52,2.1,.88),s.position.set(-1.52,2.1,-.44),e.add(t);let r=document.createElement("canvas");r.width=256,r.height=512;let a=r.getContext("2d");a.fillStyle="#4a4644",a.fillRect(0,0,256,512);for(let O=0;O<2600;O++)a.fillStyle=`rgb(${O%2?"255 240 220":"0 0 0"} / .07)`,a.fillRect(Math.random()*256,Math.random()*512,2,2);a.fillStyle="#efe9dc",a.fillRect(8,0,6,512),a.fillRect(242,0,6,512),a.fillRect(124,0,8,210);let o=new Zt(r);o.colorSpace=xt,o.wrapT=Pn,o.repeat.set(1,30),o.anisotropy=8;let l=new Oe(new Ut(8,300),new Ht({map:o}));l.rotation.set(-Math.PI/2,0,-Math.PI/2),l.position.set(60,0,-1.9),e.add(l);let c=t.userData.gens,h=document.createElement("canvas");h.width=2048,h.height=512;let d=h.getContext("2d"),u=d.createLinearGradient(0,0,0,512);[[0,"#5f9bd0"],[.4,"#bcd9e6"],[.52,"#ffe3b5"],[.535,"#c98a4e"],[.7,"#a85a30"],[1,"#8a4526"]].forEach(O=>u.addColorStop(...O)),d.fillStyle=u,d.fillRect(0,0,2048,512);let p=7,f=()=>(p=p*16807%2147483647)/2147483647;for(let O=0;O<260;O++){let F=f()*2048,W=4+f()**3*30,ae=270+W*.5;d.fillStyle=`hsl(${70+f()*40} ${28+f()*18}% ${20+f()*14}%)`,d.fillRect(F-.7,ae-W*.7,1.6,W*.8),[[0,-1,.62],[-.45,-.8,.42],[.45,-.82,.42]].forEach(([me,Te,V])=>{d.beginPath(),d.ellipse(F+me*W,ae+Te*W,V*W,V*W*.55,0,0,7),d.fill()})}for(let O=0;O<900;O++){let F=276+f()**2*200,W=3+(F-270)*.28;d.fillStyle=`hsl(${32+f()*38} ${40+f()*20}% ${26+f()*16}% / .5)`,d.beginPath(),d.ellipse(f()*2048,F,W,W*.22,0,0,7),d.fill()}let x=new Zt(h);x.colorSpace=xt,x.wrapS=Pn;let m=new Oe(new en(200,40,20),new Ht({map:x,side:Gt,toneMapped:!1}));m.position.y=2.6,e.add(m);let _=new es("#fff0d2",2.1);_.position.set(8,14,20);let v=new Ki("#fff","#e9d2b4",1.9),E=[];e.add(v,_),[-4.5,0,3.4].forEach(O=>{let F=new Qi("#ffe2b0",4,7,1.6);F.position.set(O,3.1,0),E.push(F),e.add(F)});let S=new Float32Array(1500);for(let O=0;O<500;O++){let F=f()*6.283,W=.06+f()**1.6*1.2;S.set([Math.cos(F)*Math.cos(W)*190,2.6+Math.sin(W)*190,Math.sin(F)*Math.cos(W)*190],O*3)}let w=new dt;w.setAttribute("position",new yt(S,3));let M=new Xi(w,new gi({color:"#fff",size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));e.add(M);let g=document.createElement("canvas");g.width=g.height=128;let y=g.getContext("2d"),R=y.createRadialGradient(64,104,4,64,78,62);R.addColorStop(0,"rgb(255 240 200 / .95)"),R.addColorStop(.5,"rgb(255 225 170 / .4)"),R.addColorStop(1,"rgb(255 220 160 / 0)"),y.fillStyle=R,y.fillRect(0,0,128,128);let A=new Oe(new Ut(16,60),new Ht({map:new Zt(g),transparent:!0,opacity:0,depthWrite:!1,blending:bi}));A.rotation.set(-Math.PI/2,0,-Math.PI/2),A.position.set(36,.06,-1.2),e.add(A);let P=[1,-1].map(O=>{let F=new Oe(new wt(12.4,.025,.025),new Ht({color:"#3f7dff",transparent:!0,opacity:0,toneMapped:!1}));return F.position.set(-.7,2.95,O*.92),e.add(F),F}),N=new Le("#fff"),L=new Le("#18214a"),G=new Le("#fff"),U=new Le("#5b74d8"),k=[];t.traverse(O=>{O.material?.emissiveIntensity===.5&&k.push(O.material)});function B(O){m.material.color.copy(N).lerp(L,O),l.material.color.copy(N).lerp(L,O*.8),M.material.opacity=Math.max(0,O*1.3-.3),A.material.opacity=O*.75,v.intensity=1.9-1.5*O,v.color.copy(G).lerp(U,O),_.intensity=2.1*(1-O),E.forEach(F=>{F.intensity=4-1.6*O}),P.forEach(F=>{F.material.opacity=O}),k.forEach(F=>{F.emissiveIntensity=.5-.4*O})}return{scene:e,cabine:t,gens:c,nuit:B,rouler:O=>{o.offset.y=O*1.9%1}}}async function sf(){let i=new Image;i.src=ia,await i.decode();let{scene:e,gens:t,nuit:n,rouler:s}=nf(i);return t.entrer(2.6),{scene:e,maj(r,a,o,l,c){t.appeler(l),t.animer(r,a,o),n(c),s(r)}}}async function rf(i,{reduit:e}){let t=new Image;t.src=ia,await t.decode();let n=new wi({canvas:i,antialias:!0,powerPreference:"low-power"});n.toneMapping=ri,n.toneMappingExposure=1.08;let{scene:s,gens:r,rouler:a}=nf(t),o=new Dt(66,1,.05,400),l=[.3,.5,-3.5,2.4],c=0,h=0;r.entrer(e?l[0]:3.7),r.appeler(l[0]);let d=1,u=1,p=Pi[0][2],f=Pi[0][3],x=p,m=f,_=!0,v=new I(...Pi[0][1]),E=v.clone(),S=new I;function w(){let M=r.hotesse.position;aa[0].p=[M.x,M.y+1,M.z],o.position.copy(v),o.rotation.set(gn.degToRad(f),gn.degToRad(p),0,"YXZ"),o.updateMatrixWorld(),n.render(s,o),i.dataset.cap=p.toFixed(1);let g=[],y=S.set(M.x,M.y+1.55,M.z).project(o),R=S.z<1?(y.x+1)/2*d:-999,A=(1-y.y)/2*u;aa.forEach(P=>{if(!P.placer)return;S.set(...P.p).project(o);let N=(S.x+1)/2*d,L=(1-S.y)/2*u,G=S.z<1&&N>30&&N<d-60&&L>30&&L<u-40&&!(P!==aa[0]&&N>R-170&&N<R+50&&Math.abs(L-A)<46)&&!g.some(([U,k])=>Math.abs(U-N)<210&&Math.abs(k-L)<54);G&&g.push([N,L]),P.placer(N,L,G)})}return{places:Pi.map(M=>M[0]),reperes:aa.map(M=>M),taille(M,g){d=M,u=g,n.setPixelRatio(Math.min(devicePixelRatio||1,1.6)),n.setSize(M,g,!1),o.aspect=M/g,o.fov=M<g?78:62,o.updateProjectionMatrix(),_=!0},tourner(M,g){x-=M*.16,m=Math.max(-60,Math.min(55,m-g*.13))},asseoir(M){E.set(...Pi[M][1]),x=Pi[M][2]+Math.round((x-Pi[M][2])/360)*360,m=Pi[M][3],r.appeler(l[M]),e&&r.entrer(l[M])},pas(M){let g=e?1:1-Math.exp(-M*8),y=e?1:1-Math.exp(-M*3.2);p+=(x-p)*g,f+=(m-f)*g,v.lerp(E,y);let R=Math.abs(x-p)+Math.abs(m-f)>.02||v.distanceTo(E)>.003;c+=M,e||a(c),r.animer(e?0:c,e?1:M,v);let A=_;return(R||A||!e&&++h%2)&&w(),_=!1,!e||R||A},fermer(){aa.forEach(M=>{M.placer=null}),s.traverse(M=>{M.geometry?.dispose(),[M.material].flat().forEach(g=>{g?.map?.dispose(),g?.dispose()})}),n.dispose(),n.forceContextLoss()}}}var bn=(i,e,t)=>Math.min(t,Math.max(e,i)),fh=i=>(i=bn(i,0,1),i*i*(3-2*i)),Cl=(i,e,t)=>i+(e-i)*t,af={"gare-facade":{fuite:[.5,.66],mur:[-9,-9,9,.735],loin:10,t:.42,plans:[[[[.392,.505],[.566,.505],[.566,.715],[.392,.715]],[17]],[[[.6,.505],[.775,.505],[.785,.715],[.6,.715]],[17]],[[[.375,.64],[.415,.64],[.415,.74],[.375,.74]],[9]],[[[.69,.64],[.725,.64],[.725,.74],[.69,.74]],[9]]],de:[.5,.52],vers:[.48,.6],mob:[[.3,.5],[.48,.6]],cible:[.482,.6],pas:.5},"gare-quai":{fuite:[.38,.35],mur:[.2,.13,.545,.47],loin:10,t:.46,plans:[[[[.505,.42],[.52,.34],[.74,.39],[.83,.39],[.825,.6],[.74,.665],[.62,.6],[.5,.48]],[.5,9,.72,4.3]],[[[.305,.5],[.33,.38],[.45,.37],[.5,.47],[.505,.74],[.35,.8],[.32,.76]],[3]]],de:[.36,.5],vers:[.66,.46],mob:[[.3,.5],[.68,.5]],cible:[.6,.47],pas:.2},"salle-attente":{fuite:[.34,.33],mur:[.245,.215,.655,.55],loin:8,t:.45,plans:[[[[.92,-.2],[1.2,-.2],[1.2,1.2],[.89,1.2]],[2.5]],[[[.885,.39],[.96,.38],[.95,.64],[.905,.63]],[2.4]],[[[.35,.5],[.4,.48],[.43,.56],[.52,.72],[.58,.88],[.55,.93],[.44,.86],[.34,.76]],[3]]],de:[.58,.5],vers:[.45,.38],mob:[[.72,.5],[.47,.4]],cible:[.47,.4],pas:.33},guichet:{fuite:[.45,.42],mur:[-9,-9,9,9],loin:3.4,t:.4,plans:[[[[.245,.3],[.3,.28],[.35,.4],[.37,.62],[.42,.72],[.25,.74]],[4.4]],[[[.27,.8],[.76,.76],[.76,.9],[.3,.9]],[2.7]],[[[.74,.2],[.8,.1],[.94,.14],[1.2,.3],[1.2,1.2],[.74,1.2],[.76,.75],[.5,.77],[.5,.69],[.74,.69],[.76,.5]],[2.1]]],de:[.62,.5],vers:[.46,.52],mob:[[.86,.5],[.36,.5]],cible:[.42,.55],pas:.3,cote:-.32},depart:{fuite:[.86,.42],mur:[-9,-9,9,.56],loin:12,t:.42,plans:[[[[.32,.72],[.33,.4],[.38,.18],[.6,.09],[.72,.1],[1.2,.32],[1.2,.56],[.76,.72],[.6,.8]],[.4,4.6,1,10]],[[[.07,.7],[.1,.4],[.18,.26],[.36,.22],[.34,.7]],[6.4]],[[[.1,.83],[.19,.55],[.23,.5],[.26,.56],[.28,.8],[.14,.86]],[4.5]]],de:[.42,.5],vers:[.6,.42],mob:[[.24,.5],[.62,.45]],cible:[.62,.4],pas:.46},hotesses:{fuite:[.6,.32],mur:[-9,-9,9,.66],loin:6,t:.4,plans:[[[[.51,.01],[.69,.01],[.69,.72],[.52,.7]],[8.5]],[[[.02,.5],[.05,.28],[.24,.24],[.44,.24],[.45,.4],[.44,.86],[.4,.92],[.28,.88],[.05,.8]],[.05,5,.42,3.4]],[[[.6,.55],[.63,.27],[.74,.25],[.9,.24],[.92,.5],[.86,1],[.6,.94]],[.62,3.5,.88,3.1]]],de:[.46,.5],vers:[.6,.36],mob:[[.22,.5],[.7,.4]],cible:[.585,.36],pas:.3},interieur:{fuite:[.552,.478],mur:[.495,.42,.605,.57],loin:14,t:.5,plans:[[[[-.2,.62],[.18,.6],[.27,.7],[.28,1.2],[-.2,1.2]],[1.35]],[[[.24,.54],[.45,.52],[.46,.72],[.4,1.1],[.24,1.1]],[2.3]],[[[.64,.53],[.84,.52],[.84,1.1],[.68,1.1]],[2.3]],[[[.77,.62],[1.2,.58],[1.2,1.2],[.77,1.2]],[1.35]]],de:[.5,.52],vers:[.55,.5],mob:[[.5,.5],[.55,.5]],cible:[.552,.5],pas:.085}},Yx=(i,e,t)=>{let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++)t[s][1]>e!=t[r][1]>e&&i<(t[r][0]-t[s][0])*(e-t[s][1])/(t[r][1]-t[s][1])+t[s][0]&&(n=!n);return n};function Zx(i,e){let r=new Float32Array(100113),a=new Float32Array(33371*2),o=[],[l,c]=i.fuite,[h,d,u,p]=i.mur,f=i.loin;i.dist=(m,_)=>{let v=Math.min(f,m>l?f*(u-l)/(m-l):f*(h-l)/(m-l||-1e-6),_>c?f*(p-c)/(_-c):f*(d-c)/(_-c||-1e-6));for(let[E,S]of i.plans)Yx(m,_,E)&&(v=S.length===1?S[0]:Cl(S[1],S[3],bn((m-S[0])/(S[2]-S[0]),0,1)));return v},i.point=(m,_,v=i.dist(m,_))=>[(m-l)*2*i.t*e*v,(c-_)*2*i.t*v,-v];for(let m=0,_=0;m<=150;m++)for(let v=0;v<=220;v++,_++){let E=-.1+v/220*1.2,S=-.1+m/150*(1+2*.1);r.set(i.point(E,S),_*3),a.set([bn(E,.004,.996),1-bn(S,.006,.99)],_*2),v<220&&m<150&&o.push(_,_+220+1,_+1,_+1,_+220+1,_+220+2)}let x=new dt;return x.setAttribute("position",new yt(r,3)),x.setAttribute("uv",new yt(a,2)),x.setIndex(o),x}var of="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";async function lf(i,{souffler:e}){let t=Math.min(innerWidth,innerHeight)<700,n=new wi({canvas:i,antialias:!0,powerPreference:"high-performance"});n.setClearColor("#1f0d07"),n.toneMapping=ri,n.toneMappingExposure=1.08;let s=1,r=1,a=Math.min(devicePixelRatio||1,t?1.5:1.6),o=[0,0],l=0,c=Math.min(8,n.capabilities.getMaxAnisotropy()),h=(Q,we)=>{Q.image=we,Q.needsUpdate=!0},d=()=>{let Q=new Yt;return Q.colorSpace=xt,Q.generateMipmaps=!0,Q.minFilter=oi,Q.anisotropy=c,Q},u={};for(let[Q,we]of Object.entries(af))u[Q]={f:we,scene:null,cam:new Dt,large:0};let p=Q=>new Promise((we,re)=>{let Z=new Image;Z.onload=()=>(Z.decode?.()??Promise.resolve()).catch(()=>{}).then(()=>we(Z)),Z.onerror=()=>re(new Error("r\xE9seau")),Z.src=Q}),f=Promise.resolve(),x=()=>f=f.then(e);async function m(Q,we){let re=u[Q],Z=await p(`img/${Q}${we?"":"-640"}.webp`);await x(),!(Z.naturalWidth<=re.large)&&(re.scene?re.tex.dispose():(re.r=Z.naturalWidth/Z.naturalHeight,re.tex=d(),re.scene=new Mn,re.scene.add(new Oe(Zx(re.f,re.r),new Ht({map:re.tex,toneMapped:!1,side:Jt})))),re.large=Z.naturalWidth,h(re.tex,Z),n.initTexture(re.tex))}function _(Q,we){let re=u[Q];if(!re.scene)return!1;let{f:Z,cam:Pe,r:J}=re,te=s/r,se=te<.9,[ye,fe]=se?Z.mob:[Z.de,Z.vers],Be=fh(we),Ne=Math.pow(bn(we,0,1.15),1.7)*Z.pas,Je=1.05+.06*Be,Qe=(te>J?1:te/J)/Je,rt=(te>J?J/te:1)/Je,z=bn(Cl(ye[0],fe[0],Be)+o[0]*.22,Qe/2+.006,1-Qe/2-.006),It=bn(Cl(ye[1],fe[1],Be)+o[1]*.18,rt/2+.008,1-rt/2-.012),je=.05,pt=2*Z.t*J*je,_e=2*Z.t*je,[Mt,Ge]=Z.fuite;Pe.projectionMatrix.makePerspective((z-Qe/2-Mt)*pt,(z+Qe/2-Mt)*pt,(Ge-It+rt/2)*_e,(Ge-It-rt/2)*_e,je,60),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert();let We=Z.point(...Z.cible);return Pe.position.set(We[0]*Ne+(Z.cote||0)*(Be-.5)+o[0]*.5,We[1]*Ne-o[1]*.15,We[2]*Ne),Pe.updateMatrixWorld(),n.render(re.scene,Pe),!0}let v=[],E=60,S=d();S.generateMipmaps=!1,S.minFilter=qt;let w=document.createElement("canvas");w.width=20,w.height=24;let M=w.getContext("2d"),g=new Zt(w);g.colorSpace=xt;let y=-1,R={film:{value:S},flou:{value:g},cadre:{value:new gt},fondu:{value:0}},A=new Ut(2,2),P=new ji,N=new Mn,L=new Oe(A,new an({uniforms:R,vertexShader:of,depthTest:!1,toneMapped:!1,fragmentShader:`uniform sampler2D film, flou; uniform vec4 cadre; uniform float fondu; varying vec2 vUv; void main(){ vec2 p = (vUv - cadre.xy) / cadre.zw; vec3 b = texture2D(flou, vUv * vec2(.9, .74) + vec2(.05, .1)).rgb * .52; vec3 f = texture2D(film, clamp(p, .002, .998)).rgb; float m = mix(smoothstep(0., .14, p.y) * smoothstep(1., .9, p.y), smoothstep(0., .16, p.x) * smoothstep(1., .86, p.x) * step(0., p.y) * step(p.y, 1.), fondu); gl_FragColor = vec4(mix(b, f, m), 1.); #include <colorspace_fragment>
 }`.replace(" #include",`
#include`)}));L.frustumCulled=!1,N.add(L);function G(Q){let we=Math.round(bn(Q,0,1)*(E-1)),re=-1;for(let Be=0;Be<E&&re<0;Be++)re=v[we-Be]?we-Be:v[we+Be]?we+Be:-1;if(re<0)return!1;re!==y&&(y=re,h(S,v[re]),M.drawImage(v[re],0,0,20,24),g.needsUpdate=!0);let Z=v[re].naturalWidth/v[re].naturalHeight,Pe=1.02+.1*Math.sin(bn(Q,0,1)*Math.PI)+o[1]*.1,J=s>r*1.05,te,se,ye,fe;return J?(te=Math.min(s*.62,Math.max(r*Z,s*.54))*Pe,se=te/Z,ye=s*.67-te/2-o[0]*s*.1,fe=(r-se)*.92):(te=s*1.32*Pe,se=te/Z,ye=bn((s-te)/2-o[0]*s*.3,s-te,0),fe=r*.34-se/2),R.fondu.value=J?1:0,R.cadre.value.set(ye/s,1-(fe+se)/r,te/s,se/r),n.render(N,P),!0}async function U(Q,we){let re=[];for(let Z=0;Z<E;Z+=Q)v[Z]||re.push(Z);v[E-1]||re.push(E-1),await Promise.all([0,1,2,3].map(async()=>{for(;re.length&&we();){let Z=re.shift();try{v[Z]=await p(`img/tour/${String(Z+1).padStart(2,"0")}.webp`)}catch{}}}))}await e();let k=await sf(),B=new Dt(62,1,.05,400),O=new I,F=[[0,-6.7,2.86,0,-90,-7],[.2,-4.4,2.88,0,-90,-8],[.36,-2.4,2.9,.1,-84,-8],[.46,-2.05,2.84,.9,-76,-9],[.55,-2.05,2.84,.9,-124,-7],[.64,-2.05,2.84,.9,-78,-8],[.72,-1.3,2.92,.1,-88,-7],[.84,2.2,2.88,.02,-88,-7],[.93,4,2.84,.3,-70,-9],[1,4.35,2.8,.42,-43,-10]];function W(Q,we){Q=bn(Q,0,1);let re=0;for(;re<F.length-2&&Q>F[re+1][0];)re++;let Z=F[re],Pe=F[re+1],J=fh((Q-Z[0])/(Pe[0]-Z[0]))*.55+bn((Q-Z[0])/(Pe[0]-Z[0]),0,1)*.45,te=se=>Cl(Z[se],Pe[se],J);return O.set(te(1),te(2),te(3)),k.maj(l,we,O,Q<.3?.4:Q<.5?-.9:-5.6,fh((Q-.56)/.16)),B.fov=s<r?78:62,B.aspect=s/r,B.updateProjectionMatrix(),B.position.copy(O),B.position.y+=Math.sin(l*5.1)*.004,B.rotation.set(gn.degToRad(te(5)-o[1]*60),gn.degToRad(te(4)-o[0]*150),0,"YXZ"),B.updateMatrixWorld(),n.render(k.scene,B),!0}let ae=null,me=null,Te={a:{value:null},b:{value:null},k:{value:0},c:{value:new ce(.5,.5)}},V=new Mn,ie=new Oe(A,new an({uniforms:Te,vertexShader:of,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:"uniform sampler2D a, b; uniform float k; uniform vec2 c; varying vec2 vUv; float al(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } vec3 fl(sampler2D t, vec2 u, float z, float f){ vec3 s = vec3(0.); float j = al(gl_FragCoord.xy); for (int i = 0; i < 9; i++) { float e = z * (1. - f * (float(i) + j) / 9.); s += texture2D(t, c + (u - c) * e).rgb; } return s / 9.; } void main(){ float e = k * k * (3. - 2. * k); vec3 A = fl(a, vUv, 1. - .42 * e, .3 * e), B = fl(b, vUv, mix(1., .72, 1. - e), .26 * (1. - e)); float d = length((vUv - c) * vec2(1.3, 1.)); float m = smoothstep(0., 1., (e * 1.9 - d * .75) * 1.25); gl_FragColor = vec4(mix(A, B, m) + vec3(.16, .1, .03) * sin(e * 3.1416) * (1. - d * .6), 1.); }"}));ie.frustumCulled=!1,V.add(ie);let oe=new ce,pe=Q=>n.copyFramebufferToTexture(Q,oe),le=(Q,we,re)=>Q.type==="photo"?_(Q.img,we):Q.type==="tour"?G(we):W(we,re);return{async preparer(Q){await Promise.all([m("gare-facade"),m("gare-quai")]),Q()},async charger(Q){let we=Object.keys(af),re=Z=>Z.catch(()=>{});await Promise.all(we.map(Z=>re(m(Z)))),await U(6,Q);for(let Z of we)Q()&&await re(m(Z,!0));for(let Z of[3,1])await U(Z,Q);return we.every(Z=>u[Z].scene)&&v.filter(Boolean).length>8},pret:Q=>Q.type==="photo"?!!u[Q.img].scene:Q.type==="tour"?v.some(Boolean):!0,async chauffer(){await x(),await n.compileAsync(k.scene,B),await x(),W(0,.016)},taille(Q,we){s=Q,r=we,n.setPixelRatio(a),n.setSize(Q,we,!1),ae?.dispose(),me?.dispose();let re=()=>{let Z=new Rr(Math.floor(Q*a),Math.floor(we*a));return Z.minFilter=Z.magFilter=qt,Z.generateMipmaps=!1,Z};ae=re(),me=re(),Te.a.value=ae,Te.b.value=me},alleger(){a>.8&&(a=Math.max(.8,a*.8),this.taille(s,r))},dessiner(Q,we,re,Z,Pe,J,te){return l+=J,o=te,!re||Pe<=0?le(Q,we,J):le(Q,we,J)?(pe(ae),le(re,Z,0)?(pe(me),Te.k.value=Pe,Te.c.value.set(.5,.5),n.render(V,P),!0):le(Q,we,0)):!1}}}return vf(Jx);})();
