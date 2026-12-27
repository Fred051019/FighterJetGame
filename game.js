(()=>{var Om=Object.defineProperty;var km=(r,t)=>{for(var e in t)Om(r,e,{get:t[e],enumerable:!0})};var uf=0,kc=1,df=2;var Cs=1,ff=2,br=3,gn=0,$e=1,Ae=2,Is=0,wr=1,Bc=2,zc=3,Hc=4,Er=5;var Ps=100,pf=101,mf=102,gf=103,xf=104,yf=200,Tr=201,_f=202,vf=203,Gc=204,Ls=205,Mf=206,Sf=207,bf=208,wf=209,Ef=210,Tf=211,Af=212,Rf=213,Cf=214,zo=0,Ho=1,Go=2,fr=3,Vo=4,Wo=5,qo=6,Xo=7,Vc=0,If=1,Pf=2,Hi=0,Wc=1,qc=2,Xc=3,Ea=4,Yc=5,$c=6,Jc=7;var Kc=300,Fn=301,ss=302,Ta=303,Aa=304,Zn=1e3,cn=1001,Yo=1002,we=1003,xl=1004;var Zc=1005;var Ne=1006,Lf=1007;var Un=1008;var hi=1009,jc=1010,Qc=1011,Ar=1012,yl=1013,en=1014,Ti=1015,Ai=1016,_l=1017,vl=1018,Ds=1020,tu=35902,eu=35899,iu=1021,nu=1022,Ri=1023,dn=1026,xn=1027,Rr=1028,Ml=1029,rs=1030,Sl=1031;var bl=1033,Ra=33776,Ca=33777,Ia=33778,Pa=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Il=37496,Pl=37488,Ll=37489,La=37490,Dl=37491,Nl=37808,Fl=37809,Ul=37810,Ol=37811,kl=37812,Bl=37813,zl=37814,Hl=37815,Gl=37816,Vl=37817,Wl=37818,ql=37819,Xl=37820,Yl=37821,$l=36492,Jl=36494,Kl=36495,Zl=36283,jl=36284,Da=36285,Ql=36286;var ea=2300,$o=2301,Oo=2302,Pc=2303,Lc=2400,Dc=2401,Nc=2402;var Df=3200;var th=0,Nf=1,On="",He="srgb",ia="srgb-linear",na="linear",le="srgb";var ko=7680;var Ff=519,Uf=512,Of=513,kf=514,su=515,Bf=516,zf=517,ru=518,au=519,Hf=35044,yn=35048;var ou="300 es",zi=2e3,pr=2001;function Bm(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var zm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zm.Float16Array=Float16Array);function Hm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function mr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Gf(){let r=mr("canvas");return r.style.display="block",r}var Nd={},gr=null;function lu(...r){let t="THREE."+r.shift();gr?gr("log",t,...r):console.log(t,...r)}function Vf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ft(...r){r=Vf(r);let t="THREE."+r.shift();if(gr)gr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Nt(...r){r=Vf(r);let t="THREE."+r.shift();if(gr)gr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function un(...r){let t=r.join(" ");t in Nd||(Nd[t]=!0,Ft(...r))}function Wf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var qf={[zo]:zo,[Go]:qo,[Vo]:Vo,[fr]:Wo,[Ho]:Ho,[qo]:Go,[Xo]:Xo,[Wo]:fr},fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,Jo=180/Math.PI;function Na(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[r&255]+ai[r>>8&255]+ai[r>>16&255]+ai[r>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function Zt(r,t,e){return Math.max(t,Math.min(e,r))}function Gm(r,t){return(r%t+t)%t}function lc(r,t,e){return(1-e)*r+e*t}function eh(r){return Math.pow(2,Math.floor(Math.log2(r)))}function hu(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vm(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Wm(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],h=i[n+1],u=i[n+2],d=i[n+3],c=s[a+0],f=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==c||h!==f||u!==p){let m=l*c+h*f+u*p+d*y;m<0&&(c=-c,f=-f,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+c*o,h=h*g+f*o,u=u*g+p*o,d=d*g+y*o}else{l=l*g+c*o,h=h*g+f*o,u=u*g+p*o,d=d*g+y*o;let _=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=_,h*=_,u*=_,d*=_}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],h=i[n+2],u=i[n+3],d=s[a],c=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+u*d+l*f-h*c,t[e+1]=l*p+u*c+h*d-o*f,t[e+2]=h*p+u*f+o*c-l*d,t[e+3]=u*p-o*d-l*c-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(n/2),d=o(s/2),c=l(i/2),f=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=c*u*d+h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d-c*f*p;break;case"YXZ":this._x=c*u*d+h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d+c*f*p;break;case"ZXY":this._x=c*u*d-h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d-c*f*p;break;case"ZYX":this._x=c*u*d-h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d+c*f*p;break;case"YZX":this._x=c*u*d+h*f*p,this._y=h*f*d+c*u*p,this._z=h*u*p-c*f*d,this._w=h*u*d-c*f*p;break;case"XZY":this._x=c*u*d-h*f*p,this._y=h*f*d-c*u*p,this._z=h*u*p+c*f*d,this._w=h*u*d+c*f*p;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],d=e[10],c=i+o+d;if(c>0){let f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-h)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+n*h-s*l,this._y=n*u+a*l+s*o-i*h,this._z=s*u+a*h+i*l-n*o,this._w=a*u-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),u=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+l*h+a*d-o*u,this.y=i+l*u+o*h-s*d,this.z=n+l*d+s*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new O,Fd=new re,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h)}set(t,e,i,n,s,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],d=i[7],c=i[2],f=i[5],p=i[8],y=n[0],m=n[3],g=n[6],_=n[1],E=n[4],b=n[7],T=n[2],M=n[5],x=n[8];return s[0]=a*y+o*_+l*T,s[3]=a*m+o*E+l*M,s[6]=a*g+o*b+l*x,s[1]=h*y+u*_+d*T,s[4]=h*m+u*E+d*M,s[7]=h*g+u*b+d*x,s[2]=c*y+f*_+p*T,s[5]=c*m+f*E+p*M,s[8]=c*g+f*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*s*u+i*o*l+n*s*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=u*a-o*h,c=o*l-u*s,f=h*s-a*l,p=e*d+i*c+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(n*h-u*i)*y,t[2]=(o*i-n*a)*y,t[3]=c*y,t[4]=(u*e-n*l)*y,t[5]=(n*s-o*e)*y,t[6]=f*y,t[7]=(i*l-h*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(t,e)),this}rotate(t){return un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Ot,Ud=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let r={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===le&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===On?na:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[ia]:{primaries:t,whitePoint:i,transfer:na,toXYZ:Ud,fromXYZ:Od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:le,toXYZ:Ud,fromXYZ:Od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),r}var te=qm();function Ln(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function dr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Zs,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zs===void 0&&(Zs=mr("canvas")),Zs.width=t.width,Zs.height=t.height;let n=Zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ln(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ln(e[i]/255)*255):e[i]=Ln(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xm=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Na(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(uc(n[a].image)):s.push(uc(n[a]))}else s=uc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function uc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ko.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Ym=0,dc=new O,li=class r extends fn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=cn,n=cn,s=Ne,a=Un,o=Ri,l=hi,h=r.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Na(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zn:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zn:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Kc;li.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,h=l[0],u=l[4],d=l[8],c=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-c)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,b=(f+1)/2,T=(g+1)/2,M=(u+c)/4,x=(d+y)/4,w=(p+m)/4;return E>b&&E>T?E<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(E),n=M/i,s=x/i):b>T?b<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(b),i=M/n,s=w/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=x/s,n=w/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(c-u)*(c-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-y)/_,this.z=(c-u)/_,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends fn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new li({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Zo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},sa=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=we,this.minFilter=we,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=we,this.minFilter=we,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,a,o,l,h,u,d,c,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h,u,d,c,f,p,y,m)}set(t,e,i,n,s,a,o,l,h,u,d,c,f,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=u,g[10]=d,g[14]=c,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/js.setFromMatrixColumn(t,0).length(),s=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let c=a*u,f=a*d,p=o*u,y=o*d;e[0]=l*u,e[4]=-l*d,e[8]=h,e[1]=f+p*h,e[5]=c-y*h,e[9]=-o*l,e[2]=y-c*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*u,f=l*d,p=h*u,y=h*d;e[0]=c+y*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=y+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*u,f=l*d,p=h*u,y=h*d;e[0]=c-y*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=y-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*u,f=a*d,p=o*u,y=o*d;e[0]=l*u,e[4]=p*h-f,e[8]=c*h+y,e[1]=l*d,e[5]=y*h+c,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,f=a*h,p=o*l,y=o*h;e[0]=l*u,e[4]=y-c*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=f*d+p,e[10]=c-y*d}else if(t.order==="XZY"){let c=a*l,f=a*h,p=o*l,y=o*h;e[0]=l*u,e[4]=-d,e[8]=h*u,e[1]=c*d+y,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=y*d+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($m,t,Jm)}lookAt(t,e,i){let n=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Yn.crossVectors(i,Si),Yn.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Yn.crossVectors(i,Si)),Yn.normalize(),ho.crossVectors(Si,Yn),n[0]=Yn.x,n[4]=ho.x,n[8]=Si.x,n[1]=Yn.y,n[5]=ho.y,n[9]=Si.y,n[2]=Yn.z,n[6]=ho.z,n[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],d=i[5],c=i[9],f=i[13],p=i[2],y=i[6],m=i[10],g=i[14],_=i[3],E=i[7],b=i[11],T=i[15],M=n[0],x=n[4],w=n[8],C=n[12],R=n[1],N=n[5],U=n[9],D=n[13],k=n[2],q=n[6],j=n[10],V=n[14],et=n[3],X=n[7],nt=n[11],Mt=n[15];return s[0]=a*M+o*R+l*k+h*et,s[4]=a*x+o*N+l*q+h*X,s[8]=a*w+o*U+l*j+h*nt,s[12]=a*C+o*D+l*V+h*Mt,s[1]=u*M+d*R+c*k+f*et,s[5]=u*x+d*N+c*q+f*X,s[9]=u*w+d*U+c*j+f*nt,s[13]=u*C+d*D+c*V+f*Mt,s[2]=p*M+y*R+m*k+g*et,s[6]=p*x+y*N+m*q+g*X,s[10]=p*w+y*U+m*j+g*nt,s[14]=p*C+y*D+m*V+g*Mt,s[3]=_*M+E*R+b*k+T*et,s[7]=_*x+E*N+b*q+T*X,s[11]=_*w+E*U+b*j+T*nt,s[15]=_*C+E*D+b*V+T*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],d=t[6],c=t[10],f=t[14],p=t[3],y=t[7],m=t[11],g=t[15],_=l*f-h*c,E=o*f-h*d,b=o*c-l*d,T=a*f-h*u,M=a*c-l*u,x=a*d-o*u;return e*(y*_-m*E+g*b)-i*(p*_-m*T+g*M)+n*(p*E-y*T+g*x)-s*(p*b-y*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-i*(s*u-o*l)+n*(s*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=t[9],c=t[10],f=t[11],p=t[12],y=t[13],m=t[14],g=t[15],_=e*o-i*a,E=e*l-n*a,b=e*h-s*a,T=i*l-n*o,M=i*h-s*o,x=n*h-s*l,w=u*y-d*p,C=u*m-c*p,R=u*g-f*p,N=d*m-c*y,U=d*g-f*y,D=c*g-f*m,k=_*D-E*U+b*N+T*R-M*C+x*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return t[0]=(o*D-l*U+h*N)*q,t[1]=(n*U-i*D-s*N)*q,t[2]=(y*x-m*M+g*T)*q,t[3]=(c*M-d*x-f*T)*q,t[4]=(l*R-a*D-h*C)*q,t[5]=(e*D-n*R+s*C)*q,t[6]=(m*b-p*x-g*E)*q,t[7]=(u*x-c*b+f*E)*q,t[8]=(a*U-o*R+h*w)*q,t[9]=(i*R-e*U-s*w)*q,t[10]=(p*M-y*b+g*_)*q,t[11]=(d*b-u*M-f*_)*q,t[12]=(o*C-a*N-l*w)*q,t[13]=(e*N-i*C+n*w)*q,t[14]=(y*E-p*T-m*_)*q,t[15]=(u*T-d*E+c*_)*q,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,h=s*a,u=s*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,u*o+i,u*l-n*a,0,h*l-n*o,u*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,h=s+s,u=a+a,d=o+o,c=s*h,f=s*u,p=s*d,y=a*u,m=a*d,g=o*d,_=l*h,E=l*u,b=l*d,T=i.x,M=i.y,x=i.z;return n[0]=(1-(y+g))*T,n[1]=(f+b)*T,n[2]=(p-E)*T,n[3]=0,n[4]=(f-b)*M,n[5]=(1-(c+g))*M,n[6]=(m+_)*M,n[7]=0,n[8]=(p+E)*x,n[9]=(m-_)*x,n[10]=(1-(c+y))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=js.set(n[0],n[1],n[2]).length(),o=js.set(n[4],n[5],n[6]).length(),l=js.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Ji.copy(this);let h=1/a,u=1/o,d=1/l;return Ji.elements[0]*=h,Ji.elements[1]*=h,Ji.elements[2]*=h,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=d,Ji.elements[9]*=d,Ji.elements[10]*=d,e.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=zi,l=!1){let h=this.elements,u=2*s/(e-t),d=2*s/(i-n),c=(e+t)/(e-t),f=(i+n)/(i-n),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===zi)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===pr)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=zi,l=!1){let h=this.elements,u=2/(e-t),d=2/(i-n),c=-(e+t)/(e-t),f=-(i+n)/(i-n),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===zi)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===pr)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},js=new O,Ji=new ne,$m=new O(0,0,0),Jm=new O(1,1,1),Yn=new O,ho=new O,Si=new O,kd=new ne,Bd=new re,Qe=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],h=n[5],u=n[9],d=n[2],c=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Km=0,zd=new O,Qs=new re,Tn=new ne,co=new O,Jr=new O,Zm=new O,jm=new re,Hd=new O(1,0,0),Gd=new O(0,1,0),Vd=new O(0,0,1),Wd={type:"added"},Qm={type:"removed"},tr={type:"childadded",child:null},fc={type:"childremoved",child:null},pc=!0,mc=!0,mi=class r extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new O,e=new Qe,i=new re,n=new O(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ot}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Vd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Jr,co,this.up):Tn.lookAt(co,Jr,this.up),this.quaternion.setFromRotationMatrix(Tn),n&&(Tn.extractRotation(n.matrixWorld),Qs.setFromRotationMatrix(Tn),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),tr.child=t,this.dispatchEvent(tr),tr.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qm),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,Zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),c=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=t}};mi.DEFAULT_UP=new O(0,1,0);var ee=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(h,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],c=u.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&c>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},vs={h:0,s:0,l:0};function gc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=Gm(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=gc(a,s,t+1/3),this.g=gc(a,s,t),this.b=gc(a,s,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=He){function i(s){s!==void 0&&parseFloat(s)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=Xf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return te.workingToColorSpace(oi.copy(this),t),Math.round(Zt(oi.r*255,0,255))*65536+Math.round(Zt(oi.g*255,0,255))*256+Math.round(Zt(oi.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(oi.copy(this),e);let i=oi.r,n=oi.g,s=oi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=He){te.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,n=oi.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(vs),Ki.s===0&&(Ki.h=vs.h),vs.s===0&&(vs.h=Ki.h);let i=lc(Ki.h,vs.h,e),n=lc(Ki.s,vs.s,e),s=lc(Ki.l,vs.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Vt;Vt.NAMES=Xf;var aa=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _r=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zi=new O,An=new O,xc=new O,Rn=new O,er=new O,ir=new O,qd=new O,yc=new O,_c=new O,vc=new O,Mc=new se,Sc=new se,bc=new se,oa=class r{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Zi.subVectors(t,e),n.cross(Zi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Zi.subVectors(n,e),An.subVectors(i,e),xc.subVectors(t,e);let a=Zi.dot(Zi),o=Zi.dot(An),l=Zi.dot(xc),h=An.dot(An),u=An.dot(xc),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;let c=1/d,f=(h*l-o*u)*c,p=(a*u-o*l)*c;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,i),bc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Mc,s.x),a.addScaledVector(Sc,s.y),a.addScaledVector(bc,s.z),a}static isFrontFacing(t,e,i,n){return Zi.subVectors(i,e),An.subVectors(t,e),Zi.cross(An).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zi.subVectors(this.c,this.b),An.subVectors(this.a,this.b),Zi.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;er.subVectors(n,i),ir.subVectors(s,i),yc.subVectors(t,i);let l=er.dot(yc),h=ir.dot(yc);if(l<=0&&h<=0)return e.copy(i);_c.subVectors(t,n);let u=er.dot(_c),d=ir.dot(_c);if(u>=0&&d<=u)return e.copy(n);let c=l*d-u*h;if(c<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(er,a);vc.subVectors(t,s);let f=er.dot(vc),p=ir.dot(vc);if(p>=0&&f<=p)return e.copy(s);let y=f*h-l*p;if(y<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(ir,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return qd.subVectors(s,n),o=(d-u)/(d-u+(f-p)),e.copy(n).addScaledVector(qd,o);let g=1/(m+y+c);return a=y*g,o=c*g,e.copy(i).addScaledVector(er,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ji):ji.fromBufferAttribute(s,a),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),fo.subVectors(this.max,Kr),nr.subVectors(t.a,Kr),sr.subVectors(t.b,Kr),rr.subVectors(t.c,Kr),!wc(e0,nr,sr,rr,fo)))return!1;$n.subVectors(sr,nr),Jn.subVectors(rr,sr),Ms.subVectors(nr,rr);let e=[0,-$n.z,$n.y,0,-Jn.z,Jn.y,0,-Ms.z,Ms.y,$n.z,0,-$n.x,Jn.z,0,-Jn.x,Ms.z,0,-Ms.x,-$n.y,$n.x,0,-Jn.y,Jn.x,0,-Ms.y,Ms.x,0];return wc(e,nr,sr,rr,fo)?(po.crossVectors($n,Jn),e=[po.x,po.y,po.z],wc(e,nr,sr,rr,fo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new O,new O,new O,new O,new O,new O,new O,new O],ji=new O,uo=new pn,nr=new O,sr=new O,rr=new O,$n=new O,Jn=new O,Ms=new O,Kr=new O,fo=new O,po=new O,Ss=new O,e0=[1,0,0,0,1,0,0,0,1];function wc(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Ss.fromArray(r,s);let o=n.x*Math.abs(Ss.x)+n.y*Math.abs(Ss.y)+n.z*Math.abs(Ss.z),l=t.dot(Ss),h=e.dot(Ss),u=i.dot(Ss);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var De=new O,mo=new Gt,i0=0,Ce=class extends fn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hf,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wm(t,this.array)}};var la=class extends Ce{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends Ce{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Ce{constructor(t,e,i){super(new Float32Array(t),e,i)}},n0=new pn,Zr=new O,Ec=new O,jn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):n0.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Zr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Ec)),this.expandByPoint(Zr.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},s0=0,Bi=new ne,Tc=new mi,ar=new O,bi=new pn,jr=new pn,ln=new O,go=new O,xo=new O,Fe=class r extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bm(t)?ha:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ot().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];bi.setFromBufferAttribute(s),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,bi.min),xo.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(go.addVectors(bi.min,jr.min),xo.addVectors(bi.max,jr.max),bi.expandByPoint(go),bi.expandByPoint(xo)):(bi.expandByPoint(jr.min),bi.expandByPoint(jr.max))}bi.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)ln.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(ln));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ln.fromBufferAttribute(o,h),l&&(ar.fromBufferAttribute(t,h),ln.add(ar)),n=Math.max(n,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ce(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let u=new O,d=new O,c=new O,f=new Gt,p=new Gt,y=new Gt,m=new O,g=new O;function _(C,R,N){h[C]=h[R]=h[N]=1,u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),c.fromBufferAttribute(i,N),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,R),y.fromBufferAttribute(s,N),d.sub(u),c.sub(u),p.sub(f),y.sub(f);let U=1/(p.x*y.y-y.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(c,-p.y).multiplyScalar(U),g.copy(c).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(U),o[C].add(m),o[R].add(m),o[N].add(m),l[C].add(g),l[R].add(g),l[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,R=E.length;C<R;++C){let N=E[C],U=N.start,D=N.count;for(let k=U,q=Math.min(t.count,U+D);k<q;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new O,T=new O,M=new O,x=new O;function w(C){M.fromBufferAttribute(n,C),x.copy(M);let R=o[C];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),T.crossVectors(x,R);let U=T.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,U)}for(let C=0,R=i.count;C<R;++C)h[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,f=i.count;c<f;c++)i.setXYZ(c,0,0,0);let n=new O,s=new O,a=new O,o=new O,l=new O,h=new O,u=new O,d=new O;if(t)for(let c=0,f=t.count;c<f;c+=3){let p=t.getX(c+0),y=t.getX(c+1),m=t.getX(c+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,s),d.subVectors(n,s),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,m),o.add(u),l.add(u),h.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,f=e.count;c<f;c+=3)n.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),u.subVectors(a,s),d.subVectors(n,s),u.cross(d),i.setXYZ(c+0,u.x,u.y,u.z),i.setXYZ(c+1,u.x,u.y,u.z),i.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,d=o.normalized,c=new h.constructor(l.length*u),f=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let g=0;g<u;g++)c[p++]=h[f++]}return new Ce(c,u,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let u=0,d=h.length;u<d;u++){let c=h[u],f=t(c,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,c=h.length;d<c;d++){let f=h[d];u.push(f.toJSON(t.data))}u.length>0&&(n[l]=u,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let u=n[h];this.setAttribute(h,u.clone(e))}let s=t.morphAttributes;for(let h in s){let u=[],d=s[h];for(let c=0,f=d.length;c<f;c++)u.push(d[c].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ac=new O,r0=new O,a0=new Ot,_i=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ac.subVectors(i,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||a0.getNormalMatrix(t),n=this.coplanarPoint(Ac).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o0=0,Qn=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=wr,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Ls,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new _i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yo=new O,Xd=new O,ca=class extends mi{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,n=e.length;i<n;i++){let s=e[i];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let n=this.levels,s;for(s=0;s<n.length&&!(e<n[s].distance);s++);return n.splice(s,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let s=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(s-=s*e[i].hysteresis),t<s)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){yo.setFromMatrixPosition(this.matrixWorld);let n=t.ray.origin.distanceTo(yo);this.getObjectForDistance(n).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){yo.setFromMatrixPosition(t.matrixWorld),Xd.setFromMatrixPosition(this.matrixWorld);let i=yo.distanceTo(Xd)/t.zoom;e[0].object.visible=!0;let n,s;for(n=1,s=e.length;n<s;n++){let a=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(a-=a*e[n].hysteresis),i>=a)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}if(this._currentLevel=n-1,this._transitionProgress=0,this.transition===!0&&n<s&&e[n].hysteresis>0){let a=e[n].distance,o=a*(1-Math.min(e[n].hysteresis,1));i>o&&(e[n].object.visible=!0,this._transitionProgress=(i-o)/(a-o),n++)}for(;n<s;n++)e[n].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let n=0,s=i.length;n<s;n++){let a=i[n];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},In=new O,Rc=new O,_o=new O,vo=new O,Qo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Rc.copy(t).add(e).multiplyScalar(.5),_o.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(Rc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(_o),o=vo.dot(this.direction),l=-vo.dot(_o),h=vo.lengthSq(),u=Math.abs(1-a*a),d,c,f,p;if(u>0)if(d=a*l-o,c=a*o-l,p=s*u,d>=0)if(c>=-p)if(c<=p){let y=1/u;d*=y,c*=y,f=d*(d+a*c+2*o)+c*(a*d+c+2*l)+h}else c=s,d=Math.max(0,-(a*c+o)),f=-d*d+c*(c+2*l)+h;else c=-s,d=Math.max(0,-(a*c+o)),f=-d*d+c*(c+2*l)+h;else c<=-p?(d=Math.max(0,-(-a*s+o)),c=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+c*(c+2*l)+h):c<=p?(d=0,c=Math.min(Math.max(-s,-l),s),f=c*(c+2*l)+h):(d=Math.max(0,-(a*s+o)),c=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+c*(c+2*l)+h);else c=a>0?-s:s,d=Math.max(0,-(a*c+o)),f=-d*d+c*(c+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Rc).addScaledVector(_o,c),f}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let i=In.dot(this.direction),n=In.dot(In)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,c=this.origin;return h>=0?(i=(t.min.x-c.x)*h,n=(t.max.x-c.x)*h):(i=(t.max.x-c.x)*h,n=(t.min.x-c.x)*h),u>=0?(s=(t.min.y-c.y)*u,a=(t.max.y-c.y)*u):(s=(t.max.y-c.y)*u,a=(t.min.y-c.y)*u),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-c.z)*d,l=(t.max.z-c.z)*d):(o=(t.max.z-c.z)*d,l=(t.min.z-c.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,d=t.x-a.x,c=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,E=i.z-a.z,b=Math.abs(l),T=Math.abs(h),M=Math.abs(u),x,w,C,R,N,U,D,k,q,j,V,et;if(b>=T&&b>=M?(C=l,U=d,q=p,et=g,l>=0?(x=h,w=u,R=c,N=f,D=y,k=m,j=_,V=E):(x=u,w=h,R=f,N=c,D=m,k=y,j=E,V=_)):T>=M?(C=h,U=c,q=y,et=_,h>=0?(x=u,w=l,R=f,N=d,D=m,k=p,j=E,V=g):(x=l,w=u,R=d,N=f,D=p,k=m,j=g,V=E)):(C=u,U=f,q=m,et=E,u>=0?(x=l,w=h,R=d,N=c,D=p,k=y,j=g,V=_):(x=h,w=l,R=c,N=d,D=y,k=p,j=_,V=g)),C===0)return null;let X=x/C,nt=w/C,Mt=1/C,St=R-X*U,Kt=N-nt*U,Q=D-X*q,yt=k-nt*q,wt=j-X*et,It=V-nt*et,_t=wt*yt-It*Q,Ht=St*It-Kt*wt,Pe=Q*Kt-yt*St;if(n){if(_t<0||Ht<0||Pe<0)return null}else if((_t<0||Ht<0||Pe<0)&&(_t>0||Ht>0||Pe>0))return null;let Pt=_t+Ht+Pe;if(Pt===0)return null;let ce=Mt*(_t*U+Ht*q+Pe*et);return(Pt>0?ce<0:ce>0)?null:this.at(ce/Pt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qi=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yd=new ne,bs=new Qo,Mo=new jn,$d=new O,So=new O,bo=new O,wo=new O,Jd=new O,Kd=new O,Zd=new O,Eo=new Gt,To=new Gt,Ao=new Gt,Cc=new se,Ro=new se,jd=new O,Co=new O,Bt=class extends mi{constructor(t=new Fe,e=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Ro.setScalar(0);for(let h=0,u=a.length;h<u;h++){let d=l[h];d!==0&&(Cc.fromBufferAttribute(a[h],e),o?Ro.addScaledVector(Cc,d):Ro.addScaledVector(Cc.sub(i),d))}i.add(Ro)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(s),bs.copy(t.ray).recast(t.near),!(Mo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Mo,$d)===null||bs.origin.distanceToSquared($d)>(t.far-t.near)**2))&&(Yd.copy(s).invert(),bs.copy(t.ray).applyMatrix4(Yd),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,c=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=c.length;p<y;p++){let m=c[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,T=E;b<T;b+=3){let M=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);n=Io(this,g,t,i,h,u,d,M,x,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);n=Io(this,a,t,i,h,u,d,_,E,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=c.length;p<y;p++){let m=c[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,T=E;b<T;b+=3){let M=b,x=b+1,w=b+2;n=Io(this,g,t,i,h,u,d,M,x,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=m,E=m+1,b=m+2;n=Io(this,a,t,i,h,u,d,_,E,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function l0(r,t,e,i,n,s,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===gn,o),l===null)return null;Co.copy(o),Co.applyMatrix4(r.matrixWorld);let h=e.ray.origin.distanceTo(Co);return h<e.near||h>e.far?null:{distance:h,point:Co.clone(),object:r}}function Io(r,t,e,i,n,s,a,o,l,h){r.getVertexAttribute("position",o,So),r.getVertexAttribute("position",l,bo),r.getVertexAttribute("position",h,wo);let u=l0(r,t,e,i,So,bo,wo,jd);if(u){let d=new O;oa.getBarycoord(jd,So,bo,wo,d),n&&(r.getVertexAttribute("uv",o,Eo),r.getVertexAttribute("uv",l,To),r.getVertexAttribute("uv",h,Ao),u.uv=new Gt().addScaledVector(Eo,d.x).addScaledVector(To,d.y).addScaledVector(Ao,d.z)),s&&(r.getVertexAttribute("uv1",o,Eo),r.getVertexAttribute("uv1",l,To),r.getVertexAttribute("uv1",h,Ao),u.uv1=new Gt().addScaledVector(Eo,d.x).addScaledVector(To,d.y).addScaledVector(Ao,d.z)),a&&(r.getVertexAttribute("normal",o,Jd),r.getVertexAttribute("normal",l,Kd),r.getVertexAttribute("normal",h,Zd),u.normal=new O().addScaledVector(Jd,d.x).addScaledVector(Kd,d.y).addScaledVector(Zd,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new O,materialIndex:0};oa.getNormal(So,bo,wo,c.normal),u.face=c,u.barycoord=d}return u}var Es=class extends li{constructor(t=null,e=1,i=1,n,s,a,o,l,h=we,u=we,d,c){super(null,a,o,l,h,u,n,s,d,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class extends Ce{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new ne,Qd=new ne,Po=[],tf=new pn,h0=new ne,Qr=new Bt,ta=new jn,ua=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,h0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),tf.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),ta.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(i),t.ray.intersectsSphere(ta)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,or),Qd.multiplyMatrices(i,or),Qr.matrixWorld=Qd,Qr.raycast(t,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=s,l.object=this,e.push(l)}Po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(n*this.count),n,this.count,Rr,Ti));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new jn,c0=new Gt(.5,.5),Lo=new O,ts=class{constructor(t=new _i,e=new _i,i=new _i,n=new _i,s=new _i,a=new _i){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],h=s[3],u=s[4],d=s[5],c=s[6],f=s[7],p=s[8],y=s[9],m=s[10],g=s[11],_=s[12],E=s[13],b=s[14],T=s[15];if(n[0].setComponents(h-a,f-u,g-p,T-_).normalize(),n[1].setComponents(h+a,f+u,g+p,T+_).normalize(),n[2].setComponents(h+o,f+d,g+y,T+E).normalize(),n[3].setComponents(h-o,f-d,g-y,T-E).normalize(),i)n[4].setComponents(l,c,m,b).normalize(),n[5].setComponents(h-l,f-c,g-m,T-b).normalize();else if(n[4].setComponents(h-l,f-c,g-m,T-b).normalize(),e===zi)n[5].setComponents(h+l,f+c,g+m,T+b).normalize();else if(e===pr)n[5].setComponents(l,c,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=c0.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Lo.x=n.normal.x>0?t.max.x:t.min.x,Lo.y=n.normal.y>0?t.max.y:t.min.y,Lo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new ne,tl=class r{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];ef.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ts),i[n].setFromProjectionMatrix(ef,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ts),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var da=class extends li{constructor(t=[],e=Fn,i,n,s,a,o,l,h,u){super(t,e,i,n,s,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dn=class extends li{constructor(t,e,i,n,s,a,o,l,h){super(t,e,i,n,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Nn=class extends li{constructor(t,e,i=en,n,s,a,o=we,l=we,h,u=dn,d=1){if(u!==dn&&u!==xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:d};super(c,n,s,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Nn{constructor(t,e=en,i=Fn,n,s,a=we,o=we,l,h=dn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,n,s,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},tn=class r extends Fe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],u=[],d=[],c=0,f=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function p(y,m,g,_,E,b,T,M,x,w,C){let R=b/x,N=T/w,U=b/2,D=T/2,k=M/2,q=x+1,j=w+1,V=0,et=0,X=new O;for(let nt=0;nt<j;nt++){let Mt=nt*N-D;for(let St=0;St<q;St++){let Kt=St*R-U;X[y]=Kt*_,X[m]=Mt*E,X[g]=k,h.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[g]=M>0?1:-1,u.push(X.x,X.y,X.z),d.push(St/x),d.push(1-nt/w),V+=1}}for(let nt=0;nt<w;nt++)for(let Mt=0;Mt<x;Mt++){let St=c+Mt+q*nt,Kt=c+Mt+q*(nt+1),Q=c+(Mt+1)+q*(nt+1),yt=c+(Mt+1)+q*nt;l.push(St,Kt,yt),l.push(Kt,Q,yt),et+=6}o.addGroup(f,et,C),f+=et,c+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vr=class r extends Fe{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],h=[],u=e/2,d=Math.PI/2*t,c=e,f=2*d+c,p=i*2+s,y=n+1,m=new O,g=new O;for(let _=0;_<=p;_++){let E=0,b=0,T=0,M=0;if(_<=i){let C=_/i,R=C*Math.PI/2;b=-u-t*Math.cos(R),T=t*Math.sin(R),M=-t*Math.cos(R),E=C*d}else if(_<=i+s){let C=(_-i)/s;b=-u+C*e,T=t,M=0,E=d+C*c}else{let C=(_-i-s)/i,R=C*Math.PI/2;b=u+t*Math.sin(R),T=t*Math.cos(R),M=t*Math.sin(R),E=d+c+C*d}let x=Math.max(0,Math.min(1,E/f)),w=0;_===0?w=-.5/n:_===p&&(w=.5/n);for(let C=0;C<=n;C++){let R=C/n,N=R*Math.PI*2,U=Math.sin(N),D=Math.cos(N);g.x=-T*D,g.y=b,g.z=T*U,o.push(g.x,g.y,g.z),m.set(-T*D,M,T*U),m.normalize(),l.push(m.x,m.y,m.z),h.push(R+w,x)}if(_>0){let C=(_-1)*y;for(let R=0;R<n;R++){let N=C+R,U=C+R+1,D=_*y+R,k=_*y+R+1;a.push(N,U,D),a.push(U,k,D)}}}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ma=class r extends Fe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],l=[],h=new O,u=new Gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,c=3;d<=e;d++,c+=3){let f=i+d/e*n;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[c]/t+1)/2,u.y=(a[c+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ts=class r extends Fe{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),s=Math.floor(s);let u=[],d=[],c=[],f=[],p=0,y=[],m=i/2,g=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(f,2));function _(){let b=new O,T=new O,M=0,x=(e-t)/i;for(let w=0;w<=s;w++){let C=[],R=w/s,N=R*(e-t)+t;for(let U=0;U<=n;U++){let D=U/n,k=D*l+o,q=Math.sin(k),j=Math.cos(k);T.x=N*q,T.y=-R*i+m,T.z=N*j,d.push(T.x,T.y,T.z),b.set(q,x,j).normalize(),c.push(b.x,b.y,b.z),f.push(D,1-R),C.push(p++)}y.push(C)}for(let w=0;w<n;w++)for(let C=0;C<s;C++){let R=y[C][w],N=y[C+1][w],U=y[C+1][w+1],D=y[C][w+1];(t>0||C!==0)&&(u.push(R,N,D),M+=3),(e>0||C!==s-1)&&(u.push(N,U,D),M+=3)}h.addGroup(g,M,0),g+=M}function E(b){let T=p,M=new Gt,x=new O,w=0,C=b===!0?t:e,R=b===!0?1:-1;for(let U=1;U<=n;U++)d.push(0,m*R,0),c.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let U=0;U<=n;U++){let k=U/n*l+o,q=Math.cos(k),j=Math.sin(k);x.x=C*j,x.y=m*R,x.z=C*q,d.push(x.x,x.y,x.z),c.push(0,R,0),M.x=q*.5+.5,M.y=j*.5*R+.5,f.push(M.x,M.y),p++}for(let U=0;U<n;U++){let D=T+U,k=N+U;b===!0?u.push(k,k+1,D):u.push(k+1,k,D),w+=3}h.addGroup(g,w,b===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var el=class r extends Fe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),h(i),u(),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(s.slice(),3)),this.setAttribute("uv",new de(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new O,b=new O,T=new O;for(let M=0;M<e.length;M+=3)f(e[M+0],E),f(e[M+1],b),f(e[M+2],T),l(E,b,T,_)}function l(_,E,b,T){let M=T+1,x=[];for(let w=0;w<=M;w++){x[w]=[];let C=_.clone().lerp(b,w/M),R=E.clone().lerp(b,w/M),N=M-w;for(let U=0;U<=N;U++)U===0&&w===M?x[w][U]=C:x[w][U]=C.clone().lerp(R,U/N)}for(let w=0;w<M;w++)for(let C=0;C<2*(M-w)-1;C++){let R=Math.floor(C/2);C%2===0?(c(x[w][R+1]),c(x[w+1][R]),c(x[w][R])):(c(x[w][R+1]),c(x[w+1][R+1]),c(x[w+1][R]))}}function h(_){let E=new O;for(let b=0;b<s.length;b+=3)E.x=s[b+0],E.y=s[b+1],E.z=s[b+2],E.normalize().multiplyScalar(_),s[b+0]=E.x,s[b+1]=E.y,s[b+2]=E.z}function u(){let _=new O;for(let E=0;E<s.length;E+=3){_.x=s[E+0],_.y=s[E+1],_.z=s[E+2];let b=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(b,1-T)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let E=a[_+0],b=a[_+2],T=a[_+4],M=Math.max(E,b,T),x=Math.min(E,b,T);M>.9&&x<.1&&(E<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function c(_){s.push(_.x,_.y,_.z)}function f(_,E){let b=_*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function p(){let _=new O,E=new O,b=new O,T=new O,M=new Gt,x=new Gt,w=new Gt;for(let C=0,R=0;C<s.length;C+=9,R+=6){_.set(s[C+0],s[C+1],s[C+2]),E.set(s[C+3],s[C+4],s[C+5]),b.set(s[C+6],s[C+7],s[C+8]),M.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),T.copy(_).add(E).add(b).divideScalar(3);let N=m(T);y(M,R+0,_,N),y(x,R+2,E,N),y(w,R+4,b,N)}}function y(_,E,b,T){T<0&&_.x===1&&(a[E]=_.x-1),b.x===0&&b.z===0&&(a[E]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var ga=class r extends el{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var As=class r extends Fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,u=l+1,d=t/o,c=e/l,f=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let _=g*c-a;for(let E=0;E<h;E++){let b=E*d-s;p.push(b,-_,0),y.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let E=_+h*g,b=_+h*(g+1),T=_+1+h*(g+1),M=_+1+h*g;f.push(E,b,M),f.push(b,T,M)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ns(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(nf(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(nf(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(r){let t={};for(let e=0;e<r.length;e++){let i=Ns(r[e]);for(let n in i)t[n]=i[n]}return t}function nf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function u0(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function cu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Yf={clone:Ns,merge:ci},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nl=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Do(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var es=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends es{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:s=t,o=2*e-i;break;case Nc:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:a=t,l=2*i-e;break;case Nc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),y=p*p,m=y*p,g=-c*m+2*c*y-c*p,_=(1+c)*m+(-1.5-2*c)*y+(-.5+c)*p+1,E=(-1-f)*m+(1.5+f)*y+.5*p,b=f*m-f*y;for(let T=0;T!==o;++T)s[T]=g*a[u+T]+_*a[h+T]+E*a[l+T]+b*a[d+T];return s}},al=class extends es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(i-e)/(n-e),d=1-u;for(let c=0;c!==o;++c)s[c]=a[h+c]*d+a[l+c]*u;return s}},ol=class extends es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends es{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-e)/(n-e),y=1-p;for(let m=0;m!==o;++m)s[m]=a[h+m]*y+a[l+m]*p;return s}let c=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[h+p],m=a[l+p],g=f*c+p*2,_=d[g],E=d[g+1],b=t*c+p*2,T=u[b],M=u[b+1],x=m0(i,e,_,T,n);s[p]=$f(x,y,E,M,m)}return s}};function $f(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function p0(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function m0(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=$f(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=p0(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Do(t.settings)&&(i.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case Pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Do(this.settings)&&(sf(this.settings.inTangents,t),sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Do(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Hm(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){Nt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Oo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(n)l=!0;else{let d=o*i,c=d-i,f=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[c+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,c=a*i;for(let f=0;f!==i;++f)e[c+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Do(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sf(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function rf(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=$o;var is=class extends Ei{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ea;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};hl.prototype.ValueTypeName="color";var cl=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};cl.prototype.ValueTypeName="number";var ul=class extends es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let u=h+o;h!==u;h+=4)re.slerpFlat(s,0,a,h-o,a,h,l);return s}},xa=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Ei{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ea;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};dl.prototype.ValueTypeName="vector";var Bo={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(af(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!af(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function af(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var fl=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&n.onStart!==void 0&&n.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,c=h.length;d<c;d+=2){let f=h[d],p=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new fl,Mr=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=new WeakMap,pl=class extends Mr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Bo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let d=hr.get(a);d===void 0&&(d=[],hr.set(a,d)),d.push({onLoad:e,onError:n})}return a}let o=mr("img");function l(){u(),e&&e(this);let d=hr.get(this)||[];for(let c=0;c<d.length;c++){let f=d[c];f.onLoad&&f.onLoad(this)}hr.delete(this),s.manager.itemEnd(t)}function h(d){u(),n&&n(d),Bo.remove(`image:${t}`);let c=hr.get(this)||[];for(let f=0;f<c.length;f++){let p=c[f];p.onError&&p.onError(d)}hr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bo.add(`image:${t}`,o),s.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ya=class extends Mr{constructor(t){super(t)}load(t,e,i,n){let s=new li,a=new pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},_a=class extends mi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},va=class extends _a{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ic=new ne,of=new O,lf=new O,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;of.setFromMatrixPosition(t.matrixWorld),e.position.copy(of),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,h=n?n.y/s.y:0;t.coordinateSystem===pr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},No=new O,Fo=new re,hn=new O,Ma=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,Fo,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Fo,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(No,Fo,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Fo,hn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Kn=new O,hf=new Gt,cf=new Gt,pi=class extends Ma{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,hf,cf),e.subVectors(cf,hf)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sa=class extends Ma{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends ml{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rs=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cr=-90,ur=1,Sr=class extends mi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pi(cr,ur,t,e);n.layers=this.layers,this.add(n);let s=new pi(cr,ur,t,e);s.layers=this.layers,this.add(s);let a=new pi(cr,ur,t,e);a.layers=this.layers,this.add(a);let o=new pi(cr,ur,t,e);o.layers=this.layers,this.add(o);let l=new pi(cr,ur,t,e);l.layers=this.layers,this.add(l);let h=new pi(cr,ur,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let h of e)this.remove(h);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,u]=this.children,d=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,c,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},gl=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",g0=new RegExp("["+uu+"]","g"),du="[^"+uu+"]",x0="[^"+uu.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",du),_0=/(WCOD+)?/.source.replace("WCOD",x0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),S0=new RegExp("^"+y0+_0+v0+M0+"$"),b0=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],Uc=class{constructor(t,e,i){let n=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(t){let e=S0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);b0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(i)||Uo.includes(e.objectIndex)||Uo.includes(n)||Uo.includes(s)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Uc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var Oc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};var Pn=w0();function w0(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;(h&8388608)===0;)h<<=1,u-=8388608;h&=-8388609,u+=947912704,s[l]=h|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function E0(r){Math.abs(r)>65504&&Ft("DataUtils.toHalfFloat(): Value out of range."),r=Zt(r,-65504,65504),Pn.floatView[0]=r;let t=Pn.uint32View[0],e=t>>23&511;return Pn.baseTable[e]+((t&8388607)>>Pn.shiftTable[e])}function T0(r){let t=r>>10;return Pn.uint32View[0]=Pn.mantissaTable[Pn.offsetTable[t]+(r&1023)]+Pn.exponentTable[t],Pn.floatView[0]}var wa=class{static toHalfFloat(t){return E0(t)}static fromHalfFloat(t){return T0(t)}};function fu(r,t,e,i){let n=A0(i);switch(e){case iu:return r*t;case Rr:return r*t/n.components*n.byteLength;case Ml:return r*t/n.components*n.byteLength;case rs:return r*t*2/n.components*n.byteLength;case Sl:return r*t*2/n.components*n.byteLength;case nu:return r*t*3/n.components*n.byteLength;case Ri:return r*t*4/n.components*n.byteLength;case bl:return r*t*4/n.components*n.byteLength;case Ra:case Ca:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Pa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case El:case Al:return Math.max(r,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(r,8)*Math.max(t,8)/2;case Rl:case Cl:case Pl:case Ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Il:case La:case Dl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case $l:case Jl:case Kl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Zl:case jl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Da:case Ql:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A0(r){switch(r){case hi:case jc:return{byteLength:1,components:1};case Ar:case Qc:case Ai:return{byteLength:2,components:1};case _l:case vl:return{byteLength:2,components:4};case en:case yl:case Ti:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xp(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function C0(r){let t=new WeakMap;function e(l,h){let u=l.array,d=l.usage,c=u.byteLength,f=r.createBuffer();r.bindBuffer(h,f),r.bufferData(h,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,h,u){let d=h.array,c=h.updateRanges;if(r.bindBuffer(u,l),c.length===0)r.bufferSubData(u,0,d);else{c.sort(n);let f=0;for(let p=1;p<c.length;p++){let y=c[f],m=c[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,c[f]=m)}c.length=f+1;for(let p=0,y=c.length;p<y;p++){let m=c[p];r.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(r.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:s,remove:a,update:o}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ANISOTROPY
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Rg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform float backgroundBlurriness;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`#include <common>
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
}`,Ux=`#if DEPTH_PACKING == 3200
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
}`,Ox=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,qx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,Jx=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,iy=`#define TOON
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
}`,ny=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,ay=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:I0,alphahash_pars_fragment:P0,alphamap_fragment:L0,alphamap_pars_fragment:D0,alphatest_fragment:N0,alphatest_pars_fragment:F0,aomap_fragment:U0,aomap_pars_fragment:O0,batching_pars_vertex:k0,batching_vertex:B0,begin_vertex:z0,beginnormal_vertex:H0,bsdfs:G0,iridescence_fragment:V0,bumpmap_pars_fragment:W0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:$0,color_fragment:J0,color_pars_fragment:K0,color_pars_vertex:Z0,color_vertex:j0,common:Q0,defaultnormal_vertex:tg,displacementmap_pars_vertex:eg,displacementmap_vertex:ig,emissivemap_fragment:ng,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:hg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:yg,lights_lambert_pars_fragment:_g,lights_pars_begin:vg,lights_toon_fragment:Sg,lights_toon_pars_fragment:bg,lights_phong_fragment:wg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Ig,lightprobes_pars_fragment:Pg,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Fg,map_fragment:Ug,map_pars_fragment:Og,map_particle_fragment:kg,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Gg,morphcolor_vertex:Vg,morphnormal_vertex:Wg,morphtarget_pars_vertex:qg,morphtarget_vertex:Xg,normal_fragment_begin:Yg,normal_fragment_maps:$g,normal_pars_fragment:Jg,normal_pars_vertex:Kg,normal_vertex:Zg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:ex,iridescence_pars_fragment:ix,opaque_fragment:nx,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ax,dithering_fragment:ox,dithering_pars_fragment:lx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:dx,shadowmap_vertex:fx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:yx,specularmap_fragment:_x,specularmap_pars_fragment:vx,tonemapping_fragment:Mx,tonemapping_pars_fragment:Sx,transmission_fragment:bx,transmission_pars_fragment:wx,uv_pars_fragment:Ex,uv_pars_vertex:Tx,uv_vertex:Ax,worldpos_vertex:Rx,background_vert:Cx,background_frag:Ix,backgroundCube_vert:Px,backgroundCube_frag:Lx,cube_vert:Dx,cube_frag:Nx,depth_vert:Fx,depth_frag:Ux,distance_vert:Ox,distance_frag:kx,equirect_vert:Bx,equirect_frag:zx,linedashed_vert:Hx,linedashed_frag:Gx,meshbasic_vert:Vx,meshbasic_frag:Wx,meshlambert_vert:qx,meshlambert_frag:Xx,meshmatcap_vert:Yx,meshmatcap_frag:$x,meshnormal_vert:Jx,meshnormal_frag:Kx,meshphong_vert:Zx,meshphong_frag:jx,meshphysical_vert:Qx,meshphysical_frag:ty,meshtoon_vert:ey,meshtoon_frag:iy,points_vert:ny,points_frag:sy,shadow_vert:ry,shadow_frag:ay,sprite_vert:oy,sprite_frag:ly},Oa=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new da(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new tn(5,5,5),s=new Ge({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Is});s.uniforms.tEquirect.value=e;let a=new Bt(n,s),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=Ne),new Sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},sh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Bt(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Fn||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(r,t,e){return new Oa(r,{minFilter:Un,generateMipmaps:t,type:Ai,colorSpace:ia,depthBuffer:e})}function Pr(r,t,e){return new Ge({name:r,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:$e,blending:Is,depthTest:!1,depthWrite:!1})}function Kf(r){return Pr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(r){return Pr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hy=256,jf=256,cy=512,gu=class{constructor(t){this._cubeMapGenerator=new sh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(eh(6/s),16),hy),o=Math.min(2*a,jf),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(s*s-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=rh(a,!1,!1),i.texture.minFilter=Ne);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=uy());let c=this._blurMaterial.uniforms;return c.envMap.value=d.texture,c.falloff.value=-.5/(u*u),c.level.value=Math.log2(d.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Fn||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(eh(n),jf),cy);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function uy(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},vn={basic:{uniforms:ci([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:ci([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:ci([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:ci([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:ci([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:ci([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:ci([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:ci([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:ci([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:ci([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:ci([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:ci([xt.common,xt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:ci([xt.lights,xt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};vn.physical={uniforms:ci([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var ih={r:0,b:0,g:0},dy=new ne,yp=new Ot;yp.set(-1,0,0,0,1,0,0,0,1);function fy(r,t,e,i,n,s){let a=new Vt(0),o=n===!0?0:1,l,h,u=null,d=0,c=null,f=new WeakMap,p=null;function y(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Fn||x===ss||x===Ta||x===Aa)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let w=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==w){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new gu(r)),x.renderTarget=p.fromTexture(M,w,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(T){let M=!1,x=y(T);x===null?E(a,o):x&&x.isColor&&(E(x,1),M=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(T,M){let x=y(M);x&&x.isCubeTexture?(h===void 0&&(h=new Bt(new tn(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Ns(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(yp),h.material.toneMapped=te.getTransfer(x.colorSpace)!==le,(u!==x||d!==x.version||c!==r.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,c=r.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Bt(new As(2,2),new Ge({name:"BackgroundMaterial",uniforms:Ns(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||c!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,c=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,M){T.getRGB(ih,cu(r)),e.buffers.color.setClear(ih.r,ih.g,ih.b,M,s)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:g,addToRenderList:_,dispose:b}}function py(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,a=!1;function o(N,U,D,k,q){let j=!1,V=d(N,k,D,U);s!==V&&(s=V,h(s.object)),j=f(N,k,D,q),j&&p(N,k,D,q),q!==null&&t.update(q,r.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(N,U,D,k),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return r.createVertexArray()}function h(N){return r.bindVertexArray(N)}function u(N){return r.deleteVertexArray(N)}function d(N,U,D,k){let q=k.wireframe===!0,j=i[U.id];j===void 0&&(j={},i[U.id]=j);let V=N.isInstancedMesh===!0?N.id:0,et=j[V];et===void 0&&(et={},j[V]=et);let X=et[D.id];X===void 0&&(X={},et[D.id]=X);let nt=X[q];return nt===void 0&&(nt=c(l()),X[q]=nt),nt}function c(N){let U=[],D=[],k=[];for(let q=0;q<e;q++)U[q]=0,D[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:k,object:N,attributes:{},index:null}}function f(N,U,D,k){let q=s.attributes,j=U.attributes,V=0,et=D.getAttributes();for(let X in et)if(et[X].location>=0){let Mt=q[X],St=j[X];if(St===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),Mt===void 0||Mt.attribute!==St||St&&Mt.data!==St.data)return!0;V++}return s.attributesNum!==V||s.index!==k}function p(N,U,D,k){let q={},j=U.attributes,V=0,et=D.getAttributes();for(let X in et)if(et[X].location>=0){let Mt=j[X];Mt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor));let St={};St.attribute=Mt,Mt&&Mt.data&&(St.data=Mt.data),q[X]=St,V++}s.attributes=q,s.attributesNum=V,s.index=k}function y(){let N=s.newAttributes;for(let U=0,D=N.length;U<D;U++)N[U]=0}function m(N){g(N,0)}function g(N,U){let D=s.newAttributes,k=s.enabledAttributes,q=s.attributeDivisors;D[N]=1,k[N]===0&&(r.enableVertexAttribArray(N),k[N]=1),q[N]!==U&&(r.vertexAttribDivisor(N,U),q[N]=U)}function _(){let N=s.newAttributes,U=s.enabledAttributes;for(let D=0,k=U.length;D<k;D++)U[D]!==N[D]&&(r.disableVertexAttribArray(D),U[D]=0)}function E(N,U,D,k,q,j,V){V===!0?r.vertexAttribIPointer(N,U,D,q,j):r.vertexAttribPointer(N,U,D,k,q,j)}function b(N,U,D,k){y();let q=k.attributes,j=D.getAttributes(),V=U.defaultAttributeValues;for(let et in j){let X=j[et];if(X.location>=0){let nt=q[et];if(nt===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){let Mt=nt.normalized,St=nt.itemSize,Kt=t.get(nt);if(Kt===void 0)continue;let Q=Kt.buffer,yt=Kt.type,wt=Kt.bytesPerElement,It=yt===r.INT||yt===r.UNSIGNED_INT||nt.gpuType===yl;if(nt.isInterleavedBufferAttribute){let _t=nt.data,Ht=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Pe=nt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Pt=0;Pt<X.locationSize;Pt++)g(X.location+Pt,_t.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Pt=0;Pt<X.locationSize;Pt++)m(X.location+Pt);r.bindBuffer(r.ARRAY_BUFFER,Q);for(let Pt=0;Pt<X.locationSize;Pt++)E(X.location+Pt,St/X.locationSize,yt,Mt,Ht*wt,(Pe+St/X.locationSize*Pt)*wt,It)}else{if(nt.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)g(X.location+_t,nt.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let _t=0;_t<X.locationSize;_t++)m(X.location+_t);r.bindBuffer(r.ARRAY_BUFFER,Q);for(let _t=0;_t<X.locationSize;_t++)E(X.location+_t,St/X.locationSize,yt,Mt,St*wt,St/X.locationSize*_t*wt,It)}}else if(V!==void 0){let Mt=V[et];if(Mt!==void 0)switch(Mt.length){case 2:r.vertexAttrib2fv(X.location,Mt);break;case 3:r.vertexAttrib3fv(X.location,Mt);break;case 4:r.vertexAttrib4fv(X.location,Mt);break;default:r.vertexAttrib1fv(X.location,Mt)}}}}_()}function T(){C();for(let N in i){let U=i[N];for(let D in U){let k=U[D];for(let q in k){let j=k[q];for(let V in j)u(j[V].object),delete j[V];delete k[q]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let U=i[N.id];for(let D in U){let k=U[D];for(let q in k){let j=k[q];for(let V in j)u(j[V].object),delete j[V];delete k[q]}}delete i[N.id]}function x(N){for(let U in i){let D=i[U];for(let k in D){let q=D[k];if(q[N.id]===void 0)continue;let j=q[N.id];for(let V in j)u(j[V].object),delete j[V];delete q[N.id]}}}function w(N){for(let U in i){let D=i[U],k=N.isInstancedMesh===!0?N.id:0,q=D[k];if(q!==void 0){for(let j in q){let V=q[j];for(let et in V)u(V[et].object),delete V[et];delete q[j]}delete D[k],Object.keys(D).length===0&&delete i[U]}}}function C(){R(),a=!0,s!==n&&(s=n,h(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function my(r,t,e){let i;function n(l){i=l}function s(l,h){r.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let f=0;f<u;f++)c+=h[f];e.update(c,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function gy(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ri&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hi&&x!==Ti&&!w&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(Ft("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:b,maxSamples:T,samples:M}}function xy(r){let t=this,e=null,i=0,n=!1,s=!1,a=new _i,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let f=d.length!==0||c||i!==0||n;return n=c,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,c){e=u(d,c,0)},this.setState=function(d,c,f){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!n||p===null||p.length===0||s&&!m)s?u(null):h();else{let _=s?0:i,E=_*4,b=g.clippingState||null;l.value=b,b=u(p,c,E,f);for(let T=0;T!==E;++T)b[T]=e[T];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,c,f,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,_=c.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,b=f;E!==y;++E,b+=4)a.copy(d[E]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Qf=256,yy=3,_y=20,_p=256,vp=16,vy=3,My=new O,Sy=new Vt,Ir=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=My}=s,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,c=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Sy));let m=new Sr(i,n,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=c,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qf,eh(t))}_fromTexture(t,e){t.mapping===Fn||t.mapping===ss?this._setSize(t.image.length===0?Qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=rh(t,!1,!1),i=Math.log2(t)-yy;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=by(),this._integrationMaterial=wy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/vp);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-vy)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(_p*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ey());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function by(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_p}u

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
	`)}function wy(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function Ey(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_y}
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
	`)}function Ty(r){let t=new WeakMap,e=new WeakMap,i=null;function n(c,f=!1){return c==null?null:f?a(c):s(c)}function s(c){if(c&&c.isTexture){let f=c.mapping;if(f===Ta||f===Aa)if(t.has(c)){let p=t.get(c).texture;return o(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let y=new Oa(p.height);return y.fromEquirectangularTexture(r,c),t.set(c,y),c.addEventListener("dispose",h),o(y.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let f=c.mapping,p=f===Ta||f===Aa,y=f===Fn||f===ss;if(p||y){let m=e.get(c),g=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return i===null&&(i=new Ir(r)),m=p?i.fromEquirectangular(c,m):i.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),m.texture;if(m!==void 0)return m.texture;{let _=c.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Ir(r)),m=p?i.fromEquirectangular(c):i.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,e.set(c,m),c.addEventListener("dispose",u),m.texture):null}}}return c}function o(c,f){return f===Ta?c.mapping=Fn:f===Aa&&(c.mapping=ss),c}function l(c){let f=0,p=6;for(let y=0;y<p;y++)c[y]!==void 0&&f++;return f===p}function h(c){let f=c.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(c){let f=c.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Ay(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&un("WebGLRenderer: "+i+" extension not supported."),n}}}function Ry(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let y=s.get(p);y&&(t.remove(y),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)t.update(y[m],r.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,E=m.count>=65535?ha:la,b=new E(Math.ceil(_/3)*6,1),T=b.array;if(y!==null){let x=y.array;g=y.version;for(let w=0,C=0;w<_;w+=3){let R=x[w+0],N=x[w+1],U=x[w+2];T[C++]=R,T[C++]=N,T[C++]=N,T[C++]=U,T[C++]=U,T[C++]=R}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let C=x+0,R=x+1,N=x+2;T[w++]=C,T[w++]=R,T[w++]=R,T[w++]=N,T[w++]=N,T[w++]=C}}b.version=g;let M=s.get(p);M&&t.remove(M),s.set(p,b)}function c(p){let y=s.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in n){let y=n[p].deref();y!==void 0&&l(y)}}return{get:h,update:u,getWireframeAttribute:c,dispose:f}}function Cy(r,t,e){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,c){r.drawElements(i,c,s,d*a),e.update(c,i,1)}function h(d,c,f){f!==0&&(r.drawElementsInstanced(i,c,s,d*a,f),e.update(c,i,f))}function u(d,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,d,0,f);let y=0;for(let m=0;m<f;m++)y+=c[m];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Iy(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Py(r,t,e){let i=new WeakMap,n=new se;function s(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,c=i.get(o);if(c===void 0||c.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};c!==void 0&&c.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let b=o.attributes.position.count*E,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*T*4*d),x=new sa(M,b,T,d);x.type=Ti,x.needsUpdate=!0;let w=E*4;for(let R=0;R<d;R++){let N=m[R],U=g[R],D=_[R],k=b*T*4*R;for(let q=0;q<N.count;q++){let j=q*w;f===!0&&(n.fromBufferAttribute(N,q),M[k+j+0]=n.x,M[k+j+1]=n.y,M[k+j+2]=n.z,M[k+j+3]=0),p===!0&&(n.fromBufferAttribute(U,q),M[k+j+4]=n.x,M[k+j+5]=n.y,M[k+j+6]=n.z,M[k+j+7]=0),y===!0&&(n.fromBufferAttribute(D,q),M[k+j+8]=n.x,M[k+j+9]=n.y,M[k+j+10]=n.z,M[k+j+11]=D.itemSize===4?n.w:1)}}c={count:d,texture:x,size:new Gt(b,T)},i.set(o,c),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",c.size)}return{update:s}}function Ly(r,t,e,i,n){let s=new WeakMap;function a(h){let u=n.render.frame,d=h.geometry,c=t.get(h,d);if(s.get(c)!==u&&(t.update(c),s.set(c,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==u&&(e.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,r.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return c}function o(){s=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Dy={[Wc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[Ea]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function Ny(r,t,e,i,n,s){let a=new wi(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new Fe;u.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new de([0,2,0,0,2,0],2));let d=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Bt(u,d),f=new Sa(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,E=[],b=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let w=0;w<E.length;w++){let C=E[w];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){E=M,b=E.length>0&&E[0].isRenderPass===!0;let x=a.width,w=a.height;E.length>0&&o===null&&(o=new wi(x,w,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new wi(x,w,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&E.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new Nn(x,w),s===!0&&(h.format=xn,h.type=Ds)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(x,w),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(M,x){if(m||M.toneMapping===Hi&&E.length===0)return!1;if(_=x,x!==null){let w=x.width,C=x.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Hi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),w=(x-T)/1e3;T=x;let C=a,R=o;for(let N=0;N<E.length;N++){let U=E[N];U.enabled!==!1&&(U.render(M,R,C,w),U.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(p!==M.outputColorSpace||y!==M.toneMapping){p=M.outputColorSpace,y=M.toneMapping,d.defines={},te.getTransfer(p)===le&&(d.defines.SRGB_TRANSFER="");let N=Dy[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(c,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),d.dispose()}}var Mp=new li,Sp=new Nn(1,1),bp=new fa(1),wp=new sa,Ep=new jo,Tp=new da,tp=[],ep=[],ip=new Float32Array(16),np=new Float32Array(9),sp=new Float32Array(4);function Lr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=tp[n];if(s===void 0&&(s=new Float32Array(n),tp[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function We(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function qe(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function oh(r,t){let e=ep[t];e===void 0&&(e=new Int32Array(t),ep[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Fy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Uy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2fv(this.addr,t),qe(e,t)}}function Oy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;r.uniform3fv(this.addr,t),qe(e,t)}}function ky(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4fv(this.addr,t),qe(e,t)}}function By(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;sp.set(i),r.uniformMatrix2fv(this.addr,!1,sp),qe(e,i)}}function zy(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;np.set(i),r.uniformMatrix3fv(this.addr,!1,np),qe(e,i)}}function Hy(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;ip.set(i),r.uniformMatrix4fv(this.addr,!1,ip),qe(e,i)}}function Gy(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Vy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2iv(this.addr,t),qe(e,t)}}function Wy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;r.uniform3iv(this.addr,t),qe(e,t)}}function qy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4iv(this.addr,t),qe(e,t)}}function Xy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Yy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;r.uniform2uiv(this.addr,t),qe(e,t)}}function $y(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;r.uniform3uiv(this.addr,t),qe(e,t)}}function Jy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;r.uniform4uiv(this.addr,t),qe(e,t)}}function lh(r){return r.version===0&&(r.compareFunction=au,r.needsUpdate=!0),r}function Ky(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=lh(Sp):s=Mp,e.setTexture2D(t||s,n)}function Zy(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ep,n)}function jy(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=lh(bp):s=Tp,e.setTextureCube(t||s,n)}function Qy(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||wp,n)}function t_(r){switch(r){case 5126:return Fy;case 35664:return Uy;case 35665:return Oy;case 35666:return ky;case 35674:return By;case 35675:return zy;case 35676:return Hy;case 5124:case 35670:return Gy;case 35667:case 35671:return Vy;case 35668:case 35672:return Wy;case 35669:case 35673:return qy;case 5125:return Xy;case 36294:return Yy;case 36295:return $y;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Qy}}function e_(r,t){r.uniform1fv(this.addr,t)}function i_(r,t){let e=Lr(t,this.size,2);r.uniform2fv(this.addr,e)}function n_(r,t){let e=Lr(t,this.size,3);r.uniform3fv(this.addr,e)}function s_(r,t){let e=Lr(t,this.size,4);r.uniform4fv(this.addr,e)}function r_(r,t){let e=Lr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function a_(r,t){let e=Lr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function o_(r,t){let e=Lr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function l_(r,t){r.uniform1iv(this.addr,t)}function h_(r,t){r.uniform2iv(this.addr,t)}function c_(r,t){r.uniform3iv(this.addr,t)}function u_(r,t){r.uniform4iv(this.addr,t)}function d_(r,t){r.uniform1uiv(this.addr,t)}function f_(r,t){r.uniform2uiv(this.addr,t)}function p_(r,t){r.uniform3uiv(this.addr,t)}function m_(r,t){r.uniform4uiv(this.addr,t)}function g_(r,t,e){let i=this.cache,n=t.length,s=oh(e,n);We(i,s)||(r.uniform1iv(this.addr,s),qe(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=lh(Sp):a=Mp;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function x_(r,t,e){let i=this.cache,n=t.length,s=oh(e,n);We(i,s)||(r.uniform1iv(this.addr,s),qe(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ep,s[a])}function y_(r,t,e){let i=this.cache,n=t.length,s=oh(e,n);We(i,s)||(r.uniform1iv(this.addr,s),qe(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=lh(bp):a=Tp;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function __(r,t,e){let i=this.cache,n=t.length,s=oh(e,n);We(i,s)||(r.uniform1iv(this.addr,s),qe(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||wp,s[a])}function v_(r){switch(r){case 5126:return e_;case 35664:return i_;case 35665:return n_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return h_;case 35668:case 35672:return c_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return __}}var xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t_(e.type)}},yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v_(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},pu=/(\w+)(\])?(\[|\.)?/g;function rp(r,t){r.seq.push(t),r.map[t.id]=t}function M_(r,t,e){let i=r.name,n=i.length;for(pu.lastIndex=0;;){let s=pu.exec(i),a=pu.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){rp(e,h===void 0?new xu(o,r,t):new yu(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new _u(o),rp(e,d)),e=d}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);M_(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ap(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var S_=37297,b_=0;function w_(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var op=new Ot;function E_(r){te._getMatrix(op,te.workingColorSpace,r);let t=`mat3( ${op.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(r)){case na:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function lp(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+w_(r.getShaderSource(t),o)}else return s}function T_(r,t){let e=E_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A_={[Wc]:"Linear",[qc]:"Reinhard",[Xc]:"Cineon",[Ea]:"ACESFilmic",[$c]:"AgX",[Jc]:"Neutral",[Yc]:"Custom"};function R_(r,t){let e=A_[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nh=new O;function C_(){te.getLuminanceCoefficients(nh);let r=nh.x.toFixed(4),t=nh.y.toFixed(4),e=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function P_(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L_(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ua(r){return r!==""}function hp(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cp(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(r){return r.replace(D_,N_)}function N_(r,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(r){return r.replace(F_,U_)}function U_(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function dp(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var O_={[Cs]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function k_(r){return O_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B_={[ss]:"ENVMAP_MODE_REFRACTION"};function z_(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":B_[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[If]:"ENVMAP_BLENDING_MIX",[Pf]:"ENVMAP_BLENDING_ADD"};function G_(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":H_[r.combine]||"ENVMAP_BLENDING_NONE"}function V_(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=k_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=z_(e),d=G_(e),c=I_(e),f=P_(s),p=n.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ua).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ua).join(`
`),m.length>0&&(m+=`
`)):(y=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),m=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?R_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),C_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),a=vu(a),a=hp(a,e),a=cp(a,e),o=vu(o),o=hp(o,e),o=cp(o,e),a=up(a),o=up(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+a,E=g+m+o,b=ap(n,n.VERTEX_SHADER,_),T=ap(n,n.FRAGMENT_SHADER,E);n.attachShader(p,b),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(R){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(p)||"",U=n.getShaderInfoLog(b)||"",D=n.getShaderInfoLog(T)||"",k=N.trim(),q=U.trim(),j=D.trim(),V=!0,et=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,b,T);else{let X=lp(n,b,"vertex"),nt=lp(n,T,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+X+`
`+nt)}else k!==""?Ft("WebGLProgram: Program Info Log:",k):(q===""||j==="")&&(et=!1);et&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:q,prefix:y},fragmentShader:{log:j,prefix:m}})}n.deleteShader(b),n.deleteShader(T),x=new Cr(n,p),w=L_(n,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,S_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var W_=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Su(t),e.set(t,i)),i}},Su=class{constructor(t){this.id=W_++,this.code=t,this.usedTimes=0}};function q_(r){return r===rs||r===La||r===Da}function X_(r,t,e,i,n,s){let a=new ra,o=new Mu,l=new Set,h=[],u=new Map,d=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,C,R,N,U){let D=R.fog,k=N.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||q,j),et=c[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Mt=nt!==void 0?nt.length:0,St=0;k.morphAttributes.position!==void 0&&(St=1),k.morphAttributes.normal!==void 0&&(St=2),k.morphAttributes.color!==void 0&&(St=3);let Kt,Q,yt,wt;if(et){let gt=vn[et];Kt=gt.vertexShader,Q=gt.fragmentShader}else{Kt=x.vertexShader,Q=x.fragmentShader;let gt=o.getVertexShaderStage(x),qt=o.getFragmentShaderStage(x);o.update(x,gt,qt),yt=gt.id,wt=qt.id}let It=r.getRenderTarget(),_t=r.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,Pe=N.isBatchedMesh===!0,Pt=!!x.map,ce=!!x.matcap,_e=!!V,jt=_e&&V.isPMREMTexture===!0,Ze=!!x.aoMap,Ee=!!x.lightMap,Fi=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Xi=!!x.displacementMap,je=!!x.emissiveMap,Mi=!!x.metalnessMap,Ui=!!x.roughnessMap,Oi=x.anisotropy>0,F=x.clearcoat>0,ki=x.diffuseRoughness>0,Me=x.dispersion>0,Se=x.retroreflectivity>0,ct=x.iridescence>0,Be=x.sheen>0,Lt=x.transmission>0,kt=Oi&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,v=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,st=ki&&!!x.diffuseRoughnessMap,tt=ct&&!!x.iridescenceMap,lt=ct&&!!x.iridescenceThicknessMap,ut=Be&&!!x.sheenColorMap,K=Be&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ht=!!x.specularColorMap,bt=!!x.specularIntensityMap,I=Lt&&!!x.transmissionMap,Y=Lt&&!!x.thicknessMap,rt=!!x.gradientMap,ot=!!x.alphaMap,pt=x.alphaTest>0,mt=!!x.alphaHash,Dt=!!x.extensions,at=Hi;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(at=r.toneMapping);let Wt=jt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Rt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Kt,fragmentShader:Q,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,outputColorSpace:It===null?r.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:ce,envMap:_e,envMapMode:_e&&V.mapping,envMapPMREM:jt,envMapMaxLod:jt?Wt.length-1:null,envMapSize:jt?Wt[0].width:null,aoMap:Ze,lightMap:Ee,bumpMap:Fi,normalMap:ve,displacementMap:Xi,emissiveMap:je,normalMapObjectSpace:ve&&x.normalMapType===Nf,normalMapTangentSpace:ve&&x.normalMapType===th,packedNormalMap:ve&&x.normalMapType===th&&q_(x.normalMap.format),metalnessMap:Mi,roughnessMap:Ui,anisotropy:Oi,anisotropyMap:kt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:ki,diffuseRoughnessMap:st,dispersion:Me,retroreflection:Se,iridescence:ct,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Be,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ht,specularIntensityMap:bt,transmission:Lt,transmissionMap:I,thicknessMap:Y,gradientMap:rt,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:pt,alphaHash:mt,combine:x.combine,mapUv:Pt&&f(x.map.channel),aoMapUv:Ze&&f(x.aoMap.channel),lightMapUv:Ee&&f(x.lightMap.channel),bumpMapUv:Fi&&f(x.bumpMap.channel),normalMapUv:ve&&f(x.normalMap.channel),displacementMapUv:Xi&&f(x.displacementMap.channel),emissiveMapUv:je&&f(x.emissiveMap.channel),metalnessMapUv:Mi&&f(x.metalnessMap.channel),roughnessMapUv:Ui&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:bt&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ve||Oi),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Pt||ot),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:St,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(gt=>gt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:je&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ae,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=c[x.type],C;if(w){let R=vn[w];C=Yf.clone(R.uniforms)}else C=x.uniforms;return C}function E(x,w){let C=u.get(w);return C!==void 0?++C.usedTimes:(C=new V_(r,w,x,n),h.push(C),u.set(w,C)),C}function b(x){if(--x.usedTimes===0){let w=h.indexOf(x);h[w]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:M}}function Y_(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function $_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function fp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function pp(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function o(c,f,p,y,m,g){let _=r[t];return _===void 0?(_={id:c.id,object:c,geometry:f,material:p,materialVariant:a(c),groupOrder:y,renderOrder:c.renderOrder,z:m,group:g},r[t]=_):(_.id=c.id,_.object=c,_.geometry=f,_.material=p,_.materialVariant=a(c),_.groupOrder=y,_.renderOrder=c.renderOrder,_.z=m,_.group=g),t++,_}function l(c,f,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let E=o(c,f,p,y,m,g);p.transmission>0?i.push(E):p.transparent===!0?n.push(E):e.push(E)}function h(c,f,p,y,m,g){let _=o(c,f,p,y,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function u(c,f){e.length>1&&e.sort(c||$_),i.length>1&&i.sort(f||fp),n.length>1&&n.sort(f||fp)}function d(){for(let c=t,f=r.length;c<f;c++){let p=r[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:h,finish:d,sort:u}}function J_(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new pp,r.set(i,[a])):n>=s.length?(a=new pp,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function K_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Vt};break;case"SpotLight":e={position:new O,direction:new O,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new O,halfWidth:new O,halfHeight:new O};break}return r[t.id]=e,e}}}function Z_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var j_=0;function Q_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function t1(r){let t=new K_,e=Z_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new O,s=new ne,a=new ne;function o(h){let u=0,d=0,c=0,f=0,p=0,y=0,m=0,g=0,_=0,E=0,b=0,T=0,M=0,x=0,w=0,C=0;h.sort(Q_);for(let N=0,U=h.length;N<U;N++){let D=h[N],k=D.color,q=D.intensity,j=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===rs?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=k.r*q,d+=k.g*q,c+=k.b*q;else if(D.isSunLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,nt=e.get(D);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=V;let Mt=X.getViewportCount();for(let St=0;St<Mt;St++)i.sunShadowMatrix[y+St]=X.getMatrix(St),i.sunShadowCascade[y+St]=X._cascadeData[St];y+=Mt,p++}i.sun[f]=et,f++}else if(D.isDirectionalLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,nt=e.get(D);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=D.shadow.matrix,T++}i.directional[m]=et,m++}else if(D.isSpotLight){let et=t.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(k).multiplyScalar(q),et.distance=j,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,i.spot[_]=et;let X=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,X.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[_]=X.matrix,D.castShadow){let nt=e.get(D);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,i.spotShadow[_]=nt,i.spotShadowMap[_]=V,x++}_++}else if(D.isRectAreaLight){let et=t.get(D);et.color.copy(k).multiplyScalar(q),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=et,E++}else if(D.isPointLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),et.distance=D.distance,et.decay=D.decay,D.castShadow){let X=D.shadow,nt=e.get(D);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,nt.shadowCameraNear=X.camera.near,nt.shadowCameraFar=X.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=et,g++}else if(D.isHemisphereLight){let et=t.get(D);et.skyColor.copy(D.color).multiplyScalar(q),et.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[b]=et,b++}}E>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=c;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==b||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=E,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=b,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=w,i.version=j_++)}function l(h,u){let d=0,c=0,f=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let _=0,E=h.length;_<E;_++){let b=h[_];if(b.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let T=i.directional[c];T.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),c++}else if(b.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function mp(r){let t=new t1(r),e=[],i=[],n=[];function s(d){u.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,c)=>d.priority-c.priority||d.id-c.id)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function e1(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new mp(r),t.set(n,[o])):s>=a.length?(o=new mp(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,s1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],r1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],gp=new ne,Fa=new O,mu=new O;function a1(r,t,e){let i=new ts,n=new Gt,s=new Gt,a=new se,o=new nl,l=new sl,h={},u=e.maxTextureSize,d={[gn]:$e,[$e]:gn,[Ae]:Ae},c=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:i1,fragmentShader:n1}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Bt(p,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let g=this.type;this.render=function(M,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===ff&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let C=r.getRenderTarget(),R=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Is),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=M.length;k<q;k++){let j=M[k],V=j.shadow;if(V===void 0){Ft("WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let et=V.getFrameExtents();n.multiply(et),s.copy(V.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/et.x),n.x=s.x*et.x,V.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/et.y),n.y=s.y*et.y,V.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===br){if(j.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new wi(n.x,n.y,{format:rs,type:Ai,minFilter:Ne,magFilter:Ne,generateMipmaps:!1}),V.map.texture.name=j.name+".shadowMap",V.map.depthTexture=new Nn(n.x,n.y,Ti),V.map.depthTexture.name=j.name+".shadowMapDepth",V.map.depthTexture.format=dn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=we,V.map.depthTexture.magFilter=we}else j.isPointLight?(V.map=new Oa(n.x),V.map.depthTexture=new fa(n.x,en)):(V.map=new wi(n.x,n.y),V.map.depthTexture=new Nn(n.x,n.y,en)),V.map.depthTexture.name=j.name+".shadowMap",V.map.depthTexture.format=dn,this.type===Cs?(V.map.depthTexture.compareFunction=X?ru:su,V.map.depthTexture.minFilter=Ne,V.map.depthTexture.magFilter=Ne):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=we,V.map.depthTexture.magFilter=we);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let nt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();j.isPointLight!==!0&&V.updateMatrices(j,w);let Mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let St=0;St<nt;St++){let Kt=V.getCamera(St);if(j.isPointLight){let Q=V.camera,yt=V.matrix,wt=j.distance||Q.far;wt!==Q.far&&(Q.far=wt,Q.updateProjectionMatrix()),Fa.setFromMatrixPosition(j.matrixWorld),Q.position.copy(Fa),mu.copy(Q.position),mu.add(s1[St]),Q.up.copy(r1[St]),Q.lookAt(mu),Q.updateMatrixWorld(),yt.makeTranslation(-Fa.x,-Fa.y,-Fa.z),gp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(gp,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,St),r.clear();else{St===0&&(r.setRenderTarget(V.map),r.clear());let Q=V.getViewport(St);a.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),U.viewport(a)}i=V.getFrustum(St),b(x,w,Kt,j,Mt,this.type)}V.isPointLightShadow!==!0&&this.type===br&&_(V,w),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(C,R,N)};function _(M,x){let w=t.update(y);c.defines.VSM_SAMPLES!==M.blurSamples&&(c.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new wi(n.x,n.y,{format:rs,type:Ai}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),c.uniforms.shadow_pass.value=M.map.depthTexture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(x,null,w,c,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(x,null,w,f,y,null)}function E(M,x,w,C){let R=null,N=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,D=x.uuid,k=h[U];k===void 0&&(k={},h[U]=k);let q=k[D];q===void 0&&(q=R.clone(),k[D]=q,x.addEventListener("dispose",T)),R=q}if(R.visible=x.visible,R.wireframe=x.wireframe,C===br?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=r.properties.get(R);U.light=w}return R}function b(M,x,w,C,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===br)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let k=t.update(M),q=M.material;if(Array.isArray(q)){let j=k.groups;for(let V=0,et=j.length;V<et;V++){let X=j[V],nt=q[X.materialIndex];if(nt&&nt.visible){let Mt=E(M,nt,C,N);M.onBeforeShadow(r,M,x,w,k,Mt,X),r.renderBufferDirect(w,null,k,Mt,M,X),M.onAfterShadow(r,M,x,w,k,Mt,X)}}}else if(q.visible){let j=E(M,q,C,N);M.onBeforeShadow(r,M,x,w,k,j,null),r.renderBufferDirect(w,null,k,j,M,null),M.onAfterShadow(r,M,x,w,k,j,null)}}let D=M.children;for(let k=0,q=D.length;k<q;k++)b(D[k],x,w,C,R,N)}function T(M){M.target.removeEventListener("dispose",T);for(let w in h){let C=h[w],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function o1(r,t){function e(){let I=!1,Y=new se,rt=null,ot=new se(0,0,0,0);return{setMask:function(pt){rt!==pt&&!I&&(r.colorMask(pt,pt,pt,pt),rt=pt)},setLocked:function(pt){I=pt},setClear:function(pt,mt,Dt,at,Wt){Wt===!0&&(pt*=at,mt*=at,Dt*=at),Y.set(pt,mt,Dt,at),ot.equals(Y)===!1&&(r.clearColor(pt,mt,Dt,at),ot.copy(Y))},reset:function(){I=!1,rt=null,ot.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,rt=null,ot=null,pt=null;return{setReversed:function(mt){if(Y!==mt){let Dt=t.get("EXT_clip_control");mt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=mt;let at=pt;pt=null,this.setClear(at)}},getReversed:function(){return Y},setTest:function(mt){mt?_t(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(mt){rt!==mt&&!I&&(r.depthMask(mt),rt=mt)},setFunc:function(mt){if(Y&&(mt=qf[mt]),ot!==mt){switch(mt){case zo:r.depthFunc(r.NEVER);break;case Ho:r.depthFunc(r.ALWAYS);break;case Go:r.depthFunc(r.LESS);break;case fr:r.depthFunc(r.LEQUAL);break;case Vo:r.depthFunc(r.EQUAL);break;case Wo:r.depthFunc(r.GEQUAL);break;case qo:r.depthFunc(r.GREATER);break;case Xo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ot=mt}},setLocked:function(mt){I=mt},setClear:function(mt){pt!==mt&&(pt=mt,Y&&(mt=1-mt),r.clearDepth(mt))},reset:function(){I=!1,rt=null,ot=null,pt=null,Y=!1}}}function n(){let I=!1,Y=null,rt=null,ot=null,pt=null,mt=null,Dt=null,at=null,Wt=null;return{setTest:function(Rt){I||(Rt?_t(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!I&&(r.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,gt,qt){(rt!==Rt||ot!==gt||pt!==qt)&&(r.stencilFunc(Rt,gt,qt),rt=Rt,ot=gt,pt=qt)},setOp:function(Rt,gt,qt){(mt!==Rt||Dt!==gt||at!==qt)&&(r.stencilOp(Rt,gt,qt),mt=Rt,Dt=gt,at=qt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){Wt!==Rt&&(r.clearStencil(Rt),Wt=Rt)},reset:function(){I=!1,Y=null,rt=null,ot=null,pt=null,mt=null,Dt=null,at=null,Wt=null}}}let s=new e,a=new i,o=new n,l={},h=new WeakMap,u={},d={},c={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,E=null,b=null,T=null,M=null,x=null,w=new Vt(0,0,0),C=0,R=!1,N=null,U=null,D=null,k=null,q=null,j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=et>=2);let nt=null,Mt={},St=r.getParameter(r.SCISSOR_BOX),Kt=r.getParameter(r.VIEWPORT),Q=new se().fromArray(St),yt=new se().fromArray(Kt);function wt(I,Y,rt,ot){let pt=new Uint8Array(4),mt=r.createTexture();r.bindTexture(I,mt),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<rt;Dt++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(Y,0,r.RGBA,1,1,ot,0,r.RGBA,r.UNSIGNED_BYTE,pt):r.texImage2D(Y+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pt);return mt}let It={};It[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),It[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),It[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(r.DEPTH_TEST),a.setFunc(fr),ve(!1),Xi(kc),_t(r.CULL_FACE),Ee(Is);function _t(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function Ht(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function Pe(I,Y){return I===r.FRAMEBUFFER?c[r.DRAW_FRAMEBUFFER]===Y&&c[r.READ_FRAMEBUFFER]===Y?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Y),c[r.DRAW_FRAMEBUFFER]=Y,c[r.READ_FRAMEBUFFER]=Y,!0):c[I]===Y?!1:(r.bindFramebuffer(I,Y),c[I]=Y,!0)}function Pt(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),c[I]||null}function ce(I,Y){let rt=p,ot=!1;if(I){rt=f.get(Y),rt===void 0&&(rt=[],f.set(Y,rt));let pt=I.textures;if(rt.length!==pt.length||rt[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Dt=pt.length;mt<Dt;mt++)rt[mt]=r.COLOR_ATTACHMENT0+mt;rt.length=pt.length,ot=!0}}else rt[0]!==r.BACK&&(rt[0]=r.BACK,ot=!0);ot&&r.drawBuffers(rt)}function _e(I){return y!==I?(r.useProgram(I),y=I,!0):!1}let jt={[Ps]:r.FUNC_ADD,[pf]:r.FUNC_SUBTRACT,[mf]:r.FUNC_REVERSE_SUBTRACT};jt[gf]=r.MIN,jt[xf]=r.MAX;let Ze={[yf]:r.ZERO,[Tr]:r.ONE,[_f]:r.SRC_COLOR,[Gc]:r.SRC_ALPHA,[Ef]:r.SRC_ALPHA_SATURATE,[bf]:r.DST_COLOR,[Mf]:r.DST_ALPHA,[vf]:r.ONE_MINUS_SRC_COLOR,[Ls]:r.ONE_MINUS_SRC_ALPHA,[wf]:r.ONE_MINUS_DST_COLOR,[Sf]:r.ONE_MINUS_DST_ALPHA,[Tf]:r.CONSTANT_COLOR,[Af]:r.ONE_MINUS_CONSTANT_COLOR,[Rf]:r.CONSTANT_ALPHA,[Cf]:r.ONE_MINUS_CONSTANT_ALPHA};function Ee(I,Y,rt,ot,pt,mt,Dt,at,Wt,Rt){if(I===Is){m===!0&&(Ht(r.BLEND),m=!1);return}if(m===!1&&(_t(r.BLEND),m=!0),I!==Er){if(I!==g||Rt!==R){if((_!==Ps||T!==Ps)&&(r.blendEquation(r.FUNC_ADD),_=Ps,T=Ps),Rt)switch(I){case wr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bc:r.blendFunc(r.ONE,r.ONE);break;case zc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Hc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Nt("WebGLState: Invalid blending: ",I);break}else switch(I){case wr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case zc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",I);break}E=null,b=null,M=null,x=null,w.set(0,0,0),C=0,g=I,R=Rt}return}pt=pt||Y,mt=mt||rt,Dt=Dt||ot,(Y!==_||pt!==T)&&(r.blendEquationSeparate(jt[Y],jt[pt]),_=Y,T=pt),(rt!==E||ot!==b||mt!==M||Dt!==x)&&(r.blendFuncSeparate(Ze[rt],Ze[ot],Ze[mt],Ze[Dt]),E=rt,b=ot,M=mt,x=Dt),(at.equals(w)===!1||Wt!==C)&&(r.blendColor(at.r,at.g,at.b,Wt),w.copy(at),C=Wt),g=I,R=!1}function Fi(I,Y){I.side===Ae?Ht(r.CULL_FACE):_t(r.CULL_FACE);let rt=I.side===$e;Y&&(rt=!rt),ve(rt),I.blending===wr&&I.transparent===!1?Ee(Is):Ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let ot=I.stencilWrite;o.setTest(ot),ot&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_t(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function ve(I){N!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),N=I)}function Xi(I){I!==uf?(_t(r.CULL_FACE),I!==U&&(I===kc?r.cullFace(r.BACK):I===df?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),U=I}function je(I){I!==D&&(V&&r.lineWidth(I),D=I)}function Mi(I,Y,rt){I?(_t(r.POLYGON_OFFSET_FILL),(k!==Y||q!==rt)&&(k=Y,q=rt,a.getReversed()&&(Y=-Y,rt=-rt),r.polygonOffset(Y,rt))):Ht(r.POLYGON_OFFSET_FILL)}function Ui(I){I?_t(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function Oi(I){I===void 0&&(I=r.TEXTURE0+j-1),nt!==I&&(r.activeTexture(I),nt=I)}function F(I,Y,rt){rt===void 0&&(nt===null?rt=r.TEXTURE0+j-1:rt=nt);let ot=Mt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},Mt[rt]=ot),(ot.type!==I||ot.texture!==Y)&&(nt!==rt&&(r.activeTexture(rt),nt=rt),r.bindTexture(I,Y||It[I]),ot.type=I,ot.texture=Y)}function ki(){let I=Mt[nt];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Me(){try{r.compressedTexImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Se(){try{r.compressedTexImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function ct(){try{r.texSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Be(){try{r.texSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Lt(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function kt(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function A(){try{r.texStorage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function v(){try{r.texStorage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function B(){try{r.texImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function st(){try{r.texImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function tt(I){return d[I]!==void 0?d[I]:r.getParameter(I)}function lt(I,Y){d[I]!==Y&&(r.pixelStorei(I,Y),d[I]=Y)}function ut(I){Q.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function K(I){yt.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),yt.copy(I))}function Z(I,Y){let rt=h.get(Y);rt===void 0&&(rt=new WeakMap,h.set(Y,rt));let ot=rt.get(I);ot===void 0&&(ot=r.getUniformBlockIndex(Y,I.name),r.uniformBlockBinding(Y,ot,ot),rt.set(I,ot))}function ht(I,Y,rt){let pt=h.get(Y).get(I);l[pt]!==rt&&(r.bindBufferBase(r.UNIFORM_BUFFER,pt,rt),l[pt]=rt)}function bt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},nt=null,Mt={},c={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,E=null,b=null,T=null,M=null,x=null,w=new Vt(0,0,0),C=0,R=!1,N=null,U=null,D=null,k=null,q=null,Q.set(0,0,r.canvas.width,r.canvas.height),yt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:_t,disable:Ht,bindFramebuffer:Pe,getBoundFramebuffer:Pt,drawBuffers:ce,useProgram:_e,setBlending:Ee,setMaterial:Fi,setFlipSided:ve,setCullFace:Xi,setLineWidth:je,setPolygonOffset:Mi,setScissorTest:Ui,activeTexture:Oi,bindTexture:F,unbindTexture:ki,compressedTexImage2D:Me,compressedTexImage3D:Se,texImage2D:B,texImage3D:st,pixelStorei:lt,getParameter:tt,updateUBOMapping:Z,uniformBlockBinding:ht,texStorage2D:A,texStorage3D:v,texSubImage2D:ct,texSubImage3D:Be,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ut,viewport:K,reset:bt}}function l1(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,u=new WeakMap,d=new Set,c,f=new WeakMap,p=new Set,y=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):mr("canvas")}function _(A,v,B){let st=1,tt=kt(A);if((tt.width>B||tt.height>B)&&(st=B/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(st*tt.width),ut=Math.floor(st*tt.height);c===void 0&&(c=g(lt,ut));let K=v?g(lt,ut):c;return K.width=lt,K.height=ut,K.getContext("2d").drawImage(A,0,0,lt,ut),Ft("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+ut+")."),K}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function E(A){return A.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){r.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(A,v,B,st,tt,lt=!1){if(A!==null){if(r[A]!==void 0)return r[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;st&&(ut=t.get("EXT_texture_norm16"),ut||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===r.RED&&(B===r.FLOAT&&(K=r.R32F),B===r.HALF_FLOAT&&(K=r.R16F),B===r.UNSIGNED_BYTE&&(K=r.R8),B===r.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),B===r.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),v===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.R8UI),B===r.UNSIGNED_SHORT&&(K=r.R16UI),B===r.UNSIGNED_INT&&(K=r.R32UI),B===r.BYTE&&(K=r.R8I),B===r.SHORT&&(K=r.R16I),B===r.INT&&(K=r.R32I)),v===r.RG&&(B===r.FLOAT&&(K=r.RG32F),B===r.HALF_FLOAT&&(K=r.RG16F),B===r.UNSIGNED_BYTE&&(K=r.RG8),B===r.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),B===r.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),v===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RG8UI),B===r.UNSIGNED_SHORT&&(K=r.RG16UI),B===r.UNSIGNED_INT&&(K=r.RG32UI),B===r.BYTE&&(K=r.RG8I),B===r.SHORT&&(K=r.RG16I),B===r.INT&&(K=r.RG32I)),v===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RGB8UI),B===r.UNSIGNED_SHORT&&(K=r.RGB16UI),B===r.UNSIGNED_INT&&(K=r.RGB32UI),B===r.BYTE&&(K=r.RGB8I),B===r.SHORT&&(K=r.RGB16I),B===r.INT&&(K=r.RGB32I)),v===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),B===r.UNSIGNED_INT&&(K=r.RGBA32UI),B===r.BYTE&&(K=r.RGBA8I),B===r.SHORT&&(K=r.RGBA16I),B===r.INT&&(K=r.RGBA32I)),v===r.RGB&&(B===r.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),B===r.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),B===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),v===r.RGBA){let Z=lt?na:te.getTransfer(tt);B===r.FLOAT&&(K=r.RGBA32F),B===r.HALF_FLOAT&&(K=r.RGBA16F),B===r.UNSIGNED_BYTE&&(K=Z===le?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),B===r.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),B===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(A,v){let B;return A?v===null||v===en||v===Ds?B=r.DEPTH24_STENCIL8:v===Ti?B=r.DEPTH32F_STENCIL8:v===Ar&&(B=r.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===en||v===Ds?B=r.DEPTH_COMPONENT24:v===Ti?B=r.DEPTH_COMPONENT32F:v===Ar&&(B=r.DEPTH_COMPONENT16),B}function w(A,v){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==we&&A.minFilter!==Ne?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=new WeakRef(A);i.get(A).__ref=v,p.add(v),y.register(A,v,v)}function R(A){let v=i.get(A).__ref;v!==void 0&&(p.delete(v),y.unregister(v))}function N(A){D(A.target)}function U(A){k(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),j(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function k(A){A.removeEventListener("dispose",U),R(A),et(A)}function q(){for(let A of p){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):D(v))}p.clear(),d.clear()}function j(A){let v=i.get(A);if(v.__webglInit===void 0)return;let B=A.source,st=f.get(B);if(st){let tt=st[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&V(A),Object.keys(st).length===0&&f.delete(B)}i.remove(A)}function V(A){let v=i.get(A);r.deleteTexture(v.__webglTexture);let B=A.source,st=f.get(B);delete st[v.__cacheKey],a.memory.textures--}function et(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&D(B),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let lt=0;lt<v.__webglFramebuffer[tt].length;lt++)r.deleteFramebuffer(v.__webglFramebuffer[tt][lt]);else r.deleteFramebuffer(v.__webglFramebuffer[tt]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)r.deleteFramebuffer(v.__webglFramebuffer[tt]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)v.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[tt]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let st=A.textures;for(let tt=0,lt=st.length;tt<lt;tt++){let ut=i.get(st[tt]);ut.__webglTexture&&(r.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(st[tt])}i.remove(A)}let X=0;function nt(){X=0}function Mt(){return X}function St(A){X=A}function Kt(){let A=X;return A>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,A}function Q(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function yt(A,v){let B=i.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let st=A.image;if(st===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(B,A,v);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+v)}function wt(A,v){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ee(B,A,v);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+v)}function It(A,v){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ee(B,A,v);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+v)}function _t(A,v){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Fi(B,A,v);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+v)}let Ht={[Zn]:r.REPEAT,[cn]:r.CLAMP_TO_EDGE,[Yo]:r.MIRRORED_REPEAT},Pe={[we]:r.NEAREST,[xl]:r.NEAREST_MIPMAP_NEAREST,[Zc]:r.NEAREST_MIPMAP_LINEAR,[Ne]:r.LINEAR,[Lf]:r.LINEAR_MIPMAP_NEAREST,[Un]:r.LINEAR_MIPMAP_LINEAR},Pt={[Uf]:r.NEVER,[au]:r.ALWAYS,[Of]:r.LESS,[su]:r.LEQUAL,[kf]:r.EQUAL,[ru]:r.GEQUAL,[Bf]:r.GREATER,[zf]:r.NOTEQUAL};function ce(A,v){let B=v.magFilter,st=v.minFilter;if(v.type===Ti&&v.format!==dn&&v.format!==xn&&t.has("OES_texture_float_linear")===!1&&((B!==we||st!==we&&st!==xl)&&un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=we,st=st!==we&&st!==Ne&&v.mipmaps.length>0?xl:we),r.texParameteri(A,r.TEXTURE_WRAP_S,Ht[v.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Ht[v.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Ht[v.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,Pe[B]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,Pe[st]),v.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===we||v.minFilter!==Zc&&v.minFilter!==Un||v.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function _e(A,v){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",N),C(v));let st=v.source,tt=f.get(st);tt===void 0&&(tt={},f.set(st,tt));let lt=Q(v);if(lt!==A.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),tt[lt].usedTimes++;let ut=tt[A.__cacheKey];ut!==void 0&&(tt[A.__cacheKey].usedTimes--,ut.usedTimes===0&&V(v)),A.__cacheKey=lt,A.__webglTexture=tt[lt].texture}return B}function jt(A,v,B){return Math.floor(Math.floor(A/B)/v)}function Ze(A,v,B,st){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,v.width,v.height,B,st,v.data);else{lt.sort((bt,I)=>bt.start-I.start);let ut=0;for(let bt=1;bt<lt.length;bt++){let I=lt[ut],Y=lt[bt],rt=I.start+I.count,ot=jt(Y.start,v.width,4),pt=jt(I.start,v.width,4);Y.start<=rt+1&&ot===pt&&jt(Y.start+Y.count-1,v.width,4)===ot?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ut,lt[ut]=Y)}lt.length=ut+1;let K=e.getParameter(r.UNPACK_ROW_LENGTH),Z=e.getParameter(r.UNPACK_SKIP_PIXELS),ht=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,v.width);for(let bt=0,I=lt.length;bt<I;bt++){let Y=lt[bt],rt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),pt=rt%v.width,mt=Math.floor(rt/v.width),Dt=ot,at=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(r.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(r.TEXTURE_2D,0,pt,mt,Dt,at,B,st,v.data)}A.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,K),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(r.UNPACK_SKIP_ROWS,ht)}}function Ee(A,v,B){let st=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=r.TEXTURE_3D);let tt=_e(A,v),lt=v.source;e.bindTexture(st,A.__webglTexture,r.TEXTURE0+B);let ut=i.get(lt);if(lt.version!==ut.__version||tt===!0){if(e.activeTexture(r.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let at=te.getPrimaries(te.workingColorSpace),Wt=v.colorSpace===On?null:te.getPrimaries(v.colorSpace),Rt=v.colorSpace===On||at===Wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=_(v.image,!1,n.maxTextureSize);Z=Lt(v,Z);let ht=s.convert(v.format,v.colorSpace),bt=s.convert(v.type),I=M(v.internalFormat,ht,bt,v.normalized,v.colorSpace,v.isVideoTexture);ce(st,v);let Y,rt=v.mipmaps,ot=v.isVideoTexture!==!0,pt=ut.__version===void 0||tt===!0,mt=lt.dataReady,Dt=w(v,Z);if(v.isDepthTexture)I=x(v.format===xn,v.type),pt&&(ot?e.texStorage2D(r.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(r.TEXTURE_2D,0,I,Z.width,Z.height,0,ht,bt,null));else if(v.isDataTexture)if(rt.length>0){ot&&pt&&e.texStorage2D(r.TEXTURE_2D,Dt,I,rt[0].width,rt[0].height);for(let at=0,Wt=rt.length;at<Wt;at++)Y=rt[at],ot?mt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,bt,Y.data):e.texImage2D(r.TEXTURE_2D,at,I,Y.width,Y.height,0,ht,bt,Y.data);v.generateMipmaps=!1}else ot?(pt&&e.texStorage2D(r.TEXTURE_2D,Dt,I,Z.width,Z.height),mt&&Ze(v,Z,ht,bt)):e.texImage2D(r.TEXTURE_2D,0,I,Z.width,Z.height,0,ht,bt,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ot&&pt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Dt,I,rt[0].width,rt[0].height,Z.depth);for(let at=0,Wt=rt.length;at<Wt;at++)if(Y=rt[at],v.format!==Ri)if(ht!==null)if(ot){if(mt)if(v.layerUpdates.size>0){let Rt=fu(Y.width,Y.height,v.format,v.type);for(let gt of v.layerUpdates){let qt=Y.data.subarray(gt*Rt/Y.data.BYTES_PER_ELEMENT,(gt+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,gt,Y.width,Y.height,1,ht,qt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,Z.depth,ht,Y.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,at,I,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?mt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,Z.depth,ht,bt,Y.data):e.texImage3D(r.TEXTURE_2D_ARRAY,at,I,Y.width,Y.height,Z.depth,0,ht,bt,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ot&&pt&&e.texStorage2D(r.TEXTURE_2D,Dt,I,rt[0].width,rt[0].height);for(let at=0,Wt=rt.length;at<Wt;at++)Y=rt[at],v.format!==Ri?ht!==null?ot?mt&&e.compressedTexSubImage2D(r.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(r.TEXTURE_2D,at,I,Y.width,Y.height,0,Y.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?mt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,bt,Y.data):e.texImage2D(r.TEXTURE_2D,at,I,Y.width,Y.height,0,ht,bt,Y.data)}else if(v.isDataArrayTexture)if(ot){if(pt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Dt,I,Z.width,Z.height,Z.depth),mt)if(v.layerUpdates.size>0){let at=fu(Z.width,Z.height,v.format,v.type);for(let Wt of v.layerUpdates){let Rt=Z.data.subarray(Wt*at/Z.data.BYTES_PER_ELEMENT,(Wt+1)*at/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Wt,Z.width,Z.height,1,ht,bt,Rt)}v.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,bt,Z.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,ht,bt,Z.data);else if(v.isData3DTexture)ot?(pt&&e.texStorage3D(r.TEXTURE_3D,Dt,I,Z.width,Z.height,Z.depth),mt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,bt,Z.data)):e.texImage3D(r.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,ht,bt,Z.data);else if(v.isFramebufferTexture){if(pt)if(ot)e.texStorage2D(r.TEXTURE_2D,Dt,I,Z.width,Z.height);else{let at=Z.width,Wt=Z.height;for(let Rt=0;Rt<Dt;Rt++)e.texImage2D(r.TEXTURE_2D,Rt,I,at,Wt,0,ht,bt,null),at>>=1,Wt>>=1}}else if(v.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let at=r.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==at){at.appendChild(Z),d.add(v),at.onpaint=qt=>{let Le=qt.changedElements;for(let Yi of d)Le.includes(Yi.image)&&(Yi.needsUpdate=!0)},at.requestPaint();return}let Wt;try{Wt=at.getElementImageDefaultSize(Z)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;at.requestPaint();return}let Rt=Math.ceil(Wt.width),gt=Math.ceil(Wt.height);if(Rt===0||gt===0)return;(pt||A.__width!==Rt||A.__height!==gt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Rt,gt,0,r.RGBA,r.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=gt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Z,{width:Rt,height:gt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&pt){let at=kt(rt[0]);e.texStorage2D(r.TEXTURE_2D,Dt,I,at.width,at.height)}for(let at=0,Wt=rt.length;at<Wt;at++)Y=rt[at],ot?mt&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,ht,bt,Y):e.texImage2D(r.TEXTURE_2D,at,I,ht,bt,Y);v.generateMipmaps=!1}else if(ot){if(pt){let at=kt(Z);e.texStorage2D(r.TEXTURE_2D,Dt,I,at.width,at.height)}mt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ht,bt,Z)}else e.texImage2D(r.TEXTURE_2D,0,I,ht,bt,Z);E(v)&&v.mipmapsAutoUpdate===!0&&b(st),ut.__version=lt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Fi(A,v,B){if(v.image.length!==6)return;let st=_e(A,v),tt=v.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+B);let lt=i.get(tt);if(tt.version!==lt.__version||st===!0){e.activeTexture(r.TEXTURE0+B);let ut=te.getPrimaries(te.workingColorSpace),K=v.colorSpace===On?null:te.getPrimaries(v.colorSpace),Z=v.colorSpace===On||ut===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ht=v.isCompressedTexture||v.image[0].isCompressedTexture,bt=v.image[0]&&v.image[0].isDataTexture,I=[];for(let gt=0;gt<6;gt++)!ht&&!bt?I[gt]=_(v.image[gt],!0,n.maxCubemapSize):I[gt]=bt?v.image[gt].image:v.image[gt],I[gt]=Lt(v,I[gt]);let Y=I[0],rt=s.convert(v.format,v.colorSpace),ot=s.convert(v.type),pt=M(v.internalFormat,rt,ot,v.normalized,v.colorSpace),mt=v.isVideoTexture!==!0,Dt=lt.__version===void 0||st===!0,at=tt.dataReady,Wt=w(v,Y);ce(r.TEXTURE_CUBE_MAP,v);let Rt;if(v.isDepthTexture){if(pt=x(v.format===xn,v.type),Dt)if(mt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,pt,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,Y.width,Y.height,0,rt,ot,null)}else if(ht){mt&&Dt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Wt,pt,Y.width,Y.height);for(let gt=0;gt<6;gt++){Rt=I[gt].mipmaps;for(let qt=0;qt<Rt.length;qt++){let Le=Rt[qt];v.format!==Ri?rt!==null?mt?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt,0,0,Le.width,Le.height,rt,Le.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt,pt,Le.width,Le.height,0,Le.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt,0,0,Le.width,Le.height,rt,ot,Le.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt,pt,Le.width,Le.height,0,rt,ot,Le.data)}}}else{if(Rt=v.mipmaps,mt&&Dt){Rt.length>0&&Wt++;let gt=kt(I[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Wt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,I[gt].width,I[gt].height,rt,ot,I[gt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,I[gt].width,I[gt].height,0,rt,ot,I[gt].data);for(let qt=0;qt<Rt.length;qt++){let Yi=Rt[qt].image[gt].image;mt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt+1,0,0,Yi.width,Yi.height,rt,ot,Yi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt+1,pt,Yi.width,Yi.height,0,rt,ot,Yi.data)}}else{mt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,rt,ot,I[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,rt,ot,I[gt]);for(let qt=0;qt<Rt.length;qt++){let Le=Rt[qt];mt?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt+1,0,0,rt,ot,Le.image[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt+1,pt,rt,ot,Le.image[gt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&b(r.TEXTURE_CUBE_MAP),lt.__version=tt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ve(A,v,B,st,tt,lt){let ut=s.convert(B.format,B.colorSpace),K=s.convert(B.type),Z=M(B.internalFormat,ut,K,B.normalized,B.colorSpace),ht=i.get(v),bt=i.get(B);if(bt.__renderTarget=v,!ht.__hasExternalTextures){let I=Math.max(1,v.width>>lt),Y=Math.max(1,v.height>>lt);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,Z,I,Y,v.depth,0,ut,K,null):e.texImage2D(tt,lt,Z,I,Y,0,ut,K,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),ct(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,tt,bt.__webglTexture,0,Se(v)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,st,tt,bt.__webglTexture,lt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xi(A,v,B){if(r.bindRenderbuffer(r.RENDERBUFFER,A),v.depthBuffer){let st=v.depthTexture,tt=st&&st.isDepthTexture?st.type:null,lt=x(v.stencilBuffer,tt),ut=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ct(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se(v),lt,v.width,v.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,Se(v),lt,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,lt,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,A)}else{let st=v.textures;for(let tt=0;tt<st.length;tt++){let lt=st[tt],ut=s.convert(lt.format,lt.colorSpace),K=s.convert(lt.type),Z=M(lt.internalFormat,ut,K,lt.normalized,lt.colorSpace);ct(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se(v),Z,v.width,v.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,Se(v),Z,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,Z,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function je(A,v,B){let st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(v.depthTexture);tt.__renderTarget=v;let lt=st?v.depthTexture.image[0]:v.depthTexture.image;(!tt.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),st?_t(v.depthTexture,0):yt(v.depthTexture,0);let ut=tt.__webglTexture,K=Se(v),Z=st?r.TEXTURE_CUBE_MAP_POSITIVE_X+B:r.TEXTURE_2D,ht=v.depthTexture.format===xn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(v.depthTexture.format===dn)ct(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Z,ut,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,ht,Z,ut,0);else if(v.depthTexture.format===xn)ct(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Z,ut,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,ht,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mi(A){let v=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=st}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)je(v.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?je(v.__webglFramebuffer[0],A,0):je(v.__webglFramebuffer,A,0);else if(B){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=r.createRenderbuffer(),Xi(v.__webglDepthbuffer[st],A,!1);else{let tt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[st];r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),Xi(v.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,lt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ui(A,v,B){let st=i.get(A);v!==void 0&&ve(st.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Mi(A)}function Oi(A){let v=A.texture,B=i.get(A),st=i.get(v);A.addEventListener("dispose",U),C(A);let tt=A.textures,lt=A.isWebGLCubeRenderTarget===!0,ut=tt.length>1;if(ut||(st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture()),st.__version=v.version,a.memory.textures++),lt){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let Z=0;Z<v.mipmaps.length;Z++)B.__webglFramebuffer[K][Z]=r.createFramebuffer()}else B.__webglFramebuffer[K]=r.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)B.__webglFramebuffer[K]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(ut)for(let K=0,Z=tt.length;K<Z;K++){let ht=i.get(tt[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&ct(A)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let Z=tt[K];B.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let ht=s.convert(Z.format,Z.colorSpace),bt=s.convert(Z.type),I=M(Z.internalFormat,ht,bt,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=Se(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,I,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,B.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Xi(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(lt){e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture),ce(r.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ve(B.__webglFramebuffer[K][Z],A,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else ve(B.__webglFramebuffer[K],A,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(v)?b(r.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,Z=tt.length;K<Z;K++){let ht=tt[K],bt=i.get(ht),I=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),ce(I,ht),ve(B.__webglFramebuffer,A,ht,r.COLOR_ATTACHMENT0+K,I,0),E(ht)&&b(I)}e.unbindTexture()}else{let K=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(K,st.__webglTexture),ce(K,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ve(B.__webglFramebuffer[Z],A,v,r.COLOR_ATTACHMENT0,K,Z);else ve(B.__webglFramebuffer,A,v,r.COLOR_ATTACHMENT0,K,0);E(v)?b(K):v.mipmaps.length>0&&r.texParameteri(K,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Mi(A)}function F(A){let v=A.textures;for(let B=0,st=v.length;B<st;B++){let tt=v[B];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let lt=T(A),ut=i.get(tt).__webglTexture;e.bindTexture(lt,ut),b(lt),e.unbindTexture()}}}let ki=[];function Me(A){if(A.samples>0){if(ct(A)===!1){let v=A.textures,B=A.width,st=A.height,tt=r.COLOR_BUFFER_BIT,lt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=i.get(A),K=v.length>1;if(K)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),K){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let bt=i.get(v[ht]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,bt,0)}r.blitFramebuffer(0,0,B,st,0,0,B,st,tt,r.NEAREST),l===!0&&(ki.length=0,ki.push(r.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ki.push(lt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ki))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let bt=i.get(v[ht]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.TEXTURE_2D,bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function Se(A){return Math.min(n.maxSamples,A.samples)}function ct(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Be(A){let v=a.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Lt(A,v){let B=A.colorSpace,st=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==ia&&B!==On&&(te.getTransfer(B)===le?(st!==Ri||tt!==hi)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",B)),v}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Kt,this.resetTextureUnits=nt,this.getTextureUnits=Mt,this.setTextureUnits=St,this.setTexture2D=yt,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=_t,this.rebindTextures=Ui,this.setupRenderTarget=Oi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Mi,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ct,this.dispose=q}function h1(r,t){function e(i,n=On){let s,a=te.getTransfer(n);if(i===hi)return r.UNSIGNED_BYTE;if(i===_l)return r.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===jc)return r.BYTE;if(i===Qc)return r.SHORT;if(i===Ar)return r.UNSIGNED_SHORT;if(i===yl)return r.INT;if(i===en)return r.UNSIGNED_INT;if(i===Ti)return r.FLOAT;if(i===Ai)return r.HALF_FLOAT;if(i===iu)return r.ALPHA;if(i===nu)return r.RGB;if(i===Ri)return r.RGBA;if(i===dn)return r.DEPTH_COMPONENT;if(i===xn)return r.DEPTH_STENCIL;if(i===Rr)return r.RED;if(i===Ml)return r.RED_INTEGER;if(i===rs)return r.RG;if(i===Sl)return r.RG_INTEGER;if(i===bl)return r.RGBA_INTEGER;if(i===Ra||i===Ca||i===Ia||i===Pa)if(a===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===El||i===Tl||i===Al)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===La||i===Dl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rl||i===Cl)return a===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Il)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pl)return s.COMPRESSED_R11_EAC;if(i===Ll)return s.COMPRESSED_SIGNED_R11_EAC;if(i===La)return s.COMPRESSED_RG11_EAC;if(i===Dl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nl||i===Fl||i===Ul||i===Ol||i===kl||i===Bl||i===zl||i===Hl||i===Gl||i===Vl||i===Wl||i===ql||i===Xl||i===Yl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ul)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$l||i===Jl||i===Kl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===$l)return a===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===jl||i===Da||i===Ql)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ge({vertexShader:c1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new As(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends fn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,h=null,u=null,d=null,c=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new bu,g={},_=e.getContextAttributes(),E=null,b=null,T=[],M=[],x=new Gt,w=null,C=null,R=new pi;R.viewport=new se;let N=new pi;N.viewport=new se;let U=[R,N],D=new gl,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let yt=T[Q];return yt===void 0&&(yt=new yr,T[Q]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Q){let yt=T[Q];return yt===void 0&&(yt=new yr,T[Q]=yt),yt.getGripSpace()},this.getHand=function(Q){let yt=T[Q];return yt===void 0&&(yt=new yr,T[Q]=yt),yt.getHandSpace()};function j(Q){let yt=M.indexOf(Q.inputSource);if(yt===-1)return;let wt=T[yt];wt!==void 0&&(wt.update(Q.inputSource,Q.frame,h||a),wt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",et);for(let Q=0;Q<T.length;Q++){let yt=M[Q];yt!==null&&(M[Q]=null,T[Q].disconnect(yt))}k=null,q=null,m.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(E),f=null,c=null,d=null,n=null,b=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),C!==null){let Q=C.camera;Q.fov=C.fov,Q.zoom=C.zoom,Q.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",V),n.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?xn:dn,It=_.stencil?Ds:en);let Ht={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};d=this.getBinding(),c=d.createProjectionLayer(Ht),n.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),b=new wi(c.textureWidth,c.textureHeight,{format:Ri,type:hi,depthTexture:new Nn(c.textureWidth,c.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new wi(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Q){for(let yt=0;yt<Q.removed.length;yt++){let wt=Q.removed[yt],It=M.indexOf(wt);It>=0&&(M[It]=null,T[It].disconnect(wt))}for(let yt=0;yt<Q.added.length;yt++){let wt=Q.added[yt],It=M.indexOf(wt);if(It===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=M.length){M.push(wt),It=Ht;break}else if(M[Ht]===null){M[Ht]=wt,It=Ht;break}if(It===-1)break}let _t=T[It];_t&&_t.connect(wt)}}function X(Q,yt){yt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(yt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let yt=Q.near,wt=Q.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),D.near=N.near=R.near=yt,D.far=N.far=R.far=wt,(k!==D.near||q!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,q=D.far),D.layers.mask=Q.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let It=Q.parent,_t=D.cameras;X(D,It);for(let Ht=0;Ht<_t.length;Ht++)X(_t[Ht],It);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Q.isPerspectiveCamera&&(C={camera:Q,fov:Q.fov,zoom:Q.zoom}),nt(Q,D,It)};function nt(Q,yt,wt){wt===null?Q.matrix.copy(yt.matrixWorld):(Q.matrix.copy(wt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(yt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(yt.projectionMatrix),Q.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Jo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(Q){l=Q,c!==null&&(c.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Q){return g[Q]};let Mt=null;function St(Q,yt){if(u=yt.getViewerPose(h||a),p=yt,u!==null){let wt=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let It=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,It=!0);for(let Pt=0;Pt<wt.length;Pt++){let ce=wt[Pt],_e=null;if(f!==null)_e=f.getViewport(ce);else{let Ze=d.getViewSubImage(c,ce);_e=Ze.viewport,Pt===0&&(t.setRenderTargetTextures(b,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(b))}let jt=U[Pt];jt===void 0&&(jt=new pi,jt.layers.enable(Pt),jt.viewport=new se,U[Pt]=jt),jt.matrix.fromArray(ce.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ce.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(_e.x,_e.y,_e.width,_e.height),Pt===0&&(D.matrix.copy(jt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),It===!0&&D.cameras.push(jt)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Pt=d.getDepthInformation(wt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,n.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<wt.length;Pt++){let ce=wt[Pt].camera;if(ce){let _e=g[ce];_e||(_e=new pa,g[ce]=_e);let jt=d.getCameraImage(ce);_e.sourceTexture=jt}}}}for(let wt=0;wt<T.length;wt++){let It=M[wt],_t=T[wt];It!==null&&_t!==void 0&&_t.update(It,yt,h||a)}Mt&&Mt(Q,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Kt=new xp;Kt.setAnimationLoop(St),this.setAnimationLoop=function(Q){Mt=Q},this.dispose=function(){}}},d1=new ne,Ap=new Ot;Ap.set(-1,0,0,0,1,0,0,0,1);function f1(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,cu(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),c(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,E):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$e&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$e&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),E=_.envMap,b=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ap),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function c(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function p1(r,t,e,i){let n={},s={};function a(_,E){let b=E.program;i.uniformBlockBinding(_,b,n[_.id])}function o(_,E){let b=n[_.id];b===void 0&&(p(_),b=l(_),n[_.id]=b,_.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(_,T);let M=t.render.frame;s[_.id]!==M&&(h(_),s[_.id]=M)}function l(_){let E=r.createBuffer(),b=_.__size,T=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,b,T),r.bindBuffer(r.UNIFORM_BUFFER,null),E}function h(_){let E=n[_.id],b=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let M=0,x=b.length;M<x;M++){let w=b[M];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)u(w[C],M,C,T);else u(w,M,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(_,E,b,T){if(c(_,E,b,T)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let R=x[C],N=y(R,!0);d(R,_.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,_.__data)}}function d(_,E,b){typeof _=="number"||typeof _=="boolean"?E[b]=_:_.isMatrix3?(E[b]=_.elements[0],E[b+1]=_.elements[1],E[b+2]=_.elements[2],E[b+3]=0,E[b+4]=_.elements[3],E[b+5]=_.elements[4],E[b+6]=_.elements[5],E[b+7]=0,E[b+8]=_.elements[6],E[b+9]=_.elements[7],E[b+10]=_.elements[8],E[b+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-b),b):_.toArray(E,b)}function c(_,E,b,T){let M=_.value,x=E+"_"+b;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let w=T[x],C=!1;for(let R=0;R<M.length;R++)f(M[R],w,R)===!0&&(C=!0);return C}return f(M,T,x)}function f(_,E,b){if(E[b]===void 0)return typeof _=="number"||typeof _=="boolean"?E[b]=_:ArrayBuffer.isView(_)?E[b]=_.slice():E[b]=_.clone(),!0;{let T=E[b];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let E=_.uniforms,b=0,T=16;for(let x=0,w=E.length;x<w;x++){let C=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,N=C.length;R<N;R++){let U=C[R],D=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(E[x])||Array.isArray(U.value),q=b;for(let V=0,et=D.length;V<et;V++){let X=D[V],nt=y(X,k),Mt=b%T,St=Mt%nt.boundary,Kt=Mt+St;b+=St,Kt!==0&&T-Kt<nt.storage&&(b+=T-Kt),V===0&&(q=b),b+=nt.storage}let j=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new j((b-q)/Float32Array.BYTES_PER_ELEMENT),U.__offset=q}}let M=b%T;return M>0&&(b+=T-M),_.__size=b,_.__cache={},this}function y(_,E){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let E=_.target;E.removeEventListener("dispose",m),r.deleteBuffer(n[E.id]),delete n[E.id],delete s[E.id]}function g(){for(let _ in n)r.deleteBuffer(n[_]);n={},s={}}return{bind:a,update:o,dispose:g}}var m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function g1(){return _n===null&&(_n=new Es(m1,16,16,rs,Ai),_n.name="DFG_LUT",_n.minFilter=Ne,_n.magFilter=Ne,_n.wrapS=cn,_n.wrapT=cn,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var ah=class{constructor(t={}){let{canvas:e=Gf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:f=hi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,m=new Set([bl,Sl,Ml]),g=new Set([hi,en,Ar,Ds,_l,vl]),_=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,D=null,k=null,q=null;this._outputColorSpace=He;let j=0,V=0,et=null,X=-1,nt=null,Mt=new se,St=new se,Kt=null,Q=new Vt(0),yt=0,wt=e.width,It=e.height,_t=1,Ht=null,Pe=null,Pt=new se(0,0,wt,It),ce=new se(0,0,wt,It),_e=!1,jt=new ts,Ze=new tl,Ee=!1,Fi=!1,ve=new ne,Xi=new O,je=new se,Mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ui=!1;function Oi(){return et===null?_t:1}let F=i;function ki(S,L){return e.getContext(S,L)}let Me,Se,ct,Be,Lt,kt,A,v,B,st,tt,lt,ut,K,Z,ht,bt,I,Y,rt,ot,pt,mt;try{let S={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let L="webgl2";if(F=ki(L,S),F===null)throw ki(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(S){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Nt("WebGLRenderer: "+S.message),S}function Dt(){Me=new Ay(F),Me.init(),ot=new h1(F,Me),Se=new gy(F,Me,t,ot),ct=new o1(F,Me),Se.reversedDepthBuffer&&c&&ct.buffers.depth.setReversed(!0),D=F.createFramebuffer(),k=F.createFramebuffer(),q=F.createFramebuffer(),Be=new Iy(F),Lt=new Y_,kt=new l1(F,Me,ct,Lt,Se,ot,Be),A=new Ty(R),v=new C0(F),pt=new py(F,v),B=new Ry(F,v,Be,pt),st=new Ly(F,B,v,pt,Be),I=new Py(F,Se,kt),Z=new xy(Lt),tt=new X_(R,A,Me,Se,pt,Z),lt=new f1(R,Lt),ut=new J_,K=new e1(Me),bt=new fy(R,A,ct,st,p,l),ht=new a1(R,st,Se),mt=new p1(F,Be,Se,ct),Y=new my(F,Me,Be),rt=new Cy(F,Me,Be),Be.programs=tt.programs,R.capabilities=Se,R.extensions=Me,R.properties=Lt,R.renderLists=ut,R.shadowMap=ht,R.state=ct,R.info=Be}y!==hi&&(C=new Ny(y,e.width,e.height,o,n,s));let at=new wu(R,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(S){S===void 0||S===_t||(_t=S,this.setSize(wt,It,!1))},this.getSize=function(S){return S.set(wt,It)},this.setSize=function(S,L,W=!0){if(at.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=S,It=L,e.width=Math.floor(S*_t),e.height=Math.floor(L*_t),W===!0&&(e.style.width=S+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(wt*_t,It*_t).floor()},this.setDrawingBufferSize=function(S,L,W){wt=S,It=L,_t=W,e.width=Math.floor(S*W),e.height=Math.floor(L*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(y===hi){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Mt)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,L,W,z){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,L,W,z),ct.viewport(Mt.copy(Pt).multiplyScalar(Oi()).round())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,L,W,z){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,L,W,z),ct.scissor(St.copy(ce).multiplyScalar(Oi()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){ct.setScissorTest(_e=S)},this.setOpaqueSort=function(S){Ht=S},this.setTransparentSort=function(S){Pe=S},this.getClearColor=function(S){return S.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,W=!0){let z=0;if(S){let H=!1;if(et!==null){let dt=et.texture.format;H=m.has(dt)}if(H){let dt=et.texture.type,Et=g.has(dt),ft=bt.getClearColor(),vt=bt.getClearAlpha(),Ct=ft.r,Ut=ft.g,Qt=ft.b;Et?(_[0]=Ct,_[1]=Ut,_[2]=Qt,_[3]=vt,F.clearBufferuiv(F.COLOR,0,_)):(E[0]=Ct,E[1]=Ut,E[2]=Qt,E[3]=vt,F.clearBufferiv(F.COLOR,0,E))}else z|=F.COLOR_BUFFER_BIT}L&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),C!==null&&C.dispose(),bt.dispose(),ut.dispose(),K.dispose(),kt.dispose(),Lt.dispose(),A.dispose(),st.dispose(),B.dispose(),pt.dispose(),mt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",wd),at.removeEventListener("sessionend",Ed),xs.stop()};function Wt(S){S.preventDefault(),lu("WebGLRenderer: Context Lost."),N=!0}function Rt(){lu("WebGLRenderer: Context Restored."),N=!1;let S=Be.autoReset,L=ht.enabled,W=ht.autoUpdate,z=ht.needsUpdate,H=ht.type;Dt(),Be.autoReset=S,ht.enabled=L,ht.autoUpdate=W,ht.needsUpdate=z,ht.type=H}function gt(S){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function qt(S){let L=S.target;L.removeEventListener("dispose",qt),Le(L)}function Le(S){Yi(S),Lt.remove(S)}function Yi(S){let L=Lt.get(S).programs;L!==void 0&&(L.forEach(function(W){tt.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,W,z,H,dt){L===null&&(L=Mi);let Et=H.isMesh&&H.matrixWorld.determinantAffine()<0,ft=Nm(S,L,W,z,H);ct.setMaterial(z,Et);let vt=W.index,Ct=1;if(z.wireframe===!0){if(vt=B.getWireframeAttribute(W),vt===void 0)return;Ct=2}let Ut=W.drawRange,Qt=W.attributes.position,At=Ut.start*Ct,Yt=(Ut.start+Ut.count)*Ct;dt!==null&&(At=Math.max(At,dt.start*Ct),Yt=Math.min(Yt,(dt.start+dt.count)*Ct)),vt!==null?(At=Math.max(At,0),Yt=Math.min(Yt,vt.count)):Qt!=null&&(At=Math.max(At,0),Yt=Math.min(Yt,Qt.count));let Te=Yt-At;if(Te<0||Te===1/0)return;pt.setup(H,z,ft,W,vt);let ge,pe=Y;if(vt!==null&&(ge=v.get(vt),pe=rt,pe.setIndex(ge)),H.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*Oi()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(H.isLine){let si=z.linewidth;si===void 0&&(si=1),ct.setLineWidth(si*Oi()),H.isLineSegments?pe.setMode(F.LINES):H.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else H.isPoints?pe.setMode(F.POINTS):H.isSprite&&pe.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let si=H._multiDrawStarts,Tt=H._multiDrawCounts,fi=H._multiDrawCount,oe=vt?v.get(vt).bytesPerElement:1,ys=Lt.get(z).currentProgram.getUniforms();for(let ri=0;ri<fi;ri++)ys.setValue(F,"_gl_DrawID",ri),pe.render(si[ri]/oe,Tt[ri])}else if(H.isInstancedMesh)pe.renderInstances(At,Te,H.count);else if(W.isInstancedBufferGeometry){let si=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tt=Math.min(W.instanceCount,si);pe.renderInstances(At,Te,Tt)}else pe.render(At,Te)};function bd(S,L,W,z){U!==null&&S.isNodeMaterial&&U.setObject(z,S),Ee===!0&&Z.setState(S,W,!1),S.transparent===!0&&S.side===Ae&&S.forceSinglePass===!1?(S.side=$e,S.needsUpdate=!0,$r(S,L,z),S.side=gn,S.needsUpdate=!0,$r(S,L,z),S.side=Ae):$r(S,L,z)}this.compile=function(S,L,W=null){W===null&&(W=S),U!==null&&U.renderStart(S,L,W),M=K.get(W),M.init(L),w.push(M),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),S!==W&&S.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Fi=this.localClippingEnabled,Ee=Z.init(this.clippingPlanes,Fi),Ee===!0&&Z.setGlobalState(this.clippingPlanes,L),U!==null&&ht.render(M.state.shadowsArray,W,L);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let ft=dt[Et];bd(ft,W,L,H),z.add(ft)}else bd(dt,W,L,H),z.add(dt)}),M=w.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(S,L,W=null){let z=this.compile(S,L,W);return new Promise(H=>{function dt(){if(z.forEach(function(Et){let vt=Lt.get(Et).currentProgram;(vt===void 0||vt.isReady())&&z.delete(Et)}),z.size===0){H(S);return}setTimeout(dt,10)}Me.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let rc=null;function Lm(S){rc&&rc(S)}function wd(){xs.stop()}function Ed(){xs.start()}let xs=new xp;xs.setAnimationLoop(Lm),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(S){rc=S,at.setAnimationLoop(S),S===null?xs.stop():xs.start()},at.addEventListener("sessionstart",wd),at.addEventListener("sessionend",Ed),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(S,L);let W=at.enabled===!0&&at.isPresenting===!0,z=C!==null&&(et===null||W)&&C.begin(R,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(L),L=at.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,L,et),M=K.get(S,w.length),M.init(L),M.state.textureUnits=kt.getTextureUnits(),w.push(M),ve.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ze.setFromArrayCamera(L):jt.setFromProjectionMatrix(ve,zi,L.reversedDepth),Fi=this.localClippingEnabled,Ee=Z.init(this.clippingPlanes,Fi),T=ut.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&ac(Et,L,-1/0,R.sortObjects)}ac(S,L,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Ht,Pe),Ui=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ui&&bt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Z.beginShadows();let H=M.state.shadowsArray;if(ht.render(H,S,L),Ee===!0&&Z.endShadows(),(z&&C.hasRenderPass())===!1){let Et=T.opaque,ft=T.transmissive;if(M.setupLights(),L.isArrayCamera){let vt=L.cameras;if(ft.length>0)for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){let Qt=vt[Ct];Ad(Et,ft,S,Qt)}Ui&&bt.render(S);for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){let Qt=vt[Ct];Td(T,S,Qt,Qt.viewport)}}else ft.length>0&&Ad(Et,ft,S,L),Ui&&bt.render(S),Td(T,S,L)}et!==null&&V===0&&(kt.updateMultisampleRenderTarget(et),kt.updateRenderTargetMipmap(et)),z&&C.end(R),S.isScene===!0&&S.onAfterRender(R,S,L),pt.resetDefaultState(),X=-1,nt=null,w.pop(),w.length>0?(M=w[w.length-1],kt.setTextureUnits(M.state.textureUnits),Ee===!0&&Z.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function ac(S,L,W,z){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Et=L.isArrayCamera?Ze:jt;if(!S.frustumCulled||S.intersectsFrustum(Et)){z&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ve);let ft=st.update(S),vt=S.material;vt.visible&&T.push(S,ft,vt,W,je.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let Et=L.isArrayCamera?Ze:jt;if(!S.frustumCulled||S.intersectsFrustum(Et)){let ft=st.update(S),vt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),je.copy(ft.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(ve)),Array.isArray(vt)){let Ct=ft.groups;for(let Ut=0,Qt=Ct.length;Ut<Qt;Ut++){let At=Ct[Ut],Yt=vt[At.materialIndex];Yt&&Yt.visible&&T.push(S,ft,Yt,W,je.z,At,L)}}else vt.visible&&T.push(S,ft,vt,W,je.z,null,L)}}}let dt=S.children;for(let Et=0,ft=dt.length;Et<ft;Et++)ac(dt[Et],L,W,z)}function Td(S,L,W,z){let{opaque:H,transmissive:dt,transparent:Et}=S;M.setupLightsView(W),Ee===!0&&Z.setGlobalState(R.clippingPlanes,W),z&&ct.viewport(Mt.copy(z)),H.length>0&&oo(H,L,W),dt.length>0&&oo(dt,L,W),Et.length>0&&oo(Et,L,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ad(S,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let At=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new wi(1,1,{generateMipmaps:!0,type:At?Ai:hi,minFilter:Un,samples:Math.max(4,Se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let dt=M.state.transmissionRenderTarget[z.id],Et=z.viewport||Mt;dt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),vt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(Q),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),Ui&&bt.render(W);let Ut=R.toneMapping;R.toneMapping=Hi;let Qt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),Ee===!0&&Z.setGlobalState(R.clippingPlanes,z),oo(S,W,z),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Yt=0,Te=L.length;Yt<Te;Yt++){let ge=L[Yt],{object:pe,geometry:si,material:Tt,group:fi}=ge;if(Tt.side===Ae&&pe.layers.test(z.layers)){let oe=Tt.side;Tt.side=$e,Tt.needsUpdate=!0,Rd(pe,W,z,si,Tt,fi),Tt.side=oe,Tt.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,vt,Ct),R.setClearColor(Q,yt),Qt!==void 0&&(z.viewport=Qt),R.toneMapping=Ut}function oo(S,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let H=0,dt=S.length;H<dt;H++){let Et=S[H],{object:ft,geometry:vt,group:Ct}=Et,Ut=Et.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),ft.layers.test(W.layers)&&Rd(ft,L,W,vt,Ut,Ct)}}function Rd(S,L,W,z,H,dt){U!==null&&H.isNodeMaterial&&U.setObject(S,H),S.onBeforeRender(R,L,W,z,H,dt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,L,W,z,S,dt),H.transparent===!0&&H.side===Ae&&H.forceSinglePass===!1?(H.side=$e,H.needsUpdate=!0,R.renderBufferDirect(W,L,z,H,S,dt),H.side=gn,H.needsUpdate=!0,R.renderBufferDirect(W,L,z,H,S,dt),H.side=Ae):R.renderBufferDirect(W,L,z,H,S,dt),S.onAfterRender(R,L,W,z,H,dt)}function Cd(S){let L=0;for(let W of S)W.texture!==null&&L++;return L}function $r(S,L,W){L.isScene!==!0&&(L=Mi);let z=Lt.get(S),H=M.state.lights,dt=M.state.shadowsArray,Et=H.state.version,ft=tt.getParameters(S,H.state,dt,L,W,M.state.lightProbeGridArray),vt=tt.getProgramCacheKey(ft),Ct=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,Ut),z.envMapRotation=z.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Ct===void 0&&(S.addEventListener("dispose",qt),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Qt=Ct.get(vt);if(Qt!==void 0){if(z.currentProgram===Qt&&z.lightsStateVersion===Et)return Pd(S,ft),Qt}else ft.uniforms=tt.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,W,ft),S.onBeforeCompile(ft,R),Qt=tt.acquireProgram(ft,vt),Ct.set(vt,Qt),z.uniforms=ft.uniforms;let At=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=Z.uniform),Pd(S,ft),z.needsLights=Um(S),z.lightsStateVersion=Et,z.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Cd(M.state.lightProbeGridArray),z.currentProgram=Qt,z.uniformsList=null,Qt}function Dm(S,L,W,z,H){let dt=Lt.get(S),Et=dt.currentProgram.id+","+z+","+H,ft=dt.programVariants.get(Et);return ft===void 0?(ft=$r(S,L,W),dt.programVariants.set(Et,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=H),ft}function Id(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=Cr.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Pd(S,L){let W=Lt.get(S);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Nm(S,L,W,z,H){L.isScene!==!0&&(L=Mi),kt.resetTextureUnits();let dt=L.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ft=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:te.workingColorSpace,vt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=A.get(z.envMap||Et,vt),Ut=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Qt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),At=!!W.morphAttributes.position,Yt=!!W.morphAttributes.normal,Te=!!W.morphAttributes.color,ge=Hi;z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ge=R.toneMapping);let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,si=pe!==void 0?pe.length:0,Tt=Lt.get(z),fi=M.state.lights;if(Ee===!0&&(Fi===!0||S!==nt)){let xe=S===nt&&z.id===X;Z.setState(z,S,xe)}let oe=!1,ys=!1;z.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==fi.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Ct||z.fog===!0&&Tt.fog!==dt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Z.numPlanes||Tt.numIntersection!==Z.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==Qt||Tt.morphTargets!==At||Tt.morphNormals!==Yt||Tt.morphColors!==Te||Tt.morphTargetsCount!==si||Tt.numLightProbeGrids!==Cd(M.state.lightProbeGridArray)?oe=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==ge)&&(ys=!0):(oe=!0,Tt.__version=z.version);let ri=Tt.currentProgram;(oe===!0||ys===!0)&&(ri=ys===!0?Dm(z,L,H,ft,ge):$r(z,L,H),U&&z.isNodeMaterial&&U.onUpdateProgram(z,ri,Tt));let lo=!1,Xn=!1,_s=!1,ie=ri.getUniforms(),Ye=Tt.uniforms;if(ct.useProgram(ri.program)&&(lo=!0,Xn=!0,_s=!0),z.id!==X&&(X=z.id,Xn=!0),lo||nt!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ie.setValue(F,"projectionMatrix",S.projectionMatrix),ie.setValue(F,"viewMatrix",S.matrixWorldInverse);let ze=ie.map.cameraPosition;ze!==void 0&&ze.setValue(F,Xi.setFromMatrixPosition(S.matrixWorld)),Se.logarithmicDepthBuffer&&ie.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ie.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),nt!==S&&(nt=S,Xn=!0,_s=!0)}if(Tt.needsLights&&(fi.state.sunShadowMap.length>0&&ie.setValue(F,"sunShadowMap",fi.state.sunShadowMap,kt),fi.state.directionalShadowMap.length>0&&ie.setValue(F,"directionalShadowMap",fi.state.directionalShadowMap,kt),fi.state.spotShadowMap.length>0&&ie.setValue(F,"spotShadowMap",fi.state.spotShadowMap,kt),fi.state.pointShadowMap.length>0&&ie.setValue(F,"pointShadowMap",fi.state.pointShadowMap,kt)),H.isSkinnedMesh){ie.setOptional(F,H,"bindMatrix"),ie.setOptional(F,H,"bindMatrixInverse");let xe=H.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ie.setValue(F,"boneTexture",xe.boneTexture,kt))}H.isBatchedMesh&&(ie.setOptional(F,H,"batchingTexture"),ie.setValue(F,"batchingTexture",H._matricesTexture,kt),ie.setOptional(F,H,"batchingIdTexture"),ie.setValue(F,"batchingIdTexture",H._indirectTexture,kt),ie.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ie.setValue(F,"batchingColorTexture",H._colorsTexture,kt));let $i=W.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&I.update(H,W,ri),(Xn||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,ie.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Ye.envMapIntensity.value=L.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=g1()),Xn){if(ie.setValue(F,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&Fm(Ye,_s),dt&&z.fog===!0&&lt.refreshFogUniforms(Ye,dt),lt.refreshMaterialUniforms(Ye,z,_t,It,M.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let xe=b,ze=0;for(let on of M.state.lightProbeGridArray)on.texture!==null&&(xe.textures[ze]=on.texture,xe.min[ze]=on.boundingBox.min,xe.max[ze]=on.boundingBox.max,xe.resolution[ze]=on.resolution,xe.intensity[ze]=on.intensity,ze++);for(let on in xe)xe[on].length=ze;Ye.probesSH.value=xe.textures,Ye.probesMin.value=xe.min,Ye.probesMax.value=xe.max,Ye.probesResolution.value=xe.resolution,Ye.probesIntensity.value=xe.intensity}Cr.upload(F,Id(Tt),Ye,kt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Cr.upload(F,Id(Tt),Ye,kt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ie.setValue(F,"center",H.center),ie.setValue(F,"modelViewMatrix",H.modelViewMatrix),ie.setValue(F,"normalMatrix",H.normalMatrix),ie.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let xe=z.uniformsGroups;for(let ze=0,on=xe.length;ze<on;ze++){let Dd=xe[ze];mt.update(Dd,ri),mt.bind(Dd,ri)}}return ri}function Fm(S,L){S.ambientLightColor.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function Um(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,L,W){let z=Lt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=L,Lt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let W=Lt.get(S);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,W=0){et=S,j=L,V=W;let z=null,H=!1,dt=!1;if(S){let ft=Lt.get(S);if(ft.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),Mt.copy(S.viewport),St.copy(S.scissor),Kt=S.scissorTest,ct.viewport(Mt),ct.scissor(St),ct.setScissorTest(Kt),X=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(S);else if(ft.__hasExternalTextures)kt.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ut=S.depthTexture;if(ft.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(S)}}let vt=S.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(dt=!0);let Ct=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ct[L])?z=Ct[L][W]:z=Ct[L],H=!0):S.samples>0&&kt.useMultisampledRTT(S)===!1?z=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[W]:z=Ct,Mt.copy(S.viewport),St.copy(S.scissor),Kt=S.scissorTest}else Mt.copy(Pt).multiplyScalar(_t).round(),St.copy(ce).multiplyScalar(_t).round(),Kt=_e;if(W!==0&&(z=D),ct.bindFramebuffer(F.FRAMEBUFFER,z)&&ct.drawBuffers(S,z),ct.viewport(Mt),ct.scissor(St),ct.setScissorTest(Kt),H){let ft=Lt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,ft.__webglTexture,W)}else if(dt){let ft=L;for(let vt=0;vt<S.textures.length;vt++){let Ct=Lt.get(S.textures[vt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,W,ft)}}else if(S!==null&&W!==0){let ft=Lt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,W)}X=-1};function Ld(S){let L=Lt.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=Se.textureFormatReadable(S.format),L.__typeReadable=Se.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,W,z,H,dt,Et,ft=0){if(!(S&&S.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt){let Ct=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,vt);try{let Ut=S.textures[ft],Qt=Ut.format,At=Ut.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Yt=Ld(Ut);if(Yt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-z&&W>=0&&W<=S.height-H&&F.readPixels(L,W,z,H,ot.convert(Qt),ot.convert(At),dt)}finally{ct.bindFramebuffer(F.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,L,W,z,H,dt,Et,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt)if(L>=0&&L<=S.width-z&&W>=0&&W<=S.height-H){let Ct=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,vt);let Ut=S.textures[ft],Qt=Ut.format,At=Ut.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Yt=Ld(Ut);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(L,W,z,H,ot.convert(Qt),ot.convert(At),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Wf(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Te),F.deleteSync(ge),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,W=0){let z=Math.pow(2,-W),H=Math.floor(S.image.width*z),dt=Math.floor(S.image.height*z),Et=L!==null?L.x:0,ft=L!==null?L.y:0;kt.setTexture2D(S,0),ct.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Et,ft,H,dt),ct.unbindTexture()},this.copyTextureToTexture=function(S,L,W=null,z=null,H=0,dt=0){let Et,ft,vt,Ct,Ut,Qt,At,Yt,Te,ge=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(W!==null)Et=W.max.x-W.min.x,ft=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Ut=W.min.y,Qt=W.isBox3?W.min.z:0;else{let ie=Math.pow(2,-H);Et=Math.floor(S.width*ie),ft=Math.floor(S.height*ie),S.isDataArrayTexture?vt=ge.depth:S.isData3DTexture?vt=Math.floor(ge.depth*ie):vt=1,Ct=0,Ut=0,Qt=0}z!==null?(At=z.x,Yt=z.y,Te=z.z):(At=0,Yt=0,Te=0);let pe=ot.convert(L.format),si=ot.convert(L.type),Tt;L.isData3DTexture?(kt.setTexture3D(L,0),Tt=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),Tt=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),Tt=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let fi=ct.getParameter(F.UNPACK_ROW_LENGTH),oe=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),ys=ct.getParameter(F.UNPACK_SKIP_PIXELS),ri=ct.getParameter(F.UNPACK_SKIP_ROWS),lo=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,ge.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,Ct),ct.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,Qt);let Xn=S.isDataArrayTexture||S.isData3DTexture,_s=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let ie=Lt.get(S),Ye=Lt.get(L),$i=Lt.get(ie.__renderTarget),xe=Lt.get(Ye.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,$i.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ze=0;ze<vt;ze++)Xn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,H,Qt+ze),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,dt,Te+ze)),F.blitFramebuffer(Ct,Ut,Ct+Et,Ut+ft,At,Yt,At+Et,Yt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Lt.has(S)){let ie=Lt.get(S),Ye=Lt.get(L);ct.bindFramebuffer(F.READ_FRAMEBUFFER,k),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let $i=0;$i<vt;$i++)Xn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ie.__webglTexture,H,Qt+$i):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ie.__webglTexture,H),_s?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ye.__webglTexture,dt,Te+$i):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ye.__webglTexture,dt),H!==0?F.blitFramebuffer(Ct,Ut,Ct+Et,Ut+ft,At,Yt,At+Et,Yt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):_s?F.copyTexSubImage3D(Tt,dt,At,Yt,Te+$i,Ct,Ut,Et,ft):F.copyTexSubImage2D(Tt,dt,At,Yt,Ct,Ut,Et,ft);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _s?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Tt,dt,At,Yt,Te,Et,ft,vt,pe,si,ge.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,dt,At,Yt,Te,ge.width,ge.height,vt,pe,ge.data):F.texSubImage3D(Tt,dt,At,Yt,Te,Et,ft,vt,pe,si,ge):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,At,Yt,Et,ft,pe,si,ge.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,At,Yt,ge.width,ge.height,pe,ge.data):F.texSubImage2D(F.TEXTURE_2D,dt,At,Yt,Et,ft,pe,si,ge);ct.pixelStorei(F.UNPACK_ROW_LENGTH,fi),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oe),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,ys),ct.pixelStorei(F.UNPACK_SKIP_ROWS,ri),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,lo),dt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(Tt),ct.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?kt.setTextureCube(S,0):S.isData3DTexture?kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?kt.setTexture2DArray(S,0):kt.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){j=0,V=0,et=null,ct.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Gi={};km(Gi,{batch:()=>hh,body:()=>kn,farModel:()=>Us,index:()=>ae,inflate:()=>Fs,kit:()=>Ba,kitMesh:()=>Je,loadIndex:()=>Tu,loadKit:()=>Dr,model:()=>xi,pit:()=>Bn,soundUrl:()=>ch,terrain:()=>Au,texture:()=>as});var Eu=new URL("assets/",document.baseURI).href,Rp="?v=14",ae=null,kn=r=>r==="EA18G"?"F18":r,x1=new ya,gi=new Map;async function Tu(){return ae=await(await Cp("index.json")).json(),ae}async function Cp(r){for(let t=0;;t++)try{let e=await fetch(Eu+r+Rp);if(e.ok)return e;throw new Error(r+" "+e.status)}catch(e){if(t>=2)throw e;await new Promise(i=>setTimeout(i,600*(t+1)))}}async function Fs(r){let t=await Cp(r);return new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function as(r,t=!0){let e=r+t;return gi.has(e)||gi.set(e,x1.loadAsync(Eu+"tex/"+r+Rp).then(i=>(i.flipY=!1,i.wrapS=i.wrapT=Zn,i.anisotropy=4,t&&(i.colorSpace=He),i))),gi.get(e)}function ka(r,t){let e=new Fe,i=t.nv,n=new Uint16Array(r,t.at.p,i*3),s=new Float32Array(i*3);for(let o=0;o<3;o++)for(let l=0;l<i;l++)s[l*3+o]=n[o*i+l]/65535*t.sc[o]+t.lo[o];let a=(o,l,h)=>{let u=new o(r,l,i*h),d=new o(i*h);for(let c=0;c<h;c++)for(let f=0;f<i;f++)d[f*h+c]=u[c*i+f];return d};if(e.setAttribute("position",new Ce(s,3)),e.setAttribute("normal",new Ce(a(Int8Array,t.at.n,3),3,!0)),"u"in t.at&&e.setAttribute("uv",new Ce(a(Float32Array,t.at.u,2),2)),"c"in t.at){let o=a(Uint8Array,t.at.c,3),l=new Float32Array(o.length);for(let h=0;h<o.length;h++){let u=o[h]/255;l[h]=u<=.04045?u/12.92:((u+.055)/1.055)**2.4}e.setAttribute("color",new Ce(l,3))}return e.setIndex(new Ce(i>65535?new Uint32Array(r,t.at.i,t.ni):new Uint16Array(r,t.at.i,t.ni),1)),e}var y1={F22:[.35,.5,.75],F18:[.1,.55,1],B52:[0,.62,.9],B1:[0,.58,.8],B2:[0,.5,.55],CARRIER:[0,.85,.95],SHANDONG:[0,.8,.95],FRIGATE:[0,.75,.95],J15:[.05,.6,.95],E2D:[0,.6,.95],E2DDOME:[0,.6,.95],E2DPROP:[0,.6,.95],E2DGEAR:[0,.7,.95],DDG51:[0,.7,.95],CG47:[0,.75,.62],LHA6:[0,.75,1],J31:[.05,.6,.95]};async function xi(r){return r=kn(r),gi.has("m"+r)||gi.set("m"+r,(async()=>{let t=await Fs(r+".bin"),e=[];for(let i of ae.models[r].parts){let n=y1[r]||[1,1,1],s=new Ve({metalness:n[0],roughness:n[1],vertexColors:"c"in i.at,side:r==="J15"?Ae:gn}),a=n[2];s.color.setRGB(a,a,a),i.t0>=0&&(s.map=await as(`${r}_${i.t0}.jpg`)),i.t1>=0&&(s.normalMap=await as(`${r}_${i.t1}.jpg`,!1)),i.t2>=0&&(s.roughnessMap=s.metalnessMap=await as(`${r}_${i.t2}.jpg`,!1),s.metalness=s.roughness=1),i.kind===2&&Object.assign(s,{transparent:!0,opacity:.42,roughness:.06,metalness:.55,depthWrite:!1,vertexColors:!1,map:null,normalMap:null,roughnessMap:null,metalnessMap:null,color:new Vt(.1,.1,.09)}),e.push({kind:i.kind,leg:i.leg,geo:ka(t,i),mat:s})}return e})()),gi.get("m"+r)}var _1=new Ve({vertexColors:!0,roughness:.62,metalness:.05,side:Ae}),Ba={};async function Dr(){return gi.has("kit")||gi.set("kit",Fs("kit.bin").then(r=>{for(let t of ae.kit)(Ba[t.name]??=[]).push(ka(r,t))})),gi.get("kit")}function Je(r){let t=new Bt(Ba[r][0],_1);return t.castShadow=!0,t}async function Bn(r){return r=kn(r),gi.has("p"+r)||gi.set("p"+r,Promise.all([Fs("pit_"+r+".bin"),as("panel.jpg")]).then(([t,e])=>({print:e,parts:ae.pit[r].map(i=>({part:i.part,geo:ka(t,i)}))}))),gi.get("p"+r)}var v1=new Ve({vertexColors:!0,roughness:.55,metalness:.05});async function Us(r){return r=kn(r),ae.models[r].far?(gi.has("f"+r)||gi.set("f"+r,Fs(r+"_far.bin").then(t=>({geo:ka(t,ae.models[r].far[0]),mat:v1}))),gi.get("f"+r)):xi(r)}async function hh(r){let t=await Fs(r+".bin"),e=new ee;for(let i of ae.batches[r]){let n=i.name==="ground",s=new Bt(ka(t,i),new Ve({vertexColors:!0,roughness:n?.95:.8,polygonOffset:n,polygonOffsetFactor:-3,polygonOffsetUnits:-30}));s.receiveShadow=!0,e.add(s)}return e}async function Au(){let r=ae.terrain,t=r.n,e=new Uint8Array(await Fs("terrain.bin")),i=new Float32Array(t*t),n=t*t,s=new Int32Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a*t+o,h=e[l]|e[n+l]<<8,u=h&1?-(h+1>>1):h>>1;s[l]=u+(o?s[l-1]:a?s[l-t]:0),i[l]=r.lo+s[l]*r.scale}return{n:t,step:r.step,H:i}}var ch=r=>Eu+"snd/"+r+".mp3";var uh={T1130:[1.52,2.35],T730:[.92,2.13]},za={DESTROYER:{len:155,gun:"T1130",at:[[.05,8.53,27.45,0,1]]},FRIGATE:{len:134,gun:"T730",at:[[4.98,11.31,-14.42,1,0],[-4.98,11.31,-14.42,-1,0]]},SHANDONG:{len:305,gun:"T1130",at:[[-19.42,15.6,60.33,-1,.5],[20.37,15.75,60.7,1,.5],[-22.1,15,-129.25,-1,-.6],[22.4,15.17,-127.6,1,-.6]]},SHIP901:{len:241,gun:"T1130",at:[[0,18.85,90,0,1],[0,25.7,-76.5,0,-1]]}},Nr=(r,t)=>{let e=za[r],i=t/e.len;return e.at.map(([n,s,a,o,l])=>[n*i,s*i,a*i,o,l,e.gun,i])};var zn=Math.PI/180,Ha=(r,t,e)=>{if(r<=t[0])return e[0];for(let i=1;i<t.length;i++)if(r<=t[i])return e[i-1]+(e[i]-e[i-1])*(r-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},Fr=(r,t,e)=>r<t?t:r>e?e:r;function Lp(r){r=Math.max(0,r);let t,e;return r<11e3?(t=288.15-.0065*r,e=101325*(t/288.15)**5.2559):(t=216.65,e=22632*Math.exp(-(r-11e3)/6341.6)),{rho:e/(287.05*t),a:Math.sqrt(1.4*287.05*t)}}var M1=[-.0982,-.0784,-.0489,-.0066,.049,.1072,.1283,.13,.1536,.1605,.1552,.1382],S1=[.692,.287,-.025,-.367,-.75,-1.112,-1.418,-1.658,-2.008,-2.2,-2.328,-2.311],b1=[-.0224,-.0196,-.0202,-.0033,.0099,.0224,.0221,.0278,.0301,.0305,.0328,.0309],w1=[.725,.248,-.1,-.428,-.774,-1.139,-1.355,-1.65,-1.883,-2.077,-2.204,-2.208];function Ip(r,t,e){let i=Fr(r,-10,45),n=Fr((1.38*i+1.45-6.335*t*t)/25,0,1),s=Math.min(10,(i+10)/5|0),a=(i+10)/5-s,o=c=>c[s]+(c[s+1]-c[s])*a,l=o(b1),h=o(w1);l+=(o(M1)-l)*n,h+=(o(S1)-h)*n;let u=Math.sin(i*zn),d=Math.cos(i*zn);return e.cl=l*u-h*d,e.cd=-l*d-h*u,e}var E1={},T1={};function Ga(r,t,e,i={}){let n=r.crit,s=Fr(t,-15,n),{cl:a,cd:o}=Ip(s,e,E1);if(s<-10&&(a+=(s+10)*.045,o+=(-10-s)*.012),t>n||t<-15){let u=Math.abs(t),d=u-(t>=0?n:15);a*=(1-.4*Math.min(1,d/6))*Math.max(0,Math.sin(2*Fr(u,45,90)*zn)),o=Math.max(o*(1+.03*d),2.05*Math.sin(Math.min(90,u)*zn)**2)}let l=Ha(e,[.92,1.1,1.4,2,2.5],[1,.92,.76,.52,.42]),h=Ha(e,[.88,.96,1.08,1.4,2,2.5],[0,.25,1,.92,.68,.56]);return i.cl=a*l*r.lift,i.cd=r.cd0+.022*r.wave*h+Math.max(0,o-Ip(0,e,T1).cd)*r.ind*l,i}var Pp=[0,3048,6096,9144,12192,15240],A1=[[2824,1890,3069,4492,5916,7562],[267,111,1535,3358,5026,6783],[-4537,-3158,-1334,1557,4048,6049],[-12010,-8451,-5782,-1099,2669,4893],[-16013,-6227,-2647,-1521,-890,3114]],R1=[[56401,40699,28080,17970,10987,6227],[56089,41420,29401,19082,11565,6939],[56223,43764,31536,20728,12632,7384],[55111,45263,34472,23663,14456,8585],[51953,43804,35806,27133,16902,10275]],C1=[[95276,69834,49929,32573,19727,11565],[100970,74993,54488,36269,22240,12610],[107820,84112,61204,41300,25354,14300],[115959,93742,71057,49440,30513,17570],[128485,103723,81398,59977,38440,22494]];function Ru(r,t,e){let i=Fr(t,.2,1),n=Math.min(3,(i-.2)/.2+1e-9|0),s=(i-.2)/.2-n,a=Ha(e,Pp,r[n]),o=Ha(e,Pp,r[n+1]),l=a+(o-a)*s;return t>1&&(l*=1+(Ha(t,[1,1.4,1.8,2.1,2.5],[1,1.22,1.38,1.42,1.3])-1)*Math.min(1,e/1e4)),l}function Va(r,t,e,i,n){if(e)return r.wet*Ru(C1,i,n)/106e3;let s=Ru(A1,i,n),a=Ru(R1,i,n);return r.dry/65256*(s+(a-s)*Fr(t,0,1))}var P=(r=0,t=0,e=0)=>new O(r,t,e),J=(r,t,e)=>r<t?t:r>e?e:r,G=(r,t)=>r+Math.random()*(t-r),Re=r=>r[Math.random()*r.length|0],Cu=P(0,1,0),Ke=P(),dh=P(),Dp=P(),Wa=new re,Np=new ne,P1=P(),L1=P(),D1=P(),Mn={},Ii={F22:{name:"F-22 \u731B\u79BD",role:"\u533F\u8E64\u7A7A\u512A",radar:6e4,sig:.62,srm:2,lrm:6,asm:0,man:1,pitch:1,roll:1,yaw:1,g:9,mass:29410,wing:78.04,dry:232e3,wet:312e3,lift:1,cd0:.019,wave:.45,ind:1.2,lim:30,crit:34,mach:2.25,vmax:1,ab:14,abr:12,tvc:1,vref:150,vrot:160},F16:{name:"F-16 \u6230\u96BC",role:"\u8F15\u578B\u591A\u7528\u9014",radar:5e4,sig:1,srm:2,lrm:4,asm:0,man:.94,pitch:.95,roll:1.02,yaw:.91,g:9,mass:12020,wing:27.87,dry:76300,wet:131200,lift:1,cd0:.0195,wave:1,ind:1,lim:25,crit:29,mach:2.05,vmax:1,ab:12,abr:11,vref:146,vrot:156},F15:{name:"F-15E \u6253\u64CA\u9DF9",role:"\u91CD\u578B\u7A7A\u512A",radar:5e4,sig:1.12,srm:4,lrm:8,asm:0,man:.88,pitch:.9,roll:.9,yaw:.88,g:9,mass:20185,wing:56.5,dry:129800,wet:211400,lift:.95,cd0:.02,wave:.65,ind:1.05,lim:26,crit:30,mach:2.5,vmax:1,ab:13,abr:12,vref:148,vrot:162},F35:{name:"F-35C \u9583\u96FB II",role:"\u533F\u8E64\u8266\u8F09\u6A5F",radar:7e4,sig:.48,srm:2,lrm:4,asm:0,man:.92,pitch:.94,roll:.93,yaw:.93,g:7.5,mass:21200,wing:62.1,dry:125e3,wet:191e3,lift:1.05,cd0:.02,wave:1.25,ind:1.35,lim:28,crit:32,mach:1.6,vmax:.9,ab:12,abr:12,vref:142,vrot:150},F18:{name:"F/A-18E \u8D85\u7D1A\u5927\u9EC3\u8702",role:"\u8266\u8F09\u591A\u7528\u9014",radar:56e3,sig:.92,srm:2,lrm:6,asm:0,man:.98,pitch:1.02,roll:.98,yaw:.98,g:7.5,mass:21320,wing:46.5,dry:115600,wet:195800,lift:1.12,cd0:.021,wave:1.25,ind:1,lim:30,crit:34,mach:1.6,vmax:.9,ab:13,abr:11,vref:138,vrot:145}};Object.assign(Ii,{EA18G:{...Ii.F18,name:"EA-18G \u5486\u54EE\u8005",role:"\u96FB\u5B50\u4F5C\u6230",sig:1,srm:0,lrm:2,gun:0,roll:.86,cd0:.0285,mass:23900},J15:{name:"\u6BB2-15 \u98DB\u9BCA",role:"\u6575\u65B9\u8266\u8F09\u6A5F",radar:55e3,sig:1.1,srm:4,lrm:8,asm:0,man:.92,pitch:.94,roll:.92,yaw:.92,g:8,mass:25500,wing:67.84,dry:15e4,wet:245e3,lift:1.08,cd0:.021,wave:.8,ind:1.02,lim:28,crit:32,mach:2.2,vmax:.95,ab:13,abr:12,vref:148,vrot:155},J31:{name:"\u6BB2-31 \u9DBB\u9DF9",role:"\u6575\u65B9\u533F\u8E64\u8266\u8F09\u6A5F",radar:62e3,sig:.55,srm:2,lrm:6,asm:0,man:.96,pitch:.96,roll:1,yaw:.94,g:8,mass:21500,wing:50,dry:114e3,wet:18e4,lift:1.02,cd0:.0165,wave:.85,ind:1.05,lim:28,crit:32,mach:1.8,vmax:.92,ab:13,abr:12,vref:148,vrot:155}});var ls={J15:"\u6BB2-15",J31:"\u6BB2-31"},Iu={B52:{name:"B-52",speed:310,hp:220,range:5200,bombs:4,sig:1.35,alt:[4200,6100],dmg:32,cm:8},B1:{name:"B-1B",speed:455,hp:165,range:4700,bombs:3,sig:1.05,alt:[2700,4700],dmg:38,cm:6},B2:{name:"B-2",speed:350,hp:185,range:4300,bombs:2,sig:.48,alt:[3900,6100],dmg:48,cm:4}},Vi=class{constructor(t){this.key=t,this.pos=P(),this.q=new re,this.f=P(0,0,-1),this.u=P(0,1,0),this.r=P(1,0,0),this.vd=P(0,0,-1),this.speed=300,this.hp=100,this.maxHp=100,this.sig=1,this.scale=1}axes(){this.f.set(0,0,-1).applyQuaternion(this.q),this.u.set(0,1,0).applyQuaternion(this.q),this.r.set(1,0,0).applyQuaternion(this.q)}face(t,e=Cu){return Ke.copy(t).normalize(),Np.lookAt(dh.set(0,0,0),Ke,e),this.q.setFromRotationMatrix(Np),this.axes(),this.vd.copy(this.f),this}vel(t=P()){return t.copy(this.vd).multiplyScalar(this.speed*this.scale)}},bn=class extends Vi{constructor(t){super(t);let e=this.c=Ii[t];this.sig=e.sig,this.thr=.75,this.ab=!1,this.fuel=e.ab,this.lock=0,this.pr=this.rr=this.yr=0,this.gf=1,this.aoa=0,this.black=0,this.stam=1,this.engine=1,this.max={srm:e.srm,lrm:e.lrm,asm:e.asm,gun:500,flare:20,chaff:16},this.n={...this.max},this.cd={},this.gear=0,this.burn=0,this.tv=this.tr=0,this.path=this.slip=this.brake=this.mach=this.ps=0,this.trim=.5,this.auth=1,this.lim="",this.stalled=!1}cooldown(t){for(let e in this.cd)this.cd[e]=Math.max(0,this.cd[e]-t)}ready(t){return!(this.cd[t]>0)}air(){let t=Lp(this.pos.y),e=Math.max(0,this.speed)*.514444;this.rho=t.rho,this.mach=e/t.a,this.qd=.5*t.rho*e*e}flow(){this.aoa=Math.atan2(-this.vd.dot(this.u),this.vd.dot(this.f))/zn,this.slip=Math.asin(J(this.vd.dot(this.r),-1,1)),this.stalled=this.aoa>this.c.crit}limits(){let t=this.u.y-this.vd.y*this.u.dot(this.vd),e=Math.sqrt(Math.max(1e-9,1-this.u.dot(this.vd)**2));return[t/e,1+(this.c.g-1.8+.8*this.stam)*(.45+.55*this.auth),-3]}load(t){return Ga(this.c,t,this.mach,Mn),this.qd*this.c.wing*(Mn.cl*Math.cos(t*zn)+Mn.cd*Math.sin(t*zn))/(this.c.mass*9.80665)}alphaFor(t){let e=-12,i=this.c.lim,n=this.load(e)-t,s=this.load(i)-t;if(this.short=s<=0||n>=0,s<=0)return i;if(n>=0)return e;let a=e;for(let o=0;o<7;o++){a=e-n*(i-e)/(s-n);let l=this.load(a)-t;if(Math.abs(l)<.004)break;l<0?(e=a,n=l,s*=.6):(i=a,s=l,n*=.6)}return a}stickFor(t){let[e,i,n]=this.limits(),s=t-e;return J(s>=0?s/Math.max(.5,i-e):s/Math.max(.5,e-n),-1,1)}margin(){return this.air(),Ga(this.c,this.c.lim,this.mach,Mn),Math.sqrt(this.qd*this.c.wing*Mn.cl/(this.c.mass*9.80665))}best(){this.air();let t=Math.max(1.02,Math.min(this.limits()[1],this.load(this.c.lim)));return this.nmax=t,9.80665*Math.sqrt(t*t-1)/Math.max(30,this.speed*.514444)}control(t,e,i,n){this.stick=[t,e,i];let s=this.c;this.auth=Math.max(.18,(.38+.62*this.stam)*(1-.78*this.black)),this.air();let a=this.auth*s.man,o=J(this.qd/9300,.06,1),l=!!(s.tvc&&this.post),h=J((26e3-this.qd)/2e4,0,1),u=0;if(s.tvc){u=h*Math.min(1.3,.25+.75*this.thr+(this.ab?.32:0))*(l?1:.35);let M=Math.min(1,(l?18:6.5)*n),x=.35*Math.min(1,u);this.tv+=(J(t,-1,1)*x-this.tv)*M,this.tr+=(J(e,-1,1)*x*.35-this.tr)*M}let[d,c,f]=this.limits(),p=this.alphaFor(d+t*(t>=0?c-d:d-f)),y=this.short;l&&t>.35&&y&&(p=s.lim+((this.ab?64:56)-s.lim)*(t-.35)/.65*h),this.lim=this.stalled?"STALL":t>.3&&y?"AOA":t>.9?"G":"";let m=this.stalled&&!l,g=.95*s.pitch*a*Math.max(o,.85*Math.min(1,u))*(m?.55:1),_=J(this.path+(3+1.2*Math.min(1,u))*(p-this.aoa)*zn,-(m?Math.max(g,.45):g),g),E=e*2.05*s.roll*a*Math.max(.3,o)*J(1-(Math.abs(this.aoa)-12)/34,.3,1);m&&(this.rock=(this.rock||0)+n,E+=.45*Math.sin(this.rock*3.1));let b=i*.32*s.yaw*a*o+2.4*this.slip*Math.max(.15,o);this.pr+=(_-this.pr)*Math.min(1,(8.5+3*Math.min(1,u))*n),this.rr+=(E-this.rr)*Math.min(1,6*(.4+.6*o)*n),this.yr+=(b-this.yr)*Math.min(1,4*(.4+.6*o)*n),Wa.copy(this.q).invert(),Ke.copy(this.aoa<60?this.vd:this.f).applyQuaternion(Wa).multiplyScalar(this.rr*n),Ke.x+=this.pr*n,Ke.y-=this.yr*n;let T=Ke.length();T>1e-7&&(Wa.setFromAxisAngle(Ke.divideScalar(T),T),this.q.multiply(Wa).normalize(),this.axes())}pullTo(t,e,i){let n=t.multiplyScalar(this.speed*.514444/9.80665);n.y+=1,n.addScaledVector(this.vd,-n.dot(this.vd));let s=Math.atan2(n.dot(this.r),n.dot(this.u)),a=Math.max(0,Math.cos(s));this.bank=s,this.control(J(this.stickFor(Math.min(n.length(),i)*a*a),-.35,1),J(s*1.6,-1,1),0,e)}turn(t,e,i){let n=dh.crossVectors(this.vd,Cu);n.lengthSq()<.01&&n.copy(this.r),n.normalize(),Dp.crossVectors(n,this.vd),this.pullTo(Ke.set(0,0,0).addScaledVector(n,t).addScaledVector(Dp,e),i,20)}steer(t,e,i,n=1){let s=this.margin();s<1.9&&t.y>.45*(s-1.2)&&(t.y=.45*(s-1.2),t.normalize()),s<1.9&&(this.abCmd=!0,this.thr=1);let a=J(t.dot(this.f),-1,1),o=Ke.copy(t).addScaledVector(this.f,-a),l=o.length();l<1e-4?o.copy(this.r):o.divideScalar(l),this.pullTo(o.multiplyScalar(Math.min(e*.75*Math.acos(a),.62)),i,1+(this.c.g-1)*n)}physics(t){let e=this.c;this.abCmd&&this.fuel>0&&!(this.lock>0)?(this.ab=!0,this.fuel-=t,this.fuel<=0&&(this.abCmd=!1,this.lock=5)):(this.ab=!1,this.lock=Math.max(0,this.lock-t),this.fuel=Math.min(e.ab,this.fuel+t*e.ab/e.abr)),this.burn+=((this.ab?1:0)-this.burn)*Math.min(1,5*t),this.air(),this.flow();let i=this.pos.y,n=this.qd*e.wing,s=P1.copy(this.vd).multiplyScalar(this.speed*.514444);Ga(e,this.aoa,this.mach,Mn),this.brake+=((this.thr<.04&&!this.ab?1:0)-this.brake)*Math.min(1,2.5*t);let a=n*(Mn.cd+.055*this.brake),o=n*Mn.cl,l=Va(e,this.thr,this.ab,this.mach,i)*this.engine;l>0&&(l*=J(1-Math.max((this.speed*Math.sqrt(this.rho/1.225)-790*e.vmax)/20,(this.mach-e.mach+.03)/.06),0,1));let h=L1.copy(this.u).addScaledVector(this.vd,-this.u.dot(this.vd)).normalize(),u=D1.set(0,0,0).addScaledVector(this.f,l).addScaledVector(this.vd,-a).addScaledVector(h,o).addScaledVector(this.r,-n*1.1*Math.sin(this.slip)).divideScalar(e.mass),d=u.dot(this.u)/9.80665;this.gf+=(d-this.gf)*Math.min(1,12*t),u.y-=9.80665,s.addScaledVector(u,t);let c=Math.max(1,s.length());this.path=u.dot(h)/c,c>10&&this.vd.copy(s).divideScalar(c),this.speed=Math.max(20,c/.514444),this.flow();let f=Va(e,0,!1,this.mach,i),p=Va(e,1,!1,this.mach,i);this.trim=J((a-f)/Math.max(1,p-f),0,1),this.ps=(l-a)*c/(e.mass*9.80665);let y=this.gf;y>5.5?this.stam-=(y-5.5)/4.5*.2*t:y>-.5&&y<=4&&(this.stam+=.13*t),this.stam=J(this.stam,0,1),this.black=J(this.black+(y>8.2?(y-8.2)*.24:this.stam<.18&&y>5?.22:-.34)*t,0,1),this.pos.addScaledVector(this.vd,this.speed*this.scale*t)}roll0(){let t=this.c;return this.air(),Ga(t,0,this.mach,Mn),(Va(t,this.thr,this.abCmd&&this.fuel>0,this.mach,this.pos.y)-this.qd*t.wing*Mn.cd)/t.mass-.02*9.80665}pullOut(t){if(this.vd.y>=0)return 0;let e=this.speed;return e*e*.514444/(9.80665*Math.max(.6,t-1))*(1-Math.sqrt(Math.max(0,1-this.vd.y**2)))*this.scale+1.2*-this.vd.y*e*this.scale}},N1={SRM:[650,1740,900,250,2,5.1,12.5,90,20,72,108,5e3,34,.105,1800],LRM:[820,2240,820,300,2.4,8.6,31,100,26,30,52,15e3,25,.085,5600],JSOW:[450,600,0,0,0,0,240,215,32,9,46,9e4,0,0,4e3],HARM:[700,1500,420,110,2.6,9,75,45,34,22,34,62e3,9,.05,6e3],ASM:[310,520,150,55,3,16,90,165,34,12,20,38e3,8,.025,4500],SSM:[240,290,60,20,1.5,400,200,24,45,10,20,45e3,0,.01,3e3]},Os=class{constructor(t,e,i,n,s){let a=N1[t];this.kind=t,this.key=t,this.pos=e.clone(),this.f=i.clone().normalize(),this.vd=this.f,this.q=new re,this.target=n,this.mine=s,this.age=0,this.gone=0,this.drop=0,this.scale=1,this.sig=.55,this.hp=1,this.maxHp=1,[this.speed,this.top,this.boost,this.sustain,this.tb,this.tm,this.life,this.dmg,this.fuse,this.t0,this.t1,this.range,this.coast,this.loss,this.term]=a}step(t,e){if(this.age+=t,this.life-=t,this.hp<=0)return"shot";if(this.life<=0)return"miss";let i=this.target&&this.target.hp>0&&!this.lost?this.target:null;if(this.kind==="JSOW")return this.glide(t,i);if(i&&(this.kind==="SRM"||this.kind==="LRM")&&i.vd&&!i.isShip){if(this.chk=(this.chk??.1)-t,this.decoy&&this.decoy.life<=0&&(this.decoy=null),!this.decoy&&this.chk<=0){let s=this.kind==="SRM";this.chk=s?.14:.25;let a=i.pos.distanceTo(this.pos),o=Ke.copy(i.pos).sub(this.pos).divideScalar(a||1),l=Math.abs(i.vd.dot(o))<.3&&i.speed>120;for(let h of e){if(h.chaff===s)continue;let u=dh.copy(h.pos).sub(this.pos),d=u.length();if(!(s?d>560||u.dot(this.f)<.1*d:a<600||h.pos.distanceTo(i.pos)>420)&&Math.random()<(s?.5:l?.22:.06)){this.decoy=h;break}}!s&&l&&a>600&&Math.random()<.05&&(this.lost=!0)}this.decoy&&(i=this.decoy)}let n=0;if(i){let s=Ke.copy(i.pos).sub(this.pos),a=s.length();if(a<this.fuse+this.speed*t*.5)return i===this.target?"hit":"miss";let o=this.kind==="LRM",l=Math.min(o?7:2.4,a/Math.max(o?760:620,this.speed)),h=o?a>this.term?.68:.42:a>this.term?.46:.3;i.vd?s.addScaledVector(i.vd,i.speed*(i.scale??1)*l*h):i.v&&s.addScaledVector(i.v,l*h),this.kind==="HARM"&&a>14e3&&(s.y+=Math.min(1650,(a-14e3)*.12+280)),o&&a>8500&&(s.y+=Math.min(1650,(a-8500)*.12+280)),(this.kind==="ASM"||this.kind==="SSM")&&a>this.term*.35&&(s.y=a*J(((this.kind==="ASM"?15:18)-this.pos.y)/Math.min(a,1300),-.26,.06)),s.normalize();let u=Math.acos(J(s.dot(this.f),-1,1)),d=(a<this.term?this.t1:this.t0)/57.3*J(this.speed/(this.top*.62),.48,1)*t*(this.age<.35?.25:1);if(u>1e-5){let c=Math.min(1,d/u),f=Math.sin(u)||1;n=c*u,this.f.multiplyScalar(Math.sin((1-c)*u)/f).addScaledVector(s,Math.sin(c*u)/f).normalize()}}return this.speed=this.age<this.tb?Math.min(this.top,this.speed+this.boost*t):this.age<this.tm?Math.min(this.top,this.speed+this.sustain*t):Math.max(this.kind==="SSM"?240:520,this.speed-this.coast*t),n&&this.kind!=="SSM"&&this.kind!=="ASM"&&(this.speed=Math.max(500,this.speed-this.speed*this.loss*n)),this.pos.addScaledVector(this.f,this.speed*t),this.gone+=this.speed*t,this.q.setFromUnitVectors(Ke.set(0,0,-1),this.f),this.gone>this.range?"miss":null}glide(t,e){let i=Math.max(60,this.speed*.514444),n=i<120?-.22:i<185?-1/9:-.02,s=!1,a=dh.set(this.f.x,0,this.f.z);if(e){let u=Ke.copy(e.pos).sub(this.pos);u.y+=6;let d=u.length();if(d<this.fuse)return"hit";e.vd&&u.addScaledVector(e.vd,e.speed*(e.scale??1)*Math.min(20,d/this.speed));let c=Math.hypot(u.x,u.z),f=u.y/Math.max(1,c),p=-u.y;a.set(u.x,0,u.z),this.dive||=p>500?c<p*.42+this.speed*.75:c<2500,s=this.dive,s?n=f:p<900?n=i>125?0:f:f<n*2.2&&p>3800&&(n=Math.max(f,-.3))}this.age<.8&&(n=-.1),a.normalize(),a.y=n,a.normalize();let o=Math.acos(J(a.dot(this.f),-1,1)),l=(s?this.t1:this.t0)/57.3*t;if(o>1e-5){let u=Math.min(1,l/o),d=Math.sin(o)||1;this.f.multiplyScalar(Math.sin((1-u)*o)/d).addScaledVector(a,Math.sin(u*o)/d).normalize()}let h=this.speed*t;return i+=9.80665/i*(-this.f.y-1/9)*h,this.speed=J(i,60,290)/.514444,this.pos.addScaledVector(this.f,h),this.gone+=h,this.q.setFromUnitVectors(Ke.set(0,0,-1),this.f),this.gone>this.range?"miss":null}},os={F35:{AIR:{srm:2,lrm:4,asm:0},SEA:{srm:2,lrm:2,asm:2,arm:"JSOW"}},F18:{AIR:{srm:2,lrm:10,asm:0},SEA:{srm:2,lrm:2,asm:4,arm:"ASM"}},EA18G:{SEAD:{srm:0,lrm:2,asm:2,arm:"HARM"}}},ph={AIR:"\u5236\u7A7A",SEA:"\u5236\u6D77"},ti={ASM:"AGM-84",JSOW:"AGM-154",HARM:"AGM-88"},hs=(r,t)=>os[r]?os[r][t]?t:Object.keys(os[r])[0]:"AIR",ks=(r,t)=>os[r]?.[hs(r,t)]||Ii[r],mh=r=>r.key==="F35"&&!r.max?.asm?.84:1,wn=r=>r.arm==="HARM"?r.pos.y<3e3?26e3+16e3*J((r.pos.y-100)/2900,0,1):42e3+16e3*J((r.pos.y-3e3)/6e3,0,1):r.arm==="JSOW"?J(9*.85*(r.pos.y-550+((r.speed*.514444)**2-25600)/19.62),2500,6e4):38e3,fh=class extends Vi{constructor(t,e,i){super(t);let n=this.c=Iu[t];this.pos.copy(e),this.hp=this.maxHp=n.hp,this.sig=n.sig,this.speed=n.speed+G(-18,18),this.big=!0,this.cm=n.cm,this.cmT=0,this.jink=0,this.side=1,this.left=n.bombs,this.gap=0,this.face(Ke.set(i.x-e.x,0,i.z-e.z)),this.bank=0}update(t,e){let i=P(t.base.x-this.pos.x,0,t.base.z-this.pos.z),n=i.length();i.divideScalar(n||1),this.cmT-=e,this.jink-=e;let s=t.missiles.find(h=>h.mine&&h.target===this&&h.pos.distanceTo(this.pos)<3200);s&&(this.jink<=0&&(this.jink=2.4,this.side*=-1),this.cmT<=0&&this.cm>0&&(this.cm--,this.cmT=1.1,t.decoy(this,s.kind!=="SRM")));let a=i;this.done?(this.esc=(this.esc||0)+e,a=this.esc>4?i.negate().add(Ke.set(i.z,0,-i.x).multiplyScalar(.4)):this.vd.clone(),n>13500&&this.esc>9&&(this.away=!0)):this.jink>0&&a.add(Ke.set(i.z,0,-i.x).multiplyScalar(.75*this.side)),a.normalize();let o=J(Math.atan2(this.vd.z*a.x-this.vd.x*a.z,this.vd.x*a.x+this.vd.z*a.z),-1,1),l=J(o*.9,-.09,.09);this.vd.applyAxisAngle(Cu,l*e),this.bank+=(J(-l*4.2,-.5,.5)-this.bank)*Math.min(1,e),this.face(this.vd.clone()),this.q.multiply(Wa.setFromAxisAngle(Ke.set(0,0,-1),this.bank)),this.axes(),this.vd.y=0,this.vd.normalize(),this.pos.addScaledVector(this.vd,this.speed*e),!this.done&&n<this.c.range&&(this.done=!0),this.done&&this.left>0&&(this.gap-=e)<=0&&(this.gap=G(.32,.55),this.left--,t.dropBomb(this))}};var Pu=new O(.55,.62,.56).normalize(),Fp=new Vt(.56,.69,.82),Up=21e-6,F1={low:{ratio:1,N:40,clouds:26,shadow:0,puffs:1e3,plume:10,aa:!1},medium:{ratio:1.5,N:56,clouds:44,shadow:1024,puffs:1800,plume:14,aa:!0},high:{ratio:2,N:64,clouds:64,shadow:2048,puffs:2600,plume:20,aa:!0}},Wi=(r=0,t=0,e=0)=>new O(r,t,e),gh=`
uniform vec3 uSun, uHaze; uniform float uTime, uHazeD;
vec3 sky(vec3 d) {
  float h = max(d.y, 0.), s = max(dot(d, uSun), 0.);
  vec3 c = mix(uHaze, vec3(.115, .27, .56), 1. - exp(-h * 4.2));
  c = mix(c, vec3(.055, .15, .40), smoothstep(.35, 1., h));
  return c + vec3(1., .86, .62) * (pow(s, 8.) * .10 + pow(s, 90.) * .35);
}
float haze(float dist) { float f = dist * uHazeD; return exp(-f * f); }
`,xh=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,_h=class{constructor(t,e){this.q=F1[e],this.canvas=t;let i=this.r=new ah({canvas:t,antialias:this.q.aa,powerPreference:"high-performance"});if(i.localClippingEnabled=!0,i.toneMapping=Ea,i.toneMappingExposure=1.12,i.shadowMap.enabled=!!this.q.shadow,i.shadowMap.type=Cs,this.scene=new _r,this.scene.fog=new aa(Fp,Up),this.cam=new pi(62,2,1,11e4),this.uni={uSun:{value:Pu},uHaze:{value:Fp},uHazeD:{value:Up},uTime:{value:0}},this.sun=new ba(16773596,3.3),this.sun.position.copy(Pu),this.scene.add(this.sun,this.sun.target),this.scene.add(new va(12375278,5921352,.55)),this.q.shadow){let n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(this.q.shadow,this.q.shadow),n.bias=-6e-4,n.normalBias=.04,Object.assign(n.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:260}),n.camera.updateProjectionMatrix()}this.scale=1,this._sky(),this.resize()}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.q.ratio)*this.scale),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}adapt(t){this.slow=(this.slow??1/60)*.98+t*.02,this.hold=(this.hold??4)-t,this.hold<0&&(this.slow>1/38&&this.scale>.55?(this.scale-=.12,this.hold=3,this.resize()):this.slow<1/57&&this.scale<1&&(this.scale=Math.min(1,this.scale+.06),this.hold=10,this.resize()))}_sky(){let t=new ga(1,4),e=new Ge({uniforms:this.uni,side:$e,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position * 50., 1.); }",fragmentShader:gh+`varying vec3 d;
        float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d), c = sky(v);
          if (v.y > .02) { vec2 p = v.xz / (v.y + .12) * vec2(1.6, .7); float n = n2(p*2.) * .5 + n2(p * 5.) * .3 + n2(p * 13.) * .2; c = mix(c, vec3(.92,.95,1.), smoothstep(.52, .85, n) * .38 * smoothstep(.02, .25, v.y)); }
          c += vec3(1., .93, .8) * smoothstep(.99985, .99993, dot(v, uSun)) * 14.;
          gl_FragColor = vec4(c, 1.); ${xh} }`});this.dome=new Bt(t,e),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.scene.add(this.dome);let i=new _r,n=this.dome.clone();i.add(n);let s=new Bt(new ma(40,24).rotateX(-Math.PI/2).translate(0,-4,0),new Qi({color:4608063}));i.add(s);let a=new Ir(this.r),o=this.r.toneMapping;this.r.toneMapping=Hi,this.scene.environment=a.fromScene(i,0,.1,100).texture,this.scene.environmentIntensity=.75,this.r.toneMapping=o,a.dispose()}async loadTerrain(){if(this.land)return;let t=await Au(),e=t.n;this.land=t;let i=new Uint16Array(e*e),n=new Uint8Array(e*e*4),s=t.H,a=e-1;for(let l=0;l<e;l++)for(let h=0;h<e;h++){let u=l*e+h;i[u]=wa.toHalfFloat(s[u]);let d=(s[l*e+(h+1&a)]-s[l*e+(h-1&a)])/(2*t.step),c=(s[(l+1&a)*e+h]-s[(l-1&a)*e+h])/(2*t.step),f=p=>Math.round((Math.sign(p)*Math.sqrt(Math.min(1,Math.abs(p)/4))*.5+.5)*255);n[u*4]=f(-d),n[u*4+1]=f(c),n[u*4+3]=255}let o=(l,h,u,d)=>{let c=new Es(l,e,e,h,u);return c.wrapS=c.wrapT=Zn,c.magFilter=Ne,c.minFilter=d?Un:Ne,c.generateMipmaps=d,c.needsUpdate=!0,c};this.uni.uH={value:o(i,Rr,Ai,!1)},this.uni.uN={value:o(n,Ri,hi,!0)},this.uni.uMask={value:await as("mask.jpg",!1)},this.uni.uDet={value:await as("detail.png",!1)},this.uni.uOcean={value:0},this.uni.uWake={value:[0,1,2,3].map(()=>new se)},this._ground()}height(t,e){if(this.ocean)return 0;let i=this.land,n=i.n-1,s=t/i.step+512,a=-e/i.step+512,o=Math.floor(s),l=Math.floor(a),h=s-o,u=a-l,d=i.H,c=i.n,f=(p,y)=>d[(y&n)*c+(p&n)];return Math.max(0,(f(o,l)*(1-h)+f(o+1,l)*h)*(1-u)+(f(o,l+1)*(1-h)+f(o+1,l+1)*h)*u)}_ground(){let t=this.q.N,e=new Ge({uniforms:this.uni,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4,vertexShader:`uniform sampler2D uH; uniform float uOcean; varying vec3 w; varying float raw;
        void main(){
          float s = length(modelMatrix[0].xyz); vec2 g = position.xz;
          float a = smoothstep(.80, .97, max(abs(g.x), abs(g.y)) / ${t}.);
          g -= (g - 2. * floor(g * .5 + .001)) * a;                       // slide odd points onto the coarser ring
          vec2 p = g * s + modelMatrix[3].xz;
          raw = uOcean > .5 ? -60. : textureLod(uH, (vec2(p.x, -p.y) / 48. + 512.5) / 1024., 0.).r;
          w = vec3(p.x, max(raw, 0.), p.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:gh+`uniform sampler2D uH, uN, uMask, uDet; uniform float uOcean; uniform vec4 uWake[4]; varying vec3 w; varying float raw;
        void main(){
          vec3 rel = w - cameraPosition; float dist = length(rel); vec3 e = -rel / dist;
          vec2 mp = vec2(w.x, -w.z), uv = (mp / 48. + 512.5) / 1024.;
          float h = uOcean > .5 ? -60. : texture2D(uH, uv).r;
          vec3 c = vec3(0.); float wet = 1. - smoothstep(-.3, .3, h);
          vec4 d2 = texture2D(uDet, mp.yx / 260.), d3 = texture2D(uDet, mp / 1536.);
          float nMid = d2.b + d3.b - 1.;
          if (wet < 1.) {
            vec2 q = texture2D(uN, uv).rg * 2. - 1.; q *= abs(q) * 4.; vec3 n = normalize(vec3(q.x, 1., q.y));
            vec3 mk = texture2D(uMask, uv).rgb; vec4 d1 = texture2D(uDet, mp / 26.);
            float nBig = texture2D(uDet, mp.yx / 9000.).b * 2. - 1. + (d3.r - .5) * .6, slope = 1. - n.y;
            float rock = smoothstep(.13, .27, slope + nMid * .07), alpine = smoothstep(560., 1050., h + nBig * 300.);
            float snow = smoothstep(980., 1450., h + nBig * 420. + nMid * 220.) * (1. - smoothstep(.3, .52, slope + nMid * .08));
            float base = 1. - smoothstep(.62, .95, length(w.xz / vec2(1050., 2300.)));
            float forest = smoothstep(0., .14, nBig * .8 + nMid * .42 + smoothstep(60., 260., h) * .3 + mk.r * .25 - .2) * (1. - alpine) * (1. - base);
            vec3 grass = mix(vec3(.062, .105, .03), vec3(.15, .152, .062), clamp(.5 + nBig * .9 + nMid * .5, 0., 1.));
            vec2 fp = mat2(.94, -.34, .34, .94) * (mp + d3.rg * 260.), cell = floor(fp / vec2(210., 330.)), ic = fract(fp / vec2(210., 330.));
            float hs = fract(sin(dot(mod(cell, 517.), vec2(12.9898, 78.233))) * 43758.5);
            vec3 crop = hs < .25 ? vec3(.2, .165, .075) : hs < .5 ? vec3(.085, .125, .035) : hs < .72 ? vec3(.125, .14, .052) : hs < .88 ? vec3(.155, .115, .07) : vec3(.05, .085, .028);
            crop = mix(crop, vec3(.032, .055, .018), smoothstep(.03, .01, min(min(ic.x, 1. - ic.x), min(ic.y, 1. - ic.y) * 1.6)) * .85);
            float farm = (1. - smoothstep(.012, .05, slope)) * (1. - alpine) * smoothstep(.02, .14, .1 - nBig * .5) * (1. - base) * smoothstep(5., 14., h);
            grass = mix(grass, crop, farm); grass = mix(grass, vec3(.098, .122, .044) * (.92 + .1 * mix(.5, step(.5, fract(mp.x / 22.)), 1. - smoothstep(500., 1800., dist))), base * .85);
            c = mix(grass, mix(vec3(.018, .036, .013), vec3(.042, .064, .02), d2.b), forest);
            c = mix(c, vec3(.165, .15, .108), alpine * .8);
            c = mix(c, mix(vec3(.12, .112, .104), vec3(.34, .32, .295), clamp(.45 + nMid * .8, 0., 1.)) * (.78 + .44 * texture2D(uDet, vec2((h + d3.b * 30.) / 130., .37)).b), rock);
            c = mix(c, vec3(.44, .37, .26), (1. - smoothstep(1.5, 6.5, h + nMid * 3.5)) * (1. - rock));
            c *= .7 + .6 * mix(.5, d1.b, .8 * (1. - smoothstep(600., 2500., dist) * .7));
            c = mix(c, vec3(.8, .84, .9), snow);
            vec2 g = (d1.rg - .498) * .45 + (d2.rg - .498) * mix(.3, 1.2, max(rock, forest * .8)) + (d3.rg - .498) * mix(.12, .9, max(rock, alpine * .7));
            n = normalize(n + vec3(g.x, 0., -g.y) * (1. - .55 * snow) * (1. - .8 * base));
            float ao = clamp(mk.b * 1.35, .35, 1.) * mix(1., .72, forest);
            c *= vec3(1., .93, .82) * 3.1 * max(dot(n, uSun), 0.) + mix(vec3(.16, .15, .11), vec3(.40, .54, .76), n.y * .5 + .5) * ao * 1.05;
          }
          if (wet > 0.) {
            float t = uTime, near = 1. - smoothstep(300., 2600., dist);
            vec2 r = (texture2D(uDet, mp / 96. + t * .012).rg + texture2D(uDet, mp.yx / 384. - t * .006).rg - .996) * mix(.05, .12, near) + (texture2D(uDet, mp / 17. - t * .05).rg - .498) * .10 * near + (d3.rg - .498) * .05;
            vec3 n = normalize(vec3(r.x, 1., r.y)); n = normalize(n + e * max(0., -dot(n, e) + .02));
            float F = .02 + .98 * pow(1. - max(dot(n, e), .02), 5.); F *= 1. - .35 * smoothstep(2000., 20000., dist);
            vec3 deep = uOcean > .5 ? vec3(.004, .026, .055) : mix(vec3(.03, .13, .125), vec3(.004, .028, .05), smoothstep(0., 26., -h));
            vec3 rf = reflect(-e, n); rf.y = abs(rf.y) + .01; vec3 hv = normalize(uSun + e);
            float sp = pow(max(dot(n, hv), 0.), mix(420., 60., smoothstep(200., 9000., dist))) * mix(7., 1.6, smoothstep(200., 9000., dist));
            float f2 = texture2D(uDet, mp / 48. + t * .01).b * texture2D(uDet, mp.yx / 24. - t * .014).b, foam = uOcean > .5 ? smoothstep(.42, .60, f2) * .14 * (1. - smoothstep(200., 1100., dist)) : smoothstep(-4., -.2, h + sin(t * .7 + d2.b * 9.)) * smoothstep(.18, .4, f2);
            for (int i = 0; i < 4; i++) if (uWake[i].w > 0.) {
              vec2 d = w.xz - uWake[i].xy, f = vec2(sin(uWake[i].z), -cos(uWake[i].z)); float L = uWake[i].w, a = -dot(d, f) + L * .5, s = abs(d.x * f.y - d.y * f.x);
              float tb = exp(-pow(s / (L * .1 + max(a - L, 0.) * .03), 2.)) * smoothstep(L * .8, L, a) * exp(-max(a - L, 0.) / (L * 5.));
              float sd = exp(-pow((s - L * .06 - a * .16) / (1.5 + a * .03), 2.)) * smoothstep(0., L * .1, a) * exp(-a / (L * 1.6));
              foam += (tb * 1.1 + sd) * smoothstep(.1, .36, f2 + .1); }
            vec3 body = deep * 2.4 * mix(1., 1.4, F);
            vec3 wa = mix(body, sky(normalize(rf)) * .85, F) + vec3(1., .9, .72) * sp;
            c = mix(c, mix(wa, vec3(.75, .8, .84), clamp(foam, 0., 1.)), wet);
          }
          gl_FragColor = vec4(mix(uHaze, c, haze(dist)), 1.); ${xh} }`});this.rings=[];let i=a=>{let o=[],l=[],h=new Map,u=2*t+1,d=(f,p)=>{let y=p*u+f;return h.has(y)||(h.set(y,o.length/3),o.push(f-t,0,p-t)),h.get(y)};for(let f=0;f<2*t;f++)for(let p=0;p<2*t;p++){if(a&&Math.min(p,f)>t/2&&Math.max(p,f)<t*1.5-2)continue;let y=d(p,f),m=d(p+1,f),g=d(p,f+1),_=d(p+1,f+1);p+f&1?l.push(y,g,m,m,g,_):l.push(y,g,_,y,_,m)}let c=new Fe;return c.setAttribute("position",new de(o,3)),c.setIndex(l),c},n=i(!1),s=i(!0);this.ground=new ee,this.scene.add(this.ground);for(let a=0;a<6;a++){let o=new Bt(a?s:n,e);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.renderOrder=5+a,this.rings.push(o),this.ground.add(o)}}_moveGround(){let t=this.cam.position,e=48;for(let i of this.rings){let n=2*e;i.matrix.makeScale(e,1,e).setPosition(Math.round(t.x/n)*n,0,Math.round(t.z/n)*n),i.matrixWorldNeedsUpdate=!0,e*=2}}clouds(){if(this.cl)return;let t=document.createElement("canvas"),e=t.width=t.height=128,i=t.getContext("2d");i.clearRect(0,0,e,e);let n=7,s=()=>(n=n*16807%2147483647)/2147483647,a=Array.from({length:7},()=>[s()*6.28,12+s()*22,10+s()*14]);for(let u=0;u<420;u++){let d=a[u%7],c=s()*6.28,f=Math.sqrt(s())*d[2],p=3+s()*13,y=64+Math.cos(d[0])*d[1]+Math.cos(c)*f,m=64+Math.sin(d[0])*d[1]*.8+Math.sin(c)*f,g=i.createRadialGradient(y,m,0,y,m,p);g.addColorStop(0,"rgba(255,255,255,.16)"),g.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=g,i.fillRect(0,0,e,e)}this.puffTex=new Dn(t);let o=this.q.clouds,l=14;this.R=26e3,this.cData=[];for(let u=0;u<o;u++){let d=350+s()*750,c=[];for(let f=0;f<l;f++)c.push([(s()-.5)*2.4*d,s()*s()*d*.8,(s()-.5)*1.8*d,d*(.35+s()*.6),s()]);this.cData.push({x:s()*2*this.R,z:s()*2*this.R,y:1500+s()*900,L:c,d:0})}let h=new Rs;h.setAttribute("position",new de([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),this.cAt=new mn(new Float32Array(o*l*4),4),this.cBt=new mn(new Float32Array(o*l*2),2),this.cAt.setUsage(yn),this.cBt.setUsage(yn),h.setAttribute("a",this.cAt),h.setAttribute("b",this.cBt),this.cl=new Bt(h,new Ge({uniforms:{...this.uni,uT:{value:this.puffTex}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 a; attribute vec2 b; varying vec2 u; varying vec2 k; varying vec3 w; void main(){ u = position.xy * .5 + .5; k = b; vec4 v = viewMatrix * vec4(a.xyz, 1.); float r = b.x * 6.28; vec2 q = mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy; w = a.xyz; v.xy += q * a.w; gl_Position = projectionMatrix * v; }",fragmentShader:gh+`uniform sampler2D uT; varying vec2 u, k; varying vec3 w; void main(){ float d = length(w - cameraPosition), a = texture2D(uT, u).a; a = smoothstep(.02, 1., a) * .8 * smoothstep(150., 900., d) * (1. - smoothstep(20000., 25500., d)); if (a < .01) discard;
        vec3 c = mix(vec3(.50, .57, .68), vec3(1.06, 1.03, .98), smoothstep(-.1, .9, k.y)); gl_FragColor = vec4(mix(uHaze, c, haze(d)), a); ${xh} }`})),this.cl.frustumCulled=!1,this.cl.renderOrder=30,this.scene.add(this.cl)}_clouds(t){if(this.cT=(this.cT??0)-t,this.cT>0)return;this.cT=.25;let e=this.cam.position,i=this.R,n=(a,o)=>o+((a-o)%(2*i)+3*i)%(2*i)-i,s=0;for(let a of this.cData)a.X=n(a.x+this.uni.uTime.value*6,e.x),a.Z=n(a.z,e.z),a.d=(a.X-e.x)**2+(a.Z-e.z)**2+(a.y-e.y)**2;this.cData.sort((a,o)=>o.d-a.d);for(let a of this.cData)for(let o of a.L)this.cAt.setXYZW(s,a.X+o[0],a.y+o[1],a.Z+o[2],o[3]),this.cBt.setXY(s++,o[4],o[1]/o[3]+.35);this.cAt.needsUpdate=this.cBt.needsUpdate=!0}particles(){if(this.pp)return;let t=this.pn=this.q.puffs,e=new Rs;this.pi=0,this.pd=[t,0],e.setAttribute("position",new de([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.pa=["a","b","c","e"].map(s=>{let a=new mn(new Float32Array(t*4).fill(s==="a"?-1e6:0),4);return a.setUsage(yn),e.setAttribute(s,a),a}),this.pp=new Bt(e,new Ge({uniforms:{...this.uni,uT:{value:this.puffTex}},transparent:!0,depthWrite:!1,blending:Er,blendSrc:Tr,blendDst:Ls,vertexShader:`attribute vec4 a, b, c, e; uniform float uTime; varying vec2 u; varying vec4 k; varying float dd, far;   // a: pos, birth  b: velocity, life  c: colour, alpha  e: size0, size1, glow, drag
        void main(){ float t = uTime - a.w, f = t / max(b.w, .001); if (f < 0. || f > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          vec3 p = a.xyz + b.xyz * (e.w > 0. ? (1. - exp(-e.w * t)) / e.w : t); float s = mix(e.x, e.y, 1. - (1. - f) * (1. - f));
          float r = fract(a.x * .37 + a.w) * 6.28; vec4 v = viewMatrix * vec4(p, 1.); dd = -v.z / max(s, 1.); far = -v.z; v.xy += mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy * s; gl_Position = projectionMatrix * v;
          u = position.xy * .5 + .5; float hot = e.z * pow(1. - f, 2.); k = vec4(c.rgb * (1. + hot * vec3(1.9, 1.15, .55)), c.a * (1. - f) * min(1., f * 12. + .35)); if (e.z > 0.) k.rgb = mix(vec3(.16), k.rgb, clamp(hot * 2.2, 0., 1.)); }`,fragmentShader:gh+`uniform sampler2D uT; varying vec2 u; varying vec4 k; varying float dd, far; void main(){ float a = smoothstep(.02, .9, texture2D(uT, u).a) * k.a * smoothstep(.7, 2.2, dd); if (a < .004) discard; gl_FragColor = vec4(mix(uHaze, k.rgb, haze(far)), 1.); ${xh} gl_FragColor.rgb *= a; gl_FragColor.a = a * (1. - clamp(max(k.r - 1.6, 0.) * .5, 0., .9)); }`})),this.pp.frustumCulled=!1,this.pp.renderOrder=40,this.scene.add(this.pp);let i=1e3,n=new Rs;this.sn=i,n.setAttribute("position",e.getAttribute("position")),n.setIndex([0,1,2,0,2,3]),this.sa=["a","b","c"].map(s=>{let a=new mn(new Float32Array(i*4),4);return a.setUsage(yn),n.setAttribute(s,a),a}),this.sp=new Bt(n,new Ge({uniforms:{uH:{value:1}},transparent:!0,depthWrite:!1,blending:Er,blendSrc:Tr,blendDst:Ls,vertexShader:`attribute vec4 a, b, c; varying vec2 u; varying vec4 k; uniform float uH;       // a: head, size m   b: tail, least size px   c: colour
        void main(){ vec4 p = viewMatrix * vec4(a.xyz, 1.), q = viewMatrix * vec4(b.xyz, 1.); vec2 d = p.xy / -p.z - q.xy / -q.z; float l = length(d); vec2 x = l > 1e-5 ? d / l : vec2(1., 0.), y = vec2(-x.y, x.x);
          vec4 v = position.x > 0. ? p : q; float s = max(a.w, b.w * -v.z / uH); v.xy += (x * position.x + y * position.y) * s; gl_Position = p.z > -1. || q.z > -1. ? vec4(2.) : projectionMatrix * v; u = position.xy; k = c; }`,fragmentShader:"varying vec2 u; varying vec4 k; void main(){ float r = max(0., 1. - dot(u, u)); gl_FragColor = vec4(k.rgb * (r * r + pow(r, 12.) * 1.5), k.a * min(1., r * r * 1.6)); }"})),this.sp.frustumCulled=!1,this.sp.renderOrder=41,this.scene.add(this.sp),this.sk=0}puff(t,e,i,n,s,a,o,l=0,h=1.2){let u=this.pi=(this.pi+1)%this.pn,[d,c,f,p]=this.pa;d.setXYZW(u,t.x,t.y,t.z,this.uni.uTime.value),c.setXYZW(u,e.x,e.y,e.z,i),f.setXYZW(u,n[0],n[1],n[2],s),p.setXYZW(u,a,o,l,h),this.pNew=!0}glow(t,e,i,n,s,a=0,o=t,l=0){let h=this.sk;if(h>=this.sn)return;this.sk++;let[u,d,c]=this.sa;u.setXYZW(h,t.x,t.y,t.z,e),d.setXYZW(h,o.x,o.y,o.z,a),c.setXYZW(h,i,n,s,l)}blast(t,e=1,i=!1){this.onBlast?.(t,e);let n=a=>(Math.random()-.5)*2*a,s=Wi();this.puff(t,s,.22,[1.6,1.3,.9],1,14*e,30*e,2.4,0);for(let a=0;a<12;a++)this.puff(t,s.set(n(60),n(60)+(i?40:0),n(60)).multiplyScalar(e),.9+Math.random()*.9,[1.4,.38,.06],.95,5*e,20*e,1.1,2.2);for(let a=0;a<9;a++)this.puff(t,s.set(n(40),n(30)+(i?45:12),n(40)).multiplyScalar(e),3+Math.random()*2.5,[.12,.115,.11],.7,9*e,34*e,0,1.4);for(let a=0;a<8;a++)this.puff(t,s.set(n(150),n(120)+30,n(150)).multiplyScalar(e),.8+Math.random(),[1.5,.8,.3],1,1.2*e,.4,2,.6)}async parked(t){let e=t.filter(o=>o[0]!=="P:TUG"),i=Wi();for(let o of e)i.add(yh.set(o[1],o[2],o[3]));i.divideScalar(e.length);let n=new ca,s=new ee,a=new ee;n.position.copy(i);for(let o of new Set(e.map(l=>l[0]))){let l=e.filter(c=>c[0]===o).map(c=>new ne().makeRotationY(-c[4]).setPosition(c[1]-i.x,c[2]-i.y,c[3]-i.z)),h=await this.aircraft(o,!0,!1),u=(c,f,p)=>{let y=new ua(c.geometry,c.material,l.length);l.forEach((m,g)=>y.setMatrixAt(g,f?m.clone().multiply(f):m)),y.castShadow=c.castShadow,y.receiveShadow=c.receiveShadow,y.renderOrder=c.renderOrder,p.add(y)},d=c=>{for(;c&&c!==h.near;c=c.parent)if(!c.visible)return!1;return!0};h.setGear(1),h.g.updateMatrixWorld(!0),h.near.traverse(c=>{c.isMesh&&d(c)&&u(c,c.matrixWorld,s)}),u(h.far,null,a),h.dispose()}for(let o of t)if(o[0]==="P:TUG"){let l=Je("TUG");l.position.set(o[1]-i.x,o[2]-i.y,o[3]-i.z),l.rotation.y=-o[4],s.add(l)}return n.addLevel(s,0),n.addLevel(a,450),n}async aircraft(t,e=!0,i=!1,n="AIR"){await Dr();let[s,a]=await Promise.all([Us(t),e&&ae.models[kn(t)].parts?.length?xi(t):null]);return new Lu(this,t,s,a,i,n)}async ship(t){await Dr();let e=new ee,i={DESTROYER:155,FRIGATE:134,SHANDONG:305,SHIP901:241,DDG51:153.8,CG47:172.8,LHA6:257}[t.key],n=async h=>{for(let u of await xi(t.key))h.add(new Bt(u.geo,u.mat))},s=null,a=null;if(t.key==="SHANDONG"||t.key==="FRIGATE")await n(e);else if(t.key==="SHIP901"){let h=Je(t.key);h.castShadow=!1,e.add(h)}else{let h=await Us(t.key);e.add(s=new Bt(h.geo,h.mat))}let o=[];if(za[t.key])for(let[h,u,d,c,f]of za[t.key].at){let p=za[t.key].gun,y=Je(p),m=Je(p+"GUN");y.position.set(h,u,-d),y.rotation.y=Math.atan2(-c,f),m.position.y=uh[p][0],y.add(m),e.add(y),o.push({turn:y,gun:m})}e.scale.setScalar(t.len/i),this.scene.add(e);let l=s&&ae.models[t.key].parts?.length;return{g:e,guns:o,update:(h,u)=>{e.position.copy(h),e.quaternion.copy(u);for(let c of o)c.turn.visible=h.distanceTo(this.cam.position)<5e3;if(!l)return;let d=h.distanceTo(this.cam.position)<800;if(d&&!a){a=new ee;let c=a;n(c).then(()=>e.add(c)).catch(()=>{a=null})}a&&(a.visible=d,s.visible=!d||!a.children.length||!a.parent)},dispose:()=>this.scene.remove(e)}}render(t){let e=this.uni;if(e.uTime.value+=t,this.dome.position.copy(this.cam.position),this.cam.updateMatrixWorld(),this.rings&&this._moveGround(),this.cl&&this._clouds(t),this.pNew){for(let i of this.pa)i.needsUpdate=!0;this.pNew=!1}if(this.sp){this.sp.geometry.instanceCount=this.sk;for(let i of this.sa)i.clearUpdateRanges(),i.addUpdateRange(0,this.sk*4),i.needsUpdate=!0;this.sp.material.uniforms.uH.value=this.h/(2*Math.tan(this.cam.fov*Math.PI/360)),this.sk=0}this.r.render(this.scene,this.cam)}shadowAt(t,e){this.q.shadow&&(this.sun.castShadow=e,this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(Pu,130))}},U1={F22:[[[0,-1.15,4],[1,0,0],-92,0,[0,.05,-1.05],.2],[[1.2,-1.6,-2.3],[0,0,1],75,0,[-1,.35,0],.4]],F16:[[[0,-1.75,2.1],[1,0,0],95,90,[0,.25,0]],[[.75,-1.45,-.9],[1,0,0],-127,0,[-.65,.2,-1.5]]],F15:[[[0,-.75,3.3],[1,0,0],-95,0,[0,0,0]],[[1.25,-1.15,-1.7],[1,0,0],-92,90,[-.35,.15,-.6]]],F35:[[[0,-.95,3.8],[1,0,0],-95,0,[0,.1,0]],[[1.95,-.75,-1.6],[1,0,0],-88,0,[-.18,.72,-.6]]],F18:[[[0,-1.05,4.75],[1,0,0],-92,0,[0,.05,-.8],.2],[[.9,-1.15,-1.85],[1,0,0],90,90,[.04,-.5,0],0,6]]},O1={F22:[-.8,-.55,9],F16:[-1.45,-.8,.75],F15:[-.45,-.8,1.6],F35:[-.62,-.5,2.2],F18:[-1.02,-.9,1.2]},k1={F35:[0,-1.05,-4.6],F18:[0,-1.7,-5.45]},B1={F22:[[-.8,-1.02,-7.05,.5,.3],[.8,-1.02,-7.05,.5,.3]],F16:[[0,-1.1,-7.05,.46,.46]],F15:[[-.84,-.59,-8.15,.42,.42],[.84,-.59,-8.15,.42,.42]],F35:[[0,-.52,-6.15,.5,.5]],J15:[[-1.3,-.88,-9.1,.46,.46],[1.3,-.88,-9.1,.46,.46]],J31:[[-.68,-.16,-7.35,.42,.42],[.68,-.16,-7.35,.42,.42]],F18:[[-.45,-1.06,-7.95,.34,.34],[.45,-1.06,-7.95,.34,.34]],B1:[-4.4,-3.05,3.05,4.4].map(r=>[r,-3.36,-11.7,.56,.56])},$t=(r,t,e,i=0)=>[[r,t,e,i],[-r,t,e,-i]],Du=$t(1.31,-2.04,-2.3,Math.PI/4),nn={F22:{inside:!0,SRM:$t(1.47,-1.5,.2),LRM:[...$t(.22,-1.9,.12),...$t(.8,-1.9,.12),...$t(.51,-1.9,.02)],gun:[1.56,-.4,2.35]},F35:{inside:!0,SRM:$t(4.35,-.9,-1.9),LRM:[...$t(.62,-1.5,-.15),...$t(1.04,-1.5,-.15)],gun:[0,-1.8,2.05]},F16:{SRM:$t(3.03,-1.6,-1.35),LRM:[...$t(4.8,-1.06,-2.35),...$t(3.97,-1.62,-2.1)],gun:[-.78,-.3,2.6]},F15:{SRM:[...$t(2.46,-.69,-.85),...$t(3.39,-.69,-.85)],LRM:[...$t(2.03,-1.5,.1),...$t(2.03,-1.46,-3.9),...$t(.98,-1.58,-1.85),...$t(.98,-1.5,-5.6)],gun:[1.55,.05,2.9]},F18:{SRM:$t(6.62,-.91,-2.1),LRM:[...Du,...$t(2,-1.76,-.7),...$t(2.48,-1.76,-.7),...$t(3.18,-1.76,-1.1),...$t(3.66,-1.76,-1.1)],rack:[...$t(2.24,-1.6,-.7),...$t(3.42,-1.6,-1.1)],pad:$t(1.247,-1.977,-2.4,Math.PI/4),gun:[0,-.45,8]}},Op={F35:{LRM:$t(.58,-1.22,-.15),ASM:$t(.98,-1.13,-.17)},F18:{LRM:Du,rack:null,ASM:[...$t(2.24,-1.73,-.75),...$t(3.42,-1.73,-1.05)]}};nn.EA18G={LRM:Du,pad:nn.F18.pad,ASM:$t(4.62,-1.62,-1.55),gun:nn.F18.gun,fixed:[["ALQ218",$t(6.62,-.8,-2.35)],["ALQ99",[...$t(3.42,-1.92,-1),[0,-2.42,-.6,0]]],["TANK480",$t(2.24,-1.98,-.7)]]};nn.J15={gun:[1.2,.1,5],fixed:[["PL15",[[0,-.78,.6,0],[0,-.78,-3.7,0],...$t(1.56,-1.86,-3.2),...$t(3.36,-1.16,-2.3),...$t(4.65,-1.16,-3.4)]],["PL10",[...$t(7.42,-.62,-4.5),...$t(5.95,-.86,-4)]]]};nn.J31={inside:!0,gun:[.9,.3,4.5]};var Sh=(r,t)=>(t==="SEA"||t==="SEAD")&&Op[r]?{...nn[r],...Op[r]}:nn[r],Bs=(r,t)=>({...Sh(r,t),...ae.racks[ae.racks[r+t]?r+t:r]}),z1=new Ve({color:2896932,roughness:.6}),H1=new vr(.24,2.4,4,10).rotateX(Math.PI/2),G1=new vr(.28,4.8,4,10).rotateX(Math.PI/2),V1=new Ve({color:10132632,roughness:.5}),vh={SRM:"AIM9",LRM:"AIM120",ASM:"AGM84",JSOW:"AGM154",HARM:"AGM88",SHIPSAM:"SHIPSAM",PL15:"PL15",PL10:"PL10"},W1=new Ve({color:9410200,roughness:.7}),q1=new tn(.56,.1,2.3),X1=new tn(.1,.3,2.6),Y1=new tn(.1,.13,1.3);function Mh(r,t){if(r==="JSOW"&&t){let e=new ee,i=Je("GLIDEWING");return e.add(Je("AGM154"),i),e.userData.wing=i,e}return vh[r]?Je(vh[r]):r==="SSM"?new Bt(G1,V1):new Bt(H1,z1)}var $1=new tn(4.4,4.4,1).translate(0,0,.5),J1=r=>new Ge({uniforms:{burn:{value:0},mil:{value:0},t:{value:0},flat_:{value:0},thin:{value:0}},transparent:!0,depthWrite:!1,side:$e,blending:Er,blendSrc:Tr,blendDst:Ls,vertexShader:"varying vec3 q; varying vec3 e; void main(){ q = position; e = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; uniform float burn, mil, t, flat_, thin; varying vec3 q, e;
    float h(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){
      vec3 d = q - e, a = (vec3(-2.2, -2.2, 0.) - e) / d, b = (vec3(2.2, 2.2, 1.) - e) / d, lo = min(a, b), hi = max(a, b); float t0 = max(max(max(lo.x, lo.y), lo.z), 0.), t1 = min(min(hi.x, hi.y), hi.z); if (t1 <= t0) discard;
      float ds = (t1 - t0) / float(${r}), j = fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5), cells = 5. + 4. * burn, core = 0., outer = 0., hot = 0.;
      for (int i = 0; i < ${r}; i++) { vec3 p = e + d * (t0 + (float(i) + j) * ds); float z = p.z;
        float r = mix(length(p.xy), pow(pow(abs(p.x), 6.) + pow(abs(p.y), 6.), 1. / 6.), flat_ * exp(-z * 5.)), u = n(vec3(p.xy * 2.4, z * 16. - t * 34.)), w = 1. + (.3 + thin * .9) * z + (u - .5) * .5 * z;
        outer += exp(-r * r / (w * w) * 2.4) * pow(1. - z, 1.4) * (.65 + .5 * u); core += exp(-r * r / (w * w) * 6.8) * pow(1. - z, 2.2);
        float c = pow(z, .88) * cells, f = abs(fract(c) - .5) * 2., g = (1. - f) * .72; hot += (1. - smoothstep(g - .1, g + .16, r)) * (1. - smoothstep(.15, .95, f)) * exp(-c * .42) * step(.18, c) * (1. - z); }
      float len = min(length(d * vec3(1., 1., cells * 1.3)) * ds, .35);
      vec3 col = mix(vec3(.10, .12, .20) * .5, vec3(1., .25, .05) * 1.6, burn) * outer + mix(vec3(.30, .38, .62) * .5, vec3(1., .5, .19) * 1.75, burn) * core + vec3(1., .74, .46) * 1.9 * burn * hot; col *= len * mil * (.95 + .05 * sin(t * 71.));
      float o = 1. - exp(-(outer * .55 + core + hot) * len * mil * mix(.12, 1.15, burn)); col = 1. - exp(-col * 1.15); gl_FragColor = vec4(pow(col, vec3(.80)), o * .82); }`}),K1=`varying vec3 vO; uniform float uTol; bool inBox(vec4 a, vec4 b) { vec2 q = vO.xy - a.xy; float s = dot(q, a.zw), d = dot(q, vec2(a.w, -a.z)), k = abs(fract((abs(vO.x) + vO.y) / .31) - .5) * .2; return s > 0. && s < abs(b.x) && abs(d) < uTol && vO.z > b.y + k && vO.z < b.z - k; }
`;function kp(r,t,e,i,n){return r.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=`varying vec3 vO;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO = vec3(position.xy, -position.z);`),s.fragmentShader=K1+e+s.fragmentShader.replace("#include <clipping_planes_fragment>",i+`
#include <clipping_planes_fragment>`)},r.customProgramCacheKey=()=>t,r}var Lu=class{constructor(t,e,i,n,s=!1,a="AIR"){this.st=Sh(e,a),this.role=a,this.arm=os[e]?.[a]?.arm||"ASM",this.world=t,this.kind=e,this.key=e=kn(e),this.g=new ee,this.gear=0,this.nearD=500,this.far=new Bt(i.geo,i.mat),this.g.add(this.far),this.own=s,this.mats=[],this.near=new ee,this.g.add(this.near),this.legs=[],this.doors=[],this.shut=[],this.pit=[],this.skin=[],this.stores={},this.flaps=[],t.scene.add(this.g),this.bays=s&&ae.bays[e]||[],this.bay=0,this.cut={uHole:{value:new se},uA:{value:[0,1,2,3].map(()=>new se)},uB:{value:[0,1,2,3].map(()=>new se)},uN:{value:0},uTol:{value:.3}},n&&this._near(n),this.has=!!n,this.near.visible=!1,this.bays.length&&this._bays();let o=n&&s&&ae.wells[e];if(o&&(this.cut.uTol.value=.13,this.wellN=o.length,this.wellDoors=this._hang(o)),n)for(let[l,h,u]of[[this.st?.rack,q1,0],[e==="F35"&&this.st.SRM,X1,.11],[this.st?.pad,Y1,0]])for(let d of l||[]){let c=new Bt(h,W1);c.position.set(d[0],d[1]+u,-d[2]),c.rotation.z=d[3]||0,c.castShadow=!0,this.near.add(c)}if(n&&e==="F18"&&this.setHook(0),this.st?.fixed){this.pods=new ee;for(let[l,h]of this.st.fixed)for(let u of h){let d=Je(l);d.position.set(u[0],u[1],-u[2]),this.pods.add(d)}this.g.add(this.pods)}Ba[e+"GEAR"]&&(this.wheels=Je(e+"GEAR"),this.g.add(this.wheels)),this.plumes=(B1[e]||[]).map(l=>{let h=new Bt($1,J1(t.q.plume));return h.position.set(l[0],l[1],-l[2]),h.userData.r=l,h.visible=!1,h.renderOrder=42,h.frustumCulled=!1,h.material.uniforms.flat_.value=e==="F22"?1:0,this.g.add(h),h})}_near(t){let e=U1[this.key],i={},n=ae.models[this.key].doors||[],s={},a={};for(let o of t){let l=o.mat;this.own&&o.kind!==2&&(l=o.mat.clone(),this.mats.push(l),kp(l,"skin",`uniform vec4 uHole, uA[4], uB[4]; uniform int uN;
`,`for (int i = 0; i < 4; i++) if (i < uN && inBox(uA[i], uB[i])) discard;
if (uHole.w > .5 && length((vO - uHole.xyz) * vec3(1.45, vO.y < uHole.y ? .8 : 1.6, vO.z < uHole.z ? .62 : .60)) < 1.) discard;`,this.cut));let h=new Bt(o.geo,l);h.castShadow=o.kind<2||o.kind===4,h.receiveShadow=o.kind<2;let u=o.leg||"",d=+u.slice(1);if(o.kind===1&&e&&u[0]==="l"){if(!i[d]){let f=e[d?1:0],p=d===2?-1:1,y=new ee,m=Wi(f[0][0]*p,f[0][1],-f[0][2]);y.position.copy(m);let g=Wi(f[1][0],f[1][1]*p,-f[1][2]*p);i[d]={o:y,at:m,ax:g,w:-f[2]*Math.PI/180,turn:f[3]*p*Math.PI/180,off:Wi(f[4][0]*p,f[4][1],-f[4][2]),late:f[5]||0,quick:f[6]||1.3,n:d,clip:this.own?[new _i,new _i]:null},this.near.add(y),this.legs.push(i[d])}let c=i[d];c.clip&&(h.material=o.mat.clone(),h.material.clippingPlanes=c.clip,this.mats.push(h.material)),h.position.copy(c.at).negate(),c.o.add(h)}else if(o.kind===1&&u[0]==="d"){if(!s[d]){let c=n[d],f=new ee;c.axis===2?f.position.set(c.p[0],c.p[1],0):f.position.set(0,c.p[0],-c.p[1]),s[d]={o:f,axis:c.axis,a:c.a*Math.PI/180,ajar:c.ajar,leg:c.leg,at:f.position.clone(),slide:c.slide},this.near.add(f),this.doors.push(s[d])}h.position.copy(s[d].o.position).negate(),s[d].o.add(h)}else if(u[0]==="s"){if(!a[d]){let c=ae.models[this.key].surf[d],f=new ee;f.position.set(c.p[0],c.p[1],-c.p[2]),a[d]={o:f,i:d,ax:Wi(c.a[0],c.a[1],-c.a[2])},this.near.add(f),this.flaps.push(a[d])}h.position.copy(a[d].o.position).negate(),a[d].o.add(h)}else this.near.add(h),o.kind===1&&(h.userData.gear=u==="t"?2:1,this.shut.push(h)),o.kind===4&&(h.userData.gear=0,this.shut.push(h)),o.kind===5?this.pit.push(h):o.kind!==2?this.skin.push(h):this.glass=h}}_bays(){this.boxes=new ee,this.near.add(this.boxes);for(let e of this.bays)this.boxes.add(Je(`BAY:${this.key}:${e.name}`));this.bayDoors=this._hang(this.bays);let t=Bs(this.key,this.role);this.rack={};for(let e of["SRM","LRM","ASM"])t[e]&&!(this.key==="F35"&&e==="SRM")&&(this.rack[e]=t[e].map(i=>{let n=Mh(e==="ASM"?this.arm:e);return n.position.set(i[0],i[1],-i[2]),this.near.add(n),n}))}_hang(t){let e=[],i=this.skin.filter(s=>s.userData.gear===void 0||s.userData.gear===0),n=Wi();return t.forEach((s,a)=>{this.cut.uA.value[a].fromArray(s.cut,0),this.cut.uB.value[a].fromArray(s.cut,4);for(let o of s.doors){let l=new ee;l.position.set(o[0],o[1],0);let h={uDA:{value:new se(...o.slice(0,4))},uDB:{value:new se(...o.slice(4))},uTol:this.cut.uTol};for(let d of i){let c=d.geometry.attributes.position,f=d.geometry.index.array,p=[],y=E=>(n.fromBufferAttribute(c,E),n);for(let E=0;E<f.length;E+=3){let b=9,T=-9,M=9,x=-9,w=99,C=-99;for(let U=0;U<3;U++)y(f[E+U]),b=Math.min(b,n.x),T=Math.max(T,n.x),M=Math.min(M,n.y),x=Math.max(x,n.y),w=Math.min(w,-n.z),C=Math.max(C,-n.z);let R=o[0]+o[2]*o[4],N=o[1]+o[3]*o[4];T>Math.min(o[0],R)-.1&&b<Math.max(o[0],R)+.1&&x>Math.min(o[1],N)-.3&&M<Math.max(o[1],N)+.3&&C>o[5]&&w<o[6]&&p.push(f[E],f[E+1],f[E+2])}if(!p.length)continue;let m=new Fe;for(let E in d.geometry.attributes)m.setAttribute(E,d.geometry.attributes[E]);m.setIndex(p);let g=d.material.clone();g.side=Ae,this.mats.push(g),kp(g,"door",`uniform vec4 uDA, uDB;
`,"if (!inBox(uDA, uDB)) discard;",h);let _=new Bt(m,g);_.position.copy(l.position).negate(),l.add(_)}let u=Wi(o[3],-o[2],0).multiplyScalar(Math.sign(o[2]));e.push({o:l,w:o[7]*Math.sign(o[2]*u.y-o[3]*u.x)}),this.near.add(l)}}),e}setBay(t,e,i){if(!this.bayDoors)return;this.bay=t;let n=t*t*(3-2*t),s=t>.002;this.cut.uN.value=s?this.bays.length:0,this.boxes.visible=s;for(let a of this.bayDoors)a.o.visible=s,a.o.rotation.z=a.w*n;for(let a in this.rack)this.rack[a].forEach((o,l)=>o.visible=s&&(l<e[a]||!!i?.has(a+l)))}setHook(t,e=9){let i=k1[this.key];if(!i)return null;this.hook||(this.hook=Je("HOOK"),this.hook.position.set(i[0],i[1],-i[2]),this.g.add(this.hook));let n=this.key==="F18";this.hook.visible=n||t>.01;let s=Math.min(e,((n?-7:4)+(n?55:44)*t*t*(3-2*t))/57.3);return this.hook.rotation.x=s,Wi(i[0],i[1]-Math.sin(s)*2.6,-i[2]+Math.cos(s)*2.6)}setGear(t){let e=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),i=e((.86-t)/.54),n=e((.32-t)/.3),s=e((1-t)/.12),a=t<.003;for(let o of this.legs)if(o.o.quaternion.setFromAxisAngle(o.ax,o.w*i),o.turn&&o.o.quaternion.multiply(Z1.setFromAxisAngle(j1,-o.turn*Math.min(1,i*o.quick))),o.o.position.copy(o.at).addScaledVector(o.off,o.late?e((i-o.late)/(1-o.late)):i),o.o.visible=t>.14,o.clip){let l=O1[this.key],h=Math.sign(o.at.x);o.clip[0].set(Q1,l[o.n?1:0]).applyMatrix4(this.g.matrixWorld),o.clip[1].set(yh.set(-(h||1),0,0),(o.n?l[2]:9)+(1-i)*4).applyMatrix4(this.g.matrixWorld)}for(let o of this.doors){let l=o.leg?i:o.ajar?s*(1-n):n;o.axis===2?o.o.rotation.z=o.a*l:o.o.rotation.x=-o.a*l,o.slide&&o.o.position.set(o.at.x+o.slide[0]*n,o.at.y+o.slide[1]*n,o.at.z-o.slide[2]*n),o.o.visible=!a&&!(o.leg&&t<.14)}if(this.wellDoors){let o=e((t-.02)/.3),l=o>.001;this.cut.uN.value=l?this.wellN:0;for(let h of this.wellDoors)h.o.visible=l,h.o.rotation.z=h.w*o}for(let o of this.shut)o.visible=o.userData.gear===2?t>=.3:o.userData.gear?!a:a}setStores(t,e){let i=this.st;if(i)for(let n of["SRM","LRM","ASM"]){if(!i[n]||i.inside&&!(this.key==="F35"&&n==="SRM"))continue;(this.stores[n]??=i[n].map(a=>{let o=Mh(n==="ASM"?this.arm:n);return o.position.set(a[0],a[1],-a[2]),o.rotation.z=a[3]||0,this.near.add(o),o})).forEach((a,o)=>a.visible=o<t[n]||!!e?.has(n+o))}}update(t,e,{gear:i=0,burn:n=0,thr:s=0,inside:a=!1,eye:o=null,surf:l=null}={}){this.g.position.copy(t),this.g.quaternion.copy(e);let h=t.distanceTo(this.world.cam.position),u=this.has&&(h<this.nearD||a);if(this.pods&&(this.pods.visible=h<1600),this.wheels&&(this.wheels.visible=i>.5),this.near.visible=u,this.far.visible=!u,u){this.g.updateMatrixWorld(),this.setGear(i);for(let y of this.pit)y.visible=!a&&h<60;if(this.glass&&(this.glass.visible=!a),this.own){let y=this.cut.uHole.value;a&&o?y.set(o[0],o[1],o[2],1):y.w=0}}if(l&&u)for(let y of this.flaps)y.o.quaternion.setFromAxisAngle(y.ax,-l[y.i]/57.3);let d=Math.max(n,s),c=d>.05&&h<(n>.03?5e3:300)&&!a,f=this.world,p=1-Math.exp(-Math.max(0,t.y)/9e3);for(let y of this.plumes){if(y.visible=c,!c)continue;let m=y.userData.r,g=y.material.uniforms,_=Math.sqrt(m[3]*m[4]),E=l&&this.key==="F22"?-(m[0]>0?l[10]+l[12]:l[11]+l[13])/114.6:0;if(y.rotation.x=-E,y.position.set(m[0],m[1]+Math.sin(E)*.9,-m[2]),y.scale.set(m[3],m[4],(5+10*n)*_*1.8*(.45+.55*d)*(1+.5*p)),g.burn.value=n,g.mil.value=d,g.thin.value=p,g.t.value=f.uni.uTime.value,n>.03){yh.set(m[0],m[1],-m[2]+.1).applyQuaternion(e).add(t);let b=n*(.9+.1*Math.sin(g.t.value*71));f.glow(yh,_*2.3,1.1*b,.55*b,.2*b,1.4)}}}dispose(){this.world.scene.remove(this.g);for(let t of this.plumes)t.material.dispose();for(let t of this.mats)t.dispose()}},Z1=new re,yh=Wi(),j1=Wi(0,1,0),Q1=Wi(0,-1,0);var tv={DESTROYER:34e3,FRIGATE:27e3},ev=28,Nu=.35,iv=9,Bp=5,Fu=80,Uu=(r,t)=>r<Fu&&t>3200,nv=(r,t,e)=>{if(r<=t[0])return e[0];for(let i=1;i<t.length;i++)if(r<t[i])return e[i-1]+(e[i]-e[i-1])*(r-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},bh=(r,t=0)=>(r.key==="F35"?.42*mh(r)+(r.n.srm>0?.03:0)+.3*t:.86+.014*Math.min(10,r.n.lrm+2*r.n.asm))*(r.ab?1.06:1);function sv(r,t,e){let i=Math.max(1,t.pos.y),n=(tv[r.key]||3e4)*bh(t,e)*nv(i,[25,60,150,450],[.22,.34,.62,1]);return Math.min(n,4120*(Math.sqrt(ev)+Math.sqrt(i)))}var zs=class{constructor(){this.reset()}reset(){this.k=this.held=this.jam=0}get state(){return this.k>=1?"LOCK":this.k>=Nu?"TRACK":"SEARCH"}get ready(){return this.held>=1.6}update(t,e,i,n,s,a,o){if(this.jam=Math.max(0,this.jam-t),!n)return this.reset(),this.state;let l=i.pos.distanceTo(e.pos),h=sv(e,i,o),u=i.speed>120&&Math.abs((i.pos.x-e.pos.x)*i.vd.x+(i.pos.y-e.pos.y)*i.vd.y+(i.pos.z-e.pos.z)*i.vd.z)/(l||1)<.3;if(u&&this.k>=Nu&&!this.jam&&s.some(d=>d.chaff&&d.life>0&&d.pos.distanceTo(i.pos)<420)&&(this.jam=5,this.k=Math.min(this.k,Nu/2)),Uu(i.pos.y,l))this.k=Math.max(0,this.k-t/1.6);else if(l<h&&!this.jam){let d=(.45+1.1*(1-l/h))/iv*(u?.45:1),c=l<a*1.12?1:.92;this.k=this.k<=c?Math.min(c,this.k+d*t):Math.max(c,this.k-t/Bp)}else this.k=J(this.k-t/Bp,0,1);return this.held=this.k>=1?this.held+t:0,this.state}};var Ue=r=>(r=J(r,0,1),r*r*(3-2*r)),Gn=.5144,rv=r=>Math.atan2(Math.sin(r),Math.cos(r)),cs=r=>[Math.sin(r),Math.cos(r)];function Ou(r,t,e,i,n,s){let a=null,o=(E,b,T)=>[E[0]+T*n*Math.cos(b),E[1]-T*n*Math.sin(b)];for(let E of[1,-1])for(let b of[1,-1]){let T=o(r,t,E),M=o(e,i,b),x=M[0]-T[0],w=M[1]-T[1],C=Math.hypot(x,w),R=Math.atan2(x,w),N;if(E===b){if(C<1e-6)continue;N=R}else{if(C<2*n)continue;N=R+E*Math.asin(2*n/C)}let U=V=>(V%6.283185307+6.283185307)%6.283185307,D=U(E*(N-t)),k=U(b*(i-N)),q=E===b?C:Math.sqrt(C*C-4*n*n),j=n*(D+k)+q;(!a||j<a.T)&&(a={T:j,s1:E,s2:b,d1:D,d2:k,L:q,h:N})}let{s1:l,s2:h,d1:u,d2:d,L:c,h:f}=a,p=[],y=(E,b,T,M)=>{let x=o(E,b,T),w=Math.max(1,Math.ceil(M*n/s));for(let C=0;C<=w;C++){let R=b+T*M*C/w;p.push([x[0]-T*n*Math.cos(R),x[1]+T*n*Math.sin(R)])}return p[p.length-1]},m=y(r,t,l,u),g=cs(f),_=Math.max(1,Math.ceil(c/s));for(let E=1;E<=_;E++)p.push([m[0]+g[0]*c*E/_,m[1]+g[1]*c*E/_]);return y(p[p.length-1],f,h,d),p}function zp(r,t){let e=[r[0]];for(let i=1;i<r.length-1;i++){let n=r[i],s=[r[i-1][0]-n[0],r[i-1][1]-n[1]],a=[r[i+1][0]-n[0],r[i+1][1]-n[1]],o=Math.hypot(...s),l=Math.hypot(...a),h=Math.min(t,o*.5,l*.5),u=[n[0]+s[0]/o*h,n[1]+s[1]/o*h],d=[n[0]+a[0]/l*h,n[1]+a[1]/l*h];for(let c=0;c<=12;c++){let f=c/12;e.push([0,1].map(p=>(1-f)**2*u[p]+2*f*(1-f)*n[p]+f*f*d[p]))}}return e.push(r[r.length-1]),e}var qa=class{constructor(t){this.P=t.filter((i,n)=>!n||Math.hypot(i[0]-t[n-1][0],i[1]-t[n-1][1])>.001),this.s=[0];let e=[];for(let i=1;i<this.P.length;i++){let n=this.P[i-1],s=this.P[i];this.s.push(this.s[i-1]+Math.hypot(s[0]-n[0],s[1]-n[1]));let a=Math.atan2(s[0]-n[0],s[1]-n[1]);e.length&&(a=e[e.length-1]+rv(a-e[e.length-1])),e.push(a)}this.len=this.s[this.s.length-1],this.h=this.P.map((i,n)=>n===0?e[0]:n===e.length?e[n-1]:(e[n-1]+e[n])/2)}_at(t){t=J(t,0,this.len);let e=0,i=this.s.length-1;for(;i-e>1;){let n=e+i>>1;this.s[n]<=t?e=n:i=n}return[e,(t-this.s[e])/Math.max(1e-6,this.s[i]-this.s[e])]}pos(t){let[e,i]=this._at(t),n=this.P[e],s=this.P[e+1];return[n[0]+(s[0]-n[0])*i,n[1]+(s[1]-n[1])*i]}chi(t){let[e,i]=this._at(t);return this.h[e]+(this.h[e+1]-this.h[e])*i}bend(t,e){let i=Math.max(0,t-e),n=Math.min(this.len,t+e);return(this.chi(n)-this.chi(i))/Math.max(1,n-i)}},ku={base(r){return{name:"\u57FA\u5730",ship:!1,y:r+.42,chi:0,glide:3/57.3,final:3400,touch:[0,-800],spot:[-292,-100],spotChi:-Math.PI/2,launch:[0,205],launchChi:0}},ship(){let r=ae.lane,t=r.angle,e=(s,a)=>[s*Math.cos(t)+a*Math.sin(t)+r.origin[0],-s*Math.sin(t)+a*Math.cos(t)+r.origin[1]],[i,n]=r.cat;return{name:"\u822A\u6BCD",ship:!0,y:r.deck+.05,chi:t,glide:3.5/57.3,final:3300,touch:e(0,-44),wire:-38,at:e,spot:[-6,66],spotChi:0,launch:i,launchChi:Math.atan2(n[0]-i[0],n[1]-i[1]),run:Math.hypot(n[0]-i[0],n[1]-i[1]),lane:s=>{let a=s.x-r.origin[0],o=-s.z-r.origin[1];return[a*Math.cos(t)-o*Math.sin(t),a*Math.sin(t)+o*Math.cos(t)]}}}},av={TRANSIT:"\u8FD4\u822A",FINAL:"\u9032\u5834",ROLL:"\u8457\u9678",IN:"\u6ED1\u884C",REARM:"\u639B\u5F48",OUT:"\u6ED1\u884C",LINE:"\u5C31\u4F4D",TAKEOFF:"\u8D77\u98DB",GUIDE:"\u624B\u52D5\u9032\u5834",READY:"\u7B49\u5F85\u8D77\u98DB"},Xa=class{constructor(t){this.G=t,this.phase=null,this.auto=!0,this.hook=0,this.fresh=null}get site(){return this.G.site}get label(){return av[this.phase]||""}get flying(){return this.phase==="TRANSIT"||this.phase==="FINAL"||this.phase==="TAKEOFF"}get ground(){return["ROLL","IN","REARM","OUT","LINE","READY"].includes(this.phase)}get computer(){return this.phase&&this.phase!=="GUIDE"&&this.phase!=="READY"}get safe(){return this.ground||this.phase==="TRANSIT"||this.phase==="TAKEOFF"||this.phase==="FINAL"&&this.left<3e3||this.phase==="GUIDE"&&this.g&&this.g.along<3500&&Math.abs(this.g.side)<300&&this.G.player.speed<260}set(t){this.phase=t,this.t=0,this.G.onPhase?.(t)}gear(){let t=this.G.player;return this.ground?1:this.phase==="FINAL"?this.left<this.site.final-500?1:0:this.phase==="TAKEOFF"?t.pos.y-3-this.site.y<8?1:0:this.phase==="GUIDE"&&this.g&&this.g.along<5200&&(this.g.along>-400||!this.site.ship&&this.g.along>-1800&&t.pos.y-this.site.y<60)?1:0}start(t){let e=this.G,i=e.player,n=this.site;if(this.auto=t,i.abCmd=!1,!t){this.set("GUIDE"),e.say("\u8DDF\u8457\u7DA0\u8272\u65B9\u6846\u9032\u5834\uFF0C\u6CB9\u9580\u6536\u5230 150 \u7BC0\u9644\u8FD1");return}let s=Math.atan2(i.vd.x,-i.vd.z),a=cs(n.chi),o=[n.touch[0]-a[0]*n.final,n.touch[1]-a[1]*n.final],l=this.track=new qa(Ou([i.pos.x,-i.pos.z],s,o,n.chi,2300,25)),h=this.hn=Math.ceil(l.len/100)+1,u=[],d=n.y+3+(n.final-(n.ship?0:130))*Math.tan(n.glide);for(let p=0;p<h;p++){let y=p*l.len/(h-1),m=l.pos(y),g=Ue(y/l.len),_=i.pos.y*(1-g)+d*g,E=Ue((l.len-y)/3500);u.push(Math.max(_,(e.world.height(m[0],-m[1])+320)*E+d*(1-E)*(E<1?1:0)))}u[h-1]=d;let c=l.len/(h-1),f=.28*c;for(let p=h-2;p>=0;p--)u[p]=Math.max(u[p],u[p+1]-f*2);for(let p=0;p<6;p++)for(let y=1;y<h-1;y++)u[y]=Math.max(u[y],(u[y-1]+u[y+1])/2*.5+u[y]*.5);u[0]=i.pos.y,this.H=u,this.s=0,this.v=i.speed*i.scale,this.bank=0,this.y0=i.pos.y,this.gam=i.vd.y,this.set("TRANSIT"),e.say(`\u96FB\u8166\u64CD\u63A7\uFF0C\u8FD4\u56DE${n.name}`)}height(t){let e=J(t/this.track.len,0,1)*(this.hn-1),i=Math.min(this.hn-2,e|0);return this.H[i]+(this.H[i+1]-this.H[i])*(e-i)}cancel(){if(this.phase==="GUIDE"){this.set(null);return}return this.phase!=="TRANSIT"&&this.phase!=="FINAL"?!1:(this.release("\u8FD4\u822A\u53D6\u6D88\uFF0C\u7531\u4F60\u64CD\u63A7"),!0)}release(t){let e=this.G.player;e.speed=Math.max(this.phase==="FINAL"?170:240,e.speed),e.scale=this.v/e.speed>.8?1:J(this.v/e.speed,Gn,1),e.thr=.8,this.G.setThrottle(.8),this.set(null),this.G.say(t)}skip(){if(this.phase==="TRANSIT")this.s=Math.max(this.s,this.track.len-900),this.v=130;else if(this.phase==="IN"||this.phase==="OUT")this.s=Math.max(this.s,this.track.len-12);else if(this.phase==="REARM")this.t=Math.max(this.t,this.total-.8);else return;this.G.cut=.35}pose(t,e,i,n,s,a,o){let l=this.G.player,h=this.phase==="LINE"?Ue(2-this.t):0;o>0&&(l.stick=h?[Math.sin(this.t*4)*h,Math.sin(this.t*5.3)*h,Math.sin(this.t*3.1)*h]:this.ground?[this.nose>.01&&this.phase==="READY"?.5:0,0,0]:[J((s-(this.p1??s))/o*6,-1,1),J((a-(this.b1??a))/o*1.4,-1,1),0]),this.p1=s,this.b1=a,l.pos.set(t,i,-e);let u=new Qe(s,-n,-a,"YXZ");l.q.setFromEuler(u),l.axes();let d=cs(n);l.vd.set(d[0]*Math.cos(this.gam||0),Math.sin(this.gam||0),-d[1]*Math.cos(this.gam||0)),l.speed=Math.max(0,this.v/Gn),l.scale=Gn,l.gf=1,l.aoa=0,l.black=0,l.pr=l.rr=l.yr=l.path=0,l.lim="",l.stalled=!1,l.tr=0,l.tv=this.phase==="LINE"?Math.sin(this.t*4)*.3*Ue(2-this.t):0}update(t){if(!this.phase)return!1;let e=this.G,i=e.player,n=this.site;this.t+=t;let s=cs(n.chi);if(this.hook+=((n.ship&&(this.phase==="FINAL"||this.phase==="GUIDE"&&this.g?.along<4e3||this.phase==="ROLL"&&this.t<4)?1:0)-this.hook)*Math.min(1,t*1.5),this.phase==="GUIDE")return this.g=this.guide(),this.g.along<-1500&&this.g.along>-6e3&&!this.warned&&(this.warned=1,e.say("\u91CD\u98DB\uFF1A\u7E5E\u4E00\u5708\u518D\u9032\u5834")),this.g.along>2e3&&(this.warned=0),!1;if(this.phase==="TRANSIT"){let a=this.track,o=a.len-this.s,l=i.c.vref*Gn,h=Math.min(470,Math.sqrt(l*l*1.1+26*Math.max(0,o-200)));this.v+=J(h-this.v,-26*t,18*t),this.s+=this.v*t,i.burn*=.9;let u=a.pos(this.s),d=a.bend(this.s+this.v*.5,90),c=this.height(this.s),f=Math.exp(-this.t*.8),p=c,y=Math.atan2(this.height(this.s+60)-this.height(this.s-60),120),m=J(Math.atan(d*this.v*this.v/9.81),-1.05,1.05);return this.bank+=(m-this.bank)*Math.min(1,1.6*t),this.gam+=(y-this.gam)*Math.min(1,1.5*t),this.pose(u[0],u[1],p,a.chi(this.s),this.gam+.035+.05*(1-J(this.v/200,0,1))+f*0,this.bank,t),this.s>=a.len&&(this.left=n.final-(this.s-a.len),this.set("FINAL"),e.say(n.ship?"\u9032\u5834\uFF0C\u5C3E\u9264\u653E\u4E0B":"\u9032\u5834\uFF0C\u8D77\u843D\u67B6\u653E\u4E0B")),!0}if(this.phase==="FINAL"){let a=i.c.vref*Gn;this.v+=J(a-this.v,-9*t,3*t),this.left-=this.v*t;let o=Math.max(0,this.left),l=n.ship?0:Ue(1-o/260),h=Math.tan(n.glide),u=n.y+3+o*h;n.ship||(u=n.y+3+(o>260?(o-130)*h:h*o*o/520)),this.bank*=1-Math.min(1,2*t),this.gam=-n.glide*(1-l);let d=Math.sin(this.t*.9)*.012*J(o/800,0,1);return this.pose(n.touch[0]-s[0]*this.left,n.touch[1]-s[1]*this.left,u,n.chi,.065+l*.06+(n.ship?.04:0),this.bank+d,t),this.left<=0&&this.touch(),!0}if(this.phase==="ROLL"){if(n.ship){this.v=Math.max(0,this.v-this.dec*t),this.s+=this.v*t;let h=.1*Math.exp(-this.t*3);return this.pose(this.p0[0]+s[0]*this.s,this.p0[1]+s[1]*this.s,n.y+3,n.chi,h-.02*Ue(this.v/40),0,t),this.v<=0&&this.t>3.2&&this.taxiIn(),!0}this.v=Math.max(18,this.v-(this.t>1.2?this.dec:1)*t),this.s+=this.v*t;let a=Ue(this.s/260),o=[this.p0[0]*(1-a)+n.touch[0]*a,this.p0[1]+this.s];return this.pose(o[0],o[1],n.y+3,n.chi,.12*(1-Ue((this.t-.8)/2)),0,t),(this.v<=18.1||o[1]>this.exit-75)&&this.taxiIn(),!0}if(this.phase==="IN"||this.phase==="OUT"){let a=this.track,o=n.ship?2:6,h=n.ship?4.5:25;for(let d=0;d<14;d++){let c=d*(n.ship?1:8),f=Math.abs(a.bend(this.s+c,o)),p=n.ship?3:3.4;h=Math.min(h,Math.sqrt(p/Math.max(f,1e-4)+2*2.2*c))}h=Math.min(h,Math.sqrt(2*1.6*Math.max(0,a.len-this.s)+.04)),this.v+=J(h-this.v,-4*t,2.2*t),this.s+=this.v*t;let u=a.pos(this.s);return this.gam=0,this.pose(u[0],u[1],n.y+3,a.chi(this.s),0,J(-a.bend(this.s,o)*this.v*this.v*.006,-.03,.03),t),this.s>=a.len-.15&&(this.v=0,this.phase==="IN"?this.rearm():(this.set("LINE"),e.say(n.ship?"\u5F48\u5C04\u5668\u5C31\u4F4D":"\u5C0D\u6B63\u8DD1\u9053"))),!0}if(this.phase==="REARM")return this._crew(t),this.t>=this.total&&(this.fresh=null,e.refill(),this.taxiOut()),!0;if(this.phase==="LINE")return i.thr=1,this.auto&&this.t>(n.ship?1.9:1)&&(i.burn+=(1-i.burn)*Math.min(1,4*t)),this.t>(n.ship?3.2:2)&&(this.auto?(this.s=0,this.v=0,this.set("TAKEOFF"),e.audio.play("burner_light",.8)):this.ready()),!0;if(this.phase==="TAKEOFF")return this._takeoff(t),!0;if(this.phase==="READY")return this._ready(t)}ready(){let t=this.site,e=this.G.player;this.s=0,this.v=0,this.gam=0,this.nose=0,this.set("READY"),this.G.setThrottle(0),e.thr=0,this.pose(t.launch[0],t.launch[1],t.y+3,t.launchChi,0,0,0),e.gear=1}_ready(t){let e=this.site,i=this.G,n=i.player,s=n.thr>=.85||n.abCmd,a=n.c.vrot*Gn;e.ship&&(s&&!this.fired?(this.wait=(this.wait||0)+t,this.wait>.8&&(this.fired=!0,i.audio.play("burner_light",1),i.say("\u5F48\u5C04\uFF01"))):this.fired||(this.wait=0)),(e.ship?this.fired:n.thr>.05||this.v>0)&&(this.v+=(e.ship?a*a*1.12/(2*e.run):n.roll0())*t),this.v=Math.max(0,this.v),this.s+=this.v*t,this.v>a*.94&&(this.nose=J(this.nose+(i.input.y>.1||this.v>a*1.12||e.ship&&this.s>e.run-12?.16:-.1)*t,0,.2));let o=cs(e.launchChi);return this.pose(e.launch[0]+o[0]*this.s,e.launch[1]+o[1]*this.s,e.y+3,e.launchChi,this.nose,0,t),n.burn+=((s?1:0)-n.burn)*Math.min(1,4*t),!e.ship&&this.s>1240-e.launch[1]+120?(i.playerDown("\u885D\u51FA\u8DD1\u9053"),!0):((this.nose>.1&&this.v>=a*1.02||e.ship&&this.s>e.run+3)&&(this.fired=!1,this.wait=0,n.vd.set(n.f.x,.035,n.f.z).normalize(),n.speed=this.v/Gn,n.scale=Gn,n.path=0,this.set(null),i.airborne()),!0)}_takeoff(t){let e=this.site,i=this.G,n=i.player,s=n.c.vrot*Gn,a=cs(e.launchChi);n.burn+=(1-n.burn)*Math.min(1,4*t);let o=this.air||0;this.v+=(e.ship&&this.s<e.run?s*s*1.1/(2*e.run):o?7:(n.thr=1,n.abCmd=!0,n.roll0()))*t,this.s+=this.v*t,!this.air&&(e.ship?this.s>e.run:this.v>s*1.05)&&(this.air=.001,this.alt=0,this.gam=0);let l=e.ship?Ue((this.s-e.run+6)/60):Ue((this.v/s-.93)/.16);this.air?(this.air+=t,this.gam+=((e.ship?.13:.16)-this.gam)*Math.min(1,t*.9),this.alt+=this.v*Math.sin(this.gam)*t,e.ship&&this.air<1.2&&(this.alt-=1.2*t)):this.gam=0,this.pose(e.launch[0]+a[0]*this.s,e.launch[1]+a[1]*this.s,e.y+3+(this.alt||0),e.launchChi,l*.19,0,t),this.alt>170&&(this.air=0,this.alt=0,n.speed=Math.max(260,n.speed),n.scale=this.v/n.speed,this.G.setThrottle(1),this.set(null),i.airborne())}touch(){let t=this.G,e=t.player,i=this.site,n=[e.pos.x,-e.pos.z];this.p0=n,this.s=0,this.phase==="GUIDE"&&(this.v=e.speed*e.scale),this.gam=0,t.audio.play("tyre",1);for(let s=0;s<10;s++)t.world.puff(P(e.pos.x+(s&1?1.6:-1.6),i.y+.3,e.pos.z+2),P((Math.random()-.5)*6,2,8),1.6,[.8,.8,.8],.5,.5,3.5);i.ship?(this.dec=this.v*this.v/172,t.say("\u9264\u4F4F\u6514\u963B\u7D22")):(this.exit=[-520,120,700,1188].find(s=>s-80-n[1]>60&&(this.v**2-324)/(2*(s-80-n[1]))<5.2)??1188,this.dec=Math.min(8,Math.max(2.5,(this.v**2-324)/(2*Math.max(80,this.exit-80-n[1])))),t.say("\u8457\u9678")),e.thr=0,this.set("ROLL")}taxiIn(){let t=this.G.player,e=this.site,i=[t.pos.x,-t.pos.z];this.track=new qa(e.ship?Ou(i,e.chi,e.spot,e.spotChi,9.5,1):zp([i,[0,this.exit],[-180,this.exit],[-180,e.spot[1]],e.spot],42)),this.s=0,this.set("IN")}taxiOut(){let t=this.site,[e,i]=t.spot;this.track=new qa(t.ship?Ou(t.spot,t.spotChi,t.launch,t.launchChi,9,.7):zp([[e,i],[e-38,i],[e-38,i-36],[-180,i-36],[-180,120],[0,120],[0,205]],24)),this.s=0,this.v=0,this.set("OUT")}rearm(){let t=this.G,e=t.player,i=this.site,n=Bs(e.key,t.role),s={1:[],"-1":[]};this.set("REARM"),t.say("\u5730\u52E4\u639B\u5F48\u3001\u52A0\u6CB9\u4E2D"),this.fresh=new Set,this.had={SRM:e.n.srm,LRM:e.n.lrm,ASM:e.n.asm};for(let l of["SRM","LRM","ASM"])for(let h=this.had[l];h<Math.min(e.max[l.toLowerCase()],(n[l]||[]).length);h++)s[n[l][h][0]>=0?1:-1].push({k:l,i:h,p:n[l][h],mesh:vh[l==="ASM"?e.arm:l]});let a=Math.max(s[1].length,s[-1].length),o=J(20/Math.max(1,a),2.3,4.2);this.work={jobs:s,cycle:o,total:Math.max(9,3+a*o+3.2),z:{1:0,"-1":0}},this.total=this.work.total,this.from={gun:e.n.gun,flare:e.n.flare,chaff:e.n.chaff,hp:e.hp}}_crew(){let t=this.G,e=t.player,i=this.work,n=J((this.t-2)/Math.max(1,i.total-5),0,1);for(let s of["gun","flare","chaff"])e.n[s]=Math.round(this.from[s]+(e.max[s]-this.from[s])*n);e.hp=Math.max(e.hp,this.from.hp+(e.maxHp-this.from.hp)*n);for(let s of[1,-1])i.jobs[s].forEach((a,o)=>{!a.done&&this.t-2>=(o+.66)*i.cycle&&(a.done=!0,this.fresh.add(a.k+a.i),e.n[a.k.toLowerCase()]++,t.audio.play("reload",.6),t.say(`${{SRM:"AIM-9X",LRM:"AIM-120",ASM:ti[e.arm]}[a.k]} \u639B\u8F09\u5B8C\u6210`))})}guide(){let t=this.site,e=this.G.player.pos,i=cs(t.chi),n=e.x-t.touch[0],s=-e.z-t.touch[1],a=-(n*i[0]+s*i[1]);return{along:a,side:n*i[1]-s*i[0],high:e.y-3-t.y-a*Math.tan(t.glide)}}gates(){let t=this.site,e=cs(t.chi),i=[];for(let n=700;n<=6500;n+=640){let s=24+n*.016;i.push({p:P(t.touch[0]-e[0]*n,t.y+3+n*Math.tan(t.glide),-(t.touch[1]-e[1]*n)),w:s,d:n})}return{o:i,r:P(e[1],0,e[0])}}};var ov=["stabR","stabL","ailR","ailL","flapR","flapL","lefR","lefL","rudR","rudL","nozUR","nozUL","nozLR","nozLL"],Hp=ov.map(r=>({st:90,ai:110,fl:60,le:40,ru:110,no:60})[r.slice(0,2)]),lv={F22:[22,.55],F16:[20,1],F15:[30,0],F35:[28,.6],F18:[32,.4,!0]};function Gp(r,t,e){let[i,n,s]=r.stick||[0,0,0],a=e?1:J(Math.sqrt(9300/Math.max(1,r.qd||9300)),.42,1),o=r.aoa||0,[l,h,u]=lv[r.key==="EA18G"?"F18":r.key],d=r.gear,c=l*d,f=-20*a*i-(e?0:J(o*.12,-2,4)),p=7*a*n,y=24*a*n,m=c*.45,g=e?2*d:J(Math.max(12*d,1.25*o),0,25),_=26*a*s+(e?0:5*a*n),E=u&&d>.5?12*d:0,b=[f-p,f+p,m-y,m+y,c-y*h,c+y*h,g,g,_-E,_+E,0,0,0,0];if(r.c.tvc){let M=J(-(r.tv||0)*57.3-7*a*i,-20,20),x=6*a*n,w=r.ab?3:-2;b[10]=M-x-w,b[11]=M+x-w,b[12]=M-x+w,b[13]=M+x+w}let T=r.surf??=b.slice();for(let M=0;M<14;M++)T[M]+=J(J(b[M],-32,40)-T[M],-Hp[M]*t,Hp[M]*t);return T}var hv=P(),cv=P(),Bu=r=>(Math.random()-.5)*2*r,wh=class{constructor(t){this.world=t,this.g=new ee,t.scene.add(this.g),this.pool={},this.jbd=0}begin(){for(let t in this.pool)this.pool[t].n=0}end(){for(let t in this.pool)this.pool[t].forEach((e,i)=>e.visible=i<this.pool[t].n)}dispose(){this.world.scene.remove(this.g)}at(t,e,i,n,s=P()){let a=Math.cos(t.chi),o=Math.sin(t.chi);return s.set(t.x+e*a+n*o,t.y+i,-(t.n-e*o+n*a))}put(t,e,i,n,s,a=0,o=0){let l=this.pool[t]??=Object.assign([],{n:0}),h=l[l.n++];return h||(h=Je(t),l.push(h),this.g.add(h)),this.at(e,i,n,s,h.position),h.rotation.set(o,-(e.chi+a),0,"YXZ"),h}hose(t,e,i=.045){let n=this.pool.hose??=Object.assign([],{n:0}),s=n[n.n++];s||(s=new Bt(new Ts(1,1,1,7).rotateX(Math.PI/2),new Ve({color:1513498,roughness:.7})),s.castShadow=!0,n.push(s),this.g.add(s)),s.position.copy(t).add(e).multiplyScalar(.5),s.scale.set(i,i,t.distanceTo(e)),s.lookAt(e)}marshal(t,e,i){this.put("CREW:yellow:"+(e<3?"up":(i*2.4|0)%2?"wave":"up2"),t,0,0,15.5,Math.PI)}rearm(t,e,i,n){let s=i-2,a=Ue((i-(e.total-2.6))/2.4),o=n?"red":"olive",l=n?9.6:11.6;for(let h of[1,-1]){let u=e.jobs[h],d=s>=0?s/e.cycle|0:0,c=s>=0?s/e.cycle%1:0,f=s>=0?u[d]:null,p=l,y=1,m=e.z[h],g=0,_=0;if(this.put("TRAILER",t,h*(n?13.2:15.8),0,-1.5),f){p=Math.abs(f.p[0]),y=f.p[1]+3;let R=d?u[d-1].p[2]:f.p[2];g=c<.8?Ue(c/.34):1-Ue((c-.8)/.2),_=c<.7?Ue((c-.34)/.26):1-Ue((c-.7)/.12),m=c<.34?R+(f.p[2]-R)*g:f.p[2],e.z[h]=m}let E=l+(p-l)*g,b=.92+(y-.19-.92)*_,T=Math.asin(J((b-.8)/2.45,-.5,.62)),M=-h*Math.PI/2,x=E+2.7+5*a;this.put("LOADER",t,h*x,0,m,M),this.put("LARM",t,h*(x-.25),.8,m,M,T);let w=h*(x-.25-2.45*Math.cos(T)),C=.8+2.45*Math.sin(T);this.put("LTABLE",t,w,C,m),f&&c<.66&&this.put(f.mesh,t,w,C+({AGM84:.27,AGM154:.32}[f.mesh]||.19),m),this.put(`CREW:${o}:${_>.5?"work":"stand"}`,t,h*(Math.max(p,1.2)+.9+2.6*(1-_)+6*a),0,m+1.9,M),this.put(`CREW:${o}:stand`,t,h*((n?11:13.6)+2*a),0,-3.6,M+.4)}if(this.put("CREW:yellow:stand",t,1.6+5*a,0,12.6,Math.PI),this.put(`CREW:${n?"brown":"olive"}:${i<e.total-3?"work":"stand"}`,t,-2.6-4*a,0,-4.4,Math.PI/2),n||this.put("TRUCK",t,-8.5,0,-14,70/57.3),a<.5&&i>.8){let h=[n?[-12,.1,-9]:[-6.8,.8,-11.6],[-3.6,.07,-6.2],[-2.3,.1,-4],[-1.7,1.35,-3.4]].map(u=>this.at(t,...u));for(let u=0;u<3;u++)this.hose(h[u],h[u+1])}}catapult(t,e,i,n,s,a){let o=i==="LINE"||i==="READY"||i==="TAKEOFF"&&n<1.6?1:0;if(this.jbd+=J(o-this.jbd,-e/1.6,e/1.2),this.jbd>.01&&this.put("JBD",t,0,.05,-12,0,-52/57.3*Ue(this.jbd)),i==="OUT")return;let l=i==="TAKEOFF"||s>.5;if(this.put("CREW:yellow:"+(l||i==="LINE"&&n>1.4?"point":"up"),t,-7.6,0,10.5,l?0:Math.PI/2),this.put("CREW:green:kneel",t,-5.4,0,3.6,Math.PI/2),s<a+60){for(let h=0;h<2;h++)if(Math.random()<e*45){let u=l?Math.max(0,s-45)+Math.random()*Math.min(48,s+3):Math.random()*14;u<a+3&&this.world.puff(this.at(t,Bu(.3),.1,u,hv),cv.set(Bu(.8),1.6,Bu(.8)),1.7,[.9,.9,.92],.3,.4,2.8,0,.5)}}}};var yi=256,Vp="#04090a",Vn="#46ff82",En="#1c683e",Ya="#5ad7ff",ei="#ffc83c",Eh="#ff463c",us="#e8f0f0",zu=24e3,mE=P(),Ur=class{constructor(t,e,i){this.world=t,this.key=e=kn(e),this.eye=ae.eye[e];let n=this.g=new ee;n.visible=!1,t.scene.add(n),this.in=new ee,this.in.position.set(this.eye[0],this.eye[1],-this.eye[2]),n.add(this.in),this.pages=[0,1,2,3].map(()=>{let s=document.createElement("canvas");s.width=s.height=yi;let a=new Dn(s);return a.flipY=!1,a.colorSpace=He,a.generateMipmaps=!1,a.minFilter=Ne,{x:s.getContext("2d"),t:a}}),this.n=0,this.w=0,this.fresh=!0,this.mats=[];for(let s of i.parts){let a=s.part>=10?new Qi({map:this.pages[s.part-10].t,toneMapped:!1,side:Ae,fog:!1}):s.part===7?new Ve({map:i.print,roughness:.8,side:Ae}):s.part===2?new Qi({color:12576980,transparent:!0,opacity:.055,depthWrite:!1,side:Ae,fog:!1}):new Ve({vertexColors:!0,roughness:.78,side:Ae});this.mats.push(a);let o=new Bt(s.geo,a);o.frustumCulled=!1,s.part===2&&(o.renderOrder=50),this.in.add(o)}}dispose(){this.world.scene.remove(this.g);for(let t of this.mats)t.dispose();for(let t of this.pages)t.t.dispose()}update(t,e,i){if(this.g.visible=e,!e){this.fresh=!0;return}let n=t.player;if(this.g.position.copy(n.pos),this.g.quaternion.copy(n.q),this.w-=i,!(!this.fresh&&this.w>0)){this.w=.05;for(let s of this.fresh?[0,1,2,3]:[this.n=(this.n+1)%4]){let a=this.pages[s],o=a.x;o.setTransform(1,0,0,1,0,0),o.fillStyle=Vp,o.fillRect(0,0,yi,yi),o.lineWidth=1.5,this[["radar","stores","horizon","engine"][s]](o,t,n),a.t.needsUpdate=!0}this.fresh=!1}}text(t,e,i,n,s=Vn,a=19,o="left"){t.font=`700 ${a}px ui-monospace, Menlo, Consolas, monospace`,t.textAlign=o,t.textBaseline="top",t.fillStyle=s,t.fillText(e,i,n)}line(t,e,i,...n){t.strokeStyle=e,t.lineWidth=i,t.beginPath();for(let s=0;s<n.length;s+=2)s?t.lineTo(n[s],n[s+1]):t.moveTo(n[s],n[s+1]);t.stroke()}radar(t,e,i){let o=Math.atan2(i.f.x,-i.f.z),l=Math.cos(o),h=Math.sin(o);t.strokeStyle=En;for(let c of[1/3,2/3,1])t.beginPath(),t.arc(128,176,150*c,0,7),t.stroke();for(let c of[-1.047,0,1.047])this.line(t,En,1.5,128,176,128+Math.sin(c)*150,176-Math.cos(c)*150);let u=c=>{let f=c.x-i.pos.x,p=i.pos.z-c.z;return[128+(f*l-p*h)/zu*150,176-(f*h+p*l)/zu*150]},d=([c,f])=>c>4&&c<yi-4&&f>24&&f<yi-4;if(!e.strike)for(let c of e.ships){let f=u(c.pos),p=c.radar.state;if(p==="SEARCH")continue;let y=p==="LOCK"?Eh:ei;t.strokeStyle=y,t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(...f,11e3/zu*150,0,7),t.stroke(),t.setLineDash([]),this.line(t,y,p==="LOCK"?3:1.5,...f,128,176)}for(let{h:c}of e.seen||[]){let f=u(c.pos);if(!d(f))continue;let p=c===e.target,y=Math.atan2(c.vd?.x??0,-(c.vd?.z??-1))-o;t.save(),t.translate(...f),t.rotate(y),t.fillStyle=p?ei:Eh,t.beginPath(),t.moveTo(0,-8),t.lineTo(5,6),t.lineTo(-5,6),t.fill(),t.restore(),p&&(t.strokeStyle=ei,t.lineWidth=2,t.strokeRect(f[0]-11,f[1]-11,22,22))}for(let c of e.missiles){let f=u(c.pos);d(f)&&(t.fillStyle=c.mine?Ya:"#ff78dc",t.beginPath(),t.arc(...f,3,0,7),t.fill())}if(t.fillStyle=Ya,t.beginPath(),t.moveTo(128,167),t.lineTo(134,184),t.lineTo(122,184),t.fill(),e.strike){for(let c of e.strike.alive){let f=u(c.pos),p=c===e.strike.shipT;d(f)&&(t.strokeStyle=p?ei:c.out?En:Eh,t.lineWidth=2,t.strokeRect(f[0]-5,f[1]-5,10,10))}for(let c of e.strike.wings)if(c.airborne){let f=u(c.jet.pos);d(f)&&(t.fillStyle=Ya,t.fillRect(f[0]-3,f[1]-3,6,6))}}this.text(t,"TSD",8,5),this.text(t,"24KM",yi-8,5,En,19,"right"),this.text(t,String((Math.round(o*57.3)+360)%360).padStart(3,"0"),128,5,us,19,"center"),e.target&&this.text(t,`TGT ${(e.target.pos.distanceTo(i.pos)/1e3).toFixed(1)}KM`,8,yi-24,ei)}stores(t,e,i){let n=i.n,s=15.5,a=128,o=118,l=[[0,7.6],[.8,4.6],[1.5,1.8],[6,-2.4],[6,-3.6],[2.2,-3.6],[3.6,-6.4],[1,-5.6]],h=e.craft?.bay||0;this.text(t,"SMS",8,5),this.text(t,e.trip.phase==="REARM"?"LOADING":"RDY",yi-8,5,e.trip.phase==="REARM"?ei:Vn,19,"right"),t.strokeStyle=En,t.beginPath(),l.forEach(([d,c],f)=>t[f?"lineTo":"moveTo"](a+d*s,o-c*s*.84)),l.slice().reverse().forEach(([d,c])=>t.lineTo(a-d*s,o-c*s*.84)),t.closePath(),t.stroke();for(let d of ae.bays[this.key]||[]){let c=d.cut,f=a+c[0]*s,p=a+(c[0]+c[2]*Math.abs(c[4]))*s;t.strokeStyle=h>.01?ei:En,t.strokeRect(Math.min(f,p),o-c[6]*s*.84,Math.max(6,Math.abs(p-f)),(c[6]-c[5])*s*.84)}let u=this.st;for(let[d,c]of[["SRM",Ya],["LRM",Vn],["ASM",ei]])(u[d]||[]).forEach((f,p)=>{let y=a+f[0]*s,m=o-f[2]*s*.84;p<n[d.toLowerCase()]?this.line(t,c,4,y,m-11,y,m+11):(t.strokeStyle=En,t.lineWidth=1,t.beginPath(),t.arc(y,m,3,0,7),t.stroke())});this.text(t,`9X ${n.srm}`,8,206,Ya),this.text(t,`120 ${n.lrm}`,74,206),this.text(t,`GUN ${n.gun}`,150,206,us),this.text(t,`FLR ${n.flare}`,8,230,ei),this.text(t,`CHF ${n.chaff}`,100,230,ei),i.max.asm&&this.text(t,`${{JSOW:154,HARM:88}[i.arm]||84} ${n.asm}`,184,230,ei)}horizon(t,e,i){let n=Math.asin(Math.max(-1,Math.min(1,i.f.y)))*57.3,s=Math.atan2(-i.r.y,i.u.y),a=3.4;t.fillStyle="#1a4e8c",t.fillRect(0,0,yi,yi),t.save(),t.translate(128,122),t.rotate(-s),t.translate(0,n*a),t.fillStyle="#5c3e22",t.fillRect(-500,0,1e3,900),this.line(t,us,2,-400,0,400,0);for(let o=-80;o<=80;o+=10)if(o&&Math.abs(o-n)<26){let l=o%20?20:34;this.line(t,us,2,-l,-o*a,l,-o*a),o%20===0&&this.text(t,Math.abs(o),50,-o*a-8,us,15,"center")}t.restore(),this.line(t,ei,4,84,122,112,122,120,132,128,122,136,132,144,122,172,122),t.fillStyle=Vp,t.fillRect(0,0,70,50),t.fillRect(186,0,70,50),t.fillRect(0,yi-30,yi,30),this.text(t,"KT",6,3,"#2f9a5e",15),this.text(t,Math.round(i.speed),6,22,us),this.text(t,"FT",192,3,"#2f9a5e",15),this.text(t,Math.round(i.pos.y*3.28084),190,22,us,18),this.text(t,"HDG "+String((Math.round(Math.atan2(i.f.x,-i.f.z)*57.3)+360)%360).padStart(3,"0"),6,yi-25),this.text(t,`M${(i.speed/661.5).toFixed(2)}`,108,yi-25),this.text(t,`G${i.gf.toFixed(1)}`,190,yi-25,i.gf>7?ei:Vn)}engine(t,e,i){let n=Math.max(0,i.hp/i.maxHp),s=Math.max(0,i.fuel/i.c.ab),a=(o,l,h,u)=>{t.lineWidth=9,t.strokeStyle=En,t.beginPath(),t.arc(o,88,44,2.356,7.069),t.stroke(),h>.01&&(t.strokeStyle=u,t.beginPath(),t.arc(o,88,44,2.356,2.356+4.712*Math.min(1,h)),t.stroke()),this.text(t,Math.round(h*100),o,74,us,30,"center"),this.text(t,l,o,124,u,19,"center")};this.text(t,"ENG",8,5),a(70,"THR",i.ab?1:i.thr,i.ab?ei:Vn),a(186,"HULL",n,n>.5?Vn:n>.25?ei:Eh),this.text(t,i.burn>.3?"AFTERBURNER":"DRY THRUST",128,158,i.burn>.3?ei:En,19,"center"),t.fillStyle=En,t.fillRect(48,184,160,8),t.fillStyle=s>.3?Vn:ei,t.fillRect(48,184,160*s,8),this.text(t,`V/S ${Math.round(i.vd.y*i.speed*(i.scale??1)*101.27)} FPM`,128,204,Vn,19,"center"),this.text(t,`AOA ${(i.aoa||0).toFixed(1)}`,128,228,Vn,19,"center")}};var uv=new re,Oe=P(),Wn=P(),dv=P(),Wp=P(),_E=P(0,1,0),qp=1800,fv=1500,Hu=1100,pv=1.5,mv=115/57.3,gv=1.05,xv=.4,yv=.07,_v=.17,vv=5,Mv=[[-22,12.6,144,-1,.7],[24.6,14.4,138,1,.7],[-26,15.4,-105,-1,-.7],[38.4,14.6,-104,1,-.7]],fs=[{key:"DDG51",name:"\u9A45\u9010\u8266",full:"\u67CF\u514B\u7D1A\u9A45\u9010\u8266",at:[950,-650],len:153.8,beam:9.6,deck:8.5,hp:260,guns:[[0,11.96,30.8,0,1],[0,11.16,-30.3,0,-1]]},{key:"CG47",name:"\u5DE1\u6D0B\u8266",full:"\u63D0\u5EB7\u5FB7\u7F85\u52A0\u7D1A\u5DE1\u6D0B\u8266",at:[-1250,1150],len:172.8,beam:8.4,deck:9.5,hp:290,guns:[[5.1,16.92,5.1,1,0],[-5.1,16.92,5.1,-1,0]]},{key:"LHA6",name:"\u5169\u68F2\u7A81\u64CA\u8266",full:"\u7F8E\u5229\u5805\u865F\u5169\u68F2\u7A81\u64CA\u8266",at:[-1700,-500],len:257,beam:15,deck:19,hp:340,guns:[]}],ds=class{constructor(t,e=null,i=null){this.world=t,this.ships=e,this.red=!!e,this.g=new ee,t.scene.add(this.g),this.rounds=[];let n=this.mounts=[],s=(a,o,l,h,u,d)=>{let c={pos:P(a,o,-l),eye:P(a,o+2.45,-l),clear:P(h,0,-u).normalize(),burst:0,pause:0,owed:0,base:Je(d?"CIWSDECK":"CIWSBASE"),gun:Je("CIWSGUN")};c.aim=c.clear.clone(),c.base.position.copy(c.pos),d&&h<0&&(c.base.rotation.y=Math.PI),c.gun.position.copy(c.eye),this.g.add(c.base,c.gun),n.push(c)};if(e){for(let a of e)a.c.guns.forEach(([o,l,h,u,d,c,f],p)=>{let y={pos:P(o,l,-h),eye:P(),high:uh[c][0]*f,clear:P(u,0,-d).normalize(),burst:0,pause:0,owed:0,no:p};y.aim=y.clear.clone(),n.push(y),y.of=a,y.at=y.pos.clone(),y.clear0=y.clear.clone()});return}for(let a of Mv)s(...a,!0);if(i)for(let a of i)for(let o of a.guns){s(...o,!1);let l=n[n.length-1];l.of=a,l.at=l.pos.clone(),l.clear0=l.clear.clone()}else for(let a of fs)for(let[o,l,h,...u]of a.guns)s(a.at[0]+o,l,a.at[1]+h,...u,!1)}dispose(){this.world.scene.remove(this.g)}follow(){this.mounts=this.mounts.filter(t=>!t.of||t.of.hp>0?!0:(t.base&&(t.base.visible=t.gun.visible=!1),!1));for(let t of this.mounts)t.of&&(t.pos.copy(t.at).applyQuaternion(t.of.q).add(t.of.pos),t.eye.copy(t.pos),t.eye.y+=t.high||2.45,t.clear.copy(t.clear0).applyQuaternion(t.of.q),t.base&&(t.base.position.copy(t.pos),t.base.quaternion.copy(t.of.q),t.gun.position.copy(t.eye)))}firingAt(t){return this.mounts.some(e=>e.firing&&t.includes(e.T))}update(t,e,i,n,s){let a=[];for(let h of e)h.hp>0&&a.push([0,h,qp]);for(let h of i)h.life>0&&a.push([1,h,qp]);for(let h of n)h.hp>0&&a.push([2,h,fv]);let o=new Map;for(let h of this.mounts){h.firing=!1,h.pause-=t;let u=null,d=1e9,c=0;for(let g of a){let _=Oe.copy(g[1].pos).sub(h.eye),E=_.length();if(E>g[2]*1.35||_.y<-40)continue;let b=Math.hypot(_.x,_.z)||1;if((_.x*h.clear.x+_.z*h.clear.z)/b<-.12)continue;let T=E+[0,700,2600][g[0]];T<d&&(d=T,u=g,c=E)}if(h.T=u?.[1],!u){h.burst=0,this._turn(h,h.clear,t*.25);continue}let f=u[1],p=Wn.copy(f.pos).sub(h.eye);if(f.v?.isVector3?p.addScaledVector(f.v,c/Hu):f.vd&&p.addScaledVector(f.vd,f.speed*(f.scale??1)*c/Hu),this._turn(h,p.normalize(),t)>.044||c>u[2]){h.burst=0;continue}if(h.burst<=0){if(h.pause>0)continue;h.burst=gv*G(.9,1.1),s("ciws",h.eye)}for(h.firing=!0,h.burst-=t,h.burst<=0&&(h.pause=xv*G(.8,1.4)),h.owed+=t*(this.red?62:24);h.owed>=1;){h.owed--;let g=h.aim.clone(),_=this.red?.009:.005;g.x+=G(-_,_),g.y+=G(-_,_),g.z+=G(-_,_),g.normalize().multiplyScalar(Hu),this.rounds.length<(this.red?330:170)&&this.rounds.push({p:h.eye.clone().addScaledVector(h.aim,2.2).addScaledVector(g,Math.random()*t),v:g,life:pv})}let m=o.get(f);m?m[1]++:o.set(f,[u[0],1])}for(let h of this.rounds)h.p.addScaledVector(h.v,t),h.v.y-=9.81*t,h.life-=t,h.p.y<0&&(h.life=0);this.rounds=this.rounds.filter(h=>h.life>0);let l=[];for(let[h,[u,d]]of o)u===0&&Math.random()<1-Math.exp(-Math.min(_v,yv*d)*(this.red?5:1)*(h.kind==="JSOW"?.1:1)*t)?l.push(h):u===2&&this.wear?.(h,vv*d*t);return l}_turn(t,e,i){let n=Math.acos(J(t.aim.dot(e),-1,1)),s=mv*i;if(n<=s)return t.aim.copy(e),0;let a=dv.copy(e).addScaledVector(t.aim,-t.aim.dot(e));return a.length()<1e-4&&a.copy(t.clear),t.aim.multiplyScalar(Math.cos(s)).addScaledVector(a.normalize(),Math.sin(s)).normalize(),n-s}draw(t){let e=this.world,i=e.cam.position;for(let n of this.mounts){let s=n.pos.distanceTo(i)<7e3;if(n.base)n.base.visible=n.gun.visible=s;else{let o=s&&this.craft?.(n.of)?.guns?.[n.no];o&&(Oe.copy(n.aim).applyQuaternion(uv.copy(n.of.q).invert()),o.turn.rotation.y=Math.atan2(-Oe.x,-Oe.z),o.gun.rotation.x=Math.asin(J(Oe.y,-1,1)))}if(s&&n.base&&n.gun.rotation.set(Math.asin(J(n.aim.y,-1,1)),Math.atan2(-n.aim.x,-n.aim.z),0,"YXZ"),!n.firing)continue;let a=.6+Math.random()*.8;Oe.copy(n.eye).addScaledVector(n.aim,2.3),e.glow(Oe,1.1*a,7,3.8,1.2,2.4),s&&Math.random()<t*18&&e.puff(Oe,Wn.copy(n.aim).multiplyScalar(16),2,[.62,.61,.6],.22,.5,3.4,0,2)}for(let n of this.rounds)this.red?e.glow(n.p,.24,2.6,.34,.16,1.9,Oe.copy(n.p).addScaledVector(n.v,-.024),.92):e.glow(n.p,.17,3.4,1.6,.4,1.25,Oe.copy(n.p).addScaledVector(n.v,-.018))}},Th=class{constructor(t){this.G=t,this.time=0,this.later=[],this.flash=[]}after(t,e){this.later.push([this.time+t,e])}local(t,e,i,n,s=P()){return s.set(e,i,-n).applyQuaternion(t.q).add(t.pos)}sound(t,e,i,n){let s=this.G.audio.listener,a=s?e.distanceTo(s.position):0;this.G.audio.at(t,e,i,n*J(1-a/3e4,0,1))}hit(t,e){let i=t.k??(t.key==="DESTROYER"?1:.864516129032258),n=Oe.copy(e.pos).sub(t.pos).applyQuaternion(Xp.copy(t.q).invert()),s=Wn.copy(e.f).applyQuaternion(Xp),a=e.kind==="JSOW"||e.kind==="HARM",o=s.x>0?-1:1,l=J(-n.z+G(-16,16),-50*i,48*i),h=o*(a?2:t.beam||8.6*i),u=a?12.5*i:5,d=this.local(t,h,u,l),c=(a?P(0,1,0):P(o,.25,0)).normalize().applyQuaternion(t.q);this.blast(d,c,a?1.15:1,a),this.sound("ship_hit",d,2.4,.3),t.burns=[...t.burns||[],[h*.55,t.deck||9*i,l]].slice(-3);for(let f of[G(.9,1.6),G(2.4,4.2)])this.after(f,()=>{if(t.sink>14)return;let p=this.local(t,h*.4,u+6,l+G(-14,14));this.G.world.blast(p,1),this.flash.push([p,.16]),this.sound("blast_near_0",p,1.4,.06)})}blast(t,e,i,n){let s=this.G.world,a=P(),o=d=>G(-d,d),l=s.q.puffs<1500?.55:1;this.flash.push([t.clone(),.3]),s.puff(t,Wp,.18,[1.8,1.4,.9],1,26*i,50*i,2.6,0),s.blast(Oe.copy(t).addScaledVector(e,6),1.7*i);let h=(d,c,f)=>{for(let p=0;p<d*l;p++)s.puff(Oe.set(o(3),o(3),o(3)).add(t),a.copy(e).multiplyScalar(G(c,f)*i).add(Wn.set(o(14),G(6,28),o(14))),G(1,2.3),[1.5,.38,.05],.9,5*i,G(16,26)*i,1.2,1.5)};h(12,25,62),this.after(.1,()=>h(8,10,40));for(let d=0;d<5;d++)this.after(d*.22,()=>{for(let c=0;c<4*l;c++)s.puff(Oe.set(o(6),6+o(4),o(6)).add(t),a.copy(e).multiplyScalar(G(2,16)).add(Wn.set(o(6),G(10,28),o(6))),G(7,12),[.07,.063,.06],.75,9*i,G(32,48)*i,.02,.7)});for(let d=0;d<9*l;d++){let c=P().copy(e).multiplyScalar(G(10,60)).add(Wn.set(o(28),G(28,85),o(28))),f=t.clone();for(let p=0;p<7;p++)this.after(p*.16,()=>{f.y<0||(s.puff(f,Wp,1.8,p<3?[1.3,.32,.05]:[.13,.12,.115],.6,1.4,5,p<3?.8:0,1),f.addScaledVector(c,.16),c.y-=9.8*.16*2.2)})}let u=P(t.x+e.x*7,.6,t.z+e.z*7);for(let d=0;d<(n?8:20)*l;d++){let c=G(0,6.283),f=G(4,26);s.puff(u,a.set(Math.cos(c)*f*.6+e.x*9,G(24,62),Math.sin(c)*f*.6+e.z*9),G(1.8,3.2),[.84,.9,.94],.7,4*i,G(13,20)*i,0,1.4)}for(let d=0,c=34*l|0;d<c;d++){let f=6.283*d/c;s.puff(Oe.set(u.x+Math.cos(f)*12,1,u.z+Math.sin(f)*12),a.set(Math.cos(f)*85,1,Math.sin(f)*85),1.5,[.86,.91,.94],.4,3.5,12,0,1.5)}}sink(t){let e=t.k??(t.key==="DESTROYER"?1:.864516129032258),i=this.G.world;t.q0=t.q.clone(),t.list=Re([-1,1])*G(.3,.52),t.stern=G(.16,.26),this.sound("ship_sink",t.pos,2.6,.45),t.burns=[...(t.burns||[]).slice(-1),[0,10*e,-30*e],[0,12*e,12*e]],[-22,14,-44,30].forEach((n,s)=>this.after(.05+s*.42,()=>{let a=this.local(t,G(-3,3),9,n*e);this.flash.push([a,.25]),i.blast(a,2.3-.3*s);for(let o=0;o<6;o++)i.puff(a,Oe.set(G(-8,8),G(26,62),G(-8,8)),G(2,4),[1.4,.34,.05],.85,9,G(28,42),.9,.9)}))}update(t){this.time+=t;let e=this.later;this.later=[];for(let i of e)i[0]<=this.time?i[1]():this.later.push(i);for(let i of this.flash)i[1]-=t;this.flash=this.flash.filter(i=>i[1]>0)}spray(t,e,i){i.sp=(i.sp||0)+e;let n=this.G.world;for(;i.sp>9;)i.sp-=9,n.puff(Oe.set(t.x-i.f.x*i.sp,.6,t.z-i.f.z*i.sp),Wn.set(G(-2,2),G(2,6),G(-2,2)),1.4,[.88,.93,.96],.32,.8,4.6,0,1.2)}draw(t){let e=this.G.world;for(let[i,n]of this.flash)e.glow(i,34*Math.min(1,n/.12),6,4,2.1,3);for(let i of[...this.G.ships,...this.G.strike?.raid.ships||[],...this.G.sinking])for(let n of i.burns||[]){let s=this.local(i,...n);if(s.y<1)continue;let a=.75+.35*Math.random();e.glow(Oe.copy(s).setY(s.y+2),5.5*a,2.6,1.3,.45,1.4),Math.random()<t*12&&e.puff(Oe.set(G(-4,4),0,G(-4,4)).add(s),Wn.set(G(-2,2),G(8,15),G(-2,2)),G(.8,1.5),[1.5,.38,.05],.85,5,15,1,.8),Math.random()<t*7&&e.puff(Oe.set(G(-3,3),6,G(-3,3)).add(s),Wn.set(G(-2,2)+3,G(10,18),G(-2,2)),G(6,10),[.065,.06,.058],.62,9,50,0,.35)}}},Xp=new re;var Or="PATROL",Yp="PURSUIT",Ah="DEFEND",Gu="RECOVER",Vu=P(0,1,0),Wu=P(),Sv=420,bv=10500,$p=1450,wv={J15:{bvr:1.6,high:8300,keep:340,burn:520},J31:{bvr:1.05,high:0,keep:300,burn:460}},Ev={bvr:1,high:0,keep:250,burn:0},Hs=class{constructor(t,e,i){this.j=t,this.anchor=e,this.slot=i,this.style=wv[t.key]||Ev,this.state=Or,this.t=0,this.leave=0,this.lockT=0,this.side=Re([-1,1]),this.bias=G(-60,60),this.wait=G(2,6),this.aim=null,this.think=0,this.burst=0,this.calm=G(0,4),this.cm=0,this.move="BREAK"}inbound(t){let e=this.j,i=null,n=1e9;for(let s of t.missiles)if((this.blue?!s.mine&&!s.friend:s.mine||s.friend)&&s.target===e&&!s.lost&&!s.decoy){let a=s.pos.distanceTo(e.pos);a<(s.kind==="LRM"?5200:2300)&&a<n&&(n=a,i=s)}return i}painted(t){let e=this.j;if(!this.blue&&t.target===e&&t.locked&&t.player.pos.distanceTo(e.pos)<11e3)return!0;for(let i of this.blue?t.jets:t.strike?.wings||[]){let n=i.pilot;if(n!==this&&n?.foe===e&&n.locking&&n.lockT>1)return!0}return!1}low(t){let e=this.j,i=t.world,n=e.pos,s=Math.min(n.y-i.height(n.x+e.vd.x*900,n.z+e.vd.z*900),n.y-i.height(n.x,n.z));return Math.min(s-Sv-Math.max(0,-e.vd.y)*900,s-e.pullOut(4.5)-500)}decide(t,e,i,n){let s=this.j;this.t-=e,this.calm-=e,this.leave=Math.max(0,this.leave-e);let a=this.low(t);if(a<0){this.state=Gu;return}if(this.state===Gu&&(a<260||s.vd.y<-.02))return;let o=this.inbound(t),l=!o&&this.calm<=0&&this.painted(t);if(this.state!==Ah&&(o||l)){if(o||Math.random()<.55){this.state=Ah,this.threat=o,this.t=o?G(2.4,3.8):G(1.6,2.6),this.side=Re([-1,1]),this.cm=G(0,.35),this.shots=o?3:1,this.move=a>1500&&s.margin()>1.7&&(!o||o.kind==="SRM")?Re(["ROLL","BREAK"]):a>2600?Re(["BREAK","DIVE"]):"BREAK";return}this.calm=G(3,6)}if(this.state===Ah){if(this.t>0)return;this.calm=G(5,9)}this.state=i&&!(this.anchor?.hp>0&&n>=7e3)?Yp:Or}defend(t,e){let i=this.j,n=P().crossVectors(i.vd,Vu).normalize();if(i.abCmd=!0,this.shots>0&&(this.cm-=e)<=0){let a=this.threat?this.threat.kind==="SRM"?"flare":"chaff":Re(["flare","chaff"]);this.shots--,this.cm=G(.35,.6),i.n[a]>0&&Math.random()<.8&&(i.n[a]--,t.decoy(i,a==="chaff"))}if(this.move==="ROLL"&&this.t>.5)return null;let s=n.multiplyScalar(this.side).addScaledVector(i.vd,.22);return s.y+=this.move==="DIVE"?-.42:Math.sin(this.t*2.1)*.35,[s,3,620,.95]}patrol(t,e){let i=this.j,n=this.anchor;if(i.abCmd=!1,n&&n.hp>0){let s=P().crossVectors(n.vd,Vu).normalize(),a=P().copy(n.pos).addScaledVector(s,this.slot[0]).addScaledVector(n.vd,900-this.slot[1]);a.y+=180;let o=P().copy(n.pos).addScaledVector(n.vd,-this.slot[1]).sub(i.pos).dot(n.vd);return[a.sub(i.pos),.9,J(n.speed+o*.25,260,640),.6]}return this.ring=(this.ring??G(0,6.28))+e*.06,[P(t.base.x+Math.sin(this.ring)*7e3,3200,t.base.z+Math.cos(this.ring)*7e3).sub(i.pos),1.5,480+this.bias,.6]}pursue(t,e,i,n,s){let a=this.j,o=this.style,l=P().crossVectors(a.vd,Vu).normalize();if(this.leave>0){let u=P().copy(a.vd).addScaledVector(l,this.side*.25);return u.y=o.high?.16:.1,a.abCmd=!!o.high&&a.speed<o.burn,[u,1.5,620,.6]}if((this.think-=e)<=0||!this.aim){this.think=G(.1,.2);let u=n<1500,d=u?n/$p:Math.min(2.4,n/1200)*G(.35,.7),c=u?7:24;this.aim=P().copy(i.pos).addScaledVector(i.vd,i.speed*(i.scale??1)*d).add(Wu.set(G(-c,c),G(-c,c),G(-c,c))),!u&&i.f&&n<3200&&i.f.dot(Wu.copy(a.pos).sub(i.pos).divideScalar(n))>-.3&&this.aim.addScaledVector(i.vd,-600)}let h=this.aim.clone().sub(a.pos);return o.high&&n>6500&&(h.y=Math.max(h.y,J((o.high-a.pos.y)*1.4,-.05*n,.3*n))),a.abCmd=n>9e3||s<.2&&n<4e3||a.speed<o.burn,(n<520||s<-.2&&n<1500&&Math.random()<e*.4||a.speed<o.keep&&n<5e3)&&(this.leave=G(3,5.5),this.side=Re([-1,1])),this.circle=n<3e3?s<.98?(this.circle||0)+e:0:n<5e3&&!this.locking?(this.circle||0)+e:0,this.circle>14&&(this.circle=0,this.leave=G(5,8),this.side=Re([-1,1])),[h,1.5,J(i.speed+(n>5e3?140:n>1800?40:-20)+this.bias,360,720),n<2600?.9:.6]}update(t,e){let i=this.j,n=this.foe||t.player,s=n===t.player,a=P().copy(n.pos).sub(i.pos),o=a.length(),l=i.f.dot(a.divideScalar(o||1)),h=(!s||!t.playerSafe)&&n.hp>0;i.cooldown(e),this.wait-=e,this.decide(t,e,h,o);let u;if(this.state===Gu){let d=P().copy(i.vd).setY(0);d.lengthSq()<.01&&d.copy(i.f).setY(0),d.normalize(),d.y=.6,i.abCmd=!0,u=[d,3,560,1]}else u=this.state===Ah?this.defend(t,e):this.state===Or?this.patrol(t,e):this.pursue(t,e,n,o,l);if(!u)i.thr=1,i.control(.62,this.side,0,e);else{let[d,c,f,p]=u;d.normalize(),i.pos.y>bv&&(d.y=Math.min(d.y,-.1)),i.thr=J(i.trim+(f-i.speed)*.0035,.12,1),i.speed>f+60?i.abCmd=!1:f-i.speed>130&&(i.abCmd=!0),i.steer(d.normalize(),c,e,p)}i.physics(e),i.pos.y=Math.max(i.pos.y,t.world.height(i.pos.x,i.pos.z)+25),this.weapons(t,e,n,s,h,o,l)}weapons(t,e,i,n,s,a,o){let l=this.j,h=this.style,u=i.sig*mh(i)*(i.ab?1.18:1),d=a<4200&&o>.86,c=13500*h.bvr*Math.min(1.1,.55+u*.5),f=a<Math.min(this.sight||1e9,c)&&o>.8,p=this.state===Yp&&this.leave<=0;if(this.locking=!1,s&&(d||f)&&p){if(this.lockT+=e*(this.dull||1),this.locking=!0,this.lockT>(d?2:3.6)&&(!n||t.shotGap<=0)&&this.wait<=0){let y=d&&l.n.srm>0?"srm":f&&a>2500&&l.n.lrm>0?"lrm":null;if(y){l.n[y]--,this.wait=h.bvr>1.3&&y==="lrm"?G(7,11):G(9,15),this.lockT=0,n&&(t.shotGap=t.gap);let m=t.fire(l,y.toUpperCase(),i,!1);y==="lrm"&&h.bvr>1&&(m.range*=h.bvr*1.15,m.life*=1.3),this.blue?m.friend=!0:ls[l.key]&&(m.mesh=y==="srm"?"PL10":"PL15"),h.high&&y==="lrm"&&a>6e3&&(this.leave=G(2.5,4.5),this.side=Re([-1,1]))}}}else this.lockT=Math.max(0,this.lockT-e*2);if(s&&a<1100&&o>.95&&!(this.blue&&!l.n.gun)&&p&&(this.trig=(this.trig??0)+e,this.burst-=e,this.trig>3.4&&(this.trig=0),this.trig<1&&this.burst<=0)){this.burst=.09;let y=.015,m=P().copy(i.pos).addScaledVector(i.vd,i.speed*(i.scale??1)*a/$p).sub(l.pos).normalize();m.dot(l.f)>.97&&t.bullet(l,m.add(Wu.set(G(-y,y),G(-y,y),G(-y,y))).normalize(),!1,n?null:i)}}};var Jp=150,qu=4e3,Tv=3e4,Ch={1:["\u5236\u7A7A\u6E05\u5834","SWEEP"],2:["\u96FB\u6230\u58D3\u5236","SEAD"],3:["\u98FD\u548C\u53CD\u8266","ALPHA"],4:["\u8B77\u885B\u9810\u8B66\u6A5F","DEFEND"]},Rh=class extends Vi{constructor(t){super("E2D"),this.S=t,this.H=t.hawkeye,this.name="E-2D",this.speed=Jp,this.hp=this.maxHp=150,this.sig=1.3,this.awacs=!0,this.cm=14,this.gap=0,this.a=0,this.cmd=null,this.alpha=null,this.guards=new Set,this.step(0),this.hot=0}get up(){return this.hp>0}step(t){this.a+=t*Jp/qu,this.pos.set(Math.sin(this.a)*qu,0,-Math.cos(this.a)*qu).add(this.H.mid);let e=this.a+Math.PI/2;this.vd.set(Math.sin(e),0,-Math.cos(e)),this.f.copy(this.vd)}hunters(){return this.S.G.jets.filter(t=>t.hp>0&&t.deck===void 0&&t.pilot.foe===this).sort((t,e)=>t.pos.distanceTo(this.pos)-e.pos.distanceTo(this.pos))}update(t){let e=this.S,i=e.G;if(!this.up){this.gone||(this.gone=!0,e.awacs.lost(),this.guards.clear(),this.cmd==="DEFEND"&&(this.cmd=null),i.say("E-2D \u88AB\u64CA\u843D\uFF0C\u8CC7\u6599\u93C8\u4E2D\u65B7\uFF0C\u53EA\u5269\u81EA\u5DF1\u7684\u96F7\u9054",!0),e.radio("E-2D\uFF1A\u5931\u53BB\u806F\u7D61"));return}this.step(t),this.gap-=t;let n=i.missiles.find(l=>l.target===this&&!l.lost&&!l.decoy&&l.pos.distanceTo(this.pos)<6500),s=this.hunters(),a=s[0]&&s[0].pos.distanceTo(this.pos);n&&this.gap<=0&&this.cm>0&&(this.cm--,this.gap=.8,i.decoy(this,n.kind!=="SRM")),(n||a<14e3)&&e.awacs.say("mayday");let o=i.jets.find(l=>l.key==="J31"&&l.hp>0&&l.deck===void 0&&!l.called&&Math.min(l.pos.distanceTo(this.pos),e.flying?l.pos.distanceTo(i.player.pos):1e9)<38e3);if(o&&(o.called=!0,e.awacs.say("stealth")),this.cmd==="DEFEND"){for(let l of this.guards)(!l.airborne||l.state==="RTB")&&this.guards.delete(l);this.hot=s.length?25:this.hot-t,(this.hot<=0||!this.guards.size)&&(this.cmd=null,this.guards.clear(),e.radio("E-2D\uFF1A\u5A01\u8105\u89E3\u9664\uFF0C\u8B77\u885B\u968A\u6B78\u968A"))}this.alpha&&this.volley()}order(t){let e=this.S,i=e.G,[n,s]=Ch[t],a=e.wings.filter(o=>o.airborne&&o.state!=="RTB");if(!(i.film||i.over)){if(!this.up)return i.say("E-2D \u5DF2\u5931\u806F\uFF0C\u7121\u6CD5\u4E0B\u9054\u6307\u4EE4",!0);if(i.audio.radio?.beep(1180,0,.05),i.audio.radio?.beep(1480,.06,.05),e.phase==="INBOUND")return i.say("\u9084\u6C92\u63A5\u8FD1\u6575\u8266\u968A\uFF0C\u5148\u5E36\u968A\u524D\u9032");if(s==="SWEEP"){let o=a.filter(l=>l.task==="AIR");if(!o.length)return i.say("\u76EE\u524D\u6C92\u6709\u5236\u7A7A\u968A\u53CB\u5728\u7A7A\u4E2D");this.set(s),e.radio(`\u5236\u7A7A\u6E05\u5834\uFF1A${o.length} \u67B6\u512A\u5148\u63A5\u6230\u6575\u6A5F`)}else if(s==="SEAD"){let o=a.filter(l=>l.jam);if(!o.length)return i.say("\u76EE\u524D\u6C92\u6709 EA-18G \u5728\u7A7A\u4E2D");this.set(s),(o.find(l=>l.jam.ready)||o[0]).jamNow(e),e.radio(`\u96FB\u6230\u58D3\u5236\uFF1A${o.length} \u67B6 EA-18G \u653B\u64CA\u96F7\u9054`),e.awacs.say("magnum")}else if(s==="ALPHA"){let o=this.loaded();if(!o.length)return i.say("\u6C92\u6709\u968A\u53CB\u9084\u5E36\u8457\u53CD\u8266\u6B66\u5668");this.set(s),this.alpha={t:e.clock,go:!1},e.awacs.cleared=!0,e.radio(`\u98FD\u548C\u53CD\u8266\uFF1A${o.length} \u67B6\u9032\u5165\u767C\u5C04\u4F4D\u7F6E`)}else{let o=h=>h.jet.pos.distanceTo(this.pos),l=a.filter(h=>h.jet.n.lrm+h.jet.n.srm>0&&h.kind!=="EA18G").sort((h,u)=>(u.task==="AIR")*3e4-(h.task==="AIR")*3e4+o(h)-o(u)).slice(0,3);if(!l.length)return i.say("\u6C92\u6709\u968A\u53CB\u80FD\u56DE\u9632");this.set(s),this.guards=new Set(l),this.hot=40,e.radio(`\u8B77\u885B\u9810\u8B66\u6A5F\uFF1A${l.map(h=>h.name.replace(" \u865F","")).join("\u3001")}`)}i.say(`\u6307\u4EE4 ${t}\uFF1A${n}`)}}set(t){let e=this.S;e.engaged||e.engage(),this.cmd=t,this.alpha=null,this.guards.clear(),e.order="ATTACK"}loaded(){return this.S.wings.filter(t=>t.airborne&&t.task==="SEA"&&t.jet.n.asm>0&&t.state!=="RTB")}volley(){let t=this.S,e=this.loaded(),i=this.alpha,n=e.filter(s=>s.set).length;if(!e.length){this.alpha=null,this.cmd==="ALPHA"&&(this.cmd=null);return}if(!i.go&&n&&(n===e.length||t.clock-(i.first??=t.clock)>28)){i.go=!0;for(let s of e)s.gap=G(0,.5);t.awacs.say("alpha"),t.G.say("\u53CD\u8266\u6B66\u5668\u9F4A\u5C04",!1)}}guard(t){let e=null,i=Tv;for(let n of this.S.G.jets){if(n.hp<=0||n.deck!==void 0)continue;let s=n.pos.distanceTo(this.pos)-(n.pilot.foe===this?25e3:0);s<i&&(i=s,e=n)}return e}post(t){let e=[...this.guards].indexOf(t),i=this.a*.6+e*2.1;return P(Math.sin(i)*5200,-400,-Math.cos(i)*5200).add(this.pos)}range(t){let e=this.S.G.player,i=e.c.radar*(this.S.G.subs.radar?.6:1);return t.isShip?i:i*J(Math.sqrt(t.sig),.6,1.1)*(t.key==="J31"?.5:1)}sees(t){return this.up||t.pos.distanceTo(this.S.G.player.pos)<this.range(t)||t.isShip&&t.radar?.state==="LOCK"}};var Av=[[/J-31s/g,"J thirty ones"],[/J-31/g,"J thirty one"],[/JSOW-C1/g,"jay sow C one"],[/JSOWs/g,"jay sows"],[/EA-18G/g,"E A eighteen G"]],Kp=[/\b(guy|davis|david|mark|christopher|eric|roger|steffan|daniel|alex|fred|aaron|arthur)\b/i,/male/i],kr=class{constructor(t){this.audio=t,this.on=!1,this.s=typeof speechSynthesis>"u"||typeof SpeechSynthesisUtterance>"u"?null:speechSynthesis,this.s&&(this.find(),this.s.addEventListener?.("voiceschanged",()=>this.find()))}find(){let t=this.s.getVoices().filter(n=>/^en/i.test(n.lang)),e=t.filter(n=>/US/i.test(n.lang)),i=n=>n.find(s=>Kp[0].test(s.name))||n.find(s=>Kp[1].test(s.name)&&!/female/i.test(s.name));this.voice=i(e)||i(t)||e[0]||t[0]||null}get works(){return!!this.voice}unlock(){if(this.s&&!this.open){this.open=!0;let t=new SpeechSynthesisUtterance(" ");t.volume=0,this.s.speak(t)}}static(){let t=this.audio.c,e=t.sampleRate,i=t.createBuffer(1,e,e),n=i.getChannelData(0);for(let s=0;s<e;s++)n[s]=(Math.random()*2-1)*(.6+.4*Math.sin(s*.0021)*Math.sin(s*37e-5));return i}noise(t){let e=this.audio.c;this.buf??=this.static();let i=e.createBufferSource(),n=e.createBiquadFilter(),s=e.createGain();return i.buffer=this.buf,i.loop=!0,n.type="bandpass",n.frequency.value=1700,n.Q.value=.8,s.gain.value=t,i.connect(n),n.connect(s),s.connect(this.audio.out),i.start(),{s:i,g:s}}beep(t,e=0,i=.07,n=.16){let s=this.audio.c;if(!s||s.state!=="running")return;let a=s.currentTime+e,o=s.createOscillator(),l=s.createGain();o.type="square",o.frequency.value=t,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(n*.5,a+.006),l.gain.setValueAtTime(n*.5,a+i-.01),l.gain.linearRampToValueAtTime(0,a+i),o.connect(l),l.connect(this.audio.out),o.start(a),o.stop(a+i+.02)}say(t,e){if(this.stop(),!this.works||!this.audio.volume)return!1;let i=this.audio.c;i?.state==="running"&&(this.beep(1320),this.beep(990,.075,.05,.1),this.bed=this.noise(.055),this.audio.until=i.currentTime+20);for(let[o,l]of Av)t=t.replace(o,l);let s=this.u=new SpeechSynthesisUtterance(t);s.voice=this.voice,s.lang=this.voice.lang,s.rate=1.18,s.pitch=.72,s.volume=Math.min(1,this.audio.volume);let a=()=>{this.u===s&&(this.u=null,this.tail(),e?.())};return s.onend=s.onerror=a,this.s.speak(s),!0}tail(){let t=this.audio.c,e=this.bed;if(this.bed=null,!e)return;this.audio.until=0;let i=t.currentTime;e.g.gain.setValueAtTime(.16,i),e.g.gain.setTargetAtTime(0,i+.06,.025),e.s.stop(i+.25),this.beep(880,0,.045,.1)}stop(){this.u&&(this.u=null,this.s.cancel()),this.tail()}};var Ph={DECK:"\u98DB\u884C\u7532\u677F",HAWK:"Overlord",CAPT:"\u8266\u9577",GHOST:"\u58D3\u5236\u7DE8\u968A",HAMMER:"\u653B\u64CA\u9577\u6A5F",PILOT:"\u5236\u7A7A\u7D44"},$a={f_deck:["DECK","Overlord\uFF0C\u51C6\u8A31\u8D77\u98DB\u3002"],f_air:["HAWK","Overlord \u5C31\u4F4D\uFF0C\u96F7\u9054\u958B\u59CB\u641C\u7D22\u3002"],f_new:["HAWK","\u767C\u73FE\u65B0\u76EE\u6A19\uFF0C\u7A0D\u5019\u3002"],f_group:["HAWK","\u6C34\u9762\u8266\u968A\uFF1A\u4E00\u8258\u822A\u6BCD\uFF0C\u516D\u8258\u8B77\u822A\u8266\u3002"],f_fleet:["HAWK","\u662F\u5C71\u6771\u8266\uFF0C\u6574\u500B\u8266\u968A\u6B63\u671D\u6211\u5011\u99DB\u4F86\u3002"],f_j15:["HAWK","\u56DB\u67B6\u6BB2-15 \u885D\u8457\u6211\u65B9\u8266\u968A\u4F86\uFF0C\u4ED6\u5011\u767C\u5C04\u4E86\uFF01"],f_vampire:["HAWK","\u53CD\u8266\u98DB\u5F48\u4F86\u8972\uFF01\u56DB\u679A\uFF0C\u8CBC\u8457\u6D77\u9762\uFF01"],f_brace:["CAPT","\u5168\u54E1\u6293\u7DCA\uFF0C\u6E96\u5099\u627F\u53D7\u649E\u64CA\uFF01"],f_alarm:["CAPT","\u9A45\u9010\u8266\u4E2D\u5F48\uFF01\u5168\u54E1\u6230\u9B25\u90E8\u7F72\uFF0C\u5169\u500B\u7DE8\u968A\u7ACB\u5373\u51FA\u64CA\uFF01"],f_wing1:["DECK","\u4E09\u865F\u5F48\u5C04\u5668\uFF0C\u767C\u5C04\uFF01"],f_wing2:["DECK","\u4E8C\u865F\u5F48\u5C04\u5668\uFF0C\u767C\u5C04\uFF01"],launch:["CAPT","\u6240\u6709\u6230\u6A5F\u8D77\u98DB\uFF0C\u5411\u9577\u6A5F\u96C6\u5408\u3002"],heading:["HAWK","\u653B\u64CA\u9577\u6A5F\uFF0C\u822A\u5411 {h}\uFF0C\u6575\u8266\u968A\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],bandits:["HAWK","\u6575\u6A5F\uFF01\u6BB2-15 \u6B63\u5F9E\u5C71\u6771\u8266\u8D77\u98DB\uFF0C\u4FDD\u6301\u7DE8\u968A\u3002"],weapons:["HAWK","\u6240\u6709\u7DE8\u968A\u89E3\u6563\uFF0C\u81EA\u7531\u958B\u706B\uFF01"],ghost_go:["HAWK","\u58D3\u5236\u7DE8\u968A\uFF0C\u6253\u6389\u6575\u8266\u96F7\u9054\u3002\u53CD\u8266\u7DE8\u968A\u5148\u7B49\u5F85\u3002"],hammer_go:["HAWK","\u6575\u8266\u96F7\u9054\u6B63\u5728\u5931\u6548\uFF0C\u53CD\u8266\u7DE8\u968A\uFF0C\u524D\u9032\u767C\u5C04\uFF01"],carrier_go:["HAWK","\u5C71\u6771\u8266\u8D77\u706B\u4E86\uFF0C\u6240\u6709\u6230\u6A5F\u96C6\u4E2D\u653B\u64CA\u822A\u6BCD\uFF01"],sky_clear:["HAWK","\u7A7A\u4E2D\u5DF2\u7121\u6575\u6A5F\uFF0C\u5168\u529B\u653B\u64CA\u6575\u8266\u3002"],jam_now:["HAWK","\u5486\u54EE\u8005\uFF0C\u73FE\u5728\u958B\u555F\u96FB\u6230\u5E72\u64FE\u3002"],jam_on:["HAWK","\u5E72\u64FE\u751F\u6548\uFF0C\u8D81\u73FE\u5728\u9032\u653B\uFF01"],ship_next:["HAWK","\u4E0B\u4E00\u500B\u76EE\u6A19\u662F\u6575\u8266\uFF0C\u822A\u5411 {h}\uFF0C\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],help_wing:["HAWK","\u50DA\u6A5F\u9700\u8981\u652F\u63F4\uFF0C\u6575\u6A5F\u5728\u822A\u5411 {h}\uFF0C\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],rearm:["HAWK","\u4F60\u7684\u98DB\u5F48\u7528\u5B8C\u4E86\uFF0C\u8FD4\u56DE\u822A\u6BCD\u88DC\u5F48\u3002"],on_you:["HAWK","\u6575\u6A5F\u76EF\u4E0A\u4F60\u4E86\uFF01\u65B9\u4F4D {h}\uFF0C\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],break:["HAWK","\u98DB\u5F48\u4F86\u8972\uFF01\u6025\u8F49\uFF0C\u653E\u5E72\u64FE\u5F48\uFF01"],locked:["HAWK","\u6575\u8266\u9396\u5B9A\u4F60\u4E86\uFF0C\u5FEB\u964D\u4F4E\u9AD8\u5EA6\uFF01"],radar_down:["HAWK","\u547D\u4E2D\uFF0C\u90A3\u8258\u8239\u7684\u96F7\u9054\u5931\u6548\u4E86\u3002"],ship_down:["HAWK","\u4E00\u8258\u6575\u8266\u6B63\u5728\u4E0B\u6C89\uFF01"],splash:["PILOT","\u64CA\u843D\u4E00\u67B6\u6575\u6A5F\uFF0C\u6F02\u4EAE\uFF01","Splash one bandit! Good kill, good kill!"],lost_one:["HAWK","\u6211\u5011\u640D\u5931\u4E00\u67B6\uFF0C\u63D0\u9AD8\u8B66\u89BA\u3002"],raid:["HAWK","\u6BB2-15 \u885D\u5411\u6211\u65B9\u8266\u968A\uFF01\u5236\u7A7A\u7D44\u6514\u622A\uFF01\u65B9\u4F4D {h}\uFF0C\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],vampire:["HAWK","\u53CD\u8266\u98DB\u5F48\u6B63\u98DB\u5411\u6211\u65B9\u8266\u968A\uFF01"],raid_over:["HAWK","\u98DB\u5F48\u5168\u6578\u6514\u4E0B\uFF0C\u8266\u968A\u5B89\u5168\u3002"],carrier_hit:["CAPT","\u6211\u8266\u4E2D\u5F48\uFF01\u640D\u7BA1\u968A\u7ACB\u5373\u51FA\u52D5\uFF01"],escort_hit:["CAPT","\u6211\u65B9\u8B77\u822A\u8266\u4E2D\u5F48\uFF01"],won:["HAWK","\u5C71\u6771\u8266\u6B63\u5728\u6C89\u6C92\uFF01\u4EFB\u52D9\u5B8C\u6210\uFF0C\u8FD4\u822A\u3002"],stealth:["HAWK","\u7A81\u7136\u51FA\u73FE\u6575\u6A5F\uFF01\u533F\u8E64\u6A5F\u6BB2-31\uFF0C\u6B63\u671D\u6211\u65B9\u885D\u4F86\uFF01","Overlord to Vipers, pop-up group! Stealth contacts, J-31s, bearing hot!"],mayday:["HAWK","\u9810\u8B66\u6A5F\u906D\u5230\u653B\u64CA\uFF0C\u8ACB\u6C42\u6230\u6A5F\u7ACB\u5373\u63A9\u8B77\uFF01","Mayday, Mayday! Overlord is taking fire, request immediate fighter cover!"],magnum:["GHOST","\u53CD\u8F3B\u5C04\u98DB\u5F48\u767C\u5C04\uFF01\u5486\u54EE\u8005\u653B\u64CA\u6575\u65B9\u96F7\u9054\uFF0C\u5E72\u64FE\u958B\u555F\uFF01","Magnum! Magnum! EA-18G engaging enemy radar emitters, jamming active!"],alpha:["HAMMER","\u5168\u9AD4\u9F4A\u5C04\uFF01\u9B5A\u53C9\u8207\u6ED1\u7FD4\u70B8\u5F48\u98DB\u5411\u6575\u65B9\u822A\u6BCD\uFF01","All strike elements, Vampires away! Harpoons and JSOWs inbound on enemy carrier!"],retask:["HAWK","\u8CC7\u6599\u93C8\u66F4\u65B0\uFF1A\u6ED1\u7FD4\u70B8\u5F48\u6539\u653B\u64CA\u6575\u65B9\u822A\u6BCD\u3002","Overlord datalink update: JSOW-C1 re-tasked to primary carrier target."],retask2:["HAWK","\u8CC7\u6599\u93C8\u66F4\u65B0\uFF1A\u6ED1\u7FD4\u70B8\u5F48\u6539\u653B\u64CA\u4E0B\u4E00\u8258\u6575\u8266\u3002","Overlord datalink update: JSOW-C1 re-tasked to the next ship."],shack:["HAMMER","\u76F4\u63A5\u547D\u4E2D\u6575\u65B9\u822A\u6BCD\u7532\u677F\uFF01\u6575\u6A5F\u505C\u6B62\u8D77\u98DB\uFF01","Shack! Direct hit on enemy carrier flight deck! Enemy air operations suspended!"],sam:["HAWK","\u6575\u8266\u96F7\u9054\u9396\u5B9A\uFF0C\u9632\u7A7A\u98DB\u5F48\u767C\u5C04\uFF01\u7ACB\u523B\u8CBC\u6D77\u98DB\u884C\uFF01","Warning, cruiser radar spike! Sam launch! Drop to the deck!"]},Rv=["zero","one","two","three","four","five","six","seven","eight","niner"],Zp=(r,t=1)=>[...String(r).padStart(t,"0")].map(e=>Rv[e]),Xu=class{constructor(t){this.audio=t,this.radio=t.radio??=new kr(t),this.now=null,this.wait=0}get busy(){return!!this.now||this.wait>0}speak(t,e,i){let[n,s,a]=$a[t];if(a){this.stop();let h=this.now={key:t,who:n,text:s,en:a,left:1.2+a.length*.078};if(this.radio.say(a,()=>{this.now===h&&(h.left=Math.min(h.left,.3))})){h.left+=2.5;return}let u=ae.voice.clips[t];u&&(this.audio.speak([u]),h.left=u[1]+.35);return}this.radio.stop();let o=[t],l=ae.voice.clips;if(e!==void 0){let h=Math.round(e)%360,u=Math.max(1,Math.round(i));o.push(...Zp(h,3),t==="heading"?"enemy_at":"range",...Zp(u),"km"),s=s.replace("{h}",String(h).padStart(3,"0")).replace("{d}",u)}this.audio.speak(o.map(h=>l[h])),this.now={key:t,who:n,text:s,left:o.reduce((h,u)=>h+l[u][1],0)+.35},this.wait=0}stop(){this.radio.stop(),this.audio.hush(),this.now=null,this.wait=0}update(t){this.now?(this.now.left-=t)<=0&&(this.now=null,this.wait=.45):this.wait=Math.max(0,this.wait-t)}},Br={won:[10,20,999],break:[9,2,16],vampire:[8,8,30],raid:[8,10,30],carrier_hit:[8,6,25],weapons:[8,8,999],bandits:[8,8,999],locked:[7,3,28],on_you:[7,4,40],escort_hit:[7,7,25],launch:[7,10,999],carrier_go:[6,25,999],hammer_go:[6,25,999],ghost_go:[6,12,999],ship_down:[6,9,14],raid_over:[5,8,30],rearm:[5,25,90],jam_now:[5,6,75],sky_clear:[4,12,150],radar_down:[4,5,22],splash:[6,5,9],stealth:[8,12,45],mayday:[9,6,30],magnum:[9,6,6],alpha:[9,6,6],retask:[7,8,15],retask2:[7,8,15],shack:[9,9,20],sam:[9,4,25],lost_one:[4,7,35],jam_on:[3,5,70],heading:[2,6,20],ship_next:[1,5,30],help_wing:[1,5,30]},jp=17,Ih=class{constructor(t){this.S=t,this.voice=new Xu(t.G.audio),this.queue=new Map,this.last={},this.t=this.quiet=0,this.focus=this.cleared=!1,this.up=0,this.was={out:0,splash:0,lost:0,sunk:0,jam:!1},this.said=[]}lost(){this.off=!0,this.voice.stop();for(let t of[...this.queue.keys()])$a[t][0]==="HAWK"&&this.queue.delete(t)}say(t,e){this.off&&t!=="won"&&$a[t][0]==="HAWK"||this.t-(this.last[t]??-1e9)>=Br[t][2]&&!this.queue.has(t)&&this.queue.set(t,[this.t,e])}_speak(t,e){if(this.last[t]=this.t,this.quiet=0,this.said.push([Math.round(this.t),t]),!e)return this.voice.speak(t);let i=e(),n=this.S.flying?this.S.G.player.pos:this.S.G.base,s=i.x-n.x,a=i.z-n.z;this.voice.speak(t,(Math.atan2(s,-a)*57.296+360)%360,Math.hypot(s,a)/1e3)}update(t){this.t+=t,this.voice.update(t),this._watch();for(let[e,[i]]of this.queue)this.t-i>Br[e][1]&&this.queue.delete(e);if(this.queue.size){let[e,[,i]]=[...this.queue].reduce((a,o)=>Br[o[0]][0]>Br[a[0]][0]?o:a),n=Br[e][0],s=this.voice.now;(s?n>=8&&Br[s.key][0]<=4:this.voice.wait<=0||n>=9)&&(this.queue.delete(e),this._speak(e,i))}else!this.voice.busy&&(this.quiet+=t)>jp&&(this.quiet=jp-5,this._picture())}_watch(){let t=this.S,e=t.G,i=e.player,n=this.was,[s,a]=t.radars(),o=t.ships.filter(c=>c.out&&c.c.radar).length,l=t.ships[0],h=t.sources().length>0;o>n.out&&this.say("radar_down"),n.out=o;let u=t.splashes+t.flightKills;if(u>n.splash&&this.say("splash"),n.splash=u,t.lost>n.lost&&this.say("lost_one"),n.lost=t.lost,t.sunk>n.sunk&&l.hp>0&&this.say("ship_down"),n.sunk=t.sunk,l.hp<=0){for(let c of[...this.queue.keys()])c!=="won"&&this.queue.delete(c);return this.say("won")}if(h&&!n.jam&&t.engaged&&this.say("jam_on"),n.jam=h,!t.engaged||(!this.cleared&&(s<=a>>1||o>=2)&&(this.cleared=!0,this.say("hammer_go")),!this.focus&&l.hp<l.maxHp*.55&&(this.focus=!0,this.say("carrier_go")),this.up=Math.max(this.up,e.jets.filter(c=>c.deck===void 0).length),this.up&&!e.jets.length&&this.say("sky_clear"),!t.flying))return;e.incoming?.some(c=>c.pos.distanceTo(i.pos)<14e3)&&this.say("break"),e.shipState==="LOCK"&&this.say("locked");let d=e.jets.find(c=>c.deck===void 0&&c.pilot.foe===i&&c.pos.distanceTo(i.pos)<16e3);d&&this.say("on_you",()=>d.pos),i.n.lrm+i.n.srm+i.n.asm<=0&&!e.trip.phase&&this.say("rearm"),e.key==="EA18G"&&t.jammer.ready&&!h&&i.pos.distanceTo(t.guide)<58e3&&this.say("jam_now")}_picture(){let t=this.S,e=t.G,i=e.player;if(!t.flying||e.trip.phase)return;if(!t.engaged)return this.say("heading",()=>t.guide);let n=e.jets.filter(s=>s.deck===void 0).sort((s,a)=>s.pos.distanceTo(i.pos)-a.pos.distanceTo(i.pos));if(n.length&&i.n.lrm+i.n.srm>0&&(i.n.asm<=0||Math.random()<.4))this.say("help_wing",()=>n[0].pos);else if(i.n.asm>0&&t.alive.length){let s=t.shipT||t.ships[0];this.say("ship_next",()=>s.pos)}}};var Cv=[6,14],Iv=[95,130],Pv=4,Lv=58e3,Dv=45,Yu=r=>Object.assign(r,{top:430,life:240,range:8e4,dmg:Dv,name:"\u9DF9\u64CA-83",mesh:"ASM"}),Lh=class extends Vi{constructor(t,e,i,n,s,a,o){super(t),this.pos.set(e,0,-i),this.face(P(Math.sin(n),0,-Math.cos(n))),this.speed=0,this.len=s,this.k=s/155,this.hp=this.maxHp=a,this.name=o,this.isShip=this.big=this.own=!0}},Dh=class{constructor(t){this.S=t;let e=t.outward,i=Math.atan2(e.x,-e.z)+1.257;this.escorts=fs.map(n=>Object.assign(new Lh(n.key,...n.at,i,n.len,n.hp,n.name),{beam:n.beam,deck:n.deck,guns:n.guns,full:n.full})),this.carrier=new Lh("CARRIER",0,0,0,320,360,"\u6211\u65B9\u822A\u6BCD"),this.carrier.beam=19,this.carrier.deck=17,this.guns=new ds(t.G.world,null,this.escorts),this.guns.wear=(n,s)=>t.G.hurt(n,s,"CIWS"),this.guns.follow(),this.next=null,this.left=Pv,this.live=[],this.hits=0}dispose(){this.guns.dispose()}get ships(){return[...this.escorts.filter(t=>t.hp>0),this.carrier]}firstHit(){let t=this.escorts[0];t.hp=Math.min(t.hp,t.maxHp*.55),t.burns?.length||(t.burns=[[-4,9,8]])}start(){let t=this.S,e=t.G,i=e.jets.filter(n=>n.deck===void 0&&n.hp>n.maxHp*.5&&n.key!=="J31"&&!n.pilot.raid).sort((n,s)=>n.pos.distanceTo(e.base)-s.pos.distanceTo(e.base)).slice(0,2);if(!i.length)return!1;for(let n of i)n.pilot.raid={n:2,gap:G(0,.6)},n.maxHp=n.hp*=1.7;return t.awacs.say("raid",()=>i[0].pos),!0}way(t,e){let i=t.j,n=P().copy(this.S.G.base).sub(i.pos).setY(0),s=n.length();return n.divideScalar(s||1),n.y=J((4200-i.pos.y)/7e3,-.25,.25),s<Lv&&(t.raid.gap-=e)<=0&&i.f.dot(n)>.9&&(this.fire(i),t.raid.gap=1.1,--t.raid.n<=0&&(t.raid=null)),n}fire(t){let e=this.ships,i=Yu(this.S.G.fire(t,"SSM",e[Math.random()*(e.length-.2)|0],!1));i.speed=330,this.live.push(i),this.S.G.audio.at("asm_launch",t.pos),this.S.awacs.say("vampire")}update(t){let e=this.S,i=e.G,n=i.base;if(e.engaged&&this.left>0&&e.ships[0].hp>0&&(this.next??=G(...Cv),(this.next-=t)<=0&&(this.start()?(this.left--,this.next=G(...Iv)):this.next=8)),this.live.length){for(let s of this.live)!s.dead&&s.target.hp<=0&&(s.target=this.carrier);this.live=this.live.filter(s=>!s.dead&&s.hp>0),!this.live.length&&!i.jets.some(s=>s.pilot.raid)&&(this.hits||e.awacs.say("raid_over"),this.hits=0)}this.guns.follow();for(let s of this.guns.update(t,this.live.filter(a=>a.pos.distanceTo(n)<5e3),[],i.jets.filter(a=>a.pos.distanceTo(n)<5e3),(a,o)=>i.audio.at(a,o,.9)))s.hp=0,s.dead=1,i.world.blast(s.pos,.9)}hit(t,e){let i=this.S.G,n=Math.max(0,t.hp-e.dmg)/t.maxHp;this.hits++,this.S.awacs.say(t===this.carrier?"carrier_hit":"escort_hit"),i.say(n>0?`${t===this.carrier?"":"\u6211\u65B9"}${t.name}\u4E2D\u5F48\uFF0C\u5269 ${Math.round(n*100)}%`:`\u6211\u65B9${t.name}\u6C89\u6C92`,!0),t===this.carrier&&n<=0&&(i.world.blast(t.pos,4,!0),i.end(!1,"\u6211\u65B9\u822A\u6BCD\u88AB\u64CA\u6C89"))}};var $u=[3.306,.954,2.719],Nv=[0,3.432,-2.826],Fv=2.26,Uv=9e3,Ju=4e3,Ov=7600,kv=150,em=(r,t,e=0,i=0)=>r.setFromEuler(new Qe(e,-t,-i,"YXZ")),Ja=(r,t,e,i,n=P())=>{let s=Math.cos(r.chi),a=Math.sin(r.chi);return n.set(r.x+t*s+i*a,r.y+e,-(r.n-t*a+i*s))},Bv={3:[[-23,10],[-31.5,108]],2:[[-5,102],[-7,203]]};function Ku(r,t){let[e,i]=Bv[r];return{x:e[0],n:e[1],y:t,chi:Math.atan2(i[0]-e[0],i[1]-e[1]),len:Math.hypot(i[0]-e[0],i[1]-e[1])}}var Hr=class{constructor(t,e,i){this.world=t,this.mid=P().copy(e).setY(Ov).addScaledVector(i,Uv),this.g=new ee,this.props=[],this.t=0,t.scene.add(this.g),this.g.visible=!1;let n=async(a,o)=>{for(let l of await xi(a)){let h=new Bt(l.geo,l.mat);h.castShadow=l.kind!==2,o.add(h)}},s=a=>{let o=new ee;return o.position.set(a[0],a[1],-a[2]),this.g.add(o),o};n("E2D",this.g),n("E2DDOME",this.dome=s(Nv));for(let a of[1,-1]){let o=s([a*$u[0],$u[1],$u[2]]);this.props.push(o),n("E2DPROP",o)}n("E2DGEAR",this.gear=s([0,0,0])),this.gear.visible=!1}orbit(t){let e=t*kv/Ju;return{p:P(Math.sin(e)*Ju,0,-Math.cos(e)*Ju).add(this.mid),chi:e+Math.PI/2}}show(t,e,i,n,s,a){let o=this.g;o.position.copy(t),em(o.quaternion,e,i,n),this.dome.rotation.y=-a*.63;for(let l of this.props)l.rotation.z=-a*23;this.gear.visible=s}station(t){let{p:e,chi:i}=this.orbit(t);this.g.visible=e.distanceTo(this.world.cam.position)<9e3,this.g.visible&&this.show(e,i,0,.209,!1,t)}dispose(){this.world.scene.remove(this.g)}},zr=[["DECK",7,[[.7,"f_deck"]]],["AIR",5.5,[[.5,"f_air"]]],["SCOPE",8,[[1.2,"f_new"],[4.4,"f_group"]]],["FLEET",6.5,[[.5,"f_fleet"]]],["J15",7,[[.6,"f_j15"]]],["VAMPIRE",5.5,[[.3,"f_vampire"]]],["IMPACT",8.5,[[.2,"f_brace"]]],["ALARM",7.5,[[1,"f_alarm"]]],["WING1",6,[[.5,"f_wing1"]]],["WING2",5.5,[[.5,"f_wing2"]]]],Ka=290,Qp=[[0,0,0],[-27,-2,-24],[27,3,-24],[54,5,-48]],zv=2.2,Za=2.6,tm=2.4,Nh=class{constructor(t){this.G=t,this.S=t.strike,this.i=0,this.t=0,this.found=[],this.cat=Ku(2,t.site.y);let e=P().copy(this.S.guide).sub(t.base);this.bearing=Math.atan2(e.x,-e.z),this.km=Math.hypot(e.x,e.z)/1e3,this.heard=[],this.voice=this.S.awacs.voice,this.flight=[],this.ship=this.S.raid.escorts[0],this.way=P().copy(this.ship.pos).sub(this.S.guide).setY(0).normalize(),this.side=P(-this.way.z,0,this.way.x),this.jets=Qp.map(()=>{let i=new bn("J15");return i.gear=0,i}),this.fly(),this.enter()}get name(){return zr[this.i][0]}get hidesPlayer(){return this.i<7}play(t,e=.8){let i=this.G.audio.play(t,e);i&&this.heard.push(i)}enter(){let t=this.name;this.cues=[...zr[this.i][2]],this.line=null,this.flight=[],t==="DECK"?this.play("hawkeye"):t==="VAMPIRE"?this.flight=[[0,0],[-17,26],[-36,58],[15,82]].map(([e,i])=>this.missile(e,i-11500)):t==="IMPACT"?(this.flight=[this.missile(-34,-Ka*3.5),this.missile(10,-Ka*4.4)],this.flight[0].stops=!0):t==="ALARM"?this.play("klaxon"):t[0]==="W"&&(this.wing=this.S.nextToLaunch(),this.wing?.launch(t==="WING1"?3:2,this.S))}fly(){let t=this.t;this.jets.forEach((e,i)=>{let[n,s,a]=Qp[i],o=Math.sin(t*.9+i*1.7);e.pos.copy(this.G.base).setY(1500+s+.5*Math.cos(t*.7+i)).addScaledVector(this.way,a-47e3+245*t).addScaledVector(this.side,n+.6*o),em(e.q,Math.atan2(this.way.x,-this.way.z),0,.028*o),e.axes(),e.vd.copy(this.way),e.speed=480,e.burn=0})}missile(t,e){let i=Yu(new Os("SSM",P().copy(this.ship.pos).setY(9).addScaledVector(this.way,e).addScaledVector(this.side,t),this.way,this.ship,!1));return i.q.setFromUnitVectors(P(0,0,-1),this.way),i.age=20,i.speed=Ka,i}attack(t){let e=this.name,i=this.G,n=i.world;if(e==="J15")this.fly(),this.jets.forEach((s,a)=>{let o=this.flight[a]??=Object.assign(this.missile(0,0),{age:0,speed:245,fall:0});if(this.t<2.5+.42*a){o.pos.set(0,-1.45,1).applyQuaternion(s.q).add(s.pos);return}!o.age&&!(a&1)&&this.play("asm_launch",.9),o.age+=t,o.age<.55?o.fall=Math.min(26,o.fall+9.81*t):(o.fall*=Math.exp(-1.1*t),o.speed+=62*t),o.pos.addScaledVector(o.f,o.speed*t),o.pos.y-=o.fall*t});else for(let s of this.flight)s.age+=t,s.pos.addScaledVector(s.f,Ka*t),i.fx.spray(s.pos,Ka*t,s);for(let s of this.flight)if(s.age>.55&&(n.glow(P().copy(s.pos).addScaledVector(s.f,-2.4),.9,3.4,2,1,2.6),e==="J15"))for(let a=0;a<2;a++)n.puff(P().copy(s.pos).addScaledVector(s.f,-4-5*a),P(G(-1,1),G(-1,1),G(-1,1)),2.6,[.86,.87,.9],.42,.8,4.6);if(e==="IMPACT"){for(let s of this.S.raid.guns.update(t,this.flight,[],[],(a,o)=>i.audio.at(a,o,.9)))s.hp=1;this.flight=this.flight.filter(s=>{let a=P().copy(this.ship.pos).sub(s.pos).dot(s.f);return s.stops&&a<150?(n.blast(s.pos,1.1),this.play("blast_near_0",.7),!1):!s.stops&&a<9?(i.fx.hit(this.ship,s),this.play("ship_hit",1),this.struck=this.t,!1):!0})}}seenAt(t){let e=P().copy(t.pos).sub(this.G.base),i=(Math.atan2(e.x,-e.z)+6.2832)%6.2832;return(i+(i<.8?6.2832:0))/tm+.1}update(t){for(this.t+=t,this.voice.update(t);this.cues.length&&this.t>=this.cues[0][0];)this.line=this.cues.shift()[1],this.voice.speak(this.line);if(this.attack(t),this.G.fx.update(t),this.name[0]==="W"){for(let e of this.S.wings)e.state==="LAUNCH"&&e.update(t,this.S);this.wing&&this.wing.run>1.5&&!this.wing.lit&&(this.wing.lit=!0,this.play("burner_light",1))}else this.name==="SCOPE"&&this.S.ships.forEach((e,i)=>{!this.found.some(n=>n.k===i)&&this.t>this.seenAt(e)&&(this.play("lock_seeking",.4),this.found.push({k:i,t:this.t}))});this.t>=zr[this.i][1]&&(this.t=0,++this.i>=zr.length?(this.i--,this.end()):this.enter())}end(){if(!this.done){this.done=!0;for(let t of this.heard)try{t.stop()}catch{}this.voice.stop(),this.flight=[],this.S.raid.guns.rounds=[],this.S.hawkeye.g.visible=!1,this.G.film=null,this.G.cut=.35,this.S.openingDone()}}get noise(){let t=this.name,e=this.wing;return t==="DECK"?[.35,0]:t==="AIR"?[.3,0]:t[0]==="W"&&e?[1,e.jet.burn*J(1.4-e.jet.pos.distanceTo(this.G.world.cam.position)/500,0,1)]:[0,0]}_e2d(){if(this.name==="AIR"){let o=this.S.hawkeye.orbit(this.t);return[o.p,o.chi,0,.209,!1]}let t=this.cat,e=Math.max(0,this.t-zv),i=2*t.len/Za**2,n=Math.min(e,Za),s=.5*i*n*n,a=0;if(e>Za){let o=e-Za;s+=i*n*o,a=2.2*o*o}return[Ja(t,0,Fv+a,s),t.chi,.157*Ue((e-Za+.1)/1.4),0,!0]}camera(t){let e=this.name,i=this.t/zr[this.i][1],n=this.G,s=n.site.y,a,o;if(e==="DECK")a=Ja(this.cat,-17,2.4,40),o=this._e2d()[0].add(P(0,.8,0));else if(e==="AIR"){let[l,h]=this._e2d(),u=h+(150-95*i)/57.3,d=30-5*i;a=P(Math.sin(u)*d,6.5-5*i,-Math.cos(u)*d).add(l),o=l.clone().add(P(0,.8,0))}else if(e==="SCOPE"||e==="FLEET"){let l=this.S.ships[0],h=l.f,u=P(-h.z,0,h.x);a=P().copy(l.pos).addScaledVector(h,330-70*i).addScaledVector(u,150-40*i).setY(34+16*i),o=P().copy(l.pos).addScaledVector(h,40).setY(22)}else if(e==="J15"){let l=this.jets[0].pos,h=Ue((this.t-3)/2.5);a=P().copy(l).addScaledVector(this.way,62-26*i).addScaledVector(this.side,-30-4*i).add(P(0,9-11*i,0)),o=P().copy(l).addScaledVector(this.side,9).addScaledVector(this.way,24*h-16).add(P(0,-2.5*i,0))}else if(e==="VAMPIRE"){let l=this.flight[0].pos;a=P().copy(l).addScaledVector(this.way,12*i-30).addScaledVector(this.side,15+3*i).add(P(0,5-2*i,0)),o=P().copy(l).addScaledVector(this.way,34).add(P(0,.4,0))}else if(e==="IMPACT"){let l=this.ship.pos,h=this.struck===void 0?0:.8*Math.exp(-2.4*(this.t-this.struck));a=P().copy(l).addScaledVector(this.way,24*i-225).addScaledVector(this.side,112-10*i).add(P(h*Math.sin(this.t*47),17+9*i+h*Math.sin(this.t*39),0)),o=P().copy(l).addScaledVector(this.way,-20).add(P(0,14,0))}else if(e==="ALARM")a=P(-34+10*i,s+13-7.5*i,-(104+26*i)),o=P(9,s+5+3*(1-i),-40);else{let l=this.wing,h=l.cat,u=P().copy(l.jet.pos);e==="WING1"?(a=Ja(h,11.5,2.2,27),o=u.setY(u.y+.3)):(a=Ja(h,7.5,6.2,-23+6*i),o=u.add(P(Math.sin(h.chi)*6,1,-Math.cos(h.chi)*6)))}t.position.copy(a),t.up.set(0,1,0),t.lookAt(o),t.near=1,(Math.abs(t.fov-52)>.05||t.userData.n!==1)&&(t.fov=52,t.userData.n=1,t.updateProjectionMatrix())}scene(t,e){let i=this.S.hawkeye,n=this.name,s=this.cat,a=this.G.world;if(i.g.visible=this.i<2,this.i<2&&i.show(...this._e2d(),this.t),!(n!=="DECK"||!e)&&(e.put("CREW:yellow:"+(this.t>1.5?"point":"up"),s,-14.5,0,12,Math.PI/2),e.put("CREW:green:kneel",s,-13.4,0,6,Math.PI/2),this.t<4.6))for(let o=0;o<2;o++)Math.random()<t*45&&a.puff(Ja(s,G(-.4,.4),.1,G(0,16)),P(G(-1,1),1.6,G(-1,1)),1.7,[.9,.9,.92],.3,.4,2.8,0,.5)}draw(t){let e=t.x,{w:i,h:n,safe:s}=t,a=Math.max(38,n*.115),[o,l]=zr[this.i];if(e.lineWidth=1,o==="SCOPE"&&this._scope(t),e.fillStyle="#000",e.fillRect(0,0,i,a),e.fillRect(0,n-a,i,a),this.line){let[u,d]=$a[this.line],c=Ph[u],f=n-a/2-s.b*.3,p=15;e.font=`700 ${p}px B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`;let y=e.measureText(c).width,m=e.measureText(d).width,g=(i-y-m-16)/2;t.text(c,g,f,p,"#ffc65c","left"),t.text(d,g+y+16,f,p,"#eef2f4","left")}let h=Math.max(1-this.t/.3,1-(l-this.t)/.25,0);h>0&&(e.fillStyle=`rgba(0,0,0,${Math.min(1,h)})`,e.fillRect(0,0,i,n))}_scope(t){let e=t.x,{w:i,h:n}=t,s=n*.335,a=i*.3,o=n*.5,l=this.S,h="#184a3a",u=(m,g)=>[a+Math.sin(m)*g,o-Math.cos(m)*g];e.fillStyle="#050e0f",e.fillRect(0,0,i,n),e.strokeStyle=h;for(let m of[1,2,3,4])e.beginPath(),e.arc(a,o,s*m/4,0,7),e.stroke();for(let m=0;m<360;m+=30){let g=m/57.296;t.line(...u(g,s*.96),...u(g,s)),t.text(String(m).padStart(3,"0"),...u(g,s+13),9,"#3c8c69","center",400)}let d=this.t*tm;e.lineWidth=2;for(let m=0;m<34;m++){let g=1-m/34;e.strokeStyle=`rgba(52,220,126,${g*g})`,t.line(a,o,...u(d-m*.022,s))}e.fillStyle="#6ecdff",e.beginPath(),e.arc(a,o,3.5,0,7),e.fill();let c=i*.56,f=n*.2;t.text("AN/APY-9 \u6D77\u9762\u641C\u7D22",c,f,14,"#5af08c","left"),t.text("\u7BC4\u570D 100 \u516C\u91CC",c,f+18,11,"#3c8c69","left",400),f+=44;let p=this.G.base,y=P().copy(l.guide).sub(p);for(let{k:m,t:g}of this.found){let _=l.ships[m],E=P().copy(_.pos).sub(p).sub(y).multiplyScalar(2.6).add(y),b=a+E.x/1e5*s,T=o+E.z/1e5*s,M=this.t-g<.8,x=M?"#ffcd46":"#ff5c4e";e.fillStyle=e.strokeStyle=x,e.lineWidth=1.5,m?e.strokeRect(b-3,T-3,6,6):e.fillRect(b-3.5,T-3.5,7,7);let w=P().copy(_.pos).sub(p),C=Math.round((Math.atan2(w.x,-w.z)*57.296+360)%360);t.text(`${String(C).padStart(3,"0")}\u3000${Math.round(Math.hypot(w.x,w.z)/1e3)} \u516C\u91CC\u3000${_.kind==="CV17"||_.kind==="T901"?"\u5927\u578B\u8266":"\u4F5C\u6230\u8266"}`,c,f,12,M?"#ffcd46":"#eef2f4","left",400),f+=18}if(this.found.length){let m=l.course,g=a+y.x/1e5*s,_=o+y.z/1e5*s;e.strokeStyle="#ff5c4e",e.setLineDash([5,4]),t.line(g+m.x*20,_+m.z*20,g+m.x*s*.62,_+m.z*s*.62),e.setLineDash([])}this.found.length===7&&(this.t*3|0)%2&&(e.strokeStyle="#ffcd46",e.beginPath(),e.arc(a+y.x/1e5*s,o+y.z/1e5*s,18,0,7),e.stroke())}};var ad=(r,t,e)=>{if(r<=t[0])return e[0];for(let i=1;i<t.length;i++)if(r<t[i])return e[i-1]+(e[i]-e[i-1])*(r-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},$E=P(0,1,0),rn=P(),Uh=P(),qi=(r,t=P())=>t.copy(r).setY(0).normalize(),Qa=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),Hv=22e-9,Gv=25,Vv=35,Wv=9e4,Oh=class{constructor(){this.left=this.cool=0}get active(){return this.left>0}get ready(){return this.left<=0&&this.cool<=0}start(){return this.ready?(this.left=Gv,!0):!1}update(t){this.left>0?(this.left-=t,this.left<=0&&(this.left=0,this.cool=Vv)):this.cool=Math.max(0,this.cool-t)}};function Qu(r,t,e){let i=0;if(!e.length)return 0;let n=rn.copy(t).sub(r).normalize();for(let s of e){let a=Uh.copy(s).sub(r),o=a.length()||1,l=Math.max(4e3,o),h=Math.acos(J(a.dot(n)/o,-1,1))*57.3;i+=Hv*ad(h,[12,35],[1,.06])/(l*l)}return i}var td=(r,t)=>t<=0||r<=0?r:(1/r**4+t)**-.25,im={CV17:{name:"\u5C71\u6771\u8266",model:"SHANDONG",len:305,deck:18,hp:1050,radar:52e3,sam:9e3,rails:1,stock:30,guns:Nr("SHANDONG",305)},T055:{name:"055",model:"DESTROYER",len:180,deck:9.5,hp:330,radar:62e3,sam:45e3,rails:3,stock:48,guns:Nr("DESTROYER",180)},T052D:{name:"052D",model:"DESTROYER",len:157,deck:8.5,hp:260,radar:54e3,sam:38e3,rails:2,stock:32,guns:Nr("DESTROYER",157)},T054A:{name:"054A",model:"FRIGATE",len:134,deck:7.5,hp:210,radar:4e4,sam:22e3,rails:1,stock:24,guns:Nr("FRIGATE",134)},T901:{name:"901 \u88DC\u7D66\u8266",model:"SHIP901",len:241,deck:14,hp:420,radar:0,sam:0,rails:0,stock:0,guns:Nr("SHIP901",241)}},nm=[["CV17",0,0],["T055",250,2500],["T052D",-2500,900],["T052D",2650,700],["T054A",-1900,-2100],["T054A",2050,-2300],["T901",350,-1650]],qv=88e3,hm=30,sm={ASM:[9500,.42],JSOW:[13e3,.26],HARM:[13e3,.26]},Xv=.6,rm=6,am=8,Gs={ASM:1,JSOW:1,HARM:1},ed=class extends Vi{constructor(t,e){super(im[t].model);let i=this.c=im[t];this.kind=t,this.name=i.name+(e?` ${e} \u865F`:""),this.hp=this.maxHp=i.hp,this.k=i.len/155,this.len=i.len,this.isShip=this.big=!0,this.stock=i.stock,this.out=!i.radar,this.tracks=new Map,this.idle=new zs,this.reload=G(0,3),this.gap=G(2,6),this.jam=0,this.speed=hm}get radar(){return this.tracks.get(this.player)||this.idle}reach(t,e,i){if(this.out)return 0;let n=Math.max(1,t.pos.y),s=this.c.radar*bh(t,e)*ad(n,[25,60,150,450],[.22,.34,.62,1]),a=td(s,Qu(this.pos,t.pos,i));return this.jam=Math.max(this.jam,1-a/Math.max(1,s)),Math.min(a,4120*(Math.sqrt(28)+Math.sqrt(n)))}look(t,e,i,n,s,a){this.player=i,this.jam=0;for(let o of this.tracks.keys())e.includes(o)||this.tracks.delete(o);for(let o of e){let l=this.tracks.get(o);l||this.tracks.set(o,l=new zs),l.jam=Math.max(0,l.jam-t);let h=o.pos.distanceTo(this.pos),u=this.reach(o,o===i?n:0,a),d=h<u&&o.speed>120&&Math.abs(rn.copy(o.pos).sub(this.pos).dot(o.vd))/(h||1)<.3;if(d&&l.k>=.35&&!l.jam&&s.some(c=>c.chaff&&c.life>0&&c.pos.distanceTo(o.pos)<420)&&(l.jam=5,l.k=Math.min(l.k,.175)),Uu(o.pos.y,h))l.k=Math.max(0,l.k-t/1.6);else if(h<u&&!l.jam){let c=h<this.c.sam*1.08?1:.92,f=(.45+1.1*(1-h/u))/8*(d?.45:1);l.k=l.k<=c?Math.min(c,l.k+f*t):Math.max(c,l.k-t/5)}else l.k=Math.max(0,l.k-t/5);l.held=l.k>=1?l.held+t:0}}},id=class{constructor(t,e,i){this.ship=t,this.T=e,this.chance=i,this.kind="SHIPSAM",this.pos=t.pos.clone().setY(t.c.deck+3),this.f=rn.copy(e.pos).sub(this.pos).normalize().clone(),this.f.set(this.f.x*.35,1,this.f.z*.35).normalize(),this.speed=120,this.age=0,this.q=new re}step(t){this.age+=t;let e=this.T;if(e.hp<=0||e.dead||this.age>22)return!1;this.speed=Math.min(1500,this.speed+900*t);let i=rn.copy(e.pos).sub(this.pos),n=i.length();return n<this.speed*t+28?Math.random()<this.chance:(i.addScaledVector(e.f,e.speed*Math.min(8,n/(this.speed+e.speed))).normalize(),this.f.lerp(i,Math.min(1,t*(this.age<1?1.2:5))).normalize(),this.pos.addScaledVector(this.f,this.speed*t),this.q.setFromUnitVectors(Uh.set(0,0,-1),this.f),null)}},cm={SEAD:["\u58D3\u5236",[["EA18G","SEAD"],["EA18G","SEAD"],["EA18G","SEAD"],["F35","AIR"],["F18","AIR"]]],SEA:["\u53CD\u8266",[["F18","SEA"],["F18","SEA"],["F18","SEA"],["F35","SEA"],["F35","SEA"]]]},Yv={SEAD:"\u58D3\u5236\u96F7\u9054",AIR:"\u5236\u7A7A",SEA:"\u53CD\u8266"},$v=68e3,Jv=54e3,Kv=36e3,Zv=3.2,Zu=1.5,Fh=2.3,om=5.5,jv=r=>r==="SEA"?"SEA":"SEAD",ja=[[0,0,0],[42,-4,-38],[-42,-4,-38],[84,-8,-76],[-84,-8,-76]],Qv=[-135,12,185],ju=500,tM=175,eM=24,iM={EA18G:43e3,F35:4e4,F18:46e3},nM={SEAD:24e3,SEA:15e3,AIR:52e3},lm=62e3,nd=(r,t,e,i)=>{let n=new bn(r);return n.pos.copy(t),n.face(qi(e)),n.speed=i,n.thr=.72,n.gear=0,n};function sn(r,t,e,i,n=.6,s=!1){let a=rn.copy(t).normalize().clone(),o=1.5,l=r.pos.y;(l<260+Math.max(0,-r.vd.y)*900||l-r.pullOut(3.5)<260)&&(a.y=Math.max(a.y,.45),a.normalize(),o=3,n=1),l>10500&&(a.y=Math.min(a.y,-.1)),r.thr=J(r.trim+(e-r.speed)*.0035,.12,1),r.abCmd=s||e-r.speed>130,r.speed>e+60&&(r.abCmd=!1),r.steer(a.normalize(),o,i,n),r.physics(i),r.pos.y=Math.max(20,r.pos.y)}var sd=class{constructor(t,e,i,n,s,a=e){this.kind=t,this.role=e,this.task=a,this.num=i,this.name=`${cm[e][0]} ${i} \u865F`,this.jam=t==="EA18G"?new Oh:null,this.state="FORM",this.timer=0,this.wait=G(0,.5),this.ship=null,this.gap=G(.5,2),this.side=Re([-1,1]),this.owed=0,this.take(nd(t,n,s,ju))}take(t){this.jet=t;let e=ks(this.kind,this.task);t.wing=this,t.name=this.name,t.arm=e.arm,t.n={srm:e.srm,lrm:e.lrm,asm:e.asm,gun:this.kind==="EA18G"?0:500,flare:12,chaff:12},t.max={...t.n},t.hp=t.maxHp=tM,this.pilot=new Hs(t),this.pilot.blue=!0,this.pilot.foe=null}get alive(){return this.jet.hp>0}get airborne(){return this.alive&&!["DECK","WAIT","LAUNCH"].includes(this.state)}get shown(){return this.alive&&this.state!=="DECK"&&this.state!=="WAIT"}threat(t){let e=null,i=9500;for(let n of t.missiles)if(n.target===this.jet&&!n.friend&&!n.mine&&!n.lost){let s=n.pos.distanceTo(this.jet.pos);s<i&&(i=s,e=n)}return[e,i]}bandit(t){let e=this.jet,i=t.overlord,n=i.up;if(e.n.lrm+e.n.srm<=0)return null;if(i.guards.has(this))return i.guard(this);if(i.alpha&&this.task==="SEA"&&e.n.asm>0)return null;let s=i.cmd==="SWEEP"&&this.task==="AIR",a=(s?95e3:nM[this.task]*(this.kind==="EA18G"?.55:1))*(n?1:.7),o=null,l=1e9;for(let h of t.G.jets){if(h.hp<=0||h.deck!==void 0)continue;let u=h.pos.distanceTo(e.pos),d=this.task==="AIR"&&(h.pilot.raid||n&&h.pilot.foe===i);if(u<(d?8e4:h.key==="J31"&&!n?a*.5:a)){let c=u-(d?4e4:0)+7e3*t.wings.filter(f=>f!==this&&f.pilot.foe===h).length;c<l&&(l=c,o=h)}}return o}pickShip(t){let e=this.jet,i=t.overlord,n=null,s=-1e9;for(let a of t.alive){let o=t.G.missiles.filter(u=>u.target===a&&Gs[u.kind]),l=a.pos.distanceTo(e.pos),h;if(i.alpha&&this.task==="SEA"&&a.kind==="CV17")return a;if(e.arm==="HARM"){if(a.out)continue;h={T055:1.6,T052D:1.3,T054A:.8,CV17:.7}[a.kind]-.75*o.filter(u=>u.kind==="HARM").length}else{let u=o.reduce((d,c)=>d+c.dmg,0)*.45;if(u>a.hp*1.3)continue;h={CV17:1.5,T055:.75,T052D:.7,T054A:.6,T901:.45}[a.kind]+(a.out?.35:0)-.8*u/a.maxHp,t.awacs.focus?h+=a.kind==="CV17":this.num%2&&a.kind==="CV17"&&t.radars()[0]>2&&(h-=.9)}h-=l/6e4,h>s&&(s=h,n=a)}return n}done(){let t=this.jet;return t.hp<t.maxHp*.45||t.n.asm<=0&&(this.task==="SEA"||t.n.lrm+t.n.srm<=0)}update(t,e){let i=e.G,n=this.jet,s=this.pilot;if(this.jam?.update(t),this.state==="WAIT")return;if(this.state==="LAUNCH")return this.stroke(t,e);if(this.state==="DECK"){(this.timer-=t)<=0&&this.relaunch(e);return}n.cooldown(t),this.gap-=t,(this.wait-=t)<=0?(this.wait=G(.35,.6),this.tick=!0,this.jam&&e.engaged&&this.useJam(e),this.state!=="RTB"&&this.done()&&(this.state="RTB",e.radio(`${this.name}\uFF1A${n.hp<n.maxHp*.45?"\u53D7\u640D":"\u5F48\u85E5\u7528\u5B8C"}\uFF0C\u8FD4\u822A`)),s.foe=this.state==="RTB"||!e.engaged?null:this.bandit(e),s.foe||(s.lockT=0)):this.tick=!1;let[a,o]=this.threat(i);if(!e.engaged&&!a)return this.approach(t,e);if(this.vel=null,a&&(o<6500||!s.foe))return this.evade(a,o,t,i);if(s.foe?.hp>0){this.state="FIGHT";let l=n.n.lrm+n.n.srm;s.update(i,t),n.n.lrm+n.n.srm<l&&e.radio(`${this.name}\uFF1A\u767C\u5C04\u7A7A\u5C0D\u7A7A\u98DB\u5F48`);return}if(this.state==="RTB")return this.home(t,e);this.work(t,e)}evade(t,e,i,n){this.state!=="RTB"&&(this.state="EVADE");let s=this.jet,a=rn.copy(s.pos).sub(t.pos),o=P(a.z,0,-a.x).multiplyScalar(this.side);if(o.dot(s.f)<0&&(o.negate(),this.side*=-1),o.normalize(),o.y=s.pos.y>1500?-.22:0,e<2600&&s.ready("cm")){let l=t.kind==="SRM"?"flare":"chaff";s.n[l]>0&&(s.n[l]--,s.cd.cm=.9,n.decoy(s,l==="chaff"))}sn(s,o,640,i,1,e<5e3)}jamNow(t){!this.jam.ready||t.sources().length||(this.jam.start(),t.radio(`${this.name}\uFF1A\u96FB\u6230\u5E72\u64FE\u958B\u555F`),t.G.audio.at("jammer",this.jet.pos))}useJam(t){if(!this.jam.ready||t.sources().length)return;let e=1e9,i=!1;for(let n of t.alive){n.out||(e=Math.min(e,n.pos.distanceTo(this.jet.pos)));for(let s of n.tracks.values())s.k>.2&&(i=!0)}e<62e3&&(e<52e3||i||t.overlord.cmd==="SEAD")&&this.jamNow(t)}launch(t,e){this.cat=Ku(t,e.G.site.y),this.state="LAUNCH",this.run=0,this.stroke(0,e)}stroke(t,e){let i=this.cat,n=this.jet,s=P(Math.sin(i.chi),0,-Math.cos(i.chi)),a=2*i.len/Fh**2;this.run+=t;let o=this.run-Zu-Fh,l=Math.max(0,this.run-Zu),h=0;if(n.thr=1,n.ab=!1,n.burn=J((this.run-Zu+.8)*3,0,1),o<0)n.pos.set(i.x,i.y+3,-i.n).addScaledVector(s,.5*a*l*l),n.speed=Math.max(20,a*l),n.gear=1;else{let u=Math.min(1,o/om),d=Math.min(1,o/1.6);h=.192*d*d*(3-2*d),n.speed=a*Fh+(300-a*Fh)*u*u*(3-2*u),n.pos.addScaledVector(P(s.x*Math.cos(h*.8),Math.sin(h*.8),s.z*Math.cos(h*.8)),n.speed*t),n.gear=J(1-(o-.5)/2.8,0,1)}n.face(P(s.x*Math.cos(h),Math.sin(h),s.z*Math.cos(h))),o>om&&(this.state="FORM",n.gear=0,n.speed=300)}inTheAir(t,e){this.launch(3,t);let i=this.cat,n=this.jet,s=P(Math.sin(i.chi),0,-Math.cos(i.chi));n.pos.set(i.x,i.y+e*.22,-i.n).addScaledVector(s,e),n.face(s),n.speed=380,n.gear=n.burn=0,this.state="FORM"}approach(t,e){this.state="FORM";let[i,n]=e.leader(this),s=this.jet;if(i)return this.keepPlace(i,n,t);this.vel=null;let a=P().copy(s.pos).sub(e.G.base).setY(0),o=a.length();a.divideScalar(o||1);let l=P(-a.z,0,a.x).addScaledVector(a,-J((o-4200)/1800,-1,1));l.y=J((1500+110*this.num+(this.role==="SEA"?600:0)-s.pos.y)/2500,-.3,.35),sn(s,l,380,t,.55)}keepPlace(t,e,i){let n=this.jet,s=P().copy(t.vd).multiplyScalar(t.speed*(t.scale??1)),a=Math.hypot(s.x,s.z)>40?qi(s):this.lead?.clone()||qi(t.f);this.lead=(this.lead||a.clone()).lerp(a,Math.min(1,i*1.6)).normalize();let o=this.lead,l=P(-o.z,0,o.x);this.age=(this.age??G(0,60))+i;let h=P().copy(t.pos).addScaledVector(l,e[0]+Math.sin(this.age*.43)*1.6).addScaledVector(o,e[2]);h.y=Math.max(160+8*this.num,h.y+e[1]+Math.sin(this.age*.61+this.num)*1.3),this.vel||(this.vel=P().copy(n.vd).multiplyScalar(n.speed),this.push=P());let u=h.sub(n.pos),d=u.length(),c=Math.min(.55*d,Math.sqrt(32*d),340),f=P().copy(s).addScaledVector(u,c/(d||1)).sub(this.vel).divideScalar(.8);f.clampLength(0,48);{let b=P().copy(this.vel).normalize(),T=f.dot(b);f.addScaledVector(b,J(T,-24,20)-T)}this.push.lerp(f,Math.min(1,i*5)),this.vel.addScaledVector(this.push,i);let p=J(this.vel.length(),190,940);this.vel.setLength(p);let y=P().copy(this.vel).divideScalar(p),m=P().copy(this.push).addScaledVector(y,-this.push.dot(y));m.y+=d<60?22:13,m.normalize(),m.lerpVectors(n.u,m,Math.min(1,i*2.2)).normalize();let g=P().crossVectors(y,m).normalize(),_=P().crossVectors(g,y).multiplyScalar(.035).add(y).normalize();m.crossVectors(g,_),n.pos.addScaledVector(this.vel,i),n.q.setFromRotationMatrix(new ne().makeBasis(g,m,_.negate())),n.axes(),n.vd.copy(y),n.speed=p,n.scale=1;let E=this.push.dot(y);n.thr=J(.7+E*.016,.35,1),n.ab=E>26||p>640,n.burn+=((n.ab?1:0)-n.burn)*Math.min(1,i*3),n.gear=0}follow(t,e,i){let n=this.jet,s=qi(t.vd),a=P(-s.z,0,s.x),o=P().copy(t.pos).addScaledVector(a,e[0]).addScaledVector(s,e[2]);o.y=Math.max(220,o.y+e[1]);let l=o.sub(n.pos),h=l.dot(s),u=l.length(),d=l.addScaledVector(t.vd,u<6e3?Math.max(700,t.speed*2.2):t.speed*Math.min(12,u/700));sn(n,d,Math.max(280,t.speed+J(h*.3,-140,260)),i,.7,h>900)}get height(){return{EA18G:7600,F35:this.task==="SEA"?7200:7800,F18:6200}[this.kind]+90*this.num}work(t,e){if(e.overlord.guards.has(this)){this.state="HOLD";let c=e.overlord.post(this).sub(this.jet.pos),f=c.length();return sn(this.jet,c,f>12e3?640:460,t,.6,f>25e3)}let i=e.overlord.alpha,n=e.G,s=this.jet,a=Qa(e.guide,s.pos),[o,l]=e.leader(this),h=o===n.player&&o,u=e.order==="HOLD"&&h;this.ship&&(this.ship.hp<=0||s.arm==="HARM"&&this.ship.out)&&(this.ship=null),s.n.asm>0&&this.tick&&(!this.ship||Math.random()<.25)&&(this.ship=this.pickShip(e));let d=this.ship;if(d&&s.n.asm>0&&!u){let c=d.pos.distanceTo(s.pos),f=wn(s)*.9;if(this.set=!!i&&c<f,i&&!i.go&&this.set&&this.task==="SEA"){this.state="ATTACK";let p=P().copy(d.pos).sub(s.pos).setY(0).normalize(),y=J((c-f*.82)/3e3,-1,1),m=P(-p.z,0,p.x).multiplyScalar(this.side*(1-Math.abs(y)*.6)).addScaledVector(p,y);return m.y=J((this.height-s.pos.y)/6e3,-.3,.3),sn(s,m,470,t,.6)}if((c<f+16e3||i||this.task==="SEAD"&&e.overlord.cmd==="SEAD")&&(this.task==="SEAD"||e.go())){this.state="ATTACK";let p=P().copy(d.pos).sub(s.pos).normalize(),y=c<f&&this.gap<=0&&s.f.dot(p)>.88;sn(s,P(p.x,(this.height-s.pos.y)/9e3,p.z),560,t,.75),y&&(this.gap=i?.4:this.task==="SEA"?G(1.3,2):G(3,5),s.n.asm--,e.arm(n.fire(s,s.arm,d,!1),this),e.radio(`${this.name}\uFF1A${ti[s.arm]} \u767C\u5C04\uFF0C\u76EE\u6A19${d.name}`));return}}if(u)return this.state="FORM",this.follow(o,l,t);this.station(t,e,a)}station(t,e,i){let n=this.jet,s=qi(P().copy(e.guide).sub(n.pos)),a=iM[this.kind],o,l;if(i>a+7e3)this.state="FORM",o=s,l=ju+(this.role==="SEAD"?40:0);else{this.state="HOLD",l=ju-40,o=P(-s.z,0,s.x).multiplyScalar(this.side).addScaledVector(s,J((i-a)/5e3,-1,1));let h=qi(P().copy(e.G.base).sub(e.guide));-s.dot(h)<.8&&o.dot(h)<0&&(this.side*=-1)}o.y=J((this.height-n.pos.y)/6e3,-.35,.35),sn(n,o,l,t,.5)}home(t,e){let i=this.jet,n=P().copy(e.G.base).sub(i.pos).setY(0),s=n.length();if(s<3500){this.state="DECK",this.timer=eM,this.ship=null,this.pilot.foe=null;return}n.normalize(),n.y=J(((s>26e3?5200:Math.max(350,s*.16))-i.pos.y)/6e3,-.3,.3),sn(i,n,620,t,.6,i.fuel>6&&s>4e4)}relaunch(t){let e=t.G.site,i=P(Math.sin(e.launchChi),0,-Math.cos(e.launchChi));this.take(nd(this.kind,P(e.launch[0],120,-e.launch[1]).addScaledVector(i,420),i,300)),this.state="FORM",t.radio(`${this.name}\uFF1A\u518D\u6B21\u5347\u7A7A`)}},sM=5.2,rM=[60,80,100,120,140,152],aM=[16.7,17.2,18.1,19.5,22.9,25],rd=class extends Hs{constructor(t,e){super(t),this.S=e,this.re=G(0,2),this.foe=null,this.owed=0,this.side=Re([-1,1])}update(t,e){let i=this.j,n=this.S;if(i.deck!==void 0)return this.jump(e);if(this.owed+=e,this.owed<.031&&i.pos.distanceTo(t.player.pos)>3500)return;if(e=this.owed,this.owed=0,this.locking=!1,this.raid)return this.foe=null,i.cooldown(e),sn(i,n.raid.way(this,e),600,e,.7,i.speed<560);let s=n.blue();if(((this.re-=e)<=0||this.foe&&!s.includes(this.foe)&&!(this.foe.awacs&&this.foe.hp>0))&&(this.re=G(2,3.5),this.foe=this.choose(s)),!this.foe)return i.cooldown(e),this.state=Or,this.search(e);if(this.stalk(e))return;let a=Qu(i.pos,this.foe.pos,n.sources());this.sight=td(lm,a),this.dull=a>0?.5:1,super.update(t,e),this.foe!==t.player&&(this.locking=!1)}choose(t){let e=this.S,i=this.j,n=e.sources(),s=e.overlord;if(i.key==="J31"){if(this.prey??=e.stealths++%2?"PLAYER":"E2D",this.prey==="E2D"&&s.up)return s;let l=e.G.player;if(t.includes(l)&&l.pos.distanceTo(i.pos)<9e4)return l;if(s.up)return s}let a=null,o=1e9;for(let l of t){let h=l.pos.distanceTo(i.pos),u=e.alive.some(f=>!f.out&&f.tracks.get(l)?.k>.35);if(Qa(l.pos,e.guide)>58e3||h>td(lm,Qu(i.pos,l.pos,n))*bh(l)&&!u&&h>9e3)continue;let d=e.G.jets.filter(f=>f!==i&&f.pilot.foe===l).length,c=h+9e3*d-(l===e.G.player&&!d?14e3:0);c<o&&(o=c,a=l)}return a}stalk(t){let e=this.j,i=this.foe;if(e.key!=="J31"||this.sprung===i||this.state==="DEFEND")return!1;this.stalked=(this.stalked||0)+t;let n=P().copy(i.pos).sub(e.pos),s=n.length(),a=i.f.dot(n)/(s||1);if(this.stalked>210||s<3e3||s<13e3&&a>.35)return this.sprung=i,this.stalked=0,!1;if(this.inbound(this.S.G)||s<16e3&&this.painted(this.S.G))return!1;if(!this.flank){let u=P(-i.f.z,0,i.f.x);this.flank=u.dot(n)>0?-1:1}let o=qi(P(-i.f.z,0,i.f.x)),l=P().copy(i.pos).addScaledVector(o,(i.awacs?J(s*.5,9e3,3e4):9e3)*this.flank*(a>0?.35:1)).addScaledVector(qi(P().copy(i.vd)),-9e3).sub(e.pos).setY(0),h=l.length();return l.normalize(),l.y=J((9800-e.pos.y)/6e3,-.3,.28),e.cooldown(t),this.state=Or,sn(e,l,h>2e4?640:600,t,.6,e.speed<600),!0}search(t){let e=this.S,i=this.j,n=qi(P().copy(e.G.base).sub(e.guide));(!this.leg||Qa(this.post,i.pos)<2500)&&(this.side*=-1,this.leg=P(-n.z,0,n.x).multiplyScalar(this.side*G(5e3,11e3)).addScaledVector(n,G(11e3,17e3))),this.post=P().copy(e.guide).add(this.leg);let s=qi(rn.copy(this.post).sub(i.pos));s.y=J((6800-i.pos.y)/6e3,-.3,.3),sn(i,s,470,t,.45)}jump(t){let e=this.S.ships[0],i=this.j,n=152.5;i.deck+=t;let s=Math.min(1,i.deck/sM),a=n*.28+n*.72*s**2.2,o=.244*Math.min(1,1.15*Math.max(0,(a-n*.72)/(n*.28))),l=e.f;i.pos.copy(e.pos).addScaledVector(l,a),i.pos.y=5.4+ad(a,rM,aM),i.face(P(l.x*Math.cos(o),Math.sin(o),l.z*Math.cos(o))),i.speed=20+170*s,i.thr=1,i.ab=!0,i.burn=1,i.gear=1,(s>=1||e.hp<=0)&&(delete i.deck,i.speed=260,i.abCmd=!0,i.gear=0)}},kh=class{constructor(t){this.G=t,this.role=jv(t.role),this.jammer=new Oh,this.order="ATTACK",this.clock=0,this.harmAt=null,this.waited=0,this.log=[],this.think=0,this.sams=[],this.shipT=null,this.kills=this.lost=this.sunk=this.flightKills=0,this.launchIn=0,this.onDeck=am+rm,this.phase="INBOUND",this.nextLaunch=2,this.wonAt=null,this.stats={shot:0,stopped:0,guns:0,fired:0,hit:0};let e=G(-.42,.42),i=this.outward=P(Math.sin(e),0,-Math.cos(e)),n=P(-i.z,0,i.x),s=e+Math.PI+G(-.12,.12);this.guide=P().copy(t.base).setY(0).addScaledVector(i,qv),this.course=P(Math.sin(s),0,-Math.cos(s));let a={};this.ships=nm.map(([o,l,h])=>{a[o]=(a[o]||0)+1;let u=new ed(o,nm.filter(d=>d[0]===o).length>1?a[o]:0);return u.at=[l,h],u.face(this.course),u}),this.place(0),t.ships=[...this.ships],this.guns=new ds(t.world,this.ships),this.guns.craft=o=>t.crafts.get(o),this.guns.wear=(o,l)=>{(o!==t.player||!t.playerSafe)&&t.hurt(o,l,"CIWS")},this.guns.follow(),this.wings=[];for(let o of["SEAD","SEA"]){let l=[...cm[o][1]],h=o===this.role;h&&l.splice(l.findIndex(u=>u[0]===t.key&&u[1]===t.role),1),l.forEach(([u,d],c)=>{let f=new sd(u,o,c+(h?2:1),t.base,i,d);f.state="WAIT",this.wings.push(f)})}this.hawkeye=new Hr(t.world,t.base,i),this.splashes=0,this.stealths=0,this.deckOut=0,this.overlord=new Rh(this),this.raid=new Dh(this),this.awacs=new Ih(this)}dispose(){this.guns.dispose(),this.hawkeye.dispose(),this.raid.dispose(),this.awacs.voice.stop()}get engaged(){return this.phase==="ENGAGED"}nextToLaunch(){return this.wings.filter(t=>t.alive&&t.state==="WAIT").sort((t,e)=>t.num-e.num||(t.role!==this.role)-(e.role!==this.role))[0]}openingDone(){for(let e of this.wings)e.state==="LAUNCH"&&e.inTheAir(this,1100+300*e.num);let t=3600;for(;this.wings.filter(e=>e.airborne).length<4;)this.nextToLaunch().inTheAir(this,t),t-=900;this.clock=0,this.log=[],this.G.say("\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u5F48\u5C04\u8D77\u98DB"),this.raid.firstHit(),this.awacs.say("launch")}advance(t){let e=this.G,i=e.player;if((this.nextLaunch-=t)<=0){let o=this.nextToLaunch();o?(this.bow=!this.bow&&e.trip.phase!=="READY"&&!e.trip.computer,o.launch(this.bow?2:3,this),this.nextLaunch=Zv,e.audio.at("burner_light",o.jet.pos)):this.nextLaunch=1}if(this.engaged)return;let n=this.blueAll(),s=Math.min(1e9,...n.map(o=>Qa(o.pos,this.guide)));this.phase==="INBOUND"&&s<$v&&(this.phase="BANDITS",this.awacs.say("bandits"));let a=Math.min(1e9,...e.jets.filter(o=>o.deck===void 0).flatMap(o=>n.map(l=>o.pos.distanceTo(l.pos))));(s<Jv||a<Kv||e.missiles.some(o=>Gs[o.kind]))&&this.engage()}engage(){let t=this.G;{this.phase="ENGAGED";for(let e of["SEAD","AIR","SEA"]){let i=this.wings.filter(n=>n.task===e&&n.alive);i.length&&this.radio(`${Yv[e]}\uFF1A${i.map(n=>n.name.replace(/ (\d) 號/,"$1")).join("\u3001")}`)}t.say("\u81EA\u7531\u63A5\u6230\uFF0C\u968A\u53CB\u6703\u81EA\u884C\u653B\u64CA"),this.awacs.say("weapons"),this.awacs.say("ghost_go")}}blueAll(){let t=this.G;return[...this.flying?[t.player]:[],...this.wings.filter(e=>e.airborne).map(e=>e.jet)]}airStart(t,e,i,n){t.pos.copy(e),t.face(qi(i)),t.speed=n,t.scale=1,t.gear=0,this.G.trip.phase=null,this.G.setThrottle(.78)}addJ15(t,e,i,n="J15"){let s=nd(n,t,e,i),a=Ii[n];return s.name=ls[n],s.hp=s.maxHp=100,s.n={srm:a.srm,lrm:a.lrm,asm:0,gun:150,flare:8,chaff:8},s.pilot=new rd(s,this),this.G.jets.push(s),s}place(t){this.guide.addScaledVector(this.course,hm*t);let e=this.course;for(let i of this.ships)i.hp>0&&i.pos.copy(this.guide).addScaledVector(rn.set(-e.z,0,e.x),i.at[0]).addScaledVector(e,i.at[1]).setY(0)}get alive(){return this.ships.filter(t=>t.hp>0)}get flying(){let t=this.G;return!t.dead&&!this.taking&&t.player.hp>0&&!t.trip.ground}blue(){let t=this.G;return[...this.flying&&!t.playerSafe?[t.player]:[],...this.wings.filter(e=>e.airborne).map(e=>e.jet)]}radars(){let t=this.ships.filter(e=>e.c.radar);return[t.filter(e=>e.hp>0&&!e.out).length,t.length]}jamming(){return this.jammer.active&&this.G.key==="EA18G"&&this.flying}sources(){let t=this.wings.filter(e=>e.jam?.active&&e.airborne).map(e=>e.jet.pos);return this.jamming()&&t.push(this.G.player.pos),t.filter(e=>e.distanceTo(this.guide)<Wv)}leader(t){if(!this.engaged){let s=ja[Math.min(4,t.num-1)],a=this.G.trip;return!this.flying||a.phase?[null,ja[0]]:[this.G.player,t.role===this.role?s:s.map((o,l)=>o+Qv[l])]}let e=this.wings.filter(s=>s.role===t.role&&s.airborne&&s.state!=="RTB"),i=Math.max(0,e.indexOf(t)),n=this.G.player;return t.role===this.role&&this.flying&&!this.G.trip.computer&&(this.order==="HOLD"||n.pos.distanceTo(t.jet.pos)<3e4&&n.vd.dot(qi(rn.copy(this.guide).sub(n.pos),Uh))>-.15)?[n,ja[Math.min(4,i+1)]]:i?[e[0].jet,ja[Math.min(4,i)]]:[null,ja[0]]}go(){return this.awacs.cleared||this.harmAt!==null&&this.clock>this.harmAt+12||this.waited>40}radio(t){this.log=[...this.log,[this.clock,t]].slice(-4)}arm(t,e){t.friend=!t.mine,t.by=e,t.kind==="HARM"&&this.harmAt===null&&(this.harmAt=this.clock),this.stats.fired++}jam(){let t=this.G;if(t.key==="EA18G"){if(!this.flying)return t.say("\u5347\u7A7A\u5F8C\u624D\u80FD\u5E72\u64FE");this.jammer.start()?(t.say("\u96FB\u6230\u5E72\u64FE\u958B\u555F\uFF0C\u6575\u65B9\u96F7\u9054\u8DDD\u96E2\u7E2E\u77ED"),t.audio.play("jammer",.8)):t.say(this.jammer.active?"\u5E72\u64FE\u9032\u884C\u4E2D":`\u593E\u8259\u51B7\u537B\u4E2D\uFF0C\u5269 ${Math.ceil(this.jammer.cool)} \u79D2`)}}toggle(){this.order=this.order==="HOLD"?"ATTACK":"HOLD",this.G.say(this.order==="HOLD"?this.engaged?"\u968A\u53CB\uFF1A\u4FDD\u6301\u7DE8\u968A\uFF0C\u66AB\u4E0D\u653B\u64CA":"\u63A5\u6230\u5F8C\uFF0C\u4F60\u7684\u7DE8\u968A\u6703\u7E7C\u7E8C\u8DDF\u8457\u4F60":this.engaged?"\u968A\u53CB\uFF1A\u53EF\u4EE5\u653B\u64CA":"\u63A5\u6230\u5F8C\uFF0C\u968A\u53CB\u6703\u81EA\u884C\u653B\u64CA")}choices(){let t=this.G.player;return this.ships.filter(e=>e.hp>0&&this.overlord.sees(e)&&!(t.arm==="HARM"&&e.out)&&e.pos.distanceTo(t.pos)<9e4)}next(){let t=this.choices();if(!t.length)return this.G.say("\u9644\u8FD1\u6C92\u6709\u6575\u8266");this.shipT=t[(t.indexOf(this.shipT)+1)%t.length],this.G.say(`\u653B\u64CA\u76EE\u6A19\uFF1A${this.shipT.name}`)}update(t){let e=this.G,i=new Map(this.alive.map(u=>[u,u.radar.state]));this.clock+=t,this.jammer.update(t),this.place(t),this.advance(t),this.raid.update(t),this.overlord.update(t),this.awacs.update(t),this.relink(),this.deckOut>0&&(this.deckOut-=t)<=0&&this.ships[0].hp>0&&e.say("\u6575\u65B9\u822A\u6BCD\u7532\u677F\u6062\u5FA9\u904B\u4F5C",!0),this.think+=t;let n=this.blue(),s=this.sources();if(this.think>=.125){for(let u of this.alive)u.look(this.think,n,e.player,e.bayK||0,e.decoys,s);this.think=0}this.defend(t),this.shoot(t,n),this.guns.follow();let a=e.missiles.filter(u=>Gs[u.kind]&&(u.mine||u.friend)),o=this.ships[0].pos;for(let u of this.guns.update(t,a.filter(d=>d.pos.distanceTo(o)<7e3),[],n.filter(d=>d.pos.distanceTo(o)<7e3),(d,c)=>e.audio.at(d,c,.9)))this.stats.guns++,this.stopped(u,!0);let l=null;for(let u of this.alive){let d=u.radar;(!l||d.k>l.k)&&(l=d),d.state==="LOCK"&&i.get(u)!=="LOCK"&&this.flying&&e.audio.play("enemy_lock",.6)}e.shipState=this.flying&&!e.playerSafe&&l?l.state:"SEARCH",e.shipK=l?.k||0,e.shipState==="LOCK"&&(e.beingLocked=!0);for(let u of e.missiles)if(u.guide&&!u.lost){let d=u.guide.tracks.get(u.target);u.dark=u.guide.hp>0&&!u.guide.out&&d?.k>=1?0:(u.dark||0)+t,u.dark>1.2&&(u.lost=!0,u.target===e.player&&e.evaded(u))}this.wings.some(u=>u.role==="SEA"&&u.airborne&&u.jet.n.asm>0&&u.jet.pos.distanceTo(this.guide)<56e3)&&(this.waited+=t);for(let u of this.wings){if(!u.alive){u.gone||(u.gone=!0,this.lost++,this.radio(`${u.name}\uFF1A\u88AB\u64CA\u843D`));continue}if(u.owed+=t,u.owed<.031&&u.jet.pos.distanceTo(e.player.pos)>3500)continue;let d=u.owed;u.owed=0,u.update(d,this)}for(let u of this.ships)u.hp<=0&&!u.gone&&(u.gone=!0,this.sunk++,u.last==="mine"?e.score+=u.kind==="CV17"?2100:300:e.score+=500,e.say(`${u.name}\u6C89\u6C92`));if(this.phase!=="INBOUND"&&this.ships[0].hp>0&&this.onDeck>0&&this.deckOut<=0&&e.jets.length<rm&&(this.launchIn-=t)<=0){this.launchIn=this.onDeck>am+1?4.5:G(14,24);let u=this.addJ15(this.ships[0].pos,this.course,0,this.onDeck%3?"J15":"J31");this.onDeck--,u.deck=0,u.pilot.jump(0)}let h=this.choices();if(!h.includes(this.shipT)){let u=e.player.arm==="HARM"?["T055","T052D","T054A","CV17"]:["CV17","T055","T052D","T054A","T901"];this.shipT=h.sort((d,c)=>u.indexOf(d.kind)-u.indexOf(c.kind))[0]||null}this.ships[0].hp<=0&&!e.over&&(this.wonAt??=this.clock,this.clock>this.wonAt+7&&(e.score+=250*this.wings.filter(u=>u.alive).length,e.end(!0,`\u5C71\u6771\u8266\u5DF2\u64CA\u6C89\uFF0C\u64CA\u6C89\u6575\u8266 ${this.sunk} \u8258\uFF0C\u640D\u5931 ${this.lost} \u67B6`)))}relink(){if(this.overlord.up){for(let t of this.G.missiles)if(t.kind==="JSOW"&&!t.dead&&t.target?.hp<=0){let e=null,i=1e9;for(let n of this.alive){let s=Qa(n.pos,t.pos);s<i&&(i=s,e=n)}if(!e)continue;t.target=e,t.dive=!1,this.radio(`\u8CC7\u6599\u93C8\uFF1AAGM-154 \u6539\u653B\u64CA${e.name}`),t.mine&&this.G.say(`AGM-154 \u6539\u653B\u64CA${e.name}`),this.awacs.say(e.kind==="CV17"?"retask":"retask2")}}}stopped(t,e){t.hp=0,t.dead=1,this.G.world.blast(t.pos,.8),t.mine&&this.G.say(e?"\u98DB\u5F48\u88AB\u8FD1\u8FEB\u7832\u64CA\u843D":"\u98DB\u5F48\u88AB\u6575\u8266\u6514\u622A",!0)}launch(t){let e=this.G.world,i=P().copy(t.pos).setY(t.c.deck+1);if(this.G.audio.at("missile_launch",i,1),i.distanceTo(e.cam.position)<14e3)for(let n=0;n<8;n++)e.puff(i,P(G(-5,5),G(4,15),G(-5,5)),G(3,4.5),[.84,.84,.85],.5,1.6,11,0,.7)}defend(t){let e=this.G,i=e.missiles.filter(s=>Gs[s.kind]&&(s.mine||s.friend)&&s.hp>0),n=new Set(this.sams.map(s=>s.T));for(let s of this.alive){if(s.reload-=t,s.reload>0||s.stock<=0||s.out||!i.length||this.sams.filter(l=>l.ship===s).length>=s.c.rails)continue;let a=null,o=1e9;for(let l of i){let h=l.pos.distanceTo(s.pos);h>1500&&h<o&&!n.has(l)&&h<sm[l.kind][0]*(s.kind==="T055"||s.kind==="T052D"?1:.8)*(1-.35*s.jam)&&(o=h,a=l)}a&&(this.sams.push(new id(s,a,sm[a.kind][1]*(s.jam>.3?Xv:1))),n.add(a),s.stock--,s.reload=G(3.6,5.6),this.stats.shot++,this.launch(s))}this.sams=this.sams.filter(s=>{let a=s.step(t);return a&&(this.stats.stopped++,this.stopped(s.T)),a===null})}shoot(t,e){let i=this.G,n=new Map;for(let s of i.missiles)s.guide&&!s.lost&&n.set(s.target,(n.get(s.target)||0)+1);for(let s of this.alive){if(s.gap-=t,s.gap>0||s.stock<=0||s.out)continue;let a=null,o=s.c.sam;for(let h of e){let u=s.tracks.get(h),d=h.pos.distanceTo(s.pos);u?.ready&&d<o&&(n.get(h)||0)<(h===i.player?2:1)&&(o=d,a=h)}if(!a)continue;n.set(a,(n.get(a)||0)+1),s.stock--,s.gap=G(7,11);let l=i.fire(s,"LRM",a,!1,P().copy(s.pos).setY(s.c.deck+3));l.f.copy(a.pos).sub(l.pos).normalize(),l.f.y+=.8,l.f.normalize(),l.speed=400,l.range=s.c.sam*1.25,l.life=46,l.tm=14,l.guide=s,l.mesh="SHIPSAM",this.launch(s),a===i.player&&(i.say(`${s.name}\u767C\u5C04\u9632\u7A7A\u98DB\u5F48\uFF0C\u964D\u5230 80 \u516C\u5C3A\u4EE5\u4E0B\u64FA\u812B`,!0),this.awacs.say("sam"))}}hit(t,e){if(t.own)return this.raid.hit(t,e);if(t.isShip){t.last=e.mine?"mine":"wing",this.stats.hit++,e.kind==="JSOW"&&t.kind==="CV17"&&t.hp>e.dmg&&(this.deckOut=60,this.awacs.say("shack"),this.G.say("\u6575\u65B9\u822A\u6BCD\u7532\u677F\u53D7\u640D\uFF0C60 \u79D2\u5167\u7121\u6CD5\u8D77\u98DB",!0));let i=Math.max(0,t.hp-e.dmg)/t.maxHp,n=e.kind==="HARM"&&!t.out?(t.out=!0,t.tracks.clear(),e.mine&&(this.G.score+=400),`${t.name}\u96F7\u9054\u5931\u6548`):`\u547D\u4E2D${t.name}\uFF0C\u5269 ${Math.round(i*100)}%`;i>0&&(e.mine?this.G.say(n):this.radio(n))}else ls[t.key]&&e.friend&&t.hp>0&&t.hp<=e.dmg&&(this.flightKills++,this.radio(`\u968A\u53CB\u64CA\u843D\u4E00\u67B6${t.name}`))}async takeover(){let t=this.G,e=this.wings.filter(d=>d.alive);if(this.taking)return;if(!e.length)return t.dead=1e9,t.end(!1,"\u5169\u500B\u7DE8\u968A\u5168\u6578\u640D\u5931");this.taking=!0;let i=d=>(d.airborne?16:0)+(d.role===this.role?8:0)+(d.state!=="RTB"?4:0)+Math.min(3,d.jet.n.asm)+d.jet.hp/1e3,n=e.sort((d,c)=>i(c)-i(d))[0],s=t.world,a,o;try{[a,o]=await Promise.all([s.aircraft(n.kind,!0,!0,n.task),Bn(n.kind)])}catch(d){console.error(d),this.taking=!1,t.dead=2;return}if(t.strike!==this||!n.alive){a.dispose(),this.taking=!1,t.strike===this&&(t.dead=.1);return}this.wings=this.wings.filter(d=>d!==n),this.role=n.role,t.role=n.task;let l=n.jet,h=n.airborne;t.become(n.kind,a,o);let u=t.player;if(this.taking=!1,h){this.airStart(u,l.pos,l.f,l.speed);for(let d of["srm","lrm","asm","flare","chaff"])u.n[d]=Math.min(u.n[d],l.n[d]);u.fuel=Math.min(u.fuel,l.fuel),u.hp=u.maxHp*Math.max(.3,l.hp/l.maxHp);for(let d of t.missiles)d.target===l&&(d.target=u)}else t.trip.ready();n.jam&&(this.jammer=n.jam),t.cut=.35,t.say(`\u63A5\u624B${n.name}\u7684\u6230\u6A5F`)}wakes(t){let e=this.G.world.cam.position,i=this.alive.sort((s,a)=>s.pos.distanceToSquared(e)-a.pos.distanceToSquared(e)),n=e.distanceTo(this.G.base)>3e4;for(let s=0;s<4;s++){let a=i[s];s===3&&!n?t[3].set(0,-42,0,320):a?t[s].set(a.pos.x,a.pos.z,Math.atan2(a.vd.x,-a.vd.z),a.len):t[s].w=0}}draw(t){let e=this.G.world,i=e.cam.position;if(this.guns.draw(t),this.raid.guns.draw(t),!this.G.film){let n=this.overlord,s=this.hawkeye;n.up?(s.g.visible=n.pos.distanceTo(i)<9e3,s.g.visible&&s.show(n.pos,n.a+Math.PI/2,0,.209,!1,this.clock)):n.wreck||(s.g.visible=!1)}for(let n of this.sams){n.age<9&&e.glow(rn.copy(n.pos).addScaledVector(n.f,-3),1.2,3.4,2.1,1,3),n.tr=(n.tr||0)+n.speed*t;let s=e.q.puffs<1500?34:18;if(n.pos.distanceTo(i)<14e3&&n.age<9)for(;n.tr>s;)n.tr-=s,e.puff(rn.copy(n.pos).addScaledVector(n.f,-n.tr-3),Uh.set(G(-2,2),G(-1,2),G(-2,2)),4.5,[.92,.92,.93],.5,1.6,7)}}};var Bh=class{constructor(){this.e=0,this.t=0}kick(t){this.e=Math.min(1,this.e+t)}step(t){this.e=Math.max(0,this.e-t*(1.1+1.3*this.e)),this.t+=t}wave(t){let e=this.t;return Math.sin(e*61+t*2.1)*.55+Math.sin(e*97+t*5.3)*.3+Math.sin(e*37+t)*.25}},Vs=46,Ws=P(),Vr=P(),zh=class{constructor(t,e=110){this.W=t,this.P=Array.from({length:e},()=>P(Math.random(),Math.random(),Math.random()).multiplyScalar(2*Vs)),this.k=0}draw(t,e,i){let n=t.speed*t.scale,s=e?J((t.speed-380)/420,0,1)*(.75+.25*t.burn):0;if(this.k+=(s-this.k)*Math.min(1,i*2.5),this.k<.02)return;let a=this.W,o=a.cam.position,l=this.P.length*this.k,h=J(n*.018,4,17),u=(d,c)=>{let f=(d-c)%(2*Vs);return c+(f<0?f+2*Vs:f)-Vs};for(let d=0;d<l;d++){let c=this.P[d];Ws.set(u(c.x,o.x),u(c.y,o.y),u(c.z,o.z));let f=Vr.copy(Ws).sub(o),p=f.dot(t.vd),y=Math.sqrt(Math.max(0,f.lengthSq()-p*p));if(y<7||y>Vs)continue;let m=.3*Math.min(1,(Vs-y)/12)*Math.min(1,(Vs-Math.abs(p))/12)*(.35+.65*this.k);m<.01||a.glow(Ws,.028,.8*m,.9*m,m,.7,Vr.copy(Ws).addScaledVector(t.vd,h))}}},Gr=42,oM=.024,Hh=class{constructor(t,e=6){this.W=t,this.n=e,this.slots=Array.from({length:e*2},()=>({L:[],who:null}));let i=e*2*Gr*2,n=this.geo=new Fe;this.p=new Ce(new Float32Array(i*3),3).setUsage(yn),this.d=new Ce(new Float32Array(i*3),3).setUsage(yn),this.a=new Ce(new Float32Array(i*2),2).setUsage(yn),n.setAttribute("position",this.p),n.setAttribute("dir",this.d),n.setAttribute("w",this.a);let s=[];for(let a=0;a<e*2;a++)for(let o=0;o<Gr-1;o++){let l=(a*Gr+o)*2;s.push(l,l+1,l+2,l+2,l+1,l+3)}n.setIndex(s),this.m=new Bt(n,new Ge({transparent:!0,depthWrite:!1,side:Ae,vertexShader:"attribute vec3 dir; attribute vec2 w; varying float a, e; void main(){ vec4 p = viewMatrix * vec4(position, 1.); vec3 d = mat3(viewMatrix) * dir, s = cross(d, p.xyz); float l = length(s); p.xyz += (l > 1e-4 ? s / l : vec3(0.)) * w.x; a = w.y; e = sign(w.x); gl_Position = projectionMatrix * p; }",fragmentShader:"varying float a, e; void main(){ float k = 1. - e * e; gl_FragColor = vec4(vec3(.93, .95, .97), a * k * (2. - k)); }"})),this.m.frustumCulled=!1,this.m.renderOrder=39,t.scene.add(this.m),this.clock=0,this.m.visible=!1}draw(t,e){this.clock+=e;let i=new Map(t.slice(0,this.n).map(h=>[h[0],h[1]])),n=this.clock;for(let h=0;h<this.n;h++){let u=this.slots[h*2];u.who&&!i.has(u.who)&&!u.L.length&&(u.who=this.slots[h*2+1].who=null),u.who&&i.get(u.who)&&(u.tip=i.get(u.who))}for(let[h,u]of i)if(!this.slots.some(d=>d.who===h)){let d=this.slots.findIndex((c,f)=>!(f&1)&&!c.who);if(d>=0)for(let c of[this.slots[d],this.slots[d+1]])c.who=h,c.tip=u,c.L=[]}let s=!1,{p:a,d:o,a:l}=this;this.slots.forEach((h,u)=>{let d=h.who,c=u&1?-1:1,f=d&&i.has(d)&&d.hp>0?J((d.gf-4.2)/2.6,0,1)*J((d.speed-180)/160,0,1)*J((11e3-d.pos.y)/5e3,.25,1):0;if(d&&Ws.set(h.tip[0]*c,h.tip[1],-h.tip[2]).applyQuaternion(d.q).add(d.pos),f>.02){let p=h.L[0];!p||n-p.t>=oM||p.end?h.L.unshift({p:Ws.clone(),t:n,a:f}):(p.p.copy(Ws),p.a=f)}else h.L[0]&&(h.L[0].end=!0);for(;h.L.length>Gr||h.L.length&&n-h.L[h.L.length-1].t>.95;)h.L.pop();h.L.length>1&&(s=!0);for(let p=0;p<Gr;p++){let y=(u*Gr+p)*2,m=h.L[Math.min(p,h.L.length-1)];if(!m){for(let M of[y,y+1])l.setXY(M,0,0);continue}let g=h.L[Math.min(p+1,h.L.length-1)],_=h.L[Math.max(0,Math.min(p,h.L.length-1)-1)],E=n-m.t,b=.07+.5*E,T=p>=h.L.length||g.end&&g!==m?0:.62*m.a*Math.max(0,1-E/.95)**1.4;Vr.copy(_.p).sub(g.p);for(let[M,x]of[[y,1],[y+1,-1]])a.setXYZ(M,m.p.x,m.p.y,m.p.z),o.setXYZ(M,Vr.x,Vr.y,Vr.z),l.setXY(M,b*x,T)}}),this.m.visible=s,s&&(a.needsUpdate=o.needsUpdate=l.needsUpdate=!0)}clear(){for(let t of this.slots)t.who=null,t.L=[];this.m.visible=!1}},od=new Map;function um(r,t){if(od.has(r))return od.get(r);let e=t.attributes.position,i=P(),n=0;for(let l=0;l<e.count;l++)n=Math.max(n,e.getX(l));let s=P(),a=0;for(let l=0;l<e.count;l++)e.getX(l)>n-.12&&(s.add(i.fromBufferAttribute(e,l)),a++);s.divideScalar(a||1);let o=[n,s.y,-s.z];return od.set(r,o),o}var Wr=[{id:"dogfight",name:"\u7A7A\u6230",text:"\u64CA\u843D\u4E09\u6CE2\u6575\u6A5F",jets:["F22","F16","F15"]},{id:"base",name:"\u7A7A\u8ECD\u57FA\u5730\u9632\u885B",text:"\u6514\u622A\u8F5F\u70B8\u6A5F\uFF0C\u4FDD\u4F4F\u6307\u63EE\u4E2D\u5FC3",jets:["F22","F16","F15"]},{id:"carrier",name:"\u822A\u6BCD\u6253\u64CA",text:"\u64CA\u6C89\u6575\u8266\uFF0C\u4FDD\u8B77\u822A\u6BCD",jets:["F35","F18"]},{id:"strike",name:"\u9032\u653B\u822A\u6BCD\u6230\u9B25\u7FA4",text:"\u5E36\u9818\u7DE8\u968A\uFF0C\u64CA\u6C89\u5C71\u6771\u8266",jets:["EA18G","F35","F18"]}],ke=P(),qs=P(),dm=P(),fm=11e3,lM={F22:"F-22",F16:"F-16",F15:"F-15"},hM={air:[["\u52A0\u639B AIM-120","\u5BB9\u91CF +2\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",r=>r.bonus.lrm+=2],["\u5F37\u5316\u6A5F\u9AD4","\u6700\u5927\u8010\u4E45 +20",r=>{r.bonus.hp+=20,r.player.maxHp+=20,r.player.hp+=20}],["\u5E72\u64FE\u5F48\u83A2\u8259","\u71B1\u7130\u5F48 +10\u3001\u5E72\u64FE\u7D72 +8\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",r=>{r.bonus.flare+=10,r.bonus.chaff+=8}]],base:[["\u6436\u4FEE\u8A2D\u65BD","\u6240\u6709\u8A2D\u65BD\u6062\u5FA9 35%",r=>r.sites.forEach(t=>{t.hp>0&&(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.35))})],["\u5347\u7D1A\u9632\u7A7A\u98DB\u5F48","\u5C04\u7A0B +25%\uFF0C\u88DD\u586B\u5FEB 30%",r=>{r.sam.range*=1.25,r.sam.rate*=.7}],["\u52A0\u639B\u5F48\u85E5","AIM-120 +2\u3001AIM-9X +1\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",r=>{r.bonus.lrm+=2,r.bonus.srm+=1}]]},Gh=class{constructor(t,e,i){this.world=t,this.audio=e,this.input=i,this.state="menu",this.stage=[],this.msgs=[],this.trip=new Xa(this),this.shake=new Bh,this.air=new zh(t),this.vapour=new Hh(t),this.tips={},this.passT=0,t.onBlast=(n,s)=>{let a=n.distanceTo(t.cam.position),o=420*s;a<o&&this.shake.kick(.85*(1-a/o)**1.6*Math.min(1.3,s))}}get playerSafe(){return this.trip.safe||this.dead>0}evaded(t){t.told||this.dead||this.playerSafe||(t.told=!0,this.evade=1.7,this.evades++,this.audio.play("lock_solid",.5,1.5))}say(t,e=!1){this.msg={s:t,bad:e,t:e?3.5:3}}setThrottle(t){this.input.thr=t,this.player.thr=t}async load(t,e,i=()=>{}){let n=this.world,s=[...new Set([e,...t===3?["F18","F35","J15","J31","DESTROYER","FRIGATE"]:t===0?["F22","F16","F15"]:["F22","F16","F15","B52","B1","B2"],...t===2?["DESTROYER","FRIGATE"]:[],...t>=2?fs.map(h=>h.key):[]])],a=0,o=s.length+3,l=h=>h.then(u=>(i(++a/o),u));await Promise.all([l(n.loadTerrain()),l(t>=2?xi("CARRIER"):hh("airbase").then(h=>this._air??=h)),l(t>=2?hh("deck").then(h=>this._deck??=h):Promise.resolve()),Dr(),Bn(e),...t===3?[this.audio.voices(Gi).catch(h=>console.warn("voice",h)),...["SHANDONG","E2D","E2DDOME","E2DPROP","E2DGEAR"].map(h=>xi(h)),...n.q.puffs>=1500?[xi("J15")]:[],xi("F18"),xi("F35"),Bn("F18"),Bn("F35")]:[],...s.map(h=>l(Promise.all([Us(h),h===e||h[0]==="B"?xi(h).catch(()=>null):null])))]),n.clouds(),n.particles()}async begin(t,e,i="AIR"){this.clear(),this.role=hs(e,i),this.shipState="SEARCH",this.shipK=0;let n=this.world;this.mi=t,this.key=e,this.mission=Wr[t];let s=t>=2;if(n.ocean=s,n.uni.uOcean.value=s?1:0,this.site=s?ku.ship():ku.base(ae.base_y),this.base=s?P(0,18,0):P(0,ae.base_y,0),s){let o=new ee;for(let l of await xi("CARRIER")){let h=new Bt(l.geo,l.mat);h.receiveShadow=!0,o.add(h)}if(o.add(this._deck),this.add(o),this.add(this._parked??=await n.parked(ae.parked)),t===2)for(let l of fs)this.friends.push({...l,pos:P(l.at[0],0,-l.at[1]),q:new re,craft:await n.ship(l)})}else this.add(this._air);this.lamps=ae.lights[s?"deck":"airbase"].map(o=>({p:P(o[0],o[1],o[2]),c:[o[3]/255,o[4]/255,o[5]/255]}));let a=(o,l,h,u,d,c,f)=>Object.assign({k:o,name:l,pos:P(h,this.base.y+u,-d),hp:c,maxHp:c,r:f});if(this.sites=t===3?[]:s?[Object.assign(a("command","\u822A\u6BCD",0,-4,40,260,60),{isShip:!0})]:t===1?[a("command","\u6307\u63EE\u4E2D\u5FC3",420,10,-290,140,52),a("runway","\u8DD1\u9053",0,0,0,180,210),a("radar","\u96F7\u9054\u7AD9",-520,14,360,100,42)]:[],this.sam={range:8200,rate:1,cd:[2,3],at:[P(-750,this.base.y+14,-520),P(780,this.base.y+14,460)]},this.jets=[],this.bombers=[],this.ships=[],this.bombs=[],this.missiles=[],this.bullets=[],this.decoys=[],this.bonus={lrm:0,srm:0,hp:0,flare:0,chaff:0},this.over=null,this.wrecks=[],this.sinking=[],this.low="",this.gearWant=void 0,this.score=0,this.kills=0,this.wave=0,this.lives=3,this.time=0,this.shotGap=8,this.gap=8,this.rest=0,this.target=null,this.lockT=0,this.locked=!1,this.msg=null,this.cut=0,this.shake.e=0,this.vapour.clear(),this.evade=0,this.evades=0,this.danger=0,this.flash=0,this.hitMark=0,this.dead=0,this.upgrade=null,this.ciws=0,this.lowTold="",this.craft?.dispose(),this.craft=await n.aircraft(e,!0,!0,this.role),this.crew=new wh(n),this.guns=t===2?new ds(n):null,this.guns&&(this.guns.wear=(o,l)=>this.hurt(o,l,"CIWS")),this.gunsTold=0,this.fx=new Th(this),this.pit=new Ur(n,e,await Bn(e)),this.pit.st=Bs(e,this.role),this.crafts=new Map,this.marks=new Map,this.newJet(!0),t===3?(this.wave=1,this.strike=new kh(this),this.sites=[this.strike.raid.carrier]):this.nextWave(),this.state="play",t===3){this.filmSeen?this.strike.openingDone():(this.filmSeen=!0,this.film=new Nh(this));return}this.say(t===0?"\u7B2C 1 \u6CE2\uFF1A\u6514\u622A\u6575\u6A5F":s?"\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u5F48\u5C04\u8D77\u98DB":"\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u52A0\u901F\u5F8C\u628A\u6416\u687F\u5F80\u5F8C\u62C9\u8D77\u98DB")}add(t){this.world.scene.add(t),this.stage.push(t)}clear(){for(let t of this.friends||[])t.craft.dispose();if(this.friends=[],this.film){this.film.done=!0;for(let t of this.film.heard)try{t.stop()}catch{}this.film=null}for(let t of this.stage)this.world.scene.remove(t);this.stage=[];for(let t of this.crafts?.values()||[])t.dispose();for(let t of this.marks?.values()||[])this.world.scene.remove(t);this.crew?.dispose(),this.crew=null,this.guns?.dispose(),this.guns=null,this.strike?.dispose(),this.strike=null,this.fx=null,this.pit?.dispose(),this.pit=null,this.trip=new Xa(this),this.bayT=this.bayK=0,this.craft?.dispose(),this.craft=null,this.crafts=new Map,this.marks=new Map,this.world.uni.uWake?.value.forEach(t=>t.w=0)}newJet(t){let e=this.player=new bn(this.key);if(e.maxHp=100+this.bonus.hp,e.hp=e.maxHp,this.refill(),e.abCmd=!1,this.input.ab=!1,this.dead=0,this.trip.phase=null,this.subs={},this.mi===0){let i=t?0:G(0,6.28);e.pos.set(t?0:Math.sin(i)*6e3,2600,t?6e3:Math.cos(i)*6e3),e.face(P(t?0:-Math.sin(i),0,t?-1:-Math.cos(i))),e.speed=480,this.setThrottle(.75)}else this.trip.ready()}refill(){let t=this.player,e=t.c,i=ks(this.key,this.role),n=this.bonus;t.arm=i.arm,t.max={srm:i.srm+n.srm,lrm:i.lrm+n.lrm,asm:i.asm,gun:e.gun??500,flare:20+n.flare,chaff:16+n.chaff},t.n={...t.max},t.hp=t.maxHp,t.engine=1,this.subs={},t.fuel=e.ab,this.lowTold=""}become(t,e,i){this.key=t,this.craft.dispose(),this.pit.dispose(),this.craft=e,this.pit=new Ur(this.world,t,i),this.pit.st=Bs(t,this.role),this.bayT=this.bayK=0,this.newJet(),this.onJet?.()}swapReady(){let t=this.trip.phase;return this.state==="play"&&!this.over&&!this.dead&&(t==="REARM"||this.rest>0&&(!t||t==="GUIDE"))}async swap(t,e=this.role){e=hs(t,this.trip.phase==="REARM"?e:this.role);let i=this.world,n=t===this.key,[s,a]=await Promise.all([i.aircraft(t,!0,!0,e),Bn(t)]);if(!this.swapReady())return s.dispose(),!1;let o=this.player,l=new bn(t),h=this.trip.phase==="REARM";this.key=t,this.role=e,this.player=l;for(let p of["pos","q","vd"])l[p].copy(o[p]);l.axes();for(let p of["speed","scale","thr","abCmd","gear","burn","aoa","gf","stam","black","path","stick"])l[p]=o[p];let u=o.n,d=o.max,c=o.fuel/o.c.ab,f=o.hp/o.maxHp;if(l.maxHp=100+this.bonus.hp,this.refill(),h){for(let p in l.n)l.n[p]=0;if(n){l.hp=l.maxHp*f;for(let p of["gun","flare","chaff"])l.n[p]=Math.min(l.max[p],u[p])}}else{for(let p in l.n)l.n[p]=d[p]?Math.round(l.max[p]*u[p]/d[p]):0;l.hp=l.maxHp*f,l.fuel=l.c.ab*c}for(let p of this.missiles)p.target===o&&(p.target=l);return this.craft.dispose(),this.pit.dispose(),this.craft=s,this.pit=new Ur(i,t,a),this.pit.st=Bs(t,e),this.bayT=this.bayK=0,h&&this.trip.rearm(),this.cut=.35,this.say(n?`\u6539\u639B${ph[e]}\u6B66\u5668`:`\u63DB\u4E58 ${l.c.name.split(" ")[0]}`),!0}airborne(){this.say(this.strike&&!this.strike.engaged?"\u5E36\u968A\u98DB\u5411\u6575\u8266\u968A\uFF0C\u968A\u53CB\u6703\u8DDF\u4E0A":"\u5347\u7A7A\uFF0C\u7531\u4F60\u64CD\u63A7"),this.input.showStick?.()}nextWave(){let t=++this.wave;if(this.mi===0){let h=2+t,u=["F22","F16","F15"],d=this.player;for(let c=0;c<h;c++){let f=6.283*c/h+G(-.4,.4),p=G(9e3,17e3),y=c<3?u[c]:Re(["F16","F16","F15","F15","F22"]),m=this.enemy(y,P(d.pos.x+Math.sin(f)*p,J(d.pos.y+G(-1e3,1800),1500,8500),d.pos.z+Math.cos(f)*p));m.face(ke.copy(d.pos).sub(m.pos).applyAxisAngle(P(0,1,0),G(-1,1)).setY(0))}this.say(`\u7B2C ${t} \u6CE2\uFF1A\u6575\u6A5F ${h} \u67B6`);return}let e=t+1,i=["B52","B1","B2"],n=t===3?[...i,Re(i)]:Array.from({length:e},()=>Re(["B52","B52","B1","B1","B2"])),s=G(0,6.283),a=P(Math.sin(s),0,Math.cos(s)),o=P(a.z,0,-a.x),l=G(2e4,24e3)+t*900;n.forEach((h,u)=>{let d=a.clone().multiplyScalar(l).addScaledVector(o,(u-(e-1)/2)*G(900,1400)),c=new fh(h,d,this.base);c.pos.y=G(...c.c.alt),c.name=c.c.name,this.bombers.push(c)});for(let h=0;h<t;h++){let u=this.bombers[(h>>1)%this.bombers.length],d=h&1?1:-1,c=[d*(1050+(h>>1)*280),220+(h>>1)*180],f=this.enemy(Re(["F16","F16","F15","F22"]),P().copy(u.pos).addScaledVector(P().crossVectors(u.vd,P(0,1,0)),c[0]).addScaledVector(u.vd,-c[1]).add(P(0,200,0)),u,c);f.face(u.vd),f.speed=u.speed+40}if(this.mi===2)for(let h=0;h<t;h++){let u=(32+h*25+G(-7,7))/57.3,d=16e3+t*2e3+h*1800,c=(h+t)%2?"DESTROYER":"FRIGATE",f=new Vi(c);f.pos.set(Math.sin(u)*d,0,-Math.cos(u)*d),f.face(ke.copy(f.pos).negate()),f.hp=f.maxHp=c==="DESTROYER"?260:210,f.speed=18+2*t,f.isShip=f.big=!0,f.name=c==="DESTROYER"?"\u9A45\u9010\u8266":"\u5DE1\u9632\u8266",f.ssm=c==="DESTROYER"?4:3,f.sam=c==="DESTROYER"?6:4,f.cd=14,f.scd=6,f.radar=new zs,this.ships.push(f)}this.say(`\u7B2C ${t} \u6CE2\uFF1A\u8F5F\u70B8\u6A5F ${e} \u67B6${this.mi===2?`\u3001\u6575\u8266 ${t} \u8258`:""}`,!0),this.audio.play("scramble_alarm",.5)}enemy(t,e,i,n){let s=new bn(t);s.pos.copy(e),s.speed=460,s.hp=s.maxHp=90,s.name=lM[t];let a={F22:[2,3],F16:[2,2],F15:[3,4]}[t];return s.n={srm:a[0],lrm:a[1],flare:6,chaff:5,gun:0},s.pilot=new Hs(s,i,n),this.jets.push(s),s}hostiles(){return[...this.bombers,...this.jets,...this.missiles.filter(t=>t.kind==="SSM")]}fire(t,e,i,n,s){let a=new Os(e,s||ke.copy(t.pos).addScaledVector(t.u||P(0,1,0),-1.6),t.f,i,n);return e==="JSOW"?a.speed=t.speed:t.speed&&!t.isShip&&(a.speed=Math.max(a.speed*(e==="ASM"?1:.8),t.speed*(t.scale??1)+60)),this.missiles.push(a),this.audio.at({JSOW:"jsow_release",ASM:"asm_launch",HARM:"asm_launch"}[e]||"missile_launch",a.pos,1),a}shoot(t){let e=this.player,i=t.toLowerCase();if(this.trip.computer||this.trip.phase==="READY"||this.dead)return this.say("\u5347\u7A7A\u5F8C\u624D\u80FD\u767C\u5C04");if(!e.ready(i))return;if(t==="ASM"&&!e.max.asm)return this.say("\u6C92\u6709\u53CD\u8266\u6B66\u5668\uFF0C\u56DE\u822A\u6BCD\u53EF\u6539\u639B\u5236\u6D77",!0);if(!(e.n[i]>0))return this.say({SRM:"AIM-9X",LRM:"AIM-120",ASM:ti[e.arm]}[t]+" \u5DF2\u7528\u5B8C\uFF0C\u8ACB\u8FD4\u822A\u88DC\u5F48",!0);let n=t==="ASM"?this.shipTarget():this.target;if(!n)return this.say(t==="ASM"?this.strike?"\u9644\u8FD1\u6C92\u6709\u53EF\u653B\u64CA\u7684\u6575\u8266":"\u524D\u65B9\u6C92\u6709\u6575\u8266":"\u6C92\u6709\u76EE\u6A19");let s=n.pos.distanceTo(e.pos),a={SRM:5e3,LRM:15e3,ASM:wn(e)}[t];if(n.isShip&&t!=="ASM")return this.say(e.max.asm?`\u6253\u8239\u8ACB\u7528 ${ti[e.arm]} \u6216\u6A5F\u7832`:"\u6253\u8239\u8ACB\u7528\u6A5F\u7832\uFF0C\u6216\u56DE\u822A\u6BCD\u6539\u639B\u5236\u6D77");if(t!=="ASM"&&!this.locked)return this.say("\u5C1A\u672A\u9396\u5B9A");if(s>a)return this.say(`\u8D85\u51FA\u5C04\u7A0B\uFF08${(s/1e3).toFixed(1)} / ${+(a/1e3).toFixed(1)} \u516C\u91CC\uFF09${t==="ASM"&&e.arm==="JSOW"?"\uFF0C\u722C\u9AD8\u6216\u52A0\u901F\u53EF\u4EE5\u6ED1\u66F4\u9060":""}`);if(t==="SRM"&&ke.copy(n.pos).sub(e.pos).normalize().dot(e.f)<.35)return this.say("\u76EE\u6A19\u4E0D\u5728\u524D\u65B9");let o=Sh(e.key,this.role)[t],l=o[Math.min(e.n[i],o.length)-1];nn[e.key].inside&&!(e.key==="F35"&&t==="SRM")&&(this.bayT=1.3),this.shake.kick(t==="SRM"?.24:.32);let h=this.fire(e,t==="ASM"?e.arm:t,n,!0,P(l[0],l[1],-l[2]).applyQuaternion(e.q).add(e.pos));Gs[h.kind]&&this.strike?.arm(h),e.n[i]--,e.cd[i]=t==="ASM"?2:.7,this.world.puff(e.pos,dm,.8,[.9,.9,.9],.5,2,7),this.say({SRM:"FOX 2",LRM:"FOX 3",ASM:`${ti[e.arm]} ${e.arm==="JSOW"?"\u6295\u653E":"\u767C\u5C04"}`}[t])}shipTarget(){let t=this.player;if(this.strike)return this.strike.shipT;if(this.target?.isShip)return this.target;let e=null,i=-9;for(let n of this.ships){let s=n.pos.distanceTo(t.pos),a=ke.copy(n.pos).sub(t.pos).normalize().dot(t.f);s<38e3&&a>-.25&&a*.8-s/38e3>i&&(i=a*.8-s/38e3,e=n)}return e}bullet(t,e,i,n){let s=nn[t.key]?.gun||[0,0,5];this.bullets.push({p:P(s[0],s[1],-s[2]).applyQuaternion(t.q).add(t.pos),v:e.clone().multiplyScalar(1200).addScaledVector(t.vd,t.speed*t.scale*.5),life:1.7,mine:i,at:n})}gun(t){let e=this.player;this.gunT=Math.max(-.05,(this.gunT||0)-t);let i=this.input.gun&&e.n.gun>0&&!this.trip.computer&&!this.trip.phase?.includes("READY")&&!this.dead;if(this.audio.gun(i),this.firing=i,!!i)for(this.shake.e=Math.max(this.shake.e,.27);this.gunT<=0;){this.gunT+=.045,e.n.gun--;let n=e.f.clone(),s=this.target;if(s&&s.pos.distanceTo(e.pos)<1700){let a=this.lead(s).sub(e.pos).normalize();a.dot(n)>.9982&&(n=a)}n.x+=G(-.0022,.0022),n.y+=G(-.0022,.0022),n.z+=G(-.0022,.0022),this.bullet(e,n.normalize(),!0)}}lead(t){let e=this.player,i=1200+e.speed*e.scale*.5,n=P().copy(t.pos);for(let s=0;s<3;s++)n.copy(t.pos).addScaledVector(t.vd,t.speed*(t.scale??1)*n.distanceTo(e.pos)/i);return n}decoy(t,e){for(let i=0;i<(e?1:2);i++)this.decoys.push({pos:t.pos.clone().addScaledVector(t.f,-6),v:P().copy(t.vd).multiplyScalar(t.speed*t.scale*.75).add(P(G(-25,25),G(-40,-10),G(-25,25))),life:e?3.5:4,chaff:e,puff:0});(t===this.player||t.pos.distanceTo(this.player.pos)<1500)&&this.audio.at("flare_0",t.pos,.8)}counter(){let t=this.player;if(this.dead||this.trip.computer||!t.ready("cm"))return;let e=this.missiles.filter(i=>!i.mine&&i.target===t);if(t.n.flare<=0&&t.n.chaff<=0)return this.say("\u5E72\u64FE\u5F48\u5DF2\u7528\u5B8C\uFF0C\u8ACB\u8FD4\u822A\u88DC\u7D66",!0);t.cd.cm=.5,t.n.flare>0&&(t.n.flare--,this.decoy(t,!1)),t.n.chaff>0&&(e.some(i=>i.kind==="LRM")||!e.length)&&(t.n.chaff--,this.decoy(t,!0))}dropBomb(t){let e=this.sites.filter(n=>n.hp>0);if(!e.length)return;let i=e.find(n=>n.k==="command")&&Math.random()<.5?e.find(n=>n.k==="command"):Re(e);this.bombs.push({pos:t.pos.clone().add(P(0,-3,0)),v:t.vd.clone().multiplyScalar(t.speed*.72),T:i,dmg:t.c.dmg,life:26,q:new re})}hurt(t,e,i,n){if(!(t.hp<=0)&&(t.hp=Math.max(0,t.hp-e),!(typeof t.k=="string"||t.key==="CARRIER"))){if(t===this.player){if(this.shake.kick(.25+e/60),this.flash=.5,t.hp<=0)return this.playerDown("\u4F60\u88AB\u64CA\u843D\u4E86");if(e>20&&Math.random()<.5){let s=Re(["engine","radar"]);this.subs[s]||(this.subs[s]=1,s==="engine"&&(t.engine=.75),this.say(s==="engine"?"\u5F15\u64CE\u53D7\u640D\uFF0C\u63A8\u529B\u4E0B\u964D":"\u96F7\u9054\u53D7\u640D\uFF0C\u8DDD\u96E2\u7E2E\u77ED",!0))}return}if(n&&(this.hitMark=.25),t.hp<=0){let s=t.big?2.4:1.1;t.isShip&&(t.radar||t.own)?this.fx.sink(t):t.kind!=="SSM"&&(this.world.blast(t.pos,s,t.isShip),this.audio.at(t.pos.distanceTo(this.player.pos)<2500?"blast_kill":"blast_far_0",t.pos,1.2)),n&&(this.kills++,this.strike&&!t.kind&&!t.isShip&&this.strike.splashes++,this.score+=t.isShip?900:t.big?600:t.kind?250:400,this.say(t.kind==="SSM"?"\u53CD\u8266\u98DB\u5F48\u5DF2\u6514\u622A":`\u64CA\u843D ${t.name||"\u76EE\u6A19"}`),t.isShip&&this.say(`\u64CA\u6C89${t.name}`)),!t.isShip&&!t.kind&&this.wrecks.push({pos:t.pos.clone(),v:P().copy(t.vd).multiplyScalar(t.speed*.6),q:t.q.clone(),t:7,c:this.crafts.get(t),s:G(-2,2)}),this.crafts.has(t)&&!t.isShip&&this.crafts.delete(t),t.isShip&&(t.sink=1,this.sinking.push(t))}}}wrecks=[];sinking=[];playerDown(t){if(this.dead)return;let e=this.player;e.hp=0,this.trip.phase=null,this.strike?this.strike.lost++:this.lives--,this.dead=4,this.world.blast(e.pos,1.5,!0),this.audio.play("crash",1),this.audio.engine(0,0),this.say(t,!0),this.lives<=0&&this.end(!1,"\u98DB\u6A5F\u5168\u6578\u640D\u5931")}end(t,e){this.over||(this.over={win:t,why:e,t:3.2},t&&(this.score+=this.sites.reduce((i,n)=>i+Math.max(0,n.hp/n.maxHp)*500,0)|0))}update(t){let e=this.world,i=this.player,n=this.input;if(this.time+=t,this.film)return this.film.update(t),this.draw(t);this.shotGap-=t,this.shake.step(t);for(let s of["evade","passT","flash","hitMark","cut"])this[s]=Math.max(0,this[s]-t);if(this.msg&&(this.msg.t-=t)<=0&&(this.msg=null),this.over&&!this.over.done&&(this.over.t-=t)<=0&&(this.over.done=!0,this.onEnd?.(this.over)),this.dead)this.dead-=t,this.dead<=0&&(this.strike?(this.dead=1,this.strike.takeover()):this.lives>0?(this.newJet(),this.say(`\u5099\u7528\u6A5F\u51FA\u52D5\uFF0C\u5269 ${this.lives} \u67B6`)):this.dead=1);else{i.cooldown(t),i.thr=n.thr,n.ab&&!this.trip.phase?i.abCmd=!0:n.ab?i.abCmd=this.trip.phase==="READY"||this.trip.phase==="GUIDE":i.abCmd=!1,!this.trip.update(t)&&this.player===i&&this.fly(t);let a=this.trip.gear();i.gear+=J(a-i.gear,-t/2.8,t/2.8),this.trip.ground&&(i.gear=1),a!==this.gearWant&&(this.gearWant!==void 0&&!this.trip.ground&&this.audio.play("gear",.7),this.gearWant=a),this.trip.computer||this.lowAmmo(),this.gun(t)}this.low80=this.world.ocean&&!this.dead&&!this.trip.phase&&i.pos.y<Fu,this.targets(t),this.enemies(t),this.shots(t),this.waves(t),this.draw(t)}fly(t){let e=this.player,i=this.input,n=this.site,s=this.trip.phase==="GUIDE",a=this.trip.g,o=s&&a.along<6500&&a.along>-1200&&Math.abs(a.side)<2500,l=e.pos.y-this.world.height(e.pos.x,e.pos.z);if(e.post=e.c.tvc&&e.ab&&Math.hypot(i.x,i.y)>.95&&!o&&l>700,i.expert)e.control(i.y,i.x,0,t);else{let d=e.margin(),c=o?.22:1.15,f=e.best()*(o?1:J((d-1.1)/.8,.25,1)),p=i.y*c;d<1.7&&!o&&(p=Math.min(p,.5*(d-1.15)));let y=e.pos,m=Math.hypot(e.vd.x,e.vd.z)||1,g=e.speed*e.scale,_=e.pullOut(Math.max(2,Math.min(5,e.nmax))),E=l-_,b=-9,T=J(l*.7,15,110);for(let C of s?[]:[1.5,3,5,8]){let R=this.world.height(y.x+e.vd.x*g*C,y.z+e.vd.z*g*C);C<4&&(E=Math.min(E,y.y-R-_)),b=Math.max(b,(R+T-y.y)/(g*m*C))}let M=!s&&(E<T&&e.vd.y<-.01||b>Math.max(0,e.vd.y)+.02);M?(p=Math.max(p,Math.atan(Math.max(.1,b))+.06),d<1.7&&(p=Math.min(p,Math.max(.03,.6*(d-1.1)))),f=e.best()):b>-.15&&!s&&(p=Math.max(p,b-.1));let x=J((p-Math.asin(J(e.vd.y,-1,1)))*(M?3:1.6),-.5*f,f),w=i.x*Math.min(o?.16:.62,f)*(M?.15:1);this.auto=M&&e.vd.y<.3,e.turn(w,x,t)}if(o){let d=J(105+i.thr*300,105,420)+(i.ab?60:0),c=e.speed;e.physics(t),e.speed=c+J(d-c,-20*t,10*t)}else e.physics(t);e.scale+=((o&&a.along<5200||e.pos.y-n.y<220&&Math.hypot(e.pos.x,e.pos.z)<5e3&&e.speed<330?.5144:1)-e.scale)*Math.min(1,t*.45),e.pos.y>12500&&(e.pos.y=12500,e.vd.y=Math.min(0,e.vd.y));let h=e.pos.y-3*e.gear,u=e.pos;if(this.agl=l,s&&e.gear>.95){if(n.ship){let[d,c]=n.lane(u);if(Math.abs(d)<13&&c>-92&&c<95&&h<=n.y+.05&&h>n.y-4){if(c<-1)return this.soft(5.5)?this.trip.touch():this.playerDown("\u8457\u8266\u592A\u91CD");u.y=n.y+3.05,e.vd.y=Math.max(0,e.vd.y),this.bolt||(this.bolt=1,this.say("\u6C92\u9264\u5230\uFF0C\u52A0\u6EFF\u6CB9\u9580\u91CD\u98DB",!0))}else h>n.y+30&&(this.bolt=0)}else if(Math.abs(u.x)<26&&-u.z>-1200&&-u.z<1e3&&h<=n.y)return this.soft(6.5)?this.trip.touch():this.playerDown("\u8457\u9678\u592A\u91CD")}if(n.ship){let[d,c]=n.lane(u);if(u.y<19.5&&u.x>-43&&u.x<37&&-u.z>-124&&-u.z<208)return this.playerDown("\u649E\u4E0A\u822A\u6BCD")}if(u.y-(e.gear>.5?2.6:1)<this.world.height(u.x,u.z))return this.playerDown(this.world.ocean?"\u589C\u5165\u6D77\u9762":"\u649E\u4E0A\u5730\u9762");this.pull=!s&&e.vd.y<-.02&&l-e.pullOut(Math.min(6,e.nmax||5))<Math.max(60,-e.vd.y*e.speed*1.1)}soft(t){let e=this.player;return-e.vd.y*e.speed*e.scale<t&&Math.abs(e.r.y)<.3&&e.speed<215}lowAmmo(){let t=this.player,e=[];if(!this.trip.phase){for(let[i,n]of[["srm","AIM-9X"],["lrm","AIM-120"],["asm",ti[t.arm]]])t.max[i]&&t.n[i]<t.max[i]&&t.n[i]<=(i==="asm"?0:1)&&e.push(`${n} ${t.n[i]?"\u5269 1 \u679A":"\u7528\u5B8C"}`);this.low=e.join("\u3001"),this.low&&this.low!==this.lowTold&&(this.lowTold=this.low,this.say(this.low+"\uFF0C\u53EF\u6309\u300C\u8FD4\u822A\u300D\u88DC\u5F48",!0))}}contacts(){let t=this.player,e=this.strike?.overlord,i=t.c.radar*(this.subs.radar?.6:1),n=[];for(let s of this.strike?this.jets:[...this.hostiles(),...this.ships]){let a=s.pos.distanceTo(t.pos);(e?!e.sees(s)||s.hp<=0:a>i*(s.isShip?1:J(s.sig**.5,.6,1.1)))||n.push({h:s,d:a,c:ke.copy(s.pos).sub(t.pos).dot(t.f)/a})}return n}targets(t){let e=this.contacts();this.seen=e;let i=e.find(s=>s.h===this.target&&s.h.hp>0);if(!i||!this.manual&&i.c<-.05){let s=null,a=-9;for(let o of e){if(o.h.isShip&&this.hostiles().length)continue;let l=o.c*1.1-o.d/26e3+(o.h.kind==="SSM"?.15:0);l>a&&(a=l,s=o.h)}s!==this.target&&this.pickTarget(s),this.manual=!1}let n=e.find(s=>s.h===this.target);if(n&&!this.dead&&n.c>(n.d<5e3?.35:.2)&&n.d<(n.h.key==="J31"&&!this.strike?.overlord.up?19e3:38e3)){let s=n.d<5e3?.55:1.15;this.lockT+=t,!this.locked&&this.lockT>=s&&(this.locked=!0,this.audio.play("lock_solid",.45))}else this.lockT=Math.max(0,this.lockT-t*2),this.lockT<=0&&(this.locked=!1)}pickTarget(t){this.target=t,this.lockT=0,this.locked=!1,t&&!this.trip.computer&&this.audio.play("lock_seeking",.3)}cycle(){let t=this.contacts().filter(i=>i.c>-.4).sort((i,n)=>i.d-n.d);if(!t.length)return this.say("\u96F7\u9054\u4E0A\u6C92\u6709\u76EE\u6A19");let e=t.findIndex(i=>i.h===this.target);this.pickTarget(t[(e+1)%t.length].h),this.manual=!0}enemies(t){let e=!1;for(let n of this.jets)n.pilot.update(this,t),e||=n.pilot.locking;this.beingLocked=e&&!this.playerSafe,this.strike?this.strike.update(t):this._shipRadars(t),this.shipState==="LOCK"&&(this.beingLocked=!0);for(let n of this.bombers)n.update(this,t);this.bombers=this.bombers.filter(n=>n.hp>0&&!n.away),this.jets=this.jets.filter(n=>n.hp>0);let i=this.player;if(!this.strike)for(let n of this.ships){let s=n.pos.length();if(s>9e3&&n.pos.addScaledVector(n.vd,n.speed*t),n.cd-=t,n.scd-=t,s<26e3&&n.cd<=0&&n.ssm>0){n.ssm--,n.cd=16;let o=this.fire(n,"SSM",this.sites[0],!1,n.pos.clone().add(P(0,16,0)));o.speed=240,o.name="\u53CD\u8266\u98DB\u5F48",this.say("\u6575\u8266\u767C\u5C04\u53CD\u8266\u98DB\u5F48\uFF0C\u64CA\u843D\u5B83",!0)}if(i.pos.distanceTo(n.pos)<fm&&n.radar.ready&&n.scd<=0&&n.sam>0&&!this.playerSafe&&this.shotGap<=0){n.sam--,n.scd=9,this.shotGap=this.gap;let o=this.fire(n,"LRM",i,!1,n.pos.clone().add(P(0,18,0)));o.f.copy(i.pos).sub(n.pos).normalize(),o.speed=400,o.guide=n}}if(this.ships=this.ships.filter(n=>n.hp>0),this.mi===1&&this.sam.cd.forEach((n,s)=>{if(this.sam.cd[s]-=t,this.sam.cd[s]>0)return;let a=null,o=this.sam.range;for(let l of this.bombers){let h=l.pos.distanceTo(this.sam.at[s]);h<o&&(o=h,a=l)}if(a){this.sam.cd[s]=G(4.8,6)*this.sam.rate;let l=new Os("LRM",this.sam.at[s],ke.copy(a.pos).sub(this.sam.at[s]),a,!1);l.dmg=62,l.friend=!0,l.range=this.sam.range*1.12,l.speed=420,this.missiles.push(l),this.audio.at("missile_launch",l.pos,1)}}),this.fx.update(t),this.ciws-=t,this.guns){let n=this.missiles.filter(s=>s.kind==="SSM");this.gunsTold-=t;for(let s of this.guns.update(t,n,this.bombs,[...this.bombers,...this.jets],(a,o)=>this.audio.at(a,o,.9)))this.hurt(s,9,"CIWS"),this.say("\u8FD1\u8FEB\u7832\u64CA\u843D\u53CD\u8266\u98DB\u5F48");this.gunsTold<=0&&this.guns.firingAt(n)&&(this.gunsTold=12,this.say("\u8FD1\u8FEB\u7832\u958B\u706B"))}if(this.ciws<=0&&(!this.guns||this.guns.firingAt(this.bombs))){let n=this.bombs.find(s=>s.pos.distanceTo(this.base)<1750);n&&(this.ciws=G(1.25,1.75),Math.random()<.7&&(n.life=0,this.world.blast(n.pos,.5)))}}_shipRadars(t){let e=null,i=this.player,n=this.shipState;for(let s of this.ships)s.radar.update(t,s,i,!this.playerSafe&&!this.trip.ground&&i.hp>0,this.decoys,fm,this.bayK||0),(!e||s.radar.k>e.radar.k)&&(e=s);this.shipState=e?.radar.state||"SEARCH",this.shipK=e?.radar.k||0,this.shipState==="LOCK"&&n!=="LOCK"&&this.audio.play("enemy_lock",.6);for(let s of this.missiles)s.guide&&!s.lost&&(s.dark=s.guide.hp>0&&s.guide.radar.k>=1?0:(s.dark||0)+t,s.dark>1.2&&(s.lost=!0))}shots(t){let e=this.world,i=this.player,n=this.world.cam.position;for(let o of this.decoys)o.life-=t,o.pos.addScaledVector(o.v,t),o.v.y-=9.8*t,o.v.multiplyScalar(1-.5*t),o.chaff?o.puff||(o.puff=1,e.puff(o.pos,ke.copy(o.v).multiplyScalar(.2),3,[.8,.82,.85],.35,2,12)):(o.puff-=t,o.puff<=0&&(o.puff=.06,e.puff(o.pos,ke.set(G(-4,4),G(-4,4),G(-4,4)),1.4,[.85,.85,.85],.4,1,4.5)),e.glow(o.pos,1.6*Math.min(1,o.life),3,2.3,1.3,7));this.decoys=this.decoys.filter(o=>o.life>0);for(let o of this.missiles){let l=qs.copy(o.pos),h=o.step(t,this.decoys),u=o.pos.distanceTo(l),d=!o.mine&&!o.friend,c=o.pos.distanceTo(i.pos);if(h==="miss"&&(o.target===i||c<300)&&this.audio.at("missile_pass",o.pos,.8),d&&o.target===i&&(o.decoy||o.lost||h==="miss")&&this.evaded(o),c<90&&!o.passed&&!o.mine&&h!=="hit"&&(o.passed=!0,this.shake.kick(.4*(1-c/130)),this.audio.play("missile_pass",.8)),o.age<o.tm){let f=9+(e.q.puffs<1500?9:0);if(o.trail=(o.trail||0)+u,o.kind!=="SSM"&&o.pos.distanceTo(n)<16e3)for(;o.trail>f;)o.trail-=f,e.puff(ke.copy(o.pos).addScaledVector(o.f,-o.trail-2),qs.set(G(-2,2),G(-1,2),G(-2,2)),o.age<o.tb?5.5:3.6,[.9,.9,.92],.5,1.3,5.5);e.glow(ke.copy(o.pos).addScaledVector(o.f,-2),.9,3.2,2,1,3)}if(o.pos.y<34&&(o.kind==="ASM"||o.kind==="SSM")&&o.pos.distanceTo(n)<6e3&&this.fx.spray(o.pos,u,o),h==="hit"){let f=o.target,p=f.isShip&&(f.own||f.radar&&Gs[o.kind]);this.strike?.hit(f,o),p?(this.fx.hit(f,o),!this.strike&&f.hp>o.dmg&&this.say(`\u547D\u4E2D${f.name}\uFF0C\u5269 ${Math.round((f.hp-o.dmg)/f.maxHp*100)}%`)):e.blast(o.pos,f.isShip?2:.7),p||this.audio.at(o.pos.distanceTo(i.pos)<2500?"blast_near_0":"blast_far_0",o.pos,1),f===i?this.playerSafe||this.hurt(i,o.kind==="SRM"?34:42,o.kind):this.hurt(f,o.dmg,o.kind,o.mine),f.k==="command"&&f.hp>0&&this.say(`${f.name}\u88AB\u64CA\u4E2D`,!0),o.dead=1}else h==="shot"?(e.blast(o.pos,.8),o.dead=1):h?o.dead=1:o.pos.y<e.height(o.pos.x,o.pos.z)&&(e.blast(o.pos,.6,!0),o.dead=1)}if(this.missiles=this.missiles.filter(o=>!o.dead),this.incoming=this.missiles.filter(o=>!o.mine&&!o.friend&&o.target===i&&!o.lost&&!o.decoy),this.passT<=0)for(let o of[...this.jets,...this.strike?this.strike.wings.filter(l=>l.airborne&&this.strike.engaged).map(l=>l.jet):[]]){let l=o.pos.distanceTo(i.pos);if(l<90&&P().copy(o.vd).multiplyScalar(o.speed).sub(ke.copy(i.vd).multiplyScalar(i.speed)).length()>160){this.passT=1.2,this.shake.kick(.5*(1-l/140)),this.audio.play("missile_pass",1,.8);break}}let s=this.incoming.reduce((o,l)=>Math.min(o,l.pos.distanceTo(i.pos)),1e9);this.danger=this.dead||this.playerSafe?0:s<1e9?J(1.05-s/14e3,.5,1):this.beingLocked?.3:0;let a=this.hostiles().concat(this.ships);for(let o of this.bullets){let l=qs.copy(o.p);o.p.addScaledVector(o.v,t),o.life-=t;let h=ke.copy(o.p).sub(l),u=h.length();h.divideScalar(u);let d=(c,f)=>{let p=J(P().copy(c.pos).sub(l).dot(h),0,u);return P().copy(l).addScaledVector(h,p).distanceTo(c.pos)<f};if(o.mine){for(let c of a)if(c.hp>0&&d(c,c.isShip?45:c.big?21:c.kind?9:11)){this.hurt(c,c.isShip?12:18,"GUN",!0),e.puff(o.p,dm,.25,[1.6,1.1,.6],1,1.5,3,1.5,0),o.life=0;break}}else o.at?o.at.hp>0&&d(o.at,11)&&(this.hurt(o.at,5,"GUN"),o.life=0):!this.playerSafe&&i.hp>0&&d(i,7)&&(this.hurt(i,4,"GUN"),o.life=0);o.p.y<e.height(o.p.x,o.p.z)&&(o.life=0),e.glow(o.p,.16,(o.mine,2.6),o.mine?1.7:.9,.5,1.5,P().copy(o.p).addScaledVector(o.v,-.013))}this.bullets=this.bullets.filter(o=>o.life>0);for(let o of this.bombs){o.life-=t;let l=o.T.pos,h=l.x-o.pos.x,u=l.z-o.pos.z,d=Math.hypot(h,u)||1,c=Math.max(120,Math.hypot(o.v.x,o.v.z)),f=Math.max(1,(o.pos.y-l.y)/Math.max(60,-o.v.y+200));o.v.x+=(h/d*Math.min(c,d/f*1.2)-o.v.x)*Math.min(1,.6*t),o.v.z+=(u/d*Math.min(c,d/f*1.2)-o.v.z)*Math.min(1,.6*t),o.v.y-=40*t,o.pos.addScaledVector(o.v,t),o.q.setFromUnitVectors(ke.set(0,0,-1),qs.copy(o.v).normalize()),o.life>0&&o.pos.y<=l.y+6&&(o.life=0,e.blast(o.pos,2.2,!0),this.audio.at("blast_far_0",o.pos,1.3),d<o.T.r+90&&o.T.hp>0&&(o.T.hp=Math.max(0,o.T.hp-o.dmg),this.say(`${o.T.name}\u88AB\u70B8\u4E2D`,!0)))}this.bombs=this.bombs.filter(o=>o.life>0);for(let o of this.sites){let l=o.hp/o.maxHp;l<.7&&Math.random()<t*(l<.35?5:2.5)&&e.puff(ke.copy(o.pos).add(qs.set(G(-12,12),4,G(-12,12))),qs.set(G(-3,3)+5,G(9,16),G(-3,3)),7,[.09,.09,.09],.7,6,34,.5,.1)}}waves(t){if(this.over||this.strike)return;if(this.sites[0]&&this.sites[0].hp<=0)return this.world.blast(this.sites[0].pos,4,!0),this.end(!1,`${this.sites[0].name}\u88AB\u6467\u6BC0`);if(!(this.mi===0?!this.jets.length:!this.bombers.length&&!this.bombs.length&&!this.ships.length&&!this.sinking.some(i=>i.sink<5)&&!this.missiles.some(i=>i.kind==="SSM"))){this.rest=0;return}if(this.jets.length){for(let i of this.jets)this.crafts.get(i)?.dispose(),this.crafts.delete(i);this.jets=[]}if(this.wave>=3)return this.end(!0,"\u4EFB\u52D9\u5B8C\u6210");this.rest||(this.rest=9,this.player.hp=Math.min(this.player.maxHp,this.player.hp+40),this.upgrade=hM[this.mi?"base":"air"],this.say(`\u7B2C ${this.wave} \u6CE2\u6E05\u7A7A\uFF0C\u9078\u4E00\u9805\u5347\u7D1A`),this.onUpgrade?.(this.upgrade)),!(this.upgrade||this.mi===0&&this.trip.phase)&&(this.rest-=t)<=0&&this.nextWave()}choose(t){this.upgrade?.[t][2](this),this.upgrade=null}draw(t){let e=this.world,i=this.player,n=this.strike?this.strike.wings.filter(c=>c.shown).map(c=>c.jet):[],s=this.strike?this.strike.raid.escorts.filter(c=>c.hp>0):[],a=new Set([...this.jets,...n,...s,...this.film?.jets||[],...this.bombers,...this.ships,...this.sinking]);for(let c of a){let f=this.crafts.get(c);if(f===void 0){this.crafts.set(c,null);let p=this.crafts;(c.len?e.ship(c):e.aircraft(c.key,(!!c.wing||!!ls[c.key])&&e.q.puffs>=1500||!!c.big&&!c.isShip,!1,c.wing?.task)).then(y=>{(c.wing||ls[c.key])&&(y.nearD=c.wing?130:260),p===this.crafts&&a.has(c)&&(c.hp>0||c.isShip)?p.set(c,y):y.dispose()})}else f&&(f.update(c.pos,c.q,{burn:c.burn||0,gear:c.gear||0}),c.wing&&f.has&&f.setStores({SRM:c.n.srm,LRM:c.n.lrm,ASM:c.n.asm}));c.big&&c.isShip||c.ab&&e.glow(ke.copy(c.pos).addScaledVector(c.f,-8),.6,2,1.1,.7,1.6)}for(let c of this.friends)c.craft.update(c.pos,c.q);for(let[c,f]of this.crafts)a.has(c)||(f?.dispose(),this.crafts.delete(c));for(let c of this.wrecks)c.t-=t,c.v.y-=30*t,c.pos.addScaledVector(c.v,t),c.q.multiply(new re().setFromAxisAngle(ke.set(.3,.1,1).normalize(),c.s*t)),c.c?.update(c.pos,c.q),Math.random()<t*28&&e.puff(c.pos,ke.set(G(-4,4),4,G(-4,4)),3.5,[1,.5,.2],.8,3,15,.8),c.pos.y<e.height(c.pos.x,c.pos.z)&&(e.blast(c.pos,1.3,!0),c.t=0),c.t<=0&&c.c?.dispose();this.wrecks=this.wrecks.filter(c=>c.t>0);for(let c of this.sinking){c.sink+=t;let f=Math.min(1,c.sink/48),p=f*f*(3-2*f);c.speed*=Math.exp(-t/6),c.pos.addScaledVector(c.vd,c.speed*t),c.pos.y=-3*Math.min(1,c.sink/12)-58*Math.max(1,c.k||1)*Math.max(0,f-.22)**1.5,c.q.copy(c.q0).multiply(new re().setFromEuler(new Qe(c.stern*p,0,c.list*Math.min(1,p*1.6),"XYZ"))),Math.random()<t*16&&e.puff(this.fx.local(c,Re([-9,9]),0,G(-70,60),ke).setY(.6),qs.set(G(-2,2),G(2,9),G(-2,2)),3,[.86,.91,.94],.55,3,13,0,1)}this.sinking=this.sinking.filter(c=>c.sink<48),this.fx?.draw(t),this.guns?.draw(t),this.strike?.draw(t);let o=new Set([...this.missiles,...this.bombs,...this.strike?.sams||[],...this.film?.flight||[]]);for(let c of o){let f=this.marks.get(c);f||(f=Mh(c.mesh||c.kind||"BOMB",!0),e.scene.add(f),this.marks.set(c,f)),f.position.copy(c.pos),f.quaternion.copy(c.q),f.userData.wing&&(f.userData.wing.visible=c.age>.5)}for(let[c,f]of this.marks)o.has(c)||(e.scene.remove(f),this.marks.delete(c));if(this.strike)this.strike.wakes(e.uni.uWake.value);else if(this.mi===2){let c=e.uni.uWake.value;this.ships.slice(0,3).forEach((f,p)=>c[p].set(f.pos.x,f.pos.z,Math.atan2(f.vd.x,-f.vd.z),150));for(let f=this.ships.length;f<3;f++)c[f].w=0;c[3].set(0,-42,0,320)}if(this.craft.g.visible=!this.dead&&!this.film?.hidesPlayer,!this.dead){this.craft.update(i.pos,i.q,{gear:i.gear,burn:i.burn,thr:i.thr,surf:Gp(i,t,this.trip.ground),inside:this.inside,eye:this.pit?.eye});let c=this.trip,f=c.phase==="REARM",p=f?c.had:{SRM:i.n.srm,LRM:i.n.lrm,ASM:i.n.asm};this.craft.setStores(p,f?c.fresh:null),this.bayT=Math.max(0,(this.bayT||0)-t),this.bayK=J((this.bayK||0)+(this.bayT>0||f&&c.t<c.total-2.6?t/.38:-t/.54),0,1),this.craft.setBay(this.bayK,p,f?c.fresh:null)}if(this.pit?.update(this,!!this.inside&&!this.dead,t),this.people(t),this.film||this.effects(t),this.firing){let c=nn[i.key].gun,f=ke.set(c[0],c[1],-c[2]-1).applyQuaternion(i.q).add(i.pos);e.glow(f,.5+Math.random()*.4,3,2,.9)}if(this.trip.phase){let c=e.cam.position,f=this.site;if(c.distanceTo(this.base)<9e3)for(let p of this.lamps)e.glow(p.p,.22,p.c[0]*1.3,p.c[1]*1.3,p.c[2]*1.3,1.1)}let l=this.trip,h=this.site,u=l.phase==="ROLL",d=this.craft&&!this.dead&&h.ship?this.craft.setHook(l.phase?l.hook:0,u?Math.asin(1.9/2.6):9):null;if(d&&u&&l.hook>.02){let c=d.applyQuaternion(i.q).add(i.pos),f=[-15,15].map(y=>{let m=h.at(y,h.wire);return P(m[0],h.y+.16,-m[1])}),[,p]=h.lane(c);p>h.wire&&(c.y=Math.max(c.y,h.y+.16),this.bar(1,f[0],c,.035,2105893),this.bar(2,f[1],c,.035,2105893),l.v>8&&e.glow(c,.16,3,1.9,.8))}for(let c=0;c<3;c++)this.bars?.[c]&&(this.bars[c].visible=this.bars[c].userData.t===this.time)}effects(t){let e=this.player,i=this.world.cam.position,n=[];for(let s of[...this.dead?[]:[e],...this.jets,...this.strike?this.strike.wings.filter(a=>a.shown).map(a=>a.jet):[]]){if(!s.c||s!==e&&(s.gf<4||s.pos.distanceTo(i)>2600))continue;let a=this.tips[s.key];a?n.push([s,a]):a===void 0&&(this.tips[s.key]=null,Us(s.key).then(o=>{let l=o.geo||o[0]?.geo;l&&(this.tips[s.key]=um(s.key,l))}).catch(()=>{}))}n.length>6&&n.sort((s,a)=>(a[0]===e)-(s[0]===e)||s[0].pos.distanceTo(i)-a[0].pos.distanceTo(i)),this.vapour.draw(n,t),this.air.draw(e,!this.dead&&!this.trip.ground&&this.view!=="orbit"&&!this.looking,t)}people(t){let e=this.crew,i=this.trip,n=this.site;if(!e)return;e.begin();let s=n.y,a={x:n.spot?.[0],n:n.spot?.[1],y:s,chi:n.spotChi},o={x:n.launch?.[0],n:n.launch?.[1],y:s,chi:n.launchChi};this.film&&this.film.scene(t,e),i.phase&&!this.dead&&!this.film?.hidesPlayer?(i.phase==="REARM"?e.rearm(a,i.work,i.t,n.ship):i.phase==="IN"&&i.track.len-i.s<60&&e.marshal(a,i.track.len-i.s,i.t),n.ship&&["OUT","LINE","READY","TAKEOFF"].includes(i.phase)&&e.catapult(o,t,i.phase,i.t,i.phase==="OUT"||i.phase==="LINE"?0:i.s,n.run)):e.jbd=0,e.end()}bar(t,e,i,n,s){this.bars??=[];let a=this.bars[t];a||(a=this.bars[t]=new Bt(new Ts(1,1,1,6).rotateX(Math.PI/2),new Ve({color:s,roughness:.5})),this.world.scene.add(a)),a.position.copy(e).add(i).multiplyScalar(.5),a.scale.set(n,n,e.distanceTo(i)),a.lookAt(i),a.visible=!0,a.userData.t=this.time}};var cM=!matchMedia("(pointer: coarse)").matches,Pi="#7ec8ff",ui="#8dffb9",be="#ffc65c",Ie="#ff6257",Li="rgba(170,255,205,.82)",Vh=P(),pm='B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif',Wh=class{constructor(t){this.c=t,this.x=t.getContext("2d")}resize(t,e,i){this.w=t,this.h=e,this.safe=i;let n=Math.min(2,devicePixelRatio||1);this.c.width=t*n,this.c.height=e*n,this.x.setTransform(n,0,0,n,0,0)}clear(){this.x.clearRect(0,0,this.w,this.h)}spot(t,e){return Vh.copy(t).project(e),{x:(Vh.x*.5+.5)*this.w,y:(.5-Vh.y*.5)*this.h,back:Vh.z>1}}text(t,e,i,n=13,s=ui,a="center",o=700){let l=this.x;l.font=`${o} ${n}px ${pm}`,l.textAlign=a,l.textBaseline="middle";let h=l.lineWidth,u=l.strokeStyle;l.lineJoin="round",l.lineWidth=2.4,l.strokeStyle="rgba(4,12,18,.45)",l.strokeText(t,e,i),l.fillStyle=s,l.fillText(t,e,i),l.lineWidth=h,l.strokeStyle=u}line(...t){let e=this.x;e.beginPath();for(let i=0;i<t.length;i+=2)i?e.lineTo(t[i],t[i+1]):e.moveTo(t[i],t[i+1]);e.stroke()}draw(t,e){if(this.my=this.w<780&&(t.sites.length>1||t.strike)?104+this.safe.t:Math.max(this.h*.165,58+this.safe.t),this.clear(),t.film)return t.film.draw(this);let i=this.x,{w:n,h:s,safe:a}=this,o=t.player,l=n/2;if(i.lineWidth=1.6,this._edge(t),i.strokeStyle=ui,t.dead){this._msg(t,l),this._voice(t,a);return}let h=t.trip.computer;if(!h){let m=this.spot(P().copy(o.pos).addScaledVector(o.f,4e3),e),g=this.spot(P().copy(o.pos).addScaledVector(o.vd,4e3),e);g.back||(i.beginPath(),i.arc(g.x,g.y,6,0,7),i.stroke(),this.line(g.x-14,g.y,g.x-6,g.y),this.line(g.x+6,g.y,g.x+14,g.y),this.line(g.x,g.y-6,g.x,g.y-11)),m.back||(i.strokeStyle=Li,this.line(m.x-7,m.y,m.x+7,m.y),this.line(m.x,m.y-7,m.x,m.y+7));let _=P(o.f.x,0,o.f.z).normalize(),E=P(-_.z,0,_.x);i.strokeStyle=Li,i.save(),i.beginPath(),i.rect(l-130,s*.16,260,s*(t.inside?.42:.62)),i.clip();for(let b of[-60,-40,-20,0,20,40,60]){let T=b/57.3,M=P().copy(o.pos).addScaledVector(_,4e3*Math.cos(T));M.y+=4e3*Math.sin(T);let x=b?420:900,w=this.spot(P().copy(M).addScaledVector(E,-x),e),C=this.spot(P().copy(M).addScaledVector(E,x),e);if(w.back||C.back)continue;let R=(C.x-w.x)*.3,N=(C.y-w.y)*.3;i.setLineDash(b<0?[5,4]:[]),this.line(w.x,w.y,w.x+R,w.y+N),this.line(C.x,C.y,C.x-R,C.y-N),b&&this.text(Math.abs(b),w.x-10,w.y,10,Li)}i.setLineDash([]),i.restore(),i.strokeStyle=ui}let u=l-(h?70:Math.min(170,n*.2)),d=l+(h?70:Math.min(170,n*.2)),c=h?s-a.b-34:s*.47,f=Math.round(o.speed),p=Math.max(0,Math.round(o.pos.y-(t.trip.phase?t.site.y+3:0)));i.lineWidth=1.2,i.strokeStyle=Li,i.fillStyle="rgba(10,18,20,.28)";for(let[m,g]of[[u,54],[d,70]])i.fillRect(m-g/2,c-13,g,25),i.strokeRect(m-g/2,c-13,g,25);if(i.lineWidth=1.6,i.strokeStyle=ui,!h&&!t.trip.ground){let m=J((o.ps||0)/150,-1,1)*26,g=u+36,_=m<-7?be:ui;i.strokeStyle=Li,this.line(g-4,c,g+4,c),Math.abs(m)>1.5&&(i.strokeStyle=i.fillStyle=_,i.lineWidth=2.5,this.line(g,c,g,c-m),i.beginPath(),i.moveTo(g,c-m-Math.sign(m)*7),i.lineTo(g-5,c-m),i.lineTo(g+5,c-m),i.fill(),i.lineWidth=1.6),i.strokeStyle=ui}if(this.text(f,u,c,18,o.lim==="STALL"?Ie:ui,"center",700),this.text("\u7BC0",u,c+21,10,Li),this.text(p.toLocaleString(),d,c,18,t.pull?Ie:ui,"center",700),this.text(t.trip.phase?"\u516C\u5C3A\uFF08\u96E2\u8DD1\u9053\uFF09".replace("\u8DD1\u9053",t.site.ship?"\u7532\u677F":"\u8DD1\u9053"):"\u516C\u5C3A",d,c+21,10,Li),!h){o.lim==="STALL"?Math.floor(t.time*5)%2&&this.text("\u5931\u901F\uFF0C\u653E\u9B06\u6416\u687F\u4E26\u52A0\u901F",l,s*.62,17,Ie,"center",700):o.lim&&this.text(o.lim==="G"?"G \u529B\u4E0A\u9650":"\u653B\u89D2\u4E0A\u9650",u,c+52,10,be),t.auto&&this.text("\u81EA\u52D5\u62C9\u8D77",l,s*.62,14,be,"center",700),this.text(`${o.gf.toFixed(1)} G`,u,c+37,11,o.gf>7?be:Li);let m=(Math.round(Math.atan2(o.vd.x,-o.vd.z)*57.3)+360)%360;this.text(String(m).padStart(3,"0")+"\xB0",d,c+37,11,Li)}if(this._radar(t,a),t.trip.phase==="GUIDE"&&this._gates(t,e,l),h||(this._bandits(t,e,l),t.strike&&(this._fleet(t,e,l),this._waves(t,l)),this._target(t,e,l)),t.hitMark>0){i.strokeStyle="#fff";let m=t.aim||{x:l,y:s*.4};for(let[g,_]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(m.x+g*7,m.y+_*7,m.x+g*14,m.y+_*14)}t.pull&&!t.auto&&o.lim!=="STALL"&&this.text("\u62C9\u8D77",l,s*.62,26,Ie,"center",800);let y=t.incoming||[];if(y.length&&!t.playerSafe){let m=Math.min(...y.map(g=>g.pos.distanceTo(o.pos)));Math.floor(t.time*5)%2&&this.text(`\u98DB\u5F48\u4F86\u8972 ${(m/1e3).toFixed(1)} \u516C\u91CC\uFF0C\u653E\u5E72\u64FE\u5F48\u4E26\u6025\u8F49`,l,this.my+25,15,Ie,"center",800),i.fillStyle=Ie;for(let g of y){let _=P().copy(g.pos).sub(o.pos),E=Math.atan2(_.dot(o.r),_.dot(o.f)),b=l+Math.sin(E)*s*.3,T=s*.47-Math.cos(E)*s*.3;i.save(),i.translate(b,T),i.rotate(E),i.beginPath(),i.moveTo(0,-9),i.lineTo(-7,6),i.lineTo(7,6),i.fill(),i.restore()}}else t.shipState==="LOCK"?this.text("\u6575\u8266\u96F7\u9054\u9396\u5B9A\uFF0C\u964D\u5230 80 \u516C\u5C3A\u4EE5\u4E0B\u64FA\u812B",l,this.my+25,14,Ie,"center",800):t.beingLocked?this.text("\u88AB\u6575\u65B9\u96F7\u9054\u9396\u5B9A",l,this.my+25,13,be):t.shipState==="TRACK"&&this.text(`\u6575\u8266\u96F7\u9054\u8FFD\u8E64\u4E2D ${Math.round(t.shipK*100)}%`,l,this.my+25,13,be);if(t.low80&&!y.length&&this.text("\u8CBC\u6D77\u98DB\u884C\uFF0C\u96F7\u9054\u96E3\u4EE5\u9396\u5B9A",l,this.my+(t.shipState==="TRACK"?63:25),12,ui),t.evade>0&&(i.globalAlpha=Math.min(1,t.evade*2),this.text("EVADED",l,s*.3,30,ui,"center",800),i.globalAlpha=1),this._status(t,a),this._msg(t,l),this._voice(t,a),o.black>.02){let m=i.createRadialGradient(l,s/2,s*.2*(1-o.black),l,s/2,s*(1.1-o.black*.6));m.addColorStop(0,`rgba(0,0,0,${Math.max(0,o.black-.5)})`),m.addColorStop(1,`rgba(0,0,0,${Math.min(1,o.black*1.6)})`),i.fillStyle=m,i.fillRect(0,0,n,s)}t.flash>0&&(i.fillStyle=`rgba(220,40,30,${t.flash*.5})`,i.fillRect(0,0,n,s))}_target(t,e,i){let n=t.target,s=this.x,a=t.player,{w:o,h:l}=this;if(t.aim=null,!n)return;let h=n.pos.distanceTo(a.pos),u=this.spot(n.pos,e),d=t.locked?Ie:ui,c=(h/1e3).toFixed(1)+" \u516C\u91CC";if(s.strokeStyle=d,u.back||u.x<40||u.x>o-40||u.y<30||u.y>l-30){let g=P().copy(n.pos).sub(a.pos).applyQuaternion(e.quaternion.clone().invert()),_=Math.atan2(g.x,g.y),E=i+Math.sin(_)*Math.min(o*.35,270),b=l*.47-Math.cos(_)*l*.29;s.save(),s.translate(E,b),s.rotate(_),s.fillStyle=d,s.beginPath(),s.moveTo(0,-11),s.lineTo(-7,5),s.lineTo(0,1),s.lineTo(7,5),s.fill(),s.restore(),this.text(`${n.name||"\u76EE\u6A19"} ${c}`,E,b+(b>l*.5?-18:20),11,d);return}let f=15;t.locked&&(s.beginPath(),s.moveTo(u.x,u.y-f-3),s.lineTo(u.x+f+3,u.y),s.lineTo(u.x,u.y+f+3),s.lineTo(u.x-f-3,u.y),s.closePath(),s.stroke());for(let[g,_]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(u.x+g*f,u.y+_*(f-7),u.x+g*f,u.y+_*f,u.x+g*(f-7),u.y+_*f);let p=t.strike?.shipT&&this.spot(P().copy(t.strike.shipT.pos).setY(t.strike.shipT.c.deck+12),e),y=p&&!p.back&&Math.abs(p.x-u.x)<120&&Math.abs(p.y-u.y)<60;y?this.text(`${n.name||"\u76EE\u6A19"}\u3000${c}`,u.x+f+60,u.y-6,11,d,"left"):this.text(`${n.name||"\u76EE\u6A19"}\u3000${c}`,u.x,u.y+f+13,11,d);let m=n.hp/n.maxHp;if(m<1&&(s.fillStyle="rgba(0,0,0,.4)",s.fillRect(u.x-16,u.y-f-9,32,3),s.fillStyle=d,s.fillRect(u.x-16,u.y-f-9,32*m,3)),!t.locked&&t.lockT>0&&(s.beginPath(),s.arc(u.x,u.y,f+8,-1.57,-1.57+6.28*Math.min(1,t.lockT/(h<5e3?.55:1.15))),s.stroke()),t.locked&&this.text(n.isShip?a.n.asm?h<wn(a)?`${ti[a.arm]} \u53EF\u767C\u5C04`:`\u5C04\u7A0B ${(wn(a)/1e3).toFixed(0)} \u516C\u91CC\uFF0C\u518D\u9AD8\u6216\u518D\u8FD1\u4E00\u9EDE`:"\u7528\u6A5F\u7832\u653B\u64CA":h<5e3?"AIM-9X \u53EF\u767C\u5C04":h<15e3?"AIM-120 \u53EF\u767C\u5C04":"\u63A5\u8FD1\u4E2D",y?u.x+f+60:u.x,y?u.y-21:u.y-f-18,11,Ie,y?"left":"center"),h<1700){let g=this.spot(t.lead(n),e);g.back||(t.aim=g,s.strokeStyle=be,s.beginPath(),s.arc(g.x,g.y,9,0,7),s.stroke(),s.fillStyle=be,s.fillRect(g.x-1.5,g.y-1.5,3,3),this.text("\u6A5F\u7832",g.x,g.y-16,10,be))}}_radar(t,e){let i=this.x,n=Math.min(44,this.h*.115),s=e.l+14+n,a=e.t+10+n,o=t.player,l=n/(t.strike?48e3:26e3),h=Math.atan2(o.f.x,-o.f.z),u=Math.cos(h),d=Math.sin(h);i.fillStyle="rgba(6,20,26,.42)",i.beginPath(),i.arc(s,a,n,0,7),i.fill(),i.strokeStyle="rgba(141,255,185,.35)",i.lineWidth=1,i.stroke(),i.beginPath(),i.arc(s,a,n/2,0,7),i.stroke();let c=(f,p,y,m)=>{let g=f.x-o.pos.x,_=-(f.z-o.pos.z),E=(g*u-_*d)*l,b=(g*d+_*u)*l,T=Math.hypot(E,b);T>n-3&&(E*=(n-3)/T,b*=(n-3)/T),i.fillStyle=p,m?i.fillRect(s+E-y,a-b-y,2*y,2*y):(i.beginPath(),i.arc(s+E,a-b,y,0,7),i.fill())};i.save(),i.beginPath(),i.arc(s,a,n,0,7),i.clip();for(let f of t.ships){let p=f.radar.state;if(p==="SEARCH")continue;let y=f.pos.x-o.pos.x,m=o.pos.z-f.pos.z,g=s+(y*u-m*d)*l,_=a-(y*d+m*u)*l;i.strokeStyle=p==="LOCK"?Ie:be,i.lineWidth=p==="LOCK"?1.8:1,t.strike||(i.beginPath(),i.arc(g,_,11e3*l,0,7),i.stroke()),this.line(s,a,g,_)}if(i.restore(),c(t.base,Pi,3,!0),t.strike){let f=t.strike.overlord;f.up&&(c(f.pos,Pi,3.4),c(f.pos,"#0a1a22",1.6));for(let p of t.strike.alive)f.sees(p)&&c(p.pos,p===t.strike.shipT?"#fff":p.out?Li:Ie,2.4,!0);for(let p of t.strike.wings)p.airborne&&c(p.jet.pos,Pi,1.8)}for(let f of t.seen||[])c(f.h.pos,f.h===t.target?"#fff":f.h.kind?Ie:be,f.h.big?3:2.2,f.h.isShip);for(let f of t.incoming||[])c(f.pos,Ie,2);i.fillStyle=ui,i.beginPath(),i.moveTo(s,a-5),i.lineTo(s-3.5,a+4),i.lineTo(s+3.5,a+4),i.fill(),i.lineWidth=1.6}_status(t,e){let i=this.x,n=e.l+14+2*Math.min(44,this.h*.115)+12,s=t.player,a=e.t+18,o=(l,h,u)=>{this.text(l,n,a,11,"#e6f4ee","left"),i.fillStyle="rgba(6,20,26,.5)",i.fillRect(n+58,a-3,62,6),i.fillStyle=h<.35?Ie:h<.7?be:u,i.fillRect(n+58,a-3,62*J(h,0,1),6),a+=16};o("\u6A5F\u9AD4",s.hp/s.maxHp,ui);for(let l of t.sites)o(l.name,l.hp/l.maxHp,"#7ec8ff");if(t.strike)return this._flights(t,n,a,e);this.text(`\u7B2C ${t.wave} / 3 \u6CE2\u3000\u5269 ${t.hostiles().filter(l=>!l.kind).length+t.ships.length}\u3000\u6A5F ${t.lives}`,n,a,11,"#e6f4ee","left")}_flights(t,e,i,n){let s=t.strike,a=this.x,o=s.ships[0],l=o.hp/o.maxHp,[h,u]=s.radars(),d="#e6f4ee",c=y=>s.wings.filter(m=>m.role===y&&m.alive).length+(s.role===y&&!t.dead?1:0);this.text("\u5C71\u6771\u8266",e,i,11,d,"left"),a.fillStyle="rgba(6,20,26,.5)",a.fillRect(e+58,i-3,62,6),a.fillStyle=Ie,a.fillRect(e+58,i-3,62*J(l,0,1),6),s.deckOut>0&&this.text(`\u7532\u677F\u53D7\u640D ${Math.ceil(s.deckOut)} \u79D2`,e+126,i,11,be,"left"),i+=16;let f=s.overlord;if(this.text("E-2D",e,i,11,d,"left"),f.up){let y=f.hp/f.maxHp;a.fillStyle="rgba(6,20,26,.5)",a.fillRect(e+58,i-3,62,6),a.fillStyle=y<.5?Ie:Pi,a.fillRect(e+58,i-3,62*y,6)}else this.text("\u5931\u806F\uFF0C\u8CC7\u6599\u93C8\u4E2D\u65B7",e+58,i,11,Ie,"left");if(this.text(`\u6575\u8266 ${s.alive.length}/7\u3000\u96F7\u9054 ${h}/${u}\u3000\u6575\u6A5F ${f.up?t.jets.length:`${(t.seen||[]).length} \u4EE5\u4E0A`}`,e,i+16,11,d,"left"),this.text(`\u58D3\u5236 ${c("SEAD")}/5\u3000\u53CD\u8266 ${c("SEA")}/5\u3000\u968A\u53CB${s.engaged?s.order==="HOLD"?"\u5F85\u547D":{SWEEP:"\u5236\u7A7A\u6E05\u5834",SEAD:"\u96FB\u6230\u58D3\u5236",ALPHA:"\u98FD\u548C\u53CD\u8266",DEFEND:"\u8B77\u885B E-2D"}[f.cmd]||"\u653B\u64CA":"\u7DE8\u968A\u4E2D"}`,e,i+32,11,Pi,"left"),t.trip.computer)return;let p=n.t+10+2*Math.min(44,this.h*.115)+18;p=Math.max(p,i+52);for(let[y,m]of s.log.slice().reverse())s.clock-y<7&&(this.text(m,n.l+14,p,11,"rgba(214,232,240,.9)","left",400),p+=15);if(cM&&f.up){p+=6;for(let y in Ch){let[m,g]=Ch[y],_=f.cmd===g;this.text(y,n.l+18,p,11,_?be:Pi,"left",700),this.text(m,n.l+32,p,11,_?be:"rgba(214,232,240,.85)","left",_?700:400),p+=15}}}_edge(t){let e=t.danger||0,i=this.x,{w:n,h:s}=this;if(e<.05)return;this.beat=(this.beat||0)+(t.time-(this.last??t.time))*(1.4+1.6*e)*6.283,this.last=t.time;let a=(e>.4?.3+.35*e:.22)*(.55+.45*Math.sin(this.beat)),o=Math.min(n,s)*(.13+.09*e),l=`rgba(255,38,28,${a})`,h="rgba(255,38,28,0)";for(let[u,d,c,f,p,y,m,g]of[[0,0,o,0,0,0,o,s],[n,0,n-o,0,n-o,0,o,s],[0,0,0,o,0,0,n,o],[0,s,0,s-o,0,s-o,n,o]]){let _=i.createLinearGradient(u,d,c,f);_.addColorStop(0,l),_.addColorStop(1,h),i.fillStyle=_,i.fillRect(p,y,m,g)}}box(t,e,i){let n=this.x,s=e*.45;n.strokeStyle=i;for(let[a,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(t.x+a*e,t.y+o*(e-s),t.x+a*e,t.y+o*e,t.x+a*(e-s),t.y+o*e)}_bandits(t,e,i){let n=this.x,{w:s,h:a}=this,o=t.player,l=0;for(let h of[...t.seen||[]].sort((u,d)=>u.d-d.d)){if(h.h===t.target||h.h.isShip||h.d>6e4)continue;let u=this.spot(h.h.pos,e),d=u.back||u.x<14||u.x>s-14||u.y<14||u.y>a-14;if(n.lineWidth=1.3,n.globalAlpha=h.d<25e3?.95:.6,!d)this.box(u,h.d<6e3?11:8,Ie),h.d<25e3&&this.text(`${h.h.name||""} ${(h.d/1e3).toFixed(0)}`,u.x,u.y+18,9,Ie);else if(h.d<22e3&&l++<3){let c=P().copy(h.h.pos).sub(o.pos).applyQuaternion(e.quaternion.clone().invert()),f=Math.atan2(c.x,c.y);n.save(),n.translate(i+Math.sin(f)*Math.min(s*.42,330),a*.47-Math.cos(f)*a*.36),n.rotate(f),n.beginPath(),n.moveTo(0,-7),n.lineTo(-5,4),n.lineTo(5,4),n.closePath(),n.stroke(),n.restore()}}n.globalAlpha=1,n.lineWidth=1.6}_fleet(t,e,i){let n=t.strike,s=this.x,a=t.player,{w:o,h:l}=this,h=[];for(let d of n.wings)if(d.airborne){let c=d.jet.pos.distanceTo(a.pos);if(c>9e3)continue;let f=this.spot(d.jet.pos,e);if(f.back)continue;s.lineWidth=1.3,this.box(f,c<3500?12:8,Pi),s.lineWidth=1.6,c<3500&&this.text(d.name,f.x,f.y-21,10,Pi)}let u=n.overlord;if(u.up){let d=u.pos.distanceTo(a.pos),c=this.spot(u.pos,e),f=n.G.missiles.some(p=>p.target===u&&!p.lost)||u.hunters().some(p=>p.pos.distanceTo(u.pos)<12e3);!c.back&&d<45e3&&(this.box(c,10,f?be:Pi),this.text(`E-2D ${(d/1e3).toFixed(0)}`,c.x,c.y-19,10,f?be:Pi))}for(let d of[...n.alive].sort((c,f)=>(f===n.shipT)-(c===n.shipT))){let c=d.pos.distanceTo(a.pos),f=d===n.shipT;if(c>8e4&&!f)continue;let p=this.spot(P().copy(d.pos).setY(d.c.deck+12),e),y=f?be:d.out?Li:Ie;if(p.back||p.x<40||p.x>o-40||p.y<30||p.y>l-30){if(!f)continue;let g=P().copy(d.pos).sub(a.pos).applyQuaternion(e.quaternion.clone().invert()),_=Math.atan2(g.x,g.y),E=i+Math.sin(_)*Math.min(o*.3,230),b=l*.47-Math.cos(_)*l*.25;s.save(),s.translate(E,b),s.rotate(_),s.fillStyle=be,s.beginPath(),s.moveTo(0,-9),s.lineTo(-6,5),s.lineTo(6,5),s.fill(),s.restore(),this.text(`${d.name} ${(c/1e3).toFixed(0)} \u516C\u91CC`,E,b+18,11,be);continue}if(s.strokeStyle=y,s.lineWidth=f?2:1.2,s.strokeRect(p.x-7,p.y-5,14,10),s.lineWidth=1.6,!(!f&&h.some(g=>Math.abs(g[0]-p.x)<62&&Math.abs(g[1]-p.y)<34))&&(h.push([p.x,p.y]),this.text(f?`${d.name}\u3000${(c/1e3).toFixed(0)} \u516C\u91CC`:d.name,p.x,p.y+16,f?12:10,y),f)){let g=wn(a),_=d.c.radar?d.out?"\u96F7\u9054\u5931\u6548":d.jam>.3?"\u96F7\u9054\u53D7\u5E72\u64FE":"\u96F7\u9054\u904B\u4F5C\u4E2D":"\u6C92\u6709\u96F7\u9054";this.text(_,p.x,p.y+30,10,d.out?Li:d.jam>.3?Pi:be),a.max.asm&&this.text(a.n.asm?c<g?`${ti[a.arm]} \u53EF\u767C\u5C04`:`\u5C04\u7A0B ${(g/1e3).toFixed(0)} \u516C\u91CC`:`${ti[a.arm]} \u7528\u5B8C\uFF0C\u8FD4\u822A\u88DC\u5F48`,p.x,p.y-15,11,a.n.asm&&c<g?Ie:be)}}}_waves(t,e){let i=t.strike,n=this.x,s=i.sources().length,a=i.jamming();if(!s)return;let o=this.h*.47;n.strokeStyle=Pi,n.lineWidth=a?2.4:1.6;for(let h=0;h<3;h++){let u=(t.time*.55+h/3)%1,d=this.h*(.12+.3*u);n.globalAlpha=(a?.85:.5)*(1-u)*Math.min(1,u*6);for(let c of[0,Math.PI])n.beginPath(),n.arc(e,o,d,c-.62,c+.62),n.stroke()}n.globalAlpha=1,n.lineWidth=1.6;let l=a?i.jammer.left:Math.max(0,...i.wings.map(h=>h.jam?.active?h.jam.left:0));this.text(`\u96FB\u6230\u5E72\u64FE\u4E2D ${Math.ceil(l)} \u79D2`,e,this.my+44,12,Pi)}_voice(t,e){let i=t.strike?.awacs.voice.now,n=this.x;if(!i)return;let s=e.l+172,a=this.w-e.r-238,o=a-s-16,l=this.w<760?12:15,h=(s+a)/2;n.font=`700 ${l}px B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`;let u=Ph[i.who],d=n.measureText(u).width+10,c=[["",d]];for(let T of i.text.match(/[^，。！：]+[，。！：]?/g)){let M=n.measureText(T).width,x=c[c.length-1];x[1]+M>o&&x[0]?c.push([T,M]):(x[0]+=T,x[1]+=M)}let f=[],p=this.w<760?10:12;if(i.en){n.font=`400 ${p}px ${pm}`;let T="";for(let M of i.en.split(" "))T&&n.measureText(T+" "+M).width>o?(f.push(T),T=M):T=T?T+" "+M:M;f.push(T)}let y=l*1.45,m=p*1.35,g=Math.max(0,...f.map(T=>n.measureText(T).width)),_=Math.max(g,...c.map(T=>T[1])),E=y*c.length+m*f.length,b=this.h-e.b-(t.trip.computer?66:10)-E;n.fillStyle="rgba(6,14,18,.62)",n.fillRect(h-_/2-8,b-3,_+16,E+6),f.forEach((T,M)=>this.text(T,h-g/2,b+y*c.length+m*(M+.5),p,"#b9cbd4","left",400)),c.forEach(([T,M],x)=>{let w=h-M/2,C=b+y*(x+.5);x||this.text(u,w,C,l,"#ffc65c","left",700),this.text(T,w+(x?0:d),C,l,"#eef2f4","left",700)})}_msg(t,e){t.msg&&this.text(t.msg.s,e,this.my,16,t.msg.bad?be:"#eafff3","center",700),t.trip.label&&t.trip.computer&&this.text(t.trip.label,e,this.my+21,12,Li)}_gates(t,e,i){let n=this.x,{o:s,r:a}=t.trip.gates(),o=t.trip.g;for(let l of s){if(o&&l.d>o.along-40)continue;let h=[[-1,-.62],[1,-.62],[1,.62],[-1,.62]].map(([u,d])=>this.spot(P().copy(l.p).addScaledVector(a,u*l.w).add(P(0,d*l.w,0)),e));h.some(u=>u.back)||(n.strokeStyle=ui,n.globalAlpha=J(1.15-(o.along-l.d)/4200,.25,1),n.beginPath(),h.forEach((u,d)=>d?n.lineTo(u.x,u.y):n.moveTo(u.x,u.y)),n.closePath(),n.stroke())}if(n.globalAlpha=1,!!o)if(o.along>6500||o.along<-300){let l=t.site,h=[Math.sin(l.chi),Math.cos(l.chi)],u=P(l.touch[0]-h[0]*6e3,l.y+330,-(l.touch[1]-h[1]*6e3)),d=this.spot(u,e),c=t.player,f=u.distanceTo(c.pos);if(!d.back&&d.x>20&&d.x<this.w-20&&d.y>20&&d.y<this.h-20)n.strokeStyle=ui,n.strokeRect(d.x-12,d.y-12,24,24),this.text(`\u9032\u5834\u9EDE ${(f/1e3).toFixed(1)} \u516C\u91CC`,d.x,d.y+24,11);else{let p=P().copy(u).sub(c.pos),y=Math.atan2(p.dot(c.r),p.dot(c.f));this.text(`${y>0?"\u53F3\u8F49 \u25B6":"\u25C0 \u5DE6\u8F49"}\u3000\u9032\u5834\u9EDE ${(f/1e3).toFixed(1)} \u516C\u91CC`,i,this.h*.3,13)}}else{let l=t.player.speed,h=t.player.c.vref;this.text(`${Math.round(o.along)} \u516C\u5C3A\u3000${o.high>12+o.along*.012?"\u504F\u9AD8":o.high<-8-o.along*.012?"\u504F\u4F4E":"\u9AD8\u5EA6\u6B63\u78BA"}\u3000${l>h+25?"\u592A\u5FEB":l<h-18?"\u592A\u6162":"\u901F\u5EA6\u6B63\u78BA"}\uFF08${h} \u7BC0\uFF09`,i,this.h*.74,13,Math.abs(o.high)<12+o.along*.012?ui:be)}}};var ld=["ext_idle","ext_mil","ext_ab","int_mil","wind_low","gun_loop","warning","enemy_lock","roll"],uM=["gun_tail","missile_launch","missile_pass","blast_near_0","blast_far_0","blast_kill","crash","flare_0","altitude_warning","lock_seeking","lock_solid","reload","gear","tyre","scramble_alarm","burner_light","asm_launch","jsow_release","ship_hit","ship_sink","ciws","jammer","hawkeye","klaxon","radio"],qh=class{constructor(){this.b={},this.l={},this.volume=1,this.listener=null}unlock(){if(this.c){this.c.state!=="running"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let i=e.createDynamicsCompressor();this.out=e.createGain(),this.out.gain.value=this.volume,this.out.connect(i),i.connect(e.destination),e.resume();for(let n of[...ld,...uM])fetch(ch(n)).then(s=>s.arrayBuffer()).then(s=>new Promise((a,o)=>e.decodeAudioData(s,a,o))).then(s=>{this.b[n]=s,ld.includes(n)&&this._loop(n,s)}).catch(s=>console.warn("sound",n,s))}_loop(t,e){let i=this.c,n=e.sampleRate,s=Math.round(.06*n),a=Math.round(.12*n),o=e.length-2*s-a;if(o<n*.2){this._run(t,e);return}let l=i.createBuffer(1,o,n),h=e.getChannelData(0),u=l.getChannelData(0);for(let d=0;d<o;d++){let c=d<a?d/a:1;u[d]=h[s+d]*c+(d<a?h[s+o+d]*(1-c):0)}this._run(t,l)}_run(t,e){let i=this.c.createBufferSource(),n=this.c.createGain();i.buffer=e,i.loop=!0,n.gain.value=0,i.connect(n),n.connect(this.out),i.start(),this.l[t]={s:i,g:n}}async voices(t){if(this.vb||!this.c)return;let e=await fetch(ch("voice")).then(a=>a.arrayBuffer()),i=await new Promise((a,o)=>this.c.decodeAudioData(e,a,o)),n=i.getChannelData(0),s=0;for(;s<n.length&&Math.abs(n[s])<.02;)s++;this.late=s/i.sampleRate-t.index.voice.onset,this.vb=i}speak(t){if(this.hush(),!this.vb||this.c.state!=="running")return;let e=this.vg=this.c.createGain();e.gain.value=1.25,e.connect(this.out);let i=this.c.currentTime+.03;for(let[n,s]of t){let a=this.c.createBufferSource();a.buffer=this.vb,a.connect(e),a.start(i,Math.max(0,n+this.late),s+.04),i+=s}this.until=i}hush(){if(!this.vg)return;let t=this.vg;this.vg=null,this.until=0,t.gain.setTargetAtTime(0,this.c.currentTime,.03),setTimeout(()=>t.disconnect(),200)}set(t,e,i=1){let n=this.l[t];if(!n)return;let s=this.c.currentTime;n.g.gain.setTargetAtTime(e,s,.08),n.s.playbackRate.setTargetAtTime(i,s,.12)}play(t,e=1,i=1,n=0){let s=this.b[t];if(!s||this.c.state!=="running")return;let a=this.c.createBufferSource(),o=this.c.createGain();if(a.buffer=s,a.playbackRate.value=i,o.gain.value=e,a.connect(o),this.c.createStereoPanner){let l=this.c.createStereoPanner();l.pan.value=n,o.connect(l),l.connect(this.out)}else o.connect(this.out);return a.start(),a}at(t,e,i=1,n=0){let s=this.listener;if(!s)return this.play(t,i);let a=e.x-s.position.x,o=e.y-s.position.y,l=e.z-s.position.z,h=Math.hypot(a,o,l),u=s.matrixWorld.elements,d=Math.max(n,i*Math.min(1,260/(h+120))*1.3);if(d<.015)return;let c=Math.min(2.5,h/1400)*1e3,f=(a*u[0]+o*u[1]+l*u[2])/(h+1)*.7;setTimeout(()=>this.play(t,d,.94+Math.random()*.12,f),c)}engine(t,e,i=0,n=!1){let s=(n?.45:1)*(this.until>this.c?.currentTime?.55:1);this.set("ext_idle",t>.01?.28*(1-t*.7)*s:0,.9+t*.4),this.set("ext_mil",n?0:.5*t*t*s,.75+t*.35),this.set("int_mil",n?.6*t:0,.8+t*.3),this.set("ext_ab",.65*e*s,1),this.set("wind_low",Math.min(.5,(i/900)**2*.6)*(n?1.2:.7),.8+i/1400)}gun(t){t!==this.g&&(this.g=t,this.set("gun_loop",t?.8:0),t||this.play("gun_tail",.6))}alarms(t,e,i){this.set("warning",t?.4+.2*t:0,1+.7*Math.max(0,t-.5)*2),this.set("enemy_lock",e&&!t?.25:0),this.set("roll",i,.7+i)}quiet(t){this.c&&(t?this.c.suspend():this.c.resume())}silence(){this.radio?.stop();for(let t of ld)this.set(t,0);this.g=!1}};var dM=["F22","F16","F15","F35","F18","EA18G","J15","J31"],hd={B52:49,B1:45,B2:46},mm=[...fs.map(r=>[r.key,r.full,r.len]),["SHANDONG","\u5C71\u6771\u8266",305],["DESTROYER","055 \u9A45\u9010\u8266",180],["FRIGATE","054A \u8B77\u885B\u8266",134],["SHIP901","901 \u88DC\u7D66\u8266",241]],fM={F22:1,F16:1,F15:1,F35:1,F18:1,EA18G:1,J15:1,J31:1,E2D:1},Xh={front:["\u524D",0,4],rear:["\u5F8C",180,6],left:["\u5DE6",-90,3],right:["\u53F3",90,3],top:["\u4E0A",180,86],below:["\u4E0B",0,-80]},cd=r=>Ii[r]?.name||Iu[r].name,gm=r=>new re().setFromAxisAngle(P(0,1,0),Math.atan2(-r.x,-r.z)),xm=P(),pM=P(),mM=P(),Yh=class{constructor(t){this.G=t,this.W=t.world,this.copies=[],this.gear=!1,this.at=P(),this.yaw=this.el=0,this.dist=30,this.off=P(),this.i=0,this.gone=!1,this.list=this.gather(),this.show(0)}get now(){return this.list[this.i]}gather(){let t=this.G,e=[],i=new Set,n=(l,h,u)=>{i.add(l.key),e.push({name:u||cd(l.key),side:h,len:18,key:l.key,jet:l,where:()=>[l.pos,l.q]})},s=(l,h,u,d,c=9)=>{i.add(l.key),e.push({name:h,side:u,len:d,key:l.key,ship:!0,h:c,where:()=>[l.pos,l.q]})},a=Object.fromEntries(mm.map(l=>[l[0],l[1]]));t.dead||(n(t.player,"\u4F60\u7684\u6230\u6A5F"),e[0].mine=!0);let o=t.strike;if(o)for(let l of o.wings)l.shown&&n(l.jet,"\u968A\u53CB",l.name);for(let l of t.jets)l.hp>0&&n(l,"\u6575\u6A5F");for(let l of t.bombers)l.hp>0&&(i.add(l.key),e.push({name:cd(l.key),side:"\u6575\u6A5F",len:hd[l.key],key:l.key,where:()=>[l.pos,l.q]}));if(o){i.add("E2D");let l=o.hawkeye;e.push({name:"E-2D \u9810\u8B66\u6A5F",side:"\u53CB\u8ECD",len:22,key:"E2D",where:()=>[l.g.position,l.g.quaternion]})}if(t.site.ship){let l=P(0,0,0),h=new re;e.push({name:"\u7518\u8FFA\u8FEA\u865F\u822A\u7A7A\u6BCD\u8266",side:"\u53CB\u8ECD",len:333,key:"CARRIER",ship:!0,h:16,where:()=>[l,h]});for(let u of o?o.raid.escorts:t.friends)u.hp>0&&s(u,u.full,"\u53CB\u8ECD",u.len);for(let u of t.ships)u.hp>0&&s(u,o?u.name:a[u.key],"\u6575\u8266",u.len||(u.key==="FRIGATE"?134:155))}return this.more(e,i,t.site.ship),e}more(t,e,i){let n=this.G,s=this.W,a=n.player.pos,o=gm(n.player.f),l=(c,f)=>P(c,0,-f).applyQuaternion(o).add(a),h=0;for(let c of[...dM,...Object.keys(hd),"E2D"]){if(e.has(c))continue;let f=l(420+90*(h%4),260+110*(h/4|0));h++,f.y=Math.max(a.y+160,s.height(f.x,f.z)+400);let p={name:c==="E2D"?"E-2D \u9810\u8B66\u6A5F":cd(c),side:"\u5C55\u793A",len:c==="E2D"?22:hd[c]||18,key:c,copy:!0,where:()=>[f,o]};t.push(p)}if(!i)return;let u=t.filter(c=>c.ship).map(c=>c.where()[0]),d=c=>u.every(f=>Math.hypot(f.x-c.x,f.z-c.z)>650);for(let[c,f,p]of mm){if(e.has(c))continue;let y=null;for(let m of[1800,2700,3600,4500])for(let g=0;g<9&&!y;g++){let _=.4+g*.69,E=l(Math.sin(_)*m,Math.cos(_)*m).setY(0);d(E)&&(y=E)}if(!y)return;u.push(y),t.push({name:f,side:"\u5C55\u793A",len:p,key:c,ship:!0,copy:!0,h:9,where:()=>[y,o]})}}async build(t){if(t.asked)return;t.asked=!0;let e=this.W,i;try{if(t.key==="E2D"){let n=new Hr(e,P(),P(0,0,-1));n.g.visible=!0,i={update:(s,a,o)=>{n.g.position.copy(s),n.g.quaternion.copy(a),n.gear.visible=o.gear>.5},dispose:()=>n.dispose()}}else t.ship?i=await e.ship(t):(i=await e.aircraft(t.key,!0,!1,t.key==="EA18G"?"SEAD":"AIR"),i.nearD=400,i.setStores({SRM:9,LRM:12,ASM:9}))}catch(n){console.warn("spectator",n),t.asked=!1;return}if(this.gone)return i.dispose();t.craft=i,this.copies.push(i)}async refine(t){let e=this.G,i=t.jet,n=e.crafts,s=n?.get(i);if(!(!i||t.mine||t.asked||!s||s.has)){t.asked=!0;try{let a=await this.W.aircraft(i.key,!0,!1,i.wing?.task);a.nearD=130,n===e.crafts&&n.get(i)===s?(s.dispose(),n.set(i,a)):a.dispose()}catch{t.asked=!1}}}show(t,e=35,i=12){let n=this.list.length;this.i=(t+n)%n;let s=this.now,[,a]=s.where(),o=innerWidth/innerHeight,l=i<-45&&(s.ship||s.mine&&this.G.trip.ground);s.copy?this.build(s):this.refine(s),l&&(e=s.ship?30:13,i=s.ship?1:-4),s.ship&&i>45&&(e=90),this.yaw=e/57.3,this.el=i/57.3,this.off.set(0,0,0),this.dist=s.len*(s.ship?.85:s.len<30?1.2:1)*(!s.ship&&Math.abs(i)>45?1.3:1)/Math.min(1,o/1.7),this.min=s.ship?12:4,this.base=gm(xm.set(0,0,-1).applyQuaternion(a)).clone()}side(t){this.show(this.i,Xh[t][1],Xh[t][2])}turn(t,e){this.yaw+=t*.007,this.el=J(this.el+e*.006,-1.5,1.5)}zoom(t){this.dist=J(this.dist*t,this.min,1500)}move(t,e){let i=this.W.cam,n=2*Math.tan(i.fov/114.6)*this.dist/innerHeight;this.off.addScaledVector(xm.setFromMatrixColumn(i.matrixWorld,0),-t*n).addScaledVector(pM.setFromMatrixColumn(i.matrixWorld,1),e*n);let s=this.now.len*4+200;this.off.length()>s&&this.off.setLength(s)}get wheels(){let t=this.now;return t.copy&&!!fM[t.key]}tick(){let t=this.now,e=this.G,i=this.W.cam;for(let h of this.list)h.craft&&h.craft.update(...h.where(),{gear:this.gear?1:0});let n=this.at.copy(t.where()[0]).add(this.off);n.y+=t.h||0;let s=this.el,a=mM.set(Math.sin(this.yaw)*Math.cos(s),Math.sin(s),-Math.cos(this.yaw)*Math.cos(s)).applyQuaternion(this.base);i.position.copy(n).addScaledVector(a,this.dist);let o=i.position,l=this.W.height(o.x,o.z)+(e.site.ship?.8:1);e.site.ship&&o.x>-43&&o.x<37&&-o.z>-121&&-o.z<207&&n.y>e.site.y-1?l=e.site.y+.4:!e.site.ship&&Math.hypot(o.x,o.z)<1500&&(l=Math.max(l,e.site.y+.4)),o.y<l&&(o.y=l),i.up.set(0,1,0),i.lookAt(n),(i.fov!==45||i.near!==.5)&&(i.fov=45,i.near=i.userData.n=.5,i.updateProjectionMatrix())}dispose(){this.gone=!0;for(let t of this.copies)t.dispose()}};var it=r=>document.querySelector(r),Di=document.body,Zh=new URLSearchParams(location.search),vm=matchMedia("(pointer: coarse)").matches,zt={quality:vm?"medium":"high",expert:!1,invert:!1,sens:1,volume:1,mission:0,jet:"F22",load:{F35:"AIR",F18:"SEA"}};try{let r=JSON.parse(localStorage.getItem("vd-mobile")||"{}");Object.assign(zt,r,{load:{...zt.load,...r.load}})}catch{}Zh.get("q")&&(zt.quality=Zh.get("q"));var ro=()=>{try{localStorage.setItem("vd-mobile",JSON.stringify(zt))}catch{}},Jt={x:0,y:0,thr:.75,ab:!1,gun:!1,get expert(){return zt.expert}},me=new qh,Jh=new Wh(it("#hud"));me.volume=zt.volume;var ue,$,Ni="load",Xe="chase",fe={a:0,e:.12,d:22,on:!1,back:0},ms=new re,Js=null,gs=0,ud=!1;function gM(){let r=getComputedStyle(it("#probe"));return{l:parseFloat(r.paddingLeft)||0,r:parseFloat(r.paddingRight)||0,t:parseFloat(r.paddingTop)||0,b:parseFloat(r.paddingBottom)||0}}function _d(){ue?.resize(),Jh.resize(innerWidth,innerHeight,gM()),Di.classList.toggle("tall",innerHeight>innerWidth)}addEventListener("resize",_d);addEventListener("orientationchange",()=>setTimeout(_d,300));var no=r=>{Ni=r,Di.dataset.mode=r},di=r=>{document.querySelectorAll(".panel").forEach(t=>t.hidden=t.id!==r),Di.classList.toggle("modal",!!r)},fd=it("#stick"),Mm=it("#knob"),Yr=null,to=null,$h=56,ym=r=>{let t=Math.abs(r);return t<.06?0:Math.sign(r)*((t-.06)/.94)**1.35};it("#padL").addEventListener("pointerdown",r=>{if(Yr===null){Yr=r.pointerId,to=[r.clientX,r.clientY],fd.style.transform=`translate(${to[0]}px,${to[1]}px)`,fd.classList.add("on");try{r.currentTarget.setPointerCapture(Yr)}catch{}r.preventDefault()}});var xM=r=>{if(r.pointerId!==Yr)return;let t=(r.clientX-to[0])/$h,e=(r.clientY-to[1])/$h,i=Math.hypot(t,e);i>1&&(t/=i,e/=i),Mm.style.transform=`translate(${t*$h}px,${e*$h}px)`,Jt.x=J(ym(t)*zt.sens,-1,1),Jt.y=J(ym(e)*zt.sens,-1,1)*(zt.invert?-1:1)},yM=r=>{r.pointerId===Yr&&(Yr=null,Jt.x=Jt.y=0,Mm.style.transform="",fd.classList.remove("on"))};it("#padL").addEventListener("pointermove",xM);for(let r of["pointerup","pointercancel","lostpointercapture"])it("#padL").addEventListener(r,yM);var ii={a:0,e:0},_m=0,$s=new Map,eo=0,jh=it("#padR");jh.addEventListener("pointerdown",r=>{let t=performance.now();t-_m<300&&Xe==="pit"&&(ii.a=ii.e=0),_m=t,$s.set(r.pointerId,[r.clientX,r.clientY]);try{jh.setPointerCapture(r.pointerId)}catch{}eo=0});jh.addEventListener("pointermove",r=>{let t=$s.get(r.pointerId);if(!t)return;let e=r.clientX-t[0],i=r.clientY-t[1];if($s.set(r.pointerId,[r.clientX,r.clientY]),$s.size>1){let n=[...$s.values()],s=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1]);eo&&(fe.d=J(fe.d*eo/s,12,90)),eo=s;return}if(Xe==="pit"&&$.inside){ii.a=J(ii.a-e*.006,-2.6,2.6),ii.e=J(ii.e-i*.005,-1,1.2);return}fe.a-=e*.008,fe.e=J(fe.e+i*.006,-1.2,1.35),fe.on=!0,fe.back=1.6});for(let r of["pointerup","pointercancel"])jh.addEventListener(r,t=>{$s.delete(t.pointerId),eo=0});var so=it("#thr"),Qh=null,Sm=r=>{let t=so.getBoundingClientRect();Jt.thr=J(1-(r.clientY-t.top-14)/(t.height-28),0,1)};so.addEventListener("pointerdown",r=>{Qh=r.pointerId;try{so.setPointerCapture(Qh)}catch{}Sm(r)});so.addEventListener("pointermove",r=>{r.pointerId===Qh&&Sm(r)});for(let r of["pointerup","pointercancel"])so.addEventListener(r,()=>Qh=null);var ni=(r,t,e)=>{let i=it(r);i.addEventListener("pointerdown",n=>{n.preventDefault(),i.classList.add("down");try{i.setPointerCapture(n.pointerId)}catch{}t(),navigator.vibrate?.(8)});for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,()=>{i.classList.remove("down"),e?.()})};ni("#gun",()=>Jt.gun=!0,()=>Jt.gun=!1);ni("#srm",()=>$.shoot("SRM"));ni("#lrm",()=>$.shoot("LRM"));ni("#asm",()=>$.shoot("ASM"));ni("#cm",()=>$.counter());ni("#jam",()=>$.strike?.jam());ni("#order",()=>$.strike?.toggle());ni("#ship",()=>$.strike?.next());ni("#ab",()=>{Jt.ab=!Jt.ab,Jt.ab&&(Jt.thr=1)});ni("#next",()=>$.cycle());ni("#view",()=>{Xe={chase:"pit",pit:"orbit",orbit:"chase"}[Xe],fe.a=0,fe.e=Xe==="orbit"?.25:.12,fe.on=!1,ii.a=ii.e=0,$.say({chase:"\u8FFD\u5C3E\u8996\u89D2",pit:"\u5EA7\u8259\u8996\u89D2\uFF0C\u62D6\u66F3\u8F49\u982D\uFF0C\u9EDE\u5169\u4E0B\u56DE\u6B63",orbit:"\u74B0\u7E5E\u8996\u89D2\uFF0C\u62D6\u66F3\u756B\u9762\u8F49\u52D5"}[Xe])});ni("#rtb",()=>{let r=$.trip;if(!$.dead){if(r.computer&&r.phase!=="TRANSIT"&&r.phase!=="FINAL")return $.say("\u5730\u52E4\u4F5C\u696D\u4E2D\uFF0C\u53EF\u6309\u300C\u5FEB\u8F49\u300D");if(r.phase==="READY")return $.say("\u5DF2\u5728\u5730\u9762");it("#rtbNo").textContent=r.phase?"\u53D6\u6D88\u8FD4\u822A":"\u7E7C\u7E8C\u4F5C\u6230",di("rtbP")}});ni("#swap",()=>bm());ni("#skip",()=>$.trip.skip());ni("#pause",()=>tc(!0));ni("#filmX",()=>$.film?.end());it("#rtbA").onclick=()=>{di(),$.trip.start(!0)};it("#rtbM").onclick=()=>{di(),$.trip.computer&&$.trip.release("\u7531\u4F60\u64CD\u63A7"),$.trip.start(!1)};it("#rtbNo").onclick=()=>{di(),$.trip.phase&&$.trip.cancel()};var io=!1,Ks="AIR";function bm(){$.swapReady()&&(Ks=$.role==="SEAD"?"AIR":$.role,it("#upP").hidden=!0,wm(),di("swapP"))}function wm(){let r=$.player.key,t=$.trip.phase==="REARM",e=t&&$.mission.jets.some(i=>os[i]);it("#swapH").textContent=e?"\u6230\u6A5F\u8207\u6B66\u5668\u642D\u914D":"\u63DB\u6230\u6A5F",it("#swapS").textContent=e?"\u5148\u9078\u5236\u7A7A\u6216\u5236\u6D77\uFF0C\u518D\u9EDE\u6230\u6A5F\u3002\u5730\u52E4\u6703\u91CD\u65B0\u639B\u5F48\u4E26\u5168\u90E8\u88DD\u6EFF\u3002":t?"\u5730\u52E4\u6703\u628A\u65B0\u6230\u6A5F\u7684\u5F48\u85E5\u5168\u90E8\u88DD\u6EFF\u3002":"\u7A7A\u4E2D\u63DB\u6A5F\u6703\u4FDD\u7559\u76EE\u524D\u7684\u5F48\u85E5\u3001\u8010\u4E45\u6BD4\u4F8B\uFF0C\u8981\u88DC\u5F48\u8ACB\u8FD4\u822A\u3002",it("#swapR").innerHTML=e?Tm(Ks):"",it("#swapJ").innerHTML=$.mission.jets.map(i=>{let[n,s]=Ii[i].name.split(/ (.+)/),a=ks(i,Ks),o=i===r&&hs(i,Ks)===$.role;return`<button data-k="${i}" aria-pressed="${o}"><b>${n}</b><span>${s}</span><span>${a.srm?`AIM-9X ${a.srm}\u3000`:""}AIM-120 ${a.lrm}${a.asm?`\u3000${ti[a.arm]} ${a.asm}`:""}</span><span>${o?"\u76EE\u524D\u99D5\u99DB":i===r?"\u6539\u639B\u9019\u7D44\u6B66\u5668":`\u6700\u5927\u904E\u8F09 ${Ii[i].g} G`}</span></button>`}).join("")}it("#swapR").onclick=r=>{let t=r.target.closest("button")?.dataset.role;t&&!io&&(Ks=t,wm())};var pd=()=>{di(),$.upgrade&&(it("#upP").hidden=!1),gs=performance.now()};it("#swapNo").onclick=()=>{io||pd()};it("#swapJ").onclick=async r=>{let t=r.target.closest("button")?.dataset.k;if(!(!t||io)){if(t===$.player.key&&hs(t,Ks)===$.role)return pd();io=!0,it("#swapS").textContent=t===$.player.key?"\u6539\u639B\u4E2D":"\u63DB\u6A5F\u4E2D";try{await $.swap(t,Ks)&&(zt.jet=t,zt.load[t]&&(zt.load[t]=$.role),ro(),Sd(),ii.a=ii.e=0),pd()}catch(e){console.error(e),it("#swapS").textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21"}io=!1}};var tc=r=>{Ni!=="play"||$.over?.done||!it("#swapP").hidden||r&&!it("#upP").hidden||(di(r?"pauseP":null),me.quiet(r),r&&$.strike?.awacs.voice.stop(),r||(gs=performance.now()))};it("#resume").onclick=()=>tc(!1);it("#restart").onclick=()=>{me.quiet(!1),sc()};it("#quit").onclick=it("#endMenu").onclick=()=>{me.quiet(!1),gd()};it("#again").onclick=()=>sc();var he=null,ao=()=>{let r=he.now;it("#seeN").textContent=r.name,it("#seeI").textContent=`${r.side}\uFF0C${he.i+1} / ${he.list.length}`,it("#seeG").hidden=!he.wheels,it("#seeG").setAttribute("aria-pressed",he.gear)},Em=()=>{$.film||$.over||he||(di(null),Di.classList.add("see"),it("#see").hidden=!1,it("#see").classList.remove("bare"),he=new Yh($),ao())},vd=()=>{he&&(he.dispose(),he=null,it("#see").hidden=!0,Di.classList.remove("see"),$.cut=.1,di("pauseP"))};it("#seeS").innerHTML=Object.entries(Xh).map(([r,[t]])=>`<button data-s="${r}">${t}</button>`).join("");it("#lookB").onclick=Em;it("#seeX").onclick=vd;it("#seeP").onclick=()=>{he.show(he.i-1),ao()};it("#seeQ").onclick=()=>{he.show(he.i+1),ao()};it("#seeS").onclick=r=>{let t=r.target.closest("button")?.dataset.s;t&&he.side(t)};it("#seeG").onclick=()=>{he.gear=!he.gear,ao()};{let r=new Map,t=it("#seeV"),e=0,i=!1;t.addEventListener("pointerdown",n=>{r.size||(e=0,i=!1),r.set(n.pointerId,[n.clientX,n.clientY]),i||=r.size>1;try{t.setPointerCapture(n.pointerId)}catch{}}),t.addEventListener("pointermove",n=>{let s=r.get(n.pointerId);if(!s||!he)return;let a=[n.clientX,n.clientY],o=a[0]-s[0],l=a[1]-s[1];if(e+=Math.abs(o)+Math.abs(l),r.size===1)he.turn(o,l);else if(r.size===2){let h=[...r].find(c=>c[0]!==n.pointerId)[1],u=Math.hypot(s[0]-h[0],s[1]-h[1]),d=Math.hypot(a[0]-h[0],a[1]-h[1]);u>8&&d>8&&he.zoom(u/d),he.move(o/2,l/2)}r.set(n.pointerId,a)});for(let n of["pointerup","pointercancel"])t.addEventListener(n,s=>{r.delete(s.pointerId)&&!r.size&&!i&&e<8&&n==="pointerup"&&it("#see").classList.toggle("bare")});t.addEventListener("wheel",n=>he?.zoom(Math.exp(n.deltaY*.001)),{passive:!0})}document.addEventListener("visibilitychange",()=>{if(document.hidden){if(he)return;Ni==="play"?tc(!0):me.quiet(!0)}else Ni!=="play"&&me.quiet(!1)});for(let r of["pointerup","touchend","keydown"])addEventListener(r,()=>{me.unlock(),(me.radio??=new kr(me)).unlock()},{passive:!0});for(let r of["contextmenu","gesturestart","dblclick","selectstart"])addEventListener(r,t=>t.preventDefault());addEventListener("touchmove",r=>{r.target.closest(".scroll")||r.preventDefault()},{passive:!1});var Ys=r=>{if(!$.strike)return!1;if(r)$.strike.overlord.order(r),it("#cmd").hidden=!0;else{let t=it("#cmd");t.hidden=!t.hidden}return!0};ni("#cmdB",()=>Ys(0));it("#cmd").addEventListener("pointerdown",r=>{let t=r.target.closest("button")?.dataset.n;t&&(r.preventDefault(),Ys(+t))});var ec=new Set;addEventListener("keydown",r=>{if(he){let e={Escape:vd,ArrowLeft:()=>it("#seeP").click(),ArrowRight:()=>it("#seeQ").click()}[r.code];e?.();return}if(Ni!=="play"||r.repeat||$.film&&r.code!=="Enter"&&r.code!=="Escape")return;ec.add(r.code);let t={Digit1:()=>Ys(1)||$.shoot("LRM"),Digit2:()=>Ys(2)||$.shoot("SRM"),Digit3:()=>Ys(3)||$.shoot("ASM"),Digit4:()=>Ys(4),KeyQ:()=>$.shoot("LRM"),KeyE:()=>$.shoot("SRM"),KeyG:()=>$.shoot("ASM"),KeyC:()=>Ys(0),KeyF:()=>$.counter(),KeyX:()=>{Jt.ab=!Jt.ab,Jt.ab&&(Jt.thr=1)},Tab:()=>$.cycle(),KeyT:()=>$.cycle(),KeyV:()=>it("#view").dispatchEvent(new PointerEvent("pointerdown")),KeyR:()=>it("#rtb").dispatchEvent(new PointerEvent("pointerdown")),Enter:()=>$.film?$.film.end():$.trip.skip(),Digit5:()=>bm(),KeyJ:()=>$.strike?.jam(),KeyN:()=>$.strike?.toggle(),KeyY:()=>$.strike?.next(),Escape:()=>tc(it("#pauseP").hidden)}[r.code];t&&(t(),r.preventDefault())});addEventListener("keyup",r=>ec.delete(r.code));addEventListener("blur",()=>{ec.clear(),Jt.gun=!1});function _M(r){let t=i=>ec.has(i),e=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t);if(e||Jt.kb){let i=(t("KeyD")||t("ArrowRight")?1:0)-(t("KeyA")||t("ArrowLeft")?1:0),n=(t("KeyS")||t("ArrowDown")?1:0)-(t("KeyW")||t("ArrowUp")?1:0);Jt.x+=(i-Jt.x)*Math.min(1,8*r),Jt.y+=(n-Jt.y)*Math.min(1,8*r),Jt.kb=e,e||(Jt.x=Jt.y=0)}t("ShiftLeft")&&(Jt.thr=Math.min(1,Jt.thr+r*.6)),t("ControlLeft")&&(Jt.thr=Math.max(0,Jt.thr-r*.6)),t("Space")!==!!Jt.sp&&(Jt.sp=t("Space"),Jt.gun=Jt.sp)}var Md=()=>hs(zt.jet,zt.load[zt.jet]),Tm=r=>`<div class="role" role="group" aria-label="\u6B66\u5668\u642D\u914D">${Object.entries(ph).map(([t,e])=>`<button data-role="${t}" aria-pressed="${t===r}">${e}</button>`).join("")}</div>`,Sd=()=>{let r=$.player;Di.classList.toggle("noasm",!r.max.asm),it("#asm").firstChild.data=ti[r.arm]||"",Di.classList.toggle("growler",r.key==="EA18G"),Di.classList.toggle("strike",!!$.strike),it("#cmd").hidden=!0};it("#spec").onclick=r=>{let t=r.target.closest("button")?.dataset.role;t&&(zt.load[zt.jet]=t,ic(),ro(),nc())};var an=(r,t)=>`<dt>${r}</dt><dd>${t}</dd>`;function ic(){it("#missions").innerHTML=Wr.map((i,n)=>`<button data-i="${n}" aria-pressed="${n===zt.mission}"><img src="img/${i.id}-s.jpg" alt=""><span><b>${i.name}</b><span>${i.text}</span></span></button>`).join("");let r=Wr[zt.mission].jets;r.includes(zt.jet)||(zt.jet=r[0]),it("#jets").innerHTML=r.map(i=>{let[n,s]=Ii[i].name.split(/ (.+)/);return`<button data-k="${i}" aria-pressed="${i===zt.jet}"><b>${n}</b><span>${s}</span></button>`}).join("");let t=Ii[zt.jet],e=ks(zt.jet,Md());it("#spec").innerHTML=`<b>${t.role}</b><dl>${an("\u6975\u901F",{F22:2.23,F16:2.03,F15:2.21,F35:1.57,F18:1.59,EA18G:1.55}[zt.jet].toFixed(1)+" \u99AC\u8D6B")}${an("\u6700\u5927\u904E\u8F09",t.g+" G")}${e.srm?an("AIM-9X",e.srm):""}${an("AIM-120",e.lrm)}${e.asm?an(ti[e.arm],e.asm):""}${zt.jet==="EA18G"?an("ALQ-99",3):""}</dl>${zt.load[zt.jet]?Tm(zt.load[zt.jet]):""}`}it("#missions").onclick=r=>{let t=r.target.closest("button");t&&(zt.mission=+t.dataset.i,ic(),ro(),nc())};it("#jets").onclick=r=>{let t=r.target.closest("button");t&&(zt.jet=t.dataset.k,ic(),ro(),nc())};var md=0;async function nc(){let r=++md,t=zt.jet,e=await ue.aircraft(t,!0,!1,Md());if(r!==md||Ni!=="menu")return e.dispose();Js?.dispose(),Js=e,Js.setStores({SRM:9,LRM:9,ASM:9}),vM(t)}var vi=null,qn={a:0,drag:null};function vM(r){let t=document.createElement("canvas");t.width=1024,t.height=640;let e=t.getContext("2d");e.font="900 760px Stencil, Impact, sans-serif",e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle="#14191c",e.fillText(r==="EA18G"?"18G":r.slice(1),512,590,1e3);let i=new Dn(t);i.colorSpace=He,vi||(vi=new Bt(new As(1,.625),new Qi({transparent:!0,opacity:.82,toneMapped:!1,fog:!1,depthWrite:!1})),vi.frustumCulled=!1,ue.scene.add(vi)),vi.material.map?.dispose(),vi.material.map=i,vi.material.needsUpdate=!0,vi.visible=!0}it("#menu").addEventListener("pointerdown",r=>{r.target.closest("button")||(qn.drag=[r.pointerId,r.clientX])});addEventListener("pointermove",r=>{qn.drag?.[0]===r.pointerId&&(qn.a-=(r.clientX-qn.drag[1])*.008,qn.drag[1]=r.clientX)});for(let r of["pointerup","pointercancel"])addEventListener(r,()=>qn.drag=null);function gd(){$.clear(),$.over=null,me.silence(),di(),no("menu"),ic(),nc()}var Am=()=>{let r=document.documentElement;vm&&!document.fullscreenElement&&r.requestFullscreen&&r.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})};it("#go").onclick=()=>{me.unlock(),Am(),sc()};var MM=r=>{document.querySelector("#load source")?.remove(),it("#art").src=`img/${r}.jpg`,it("#art").style.objectPosition="50% 25%"};async function sc(){if(!ud){ud=!0,di(),md++,MM(Wr[zt.mission].id),no("load"),it("#bar").style.width="4%",it("#loadT").textContent=`\u524D\u5F80${Wr[zt.mission].name}`;try{await $.load(zt.mission,zt.jet,r=>it("#bar").style.width=r*100+"%"),Js?.dispose(),Js=null,vi&&(vi.visible=!1),await $.begin(zt.mission,zt.jet,Md()),Xe="chase",ii.a=ii.e=0,ms.copy($.player.q),fe={a:0,e:.12,d:22,on:!1,back:0},Sd(),gs=performance.now(),no("play"),ue.scale=1,ue.slow=1/60,ue.hold=5}catch(r){console.error(r),it("#loadT").textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762"}ud=!1}}it("#helpB").onclick=()=>di("helpP");it("#setB").onclick=it("#setB2").onclick=()=>{Rm(),di("setP")};it("#credB").onclick=()=>di("credP");document.querySelectorAll(".close").forEach(r=>r.onclick=()=>di(Ni==="play"?"pauseP":null));function Rm(){for(let r of document.querySelectorAll("[data-set]")){let t=r.dataset.set;for(let e of r.children)e.setAttribute("aria-pressed",String(zt[t])===e.dataset.v),e.onclick=()=>{let i=e.dataset.v;i=i==="true"?!0:i==="false"?!1:isNaN(i)?i:+i;let n=zt[t]!==i;zt[t]=i,ro(),t==="volume"&&(me.volume=i,me.out&&(me.out.gain.value=i)),Rm(),t==="quality"&&n&&(it("#setNote").textContent="\u756B\u8CEA\u6703\u5728\u91CD\u65B0\u6574\u7406\u9801\u9762\u5F8C\u5957\u7528\u3002")}}}var qr=0,Xr=P(),xd=P(),Kh=new re,dd=new Qe,SM={TRANSIT:[.5,.22,30],FINAL:[2.5,.1,26],ROLL:[2.2,.14,30],IN:[-.8,.3,26],REARM:[.9,.28,17],OUT:[.7,.25,24],LINE:[2.7,.12,20],TAKEOFF:[2.35,.08,27]};function bM(r){if($.film){$.inside=!1,$.film.camera(ue.cam),ms.copy($.player.q);return}let t=$.player,e=ue.cam,i=$.trip;$.cut>0&&ms.copy(t.q);let n=J((t.burn*.55+J((t.speed-420)/400,0,1)*.45)*(i.phase&&i.phase!=="GUIDE"?.4:1),0,1);qr+=(n-qr)*(1-Math.exp(-r*(n>qr?1.5:1.1))),$.looking=fe.on;let s=62,a=i.computer&&!fe.on&&Xe!=="pit";if($.view=Xe,fe.back>0&&!$s.size&&(fe.back-=r,fe.back<=0&&Xe!=="orbit"&&(fe.on=!1)),i.computer&&Xe==="orbit"&&(a=!fe.on),$.dead){e.position.y+=r*4,e.lookAt(t.pos);return}if($.inside=Xe==="pit"&&!i.ground||Xe==="pit"&&i.phase==="READY",$.inside){let o=$.pit.eye,l=ii.a,h=1-Math.min(1,Math.abs(l)/1.2);e.position.copy(Xr.set(o[0]-Math.sin(l)*.1,o[1]-.05*(1-Math.cos(l)),-o[2]).applyQuaternion(t.q).add(t.pos)),dd.set(ii.e-.087*h,l,0,"YXZ"),e.quaternion.copy(t.q).multiply(Kh.setFromEuler(dd)),s=60+qr*16,ue.cam.near=.1,t.burn>.3&&(e.position.y+=(Math.random()-.5)*.0015*t.burn)}else{if(ue.cam.near=1,a||Xe==="orbit"||fe.on||Xe==="pit"){let l=fe.a,h=fe.e,u=fe.d,d=Math.atan2(-t.f.x,-t.f.z);if(a){let c=SM[i.phase]||[.5,.2,26];l=c[0]+i.t*.045,h=c[1],u=c[2]}Xe==="orbit"&&!fe.on&&!a&&(fe.a+=r*.12),Xr.set(Math.sin(d+l)*Math.cos(h),Math.sin(h),Math.cos(d+l)*Math.cos(h)).multiplyScalar(u).add(t.pos),e.position.copy(Xr),e.up.set(0,1,0),e.lookAt(t.pos),ms.copy(t.q)}else{ms.slerp(t.q,1-Math.exp(-5.5*r));let l=21-qr*4.5;Xr.set(0,5.2,l).applyQuaternion(ms).add(t.pos),e.position.copy(Xr),e.quaternion.copy(ms).multiply(Kh.setFromAxisAngle(xd.set(1,0,0),-.075)),fe.a=0,fe.e=.12,s=60+qr*25}let o=Math.max(ue.height(e.position.x,e.position.z)+1.6,i.phase&&Math.hypot(e.position.x,e.position.z)<($.site.ship?130:1500)?$.site.y+1.5:-99);e.position.y<o&&(e.position.y=o,(a||fe.on||Xe==="orbit")&&e.lookAt(t.pos))}if($.shake.e>.01){let o=$.shake,l=o.e*o.e,h=l*($.inside?.011:.03),u=l*($.inside?.004:.55);e.quaternion.multiply(Kh.setFromEuler(dd.set(o.wave(1)*h,o.wave(2)*h,o.wave(3)*h*1.3))),e.position.add(xd.set(o.wave(4)*u,o.wave(5)*u,0).applyQuaternion(e.quaternion))}(Math.abs(e.fov-s)>.05||e.near!==e.userData.n)&&(e.fov+=(s-e.fov)*Math.min(1,5*r),e.userData.n=e.near,e.updateProjectionMatrix())}var Xs={srm:it("#srm i"),lrm:it("#lrm i"),asm:it("#asm i"),gun:it("#gun i"),cm:it("#cm i"),fill:it("#thr div"),pct:it("#thr span")},ps=(r,t)=>{r.textContent!==t&&(r.textContent=t)};function yd(){if(Di.classList.toggle("cinema",!!$.film),$.film)return;let r=$.player,t=$.trip,e=r.n;ps(Xs.srm,""+e.srm),ps(Xs.lrm,""+e.lrm),ps(Xs.asm,""+e.asm),ps(Xs.gun,""+e.gun),ps(Xs.cm,`${e.flare}/${e.chaff}`),Xs.fill.style.height=Jt.thr*100+"%",ps(Xs.pct,Math.round(Jt.thr*100)+"%");let i=$.target,n=i?i.pos.distanceTo(r.pos):1e9,s=(l,h,u)=>it(l).classList.toggle(h,u);s("#srm","ready",$.locked&&n<5e3&&e.srm>0&&!i?.isShip),s("#lrm","ready",$.locked&&n<15e3&&e.lrm>0&&!i?.isShip),s("#ab","lit",r.ab||Jt.ab&&t.phase==="READY"),s("#ab","out",r.lock>0),s("#cm","warn",!!$.incoming?.length&&!$.playerSafe),s("#rtb","warn",!!$.low&&!t.phase),s("#srm","none",!e.srm),s("#lrm","none",!e.lrm),s("#asm","none",!e.asm),r.lock>0&&(Jt.ab=!1);let a=Math.round(Math.max(0,r.fuel/r.c.ab)*50)*2;a!==yd.f&&(yd.f=a,it("#ab").style.setProperty("--f",a+"%"));let o=$.strike;if(o){let l=o.jammer,h=it("#jam");ps(h.querySelector("i"),l.active?`${Math.ceil(l.left)} \u79D2`:l.cool>0?`\u51B7\u537B ${Math.ceil(l.cool)}`:"\u5C31\u7DD2"),h.classList.toggle("ready",l.active),h.classList.toggle("none",!l.active&&!l.ready),ps(it("#order"),o.order==="HOLD"?"\u968A\u53CB\u653B\u64CA":"\u968A\u53CB\u5F85\u547D");let u=o.shipT;it("#asm").classList.toggle("ready",!!u&&e.asm>0&&u.pos.distanceTo(r.pos)<wn(r))}if(o){let l=o.overlord;for(let h of it("#cmd").children)h.setAttribute("aria-pressed",l.cmd===h.dataset.k);it("#cmdB").classList.toggle("none",!l.up),l.up||(it("#cmd").hidden=!0)}Di.classList.toggle("film",!!t.computer),it("#swap").hidden=!$.swapReady(),it("#skip").hidden=!["TRANSIT","IN","REARM","OUT"].includes(t.phase)}function Cm(r){if(he){$.inside=!1,ue.sk=0,he.tick(),$.draw(0);return}if(Ni==="play"&&!Di.classList.contains("modal")&&!Di.classList.contains("tall")){_M(r);let t=r>1/45?2:1;for(let e=0;e<t;e++)ue.sk=0,$.update(r/t);wM(),yd()}Ni==="play"&&bM(r)}function wM(){let r=$.player,t=$.trip;if(me.c){if(me.listener=ue.cam,$.film){me.engine(...$.film.noise),me.alarms(!1,!1,0);return}$.dead||me.engine(t.computer?{TRANSIT:.6,FINAL:.3,ROLL:.1,IN:.15,REARM:.03,OUT:.15,LINE:.9,TAKEOFF:1}[t.phase]:r.thr,r.burn,r.speed*r.scale,Xe==="pit"),me.alarms($.incoming?.length&&!$.playerSafe&&!$.dead?$.danger:0,$.beingLocked&&!$.dead,(t.phase==="ROLL"||t.phase==="READY"||t.phase==="TAKEOFF")&&r.pos.y<$.site.y+3.2?Math.min(.5,t.v/90):0),$.pull&&$.time-(me.pt||-9)>1.6&&(me.pt=$.time,me.play("altitude_warning",.7))}}function Im(r){if(Ni==="menu"&&Js){qn.drag||(qn.a+=r*.1);let t=qn.a+2.45,e=ue.cam,i=P(0,3e3,0);e.near=1,e.fov=40,e.updateProjectionMatrix(),e.position.set(Math.sin(t)*31,3005,Math.cos(t)*31),e.lookAt(i);let n=innerWidth;e.setViewOffset(n,innerHeight,-n*.05,innerHeight*.03,n,innerHeight),vi&&(vi.quaternion.copy(e.quaternion),vi.position.copy(i).addScaledVector(Xr.copy(i).sub(e.position).normalize(),24).add(xd.set(0,3.2,0)),vi.scale.setScalar(46*Math.min(1,e.aspect/2.16)**.9)),Js.update(i,Kh.identity(),{}),ue.shadowAt(i,!0),ue.sk=0,ue.render(r),e.clearViewOffset(),Jh.clear();return}if(he){ue.shadowAt(he.at,!0),ue.render(0),Jh.clear(),ue.sk=0;return}if(Ni==="play"){let t=$.player;ue.shadowAt(t.pos,!0),ue.render(Di.classList.contains("modal")?0:r),Jh.draw($,ue.cam),ue.sk=0}}function Pm(r){if(requestAnimationFrame(Pm),document.hidden)return;let t=Math.min(.05,(r-gs)/1e3||.016);Ni==="play"&&!he&&r-gs<200&&ue.adapt((r-gs)/1e3),gs=r,Cm(t),Im(t)}(async()=>{try{if(!window.DecompressionStream||!document.createElement("canvas").getContext("webgl2"))throw new Error("old");no("load"),await Tu(),ue=new _h(it("#scene"),zt.quality),$=new Gh(ue,me,Jt),_d(),$.onJet=()=>{Sd(),ii.a=ii.e=0,ms.copy($.player.q)},$.onUpgrade=r=>{it("#ups").innerHTML=r.map((t,e)=>`<button data-i="${e}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join(""),it("#upP").hidden=!1},it("#ups").onclick=r=>{let t=r.target.closest("button");t&&($.choose(+t.dataset.i),it("#upP").hidden=!0)},$.onEnd=r=>{it("#endT").textContent=r.win?"\u4EFB\u52D9\u6210\u529F":"\u4EFB\u52D9\u5931\u6557",it("#endP").className="panel "+(r.win?"win":"lose"),it("#endS").textContent=r.why,it("#endD").innerHTML=an("\u64CA\u843D",$.kills)+($.strike?an("\u968A\u53CB\u64CA\u843D",$.strike.flightKills)+an("\u64CA\u6C89\u6575\u8266",`${$.strike.sunk} / 7`)+an("\u6211\u65B9\u640D\u5931",$.strike.lost):"")+an("\u5F97\u5206",$.score.toLocaleString()),it("#upP").hidden=!0,di("endP"),me.silence()},window.VD={seeOpen:Em,seeEnd:vd,get see(){return he},seeN:ao,game:$,world:ue,input:Jt,step:Cm,render:Im,audio:me,get mode(){return Ni},setView:r=>Xe=r,head:ii,set:zt,start:sc,orbit:()=>fe},await Promise.all(["900 40px Stencil","700 14px B612","14px B612"].map(r=>document.fonts.load(r))).catch(()=>{}),Zh.has("still")?gd():(it("#loadBox").hidden=!0,it("#startB").hidden=!1,it("#startB").onclick=()=>{me.unlock(),Am(),it("#loadBox").hidden=!1,it("#startB").hidden=!0,gd()}),Zh.has("still")||requestAnimationFrame(r=>{gs=r,Pm(r)})}catch(r){console.error(r),no("load"),it("#loadT").textContent=r.message==="old"?"\u9019\u500B\u700F\u89BD\u5668\u592A\u820A\uFF0C\u8ACB\u66F4\u65B0\u7CFB\u7D71\uFF08iPhone \u9700\u8981 iOS 16.4 \u4EE5\u4E0A\uFF09":"\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762"}})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
