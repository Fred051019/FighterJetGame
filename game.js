(()=>{var _u=0,Tc=1,vu=2;var ns=1,yu=2,Gs=3,Un=0,He=1,Fe=2,ss=0,Vs=1,Or=2,Ac=3,Rc=4,Br=5;var rs=100,Mu=101,Su=102,bu=103,Eu=104,wu=200,kr=201,Tu=202,Au=203,Cc=204,Ws=205,Ru=206,Cu=207,Iu=208,Pu=209,Lu=210,Du=211,Nu=212,Fu=213,Uu=214,$a=0,Za=1,Ja=2,Is=3,Ka=4,ja=5,Qa=6,to=7,Ic=0,Ou=1,Bu=2,Ci=0,Pc=1,Lc=2,Dc=3,zr=4,Nc=5,Fc=6,Uc=7;var Oc=300,pn=301,On=302,Hr=303,Gr=304,Rn=1e3,Yi=1001,eo=1002,ye=1003,To=1004;var Bc=1005;var Re=1006,ku=1007;var mn=1008;var je=1009,kc=1010,zc=1011,Xs=1012,Ao=1013,zi=1014,Ii=1015,vi=1016,Ro=1017,Co=1018,as=1020,Hc=35902,Gc=35899,Vc=1021,Wc=1022,yi=1023,Zi=1026,ji=1027,Vr=1028,Io=1029,Bn=1030,Po=1031;var Lo=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Do=35840,No=35841,Fo=35842,Uo=35843,Oo=36196,Bo=37492,ko=37496,zo=37488,Ho=37489,$r=37490,Go=37491,Vo=37808,Wo=37809,Xo=37810,qo=37811,Yo=37812,$o=37813,Zo=37814,Jo=37815,Ko=37816,jo=37817,Qo=37818,tl=37819,el=37820,il=37821,nl=36492,sl=36494,rl=36495,al=36283,ol=36284,Zr=36285,ll=36286;var mr=2300,io=2301,Xa=2302,vc=2303,yc=2400,Mc=2401,Sc=2402;var zu=3200;var cl=0,Hu=1,gn="",De="srgb",gr="srgb-linear",xr="linear",ne="srgb";var qa=7680;var Gu=519,Vu=512,Wu=513,Xu=514,Xc=515,qu=516,Yu=517,qc=518,Yc=519,$u=35044,qs=35048;var $c="300 es",Ri=2e3,Ps=2001;function wf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Tf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tf.Float16Array=Float16Array);function Af(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ls(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zu(){let s=Ls("canvas");return s.style.display="block",s}var Xh={},Ds=null;function Zc(...s){let t="THREE."+s.shift();Ds?Ds("log",t,...s):console.log(t,...s)}function Ju(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=Ju(s);let t="THREE."+s.shift();if(Ds)Ds("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=Ju(s);let t="THREE."+s.shift();if(Ds)Ds("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function $i(...s){let t=s.join(" ");t in Xh||(Xh[t]=!0,Ft(...s))}function Ku(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ju={[$a]:$a,[Ja]:Qa,[Ka]:Ka,[Is]:ja,[Za]:Za,[Qa]:Ja,[to]:to,[ja]:Is},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,no=180/Math.PI;function Jr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function Rf(s,t){return(s%t+t)%t}function Jl(s,t,e){return(1-e)*s+e*t}function hl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Jc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function If(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new U,qh=new Me,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=n[0],p=n[3],m=n[6],v=n[1],T=n[4],E=n[7],w=n[2],b=n[5],x=n[8];return r[0]=a*_+o*v+l*w,r[3]=a*p+o*T+l*b,r[6]=a*m+o*E+l*x,r[1]=c*_+h*v+d*w,r[4]=c*p+h*T+d*b,r[7]=c*m+h*E+d*x,r[2]=u*_+f*v+g*w,r[5]=u*p+f*T+g*b,r[8]=u*m+f*E+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jl=new Ot,Yh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let s={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(n.r=un(n.r),n.g=un(n.g),n.b=un(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(n.r=Cs(n.r),n.g=Cs(n.g),n.b=Cs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gn?xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[gr]:{primaries:t,whitePoint:i,transfer:xr,toXYZ:Yh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:Yh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),s}var jt=Pf();function un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ms,so=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ms===void 0&&(ms=Ls("canvas")),ms.width=t.width,ms.height=t.height;let n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ls("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=un(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(un(e[i]/255)*255):e[i]=un(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lf=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ql(n[a].image)):r.push(Ql(n[a]))}else r=Ql(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ql(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?so.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Df=0,tc=new U,Ke=class s extends Ji{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Yi,n=Yi,r=Re,a=mn,o=yi,l=je,c=s.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Jr(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Oc;Ke.DEFAULT_ANISOTROPY=1;var ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,E=(f+1)/2,w=(m+1)/2,b=(h+u)/4,x=(d+_)/4,S=(g+p)/4;return T>E&&T>w?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=b/i,r=x/i):E>w?E<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(E),i=b/n,r=S/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=x/r,n=S/r),this.set(i,n,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ke({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends ro{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_r=class extends Ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ye,this.minFilter=ye,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends Ke{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ye,this.minFilter=ye,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,g,_,p)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Ff)}lookAt(t,e,i){let n=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),En.crossVectors(i,pi),En.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),En.crossVectors(i,pi)),En.normalize(),ya.crossVectors(pi,En),n[0]=En.x,n[4]=ya.x,n[8]=pi.x,n[1]=En.y,n[5]=ya.y,n[9]=pi.y,n[2]=En.z,n[6]=ya.z,n[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],v=i[3],T=i[7],E=i[11],w=i[15],b=n[0],x=n[4],S=n[8],C=n[12],R=n[1],D=n[5],F=n[9],L=n[13],O=n[2],V=n[6],$=n[10],H=n[14],K=n[3],W=n[7],j=n[11],yt=n[15];return r[0]=a*b+o*R+l*O+c*K,r[4]=a*x+o*D+l*V+c*W,r[8]=a*S+o*F+l*$+c*j,r[12]=a*C+o*L+l*H+c*yt,r[1]=h*b+d*R+u*O+f*K,r[5]=h*x+d*D+u*V+f*W,r[9]=h*S+d*F+u*$+f*j,r[13]=h*C+d*L+u*H+f*yt,r[2]=g*b+_*R+p*O+m*K,r[6]=g*x+_*D+p*V+m*W,r[10]=g*S+_*F+p*$+m*j,r[14]=g*C+_*L+p*H+m*yt,r[3]=v*b+T*R+E*O+w*K,r[7]=v*x+T*D+E*V+w*W,r[11]=v*S+T*F+E*$+w*j,r[15]=v*C+T*L+E*H+w*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],v=l*f-c*u,T=o*f-c*d,E=o*u-l*d,w=a*f-c*h,b=a*u-l*h,x=a*d-o*h;return e*(_*v-p*T+m*E)-i*(g*v-p*w+m*b)+n*(g*T-_*w+m*x)-r*(g*E-_*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=e*o-i*a,T=e*l-n*a,E=e*c-r*a,w=i*l-n*o,b=i*c-r*o,x=n*c-r*l,S=h*_-d*g,C=h*p-u*g,R=h*m-f*g,D=d*p-u*_,F=d*m-f*_,L=u*m-f*p,O=v*L-T*F+E*D+w*R-b*C+x*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*L-l*F+c*D)*V,t[1]=(n*F-i*L-r*D)*V,t[2]=(_*x-p*b+m*w)*V,t[3]=(u*b-d*x-f*w)*V,t[4]=(l*R-a*L-c*C)*V,t[5]=(e*L-n*R+r*C)*V,t[6]=(p*E-g*x-m*T)*V,t[7]=(h*x-u*E+f*T)*V,t[8]=(a*F-o*R+c*S)*V,t[9]=(i*R-e*F-r*S)*V,t[10]=(g*b-_*E+m*v)*V,t[11]=(d*E-h*b-f*v)*V,t[12]=(o*C-a*D-l*S)*V,t[13]=(e*D-i*C+n*S)*V,t[14]=(_*T-g*w-p*v)*V,t[15]=(h*w-d*T+u*v)*V,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,v=l*c,T=l*h,E=l*d,w=i.x,b=i.y,x=i.z;return n[0]=(1-(_+m))*w,n[1]=(f+E)*w,n[2]=(g-T)*w,n[3]=0,n[4]=(f-E)*b,n[5]=(1-(u+m))*b,n[6]=(p+v)*b,n[7]=0,n[8]=(g+T)*x,n[9]=(p-v)*x,n[10]=(1-(u+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gs.set(n[0],n[1],n[2]).length(),o=gs.set(n[4],n[5],n[6]).length(),l=gs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Fi.copy(this);let c=1/a,h=1/o,d=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,e.setFromRotationMatrix(Fi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ri,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Ri)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ps)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ri,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Ri)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ps)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new U,Fi=new ue,Nf=new U(0,0,0),Ff=new U(1,1,1),En=new U,ya=new U,pi=new U,Zh=new ue,Jh=new Me,xi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uf=0,Kh=new U,xs=new Me,rn=new ue,Ma=new U,ur=new U,Of=new U,Bf=new Me,jh=new U(1,0,0),Qh=new U(0,1,0),tu=new U(0,0,1),eu={type:"added"},kf={type:"removed"},_s={type:"childadded",child:null},ec={type:"childremoved",child:null},ic=!0,nc=!0,li=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new xi,i=new Me,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ot}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ma.copy(t):Ma.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(ur,Ma,this.up):rn.lookAt(Ma,ur,this.up),this.quaternion.setFromRotationMatrix(rn),n&&(rn.extractRotation(n.matrixWorld),xs.setFromRotationMatrix(rn),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),_s.child=t,this.dispatchEvent(_s),_s.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=t}};li.DEFAULT_UP=new U(0,1,0);var he=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},zf={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function sc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=jt.workingColorSpace){if(t=Rf(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=sc(a,r,t+1/3),this.g=sc(a,r,t),this.b=sc(a,r,t-1/3)}return jt.colorSpaceToWorking(this,n),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=Qu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return jt.workingToColorSpace(Je.copy(this),t),Math.round(Zt(Je.r*255,0,255))*65536+Math.round(Zt(Je.g*255,0,255))*256+Math.round(Zt(Je.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Je.copy(this),e);let i=Je.r,n=Je.g,r=Je.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=De){jt.workingToColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,n=Je.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Zn),Ui.s===0&&(Ui.h=Zn.h),Zn.s===0&&(Zn.h=Ui.h);let i=Jl(Ui.h,Zn.h,e),n=Jl(Ui.s,Zn.s,e),r=Jl(Ui.l,Zn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Gt;Gt.NAMES=Qu;var yr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Us=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new U,an=new U,rc=new U,on=new U,vs=new U,ys=new U,iu=new U,ac=new U,oc=new U,lc=new U,cc=new ee,hc=new ee,uc=new ee,Mr=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Oi.subVectors(t,e),n.cross(Oi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Oi.subVectors(n,e),an.subVectors(i,e),rc.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(an),l=Oi.dot(rc),c=an.dot(an),h=an.dot(rc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,on)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,on.x),l.addScaledVector(a,on.y),l.addScaledVector(o,on.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(t,e,i,n){return Oi.subVectors(i,e),an.subVectors(t,e),Oi.cross(an).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Oi.cross(an).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;vs.subVectors(n,i),ys.subVectors(r,i),ac.subVectors(t,i);let l=vs.dot(ac),c=ys.dot(ac);if(l<=0&&c<=0)return e.copy(i);oc.subVectors(t,n);let h=vs.dot(oc),d=ys.dot(oc);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(vs,a);lc.subVectors(t,r);let f=vs.dot(lc),g=ys.dot(lc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ys,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return iu.subVectors(r,n),o=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(iu,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(i).addScaledVector(vs,a).addScaledVector(ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),ba.subVectors(this.max,dr),Ms.subVectors(t.a,dr),Ss.subVectors(t.b,dr),bs.subVectors(t.c,dr),!dc(Hf,Ms,Ss,bs,ba)))return!1;wn.subVectors(Ss,Ms),Tn.subVectors(bs,Ss),Jn.subVectors(Ms,bs);let e=[0,-wn.z,wn.y,0,-Tn.z,Tn.y,0,-Jn.z,Jn.y,wn.z,0,-wn.x,Tn.z,0,-Tn.x,Jn.z,0,-Jn.x,-wn.y,wn.x,0,-Tn.y,Tn.x,0,-Jn.y,Jn.x,0];return dc(e,Ms,Ss,bs,ba)?(Ea.crossVectors(wn,Tn),e=[Ea.x,Ea.y,Ea.z],dc(e,Ms,Ss,bs,ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ln=[new U,new U,new U,new U,new U,new U,new U,new U],Bi=new U,Sa=new Cn,Ms=new U,Ss=new U,bs=new U,wn=new U,Tn=new U,Jn=new U,dr=new U,ba=new U,Ea=new U,Kn=new U,Hf=[1,0,0,0,1,0,0,0,1];function dc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Kn.fromArray(s,r);let o=n.x*Math.abs(Kn.x)+n.y*Math.abs(Kn.y)+n.z*Math.abs(Kn.z),l=t.dot(Kn),c=e.dot(Kn),h=i.dot(Kn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ae=new U,wa=new zt,Gf=0,We=class extends Ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$u,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.array)}};var Sr=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var br=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vf=new Cn,fr=new U,fc=new U,Os=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(fr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(fc)),this.expandByPoint(fr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wf=0,Ai=new ue,pc=new li,Es=new U,mi=new Cn,pr=new Cn,Xi=new U,Ta=new U,Aa=new U,ze=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,mi.min),Aa.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ta.addVectors(mi.min,pr.min),Aa.addVectors(mi.max,pr.max),mi.expandByPoint(Ta),mi.expandByPoint(Aa)):(mi.expandByPoint(pr.min),mi.expandByPoint(pr.max))}mi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Xi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),Xi.add(Es)),n=Math.max(n,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new U,l[C]=new U;let h=new U,d=new U,u=new U,f=new zt,g=new zt,_=new zt,p=new U,m=new U;function v(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(F),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(F),o[C].add(p),o[R].add(p),o[D].add(p),l[C].add(m),l[R].add(m),l[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,R=T.length;C<R;++C){let D=T[C],F=D.start,L=D.count;for(let O=F,V=Math.min(t.count,F+L);O<V;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new U,w=new U,b=new U,x=new U;function S(C){b.fromBufferAttribute(n,C),x.copy(b);let R=o[C];E.copy(R),E.sub(b.multiplyScalar(b.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),w.crossVectors(x,R);let F=w.dot(l[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,F)}for(let C=0,R=i.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new We(u,h,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new U,Xf=new U,qf=new Ot,oi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=mc.subVectors(i,e).cross(Xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(mc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qf.getNormalMatrix(t),n=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yf=0,In=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Vs,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ws,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cn=new U,gc=new U,Ra=new U,Ca=new U,oo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){gc.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(gc).addScaledVector(Ra,u),f}intersectSphere(t,e){if(t.radius<0)return null;cn.subVectors(t.center,this.origin);let i=cn.dot(this.direction),n=cn.dot(cn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,T=i.z-a.z,E=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,C,R,D,F,L,O,V,$,H,K;if(E>=w&&E>=b?(C=l,F=d,V=g,K=m,l>=0?(x=c,S=h,R=u,D=f,L=_,O=p,$=v,H=T):(x=h,S=c,R=f,D=u,L=p,O=_,$=T,H=v)):w>=b?(C=c,F=u,V=_,K=v,c>=0?(x=h,S=l,R=f,D=d,L=p,O=g,$=T,H=m):(x=l,S=h,R=d,D=f,L=g,O=p,$=m,H=T)):(C=h,F=f,V=p,K=T,h>=0?(x=l,S=c,R=d,D=u,L=g,O=_,$=m,H=v):(x=c,S=l,R=u,D=d,L=_,O=g,$=v,H=m)),C===0)return null;let W=x/C,j=S/C,yt=1/C,Mt=R-W*F,$t=D-j*F,Z=L-W*V,xt=O-j*V,bt=$-W*K,It=H-j*K,_t=bt*xt-It*Z,kt=Mt*It-$t*bt,we=Z*$t-xt*Mt;if(n){if(_t<0||kt<0||we<0)return null}else if((_t<0||kt<0||we<0)&&(_t>0||kt>0||we>0))return null;let Pt=_t+kt+we;if(Pt===0)return null;let se=yt*(_t*F+kt*V+we*K);return(Pt>0?se<0:se>0)?null:this.at(se/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nu=new ue,jn=new oo,Ia=new Os,su=new U,Pa=new U,La=new U,Da=new U,ru=new U,au=new U,ou=new U,Na=new zt,Fa=new zt,Ua=new zt,xc=new ee,Oa=new ee,lu=new U,Ba=new U,Qt=class extends li{constructor(t=new ze,e=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Oa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(xc.fromBufferAttribute(a[c],e),o?Oa.addScaledVector(xc,d):Oa.addScaledVector(xc.sub(i),d))}i.add(Oa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Ia.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Ia,su)===null||jn.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(nu.copy(r).invert(),jn.copy(t.ray).applyMatrix4(nu),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=v,w=T;E<w;E+=3){let b=o.getX(E),x=o.getX(E+1),S=o.getX(E+2);n=ka(this,m,t,i,c,h,d,b,x,S),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);n=ka(this,a,t,i,c,h,d,v,T,E),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=v,w=T;E<w;E+=3){let b=E,x=E+1,S=E+2;n=ka(this,m,t,i,c,h,d,b,x,S),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,T=p+1,E=p+2;n=ka(this,a,t,i,c,h,d,v,T,E),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function $f(s,t,e,i,n,r,a,o){let l;if(t.side===He?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Un,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:s}}function ka(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Pa),s.getVertexAttribute("position",l,La),s.getVertexAttribute("position",c,Da);let h=$f(s,t,e,i,Pa,La,Da,lu);if(h){let d=new U;Mr.getBarycoord(lu,Pa,La,Da,d),n&&(s.getVertexAttribute("uv",o,Na),s.getVertexAttribute("uv",l,Fa),s.getVertexAttribute("uv",c,Ua),h.uv=new zt().addScaledVector(Na,d.x).addScaledVector(Fa,d.y).addScaledVector(Ua,d.z)),r&&(s.getVertexAttribute("uv1",o,Na),s.getVertexAttribute("uv1",l,Fa),s.getVertexAttribute("uv1",c,Ua),h.uv1=new zt().addScaledVector(Na,d.x).addScaledVector(Fa,d.y).addScaledVector(Ua,d.z)),a&&(s.getVertexAttribute("normal",o,ru),s.getVertexAttribute("normal",l,au),s.getVertexAttribute("normal",c,ou),h.normal=new U().addScaledVector(ru,d.x).addScaledVector(au,d.y).addScaledVector(ou,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Mr.getNormal(Pa,La,Da,u.normal),h.face=u,h.barycoord=d}return h}var Bs=class extends Ke{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ye,h=ye,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends We{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Qn=new Os,Zf=new zt(.5,.5),za=new U,Ln=class{constructor(t=new oi,e=new oi,i=new oi,n=new oi,r=new oi,a=new oi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],T=r[13],E=r[14],w=r[15];if(n[0].setComponents(c-a,f-h,m-g,w-v).normalize(),n[1].setComponents(c+a,f+h,m+g,w+v).normalize(),n[2].setComponents(c+o,f+d,m+_,w+T).normalize(),n[3].setComponents(c-o,f-d,m-_,w-T).normalize(),i)n[4].setComponents(l,u,p,E).normalize(),n[5].setComponents(c-l,f-u,m-p,w-E).normalize();else if(n[4].setComponents(c-l,f-u,m-p,w-E).normalize(),e===Ri)n[5].setComponents(c+l,f+u,m+p,w+E).normalize();else if(e===Ps)n[5].setComponents(l,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){Qn.center.set(0,0,0);let e=Zf.distanceTo(t.center);return Qn.radius=.7071067811865476+e,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(za.x=n.normal.x>0?t.max.x:t.min.x,za.y=n.normal.y>0?t.max.y:t.min.y,za.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new ue,lo=class s{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ln),i[n].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ln),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Er=class extends Ke{constructor(t=[],e=pn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends Ke{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fn=class extends Ke{constructor(t,e,i=zi,n,r,a,o=ye,l=ye,c,h=Zi,d=1){if(h!==Zi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends fn{constructor(t,e=zi,i=pn,n,r,a=ye,o=ye,l,c=Zi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ki=class s extends ze{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(_,p,m,v,T,E,w,b,x,S,C){let R=E/x,D=w/S,F=E/2,L=w/2,O=b/2,V=x+1,$=S+1,H=0,K=0,W=new U;for(let j=0;j<$;j++){let yt=j*D-L;for(let Mt=0;Mt<V;Mt++){let $t=Mt*R-F;W[_]=$t*v,W[p]=yt*T,W[m]=O,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[m]=b>0?1:-1,h.push(W.x,W.y,W.z),d.push(Mt/x),d.push(1-j/S),H+=1}}for(let j=0;j<S;j++)for(let yt=0;yt<x;yt++){let Mt=u+yt+V*j,$t=u+yt+V*(j+1),Z=u+(yt+1)+V*(j+1),xt=u+(yt+1)+V*j;l.push(Mt,$t,xt),l.push($t,Z,xt),K+=6}o.addGroup(f,K,C),f+=K,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ks=class s extends ze{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=i*2+r,_=n+1,p=new U,m=new U;for(let v=0;v<=g;v++){let T=0,E=0,w=0,b=0;if(v<=i){let C=v/i,R=C*Math.PI/2;E=-h-t*Math.cos(R),w=t*Math.sin(R),b=-t*Math.cos(R),T=C*d}else if(v<=i+r){let C=(v-i)/r;E=-h+C*e,w=t,b=0,T=d+C*u}else{let C=(v-i-r)/i,R=C*Math.PI/2;E=h+t*Math.sin(R),w=t*Math.cos(R),b=t*Math.sin(R),T=d+u+C*d}let x=Math.max(0,Math.min(1,T/f)),S=0;v===0?S=-.5/n:v===g&&(S=.5/n);for(let C=0;C<=n;C++){let R=C/n,D=R*Math.PI*2,F=Math.sin(D),L=Math.cos(D);m.x=-w*L,m.y=E,m.z=w*F,o.push(m.x,m.y,m.z),p.set(-w*L,b,w*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+S,x)}if(v>0){let C=(v-1)*_;for(let R=0;R<n;R++){let D=C+R,F=C+R+1,L=v*_+R,O=v*_+R+1;a.push(D,F,L),a.push(F,O,L)}}}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ar=class s extends ze{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ts=class s extends ze{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=i/2,m=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function v(){let E=new U,w=new U,b=0,x=(e-t)/i;for(let S=0;S<=r;S++){let C=[],R=S/r,D=R*(e-t)+t;for(let F=0;F<=n;F++){let L=F/n,O=L*l+o,V=Math.sin(O),$=Math.cos(O);w.x=D*V,w.y=-R*i+p,w.z=D*$,d.push(w.x,w.y,w.z),E.set(V,x,$).normalize(),u.push(E.x,E.y,E.z),f.push(L,1-R),C.push(g++)}_.push(C)}for(let S=0;S<n;S++)for(let C=0;C<r;C++){let R=_[C][S],D=_[C+1][S],F=_[C+1][S+1],L=_[C][S+1];(t>0||C!==0)&&(h.push(R,D,L),b+=3),(e>0||C!==r-1)&&(h.push(D,F,L),b+=3)}c.addGroup(m,b,0),m+=b}function T(E){let w=g,b=new zt,x=new U,S=0,C=E===!0?t:e,R=E===!0?1:-1;for(let F=1;F<=n;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let D=g;for(let F=0;F<=n;F++){let O=F/n*l+o,V=Math.cos(O),$=Math.sin(O);x.x=C*$,x.y=p*R,x.z=C*V,d.push(x.x,x.y,x.z),u.push(0,R,0),b.x=V*.5+.5,b.y=$*.5*R+.5,f.push(b.x,b.y),g++}for(let F=0;F<n;F++){let L=w+F,O=D+F;E===!0?h.push(O,O+1,L):h.push(O+1,O,L),S+=3}c.addGroup(m,S,E===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var co=class s extends ze{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new U,E=new U,w=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],T),f(e[b+1],E),f(e[b+2],w),l(T,E,w,v)}function l(v,T,E,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let C=v.clone().lerp(E,S/b),R=T.clone().lerp(E,S/b),D=b-S;for(let F=0;F<=D;F++)F===0&&S===b?x[S][F]=C:x[S][F]=C.clone().lerp(R,F/D)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let R=Math.floor(C/2);C%2===0?(u(x[S][R+1]),u(x[S+1][R]),u(x[S][R])):(u(x[S][R+1]),u(x[S+1][R+1]),u(x[S+1][R]))}}function c(v){let T=new U;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(v),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function h(){let v=new U;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let E=p(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(E,1-w)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let T=a[v+0],E=a[v+2],w=a[v+4],b=Math.max(T,E,w),x=Math.min(T,E,w);b>.9&&x<.1&&(T<.2&&(a[v+0]+=1),E<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,T){let E=v*3;T.x=t[E+0],T.y=t[E+1],T.z=t[E+2]}function g(){let v=new U,T=new U,E=new U,w=new U,b=new zt,x=new zt,S=new zt;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),E.set(r[C+6],r[C+7],r[C+8]),b.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(v).add(T).add(E).divideScalar(3);let D=p(w);_(b,R+0,v,D),_(x,R+2,T,D),_(S,R+4,E,D)}}function _(v,T,E,w){w<0&&v.x===1&&(a[T]=v.x-1),E.x===0&&E.z===0&&(a[T]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Rr=class s extends co{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var es=class s extends ze{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let T=0;T<c;T++){let E=T*d-r;g.push(E,-v,0),_.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,E=v+c*(m+1),w=v+1+c*(m+1),b=v+1+c*m;f.push(T,E,b),f.push(E,w,b)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function os(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(hu(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(hu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Qe(s){let t={};for(let e=0;e<s.length;e++){let i=os(s[e]);for(let n in i)t[n]=i[n]}return t}function hu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var td={clone:os,merge:Qe},Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(n.value);break;case"v2":this.uniforms[i].value=new zt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ee().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ho=class extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var uo=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ha(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Dn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},po=class extends Dn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,o=2*e-i;break;case Sc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:a=t,l=2*i-e;break;case Sc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-f)*p+(1.5+f)*_+.5*g,E=f*p-f*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+v*a[c+w]+T*a[l+w]+E*a[d+w];return r}},mo=class extends Dn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},go=class extends Dn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},xo=class extends Dn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(n-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*u+g*2,v=d[m],T=d[m+1],E=t*u+g*2,w=h[E],b=h[E+1],x=tp(i,e,v,w,n);r[g]=ed(x,_,T,b,p)}return r}};function ed(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Qf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function tp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=ed(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Qf(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ha(t.settings)&&(i.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case io:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ha(this.settings)&&(uu(this.settings.inTangents,t),uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ha(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Af(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ha(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function uu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function du(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=io;var Nn=class extends _i{constructor(t,e,i){super(t,e,i)}};Nn.prototype.ValueTypeName="bool";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=mr;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};_o.prototype.ValueTypeName="color";var vo=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};vo.prototype.ValueTypeName="number";var yo=class extends Dn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Me.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cr=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends _i{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=mr;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};Mo.prototype.ValueTypeName="vector";var Ya={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(fu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!fu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function fu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var So=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new So,zs=class{constructor(t){this.manager=t!==void 0?t:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,bo=class extends zs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ya.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ts.get(a);d===void 0&&(d=[],Ts.set(a,d)),d.push({onLoad:e,onError:n})}return a}let o=Ls("img");function l(){h(),e&&e(this);let d=Ts.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ts.delete(this),r.manager.itemEnd(t)}function c(d){h(),n&&n(d),Ya.remove(`image:${t}`);let u=Ts.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Ts.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ya.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ir=class extends zs{constructor(t){super(t)}load(t,e,i,n){let r=new Ke,a=new bo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Pr=class extends li{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lr=class extends Pr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_c=new ue,pu=new U,mu=new U,Eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ln,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(pu),mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ga=new U,Va=new Me,qi=new U,Dr=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Va,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ga,Va,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,qi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},An=new U,gu=new zt,xu=new zt,ii=class extends Dr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nr=class extends Dr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bc=class extends Eo{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var is=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var As=-90,Rs=1,Hs=class extends li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ii(As,Rs,t,e);n.layers=this.layers,this.add(n);let r=new ii(As,Rs,t,e);r.layers=this.layers,this.add(r);let a=new ii(As,Rs,t,e);a.layers=this.layers,this.add(a);let o=new ii(As,Rs,t,e);o.layers=this.layers,this.add(o);let l=new ii(As,Rs,t,e);l.layers=this.layers,this.add(l);let c=new ii(As,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},wo=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",ep=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",ip="[^"+jc.replace("\\.","")+"]",np=/((?:WC+[\/:])*)/.source.replace("WC",Qc),sp=/(WCOD+)?/.source.replace("WCOD",ip),rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),op=new RegExp("^"+np+sp+rp+ap+"$"),lp=["material","materials","bones","map"],Wa=["__proto__","constructor","prototype"],Ec=class{constructor(t,e,i){let n=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ep,"")}static parseTrackName(t){let e=op.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);lp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wa.includes(i)||Wa.includes(e.objectIndex)||Wa.includes(n)||Wa.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Ec;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var hn=cp();function cp(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function hp(s){Math.abs(s)>65504&&Ft("DataUtils.toHalfFloat(): Value out of range."),s=Zt(s,-65504,65504),hn.floatView[0]=s;let t=hn.uint32View[0],e=t>>23&511;return hn.baseTable[e]+((t&8388607)>>hn.shiftTable[e])}function up(s){let t=s>>10;return hn.uint32View[0]=hn.mantissaTable[hn.offsetTable[t]+(s&1023)]+hn.exponentTable[t],hn.floatView[0]}var Ur=class{static toHalfFloat(t){return hp(t)}static fromHalfFloat(t){return up(t)}};function th(s,t,e,i){let n=dp(i);switch(e){case Vc:return s*t;case Vr:return s*t/n.components*n.byteLength;case Io:return s*t/n.components*n.byteLength;case Bn:return s*t*2/n.components*n.byteLength;case Po:return s*t*2/n.components*n.byteLength;case Wc:return s*t*3/n.components*n.byteLength;case yi:return s*t*4/n.components*n.byteLength;case Lo:return s*t*4/n.components*n.byteLength;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:case Uo:return Math.max(s,16)*Math.max(t,8)/4;case Do:case Fo:return Math.max(s,8)*Math.max(t,8)/2;case Oo:case Bo:case zo:case Ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case $r:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case nl:case sl:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case al:case ol:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zr:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dp(s){switch(s){case je:case kc:return{byteLength:1,components:1};case Xs:case zc:case vi:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case zi:case Ao:case Ii:return{byteLength:4,components:1};case Hc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ed(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function pp(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let g=1;g<u.length;g++){let _=u[f],p=u[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,_=u.length;g<_;g++){let p=u[g];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,am=`#ifdef USE_ANISOTROPY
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,dm=`uniform sampler2D dfgLUT;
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
}`,fm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:xp,alphamap_pars_fragment:_p,alphatest_fragment:vp,alphatest_pars_fragment:yp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:bp,batching_vertex:Ep,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Dp,color_fragment:Np,color_pars_fragment:Fp,color_pars_vertex:Up,color_vertex:Op,common:Bp,defaultnormal_vertex:kp,displacementmap_pars_vertex:zp,displacementmap_vertex:Hp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:$p,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:am,envmap_vertex:Jp,fog_vertex:Kp,fog_pars_vertex:jp,fog_fragment:Qp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:im,lights_lambert_fragment:nm,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:om,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:dm,lights_fragment_begin:fm,lights_fragment_maps:pm,lights_fragment_end:mm,lightprobes_pars_fragment:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:ym,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:bm,map_particle_pars_fragment:Em,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Im,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Nm,normal_pars_vertex:Fm,normal_vertex:Um,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Hm,opaque_fragment:Gm,packing:Vm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Km,shadowmap_vertex:jm,shadowmask_pars_fragment:Qm,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:i0,skinnormal_vertex:n0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:a0,tonemapping_pars_fragment:o0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:d0,worldpos_vertex:f0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:x0,cube_vert:_0,cube_frag:v0,depth_vert:y0,depth_frag:M0,distance_vert:S0,distance_frag:b0,equirect_vert:E0,equirect_frag:w0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:I0,meshlambert_frag:P0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:N0,meshnormal_frag:F0,meshphong_vert:U0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:k0,meshtoon_vert:z0,meshtoon_frag:H0,points_vert:G0,points_frag:V0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},Qr=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Er(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ki(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:ss});r.uniforms.tEquirect.value=e;let a=new Qt(n,r),o=e.minFilter;return e.minFilter===mn&&(e.minFilter=Re),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Qt(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===pn||t.mapping===On?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pl(s,t,e){return new Qr(s,{minFilter:mn,generateMipmaps:t,type:vi,colorSpace:gr,depthBuffer:e})}function Zs(s,t,e){return new Xe({name:s,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:He,blending:ss,depthTest:!1,depthWrite:!1})}function nd(s){return Zs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(s){return Zs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $0=256,rd=256,Z0=512,nh=class{constructor(t){this._cubeMapGenerator=new fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(hl(6/r),16),$0),o=Math.min(2*a,rd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=pl(a,!1,!1),i.texture.minFilter=Re);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=J0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===pn||t.mapping===On?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(hl(n),rd),Z0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function J0(){return Zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},tn={basic:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Qe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Qe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Qe([gt.points,gt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Qe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Qe([gt.common,gt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Qe([gt.sprite,gt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Qe([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Qe([gt.lights,gt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};tn.physical={uniforms:Qe([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var ul={r:0,b:0,g:0},K0=new ue,wd=new Ot;wd.set(-1,0,0,0,1,0,0,0,1);function j0(s,t,e,i,n,r){let a=new Gt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===pn||x===On||x===Hr||x===Gr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new nh(s)),x.renderTarget=g.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let b=!1,x=_(w);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new Ki(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:os(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wd),c.material.toneMapped=jt.getTransfer(x.colorSpace)!==ne,(h!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new es(2,2),new Xe({name:"BackgroundMaterial",uniforms:os(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=jt.getTransfer(x.colorSpace)!==ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,b){w.getRGB(ul,Kc(s)),e.buffers.color.setClear(ul.r,ul.g,ul.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:m,addToRenderList:v,dispose:E}}function Q0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(D,F,L,O,V){let $=!1,H=d(D,O,L,F);r!==H&&(r=H,c(r.object)),$=f(D,O,L,V),$&&g(D,O,L,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,E(D,F,L,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,F,L,O){let V=O.wireframe===!0,$=i[F.id];$===void 0&&($={},i[F.id]=$);let H=D.isInstancedMesh===!0?D.id:0,K=$[H];K===void 0&&(K={},$[H]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let j=W[V];return j===void 0&&(j=u(l()),W[V]=j),j}function u(D){let F=[],L=[],O=[];for(let V=0;V<e;V++)F[V]=0,L[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:D,attributes:{},index:null}}function f(D,F,L,O){let V=r.attributes,$=F.attributes,H=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let yt=V[W],Mt=$[W];if(Mt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),yt===void 0||yt.attribute!==Mt||Mt&&yt.data!==Mt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(D,F,L,O){let V={},$=F.attributes,H=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let yt=$[W];yt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor));let Mt={};Mt.attribute=yt,yt&&yt.data&&(Mt.data=yt.data),V[W]=Mt,H++}r.attributes=V,r.attributesNum=H,r.index=O}function _(){let D=r.newAttributes;for(let F=0,L=D.length;F<L;F++)D[F]=0}function p(D){m(D,0)}function m(D,F){let L=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;L[D]=1,O[D]===0&&(s.enableVertexAttribArray(D),O[D]=1),V[D]!==F&&(s.vertexAttribDivisor(D,F),V[D]=F)}function v(){let D=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==D[L]&&(s.disableVertexAttribArray(L),F[L]=0)}function T(D,F,L,O,V,$,H){H===!0?s.vertexAttribIPointer(D,F,L,V,$):s.vertexAttribPointer(D,F,L,O,V,$)}function E(D,F,L,O){_();let V=O.attributes,$=L.getAttributes(),H=F.defaultAttributeValues;for(let K in $){let W=$[K];if(W.location>=0){let j=V[K];if(j===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let yt=j.normalized,Mt=j.itemSize,$t=t.get(j);if($t===void 0)continue;let Z=$t.buffer,xt=$t.type,bt=$t.bytesPerElement,It=xt===s.INT||xt===s.UNSIGNED_INT||j.gpuType===Ao;if(j.isInterleavedBufferAttribute){let _t=j.data,kt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,we=j.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)m(W.location+Pt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)p(W.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Pt=0;Pt<W.locationSize;Pt++)T(W.location+Pt,Mt/W.locationSize,xt,yt,kt*bt,(we+Mt/W.locationSize*Pt)*bt,It)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t,j.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<W.locationSize;_t++)p(W.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let _t=0;_t<W.locationSize;_t++)T(W.location+_t,Mt/W.locationSize,xt,yt,Mt*bt,Mt/W.locationSize*_t*bt,It)}}else if(H!==void 0){let yt=H[K];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(W.location,yt);break;case 3:s.vertexAttrib3fv(W.location,yt);break;case 4:s.vertexAttrib4fv(W.location,yt);break;default:s.vertexAttrib1fv(W.location,yt)}}}}v()}function w(){C();for(let D in i){let F=i[D];for(let L in F){let O=F[L];for(let V in O){let $=O[V];for(let H in $)h($[H].object),delete $[H];delete O[V]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let L in F){let O=F[L];for(let V in O){let $=O[V];for(let H in $)h($[H].object),delete $[H];delete O[V]}}delete i[D.id]}function x(D){for(let F in i){let L=i[F];for(let O in L){let V=L[O];if(V[D.id]===void 0)continue;let $=V[D.id];for(let H in $)h($[H].object),delete $[H];delete V[D.id]}}}function S(D){for(let F in i){let L=i[F],O=D.isInstancedMesh===!0?D.id:0,V=L[O];if(V!==void 0){for(let $ in V){let H=V[$];for(let K in H)h(H[K].object),delete H[K];delete V[$]}delete L[O],Object.keys(L).length===0&&delete i[F]}}}function C(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function tg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function eg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==yi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==je&&x!==Ii&&!S&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:E,maxSamples:w,samples:b}}function ig(s){let t=this,e=null,i=0,n=!1,r=!1,a=new oi,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!n||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,T=v*4,E=m.clippingState||null;l.value=E,E=h(g,u,T,f);for(let w=0;w!==T;++w)E[w]=e[w];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,E=f;T!==_;++T,E+=4)a.copy(d[T]).applyMatrix4(v,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var ad=256,ng=3,sg=20,Td=256,Ad=16,rg=3,ag=new U,og=new Gt,$s=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=ag}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(og));let p=new Hs(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ad,hl(t))}_fromTexture(t,e){t.mapping===pn||t.mapping===On?this._setSize(t.image.length===0?ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=pl(t,!1,!1),i=Math.log2(t)-ng;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=cg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ad);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-rg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function lg(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function cg(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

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
	`)}function hg(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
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
	`)}function ug(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Hr||f===Gr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Qr(g.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Hr||f===Gr,_=f===pn||f===On;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new $s(s)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new $s(s)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Hr?u.mapping=pn:f===Gr&&(u.mapping=On),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function dg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&$i("WebGLRenderer: "+i+" extension not supported."),n}}}function fg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,T=p.count>=65535?br:Sr,E=new T(Math.ceil(v/3)*6,1),w=E.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,C=0;S<v;S+=3){let R=x[S+0],D=x[S+1],F=x[S+2];w[C++]=R,w[C++]=D,w[C++]=D,w[C++]=F,w[C++]=F,w[C++]=R}}else{m=p.version;for(let x=0,S=0;x<v;x+=3){let C=x+0,R=x+1,D=x+2;w[S++]=C,w[S++]=R,w[S++]=R,w[S++]=D,w[S++]=D,w[S++]=C}}E.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,E)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in n){let _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function pg(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function gg(s,t,e){let i=new WeakMap,n=new ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let E=o.attributes.position.count*T,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let b=new Float32Array(E*w*4*d),x=new _r(b,E,w,d);x.type=Ii,x.needsUpdate=!0;let S=T*4;for(let R=0;R<d;R++){let D=p[R],F=m[R],L=v[R],O=E*w*4*R;for(let V=0;V<D.count;V++){let $=V*S;f===!0&&(n.fromBufferAttribute(D,V),b[O+$+0]=n.x,b[O+$+1]=n.y,b[O+$+2]=n.z,b[O+$+3]=0),g===!0&&(n.fromBufferAttribute(F,V),b[O+$+4]=n.x,b[O+$+5]=n.y,b[O+$+6]=n.z,b[O+$+7]=0),_===!0&&(n.fromBufferAttribute(L,V),b[O+$+8]=n.x,b[O+$+9]=n.y,b[O+$+10]=n.z,b[O+$+11]=L.itemSize===4?n.w:1)}}u={count:d,texture:x,size:new zt(E,w)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function xg(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _g={[Pc]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[zr]:"ACES_FILMIC_TONE_MAPPING",[Fc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function vg(s,t,e,i,n,r){let a=new gi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let d=new ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(h,d),f=new Nr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,T=[],E=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<T.length;S++){let C=T[S];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;let x=a.width,S=a.height;T.length>0&&o===null&&(o=new gi(x,S,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new gi(x,S,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&T.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new fn(x,S),r===!0&&(c.format=ji,c.type=as)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<T.length;R++){let D=T[R];D.setSize&&D.setSize(x,S),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===Ci&&T.length===0)return!1;if(v=x,x!==null){let S=x.width,C=x.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return E===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ci,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=m,p=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let C=a,R=o;for(let D=0;D<T.length;D++){let F=T[D];F.enabled!==!1&&(F.render(b,R,C,S),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,d.defines={},jt.getTransfer(g)===ne&&(d.defines.SRGB_TRANSFER="");let D=_g[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(v),b.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Rd=new Ke,Cd=new fn(1,1),Id=new wr(1),Pd=new _r,Ld=new ao,Dd=new Er,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Js(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=od[n];if(r===void 0&&(r=new Float32Array(n),od[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function gl(s,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function Eg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;ud.set(i),s.uniformMatrix2fv(this.addr,!1,ud),Oe(e,i)}}function wg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;hd.set(i),s.uniformMatrix3fv(this.addr,!1,hd),Oe(e,i)}}function Tg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;cd.set(i),s.uniformMatrix4fv(this.addr,!1,cd),Oe(e,i)}}function Ag(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function Pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function xl(s){return s.version===0&&(s.compareFunction=Yc,s.needsUpdate=!0),s}function Fg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=xl(Cd):r=Rd,e.setTexture2D(t||r,n)}function Ug(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ld,n)}function Og(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=xl(Id):r=Dd,e.setTextureCube(t||r,n)}function Bg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Pd,n)}function kg(s){switch(s){case 5126:return yg;case 35664:return Mg;case 35665:return Sg;case 35666:return bg;case 35674:return Eg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Ig;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}function zg(s,t){s.uniform1fv(this.addr,t)}function Hg(s,t){let e=Js(t,this.size,2);s.uniform2fv(this.addr,e)}function Gg(s,t){let e=Js(t,this.size,3);s.uniform3fv(this.addr,e)}function Vg(s,t){let e=Js(t,this.size,4);s.uniform4fv(this.addr,e)}function Wg(s,t){let e=Js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Xg(s,t){let e=Js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function qg(s,t){let e=Js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Yg(s,t){s.uniform1iv(this.addr,t)}function $g(s,t){s.uniform2iv(this.addr,t)}function Zg(s,t){s.uniform3iv(this.addr,t)}function Jg(s,t){s.uniform4iv(this.addr,t)}function Kg(s,t){s.uniform1uiv(this.addr,t)}function jg(s,t){s.uniform2uiv(this.addr,t)}function Qg(s,t){s.uniform3uiv(this.addr,t)}function tx(s,t){s.uniform4uiv(this.addr,t)}function ex(s,t,e){let i=this.cache,n=t.length,r=gl(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=xl(Cd):a=Rd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function ix(s,t,e){let i=this.cache,n=t.length,r=gl(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ld,r[a])}function nx(s,t,e){let i=this.cache,n=t.length,r=gl(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=xl(Id):a=Dd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function sx(s,t,e){let i=this.cache,n=t.length,r=gl(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Pd,r[a])}function rx(s){switch(s){case 5126:return zg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return sx}}var sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}},rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},eh=/(\w+)(\])?(\[|\.)?/g;function dd(s,t){s.seq.push(t),s.map[t.id]=t}function ax(s,t,e){let i=s.name,n=i.length;for(eh.lastIndex=0;;){let r=eh.exec(i),a=eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){dd(e,c===void 0?new sh(o,s,t):new rh(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new ah(o),dd(e,d)),e=d}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ax(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function fd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var ox=37297,lx=0;function cx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var pd=new Ot;function hx(s){jt._getMatrix(pd,jt.workingColorSpace,s);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case xr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function md(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cx(s.getShaderSource(t),o)}else return r}function ux(s,t){let e=hx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dx={[Pc]:"Linear",[Lc]:"Reinhard",[Dc]:"Cineon",[zr]:"ACESFilmic",[Fc]:"AgX",[Uc]:"Neutral",[Nc]:"Custom"};function fx(s,t){let e=dx[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dl=new U;function px(){jt.getLuminanceCoefficients(dl);let s=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function gx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function jr(s){return s!==""}function gd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(s){return s.replace(_x,vx)}function vx(s,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oh(e)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(s){return s.replace(yx,Mx)}function Mx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function vd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sx={[ns]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function bx(s){return Sx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ex={[On]:"ENVMAP_MODE_REFRACTION"};function wx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ex[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function Ax(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[s.combine]||"ENVMAP_BLENDING_NONE"}function Rx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(e),d=Ax(e),u=mx(e),f=gx(r),g=n.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(jr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(_=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=oh(a),a=gd(a,e),a=xd(a,e),o=oh(o),o=gd(o,e),o=xd(o,e),a=_d(a),o=_d(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,T=m+p+o,E=fd(n,n.VERTEX_SHADER,v),w=fd(n,n.FRAGMENT_SHADER,T);n.attachShader(g,E),n.attachShader(g,w),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function b(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(E)||"",L=n.getShaderInfoLog(w)||"",O=D.trim(),V=F.trim(),$=L.trim(),H=!0,K=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,E,w);else{let W=md(n,E,"vertex"),j=md(n,w,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Ft("WebGLProgram: Program Info Log:",O):(V===""||$==="")&&(K=!1);K&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:V,prefix:_},fragmentShader:{log:$,prefix:p}})}n.deleteShader(E),n.deleteShader(w),x=new Ys(n,g),S=xx(n,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(g,ox)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=w,this}var Cx=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ch(t),e.set(t,i)),i}},ch=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Ix(s){return s===Bn||s===$r||s===Zr}function Px(s,t,e,i,n,r){let a=new vr,o=new lh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,C,R,D,F){let L=R.fog,O=D.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||V,$),K=u[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,yt=j!==void 0?j.length:0,Mt=0;O.morphAttributes.position!==void 0&&(Mt=1),O.morphAttributes.normal!==void 0&&(Mt=2),O.morphAttributes.color!==void 0&&(Mt=3);let $t,Z,xt,bt;if(K){let mt=tn[K];$t=mt.vertexShader,Z=mt.fragmentShader}else{$t=x.vertexShader,Z=x.fragmentShader;let mt=o.getVertexShaderStage(x),Wt=o.getFragmentShaderStage(x);o.update(x,mt,Wt),xt=mt.id,bt=Wt.id}let It=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,we=D.isBatchedMesh===!0,Pt=!!x.map,se=!!x.matcap,pe=!!H,Jt=pe&&H.isPMREMTexture===!0,Ge=!!x.aoMap,be=!!x.lightMap,bi=!!x.bumpMap&&x.wireframe===!1,me=!!x.normalMap,Li=!!x.displacementMap,Ve=!!x.emissiveMap,fi=!!x.metalnessMap,Ei=!!x.roughnessMap,wi=x.anisotropy>0,N=x.clearcoat>0,Ti=x.diffuseRoughness>0,ge=x.dispersion>0,xe=x.retroreflectivity>0,lt=x.iridescence>0,Pe=x.sheen>0,Lt=x.transmission>0,Bt=wi&&!!x.anisotropyMap,A=N&&!!x.clearcoatMap,y=N&&!!x.clearcoatNormalMap,B=N&&!!x.clearcoatRoughnessMap,Q=Ti&&!!x.diffuseRoughnessMap,J=lt&&!!x.iridescenceMap,rt=lt&&!!x.iridescenceThicknessMap,ct=Pe&&!!x.sheenColorMap,q=Pe&&!!x.sheenRoughnessMap,Y=!!x.specularMap,at=!!x.specularColorMap,St=!!x.specularIntensityMap,I=Lt&&!!x.transmissionMap,X=Lt&&!!x.thicknessMap,tt=!!x.gradientMap,it=!!x.alphaMap,ft=x.alphaTest>0,pt=!!x.alphaHash,Dt=!!x.extensions,et=Ci;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(et=s.toneMapping);let Vt=Jt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,At={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:$t,fragmentShader:Z,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:we,batchingColor:we&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:se,envMap:pe,envMapMode:pe&&H.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Vt.length-1:null,envMapSize:Jt?Vt[0].width:null,aoMap:Ge,lightMap:be,bumpMap:bi,normalMap:me,displacementMap:Li,emissiveMap:Ve,normalMapObjectSpace:me&&x.normalMapType===Hu,normalMapTangentSpace:me&&x.normalMapType===cl,packedNormalMap:me&&x.normalMapType===cl&&Ix(x.normalMap.format),metalnessMap:fi,roughnessMap:Ei,anisotropy:wi,anisotropyMap:Bt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:Ti,diffuseRoughnessMap:Q,dispersion:ge,retroreflection:xe,iridescence:lt,iridescenceMap:J,iridescenceThicknessMap:rt,sheen:Pe,sheenColorMap:ct,sheenRoughnessMap:q,specularMap:Y,specularColorMap:at,specularIntensityMap:St,transmission:Lt,transmissionMap:I,thicknessMap:X,gradientMap:tt,opaque:x.transparent===!1&&x.blending===Vs&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:ft,alphaHash:pt,combine:x.combine,mapUv:Pt&&f(x.map.channel),aoMapUv:Ge&&f(x.aoMap.channel),lightMapUv:be&&f(x.lightMap.channel),bumpMapUv:bi&&f(x.bumpMap.channel),normalMapUv:me&&f(x.normalMap.channel),displacementMapUv:Li&&f(x.displacementMap.channel),emissiveMapUv:Ve&&f(x.emissiveMap.channel),metalnessMapUv:fi&&f(x.metalnessMap.channel),roughnessMapUv:Ei&&f(x.roughnessMap.channel),anisotropyMapUv:Bt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(x.sheenRoughnessMap.channel),specularMapUv:Y&&f(x.specularMap.channel),specularColorMapUv:at&&f(x.specularColorMap.channel),specularIntensityMapUv:St&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:X&&f(x.thicknessMap.channel),alphaMapUv:it&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(me||wi),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Pt||it),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===ne,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fe,flipSided:x.side===He,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=u[x.type],C;if(S){let R=tn[S];C=td.clone(R.uniforms)}else C=x.uniforms;return C}function T(x,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Rx(s,S,x,n),c.push(C),h.set(S,C)),C}function E(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:b}}function Lx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Dx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function yd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Md(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,f,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let T=o(u,f,g,_,p,m);g.transmission>0?i.push(T):g.transparent===!0?n.push(T):e.push(T)}function c(u,f,g,_,p,m){let v=o(u,f,g,_,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||Dx),i.length>1&&i.sort(f||yd),n.length>1&&n.sort(f||yd)}function d(){for(let u=t,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function Nx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Md,s.set(i,[a])):n>=r.length?(a=new Md,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Fx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Ux(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ox=0;function Bx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function kx(s){let t=new Fx,e=Ux(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new U,r=new ue,a=new ue;function o(c){let h=0,d=0,u=0,f=0,g=0,_=0,p=0,m=0,v=0,T=0,E=0,w=0,b=0,x=0,S=0,C=0;c.sort(Bx);for(let D=0,F=c.length;D<F;D++){let L=c[D],O=L.color,V=L.intensity,$=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Bn?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=H;let yt=W.getViewportCount();for(let Mt=0;Mt<yt;Mt++)i.sunShadowMatrix[_+Mt]=W.getMatrix(Mt),i.sunShadowCascade[_+Mt]=W._cascadeData[Mt];_+=yt,g++}i.sun[f]=K,f++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=L.shadow.matrix,w++}i.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(O).multiplyScalar(V),K.distance=$,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[v]=K;let W=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=W.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=H,x++}v++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(O).multiplyScalar(V),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=K,T++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=K,m++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(V),K.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[E]=K,E++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==T||R.hemiLength!==E||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=v,R.rectAreaLength=T,R.hemiLength=E,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=S,i.version=Ox++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let E=c[v];if(E.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),d++}else if(E.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),u++}else if(E.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Sd(s){let t=new kx(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Sd(s),t.set(n,[o])):r>=a.length?(o=new Sd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Wx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],bd=new ue,Kr=new U,ih=new U;function Xx(s,t,e){let i=new Ln,n=new zt,r=new zt,a=new ee,o=new uo,l=new fo,c={},h=e.maxTextureSize,d={[Un]:He,[He]:Un,[Fe]:Fe},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Hx,fragmentShader:Gx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let m=this.type;this.render=function(b,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===yu&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ss),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=b.length;O<V;O++){let $=b[O],H=$.shadow;if(H===void 0){Ft("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let K=H.getFrameExtents();n.multiply(K),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/K.x),n.x=r.x*K.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/K.y),n.y=r.y*K.y,H.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Gs){if($.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new gi(n.x,n.y,{format:Bn,type:vi,minFilter:Re,magFilter:Re,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new fn(n.x,n.y,Ii),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=Zi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ye,H.map.depthTexture.magFilter=ye}else $.isPointLight?(H.map=new Qr(n.x),H.map.depthTexture=new wr(n.x,zi)):(H.map=new gi(n.x,n.y),H.map.depthTexture=new fn(n.x,n.y,zi)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=Zi,this.type===ns?(H.map.depthTexture.compareFunction=W?qc:Xc,H.map.depthTexture.minFilter=Re,H.map.depthTexture.magFilter=Re):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ye,H.map.depthTexture.magFilter=ye);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,S);let yt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Mt=0;Mt<j;Mt++){let $t=H.getCamera(Mt);if($.isPointLight){let Z=H.camera,xt=H.matrix,bt=$.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),Kr.setFromMatrixPosition($.matrixWorld),Z.position.copy(Kr),ih.copy(Z.position),ih.add(Vx[Mt]),Z.up.copy(Wx[Mt]),Z.lookAt(ih),Z.updateMatrixWorld(),xt.makeTranslation(-Kr.x,-Kr.y,-Kr.z),bd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bd,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Mt),s.clear();else{Mt===0&&(s.setRenderTarget(H.map),s.clear());let Z=H.getViewport(Mt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}i=H.getFrustum(Mt),E(x,S,$t,$,yt,this.type)}H.isPointLightShadow!==!0&&this.type===Gs&&v(H,S),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,R,D)};function v(b,x){let S=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new gi(n.x,n.y,{format:Bn,type:vi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,f,_,null)}function T(b,x,S,C){let R=null,D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,L=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let V=O[L];V===void 0&&(V=R.clone(),O[L]=V,x.addEventListener("dispose",w)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Gs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=S}return R}function E(b,x,S,C,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Gs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let O=t.update(b),V=b.material;if(Array.isArray(V)){let $=O.groups;for(let H=0,K=$.length;H<K;H++){let W=$[H],j=V[W.materialIndex];if(j&&j.visible){let yt=T(b,j,C,D);b.onBeforeShadow(s,b,x,S,O,yt,W),s.renderBufferDirect(S,null,O,yt,b,W),b.onAfterShadow(s,b,x,S,O,yt,W)}}}else if(V.visible){let $=T(b,V,C,D);b.onBeforeShadow(s,b,x,S,O,$,null),s.renderBufferDirect(S,null,O,$,b,null),b.onAfterShadow(s,b,x,S,O,$,null)}}let L=b.children;for(let O=0,V=L.length;O<V;O++)E(L[O],x,S,C,R,D)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function qx(s,t){function e(){let I=!1,X=new ee,tt=null,it=new ee(0,0,0,0);return{setMask:function(ft){tt!==ft&&!I&&(s.colorMask(ft,ft,ft,ft),tt=ft)},setLocked:function(ft){I=ft},setClear:function(ft,pt,Dt,et,Vt){Vt===!0&&(ft*=et,pt*=et,Dt*=et),X.set(ft,pt,Dt,et),it.equals(X)===!1&&(s.clearColor(ft,pt,Dt,et),it.copy(X))},reset:function(){I=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let I=!1,X=!1,tt=null,it=null,ft=null;return{setReversed:function(pt){if(X!==pt){let Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),X=pt;let et=ft;ft=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(pt){pt?_t(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(pt){tt!==pt&&!I&&(s.depthMask(pt),tt=pt)},setFunc:function(pt){if(X&&(pt=ju[pt]),it!==pt){switch(pt){case $a:s.depthFunc(s.NEVER);break;case Za:s.depthFunc(s.ALWAYS);break;case Ja:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case Ka:s.depthFunc(s.EQUAL);break;case ja:s.depthFunc(s.GEQUAL);break;case Qa:s.depthFunc(s.GREATER);break;case to:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=pt}},setLocked:function(pt){I=pt},setClear:function(pt){ft!==pt&&(ft=pt,X&&(pt=1-pt),s.clearDepth(pt))},reset:function(){I=!1,tt=null,it=null,ft=null,X=!1}}}function n(){let I=!1,X=null,tt=null,it=null,ft=null,pt=null,Dt=null,et=null,Vt=null;return{setTest:function(At){I||(At?_t(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(At){X!==At&&!I&&(s.stencilMask(At),X=At)},setFunc:function(At,mt,Wt){(tt!==At||it!==mt||ft!==Wt)&&(s.stencilFunc(At,mt,Wt),tt=At,it=mt,ft=Wt)},setOp:function(At,mt,Wt){(pt!==At||Dt!==mt||et!==Wt)&&(s.stencilOp(At,mt,Wt),pt=At,Dt=mt,et=Wt)},setLocked:function(At){I=At},setClear:function(At){Vt!==At&&(s.clearStencil(At),Vt=At)},reset:function(){I=!1,X=null,tt=null,it=null,ft=null,pt=null,Dt=null,et=null,Vt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,T=null,E=null,w=null,b=null,x=null,S=new Gt(0,0,0),C=0,R=!1,D=null,F=null,L=null,O=null,V=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=K>=2);let j=null,yt={},Mt=s.getParameter(s.SCISSOR_BOX),$t=s.getParameter(s.VIEWPORT),Z=new ee().fromArray(Mt),xt=new ee().fromArray($t);function bt(I,X,tt,it){let ft=new Uint8Array(4),pt=s.createTexture();s.bindTexture(I,pt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<tt;Dt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(X+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return pt}let It={};It[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(s.DEPTH_TEST),a.setFunc(Is),me(!1),Li(Tc),_t(s.CULL_FACE),be(ss);function _t(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function kt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function we(I,X){return I===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===X&&u[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),u[s.DRAW_FRAMEBUFFER]=X,u[s.READ_FRAMEBUFFER]=X,!0):u[I]===X?!1:(s.bindFramebuffer(I,X),u[I]=X,!0)}function Pt(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),u[I]||null}function se(I,X){let tt=g,it=!1;if(I){tt=f.get(X),tt===void 0&&(tt=[],f.set(X,tt));let ft=I.textures;if(tt.length!==ft.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Dt=ft.length;pt<Dt;pt++)tt[pt]=s.COLOR_ATTACHMENT0+pt;tt.length=ft.length,it=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,it=!0);it&&s.drawBuffers(tt)}function pe(I){return _!==I?(s.useProgram(I),_=I,!0):!1}let Jt={[rs]:s.FUNC_ADD,[Mu]:s.FUNC_SUBTRACT,[Su]:s.FUNC_REVERSE_SUBTRACT};Jt[bu]=s.MIN,Jt[Eu]=s.MAX;let Ge={[wu]:s.ZERO,[kr]:s.ONE,[Tu]:s.SRC_COLOR,[Cc]:s.SRC_ALPHA,[Lu]:s.SRC_ALPHA_SATURATE,[Iu]:s.DST_COLOR,[Ru]:s.DST_ALPHA,[Au]:s.ONE_MINUS_SRC_COLOR,[Ws]:s.ONE_MINUS_SRC_ALPHA,[Pu]:s.ONE_MINUS_DST_COLOR,[Cu]:s.ONE_MINUS_DST_ALPHA,[Du]:s.CONSTANT_COLOR,[Nu]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[Uu]:s.ONE_MINUS_CONSTANT_ALPHA};function be(I,X,tt,it,ft,pt,Dt,et,Vt,At){if(I===ss){p===!0&&(kt(s.BLEND),p=!1);return}if(p===!1&&(_t(s.BLEND),p=!0),I!==Br){if(I!==m||At!==R){if((v!==rs||w!==rs)&&(s.blendEquation(s.FUNC_ADD),v=rs,w=rs),At)switch(I){case Vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Or:s.blendFunc(s.ONE,s.ONE);break;case Ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",I);break}else switch(I){case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ac:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",I);break}T=null,E=null,b=null,x=null,S.set(0,0,0),C=0,m=I,R=At}return}ft=ft||X,pt=pt||tt,Dt=Dt||it,(X!==v||ft!==w)&&(s.blendEquationSeparate(Jt[X],Jt[ft]),v=X,w=ft),(tt!==T||it!==E||pt!==b||Dt!==x)&&(s.blendFuncSeparate(Ge[tt],Ge[it],Ge[pt],Ge[Dt]),T=tt,E=it,b=pt,x=Dt),(et.equals(S)===!1||Vt!==C)&&(s.blendColor(et.r,et.g,et.b,Vt),S.copy(et),C=Vt),m=I,R=!1}function bi(I,X){I.side===Fe?kt(s.CULL_FACE):_t(s.CULL_FACE);let tt=I.side===He;X&&(tt=!tt),me(tt),I.blending===Vs&&I.transparent===!1?be(ss):be(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let it=I.stencilWrite;o.setTest(it),it&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),fi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function me(I){D!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),D=I)}function Li(I){I!==_u?(_t(s.CULL_FACE),I!==F&&(I===Tc?s.cullFace(s.BACK):I===vu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),F=I}function Ve(I){I!==L&&(H&&s.lineWidth(I),L=I)}function fi(I,X,tt){I?(_t(s.POLYGON_OFFSET_FILL),(O!==X||V!==tt)&&(O=X,V=tt,a.getReversed()&&(X=-X,tt=-tt),s.polygonOffset(X,tt))):kt(s.POLYGON_OFFSET_FILL)}function Ei(I){I?_t(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function wi(I){I===void 0&&(I=s.TEXTURE0+$-1),j!==I&&(s.activeTexture(I),j=I)}function N(I,X,tt){tt===void 0&&(j===null?tt=s.TEXTURE0+$-1:tt=j);let it=yt[tt];it===void 0&&(it={type:void 0,texture:void 0},yt[tt]=it),(it.type!==I||it.texture!==X)&&(j!==tt&&(s.activeTexture(tt),j=tt),s.bindTexture(I,X||It[I]),it.type=I,it.texture=X)}function Ti(){let I=yt[j];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ge(){try{s.compressedTexImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function lt(){try{s.texSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Pe(){try{s.texSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Lt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function y(){try{s.texStorage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function B(){try{s.texImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Q(){try{s.texImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function J(I){return d[I]!==void 0?d[I]:s.getParameter(I)}function rt(I,X){d[I]!==X&&(s.pixelStorei(I,X),d[I]=X)}function ct(I){Z.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function q(I){xt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),xt.copy(I))}function Y(I,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let it=tt.get(I);it===void 0&&(it=s.getUniformBlockIndex(X,I.name),s.uniformBlockBinding(X,it,it),tt.set(I,it))}function at(I,X,tt){let ft=c.get(X).get(I);l[ft]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,tt),l[ft]=tt)}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,yt={},u={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,v=null,T=null,E=null,w=null,b=null,x=null,S=new Gt(0,0,0),C=0,R=!1,D=null,F=null,L=null,O=null,V=null,Z.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:kt,bindFramebuffer:we,getBoundFramebuffer:Pt,drawBuffers:se,useProgram:pe,setBlending:be,setMaterial:bi,setFlipSided:me,setCullFace:Li,setLineWidth:Ve,setPolygonOffset:fi,setScissorTest:Ei,activeTexture:wi,bindTexture:N,unbindTexture:Ti,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:B,texImage3D:Q,pixelStorei:rt,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:at,texStorage2D:A,texStorage3D:y,texSubImage2D:lt,texSubImage3D:Pe,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Bt,scissor:ct,viewport:q,reset:St}}function Yx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return p?new OffscreenCanvas(A,y):Ls("canvas")}function v(A,y,B){let Q=1,J=Bt(A);if((J.width>B||J.height>B)&&(Q=B/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(Q*J.width),ct=Math.floor(Q*J.height);u===void 0&&(u=m(rt,ct));let q=y?m(rt,ct):u;return q.width=rt,q.height=ct,q.getContext("2d").drawImage(A,0,0,rt,ct),Ft("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+rt+"x"+ct+")."),q}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function T(A){return A.type===Ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,y,B,Q,J,rt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;Q&&(ct=t.get("EXT_texture_norm16"),ct||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=y;if(y===s.RED&&(B===s.FLOAT&&(q=s.R32F),B===s.HALF_FLOAT&&(q=s.R16F),B===s.UNSIGNED_BYTE&&(q=s.R8),B===s.UNSIGNED_SHORT&&ct&&(q=ct.R16_EXT),B===s.SHORT&&ct&&(q=ct.R16_SNORM_EXT)),y===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.R8UI),B===s.UNSIGNED_SHORT&&(q=s.R16UI),B===s.UNSIGNED_INT&&(q=s.R32UI),B===s.BYTE&&(q=s.R8I),B===s.SHORT&&(q=s.R16I),B===s.INT&&(q=s.R32I)),y===s.RG&&(B===s.FLOAT&&(q=s.RG32F),B===s.HALF_FLOAT&&(q=s.RG16F),B===s.UNSIGNED_BYTE&&(q=s.RG8),B===s.UNSIGNED_SHORT&&ct&&(q=ct.RG16_EXT),B===s.SHORT&&ct&&(q=ct.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RG8UI),B===s.UNSIGNED_SHORT&&(q=s.RG16UI),B===s.UNSIGNED_INT&&(q=s.RG32UI),B===s.BYTE&&(q=s.RG8I),B===s.SHORT&&(q=s.RG16I),B===s.INT&&(q=s.RG32I)),y===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RGB8UI),B===s.UNSIGNED_SHORT&&(q=s.RGB16UI),B===s.UNSIGNED_INT&&(q=s.RGB32UI),B===s.BYTE&&(q=s.RGB8I),B===s.SHORT&&(q=s.RGB16I),B===s.INT&&(q=s.RGB32I)),y===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),B===s.UNSIGNED_INT&&(q=s.RGBA32UI),B===s.BYTE&&(q=s.RGBA8I),B===s.SHORT&&(q=s.RGBA16I),B===s.INT&&(q=s.RGBA32I)),y===s.RGB&&(B===s.UNSIGNED_SHORT&&ct&&(q=ct.RGB16_EXT),B===s.SHORT&&ct&&(q=ct.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),y===s.RGBA){let Y=rt?xr:jt.getTransfer(J);B===s.FLOAT&&(q=s.RGBA32F),B===s.HALF_FLOAT&&(q=s.RGBA16F),B===s.UNSIGNED_BYTE&&(q=Y===ne?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ct&&(q=ct.RGBA16_EXT),B===s.SHORT&&ct&&(q=ct.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(A,y){let B;return A?y===null||y===zi||y===as?B=s.DEPTH24_STENCIL8:y===Ii?B=s.DEPTH32F_STENCIL8:y===Xs&&(B=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zi||y===as?B=s.DEPTH_COMPONENT24:y===Ii?B=s.DEPTH_COMPONENT32F:y===Xs&&(B=s.DEPTH_COMPONENT16),B}function S(A,y){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==ye&&A.minFilter!==Re?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function C(A){let y=new WeakRef(A);i.get(A).__ref=y,g.add(y),_.register(A,y,y)}function R(A){let y=i.get(A).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function D(A){L(A.target)}function F(A){O(A.target)}function L(A){A.removeEventListener("dispose",D),R(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function O(A){A.removeEventListener("dispose",F),R(A),K(A)}function V(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):L(y))}g.clear(),d.clear()}function $(A){let y=i.get(A);if(y.__webglInit===void 0)return;let B=A.source,Q=f.get(B);if(Q){let J=Q[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(A),Object.keys(Q).length===0&&f.delete(B)}i.remove(A)}function H(A){let y=i.get(A);s.deleteTexture(y.__webglTexture);let B=A.source,Q=f.get(B);delete Q[y.__cacheKey],a.memory.textures--}function K(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&L(B),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let rt=0;rt<y.__webglFramebuffer[J].length;rt++)s.deleteFramebuffer(y.__webglFramebuffer[J][rt]);else s.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)s.deleteFramebuffer(y.__webglFramebuffer[J]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Q=A.textures;for(let J=0,rt=Q.length;J<rt;J++){let ct=i.get(Q[J]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(Q[J])}i.remove(A)}let W=0;function j(){W=0}function yt(){return W}function Mt(A){W=A}function $t(){let A=W;return A>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function Z(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function xt(A,y){let B=i.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let Q=A.image;if(Q===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{be(B,A,y);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+y)}function bt(A,y){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){be(B,A,y);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+y)}function It(A,y){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){be(B,A,y);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+y)}function _t(A,y){let B=i.get(A);if(A.version>0&&B.__version!==A.version){bi(B,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+y)}let kt={[Rn]:s.REPEAT,[Yi]:s.CLAMP_TO_EDGE,[eo]:s.MIRRORED_REPEAT},we={[ye]:s.NEAREST,[To]:s.NEAREST_MIPMAP_NEAREST,[Bc]:s.NEAREST_MIPMAP_LINEAR,[Re]:s.LINEAR,[ku]:s.LINEAR_MIPMAP_NEAREST,[mn]:s.LINEAR_MIPMAP_LINEAR},Pt={[Vu]:s.NEVER,[Yc]:s.ALWAYS,[Wu]:s.LESS,[Xc]:s.LEQUAL,[Xu]:s.EQUAL,[qc]:s.GEQUAL,[qu]:s.GREATER,[Yu]:s.NOTEQUAL};function se(A,y){let B=y.magFilter,Q=y.minFilter;if(y.type===Ii&&y.format!==Zi&&y.format!==ji&&t.has("OES_texture_float_linear")===!1&&((B!==ye||Q!==ye&&Q!==To)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ye,Q=Q!==ye&&Q!==Re&&y.mipmaps.length>0?To:ye),s.texParameteri(A,s.TEXTURE_WRAP_S,kt[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,kt[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,kt[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,we[B]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,we[Q]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ye||y.minFilter!==Bc&&y.minFilter!==mn||y.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function pe(A,y){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),C(y));let Q=y.source,J=f.get(Q);J===void 0&&(J={},f.set(Q,J));let rt=Z(y);if(rt!==A.__cacheKey){J[rt]===void 0&&(J[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[rt].usedTimes++;let ct=J[A.__cacheKey];ct!==void 0&&(J[A.__cacheKey].usedTimes--,ct.usedTimes===0&&H(y)),A.__cacheKey=rt,A.__webglTexture=J[rt].texture}return B}function Jt(A,y,B){return Math.floor(Math.floor(A/B)/y)}function Ge(A,y,B,Q){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,B,Q,y.data);else{rt.sort((St,I)=>St.start-I.start);let ct=0;for(let St=1;St<rt.length;St++){let I=rt[ct],X=rt[St],tt=I.start+I.count,it=Jt(X.start,y.width,4),ft=Jt(I.start,y.width,4);X.start<=tt+1&&it===ft&&Jt(X.start+X.count-1,y.width,4)===it?I.count=Math.max(I.count,X.start+X.count-I.start):(++ct,rt[ct]=X)}rt.length=ct+1;let q=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let St=0,I=rt.length;St<I;St++){let X=rt[St],tt=Math.floor(X.start/4),it=Math.ceil(X.count/4),ft=tt%y.width,pt=Math.floor(tt/y.width),Dt=it,et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(s.TEXTURE_2D,0,ft,pt,Dt,et,B,Q,y.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function be(A,y,B){let Q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=s.TEXTURE_3D);let J=pe(A,y),rt=y.source;e.bindTexture(Q,A.__webglTexture,s.TEXTURE0+B);let ct=i.get(rt);if(rt.version!==ct.__version||J===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let et=jt.getPrimaries(jt.workingColorSpace),Vt=y.colorSpace===gn?null:jt.getPrimaries(y.colorSpace),At=y.colorSpace===gn||et===Vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=v(y.image,!1,n.maxTextureSize);Y=Lt(y,Y);let at=r.convert(y.format,y.colorSpace),St=r.convert(y.type),I=b(y.internalFormat,at,St,y.normalized,y.colorSpace,y.isVideoTexture);se(Q,y);let X,tt=y.mipmaps,it=y.isVideoTexture!==!0,ft=ct.__version===void 0||J===!0,pt=rt.dataReady,Dt=S(y,Y);if(y.isDepthTexture)I=x(y.format===ji,y.type),ft&&(it?e.texStorage2D(s.TEXTURE_2D,1,I,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,I,Y.width,Y.height,0,at,St,null));else if(y.isDataTexture)if(tt.length>0){it&&ft&&e.texStorage2D(s.TEXTURE_2D,Dt,I,tt[0].width,tt[0].height);for(let et=0,Vt=tt.length;et<Vt;et++)X=tt[et],it?pt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,at,St,X.data):e.texImage2D(s.TEXTURE_2D,et,I,X.width,X.height,0,at,St,X.data);y.generateMipmaps=!1}else it?(ft&&e.texStorage2D(s.TEXTURE_2D,Dt,I,Y.width,Y.height),pt&&Ge(y,Y,at,St)):e.texImage2D(s.TEXTURE_2D,0,I,Y.width,Y.height,0,at,St,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){it&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,I,tt[0].width,tt[0].height,Y.depth);for(let et=0,Vt=tt.length;et<Vt;et++)if(X=tt[et],y.format!==yi)if(at!==null)if(it){if(pt)if(y.layerUpdates.size>0){let At=th(X.width,X.height,y.format,y.type);for(let mt of y.layerUpdates){let Wt=X.data.subarray(mt*At/X.data.BYTES_PER_ELEMENT,(mt+1)*At/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,mt,X.width,X.height,1,at,Wt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,at,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,I,X.width,X.height,Y.depth,0,X.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,at,St,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,I,X.width,X.height,Y.depth,0,at,St,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{it&&ft&&e.texStorage2D(s.TEXTURE_2D,Dt,I,tt[0].width,tt[0].height);for(let et=0,Vt=tt.length;et<Vt;et++)X=tt[et],y.format!==yi?at!==null?it?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,at,X.data):e.compressedTexImage2D(s.TEXTURE_2D,et,I,X.width,X.height,0,X.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?pt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,at,St,X.data):e.texImage2D(s.TEXTURE_2D,et,I,X.width,X.height,0,at,St,X.data)}else if(y.isDataArrayTexture)if(it){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,I,Y.width,Y.height,Y.depth),pt)if(y.layerUpdates.size>0){let et=th(Y.width,Y.height,y.format,y.type);for(let Vt of y.layerUpdates){let At=Y.data.subarray(Vt*et/Y.data.BYTES_PER_ELEMENT,(Vt+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Vt,Y.width,Y.height,1,at,St,At)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,at,St,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Y.width,Y.height,Y.depth,0,at,St,Y.data);else if(y.isData3DTexture)it?(ft&&e.texStorage3D(s.TEXTURE_3D,Dt,I,Y.width,Y.height,Y.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,at,St,Y.data)):e.texImage3D(s.TEXTURE_3D,0,I,Y.width,Y.height,Y.depth,0,at,St,Y.data);else if(y.isFramebufferTexture){if(ft)if(it)e.texStorage2D(s.TEXTURE_2D,Dt,I,Y.width,Y.height);else{let et=Y.width,Vt=Y.height;for(let At=0;At<Dt;At++)e.texImage2D(s.TEXTURE_2D,At,I,et,Vt,0,at,St,null),et>>=1,Vt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let et=s.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),d.add(y),et.onpaint=Wt=>{let Te=Wt.changedElements;for(let Di of d)Te.includes(Di.image)&&(Di.needsUpdate=!0)},et.requestPaint();return}let Vt;try{Vt=et.getElementImageDefaultSize(Y)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;et.requestPaint();return}let At=Math.ceil(Vt.width),mt=Math.ceil(Vt.height);if(At===0||mt===0)return;(ft||A.__width!==At||A.__height!==mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,At,mt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=At,A.__height=mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:At,height:mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ft){let et=Bt(tt[0]);e.texStorage2D(s.TEXTURE_2D,Dt,I,et.width,et.height)}for(let et=0,Vt=tt.length;et<Vt;et++)X=tt[et],it?pt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,at,St,X):e.texImage2D(s.TEXTURE_2D,et,I,at,St,X);y.generateMipmaps=!1}else if(it){if(ft){let et=Bt(Y);e.texStorage2D(s.TEXTURE_2D,Dt,I,et.width,et.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,St,Y)}else e.texImage2D(s.TEXTURE_2D,0,I,at,St,Y);T(y)&&y.mipmapsAutoUpdate===!0&&E(Q),ct.__version=rt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function bi(A,y,B){if(y.image.length!==6)return;let Q=pe(A,y),J=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let rt=i.get(J);if(J.version!==rt.__version||Q===!0){e.activeTexture(s.TEXTURE0+B);let ct=jt.getPrimaries(jt.workingColorSpace),q=y.colorSpace===gn?null:jt.getPrimaries(y.colorSpace),Y=y.colorSpace===gn||ct===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let at=y.isCompressedTexture||y.image[0].isCompressedTexture,St=y.image[0]&&y.image[0].isDataTexture,I=[];for(let mt=0;mt<6;mt++)!at&&!St?I[mt]=v(y.image[mt],!0,n.maxCubemapSize):I[mt]=St?y.image[mt].image:y.image[mt],I[mt]=Lt(y,I[mt]);let X=I[0],tt=r.convert(y.format,y.colorSpace),it=r.convert(y.type),ft=b(y.internalFormat,tt,it,y.normalized,y.colorSpace),pt=y.isVideoTexture!==!0,Dt=rt.__version===void 0||Q===!0,et=J.dataReady,Vt=S(y,X);se(s.TEXTURE_CUBE_MAP,y);let At;if(y.isDepthTexture){if(ft=x(y.format===ji,y.type),Dt)if(pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,X.width,X.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,X.width,X.height,0,tt,it,null)}else if(at){pt&&Dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Vt,ft,X.width,X.height);for(let mt=0;mt<6;mt++){At=I[mt].mipmaps;for(let Wt=0;Wt<At.length;Wt++){let Te=At[Wt];y.format!==yi?tt!==null?pt?et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,0,0,Te.width,Te.height,tt,Te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,ft,Te.width,Te.height,0,Te.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,0,0,Te.width,Te.height,tt,it,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt,ft,Te.width,Te.height,0,tt,it,Te.data)}}}else{if(At=y.mipmaps,pt&&Dt){At.length>0&&Vt++;let mt=Bt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Vt,ft,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(St){pt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,I[mt].width,I[mt].height,tt,it,I[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,I[mt].width,I[mt].height,0,tt,it,I[mt].data);for(let Wt=0;Wt<At.length;Wt++){let Di=At[Wt].image[mt].image;pt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,0,0,Di.width,Di.height,tt,it,Di.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,ft,Di.width,Di.height,0,tt,it,Di.data)}}else{pt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,tt,it,I[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,tt,it,I[mt]);for(let Wt=0;Wt<At.length;Wt++){let Te=At[Wt];pt?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,0,0,tt,it,Te.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Wt+1,ft,tt,it,Te.image[mt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),rt.__version=J.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function me(A,y,B,Q,J,rt){let ct=r.convert(B.format,B.colorSpace),q=r.convert(B.type),Y=b(B.internalFormat,ct,q,B.normalized,B.colorSpace),at=i.get(y),St=i.get(B);if(St.__renderTarget=y,!at.__hasExternalTextures){let I=Math.max(1,y.width>>rt),X=Math.max(1,y.height>>rt);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,rt,Y,I,X,y.depth,0,ct,q,null):e.texImage2D(J,rt,Y,I,X,0,ct,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),lt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,J,St.__webglTexture,0,xe(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,J,St.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Li(A,y,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let Q=y.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,rt=x(y.stencilBuffer,J),ct=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(y),rt,y.width,y.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(y),rt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,rt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,A)}else{let Q=y.textures;for(let J=0;J<Q.length;J++){let rt=Q[J],ct=r.convert(rt.format,rt.colorSpace),q=r.convert(rt.type),Y=b(rt.internalFormat,ct,q,rt.normalized,rt.colorSpace);lt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(y),Y,y.width,y.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(y),Y,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Y,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ve(A,y,B){let Q=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(y.depthTexture);J.__renderTarget=y;let rt=Q?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||rt.width!==y.width||rt.height!==y.height)&&(rt.width=y.width,rt.height=y.height,y.depthTexture.needsUpdate=!0),Q?_t(y.depthTexture,0):xt(y.depthTexture,0);let ct=J.__webglTexture,q=xe(y),Y=Q?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,at=y.depthTexture.format===ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zi)lt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Y,ct,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,at,Y,ct,0);else if(y.depthTexture.format===ji)lt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Y,ct,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,at,Y,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(A){let y=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=Q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let Q=0;Q<6;Q++)Ve(y.__webglFramebuffer[Q],A,Q);else A.texture.mipmaps.length>0?Ve(y.__webglFramebuffer[0],A,0):Ve(y.__webglFramebuffer,A,0);else if(B){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=s.createRenderbuffer(),Li(y.__webglDepthbuffer[Q],A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Li(y.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ei(A,y,B){let Q=i.get(A);y!==void 0&&me(Q.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&fi(A)}function wi(A){let y=A.texture,B=i.get(A),Q=i.get(y);A.addEventListener("dispose",F),C(A);let J=A.textures,rt=A.isWebGLCubeRenderTarget===!0,ct=J.length>1;if(ct||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=y.version,a.memory.textures++),rt){B.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){B.__webglFramebuffer[q]=[];for(let Y=0;Y<y.mipmaps.length;Y++)B.__webglFramebuffer[q][Y]=s.createFramebuffer()}else B.__webglFramebuffer[q]=s.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)B.__webglFramebuffer[q]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ct)for(let q=0,Y=J.length;q<Y;q++){let at=i.get(J[q]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];B.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[q]);let at=r.convert(Y.format,Y.colorSpace),St=r.convert(Y.type),I=b(Y.internalFormat,at,St,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),X=xe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,B.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Li(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),se(s.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)me(B.__webglFramebuffer[q][Y],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else me(B.__webglFramebuffer[q],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);T(y)?E(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let q=0,Y=J.length;q<Y;q++){let at=J[q],St=i.get(at),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,St.__webglTexture),se(I,at),me(B.__webglFramebuffer,A,at,s.COLOR_ATTACHMENT0+q,I,0),T(at)&&E(I)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,Q.__webglTexture),se(q,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)me(B.__webglFramebuffer[Y],A,y,s.COLOR_ATTACHMENT0,q,Y);else me(B.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,q,0);T(y)?E(q):y.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&fi(A)}function N(A){let y=A.textures;for(let B=0,Q=y.length;B<Q;B++){let J=y[B];if(T(J)&&J.mipmapsAutoUpdate===!0){let rt=w(A),ct=i.get(J).__webglTexture;e.bindTexture(rt,ct),E(rt),e.unbindTexture()}}}let Ti=[];function ge(A){if(A.samples>0){if(lt(A)===!1){let y=A.textures,B=A.width,Q=A.height,J=s.COLOR_BUFFER_BIT,rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=i.get(A),q=y.length>1;if(q)for(let at=0;at<y.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<y.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let St=i.get(y[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,B,Q,0,0,B,Q,J,s.NEAREST),l===!0&&(Ti.length=0,Ti.push(s.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ti.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ti))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let at=0;at<y.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let St=i.get(y[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function xe(A){return Math.min(n.maxSamples,A.samples)}function lt(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Lt(A,y){let B=A.colorSpace,Q=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==gr&&B!==gn&&(jt.getTransfer(B)===ne?(Q!==yi||J!==je)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",B)),y}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=j,this.getTextureUnits=yt,this.setTextureUnits=Mt,this.setTexture2D=xt,this.setTexture2DArray=bt,this.setTexture3D=It,this.setTextureCube=_t,this.rebindTextures=Ei,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=me,this.useMultisampledRTT=lt,this.dispose=V}function $x(s,t){function e(i,n=gn){let r,a=jt.getTransfer(n);if(i===je)return s.UNSIGNED_BYTE;if(i===Ro)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Co)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===kc)return s.BYTE;if(i===zc)return s.SHORT;if(i===Xs)return s.UNSIGNED_SHORT;if(i===Ao)return s.INT;if(i===zi)return s.UNSIGNED_INT;if(i===Ii)return s.FLOAT;if(i===vi)return s.HALF_FLOAT;if(i===Vc)return s.ALPHA;if(i===Wc)return s.RGB;if(i===yi)return s.RGBA;if(i===Zi)return s.DEPTH_COMPONENT;if(i===ji)return s.DEPTH_STENCIL;if(i===Vr)return s.RED;if(i===Io)return s.RED_INTEGER;if(i===Bn)return s.RG;if(i===Po)return s.RG_INTEGER;if(i===Lo)return s.RGBA_INTEGER;if(i===Wr||i===Xr||i===qr||i===Yr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Do||i===No||i===Fo||i===Uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===Bo||i===ko||i===zo||i===Ho||i===$r||i===Go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oo||i===Bo)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ko)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zo)return r.COMPRESSED_R11_EAC;if(i===Ho)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return r.COMPRESSED_RG11_EAC;if(i===Go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vo||i===Wo||i===Xo||i===qo||i===Yo||i===$o||i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===tl||i===el||i===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ko)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tl)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===el)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nl||i===sl||i===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nl)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===al||i===ol||i===Zr||i===ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===al)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xe({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends Ji{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new hh,m={},v=e.getContextAttributes(),T=null,E=null,w=[],b=[],x=new zt,S=null,C=null,R=new ii;R.viewport=new ee;let D=new ii;D.viewport=new ee;let F=[R,D],L=new wo,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=w[Z];return xt===void 0&&(xt=new Fs,w[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=w[Z];return xt===void 0&&(xt=new Fs,w[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=w[Z];return xt===void 0&&(xt=new Fs,w[Z]=xt),xt.getHandSpace()};function $(Z){let xt=b.indexOf(Z.inputSource);if(xt===-1)return;let bt=w[xt];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",K);for(let Z=0;Z<w.length;Z++){let xt=b[Z];xt!==null&&(b[Z]=null,w[Z].disconnect(xt))}O=null,V=null,p.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(T),f=null,u=null,d=null,n=null,E=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",H),n.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,It=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?ji:Zi,It=v.stencil?as:zi);let kt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(kt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new gi(u.textureWidth,u.textureHeight,{format:yi,type:je,depthTexture:new fn(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new gi(f.framebufferWidth,f.framebufferHeight,{format:yi,type:je,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),$t.setContext(n),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let xt=0;xt<Z.removed.length;xt++){let bt=Z.removed[xt],It=b.indexOf(bt);It>=0&&(b[It]=null,w[It].disconnect(bt))}for(let xt=0;xt<Z.added.length;xt++){let bt=Z.added[xt],It=b.indexOf(bt);if(It===-1){for(let kt=0;kt<w.length;kt++)if(kt>=b.length){b.push(bt),It=kt;break}else if(b[kt]===null){b[kt]=bt,It=kt;break}if(It===-1)break}let _t=w[It];_t&&_t.connect(bt)}}function W(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let xt=Z.near,bt=Z.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),L.near=D.near=R.near=xt,L.far=D.far=R.far=bt,(O!==L.near||V!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,V=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let It=Z.parent,_t=L.cameras;W(L,It);for(let kt=0;kt<_t.length;kt++)W(_t[kt],It);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,L,It)};function j(Z,xt,bt){bt===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=no*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let yt=null;function Mt(Z,xt){if(h=xt.getViewerPose(c||a),g=xt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let It=!1;bt.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let Pt=0;Pt<bt.length;Pt++){let se=bt[Pt],pe=null;if(f!==null)pe=f.getViewport(se);else{let Ge=d.getViewSubImage(u,se);pe=Ge.viewport,Pt===0&&(t.setRenderTargetTextures(E,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(E))}let Jt=F[Pt];Jt===void 0&&(Jt=new ii,Jt.layers.enable(Pt),Jt.viewport=new ee,F[Pt]=Jt),Jt.matrix.fromArray(se.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(se.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(pe.x,pe.y,pe.width,pe.height),Pt===0&&(L.matrix.copy(Jt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(Jt)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Pt=d.getDepthInformation(bt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,n.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<bt.length;Pt++){let se=bt[Pt].camera;if(se){let pe=m[se];pe||(pe=new Tr,m[se]=pe);let Jt=d.getCameraImage(se);pe.sourceTexture=Jt}}}}for(let bt=0;bt<w.length;bt++){let It=b[bt],_t=w[bt];It!==null&&_t!==void 0&&_t.update(It,xt,c||a)}yt&&yt(Z,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),g=null}let $t=new Ed;$t.setAnimationLoop(Mt),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}},Kx=new ue,Nd=new Ot;Nd.set(-1,0,0,0,1,0,0,0,1);function jx(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Kc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,v,T,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===He&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===He&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),T=v.envMap,E=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Nd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Qx(s,t,e,i){let n={},r={};function a(v,T){let E=T.program;i.uniformBlockBinding(v,E,n[v.id])}function o(v,T){let E=n[v.id];E===void 0&&(g(v),E=l(v),n[v.id]=E,v.addEventListener("dispose",p));let w=T.program;i.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let T=s.createBuffer(),E=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(v){let T=n[v.id],E=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let b=0,x=E.length;b<x;b++){let S=E[b];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],b,C,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,T,E,w){if(u(v,T,E,w)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let R=x[C],D=_(R,!0);d(R,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function d(v,T,E){typeof v=="number"||typeof v=="boolean"?T[E]=v:v.isMatrix3?(T[E]=v.elements[0],T[E+1]=v.elements[1],T[E+2]=v.elements[2],T[E+3]=0,T[E+4]=v.elements[3],T[E+5]=v.elements[4],T[E+6]=v.elements[5],T[E+7]=0,T[E+8]=v.elements[6],T[E+9]=v.elements[7],T[E+10]=v.elements[8],T[E+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-E),E):v.toArray(T,E)}function u(v,T,E,w){let b=v.value,x=T+"_"+E;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],C=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(C=!0);return C}return f(b,w,x)}function f(v,T,E){if(T[E]===void 0)return typeof v=="number"||typeof v=="boolean"?T[E]=v:ArrayBuffer.isView(v)?T[E]=v.slice():T[E]=v.clone(),!0;{let w=T[E];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function g(v){let T=v.uniforms,E=0,w=16;for(let x=0,S=T.length;x<S;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,D=C.length;R<D;R++){let F=C[R],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(T[x])||Array.isArray(F.value),V=E;for(let H=0,K=L.length;H<K;H++){let W=L[H],j=_(W,O),yt=E%w,Mt=yt%j.boundary,$t=yt+Mt;E+=Mt,$t!==0&&w-$t<j.storage&&(E+=w-$t),H===0&&(V=E),E+=j.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((E-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let b=E%w;return b>0&&(E+=w-b),v.__size=E,v.__cache={},this}function _(v,T){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(v){let T=v.target;T.removeEventListener("dispose",p),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function e_(){return Qi===null&&(Qi=new Bs(t_,16,16,Bn,vi),Qi.name="DFG_LUT",Qi.minFilter=Re,Qi.magFilter=Re,Qi.wrapS=Yi,Qi.wrapT=Yi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var ml=class{constructor(t={}){let{canvas:e=Zu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=je}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,p=new Set([Lo,Po,Io]),m=new Set([je,zi,Xs,as,Ro,Co]),v=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,L=null,O=null,V=null;this._outputColorSpace=De;let $=0,H=0,K=null,W=-1,j=null,yt=new ee,Mt=new ee,$t=null,Z=new Gt(0),xt=0,bt=e.width,It=e.height,_t=1,kt=null,we=null,Pt=new ee(0,0,bt,It),se=new ee(0,0,bt,It),pe=!1,Jt=new Ln,Ge=new lo,be=!1,bi=!1,me=new ue,Li=new U,Ve=new ee,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ei=!1;function wi(){return K===null?_t:1}let N=i;function Ti(M,P){return e.getContext(M,P)}let ge,xe,lt,Pe,Lt,Bt,A,y,B,Q,J,rt,ct,q,Y,at,St,I,X,tt,it,ft,pt;try{let M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",mt,!1),N===null){let P="webgl2";if(N=Ti(P,M),N===null)throw Ti(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(M){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Nt("WebGLRenderer: "+M.message),M}function Dt(){ge=new dg(N),ge.init(),it=new $x(N,ge),xe=new eg(N,ge,t,it),lt=new qx(N,ge),xe.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),L=N.createFramebuffer(),O=N.createFramebuffer(),V=N.createFramebuffer(),Pe=new mg(N),Lt=new Lx,Bt=new Yx(N,ge,lt,Lt,xe,it,Pe),A=new ug(R),y=new pp(N),ft=new Q0(N,y),B=new fg(N,y,Pe,ft),Q=new xg(N,B,y,ft,Pe),I=new gg(N,xe,Bt),Y=new ig(Lt),J=new Px(R,A,ge,xe,ft,Y),rt=new jx(R,Lt),ct=new Nx,q=new zx(ge),St=new j0(R,A,lt,Q,g,l),at=new Xx(R,Q,xe),pt=new Qx(N,Pe,xe,lt),X=new tg(N,ge,Pe),tt=new pg(N,ge,Pe),Pe.programs=J.programs,R.capabilities=xe,R.extensions=ge,R.properties=Lt,R.renderLists=ct,R.shadowMap=at,R.state=lt,R.info=Pe}_!==je&&(C=new vg(_,e.width,e.height,o,n,r));let et=new uh(R,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=ge.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ge.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(M){M===void 0||M===_t||(_t=M,this.setSize(bt,It,!1))},this.getSize=function(M){return M.set(bt,It)},this.setSize=function(M,P,G=!0){if(et.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=M,It=P,e.width=Math.floor(M*_t),e.height=Math.floor(P*_t),G===!0&&(e.style.width=M+"px",e.style.height=P+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(bt*_t,It*_t).floor()},this.setDrawingBufferSize=function(M,P,G){bt=M,It=P,_t=G,e.width=Math.floor(M*G),e.height=Math.floor(P*G),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(_===je){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(yt)},this.getViewport=function(M){return M.copy(Pt)},this.setViewport=function(M,P,G,k){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,P,G,k),lt.viewport(yt.copy(Pt).multiplyScalar(wi()).round())},this.getScissor=function(M){return M.copy(se)},this.setScissor=function(M,P,G,k){M.isVector4?se.set(M.x,M.y,M.z,M.w):se.set(M,P,G,k),lt.scissor(Mt.copy(se).multiplyScalar(wi()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(M){lt.setScissorTest(pe=M)},this.setOpaqueSort=function(M){kt=M},this.setTransparentSort=function(M){we=M},this.getClearColor=function(M){return M.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,G=!0){let k=0;if(M){let z=!1;if(K!==null){let ht=K.texture.format;z=p.has(ht)}if(z){let ht=K.texture.type,Et=m.has(ht),ut=St.getClearColor(),vt=St.getClearAlpha(),Rt=ut.r,Ut=ut.g,Kt=ut.b;Et?(v[0]=Rt,v[1]=Ut,v[2]=Kt,v[3]=vt,N.clearBufferuiv(N.COLOR,0,v)):(T[0]=Rt,T[1]=Ut,T[2]=Kt,T[3]=vt,N.clearBufferiv(N.COLOR,0,T))}else k|=N.COLOR_BUFFER_BIT}P&&(k|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),C!==null&&C.dispose(),St.dispose(),ct.dispose(),q.dispose(),Bt.dispose(),Lt.dispose(),A.dispose(),Q.dispose(),B.dispose(),ft.dispose(),pt.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",Fh),et.removeEventListener("sessionend",Uh),qn.stop()};function Vt(M){M.preventDefault(),Zc("WebGLRenderer: Context Lost."),D=!0}function At(){Zc("WebGLRenderer: Context Restored."),D=!1;let M=Pe.autoReset,P=at.enabled,G=at.autoUpdate,k=at.needsUpdate,z=at.type;Dt(),Pe.autoReset=M,at.enabled=P,at.autoUpdate=G,at.needsUpdate=k,at.type=z}function mt(M){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Wt(M){let P=M.target;P.removeEventListener("dispose",Wt),Te(P)}function Te(M){Di(M),Lt.remove(M)}function Di(M){let P=Lt.get(M).programs;P!==void 0&&(P.forEach(function(G){J.releaseProgram(G)}),(M.isShaderMaterial||M.isNodeMaterial)&&J.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,G,k,z,ht){P===null&&(P=fi);let Et=z.isMesh&&z.matrixWorld.determinantAffine()<0,ut=Sf(M,P,G,k,z);lt.setMaterial(k,Et);let vt=G.index,Rt=1;if(k.wireframe===!0){if(vt=B.getWireframeAttribute(G),vt===void 0)return;Rt=2}let Ut=G.drawRange,Kt=G.attributes.position,Tt=Ut.start*Rt,qt=(Ut.start+Ut.count)*Rt;ht!==null&&(Tt=Math.max(Tt,ht.start*Rt),qt=Math.min(qt,(ht.start+ht.count)*Rt)),vt!==null?(Tt=Math.max(Tt,0),qt=Math.min(qt,vt.count)):Kt!=null&&(Tt=Math.max(Tt,0),qt=Math.min(qt,Kt.count));let Ee=qt-Tt;if(Ee<0||Ee===1/0)return;ft.setup(z,k,ut,G,vt);let ce,ae=X;if(vt!==null&&(ce=y.get(vt),ae=tt,ae.setIndex(ce)),z.isMesh)k.wireframe===!0?(lt.setLineWidth(k.wireframeLinewidth*wi()),ae.setMode(N.LINES)):ae.setMode(N.TRIANGLES);else if(z.isLine){let Ye=k.linewidth;Ye===void 0&&(Ye=1),lt.setLineWidth(Ye*wi()),z.isLineSegments?ae.setMode(N.LINES):z.isLineLoop?ae.setMode(N.LINE_LOOP):ae.setMode(N.LINE_STRIP)}else z.isPoints?ae.setMode(N.POINTS):z.isSprite&&ae.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))ae.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ye=z._multiDrawStarts,wt=z._multiDrawCounts,ei=z._multiDrawCount,ie=vt?y.get(vt).bytesPerElement:1,Yn=Lt.get(k).currentProgram.getUniforms();for(let $e=0;$e<ei;$e++)Yn.setValue(N,"_gl_DrawID",$e),ae.render(Ye[$e]/ie,wt[$e])}else if(z.isInstancedMesh)ae.renderInstances(Tt,Ee,z.count);else if(G.isInstancedBufferGeometry){let Ye=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,wt=Math.min(G.instanceCount,Ye);ae.renderInstances(Tt,Ee,wt)}else ae.render(Tt,Ee)};function Nh(M,P,G,k){F!==null&&M.isNodeMaterial&&F.setObject(k,M),be===!0&&Y.setState(M,G,!1),M.transparent===!0&&M.side===Fe&&M.forceSinglePass===!1?(M.side=He,M.needsUpdate=!0,hr(M,P,k),M.side=Un,M.needsUpdate=!0,hr(M,P,k),M.side=Fe):hr(M,P,k)}this.compile=function(M,P,G=null){G===null&&(G=M),F!==null&&F.renderStart(M,P,G),b=q.get(G),b.init(P),S.push(b),G.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),M!==G&&M.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),bi=this.localClippingEnabled,be=Y.init(this.clippingPlanes,bi),be===!0&&Y.setGlobalState(this.clippingPlanes,P),F!==null&&at.render(b.state.shadowsArray,G,P);let k=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let Et=0;Et<ht.length;Et++){let ut=ht[Et];Nh(ut,G,P,z),k.add(ut)}else Nh(ht,G,P,z),k.add(ht)}),b=S.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(M,P,G=null){let k=this.compile(M,P,G);return new Promise(z=>{function ht(){if(k.forEach(function(Et){let vt=Lt.get(Et).currentProgram;(vt===void 0||vt.isReady())&&k.delete(Et)}),k.size===0){z(M);return}setTimeout(ht,10)}ge.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Yl=null;function yf(M){Yl&&Yl(M)}function Fh(){qn.stop()}function Uh(){qn.start()}let qn=new Ed;qn.setAnimationLoop(yf),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(M){Yl=M,et.setAnimationLoop(M),M===null?qn.stop():qn.start()},et.addEventListener("sessionstart",Fh),et.addEventListener("sessionend",Uh),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(M,P);let G=et.enabled===!0&&et.isPresenting===!0,k=C!==null&&(K===null||G)&&C.begin(R,K);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(P),P=et.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,P,K),b=q.get(M,S.length),b.init(P),b.state.textureUnits=Bt.getTextureUnits(),S.push(b),me.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ge.setFromArrayCamera(P):Jt.setFromProjectionMatrix(me,Ri,P.reversedDepth),bi=this.localClippingEnabled,be=Y.init(this.clippingPlanes,bi),w=ct.get(M,x.length),w.init(),x.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&$l(Et,P,-1/0,R.sortObjects)}$l(M,P,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(kt,we),Ei=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ei&&St.addToRenderList(w,M),this.info.autoReset===!0&&this.info.reset(),be===!0&&Y.beginShadows();let z=b.state.shadowsArray;if(at.render(z,M,P),be===!0&&Y.endShadows(),(k&&C.hasRenderPass())===!1){let Et=w.opaque,ut=w.transmissive;if(b.setupLights(),P.isArrayCamera){let vt=P.cameras;if(ut.length>0)for(let Rt=0,Ut=vt.length;Rt<Ut;Rt++){let Kt=vt[Rt];Bh(Et,ut,M,Kt)}Ei&&St.render(M);for(let Rt=0,Ut=vt.length;Rt<Ut;Rt++){let Kt=vt[Rt];Oh(w,M,Kt,Kt.viewport)}}else ut.length>0&&Bh(Et,ut,M,P),Ei&&St.render(M),Oh(w,M,P)}K!==null&&H===0&&(Bt.updateMultisampleRenderTarget(K),Bt.updateRenderTargetMipmap(K)),k&&C.end(R),M.isScene===!0&&M.onAfterRender(R,M,P),ft.resetDefaultState(),W=-1,j=null,S.pop(),S.length>0?(b=S[S.length-1],Bt.setTextureUnits(b.state.textureUnits),be===!0&&Y.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function $l(M,P,G,k){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Et=P.isArrayCamera?Ge:Jt;if(!M.frustumCulled||M.intersectsFrustum(Et)){k&&Ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(me);let ut=Q.update(M),vt=M.material;vt.visible&&w.push(M,ut,vt,G,Ve.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){let Et=P.isArrayCamera?Ge:Jt;if(!M.frustumCulled||M.intersectsFrustum(Et)){let ut=Q.update(M),vt=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ve.copy(M.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ve.copy(ut.boundingSphere.center)),Ve.applyMatrix4(M.matrixWorld).applyMatrix4(me)),Array.isArray(vt)){let Rt=ut.groups;for(let Ut=0,Kt=Rt.length;Ut<Kt;Ut++){let Tt=Rt[Ut],qt=vt[Tt.materialIndex];qt&&qt.visible&&w.push(M,ut,qt,G,Ve.z,Tt,P)}}else vt.visible&&w.push(M,ut,vt,G,Ve.z,null,P)}}}let ht=M.children;for(let Et=0,ut=ht.length;Et<ut;Et++)$l(ht[Et],P,G,k)}function Oh(M,P,G,k){let{opaque:z,transmissive:ht,transparent:Et}=M;b.setupLightsView(G),be===!0&&Y.setGlobalState(R.clippingPlanes,G),k&&lt.viewport(yt.copy(k)),z.length>0&&_a(z,P,G),ht.length>0&&_a(ht,P,G),Et.length>0&&_a(Et,P,G),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Bh(M,P,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let Tt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new gi(1,1,{generateMipmaps:!0,type:Tt?vi:je,minFilter:mn,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ht=b.state.transmissionRenderTarget[k.id],Et=k.viewport||yt;ht.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),vt=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor(Z),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),Ei&&St.render(G);let Ut=R.toneMapping;R.toneMapping=Ci;let Kt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),be===!0&&Y.setGlobalState(R.clippingPlanes,k),_a(M,G,k),Bt.updateMultisampleRenderTarget(ht),Bt.updateRenderTargetMipmap(ht),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let qt=0,Ee=P.length;qt<Ee;qt++){let ce=P[qt],{object:ae,geometry:Ye,material:wt,group:ei}=ce;if(wt.side===Fe&&ae.layers.test(k.layers)){let ie=wt.side;wt.side=He,wt.needsUpdate=!0,kh(ae,G,k,Ye,wt,ei),wt.side=ie,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Bt.updateMultisampleRenderTarget(ht),Bt.updateRenderTargetMipmap(ht))}R.setRenderTarget(ut,vt,Rt),R.setClearColor(Z,xt),Kt!==void 0&&(k.viewport=Kt),R.toneMapping=Ut}function _a(M,P,G){let k=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ht=M.length;z<ht;z++){let Et=M[z],{object:ut,geometry:vt,group:Rt}=Et,Ut=Et.material;Ut.allowOverride===!0&&k!==null&&(Ut=k),ut.layers.test(G.layers)&&kh(ut,P,G,vt,Ut,Rt)}}function kh(M,P,G,k,z,ht){F!==null&&z.isNodeMaterial&&F.setObject(M,z),M.onBeforeRender(R,P,G,k,z,ht),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(R,P,G,k,M,ht),z.transparent===!0&&z.side===Fe&&z.forceSinglePass===!1?(z.side=He,z.needsUpdate=!0,R.renderBufferDirect(G,P,k,z,M,ht),z.side=Un,z.needsUpdate=!0,R.renderBufferDirect(G,P,k,z,M,ht),z.side=Fe):R.renderBufferDirect(G,P,k,z,M,ht),M.onAfterRender(R,P,G,k,z,ht)}function zh(M){let P=0;for(let G of M)G.texture!==null&&P++;return P}function hr(M,P,G){P.isScene!==!0&&(P=fi);let k=Lt.get(M),z=b.state.lights,ht=b.state.shadowsArray,Et=z.state.version,ut=J.getParameters(M,z.state,ht,P,G,b.state.lightProbeGridArray),vt=J.getProgramCacheKey(ut),Rt=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;let Ut=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=A.get(M.envMap||k.environment,Ut),k.envMapRotation=k.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",Wt),Rt=new Map,k.programs=Rt,k.programVariants=new Map);let Kt=Rt.get(vt);if(Kt!==void 0){if(k.currentProgram===Kt&&k.lightsStateVersion===Et)return Gh(M,ut),Kt}else ut.uniforms=J.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,G,ut),M.onBeforeCompile(ut,R),Kt=J.acquireProgram(ut,vt),Rt.set(vt,Kt),k.uniforms=ut.uniforms;let Tt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Tt.clippingPlanes=Y.uniform),Gh(M,ut),k.needsLights=Ef(M),k.lightsStateVersion=Et,k.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.sunLights.value=z.state.sun,Tt.sunLightShadows.value=z.state.sunShadow,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.sunShadowMatrix.value=z.state.sunShadowMatrix,Tt.sunShadowCascade.value=z.state.sunShadowCascade,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=zh(b.state.lightProbeGridArray),k.currentProgram=Kt,k.uniformsList=null,Kt}function Mf(M,P,G,k,z){let ht=Lt.get(M),Et=ht.currentProgram.id+","+k+","+z,ut=ht.programVariants.get(Et);return ut===void 0?(ut=hr(M,P,G),ht.programVariants.set(Et,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=k,ht.toneMapping=z),ut}function Hh(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=Ys.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function Gh(M,P){let G=Lt.get(M);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function Sf(M,P,G,k,z){P.isScene!==!0&&(P=fi),Bt.resetTextureUnits();let ht=P.fog,Et=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,ut=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:jt.workingColorSpace,vt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Rt=A.get(k.envMap||Et,vt),Ut=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Kt=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Tt=!!G.morphAttributes.position,qt=!!G.morphAttributes.normal,Ee=!!G.morphAttributes.color,ce=Ci;k.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ce=R.toneMapping);let ae=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ye=ae!==void 0?ae.length:0,wt=Lt.get(k),ei=b.state.lights;if(be===!0&&(bi===!0||M!==j)){let de=M===j&&k.id===W;Y.setState(k,M,de)}let ie=!1,Yn=!1;k.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==ei.state.version||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==Rt||k.fog===!0&&wt.fog!==ht||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Y.numPlanes||wt.numIntersection!==Y.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Kt||wt.morphTargets!==Tt||wt.morphNormals!==qt||wt.morphColors!==Ee||wt.morphTargetsCount!==Ye||wt.numLightProbeGrids!==zh(b.state.lightProbeGridArray)?ie=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==ce)&&(Yn=!0):(ie=!0,wt.__version=k.version);let $e=wt.currentProgram;(ie===!0||Yn===!0)&&($e=Yn===!0?Mf(k,P,z,ut,ce):hr(k,P,z),F&&k.isNodeMaterial&&F.onUpdateProgram(k,$e,wt));let va=!1,bn=!1,$n=!1,te=$e.getUniforms(),ke=wt.uniforms;if(lt.useProgram($e.program)&&(va=!0,bn=!0,$n=!0),k.id!==W&&(W=k.id,bn=!0),va||j!==M){lt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),te.setValue(N,"projectionMatrix",M.projectionMatrix),te.setValue(N,"viewMatrix",M.matrixWorldInverse);let Le=te.map.cameraPosition;Le!==void 0&&Le.setValue(N,Li.setFromMatrixPosition(M.matrixWorld)),xe.logarithmicDepthBuffer&&te.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&te.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,bn=!0,$n=!0)}if(wt.needsLights&&(ei.state.sunShadowMap.length>0&&te.setValue(N,"sunShadowMap",ei.state.sunShadowMap,Bt),ei.state.directionalShadowMap.length>0&&te.setValue(N,"directionalShadowMap",ei.state.directionalShadowMap,Bt),ei.state.spotShadowMap.length>0&&te.setValue(N,"spotShadowMap",ei.state.spotShadowMap,Bt),ei.state.pointShadowMap.length>0&&te.setValue(N,"pointShadowMap",ei.state.pointShadowMap,Bt)),z.isSkinnedMesh){te.setOptional(N,z,"bindMatrix"),te.setOptional(N,z,"bindMatrixInverse");let de=z.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),te.setValue(N,"boneTexture",de.boneTexture,Bt))}z.isBatchedMesh&&(te.setOptional(N,z,"batchingTexture"),te.setValue(N,"batchingTexture",z._matricesTexture,Bt),te.setOptional(N,z,"batchingIdTexture"),te.setValue(N,"batchingIdTexture",z._indirectTexture,Bt),te.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&te.setValue(N,"batchingColorTexture",z._colorsTexture,Bt));let Ni=G.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&I.update(z,G,$e),(bn||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,te.setValue(N,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null&&(ke.envMapIntensity.value=P.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=e_()),bn){if(te.setValue(N,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&bf(ke,$n),ht&&k.fog===!0&&rt.refreshFogUniforms(ke,ht),rt.refreshMaterialUniforms(ke,k,_t,It,b.state.transmissionRenderTarget[M.id]),wt.needsLights&&wt.numLightProbeGrids>0){let de=E,Le=0;for(let Wi of b.state.lightProbeGridArray)Wi.texture!==null&&(de.textures[Le]=Wi.texture,de.min[Le]=Wi.boundingBox.min,de.max[Le]=Wi.boundingBox.max,de.resolution[Le]=Wi.resolution,de.intensity[Le]=Wi.intensity,Le++);for(let Wi in de)de[Wi].length=Le;ke.probesSH.value=de.textures,ke.probesMin.value=de.min,ke.probesMax.value=de.max,ke.probesResolution.value=de.resolution,ke.probesIntensity.value=de.intensity}Ys.upload(N,Hh(wt),ke,Bt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ys.upload(N,Hh(wt),ke,Bt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&te.setValue(N,"center",z.center),te.setValue(N,"modelViewMatrix",z.modelViewMatrix),te.setValue(N,"normalMatrix",z.normalMatrix),te.setValue(N,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let de=k.uniformsGroups;for(let Le=0,Wi=de.length;Le<Wi;Le++){let Wh=de[Le];pt.update(Wh,$e),pt.bind(Wh,$e)}}return $e}function bf(M,P){M.ambientLightColor.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Ef(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(M,P,G){let k=Lt.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Lt.get(M.texture).__webglTexture=P,Lt.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:G,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let G=Lt.get(M);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,G=0){K=M,$=P,H=G;let k=null,z=!1,ht=!1;if(M){let ut=Lt.get(M);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(N.FRAMEBUFFER,ut.__webglFramebuffer),yt.copy(M.viewport),Mt.copy(M.scissor),$t=M.scissorTest,lt.viewport(yt),lt.scissor(Mt),lt.setScissorTest($t),W=-1;return}else if(ut.__webglFramebuffer===void 0)Bt.setupRenderTarget(M);else if(ut.__hasExternalTextures)Bt.rebindTextures(M,Lt.get(M.texture).__webglTexture,Lt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ut=M.depthTexture;if(ut.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(M.width!==Ut.image.width||M.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(M)}}let vt=M.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ht=!0);let Rt=Lt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[P])?k=Rt[P][G]:k=Rt[P],z=!0):M.samples>0&&Bt.useMultisampledRTT(M)===!1?k=Lt.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?k=Rt[G]:k=Rt,yt.copy(M.viewport),Mt.copy(M.scissor),$t=M.scissorTest}else yt.copy(Pt).multiplyScalar(_t).round(),Mt.copy(se).multiplyScalar(_t).round(),$t=pe;if(G!==0&&(k=L),lt.bindFramebuffer(N.FRAMEBUFFER,k)&&lt.drawBuffers(M,k),lt.viewport(yt),lt.scissor(Mt),lt.setScissorTest($t),z){let ut=Lt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,ut.__webglTexture,G)}else if(ht){let ut=P;for(let vt=0;vt<M.textures.length;vt++){let Rt=Lt.get(M.textures[vt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+vt,Rt.__webglTexture,G,ut)}}else if(M!==null&&G!==0){let ut=Lt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,G)}W=-1};function Vh(M){let P=Lt.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=xe.textureFormatReadable(M.format),P.__typeReadable=xe.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,G,k,z,ht,Et,ut=0){if(!(M&&M.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt){let Rt=lt.getBoundFramebuffer(N.READ_FRAMEBUFFER);lt.bindFramebuffer(N.READ_FRAMEBUFFER,vt);try{let Ut=M.textures[ut],Kt=Ut.format,Tt=Ut.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ut);let qt=Vh(Ut);if(qt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-k&&G>=0&&G<=M.height-z&&N.readPixels(P,G,k,z,it.convert(Kt),it.convert(Tt),ht)}finally{lt.bindFramebuffer(N.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,P,G,k,z,ht,Et,ut=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt)if(P>=0&&P<=M.width-k&&G>=0&&G<=M.height-z){let Rt=lt.getBoundFramebuffer(N.READ_FRAMEBUFFER);lt.bindFramebuffer(N.READ_FRAMEBUFFER,vt);let Ut=M.textures[ut],Kt=Ut.format,Tt=Ut.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ut);let qt=Vh(Ut);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ee),N.bufferData(N.PIXEL_PACK_BUFFER,ht.byteLength,N.STREAM_READ),N.readPixels(P,G,k,z,it.convert(Kt),it.convert(Tt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);let ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ku(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ee),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ht),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ee),N.deleteSync(ce),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,G=0){let k=Math.pow(2,-G),z=Math.floor(M.image.width*k),ht=Math.floor(M.image.height*k),Et=P!==null?P.x:0,ut=P!==null?P.y:0;Bt.setTexture2D(M,0),lt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,Et,ut,z,ht),lt.unbindTexture()},this.copyTextureToTexture=function(M,P,G=null,k=null,z=0,ht=0){let Et,ut,vt,Rt,Ut,Kt,Tt,qt,Ee,ce=M.isCompressedTexture?M.mipmaps[ht]:M.image;if(G!==null)Et=G.max.x-G.min.x,ut=G.max.y-G.min.y,vt=G.isBox3?G.max.z-G.min.z:1,Rt=G.min.x,Ut=G.min.y,Kt=G.isBox3?G.min.z:0;else{let te=Math.pow(2,-z);Et=Math.floor(M.width*te),ut=Math.floor(M.height*te),M.isDataArrayTexture?vt=ce.depth:M.isData3DTexture?vt=Math.floor(ce.depth*te):vt=1,Rt=0,Ut=0,Kt=0}k!==null?(Tt=k.x,qt=k.y,Ee=k.z):(Tt=0,qt=0,Ee=0);let ae=it.convert(P.format),Ye=it.convert(P.type),wt;P.isData3DTexture?(Bt.setTexture3D(P,0),wt=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Bt.setTexture2DArray(P,0),wt=N.TEXTURE_2D_ARRAY):(Bt.setTexture2D(P,0),wt=N.TEXTURE_2D),lt.activeTexture(N.TEXTURE0),lt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),lt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),lt.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let ei=lt.getParameter(N.UNPACK_ROW_LENGTH),ie=lt.getParameter(N.UNPACK_IMAGE_HEIGHT),Yn=lt.getParameter(N.UNPACK_SKIP_PIXELS),$e=lt.getParameter(N.UNPACK_SKIP_ROWS),va=lt.getParameter(N.UNPACK_SKIP_IMAGES);lt.pixelStorei(N.UNPACK_ROW_LENGTH,ce.width),lt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ce.height),lt.pixelStorei(N.UNPACK_SKIP_PIXELS,Rt),lt.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),lt.pixelStorei(N.UNPACK_SKIP_IMAGES,Kt);let bn=M.isDataArrayTexture||M.isData3DTexture,$n=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let te=Lt.get(M),ke=Lt.get(P),Ni=Lt.get(te.__renderTarget),de=Lt.get(ke.__renderTarget);lt.bindFramebuffer(N.READ_FRAMEBUFFER,Ni.__webglFramebuffer),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Le=0;Le<vt;Le++)bn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(M).__webglTexture,z,Kt+Le),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,ht,Ee+Le)),N.blitFramebuffer(Rt,Ut,Rt+Et,Ut+ut,Tt,qt,Tt+Et,qt+ut,N.DEPTH_BUFFER_BIT,N.NEAREST);lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Lt.has(M)){let te=Lt.get(M),ke=Lt.get(P);lt.bindFramebuffer(N.READ_FRAMEBUFFER,O),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Ni=0;Ni<vt;Ni++)bn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,te.__webglTexture,z,Kt+Ni):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,te.__webglTexture,z),$n?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.__webglTexture,ht,Ee+Ni):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,ht),z!==0?N.blitFramebuffer(Rt,Ut,Rt+Et,Ut+ut,Tt,qt,Tt+Et,qt+ut,N.COLOR_BUFFER_BIT,N.NEAREST):$n?N.copyTexSubImage3D(wt,ht,Tt,qt,Ee+Ni,Rt,Ut,Et,ut):N.copyTexSubImage2D(wt,ht,Tt,qt,Rt,Ut,Et,ut);lt.bindFramebuffer(N.READ_FRAMEBUFFER,null),lt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else $n?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(wt,ht,Tt,qt,Ee,Et,ut,vt,ae,Ye,ce.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,ht,Tt,qt,Ee,ce.width,ce.height,vt,ae,ce.data):N.texSubImage3D(wt,ht,Tt,qt,Ee,Et,ut,vt,ae,Ye,ce):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ht,Tt,qt,Et,ut,ae,Ye,ce.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ht,Tt,qt,ce.width,ce.height,ae,ce.data):N.texSubImage2D(N.TEXTURE_2D,ht,Tt,qt,Et,ut,ae,Ye,ce);lt.pixelStorei(N.UNPACK_ROW_LENGTH,ei),lt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ie),lt.pixelStorei(N.UNPACK_SKIP_PIXELS,Yn),lt.pixelStorei(N.UNPACK_SKIP_ROWS,$e),lt.pixelStorei(N.UNPACK_SKIP_IMAGES,va),ht===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(wt),lt.unbindTexture()},this.initRenderTarget=function(M){Lt.get(M).__webglFramebuffer===void 0&&Bt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Bt.setTextureCube(M,0):M.isData3DTexture?Bt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Bt.setTexture2DArray(M,0):Bt.setTexture2D(M,0),lt.unbindTexture()},this.resetState=function(){$=0,H=0,K=null,lt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var dh=new URL("assets/",document.baseURI).href,Fd="?v=6",_e=null,i_=new Ir,ni=new Map;async function Ud(){return _e=await(await Od("index.json")).json(),_e}async function Od(s){for(let t=0;;t++)try{let e=await fetch(dh+s+Fd);if(e.ok)return e;throw new Error(s+" "+e.status)}catch(e){if(t>=2)throw e;await new Promise(i=>setTimeout(i,600*(t+1)))}}async function Ks(s){let t=await Od(s);return new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function ls(s,t=!0){let e=s+t;return ni.has(e)||ni.set(e,i_.loadAsync(dh+"tex/"+s+Fd).then(i=>(i.flipY=!1,i.wrapS=i.wrapT=Rn,i.anisotropy=4,t&&(i.colorSpace=De),i))),ni.get(e)}function ta(s,t){let e=new ze,i=t.nv,n=new Uint16Array(s,t.at.p,i*3),r=new Float32Array(i*3);for(let o=0;o<3;o++)for(let l=0;l<i;l++)r[l*3+o]=n[o*i+l]/65535*t.sc[o]+t.lo[o];let a=(o,l,c)=>{let h=new o(s,l,i*c),d=new o(i*c);for(let u=0;u<c;u++)for(let f=0;f<i;f++)d[f*c+u]=h[u*i+f];return d};if(e.setAttribute("position",new We(r,3)),e.setAttribute("normal",new We(a(Int8Array,t.at.n,3),3,!0)),"u"in t.at&&e.setAttribute("uv",new We(a(Float32Array,t.at.u,2),2)),"c"in t.at){let o=a(Uint8Array,t.at.c,3),l=new Float32Array(o.length);for(let c=0;c<o.length;c++){let h=o[c]/255;l[c]=h<=.04045?h/12.92:((h+.055)/1.055)**2.4}e.setAttribute("color",new We(l,3))}return e.setIndex(new We(i>65535?new Uint32Array(s,t.at.i,t.ni):new Uint16Array(s,t.at.i,t.ni),1)),e}var n_={F22:[.35,.5,.75],F18:[.1,.55,1],B52:[0,.62,.9],B1:[0,.58,.8],B2:[0,.5,.55],CARRIER:[0,.85,.95]};async function js(s){return ni.has("m"+s)||ni.set("m"+s,(async()=>{let t=await Ks(s+".bin"),e=[];for(let i of _e.models[s].parts){let n=n_[s]||[1,1,1],r=new Ne({metalness:n[0],roughness:n[1],vertexColors:"c"in i.at}),a=n[2];r.color.setRGB(a,a,a),i.t0>=0&&(r.map=await ls(`${s}_${i.t0}.jpg`)),i.t1>=0&&(r.normalMap=await ls(`${s}_${i.t1}.jpg`,!1)),i.t2>=0&&(r.roughnessMap=r.metalnessMap=await ls(`${s}_${i.t2}.jpg`,!1),r.metalness=r.roughness=1),i.kind===2&&Object.assign(r,{transparent:!0,opacity:.42,roughness:.06,metalness:.55,depthWrite:!1,vertexColors:!1,map:null,normalMap:null,roughnessMap:null,metalnessMap:null,color:new Gt(.1,.1,.09)}),e.push({kind:i.kind,leg:i.leg,geo:ta(t,i),mat:r})}return e})()),ni.get("m"+s)}var s_=new Ne({vertexColors:!0,roughness:.62,metalness:.05,side:Fe}),Bd={};async function _l(){return ni.has("kit")||ni.set("kit",Ks("kit.bin").then(s=>{for(let t of _e.kit)(Bd[t.name]??=[]).push(ta(s,t))})),ni.get("kit")}function zn(s){let t=new Qt(Bd[s][0],s_);return t.castShadow=!0,t}async function vl(s){return ni.has("p"+s)||ni.set("p"+s,Promise.all([Ks("pit_"+s+".bin"),ls("panel.jpg")]).then(([t,e])=>({print:e,parts:_e.pit[s].map(i=>({part:i.part,geo:ta(t,i)}))}))),ni.get("p"+s)}var r_=new Ne({vertexColors:!0,roughness:.55,metalness:.05});async function yl(s){return ni.has("f"+s)||ni.set("f"+s,Ks(s+"_far.bin").then(t=>({geo:ta(t,_e.models[s].far[0]),mat:r_}))),ni.get("f"+s)}async function fh(s){let t=await Ks(s+".bin"),e=new he;for(let i of _e.batches[s]){let n=i.name==="ground",r=new Qt(ta(t,i),new Ne({vertexColors:!0,roughness:n?.95:.8,polygonOffset:n,polygonOffsetFactor:-3,polygonOffsetUnits:-30}));r.receiveShadow=!0,e.add(r)}return e}async function kd(){let s=_e.terrain,t=s.n,e=new Uint8Array(await Ks("terrain.bin")),i=new Float32Array(t*t),n=t*t,r=new Int32Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a*t+o,c=e[l]|e[n+l]<<8,h=c&1?-(c+1>>1):c>>1;r[l]=h+(o?r[l-1]:a?r[l-t]:0),i[l]=s.lo+r[l]*s.scale}return{n:t,step:s.step,H:i}}var zd=s=>dh+"snd/"+s+".mp3";var xn=Math.PI/180,ea=(s,t,e)=>{if(s<=t[0])return e[0];for(let i=1;i<t.length;i++)if(s<=t[i])return e[i-1]+(e[i]-e[i-1])*(s-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},tr=(s,t,e)=>s<t?t:s>e?e:s;function Vd(s){s=Math.max(0,s);let t,e;return s<11e3?(t=288.15-.0065*s,e=101325*(t/288.15)**5.2559):(t=216.65,e=22632*Math.exp(-(s-11e3)/6341.6)),{rho:e/(287.05*t),a:Math.sqrt(1.4*287.05*t)}}var a_=[-.0982,-.0784,-.0489,-.0066,.049,.1072,.1283,.13,.1536,.1605,.1552,.1382],o_=[.692,.287,-.025,-.367,-.75,-1.112,-1.418,-1.658,-2.008,-2.2,-2.328,-2.311],l_=[-.0224,-.0196,-.0202,-.0033,.0099,.0224,.0221,.0278,.0301,.0305,.0328,.0309],c_=[.725,.248,-.1,-.428,-.774,-1.139,-1.355,-1.65,-1.883,-2.077,-2.204,-2.208];function Hd(s,t,e){let i=tr(s,-10,45),n=tr((1.38*i+1.45-6.335*t*t)/25,0,1),r=Math.min(10,(i+10)/5|0),a=(i+10)/5-r,o=u=>u[r]+(u[r+1]-u[r])*a,l=o(l_),c=o(c_);l+=(o(a_)-l)*n,c+=(o(o_)-c)*n;let h=Math.sin(i*xn),d=Math.cos(i*xn);return e.cl=l*h-c*d,e.cd=-l*d-c*h,e}var h_={},u_={};function ia(s,t,e,i={}){let n=s.crit,r=tr(t,-15,n),{cl:a,cd:o}=Hd(r,e,h_);if(r<-10&&(a+=(r+10)*.045,o+=(-10-r)*.012),t>n||t<-15){let h=Math.abs(t),d=h-(t>=0?n:15);a*=(1-.4*Math.min(1,d/6))*Math.max(0,Math.sin(2*tr(h,45,90)*xn)),o=Math.max(o*(1+.03*d),2.05*Math.sin(Math.min(90,h)*xn)**2)}let l=ea(e,[.92,1.1,1.4,2,2.5],[1,.92,.76,.52,.42]),c=ea(e,[.88,.96,1.08,1.4,2,2.5],[0,.25,1,.92,.68,.56]);return i.cl=a*l*s.lift,i.cd=s.cd0+.022*s.wave*c+Math.max(0,o-Hd(0,e,u_).cd)*s.ind*l,i}var Gd=[0,3048,6096,9144,12192,15240],d_=[[2824,1890,3069,4492,5916,7562],[267,111,1535,3358,5026,6783],[-4537,-3158,-1334,1557,4048,6049],[-12010,-8451,-5782,-1099,2669,4893],[-16013,-6227,-2647,-1521,-890,3114]],f_=[[56401,40699,28080,17970,10987,6227],[56089,41420,29401,19082,11565,6939],[56223,43764,31536,20728,12632,7384],[55111,45263,34472,23663,14456,8585],[51953,43804,35806,27133,16902,10275]],p_=[[95276,69834,49929,32573,19727,11565],[100970,74993,54488,36269,22240,12610],[107820,84112,61204,41300,25354,14300],[115959,93742,71057,49440,30513,17570],[128485,103723,81398,59977,38440,22494]];function ph(s,t,e){let i=tr(t,.2,1),n=Math.min(3,(i-.2)/.2+1e-9|0),r=(i-.2)/.2-n,a=ea(e,Gd,s[n]),o=ea(e,Gd,s[n+1]),l=a+(o-a)*r;return t>1&&(l*=1+(ea(t,[1,1.4,1.8,2.1,2.5],[1,1.22,1.38,1.42,1.3])-1)*Math.min(1,e/1e4)),l}function na(s,t,e,i,n){if(e)return s.wet*ph(p_,i,n)/106e3;let r=ph(d_,i,n),a=ph(f_,i,n);return s.dry/65256*(r+(a-r)*tr(t,0,1))}var st=(s=0,t=0,e=0)=>new U(s,t,e),dt=(s,t,e)=>s<t?t:s>e?e:s,Ct=(s,t)=>s+Math.random()*(t-s),Hi=s=>s[Math.random()*s.length|0],ra=st(0,1,0),Ce=st(),Ml=st(),Wd=st(),sa=new Me,Xd=new ue,g_=st(),x_=st(),__=st(),en={},cs={F22:{name:"F-22 \u731B\u79BD",role:"\u533F\u8E64\u7A7A\u512A",radar:6e4,sig:.62,srm:2,lrm:6,asm:0,man:1,pitch:1,roll:1,yaw:1,g:9,mass:29410,wing:78.04,dry:232e3,wet:312e3,lift:1,cd0:.019,wave:.45,ind:1.2,lim:30,crit:34,mach:2.25,vmax:1,ab:14,abr:12,tvc:1,vref:150,vrot:160},F16:{name:"F-16 \u6230\u96BC",role:"\u8F15\u578B\u591A\u7528\u9014",radar:5e4,sig:1,srm:2,lrm:4,asm:0,man:.94,pitch:.95,roll:1.02,yaw:.91,g:9,mass:12020,wing:27.87,dry:76300,wet:131200,lift:1,cd0:.0195,wave:1,ind:1,lim:25,crit:29,mach:2.05,vmax:1,ab:12,abr:11,vref:146,vrot:156},F15:{name:"F-15E \u6253\u64CA\u9DF9",role:"\u91CD\u578B\u7A7A\u512A",radar:5e4,sig:1.12,srm:4,lrm:8,asm:0,man:.88,pitch:.9,roll:.9,yaw:.88,g:9,mass:20185,wing:56.5,dry:129800,wet:211400,lift:.95,cd0:.02,wave:.65,ind:1.05,lim:26,crit:30,mach:2.5,vmax:1,ab:13,abr:12,vref:148,vrot:162},F35:{name:"F-35C \u9583\u96FB II",role:"\u533F\u8E64\u8266\u8F09\u6A5F",radar:7e4,sig:.48,srm:2,lrm:4,asm:0,man:.92,pitch:.94,roll:.93,yaw:.93,g:7.5,mass:21200,wing:62.1,dry:125e3,wet:191e3,lift:1.05,cd0:.02,wave:1.25,ind:1.35,lim:28,crit:32,mach:1.6,vmax:.9,ab:12,abr:12,vref:142,vrot:150},F18:{name:"F/A-18E \u8D85\u7D1A\u5927\u9EC3\u8702",role:"\u8266\u8F09\u591A\u7528\u9014",radar:56e3,sig:.92,srm:2,lrm:6,asm:0,man:.98,pitch:1.02,roll:.98,yaw:.98,g:7.5,mass:21320,wing:46.5,dry:115600,wet:195800,lift:1.12,cd0:.021,wave:1.25,ind:1,lim:30,crit:34,mach:1.6,vmax:.9,ab:13,abr:11,vref:138,vrot:145}},v_={B52:{name:"B-52",speed:310,hp:220,range:5200,bombs:4,sig:1.35,alt:[4200,6100],dmg:32,cm:8},B1:{name:"B-1B",speed:455,hp:165,range:4700,bombs:3,sig:1.05,alt:[2700,4700],dmg:38,cm:6},B2:{name:"B-2",speed:350,hp:185,range:4300,bombs:2,sig:.48,alt:[3900,6100],dmg:48,cm:4}},er=class{constructor(t){this.key=t,this.pos=st(),this.q=new Me,this.f=st(0,0,-1),this.u=st(0,1,0),this.r=st(1,0,0),this.vd=st(0,0,-1),this.speed=300,this.hp=100,this.maxHp=100,this.sig=1,this.scale=1}axes(){this.f.set(0,0,-1).applyQuaternion(this.q),this.u.set(0,1,0).applyQuaternion(this.q),this.r.set(1,0,0).applyQuaternion(this.q)}face(t,e=ra){return Ce.copy(t).normalize(),Xd.lookAt(Ml.set(0,0,0),Ce,e),this.q.setFromRotationMatrix(Xd),this.axes(),this.vd.copy(this.f),this}vel(t=st()){return t.copy(this.vd).multiplyScalar(this.speed*this.scale)}},ir=class extends er{constructor(t){super(t);let e=this.c=cs[t];this.sig=e.sig,this.thr=.75,this.ab=!1,this.fuel=e.ab,this.lock=0,this.pr=this.rr=this.yr=0,this.gf=1,this.aoa=0,this.black=0,this.stam=1,this.engine=1,this.max={srm:e.srm,lrm:e.lrm,asm:e.asm,gun:500,flare:20,chaff:16},this.n={...this.max},this.cd={},this.gear=0,this.burn=0,this.tv=this.tr=0,this.path=this.slip=this.brake=this.mach=this.ps=0,this.trim=.5,this.auth=1,this.lim="",this.stalled=!1}cooldown(t){for(let e in this.cd)this.cd[e]=Math.max(0,this.cd[e]-t)}ready(t){return!(this.cd[t]>0)}air(){let t=Vd(this.pos.y),e=Math.max(0,this.speed)*.514444;this.rho=t.rho,this.mach=e/t.a,this.qd=.5*t.rho*e*e}flow(){this.aoa=Math.atan2(-this.vd.dot(this.u),this.vd.dot(this.f))/xn,this.slip=Math.asin(dt(this.vd.dot(this.r),-1,1)),this.stalled=this.aoa>this.c.crit}limits(){let t=this.u.y-this.vd.y*this.u.dot(this.vd),e=Math.sqrt(Math.max(1e-9,1-this.u.dot(this.vd)**2));return[t/e,1+(this.c.g-1.8+.8*this.stam)*(.45+.55*this.auth),-3]}load(t){return ia(this.c,t,this.mach,en),this.qd*this.c.wing*(en.cl*Math.cos(t*xn)+en.cd*Math.sin(t*xn))/(this.c.mass*9.80665)}alphaFor(t){let e=-12,i=this.c.lim,n=this.load(e)-t,r=this.load(i)-t;if(this.short=r<=0||n>=0,r<=0)return i;if(n>=0)return e;let a=e;for(let o=0;o<7;o++){a=e-n*(i-e)/(r-n);let l=this.load(a)-t;if(Math.abs(l)<.004)break;l<0?(e=a,n=l,r*=.6):(i=a,r=l,n*=.6)}return a}stickFor(t){let[e,i,n]=this.limits(),r=t-e;return dt(r>=0?r/Math.max(.5,i-e):r/Math.max(.5,e-n),-1,1)}margin(){return this.air(),ia(this.c,this.c.lim,this.mach,en),Math.sqrt(this.qd*this.c.wing*en.cl/(this.c.mass*9.80665))}best(){this.air();let t=Math.max(1.02,Math.min(this.limits()[1],this.load(this.c.lim)));return this.nmax=t,9.80665*Math.sqrt(t*t-1)/Math.max(30,this.speed*.514444)}control(t,e,i,n){this.stick=[t,e,i];let r=this.c;this.auth=Math.max(.18,(.38+.62*this.stam)*(1-.78*this.black)),this.air();let a=this.auth*r.man,o=dt(this.qd/9300,.06,1),l=!!(r.tvc&&this.post),c=dt((26e3-this.qd)/2e4,0,1),h=0;if(r.tvc){h=c*Math.min(1.3,.25+.75*this.thr+(this.ab?.32:0))*(l?1:.35);let b=Math.min(1,(l?18:6.5)*n),x=.35*Math.min(1,h);this.tv+=(dt(t,-1,1)*x-this.tv)*b,this.tr+=(dt(e,-1,1)*x*.35-this.tr)*b}let[d,u,f]=this.limits(),g=this.alphaFor(d+t*(t>=0?u-d:d-f)),_=this.short;l&&t>.35&&_&&(g=r.lim+((this.ab?64:56)-r.lim)*(t-.35)/.65*c),this.lim=this.stalled?"STALL":t>.3&&_?"AOA":t>.9?"G":"";let p=this.stalled&&!l,m=.95*r.pitch*a*Math.max(o,.85*Math.min(1,h))*(p?.55:1),v=dt(this.path+(3+1.2*Math.min(1,h))*(g-this.aoa)*xn,-(p?Math.max(m,.45):m),m),T=e*2.05*r.roll*a*Math.max(.3,o)*dt(1-(Math.abs(this.aoa)-12)/34,.3,1);p&&(this.rock=(this.rock||0)+n,T+=.45*Math.sin(this.rock*3.1));let E=i*.32*r.yaw*a*o+2.4*this.slip*Math.max(.15,o);this.pr+=(v-this.pr)*Math.min(1,(8.5+3*Math.min(1,h))*n),this.rr+=(T-this.rr)*Math.min(1,6*(.4+.6*o)*n),this.yr+=(E-this.yr)*Math.min(1,4*(.4+.6*o)*n),sa.copy(this.q).invert(),Ce.copy(this.aoa<60?this.vd:this.f).applyQuaternion(sa).multiplyScalar(this.rr*n),Ce.x+=this.pr*n,Ce.y-=this.yr*n;let w=Ce.length();w>1e-7&&(sa.setFromAxisAngle(Ce.divideScalar(w),w),this.q.multiply(sa).normalize(),this.axes())}pullTo(t,e,i){let n=t.multiplyScalar(this.speed*.514444/9.80665);n.y+=1,n.addScaledVector(this.vd,-n.dot(this.vd));let r=Math.atan2(n.dot(this.r),n.dot(this.u)),a=Math.max(0,Math.cos(r));this.bank=r,this.control(dt(this.stickFor(Math.min(n.length(),i)*a*a),-.35,1),dt(r*1.6,-1,1),0,e)}turn(t,e,i){let n=Ml.crossVectors(this.vd,ra);n.lengthSq()<.01&&n.copy(this.r),n.normalize(),Wd.crossVectors(n,this.vd),this.pullTo(Ce.set(0,0,0).addScaledVector(n,t).addScaledVector(Wd,e),i,20)}steer(t,e,i,n=1){let r=this.margin();r<1.9&&t.y>.45*(r-1.2)&&(t.y=.45*(r-1.2),t.normalize()),r<1.9&&(this.abCmd=!0,this.thr=1);let a=dt(t.dot(this.f),-1,1),o=Ce.copy(t).addScaledVector(this.f,-a),l=o.length();l<1e-4?o.copy(this.r):o.divideScalar(l),this.pullTo(o.multiplyScalar(Math.min(e*.75*Math.acos(a),.62)),i,1+(this.c.g-1)*n)}physics(t){let e=this.c;this.abCmd&&this.fuel>0&&!(this.lock>0)?(this.ab=!0,this.fuel-=t,this.fuel<=0&&(this.abCmd=!1,this.lock=5)):(this.ab=!1,this.lock=Math.max(0,this.lock-t),this.fuel=Math.min(e.ab,this.fuel+t*e.ab/e.abr)),this.burn+=((this.ab?1:0)-this.burn)*Math.min(1,5*t),this.air(),this.flow();let i=this.pos.y,n=this.qd*e.wing,r=g_.copy(this.vd).multiplyScalar(this.speed*.514444);ia(e,this.aoa,this.mach,en),this.brake+=((this.thr<.04&&!this.ab?1:0)-this.brake)*Math.min(1,2.5*t);let a=n*(en.cd+.055*this.brake),o=n*en.cl,l=na(e,this.thr,this.ab,this.mach,i)*this.engine;l>0&&(l*=dt(1-Math.max((this.speed*Math.sqrt(this.rho/1.225)-790*e.vmax)/20,(this.mach-e.mach+.03)/.06),0,1));let c=x_.copy(this.u).addScaledVector(this.vd,-this.u.dot(this.vd)).normalize(),h=__.set(0,0,0).addScaledVector(this.f,l).addScaledVector(this.vd,-a).addScaledVector(c,o).addScaledVector(this.r,-n*1.1*Math.sin(this.slip)).divideScalar(e.mass),d=h.dot(this.u)/9.80665;this.gf+=(d-this.gf)*Math.min(1,12*t),h.y-=9.80665,r.addScaledVector(h,t);let u=Math.max(1,r.length());this.path=h.dot(c)/u,u>10&&this.vd.copy(r).divideScalar(u),this.speed=Math.max(20,u/.514444),this.flow();let f=na(e,0,!1,this.mach,i),g=na(e,1,!1,this.mach,i);this.trim=dt((a-f)/Math.max(1,g-f),0,1),this.ps=(l-a)*u/(e.mass*9.80665);let _=this.gf;_>5.5?this.stam-=(_-5.5)/4.5*.2*t:_>-.5&&_<=4&&(this.stam+=.13*t),this.stam=dt(this.stam,0,1),this.black=dt(this.black+(_>8.2?(_-8.2)*.24:this.stam<.18&&_>5?.22:-.34)*t,0,1),this.pos.addScaledVector(this.vd,this.speed*this.scale*t)}roll0(){let t=this.c;return this.air(),ia(t,0,this.mach,en),(na(t,this.thr,this.abCmd&&this.fuel>0,this.mach,this.pos.y)-this.qd*t.wing*en.cd)/t.mass-.02*9.80665}pullOut(t){if(this.vd.y>=0)return 0;let e=this.speed;return e*e*.514444/(9.80665*Math.max(.6,t-1))*(1-Math.sqrt(Math.max(0,1-this.vd.y**2)))*this.scale+1.2*-this.vd.y*e*this.scale}},y_={SRM:[650,1740,900,250,2,5.1,12.5,90,20,72,108,5e3,34,.105,1800],LRM:[820,2240,820,300,2.4,8.6,31,100,26,30,52,15e3,25,.085,5600],JSOW:[450,600,0,0,0,0,240,215,32,9,20,9e4,0,0,4e3],ASM:[310,520,150,55,3,16,90,165,34,12,20,38e3,8,.025,4500],SSM:[240,290,60,20,1.5,400,200,24,45,10,20,45e3,0,.01,3e3]},aa=class{constructor(t,e,i,n,r){let a=y_[t];this.kind=t,this.key=t,this.pos=e.clone(),this.f=i.clone().normalize(),this.vd=this.f,this.q=new Me,this.target=n,this.mine=r,this.age=0,this.gone=0,this.drop=0,this.scale=1,this.sig=.55,this.hp=1,this.maxHp=1,[this.speed,this.top,this.boost,this.sustain,this.tb,this.tm,this.life,this.dmg,this.fuse,this.t0,this.t1,this.range,this.coast,this.loss,this.term]=a}step(t,e){if(this.age+=t,this.life-=t,this.hp<=0)return"shot";if(this.life<=0)return"miss";let i=this.target&&this.target.hp>0&&!this.lost?this.target:null;if(this.kind==="JSOW")return this.glide(t,i);if(i&&(this.kind==="SRM"||this.kind==="LRM")&&i.vd&&!i.isShip){if(this.chk=(this.chk??.1)-t,this.decoy&&this.decoy.life<=0&&(this.decoy=null),!this.decoy&&this.chk<=0){let r=this.kind==="SRM";this.chk=r?.14:.25;let a=i.pos.distanceTo(this.pos),o=Ce.copy(i.pos).sub(this.pos).divideScalar(a||1),l=Math.abs(i.vd.dot(o))<.3&&i.speed>120;for(let c of e){if(c.chaff===r)continue;let h=Ml.copy(c.pos).sub(this.pos),d=h.length();if(!(r?d>560||h.dot(this.f)<.1*d:a<600||c.pos.distanceTo(i.pos)>420)&&Math.random()<(r?.5:l?.22:.06)){this.decoy=c;break}}!r&&l&&a>600&&Math.random()<.05&&(this.lost=!0)}this.decoy&&(i=this.decoy)}let n=0;if(i){let r=Ce.copy(i.pos).sub(this.pos),a=r.length();if(a<this.fuse+this.speed*t*.5)return i===this.target?"hit":"miss";let o=this.kind==="LRM",l=Math.min(o?7:2.4,a/Math.max(o?760:620,this.speed)),c=o?a>this.term?.68:.42:a>this.term?.46:.3;i.vd?r.addScaledVector(i.vd,i.speed*(i.scale??1)*l*c):i.v&&r.addScaledVector(i.v,l*c),o&&a>8500&&(r.y+=Math.min(1650,(a-8500)*.12+280)),(this.kind==="ASM"||this.kind==="SSM")&&a>this.term*.35&&(r.y=(this.kind==="ASM"?22:18)-this.pos.y,r.y=dt(r.y,-a*.12,a*.06)),r.normalize();let h=Math.acos(dt(r.dot(this.f),-1,1)),d=(a<this.term?this.t1:this.t0)/57.3*dt(this.speed/(this.top*.62),.48,1)*t*(this.age<.35?.25:1);if(h>1e-5){let u=Math.min(1,d/h),f=Math.sin(h)||1;n=u*h,this.f.multiplyScalar(Math.sin((1-u)*h)/f).addScaledVector(r,Math.sin(u*h)/f).normalize()}}return this.speed=this.age<this.tb?Math.min(this.top,this.speed+this.boost*t):this.age<this.tm?Math.min(this.top,this.speed+this.sustain*t):Math.max(this.kind==="SSM"?240:520,this.speed-this.coast*t),n&&this.kind!=="SSM"&&this.kind!=="ASM"&&(this.speed=Math.max(500,this.speed-this.speed*this.loss*n)),this.pos.addScaledVector(this.f,this.speed*t),this.gone+=this.speed*t,this.q.setFromUnitVectors(Ce.set(0,0,-1),this.f),this.gone>this.range?"miss":null}glide(t,e){let i=Math.max(60,this.speed*.514444),n=i<120?-.22:i<185?-1/9:-.02,r=!1,a=Ml.set(this.f.x,0,this.f.z);if(e){let h=Ce.copy(e.pos).sub(this.pos);h.y+=6;let d=h.length();if(d<this.fuse)return"hit";e.vd&&h.addScaledVector(e.vd,e.speed*(e.scale??1)*Math.min(20,d/this.speed));let u=Math.hypot(h.x,h.z),f=h.y/Math.max(1,u);a.set(h.x,0,h.z),r=d<this.term||f<-.3,(r||f<n*2.2)&&(n=f)}this.age<.8&&(n=-.1),a.normalize(),a.y=n,a.normalize();let o=Math.acos(dt(a.dot(this.f),-1,1)),l=(r?this.t1:this.t0)/57.3*t;if(o>1e-5){let h=Math.min(1,l/o),d=Math.sin(o)||1;this.f.multiplyScalar(Math.sin((1-h)*o)/d).addScaledVector(a,Math.sin(h*o)/d).normalize()}let c=this.speed*t;return i+=9.80665/i*(-this.f.y-1/9)*c,this.speed=dt(i,60,290)/.514444,this.pos.addScaledVector(this.f,c),this.gone+=c,this.q.setFromUnitVectors(Ce.set(0,0,-1),this.f),this.gone>this.range?"miss":null}},Gi={F35:{AIR:{srm:2,lrm:4,asm:0},SEA:{srm:2,lrm:2,asm:2,arm:"JSOW"}},F18:{AIR:{srm:2,lrm:6,asm:0},SEA:{srm:2,lrm:2,asm:4,arm:"ASM"}}},El={AIR:"\u5236\u7A7A",SEA:"\u5236\u6D77"},Mi={ASM:"AGM-84",JSOW:"AGM-154"},oa=(s,t)=>Gi[s]?.[t]||Gi[s]?.AIR||cs[s],la=s=>s.arm==="JSOW"?dt(9*.85*(s.pos.y+((s.speed*.514444)**2-25600)/19.62),2500,6e4):38e3,Sl=class{constructor(t,e,i){this.j=t,this.anchor=e,this.slot=i,this.state="ATTACK",this.t=0,this.lockT=0,this.side=Hi([-1,1]),this.bias=Ct(-60,60),this.wait=Ct(2,6),this.aim=null,this.think=0,this.burst=0}update(t,e){let i=this.j,n=t.player,r=st().copy(n.pos).sub(i.pos),a=r.length(),o=r.clone().divideScalar(a||1),l=i.f.dot(o);i.cooldown(e),this.t-=e,this.wait-=e;let c=null,h=1.5,d=480+this.bias,u=.6,f=!t.playerSafe&&n.hp>0,g=t.missiles.find(w=>w.mine&&w.target===i&&w.pos.distanceTo(i.pos)<(w.kind==="LRM"?4200:1700));if(g&&this.state!=="EVADE"&&(this.state="EVADE",this.t=Ct(2.2,3.6),this.side=Hi([-1,1]),Math.random()<.7)){let w=g.kind==="SRM"?"flare":"chaff";i.n[w]>0&&(i.n[w]--,t.decoy(i,w==="chaff"))}this.state!=="ATTACK"&&this.t<=0&&(this.state="ATTACK");let _=st().crossVectors(i.vd,ra).normalize();if(this.state==="EVADE")c=_.multiplyScalar(this.side).addScaledVector(i.vd,.25),c.y+=Math.sin(this.t*2.1)*.35,h=3,u=.9,d=600,i.abCmd=!0;else if(this.state==="EXTEND")c=st().copy(i.vd).addScaledVector(_,this.side*.25),c.y=.12,d=600,i.abCmd=!1;else if(this.anchor&&this.anchor.hp>0&&!(f&&a<7e3)){let w=this.anchor,b=st().crossVectors(w.vd,ra).normalize(),x=st().copy(w.pos).addScaledVector(b,this.slot[0]).addScaledVector(w.vd,900-this.slot[1]);x.y+=180;let S=st().copy(w.pos).addScaledVector(w.vd,-this.slot[1]).sub(i.pos).dot(w.vd);c=x.sub(i.pos),d=dt(w.speed+S*.25,260,640),h=.9,i.abCmd=!1}else{if(this.think-=e,!this.aim||this.think<=0){this.think=Ct(.1,.22);let w=Math.min(2.4,a/1200)*Ct(.35,.7);this.aim=st().copy(n.pos).addScaledVector(n.vd,n.speed*n.scale*w).add(Ce.set(Ct(-24,24),Ct(-24,24),Ct(-24,24)))}a<2600&&(u=.85),c=this.aim.clone().sub(i.pos),f||(this.ring=(this.ring??Ct(0,6.28))+e*.06,c=st(t.base.x+Math.sin(this.ring)*7e3,3200,t.base.z+Math.cos(this.ring)*7e3).sub(i.pos)),d=dt(n.speed+(a>5e3?140:a>1800?40:-20)+this.bias,360,720),i.abCmd=a>9e3||l<.2&&a<4e3,(a<520||l<-.2&&a<1500&&Math.random()<e*.4)&&(this.state="EXTEND",this.t=Ct(3,5.5),this.side=Hi([-1,1]))}this.circle=this.state==="ATTACK"&&(a<3e3?l<.98:a<5e3&&!this.locking)?(this.circle||0)+e:0,this.circle>14&&(this.circle=0,this.state="EXTEND",this.t=Ct(5,8),this.side=Hi([-1,1]));let p=i.pos.y-t.world.height(i.pos.x+i.vd.x*900,i.pos.z+i.vd.z*900),m=Math.min(p,i.pos.y-t.world.height(i.pos.x,i.pos.z));c.normalize(),(m<420+Math.max(0,-i.vd.y)*900||m-i.pullOut(4.5)<500)&&(c.y=Math.max(c.y,.55),c.normalize(),h=3,u=1),i.pos.y>10500&&(c.y=Math.min(c.y,-.1)),i.thr=dt(i.trim+(d-i.speed)*.0035,.12,1),i.speed>d+60?i.abCmd=!1:d-i.speed>130&&(i.abCmd=!0),i.steer(c.normalize(),h,e,u),i.physics(e),i.pos.y=Math.max(i.pos.y,t.world.height(i.pos.x,i.pos.z)+25);let v=n.sig*(n.ab?1.18:1),T=a<4200&&l>.86,E=a<13500*Math.min(1.1,.55+v*.5)&&l>.8;if(this.locking=!1,f&&(T||E)&&this.state==="ATTACK"){if(this.lockT+=e,this.locking=!0,this.lockT>(T?2:3.6)&&t.shotGap<=0&&this.wait<=0){let w=T&&i.n.srm>0?"srm":E&&a>2500&&i.n.lrm>0?"lrm":null;w&&(i.n[w]--,this.wait=Ct(9,15),this.lockT=0,t.shotGap=t.gap,t.fire(i,w.toUpperCase(),n,!1))}}else this.lockT=Math.max(0,this.lockT-e*2);if(f&&a<1100&&l>.95&&this.state==="ATTACK"&&(this.trig=(this.trig??0)+e,this.burst-=e,this.trig>3.4&&(this.trig=0),this.trig<1&&this.burst<=0)){this.burst=.09;let w=.015,b=st().copy(n.pos).addScaledVector(n.vd,n.speed*n.scale*a/1450).sub(i.pos).normalize();b.dot(i.f)>.97&&t.bullet(i,b.add(Ce.set(Ct(-w,w),Ct(-w,w),Ct(-w,w))).normalize(),!1)}}},bl=class extends er{constructor(t,e,i){super(t);let n=this.c=v_[t];this.pos.copy(e),this.hp=this.maxHp=n.hp,this.sig=n.sig,this.speed=n.speed+Ct(-18,18),this.big=!0,this.cm=n.cm,this.cmT=0,this.jink=0,this.side=1,this.left=n.bombs,this.gap=0,this.face(Ce.set(i.x-e.x,0,i.z-e.z)),this.bank=0}update(t,e){let i=st(t.base.x-this.pos.x,0,t.base.z-this.pos.z),n=i.length();i.divideScalar(n||1),this.cmT-=e,this.jink-=e;let r=t.missiles.find(c=>c.mine&&c.target===this&&c.pos.distanceTo(this.pos)<3200);r&&(this.jink<=0&&(this.jink=2.4,this.side*=-1),this.cmT<=0&&this.cm>0&&(this.cm--,this.cmT=1.1,t.decoy(this,r.kind!=="SRM")));let a=i;this.done?(this.esc=(this.esc||0)+e,a=this.esc>4?i.negate().add(Ce.set(i.z,0,-i.x).multiplyScalar(.4)):this.vd.clone(),n>13500&&this.esc>9&&(this.away=!0)):this.jink>0&&a.add(Ce.set(i.z,0,-i.x).multiplyScalar(.75*this.side)),a.normalize();let o=dt(Math.atan2(this.vd.z*a.x-this.vd.x*a.z,this.vd.x*a.x+this.vd.z*a.z),-1,1),l=dt(o*.9,-.09,.09);this.vd.applyAxisAngle(ra,l*e),this.bank+=(dt(-l*4.2,-.5,.5)-this.bank)*Math.min(1,e),this.face(this.vd.clone()),this.q.multiply(sa.setFromAxisAngle(Ce.set(0,0,-1),this.bank)),this.axes(),this.vd.y=0,this.vd.normalize(),this.pos.addScaledVector(this.vd,this.speed*e),!this.done&&n<this.c.range&&(this.done=!0),this.done&&this.left>0&&(this.gap-=e)<=0&&(this.gap=Ct(.32,.55),this.left--,t.dropBomb(this))}};var mh=new U(.55,.62,.56).normalize(),qd=new Gt(.56,.69,.82),Yd=21e-6,M_={low:{ratio:1,N:40,clouds:26,shadow:0,puffs:1e3,plume:10,aa:!1},medium:{ratio:1.5,N:56,clouds:44,shadow:1024,puffs:1800,plume:14,aa:!0},high:{ratio:2,N:64,clouds:64,shadow:2048,puffs:2600,plume:20,aa:!0}},Vi=(s=0,t=0,e=0)=>new U(s,t,e),wl=`
uniform vec3 uSun, uHaze; uniform float uTime, uHazeD;
vec3 sky(vec3 d) {
  float h = max(d.y, 0.), s = max(dot(d, uSun), 0.);
  vec3 c = mix(uHaze, vec3(.115, .27, .56), 1. - exp(-h * 4.2));
  c = mix(c, vec3(.055, .15, .40), smoothstep(.35, 1., h));
  return c + vec3(1., .86, .62) * (pow(s, 8.) * .10 + pow(s, 90.) * .35);
}
float haze(float dist) { float f = dist * uHazeD; return exp(-f * f); }
`,Tl=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Al=class{constructor(t,e){this.q=M_[e],this.canvas=t;let i=this.r=new ml({canvas:t,antialias:this.q.aa,powerPreference:"high-performance"});if(i.localClippingEnabled=!0,i.toneMapping=zr,i.toneMappingExposure=1.12,i.shadowMap.enabled=!!this.q.shadow,i.shadowMap.type=ns,this.scene=new Us,this.scene.fog=new yr(qd,Yd),this.cam=new ii(62,2,1,11e4),this.uni={uSun:{value:mh},uHaze:{value:qd},uHazeD:{value:Yd},uTime:{value:0}},this.sun=new Fr(16773596,3.3),this.sun.position.copy(mh),this.scene.add(this.sun,this.sun.target),this.scene.add(new Lr(12375278,5921352,.55)),this.q.shadow){let n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(this.q.shadow,this.q.shadow),n.bias=-6e-4,n.normalBias=.04,Object.assign(n.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:260}),n.camera.updateProjectionMatrix()}this.scale=1,this._sky(),this.resize()}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.q.ratio)*this.scale),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}adapt(t){this.slow=(this.slow??1/60)*.98+t*.02,this.hold=(this.hold??4)-t,this.hold<0&&(this.slow>1/38&&this.scale>.55?(this.scale-=.12,this.hold=3,this.resize()):this.slow<1/57&&this.scale<1&&(this.scale=Math.min(1,this.scale+.06),this.hold=10,this.resize()))}_sky(){let t=new Rr(1,4),e=new Xe({uniforms:this.uni,side:He,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position * 50., 1.); }",fragmentShader:wl+`varying vec3 d;
        float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d), c = sky(v);
          if (v.y > .02) { vec2 p = v.xz / (v.y + .12) * vec2(1.6, .7); float n = n2(p*2.) * .5 + n2(p * 5.) * .3 + n2(p * 13.) * .2; c = mix(c, vec3(.92,.95,1.), smoothstep(.52, .85, n) * .38 * smoothstep(.02, .25, v.y)); }
          c += vec3(1., .93, .8) * smoothstep(.99985, .99993, dot(v, uSun)) * 14.;
          gl_FragColor = vec4(c, 1.); ${Tl} }`});this.dome=new Qt(t,e),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.scene.add(this.dome);let i=new Us,n=this.dome.clone();i.add(n);let r=new Qt(new Ar(40,24).rotateX(-Math.PI/2).translate(0,-4,0),new ki({color:4608063}));i.add(r);let a=new $s(this.r),o=this.r.toneMapping;this.r.toneMapping=Ci,this.scene.environment=a.fromScene(i,0,.1,100).texture,this.scene.environmentIntensity=.75,this.r.toneMapping=o,a.dispose()}async loadTerrain(){if(this.land)return;let t=await kd(),e=t.n;this.land=t;let i=new Uint16Array(e*e),n=new Uint8Array(e*e*4),r=t.H,a=e-1;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*e+c;i[h]=Ur.toHalfFloat(r[h]);let d=(r[l*e+(c+1&a)]-r[l*e+(c-1&a)])/(2*t.step),u=(r[(l+1&a)*e+c]-r[(l-1&a)*e+c])/(2*t.step),f=g=>Math.round((Math.sign(g)*Math.sqrt(Math.min(1,Math.abs(g)/4))*.5+.5)*255);n[h*4]=f(-d),n[h*4+1]=f(u),n[h*4+3]=255}let o=(l,c,h,d)=>{let u=new Bs(l,e,e,c,h);return u.wrapS=u.wrapT=Rn,u.magFilter=Re,u.minFilter=d?mn:Re,u.generateMipmaps=d,u.needsUpdate=!0,u};this.uni.uH={value:o(i,Vr,vi,!1)},this.uni.uN={value:o(n,yi,je,!0)},this.uni.uMask={value:await ls("mask.jpg",!1)},this.uni.uDet={value:await ls("detail.png",!1)},this.uni.uOcean={value:0},this.uni.uWake={value:[0,1,2,3].map(()=>new ee)},this._ground()}height(t,e){if(this.ocean)return 0;let i=this.land,n=i.n-1,r=t/i.step+512,a=-e/i.step+512,o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,d=i.H,u=i.n,f=(g,_)=>d[(_&n)*u+(g&n)];return Math.max(0,(f(o,l)*(1-c)+f(o+1,l)*c)*(1-h)+(f(o,l+1)*(1-c)+f(o+1,l+1)*c)*h)}_ground(){let t=this.q.N,e=new Xe({uniforms:this.uni,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4,vertexShader:`uniform sampler2D uH; uniform float uOcean; varying vec3 w; varying float raw;
        void main(){
          float s = length(modelMatrix[0].xyz); vec2 g = position.xz;
          float a = smoothstep(.80, .97, max(abs(g.x), abs(g.y)) / ${t}.);
          g -= (g - 2. * floor(g * .5 + .001)) * a;                       // slide odd points onto the coarser ring
          vec2 p = g * s + modelMatrix[3].xz;
          raw = uOcean > .5 ? -60. : textureLod(uH, (vec2(p.x, -p.y) / 48. + 512.5) / 1024., 0.).r;
          w = vec3(p.x, max(raw, 0.), p.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:wl+`uniform sampler2D uH, uN, uMask, uDet; uniform float uOcean; uniform vec4 uWake[4]; varying vec3 w; varying float raw;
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
          gl_FragColor = vec4(mix(uHaze, c, haze(dist)), 1.); ${Tl} }`});this.rings=[];let i=a=>{let o=[],l=[],c=new Map,h=2*t+1,d=(f,g)=>{let _=g*h+f;return c.has(_)||(c.set(_,o.length/3),o.push(f-t,0,g-t)),c.get(_)};for(let f=0;f<2*t;f++)for(let g=0;g<2*t;g++){if(a&&Math.min(g,f)>t/2&&Math.max(g,f)<t*1.5-2)continue;let _=d(g,f),p=d(g+1,f),m=d(g,f+1),v=d(g+1,f+1);g+f&1?l.push(_,m,p,p,m,v):l.push(_,m,v,_,v,p)}let u=new ze;return u.setAttribute("position",new re(o,3)),u.setIndex(l),u},n=i(!1),r=i(!0);this.ground=new he,this.scene.add(this.ground);for(let a=0;a<6;a++){let o=new Qt(a?r:n,e);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.renderOrder=5+a,this.rings.push(o),this.ground.add(o)}}_moveGround(){let t=this.cam.position,e=48;for(let i of this.rings){let n=2*e;i.matrix.makeScale(e,1,e).setPosition(Math.round(t.x/n)*n,0,Math.round(t.z/n)*n),i.matrixWorldNeedsUpdate=!0,e*=2}}clouds(){if(this.cl)return;let t=document.createElement("canvas"),e=t.width=t.height=128,i=t.getContext("2d");i.clearRect(0,0,e,e);let n=7,r=()=>(n=n*16807%2147483647)/2147483647,a=Array.from({length:7},()=>[r()*6.28,12+r()*22,10+r()*14]);for(let h=0;h<420;h++){let d=a[h%7],u=r()*6.28,f=Math.sqrt(r())*d[2],g=3+r()*13,_=64+Math.cos(d[0])*d[1]+Math.cos(u)*f,p=64+Math.sin(d[0])*d[1]*.8+Math.sin(u)*f,m=i.createRadialGradient(_,p,0,_,p,g);m.addColorStop(0,"rgba(255,255,255,.16)"),m.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=m,i.fillRect(0,0,e,e)}this.puffTex=new dn(t);let o=this.q.clouds,l=14;this.R=26e3,this.cData=[];for(let h=0;h<o;h++){let d=350+r()*750,u=[];for(let f=0;f<l;f++)u.push([(r()-.5)*2.4*d,r()*r()*d*.8,(r()-.5)*1.8*d,d*(.35+r()*.6),r()]);this.cData.push({x:r()*2*this.R,z:r()*2*this.R,y:1500+r()*900,L:u,d:0})}let c=new is;c.setAttribute("position",new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),this.cAt=new Pn(new Float32Array(o*l*4),4),this.cBt=new Pn(new Float32Array(o*l*2),2),this.cAt.setUsage(qs),this.cBt.setUsage(qs),c.setAttribute("a",this.cAt),c.setAttribute("b",this.cBt),this.cl=new Qt(c,new Xe({uniforms:{...this.uni,uT:{value:this.puffTex}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 a; attribute vec2 b; varying vec2 u; varying vec2 k; varying vec3 w; void main(){ u = position.xy * .5 + .5; k = b; vec4 v = viewMatrix * vec4(a.xyz, 1.); float r = b.x * 6.28; vec2 q = mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy; w = a.xyz; v.xy += q * a.w; gl_Position = projectionMatrix * v; }",fragmentShader:wl+`uniform sampler2D uT; varying vec2 u, k; varying vec3 w; void main(){ float d = length(w - cameraPosition), a = texture2D(uT, u).a; a = smoothstep(.02, 1., a) * .8 * smoothstep(150., 900., d) * (1. - smoothstep(20000., 25500., d)); if (a < .01) discard;
        vec3 c = mix(vec3(.50, .57, .68), vec3(1.06, 1.03, .98), smoothstep(-.1, .9, k.y)); gl_FragColor = vec4(mix(uHaze, c, haze(d)), a); ${Tl} }`})),this.cl.frustumCulled=!1,this.cl.renderOrder=30,this.scene.add(this.cl)}_clouds(t){if(this.cT=(this.cT??0)-t,this.cT>0)return;this.cT=.25;let e=this.cam.position,i=this.R,n=(a,o)=>o+((a-o)%(2*i)+3*i)%(2*i)-i,r=0;for(let a of this.cData)a.X=n(a.x+this.uni.uTime.value*6,e.x),a.Z=n(a.z,e.z),a.d=(a.X-e.x)**2+(a.Z-e.z)**2+(a.y-e.y)**2;this.cData.sort((a,o)=>o.d-a.d);for(let a of this.cData)for(let o of a.L)this.cAt.setXYZW(r,a.X+o[0],a.y+o[1],a.Z+o[2],o[3]),this.cBt.setXY(r++,o[4],o[1]/o[3]+.35);this.cAt.needsUpdate=this.cBt.needsUpdate=!0}particles(){if(this.pp)return;let t=this.pn=this.q.puffs,e=new is;this.pi=0,this.pd=[t,0],e.setAttribute("position",new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.pa=["a","b","c","e"].map(r=>{let a=new Pn(new Float32Array(t*4).fill(r==="a"?-1e6:0),4);return a.setUsage(qs),e.setAttribute(r,a),a}),this.pp=new Qt(e,new Xe({uniforms:{...this.uni,uT:{value:this.puffTex}},transparent:!0,depthWrite:!1,blending:Br,blendSrc:kr,blendDst:Ws,vertexShader:`attribute vec4 a, b, c, e; uniform float uTime; varying vec2 u; varying vec4 k; varying float dd, far;   // a: pos, birth  b: velocity, life  c: colour, alpha  e: size0, size1, glow, drag
        void main(){ float t = uTime - a.w, f = t / max(b.w, .001); if (f < 0. || f > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          vec3 p = a.xyz + b.xyz * (e.w > 0. ? (1. - exp(-e.w * t)) / e.w : t); float s = mix(e.x, e.y, 1. - (1. - f) * (1. - f));
          float r = fract(a.x * .37 + a.w) * 6.28; vec4 v = viewMatrix * vec4(p, 1.); dd = -v.z / max(s, 1.); far = -v.z; v.xy += mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy * s; gl_Position = projectionMatrix * v;
          u = position.xy * .5 + .5; float hot = e.z * pow(1. - f, 2.); k = vec4(c.rgb * (1. + hot * 2.4), c.a * (1. - f) * min(1., f * 12. + .35)); if (e.z > 0.) k.rgb = mix(vec3(.16), k.rgb, clamp(hot * 2.2, 0., 1.)); }`,fragmentShader:wl+`uniform sampler2D uT; varying vec2 u; varying vec4 k; varying float dd, far; void main(){ float a = smoothstep(.02, .9, texture2D(uT, u).a) * k.a * smoothstep(.7, 2.2, dd); if (a < .004) discard; gl_FragColor = vec4(mix(uHaze, k.rgb, haze(far)), 1.); ${Tl} gl_FragColor.rgb *= a; gl_FragColor.a = a * (1. - clamp(max(k.r - 1.6, 0.) * .5, 0., .9)); }`})),this.pp.frustumCulled=!1,this.pp.renderOrder=40,this.scene.add(this.pp);let i=420,n=new is;this.sn=i,n.setAttribute("position",e.getAttribute("position")),n.setIndex([0,1,2,0,2,3]),this.sa=["a","b","c"].map(r=>{let a=new Pn(new Float32Array(i*4),4);return a.setUsage(qs),n.setAttribute(r,a),a}),this.sp=new Qt(n,new Xe({uniforms:{uH:{value:1}},transparent:!0,depthWrite:!1,blending:Or,vertexShader:`attribute vec4 a, b, c; varying vec2 u; varying vec4 k; uniform float uH;       // a: head, size m   b: tail, least size px   c: colour
        void main(){ vec4 p = viewMatrix * vec4(a.xyz, 1.), q = viewMatrix * vec4(b.xyz, 1.); vec2 d = p.xy / -p.z - q.xy / -q.z; float l = length(d); vec2 x = l > 1e-5 ? d / l : vec2(1., 0.), y = vec2(-x.y, x.x);
          vec4 v = position.x > 0. ? p : q; float s = max(a.w, b.w * -v.z / uH); v.xy += (x * position.x + y * position.y) * s; gl_Position = p.z > -1. || q.z > -1. ? vec4(2.) : projectionMatrix * v; u = position.xy; k = c; }`,fragmentShader:"varying vec2 u; varying vec4 k; void main(){ float r = max(0., 1. - dot(u, u)); gl_FragColor = vec4(k.rgb * k.a * (r * r + pow(r, 12.) * 1.5), 1.); }"})),this.sp.frustumCulled=!1,this.sp.renderOrder=41,this.scene.add(this.sp),this.sk=0}puff(t,e,i,n,r,a,o,l=0,c=1.2){let h=this.pi=(this.pi+1)%this.pn,[d,u,f,g]=this.pa;d.setXYZW(h,t.x,t.y,t.z,this.uni.uTime.value),u.setXYZW(h,e.x,e.y,e.z,i),f.setXYZW(h,n[0],n[1],n[2],r),g.setXYZW(h,a,o,l,c),this.pNew=!0}glow(t,e,i,n,r,a=0,o=t){let l=this.sk;if(l>=this.sn)return;this.sk++;let[c,h,d]=this.sa;c.setXYZW(l,t.x,t.y,t.z,e),h.setXYZW(l,o.x,o.y,o.z,a),d.setXYZW(l,i,n,r,1)}blast(t,e=1,i=!1){let n=a=>(Math.random()-.5)*2*a,r=Vi();this.puff(t,r,.22,[1.6,1.3,.9],1,14*e,30*e,2.4,0);for(let a=0;a<12;a++)this.puff(t,r.set(n(60),n(60)+(i?40:0),n(60)).multiplyScalar(e),.9+Math.random()*.9,[1.2,.55,.18],.95,5*e,20*e,1.1,2.2);for(let a=0;a<9;a++)this.puff(t,r.set(n(40),n(30)+(i?45:12),n(40)).multiplyScalar(e),3+Math.random()*2.5,[.12,.115,.11],.7,9*e,34*e,0,1.4);for(let a=0;a<8;a++)this.puff(t,r.set(n(150),n(120)+30,n(150)).multiplyScalar(e),.8+Math.random(),[1.5,.8,.3],1,1.2*e,.4,2,.6)}async aircraft(t,e=!0,i=!1,n="AIR"){await _l();let[r,a]=await Promise.all([yl(t),e&&_e.models[t].parts?.length?js(t):null]);return new xh(this,t,r,a,i,n)}render(t){let e=this.uni;if(e.uTime.value+=t,this.dome.position.copy(this.cam.position),this.cam.updateMatrixWorld(),this.rings&&this._moveGround(),this.cl&&this._clouds(t),this.pNew){for(let i of this.pa)i.needsUpdate=!0;this.pNew=!1}if(this.sp){this.sp.geometry.instanceCount=this.sk;for(let i of this.sa)i.clearUpdateRanges(),i.addUpdateRange(0,this.sk*4),i.needsUpdate=!0;this.sp.material.uniforms.uH.value=this.h/(2*Math.tan(this.cam.fov*Math.PI/360)),this.sk=0}this.r.render(this.scene,this.cam)}shadowAt(t,e){this.q.shadow&&(this.sun.castShadow=e,this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(mh,130))}},S_={F22:[[[0,-1.15,4],[1,0,0],-92,0,[0,.05,-1.05],.2],[[1.2,-1.6,-2.3],[0,0,1],75,0,[-1,.35,0],.4]],F16:[[[0,-1.75,2.1],[1,0,0],95,90,[0,.25,0]],[[.75,-1.45,-.9],[1,0,0],-127,0,[-.65,.2,-1.5]]],F15:[[[0,-.75,3.3],[1,0,0],-95,0,[0,0,0]],[[1.25,-1.15,-1.7],[1,0,0],-92,90,[-.35,.15,-.6]]],F35:[[[0,-.95,3.8],[1,0,0],-95,0,[0,.1,0]],[[1.95,-.75,-1.6],[1,0,0],-88,90,[-.1,.1,-.6]]],F18:[[[0,-1.05,4.75],[1,0,0],-92,0,[0,.05,-.8],.2],[[1.08,-1.15,-1.75],[1,0,0],90,90,[-.3,-.28,0]]]},b_={F22:[-.8,-.55,9],F16:[-1.45,-.8,.75],F15:[-.45,-.8,1.6],F35:[-.62,-.5,2.2],F18:[-1.02,-.9,1.2]},E_={F35:[0,-1.05,-4.6],F18:[0,-1.7,-5.45]},w_={F22:[[-.8,-1.02,-7.05,.5,.3],[.8,-1.02,-7.05,.5,.3]],F16:[[0,-1.1,-7.05,.46,.46]],F15:[[-.84,-.59,-8.15,.42,.42],[.84,-.59,-8.15,.42,.42]],F35:[[0,-.52,-6.15,.5,.5]],F18:[[-.45,-1.06,-7.95,.34,.34],[.45,-1.06,-7.95,.34,.34]],B1:[-4.4,-3.05,3.05,4.4].map(s=>[s,-3.36,-11.7,.56,.56])},oe=(s,t,e)=>[[s,t,e],[-s,t,e]],nr={F22:{inside:!0,SRM:oe(1.47,-1.5,.2),LRM:[...oe(.22,-1.9,.12),...oe(.8,-1.9,.12),...oe(.51,-1.9,.02)],gun:[1.56,-.4,2.35]},F35:{inside:!0,SRM:oe(4.35,-.9,-1.9),LRM:[...oe(.62,-1.5,-.15),...oe(1.04,-1.5,-.15)],gun:[0,-1.8,2.05]},F16:{SRM:oe(3.03,-1.6,-1.35),LRM:[...oe(4.8,-1.06,-2.35),...oe(3.97,-1.62,-2.1)],gun:[-.78,-.3,2.6]},F15:{SRM:[...oe(2.46,-.69,-.85),...oe(3.39,-.69,-.85)],LRM:[...oe(2.03,-1.5,.1),...oe(2.03,-1.46,-3.9),...oe(.98,-1.58,-1.85),...oe(.98,-1.5,-5.6)],gun:[1.55,.05,2.9]},F18:{SRM:oe(6.62,-.91,-2.1),LRM:[...oe(1.42,-1.56,-1.55),...oe(3.18,-1.76,-1.1),...oe(3.66,-1.76,-1.1),...oe(2.24,-1.7,-.7)],rack:oe(3.42,-1.6,-1.1),gun:[0,-.45,8]}},$d={F35:{LRM:oe(.58,-1.22,-.15),ASM:oe(.98,-1.13,-.17)},F18:{LRM:oe(1.42,-1.56,-1.55),rack:null,ASM:[...oe(2.24,-1.73,-.75),...oe(3.42,-1.73,-1.05)]}},Il=(s,t)=>t==="SEA"&&$d[s]?{...nr[s],...$d[s]}:nr[s],sr=(s,t)=>({...Il(s,t),..._e.racks[t==="SEA"&&_e.racks[s+"SEA"]?s+"SEA":s]}),T_=new Ne({color:2896932,roughness:.6}),A_=new ks(.24,2.4,4,10).rotateX(Math.PI/2),R_=new ks(.28,4.8,4,10).rotateX(Math.PI/2),C_=new Ne({color:10132632,roughness:.5}),Rl={SRM:"AIM9",LRM:"AIM120",ASM:"AGM84",JSOW:"AGM154"},I_=new Ne({color:9410200,roughness:.7}),P_=new Ki(.56,.1,2.3),L_=new Ki(.1,.3,2.6);function Cl(s,t){if(s==="JSOW"&&t){let e=new he,i=zn("GLIDEWING");return e.add(zn("AGM154"),i),e.userData.wing=i,e}return Rl[s]?zn(Rl[s]):s==="SSM"?new Qt(R_,C_):new Qt(A_,T_)}var D_=new Ki(4.4,4.4,1).translate(0,0,.5),N_=s=>new Xe({uniforms:{burn:{value:0},mil:{value:0},t:{value:0},flat_:{value:0},thin:{value:0}},transparent:!0,depthWrite:!1,side:He,blending:Br,blendSrc:kr,blendDst:Ws,vertexShader:"varying vec3 q; varying vec3 e; void main(){ q = position; e = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; uniform float burn, mil, t, flat_, thin; varying vec3 q, e;
    float h(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){
      vec3 d = q - e, a = (vec3(-2.2, -2.2, 0.) - e) / d, b = (vec3(2.2, 2.2, 1.) - e) / d, lo = min(a, b), hi = max(a, b); float t0 = max(max(max(lo.x, lo.y), lo.z), 0.), t1 = min(min(hi.x, hi.y), hi.z); if (t1 <= t0) discard;
      float ds = (t1 - t0) / float(${s}), j = fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5), cells = 5. + 4. * burn, core = 0., outer = 0., hot = 0.;
      for (int i = 0; i < ${s}; i++) { vec3 p = e + d * (t0 + (float(i) + j) * ds); float z = p.z;
        float r = mix(length(p.xy), pow(pow(abs(p.x), 6.) + pow(abs(p.y), 6.), 1. / 6.), flat_ * exp(-z * 5.)), u = n(vec3(p.xy * 2.4, z * 16. - t * 34.)), w = 1. + (.3 + thin * .9) * z + (u - .5) * .5 * z;
        outer += exp(-r * r / (w * w) * 2.4) * pow(1. - z, 1.4) * (.65 + .5 * u); core += exp(-r * r / (w * w) * 6.8) * pow(1. - z, 2.2);
        float c = pow(z, .88) * cells, f = abs(fract(c) - .5) * 2., g = (1. - f) * .72; hot += (1. - smoothstep(g - .1, g + .16, r)) * (1. - smoothstep(.15, .95, f)) * exp(-c * .42) * step(.18, c) * (1. - z); }
      float len = min(length(d * vec3(1., 1., cells * 1.3)) * ds, .35);
      vec3 col = mix(vec3(.10, .12, .20) * .5, vec3(1., .25, .05) * 1.6, burn) * outer + mix(vec3(.30, .38, .62) * .5, vec3(1., .5, .19) * 1.75, burn) * core + vec3(1., .74, .46) * 1.9 * burn * hot; col *= len * mil * (.95 + .05 * sin(t * 71.));
      float o = 1. - exp(-(outer * .55 + core + hot) * len * mil * mix(.12, 1.15, burn)); col = 1. - exp(-col * 1.15); gl_FragColor = vec4(pow(col, vec3(.80)), o * .82); }`}),F_=`varying vec3 vO; bool inBox(vec4 a, vec4 b) { vec2 q = vO.xy - a.xy; float s = dot(q, a.zw), d = dot(q, vec2(a.w, -a.z)), k = abs(fract((abs(vO.x) + vO.y) / .31) - .5) * .2; return s > 0. && s < abs(b.x) && abs(d) < .3 && vO.z > b.y + k && vO.z < b.z - k; }
`;function Zd(s,t,e,i,n){return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`varying vec3 vO;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO = vec3(position.xy, -position.z);`),r.fragmentShader=F_+e+r.fragmentShader.replace("#include <clipping_planes_fragment>",i+`
#include <clipping_planes_fragment>`)},s.customProgramCacheKey=()=>t,s}var xh=class{constructor(t,e,i,n,r=!1,a="AIR"){if(this.st=Il(e,a),this.role=a,this.arm=Gi[e]?.[a]?.arm||"ASM",this.world=t,this.key=e,this.g=new he,this.gear=0,this.far=new Qt(i.geo,i.mat),this.g.add(this.far),this.own=r,this.mats=[],this.near=new he,this.g.add(this.near),this.legs=[],this.doors=[],this.shut=[],this.pit=[],this.skin=[],this.stores={},this.flaps=[],t.scene.add(this.g),this.bays=r&&_e.bays[e]||[],this.bay=0,this.cut={uHole:{value:new ee},uA:{value:[0,1,2,3].map(()=>new ee)},uB:{value:[0,1,2,3].map(()=>new ee)},uN:{value:0}},n&&this._near(n),this.has=!!n,this.near.visible=!1,this.bays.length&&this._bays(),n)for(let[o,l,c]of[[this.st?.rack,P_,0],[e==="F35"&&this.st.SRM,L_,.11]])for(let h of o||[]){let d=new Qt(l,I_);d.position.set(h[0],h[1]+c,-h[2]),d.castShadow=!0,this.near.add(d)}n&&e==="F18"&&this.setHook(0),this.plumes=(w_[e]||[]).map(o=>{let l=new Qt(D_,N_(t.q.plume));return l.position.set(o[0],o[1],-o[2]),l.userData.r=o,l.visible=!1,l.renderOrder=42,l.frustumCulled=!1,l.material.uniforms.flat_.value=e==="F22"?1:0,this.g.add(l),l})}_near(t){let e=S_[this.key],i={},n=_e.models[this.key].doors||[],r={},a={};for(let o of t){let l=o.mat;this.own&&o.kind!==2&&(l=o.mat.clone(),this.mats.push(l),Zd(l,"skin",`uniform vec4 uHole, uA[4], uB[4]; uniform int uN;
`,`for (int i = 0; i < 4; i++) if (i < uN && inBox(uA[i], uB[i])) discard;
if (uHole.w > .5 && length((vO - uHole.xyz) * vec3(1.45, vO.y < uHole.y ? .8 : 1.6, vO.z < uHole.z ? .62 : .60)) < 1.) discard;`,this.cut));let c=new Qt(o.geo,l);c.castShadow=o.kind<2||o.kind===4,c.receiveShadow=o.kind<2;let h=o.leg||"",d=+h.slice(1);if(o.kind===1&&e&&h[0]==="l"){if(!i[d]){let f=e[d?1:0],g=d===2?-1:1,_=new he,p=Vi(f[0][0]*g,f[0][1],-f[0][2]);_.position.copy(p);let m=Vi(f[1][0],f[1][1]*g,-f[1][2]*g);i[d]={o:_,at:p,ax:m,w:-f[2]*Math.PI/180,turn:f[3]*g*Math.PI/180,off:Vi(f[4][0]*g,f[4][1],-f[4][2]),late:f[5]||0,n:d,clip:this.own?[new oi,new oi]:null},this.near.add(_),this.legs.push(i[d])}let u=i[d];u.clip&&(c.material=o.mat.clone(),c.material.clippingPlanes=u.clip,this.mats.push(c.material)),c.position.copy(u.at).negate(),u.o.add(c)}else if(o.kind===1&&h[0]==="d"){if(!r[d]){let u=n[d],f=new he;u.axis===2?f.position.set(u.p[0],u.p[1],0):f.position.set(0,u.p[0],-u.p[1]),r[d]={o:f,axis:u.axis,a:u.a*Math.PI/180,ajar:u.ajar,leg:u.leg,at:f.position.clone(),slide:u.slide},this.near.add(f),this.doors.push(r[d])}c.position.copy(r[d].o.position).negate(),r[d].o.add(c)}else if(h[0]==="s"){if(!a[d]){let u=_e.models[this.key].surf[d],f=new he;f.position.set(u.p[0],u.p[1],-u.p[2]),a[d]={o:f,i:d,ax:Vi(u.a[0],u.a[1],-u.a[2])},this.near.add(f),this.flaps.push(a[d])}c.position.copy(a[d].o.position).negate(),a[d].o.add(c)}else this.near.add(c),o.kind===1&&(c.userData.gear=h==="t"?2:1,this.shut.push(c)),o.kind===4&&(c.userData.gear=0,this.shut.push(c)),o.kind===5?this.pit.push(c):o.kind!==2?this.skin.push(c):this.glass=c}}_bays(){this.bayDoors=[],this.boxes=new he,this.near.add(this.boxes);let t=this.skin.filter(n=>n.userData.gear===void 0||n.userData.gear===0),e=Vi();this.bays.forEach((n,r)=>{this.cut.uA.value[r].fromArray(n.cut,0),this.cut.uB.value[r].fromArray(n.cut,4),this.boxes.add(zn(`BAY:${this.key}:${n.name}`));for(let a of n.doors){let o=new he;o.position.set(a[0],a[1],0);let l={uDA:{value:new ee(...a.slice(0,4))},uDB:{value:new ee(...a.slice(4))}};for(let h of t){let d=h.geometry.attributes.position,u=h.geometry.index.array,f=[],g=v=>(e.fromBufferAttribute(d,v),e);for(let v=0;v<u.length;v+=3){let T=9,E=-9,w=9,b=-9,x=99,S=-99;for(let D=0;D<3;D++)g(u[v+D]),T=Math.min(T,e.x),E=Math.max(E,e.x),w=Math.min(w,e.y),b=Math.max(b,e.y),x=Math.min(x,-e.z),S=Math.max(S,-e.z);let C=a[0]+a[2]*a[4],R=a[1]+a[3]*a[4];E>Math.min(a[0],C)-.1&&T<Math.max(a[0],C)+.1&&b>Math.min(a[1],R)-.3&&w<Math.max(a[1],R)+.3&&S>a[5]&&x<a[6]&&f.push(u[v],u[v+1],u[v+2])}if(!f.length)continue;let _=new ze;for(let v in h.geometry.attributes)_.setAttribute(v,h.geometry.attributes[v]);_.setIndex(f);let p=h.material.clone();p.side=Fe,this.mats.push(p),Zd(p,"door",`uniform vec4 uDA, uDB;
`,"if (!inBox(uDA, uDB)) discard;",l);let m=new Qt(_,p);m.position.copy(o.position).negate(),o.add(m)}let c=Vi(a[3],-a[2],0).multiplyScalar(Math.sign(a[2]));this.bayDoors.push({o,w:a[7]*Math.sign(a[2]*c.y-a[3]*c.x)}),this.near.add(o)}});let i=sr(this.key,this.role);this.rack={};for(let n of["SRM","LRM","ASM"])i[n]&&!(this.key==="F35"&&n==="SRM")&&(this.rack[n]=i[n].map(r=>{let a=Cl(n==="ASM"?this.arm:n);return a.position.set(r[0],r[1],-r[2]),this.near.add(a),a}))}setBay(t,e,i){if(!this.bayDoors)return;this.bay=t;let n=t*t*(3-2*t),r=t>.002;this.cut.uN.value=r?this.bays.length:0,this.boxes.visible=r;for(let a of this.bayDoors)a.o.visible=r,a.o.rotation.z=a.w*n;for(let a in this.rack)this.rack[a].forEach((o,l)=>o.visible=r&&(l<e[a]||!!i?.has(a+l)))}setHook(t,e=9){let i=E_[this.key];if(!i)return null;this.hook||(this.hook=zn("HOOK"),this.hook.position.set(i[0],i[1],-i[2]),this.g.add(this.hook));let n=this.key==="F18";this.hook.visible=n||t>.01;let r=Math.min(e,((n?-7:4)+(n?55:44)*t*t*(3-2*t))/57.3);return this.hook.rotation.x=r,Vi(i[0],i[1]-Math.sin(r)*2.6,-i[2]+Math.cos(r)*2.6)}setGear(t){let e=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),i=e((.86-t)/.54),n=e((.32-t)/.3),r=e((1-t)/.12),a=t<.003;for(let o of this.legs)if(o.o.quaternion.setFromAxisAngle(o.ax,o.w*i),o.turn&&o.o.quaternion.multiply(U_.setFromAxisAngle(O_,-o.turn*Math.min(1,i*1.3))),o.o.position.copy(o.at).addScaledVector(o.off,o.late?e((i-o.late)/(1-o.late)):i),o.o.visible=t>.14,o.clip){let l=b_[this.key],c=Math.sign(o.at.x);o.clip[0].set(B_,l[o.n?1:0]).applyMatrix4(this.g.matrixWorld),o.clip[1].set(gh.set(-(c||1),0,0),(o.n?l[2]:9)+(1-i)*4).applyMatrix4(this.g.matrixWorld)}for(let o of this.doors){let l=o.leg?i:o.ajar?r*(1-n):n;o.axis===2?o.o.rotation.z=o.a*l:o.o.rotation.x=-o.a*l,o.slide&&o.o.position.set(o.at.x+o.slide[0]*n,o.at.y+o.slide[1]*n,o.at.z-o.slide[2]*n),o.o.visible=!a&&!(o.leg&&t<.14)}for(let o of this.shut)o.visible=o.userData.gear===2?t>=.3:o.userData.gear?!a:a}setStores(t,e){let i=this.st;if(i)for(let n of["SRM","LRM","ASM"]){if(!i[n]||i.inside&&!(this.key==="F35"&&n==="SRM"))continue;(this.stores[n]??=i[n].map(a=>{let o=Cl(n==="ASM"?this.arm:n);return o.position.set(a[0],a[1],-a[2]),this.near.add(o),o})).forEach((a,o)=>a.visible=o<t[n]||!!e?.has(n+o))}}update(t,e,{gear:i=0,burn:n=0,thr:r=0,inside:a=!1,eye:o=null,surf:l=null}={}){this.g.position.copy(t),this.g.quaternion.copy(e);let c=t.distanceTo(this.world.cam.position),h=this.has&&(c<500||a);if(this.near.visible=h,this.far.visible=!h,h){this.g.updateMatrixWorld(),this.setGear(i);for(let _ of this.pit)_.visible=!a&&c<60;if(this.glass&&(this.glass.visible=!a),this.own){let _=this.cut.uHole.value;a&&o?_.set(o[0],o[1],o[2],1):_.w=0}}if(l&&h)for(let _ of this.flaps)_.o.quaternion.setFromAxisAngle(_.ax,-l[_.i]/57.3);let d=Math.max(n,r),u=d>.05&&c<(n>.03?5e3:300)&&!a,f=this.world,g=1-Math.exp(-Math.max(0,t.y)/9e3);for(let _ of this.plumes){if(_.visible=u,!u)continue;let p=_.userData.r,m=_.material.uniforms,v=Math.sqrt(p[3]*p[4]),T=l&&this.key==="F22"?-(p[0]>0?l[10]+l[12]:l[11]+l[13])/114.6:0;if(_.rotation.x=-T,_.position.set(p[0],p[1]+Math.sin(T)*.9,-p[2]),_.scale.set(p[3],p[4],(5+10*n)*v*1.8*(.45+.55*d)*(1+.5*g)),m.burn.value=n,m.mil.value=d,m.thin.value=g,m.t.value=f.uni.uTime.value,n>.03){gh.set(p[0],p[1],-p[2]+.1).applyQuaternion(e).add(t);let E=n*(.9+.1*Math.sin(m.t.value*71));f.glow(gh,v*2.3,1.1*E,.55*E,.2*E,1.4)}}}dispose(){this.world.scene.remove(this.g);for(let t of this.plumes)t.material.dispose();for(let t of this.mats)t.dispose()}},U_=new Me,gh=Vi(),O_=Vi(0,1,0),B_=Vi(0,-1,0);var k_={DESTROYER:34e3,FRIGATE:27e3},z_=28,_h=.35,H_=9,Jd=5,G_=(s,t,e)=>{if(s<=t[0])return e[0];for(let i=1;i<t.length;i++)if(s<t[i])return e[i-1]+(e[i]-e[i-1])*(s-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},V_=(s,t=0)=>(s.key==="F35"?.42+(s.n.srm>0?.03:0)+.3*t:.86+.014*Math.min(10,s.n.lrm+2*s.n.asm))*(s.ab?1.06:1);function W_(s,t,e){let i=Math.max(1,t.pos.y),n=(k_[s.key]||3e4)*V_(t,e)*G_(i,[25,60,150,450],[.22,.34,.62,1]);return Math.min(n,4120*(Math.sqrt(z_)+Math.sqrt(i)))}var Pl=class{constructor(){this.reset()}reset(){this.k=this.held=this.jam=0}get state(){return this.k>=1?"LOCK":this.k>=_h?"TRACK":"SEARCH"}get ready(){return this.held>=1.6}update(t,e,i,n,r,a,o){if(this.jam=Math.max(0,this.jam-t),!n)return this.reset(),this.state;let l=i.pos.distanceTo(e.pos),c=W_(e,i,o),h=i.speed>120&&Math.abs((i.pos.x-e.pos.x)*i.vd.x+(i.pos.y-e.pos.y)*i.vd.y+(i.pos.z-e.pos.z)*i.vd.z)/(l||1)<.3;if(h&&this.k>=_h&&!this.jam&&r.some(d=>d.chaff&&d.life>0&&d.pos.distanceTo(i.pos)<420)&&(this.jam=5,this.k=Math.min(this.k,_h/2)),l<c&&!this.jam){let d=(.45+1.1*(1-l/c))/H_*(h?.45:1),u=l<a*1.12?1:.92;this.k=this.k<=u?Math.min(u,this.k+d*t):Math.max(u,this.k-t/Jd)}else this.k=dt(this.k-t/Jd,0,1);return this.held=this.k>=1?this.held+t:0,this.state}};var qe=s=>(s=dt(s,0,1),s*s*(3-2*s)),vn=.5144,X_=s=>Math.atan2(Math.sin(s),Math.cos(s)),Hn=s=>[Math.sin(s),Math.cos(s)];function vh(s,t,e,i,n,r){let a=null,o=(T,E,w)=>[T[0]+w*n*Math.cos(E),T[1]-w*n*Math.sin(E)];for(let T of[1,-1])for(let E of[1,-1]){let w=o(s,t,T),b=o(e,i,E),x=b[0]-w[0],S=b[1]-w[1],C=Math.hypot(x,S),R=Math.atan2(x,S),D;if(T===E){if(C<1e-6)continue;D=R}else{if(C<2*n)continue;D=R+T*Math.asin(2*n/C)}let F=H=>(H%6.283185307+6.283185307)%6.283185307,L=F(T*(D-t)),O=F(E*(i-D)),V=T===E?C:Math.sqrt(C*C-4*n*n),$=n*(L+O)+V;(!a||$<a.T)&&(a={T:$,s1:T,s2:E,d1:L,d2:O,L:V,h:D})}let{s1:l,s2:c,d1:h,d2:d,L:u,h:f}=a,g=[],_=(T,E,w,b)=>{let x=o(T,E,w),S=Math.max(1,Math.ceil(b*n/r));for(let C=0;C<=S;C++){let R=E+w*b*C/S;g.push([x[0]-w*n*Math.cos(R),x[1]+w*n*Math.sin(R)])}return g[g.length-1]},p=_(s,t,l,h),m=Hn(f),v=Math.max(1,Math.ceil(u/r));for(let T=1;T<=v;T++)g.push([p[0]+m[0]*u*T/v,p[1]+m[1]*u*T/v]);return _(g[g.length-1],f,c,d),g}function Kd(s,t){let e=[s[0]];for(let i=1;i<s.length-1;i++){let n=s[i],r=[s[i-1][0]-n[0],s[i-1][1]-n[1]],a=[s[i+1][0]-n[0],s[i+1][1]-n[1]],o=Math.hypot(...r),l=Math.hypot(...a),c=Math.min(t,o*.5,l*.5),h=[n[0]+r[0]/o*c,n[1]+r[1]/o*c],d=[n[0]+a[0]/l*c,n[1]+a[1]/l*c];for(let u=0;u<=12;u++){let f=u/12;e.push([0,1].map(g=>(1-f)**2*h[g]+2*f*(1-f)*n[g]+f*f*d[g]))}}return e.push(s[s.length-1]),e}var ca=class{constructor(t){this.P=t.filter((i,n)=>!n||Math.hypot(i[0]-t[n-1][0],i[1]-t[n-1][1])>.001),this.s=[0];let e=[];for(let i=1;i<this.P.length;i++){let n=this.P[i-1],r=this.P[i];this.s.push(this.s[i-1]+Math.hypot(r[0]-n[0],r[1]-n[1]));let a=Math.atan2(r[0]-n[0],r[1]-n[1]);e.length&&(a=e[e.length-1]+X_(a-e[e.length-1])),e.push(a)}this.len=this.s[this.s.length-1],this.h=this.P.map((i,n)=>n===0?e[0]:n===e.length?e[n-1]:(e[n-1]+e[n])/2)}_at(t){t=dt(t,0,this.len);let e=0,i=this.s.length-1;for(;i-e>1;){let n=e+i>>1;this.s[n]<=t?e=n:i=n}return[e,(t-this.s[e])/Math.max(1e-6,this.s[i]-this.s[e])]}pos(t){let[e,i]=this._at(t),n=this.P[e],r=this.P[e+1];return[n[0]+(r[0]-n[0])*i,n[1]+(r[1]-n[1])*i]}chi(t){let[e,i]=this._at(t);return this.h[e]+(this.h[e+1]-this.h[e])*i}bend(t,e){let i=Math.max(0,t-e),n=Math.min(this.len,t+e);return(this.chi(n)-this.chi(i))/Math.max(1,n-i)}},yh={base(s){return{name:"\u57FA\u5730",ship:!1,y:s+.42,chi:0,glide:3/57.3,final:3400,touch:[0,-800],spot:[-292,-100],spotChi:-Math.PI/2,launch:[0,205],launchChi:0}},ship(){let s=_e.lane,t=s.angle,e=(r,a)=>[r*Math.cos(t)+a*Math.sin(t)+s.origin[0],-r*Math.sin(t)+a*Math.cos(t)+s.origin[1]],[i,n]=s.cat;return{name:"\u822A\u6BCD",ship:!0,y:s.deck+.05,chi:t,glide:3.5/57.3,final:3300,touch:e(0,-44),wire:-38,at:e,spot:[-6,66],spotChi:0,launch:i,launchChi:Math.atan2(n[0]-i[0],n[1]-i[1]),run:Math.hypot(n[0]-i[0],n[1]-i[1]),lane:r=>{let a=r.x-s.origin[0],o=-r.z-s.origin[1];return[a*Math.cos(t)-o*Math.sin(t),a*Math.sin(t)+o*Math.cos(t)]}}}},q_={TRANSIT:"\u8FD4\u822A",FINAL:"\u9032\u5834",ROLL:"\u8457\u9678",IN:"\u6ED1\u884C",REARM:"\u639B\u5F48",OUT:"\u6ED1\u884C",LINE:"\u5C31\u4F4D",TAKEOFF:"\u8D77\u98DB",GUIDE:"\u624B\u52D5\u9032\u5834",READY:"\u7B49\u5F85\u8D77\u98DB"},ha=class{constructor(t){this.G=t,this.phase=null,this.auto=!0,this.hook=0,this.fresh=null}get site(){return this.G.site}get label(){return q_[this.phase]||""}get flying(){return this.phase==="TRANSIT"||this.phase==="FINAL"||this.phase==="TAKEOFF"}get ground(){return["ROLL","IN","REARM","OUT","LINE","READY"].includes(this.phase)}get computer(){return this.phase&&this.phase!=="GUIDE"&&this.phase!=="READY"}get safe(){return this.ground||this.phase==="TRANSIT"||this.phase==="TAKEOFF"||this.phase==="FINAL"&&this.left<3e3||this.phase==="GUIDE"&&this.g&&this.g.along<3500&&Math.abs(this.g.side)<300&&this.G.player.speed<260}set(t){this.phase=t,this.t=0,this.G.onPhase?.(t)}gear(){let t=this.G.player;return this.ground?1:this.phase==="FINAL"?this.left<this.site.final-500?1:0:this.phase==="TAKEOFF"?t.pos.y-3-this.site.y<25?1:0:this.phase==="GUIDE"&&this.g&&this.g.along<5200&&(this.g.along>-400||!this.site.ship&&this.g.along>-1800&&t.pos.y-this.site.y<60)?1:0}start(t){let e=this.G,i=e.player,n=this.site;if(this.auto=t,i.abCmd=!1,!t){this.set("GUIDE"),e.say("\u8DDF\u8457\u7DA0\u8272\u65B9\u6846\u9032\u5834\uFF0C\u6CB9\u9580\u6536\u5230 150 \u7BC0\u9644\u8FD1");return}let r=Math.atan2(i.vd.x,-i.vd.z),a=Hn(n.chi),o=[n.touch[0]-a[0]*n.final,n.touch[1]-a[1]*n.final],l=this.track=new ca(vh([i.pos.x,-i.pos.z],r,o,n.chi,2300,25)),c=this.hn=Math.ceil(l.len/100)+1,h=[],d=n.y+3+(n.final-(n.ship?0:130))*Math.tan(n.glide);for(let g=0;g<c;g++){let _=g*l.len/(c-1),p=l.pos(_),m=qe(_/l.len),v=i.pos.y*(1-m)+d*m,T=qe((l.len-_)/3500);h.push(Math.max(v,(e.world.height(p[0],-p[1])+320)*T+d*(1-T)*(T<1?1:0)))}h[c-1]=d;let u=l.len/(c-1),f=.28*u;for(let g=c-2;g>=0;g--)h[g]=Math.max(h[g],h[g+1]-f*2);for(let g=0;g<6;g++)for(let _=1;_<c-1;_++)h[_]=Math.max(h[_],(h[_-1]+h[_+1])/2*.5+h[_]*.5);h[0]=i.pos.y,this.H=h,this.s=0,this.v=i.speed*i.scale,this.bank=0,this.y0=i.pos.y,this.gam=i.vd.y,this.set("TRANSIT"),e.say(`\u96FB\u8166\u64CD\u63A7\uFF0C\u8FD4\u56DE${n.name}`)}height(t){let e=dt(t/this.track.len,0,1)*(this.hn-1),i=Math.min(this.hn-2,e|0);return this.H[i]+(this.H[i+1]-this.H[i])*(e-i)}cancel(){if(this.phase==="GUIDE"){this.set(null);return}return this.phase!=="TRANSIT"&&this.phase!=="FINAL"?!1:(this.release("\u8FD4\u822A\u53D6\u6D88\uFF0C\u7531\u4F60\u64CD\u63A7"),!0)}release(t){let e=this.G.player;e.speed=Math.max(this.phase==="FINAL"?170:240,e.speed),e.scale=this.v/e.speed>.8?1:dt(this.v/e.speed,vn,1),e.thr=.8,this.G.setThrottle(.8),this.set(null),this.G.say(t)}skip(){if(this.phase==="TRANSIT")this.s=Math.max(this.s,this.track.len-900),this.v=130;else if(this.phase==="IN"||this.phase==="OUT")this.s=Math.max(this.s,this.track.len-12);else if(this.phase==="REARM")this.t=Math.max(this.t,this.total-.8);else return;this.G.cut=.35}pose(t,e,i,n,r,a,o){let l=this.G.player,c=this.phase==="LINE"?qe(2-this.t):0;o>0&&(l.stick=c?[Math.sin(this.t*4)*c,Math.sin(this.t*5.3)*c,Math.sin(this.t*3.1)*c]:this.ground?[this.nose>.01&&this.phase==="READY"?.5:0,0,0]:[dt((r-(this.p1??r))/o*6,-1,1),dt((a-(this.b1??a))/o*1.4,-1,1),0]),this.p1=r,this.b1=a,l.pos.set(t,i,-e);let h=new xi(r,-n,-a,"YXZ");l.q.setFromEuler(h),l.axes();let d=Hn(n);l.vd.set(d[0]*Math.cos(this.gam||0),Math.sin(this.gam||0),-d[1]*Math.cos(this.gam||0)),l.speed=Math.max(0,this.v/vn),l.scale=vn,l.gf=1,l.aoa=0,l.black=0,l.pr=l.rr=l.yr=l.path=0,l.lim="",l.stalled=!1,l.tr=0,l.tv=this.phase==="LINE"?Math.sin(this.t*4)*.3*qe(2-this.t):0}update(t){if(!this.phase)return!1;let e=this.G,i=e.player,n=this.site;this.t+=t;let r=Hn(n.chi);if(this.hook+=((n.ship&&(this.phase==="FINAL"||this.phase==="GUIDE"&&this.g?.along<4e3||this.phase==="ROLL"&&this.t<4)?1:0)-this.hook)*Math.min(1,t*1.5),this.phase==="GUIDE")return this.g=this.guide(),this.g.along<-1500&&this.g.along>-6e3&&!this.warned&&(this.warned=1,e.say("\u91CD\u98DB\uFF1A\u7E5E\u4E00\u5708\u518D\u9032\u5834")),this.g.along>2e3&&(this.warned=0),!1;if(this.phase==="TRANSIT"){let a=this.track,o=a.len-this.s,l=i.c.vref*vn,c=Math.min(470,Math.sqrt(l*l*1.1+26*Math.max(0,o-200)));this.v+=dt(c-this.v,-26*t,18*t),this.s+=this.v*t,i.burn*=.9;let h=a.pos(this.s),d=a.bend(this.s+this.v*.5,90),u=this.height(this.s),f=Math.exp(-this.t*.8),g=u,_=Math.atan2(this.height(this.s+60)-this.height(this.s-60),120),p=dt(Math.atan(d*this.v*this.v/9.81),-1.05,1.05);return this.bank+=(p-this.bank)*Math.min(1,1.6*t),this.gam+=(_-this.gam)*Math.min(1,1.5*t),this.pose(h[0],h[1],g,a.chi(this.s),this.gam+.035+.05*(1-dt(this.v/200,0,1))+f*0,this.bank,t),this.s>=a.len&&(this.left=n.final-(this.s-a.len),this.set("FINAL"),e.say(n.ship?"\u9032\u5834\uFF0C\u5C3E\u9264\u653E\u4E0B":"\u9032\u5834\uFF0C\u8D77\u843D\u67B6\u653E\u4E0B")),!0}if(this.phase==="FINAL"){let a=i.c.vref*vn;this.v+=dt(a-this.v,-9*t,3*t),this.left-=this.v*t;let o=Math.max(0,this.left),l=n.ship?0:qe(1-o/260),c=Math.tan(n.glide),h=n.y+3+o*c;n.ship||(h=n.y+3+(o>260?(o-130)*c:c*o*o/520)),this.bank*=1-Math.min(1,2*t),this.gam=-n.glide*(1-l);let d=Math.sin(this.t*.9)*.012*dt(o/800,0,1);return this.pose(n.touch[0]-r[0]*this.left,n.touch[1]-r[1]*this.left,h,n.chi,.065+l*.06+(n.ship?.04:0),this.bank+d,t),this.left<=0&&this.touch(),!0}if(this.phase==="ROLL"){if(n.ship){this.v=Math.max(0,this.v-this.dec*t),this.s+=this.v*t;let c=.1*Math.exp(-this.t*3);return this.pose(this.p0[0]+r[0]*this.s,this.p0[1]+r[1]*this.s,n.y+3,n.chi,c-.02*qe(this.v/40),0,t),this.v<=0&&this.t>3.2&&this.taxiIn(),!0}this.v=Math.max(18,this.v-(this.t>1.2?this.dec:1)*t),this.s+=this.v*t;let a=qe(this.s/260),o=[this.p0[0]*(1-a)+n.touch[0]*a,this.p0[1]+this.s];return this.pose(o[0],o[1],n.y+3,n.chi,.12*(1-qe((this.t-.8)/2)),0,t),(this.v<=18.1||o[1]>this.exit-75)&&this.taxiIn(),!0}if(this.phase==="IN"||this.phase==="OUT"){let a=this.track,o=n.ship?2:6,c=n.ship?4.5:25;for(let d=0;d<14;d++){let u=d*(n.ship?1:8),f=Math.abs(a.bend(this.s+u,o)),g=n.ship?3:3.4;c=Math.min(c,Math.sqrt(g/Math.max(f,1e-4)+2*2.2*u))}c=Math.min(c,Math.sqrt(2*1.6*Math.max(0,a.len-this.s)+.04)),this.v+=dt(c-this.v,-4*t,2.2*t),this.s+=this.v*t;let h=a.pos(this.s);return this.gam=0,this.pose(h[0],h[1],n.y+3,a.chi(this.s),0,dt(-a.bend(this.s,o)*this.v*this.v*.006,-.03,.03),t),this.s>=a.len-.15&&(this.v=0,this.phase==="IN"?this.rearm():(this.set("LINE"),e.say(n.ship?"\u5F48\u5C04\u5668\u5C31\u4F4D":"\u5C0D\u6B63\u8DD1\u9053"))),!0}if(this.phase==="REARM")return this._crew(t),this.t>=this.total&&(this.fresh=null,e.refill(),this.taxiOut()),!0;if(this.phase==="LINE")return i.thr=1,this.auto&&this.t>(n.ship?1.9:1)&&(i.burn+=(1-i.burn)*Math.min(1,4*t)),this.t>(n.ship?3.2:2)&&(this.auto?(this.s=0,this.v=0,this.set("TAKEOFF"),e.audio.play("burner_light",.8)):this.ready()),!0;if(this.phase==="TAKEOFF")return this._takeoff(t),!0;if(this.phase==="READY")return this._ready(t)}ready(){let t=this.site,e=this.G.player;this.s=0,this.v=0,this.gam=0,this.nose=0,this.set("READY"),this.G.setThrottle(0),e.thr=0,this.pose(t.launch[0],t.launch[1],t.y+3,t.launchChi,0,0,0),e.gear=1}_ready(t){let e=this.site,i=this.G,n=i.player,r=n.thr>=.85||n.abCmd,a=n.c.vrot*vn;e.ship&&(r&&!this.fired?(this.wait=(this.wait||0)+t,this.wait>.8&&(this.fired=!0,i.audio.play("burner_light",1),i.say("\u5F48\u5C04\uFF01"))):this.fired||(this.wait=0)),(e.ship?this.fired:n.thr>.05||this.v>0)&&(this.v+=(e.ship?a*a*1.12/(2*e.run):n.roll0())*t),this.v=Math.max(0,this.v),this.s+=this.v*t,this.v>a*.94&&(this.nose=dt(this.nose+(i.input.y>.1||this.v>a*1.12||e.ship&&this.s>e.run-12?.16:-.1)*t,0,.2));let o=Hn(e.launchChi);return this.pose(e.launch[0]+o[0]*this.s,e.launch[1]+o[1]*this.s,e.y+3,e.launchChi,this.nose,0,t),n.burn+=((r?1:0)-n.burn)*Math.min(1,4*t),!e.ship&&this.s>1240-e.launch[1]+120?(i.playerDown("\u885D\u51FA\u8DD1\u9053"),!0):((this.nose>.1&&this.v>=a*1.02||e.ship&&this.s>e.run+3)&&(this.fired=!1,this.wait=0,n.vd.set(n.f.x,.035,n.f.z).normalize(),n.speed=this.v/vn,n.scale=vn,n.path=0,this.set(null),i.airborne()),!0)}_takeoff(t){let e=this.site,i=this.G,n=i.player,r=n.c.vrot*vn,a=Hn(e.launchChi);n.burn+=(1-n.burn)*Math.min(1,4*t);let o=this.air||0;this.v+=(e.ship&&this.s<e.run?r*r*1.1/(2*e.run):o?7:(n.thr=1,n.abCmd=!0,n.roll0()))*t,this.s+=this.v*t,!this.air&&(e.ship?this.s>e.run:this.v>r*1.05)&&(this.air=.001,this.alt=0,this.gam=0);let l=e.ship?qe((this.s-e.run+6)/60):qe((this.v/r-.93)/.16);this.air?(this.air+=t,this.gam+=((e.ship?.13:.16)-this.gam)*Math.min(1,t*.9),this.alt+=this.v*Math.sin(this.gam)*t,e.ship&&this.air<1.2&&(this.alt-=1.2*t)):this.gam=0,this.pose(e.launch[0]+a[0]*this.s,e.launch[1]+a[1]*this.s,e.y+3+(this.alt||0),e.launchChi,l*.19,0,t),this.alt>170&&(this.air=0,this.alt=0,n.speed=Math.max(260,n.speed),n.scale=this.v/n.speed,this.G.setThrottle(1),this.set(null),i.airborne())}touch(){let t=this.G,e=t.player,i=this.site,n=[e.pos.x,-e.pos.z];this.p0=n,this.s=0,this.phase==="GUIDE"&&(this.v=e.speed*e.scale),this.gam=0,t.audio.play("tyre",1);for(let r=0;r<10;r++)t.world.puff(st(e.pos.x+(r&1?1.6:-1.6),i.y+.3,e.pos.z+2),st((Math.random()-.5)*6,2,8),1.6,[.8,.8,.8],.5,.5,3.5);i.ship?(this.dec=this.v*this.v/172,t.say("\u9264\u4F4F\u6514\u963B\u7D22")):(this.exit=[-520,120,700,1188].find(r=>r-80-n[1]>60&&(this.v**2-324)/(2*(r-80-n[1]))<5.2)??1188,this.dec=Math.min(8,Math.max(2.5,(this.v**2-324)/(2*Math.max(80,this.exit-80-n[1])))),t.say("\u8457\u9678")),e.thr=0,this.set("ROLL")}taxiIn(){let t=this.G.player,e=this.site,i=[t.pos.x,-t.pos.z];this.track=new ca(e.ship?vh(i,e.chi,e.spot,e.spotChi,9.5,1):Kd([i,[0,this.exit],[-180,this.exit],[-180,e.spot[1]],e.spot],42)),this.s=0,this.set("IN")}taxiOut(){let t=this.site,[e,i]=t.spot;this.track=new ca(t.ship?vh(t.spot,t.spotChi,t.launch,t.launchChi,9,.7):Kd([[e,i],[e-38,i],[e-38,i-36],[-180,i-36],[-180,120],[0,120],[0,205]],24)),this.s=0,this.v=0,this.set("OUT")}rearm(){let t=this.G,e=t.player,i=this.site,n=sr(e.key,t.role),r={1:[],"-1":[]};this.set("REARM"),t.say("\u5730\u52E4\u639B\u5F48\u3001\u52A0\u6CB9\u4E2D"),this.fresh=new Set,this.had={SRM:e.n.srm,LRM:e.n.lrm,ASM:e.n.asm};for(let l of["SRM","LRM","ASM"])for(let c=this.had[l];c<Math.min(e.max[l.toLowerCase()],(n[l]||[]).length);c++)r[n[l][c][0]>=0?1:-1].push({k:l,i:c,p:n[l][c],mesh:Rl[l==="ASM"?e.arm:l]});let a=Math.max(r[1].length,r[-1].length),o=dt(20/Math.max(1,a),2.3,4.2);this.work={jobs:r,cycle:o,total:Math.max(9,3+a*o+3.2),z:{1:0,"-1":0}},this.total=this.work.total,this.from={gun:e.n.gun,flare:e.n.flare,chaff:e.n.chaff,hp:e.hp}}_crew(){let t=this.G,e=t.player,i=this.work,n=dt((this.t-2)/Math.max(1,i.total-5),0,1);for(let r of["gun","flare","chaff"])e.n[r]=Math.round(this.from[r]+(e.max[r]-this.from[r])*n);e.hp=Math.max(e.hp,this.from.hp+(e.maxHp-this.from.hp)*n);for(let r of[1,-1])i.jobs[r].forEach((a,o)=>{!a.done&&this.t-2>=(o+.66)*i.cycle&&(a.done=!0,this.fresh.add(a.k+a.i),e.n[a.k.toLowerCase()]++,t.audio.play("reload",.6),t.say(`${{SRM:"AIM-9X",LRM:"AIM-120",ASM:Mi[e.arm]}[a.k]} \u639B\u8F09\u5B8C\u6210`))})}guide(){let t=this.site,e=this.G.player.pos,i=Hn(t.chi),n=e.x-t.touch[0],r=-e.z-t.touch[1],a=-(n*i[0]+r*i[1]);return{along:a,side:n*i[1]-r*i[0],high:e.y-3-t.y-a*Math.tan(t.glide)}}gates(){let t=this.site,e=Hn(t.chi),i=[];for(let n=700;n<=6500;n+=640){let r=24+n*.016;i.push({p:st(t.touch[0]-e[0]*n,t.y+3+n*Math.tan(t.glide),-(t.touch[1]-e[1]*n)),w:r,d:n})}return{o:i,r:st(e[1],0,e[0])}}};var Y_=["stabR","stabL","ailR","ailL","flapR","flapL","lefR","lefL","rudR","rudL","nozUR","nozUL","nozLR","nozLL"],jd=Y_.map(s=>({st:90,ai:110,fl:60,le:40,ru:110,no:60})[s.slice(0,2)]),$_={F22:[22,.55],F16:[20,1],F15:[30,0],F35:[28,.6],F18:[32,.4,!0]};function Qd(s,t,e){let[i,n,r]=s.stick||[0,0,0],a=e?1:dt(Math.sqrt(9300/Math.max(1,s.qd||9300)),.42,1),o=s.aoa||0,[l,c,h]=$_[s.key],d=s.gear,u=l*d,f=-20*a*i-(e?0:dt(o*.12,-2,4)),g=7*a*n,_=24*a*n,p=u*.45,m=e?2*d:dt(Math.max(12*d,1.25*o),0,25),v=26*a*r+(e?0:5*a*n),T=h&&d>.5?12*d:0,E=[f-g,f+g,p-_,p+_,u-_*c,u+_*c,m,m,v-T,v+T,0,0,0,0];if(s.c.tvc){let b=dt(-(s.tv||0)*57.3-7*a*i,-20,20),x=6*a*n,S=s.ab?3:-2;E[10]=b-x-S,E[11]=b+x-S,E[12]=b-x+S,E[13]=b+x+S}let w=s.surf??=E.slice();for(let b=0;b<14;b++)w[b]+=dt(dt(E[b],-32,40)-w[b],-jd[b]*t,jd[b]*t);return w}var Z_=st(),J_=st(),Mh=s=>(Math.random()-.5)*2*s,Ll=class{constructor(t){this.world=t,this.g=new he,t.scene.add(this.g),this.pool={},this.jbd=0}begin(){for(let t in this.pool)this.pool[t].n=0}end(){for(let t in this.pool)this.pool[t].forEach((e,i)=>e.visible=i<this.pool[t].n)}dispose(){this.world.scene.remove(this.g)}at(t,e,i,n,r=st()){let a=Math.cos(t.chi),o=Math.sin(t.chi);return r.set(t.x+e*a+n*o,t.y+i,-(t.n-e*o+n*a))}put(t,e,i,n,r,a=0,o=0){let l=this.pool[t]??=Object.assign([],{n:0}),c=l[l.n++];return c||(c=zn(t),l.push(c),this.g.add(c)),this.at(e,i,n,r,c.position),c.rotation.set(o,-(e.chi+a),0,"YXZ"),c}hose(t,e,i=.045){let n=this.pool.hose??=Object.assign([],{n:0}),r=n[n.n++];r||(r=new Qt(new ts(1,1,1,7).rotateX(Math.PI/2),new Ne({color:1513498,roughness:.7})),r.castShadow=!0,n.push(r),this.g.add(r)),r.position.copy(t).add(e).multiplyScalar(.5),r.scale.set(i,i,t.distanceTo(e)),r.lookAt(e)}marshal(t,e,i){this.put("CREW:yellow:"+(e<3?"up":(i*2.4|0)%2?"wave":"up2"),t,0,0,15.5,Math.PI)}rearm(t,e,i,n){let r=i-2,a=qe((i-(e.total-2.6))/2.4),o=n?"red":"olive",l=n?9.6:11.6;for(let c of[1,-1]){let h=e.jobs[c],d=r>=0?r/e.cycle|0:0,u=r>=0?r/e.cycle%1:0,f=r>=0?h[d]:null,g=l,_=1,p=e.z[c],m=0,v=0;if(this.put("TRAILER",t,c*(n?13.2:15.8),0,-1.5),f){g=Math.abs(f.p[0]),_=f.p[1]+3;let R=d?h[d-1].p[2]:f.p[2];m=u<.8?qe(u/.34):1-qe((u-.8)/.2),v=u<.7?qe((u-.34)/.26):1-qe((u-.7)/.12),p=u<.34?R+(f.p[2]-R)*m:f.p[2],e.z[c]=p}let T=l+(g-l)*m,E=.92+(_-.19-.92)*v,w=Math.asin(dt((E-.8)/2.45,-.5,.62)),b=-c*Math.PI/2,x=T+2.7+5*a;this.put("LOADER",t,c*x,0,p,b),this.put("LARM",t,c*(x-.25),.8,p,b,w);let S=c*(x-.25-2.45*Math.cos(w)),C=.8+2.45*Math.sin(w);this.put("LTABLE",t,S,C,p),f&&u<.66&&this.put(f.mesh,t,S,C+({AGM84:.27,AGM154:.32}[f.mesh]||.19),p),this.put(`CREW:${o}:${v>.5?"work":"stand"}`,t,c*(Math.max(g,1.2)+.9+2.6*(1-v)+6*a),0,p+1.9,b),this.put(`CREW:${o}:stand`,t,c*((n?11:13.6)+2*a),0,-3.6,b+.4)}if(this.put("CREW:yellow:stand",t,1.6+5*a,0,12.6,Math.PI),this.put(`CREW:${n?"brown":"olive"}:${i<e.total-3?"work":"stand"}`,t,-2.6-4*a,0,-4.4,Math.PI/2),n||this.put("TRUCK",t,-8.5,0,-14,70/57.3),a<.5&&i>.8){let c=[n?[-12,.1,-9]:[-6.8,.8,-11.6],[-3.6,.07,-6.2],[-2.3,.1,-4],[-1.7,1.35,-3.4]].map(h=>this.at(t,...h));for(let h=0;h<3;h++)this.hose(c[h],c[h+1])}}catapult(t,e,i,n,r,a){let o=i==="LINE"||i==="READY"||i==="TAKEOFF"&&n<1.6?1:0;if(this.jbd+=dt(o-this.jbd,-e/1.6,e/1.2),this.jbd>.01&&this.put("JBD",t,0,.05,-12,0,-52/57.3*qe(this.jbd)),i==="OUT")return;let l=i==="TAKEOFF"||r>.5;if(this.put("CREW:yellow:"+(l||i==="LINE"&&n>1.4?"point":"up"),t,-7.6,0,10.5,l?0:Math.PI/2),this.put("CREW:green:kneel",t,-5.4,0,3.6,Math.PI/2),r<a+60){for(let c=0;c<2;c++)if(Math.random()<e*45){let h=l?Math.max(0,r-45)+Math.random()*Math.min(48,r+3):Math.random()*14;h<a+3&&this.world.puff(this.at(t,Mh(.3),.1,h,Z_),J_.set(Mh(.8),1.6,Mh(.8)),1.7,[.9,.9,.92],.3,.4,2.8,0,.5)}}}};var si=256,tf="#04090a",yn="#46ff82",Mn="#1c683e",Dl="#5ad7ff",ti="#ffc83c",Sh="#ff463c",Gn="#e8f0f0",bh=24e3,Q1=st(),ua=class{constructor(t,e,i){this.world=t,this.key=e,this.eye=_e.eye[e];let n=this.g=new he;n.visible=!1,t.scene.add(n),this.in=new he,this.in.position.set(this.eye[0],this.eye[1],-this.eye[2]),n.add(this.in),this.pages=[0,1,2,3].map(()=>{let r=document.createElement("canvas");r.width=r.height=si;let a=new dn(r);return a.flipY=!1,a.colorSpace=De,a.generateMipmaps=!1,a.minFilter=Re,{x:r.getContext("2d"),t:a}}),this.n=0,this.w=0,this.fresh=!0,this.mats=[];for(let r of i.parts){let a=r.part>=10?new ki({map:this.pages[r.part-10].t,toneMapped:!1,side:Fe,fog:!1}):r.part===7?new Ne({map:i.print,roughness:.8,side:Fe}):r.part===2?new ki({color:12576980,transparent:!0,opacity:.055,depthWrite:!1,side:Fe,fog:!1}):new Ne({vertexColors:!0,roughness:.78,side:Fe});this.mats.push(a);let o=new Qt(r.geo,a);o.frustumCulled=!1,r.part===2&&(o.renderOrder=50),this.in.add(o)}}dispose(){this.world.scene.remove(this.g);for(let t of this.mats)t.dispose();for(let t of this.pages)t.t.dispose()}update(t,e,i){if(this.g.visible=e,!e){this.fresh=!0;return}let n=t.player;if(this.g.position.copy(n.pos),this.g.quaternion.copy(n.q),this.w-=i,!(!this.fresh&&this.w>0)){this.w=.05;for(let r of this.fresh?[0,1,2,3]:[this.n=(this.n+1)%4]){let a=this.pages[r],o=a.x;o.setTransform(1,0,0,1,0,0),o.fillStyle=tf,o.fillRect(0,0,si,si),o.lineWidth=1.5,this[["radar","stores","horizon","engine"][r]](o,t,n),a.t.needsUpdate=!0}this.fresh=!1}}text(t,e,i,n,r=yn,a=19,o="left"){t.font=`700 ${a}px ui-monospace, Menlo, Consolas, monospace`,t.textAlign=o,t.textBaseline="top",t.fillStyle=r,t.fillText(e,i,n)}line(t,e,i,...n){t.strokeStyle=e,t.lineWidth=i,t.beginPath();for(let r=0;r<n.length;r+=2)r?t.lineTo(n[r],n[r+1]):t.moveTo(n[r],n[r+1]);t.stroke()}radar(t,e,i){let o=Math.atan2(i.f.x,-i.f.z),l=Math.cos(o),c=Math.sin(o);t.strokeStyle=Mn;for(let u of[1/3,2/3,1])t.beginPath(),t.arc(128,176,150*u,0,7),t.stroke();for(let u of[-1.047,0,1.047])this.line(t,Mn,1.5,128,176,128+Math.sin(u)*150,176-Math.cos(u)*150);let h=u=>{let f=u.x-i.pos.x,g=i.pos.z-u.z;return[128+(f*l-g*c)/bh*150,176-(f*c+g*l)/bh*150]},d=([u,f])=>u>4&&u<si-4&&f>24&&f<si-4;for(let u of e.ships){let f=h(u.pos),g=u.radar.state;if(g==="SEARCH")continue;let _=g==="LOCK"?Sh:ti;t.strokeStyle=_,t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(...f,11e3/bh*150,0,7),t.stroke(),t.setLineDash([]),this.line(t,_,g==="LOCK"?3:1.5,...f,128,176)}for(let{h:u}of e.seen||[]){let f=h(u.pos);if(!d(f))continue;let g=u===e.target,_=Math.atan2(u.vd?.x??0,-(u.vd?.z??-1))-o;t.save(),t.translate(...f),t.rotate(_),t.fillStyle=g?ti:Sh,t.beginPath(),t.moveTo(0,-8),t.lineTo(5,6),t.lineTo(-5,6),t.fill(),t.restore(),g&&(t.strokeStyle=ti,t.lineWidth=2,t.strokeRect(f[0]-11,f[1]-11,22,22))}for(let u of e.missiles){let f=h(u.pos);d(f)&&(t.fillStyle=u.mine?Dl:"#ff78dc",t.beginPath(),t.arc(...f,3,0,7),t.fill())}t.fillStyle=Dl,t.beginPath(),t.moveTo(128,167),t.lineTo(134,184),t.lineTo(122,184),t.fill(),this.text(t,"TSD",8,5),this.text(t,"24KM",si-8,5,Mn,19,"right"),this.text(t,String((Math.round(o*57.3)+360)%360).padStart(3,"0"),128,5,Gn,19,"center"),e.target&&this.text(t,`TGT ${(e.target.pos.distanceTo(i.pos)/1e3).toFixed(1)}KM`,8,si-24,ti)}stores(t,e,i){let n=i.n,r=15.5,a=128,o=118,l=[[0,7.6],[.8,4.6],[1.5,1.8],[6,-2.4],[6,-3.6],[2.2,-3.6],[3.6,-6.4],[1,-5.6]],c=e.craft?.bay||0;this.text(t,"SMS",8,5),this.text(t,e.trip.phase==="REARM"?"LOADING":"RDY",si-8,5,e.trip.phase==="REARM"?ti:yn,19,"right"),t.strokeStyle=Mn,t.beginPath(),l.forEach(([d,u],f)=>t[f?"lineTo":"moveTo"](a+d*r,o-u*r*.84)),l.slice().reverse().forEach(([d,u])=>t.lineTo(a-d*r,o-u*r*.84)),t.closePath(),t.stroke();for(let d of _e.bays[this.key]||[]){let u=d.cut,f=a+u[0]*r,g=a+(u[0]+u[2]*Math.abs(u[4]))*r;t.strokeStyle=c>.01?ti:Mn,t.strokeRect(Math.min(f,g),o-u[6]*r*.84,Math.max(6,Math.abs(g-f)),(u[6]-u[5])*r*.84)}let h=this.st;for(let[d,u]of[["SRM",Dl],["LRM",yn],["ASM",ti]])(h[d]||[]).forEach((f,g)=>{let _=a+f[0]*r,p=o-f[2]*r*.84;g<n[d.toLowerCase()]?this.line(t,u,4,_,p-11,_,p+11):(t.strokeStyle=Mn,t.lineWidth=1,t.beginPath(),t.arc(_,p,3,0,7),t.stroke())});this.text(t,`9X ${n.srm}`,8,206,Dl),this.text(t,`120 ${n.lrm}`,74,206),this.text(t,`GUN ${n.gun}`,150,206,Gn),this.text(t,`FLR ${n.flare}`,8,230,ti),this.text(t,`CHF ${n.chaff}`,100,230,ti),i.max.asm&&this.text(t,`${i.arm==="JSOW"?154:84} ${n.asm}`,184,230,ti)}horizon(t,e,i){let n=Math.asin(Math.max(-1,Math.min(1,i.f.y)))*57.3,r=Math.atan2(-i.r.y,i.u.y),a=3.4;t.fillStyle="#1a4e8c",t.fillRect(0,0,si,si),t.save(),t.translate(128,122),t.rotate(-r),t.translate(0,n*a),t.fillStyle="#5c3e22",t.fillRect(-500,0,1e3,900),this.line(t,Gn,2,-400,0,400,0);for(let o=-80;o<=80;o+=10)if(o&&Math.abs(o-n)<26){let l=o%20?20:34;this.line(t,Gn,2,-l,-o*a,l,-o*a),o%20===0&&this.text(t,Math.abs(o),50,-o*a-8,Gn,15,"center")}t.restore(),this.line(t,ti,4,84,122,112,122,120,132,128,122,136,132,144,122,172,122),t.fillStyle=tf,t.fillRect(0,0,70,50),t.fillRect(186,0,70,50),t.fillRect(0,si-30,si,30),this.text(t,"KT",6,3,"#2f9a5e",15),this.text(t,Math.round(i.speed),6,22,Gn),this.text(t,"FT",192,3,"#2f9a5e",15),this.text(t,Math.round(i.pos.y*3.28084),190,22,Gn,18),this.text(t,"HDG "+String((Math.round(Math.atan2(i.f.x,-i.f.z)*57.3)+360)%360).padStart(3,"0"),6,si-25),this.text(t,`M${(i.speed/661.5).toFixed(2)}`,108,si-25),this.text(t,`G${i.gf.toFixed(1)}`,190,si-25,i.gf>7?ti:yn)}engine(t,e,i){let n=Math.max(0,i.hp/i.maxHp),r=Math.max(0,i.fuel/i.c.ab),a=(o,l,c,h)=>{t.lineWidth=9,t.strokeStyle=Mn,t.beginPath(),t.arc(o,88,44,2.356,7.069),t.stroke(),c>.01&&(t.strokeStyle=h,t.beginPath(),t.arc(o,88,44,2.356,2.356+4.712*Math.min(1,c)),t.stroke()),this.text(t,Math.round(c*100),o,74,Gn,30,"center"),this.text(t,l,o,124,h,19,"center")};this.text(t,"ENG",8,5),a(70,"THR",i.ab?1:i.thr,i.ab?ti:yn),a(186,"HULL",n,n>.5?yn:n>.25?ti:Sh),this.text(t,i.burn>.3?"AFTERBURNER":"DRY THRUST",128,158,i.burn>.3?ti:Mn,19,"center"),t.fillStyle=Mn,t.fillRect(48,184,160,8),t.fillStyle=r>.3?yn:ti,t.fillRect(48,184,160*r,8),this.text(t,`V/S ${Math.round(i.vd.y*i.speed*(i.scale??1)*101.27)} FPM`,128,204,yn,19,"center"),this.text(t,`AOA ${(i.aoa||0).toFixed(1)}`,128,228,yn,19,"center")}};var rr=[{id:"dogfight",name:"\u7A7A\u6230",text:"\u64CA\u843D\u4E09\u6CE2\u6575\u6A5F",jets:["F22","F16","F15"]},{id:"base",name:"\u7A7A\u8ECD\u57FA\u5730\u9632\u885B",text:"\u6514\u622A\u8F5F\u70B8\u6A5F\uFF0C\u4FDD\u4F4F\u6307\u63EE\u4E2D\u5FC3",jets:["F22","F16","F15"]},{id:"carrier",name:"\u822A\u6BCD\u6253\u64CA",text:"\u64CA\u6C89\u6575\u8266\uFF0C\u4FDD\u8B77\u822A\u6BCD",jets:["F35","F18"]}],Ie=st(),Vn=st(),ef=st(),nf=11e3,K_={F22:"F-22",F16:"F-16",F15:"F-15"},j_={air:[["\u52A0\u639B AIM-120","\u5BB9\u91CF +2\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>s.bonus.lrm+=2],["\u5F37\u5316\u6A5F\u9AD4","\u6700\u5927\u8010\u4E45 +20",s=>{s.bonus.hp+=20,s.player.maxHp+=20,s.player.hp+=20}],["\u5E72\u64FE\u5F48\u83A2\u8259","\u71B1\u7130\u5F48 +10\u3001\u5E72\u64FE\u7D72 +8\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>{s.bonus.flare+=10,s.bonus.chaff+=8}]],base:[["\u6436\u4FEE\u8A2D\u65BD","\u6240\u6709\u8A2D\u65BD\u6062\u5FA9 35%",s=>s.sites.forEach(t=>{t.hp>0&&(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.35))})],["\u5347\u7D1A\u9632\u7A7A\u98DB\u5F48","\u5C04\u7A0B +25%\uFF0C\u88DD\u586B\u5FEB 30%",s=>{s.sam.range*=1.25,s.sam.rate*=.7}],["\u52A0\u639B\u5F48\u85E5","AIM-120 +2\u3001AIM-9X +1\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>{s.bonus.lrm+=2,s.bonus.srm+=1}]]},Nl=class{constructor(t,e,i){this.world=t,this.audio=e,this.input=i,this.state="menu",this.stage=[],this.msgs=[],this.trip=new ha(this)}get playerSafe(){return this.trip.safe||this.dead>0}say(t,e=!1){this.msg={s:t,bad:e,t:e?3.5:3}}setThrottle(t){this.input.thr=t,this.player.thr=t}async load(t,e,i=()=>{}){let n=this.world,r=[...new Set([e,...t===0?["F22","F16","F15"]:["F22","F16","F15","B52","B1","B2"],...t===2?["DESTROYER","FRIGATE"]:[]])],a=0,o=r.length+3,l=c=>c.then(h=>(i(++a/o),h));await Promise.all([l(n.loadTerrain()),l(t===2?js("CARRIER"):fh("airbase").then(c=>this._air??=c)),l(t===2?fh("deck").then(c=>this._deck??=c):Promise.resolve()),_l(),vl(e),...r.map(c=>l(Promise.all([yl(c),c===e||c[0]==="B"?js(c).catch(()=>null):null])))]),n.clouds(),n.particles()}async begin(t,e,i="AIR"){this.clear(),this.role=Gi[e]?i:"AIR",this.shipState="SEARCH",this.shipK=0;let n=this.world;this.mi=t,this.key=e,this.mission=rr[t];let r=t===2;if(n.ocean=r,n.uni.uOcean.value=r?1:0,this.site=r?yh.ship():yh.base(_e.base_y),this.base=r?st(0,18,0):st(0,_e.base_y,0),r){let o=new he;for(let l of await js("CARRIER")){let c=new Qt(l.geo,l.mat);c.receiveShadow=!0,o.add(c)}o.add(this._deck),this.add(o)}else this.add(this._air);this.lamps=_e.lights[r?"deck":"airbase"].map(o=>({p:st(o[0],o[1],o[2]),c:[o[3]/255,o[4]/255,o[5]/255]}));let a=(o,l,c,h,d,u,f)=>Object.assign({k:o,name:l,pos:st(c,this.base.y+h,-d),hp:u,maxHp:u,r:f});this.sites=r?[Object.assign(a("command","\u822A\u6BCD",0,-4,40,260,60),{isShip:!0})]:t===1?[a("command","\u6307\u63EE\u4E2D\u5FC3",420,10,-290,140,52),a("runway","\u8DD1\u9053",0,0,0,180,210),a("radar","\u96F7\u9054\u7AD9",-520,14,360,100,42)]:[],this.sam={range:8200,rate:1,cd:[2,3],at:[st(-750,this.base.y+14,-520),st(780,this.base.y+14,460)]},this.jets=[],this.bombers=[],this.ships=[],this.bombs=[],this.missiles=[],this.bullets=[],this.decoys=[],this.bonus={lrm:0,srm:0,hp:0,flare:0,chaff:0},this.over=null,this.wrecks=[],this.sinking=[],this.low="",this.gearWant=void 0,this.score=0,this.kills=0,this.wave=0,this.lives=3,this.time=0,this.shotGap=8,this.gap=8,this.rest=0,this.target=null,this.lockT=0,this.locked=!1,this.msg=null,this.cut=0,this.shake=0,this.flash=0,this.hitMark=0,this.dead=0,this.upgrade=null,this.ciws=0,this.lowTold="",this.craft?.dispose(),this.craft=await n.aircraft(e,!0,!0,this.role),this.crew=new Ll(n),this.pit=new ua(n,e,await vl(e)),this.pit.st=sr(e,this.role),this.crafts=new Map,this.marks=new Map,this.newJet(!0),this.nextWave(),this.state="play",this.say(t===0?"\u7B2C 1 \u6CE2\uFF1A\u6514\u622A\u6575\u6A5F":r?"\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u5F48\u5C04\u8D77\u98DB":"\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u52A0\u901F\u5F8C\u628A\u6416\u687F\u5F80\u5F8C\u62C9\u8D77\u98DB")}add(t){this.world.scene.add(t),this.stage.push(t)}clear(){for(let t of this.stage)this.world.scene.remove(t);this.stage=[];for(let t of this.crafts?.values()||[])t.dispose();for(let t of this.marks?.values()||[])this.world.scene.remove(t);this.crew?.dispose(),this.crew=null,this.pit?.dispose(),this.pit=null,this.trip=new ha(this),this.bayT=this.bayK=0,this.craft?.dispose(),this.craft=null,this.crafts=new Map,this.marks=new Map,this.world.uni.uWake?.value.forEach(t=>t.w=0)}newJet(t){let e=this.player=new ir(this.key);if(e.maxHp=100+this.bonus.hp,e.hp=e.maxHp,this.refill(),e.abCmd=!1,this.input.ab=!1,this.dead=0,this.trip.phase=null,this.subs={},this.mi===0){let i=t?0:Ct(0,6.28);e.pos.set(t?0:Math.sin(i)*6e3,2600,t?6e3:Math.cos(i)*6e3),e.face(st(t?0:-Math.sin(i),0,t?-1:-Math.cos(i))),e.speed=480,this.setThrottle(.75)}else this.trip.ready()}refill(){let t=this.player,e=t.c,i=oa(this.key,this.role),n=this.bonus;t.arm=i.arm,t.max={srm:i.srm+n.srm,lrm:i.lrm+n.lrm,asm:i.asm,gun:500,flare:20+n.flare,chaff:16+n.chaff},t.n={...t.max},t.hp=t.maxHp,t.engine=1,this.subs={},t.fuel=e.ab,this.lowTold=""}swapReady(){let t=this.trip.phase;return this.state==="play"&&!this.over&&!this.dead&&(t==="REARM"||this.rest>0&&(!t||t==="GUIDE"))}async swap(t,e=this.role){(this.trip.phase!=="REARM"||!Gi[t])&&(e=this.role);let i=this.world,n=t===this.key,[r,a]=await Promise.all([i.aircraft(t,!0,!0,e),vl(t)]);if(!this.swapReady())return r.dispose(),!1;let o=this.player,l=new ir(t),c=this.trip.phase==="REARM";this.key=t,this.role=e,this.player=l;for(let g of["pos","q","vd"])l[g].copy(o[g]);l.axes();for(let g of["speed","scale","thr","abCmd","gear","burn","aoa","gf","stam","black","path","stick"])l[g]=o[g];let h=o.n,d=o.max,u=o.fuel/o.c.ab,f=o.hp/o.maxHp;if(l.maxHp=100+this.bonus.hp,this.refill(),c){for(let g in l.n)l.n[g]=0;if(n){l.hp=l.maxHp*f;for(let g of["gun","flare","chaff"])l.n[g]=Math.min(l.max[g],h[g])}}else{for(let g in l.n)l.n[g]=d[g]?Math.round(l.max[g]*h[g]/d[g]):0;l.hp=l.maxHp*f,l.fuel=l.c.ab*u}for(let g of this.missiles)g.target===o&&(g.target=l);return this.craft.dispose(),this.pit.dispose(),this.craft=r,this.pit=new ua(i,t,a),this.pit.st=sr(t,e),this.bayT=this.bayK=0,c&&this.trip.rearm(),this.cut=.35,this.say(n?`\u6539\u639B${El[e]}\u6B66\u5668`:`\u63DB\u4E58 ${l.c.name.split(" ")[0]}`),!0}airborne(){this.say("\u5347\u7A7A\uFF0C\u7531\u4F60\u64CD\u63A7"),this.input.showStick?.()}nextWave(){let t=++this.wave;if(this.mi===0){let c=2+t,h=["F22","F16","F15"],d=this.player;for(let u=0;u<c;u++){let f=6.283*u/c+Ct(-.4,.4),g=Ct(9e3,17e3),_=u<3?h[u]:Hi(["F16","F16","F15","F15","F22"]),p=this.enemy(_,st(d.pos.x+Math.sin(f)*g,dt(d.pos.y+Ct(-1e3,1800),1500,8500),d.pos.z+Math.cos(f)*g));p.face(Ie.copy(d.pos).sub(p.pos).applyAxisAngle(st(0,1,0),Ct(-1,1)).setY(0))}this.say(`\u7B2C ${t} \u6CE2\uFF1A\u6575\u6A5F ${c} \u67B6`);return}let e=t+1,i=["B52","B1","B2"],n=t===3?[...i,Hi(i)]:Array.from({length:e},()=>Hi(["B52","B52","B1","B1","B2"])),r=Ct(0,6.283),a=st(Math.sin(r),0,Math.cos(r)),o=st(a.z,0,-a.x),l=Ct(2e4,24e3)+t*900;n.forEach((c,h)=>{let d=a.clone().multiplyScalar(l).addScaledVector(o,(h-(e-1)/2)*Ct(900,1400)),u=new bl(c,d,this.base);u.pos.y=Ct(...u.c.alt),u.name=u.c.name,this.bombers.push(u)});for(let c=0;c<t;c++){let h=this.bombers[(c>>1)%this.bombers.length],d=c&1?1:-1,u=[d*(1050+(c>>1)*280),220+(c>>1)*180],f=this.enemy(Hi(["F16","F16","F15","F22"]),st().copy(h.pos).addScaledVector(st().crossVectors(h.vd,st(0,1,0)),u[0]).addScaledVector(h.vd,-u[1]).add(st(0,200,0)),h,u);f.face(h.vd),f.speed=h.speed+40}if(this.mi===2)for(let c=0;c<t;c++){let h=(32+c*25+Ct(-7,7))/57.3,d=16e3+t*2e3+c*1800,u=(c+t)%2?"DESTROYER":"FRIGATE",f=new er(u);f.pos.set(Math.sin(h)*d,0,-Math.cos(h)*d),f.face(Ie.copy(f.pos).negate()),f.hp=f.maxHp=u==="DESTROYER"?260:210,f.speed=18+2*t,f.isShip=f.big=!0,f.name=u==="DESTROYER"?"\u9A45\u9010\u8266":"\u5DE1\u9632\u8266",f.ssm=u==="DESTROYER"?4:3,f.sam=u==="DESTROYER"?6:4,f.cd=14,f.scd=6,f.radar=new Pl,this.ships.push(f)}this.say(`\u7B2C ${t} \u6CE2\uFF1A\u8F5F\u70B8\u6A5F ${e} \u67B6${this.mi===2?`\u3001\u6575\u8266 ${t} \u8258`:""}`,!0),this.audio.play("scramble_alarm",.5)}enemy(t,e,i,n){let r=new ir(t);r.pos.copy(e),r.speed=460,r.hp=r.maxHp=90,r.name=K_[t];let a={F22:[2,3],F16:[2,2],F15:[3,4]}[t];return r.n={srm:a[0],lrm:a[1],flare:6,chaff:5,gun:0},r.pilot=new Sl(r,i,n),this.jets.push(r),r}hostiles(){return[...this.bombers,...this.jets,...this.missiles.filter(t=>t.kind==="SSM")]}fire(t,e,i,n,r){let a=new aa(e,r||Ie.copy(t.pos).addScaledVector(t.u||st(0,1,0),-1.6),t.f,i,n);return e==="JSOW"?a.speed=t.speed:t.speed&&(a.speed=Math.max(a.speed*(e==="ASM"?1:.8),t.speed*(t.scale??1)+60)),this.missiles.push(a),this.audio.at(e==="JSOW"?"reload":"missile_launch",a.pos,1),a}shoot(t){let e=this.player,i=t.toLowerCase();if(this.trip.computer||this.trip.phase==="READY"||this.dead)return this.say("\u5347\u7A7A\u5F8C\u624D\u80FD\u767C\u5C04");if(!e.ready(i))return;if(t==="ASM"&&!e.max.asm)return this.say("\u6C92\u6709\u53CD\u8266\u6B66\u5668\uFF0C\u56DE\u822A\u6BCD\u53EF\u6539\u639B\u5236\u6D77",!0);if(!(e.n[i]>0))return this.say({SRM:"AIM-9X",LRM:"AIM-120",ASM:Mi[e.arm]}[t]+" \u5DF2\u7528\u5B8C\uFF0C\u8ACB\u8FD4\u822A\u88DC\u5F48",!0);let n=t==="ASM"?this.shipTarget():this.target;if(!n)return this.say(t==="ASM"?"\u524D\u65B9\u6C92\u6709\u6575\u8266":"\u6C92\u6709\u76EE\u6A19");let r=n.pos.distanceTo(e.pos),a={SRM:5e3,LRM:15e3,ASM:la(e)}[t];if(n.isShip&&t!=="ASM")return this.say(e.max.asm?`\u6253\u8239\u8ACB\u7528 ${Mi[e.arm]} \u6216\u6A5F\u7832`:"\u6253\u8239\u8ACB\u7528\u6A5F\u7832\uFF0C\u6216\u56DE\u822A\u6BCD\u6539\u639B\u5236\u6D77");if(t!=="ASM"&&!this.locked)return this.say("\u5C1A\u672A\u9396\u5B9A");if(r>a)return this.say(`\u8D85\u51FA\u5C04\u7A0B\uFF08${(r/1e3).toFixed(1)} / ${+(a/1e3).toFixed(1)} \u516C\u91CC\uFF09${t==="ASM"&&e.arm==="JSOW"?"\uFF0C\u722C\u9AD8\u6216\u52A0\u901F\u53EF\u4EE5\u6ED1\u66F4\u9060":""}`);if(t==="SRM"&&Ie.copy(n.pos).sub(e.pos).normalize().dot(e.f)<.35)return this.say("\u76EE\u6A19\u4E0D\u5728\u524D\u65B9");let o=Il(e.key,this.role)[t],l=o[Math.min(e.n[i],o.length)-1];nr[e.key].inside&&!(e.key==="F35"&&t==="SRM")&&(this.bayT=1.3),this.fire(e,t==="ASM"?e.arm:t,n,!0,st(l[0],l[1],-l[2]).applyQuaternion(e.q).add(e.pos)),e.n[i]--,e.cd[i]=t==="ASM"?2:.7,this.world.puff(e.pos,ef,.8,[.9,.9,.9],.5,2,7),this.say({SRM:"FOX 2",LRM:"FOX 3",ASM:`${Mi[e.arm]} ${e.arm==="JSOW"?"\u6295\u653E":"\u767C\u5C04"}`}[t])}shipTarget(){let t=this.player;if(this.target?.isShip)return this.target;let e=null,i=-9;for(let n of this.ships){let r=n.pos.distanceTo(t.pos),a=Ie.copy(n.pos).sub(t.pos).normalize().dot(t.f);r<38e3&&a>-.25&&a*.8-r/38e3>i&&(i=a*.8-r/38e3,e=n)}return e}bullet(t,e,i){let n=nr[t.key]?.gun||[0,0,5];this.bullets.push({p:st(n[0],n[1],-n[2]).applyQuaternion(t.q).add(t.pos),v:e.clone().multiplyScalar(1200).addScaledVector(t.vd,t.speed*t.scale*.5),life:1.7,mine:i})}gun(t){let e=this.player;this.gunT=Math.max(-.05,(this.gunT||0)-t);let i=this.input.gun&&e.n.gun>0&&!this.trip.computer&&!this.trip.phase?.includes("READY")&&!this.dead;if(this.audio.gun(i),this.firing=i,!!i)for(;this.gunT<=0;){this.gunT+=.045,e.n.gun--;let n=e.f.clone(),r=this.target;if(r&&r.pos.distanceTo(e.pos)<1700){let a=this.lead(r).sub(e.pos).normalize();a.dot(n)>.9982&&(n=a)}n.x+=Ct(-.0022,.0022),n.y+=Ct(-.0022,.0022),n.z+=Ct(-.0022,.0022),this.bullet(e,n.normalize(),!0)}}lead(t){let e=this.player,i=1200+e.speed*e.scale*.5,n=st().copy(t.pos);for(let r=0;r<3;r++)n.copy(t.pos).addScaledVector(t.vd,t.speed*(t.scale??1)*n.distanceTo(e.pos)/i);return n}decoy(t,e){for(let i=0;i<(e?1:2);i++)this.decoys.push({pos:t.pos.clone().addScaledVector(t.f,-6),v:st().copy(t.vd).multiplyScalar(t.speed*t.scale*.75).add(st(Ct(-25,25),Ct(-40,-10),Ct(-25,25))),life:e?3.5:4,chaff:e,puff:0});(t===this.player||t.pos.distanceTo(this.player.pos)<1500)&&this.audio.at("flare_0",t.pos,.8)}counter(){let t=this.player;if(this.dead||this.trip.computer||!t.ready("cm"))return;let e=this.missiles.filter(i=>!i.mine&&i.target===t);if(t.n.flare<=0&&t.n.chaff<=0)return this.say("\u5E72\u64FE\u5F48\u5DF2\u7528\u5B8C\uFF0C\u8ACB\u8FD4\u822A\u88DC\u7D66",!0);t.cd.cm=.5,t.n.flare>0&&(t.n.flare--,this.decoy(t,!1)),t.n.chaff>0&&(e.some(i=>i.kind==="LRM")||!e.length)&&(t.n.chaff--,this.decoy(t,!0))}dropBomb(t){let e=this.sites.filter(n=>n.hp>0);if(!e.length)return;let i=e.find(n=>n.k==="command")&&Math.random()<.5?e.find(n=>n.k==="command"):Hi(e);this.bombs.push({pos:t.pos.clone().add(st(0,-3,0)),v:t.vd.clone().multiplyScalar(t.speed*.72),T:i,dmg:t.c.dmg,life:26,q:new Me})}hurt(t,e,i,n){if(!(t.hp<=0)&&(t.hp=Math.max(0,t.hp-e),!t.k)){if(t===this.player){if(this.shake=Math.min(1,this.shake+e/45),this.flash=.5,t.hp<=0)return this.playerDown("\u4F60\u88AB\u64CA\u843D\u4E86");if(e>20&&Math.random()<.5){let r=Hi(["engine","radar"]);this.subs[r]||(this.subs[r]=1,r==="engine"&&(t.engine=.75),this.say(r==="engine"?"\u5F15\u64CE\u53D7\u640D\uFF0C\u63A8\u529B\u4E0B\u964D":"\u96F7\u9054\u53D7\u640D\uFF0C\u8DDD\u96E2\u7E2E\u77ED",!0))}return}if(n&&(this.hitMark=.25),t.hp<=0){let r=t.big?2.4:1.1;t.kind!=="SSM"&&(this.world.blast(t.pos,r,t.isShip),this.audio.at(t.pos.distanceTo(this.player.pos)<2500?"blast_kill":"blast_far_0",t.pos,1.2)),n&&(this.kills++,this.score+=t.isShip?900:t.big?600:t.kind?250:400,this.say(t.kind==="SSM"?"\u53CD\u8266\u98DB\u5F48\u5DF2\u6514\u622A":`\u64CA\u843D ${t.name||"\u76EE\u6A19"}`),t.isShip&&this.say(`\u64CA\u6C89${t.name}`)),!t.isShip&&!t.kind&&this.wrecks.push({pos:t.pos.clone(),v:st().copy(t.vd).multiplyScalar(t.speed*.6),q:t.q.clone(),t:7,c:this.crafts.get(t),s:Ct(-2,2)}),this.crafts.has(t)&&!t.isShip&&this.crafts.delete(t),t.isShip&&(t.sink=1,this.sinking.push(t))}}}wrecks=[];sinking=[];playerDown(t){if(this.dead)return;let e=this.player;e.hp=0,this.trip.phase=null,this.lives--,this.dead=4,this.world.blast(e.pos,1.5,!0),this.audio.play("crash",1),this.audio.engine(0,0),this.say(t,!0),this.lives<=0&&this.end(!1,"\u98DB\u6A5F\u5168\u6578\u640D\u5931")}end(t,e){this.over||(this.over={win:t,why:e,t:3.2},t&&(this.score+=this.sites.reduce((i,n)=>i+Math.max(0,n.hp/n.maxHp)*500,0)|0))}update(t){let e=this.world,i=this.player,n=this.input;this.time+=t,this.shotGap-=t;for(let r of["shake","flash","hitMark","cut"])this[r]=Math.max(0,this[r]-t);if(this.msg&&(this.msg.t-=t)<=0&&(this.msg=null),this.over&&!this.over.done&&(this.over.t-=t)<=0&&(this.over.done=!0,this.onEnd?.(this.over)),this.dead)this.dead-=t,this.dead<=0&&(this.lives>0?(this.newJet(),this.say(`\u5099\u7528\u6A5F\u51FA\u52D5\uFF0C\u5269 ${this.lives} \u67B6`)):this.dead=1);else{i.cooldown(t),i.thr=n.thr,n.ab&&!this.trip.phase?i.abCmd=!0:n.ab?i.abCmd=this.trip.phase==="READY"||this.trip.phase==="GUIDE":i.abCmd=!1,!this.trip.update(t)&&this.player===i&&this.fly(t);let a=this.trip.gear();i.gear+=dt(a-i.gear,-t/2.8,t/2.8),this.trip.ground&&(i.gear=1),a!==this.gearWant&&(this.gearWant!==void 0&&!this.trip.ground&&this.audio.play("gear",.7),this.gearWant=a),this.trip.computer||this.lowAmmo(),this.gun(t)}this.targets(t),this.enemies(t),this.shots(t),this.waves(t),this.draw(t)}fly(t){let e=this.player,i=this.input,n=this.site,r=this.trip.phase==="GUIDE",a=this.trip.g,o=r&&a.along<6500&&a.along>-1200&&Math.abs(a.side)<2500,l=e.pos.y-this.world.height(e.pos.x,e.pos.z);if(e.post=e.c.tvc&&e.ab&&Math.hypot(i.x,i.y)>.95&&!o&&l>700,i.expert)e.control(i.y,i.x,0,t);else{let d=e.margin(),u=o?.22:1.15,f=e.best()*(o?1:dt((d-1.1)/.8,.25,1)),g=i.y*u;d<1.7&&!o&&(g=Math.min(g,.5*(d-1.15)));let _=e.pos,p=Math.hypot(e.vd.x,e.vd.z)||1,m=e.speed*e.scale,v=e.pullOut(Math.max(2,Math.min(5,e.nmax))),T=l-v,E=-9,w=dt(l*.7,15,110);for(let C of r?[]:[1.5,3,5,8]){let R=this.world.height(_.x+e.vd.x*m*C,_.z+e.vd.z*m*C);C<4&&(T=Math.min(T,_.y-R-v)),E=Math.max(E,(R+w-_.y)/(m*p*C))}let b=!r&&(T<w&&e.vd.y<-.01||E>Math.max(0,e.vd.y)+.02);b?(g=Math.max(g,Math.atan(Math.max(.1,E))+.06),d<1.7&&(g=Math.min(g,Math.max(.03,.6*(d-1.1)))),f=e.best()):E>-.15&&!r&&(g=Math.max(g,E-.1));let x=dt((g-Math.asin(dt(e.vd.y,-1,1)))*(b?3:1.6),-.5*f,f),S=i.x*Math.min(o?.16:.62,f)*(b?.15:1);this.auto=b&&e.vd.y<.3,e.turn(S,x,t)}if(o){let d=dt(105+i.thr*300,105,420)+(i.ab?60:0),u=e.speed;e.physics(t),e.speed=u+dt(d-u,-20*t,10*t)}else e.physics(t);e.scale+=((o&&a.along<5200||e.pos.y-n.y<220&&Math.hypot(e.pos.x,e.pos.z)<5e3&&e.speed<330?.5144:1)-e.scale)*Math.min(1,t*.45),e.pos.y>12500&&(e.pos.y=12500,e.vd.y=Math.min(0,e.vd.y));let c=e.pos.y-3*e.gear,h=e.pos;if(this.agl=l,r&&e.gear>.95){if(n.ship){let[d,u]=n.lane(h);if(Math.abs(d)<13&&u>-92&&u<95&&c<=n.y+.05&&c>n.y-4){if(u<-1)return this.soft(5.5)?this.trip.touch():this.playerDown("\u8457\u8266\u592A\u91CD");h.y=n.y+3.05,e.vd.y=Math.max(0,e.vd.y),this.bolt||(this.bolt=1,this.say("\u6C92\u9264\u5230\uFF0C\u52A0\u6EFF\u6CB9\u9580\u91CD\u98DB",!0))}else c>n.y+30&&(this.bolt=0)}else if(Math.abs(h.x)<26&&-h.z>-1200&&-h.z<1e3&&c<=n.y)return this.soft(6.5)?this.trip.touch():this.playerDown("\u8457\u9678\u592A\u91CD")}if(n.ship){let[d,u]=n.lane(h);if(h.y<19.5&&Math.abs(h.x)<34&&-h.z>-124&&-h.z<208)return this.playerDown("\u649E\u4E0A\u822A\u6BCD")}if(h.y-(e.gear>.5?2.6:1)<this.world.height(h.x,h.z))return this.playerDown(this.world.ocean?"\u589C\u5165\u6D77\u9762":"\u649E\u4E0A\u5730\u9762");this.pull=!r&&e.vd.y<-.02&&l-e.pullOut(Math.min(6,e.nmax||5))<Math.max(60,-e.vd.y*e.speed*1.1)}soft(t){let e=this.player;return-e.vd.y*e.speed*e.scale<t&&Math.abs(e.r.y)<.3&&e.speed<215}lowAmmo(){let t=this.player,e=[];if(!this.trip.phase){for(let[i,n]of[["srm","AIM-9X"],["lrm","AIM-120"],["asm",Mi[t.arm]]])t.max[i]&&t.n[i]<t.max[i]&&t.n[i]<=(i==="asm"?0:1)&&e.push(`${n} ${t.n[i]?"\u5269 1 \u679A":"\u7528\u5B8C"}`);this.low=e.join("\u3001"),this.low&&this.low!==this.lowTold&&(this.lowTold=this.low,this.say(this.low+"\uFF0C\u53EF\u6309\u300C\u8FD4\u822A\u300D\u88DC\u5F48",!0))}}contacts(){let t=this.player,e=t.c.radar*(this.subs.radar?.6:1),i=[];for(let n of[...this.hostiles(),...this.ships]){let r=n.pos.distanceTo(t.pos);r>e*(n.isShip?1:dt(n.sig**.5,.6,1.1))||i.push({h:n,d:r,c:Ie.copy(n.pos).sub(t.pos).dot(t.f)/r})}return i}targets(t){let e=this.contacts();this.seen=e;let i=e.find(r=>r.h===this.target&&r.h.hp>0);if(!i||!this.manual&&i.c<-.05){let r=null,a=-9;for(let o of e){if(o.h.isShip&&this.hostiles().length)continue;let l=o.c*1.1-o.d/26e3+(o.h.kind==="SSM"?.15:0);l>a&&(a=l,r=o.h)}r!==this.target&&this.pickTarget(r),this.manual=!1}let n=e.find(r=>r.h===this.target);if(n&&!this.dead&&n.c>(n.d<5e3?.35:.2)&&n.d<38e3){let r=n.d<5e3?.55:1.15;this.lockT+=t,!this.locked&&this.lockT>=r&&(this.locked=!0,this.audio.play("lock_solid",.45))}else this.lockT=Math.max(0,this.lockT-t*2),this.lockT<=0&&(this.locked=!1)}pickTarget(t){this.target=t,this.lockT=0,this.locked=!1,t&&!this.trip.computer&&this.audio.play("lock_seeking",.3)}cycle(){let t=this.contacts().filter(i=>i.c>-.4).sort((i,n)=>i.d-n.d);if(!t.length)return this.say("\u96F7\u9054\u4E0A\u6C92\u6709\u76EE\u6A19");let e=t.findIndex(i=>i.h===this.target);this.pickTarget(t[(e+1)%t.length].h),this.manual=!0}enemies(t){let e=!1;for(let n of this.jets)n.pilot.update(this,t),e||=n.pilot.locking;this.beingLocked=e&&!this.playerSafe,this._shipRadars(t),this.shipState==="LOCK"&&(this.beingLocked=!0);for(let n of this.bombers)n.update(this,t);this.bombers=this.bombers.filter(n=>n.hp>0&&!n.away),this.jets=this.jets.filter(n=>n.hp>0);let i=this.player;for(let n of this.ships){let r=n.pos.length();if(r>9e3&&n.pos.addScaledVector(n.vd,n.speed*t),n.cd-=t,n.scd-=t,r<26e3&&n.cd<=0&&n.ssm>0){n.ssm--,n.cd=16;let o=this.fire(n,"SSM",this.sites[0],!1,n.pos.clone().add(st(0,16,0)));o.speed=240,o.name="\u53CD\u8266\u98DB\u5F48",this.say("\u6575\u8266\u767C\u5C04\u53CD\u8266\u98DB\u5F48\uFF0C\u64CA\u843D\u5B83",!0)}if(i.pos.distanceTo(n.pos)<nf&&n.radar.ready&&n.scd<=0&&n.sam>0&&!this.playerSafe&&this.shotGap<=0){n.sam--,n.scd=9,this.shotGap=this.gap;let o=this.fire(n,"LRM",i,!1,n.pos.clone().add(st(0,18,0)));o.f.copy(i.pos).sub(n.pos).normalize(),o.speed=400,o.guide=n}}if(this.ships=this.ships.filter(n=>n.hp>0),this.mi===1&&this.sam.cd.forEach((n,r)=>{if(this.sam.cd[r]-=t,this.sam.cd[r]>0)return;let a=null,o=this.sam.range;for(let l of this.bombers){let c=l.pos.distanceTo(this.sam.at[r]);c<o&&(o=c,a=l)}if(a){this.sam.cd[r]=Ct(4.8,6)*this.sam.rate;let l=new aa("LRM",this.sam.at[r],Ie.copy(a.pos).sub(this.sam.at[r]),a,!1);l.dmg=62,l.friend=!0,l.range=this.sam.range*1.12,l.speed=420,this.missiles.push(l),this.audio.at("missile_launch",l.pos,1)}}),this.ciws-=t,this.ciws<=0){let n=this.mi===2?this.missiles.find(r=>r.kind==="SSM"&&r.pos.distanceTo(this.base)<1800):null;if(n)this.ciws=1,this.ciwsAt=n,Math.random()<.12&&this.hurt(n,9,"CIWS");else{let r=this.bombs.find(a=>a.pos.distanceTo(this.base)<1750);r&&(this.ciws=Ct(1.25,1.75),Math.random()<.7&&(r.life=0,this.world.blast(r.pos,.5)))}}}_shipRadars(t){let e=null,i=this.player,n=this.shipState;for(let r of this.ships)r.radar.update(t,r,i,!this.playerSafe&&!this.trip.ground&&i.hp>0,this.decoys,nf,this.bayK||0),(!e||r.radar.k>e.radar.k)&&(e=r);this.shipState=e?.radar.state||"SEARCH",this.shipK=e?.radar.k||0,this.shipState==="LOCK"&&n!=="LOCK"&&this.audio.play("enemy_lock",.6);for(let r of this.missiles)r.guide&&!r.lost&&(r.dark=r.guide.hp>0&&r.guide.radar.k>=1?0:(r.dark||0)+t,r.dark>1.2&&(r.lost=!0))}shots(t){let e=this.world,i=this.player,n=this.world.cam.position;for(let a of this.decoys)a.life-=t,a.pos.addScaledVector(a.v,t),a.v.y-=9.8*t,a.v.multiplyScalar(1-.5*t),a.chaff?a.puff||(a.puff=1,e.puff(a.pos,Ie.copy(a.v).multiplyScalar(.2),3,[.8,.82,.85],.35,2,12)):(a.puff-=t,a.puff<=0&&(a.puff=.06,e.puff(a.pos,Ie.set(Ct(-4,4),Ct(-4,4),Ct(-4,4)),1.4,[.85,.85,.85],.4,1,4.5)),e.glow(a.pos,1.6*Math.min(1,a.life),3,2.3,1.3,7));this.decoys=this.decoys.filter(a=>a.life>0);for(let a of this.missiles){let o=Vn.copy(a.pos),l=a.step(t,this.decoys),c=a.pos.distanceTo(o);if(l==="miss"&&(a.target===i||a.pos.distanceTo(i.pos)<300)&&this.audio.at("missile_pass",a.pos,.8),a.age<a.tm){let h=9+(e.q.puffs<1500?9:0);if(a.trail=(a.trail||0)+c,a.kind!=="SSM"&&a.pos.distanceTo(n)<16e3)for(;a.trail>h;)a.trail-=h,e.puff(Ie.copy(a.pos).addScaledVector(a.f,-a.trail-2),Vn.set(Ct(-2,2),Ct(-1,2),Ct(-2,2)),a.age<a.tb?5.5:3.6,[.9,.9,.92],.5,1.3,5.5);e.glow(Ie.copy(a.pos).addScaledVector(a.f,-2),.9,3.2,2,1,3)}if(l==="hit"){let h=a.target;e.blast(a.pos,h.isShip?2:.7),this.audio.at(a.pos.distanceTo(i.pos)<2500?"blast_near_0":"blast_far_0",a.pos,1),h===i?this.playerSafe||this.hurt(i,a.kind==="SRM"?34:42,a.kind):this.hurt(h,a.dmg,a.kind,a.mine),h.k==="command"&&h.hp>0&&this.say(`${h.name}\u88AB\u64CA\u4E2D`,!0),a.dead=1}else l==="shot"?(e.blast(a.pos,.8),a.dead=1):l?a.dead=1:a.pos.y<e.height(a.pos.x,a.pos.z)&&(e.blast(a.pos,.6,!0),a.dead=1)}this.missiles=this.missiles.filter(a=>!a.dead),this.incoming=this.missiles.filter(a=>!a.mine&&!a.friend&&a.target===i&&!a.lost&&!a.decoy);let r=this.hostiles().concat(this.ships);for(let a of this.bullets){let o=Vn.copy(a.p);a.p.addScaledVector(a.v,t),a.life-=t;let l=Ie.copy(a.p).sub(o),c=l.length();l.divideScalar(c);let h=(d,u)=>{let f=dt(st().copy(d.pos).sub(o).dot(l),0,c);return st().copy(o).addScaledVector(l,f).distanceTo(d.pos)<u};if(a.mine){for(let d of r)if(d.hp>0&&h(d,d.isShip?45:d.big?21:d.kind?9:11)){this.hurt(d,d.isShip?12:18,"GUN",!0),e.puff(a.p,ef,.25,[1.6,1.1,.6],1,1.5,3,1.5,0),a.life=0;break}}else!this.playerSafe&&i.hp>0&&h(i,7)&&(this.hurt(i,4,"GUN"),a.life=0);a.p.y<e.height(a.p.x,a.p.z)&&(a.life=0),e.glow(a.p,.16,(a.mine,2.6),a.mine?1.7:.9,.5,1.5,st().copy(a.p).addScaledVector(a.v,-.013))}this.bullets=this.bullets.filter(a=>a.life>0);for(let a of this.bombs){a.life-=t;let o=a.T.pos,l=o.x-a.pos.x,c=o.z-a.pos.z,h=Math.hypot(l,c)||1,d=Math.max(120,Math.hypot(a.v.x,a.v.z)),u=Math.max(1,(a.pos.y-o.y)/Math.max(60,-a.v.y+200));a.v.x+=(l/h*Math.min(d,h/u*1.2)-a.v.x)*Math.min(1,.6*t),a.v.z+=(c/h*Math.min(d,h/u*1.2)-a.v.z)*Math.min(1,.6*t),a.v.y-=40*t,a.pos.addScaledVector(a.v,t),a.q.setFromUnitVectors(Ie.set(0,0,-1),Vn.copy(a.v).normalize()),a.life>0&&a.pos.y<=o.y+6&&(a.life=0,e.blast(a.pos,2.2,!0),this.audio.at("blast_far_0",a.pos,1.3),h<a.T.r+90&&a.T.hp>0&&(a.T.hp=Math.max(0,a.T.hp-a.dmg),this.say(`${a.T.name}\u88AB\u70B8\u4E2D`,!0)))}this.bombs=this.bombs.filter(a=>a.life>0);for(let a of this.sites){let o=a.hp/a.maxHp;o<.7&&Math.random()<t*(o<.35?5:2.5)&&e.puff(Ie.copy(a.pos).add(Vn.set(Ct(-12,12),4,Ct(-12,12))),Vn.set(Ct(-3,3)+5,Ct(9,16),Ct(-3,3)),7,[.09,.09,.09],.7,6,34,.5,.1)}}waves(t){if(this.over)return;if(this.sites[0]&&this.sites[0].hp<=0)return this.world.blast(this.sites[0].pos,4,!0),this.end(!1,`${this.sites[0].name}\u88AB\u6467\u6BC0`);if(!(this.mi===0?!this.jets.length:!this.bombers.length&&!this.bombs.length&&!this.ships.length&&!this.missiles.some(i=>i.kind==="SSM"))){this.rest=0;return}if(this.jets.length){for(let i of this.jets)this.crafts.get(i)?.dispose(),this.crafts.delete(i);this.jets=[]}if(this.wave>=3)return this.end(!0,"\u4EFB\u52D9\u5B8C\u6210");this.rest||(this.rest=9,this.player.hp=Math.min(this.player.maxHp,this.player.hp+40),this.upgrade=j_[this.mi?"base":"air"],this.say(`\u7B2C ${this.wave} \u6CE2\u6E05\u7A7A\uFF0C\u9078\u4E00\u9805\u5347\u7D1A`),this.onUpgrade?.(this.upgrade)),!(this.upgrade||this.mi===0&&this.trip.phase)&&(this.rest-=t)<=0&&this.nextWave()}choose(t){this.upgrade?.[t][2](this),this.upgrade=null}draw(t){let e=this.world,i=this.player,n=new Set([...this.jets,...this.bombers,...this.ships,...this.sinking]);for(let h of n){let d=this.crafts.get(h);if(d===void 0){this.crafts.set(h,null);let u=this.crafts;e.aircraft(h.key,!!h.big&&!h.isShip).then(f=>{u===this.crafts&&n.has(h)&&(h.hp>0||h.isShip)?u.set(h,f):f.dispose()})}else d&&d.update(h.pos,h.q,{burn:h.burn||0});h.big&&h.isShip||h.ab&&e.glow(Ie.copy(h.pos).addScaledVector(h.f,-8),.6,2,1.1,.7,1.6)}for(let[h,d]of this.crafts)n.has(h)||(d?.dispose(),this.crafts.delete(h));for(let h of this.wrecks)h.t-=t,h.v.y-=30*t,h.pos.addScaledVector(h.v,t),h.q.multiply(new Me().setFromAxisAngle(Ie.set(.3,.1,1).normalize(),h.s*t)),h.c?.update(h.pos,h.q),Math.random()<t*28&&e.puff(h.pos,Ie.set(Ct(-4,4),4,Ct(-4,4)),3.5,[1,.5,.2],.8,3,15,.8),h.pos.y<e.height(h.pos.x,h.pos.z)&&(e.blast(h.pos,1.3,!0),h.t=0),h.t<=0&&h.c?.dispose();this.wrecks=this.wrecks.filter(h=>h.t>0);for(let h of this.sinking)h.sink+=t,h.pos.y-=t*.9,h.q.multiply(new Me().setFromAxisAngle(Ie.set(0,0,1),t*.012)),Math.random()<t*9&&e.puff(Ie.copy(h.pos).add(Vn.set(Ct(-30,30),22,Ct(-30,30))),Vn.set(6,14,0),7,[.2,.15,.12],.75,9,45,.6,.1);this.sinking=this.sinking.filter(h=>h.sink<36);let r=new Set([...this.missiles,...this.bombs]);for(let h of r){let d=this.marks.get(h);d||(d=Cl(h.kind||"BOMB",!0),e.scene.add(d),this.marks.set(h,d)),d.position.copy(h.pos),d.quaternion.copy(h.q),d.userData.wing&&(d.userData.wing.visible=h.age>.5)}for(let[h,d]of this.marks)r.has(h)||(e.scene.remove(d),this.marks.delete(h));if(this.mi===2){let h=e.uni.uWake.value;this.ships.slice(0,3).forEach((d,u)=>h[u].set(d.pos.x,d.pos.z,Math.atan2(d.vd.x,-d.vd.z),150));for(let d=this.ships.length;d<3;d++)h[d].w=0;h[3].set(0,-42,0,320)}if(this.craft.g.visible=!this.dead,!this.dead){this.craft.update(i.pos,i.q,{gear:i.gear,burn:i.burn,thr:i.thr,surf:Qd(i,t,this.trip.ground),inside:this.inside,eye:this.pit?.eye});let h=this.trip,d=h.phase==="REARM",u=d?h.had:{SRM:i.n.srm,LRM:i.n.lrm,ASM:i.n.asm};this.craft.setStores(u,d?h.fresh:null),this.bayT=Math.max(0,(this.bayT||0)-t),this.bayK=dt((this.bayK||0)+(this.bayT>0||d&&h.t<h.total-2.6?t/.38:-t/.54),0,1),this.craft.setBay(this.bayK,u,d?h.fresh:null)}if(this.pit?.update(this,!!this.inside&&!this.dead,t),this.people(t),this.firing){let h=nr[i.key].gun,d=Ie.set(h[0],h[1],-h[2]-1).applyQuaternion(i.q).add(i.pos);e.glow(d,.5+Math.random()*.4,3,2,.9)}if(this.trip.phase){let h=e.cam.position,d=this.site;if(h.distanceTo(this.base)<9e3)for(let u of this.lamps)e.glow(u.p,.22,u.c[0]*1.3,u.c[1]*1.3,u.c[2]*1.3,1.1)}let a=this.trip,o=this.site,l=a.phase==="ROLL",c=this.craft&&!this.dead&&o.ship?this.craft.setHook(a.phase?a.hook:0,l?Math.asin(1.9/2.6):9):null;if(c&&l&&a.hook>.02){let h=c.applyQuaternion(i.q).add(i.pos),d=[-15,15].map(f=>{let g=o.at(f,o.wire);return st(g[0],o.y+.16,-g[1])}),[,u]=o.lane(h);u>o.wire&&(h.y=Math.max(h.y,o.y+.16),this.bar(1,d[0],h,.035,2105893),this.bar(2,d[1],h,.035,2105893),a.v>8&&e.glow(h,.16,3,1.9,.8))}for(let h=0;h<3;h++)this.bars?.[h]&&(this.bars[h].visible=this.bars[h].userData.t===this.time)}people(t){let e=this.crew,i=this.trip,n=this.site;if(!e)return;e.begin();let r=n.y,a={x:n.spot?.[0],n:n.spot?.[1],y:r,chi:n.spotChi},o={x:n.launch?.[0],n:n.launch?.[1],y:r,chi:n.launchChi};i.phase&&!this.dead?(i.phase==="REARM"?e.rearm(a,i.work,i.t,n.ship):i.phase==="IN"&&i.track.len-i.s<60&&e.marshal(a,i.track.len-i.s,i.t),n.ship&&["OUT","LINE","READY","TAKEOFF"].includes(i.phase)&&e.catapult(o,t,i.phase,i.t,i.phase==="OUT"||i.phase==="LINE"?0:i.s,n.run)):e.jbd=0,e.end()}bar(t,e,i,n,r){this.bars??=[];let a=this.bars[t];a||(a=this.bars[t]=new Qt(new ts(1,1,1,6).rotateX(Math.PI/2),new Ne({color:r,roughness:.5})),this.world.scene.add(a)),a.position.copy(e).add(i).multiplyScalar(.5),a.scale.set(n,n,e.distanceTo(i)),a.lookAt(i),a.visible=!0,a.userData.t=this.time}};var ci="#8dffb9",ri="#ffc65c",hi="#ff6257",sn="rgba(170,255,205,.82)",Fl=st(),Q_='B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif',Ul=class{constructor(t){this.c=t,this.x=t.getContext("2d")}resize(t,e,i){this.w=t,this.h=e,this.safe=i;let n=Math.min(2,devicePixelRatio||1);this.c.width=t*n,this.c.height=e*n,this.x.setTransform(n,0,0,n,0,0)}clear(){this.x.clearRect(0,0,this.w,this.h)}spot(t,e){return Fl.copy(t).project(e),{x:(Fl.x*.5+.5)*this.w,y:(.5-Fl.y*.5)*this.h,back:Fl.z>1}}text(t,e,i,n=13,r=ci,a="center",o=700){let l=this.x;l.font=`${o} ${n}px ${Q_}`,l.textAlign=a,l.textBaseline="middle";let c=l.lineWidth,h=l.strokeStyle;l.lineJoin="round",l.lineWidth=2.4,l.strokeStyle="rgba(4,12,18,.45)",l.strokeText(t,e,i),l.fillStyle=r,l.fillText(t,e,i),l.lineWidth=c,l.strokeStyle=h}line(...t){let e=this.x;e.beginPath();for(let i=0;i<t.length;i+=2)i?e.lineTo(t[i],t[i+1]):e.moveTo(t[i],t[i+1]);e.stroke()}draw(t,e){this.my=this.w<780&&t.sites.length>1?104+this.safe.t:Math.max(this.h*.165,58+this.safe.t),this.clear();let i=this.x,{w:n,h:r,safe:a}=this,o=t.player,l=n/2;if(i.lineWidth=1.6,i.strokeStyle=ci,t.dead){this._msg(t,l);return}let c=t.trip.computer;if(!c){let p=this.spot(st().copy(o.pos).addScaledVector(o.f,4e3),e),m=this.spot(st().copy(o.pos).addScaledVector(o.vd,4e3),e);m.back||(i.beginPath(),i.arc(m.x,m.y,6,0,7),i.stroke(),this.line(m.x-14,m.y,m.x-6,m.y),this.line(m.x+6,m.y,m.x+14,m.y),this.line(m.x,m.y-6,m.x,m.y-11)),p.back||(i.strokeStyle=sn,this.line(p.x-7,p.y,p.x+7,p.y),this.line(p.x,p.y-7,p.x,p.y+7));let v=st(o.f.x,0,o.f.z).normalize(),T=st(-v.z,0,v.x);i.strokeStyle=sn,i.save(),i.beginPath(),i.rect(l-130,r*.16,260,r*(t.inside?.42:.62)),i.clip();for(let E of[-60,-40,-20,0,20,40,60]){let w=E/57.3,b=st().copy(o.pos).addScaledVector(v,4e3*Math.cos(w));b.y+=4e3*Math.sin(w);let x=E?420:900,S=this.spot(st().copy(b).addScaledVector(T,-x),e),C=this.spot(st().copy(b).addScaledVector(T,x),e);if(S.back||C.back)continue;let R=(C.x-S.x)*.3,D=(C.y-S.y)*.3;i.setLineDash(E<0?[5,4]:[]),this.line(S.x,S.y,S.x+R,S.y+D),this.line(C.x,C.y,C.x-R,C.y-D),E&&this.text(Math.abs(E),S.x-10,S.y,10,sn)}i.setLineDash([]),i.restore(),i.strokeStyle=ci}let h=l-(c?70:Math.min(170,n*.2)),d=l+(c?70:Math.min(170,n*.2)),u=c?r-a.b-34:r*.47,f=Math.round(o.speed),g=Math.max(0,Math.round(o.pos.y-(t.trip.phase?t.site.y+3:0)));i.lineWidth=1.2,i.strokeStyle=sn,i.fillStyle="rgba(10,18,20,.28)";for(let[p,m]of[[h,54],[d,70]])i.fillRect(p-m/2,u-13,m,25),i.strokeRect(p-m/2,u-13,m,25);if(i.lineWidth=1.6,i.strokeStyle=ci,!c&&!t.trip.ground){let p=dt((o.ps||0)/150,-1,1)*26,m=h+36,v=p<-7?ri:ci;i.strokeStyle=sn,this.line(m-4,u,m+4,u),Math.abs(p)>1.5&&(i.strokeStyle=i.fillStyle=v,i.lineWidth=2.5,this.line(m,u,m,u-p),i.beginPath(),i.moveTo(m,u-p-Math.sign(p)*7),i.lineTo(m-5,u-p),i.lineTo(m+5,u-p),i.fill(),i.lineWidth=1.6),i.strokeStyle=ci}if(this.text(f,h,u,18,o.lim==="STALL"?hi:ci,"center",700),this.text("\u7BC0",h,u+21,10,sn),this.text(g.toLocaleString(),d,u,18,t.pull?hi:ci,"center",700),this.text(t.trip.phase?"\u516C\u5C3A\uFF08\u96E2\u8DD1\u9053\uFF09".replace("\u8DD1\u9053",t.site.ship?"\u7532\u677F":"\u8DD1\u9053"):"\u516C\u5C3A",d,u+21,10,sn),!c){o.lim==="STALL"?Math.floor(t.time*5)%2&&this.text("\u5931\u901F\uFF0C\u653E\u9B06\u6416\u687F\u4E26\u52A0\u901F",l,r*.62,17,hi,"center",700):o.lim&&this.text(o.lim==="G"?"G \u529B\u4E0A\u9650":"\u653B\u89D2\u4E0A\u9650",h,u+52,10,ri),t.auto&&this.text("\u81EA\u52D5\u62C9\u8D77",l,r*.62,14,ri,"center",700),this.text(`${o.gf.toFixed(1)} G`,h,u+37,11,o.gf>7?ri:sn);let p=(Math.round(Math.atan2(o.vd.x,-o.vd.z)*57.3)+360)%360;this.text(String(p).padStart(3,"0")+"\xB0",d,u+37,11,sn)}if(this._radar(t,a),t.trip.phase==="GUIDE"&&this._gates(t,e,l),!c){for(let p of t.seen||[])if(p.h!==t.target&&p.d<4e4){let m=this.spot(p.h.pos,e);m.back||(i.strokeStyle=p.h.kind?hi:ri,i.globalAlpha=.75,i.beginPath(),i.moveTo(m.x,m.y-14),i.lineTo(m.x-5,m.y-21),i.lineTo(m.x+5,m.y-21),i.closePath(),i.stroke(),i.globalAlpha=1)}this._target(t,e,l)}if(t.hitMark>0){i.strokeStyle="#fff";let p=t.aim||{x:l,y:r*.4};for(let[m,v]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(p.x+m*7,p.y+v*7,p.x+m*14,p.y+v*14)}t.pull&&!t.auto&&o.lim!=="STALL"&&this.text("\u62C9\u8D77",l,r*.62,26,hi,"center",800);let _=t.incoming||[];if(_.length&&!t.playerSafe){let p=Math.min(..._.map(m=>m.pos.distanceTo(o.pos)));Math.floor(t.time*5)%2&&this.text(`\u98DB\u5F48\u4F86\u8972 ${(p/1e3).toFixed(1)} \u516C\u91CC\uFF0C\u653E\u5E72\u64FE\u5F48\u4E26\u6025\u8F49`,l,this.my+25,15,hi,"center",800),i.fillStyle=hi;for(let m of _){let v=st().copy(m.pos).sub(o.pos),T=Math.atan2(v.dot(o.r),v.dot(o.f)),E=l+Math.sin(T)*r*.3,w=r*.47-Math.cos(T)*r*.3;i.save(),i.translate(E,w),i.rotate(T),i.beginPath(),i.moveTo(0,-9),i.lineTo(-7,6),i.lineTo(7,6),i.fill(),i.restore()}}else t.shipState==="LOCK"?this.text("\u6575\u8266\u96F7\u9054\u9396\u5B9A\uFF0C\u8CBC\u6D77\u98DB\uFF0C\u6216\u5074\u98DB\u653E\u5E72\u64FE\u5F48",l,this.my+25,14,hi,"center",800):t.beingLocked?this.text("\u88AB\u6575\u65B9\u96F7\u9054\u9396\u5B9A",l,this.my+25,13,ri):t.shipState==="TRACK"&&this.text(`\u6575\u8266\u96F7\u9054\u8FFD\u8E64\u4E2D ${Math.round(t.shipK*100)}%`,l,this.my+25,13,ri);if(this._status(t,a),this._msg(t,l),o.black>.02){let p=i.createRadialGradient(l,r/2,r*.2*(1-o.black),l,r/2,r*(1.1-o.black*.6));p.addColorStop(0,`rgba(0,0,0,${Math.max(0,o.black-.5)})`),p.addColorStop(1,`rgba(0,0,0,${Math.min(1,o.black*1.6)})`),i.fillStyle=p,i.fillRect(0,0,n,r)}t.flash>0&&(i.fillStyle=`rgba(220,40,30,${t.flash*.5})`,i.fillRect(0,0,n,r))}_target(t,e,i){let n=t.target,r=this.x,a=t.player,{w:o,h:l}=this;if(t.aim=null,!n)return;let c=n.pos.distanceTo(a.pos),h=this.spot(n.pos,e),d=t.locked?hi:ci,u=(c/1e3).toFixed(1)+" \u516C\u91CC";if(r.strokeStyle=d,h.back||h.x<40||h.x>o-40||h.y<30||h.y>l-30){let _=st().copy(n.pos).sub(a.pos).applyQuaternion(e.quaternion.clone().invert()),p=Math.atan2(_.x,_.y),m=i+Math.sin(p)*Math.min(o*.35,270),v=l*.47-Math.cos(p)*l*.29;r.save(),r.translate(m,v),r.rotate(p),r.fillStyle=d,r.beginPath(),r.moveTo(0,-11),r.lineTo(-7,5),r.lineTo(0,1),r.lineTo(7,5),r.fill(),r.restore(),this.text(`${n.name||"\u76EE\u6A19"} ${u}`,m,v+(v>l*.5?-18:20),11,d);return}let f=15;t.locked&&(r.beginPath(),r.moveTo(h.x,h.y-f-3),r.lineTo(h.x+f+3,h.y),r.lineTo(h.x,h.y+f+3),r.lineTo(h.x-f-3,h.y),r.closePath(),r.stroke());for(let[_,p]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(h.x+_*f,h.y+p*(f-7),h.x+_*f,h.y+p*f,h.x+_*(f-7),h.y+p*f);this.text(`${n.name||"\u76EE\u6A19"}\u3000${u}`,h.x,h.y+f+13,11,d);let g=n.hp/n.maxHp;if(g<1&&(r.fillStyle="rgba(0,0,0,.4)",r.fillRect(h.x-16,h.y-f-9,32,3),r.fillStyle=d,r.fillRect(h.x-16,h.y-f-9,32*g,3)),!t.locked&&t.lockT>0&&(r.beginPath(),r.arc(h.x,h.y,f+8,-1.57,-1.57+6.28*Math.min(1,t.lockT/(c<5e3?.55:1.15))),r.stroke()),t.locked&&this.text(n.isShip?a.n.asm?c<la(a)?`${Mi[a.arm]} \u53EF\u767C\u5C04`:`\u5C04\u7A0B ${(la(a)/1e3).toFixed(0)} \u516C\u91CC\uFF0C\u518D\u9AD8\u6216\u518D\u8FD1\u4E00\u9EDE`:"\u7528\u6A5F\u7832\u653B\u64CA":c<5e3?"AIM-9X \u53EF\u767C\u5C04":c<15e3?"AIM-120 \u53EF\u767C\u5C04":"\u63A5\u8FD1\u4E2D",h.x,h.y-f-18,11,hi),c<1700){let _=this.spot(t.lead(n),e);_.back||(t.aim=_,r.strokeStyle=ri,r.beginPath(),r.arc(_.x,_.y,9,0,7),r.stroke(),r.fillStyle=ri,r.fillRect(_.x-1.5,_.y-1.5,3,3),this.text("\u6A5F\u7832",_.x,_.y-16,10,ri))}}_radar(t,e){let i=this.x,n=Math.min(44,this.h*.115),r=e.l+14+n,a=e.t+10+n,o=t.player,l=n/26e3,c=Math.atan2(o.f.x,-o.f.z),h=Math.cos(c),d=Math.sin(c);i.fillStyle="rgba(6,20,26,.42)",i.beginPath(),i.arc(r,a,n,0,7),i.fill(),i.strokeStyle="rgba(141,255,185,.35)",i.lineWidth=1,i.stroke(),i.beginPath(),i.arc(r,a,n/2,0,7),i.stroke();let u=(f,g,_,p)=>{let m=f.x-o.pos.x,v=-(f.z-o.pos.z),T=(m*h-v*d)*l,E=(m*d+v*h)*l,w=Math.hypot(T,E);w>n-3&&(T*=(n-3)/w,E*=(n-3)/w),i.fillStyle=g,p?i.fillRect(r+T-_,a-E-_,2*_,2*_):(i.beginPath(),i.arc(r+T,a-E,_,0,7),i.fill())};i.save(),i.beginPath(),i.arc(r,a,n,0,7),i.clip();for(let f of t.ships){let g=f.radar.state;if(g==="SEARCH")continue;let _=f.pos.x-o.pos.x,p=o.pos.z-f.pos.z,m=r+(_*h-p*d)*l,v=a-(_*d+p*h)*l;i.strokeStyle=g==="LOCK"?hi:ri,i.lineWidth=g==="LOCK"?1.8:1,i.beginPath(),i.arc(m,v,11e3*l,0,7),i.stroke(),this.line(r,a,m,v)}i.restore(),u(t.base,"#7ec8ff",3,!0);for(let f of t.seen||[])u(f.h.pos,f.h===t.target?"#fff":f.h.kind?hi:ri,f.h.big?3:2.2,f.h.isShip);for(let f of t.incoming||[])u(f.pos,hi,2);i.fillStyle=ci,i.beginPath(),i.moveTo(r,a-5),i.lineTo(r-3.5,a+4),i.lineTo(r+3.5,a+4),i.fill(),i.lineWidth=1.6}_status(t,e){let i=this.x,n=e.l+14+2*Math.min(44,this.h*.115)+12,r=t.player,a=e.t+18,o=(l,c,h)=>{this.text(l,n,a,11,"#e6f4ee","left"),i.fillStyle="rgba(6,20,26,.5)",i.fillRect(n+58,a-3,62,6),i.fillStyle=c<.35?hi:c<.7?ri:h,i.fillRect(n+58,a-3,62*dt(c,0,1),6),a+=16};o("\u6A5F\u9AD4",r.hp/r.maxHp,ci);for(let l of t.sites)o(l.name,l.hp/l.maxHp,"#7ec8ff");this.text(`\u7B2C ${t.wave} / 3 \u6CE2\u3000\u5269 ${t.hostiles().filter(l=>!l.kind).length+t.ships.length}\u3000\u6A5F ${t.lives}`,n,a,11,"#e6f4ee","left")}_msg(t,e){t.msg&&this.text(t.msg.s,e,this.my,16,t.msg.bad?ri:"#eafff3","center",700),t.trip.label&&t.trip.computer&&this.text(t.trip.label,e,this.my+21,12,sn)}_gates(t,e,i){let n=this.x,{o:r,r:a}=t.trip.gates(),o=t.trip.g;for(let l of r){if(o&&l.d>o.along-40)continue;let c=[[-1,-.62],[1,-.62],[1,.62],[-1,.62]].map(([h,d])=>this.spot(st().copy(l.p).addScaledVector(a,h*l.w).add(st(0,d*l.w,0)),e));c.some(h=>h.back)||(n.strokeStyle=ci,n.globalAlpha=dt(1.15-(o.along-l.d)/4200,.25,1),n.beginPath(),c.forEach((h,d)=>d?n.lineTo(h.x,h.y):n.moveTo(h.x,h.y)),n.closePath(),n.stroke())}if(n.globalAlpha=1,!!o)if(o.along>6500||o.along<-300){let l=t.site,c=[Math.sin(l.chi),Math.cos(l.chi)],h=st(l.touch[0]-c[0]*6e3,l.y+330,-(l.touch[1]-c[1]*6e3)),d=this.spot(h,e),u=t.player,f=h.distanceTo(u.pos);if(!d.back&&d.x>20&&d.x<this.w-20&&d.y>20&&d.y<this.h-20)n.strokeStyle=ci,n.strokeRect(d.x-12,d.y-12,24,24),this.text(`\u9032\u5834\u9EDE ${(f/1e3).toFixed(1)} \u516C\u91CC`,d.x,d.y+24,11);else{let g=st().copy(h).sub(u.pos),_=Math.atan2(g.dot(u.r),g.dot(u.f));this.text(`${_>0?"\u53F3\u8F49 \u25B6":"\u25C0 \u5DE6\u8F49"}\u3000\u9032\u5834\u9EDE ${(f/1e3).toFixed(1)} \u516C\u91CC`,i,this.h*.3,13)}}else{let l=t.player.speed,c=t.player.c.vref;this.text(`${Math.round(o.along)} \u516C\u5C3A\u3000${o.high>12+o.along*.012?"\u504F\u9AD8":o.high<-8-o.along*.012?"\u504F\u4F4E":"\u9AD8\u5EA6\u6B63\u78BA"}\u3000${l>c+25?"\u592A\u5FEB":l<c-18?"\u592A\u6162":"\u901F\u5EA6\u6B63\u78BA"}\uFF08${c} \u7BC0\uFF09`,i,this.h*.74,13,Math.abs(o.high)<12+o.along*.012?ci:ri)}}};var Eh=["ext_idle","ext_mil","ext_ab","int_mil","wind_low","gun_loop","warning","enemy_lock","roll"],tv=["gun_tail","missile_launch","missile_pass","blast_near_0","blast_far_0","blast_kill","crash","flare_0","altitude_warning","lock_seeking","lock_solid","reload","gear","tyre","scramble_alarm","burner_light"],Ol=class{constructor(){this.b={},this.l={},this.volume=1,this.listener=null}unlock(){if(this.c){this.c.state!=="running"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let i=e.createDynamicsCompressor();this.out=e.createGain(),this.out.gain.value=this.volume,this.out.connect(i),i.connect(e.destination),e.resume();for(let n of[...Eh,...tv])fetch(zd(n)).then(r=>r.arrayBuffer()).then(r=>new Promise((a,o)=>e.decodeAudioData(r,a,o))).then(r=>{this.b[n]=r,Eh.includes(n)&&this._loop(n,r)}).catch(r=>console.warn("sound",n,r))}_loop(t,e){let i=this.c,n=e.sampleRate,r=Math.round(.06*n),a=Math.round(.12*n),o=e.length-2*r-a;if(o<n*.2){this._run(t,e);return}let l=i.createBuffer(1,o,n),c=e.getChannelData(0),h=l.getChannelData(0);for(let d=0;d<o;d++){let u=d<a?d/a:1;h[d]=c[r+d]*u+(d<a?c[r+o+d]*(1-u):0)}this._run(t,l)}_run(t,e){let i=this.c.createBufferSource(),n=this.c.createGain();i.buffer=e,i.loop=!0,n.gain.value=0,i.connect(n),n.connect(this.out),i.start(),this.l[t]={s:i,g:n}}set(t,e,i=1){let n=this.l[t];if(!n)return;let r=this.c.currentTime;n.g.gain.setTargetAtTime(e,r,.08),n.s.playbackRate.setTargetAtTime(i,r,.12)}play(t,e=1,i=1,n=0){let r=this.b[t];if(!r||this.c.state!=="running")return;let a=this.c.createBufferSource(),o=this.c.createGain();if(a.buffer=r,a.playbackRate.value=i,o.gain.value=e,a.connect(o),this.c.createStereoPanner){let l=this.c.createStereoPanner();l.pan.value=n,o.connect(l),l.connect(this.out)}else o.connect(this.out);a.start()}at(t,e,i=1){let n=this.listener;if(!n)return this.play(t,i);let r=e.x-n.position.x,a=e.y-n.position.y,o=e.z-n.position.z,l=Math.hypot(r,a,o),c=n.matrixWorld.elements,h=i*Math.min(1,260/(l+120))*1.3;if(h<.015)return;let d=Math.min(2.5,l/1400)*1e3,u=(r*c[0]+a*c[1]+o*c[2])/(l+1)*.7;setTimeout(()=>this.play(t,h,.94+Math.random()*.12,u),d)}engine(t,e,i=0,n=!1){let r=n?.45:1;this.set("ext_idle",t>.01?.28*(1-t*.7)*r:0,.9+t*.4),this.set("ext_mil",n?0:.5*t*t,.75+t*.35),this.set("int_mil",n?.6*t:0,.8+t*.3),this.set("ext_ab",.65*e*r,1),this.set("wind_low",Math.min(.5,(i/900)**2*.6)*(n?1.2:.7),.8+i/1400)}gun(t){t!==this.g&&(this.g=t,this.set("gun_loop",t?.8:0),t||this.play("gun_tail",.6))}alarms(t,e,i){this.set("warning",t?.5:0),this.set("enemy_lock",e&&!t?.25:0),this.set("roll",i,.7+i)}quiet(t){this.c&&(t?this.c.suspend():this.c.resume())}silence(){for(let t of Eh)this.set(t,0);this.g=!1}};var ot=s=>document.querySelector(s),Xn=document.body,kl=new URLSearchParams(location.search),of=matchMedia("(pointer: coarse)").matches,Ht={quality:of?"medium":"high",expert:!1,invert:!1,sens:1,volume:1,mission:0,jet:"F22",load:{F35:"AIR",F18:"SEA"}};try{let s=JSON.parse(localStorage.getItem("vd-mobile")||"{}");Object.assign(Ht,s,{load:{...Ht.load,...s.load}})}catch{}kl.get("q")&&(Ht.quality=kl.get("q"));var xa=()=>{try{localStorage.setItem("vd-mobile",JSON.stringify(Ht))}catch{}},Yt={x:0,y:0,thr:.75,ab:!1,gun:!1,get expert(){return Ht.expert}},Se=new Ol,Th=new Ul(ot("#hud"));Se.volume=Ht.volume;var ve,nt,Si="load",Be="chase",le={a:0,e:.12,d:22,on:!1,back:0},or=new Me,fs=null,Wn=0,wh=!1;function ev(){let s=getComputedStyle(ot("#probe"));return{l:parseFloat(s.paddingLeft)||0,r:parseFloat(s.paddingRight)||0,t:parseFloat(s.paddingTop)||0,b:parseFloat(s.paddingBottom)||0}}function Dh(){ve?.resize(),Th.resize(innerWidth,innerHeight,ev()),Xn.classList.toggle("tall",innerHeight>innerWidth)}addEventListener("resize",Dh);addEventListener("orientationchange",()=>setTimeout(Dh,300));var ma=s=>{Si=s,Xn.dataset.mode=s},di=s=>{document.querySelectorAll(".panel").forEach(t=>t.hidden=t.id!==s),Xn.classList.toggle("modal",!!s)},Ah=ot("#stick"),lf=ot("#knob"),cr=null,da=null,Bl=56,sf=s=>{let t=Math.abs(s);return t<.06?0:Math.sign(s)*((t-.06)/.94)**1.35};ot("#padL").addEventListener("pointerdown",s=>{if(cr===null){cr=s.pointerId,da=[s.clientX,s.clientY],Ah.style.transform=`translate(${da[0]}px,${da[1]}px)`,Ah.classList.add("on");try{s.currentTarget.setPointerCapture(cr)}catch{}s.preventDefault()}});var iv=s=>{if(s.pointerId!==cr)return;let t=(s.clientX-da[0])/Bl,e=(s.clientY-da[1])/Bl,i=Math.hypot(t,e);i>1&&(t/=i,e/=i),lf.style.transform=`translate(${t*Bl}px,${e*Bl}px)`,Yt.x=dt(sf(t)*Ht.sens,-1,1),Yt.y=dt(sf(e)*Ht.sens,-1,1)*(Ht.invert?-1:1)},nv=s=>{s.pointerId===cr&&(cr=null,Yt.x=Yt.y=0,lf.style.transform="",Ah.classList.remove("on"))};ot("#padL").addEventListener("pointermove",iv);for(let s of["pointerup","pointercancel","lostpointercapture"])ot("#padL").addEventListener(s,nv);var ai={a:0,e:0},rf=0,ds=new Map,fa=0,zl=ot("#padR");zl.addEventListener("pointerdown",s=>{let t=performance.now();t-rf<300&&Be==="pit"&&(ai.a=ai.e=0),rf=t,ds.set(s.pointerId,[s.clientX,s.clientY]);try{zl.setPointerCapture(s.pointerId)}catch{}fa=0});zl.addEventListener("pointermove",s=>{let t=ds.get(s.pointerId);if(!t)return;let e=s.clientX-t[0],i=s.clientY-t[1];if(ds.set(s.pointerId,[s.clientX,s.clientY]),ds.size>1){let n=[...ds.values()],r=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1]);fa&&(le.d=dt(le.d*fa/r,12,90)),fa=r;return}if(Be==="pit"&&nt.inside){ai.a=dt(ai.a-e*.006,-2.6,2.6),ai.e=dt(ai.e-i*.005,-1,1.2);return}le.a-=e*.008,le.e=dt(le.e+i*.006,-1.2,1.35),le.on=!0,le.back=1.6});for(let s of["pointerup","pointercancel"])zl.addEventListener(s,t=>{ds.delete(t.pointerId),fa=0});var ga=ot("#thr"),Hl=null,cf=s=>{let t=ga.getBoundingClientRect();Yt.thr=dt(1-(s.clientY-t.top-14)/(t.height-28),0,1)};ga.addEventListener("pointerdown",s=>{Hl=s.pointerId;try{ga.setPointerCapture(Hl)}catch{}cf(s)});ga.addEventListener("pointermove",s=>{s.pointerId===Hl&&cf(s)});for(let s of["pointerup","pointercancel"])ga.addEventListener(s,()=>Hl=null);var Pi=(s,t,e)=>{let i=ot(s);i.addEventListener("pointerdown",n=>{n.preventDefault(),i.classList.add("down");try{i.setPointerCapture(n.pointerId)}catch{}t(),navigator.vibrate?.(8)});for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,()=>{i.classList.remove("down"),e?.()})};Pi("#gun",()=>Yt.gun=!0,()=>Yt.gun=!1);Pi("#srm",()=>nt.shoot("SRM"));Pi("#lrm",()=>nt.shoot("LRM"));Pi("#asm",()=>nt.shoot("ASM"));Pi("#cm",()=>nt.counter());Pi("#ab",()=>{Yt.ab=!Yt.ab,Yt.ab&&(Yt.thr=1)});Pi("#next",()=>nt.cycle());Pi("#view",()=>{Be={chase:"pit",pit:"orbit",orbit:"chase"}[Be],le.a=0,le.e=Be==="orbit"?.25:.12,le.on=!1,ai.a=ai.e=0,nt.say({chase:"\u8FFD\u5C3E\u8996\u89D2",pit:"\u5EA7\u8259\u8996\u89D2\uFF0C\u62D6\u66F3\u8F49\u982D\uFF0C\u9EDE\u5169\u4E0B\u56DE\u6B63",orbit:"\u74B0\u7E5E\u8996\u89D2\uFF0C\u62D6\u66F3\u756B\u9762\u8F49\u52D5"}[Be])});Pi("#rtb",()=>{let s=nt.trip;if(!nt.dead){if(s.computer&&s.phase!=="TRANSIT"&&s.phase!=="FINAL")return nt.say("\u5730\u52E4\u4F5C\u696D\u4E2D\uFF0C\u53EF\u6309\u300C\u5FEB\u8F49\u300D");if(s.phase==="READY")return nt.say("\u5DF2\u5728\u5730\u9762");ot("#rtbNo").textContent=s.phase?"\u53D6\u6D88\u8FD4\u822A":"\u7E7C\u7E8C\u4F5C\u6230",di("rtbP")}});Pi("#swap",()=>hf());Pi("#skip",()=>nt.trip.skip());Pi("#pause",()=>Gl(!0));ot("#rtbA").onclick=()=>{di(),nt.trip.start(!0)};ot("#rtbM").onclick=()=>{di(),nt.trip.computer&&nt.trip.release("\u7531\u4F60\u64CD\u63A7"),nt.trip.start(!1)};ot("#rtbNo").onclick=()=>{di(),nt.trip.phase&&nt.trip.cancel()};var pa=!1,ps="AIR";function hf(){nt.swapReady()&&(ps=nt.role,ot("#upP").hidden=!0,uf(),di("swapP"))}function uf(){let s=nt.player.key,t=nt.trip.phase==="REARM",e=t&&nt.mission.jets.some(i=>Gi[i]);ot("#swapH").textContent=e?"\u6230\u6A5F\u8207\u6B66\u5668\u642D\u914D":"\u63DB\u6230\u6A5F",ot("#swapS").textContent=e?"\u5148\u9078\u5236\u7A7A\u6216\u5236\u6D77\uFF0C\u518D\u9EDE\u6230\u6A5F\u3002\u5730\u52E4\u6703\u91CD\u65B0\u639B\u5F48\u4E26\u5168\u90E8\u88DD\u6EFF\u3002":t?"\u5730\u52E4\u6703\u628A\u65B0\u6230\u6A5F\u7684\u5F48\u85E5\u5168\u90E8\u88DD\u6EFF\u3002":"\u7A7A\u4E2D\u63DB\u6A5F\u6703\u4FDD\u7559\u76EE\u524D\u7684\u5F48\u85E5\u3001\u8010\u4E45\u6BD4\u4F8B\uFF0C\u8981\u88DC\u5F48\u8ACB\u8FD4\u822A\u3002",ot("#swapR").innerHTML=e?df(ps):"",ot("#swapJ").innerHTML=nt.mission.jets.map(i=>{let[n,r]=cs[i].name.split(/ (.+)/),a=oa(i,ps),o=i===s&&ps===nt.role;return`<button data-k="${i}" aria-pressed="${o}"><b>${n}</b><span>${r}</span><span>AIM-9X ${a.srm}\u3000AIM-120 ${a.lrm}${a.asm?`\u3000${Mi[a.arm]} ${a.asm}`:""}</span><span>${o?"\u76EE\u524D\u99D5\u99DB":i===s?"\u6539\u639B\u9019\u7D44\u6B66\u5668":`\u6700\u5927\u904E\u8F09 ${cs[i].g} G`}</span></button>`}).join("")}ot("#swapR").onclick=s=>{let t=s.target.closest("button")?.dataset.role;t&&!pa&&(ps=t,uf())};var Rh=()=>{di(),nt.upgrade&&(ot("#upP").hidden=!1),Wn=performance.now()};ot("#swapNo").onclick=()=>{pa||Rh()};ot("#swapJ").onclick=async s=>{let t=s.target.closest("button")?.dataset.k;if(!(!t||pa)){if(t===nt.player.key&&ps===nt.role)return Rh();pa=!0,ot("#swapS").textContent=t===nt.player.key?"\u6539\u639B\u4E2D":"\u63DB\u6A5F\u4E2D";try{await nt.swap(t,ps)&&(Ht.jet=t,Gi[t]&&(Ht.load[t]=nt.role),xa(),ff(),ai.a=ai.e=0),Rh()}catch(e){console.error(e),ot("#swapS").textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21"}pa=!1}};var Gl=s=>{Si!=="play"||nt.over?.done||!ot("#swapP").hidden||s&&!ot("#upP").hidden||(di(s?"pauseP":null),Se.quiet(s),s||(Wn=performance.now()))};ot("#resume").onclick=()=>Gl(!1);ot("#restart").onclick=()=>{Se.quiet(!1),ql()};ot("#quit").onclick=ot("#endMenu").onclick=()=>{Se.quiet(!1),Ih()};ot("#again").onclick=()=>ql();document.addEventListener("visibilitychange",()=>{document.hidden?Si==="play"?Gl(!0):Se.quiet(!0):Si!=="play"&&Se.quiet(!1)});for(let s of["pointerup","touchend","keydown"])addEventListener(s,()=>Se.unlock(),{passive:!0});for(let s of["contextmenu","gesturestart","dblclick","selectstart"])addEventListener(s,t=>t.preventDefault());addEventListener("touchmove",s=>{s.target.closest(".scroll")||s.preventDefault()},{passive:!1});var Vl=new Set;addEventListener("keydown",s=>{if(Si!=="play"||s.repeat)return;Vl.add(s.code);let t={Digit1:()=>nt.shoot("LRM"),Digit2:()=>nt.shoot("SRM"),Digit3:()=>nt.shoot("ASM"),KeyF:()=>nt.counter(),KeyX:()=>{Yt.ab=!Yt.ab,Yt.ab&&(Yt.thr=1)},Tab:()=>nt.cycle(),KeyT:()=>nt.cycle(),KeyV:()=>ot("#view").dispatchEvent(new PointerEvent("pointerdown")),KeyR:()=>ot("#rtb").dispatchEvent(new PointerEvent("pointerdown")),Enter:()=>nt.trip.skip(),Digit5:()=>hf(),Escape:()=>Gl(ot("#pauseP").hidden)}[s.code];t&&(t(),s.preventDefault())});addEventListener("keyup",s=>Vl.delete(s.code));addEventListener("blur",()=>{Vl.clear(),Yt.gun=!1});function sv(s){let t=i=>Vl.has(i),e=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t);if(e||Yt.kb){let i=(t("KeyD")||t("ArrowRight")?1:0)-(t("KeyA")||t("ArrowLeft")?1:0),n=(t("KeyS")||t("ArrowDown")?1:0)-(t("KeyW")||t("ArrowUp")?1:0);Yt.x+=(i-Yt.x)*Math.min(1,8*s),Yt.y+=(n-Yt.y)*Math.min(1,8*s),Yt.kb=e,e||(Yt.x=Yt.y=0)}t("ShiftLeft")&&(Yt.thr=Math.min(1,Yt.thr+s*.6)),t("ControlLeft")&&(Yt.thr=Math.max(0,Yt.thr-s*.6)),t("Space")!==!!Yt.sp&&(Yt.sp=t("Space"),Yt.gun=Yt.sp)}var df=s=>`<div class="role" role="group" aria-label="\u6B66\u5668\u642D\u914D">${Object.entries(El).map(([t,e])=>`<button data-role="${t}" aria-pressed="${t===s}">${e}</button>`).join("")}</div>`,ff=()=>{let s=nt.player;Xn.classList.toggle("noasm",!s.max.asm),ot("#asm").firstChild.data=Mi[s.arm]||""};ot("#spec").onclick=s=>{let t=s.target.closest("button")?.dataset.role;t&&(Ht.load[Ht.jet]=t,Wl(),xa(),Xl())};var us=(s,t)=>`<dt>${s}</dt><dd>${t}</dd>`;function Wl(){ot("#missions").innerHTML=rr.map((i,n)=>`<button data-i="${n}" aria-pressed="${n===Ht.mission}"><img src="img/${i.id}-s.jpg" alt=""><span><b>${i.name}</b><span>${i.text}</span></span></button>`).join("");let s=rr[Ht.mission].jets;s.includes(Ht.jet)||(Ht.jet=s[0]),ot("#jets").innerHTML=s.map(i=>{let[n,r]=cs[i].name.split(/ (.+)/);return`<button data-k="${i}" aria-pressed="${i===Ht.jet}"><b>${n}</b><span>${r}</span></button>`}).join("");let t=cs[Ht.jet],e=oa(Ht.jet,Ht.load[Ht.jet]);ot("#spec").innerHTML=`<b>${t.role}</b><dl>${us("\u6975\u901F",{F22:2.23,F16:2.03,F15:2.21,F35:1.57,F18:1.59}[Ht.jet].toFixed(1)+" \u99AC\u8D6B")}${us("\u6700\u5927\u904E\u8F09",t.g+" G")}${us("AIM-9X",e.srm)}${us("AIM-120",e.lrm)}${e.asm?us(Mi[e.arm],e.asm):""}</dl>${Gi[Ht.jet]?df(Ht.load[Ht.jet]):""}`}ot("#missions").onclick=s=>{let t=s.target.closest("button");t&&(Ht.mission=+t.dataset.i,Wl(),xa(),Xl())};ot("#jets").onclick=s=>{let t=s.target.closest("button");t&&(Ht.jet=t.dataset.k,Wl(),xa(),Xl())};var Ch=0;async function Xl(){let s=++Ch,t=Ht.jet,e=await ve.aircraft(t,!0,!1,Ht.load[t]);if(s!==Ch||Si!=="menu")return e.dispose();fs?.dispose(),fs=e,fs.setStores({SRM:9,LRM:9,ASM:9}),rv(t)}var ui=null,Sn={a:0,drag:null};function rv(s){let t=document.createElement("canvas");t.width=1024,t.height=640;let e=t.getContext("2d");e.font="900 760px Stencil, Impact, sans-serif",e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle="#14191c",e.fillText(s.slice(1),512,590);let i=new dn(t);i.colorSpace=De,ui||(ui=new Qt(new es(1,.625),new ki({transparent:!0,opacity:.82,toneMapped:!1,fog:!1,depthWrite:!1})),ui.frustumCulled=!1,ve.scene.add(ui)),ui.material.map?.dispose(),ui.material.map=i,ui.material.needsUpdate=!0,ui.visible=!0}ot("#menu").addEventListener("pointerdown",s=>{s.target.closest("button")||(Sn.drag=[s.pointerId,s.clientX])});addEventListener("pointermove",s=>{Sn.drag?.[0]===s.pointerId&&(Sn.a-=(s.clientX-Sn.drag[1])*.008,Sn.drag[1]=s.clientX)});for(let s of["pointerup","pointercancel"])addEventListener(s,()=>Sn.drag=null);function Ih(){nt.clear(),nt.over=null,Se.silence(),di(),ma("menu"),Wl(),Xl()}var pf=()=>{let s=document.documentElement;of&&!document.fullscreenElement&&s.requestFullscreen&&s.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})};ot("#go").onclick=()=>{Se.unlock(),pf(),ql()};var av=s=>{document.querySelector("#load source")?.remove(),ot("#art").src=`img/${s}.jpg`,ot("#art").style.objectPosition="50% 25%"};async function ql(){if(!wh){wh=!0,di(),Ch++,av(rr[Ht.mission].id),ma("load"),ot("#bar").style.width="4%",ot("#loadT").textContent=`\u524D\u5F80${rr[Ht.mission].name}`;try{await nt.load(Ht.mission,Ht.jet,s=>ot("#bar").style.width=s*100+"%"),fs?.dispose(),fs=null,ui&&(ui.visible=!1),await nt.begin(Ht.mission,Ht.jet,Ht.load[Ht.jet]),Be="chase",ai.a=ai.e=0,or.copy(nt.player.q),le={a:0,e:.12,d:22,on:!1,back:0},ff(),Wn=performance.now(),ma("play"),ve.scale=1,ve.slow=1/60,ve.hold=5}catch(s){console.error(s),ot("#loadT").textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762"}wh=!1}}ot("#helpB").onclick=()=>di("helpP");ot("#setB").onclick=ot("#setB2").onclick=()=>{mf(),di("setP")};ot("#credB").onclick=()=>di("credP");document.querySelectorAll(".close").forEach(s=>s.onclick=()=>di(Si==="play"?"pauseP":null));function mf(){for(let s of document.querySelectorAll("[data-set]")){let t=s.dataset.set;for(let e of s.children)e.setAttribute("aria-pressed",String(Ht[t])===e.dataset.v),e.onclick=()=>{let i=e.dataset.v;i=i==="true"?!0:i==="false"?!1:isNaN(i)?i:+i;let n=Ht[t]!==i;Ht[t]=i,xa(),t==="volume"&&(Se.volume=i,Se.out&&(Se.out.gain.value=i)),mf(),t==="quality"&&n&&(ot("#setNote").textContent="\u756B\u8CEA\u6703\u5728\u91CD\u65B0\u6574\u7406\u9801\u9762\u5F8C\u5957\u7528\u3002")}}}var lr=st(),gf=st(),Ph=new Me,af=new xi,ov={TRANSIT:[.5,.22,30],FINAL:[2.5,.1,26],ROLL:[2.2,.14,30],IN:[-.8,.3,26],REARM:[.9,.28,17],OUT:[.7,.25,24],LINE:[2.7,.12,20],TAKEOFF:[2.35,.08,27]};function lv(s){let t=nt.player,e=ve.cam,i=nt.trip;nt.cut>0&&or.copy(t.q);let n=62,r=i.computer&&!le.on&&Be!=="pit";if(nt.view=Be,le.back>0&&!ds.size&&(le.back-=s,le.back<=0&&Be!=="orbit"&&(le.on=!1)),i.computer&&Be==="orbit"&&(r=!le.on),nt.dead){e.position.y+=s*4,e.lookAt(t.pos);return}if(nt.inside=Be==="pit"&&!i.ground||Be==="pit"&&i.phase==="READY",nt.inside){let a=nt.pit.eye,o=ai.a,l=1-Math.min(1,Math.abs(o)/1.2);e.position.copy(lr.set(a[0]-Math.sin(o)*.1,a[1]-.05*(1-Math.cos(o)),-a[2]).applyQuaternion(t.q).add(t.pos)),af.set(ai.e-.087*l,o,0,"YXZ"),e.quaternion.copy(t.q).multiply(Ph.setFromEuler(af)),n=62+t.burn*3,ve.cam.near=.1,t.burn>.3&&(e.position.y+=(Math.random()-.5)*.0015*t.burn)}else{if(ve.cam.near=1,r||Be==="orbit"||le.on||Be==="pit"){let o=le.a,l=le.e,c=le.d,h=Math.atan2(-t.f.x,-t.f.z);if(r){let d=ov[i.phase]||[.5,.2,26];o=d[0]+i.t*.045,l=d[1],c=d[2]}Be==="orbit"&&!le.on&&!r&&(le.a+=s*.12),lr.set(Math.sin(h+o)*Math.cos(l),Math.sin(l),Math.cos(h+o)*Math.cos(l)).multiplyScalar(c).add(t.pos),e.position.copy(lr),e.up.set(0,1,0),e.lookAt(t.pos),or.copy(t.q)}else{or.slerp(t.q,1-Math.exp(-5.5*s));let o=20+t.burn*3+Math.min(5,t.speed*.004);lr.set(0,5.2,o).applyQuaternion(or).add(t.pos),e.position.copy(lr),e.quaternion.copy(or).multiply(Ph.setFromAxisAngle(gf.set(1,0,0),-.075)),le.a=0,le.e=.12,n=62+t.burn*5}let a=Math.max(ve.height(e.position.x,e.position.z)+1.6,i.phase&&Math.hypot(e.position.x,e.position.z)<(nt.site.ship?130:1500)?nt.site.y+1.5:-99);e.position.y<a&&(e.position.y=a,(r||le.on||Be==="orbit")&&e.lookAt(t.pos))}if(nt.shake>0||nt.firing){let a=(nt.shake*.5+(nt.firing?.035:0))*(nt.inside?.08:1);e.position.x+=(Math.random()-.5)*a,e.position.y+=(Math.random()-.5)*a}(Math.abs(e.fov-n)>.05||e.near!==e.userData.n)&&(e.fov+=(n-e.fov)*Math.min(1,5*s),e.userData.n=e.near,e.updateProjectionMatrix())}var hs={srm:ot("#srm i"),lrm:ot("#lrm i"),asm:ot("#asm i"),gun:ot("#gun i"),cm:ot("#cm i"),fill:ot("#thr div"),pct:ot("#thr span")},ar=(s,t)=>{s.textContent!==t&&(s.textContent=t)};function Lh(){let s=nt.player,t=nt.trip,e=s.n;ar(hs.srm,""+e.srm),ar(hs.lrm,""+e.lrm),ar(hs.asm,""+e.asm),ar(hs.gun,""+e.gun),ar(hs.cm,`${e.flare}/${e.chaff}`),hs.fill.style.height=Yt.thr*100+"%",ar(hs.pct,Math.round(Yt.thr*100)+"%");let i=nt.target,n=i?i.pos.distanceTo(s.pos):1e9,r=(o,l,c)=>ot(o).classList.toggle(l,c);r("#srm","ready",nt.locked&&n<5e3&&e.srm>0&&!i?.isShip),r("#lrm","ready",nt.locked&&n<15e3&&e.lrm>0&&!i?.isShip),r("#ab","lit",s.ab||Yt.ab&&t.phase==="READY"),r("#ab","out",s.lock>0),r("#cm","warn",!!nt.incoming?.length&&!nt.playerSafe),r("#rtb","warn",!!nt.low&&!t.phase),r("#srm","none",!e.srm),r("#lrm","none",!e.lrm),r("#asm","none",!e.asm),s.lock>0&&(Yt.ab=!1);let a=Math.round(Math.max(0,s.fuel/s.c.ab)*50)*2;a!==Lh.f&&(Lh.f=a,ot("#ab").style.setProperty("--f",a+"%")),Xn.classList.toggle("film",!!t.computer),ot("#swap").hidden=!nt.swapReady(),ot("#skip").hidden=!["TRANSIT","IN","REARM","OUT"].includes(t.phase)}function xf(s){if(Si==="play"&&!Xn.classList.contains("modal")&&!Xn.classList.contains("tall")){sv(s);let t=s>1/45?2:1;for(let e=0;e<t;e++)ve.sk=0,nt.update(s/t);cv(),Lh()}Si==="play"&&lv(s)}function cv(){let s=nt.player,t=nt.trip;Se.c&&(Se.listener=ve.cam,nt.dead||Se.engine(t.computer?{TRANSIT:.6,FINAL:.3,ROLL:.1,IN:.15,REARM:.03,OUT:.15,LINE:.9,TAKEOFF:1}[t.phase]:s.thr,s.burn,s.speed*s.scale,Be==="pit"),Se.alarms(!!nt.incoming?.length&&!nt.playerSafe,nt.beingLocked,(t.phase==="ROLL"||t.phase==="READY"||t.phase==="TAKEOFF")&&s.pos.y<nt.site.y+3.2?Math.min(.5,t.v/90):0),nt.pull&&nt.time-(Se.pt||-9)>1.6&&(Se.pt=nt.time,Se.play("altitude_warning",.7)))}function _f(s){if(Si==="menu"&&fs){Sn.drag||(Sn.a+=s*.1);let t=Sn.a+2.45,e=ve.cam,i=st(0,3e3,0);e.near=1,e.fov=40,e.updateProjectionMatrix(),e.position.set(Math.sin(t)*31,3005,Math.cos(t)*31),e.lookAt(i);let n=innerWidth;e.setViewOffset(n,innerHeight,-n*.05,innerHeight*.03,n,innerHeight),ui&&(ui.quaternion.copy(e.quaternion),ui.position.copy(i).addScaledVector(lr.copy(i).sub(e.position).normalize(),24).add(gf.set(0,3.2,0)),ui.scale.setScalar(46*Math.min(1,e.aspect/2.16)**.9)),fs.update(i,Ph.identity(),{}),ve.shadowAt(i,!0),ve.sk=0,ve.render(s),e.clearViewOffset(),Th.clear();return}if(Si==="play"){let t=nt.player;ve.shadowAt(t.pos,!0),ve.render(Xn.classList.contains("modal")?0:s),Th.draw(nt,ve.cam),ve.sk=0}}function vf(s){if(requestAnimationFrame(vf),document.hidden)return;let t=Math.min(.05,(s-Wn)/1e3||.016);Si==="play"&&s-Wn<200&&ve.adapt((s-Wn)/1e3),Wn=s,xf(t),_f(t)}(async()=>{try{if(!window.DecompressionStream||!document.createElement("canvas").getContext("webgl2"))throw new Error("old");ma("load"),await Ud(),ve=new Al(ot("#scene"),Ht.quality),nt=new Nl(ve,Se,Yt),Dh(),nt.onUpgrade=s=>{ot("#ups").innerHTML=s.map((t,e)=>`<button data-i="${e}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join(""),ot("#upP").hidden=!1},ot("#ups").onclick=s=>{let t=s.target.closest("button");t&&(nt.choose(+t.dataset.i),ot("#upP").hidden=!0)},nt.onEnd=s=>{ot("#endT").textContent=s.win?"\u4EFB\u52D9\u6210\u529F":"\u4EFB\u52D9\u5931\u6557",ot("#endP").className="panel "+(s.win?"win":"lose"),ot("#endS").textContent=s.why,ot("#endD").innerHTML=us("\u64CA\u843D",nt.kills)+us("\u5F97\u5206",nt.score.toLocaleString()),ot("#upP").hidden=!0,di("endP"),Se.silence()},window.VD={game:nt,world:ve,input:Yt,step:xf,render:_f,audio:Se,get mode(){return Si},setView:s=>Be=s,head:ai,set:Ht,start:ql,orbit:()=>le},await Promise.all(["900 40px Stencil","700 14px B612","14px B612"].map(s=>document.fonts.load(s))).catch(()=>{}),kl.has("still")?Ih():(ot("#loadBox").hidden=!0,ot("#startB").hidden=!1,ot("#startB").onclick=()=>{Se.unlock(),pf(),ot("#loadBox").hidden=!1,ot("#startB").hidden=!0,Ih()}),kl.has("still")||requestAnimationFrame(s=>{Wn=s,vf(s)})}catch(s){console.error(s),ma("load"),ot("#loadT").textContent=s.message==="old"?"\u9019\u500B\u700F\u89BD\u5668\u592A\u820A\uFF0C\u8ACB\u66F4\u65B0\u7CFB\u7D71\uFF08iPhone \u9700\u8981 iOS 16.4 \u4EE5\u4E0A\uFF09":"\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762"}})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
