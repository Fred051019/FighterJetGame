(()=>{var cm=Object.defineProperty;var um=(s,t)=>{for(var e in t)cm(s,e,{get:t[e],enumerable:!0})};var Hd=0,bc=1,Gd=2;var Ts=1,Vd=2,gr=3,dn=0,Xe=1,Ie=2,As=0,xr=1,ma=2,wc=3,Ec=4,ga=5;var Rs=100,Wd=101,Xd=102,qd=103,Yd=104,$d=200,xa=201,Kd=202,Jd=203,Tc=204,_r=205,Zd=206,jd=207,Qd=208,tf=209,ef=210,nf=211,sf=212,rf=213,af=214,Lo=0,Do=1,No=2,ar=3,Fo=4,Uo=5,Oo=6,ko=7,Ac=0,of=1,lf=2,Bi=0,Rc=1,Cc=2,Ic=3,_a=4,Pc=5,Lc=6,Dc=7;var Nc=300,Ln=301,es=302,ya=303,va=304,$n=1e3,an=1001,Bo=1002,be=1003,hl=1004;var Fc=1005;var Ce=1006,hf=1007;var Dn=1008;var li=1009,Uc=1010,Oc=1011,yr=1012,cl=1013,ji=1014,Ti=1015,Ai=1016,ul=1017,dl=1018,Cs=1020,kc=35902,Bc=35899,zc=1021,Hc=1022,Ri=1023,ln=1026,fn=1027,vr=1028,fl=1029,is=1030,pl=1031;var ml=1033,Ma=33776,Sa=33777,ba=33778,wa=33779,gl=35840,xl=35841,_l=35842,yl=35843,vl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,Ea=37490,El=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Fl=37817,Ul=37818,Ol=37819,kl=37820,Bl=37821,zl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Ta=36285,Xl=36286;var Xr=2300,zo=2301,Co=2302,gc=2303,xc=2400,_c=2401,yc=2402;var cf=3200;var ql=0,uf=1,Nn="",Ue="srgb",qr="srgb-linear",Yr="linear",le="srgb";var Io=7680;var df=519,ff=512,pf=513,mf=514,Gc=515,gf=516,xf=517,Vc=518,Wc=519,_f=35044,Mr=35048;var Xc="300 es",ki=2e3,or=2001;function dm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var fm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fm.Float16Array=Float16Array);function pm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yf(){let s=lr("canvas");return s.style.display="block",s}var ud={},hr=null;function qc(...s){let t="THREE."+s.shift();hr?hr("log",t,...s):console.log(t,...s)}function vf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=vf(s);let t="THREE."+s.shift();if(hr)hr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=vf(s);let t="THREE."+s.shift();if(hr)hr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function on(...s){let t=s.join(" ");t in ud||(ud[t]=!0,Ft(...s))}function Mf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sf={[Lo]:Lo,[No]:Oo,[Fo]:Fo,[ar]:Uo,[Do]:Do,[Oo]:No,[ko]:ko,[Uo]:ar},hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qh=Math.PI/180,Ho=180/Math.PI;function Aa(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function mm(s,t){return(s%t+t)%t}function Yh(s,t,e){return(1-e)*s+e*t}function Yl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Yc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function xm(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||l!==u||h!==f||c!==m){let p=l*u+h*f+c*m+d*_;p<0&&(u=-u,f=-f,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+u*o,h=h*g+f*o,c=c*g+m*o,d=d*g+_*o}else{l=l*g+u*o,h=h*g+f*o,c=c*g+m*o,d=d*g+_*o;let y=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=y,h*=y,c*=y,d*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+c*d+l*f-h*u,t[e+1]=l*m+c*u+h*d-o*f,t[e+2]=h*m+c*f+o*u-l*d,t[e+3]=c*m-o*d-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d-u*f*m;break;case"YXZ":this._x=u*c*d+h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d+u*f*m;break;case"ZXY":this._x=u*c*d-h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d-u*f*m;break;case"ZYX":this._x=u*c*d-h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d+u*f*m;break;case"YZX":this._x=u*c*d+h*f*m,this._y=h*f*d+u*c*m,this._z=h*c*m-u*f*d,this._w=h*c*d-u*f*m;break;case"XZY":this._x=u*c*d-h*f*m,this._y=h*f*d-u*c*m,this._z=h*c*m+u*f*d,this._w=h*c*d+u*f*m;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*h+a*d-o*c,this.y=i+l*c+o*h-r*d,this.z=n+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $h.copy(this).projectOnVector(t),this.sub($h)}reflect(t){return this.sub($h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$h=new O,dd=new re,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h)}set(t,e,i,n,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],f=i[5],m=i[8],_=n[0],p=n[3],g=n[6],y=n[1],E=n[4],w=n[7],T=n[2],v=n[5],x=n[8];return r[0]=a*_+o*y+l*T,r[3]=a*p+o*E+l*v,r[6]=a*g+o*w+l*x,r[1]=h*_+c*y+d*T,r[4]=h*p+c*E+d*v,r[7]=h*g+c*w+d*x,r[2]=u*_+f*y+m*T,r[5]=u*p+f*E+m*v,r[8]=u*g+f*w+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,u=o*l-c*r,f=h*r-a*l,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(n*h-c*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(c*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-h*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return on("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(t,e)),this}rotate(t){return on("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-t)),this}translate(t,e){return on("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new Ot,fd=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let s={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(n.r=Cn(n.r),n.g=Cn(n.g),n.b=Cn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(n.r=rr(n.r),n.g=rr(n.g),n.b=rr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Nn?Yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[qr]:{primaries:t,whitePoint:i,transfer:Yr,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:i,transfer:le,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}var te=_m();function Cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ws,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ws===void 0&&(Ws=lr("canvas")),Ws.width=t.width,Ws.height=t.height;let n=Ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ws}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cn(e[i]/255)*255):e[i]=Cn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Aa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Jh(n[a].image)):r.push(Jh(n[a]))}else r=Jh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Go.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var vm=0,Zh=new O,oi=class s extends hn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=an,n=an,r=Ce,a=Dn,o=Ri,l=li,h=s.DEFAULT_ANISOTROPY,c=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Aa(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Nc;oi.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,w=(f+1)/2,T=(g+1)/2,v=(c+u)/4,x=(d+_)/4,b=(m+p)/4;return E>w&&E>T?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=v/i,r=x/i):w>T?w<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(w),i=v/n,r=b/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=x/r,n=b/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-_)/y,this.z=(u-c)/y,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new oi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Vo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$r=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=be,this.minFilter=be,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=be,this.minFilter=be,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,h,c,d,u,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h,c,d,u,f,m,_,p)}set(t,e,i,n,r,a,o,l,h,c,d,u,f,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*c,f=a*d,m=o*c,_=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+m*h,e[5]=u-_*h,e[9]=-o*l,e[2]=_-u*h,e[6]=m+f*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,m=h*c,_=h*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,m=h*c,_=h*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*c,e[9]=_-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,f=a*d,m=o*c,_=o*d;e[0]=l*c,e[4]=m*h-f,e[8]=u*h+_,e[1]=l*d,e[5]=_*h+u,e[9]=f*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*h,m=o*l,_=o*h;e[0]=l*c,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*h,m=o*l,_=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+_,e[5]=a*c,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*c,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,Sm)}lookAt(t,e,i){let n=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Wn.crossVectors(i,Si),Wn.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Wn.crossVectors(i,Si)),Wn.normalize(),eo.crossVectors(Si,Wn),n[0]=Wn.x,n[4]=eo.x,n[8]=Si.x,n[1]=Wn.y,n[5]=eo.y,n[9]=Si.y,n[2]=Wn.z,n[6]=eo.z,n[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],y=i[3],E=i[7],w=i[11],T=i[15],v=n[0],x=n[4],b=n[8],C=n[12],R=n[1],N=n[5],U=n[9],D=n[13],k=n[2],W=n[6],J=n[10],G=n[14],tt=n[3],q=n[7],it=n[11],Mt=n[15];return r[0]=a*v+o*R+l*k+h*tt,r[4]=a*x+o*N+l*W+h*q,r[8]=a*b+o*U+l*J+h*it,r[12]=a*C+o*D+l*G+h*Mt,r[1]=c*v+d*R+u*k+f*tt,r[5]=c*x+d*N+u*W+f*q,r[9]=c*b+d*U+u*J+f*it,r[13]=c*C+d*D+u*G+f*Mt,r[2]=m*v+_*R+p*k+g*tt,r[6]=m*x+_*N+p*W+g*q,r[10]=m*b+_*U+p*J+g*it,r[14]=m*C+_*D+p*G+g*Mt,r[3]=y*v+E*R+w*k+T*tt,r[7]=y*x+E*N+w*W+T*q,r[11]=y*b+E*U+w*J+T*it,r[15]=y*C+E*D+w*G+T*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],y=l*f-h*u,E=o*f-h*d,w=o*u-l*d,T=a*f-h*c,v=a*u-l*c,x=a*d-o*c;return e*(_*y-p*E+g*w)-i*(m*y-p*T+g*v)+n*(m*E-_*T+g*x)-r*(m*w-_*v+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(r*c-o*l)+n*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],y=e*o-i*a,E=e*l-n*a,w=e*h-r*a,T=i*l-n*o,v=i*h-r*o,x=n*h-r*l,b=c*_-d*m,C=c*p-u*m,R=c*g-f*m,N=d*p-u*_,U=d*g-f*_,D=u*g-f*p,k=y*D-E*U+w*N+T*R-v*C+x*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return t[0]=(o*D-l*U+h*N)*W,t[1]=(n*U-i*D-r*N)*W,t[2]=(_*x-p*v+g*T)*W,t[3]=(u*v-d*x-f*T)*W,t[4]=(l*R-a*D-h*C)*W,t[5]=(e*D-n*R+r*C)*W,t[6]=(p*w-m*x-g*E)*W,t[7]=(c*x-u*w+f*E)*W,t[8]=(a*U-o*R+h*b)*W,t[9]=(i*R-e*U-r*b)*W,t[10]=(m*v-_*w+g*y)*W,t[11]=(d*w-c*v-f*y)*W,t[12]=(o*C-a*N-l*b)*W,t[13]=(e*N-i*C+n*b)*W,t[14]=(_*E-m*T-p*y)*W,t[15]=(c*T-d*E+u*y)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,u=r*h,f=r*c,m=r*d,_=a*c,p=a*d,g=o*d,y=l*h,E=l*c,w=l*d,T=i.x,v=i.y,x=i.z;return n[0]=(1-(_+g))*T,n[1]=(f+w)*T,n[2]=(m-E)*T,n[3]=0,n[4]=(f-w)*v,n[5]=(1-(u+g))*v,n[6]=(p+y)*v,n[7]=0,n[8]=(m+E)*x,n[9]=(p-y)*x,n[10]=(1-(u+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Xs.set(n[0],n[1],n[2]).length(),o=Xs.set(n[4],n[5],n[6]).length(),l=Xs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),qi.copy(this);let h=1/a,c=1/o,d=1/l;return qi.elements[0]*=h,qi.elements[1]*=h,qi.elements[2]*=h,qi.elements[4]*=c,qi.elements[5]*=c,qi.elements[6]*=c,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=ki,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===ki)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===or)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ki,l=!1){let h=this.elements,c=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===ki)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===or)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xs=new O,qi=new ne,Mm=new O(0,0,0),Sm=new O(1,1,1),Wn=new O,eo=new O,Si=new O,md=new ne,gd=new re,Ze=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,xd=new O,qs=new re,bn=new ne,io=new O,Br=new O,wm=new O,Em=new re,_d=new O(1,0,0),yd=new O(0,1,0),vd=new O(0,0,1),Md={type:"added"},Tm={type:"removed"},Ys={type:"childadded",child:null},jh={type:"childremoved",child:null},Qh=!0,tc=!0,pi=class s extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Ze,i=new re,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ot}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Qh,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(_d,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_d,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?io.copy(t):io.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Br,io,this.up):bn.lookAt(io,Br,this.up),this.quaternion.setFromRotationMatrix(bn),n&&(bn.extractRotation(n.matrixWorld),qs.setFromRotationMatrix(bn),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),jh.child=t,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc=t}};pi.DEFAULT_UP=new O(0,1,0);var ee=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(h,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,m=.005;h.inputState.pinching&&u>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},xs={h:0,s:0,l:0};function ec(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=mm(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ec(a,r,t+1/3),this.g=ec(a,r,t),this.b=ec(a,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let i=bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return te.workingToColorSpace(ai.copy(this),t),Math.round(Zt(ai.r*255,0,255))*65536+Math.round(Zt(ai.g*255,0,255))*256+Math.round(Zt(ai.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(ai.copy(this),e);let i=ai.r,n=ai.g,r=ai.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Ue){te.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,n=ai.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(xs),Yi.s===0&&(Yi.h=xs.h),xs.s===0&&(xs.h=Yi.h);let i=Yh(Yi.h,xs.h,e),n=Yh(Yi.s,xs.s,e),r=Yh(Yi.l,xs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Gt;Gt.NAMES=bf;var Jr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var dr=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new O,wn=new O,ic=new O,En=new O,$s=new O,Ks=new O,Sd=new O,nc=new O,sc=new O,rc=new O,ac=new se,oc=new se,lc=new se,Zr=class s{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),$i.subVectors(t,e),n.cross($i);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){$i.subVectors(n,e),wn.subVectors(i,e),ic.subVectors(t,e);let a=$i.dot($i),o=$i.dot(wn),l=$i.dot(ic),h=wn.dot(wn),c=wn.dot(ic),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,m=(a*c-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,i),lc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(t,e,i,n){return $i.subVectors(i,e),wn.subVectors(t,e),$i.cross(wn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),$i.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;$s.subVectors(n,i),Ks.subVectors(r,i),nc.subVectors(t,i);let l=$s.dot(nc),h=Ks.dot(nc);if(l<=0&&h<=0)return e.copy(i);sc.subVectors(t,n);let c=$s.dot(sc),d=Ks.dot(sc);if(c>=0&&d<=c)return e.copy(n);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector($s,a);rc.subVectors(t,r);let f=$s.dot(rc),m=Ks.dot(rc);if(m>=0&&f<=m)return e.copy(r);let _=f*h-l*m;if(_<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(i).addScaledVector(Ks,o);let p=c*m-f*d;if(p<=0&&d-c>=0&&f-m>=0)return Sd.subVectors(r,n),o=(d-c)/(d-c+(f-m)),e.copy(n).addScaledVector(Sd,o);let g=1/(p+_+u);return a=_*g,o=u*g,e.copy(i).addScaledVector($s,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ki):Ki.fromBufferAttribute(r,a),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),so.subVectors(this.max,zr),Js.subVectors(t.a,zr),Zs.subVectors(t.b,zr),js.subVectors(t.c,zr),!hc(Rm,Js,Zs,js,so)))return!1;Xn.subVectors(Zs,Js),qn.subVectors(js,Zs),_s.subVectors(Js,js);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-_s.z,_s.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,_s.z,0,-_s.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-_s.y,_s.x,0];return hc(e,Js,Zs,js,so)?(ro.crossVectors(Xn,qn),e=[ro.x,ro.y,ro.z],hc(e,Js,Zs,js,so)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new O,new O,new O,new O,new O,new O,new O,new O],Ki=new O,no=new cn,Js=new O,Zs=new O,js=new O,Xn=new O,qn=new O,_s=new O,zr=new O,so=new O,ro=new O,ys=new O,Rm=[1,0,0,0,1,0,0,0,1];function hc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ys.fromArray(s,r);let o=n.x*Math.abs(ys.x)+n.y*Math.abs(ys.y)+n.z*Math.abs(ys.z),l=t.dot(ys),h=e.dot(ys),c=i.dot(ys);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Re=new O,ao=new Ht,Cm=0,Je=class extends hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?Yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xm(t,this.array)}};var jr=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qr=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Im=new cn,Hr=new O,cc=new O,Kn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Im.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Hr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(cc)),this.expandByPoint(Hr.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pm=0,Oi=new ne,uc=new pi,Qs=new O,bi=new cn,Gr=new cn,sn=new O,oo=new O,lo=new O,We=class s extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dm(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,i){return Oi.makeTranslation(t,e,i),this.applyMatrix4(Oi),this}scale(t,e,i){return Oi.makeScale(t,e,i),this.applyMatrix4(Oi),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,bi.min),lo.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(oo.addVectors(bi.min,Gr.min),lo.addVectors(bi.max,Gr.max),bi.expandByPoint(oo),bi.expandByPoint(lo)):(bi.expandByPoint(Gr.min),bi.expandByPoint(Gr.max))}bi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)sn.fromBufferAttribute(o,h),l&&(Qs.fromBufferAttribute(t,h),sn.add(Qs)),n=Math.max(n,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let c=new O,d=new O,u=new O,f=new Ht,m=new Ht,_=new Ht,p=new O,g=new O;function y(C,R,N){h[C]=h[R]=h[N]=1,c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,N),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),d.sub(c),u.sub(c),m.sub(f),_.sub(f);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(U),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(U),o[C].add(p),o[R].add(p),o[N].add(p),l[C].add(g),l[R].add(g),l[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,R=E.length;C<R;++C){let N=E[C],U=N.start,D=N.count;for(let k=U,W=Math.min(t.count,U+D);k<W;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let w=new O,T=new O,v=new O,x=new O;function b(C){v.fromBufferAttribute(n,C),x.copy(v);let R=o[C];w.copy(R),w.sub(v.multiplyScalar(v.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),T.crossVectors(x,R);let U=T.dot(l[C])<0?-1:1;a.setXYZW(C,w.x,w.y,w.z,U)}for(let C=0,R=i.count;C<R;++C)h[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new O,r=new O,a=new O,o=new O,l=new O,h=new O,c=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),c.subVectors(a,r),d.subVectors(n,r),c.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,p),o.add(c),l.add(c),h.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),d.subVectors(n,r),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*c;for(let g=0;g<c;g++)u[m++]=h[f++]}return new Je(u,c,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dc=new O,Lm=new O,Dm=new Ot,_i=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=dc.subVectors(i,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(dc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dm.getNormalMatrix(t),n=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nm=0,Jn=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Aa(),this.name="",this.type="Material",this.blending=xr,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=_r,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new _i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ho=new O,bd=new O,ta=class extends pi{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let i=0,n=e.length;i<n;i++){let r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,i=0){e=Math.abs(e);let n=this.levels,r;for(r=0;r<n.length&&!(e<n[r].distance);r++);return n.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){let n=e.splice(i,1);return this.remove(n[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let r=e[i].distance;if(e[i].object.visible&&this.transition===!1&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){ho.setFromMatrixPosition(this.matrixWorld);let n=t.ray.origin.distanceTo(ho);this.getObjectForDistance(n).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){ho.setFromMatrixPosition(t.matrixWorld),bd.setFromMatrixPosition(this.matrixWorld);let i=ho.distanceTo(bd)/t.zoom;e[0].object.visible=!0;let n,r;for(n=1,r=e.length;n<r;n++){let a=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(a-=a*e[n].hysteresis),i>=a)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}if(this._currentLevel=n-1,this._transitionProgress=0,this.transition===!0&&n<r&&e[n].hysteresis>0){let a=e[n].distance,o=a*(1-Math.min(e[n].hysteresis,1));i>o&&(e[n].object.visible=!0,this._transitionProgress=(i-o)/(a-o),n++)}for(;n<r;n++)e[n].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let i=this.levels;for(let n=0,r=i.length;n<r;n++){let a=i[n];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},An=new O,fc=new O,co=new O,uo=new O,Xo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){fc.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),uo.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=uo.dot(this.direction),l=-uo.dot(co),h=uo.lengthSq(),c=Math.abs(1-a*a),d,u,f,m;if(c>0)if(d=a*l-o,u=a*o-l,m=r*c,d>=0)if(u>=-m)if(u<=m){let _=1/c;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(fc).addScaledVector(co,u),f}intersectSphere(t,e){if(t.radius<0)return null;An.subVectors(t.center,this.origin);let i=An.dot(this.direction),n=An.dot(An)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,n=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,n=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=i.x-a.x,y=i.y-a.y,E=i.z-a.z,w=Math.abs(l),T=Math.abs(h),v=Math.abs(c),x,b,C,R,N,U,D,k,W,J,G,tt;if(w>=T&&w>=v?(C=l,U=d,W=m,tt=g,l>=0?(x=h,b=c,R=u,N=f,D=_,k=p,J=y,G=E):(x=c,b=h,R=f,N=u,D=p,k=_,J=E,G=y)):T>=v?(C=h,U=u,W=_,tt=y,h>=0?(x=c,b=l,R=f,N=d,D=p,k=m,J=E,G=g):(x=l,b=c,R=d,N=f,D=m,k=p,J=g,G=E)):(C=c,U=f,W=p,tt=E,c>=0?(x=l,b=h,R=d,N=u,D=m,k=_,J=g,G=y):(x=h,b=l,R=u,N=d,D=_,k=m,J=y,G=g)),C===0)return null;let q=x/C,it=b/C,Mt=1/C,St=R-q*U,Jt=N-it*U,Z=D-q*W,_t=k-it*W,wt=J-q*tt,It=G-it*tt,yt=wt*_t-It*Z,zt=St*It-Jt*wt,Te=Z*Jt-_t*St;if(n){if(yt<0||zt<0||Te<0)return null}else if((yt<0||zt<0||Te<0)&&(yt>0||zt>0||Te>0))return null;let Pt=yt+zt+Te;if(Pt===0)return null;let ce=Mt*(yt*U+zt*W+Te*tt);return(Pt>0?ce<0:ce>0)?null:this.at(ce/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wd=new ne,vs=new Xo,fo=new Kn,Ed=new O,po=new O,mo=new O,go=new O,Td=new O,Ad=new O,Rd=new O,xo=new Ht,_o=new Ht,yo=new Ht,pc=new se,vo=new se,Cd=new O,Mo=new O,Vt=class extends pi{constructor(t=new We,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){vo.setScalar(0);for(let h=0,c=a.length;h<c;h++){let d=l[h];d!==0&&(pc.fromBufferAttribute(a[h],e),o?vo.addScaledVector(pc,d):vo.addScaledVector(pc.sub(i),d))}i.add(vo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(fo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(fo,Ed)===null||vs.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(wd.copy(r).invert(),vs.copy(t.ray).applyMatrix4(wd),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=y,T=E;w<T;w+=3){let v=o.getX(w),x=o.getX(w+1),b=o.getX(w+2);n=So(this,g,t,i,h,c,d,v,x,b),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let y=o.getX(p),E=o.getX(p+1),w=o.getX(p+2);n=So(this,a,t,i,h,c,d,y,E,w),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=y,T=E;w<T;w+=3){let v=w,x=w+1,b=w+2;n=So(this,g,t,i,h,c,d,v,x,b),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let y=p,E=p+1,w=p+2;n=So(this,a,t,i,h,c,d,y,E,w),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Fm(s,t,e,i,n,r,a,o){let l;if(t.side===Xe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===dn,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Mo);return h<e.near||h>e.far?null:{distance:h,point:Mo.clone(),object:s}}function So(s,t,e,i,n,r,a,o,l,h){s.getVertexAttribute("position",o,po),s.getVertexAttribute("position",l,mo),s.getVertexAttribute("position",h,go);let c=Fm(s,t,e,i,po,mo,go,Cd);if(c){let d=new O;Zr.getBarycoord(Cd,po,mo,go,d),n&&(s.getVertexAttribute("uv",o,xo),s.getVertexAttribute("uv",l,_o),s.getVertexAttribute("uv",h,yo),c.uv=new Ht().addScaledVector(xo,d.x).addScaledVector(_o,d.y).addScaledVector(yo,d.z)),r&&(s.getVertexAttribute("uv1",o,xo),s.getVertexAttribute("uv1",l,_o),s.getVertexAttribute("uv1",h,yo),c.uv1=new Ht().addScaledVector(xo,d.x).addScaledVector(_o,d.y).addScaledVector(yo,d.z)),a&&(s.getVertexAttribute("normal",o,Td),s.getVertexAttribute("normal",l,Ad),s.getVertexAttribute("normal",h,Rd),c.normal=new O().addScaledVector(Td,d.x).addScaledVector(Ad,d.y).addScaledVector(Rd,d.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new O,materialIndex:0};Zr.getNormal(po,mo,go,u.normal),c.face=u,c.barycoord=d}return c}var Ss=class extends oi{constructor(t=null,e=1,i=1,n,r,a,o,l,h=be,c=be,d,u){super(null,a,o,l,h,c,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class extends Je{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new ne,Id=new ne,bo=[],Pd=new cn,Um=new ne,Vr=new Vt,Wr=new Kn,ea=class extends Vt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new un(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,tr),Pd.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,tr),Wr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,tr),Id.multiplyMatrices(i,tr),Vr.matrixWorld=Id,Vr.raycast(t,bo);for(let a=0,o=bo.length;a<o;a++){let l=bo[a];l.instanceId=r,l.object=this,e.push(l)}bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(n*this.count),n,this.count,vr,Ti));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new Kn,Om=new Ht(.5,.5),wo=new O,Zn=class{constructor(t=new _i,e=new _i,i=new _i,n=new _i,r=new _i,a=new _i){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],y=r[12],E=r[13],w=r[14],T=r[15];if(n[0].setComponents(h-a,f-c,g-m,T-y).normalize(),n[1].setComponents(h+a,f+c,g+m,T+y).normalize(),n[2].setComponents(h+o,f+d,g+_,T+E).normalize(),n[3].setComponents(h-o,f-d,g-_,T-E).normalize(),i)n[4].setComponents(l,u,p,w).normalize(),n[5].setComponents(h-l,f-u,g-p,T-w).normalize();else if(n[4].setComponents(h-l,f-u,g-p,T-w).normalize(),e===ki)n[5].setComponents(h+l,f+u,g+p,T+w).normalize();else if(e===or)n[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=Om.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(wo.x=n.normal.x>0?t.max.x:t.min.x,wo.y=n.normal.y>0?t.max.y:t.min.y,wo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new ne,qo=class s{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Zn),i[n].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Zn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ia=class extends oi{constructor(t=[],e=Ln,i,n,r,a,o,l,h,c){super(t,e,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends oi{constructor(t,e,i,n,r,a,o,l,h){super(t,e,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends oi{constructor(t,e,i=ji,n,r,a,o=be,l=be,h,c=ln,d=1){if(c!==ln&&c!==fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends Pn{constructor(t,e=ji,i=Ln,n,r,a=be,o=be,l,h=ln){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,i,n,r,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zi=class s extends We{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(d,2));function m(_,p,g,y,E,w,T,v,x,b,C){let R=w/x,N=T/b,U=w/2,D=T/2,k=v/2,W=x+1,J=b+1,G=0,tt=0,q=new O;for(let it=0;it<J;it++){let Mt=it*N-D;for(let St=0;St<W;St++){let Jt=St*R-U;q[_]=Jt*y,q[p]=Mt*E,q[g]=k,h.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[g]=v>0?1:-1,c.push(q.x,q.y,q.z),d.push(St/x),d.push(1-it/b),G+=1}}for(let it=0;it<b;it++)for(let Mt=0;Mt<x;Mt++){let St=u+Mt+W*it,Jt=u+Mt+W*(it+1),Z=u+(Mt+1)+W*(it+1),_t=u+(Mt+1)+W*it;l.push(St,Jt,_t),l.push(Jt,Z,_t),tt+=6}o.addGroup(f,tt,C),f+=tt,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fr=class s extends We{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],c=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=i*2+r,_=n+1,p=new O,g=new O;for(let y=0;y<=m;y++){let E=0,w=0,T=0,v=0;if(y<=i){let C=y/i,R=C*Math.PI/2;w=-c-t*Math.cos(R),T=t*Math.sin(R),v=-t*Math.cos(R),E=C*d}else if(y<=i+r){let C=(y-i)/r;w=-c+C*e,T=t,v=0,E=d+C*u}else{let C=(y-i-r)/i,R=C*Math.PI/2;w=c+t*Math.sin(R),T=t*Math.cos(R),v=t*Math.sin(R),E=d+u+C*d}let x=Math.max(0,Math.min(1,E/f)),b=0;y===0?b=-.5/n:y===m&&(b=.5/n);for(let C=0;C<=n;C++){let R=C/n,N=R*Math.PI*2,U=Math.sin(N),D=Math.cos(N);g.x=-T*D,g.y=w,g.z=T*U,o.push(g.x,g.y,g.z),p.set(-T*D,v,T*U),p.normalize(),l.push(p.x,p.y,p.z),h.push(R+b,x)}if(y>0){let C=(y-1)*_;for(let R=0;R<n;R++){let N=C+R,U=C+R+1,D=y*_+R,k=y*_+R+1;a.push(N,U,D),a.push(U,k,D)}}}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ra=class s extends We{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new O,c=new Ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[u]/t+1)/2,c.y=(a[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bs=class s extends We{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let c=[],d=[],u=[],f=[],m=0,_=[],p=i/2,g=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function y(){let w=new O,T=new O,v=0,x=(e-t)/i;for(let b=0;b<=r;b++){let C=[],R=b/r,N=R*(e-t)+t;for(let U=0;U<=n;U++){let D=U/n,k=D*l+o,W=Math.sin(k),J=Math.cos(k);T.x=N*W,T.y=-R*i+p,T.z=N*J,d.push(T.x,T.y,T.z),w.set(W,x,J).normalize(),u.push(w.x,w.y,w.z),f.push(D,1-R),C.push(m++)}_.push(C)}for(let b=0;b<n;b++)for(let C=0;C<r;C++){let R=_[C][b],N=_[C+1][b],U=_[C+1][b+1],D=_[C][b+1];(t>0||C!==0)&&(c.push(R,N,D),v+=3),(e>0||C!==r-1)&&(c.push(N,U,D),v+=3)}h.addGroup(g,v,0),g+=v}function E(w){let T=m,v=new Ht,x=new O,b=0,C=w===!0?t:e,R=w===!0?1:-1;for(let U=1;U<=n;U++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;let N=m;for(let U=0;U<=n;U++){let k=U/n*l+o,W=Math.cos(k),J=Math.sin(k);x.x=C*J,x.y=p*R,x.z=C*W,d.push(x.x,x.y,x.z),u.push(0,R,0),v.x=W*.5+.5,v.y=J*.5*R+.5,f.push(v.x,v.y),m++}for(let U=0;U<n;U++){let D=T+U,k=N+U;w===!0?c.push(k,k+1,D):c.push(k+1,k,D),b+=3}h.addGroup(g,b,w===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yo=class s extends We{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),h(i),c(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new O,w=new O,T=new O;for(let v=0;v<e.length;v+=3)f(e[v+0],E),f(e[v+1],w),f(e[v+2],T),l(E,w,T,y)}function l(y,E,w,T){let v=T+1,x=[];for(let b=0;b<=v;b++){x[b]=[];let C=y.clone().lerp(w,b/v),R=E.clone().lerp(w,b/v),N=v-b;for(let U=0;U<=N;U++)U===0&&b===v?x[b][U]=C:x[b][U]=C.clone().lerp(R,U/N)}for(let b=0;b<v;b++)for(let C=0;C<2*(v-b)-1;C++){let R=Math.floor(C/2);C%2===0?(u(x[b][R+1]),u(x[b+1][R]),u(x[b][R])):(u(x[b][R+1]),u(x[b+1][R+1]),u(x[b+1][R]))}}function h(y){let E=new O;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(y),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function c(){let y=new O;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let w=p(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(w,1-T)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){let E=a[y+0],w=a[y+2],T=a[y+4],v=Math.max(E,w,T),x=Math.min(E,w,T);v>.9&&x<.1&&(E<.2&&(a[y+0]+=1),w<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,E){let w=y*3;E.x=t[w+0],E.y=t[w+1],E.z=t[w+2]}function m(){let y=new O,E=new O,w=new O,T=new O,v=new Ht,x=new Ht,b=new Ht;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),w.set(r[C+6],r[C+7],r[C+8]),v.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),T.copy(y).add(E).add(w).divideScalar(3);let N=p(T);_(v,R+0,y,N),_(x,R+2,E,N),_(b,R+4,w,N)}}function _(y,E,w,T){T<0&&y.x===1&&(a[E]=y.x-1),w.x===0&&w.z===0&&(a[E]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var aa=class s extends Yo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ws=class s extends We{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,d=t/o,u=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<c;g++){let y=g*u-a;for(let E=0;E<h;E++){let w=E*d-r;m.push(w,-y,0),_.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let E=y+h*g,w=y+h*(g+1),T=y+1+h*(g+1),v=y+1+h*g;f.push(E,w,v),f.push(w,T,v)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Is(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Dd(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Dd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function hi(s){let t={};for(let e=0;e<s.length;e++){let i=Is(s[e]);for(let n in i)t[n]=i[n]}return t}function Dd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function km(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $c(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var wf={clone:Is,merge:hi},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ko=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Eo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var jn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends jn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=t,o=2*e-i;break;case yc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:a=t,l=2*i-e;break;case yc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),_=m*m,p=_*m,g=-u*p+2*u*_-u*m,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*m+1,E=(-1-f)*p+(1.5+f)*_+.5*m,w=f*p-f*_;for(let T=0;T!==o;++T)r[T]=g*a[c+T]+y*a[h+T]+E*a[l+T]+w*a[d+T];return r}},jo=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},Qo=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends jn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let m=(i-e)/(n-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[h+p]*_+a[l+p]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[h+m],p=a[l+m],g=f*u+m*2,y=d[g],E=d[g+1],w=t*u+m*2,T=c[w],v=c[w+1],x=Gm(i,e,y,T,n);r[m]=Ef(x,_,E,v,p)}return r}};function Ef(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Hm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Gm(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Ef(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Hm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Eo(t.settings)&&(i.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Eo(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Eo(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&pm(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){Nt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Eo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Nd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Fd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=zo;var Qn=class extends Ei{constructor(t,e,i){super(t,e,i)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Xr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};el.prototype.ValueTypeName="color";var il=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};il.prototype.ValueTypeName="number";var nl=class extends jn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)re.slerpFlat(r,0,a,h-o,a,h,l);return r}},oa=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ei{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Xr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};sl.prototype.ValueTypeName="vector";var Po={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Ud(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Ud(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ud(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var rl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&n.onStart!==void 0&&n.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],m=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new rl,pr=class{constructor(t){this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=new WeakMap,al=class extends pr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Po.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ir.get(a);d===void 0&&(d=[],ir.set(a,d)),d.push({onLoad:e,onError:n})}return a}let o=lr("img");function l(){c(),e&&e(this);let d=ir.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}ir.delete(this),r.manager.itemEnd(t)}function h(d){c(),n&&n(d),Po.remove(`image:${t}`);let u=ir.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Po.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var la=class extends pr{constructor(t){super(t)}load(t,e,i,n){let r=new oi,a=new al(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},ha=class extends pi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ca=class extends ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mc=new ne,Od=new O,kd=new O,ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,h=n?n.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},To=new O,Ao=new re,rn=new O,ua=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Ao,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(To,Ao,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,rn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Yn=new O,Bd=new Ht,zd=new Ht,fi=class extends ua{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,zd),e.subVectors(zd,Bd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var da=class extends ua{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vc=class extends ol{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Es=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var nr=-90,sr=1,mr=class extends pi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new fi(nr,sr,t,e);n.layers=this.layers,this.add(n);let r=new fi(nr,sr,t,e);r.layers=this.layers,this.add(r);let a=new fi(nr,sr,t,e);a.layers=this.layers,this.add(a);let o=new fi(nr,sr,t,e);o.layers=this.layers,this.add(o);let l=new fi(nr,sr,t,e);l.layers=this.layers,this.add(l);let h=new fi(nr,sr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ll=class extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kc="\\[\\]\\.:\\/",Vm=new RegExp("["+Kc+"]","g"),Jc="[^"+Kc+"]",Wm="[^"+Kc.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",Jc),qm=/(WCOD+)?/.source.replace("WCOD",Wm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),$m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Km=new RegExp("^"+Xm+qm+Ym+$m+"$"),Jm=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],Mc=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){let e=Km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Jm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(i)||Ro.includes(e.objectIndex)||Ro.includes(n)||Ro.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Mc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q1=new Float32Array(1);var Sc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var Rn=Zm();function Zm(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function jm(s){Math.abs(s)>65504&&Ft("DataUtils.toHalfFloat(): Value out of range."),s=Zt(s,-65504,65504),Rn.floatView[0]=s;let t=Rn.uint32View[0],e=t>>23&511;return Rn.baseTable[e]+((t&8388607)>>Rn.shiftTable[e])}function Qm(s){let t=s>>10;return Rn.uint32View[0]=Rn.mantissaTable[Rn.offsetTable[t]+(s&1023)]+Rn.exponentTable[t],Rn.floatView[0]}var pa=class{static toHalfFloat(t){return jm(t)}static fromHalfFloat(t){return Qm(t)}};function Zc(s,t,e,i){let n=t0(i);switch(e){case zc:return s*t;case vr:return s*t/n.components*n.byteLength;case fl:return s*t/n.components*n.byteLength;case is:return s*t*2/n.components*n.byteLength;case pl:return s*t*2/n.components*n.byteLength;case Hc:return s*t*3/n.components*n.byteLength;case Ri:return s*t*4/n.components*n.byteLength;case ml:return s*t*4/n.components*n.byteLength;case Ma:case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ba:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:case yl:return Math.max(s,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(s,8)*Math.max(t,8)/2;case vl:case Ml:case bl:case wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Ea:case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zl:case Hl:case Gl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ta:case Xl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(s){switch(s){case li:case Uc:return{byteLength:1,components:1};case yr:case Oc:case Ai:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case ji:case cl:case Ti:return{byteLength:4,components:1};case kc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $f(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function i0(s){let t=new WeakMap;function e(l,h){let c=l.array,d=l.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,c,d),l.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=s.HALF_FLOAT;else if(c instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,c){let d=h.array,u=h.updateRanges;if(s.bindBuffer(c,l),u.length===0)s.bufferSubData(c,0,d);else{u.sort(n);let f=0;for(let m=1;m<u.length;m++){let _=u[f],p=u[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let p=u[m];s.bufferSubData(c,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ANISOTROPY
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,tg=`uniform sampler2D dfgLUT;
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
}`,eg=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:n0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:l0,aomap_fragment:h0,aomap_pars_fragment:c0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:M0,color_fragment:S0,color_pars_fragment:b0,color_pars_vertex:w0,color_vertex:E0,common:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:I0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:F0,envmap_pars_fragment:U0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:$0,envmap_vertex:k0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:H0,fog_pars_fragment:G0,gradientmap_pars_fragment:V0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:K0,lights_toon_pars_fragment:J0,lights_phong_fragment:Z0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ig,lights_fragment_end:ng,lightprobes_pars_fragment:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:lg,map_fragment:hg,map_pars_fragment:cg,map_particle_fragment:ug,map_particle_pars_fragment:dg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:_g,morphtarget_vertex:yg,normal_fragment_begin:vg,normal_fragment_maps:Mg,normal_pars_fragment:Sg,normal_pars_vertex:bg,normal_vertex:wg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Ig,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ng,dithering_pars_fragment:Fg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Bg,shadowmap_vertex:zg,shadowmask_pars_fragment:Hg,skinbase_vertex:Gg,skinning_pars_vertex:Vg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:$g,tonemapping_pars_fragment:Kg,transmission_fragment:Jg,transmission_pars_fragment:Zg,uv_pars_fragment:jg,uv_pars_vertex:Qg,uv_vertex:tx,worldpos_vertex:ex,background_vert:ix,background_frag:nx,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ax,cube_frag:ox,depth_vert:lx,depth_frag:hx,distance_vert:cx,distance_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:_x,meshlambert_frag:yx,meshmatcap_vert:vx,meshmatcap_frag:Mx,meshnormal_vert:Sx,meshnormal_frag:bx,meshphong_vert:wx,meshphong_frag:Ex,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Nx,sprite_frag:Fx},Ia=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ia(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Zi(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:As});r.uniforms.tEquirect.value=e;let a=new Vt(n,r),o=e.minFilter;return e.minFilter===Dn&&(e.minFilter=Ce),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Vt(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ln||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(s,t,e){return new Ia(s,{minFilter:Dn,generateMipmaps:t,type:Ai,colorSpace:qr,depthBuffer:e})}function wr(s,t,e){return new je({name:s,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Xe,blending:As,depthTest:!1,depthWrite:!1})}function Af(s){return wr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(s){return wr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ux=256,Cf=256,Ox=512,tu=class{constructor(t){this._cubeMapGenerator=new Jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Yl(6/r),16),Ux),o=Math.min(2*a,Cf),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Zl(a,!1,!1),i.texture.minFilter=Ce);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Ln||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yl(n),Cf),Ox);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function kx(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},mn={basic:{uniforms:hi([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:hi([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:hi([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:hi([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:hi([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:hi([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:hi([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:hi([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:hi([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:hi([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:hi([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:hi([xt.common,xt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:hi([xt.lights,xt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};mn.physical={uniforms:hi([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var $l={r:0,b:0,g:0},Bx=new ne,Kf=new Ot;Kf.set(-1,0,0,0,1,0,0,0,1);function zx(s,t,e,i,n,r){let a=new Gt(0),o=n===!0?0:1,l,h,c=null,d=0,u=null,f=new WeakMap,m=null;function _(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let x=v.mapping;(x===Ln||x===es||x===ya||x===va)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(T):v=t.get(v)}return v}function p(T){let v=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==b){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new tu(s)),x.renderTarget=m.fromTexture(v,b,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let v=!1,x=_(T);x===null?E(a,o):x&&x.isColor&&(E(x,1),v=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(T,v){let x=_(v);x&&x.isCubeTexture?(h===void 0&&(h=new Vt(new Zi(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Is(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Kf),h.material.toneMapped=te.getTransfer(x.colorSpace)!==le,(c!==x||d!==x.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,c=x,d=x.version,u=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Vt(new ws(2,2),new je({name:"BackgroundMaterial",uniforms:Is(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,c=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,v){T.getRGB($l,$c(s)),e.buffers.color.setClear($l.r,$l.g,$l.b,v,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:g,addToRenderList:y,dispose:w}}function Hx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(N,U,D,k,W){let J=!1,G=d(N,k,D,U);r!==G&&(r=G,h(r.object)),J=f(N,k,D,W),J&&m(N,k,D,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,w(N,U,D,k),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function h(N){return s.bindVertexArray(N)}function c(N){return s.deleteVertexArray(N)}function d(N,U,D,k){let W=k.wireframe===!0,J=i[U.id];J===void 0&&(J={},i[U.id]=J);let G=N.isInstancedMesh===!0?N.id:0,tt=J[G];tt===void 0&&(tt={},J[G]=tt);let q=tt[D.id];q===void 0&&(q={},tt[D.id]=q);let it=q[W];return it===void 0&&(it=u(l()),q[W]=it),it}function u(N){let U=[],D=[],k=[];for(let W=0;W<e;W++)U[W]=0,D[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:k,object:N,attributes:{},index:null}}function f(N,U,D,k){let W=r.attributes,J=U.attributes,G=0,tt=D.getAttributes();for(let q in tt)if(tt[q].location>=0){let Mt=W[q],St=J[q];if(St===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),Mt===void 0||Mt.attribute!==St||St&&Mt.data!==St.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function m(N,U,D,k){let W={},J=U.attributes,G=0,tt=D.getAttributes();for(let q in tt)if(tt[q].location>=0){let Mt=J[q];Mt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor));let St={};St.attribute=Mt,Mt&&Mt.data&&(St.data=Mt.data),W[q]=St,G++}r.attributes=W,r.attributesNum=G,r.index=k}function _(){let N=r.newAttributes;for(let U=0,D=N.length;U<D;U++)N[U]=0}function p(N){g(N,0)}function g(N,U){let D=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;D[N]=1,k[N]===0&&(s.enableVertexAttribArray(N),k[N]=1),W[N]!==U&&(s.vertexAttribDivisor(N,U),W[N]=U)}function y(){let N=r.newAttributes,U=r.enabledAttributes;for(let D=0,k=U.length;D<k;D++)U[D]!==N[D]&&(s.disableVertexAttribArray(D),U[D]=0)}function E(N,U,D,k,W,J,G){G===!0?s.vertexAttribIPointer(N,U,D,W,J):s.vertexAttribPointer(N,U,D,k,W,J)}function w(N,U,D,k){_();let W=k.attributes,J=D.getAttributes(),G=U.defaultAttributeValues;for(let tt in J){let q=J[tt];if(q.location>=0){let it=W[tt];if(it===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(it=N.instanceColor)),it!==void 0){let Mt=it.normalized,St=it.itemSize,Jt=t.get(it);if(Jt===void 0)continue;let Z=Jt.buffer,_t=Jt.type,wt=Jt.bytesPerElement,It=_t===s.INT||_t===s.UNSIGNED_INT||it.gpuType===cl;if(it.isInterleavedBufferAttribute){let yt=it.data,zt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Te=it.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Pt=0;Pt<q.locationSize;Pt++)g(q.location+Pt,yt.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)p(q.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Pt=0;Pt<q.locationSize;Pt++)E(q.location+Pt,St/q.locationSize,_t,Mt,zt*wt,(Te+St/q.locationSize*Pt)*wt,It)}else{if(it.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)g(q.location+yt,it.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let yt=0;yt<q.locationSize;yt++)p(q.location+yt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let yt=0;yt<q.locationSize;yt++)E(q.location+yt,St/q.locationSize,_t,Mt,St*wt,St/q.locationSize*yt*wt,It)}}else if(G!==void 0){let Mt=G[tt];if(Mt!==void 0)switch(Mt.length){case 2:s.vertexAttrib2fv(q.location,Mt);break;case 3:s.vertexAttrib3fv(q.location,Mt);break;case 4:s.vertexAttrib4fv(q.location,Mt);break;default:s.vertexAttrib1fv(q.location,Mt)}}}}y()}function T(){C();for(let N in i){let U=i[N];for(let D in U){let k=U[D];for(let W in k){let J=k[W];for(let G in J)c(J[G].object),delete J[G];delete k[W]}}delete i[N]}}function v(N){if(i[N.id]===void 0)return;let U=i[N.id];for(let D in U){let k=U[D];for(let W in k){let J=k[W];for(let G in J)c(J[G].object),delete J[G];delete k[W]}}delete i[N.id]}function x(N){for(let U in i){let D=i[U];for(let k in D){let W=D[k];if(W[N.id]===void 0)continue;let J=W[N.id];for(let G in J)c(J[G].object),delete J[G];delete W[N.id]}}}function b(N){for(let U in i){let D=i[U],k=N.isInstancedMesh===!0?N.id:0,W=D[k];if(W!==void 0){for(let J in W){let G=W[J];for(let tt in G)c(G[tt].object),delete G[tt];delete W[J]}delete D[k],Object.keys(D).length===0&&delete i[U]}}}function C(){R(),a=!0,r!==n&&(r=n,h(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Gx(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ri&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==li&&x!==Ti&&!b&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Ft("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),v=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:w,maxSamples:T,samples:v}}function Wx(s){let t=this,e=null,i=0,n=!1,r=!1,a=new _i,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!n||m===null||m.length===0||r&&!p)r?c(null):h();else{let y=r?0:i,E=y*4,w=g.clippingState||null;l.value=w,w=c(m,u,E,f);for(let T=0;T!==E;++T)w[T]=e[T];g.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(d,u,f,m){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,w=f;E!==_;++E,w+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var If=256,Xx=3,qx=20,Jf=256,Zf=16,Yx=3,$x=new O,Kx=new Gt,br=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=$x}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Kx));let p=new mr(i,n,c);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,Yl(t))}_fromTexture(t,e){t.mapping===Ln||t.mapping===es?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Zl(t,!1,!1),i=Math.log2(t)-Xx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jx(),this._integrationMaterial=Zx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Yx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Jx(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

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
	`)}function Zx(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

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
	`)}function jx(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function Qx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ya||f===va)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Ia(m.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",h),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===ya||f===va,_=f===Ln||f===es;if(m||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new br(s)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new br(s)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function o(u,f){return f===ya?u.mapping=Ln:f===va&&(u.mapping=es),u}function l(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function t_(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&on("WebGLRenderer: "+i+" extension not supported."),n}}}function e_(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function c(m){let _=m.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function d(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,E=p.count>=65535?Qr:jr,w=new E(Math.ceil(y/3)*6,1),T=w.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,C=0;b<y;b+=3){let R=x[b+0],N=x[b+1],U=x[b+2];T[C++]=R,T[C++]=N,T[C++]=N,T[C++]=U,T[C++]=U,T[C++]=R}}else{g=p.version;for(let x=0,b=0;x<y;x+=3){let C=x+0,R=x+1,N=x+2;T[b++]=C,T[b++]=R,T[b++]=R,T[b++]=N,T[b++]=N,T[b++]=C}}w.version=g;let v=r.get(m);v&&t.remove(v),r.set(m,w)}function u(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in n){let _=n[m].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function i_(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function h(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function c(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function n_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function s_(s,t,e){let i=new WeakMap,n=new se;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let w=o.attributes.position.count*E,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let v=new Float32Array(w*T*4*d),x=new $r(v,w,T,d);x.type=Ti,x.needsUpdate=!0;let b=E*4;for(let R=0;R<d;R++){let N=p[R],U=g[R],D=y[R],k=w*T*4*R;for(let W=0;W<N.count;W++){let J=W*b;f===!0&&(n.fromBufferAttribute(N,W),v[k+J+0]=n.x,v[k+J+1]=n.y,v[k+J+2]=n.z,v[k+J+3]=0),m===!0&&(n.fromBufferAttribute(U,W),v[k+J+4]=n.x,v[k+J+5]=n.y,v[k+J+6]=n.z,v[k+J+7]=0),_===!0&&(n.fromBufferAttribute(D,W),v[k+J+8]=n.x,v[k+J+9]=n.y,v[k+J+10]=n.z,v[k+J+11]=D.itemSize===4?n.w:1)}}u={count:d,texture:x,size:new Ht(w,T)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function r_(s,t,e,i,n){let r=new WeakMap;function a(h){let c=n.render.frame,d=h.geometry,u=t.get(h,d);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var a_={[Rc]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function o_(s,t,e,i,n,r){let a=new wi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new We;c.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new de([0,2,0,0,2,0],2));let d=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Vt(c,d),f=new da(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,y=null,E=[],w=!1,T=performance.now();this.setSize=function(v,x){a.setSize(v,x),o!==null&&o.setSize(v,x),l!==null&&l.setSize(v,x);for(let b=0;b<E.length;b++){let C=E[b];C.setSize&&C.setSize(v,x)}},this.setEffects=function(v){E=v,w=E.length>0&&E[0].isRenderPass===!0;let x=a.width,b=a.height;E.length>0&&o===null&&(o=new wi(x,b,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new wi(x,b,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&E.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new Pn(x,b),r===!0&&(h.format=fn,h.type=Cs)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(x,b),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(v,x){if(p||v.toneMapping===Bi&&E.length===0)return!1;if(y=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return w===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Bi,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=g,p=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let C=a,R=o;for(let N=0;N<E.length;N++){let U=E[N];U.enabled!==!1&&(U.render(v,R,C,b),U.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(m!==v.outputColorSpace||_!==v.toneMapping){m=v.outputColorSpace,_=v.toneMapping,d.defines={},te.getTransfer(m)===le&&(d.defines.SRGB_TRANSFER="");let N=a_[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(y),v.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var jf=new oi,Qf=new Pn(1,1),tp=new na(1),ep=new $r,ip=new Wo,np=new ia,Pf=[],Lf=[],Df=new Float32Array(16),Nf=new Float32Array(9),Ff=new Float32Array(4);function Er(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Pf[n];if(r===void 0&&(r=new Float32Array(n),Pf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ql(s,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function l_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function c_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function u_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function d_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;Ff.set(i),s.uniformMatrix2fv(this.addr,!1,Ff),Be(e,i)}}function f_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;Nf.set(i),s.uniformMatrix3fv(this.addr,!1,Nf),Be(e,i)}}function p_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ke(e,i))return;Df.set(i),s.uniformMatrix4fv(this.addr,!1,Df),Be(e,i)}}function m_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function g_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function x_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function __(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function y_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function v_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function M_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function S_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function th(s){return s.version===0&&(s.compareFunction=Wc,s.needsUpdate=!0),s}function b_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=th(Qf):r=jf,e.setTexture2D(t||r,n)}function w_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||ip,n)}function E_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=th(tp):r=np,e.setTextureCube(t||r,n)}function T_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ep,n)}function A_(s){switch(s){case 5126:return l_;case 35664:return h_;case 35665:return c_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return y_;case 36294:return v_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}function R_(s,t){s.uniform1fv(this.addr,t)}function C_(s,t){let e=Er(t,this.size,2);s.uniform2fv(this.addr,e)}function I_(s,t){let e=Er(t,this.size,3);s.uniform3fv(this.addr,e)}function P_(s,t){let e=Er(t,this.size,4);s.uniform4fv(this.addr,e)}function L_(s,t){let e=Er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function D_(s,t){let e=Er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function N_(s,t){let e=Er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function F_(s,t){s.uniform1iv(this.addr,t)}function U_(s,t){s.uniform2iv(this.addr,t)}function O_(s,t){s.uniform3iv(this.addr,t)}function k_(s,t){s.uniform4iv(this.addr,t)}function B_(s,t){s.uniform1uiv(this.addr,t)}function z_(s,t){s.uniform2uiv(this.addr,t)}function H_(s,t){s.uniform3uiv(this.addr,t)}function G_(s,t){s.uniform4uiv(this.addr,t)}function V_(s,t,e){let i=this.cache,n=t.length,r=Ql(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=th(Qf):a=jf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function W_(s,t,e){let i=this.cache,n=t.length,r=Ql(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||ip,r[a])}function X_(s,t,e){let i=this.cache,n=t.length,r=Ql(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=th(tp):a=np;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function q_(s,t,e){let i=this.cache,n=t.length,r=Ql(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ep,r[a])}function Y_(s){switch(s){case 5126:return R_;case 35664:return C_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return U_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return B_;case 36294:return z_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},jc=/(\w+)(\])?(\[|\.)?/g;function Uf(s,t){s.seq.push(t),s.map[t.id]=t}function $_(s,t,e){let i=s.name,n=i.length;for(jc.lastIndex=0;;){let r=jc.exec(i),a=jc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){Uf(e,h===void 0?new eu(o,s,t):new iu(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new nu(o),Uf(e,d)),e=d}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Of(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var K_=37297,J_=0;function Z_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var kf=new Ot;function j_(s){te._getMatrix(kf,te.workingColorSpace,s);let t=`mat3( ${kf.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Yr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Z_(s.getShaderSource(t),o)}else return r}function Q_(s,t){let e=j_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ty={[Rc]:"Linear",[Cc]:"Reinhard",[Ic]:"Cineon",[_a]:"ACESFilmic",[Lc]:"AgX",[Dc]:"Neutral",[Pc]:"Custom"};function ey(s,t){let e=ty[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new O;function iy(){te.getLuminanceCoefficients(Kl);let s=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ny(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function sy(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ry(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ca(s){return s!==""}function zf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(s){return s.replace(ay,oy)}function oy(s,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return su(e)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(s){return s.replace(ly,hy)}function hy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Vf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var cy={[Ts]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function uy(s){return cy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[es]:"ENVMAP_MODE_REFRACTION"};function fy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var py={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function my(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":py[s.combine]||"ENVMAP_BLENDING_NONE"}function gy(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=uy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=fy(e),d=my(e),u=ny(e),f=sy(r),m=n.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ca).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ca).join(`
`),p.length>0&&(p+=`
`)):(_=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),p=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),a=su(a),a=zf(a,e),a=Hf(a,e),o=su(o),o=zf(o,e),o=Hf(o,e),a=Gf(a),o=Gf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+_+a,E=g+p+o,w=Of(n,n.VERTEX_SHADER,y),T=Of(n,n.FRAGMENT_SHADER,E);n.attachShader(m,w),n.attachShader(m,T),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function v(R){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(m)||"",U=n.getShaderInfoLog(w)||"",D=n.getShaderInfoLog(T)||"",k=N.trim(),W=U.trim(),J=D.trim(),G=!0,tt=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,w,T);else{let q=Bf(n,w,"vertex"),it=Bf(n,T,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+q+`
`+it)}else k!==""?Ft("WebGLProgram: Program Info Log:",k):(W===""||J==="")&&(tt=!1);tt&&(R.diagnostics={runnable:G,programLog:k,vertexShader:{log:W,prefix:_},fragmentShader:{log:J,prefix:p}})}n.deleteShader(w),n.deleteShader(T),x=new Sr(n,m),b=ry(n,m)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,K_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var xy=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new au(t),e.set(t,i)),i}},au=class{constructor(t){this.id=xy++,this.code=t,this.usedTimes=0}};function _y(s){return s===is||s===Ea||s===Ta}function yy(s,t,e,i,n,r){let a=new Kr,o=new ru,l=new Set,h=[],c=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,C,R,N,U){let D=R.fog,k=N.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||W,J),tt=u[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let it=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Mt=it!==void 0?it.length:0,St=0;k.morphAttributes.position!==void 0&&(St=1),k.morphAttributes.normal!==void 0&&(St=2),k.morphAttributes.color!==void 0&&(St=3);let Jt,Z,_t,wt;if(tt){let gt=mn[tt];Jt=gt.vertexShader,Z=gt.fragmentShader}else{Jt=x.vertexShader,Z=x.fragmentShader;let gt=o.getVertexShaderStage(x),Xt=o.getFragmentShaderStage(x);o.update(x,gt,Xt),_t=gt.id,wt=Xt.id}let It=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),zt=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,Pt=!!x.map,ce=!!x.matcap,ye=!!G,jt=ye&&G.isPMREMTexture===!0,$e=!!x.aoMap,we=!!x.lightMap,Di=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Vi=!!x.displacementMap,Ke=!!x.emissiveMap,Mi=!!x.metalnessMap,Ni=!!x.roughnessMap,Fi=x.anisotropy>0,F=x.clearcoat>0,Ui=x.diffuseRoughness>0,Me=x.dispersion>0,Se=x.retroreflectivity>0,ct=x.iridescence>0,Ne=x.sheen>0,Lt=x.transmission>0,kt=Fi&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,st=Ui&&!!x.diffuseRoughnessMap,Q=ct&&!!x.iridescenceMap,lt=ct&&!!x.iridescenceThicknessMap,ut=Ne&&!!x.sheenColorMap,$=Ne&&!!x.sheenRoughnessMap,K=!!x.specularMap,ht=!!x.specularColorMap,bt=!!x.specularIntensityMap,I=Lt&&!!x.transmissionMap,Y=Lt&&!!x.thicknessMap,rt=!!x.gradientMap,ot=!!x.alphaMap,pt=x.alphaTest>0,mt=!!x.alphaHash,Dt=!!x.extensions,at=Bi;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(at=s.toneMapping);let Wt=jt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Rt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Jt,fragmentShader:Z,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:zt,instancingColor:zt&&N.instanceColor!==null,instancingMorph:zt&&N.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:ce,envMap:ye,envMapMode:ye&&G.mapping,envMapPMREM:jt,envMapMaxLod:jt?Wt.length-1:null,envMapSize:jt?Wt[0].width:null,aoMap:$e,lightMap:we,bumpMap:Di,normalMap:ve,displacementMap:Vi,emissiveMap:Ke,normalMapObjectSpace:ve&&x.normalMapType===uf,normalMapTangentSpace:ve&&x.normalMapType===ql,packedNormalMap:ve&&x.normalMapType===ql&&_y(x.normalMap.format),metalnessMap:Mi,roughnessMap:Ni,anisotropy:Fi,anisotropyMap:kt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:Ui,diffuseRoughnessMap:st,dispersion:Me,retroreflection:Se,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:Ne,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:K,specularColorMap:ht,specularIntensityMap:bt,transmission:Lt,transmissionMap:I,thicknessMap:Y,gradientMap:rt,opaque:x.transparent===!1&&x.blending===xr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:pt,alphaHash:mt,combine:x.combine,mapUv:Pt&&f(x.map.channel),aoMapUv:$e&&f(x.aoMap.channel),lightMapUv:we&&f(x.lightMap.channel),bumpMapUv:Di&&f(x.bumpMap.channel),normalMapUv:ve&&f(x.normalMap.channel),displacementMapUv:Vi&&f(x.displacementMap.channel),emissiveMapUv:Ke&&f(x.emissiveMap.channel),metalnessMapUv:Mi&&f(x.metalnessMap.channel),roughnessMapUv:Ni&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:bt&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ve||Fi),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Pt||ot),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:Ke&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ie,flipSided:x.side===Xe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=u[x.type],C;if(b){let R=mn[b];C=wf.clone(R.uniforms)}else C=x.uniforms;return C}function E(x,b){let C=c.get(b);return C!==void 0?++C.usedTimes:(C=new gy(s,b,x,n),h.push(C),c.set(b,C)),C}function w(x){if(--x.usedTimes===0){let b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:v}}function vy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function My(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Wf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,_,p,g){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},s[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=g),t++,y}function l(u,f,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);let E=o(u,f,m,_,p,g);m.transmission>0?i.push(E):m.transparent===!0?n.push(E):e.push(E)}function h(u,f,m,_,p,g){let y=o(u,f,m,_,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?n.unshift(y):e.unshift(y)}function c(u,f){e.length>1&&e.sort(u||My),i.length>1&&i.sort(f||Wf),n.length>1&&n.sort(f||Wf)}function d(){for(let u=t,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:d,sort:c}}function Sy(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Xf,s.set(i,[a])):n>=r.length?(a=new Xf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function by(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Gt};break;case"SpotLight":e={position:new O,direction:new O,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function wy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ey=0;function Ty(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ay(s){let t=new by,e=wy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new O,r=new ne,a=new ne;function o(h){let c=0,d=0,u=0,f=0,m=0,_=0,p=0,g=0,y=0,E=0,w=0,T=0,v=0,x=0,b=0,C=0;h.sort(Ty);for(let N=0,U=h.length;N<U;N++){let D=h[N],k=D.color,W=D.intensity,J=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===is?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=k.r*W,d+=k.g*W,u+=k.b*W;else if(D.isSunLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,it=e.get(D);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=it,i.sunShadowMap[m]=G;let Mt=q.getViewportCount();for(let St=0;St<Mt;St++)i.sunShadowMatrix[_+St]=q.getMatrix(St),i.sunShadowCascade[_+St]=q._cascadeData[St];_+=Mt,m++}i.sun[f]=tt,f++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,it=e.get(D);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=D.shadow.matrix,T++}i.directional[p]=tt,p++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(k).multiplyScalar(W),tt.distance=J,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,i.spot[y]=tt;let q=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,q.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[y]=q.matrix,D.castShadow){let it=e.get(D);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,i.spotShadow[y]=it,i.spotShadowMap[y]=G,x++}y++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(k).multiplyScalar(W),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=tt,E++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let q=D.shadow,it=e.get(D);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,it.shadowCameraNear=q.camera.near,it.shadowCameraFar=q.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=D.shadow.matrix,v++}i.point[g]=tt,g++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(W),tt.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[w]=tt,w++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==w||R.numSunShadows!==m||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=g,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=w,R.numSunShadows=m,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=b,i.version=Ey++)}function l(h,c){let d=0,u=0,f=0,m=0,_=0,p=0,g=c.matrixWorldInverse;for(let y=0,E=h.length;y<E;y++){let w=h[y];if(w.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),u++}else if(w.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function qf(s){let t=new Ay(s),e=[],i=[],n=[];function r(d){c.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Ry(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new qf(s),t.set(n,[o])):r>=a.length?(o=new qf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`,Py=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ly=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Yf=new ne,Ra=new O,Qc=new O;function Dy(s,t,e){let i=new Zn,n=new Ht,r=new Ht,a=new se,o=new Ko,l=new Jo,h={},c=e.maxTextureSize,d={[dn]:Xe,[Xe]:dn,[Ie]:Ie},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Cy,fragmentShader:Iy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new We;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Vt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(v,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===Vd&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(As),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=v.length;k<W;k++){let J=v[k],G=J.shadow;if(G===void 0){Ft("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let tt=G.getFrameExtents();n.multiply(tt),r.copy(G.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/tt.x),n.x=r.x*tt.x,G.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/tt.y),n.y=r.y*tt.y,G.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===gr){if(J.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new wi(n.x,n.y,{format:is,type:Ai,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new Pn(n.x,n.y,Ti),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=ln,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=be,G.map.depthTexture.magFilter=be}else J.isPointLight?(G.map=new Ia(n.x),G.map.depthTexture=new na(n.x,ji)):(G.map=new wi(n.x,n.y),G.map.depthTexture=new Pn(n.x,n.y,ji)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=ln,this.type===Ts?(G.map.depthTexture.compareFunction=q?Vc:Gc,G.map.depthTexture.minFilter=Ce,G.map.depthTexture.magFilter=Ce):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=be,G.map.depthTexture.magFilter=be);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let it=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,b);let Mt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let St=0;St<it;St++){let Jt=G.getCamera(St);if(J.isPointLight){let Z=G.camera,_t=G.matrix,wt=J.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),Ra.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Ra),Qc.copy(Z.position),Qc.add(Py[St]),Z.up.copy(Ly[St]),Z.lookAt(Qc),Z.updateMatrixWorld(),_t.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Yf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Yf,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,St),s.clear();else{St===0&&(s.setRenderTarget(G.map),s.clear());let Z=G.getViewport(St);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=G.getFrustum(St),w(x,b,Jt,J,Mt,this.type)}G.isPointLightShadow!==!0&&this.type===gr&&y(G,b),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(C,R,N)};function y(v,x){let b=t.update(_);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new wi(n.x,n.y,{format:is,type:Ai}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(x,null,b,u,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(x,null,b,f,_,null)}function E(v,x,b,C){let R=null,N=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,D=x.uuid,k=h[U];k===void 0&&(k={},h[U]=k);let W=k[D];W===void 0&&(W=R.clone(),k[D]=W,x.addEventListener("dispose",T)),R=W}if(R.visible=x.visible,R.wireframe=x.wireframe,C===gr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=s.properties.get(R);U.light=b}return R}function w(v,x,b,C,R,N){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===gr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let k=t.update(v),W=v.material;if(Array.isArray(W)){let J=k.groups;for(let G=0,tt=J.length;G<tt;G++){let q=J[G],it=W[q.materialIndex];if(it&&it.visible){let Mt=E(v,it,C,N);v.onBeforeShadow(s,v,x,b,k,Mt,q),s.renderBufferDirect(b,null,k,Mt,v,q),v.onAfterShadow(s,v,x,b,k,Mt,q)}}}else if(W.visible){let J=E(v,W,C,N);v.onBeforeShadow(s,v,x,b,k,J,null),s.renderBufferDirect(b,null,k,J,v,null),v.onAfterShadow(s,v,x,b,k,J,null)}}let D=v.children;for(let k=0,W=D.length;k<W;k++)w(D[k],x,b,C,R,N)}function T(v){v.target.removeEventListener("dispose",T);for(let b in h){let C=h[b],R=v.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Ny(s,t){function e(){let I=!1,Y=new se,rt=null,ot=new se(0,0,0,0);return{setMask:function(pt){rt!==pt&&!I&&(s.colorMask(pt,pt,pt,pt),rt=pt)},setLocked:function(pt){I=pt},setClear:function(pt,mt,Dt,at,Wt){Wt===!0&&(pt*=at,mt*=at,Dt*=at),Y.set(pt,mt,Dt,at),ot.equals(Y)===!1&&(s.clearColor(pt,mt,Dt,at),ot.copy(Y))},reset:function(){I=!1,rt=null,ot.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,rt=null,ot=null,pt=null;return{setReversed:function(mt){if(Y!==mt){let Dt=t.get("EXT_clip_control");mt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=mt;let at=pt;pt=null,this.setClear(at)}},getReversed:function(){return Y},setTest:function(mt){mt?yt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(mt){rt!==mt&&!I&&(s.depthMask(mt),rt=mt)},setFunc:function(mt){if(Y&&(mt=Sf[mt]),ot!==mt){switch(mt){case Lo:s.depthFunc(s.NEVER);break;case Do:s.depthFunc(s.ALWAYS);break;case No:s.depthFunc(s.LESS);break;case ar:s.depthFunc(s.LEQUAL);break;case Fo:s.depthFunc(s.EQUAL);break;case Uo:s.depthFunc(s.GEQUAL);break;case Oo:s.depthFunc(s.GREATER);break;case ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=mt}},setLocked:function(mt){I=mt},setClear:function(mt){pt!==mt&&(pt=mt,Y&&(mt=1-mt),s.clearDepth(mt))},reset:function(){I=!1,rt=null,ot=null,pt=null,Y=!1}}}function n(){let I=!1,Y=null,rt=null,ot=null,pt=null,mt=null,Dt=null,at=null,Wt=null;return{setTest:function(Rt){I||(Rt?yt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!I&&(s.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,gt,Xt){(rt!==Rt||ot!==gt||pt!==Xt)&&(s.stencilFunc(Rt,gt,Xt),rt=Rt,ot=gt,pt=Xt)},setOp:function(Rt,gt,Xt){(mt!==Rt||Dt!==gt||at!==Xt)&&(s.stencilOp(Rt,gt,Xt),mt=Rt,Dt=gt,at=Xt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){Wt!==Rt&&(s.clearStencil(Rt),Wt=Rt)},reset:function(){I=!1,Y=null,rt=null,ot=null,pt=null,mt=null,Dt=null,at=null,Wt=null}}}let r=new e,a=new i,o=new n,l={},h=new WeakMap,c={},d={},u={},f=new WeakMap,m=[],_=null,p=!1,g=null,y=null,E=null,w=null,T=null,v=null,x=null,b=new Gt(0,0,0),C=0,R=!1,N=null,U=null,D=null,k=null,W=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=tt>=2);let it=null,Mt={},St=s.getParameter(s.SCISSOR_BOX),Jt=s.getParameter(s.VIEWPORT),Z=new se().fromArray(St),_t=new se().fromArray(Jt);function wt(I,Y,rt,ot){let pt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(I,mt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<rt;Dt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(Y+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return mt}let It={};It[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(s.DEPTH_TEST),a.setFunc(ar),ve(!1),Vi(bc),yt(s.CULL_FACE),we(As);function yt(I){c[I]!==!0&&(s.enable(I),c[I]=!0)}function zt(I){c[I]!==!1&&(s.disable(I),c[I]=!1)}function Te(I,Y){return I===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===Y&&u[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),u[s.DRAW_FRAMEBUFFER]=Y,u[s.READ_FRAMEBUFFER]=Y,!0):u[I]===Y?!1:(s.bindFramebuffer(I,Y),u[I]=Y,!0)}function Pt(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),u[I]||null}function ce(I,Y){let rt=m,ot=!1;if(I){rt=f.get(Y),rt===void 0&&(rt=[],f.set(Y,rt));let pt=I.textures;if(rt.length!==pt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Dt=pt.length;mt<Dt;mt++)rt[mt]=s.COLOR_ATTACHMENT0+mt;rt.length=pt.length,ot=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,ot=!0);ot&&s.drawBuffers(rt)}function ye(I){return _!==I?(s.useProgram(I),_=I,!0):!1}let jt={[Rs]:s.FUNC_ADD,[Wd]:s.FUNC_SUBTRACT,[Xd]:s.FUNC_REVERSE_SUBTRACT};jt[qd]=s.MIN,jt[Yd]=s.MAX;let $e={[$d]:s.ZERO,[xa]:s.ONE,[Kd]:s.SRC_COLOR,[Tc]:s.SRC_ALPHA,[ef]:s.SRC_ALPHA_SATURATE,[Qd]:s.DST_COLOR,[Zd]:s.DST_ALPHA,[Jd]:s.ONE_MINUS_SRC_COLOR,[_r]:s.ONE_MINUS_SRC_ALPHA,[tf]:s.ONE_MINUS_DST_COLOR,[jd]:s.ONE_MINUS_DST_ALPHA,[nf]:s.CONSTANT_COLOR,[sf]:s.ONE_MINUS_CONSTANT_COLOR,[rf]:s.CONSTANT_ALPHA,[af]:s.ONE_MINUS_CONSTANT_ALPHA};function we(I,Y,rt,ot,pt,mt,Dt,at,Wt,Rt){if(I===As){p===!0&&(zt(s.BLEND),p=!1);return}if(p===!1&&(yt(s.BLEND),p=!0),I!==ga){if(I!==g||Rt!==R){if((y!==Rs||T!==Rs)&&(s.blendEquation(s.FUNC_ADD),y=Rs,T=Rs),Rt)switch(I){case xr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ma:s.blendFunc(s.ONE,s.ONE);break;case wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ec:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",I);break}else switch(I){case xr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ma:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",I);break}E=null,w=null,v=null,x=null,b.set(0,0,0),C=0,g=I,R=Rt}return}pt=pt||Y,mt=mt||rt,Dt=Dt||ot,(Y!==y||pt!==T)&&(s.blendEquationSeparate(jt[Y],jt[pt]),y=Y,T=pt),(rt!==E||ot!==w||mt!==v||Dt!==x)&&(s.blendFuncSeparate($e[rt],$e[ot],$e[mt],$e[Dt]),E=rt,w=ot,v=mt,x=Dt),(at.equals(b)===!1||Wt!==C)&&(s.blendColor(at.r,at.g,at.b,Wt),b.copy(at),C=Wt),g=I,R=!1}function Di(I,Y){I.side===Ie?zt(s.CULL_FACE):yt(s.CULL_FACE);let rt=I.side===Xe;Y&&(rt=!rt),ve(rt),I.blending===xr&&I.transparent===!1?we(As):we(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ot=I.stencilWrite;o.setTest(ot),ot&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function Vi(I){I!==Hd?(yt(s.CULL_FACE),I!==U&&(I===bc?s.cullFace(s.BACK):I===Gd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),U=I}function Ke(I){I!==D&&(G&&s.lineWidth(I),D=I)}function Mi(I,Y,rt){I?(yt(s.POLYGON_OFFSET_FILL),(k!==Y||W!==rt)&&(k=Y,W=rt,a.getReversed()&&(Y=-Y,rt=-rt),s.polygonOffset(Y,rt))):zt(s.POLYGON_OFFSET_FILL)}function Ni(I){I?yt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function Fi(I){I===void 0&&(I=s.TEXTURE0+J-1),it!==I&&(s.activeTexture(I),it=I)}function F(I,Y,rt){rt===void 0&&(it===null?rt=s.TEXTURE0+J-1:rt=it);let ot=Mt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},Mt[rt]=ot),(ot.type!==I||ot.texture!==Y)&&(it!==rt&&(s.activeTexture(rt),it=rt),s.bindTexture(I,Y||It[I]),ot.type=I,ot.texture=Y)}function Ui(){let I=Mt[it];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Me(){try{s.compressedTexImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function ct(){try{s.texSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Lt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function M(){try{s.texStorage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function B(){try{s.texImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function st(){try{s.texImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Q(I){return d[I]!==void 0?d[I]:s.getParameter(I)}function lt(I,Y){d[I]!==Y&&(s.pixelStorei(I,Y),d[I]=Y)}function ut(I){Z.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function $(I){_t.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),_t.copy(I))}function K(I,Y){let rt=h.get(Y);rt===void 0&&(rt=new WeakMap,h.set(Y,rt));let ot=rt.get(I);ot===void 0&&(ot=s.getUniformBlockIndex(Y,I.name),s.uniformBlockBinding(Y,ot,ot),rt.set(I,ot))}function ht(I,Y,rt){let pt=h.get(Y).get(I);l[pt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,rt),l[pt]=rt)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},d={},it=null,Mt={},u={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,y=null,E=null,w=null,T=null,v=null,x=null,b=new Gt(0,0,0),C=0,R=!1,N=null,U=null,D=null,k=null,W=null,Z.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:zt,bindFramebuffer:Te,getBoundFramebuffer:Pt,drawBuffers:ce,useProgram:ye,setBlending:we,setMaterial:Di,setFlipSided:ve,setCullFace:Vi,setLineWidth:Ke,setPolygonOffset:Mi,setScissorTest:Ni,activeTexture:Fi,bindTexture:F,unbindTexture:Ui,compressedTexImage2D:Me,compressedTexImage3D:Se,texImage2D:B,texImage3D:st,pixelStorei:lt,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:A,texStorage3D:M,texSubImage2D:ct,texSubImage3D:Ne,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:ut,viewport:$,reset:bt}}function Fy(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ht,c=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):lr("canvas")}function y(A,M,B){let st=1,Q=kt(A);if((Q.width>B||Q.height>B)&&(st=B/Math.max(Q.width,Q.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(st*Q.width),ut=Math.floor(st*Q.height);u===void 0&&(u=g(lt,ut));let $=M?g(lt,ut):u;return $.width=lt,$.height=ut,$.getContext("2d").drawImage(A,0,0,lt,ut),Ft("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+ut+")."),$}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(A,M,B,st,Q,lt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;st&&(ut=t.get("EXT_texture_norm16"),ut||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===s.RED&&(B===s.FLOAT&&($=s.R32F),B===s.HALF_FLOAT&&($=s.R16F),B===s.UNSIGNED_BYTE&&($=s.R8),B===s.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),B===s.SHORT&&ut&&($=ut.R16_SNORM_EXT)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.R8UI),B===s.UNSIGNED_SHORT&&($=s.R16UI),B===s.UNSIGNED_INT&&($=s.R32UI),B===s.BYTE&&($=s.R8I),B===s.SHORT&&($=s.R16I),B===s.INT&&($=s.R32I)),M===s.RG&&(B===s.FLOAT&&($=s.RG32F),B===s.HALF_FLOAT&&($=s.RG16F),B===s.UNSIGNED_BYTE&&($=s.RG8),B===s.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),B===s.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RG8UI),B===s.UNSIGNED_SHORT&&($=s.RG16UI),B===s.UNSIGNED_INT&&($=s.RG32UI),B===s.BYTE&&($=s.RG8I),B===s.SHORT&&($=s.RG16I),B===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGB8UI),B===s.UNSIGNED_SHORT&&($=s.RGB16UI),B===s.UNSIGNED_INT&&($=s.RGB32UI),B===s.BYTE&&($=s.RGB8I),B===s.SHORT&&($=s.RGB16I),B===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGBA8UI),B===s.UNSIGNED_SHORT&&($=s.RGBA16UI),B===s.UNSIGNED_INT&&($=s.RGBA32UI),B===s.BYTE&&($=s.RGBA8I),B===s.SHORT&&($=s.RGBA16I),B===s.INT&&($=s.RGBA32I)),M===s.RGB&&(B===s.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),B===s.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){let K=lt?Yr:te.getTransfer(Q);B===s.FLOAT&&($=s.RGBA32F),B===s.HALF_FLOAT&&($=s.RGBA16F),B===s.UNSIGNED_BYTE&&($=K===le?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),B===s.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,M){let B;return A?M===null||M===ji||M===Cs?B=s.DEPTH24_STENCIL8:M===Ti?B=s.DEPTH32F_STENCIL8:M===yr&&(B=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ji||M===Cs?B=s.DEPTH_COMPONENT24:M===Ti?B=s.DEPTH_COMPONENT32F:M===yr&&(B=s.DEPTH_COMPONENT16),B}function b(A,M){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==be&&A.minFilter!==Ce?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=new WeakRef(A);i.get(A).__ref=M,m.add(M),_.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function N(A){D(A.target)}function U(A){k(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),J(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&d.delete(A)}function k(A){A.removeEventListener("dispose",U),R(A),tt(A)}function W(){for(let A of m){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):D(M))}m.clear(),d.clear()}function J(A){let M=i.get(A);if(M.__webglInit===void 0)return;let B=A.source,st=f.get(B);if(st){let Q=st[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(A),Object.keys(st).length===0&&f.delete(B)}i.remove(A)}function G(A){let M=i.get(A);s.deleteTexture(M.__webglTexture);let B=A.source,st=f.get(B);delete st[M.__cacheKey],a.memory.textures--}function tt(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&D(B),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let lt=0;lt<M.__webglFramebuffer[Q].length;lt++)s.deleteFramebuffer(M.__webglFramebuffer[Q][lt]);else s.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let st=A.textures;for(let Q=0,lt=st.length;Q<lt;Q++){let ut=i.get(st[Q]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(st[Q])}i.remove(A)}let q=0;function it(){q=0}function Mt(){return q}function St(A){q=A}function Jt(){let A=q;return A>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,A}function Z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function _t(A,M){let B=i.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let st=A.image;if(st===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{we(B,A,M);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function wt(A,M){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){we(B,A,M);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function It(A,M){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){we(B,A,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function yt(A,M){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Di(B,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}let zt={[$n]:s.REPEAT,[an]:s.CLAMP_TO_EDGE,[Bo]:s.MIRRORED_REPEAT},Te={[be]:s.NEAREST,[hl]:s.NEAREST_MIPMAP_NEAREST,[Fc]:s.NEAREST_MIPMAP_LINEAR,[Ce]:s.LINEAR,[hf]:s.LINEAR_MIPMAP_NEAREST,[Dn]:s.LINEAR_MIPMAP_LINEAR},Pt={[ff]:s.NEVER,[Wc]:s.ALWAYS,[pf]:s.LESS,[Gc]:s.LEQUAL,[mf]:s.EQUAL,[Vc]:s.GEQUAL,[gf]:s.GREATER,[xf]:s.NOTEQUAL};function ce(A,M){let B=M.magFilter,st=M.minFilter;if(M.type===Ti&&M.format!==ln&&M.format!==fn&&t.has("OES_texture_float_linear")===!1&&((B!==be||st!==be&&st!==hl)&&on("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=be,st=st!==be&&st!==Ce&&M.mipmaps.length>0?hl:be),s.texParameteri(A,s.TEXTURE_WRAP_S,zt[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,zt[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,zt[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Te[B]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Te[st]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===be||M.minFilter!==Fc&&M.minFilter!==Dn||M.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ye(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),C(M));let st=M.source,Q=f.get(st);Q===void 0&&(Q={},f.set(st,Q));let lt=Z(M);if(lt!==A.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[lt].usedTimes++;let ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&G(M)),A.__cacheKey=lt,A.__webglTexture=Q[lt].texture}return B}function jt(A,M,B){return Math.floor(Math.floor(A/B)/M)}function $e(A,M,B,st){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,B,st,M.data);else{lt.sort((bt,I)=>bt.start-I.start);let ut=0;for(let bt=1;bt<lt.length;bt++){let I=lt[ut],Y=lt[bt],rt=I.start+I.count,ot=jt(Y.start,M.width,4),pt=jt(I.start,M.width,4);Y.start<=rt+1&&ot===pt&&jt(Y.start+Y.count-1,M.width,4)===ot?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ut,lt[ut]=Y)}lt.length=ut+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let bt=0,I=lt.length;bt<I;bt++){let Y=lt[bt],rt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),pt=rt%M.width,mt=Math.floor(rt/M.width),Dt=ot,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(s.TEXTURE_2D,0,pt,mt,Dt,at,B,st,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function we(A,M,B){let st=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=s.TEXTURE_3D);let Q=ye(A,M),lt=M.source;e.bindTexture(st,A.__webglTexture,s.TEXTURE0+B);let ut=i.get(lt);if(lt.version!==ut.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let at=te.getPrimaries(te.workingColorSpace),Wt=M.colorSpace===Nn?null:te.getPrimaries(M.colorSpace),Rt=M.colorSpace===Nn||at===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let K=y(M.image,!1,n.maxTextureSize);K=Lt(M,K);let ht=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),I=v(M.internalFormat,ht,bt,M.normalized,M.colorSpace,M.isVideoTexture);ce(st,M);let Y,rt=M.mipmaps,ot=M.isVideoTexture!==!0,pt=ut.__version===void 0||Q===!0,mt=lt.dataReady,Dt=b(M,K);if(M.isDepthTexture)I=x(M.format===fn,M.type),pt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,I,K.width,K.height,0,ht,bt,null));else if(M.isDataTexture)if(rt.length>0){ot&&pt&&e.texStorage2D(s.TEXTURE_2D,Dt,I,rt[0].width,rt[0].height);for(let at=0,Wt=rt.length;at<Wt;at++)Y=rt[at],ot?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,bt,Y.data):e.texImage2D(s.TEXTURE_2D,at,I,Y.width,Y.height,0,ht,bt,Y.data);M.generateMipmaps=!1}else ot?(pt&&e.texStorage2D(s.TEXTURE_2D,Dt,I,K.width,K.height),mt&&$e(M,K,ht,bt)):e.texImage2D(s.TEXTURE_2D,0,I,K.width,K.height,0,ht,bt,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ot&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,I,rt[0].width,rt[0].height,K.depth);for(let at=0,Wt=rt.length;at<Wt;at++)if(Y=rt[at],M.format!==Ri)if(ht!==null)if(ot){if(mt)if(M.layerUpdates.size>0){let Rt=Zc(Y.width,Y.height,M.format,M.type);for(let gt of M.layerUpdates){let Xt=Y.data.subarray(gt*Rt/Y.data.BYTES_PER_ELEMENT,(gt+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,gt,Y.width,Y.height,1,ht,Xt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,K.depth,ht,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,I,Y.width,Y.height,K.depth,0,Y.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,K.depth,ht,bt,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,I,Y.width,Y.height,K.depth,0,ht,bt,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ot&&pt&&e.texStorage2D(s.TEXTURE_2D,Dt,I,rt[0].width,rt[0].height);for(let at=0,Wt=rt.length;at<Wt;at++)Y=rt[at],M.format!==Ri?ht!==null?ot?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,at,I,Y.width,Y.height,0,Y.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,bt,Y.data):e.texImage2D(s.TEXTURE_2D,at,I,Y.width,Y.height,0,ht,bt,Y.data)}else if(M.isDataArrayTexture)if(ot){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,I,K.width,K.height,K.depth),mt)if(M.layerUpdates.size>0){let at=Zc(K.width,K.height,M.format,M.type);for(let Wt of M.layerUpdates){let Rt=K.data.subarray(Wt*at/K.data.BYTES_PER_ELEMENT,(Wt+1)*at/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Wt,K.width,K.height,1,ht,bt,Rt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,bt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,ht,bt,K.data);else if(M.isData3DTexture)ot?(pt&&e.texStorage3D(s.TEXTURE_3D,Dt,I,K.width,K.height,K.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,bt,K.data)):e.texImage3D(s.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,ht,bt,K.data);else if(M.isFramebufferTexture){if(pt)if(ot)e.texStorage2D(s.TEXTURE_2D,Dt,I,K.width,K.height);else{let at=K.width,Wt=K.height;for(let Rt=0;Rt<Dt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,I,at,Wt,0,ht,bt,null),at>>=1,Wt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let at=s.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==at){at.appendChild(K),d.add(M),at.onpaint=Xt=>{let Ae=Xt.changedElements;for(let Wi of d)Ae.includes(Wi.image)&&(Wi.needsUpdate=!0)},at.requestPaint();return}let Wt;try{Wt=at.getElementImageDefaultSize(K)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;at.requestPaint();return}let Rt=Math.ceil(Wt.width),gt=Math.ceil(Wt.height);if(Rt===0||gt===0)return;(pt||A.__width!==Rt||A.__height!==gt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,gt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=gt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Rt,height:gt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&pt){let at=kt(rt[0]);e.texStorage2D(s.TEXTURE_2D,Dt,I,at.width,at.height)}for(let at=0,Wt=rt.length;at<Wt;at++)Y=rt[at],ot?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ht,bt,Y):e.texImage2D(s.TEXTURE_2D,at,I,ht,bt,Y);M.generateMipmaps=!1}else if(ot){if(pt){let at=kt(K);e.texStorage2D(s.TEXTURE_2D,Dt,I,at.width,at.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,bt,K)}else e.texImage2D(s.TEXTURE_2D,0,I,ht,bt,K);E(M)&&M.mipmapsAutoUpdate===!0&&w(st),ut.__version=lt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Di(A,M,B){if(M.image.length!==6)return;let st=ye(A,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let lt=i.get(Q);if(Q.version!==lt.__version||st===!0){e.activeTexture(s.TEXTURE0+B);let ut=te.getPrimaries(te.workingColorSpace),$=M.colorSpace===Nn?null:te.getPrimaries(M.colorSpace),K=M.colorSpace===Nn||ut===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=M.isCompressedTexture||M.image[0].isCompressedTexture,bt=M.image[0]&&M.image[0].isDataTexture,I=[];for(let gt=0;gt<6;gt++)!ht&&!bt?I[gt]=y(M.image[gt],!0,n.maxCubemapSize):I[gt]=bt?M.image[gt].image:M.image[gt],I[gt]=Lt(M,I[gt]);let Y=I[0],rt=r.convert(M.format,M.colorSpace),ot=r.convert(M.type),pt=v(M.internalFormat,rt,ot,M.normalized,M.colorSpace),mt=M.isVideoTexture!==!0,Dt=lt.__version===void 0||st===!0,at=Q.dataReady,Wt=b(M,Y);ce(s.TEXTURE_CUBE_MAP,M);let Rt;if(M.isDepthTexture){if(pt=x(M.format===fn,M.type),Dt)if(mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,Y.width,Y.height,0,rt,ot,null)}else if(ht){mt&&Dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,pt,Y.width,Y.height);for(let gt=0;gt<6;gt++){Rt=I[gt].mipmaps;for(let Xt=0;Xt<Rt.length;Xt++){let Ae=Rt[Xt];M.format!==Ri?rt!==null?mt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Ae.width,Ae.height,rt,Ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,pt,Ae.width,Ae.height,0,Ae.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Ae.width,Ae.height,rt,ot,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,pt,Ae.width,Ae.height,0,rt,ot,Ae.data)}}}else{if(Rt=M.mipmaps,mt&&Dt){Rt.length>0&&Wt++;let gt=kt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,I[gt].width,I[gt].height,rt,ot,I[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,I[gt].width,I[gt].height,0,rt,ot,I[gt].data);for(let Xt=0;Xt<Rt.length;Xt++){let Wi=Rt[Xt].image[gt].image;mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,Wi.width,Wi.height,rt,ot,Wi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,pt,Wi.width,Wi.height,0,rt,ot,Wi.data)}}else{mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,rt,ot,I[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,rt,ot,I[gt]);for(let Xt=0;Xt<Rt.length;Xt++){let Ae=Rt[Xt];mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,rt,ot,Ae.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,pt,rt,ot,Ae.image[gt])}}}E(M)&&M.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),lt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ve(A,M,B,st,Q,lt){let ut=r.convert(B.format,B.colorSpace),$=r.convert(B.type),K=v(B.internalFormat,ut,$,B.normalized,B.colorSpace),ht=i.get(M),bt=i.get(B);if(bt.__renderTarget=M,!ht.__hasExternalTextures){let I=Math.max(1,M.width>>lt),Y=Math.max(1,M.height>>lt);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,K,I,Y,M.depth,0,ut,$,null):e.texImage2D(Q,lt,K,I,Y,0,ut,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Q,bt.__webglTexture,0,Se(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,Q,bt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vi(A,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let st=M.depthTexture,Q=st&&st.isDepthTexture?st.type:null,lt=x(M.stencilBuffer,Q),ut=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(M),lt,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(M),lt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,lt,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{let st=M.textures;for(let Q=0;Q<st.length;Q++){let lt=st[Q],ut=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),K=v(lt.internalFormat,ut,$,lt.normalized,lt.colorSpace);ct(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(M),K,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(M),K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ke(A,M,B){let st=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);Q.__renderTarget=M;let lt=st?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||lt.width!==M.width||lt.height!==M.height)&&(lt.width=M.width,lt.height=M.height,M.depthTexture.needsUpdate=!0),st?yt(M.depthTexture,0):_t(M.depthTexture,0);let ut=Q.__webglTexture,$=Se(M),K=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,ht=M.depthTexture.format===fn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===ln)ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,K,ut,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ht,K,ut,0);else if(M.depthTexture.format===fn)ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,K,ut,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ht,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mi(A){let M=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",Q)};st.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=st}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)Ke(M.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?Ke(M.__webglFramebuffer[0],A,0):Ke(M.__webglFramebuffer,A,0);else if(B){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=s.createRenderbuffer(),Vi(M.__webglDepthbuffer[st],A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Vi(M.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ni(A,M,B){let st=i.get(A);M!==void 0&&ve(st.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Mi(A)}function Fi(A){let M=A.texture,B=i.get(A),st=i.get(M);A.addEventListener("dispose",U),C(A);let Q=A.textures,lt=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=M.version,a.memory.textures++),lt){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let K=0;K<M.mipmaps.length;K++)B.__webglFramebuffer[$][K]=s.createFramebuffer()}else B.__webglFramebuffer[$]=s.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)B.__webglFramebuffer[$]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ut)for(let $=0,K=Q.length;$<K;$++){let ht=i.get(Q[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ct(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let K=Q[$];B.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let ht=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),I=v(K.internalFormat,ht,bt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Y=Se(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,B.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Vi(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ce(s.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ve(B.__webglFramebuffer[$][K],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else ve(B.__webglFramebuffer[$],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(M)?w(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,K=Q.length;$<K;$++){let ht=Q[$],bt=i.get(ht),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),ce(I,ht),ve(B.__webglFramebuffer,A,ht,s.COLOR_ATTACHMENT0+$,I,0),E(ht)&&w(I)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),ce($,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ve(B.__webglFramebuffer[K],A,M,s.COLOR_ATTACHMENT0,$,K);else ve(B.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,$,0);E(M)?w($):M.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Mi(A)}function F(A){let M=A.textures;for(let B=0,st=M.length;B<st;B++){let Q=M[B];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let lt=T(A),ut=i.get(Q).__webglTexture;e.bindTexture(lt,ut),w(lt),e.unbindTexture()}}}let Ui=[];function Me(A){if(A.samples>0){if(ct(A)===!1){let M=A.textures,B=A.width,st=A.height,Q=s.COLOR_BUFFER_BIT,lt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),$=M.length>1;if($)for(let ht=0;ht<M.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let bt=i.get(M[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,B,st,0,0,B,st,Q,s.NEAREST),l===!0&&(Ui.length=0,Ui.push(s.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ui.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ui))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<M.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let bt=i.get(M[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Se(A){return Math.min(n.maxSamples,A.samples)}function ct(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(A){let M=a.render.frame;c.get(A)!==M&&(c.set(A,M),A.update())}function Lt(A,M){let B=A.colorSpace,st=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==qr&&B!==Nn&&(te.getTransfer(B)===le?(st!==Ri||Q!==li)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",B)),M}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Jt,this.resetTextureUnits=it,this.getTextureUnits=Mt,this.setTextureUnits=St,this.setTexture2D=_t,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=yt,this.rebindTextures=Ni,this.setupRenderTarget=Fi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Mi,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ct,this.dispose=W}function Uy(s,t){function e(i,n=Nn){let r,a=te.getTransfer(n);if(i===li)return s.UNSIGNED_BYTE;if(i===ul)return s.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===kc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Bc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uc)return s.BYTE;if(i===Oc)return s.SHORT;if(i===yr)return s.UNSIGNED_SHORT;if(i===cl)return s.INT;if(i===ji)return s.UNSIGNED_INT;if(i===Ti)return s.FLOAT;if(i===Ai)return s.HALF_FLOAT;if(i===zc)return s.ALPHA;if(i===Hc)return s.RGB;if(i===Ri)return s.RGBA;if(i===ln)return s.DEPTH_COMPONENT;if(i===fn)return s.DEPTH_STENCIL;if(i===vr)return s.RED;if(i===fl)return s.RED_INTEGER;if(i===is)return s.RG;if(i===pl)return s.RG_INTEGER;if(i===ml)return s.RGBA_INTEGER;if(i===Ma||i===Sa||i===ba||i===wa)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===xl||i===_l||i===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===Ml||i===Sl||i===bl||i===wl||i===Ea||i===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vl||i===Ml)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bl)return r.COMPRESSED_R11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===Al||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Fl||i===Ul||i===Ol||i===kl||i===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Il)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===Hl||i===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zl)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Wl||i===Ta||i===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:Oy,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new ws(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends hn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new ou,g={},y=e.getContextAttributes(),E=null,w=null,T=[],v=[],x=new Ht,b=null,C=null,R=new fi;R.viewport=new se;let N=new fi;N.viewport=new se;let U=[R,N],D=new ll,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _t=T[Z];return _t===void 0&&(_t=new ur,T[Z]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Z){let _t=T[Z];return _t===void 0&&(_t=new ur,T[Z]=_t),_t.getGripSpace()},this.getHand=function(Z){let _t=T[Z];return _t===void 0&&(_t=new ur,T[Z]=_t),_t.getHandSpace()};function J(Z){let _t=v.indexOf(Z.inputSource);if(_t===-1)return;let wt=T[_t];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,h||a),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){n.removeEventListener("select",J),n.removeEventListener("selectstart",J),n.removeEventListener("selectend",J),n.removeEventListener("squeeze",J),n.removeEventListener("squeezestart",J),n.removeEventListener("squeezeend",J),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<T.length;Z++){let _t=v[Z];_t!==null&&(v[Z]=null,T[Z].disconnect(_t))}k=null,W=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(E),f=null,u=null,d=null,n=null,w=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",J),n.addEventListener("selectstart",J),n.addEventListener("selectend",J),n.addEventListener("squeeze",J),n.addEventListener("squeezestart",J),n.addEventListener("squeezeend",J),n.addEventListener("end",G),n.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,yt=null;y.depth&&(yt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?fn:ln,It=y.stencil?Cs:ji);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(zt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new wi(u.textureWidth,u.textureHeight,{format:Ri,type:li,depthTexture:new Pn(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new wi(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:li,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Jt.setContext(n),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(Z){for(let _t=0;_t<Z.removed.length;_t++){let wt=Z.removed[_t],It=v.indexOf(wt);It>=0&&(v[It]=null,T[It].disconnect(wt))}for(let _t=0;_t<Z.added.length;_t++){let wt=Z.added[_t],It=v.indexOf(wt);if(It===-1){for(let zt=0;zt<T.length;zt++)if(zt>=v.length){v.push(wt),It=zt;break}else if(v[zt]===null){v[zt]=wt,It=zt;break}if(It===-1)break}let yt=T[It];yt&&yt.connect(wt)}}function q(Z,_t){_t===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_t.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let _t=Z.near,wt=Z.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),D.near=N.near=R.near=_t,D.far=N.far=R.far=wt,(k!==D.near||W!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,W=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let It=Z.parent,yt=D.cameras;q(D,It);for(let zt=0;zt<yt.length;zt++)q(yt[zt],It);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),it(Z,D,It)};function it(Z,_t,wt){wt===null?Z.matrix.copy(_t.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_t.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_t.projectionMatrix),Z.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ho*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let Mt=null;function St(Z,_t){if(c=_t.getViewerPose(h||a),m=_t,c!==null){let wt=c.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let It=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,It=!0);for(let Pt=0;Pt<wt.length;Pt++){let ce=wt[Pt],ye=null;if(f!==null)ye=f.getViewport(ce);else{let $e=d.getViewSubImage(u,ce);ye=$e.viewport,Pt===0&&(t.setRenderTargetTextures(w,$e.colorTexture,$e.depthStencilTexture),t.setRenderTarget(w))}let jt=U[Pt];jt===void 0&&(jt=new fi,jt.layers.enable(Pt),jt.viewport=new se,U[Pt]=jt),jt.matrix.fromArray(ce.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ce.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ye.x,ye.y,ye.width,ye.height),Pt===0&&(D.matrix.copy(jt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),It===!0&&D.cameras.push(jt)}let yt=n.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Pt=d.getDepthInformation(wt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,n.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<wt.length;Pt++){let ce=wt[Pt].camera;if(ce){let ye=g[ce];ye||(ye=new sa,g[ce]=ye);let jt=d.getCameraImage(ce);ye.sourceTexture=jt}}}}for(let wt=0;wt<T.length;wt++){let It=v[wt],yt=T[wt];It!==null&&yt!==void 0&&yt.update(It,_t,h||a)}Mt&&Mt(Z,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),m=null}let Jt=new $f;Jt.setAnimationLoop(St),this.setAnimationLoop=function(Z){Mt=Z},this.dispose=function(){}}},By=new ne,sp=new Ot;sp.set(-1,0,0,0,1,0,0,0,1);function zy(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,$c(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,y,E,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,E):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Xe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Xe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),E=y.envMap,w=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Hy(s,t,e,i){let n={},r={};function a(y,E){let w=E.program;i.uniformBlockBinding(y,w,n[y.id])}function o(y,E){let w=n[y.id];w===void 0&&(m(y),w=l(y),n[y.id]=w,y.addEventListener("dispose",p));let T=E.program;i.updateUBOMapping(y,T);let v=t.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function l(y){let E=s.createBuffer(),w=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function h(y){let E=n[y.id],w=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let v=0,x=w.length;v<x;v++){let b=w[v];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)c(b[C],v,C,T);else c(b,v,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(y,E,w,T){if(u(y,E,w,T)===!0){let v=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let R=x[C],N=_(R,!0);d(R,y.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,y.__data)}}function d(y,E,w){typeof y=="number"||typeof y=="boolean"?E[w]=y:y.isMatrix3?(E[w]=y.elements[0],E[w+1]=y.elements[1],E[w+2]=y.elements[2],E[w+3]=0,E[w+4]=y.elements[3],E[w+5]=y.elements[4],E[w+6]=y.elements[5],E[w+7]=0,E[w+8]=y.elements[6],E[w+9]=y.elements[7],E[w+10]=y.elements[8],E[w+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-w),w):y.toArray(E,w)}function u(y,E,w,T){let v=y.value,x=E+"_"+w;if(Array.isArray(v)){T[x]===void 0&&(T[x]=[]);let b=T[x],C=!1;for(let R=0;R<v.length;R++)f(v[R],b,R)===!0&&(C=!0);return C}return f(v,T,x)}function f(y,E,w){if(E[w]===void 0)return typeof y=="number"||typeof y=="boolean"?E[w]=y:ArrayBuffer.isView(y)?E[w]=y.slice():E[w]=y.clone(),!0;{let T=E[w];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let E=y.uniforms,w=0,T=16;for(let x=0,b=E.length;x<b;x++){let C=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,N=C.length;R<N;R++){let U=C[R],D=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(E[x])||Array.isArray(U.value),W=w;for(let G=0,tt=D.length;G<tt;G++){let q=D[G],it=_(q,k),Mt=w%T,St=Mt%it.boundary,Jt=Mt+St;w+=St,Jt!==0&&T-Jt<it.storage&&(w+=T-Jt),G===0&&(W=w),w+=it.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((w-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let v=w%T;return v>0&&(w+=T-v),y.__size=w,y.__cache={},this}function _(y,E){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(y){let E=y.target;E.removeEventListener("dispose",p),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var Gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pn=null;function Vy(){return pn===null&&(pn=new Ss(Gy,16,16,is,Ai),pn.name="DFG_LUT",pn.minFilter=Ce,pn.magFilter=Ce,pn.wrapS=an,pn.wrapT=an,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}var jl=class{constructor(t={}){let{canvas:e=yf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=li}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=f,p=new Set([ml,pl,fl]),g=new Set([li,ji,yr,Cs,ul,dl]),y=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,D=null,k=null,W=null;this._outputColorSpace=Ue;let J=0,G=0,tt=null,q=-1,it=null,Mt=new se,St=new se,Jt=null,Z=new Gt(0),_t=0,wt=e.width,It=e.height,yt=1,zt=null,Te=null,Pt=new se(0,0,wt,It),ce=new se(0,0,wt,It),ye=!1,jt=new Zn,$e=new qo,we=!1,Di=!1,ve=new ne,Vi=new O,Ke=new se,Mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ni=!1;function Fi(){return tt===null?yt:1}let F=i;function Ui(S,P){return e.getContext(S,P)}let Me,Se,ct,Ne,Lt,kt,A,M,B,st,Q,lt,ut,$,K,ht,bt,I,Y,rt,ot,pt,mt;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let P="webgl2";if(F=Ui(P,S),F===null)throw Ui(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(S){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Nt("WebGLRenderer: "+S.message),S}function Dt(){Me=new t_(F),Me.init(),ot=new Uy(F,Me),Se=new Vx(F,Me,t,ot),ct=new Ny(F,Me),Se.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),D=F.createFramebuffer(),k=F.createFramebuffer(),W=F.createFramebuffer(),Ne=new n_(F),Lt=new vy,kt=new Fy(F,Me,ct,Lt,Se,ot,Ne),A=new Qx(R),M=new i0(F),pt=new Hx(F,M),B=new e_(F,M,Ne,pt),st=new r_(F,B,M,pt,Ne),I=new s_(F,Se,kt),K=new Wx(Lt),Q=new yy(R,A,Me,Se,pt,K),lt=new zy(R,Lt),ut=new Sy,$=new Ry(Me),bt=new zx(R,A,ct,st,m,l),ht=new Dy(R,st,Se),mt=new Hy(F,Ne,Se,ct),Y=new Gx(F,Me,Ne),rt=new i_(F,Me,Ne),Ne.programs=Q.programs,R.capabilities=Se,R.extensions=Me,R.properties=Lt,R.renderLists=ut,R.shadowMap=ht,R.state=ct,R.info=Ne}_!==li&&(C=new o_(_,e.width,e.height,o,n,r));let at=new lu(R,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=Me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(S){S===void 0||S===yt||(yt=S,this.setSize(wt,It,!1))},this.getSize=function(S){return S.set(wt,It)},this.setSize=function(S,P,V=!0){if(at.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=S,It=P,e.width=Math.floor(S*yt),e.height=Math.floor(P*yt),V===!0&&(e.style.width=S+"px",e.style.height=P+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(wt*yt,It*yt).floor()},this.setDrawingBufferSize=function(S,P,V){wt=S,It=P,yt=V,e.width=Math.floor(S*V),e.height=Math.floor(P*V),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,P)},this.setEffects=function(S){if(_===li){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let P=0;P<S.length;P++)if(S[P].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Mt)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,P,V,z){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,P,V,z),ct.viewport(Mt.copy(Pt).multiplyScalar(Fi()).round())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,P,V,z){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,P,V,z),ct.scissor(St.copy(ce).multiplyScalar(Fi()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(S){ct.setScissorTest(ye=S)},this.setOpaqueSort=function(S){zt=S},this.setTransparentSort=function(S){Te=S},this.getClearColor=function(S){return S.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(S=!0,P=!0,V=!0){let z=0;if(S){let H=!1;if(tt!==null){let dt=tt.texture.format;H=p.has(dt)}if(H){let dt=tt.texture.type,Et=g.has(dt),ft=bt.getClearColor(),vt=bt.getClearAlpha(),Ct=ft.r,Ut=ft.g,Qt=ft.b;Et?(y[0]=Ct,y[1]=Ut,y[2]=Qt,y[3]=vt,F.clearBufferuiv(F.COLOR,0,y)):(E[0]=Ct,E[1]=Ut,E[2]=Qt,E[3]=vt,F.clearBufferiv(F.COLOR,0,E))}else z|=F.COLOR_BUFFER_BIT}P&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),C!==null&&C.dispose(),bt.dispose(),ut.dispose(),$.dispose(),kt.dispose(),Lt.dispose(),A.dispose(),st.dispose(),B.dispose(),pt.dispose(),mt.dispose(),Q.dispose(),at.dispose(),at.removeEventListener("sessionstart",ed),at.removeEventListener("sessionend",id),ps.stop()};function Wt(S){S.preventDefault(),qc("WebGLRenderer: Context Lost."),N=!0}function Rt(){qc("WebGLRenderer: Context Restored."),N=!1;let S=Ne.autoReset,P=ht.enabled,V=ht.autoUpdate,z=ht.needsUpdate,H=ht.type;Dt(),Ne.autoReset=S,ht.enabled=P,ht.autoUpdate=V,ht.needsUpdate=z,ht.type=H}function gt(S){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let P=S.target;P.removeEventListener("dispose",Xt),Ae(P)}function Ae(S){Wi(S),Lt.remove(S)}function Wi(S){let P=Lt.get(S).programs;P!==void 0&&(P.forEach(function(V){Q.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,V,z,H,dt){P===null&&(P=Mi);let Et=H.isMesh&&H.matrixWorld.determinantAffine()<0,ft=om(S,P,V,z,H);ct.setMaterial(z,Et);let vt=V.index,Ct=1;if(z.wireframe===!0){if(vt=B.getWireframeAttribute(V),vt===void 0)return;Ct=2}let Ut=V.drawRange,Qt=V.attributes.position,At=Ut.start*Ct,Yt=(Ut.start+Ut.count)*Ct;dt!==null&&(At=Math.max(At,dt.start*Ct),Yt=Math.min(Yt,(dt.start+dt.count)*Ct)),vt!==null?(At=Math.max(At,0),Yt=Math.min(Yt,vt.count)):Qt!=null&&(At=Math.max(At,0),Yt=Math.min(Yt,Qt.count));let Ee=Yt-At;if(Ee<0||Ee===1/0)return;pt.setup(H,z,ft,V,vt);let me,fe=Y;if(vt!==null&&(me=M.get(vt),fe=rt,fe.setIndex(me)),H.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*Fi()),fe.setMode(F.LINES)):fe.setMode(F.TRIANGLES);else if(H.isLine){let ni=z.linewidth;ni===void 0&&(ni=1),ct.setLineWidth(ni*Fi()),H.isLineSegments?fe.setMode(F.LINES):H.isLineLoop?fe.setMode(F.LINE_LOOP):fe.setMode(F.LINE_STRIP)}else H.isPoints?fe.setMode(F.POINTS):H.isSprite&&fe.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ni=H._multiDrawStarts,Tt=H._multiDrawCounts,di=H._multiDrawCount,ae=vt?M.get(vt).bytesPerElement:1,ms=Lt.get(z).currentProgram.getUniforms();for(let si=0;si<di;si++)ms.setValue(F,"_gl_DrawID",si),fe.render(ni[si]/ae,Tt[si])}else if(H.isInstancedMesh)fe.renderInstances(At,Ee,H.count);else if(V.isInstancedBufferGeometry){let ni=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tt=Math.min(V.instanceCount,ni);fe.renderInstances(At,Ee,Tt)}else fe.render(At,Ee)};function td(S,P,V,z){U!==null&&S.isNodeMaterial&&U.setObject(z,S),we===!0&&K.setState(S,V,!1),S.transparent===!0&&S.side===Ie&&S.forceSinglePass===!1?(S.side=Xe,S.needsUpdate=!0,kr(S,P,z),S.side=dn,S.needsUpdate=!0,kr(S,P,z),S.side=Ie):kr(S,P,z)}this.compile=function(S,P,V=null){V===null&&(V=S),U!==null&&U.renderStart(S,P,V),v=$.get(V),v.init(P),b.push(v),V.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),S!==V&&S.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),Di=this.localClippingEnabled,we=K.init(this.clippingPlanes,Di),we===!0&&K.setGlobalState(this.clippingPlanes,P),U!==null&&ht.render(v.state.shadowsArray,V,P);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let ft=dt[Et];td(ft,V,P,H),z.add(ft)}else td(dt,V,P,H),z.add(dt)}),v=b.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(S,P,V=null){let z=this.compile(S,P,V);return new Promise(H=>{function dt(){if(z.forEach(function(Et){let vt=Lt.get(Et).currentProgram;(vt===void 0||vt.isReady())&&z.delete(Et)}),z.size===0){H(S);return}setTimeout(dt,10)}Me.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Wh=null;function rm(S){Wh&&Wh(S)}function ed(){ps.stop()}function id(){ps.start()}let ps=new $f;ps.setAnimationLoop(rm),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(S){Wh=S,at.setAnimationLoop(S),S===null?ps.stop():ps.start()},at.addEventListener("sessionstart",ed),at.addEventListener("sessionend",id),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(S,P);let V=at.enabled===!0&&at.isPresenting===!0,z=C!==null&&(tt===null||V)&&C.begin(R,tt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(P),P=at.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,P,tt),v=$.get(S,b.length),v.init(P),v.state.textureUnits=kt.getTextureUnits(),b.push(v),ve.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?$e.setFromArrayCamera(P):jt.setFromProjectionMatrix(ve,ki,P.reversedDepth),Di=this.localClippingEnabled,we=K.init(this.clippingPlanes,Di),T=ut.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Xh(Et,P,-1/0,R.sortObjects)}Xh(S,P,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(zt,Te),Ni=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ni&&bt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),we===!0&&K.beginShadows();let H=v.state.shadowsArray;if(ht.render(H,S,P),we===!0&&K.endShadows(),(z&&C.hasRenderPass())===!1){let Et=T.opaque,ft=T.transmissive;if(v.setupLights(),P.isArrayCamera){let vt=P.cameras;if(ft.length>0)for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){let Qt=vt[Ct];sd(Et,ft,S,Qt)}Ni&&bt.render(S);for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){let Qt=vt[Ct];nd(T,S,Qt,Qt.viewport)}}else ft.length>0&&sd(Et,ft,S,P),Ni&&bt.render(S),nd(T,S,P)}tt!==null&&G===0&&(kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt)),z&&C.end(R),S.isScene===!0&&S.onAfterRender(R,S,P),pt.resetDefaultState(),q=-1,it=null,b.pop(),b.length>0?(v=b[b.length-1],kt.setTextureUnits(v.state.textureUnits),we===!0&&K.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function Xh(S,P,V,z){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){let Et=P.isArrayCamera?$e:jt;if(!S.frustumCulled||S.intersectsFrustum(Et)){z&&Ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ve);let ft=st.update(S),vt=S.material;vt.visible&&T.push(S,ft,vt,V,Ke.z,null,P)}}else if(S.isMesh||S.isLine||S.isPoints){let Et=P.isArrayCamera?$e:jt;if(!S.frustumCulled||S.intersectsFrustum(Et)){let ft=st.update(S),vt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ke.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ke.copy(ft.boundingSphere.center)),Ke.applyMatrix4(S.matrixWorld).applyMatrix4(ve)),Array.isArray(vt)){let Ct=ft.groups;for(let Ut=0,Qt=Ct.length;Ut<Qt;Ut++){let At=Ct[Ut],Yt=vt[At.materialIndex];Yt&&Yt.visible&&T.push(S,ft,Yt,V,Ke.z,At,P)}}else vt.visible&&T.push(S,ft,vt,V,Ke.z,null,P)}}}let dt=S.children;for(let Et=0,ft=dt.length;Et<ft;Et++)Xh(dt[Et],P,V,z)}function nd(S,P,V,z){let{opaque:H,transmissive:dt,transparent:Et}=S;v.setupLightsView(V),we===!0&&K.setGlobalState(R.clippingPlanes,V),z&&ct.viewport(Mt.copy(z)),H.length>0&&Qa(H,P,V),dt.length>0&&Qa(dt,P,V),Et.length>0&&Qa(Et,P,V),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function sd(S,P,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[z.id]===void 0){let At=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[z.id]=new wi(1,1,{generateMipmaps:!0,type:At?Ai:li,minFilter:Dn,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let dt=v.state.transmissionRenderTarget[z.id],Et=z.viewport||Mt;dt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),vt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(Z),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),Ni&&bt.render(V);let Ut=R.toneMapping;R.toneMapping=Bi;let Qt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),v.setupLightsView(z),we===!0&&K.setGlobalState(R.clippingPlanes,z),Qa(S,V,z),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Yt=0,Ee=P.length;Yt<Ee;Yt++){let me=P[Yt],{object:fe,geometry:ni,material:Tt,group:di}=me;if(Tt.side===Ie&&fe.layers.test(z.layers)){let ae=Tt.side;Tt.side=Xe,Tt.needsUpdate=!0,rd(fe,V,z,ni,Tt,di),Tt.side=ae,Tt.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,vt,Ct),R.setClearColor(Z,_t),Qt!==void 0&&(z.viewport=Qt),R.toneMapping=Ut}function Qa(S,P,V){let z=P.isScene===!0?P.overrideMaterial:null;for(let H=0,dt=S.length;H<dt;H++){let Et=S[H],{object:ft,geometry:vt,group:Ct}=Et,Ut=Et.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),ft.layers.test(V.layers)&&rd(ft,P,V,vt,Ut,Ct)}}function rd(S,P,V,z,H,dt){U!==null&&H.isNodeMaterial&&U.setObject(S,H),S.onBeforeRender(R,P,V,z,H,dt),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,P,V,z,S,dt),H.transparent===!0&&H.side===Ie&&H.forceSinglePass===!1?(H.side=Xe,H.needsUpdate=!0,R.renderBufferDirect(V,P,z,H,S,dt),H.side=dn,H.needsUpdate=!0,R.renderBufferDirect(V,P,z,H,S,dt),H.side=Ie):R.renderBufferDirect(V,P,z,H,S,dt),S.onAfterRender(R,P,V,z,H,dt)}function ad(S){let P=0;for(let V of S)V.texture!==null&&P++;return P}function kr(S,P,V){P.isScene!==!0&&(P=Mi);let z=Lt.get(S),H=v.state.lights,dt=v.state.shadowsArray,Et=H.state.version,ft=Q.getParameters(S,H.state,dt,P,V,v.state.lightProbeGridArray),vt=Q.getProgramCacheKey(ft),Ct=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let Ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,Ut),z.envMapRotation=z.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,Ct===void 0&&(S.addEventListener("dispose",Xt),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Qt=Ct.get(vt);if(Qt!==void 0){if(z.currentProgram===Qt&&z.lightsStateVersion===Et)return ld(S,ft),Qt}else ft.uniforms=Q.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,V,ft),S.onBeforeCompile(ft,R),Qt=Q.acquireProgram(ft,vt),Ct.set(vt,Qt),z.uniforms=ft.uniforms;let At=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=K.uniform),ld(S,ft),z.needsLights=hm(S),z.lightsStateVersion=Et,z.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=ad(v.state.lightProbeGridArray),z.currentProgram=Qt,z.uniformsList=null,Qt}function am(S,P,V,z,H){let dt=Lt.get(S),Et=dt.currentProgram.id+","+z+","+H,ft=dt.programVariants.get(Et);return ft===void 0?(ft=kr(S,P,V),dt.programVariants.set(Et,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=H),ft}function od(S){if(S.uniformsList===null){let P=S.currentProgram.getUniforms();S.uniformsList=Sr.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function ld(S,P){let V=Lt.get(S);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function om(S,P,V,z,H){P.isScene!==!0&&(P=Mi),kt.resetTextureUnits();let dt=P.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,ft=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:te.workingColorSpace,vt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=A.get(z.envMap||Et,vt),Ut=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Qt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),At=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,Ee=!!V.morphAttributes.color,me=Bi;z.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(me=R.toneMapping);let fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ni=fe!==void 0?fe.length:0,Tt=Lt.get(z),di=v.state.lights;if(we===!0&&(Di===!0||S!==it)){let ge=S===it&&z.id===q;K.setState(z,S,ge)}let ae=!1,ms=!1;z.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==di.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Ct||z.fog===!0&&Tt.fog!==dt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==Qt||Tt.morphTargets!==At||Tt.morphNormals!==Yt||Tt.morphColors!==Ee||Tt.morphTargetsCount!==ni||Tt.numLightProbeGrids!==ad(v.state.lightProbeGridArray)?ae=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==me)&&(ms=!0):(ae=!0,Tt.__version=z.version);let si=Tt.currentProgram;(ae===!0||ms===!0)&&(si=ms===!0?am(z,P,H,ft,me):kr(z,P,H),U&&z.isNodeMaterial&&U.onUpdateProgram(z,si,Tt));let to=!1,Vn=!1,gs=!1,ie=si.getUniforms(),Ve=Tt.uniforms;if(ct.useProgram(si.program)&&(to=!0,Vn=!0,gs=!0),z.id!==q&&(q=z.id,Vn=!0),to||it!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ie.setValue(F,"projectionMatrix",S.projectionMatrix),ie.setValue(F,"viewMatrix",S.matrixWorldInverse);let Fe=ie.map.cameraPosition;Fe!==void 0&&Fe.setValue(F,Vi.setFromMatrixPosition(S.matrixWorld)),Se.logarithmicDepthBuffer&&ie.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ie.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),it!==S&&(it=S,Vn=!0,gs=!0)}if(Tt.needsLights&&(di.state.sunShadowMap.length>0&&ie.setValue(F,"sunShadowMap",di.state.sunShadowMap,kt),di.state.directionalShadowMap.length>0&&ie.setValue(F,"directionalShadowMap",di.state.directionalShadowMap,kt),di.state.spotShadowMap.length>0&&ie.setValue(F,"spotShadowMap",di.state.spotShadowMap,kt),di.state.pointShadowMap.length>0&&ie.setValue(F,"pointShadowMap",di.state.pointShadowMap,kt)),H.isSkinnedMesh){ie.setOptional(F,H,"bindMatrix"),ie.setOptional(F,H,"bindMatrixInverse");let ge=H.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),ie.setValue(F,"boneTexture",ge.boneTexture,kt))}H.isBatchedMesh&&(ie.setOptional(F,H,"batchingTexture"),ie.setValue(F,"batchingTexture",H._matricesTexture,kt),ie.setOptional(F,H,"batchingIdTexture"),ie.setValue(F,"batchingIdTexture",H._indirectTexture,kt),ie.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&ie.setValue(F,"batchingColorTexture",H._colorsTexture,kt));let Xi=V.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&I.update(H,V,si),(Vn||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,ie.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(Ve.envMapIntensity.value=P.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Vy()),Vn){if(ie.setValue(F,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&lm(Ve,gs),dt&&z.fog===!0&&lt.refreshFogUniforms(Ve,dt),lt.refreshMaterialUniforms(Ve,z,yt,It,v.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ge=w,Fe=0;for(let nn of v.state.lightProbeGridArray)nn.texture!==null&&(ge.textures[Fe]=nn.texture,ge.min[Fe]=nn.boundingBox.min,ge.max[Fe]=nn.boundingBox.max,ge.resolution[Fe]=nn.resolution,ge.intensity[Fe]=nn.intensity,Fe++);for(let nn in ge)ge[nn].length=Fe;Ve.probesSH.value=ge.textures,Ve.probesMin.value=ge.min,Ve.probesMax.value=ge.max,Ve.probesResolution.value=ge.resolution,Ve.probesIntensity.value=ge.intensity}Sr.upload(F,od(Tt),Ve,kt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Sr.upload(F,od(Tt),Ve,kt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ie.setValue(F,"center",H.center),ie.setValue(F,"modelViewMatrix",H.modelViewMatrix),ie.setValue(F,"normalMatrix",H.normalMatrix),ie.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let ge=z.uniformsGroups;for(let Fe=0,nn=ge.length;Fe<nn;Fe++){let cd=ge[Fe];mt.update(cd,si),mt.bind(cd,si)}}return si}function lm(S,P){S.ambientLightColor.needsUpdate=P,S.sunLights.needsUpdate=P,S.sunLightShadows.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function hm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(S,P,V){let z=Lt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=P,Lt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,P){let V=Lt.get(S);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,V=0){tt=S,J=P,G=V;let z=null,H=!1,dt=!1;if(S){let ft=Lt.get(S);if(ft.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),Mt.copy(S.viewport),St.copy(S.scissor),Jt=S.scissorTest,ct.viewport(Mt),ct.scissor(St),ct.setScissorTest(Jt),q=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(S);else if(ft.__hasExternalTextures)kt.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ut=S.depthTexture;if(ft.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(S)}}let vt=S.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(dt=!0);let Ct=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?z=Ct[P][V]:z=Ct[P],H=!0):S.samples>0&&kt.useMultisampledRTT(S)===!1?z=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[V]:z=Ct,Mt.copy(S.viewport),St.copy(S.scissor),Jt=S.scissorTest}else Mt.copy(Pt).multiplyScalar(yt).round(),St.copy(ce).multiplyScalar(yt).round(),Jt=ye;if(V!==0&&(z=D),ct.bindFramebuffer(F.FRAMEBUFFER,z)&&ct.drawBuffers(S,z),ct.viewport(Mt),ct.scissor(St),ct.setScissorTest(Jt),H){let ft=Lt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+P,ft.__webglTexture,V)}else if(dt){let ft=P;for(let vt=0;vt<S.textures.length;vt++){let Ct=Lt.get(S.textures[vt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,V,ft)}}else if(S!==null&&V!==0){let ft=Lt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,V)}q=-1};function hd(S){let P=Lt.get(S);return(P.__readFormat!==S.format||P.__readType!==S.type)&&(P.__readFormat=S.format,P.__readType=S.type,P.__formatReadable=Se.textureFormatReadable(S.format),P.__typeReadable=Se.textureTypeReadable(S.type)),P}this.readRenderTargetPixels=function(S,P,V,z,H,dt,Et,ft=0){if(!(S&&S.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt){let Ct=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,vt);try{let Ut=S.textures[ft],Qt=Ut.format,At=Ut.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Yt=hd(Ut);if(Yt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-z&&V>=0&&V<=S.height-H&&F.readPixels(P,V,z,H,ot.convert(Qt),ot.convert(At),dt)}finally{ct.bindFramebuffer(F.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,P,V,z,H,dt,Et,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(vt=vt[Et]),Array.isArray(vt)&&(vt=vt[0]),vt)if(P>=0&&P<=S.width-z&&V>=0&&V<=S.height-H){let Ct=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,vt);let Ut=S.textures[ft],Qt=Ut.format,At=Ut.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Yt=hd(Ut);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(P,V,z,H,ot.convert(Qt),ot.convert(At),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);let me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mf(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ee),F.deleteSync(me),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,P=null,V=0){let z=Math.pow(2,-V),H=Math.floor(S.image.width*z),dt=Math.floor(S.image.height*z),Et=P!==null?P.x:0,ft=P!==null?P.y:0;kt.setTexture2D(S,0),ct.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,Et,ft,H,dt),ct.unbindTexture()},this.copyTextureToTexture=function(S,P,V=null,z=null,H=0,dt=0){let Et,ft,vt,Ct,Ut,Qt,At,Yt,Ee,me=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(V!==null)Et=V.max.x-V.min.x,ft=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Ut=V.min.y,Qt=V.isBox3?V.min.z:0;else{let ie=Math.pow(2,-H);Et=Math.floor(S.width*ie),ft=Math.floor(S.height*ie),S.isDataArrayTexture?vt=me.depth:S.isData3DTexture?vt=Math.floor(me.depth*ie):vt=1,Ct=0,Ut=0,Qt=0}z!==null?(At=z.x,Yt=z.y,Ee=z.z):(At=0,Yt=0,Ee=0);let fe=ot.convert(P.format),ni=ot.convert(P.type),Tt;P.isData3DTexture?(kt.setTexture3D(P,0),Tt=F.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(kt.setTexture2DArray(P,0),Tt=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(P,0),Tt=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,P.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,P.unpackAlignment);let di=ct.getParameter(F.UNPACK_ROW_LENGTH),ae=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),ms=ct.getParameter(F.UNPACK_SKIP_PIXELS),si=ct.getParameter(F.UNPACK_SKIP_ROWS),to=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,Ct),ct.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,Qt);let Vn=S.isDataArrayTexture||S.isData3DTexture,gs=P.isDataArrayTexture||P.isData3DTexture;if(S.isDepthTexture){let ie=Lt.get(S),Ve=Lt.get(P),Xi=Lt.get(ie.__renderTarget),ge=Lt.get(Ve.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,Xi.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Fe=0;Fe<vt;Fe++)Vn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,H,Qt+Fe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,dt,Ee+Fe)),F.blitFramebuffer(Ct,Ut,Ct+Et,Ut+ft,At,Yt,At+Et,Yt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Lt.has(S)){let ie=Lt.get(S),Ve=Lt.get(P);ct.bindFramebuffer(F.READ_FRAMEBUFFER,k),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Xi=0;Xi<vt;Xi++)Vn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ie.__webglTexture,H,Qt+Xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ie.__webglTexture,H),gs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.__webglTexture,dt,Ee+Xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ve.__webglTexture,dt),H!==0?F.blitFramebuffer(Ct,Ut,Ct+Et,Ut+ft,At,Yt,At+Et,Yt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):gs?F.copyTexSubImage3D(Tt,dt,At,Yt,Ee+Xi,Ct,Ut,Et,ft):F.copyTexSubImage2D(Tt,dt,At,Yt,Ct,Ut,Et,ft);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else gs?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Tt,dt,At,Yt,Ee,Et,ft,vt,fe,ni,me.data):P.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,dt,At,Yt,Ee,me.width,me.height,vt,fe,me.data):F.texSubImage3D(Tt,dt,At,Yt,Ee,Et,ft,vt,fe,ni,me):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,At,Yt,Et,ft,fe,ni,me.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,At,Yt,me.width,me.height,fe,me.data):F.texSubImage2D(F.TEXTURE_2D,dt,At,Yt,Et,ft,fe,ni,me);ct.pixelStorei(F.UNPACK_ROW_LENGTH,di),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,ms),ct.pixelStorei(F.UNPACK_SKIP_ROWS,si),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,to),dt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&F.generateMipmap(Tt),ct.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?kt.setTextureCube(S,0):S.isData3DTexture?kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?kt.setTexture2DArray(S,0):kt.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){J=0,G=0,tt=null,ct.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Hi={};um(Hi,{batch:()=>eh,body:()=>Fn,farModel:()=>Ar,index:()=>oe,inflate:()=>Ps,kit:()=>La,kitMesh:()=>qe,loadIndex:()=>cu,loadKit:()=>Tr,model:()=>gi,pit:()=>Un,soundUrl:()=>ih,terrain:()=>uu,texture:()=>ns});var hu=new URL("assets/",document.baseURI).href,rp="?v=13",oe=null,Fn=s=>s==="EA18G"?"F18":s,Wy=new la,mi=new Map;async function cu(){return oe=await(await ap("index.json")).json(),oe}async function ap(s){for(let t=0;;t++)try{let e=await fetch(hu+s+rp);if(e.ok)return e;throw new Error(s+" "+e.status)}catch(e){if(t>=2)throw e;await new Promise(i=>setTimeout(i,600*(t+1)))}}async function Ps(s){let t=await ap(s);return new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function ns(s,t=!0){let e=s+t;return mi.has(e)||mi.set(e,Wy.loadAsync(hu+"tex/"+s+rp).then(i=>(i.flipY=!1,i.wrapS=i.wrapT=$n,i.anisotropy=4,t&&(i.colorSpace=Ue),i))),mi.get(e)}function Pa(s,t){let e=new We,i=t.nv,n=new Uint16Array(s,t.at.p,i*3),r=new Float32Array(i*3);for(let o=0;o<3;o++)for(let l=0;l<i;l++)r[l*3+o]=n[o*i+l]/65535*t.sc[o]+t.lo[o];let a=(o,l,h)=>{let c=new o(s,l,i*h),d=new o(i*h);for(let u=0;u<h;u++)for(let f=0;f<i;f++)d[f*h+u]=c[u*i+f];return d};if(e.setAttribute("position",new Je(r,3)),e.setAttribute("normal",new Je(a(Int8Array,t.at.n,3),3,!0)),"u"in t.at&&e.setAttribute("uv",new Je(a(Float32Array,t.at.u,2),2)),"c"in t.at){let o=a(Uint8Array,t.at.c,3),l=new Float32Array(o.length);for(let h=0;h<o.length;h++){let c=o[h]/255;l[h]=c<=.04045?c/12.92:((c+.055)/1.055)**2.4}e.setAttribute("color",new Je(l,3))}return e.setIndex(new Je(i>65535?new Uint32Array(s,t.at.i,t.ni):new Uint16Array(s,t.at.i,t.ni),1)),e}var Xy={F22:[.35,.5,.75],F18:[.1,.55,1],B52:[0,.62,.9],B1:[0,.58,.8],B2:[0,.5,.55],CARRIER:[0,.85,.95],SHANDONG:[0,.8,.95],FRIGATE:[0,.75,.95],J15:[.05,.6,.95],E2D:[0,.6,.95],E2DDOME:[0,.6,.95],E2DPROP:[0,.6,.95],E2DGEAR:[0,.7,.95],DDG51:[0,.7,.95],CG47:[0,.75,.62],LHA6:[0,.75,1],J31:[.05,.6,.95]};async function gi(s){return s=Fn(s),mi.has("m"+s)||mi.set("m"+s,(async()=>{let t=await Ps(s+".bin"),e=[];for(let i of oe.models[s].parts){let n=Xy[s]||[1,1,1],r=new Oe({metalness:n[0],roughness:n[1],vertexColors:"c"in i.at,side:s==="J15"?Ie:dn}),a=n[2];r.color.setRGB(a,a,a),i.t0>=0&&(r.map=await ns(`${s}_${i.t0}.jpg`)),i.t1>=0&&(r.normalMap=await ns(`${s}_${i.t1}.jpg`,!1)),i.t2>=0&&(r.roughnessMap=r.metalnessMap=await ns(`${s}_${i.t2}.jpg`,!1),r.metalness=r.roughness=1),i.kind===2&&Object.assign(r,{transparent:!0,opacity:.42,roughness:.06,metalness:.55,depthWrite:!1,vertexColors:!1,map:null,normalMap:null,roughnessMap:null,metalnessMap:null,color:new Gt(.1,.1,.09)}),e.push({kind:i.kind,leg:i.leg,geo:Pa(t,i),mat:r})}return e})()),mi.get("m"+s)}var qy=new Oe({vertexColors:!0,roughness:.62,metalness:.05,side:Ie}),La={};async function Tr(){return mi.has("kit")||mi.set("kit",Ps("kit.bin").then(s=>{for(let t of oe.kit)(La[t.name]??=[]).push(Pa(s,t))})),mi.get("kit")}function qe(s){let t=new Vt(La[s][0],qy);return t.castShadow=!0,t}async function Un(s){return s=Fn(s),mi.has("p"+s)||mi.set("p"+s,Promise.all([Ps("pit_"+s+".bin"),ns("panel.jpg")]).then(([t,e])=>({print:e,parts:oe.pit[s].map(i=>({part:i.part,geo:Pa(t,i)}))}))),mi.get("p"+s)}var Yy=new Oe({vertexColors:!0,roughness:.55,metalness:.05});async function Ar(s){return s=Fn(s),oe.models[s].far?(mi.has("f"+s)||mi.set("f"+s,Ps(s+"_far.bin").then(t=>({geo:Pa(t,oe.models[s].far[0]),mat:Yy}))),mi.get("f"+s)):gi(s)}async function eh(s){let t=await Ps(s+".bin"),e=new ee;for(let i of oe.batches[s]){let n=i.name==="ground",r=new Vt(Pa(t,i),new Oe({vertexColors:!0,roughness:n?.95:.8,polygonOffset:n,polygonOffsetFactor:-3,polygonOffsetUnits:-30}));r.receiveShadow=!0,e.add(r)}return e}async function uu(){let s=oe.terrain,t=s.n,e=new Uint8Array(await Ps("terrain.bin")),i=new Float32Array(t*t),n=t*t,r=new Int32Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a*t+o,h=e[l]|e[n+l]<<8,c=h&1?-(h+1>>1):h>>1;r[l]=c+(o?r[l-1]:a?r[l-t]:0),i[l]=s.lo+r[l]*s.scale}return{n:t,step:s.step,H:i}}var ih=s=>hu+"snd/"+s+".mp3";var nh={T1130:[1.52,2.35],T730:[.92,2.13]},Da={DESTROYER:{len:155,gun:"T1130",at:[[.05,8.53,27.45,0,1]]},FRIGATE:{len:134,gun:"T730",at:[[4.98,11.31,-14.42,1,0],[-4.98,11.31,-14.42,-1,0]]},SHANDONG:{len:305,gun:"T1130",at:[[-19.42,15.6,60.33,-1,.5],[20.37,15.75,60.7,1,.5],[-22.1,15,-129.25,-1,-.6],[22.4,15.17,-127.6,1,-.6]]},SHIP901:{len:241,gun:"T1130",at:[[0,18.85,90,0,1],[0,25.7,-76.5,0,-1]]}},Rr=(s,t)=>{let e=Da[s],i=t/e.len;return e.at.map(([n,r,a,o,l])=>[n*i,r*i,a*i,o,l,e.gun,i])};var On=Math.PI/180,Na=(s,t,e)=>{if(s<=t[0])return e[0];for(let i=1;i<t.length;i++)if(s<=t[i])return e[i-1]+(e[i]-e[i-1])*(s-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},Cr=(s,t,e)=>s<t?t:s>e?e:s;function hp(s){s=Math.max(0,s);let t,e;return s<11e3?(t=288.15-.0065*s,e=101325*(t/288.15)**5.2559):(t=216.65,e=22632*Math.exp(-(s-11e3)/6341.6)),{rho:e/(287.05*t),a:Math.sqrt(1.4*287.05*t)}}var $y=[-.0982,-.0784,-.0489,-.0066,.049,.1072,.1283,.13,.1536,.1605,.1552,.1382],Ky=[.692,.287,-.025,-.367,-.75,-1.112,-1.418,-1.658,-2.008,-2.2,-2.328,-2.311],Jy=[-.0224,-.0196,-.0202,-.0033,.0099,.0224,.0221,.0278,.0301,.0305,.0328,.0309],Zy=[.725,.248,-.1,-.428,-.774,-1.139,-1.355,-1.65,-1.883,-2.077,-2.204,-2.208];function op(s,t,e){let i=Cr(s,-10,45),n=Cr((1.38*i+1.45-6.335*t*t)/25,0,1),r=Math.min(10,(i+10)/5|0),a=(i+10)/5-r,o=u=>u[r]+(u[r+1]-u[r])*a,l=o(Jy),h=o(Zy);l+=(o($y)-l)*n,h+=(o(Ky)-h)*n;let c=Math.sin(i*On),d=Math.cos(i*On);return e.cl=l*c-h*d,e.cd=-l*d-h*c,e}var jy={},Qy={};function Fa(s,t,e,i={}){let n=s.crit,r=Cr(t,-15,n),{cl:a,cd:o}=op(r,e,jy);if(r<-10&&(a+=(r+10)*.045,o+=(-10-r)*.012),t>n||t<-15){let c=Math.abs(t),d=c-(t>=0?n:15);a*=(1-.4*Math.min(1,d/6))*Math.max(0,Math.sin(2*Cr(c,45,90)*On)),o=Math.max(o*(1+.03*d),2.05*Math.sin(Math.min(90,c)*On)**2)}let l=Na(e,[.92,1.1,1.4,2,2.5],[1,.92,.76,.52,.42]),h=Na(e,[.88,.96,1.08,1.4,2,2.5],[0,.25,1,.92,.68,.56]);return i.cl=a*l*s.lift,i.cd=s.cd0+.022*s.wave*h+Math.max(0,o-op(0,e,Qy).cd)*s.ind*l,i}var lp=[0,3048,6096,9144,12192,15240],tv=[[2824,1890,3069,4492,5916,7562],[267,111,1535,3358,5026,6783],[-4537,-3158,-1334,1557,4048,6049],[-12010,-8451,-5782,-1099,2669,4893],[-16013,-6227,-2647,-1521,-890,3114]],ev=[[56401,40699,28080,17970,10987,6227],[56089,41420,29401,19082,11565,6939],[56223,43764,31536,20728,12632,7384],[55111,45263,34472,23663,14456,8585],[51953,43804,35806,27133,16902,10275]],iv=[[95276,69834,49929,32573,19727,11565],[100970,74993,54488,36269,22240,12610],[107820,84112,61204,41300,25354,14300],[115959,93742,71057,49440,30513,17570],[128485,103723,81398,59977,38440,22494]];function du(s,t,e){let i=Cr(t,.2,1),n=Math.min(3,(i-.2)/.2+1e-9|0),r=(i-.2)/.2-n,a=Na(e,lp,s[n]),o=Na(e,lp,s[n+1]),l=a+(o-a)*r;return t>1&&(l*=1+(Na(t,[1,1.4,1.8,2.1,2.5],[1,1.22,1.38,1.42,1.3])-1)*Math.min(1,e/1e4)),l}function Ua(s,t,e,i,n){if(e)return s.wet*du(iv,i,n)/106e3;let r=du(tv,i,n),a=du(ev,i,n);return s.dry/65256*(r+(a-r)*Cr(t,0,1))}var L=(s=0,t=0,e=0)=>new O(s,t,e),et=(s,t,e)=>s<t?t:s>e?e:s,X=(s,t)=>s+Math.random()*(t-s),Qe=s=>s[Math.random()*s.length|0],ka=L(0,1,0),Pe=L(),sh=L(),cp=L(),Oa=new re,up=new ne,sv=L(),rv=L(),av=L(),gn={},Ci={F22:{name:"F-22 \u731B\u79BD",role:"\u533F\u8E64\u7A7A\u512A",radar:6e4,sig:.62,srm:2,lrm:6,asm:0,man:1,pitch:1,roll:1,yaw:1,g:9,mass:29410,wing:78.04,dry:232e3,wet:312e3,lift:1,cd0:.019,wave:.45,ind:1.2,lim:30,crit:34,mach:2.25,vmax:1,ab:14,abr:12,tvc:1,vref:150,vrot:160},F16:{name:"F-16 \u6230\u96BC",role:"\u8F15\u578B\u591A\u7528\u9014",radar:5e4,sig:1,srm:2,lrm:4,asm:0,man:.94,pitch:.95,roll:1.02,yaw:.91,g:9,mass:12020,wing:27.87,dry:76300,wet:131200,lift:1,cd0:.0195,wave:1,ind:1,lim:25,crit:29,mach:2.05,vmax:1,ab:12,abr:11,vref:146,vrot:156},F15:{name:"F-15E \u6253\u64CA\u9DF9",role:"\u91CD\u578B\u7A7A\u512A",radar:5e4,sig:1.12,srm:4,lrm:8,asm:0,man:.88,pitch:.9,roll:.9,yaw:.88,g:9,mass:20185,wing:56.5,dry:129800,wet:211400,lift:.95,cd0:.02,wave:.65,ind:1.05,lim:26,crit:30,mach:2.5,vmax:1,ab:13,abr:12,vref:148,vrot:162},F35:{name:"F-35C \u9583\u96FB II",role:"\u533F\u8E64\u8266\u8F09\u6A5F",radar:7e4,sig:.48,srm:2,lrm:4,asm:0,man:.92,pitch:.94,roll:.93,yaw:.93,g:7.5,mass:21200,wing:62.1,dry:125e3,wet:191e3,lift:1.05,cd0:.02,wave:1.25,ind:1.35,lim:28,crit:32,mach:1.6,vmax:.9,ab:12,abr:12,vref:142,vrot:150},F18:{name:"F/A-18E \u8D85\u7D1A\u5927\u9EC3\u8702",role:"\u8266\u8F09\u591A\u7528\u9014",radar:56e3,sig:.92,srm:2,lrm:6,asm:0,man:.98,pitch:1.02,roll:.98,yaw:.98,g:7.5,mass:21320,wing:46.5,dry:115600,wet:195800,lift:1.12,cd0:.021,wave:1.25,ind:1,lim:30,crit:34,mach:1.6,vmax:.9,ab:13,abr:11,vref:138,vrot:145}};Object.assign(Ci,{EA18G:{...Ci.F18,name:"EA-18G \u5486\u54EE\u8005",role:"\u96FB\u5B50\u4F5C\u6230",sig:1,srm:0,lrm:2,gun:0,roll:.86,cd0:.0285,mass:23900},J15:{name:"\u6BB2-15 \u98DB\u9BCA",role:"\u6575\u65B9\u8266\u8F09\u6A5F",radar:55e3,sig:1.1,srm:4,lrm:8,asm:0,man:.92,pitch:.94,roll:.92,yaw:.92,g:8,mass:25500,wing:67.84,dry:15e4,wet:245e3,lift:1.08,cd0:.021,wave:.8,ind:1.02,lim:28,crit:32,mach:2.2,vmax:.95,ab:13,abr:12,vref:148,vrot:155},J31:{name:"\u6BB2-31 \u9DBB\u9DF9",role:"\u6575\u65B9\u533F\u8E64\u8266\u8F09\u6A5F",radar:62e3,sig:.55,srm:2,lrm:6,asm:0,man:.96,pitch:.96,roll:1,yaw:.94,g:8,mass:21500,wing:50,dry:114e3,wet:18e4,lift:1.02,cd0:.0165,wave:.85,ind:1.05,lim:28,crit:32,mach:1.8,vmax:.92,ab:13,abr:12,vref:148,vrot:155}});var Ns={J15:"\u6BB2-15",J31:"\u6BB2-31"},fu={B52:{name:"B-52",speed:310,hp:220,range:5200,bombs:4,sig:1.35,alt:[4200,6100],dmg:32,cm:8},B1:{name:"B-1B",speed:455,hp:165,range:4700,bombs:3,sig:1.05,alt:[2700,4700],dmg:38,cm:6},B2:{name:"B-2",speed:350,hp:185,range:4300,bombs:2,sig:.48,alt:[3900,6100],dmg:48,cm:4}},_n=class{constructor(t){this.key=t,this.pos=L(),this.q=new re,this.f=L(0,0,-1),this.u=L(0,1,0),this.r=L(1,0,0),this.vd=L(0,0,-1),this.speed=300,this.hp=100,this.maxHp=100,this.sig=1,this.scale=1}axes(){this.f.set(0,0,-1).applyQuaternion(this.q),this.u.set(0,1,0).applyQuaternion(this.q),this.r.set(1,0,0).applyQuaternion(this.q)}face(t,e=ka){return Pe.copy(t).normalize(),up.lookAt(sh.set(0,0,0),Pe,e),this.q.setFromRotationMatrix(up),this.axes(),this.vd.copy(this.f),this}vel(t=L()){return t.copy(this.vd).multiplyScalar(this.speed*this.scale)}},yn=class extends _n{constructor(t){super(t);let e=this.c=Ci[t];this.sig=e.sig,this.thr=.75,this.ab=!1,this.fuel=e.ab,this.lock=0,this.pr=this.rr=this.yr=0,this.gf=1,this.aoa=0,this.black=0,this.stam=1,this.engine=1,this.max={srm:e.srm,lrm:e.lrm,asm:e.asm,gun:500,flare:20,chaff:16},this.n={...this.max},this.cd={},this.gear=0,this.burn=0,this.tv=this.tr=0,this.path=this.slip=this.brake=this.mach=this.ps=0,this.trim=.5,this.auth=1,this.lim="",this.stalled=!1}cooldown(t){for(let e in this.cd)this.cd[e]=Math.max(0,this.cd[e]-t)}ready(t){return!(this.cd[t]>0)}air(){let t=hp(this.pos.y),e=Math.max(0,this.speed)*.514444;this.rho=t.rho,this.mach=e/t.a,this.qd=.5*t.rho*e*e}flow(){this.aoa=Math.atan2(-this.vd.dot(this.u),this.vd.dot(this.f))/On,this.slip=Math.asin(et(this.vd.dot(this.r),-1,1)),this.stalled=this.aoa>this.c.crit}limits(){let t=this.u.y-this.vd.y*this.u.dot(this.vd),e=Math.sqrt(Math.max(1e-9,1-this.u.dot(this.vd)**2));return[t/e,1+(this.c.g-1.8+.8*this.stam)*(.45+.55*this.auth),-3]}load(t){return Fa(this.c,t,this.mach,gn),this.qd*this.c.wing*(gn.cl*Math.cos(t*On)+gn.cd*Math.sin(t*On))/(this.c.mass*9.80665)}alphaFor(t){let e=-12,i=this.c.lim,n=this.load(e)-t,r=this.load(i)-t;if(this.short=r<=0||n>=0,r<=0)return i;if(n>=0)return e;let a=e;for(let o=0;o<7;o++){a=e-n*(i-e)/(r-n);let l=this.load(a)-t;if(Math.abs(l)<.004)break;l<0?(e=a,n=l,r*=.6):(i=a,r=l,n*=.6)}return a}stickFor(t){let[e,i,n]=this.limits(),r=t-e;return et(r>=0?r/Math.max(.5,i-e):r/Math.max(.5,e-n),-1,1)}margin(){return this.air(),Fa(this.c,this.c.lim,this.mach,gn),Math.sqrt(this.qd*this.c.wing*gn.cl/(this.c.mass*9.80665))}best(){this.air();let t=Math.max(1.02,Math.min(this.limits()[1],this.load(this.c.lim)));return this.nmax=t,9.80665*Math.sqrt(t*t-1)/Math.max(30,this.speed*.514444)}control(t,e,i,n){this.stick=[t,e,i];let r=this.c;this.auth=Math.max(.18,(.38+.62*this.stam)*(1-.78*this.black)),this.air();let a=this.auth*r.man,o=et(this.qd/9300,.06,1),l=!!(r.tvc&&this.post),h=et((26e3-this.qd)/2e4,0,1),c=0;if(r.tvc){c=h*Math.min(1.3,.25+.75*this.thr+(this.ab?.32:0))*(l?1:.35);let v=Math.min(1,(l?18:6.5)*n),x=.35*Math.min(1,c);this.tv+=(et(t,-1,1)*x-this.tv)*v,this.tr+=(et(e,-1,1)*x*.35-this.tr)*v}let[d,u,f]=this.limits(),m=this.alphaFor(d+t*(t>=0?u-d:d-f)),_=this.short;l&&t>.35&&_&&(m=r.lim+((this.ab?64:56)-r.lim)*(t-.35)/.65*h),this.lim=this.stalled?"STALL":t>.3&&_?"AOA":t>.9?"G":"";let p=this.stalled&&!l,g=.95*r.pitch*a*Math.max(o,.85*Math.min(1,c))*(p?.55:1),y=et(this.path+(3+1.2*Math.min(1,c))*(m-this.aoa)*On,-(p?Math.max(g,.45):g),g),E=e*2.05*r.roll*a*Math.max(.3,o)*et(1-(Math.abs(this.aoa)-12)/34,.3,1);p&&(this.rock=(this.rock||0)+n,E+=.45*Math.sin(this.rock*3.1));let w=i*.32*r.yaw*a*o+2.4*this.slip*Math.max(.15,o);this.pr+=(y-this.pr)*Math.min(1,(8.5+3*Math.min(1,c))*n),this.rr+=(E-this.rr)*Math.min(1,6*(.4+.6*o)*n),this.yr+=(w-this.yr)*Math.min(1,4*(.4+.6*o)*n),Oa.copy(this.q).invert(),Pe.copy(this.aoa<60?this.vd:this.f).applyQuaternion(Oa).multiplyScalar(this.rr*n),Pe.x+=this.pr*n,Pe.y-=this.yr*n;let T=Pe.length();T>1e-7&&(Oa.setFromAxisAngle(Pe.divideScalar(T),T),this.q.multiply(Oa).normalize(),this.axes())}pullTo(t,e,i){let n=t.multiplyScalar(this.speed*.514444/9.80665);n.y+=1,n.addScaledVector(this.vd,-n.dot(this.vd));let r=Math.atan2(n.dot(this.r),n.dot(this.u)),a=Math.max(0,Math.cos(r));this.bank=r,this.control(et(this.stickFor(Math.min(n.length(),i)*a*a),-.35,1),et(r*1.6,-1,1),0,e)}turn(t,e,i){let n=sh.crossVectors(this.vd,ka);n.lengthSq()<.01&&n.copy(this.r),n.normalize(),cp.crossVectors(n,this.vd),this.pullTo(Pe.set(0,0,0).addScaledVector(n,t).addScaledVector(cp,e),i,20)}steer(t,e,i,n=1){let r=this.margin();r<1.9&&t.y>.45*(r-1.2)&&(t.y=.45*(r-1.2),t.normalize()),r<1.9&&(this.abCmd=!0,this.thr=1);let a=et(t.dot(this.f),-1,1),o=Pe.copy(t).addScaledVector(this.f,-a),l=o.length();l<1e-4?o.copy(this.r):o.divideScalar(l),this.pullTo(o.multiplyScalar(Math.min(e*.75*Math.acos(a),.62)),i,1+(this.c.g-1)*n)}physics(t){let e=this.c;this.abCmd&&this.fuel>0&&!(this.lock>0)?(this.ab=!0,this.fuel-=t,this.fuel<=0&&(this.abCmd=!1,this.lock=5)):(this.ab=!1,this.lock=Math.max(0,this.lock-t),this.fuel=Math.min(e.ab,this.fuel+t*e.ab/e.abr)),this.burn+=((this.ab?1:0)-this.burn)*Math.min(1,5*t),this.air(),this.flow();let i=this.pos.y,n=this.qd*e.wing,r=sv.copy(this.vd).multiplyScalar(this.speed*.514444);Fa(e,this.aoa,this.mach,gn),this.brake+=((this.thr<.04&&!this.ab?1:0)-this.brake)*Math.min(1,2.5*t);let a=n*(gn.cd+.055*this.brake),o=n*gn.cl,l=Ua(e,this.thr,this.ab,this.mach,i)*this.engine;l>0&&(l*=et(1-Math.max((this.speed*Math.sqrt(this.rho/1.225)-790*e.vmax)/20,(this.mach-e.mach+.03)/.06),0,1));let h=rv.copy(this.u).addScaledVector(this.vd,-this.u.dot(this.vd)).normalize(),c=av.set(0,0,0).addScaledVector(this.f,l).addScaledVector(this.vd,-a).addScaledVector(h,o).addScaledVector(this.r,-n*1.1*Math.sin(this.slip)).divideScalar(e.mass),d=c.dot(this.u)/9.80665;this.gf+=(d-this.gf)*Math.min(1,12*t),c.y-=9.80665,r.addScaledVector(c,t);let u=Math.max(1,r.length());this.path=c.dot(h)/u,u>10&&this.vd.copy(r).divideScalar(u),this.speed=Math.max(20,u/.514444),this.flow();let f=Ua(e,0,!1,this.mach,i),m=Ua(e,1,!1,this.mach,i);this.trim=et((a-f)/Math.max(1,m-f),0,1),this.ps=(l-a)*u/(e.mass*9.80665);let _=this.gf;_>5.5?this.stam-=(_-5.5)/4.5*.2*t:_>-.5&&_<=4&&(this.stam+=.13*t),this.stam=et(this.stam,0,1),this.black=et(this.black+(_>8.2?(_-8.2)*.24:this.stam<.18&&_>5?.22:-.34)*t,0,1),this.pos.addScaledVector(this.vd,this.speed*this.scale*t)}roll0(){let t=this.c;return this.air(),Fa(t,0,this.mach,gn),(Ua(t,this.thr,this.abCmd&&this.fuel>0,this.mach,this.pos.y)-this.qd*t.wing*gn.cd)/t.mass-.02*9.80665}pullOut(t){if(this.vd.y>=0)return 0;let e=this.speed;return e*e*.514444/(9.80665*Math.max(.6,t-1))*(1-Math.sqrt(Math.max(0,1-this.vd.y**2)))*this.scale+1.2*-this.vd.y*e*this.scale}},ov={SRM:[650,1740,900,250,2,5.1,12.5,90,20,72,108,5e3,34,.105,1800],LRM:[820,2240,820,300,2.4,8.6,31,100,26,30,52,15e3,25,.085,5600],JSOW:[450,600,0,0,0,0,240,215,32,9,20,9e4,0,0,4e3],HARM:[700,1500,420,110,2.6,9,75,45,34,22,34,62e3,9,.05,6e3],ASM:[310,520,150,55,3,16,90,165,34,12,20,38e3,8,.025,4500],SSM:[240,290,60,20,1.5,400,200,24,45,10,20,45e3,0,.01,3e3]},Ls=class{constructor(t,e,i,n,r){let a=ov[t];this.kind=t,this.key=t,this.pos=e.clone(),this.f=i.clone().normalize(),this.vd=this.f,this.q=new re,this.target=n,this.mine=r,this.age=0,this.gone=0,this.drop=0,this.scale=1,this.sig=.55,this.hp=1,this.maxHp=1,[this.speed,this.top,this.boost,this.sustain,this.tb,this.tm,this.life,this.dmg,this.fuse,this.t0,this.t1,this.range,this.coast,this.loss,this.term]=a}step(t,e){if(this.age+=t,this.life-=t,this.hp<=0)return"shot";if(this.life<=0)return"miss";let i=this.target&&this.target.hp>0&&!this.lost?this.target:null;if(this.kind==="JSOW")return this.glide(t,i);if(i&&(this.kind==="SRM"||this.kind==="LRM")&&i.vd&&!i.isShip){if(this.chk=(this.chk??.1)-t,this.decoy&&this.decoy.life<=0&&(this.decoy=null),!this.decoy&&this.chk<=0){let r=this.kind==="SRM";this.chk=r?.14:.25;let a=i.pos.distanceTo(this.pos),o=Pe.copy(i.pos).sub(this.pos).divideScalar(a||1),l=Math.abs(i.vd.dot(o))<.3&&i.speed>120;for(let h of e){if(h.chaff===r)continue;let c=sh.copy(h.pos).sub(this.pos),d=c.length();if(!(r?d>560||c.dot(this.f)<.1*d:a<600||h.pos.distanceTo(i.pos)>420)&&Math.random()<(r?.5:l?.22:.06)){this.decoy=h;break}}!r&&l&&a>600&&Math.random()<.05&&(this.lost=!0)}this.decoy&&(i=this.decoy)}let n=0;if(i){let r=Pe.copy(i.pos).sub(this.pos),a=r.length();if(a<this.fuse+this.speed*t*.5)return i===this.target?"hit":"miss";let o=this.kind==="LRM",l=Math.min(o?7:2.4,a/Math.max(o?760:620,this.speed)),h=o?a>this.term?.68:.42:a>this.term?.46:.3;i.vd?r.addScaledVector(i.vd,i.speed*(i.scale??1)*l*h):i.v&&r.addScaledVector(i.v,l*h),this.kind==="HARM"&&a>14e3&&(r.y+=Math.min(1650,(a-14e3)*.12+280)),o&&a>8500&&(r.y+=Math.min(1650,(a-8500)*.12+280)),(this.kind==="ASM"||this.kind==="SSM")&&a>this.term*.35&&(r.y=a*et(((this.kind==="ASM"?22:18)-this.pos.y)/Math.min(a,1300),-.26,.06)),r.normalize();let c=Math.acos(et(r.dot(this.f),-1,1)),d=(a<this.term?this.t1:this.t0)/57.3*et(this.speed/(this.top*.62),.48,1)*t*(this.age<.35?.25:1);if(c>1e-5){let u=Math.min(1,d/c),f=Math.sin(c)||1;n=u*c,this.f.multiplyScalar(Math.sin((1-u)*c)/f).addScaledVector(r,Math.sin(u*c)/f).normalize()}}return this.speed=this.age<this.tb?Math.min(this.top,this.speed+this.boost*t):this.age<this.tm?Math.min(this.top,this.speed+this.sustain*t):Math.max(this.kind==="SSM"?240:520,this.speed-this.coast*t),n&&this.kind!=="SSM"&&this.kind!=="ASM"&&(this.speed=Math.max(500,this.speed-this.speed*this.loss*n)),this.pos.addScaledVector(this.f,this.speed*t),this.gone+=this.speed*t,this.q.setFromUnitVectors(Pe.set(0,0,-1),this.f),this.gone>this.range?"miss":null}glide(t,e){let i=Math.max(60,this.speed*.514444),n=i<120?-.22:i<185?-1/9:-.02,r=!1,a=sh.set(this.f.x,0,this.f.z);if(e){let c=Pe.copy(e.pos).sub(this.pos);c.y+=6;let d=c.length();if(d<this.fuse)return"hit";e.vd&&c.addScaledVector(e.vd,e.speed*(e.scale??1)*Math.min(20,d/this.speed));let u=Math.hypot(c.x,c.z),f=c.y/Math.max(1,u);a.set(c.x,0,c.z),r=d<this.term||f<-.3,(r||f<n*2.2)&&(n=f)}this.age<.8&&(n=-.1),a.normalize(),a.y=n,a.normalize();let o=Math.acos(et(a.dot(this.f),-1,1)),l=(r?this.t1:this.t0)/57.3*t;if(o>1e-5){let c=Math.min(1,l/o),d=Math.sin(o)||1;this.f.multiplyScalar(Math.sin((1-c)*o)/d).addScaledVector(a,Math.sin(c*o)/d).normalize()}let h=this.speed*t;return i+=9.80665/i*(-this.f.y-1/9)*h,this.speed=et(i,60,290)/.514444,this.pos.addScaledVector(this.f,h),this.gone+=h,this.q.setFromUnitVectors(Pe.set(0,0,-1),this.f),this.gone>this.range?"miss":null}},ss={F35:{AIR:{srm:2,lrm:4,asm:0},SEA:{srm:2,lrm:2,asm:2,arm:"JSOW"}},F18:{AIR:{srm:2,lrm:10,asm:0},SEA:{srm:2,lrm:2,asm:4,arm:"ASM"}},EA18G:{SEAD:{srm:0,lrm:2,asm:2,arm:"HARM"}}},ah={AIR:"\u5236\u7A7A",SEA:"\u5236\u6D77"},ti={ASM:"AGM-84",JSOW:"AGM-154",HARM:"AGM-88"},rs=(s,t)=>ss[s]?ss[s][t]?t:Object.keys(ss[s])[0]:"AIR",Fs=(s,t)=>ss[s]?.[rs(s,t)]||Ci[s],pu=s=>s.key==="F35"&&!s.max?.asm?.84:1,vn=s=>s.arm==="HARM"?s.pos.y<3e3?26e3+16e3*et((s.pos.y-100)/2900,0,1):42e3+16e3*et((s.pos.y-3e3)/6e3,0,1):s.arm==="JSOW"?et(9*.85*(s.pos.y+((s.speed*.514444)**2-25600)/19.62),2500,6e4):38e3,Ds=class{constructor(t,e,i){this.j=t,this.anchor=e,this.slot=i,this.state="ATTACK",this.t=0,this.lockT=0,this.side=Qe([-1,1]),this.bias=X(-60,60),this.wait=X(2,6),this.aim=null,this.think=0,this.burst=0}update(t,e){let i=this.j,n=this.foe||t.player,r=n===t.player,a=L().copy(n.pos).sub(i.pos),o=a.length(),l=a.clone().divideScalar(o||1),h=i.f.dot(l);i.cooldown(e),this.t-=e,this.wait-=e;let c=null,d=1.5,u=480+this.bias,f=.6,m=(!r||!t.playerSafe)&&n.hp>0,_=t.missiles.find(v=>(this.blue?!v.mine&&!v.friend:v.mine||v.friend)&&v.target===i&&v.pos.distanceTo(i.pos)<(v.kind==="LRM"?4200:1700));if(_&&this.state!=="EVADE"&&(this.state="EVADE",this.t=X(2.2,3.6),this.side=Qe([-1,1]),Math.random()<.7)){let v=_.kind==="SRM"?"flare":"chaff";i.n[v]>0&&(i.n[v]--,t.decoy(i,v==="chaff"))}this.state!=="ATTACK"&&this.t<=0&&(this.state="ATTACK");let p=L().crossVectors(i.vd,ka).normalize();if(this.state==="EVADE")c=p.multiplyScalar(this.side).addScaledVector(i.vd,.25),c.y+=Math.sin(this.t*2.1)*.35,d=3,f=.9,u=600,i.abCmd=!0;else if(this.state==="EXTEND")c=L().copy(i.vd).addScaledVector(p,this.side*.25),c.y=.12,u=600,i.abCmd=!1;else if(this.anchor&&this.anchor.hp>0&&!(m&&o<7e3)){let v=this.anchor,x=L().crossVectors(v.vd,ka).normalize(),b=L().copy(v.pos).addScaledVector(x,this.slot[0]).addScaledVector(v.vd,900-this.slot[1]);b.y+=180;let C=L().copy(v.pos).addScaledVector(v.vd,-this.slot[1]).sub(i.pos).dot(v.vd);c=b.sub(i.pos),u=et(v.speed+C*.25,260,640),d=.9,i.abCmd=!1}else{if(this.think-=e,!this.aim||this.think<=0){this.think=X(.1,.22);let v=Math.min(2.4,o/1200)*X(.35,.7);this.aim=L().copy(n.pos).addScaledVector(n.vd,n.speed*n.scale*v).add(Pe.set(X(-24,24),X(-24,24),X(-24,24)))}o<2600&&(f=.85),c=this.aim.clone().sub(i.pos),m||(this.ring=(this.ring??X(0,6.28))+e*.06,c=L(t.base.x+Math.sin(this.ring)*7e3,3200,t.base.z+Math.cos(this.ring)*7e3).sub(i.pos)),u=et(n.speed+(o>5e3?140:o>1800?40:-20)+this.bias,360,720),i.abCmd=o>9e3||h<.2&&o<4e3,(o<520||h<-.2&&o<1500&&Math.random()<e*.4)&&(this.state="EXTEND",this.t=X(3,5.5),this.side=Qe([-1,1]))}this.circle=this.state==="ATTACK"&&(o<3e3?h<.98:o<5e3&&!this.locking)?(this.circle||0)+e:0,this.circle>14&&(this.circle=0,this.state="EXTEND",this.t=X(5,8),this.side=Qe([-1,1]));let g=i.pos.y-t.world.height(i.pos.x+i.vd.x*900,i.pos.z+i.vd.z*900),y=Math.min(g,i.pos.y-t.world.height(i.pos.x,i.pos.z));c.normalize(),(y<420+Math.max(0,-i.vd.y)*900||y-i.pullOut(4.5)<500)&&(c.y=Math.max(c.y,.55),c.normalize(),d=3,f=1),i.pos.y>10500&&(c.y=Math.min(c.y,-.1)),i.thr=et(i.trim+(u-i.speed)*.0035,.12,1),i.speed>u+60?i.abCmd=!1:u-i.speed>130&&(i.abCmd=!0),i.steer(c.normalize(),d,e,f),i.physics(e),i.pos.y=Math.max(i.pos.y,t.world.height(i.pos.x,i.pos.z)+25);let E=n.sig*pu(n)*(n.ab?1.18:1),w=o<4200&&h>.86,T=o<Math.min(this.sight||1e9,13500*Math.min(1.1,.55+E*.5))&&h>.8;if(this.locking=!1,m&&(w||T)&&this.state==="ATTACK"){if(this.lockT+=e*(this.dull||1),this.locking=!0,this.lockT>(w?2:3.6)&&(!r||t.shotGap<=0)&&this.wait<=0){let v=w&&i.n.srm>0?"srm":T&&o>2500&&i.n.lrm>0?"lrm":null;if(v){i.n[v]--,this.wait=X(9,15),this.lockT=0,r&&(t.shotGap=t.gap);let x=t.fire(i,v.toUpperCase(),n,!1);this.blue?x.friend=!0:Ns[i.key]&&(x.mesh=v==="srm"?"PL10":"PL15")}}}else this.lockT=Math.max(0,this.lockT-e*2);if(m&&o<1100&&h>.95&&!(this.blue&&!i.n.gun)&&this.state==="ATTACK"&&(this.trig=(this.trig??0)+e,this.burst-=e,this.trig>3.4&&(this.trig=0),this.trig<1&&this.burst<=0)){this.burst=.09;let v=.015,x=L().copy(n.pos).addScaledVector(n.vd,n.speed*n.scale*o/1450).sub(i.pos).normalize();x.dot(i.f)>.97&&t.bullet(i,x.add(Pe.set(X(-v,v),X(-v,v),X(-v,v))).normalize(),!1,r?null:n)}}},rh=class extends _n{constructor(t,e,i){super(t);let n=this.c=fu[t];this.pos.copy(e),this.hp=this.maxHp=n.hp,this.sig=n.sig,this.speed=n.speed+X(-18,18),this.big=!0,this.cm=n.cm,this.cmT=0,this.jink=0,this.side=1,this.left=n.bombs,this.gap=0,this.face(Pe.set(i.x-e.x,0,i.z-e.z)),this.bank=0}update(t,e){let i=L(t.base.x-this.pos.x,0,t.base.z-this.pos.z),n=i.length();i.divideScalar(n||1),this.cmT-=e,this.jink-=e;let r=t.missiles.find(h=>h.mine&&h.target===this&&h.pos.distanceTo(this.pos)<3200);r&&(this.jink<=0&&(this.jink=2.4,this.side*=-1),this.cmT<=0&&this.cm>0&&(this.cm--,this.cmT=1.1,t.decoy(this,r.kind!=="SRM")));let a=i;this.done?(this.esc=(this.esc||0)+e,a=this.esc>4?i.negate().add(Pe.set(i.z,0,-i.x).multiplyScalar(.4)):this.vd.clone(),n>13500&&this.esc>9&&(this.away=!0)):this.jink>0&&a.add(Pe.set(i.z,0,-i.x).multiplyScalar(.75*this.side)),a.normalize();let o=et(Math.atan2(this.vd.z*a.x-this.vd.x*a.z,this.vd.x*a.x+this.vd.z*a.z),-1,1),l=et(o*.9,-.09,.09);this.vd.applyAxisAngle(ka,l*e),this.bank+=(et(-l*4.2,-.5,.5)-this.bank)*Math.min(1,e),this.face(this.vd.clone()),this.q.multiply(Oa.setFromAxisAngle(Pe.set(0,0,-1),this.bank)),this.axes(),this.vd.y=0,this.vd.normalize(),this.pos.addScaledVector(this.vd,this.speed*e),!this.done&&n<this.c.range&&(this.done=!0),this.done&&this.left>0&&(this.gap-=e)<=0&&(this.gap=X(.32,.55),this.left--,t.dropBomb(this))}};var mu=new O(.55,.62,.56).normalize(),dp=new Gt(.56,.69,.82),fp=21e-6,lv={low:{ratio:1,N:40,clouds:26,shadow:0,puffs:1e3,plume:10,aa:!1},medium:{ratio:1.5,N:56,clouds:44,shadow:1024,puffs:1800,plume:14,aa:!0},high:{ratio:2,N:64,clouds:64,shadow:2048,puffs:2600,plume:20,aa:!0}},Gi=(s=0,t=0,e=0)=>new O(s,t,e),oh=`
uniform vec3 uSun, uHaze; uniform float uTime, uHazeD;
vec3 sky(vec3 d) {
  float h = max(d.y, 0.), s = max(dot(d, uSun), 0.);
  vec3 c = mix(uHaze, vec3(.115, .27, .56), 1. - exp(-h * 4.2));
  c = mix(c, vec3(.055, .15, .40), smoothstep(.35, 1., h));
  return c + vec3(1., .86, .62) * (pow(s, 8.) * .10 + pow(s, 90.) * .35);
}
float haze(float dist) { float f = dist * uHazeD; return exp(-f * f); }
`,lh=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,ch=class{constructor(t,e){this.q=lv[e],this.canvas=t;let i=this.r=new jl({canvas:t,antialias:this.q.aa,powerPreference:"high-performance"});if(i.localClippingEnabled=!0,i.toneMapping=_a,i.toneMappingExposure=1.12,i.shadowMap.enabled=!!this.q.shadow,i.shadowMap.type=Ts,this.scene=new dr,this.scene.fog=new Jr(dp,fp),this.cam=new fi(62,2,1,11e4),this.uni={uSun:{value:mu},uHaze:{value:dp},uHazeD:{value:fp},uTime:{value:0}},this.sun=new fa(16773596,3.3),this.sun.position.copy(mu),this.scene.add(this.sun,this.sun.target),this.scene.add(new ca(12375278,5921352,.55)),this.q.shadow){let n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(this.q.shadow,this.q.shadow),n.bias=-6e-4,n.normalBias=.04,Object.assign(n.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:260}),n.camera.updateProjectionMatrix()}this.scale=1,this._sky(),this.resize()}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.q.ratio)*this.scale),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}adapt(t){this.slow=(this.slow??1/60)*.98+t*.02,this.hold=(this.hold??4)-t,this.hold<0&&(this.slow>1/38&&this.scale>.55?(this.scale-=.12,this.hold=3,this.resize()):this.slow<1/57&&this.scale<1&&(this.scale=Math.min(1,this.scale+.06),this.hold=10,this.resize()))}_sky(){let t=new aa(1,4),e=new je({uniforms:this.uni,side:Xe,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position * 50., 1.); }",fragmentShader:oh+`varying vec3 d;
        float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d), c = sky(v);
          if (v.y > .02) { vec2 p = v.xz / (v.y + .12) * vec2(1.6, .7); float n = n2(p*2.) * .5 + n2(p * 5.) * .3 + n2(p * 13.) * .2; c = mix(c, vec3(.92,.95,1.), smoothstep(.52, .85, n) * .38 * smoothstep(.02, .25, v.y)); }
          c += vec3(1., .93, .8) * smoothstep(.99985, .99993, dot(v, uSun)) * 14.;
          gl_FragColor = vec4(c, 1.); ${lh} }`});this.dome=new Vt(t,e),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.scene.add(this.dome);let i=new dr,n=this.dome.clone();i.add(n);let r=new Vt(new ra(40,24).rotateX(-Math.PI/2).translate(0,-4,0),new Ji({color:4608063}));i.add(r);let a=new br(this.r),o=this.r.toneMapping;this.r.toneMapping=Bi,this.scene.environment=a.fromScene(i,0,.1,100).texture,this.scene.environmentIntensity=.75,this.r.toneMapping=o,a.dispose()}async loadTerrain(){if(this.land)return;let t=await uu(),e=t.n;this.land=t;let i=new Uint16Array(e*e),n=new Uint8Array(e*e*4),r=t.H,a=e-1;for(let l=0;l<e;l++)for(let h=0;h<e;h++){let c=l*e+h;i[c]=pa.toHalfFloat(r[c]);let d=(r[l*e+(h+1&a)]-r[l*e+(h-1&a)])/(2*t.step),u=(r[(l+1&a)*e+h]-r[(l-1&a)*e+h])/(2*t.step),f=m=>Math.round((Math.sign(m)*Math.sqrt(Math.min(1,Math.abs(m)/4))*.5+.5)*255);n[c*4]=f(-d),n[c*4+1]=f(u),n[c*4+3]=255}let o=(l,h,c,d)=>{let u=new Ss(l,e,e,h,c);return u.wrapS=u.wrapT=$n,u.magFilter=Ce,u.minFilter=d?Dn:Ce,u.generateMipmaps=d,u.needsUpdate=!0,u};this.uni.uH={value:o(i,vr,Ai,!1)},this.uni.uN={value:o(n,Ri,li,!0)},this.uni.uMask={value:await ns("mask.jpg",!1)},this.uni.uDet={value:await ns("detail.png",!1)},this.uni.uOcean={value:0},this.uni.uWake={value:[0,1,2,3].map(()=>new se)},this._ground()}height(t,e){if(this.ocean)return 0;let i=this.land,n=i.n-1,r=t/i.step+512,a=-e/i.step+512,o=Math.floor(r),l=Math.floor(a),h=r-o,c=a-l,d=i.H,u=i.n,f=(m,_)=>d[(_&n)*u+(m&n)];return Math.max(0,(f(o,l)*(1-h)+f(o+1,l)*h)*(1-c)+(f(o,l+1)*(1-h)+f(o+1,l+1)*h)*c)}_ground(){let t=this.q.N,e=new je({uniforms:this.uni,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4,vertexShader:`uniform sampler2D uH; uniform float uOcean; varying vec3 w; varying float raw;
        void main(){
          float s = length(modelMatrix[0].xyz); vec2 g = position.xz;
          float a = smoothstep(.80, .97, max(abs(g.x), abs(g.y)) / ${t}.);
          g -= (g - 2. * floor(g * .5 + .001)) * a;                       // slide odd points onto the coarser ring
          vec2 p = g * s + modelMatrix[3].xz;
          raw = uOcean > .5 ? -60. : textureLod(uH, (vec2(p.x, -p.y) / 48. + 512.5) / 1024., 0.).r;
          w = vec3(p.x, max(raw, 0.), p.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:oh+`uniform sampler2D uH, uN, uMask, uDet; uniform float uOcean; uniform vec4 uWake[4]; varying vec3 w; varying float raw;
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
          gl_FragColor = vec4(mix(uHaze, c, haze(dist)), 1.); ${lh} }`});this.rings=[];let i=a=>{let o=[],l=[],h=new Map,c=2*t+1,d=(f,m)=>{let _=m*c+f;return h.has(_)||(h.set(_,o.length/3),o.push(f-t,0,m-t)),h.get(_)};for(let f=0;f<2*t;f++)for(let m=0;m<2*t;m++){if(a&&Math.min(m,f)>t/2&&Math.max(m,f)<t*1.5-2)continue;let _=d(m,f),p=d(m+1,f),g=d(m,f+1),y=d(m+1,f+1);m+f&1?l.push(_,g,p,p,g,y):l.push(_,g,y,_,y,p)}let u=new We;return u.setAttribute("position",new de(o,3)),u.setIndex(l),u},n=i(!1),r=i(!0);this.ground=new ee,this.scene.add(this.ground);for(let a=0;a<6;a++){let o=new Vt(a?r:n,e);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.renderOrder=5+a,this.rings.push(o),this.ground.add(o)}}_moveGround(){let t=this.cam.position,e=48;for(let i of this.rings){let n=2*e;i.matrix.makeScale(e,1,e).setPosition(Math.round(t.x/n)*n,0,Math.round(t.z/n)*n),i.matrixWorldNeedsUpdate=!0,e*=2}}clouds(){if(this.cl)return;let t=document.createElement("canvas"),e=t.width=t.height=128,i=t.getContext("2d");i.clearRect(0,0,e,e);let n=7,r=()=>(n=n*16807%2147483647)/2147483647,a=Array.from({length:7},()=>[r()*6.28,12+r()*22,10+r()*14]);for(let c=0;c<420;c++){let d=a[c%7],u=r()*6.28,f=Math.sqrt(r())*d[2],m=3+r()*13,_=64+Math.cos(d[0])*d[1]+Math.cos(u)*f,p=64+Math.sin(d[0])*d[1]*.8+Math.sin(u)*f,g=i.createRadialGradient(_,p,0,_,p,m);g.addColorStop(0,"rgba(255,255,255,.16)"),g.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=g,i.fillRect(0,0,e,e)}this.puffTex=new In(t);let o=this.q.clouds,l=14;this.R=26e3,this.cData=[];for(let c=0;c<o;c++){let d=350+r()*750,u=[];for(let f=0;f<l;f++)u.push([(r()-.5)*2.4*d,r()*r()*d*.8,(r()-.5)*1.8*d,d*(.35+r()*.6),r()]);this.cData.push({x:r()*2*this.R,z:r()*2*this.R,y:1500+r()*900,L:u,d:0})}let h=new Es;h.setAttribute("position",new de([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]),this.cAt=new un(new Float32Array(o*l*4),4),this.cBt=new un(new Float32Array(o*l*2),2),this.cAt.setUsage(Mr),this.cBt.setUsage(Mr),h.setAttribute("a",this.cAt),h.setAttribute("b",this.cBt),this.cl=new Vt(h,new je({uniforms:{...this.uni,uT:{value:this.puffTex}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 a; attribute vec2 b; varying vec2 u; varying vec2 k; varying vec3 w; void main(){ u = position.xy * .5 + .5; k = b; vec4 v = viewMatrix * vec4(a.xyz, 1.); float r = b.x * 6.28; vec2 q = mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy; w = a.xyz; v.xy += q * a.w; gl_Position = projectionMatrix * v; }",fragmentShader:oh+`uniform sampler2D uT; varying vec2 u, k; varying vec3 w; void main(){ float d = length(w - cameraPosition), a = texture2D(uT, u).a; a = smoothstep(.02, 1., a) * .8 * smoothstep(150., 900., d) * (1. - smoothstep(20000., 25500., d)); if (a < .01) discard;
        vec3 c = mix(vec3(.50, .57, .68), vec3(1.06, 1.03, .98), smoothstep(-.1, .9, k.y)); gl_FragColor = vec4(mix(uHaze, c, haze(d)), a); ${lh} }`})),this.cl.frustumCulled=!1,this.cl.renderOrder=30,this.scene.add(this.cl)}_clouds(t){if(this.cT=(this.cT??0)-t,this.cT>0)return;this.cT=.25;let e=this.cam.position,i=this.R,n=(a,o)=>o+((a-o)%(2*i)+3*i)%(2*i)-i,r=0;for(let a of this.cData)a.X=n(a.x+this.uni.uTime.value*6,e.x),a.Z=n(a.z,e.z),a.d=(a.X-e.x)**2+(a.Z-e.z)**2+(a.y-e.y)**2;this.cData.sort((a,o)=>o.d-a.d);for(let a of this.cData)for(let o of a.L)this.cAt.setXYZW(r,a.X+o[0],a.y+o[1],a.Z+o[2],o[3]),this.cBt.setXY(r++,o[4],o[1]/o[3]+.35);this.cAt.needsUpdate=this.cBt.needsUpdate=!0}particles(){if(this.pp)return;let t=this.pn=this.q.puffs,e=new Es;this.pi=0,this.pd=[t,0],e.setAttribute("position",new de([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.pa=["a","b","c","e"].map(r=>{let a=new un(new Float32Array(t*4).fill(r==="a"?-1e6:0),4);return a.setUsage(Mr),e.setAttribute(r,a),a}),this.pp=new Vt(e,new je({uniforms:{...this.uni,uT:{value:this.puffTex}},transparent:!0,depthWrite:!1,blending:ga,blendSrc:xa,blendDst:_r,vertexShader:`attribute vec4 a, b, c, e; uniform float uTime; varying vec2 u; varying vec4 k; varying float dd, far;   // a: pos, birth  b: velocity, life  c: colour, alpha  e: size0, size1, glow, drag
        void main(){ float t = uTime - a.w, f = t / max(b.w, .001); if (f < 0. || f > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          vec3 p = a.xyz + b.xyz * (e.w > 0. ? (1. - exp(-e.w * t)) / e.w : t); float s = mix(e.x, e.y, 1. - (1. - f) * (1. - f));
          float r = fract(a.x * .37 + a.w) * 6.28; vec4 v = viewMatrix * vec4(p, 1.); dd = -v.z / max(s, 1.); far = -v.z; v.xy += mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy * s; gl_Position = projectionMatrix * v;
          u = position.xy * .5 + .5; float hot = e.z * pow(1. - f, 2.); k = vec4(c.rgb * (1. + hot * vec3(1.9, 1.15, .55)), c.a * (1. - f) * min(1., f * 12. + .35)); if (e.z > 0.) k.rgb = mix(vec3(.16), k.rgb, clamp(hot * 2.2, 0., 1.)); }`,fragmentShader:oh+`uniform sampler2D uT; varying vec2 u; varying vec4 k; varying float dd, far; void main(){ float a = smoothstep(.02, .9, texture2D(uT, u).a) * k.a * smoothstep(.7, 2.2, dd); if (a < .004) discard; gl_FragColor = vec4(mix(uHaze, k.rgb, haze(far)), 1.); ${lh} gl_FragColor.rgb *= a; gl_FragColor.a = a * (1. - clamp(max(k.r - 1.6, 0.) * .5, 0., .9)); }`})),this.pp.frustumCulled=!1,this.pp.renderOrder=40,this.scene.add(this.pp);let i=420,n=new Es;this.sn=i,n.setAttribute("position",e.getAttribute("position")),n.setIndex([0,1,2,0,2,3]),this.sa=["a","b","c"].map(r=>{let a=new un(new Float32Array(i*4),4);return a.setUsage(Mr),n.setAttribute(r,a),a}),this.sp=new Vt(n,new je({uniforms:{uH:{value:1}},transparent:!0,depthWrite:!1,blending:ma,vertexShader:`attribute vec4 a, b, c; varying vec2 u; varying vec4 k; uniform float uH;       // a: head, size m   b: tail, least size px   c: colour
        void main(){ vec4 p = viewMatrix * vec4(a.xyz, 1.), q = viewMatrix * vec4(b.xyz, 1.); vec2 d = p.xy / -p.z - q.xy / -q.z; float l = length(d); vec2 x = l > 1e-5 ? d / l : vec2(1., 0.), y = vec2(-x.y, x.x);
          vec4 v = position.x > 0. ? p : q; float s = max(a.w, b.w * -v.z / uH); v.xy += (x * position.x + y * position.y) * s; gl_Position = p.z > -1. || q.z > -1. ? vec4(2.) : projectionMatrix * v; u = position.xy; k = c; }`,fragmentShader:"varying vec2 u; varying vec4 k; void main(){ float r = max(0., 1. - dot(u, u)); gl_FragColor = vec4(k.rgb * k.a * (r * r + pow(r, 12.) * 1.5), 1.); }"})),this.sp.frustumCulled=!1,this.sp.renderOrder=41,this.scene.add(this.sp),this.sk=0}puff(t,e,i,n,r,a,o,l=0,h=1.2){let c=this.pi=(this.pi+1)%this.pn,[d,u,f,m]=this.pa;d.setXYZW(c,t.x,t.y,t.z,this.uni.uTime.value),u.setXYZW(c,e.x,e.y,e.z,i),f.setXYZW(c,n[0],n[1],n[2],r),m.setXYZW(c,a,o,l,h),this.pNew=!0}glow(t,e,i,n,r,a=0,o=t){let l=this.sk;if(l>=this.sn)return;this.sk++;let[h,c,d]=this.sa;h.setXYZW(l,t.x,t.y,t.z,e),c.setXYZW(l,o.x,o.y,o.z,a),d.setXYZW(l,i,n,r,1)}blast(t,e=1,i=!1){let n=a=>(Math.random()-.5)*2*a,r=Gi();this.puff(t,r,.22,[1.6,1.3,.9],1,14*e,30*e,2.4,0);for(let a=0;a<12;a++)this.puff(t,r.set(n(60),n(60)+(i?40:0),n(60)).multiplyScalar(e),.9+Math.random()*.9,[1.4,.38,.06],.95,5*e,20*e,1.1,2.2);for(let a=0;a<9;a++)this.puff(t,r.set(n(40),n(30)+(i?45:12),n(40)).multiplyScalar(e),3+Math.random()*2.5,[.12,.115,.11],.7,9*e,34*e,0,1.4);for(let a=0;a<8;a++)this.puff(t,r.set(n(150),n(120)+30,n(150)).multiplyScalar(e),.8+Math.random(),[1.5,.8,.3],1,1.2*e,.4,2,.6)}async parked(t){let e=t.filter(o=>o[0]!=="P:TUG"),i=Gi();for(let o of e)i.add(hh.set(o[1],o[2],o[3]));i.divideScalar(e.length);let n=new ta,r=new ee,a=new ee;n.position.copy(i);for(let o of new Set(e.map(l=>l[0]))){let l=e.filter(u=>u[0]===o).map(u=>new ne().makeRotationY(-u[4]).setPosition(u[1]-i.x,u[2]-i.y,u[3]-i.z)),h=await this.aircraft(o,!0,!1),c=(u,f,m)=>{let _=new ea(u.geometry,u.material,l.length);l.forEach((p,g)=>_.setMatrixAt(g,f?p.clone().multiply(f):p)),_.castShadow=u.castShadow,_.receiveShadow=u.receiveShadow,_.renderOrder=u.renderOrder,m.add(_)},d=u=>{for(;u&&u!==h.near;u=u.parent)if(!u.visible)return!1;return!0};h.setGear(1),h.g.updateMatrixWorld(!0),h.near.traverse(u=>{u.isMesh&&d(u)&&c(u,u.matrixWorld,r)}),c(h.far,null,a),h.dispose()}for(let o of t)if(o[0]==="P:TUG"){let l=qe("TUG");l.position.set(o[1]-i.x,o[2]-i.y,o[3]-i.z),l.rotation.y=-o[4],r.add(l)}return n.addLevel(r,0),n.addLevel(a,450),n}async aircraft(t,e=!0,i=!1,n="AIR"){await Tr();let[r,a]=await Promise.all([Ar(t),e&&oe.models[Fn(t)].parts?.length?gi(t):null]);return new gu(this,t,r,a,i,n)}async ship(t){await Tr();let e=new ee,i={DESTROYER:155,FRIGATE:134,SHANDONG:305,SHIP901:241,DDG51:153.8,CG47:172.8,LHA6:257}[t.key],n=async h=>{for(let c of await gi(t.key))h.add(new Vt(c.geo,c.mat))},r=null,a=null;if(t.key==="SHANDONG"||t.key==="FRIGATE")await n(e);else if(t.key==="SHIP901"){let h=qe(t.key);h.castShadow=!1,e.add(h)}else{let h=await Ar(t.key);e.add(r=new Vt(h.geo,h.mat))}let o=[];if(Da[t.key])for(let[h,c,d,u,f]of Da[t.key].at){let m=Da[t.key].gun,_=qe(m),p=qe(m+"GUN");_.position.set(h,c,-d),_.rotation.y=Math.atan2(-u,f),p.position.y=nh[m][0],_.add(p),e.add(_),o.push({turn:_,gun:p})}e.scale.setScalar(t.len/i),this.scene.add(e);let l=r&&oe.models[t.key].parts?.length;return{g:e,guns:o,update:(h,c)=>{e.position.copy(h),e.quaternion.copy(c);for(let u of o)u.turn.visible=h.distanceTo(this.cam.position)<5e3;if(!l)return;let d=h.distanceTo(this.cam.position)<800;if(d&&!a){a=new ee;let u=a;n(u).then(()=>e.add(u)).catch(()=>{a=null})}a&&(a.visible=d,r.visible=!d||!a.children.length||!a.parent)},dispose:()=>this.scene.remove(e)}}render(t){let e=this.uni;if(e.uTime.value+=t,this.dome.position.copy(this.cam.position),this.cam.updateMatrixWorld(),this.rings&&this._moveGround(),this.cl&&this._clouds(t),this.pNew){for(let i of this.pa)i.needsUpdate=!0;this.pNew=!1}if(this.sp){this.sp.geometry.instanceCount=this.sk;for(let i of this.sa)i.clearUpdateRanges(),i.addUpdateRange(0,this.sk*4),i.needsUpdate=!0;this.sp.material.uniforms.uH.value=this.h/(2*Math.tan(this.cam.fov*Math.PI/360)),this.sk=0}this.r.render(this.scene,this.cam)}shadowAt(t,e){this.q.shadow&&(this.sun.castShadow=e,this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(mu,130))}},hv={F22:[[[0,-1.15,4],[1,0,0],-92,0,[0,.05,-1.05],.2],[[1.2,-1.6,-2.3],[0,0,1],75,0,[-1,.35,0],.4]],F16:[[[0,-1.75,2.1],[1,0,0],95,90,[0,.25,0]],[[.75,-1.45,-.9],[1,0,0],-127,0,[-.65,.2,-1.5]]],F15:[[[0,-.75,3.3],[1,0,0],-95,0,[0,0,0]],[[1.25,-1.15,-1.7],[1,0,0],-92,90,[-.35,.15,-.6]]],F35:[[[0,-.95,3.8],[1,0,0],-95,0,[0,.1,0]],[[1.95,-.75,-1.6],[1,0,0],-88,0,[-.18,.72,-.6]]],F18:[[[0,-1.05,4.75],[1,0,0],-92,0,[0,.05,-.8],.2],[[.9,-1.15,-1.85],[1,0,0],90,90,[.04,-.5,0],0,6]]},cv={F22:[-.8,-.55,9],F16:[-1.45,-.8,.75],F15:[-.45,-.8,1.6],F35:[-.62,-.5,2.2],F18:[-1.02,-.9,1.2]},uv={F35:[0,-1.05,-4.6],F18:[0,-1.7,-5.45]},dv={F22:[[-.8,-1.02,-7.05,.5,.3],[.8,-1.02,-7.05,.5,.3]],F16:[[0,-1.1,-7.05,.46,.46]],F15:[[-.84,-.59,-8.15,.42,.42],[.84,-.59,-8.15,.42,.42]],F35:[[0,-.52,-6.15,.5,.5]],J15:[[-1.3,-.88,-9.1,.46,.46],[1.3,-.88,-9.1,.46,.46]],J31:[[-.68,-.16,-7.35,.42,.42],[.68,-.16,-7.35,.42,.42]],F18:[[-.45,-1.06,-7.95,.34,.34],[.45,-1.06,-7.95,.34,.34]],B1:[-4.4,-3.05,3.05,4.4].map(s=>[s,-3.36,-11.7,.56,.56])},$t=(s,t,e,i=0)=>[[s,t,e,i],[-s,t,e,-i]],xu=$t(1.31,-2.04,-2.3,Math.PI/4),Qi={F22:{inside:!0,SRM:$t(1.47,-1.5,.2),LRM:[...$t(.22,-1.9,.12),...$t(.8,-1.9,.12),...$t(.51,-1.9,.02)],gun:[1.56,-.4,2.35]},F35:{inside:!0,SRM:$t(4.35,-.9,-1.9),LRM:[...$t(.62,-1.5,-.15),...$t(1.04,-1.5,-.15)],gun:[0,-1.8,2.05]},F16:{SRM:$t(3.03,-1.6,-1.35),LRM:[...$t(4.8,-1.06,-2.35),...$t(3.97,-1.62,-2.1)],gun:[-.78,-.3,2.6]},F15:{SRM:[...$t(2.46,-.69,-.85),...$t(3.39,-.69,-.85)],LRM:[...$t(2.03,-1.5,.1),...$t(2.03,-1.46,-3.9),...$t(.98,-1.58,-1.85),...$t(.98,-1.5,-5.6)],gun:[1.55,.05,2.9]},F18:{SRM:$t(6.62,-.91,-2.1),LRM:[...xu,...$t(2,-1.76,-.7),...$t(2.48,-1.76,-.7),...$t(3.18,-1.76,-1.1),...$t(3.66,-1.76,-1.1)],rack:[...$t(2.24,-1.6,-.7),...$t(3.42,-1.6,-1.1)],pad:$t(1.247,-1.977,-2.4,Math.PI/4),gun:[0,-.45,8]}},pp={F35:{LRM:$t(.58,-1.22,-.15),ASM:$t(.98,-1.13,-.17)},F18:{LRM:xu,rack:null,ASM:[...$t(2.24,-1.73,-.75),...$t(3.42,-1.73,-1.05)]}};Qi.EA18G={LRM:xu,pad:Qi.F18.pad,ASM:$t(4.62,-1.62,-1.55),gun:Qi.F18.gun,fixed:[["ALQ218",$t(6.62,-.8,-2.35)],["ALQ99",[...$t(3.42,-1.92,-1),[0,-2.42,-.6,0]]],["TANK480",$t(2.24,-1.98,-.7)]]};Qi.J15={gun:[1.2,.1,5],fixed:[["PL15",[[0,-.78,.6,0],[0,-.78,-3.7,0],...$t(1.56,-1.86,-3.2),...$t(3.36,-1.16,-2.3),...$t(4.65,-1.16,-3.4)]],["PL10",[...$t(7.42,-.62,-4.5),...$t(5.95,-.86,-4)]]]};Qi.J31={inside:!0,gun:[.9,.3,4.5]};var fh=(s,t)=>(t==="SEA"||t==="SEAD")&&pp[s]?{...Qi[s],...pp[s]}:Qi[s],Us=(s,t)=>({...fh(s,t),...oe.racks[oe.racks[s+t]?s+t:s]}),fv=new Oe({color:2896932,roughness:.6}),pv=new fr(.24,2.4,4,10).rotateX(Math.PI/2),mv=new fr(.28,4.8,4,10).rotateX(Math.PI/2),gv=new Oe({color:10132632,roughness:.5}),uh={SRM:"AIM9",LRM:"AIM120",ASM:"AGM84",JSOW:"AGM154",HARM:"AGM88",SHIPSAM:"SHIPSAM",PL15:"PL15",PL10:"PL10"},xv=new Oe({color:9410200,roughness:.7}),_v=new Zi(.56,.1,2.3),yv=new Zi(.1,.3,2.6),vv=new Zi(.1,.13,1.3);function dh(s,t){if(s==="JSOW"&&t){let e=new ee,i=qe("GLIDEWING");return e.add(qe("AGM154"),i),e.userData.wing=i,e}return uh[s]?qe(uh[s]):s==="SSM"?new Vt(mv,gv):new Vt(pv,fv)}var Mv=new Zi(4.4,4.4,1).translate(0,0,.5),Sv=s=>new je({uniforms:{burn:{value:0},mil:{value:0},t:{value:0},flat_:{value:0},thin:{value:0}},transparent:!0,depthWrite:!1,side:Xe,blending:ga,blendSrc:xa,blendDst:_r,vertexShader:"varying vec3 q; varying vec3 e; void main(){ q = position; e = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; uniform float burn, mil, t, flat_, thin; varying vec3 q, e;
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
      float o = 1. - exp(-(outer * .55 + core + hot) * len * mil * mix(.12, 1.15, burn)); col = 1. - exp(-col * 1.15); gl_FragColor = vec4(pow(col, vec3(.80)), o * .82); }`}),bv=`varying vec3 vO; uniform float uTol; bool inBox(vec4 a, vec4 b) { vec2 q = vO.xy - a.xy; float s = dot(q, a.zw), d = dot(q, vec2(a.w, -a.z)), k = abs(fract((abs(vO.x) + vO.y) / .31) - .5) * .2; return s > 0. && s < abs(b.x) && abs(d) < uTol && vO.z > b.y + k && vO.z < b.z - k; }
`;function mp(s,t,e,i,n){return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`varying vec3 vO;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO = vec3(position.xy, -position.z);`),r.fragmentShader=bv+e+r.fragmentShader.replace("#include <clipping_planes_fragment>",i+`
#include <clipping_planes_fragment>`)},s.customProgramCacheKey=()=>t,s}var gu=class{constructor(t,e,i,n,r=!1,a="AIR"){this.st=fh(e,a),this.role=a,this.arm=ss[e]?.[a]?.arm||"ASM",this.world=t,this.kind=e,this.key=e=Fn(e),this.g=new ee,this.gear=0,this.nearD=500,this.far=new Vt(i.geo,i.mat),this.g.add(this.far),this.own=r,this.mats=[],this.near=new ee,this.g.add(this.near),this.legs=[],this.doors=[],this.shut=[],this.pit=[],this.skin=[],this.stores={},this.flaps=[],t.scene.add(this.g),this.bays=r&&oe.bays[e]||[],this.bay=0,this.cut={uHole:{value:new se},uA:{value:[0,1,2,3].map(()=>new se)},uB:{value:[0,1,2,3].map(()=>new se)},uN:{value:0},uTol:{value:.3}},n&&this._near(n),this.has=!!n,this.near.visible=!1,this.bays.length&&this._bays();let o=n&&r&&oe.wells[e];if(o&&(this.cut.uTol.value=.13,this.wellN=o.length,this.wellDoors=this._hang(o)),n)for(let[l,h,c]of[[this.st?.rack,_v,0],[e==="F35"&&this.st.SRM,yv,.11],[this.st?.pad,vv,0]])for(let d of l||[]){let u=new Vt(h,xv);u.position.set(d[0],d[1]+c,-d[2]),u.rotation.z=d[3]||0,u.castShadow=!0,this.near.add(u)}if(n&&e==="F18"&&this.setHook(0),this.st?.fixed){this.pods=new ee;for(let[l,h]of this.st.fixed)for(let c of h){let d=qe(l);d.position.set(c[0],c[1],-c[2]),this.pods.add(d)}this.g.add(this.pods)}La[e+"GEAR"]&&(this.wheels=qe(e+"GEAR"),this.g.add(this.wheels)),this.plumes=(dv[e]||[]).map(l=>{let h=new Vt(Mv,Sv(t.q.plume));return h.position.set(l[0],l[1],-l[2]),h.userData.r=l,h.visible=!1,h.renderOrder=42,h.frustumCulled=!1,h.material.uniforms.flat_.value=e==="F22"?1:0,this.g.add(h),h})}_near(t){let e=hv[this.key],i={},n=oe.models[this.key].doors||[],r={},a={};for(let o of t){let l=o.mat;this.own&&o.kind!==2&&(l=o.mat.clone(),this.mats.push(l),mp(l,"skin",`uniform vec4 uHole, uA[4], uB[4]; uniform int uN;
`,`for (int i = 0; i < 4; i++) if (i < uN && inBox(uA[i], uB[i])) discard;
if (uHole.w > .5 && length((vO - uHole.xyz) * vec3(1.45, vO.y < uHole.y ? .8 : 1.6, vO.z < uHole.z ? .62 : .60)) < 1.) discard;`,this.cut));let h=new Vt(o.geo,l);h.castShadow=o.kind<2||o.kind===4,h.receiveShadow=o.kind<2;let c=o.leg||"",d=+c.slice(1);if(o.kind===1&&e&&c[0]==="l"){if(!i[d]){let f=e[d?1:0],m=d===2?-1:1,_=new ee,p=Gi(f[0][0]*m,f[0][1],-f[0][2]);_.position.copy(p);let g=Gi(f[1][0],f[1][1]*m,-f[1][2]*m);i[d]={o:_,at:p,ax:g,w:-f[2]*Math.PI/180,turn:f[3]*m*Math.PI/180,off:Gi(f[4][0]*m,f[4][1],-f[4][2]),late:f[5]||0,quick:f[6]||1.3,n:d,clip:this.own?[new _i,new _i]:null},this.near.add(_),this.legs.push(i[d])}let u=i[d];u.clip&&(h.material=o.mat.clone(),h.material.clippingPlanes=u.clip,this.mats.push(h.material)),h.position.copy(u.at).negate(),u.o.add(h)}else if(o.kind===1&&c[0]==="d"){if(!r[d]){let u=n[d],f=new ee;u.axis===2?f.position.set(u.p[0],u.p[1],0):f.position.set(0,u.p[0],-u.p[1]),r[d]={o:f,axis:u.axis,a:u.a*Math.PI/180,ajar:u.ajar,leg:u.leg,at:f.position.clone(),slide:u.slide},this.near.add(f),this.doors.push(r[d])}h.position.copy(r[d].o.position).negate(),r[d].o.add(h)}else if(c[0]==="s"){if(!a[d]){let u=oe.models[this.key].surf[d],f=new ee;f.position.set(u.p[0],u.p[1],-u.p[2]),a[d]={o:f,i:d,ax:Gi(u.a[0],u.a[1],-u.a[2])},this.near.add(f),this.flaps.push(a[d])}h.position.copy(a[d].o.position).negate(),a[d].o.add(h)}else this.near.add(h),o.kind===1&&(h.userData.gear=c==="t"?2:1,this.shut.push(h)),o.kind===4&&(h.userData.gear=0,this.shut.push(h)),o.kind===5?this.pit.push(h):o.kind!==2?this.skin.push(h):this.glass=h}}_bays(){this.boxes=new ee,this.near.add(this.boxes);for(let e of this.bays)this.boxes.add(qe(`BAY:${this.key}:${e.name}`));this.bayDoors=this._hang(this.bays);let t=Us(this.key,this.role);this.rack={};for(let e of["SRM","LRM","ASM"])t[e]&&!(this.key==="F35"&&e==="SRM")&&(this.rack[e]=t[e].map(i=>{let n=dh(e==="ASM"?this.arm:e);return n.position.set(i[0],i[1],-i[2]),this.near.add(n),n}))}_hang(t){let e=[],i=this.skin.filter(r=>r.userData.gear===void 0||r.userData.gear===0),n=Gi();return t.forEach((r,a)=>{this.cut.uA.value[a].fromArray(r.cut,0),this.cut.uB.value[a].fromArray(r.cut,4);for(let o of r.doors){let l=new ee;l.position.set(o[0],o[1],0);let h={uDA:{value:new se(...o.slice(0,4))},uDB:{value:new se(...o.slice(4))},uTol:this.cut.uTol};for(let d of i){let u=d.geometry.attributes.position,f=d.geometry.index.array,m=[],_=E=>(n.fromBufferAttribute(u,E),n);for(let E=0;E<f.length;E+=3){let w=9,T=-9,v=9,x=-9,b=99,C=-99;for(let U=0;U<3;U++)_(f[E+U]),w=Math.min(w,n.x),T=Math.max(T,n.x),v=Math.min(v,n.y),x=Math.max(x,n.y),b=Math.min(b,-n.z),C=Math.max(C,-n.z);let R=o[0]+o[2]*o[4],N=o[1]+o[3]*o[4];T>Math.min(o[0],R)-.1&&w<Math.max(o[0],R)+.1&&x>Math.min(o[1],N)-.3&&v<Math.max(o[1],N)+.3&&C>o[5]&&b<o[6]&&m.push(f[E],f[E+1],f[E+2])}if(!m.length)continue;let p=new We;for(let E in d.geometry.attributes)p.setAttribute(E,d.geometry.attributes[E]);p.setIndex(m);let g=d.material.clone();g.side=Ie,this.mats.push(g),mp(g,"door",`uniform vec4 uDA, uDB;
`,"if (!inBox(uDA, uDB)) discard;",h);let y=new Vt(p,g);y.position.copy(l.position).negate(),l.add(y)}let c=Gi(o[3],-o[2],0).multiplyScalar(Math.sign(o[2]));e.push({o:l,w:o[7]*Math.sign(o[2]*c.y-o[3]*c.x)}),this.near.add(l)}}),e}setBay(t,e,i){if(!this.bayDoors)return;this.bay=t;let n=t*t*(3-2*t),r=t>.002;this.cut.uN.value=r?this.bays.length:0,this.boxes.visible=r;for(let a of this.bayDoors)a.o.visible=r,a.o.rotation.z=a.w*n;for(let a in this.rack)this.rack[a].forEach((o,l)=>o.visible=r&&(l<e[a]||!!i?.has(a+l)))}setHook(t,e=9){let i=uv[this.key];if(!i)return null;this.hook||(this.hook=qe("HOOK"),this.hook.position.set(i[0],i[1],-i[2]),this.g.add(this.hook));let n=this.key==="F18";this.hook.visible=n||t>.01;let r=Math.min(e,((n?-7:4)+(n?55:44)*t*t*(3-2*t))/57.3);return this.hook.rotation.x=r,Gi(i[0],i[1]-Math.sin(r)*2.6,-i[2]+Math.cos(r)*2.6)}setGear(t){let e=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),i=e((.86-t)/.54),n=e((.32-t)/.3),r=e((1-t)/.12),a=t<.003;for(let o of this.legs)if(o.o.quaternion.setFromAxisAngle(o.ax,o.w*i),o.turn&&o.o.quaternion.multiply(wv.setFromAxisAngle(Ev,-o.turn*Math.min(1,i*o.quick))),o.o.position.copy(o.at).addScaledVector(o.off,o.late?e((i-o.late)/(1-o.late)):i),o.o.visible=t>.14,o.clip){let l=cv[this.key],h=Math.sign(o.at.x);o.clip[0].set(Tv,l[o.n?1:0]).applyMatrix4(this.g.matrixWorld),o.clip[1].set(hh.set(-(h||1),0,0),(o.n?l[2]:9)+(1-i)*4).applyMatrix4(this.g.matrixWorld)}for(let o of this.doors){let l=o.leg?i:o.ajar?r*(1-n):n;o.axis===2?o.o.rotation.z=o.a*l:o.o.rotation.x=-o.a*l,o.slide&&o.o.position.set(o.at.x+o.slide[0]*n,o.at.y+o.slide[1]*n,o.at.z-o.slide[2]*n),o.o.visible=!a&&!(o.leg&&t<.14)}if(this.wellDoors){let o=e((t-.02)/.3),l=o>.001;this.cut.uN.value=l?this.wellN:0;for(let h of this.wellDoors)h.o.visible=l,h.o.rotation.z=h.w*o}for(let o of this.shut)o.visible=o.userData.gear===2?t>=.3:o.userData.gear?!a:a}setStores(t,e){let i=this.st;if(i)for(let n of["SRM","LRM","ASM"]){if(!i[n]||i.inside&&!(this.key==="F35"&&n==="SRM"))continue;(this.stores[n]??=i[n].map(a=>{let o=dh(n==="ASM"?this.arm:n);return o.position.set(a[0],a[1],-a[2]),o.rotation.z=a[3]||0,this.near.add(o),o})).forEach((a,o)=>a.visible=o<t[n]||!!e?.has(n+o))}}update(t,e,{gear:i=0,burn:n=0,thr:r=0,inside:a=!1,eye:o=null,surf:l=null}={}){this.g.position.copy(t),this.g.quaternion.copy(e);let h=t.distanceTo(this.world.cam.position),c=this.has&&(h<this.nearD||a);if(this.pods&&(this.pods.visible=h<1600),this.wheels&&(this.wheels.visible=i>.5),this.near.visible=c,this.far.visible=!c,c){this.g.updateMatrixWorld(),this.setGear(i);for(let _ of this.pit)_.visible=!a&&h<60;if(this.glass&&(this.glass.visible=!a),this.own){let _=this.cut.uHole.value;a&&o?_.set(o[0],o[1],o[2],1):_.w=0}}if(l&&c)for(let _ of this.flaps)_.o.quaternion.setFromAxisAngle(_.ax,-l[_.i]/57.3);let d=Math.max(n,r),u=d>.05&&h<(n>.03?5e3:300)&&!a,f=this.world,m=1-Math.exp(-Math.max(0,t.y)/9e3);for(let _ of this.plumes){if(_.visible=u,!u)continue;let p=_.userData.r,g=_.material.uniforms,y=Math.sqrt(p[3]*p[4]),E=l&&this.key==="F22"?-(p[0]>0?l[10]+l[12]:l[11]+l[13])/114.6:0;if(_.rotation.x=-E,_.position.set(p[0],p[1]+Math.sin(E)*.9,-p[2]),_.scale.set(p[3],p[4],(5+10*n)*y*1.8*(.45+.55*d)*(1+.5*m)),g.burn.value=n,g.mil.value=d,g.thin.value=m,g.t.value=f.uni.uTime.value,n>.03){hh.set(p[0],p[1],-p[2]+.1).applyQuaternion(e).add(t);let w=n*(.9+.1*Math.sin(g.t.value*71));f.glow(hh,y*2.3,1.1*w,.55*w,.2*w,1.4)}}}dispose(){this.world.scene.remove(this.g);for(let t of this.plumes)t.material.dispose();for(let t of this.mats)t.dispose()}},wv=new re,hh=Gi(),Ev=Gi(0,1,0),Tv=Gi(0,-1,0);var Av={DESTROYER:34e3,FRIGATE:27e3},Rv=28,_u=.35,Cv=9,gp=5,Iv=(s,t,e)=>{if(s<=t[0])return e[0];for(let i=1;i<t.length;i++)if(s<t[i])return e[i-1]+(e[i]-e[i-1])*(s-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},ph=(s,t=0)=>(s.key==="F35"?.42*pu(s)+(s.n.srm>0?.03:0)+.3*t:.86+.014*Math.min(10,s.n.lrm+2*s.n.asm))*(s.ab?1.06:1);function Pv(s,t,e){let i=Math.max(1,t.pos.y),n=(Av[s.key]||3e4)*ph(t,e)*Iv(i,[25,60,150,450],[.22,.34,.62,1]);return Math.min(n,4120*(Math.sqrt(Rv)+Math.sqrt(i)))}var Os=class{constructor(){this.reset()}reset(){this.k=this.held=this.jam=0}get state(){return this.k>=1?"LOCK":this.k>=_u?"TRACK":"SEARCH"}get ready(){return this.held>=1.6}update(t,e,i,n,r,a,o){if(this.jam=Math.max(0,this.jam-t),!n)return this.reset(),this.state;let l=i.pos.distanceTo(e.pos),h=Pv(e,i,o),c=i.speed>120&&Math.abs((i.pos.x-e.pos.x)*i.vd.x+(i.pos.y-e.pos.y)*i.vd.y+(i.pos.z-e.pos.z)*i.vd.z)/(l||1)<.3;if(c&&this.k>=_u&&!this.jam&&r.some(d=>d.chaff&&d.life>0&&d.pos.distanceTo(i.pos)<420)&&(this.jam=5,this.k=Math.min(this.k,_u/2)),l<h&&!this.jam){let d=(.45+1.1*(1-l/h))/Cv*(c?.45:1),u=l<a*1.12?1:.92;this.k=this.k<=u?Math.min(u,this.k+d*t):Math.max(u,this.k-t/gp)}else this.k=et(this.k-t/gp,0,1);return this.held=this.k>=1?this.held+t:0,this.state}};var Le=s=>(s=et(s,0,1),s*s*(3-2*s)),Bn=.5144,Lv=s=>Math.atan2(Math.sin(s),Math.cos(s)),as=s=>[Math.sin(s),Math.cos(s)];function yu(s,t,e,i,n,r){let a=null,o=(E,w,T)=>[E[0]+T*n*Math.cos(w),E[1]-T*n*Math.sin(w)];for(let E of[1,-1])for(let w of[1,-1]){let T=o(s,t,E),v=o(e,i,w),x=v[0]-T[0],b=v[1]-T[1],C=Math.hypot(x,b),R=Math.atan2(x,b),N;if(E===w){if(C<1e-6)continue;N=R}else{if(C<2*n)continue;N=R+E*Math.asin(2*n/C)}let U=G=>(G%6.283185307+6.283185307)%6.283185307,D=U(E*(N-t)),k=U(w*(i-N)),W=E===w?C:Math.sqrt(C*C-4*n*n),J=n*(D+k)+W;(!a||J<a.T)&&(a={T:J,s1:E,s2:w,d1:D,d2:k,L:W,h:N})}let{s1:l,s2:h,d1:c,d2:d,L:u,h:f}=a,m=[],_=(E,w,T,v)=>{let x=o(E,w,T),b=Math.max(1,Math.ceil(v*n/r));for(let C=0;C<=b;C++){let R=w+T*v*C/b;m.push([x[0]-T*n*Math.cos(R),x[1]+T*n*Math.sin(R)])}return m[m.length-1]},p=_(s,t,l,c),g=as(f),y=Math.max(1,Math.ceil(u/r));for(let E=1;E<=y;E++)m.push([p[0]+g[0]*u*E/y,p[1]+g[1]*u*E/y]);return _(m[m.length-1],f,h,d),m}function xp(s,t){let e=[s[0]];for(let i=1;i<s.length-1;i++){let n=s[i],r=[s[i-1][0]-n[0],s[i-1][1]-n[1]],a=[s[i+1][0]-n[0],s[i+1][1]-n[1]],o=Math.hypot(...r),l=Math.hypot(...a),h=Math.min(t,o*.5,l*.5),c=[n[0]+r[0]/o*h,n[1]+r[1]/o*h],d=[n[0]+a[0]/l*h,n[1]+a[1]/l*h];for(let u=0;u<=12;u++){let f=u/12;e.push([0,1].map(m=>(1-f)**2*c[m]+2*f*(1-f)*n[m]+f*f*d[m]))}}return e.push(s[s.length-1]),e}var Ba=class{constructor(t){this.P=t.filter((i,n)=>!n||Math.hypot(i[0]-t[n-1][0],i[1]-t[n-1][1])>.001),this.s=[0];let e=[];for(let i=1;i<this.P.length;i++){let n=this.P[i-1],r=this.P[i];this.s.push(this.s[i-1]+Math.hypot(r[0]-n[0],r[1]-n[1]));let a=Math.atan2(r[0]-n[0],r[1]-n[1]);e.length&&(a=e[e.length-1]+Lv(a-e[e.length-1])),e.push(a)}this.len=this.s[this.s.length-1],this.h=this.P.map((i,n)=>n===0?e[0]:n===e.length?e[n-1]:(e[n-1]+e[n])/2)}_at(t){t=et(t,0,this.len);let e=0,i=this.s.length-1;for(;i-e>1;){let n=e+i>>1;this.s[n]<=t?e=n:i=n}return[e,(t-this.s[e])/Math.max(1e-6,this.s[i]-this.s[e])]}pos(t){let[e,i]=this._at(t),n=this.P[e],r=this.P[e+1];return[n[0]+(r[0]-n[0])*i,n[1]+(r[1]-n[1])*i]}chi(t){let[e,i]=this._at(t);return this.h[e]+(this.h[e+1]-this.h[e])*i}bend(t,e){let i=Math.max(0,t-e),n=Math.min(this.len,t+e);return(this.chi(n)-this.chi(i))/Math.max(1,n-i)}},vu={base(s){return{name:"\u57FA\u5730",ship:!1,y:s+.42,chi:0,glide:3/57.3,final:3400,touch:[0,-800],spot:[-292,-100],spotChi:-Math.PI/2,launch:[0,205],launchChi:0}},ship(){let s=oe.lane,t=s.angle,e=(r,a)=>[r*Math.cos(t)+a*Math.sin(t)+s.origin[0],-r*Math.sin(t)+a*Math.cos(t)+s.origin[1]],[i,n]=s.cat;return{name:"\u822A\u6BCD",ship:!0,y:s.deck+.05,chi:t,glide:3.5/57.3,final:3300,touch:e(0,-44),wire:-38,at:e,spot:[-6,66],spotChi:0,launch:i,launchChi:Math.atan2(n[0]-i[0],n[1]-i[1]),run:Math.hypot(n[0]-i[0],n[1]-i[1]),lane:r=>{let a=r.x-s.origin[0],o=-r.z-s.origin[1];return[a*Math.cos(t)-o*Math.sin(t),a*Math.sin(t)+o*Math.cos(t)]}}}},Dv={TRANSIT:"\u8FD4\u822A",FINAL:"\u9032\u5834",ROLL:"\u8457\u9678",IN:"\u6ED1\u884C",REARM:"\u639B\u5F48",OUT:"\u6ED1\u884C",LINE:"\u5C31\u4F4D",TAKEOFF:"\u8D77\u98DB",GUIDE:"\u624B\u52D5\u9032\u5834",READY:"\u7B49\u5F85\u8D77\u98DB"},za=class{constructor(t){this.G=t,this.phase=null,this.auto=!0,this.hook=0,this.fresh=null}get site(){return this.G.site}get label(){return Dv[this.phase]||""}get flying(){return this.phase==="TRANSIT"||this.phase==="FINAL"||this.phase==="TAKEOFF"}get ground(){return["ROLL","IN","REARM","OUT","LINE","READY"].includes(this.phase)}get computer(){return this.phase&&this.phase!=="GUIDE"&&this.phase!=="READY"}get safe(){return this.ground||this.phase==="TRANSIT"||this.phase==="TAKEOFF"||this.phase==="FINAL"&&this.left<3e3||this.phase==="GUIDE"&&this.g&&this.g.along<3500&&Math.abs(this.g.side)<300&&this.G.player.speed<260}set(t){this.phase=t,this.t=0,this.G.onPhase?.(t)}gear(){let t=this.G.player;return this.ground?1:this.phase==="FINAL"?this.left<this.site.final-500?1:0:this.phase==="TAKEOFF"?t.pos.y-3-this.site.y<8?1:0:this.phase==="GUIDE"&&this.g&&this.g.along<5200&&(this.g.along>-400||!this.site.ship&&this.g.along>-1800&&t.pos.y-this.site.y<60)?1:0}start(t){let e=this.G,i=e.player,n=this.site;if(this.auto=t,i.abCmd=!1,!t){this.set("GUIDE"),e.say("\u8DDF\u8457\u7DA0\u8272\u65B9\u6846\u9032\u5834\uFF0C\u6CB9\u9580\u6536\u5230 150 \u7BC0\u9644\u8FD1");return}let r=Math.atan2(i.vd.x,-i.vd.z),a=as(n.chi),o=[n.touch[0]-a[0]*n.final,n.touch[1]-a[1]*n.final],l=this.track=new Ba(yu([i.pos.x,-i.pos.z],r,o,n.chi,2300,25)),h=this.hn=Math.ceil(l.len/100)+1,c=[],d=n.y+3+(n.final-(n.ship?0:130))*Math.tan(n.glide);for(let m=0;m<h;m++){let _=m*l.len/(h-1),p=l.pos(_),g=Le(_/l.len),y=i.pos.y*(1-g)+d*g,E=Le((l.len-_)/3500);c.push(Math.max(y,(e.world.height(p[0],-p[1])+320)*E+d*(1-E)*(E<1?1:0)))}c[h-1]=d;let u=l.len/(h-1),f=.28*u;for(let m=h-2;m>=0;m--)c[m]=Math.max(c[m],c[m+1]-f*2);for(let m=0;m<6;m++)for(let _=1;_<h-1;_++)c[_]=Math.max(c[_],(c[_-1]+c[_+1])/2*.5+c[_]*.5);c[0]=i.pos.y,this.H=c,this.s=0,this.v=i.speed*i.scale,this.bank=0,this.y0=i.pos.y,this.gam=i.vd.y,this.set("TRANSIT"),e.say(`\u96FB\u8166\u64CD\u63A7\uFF0C\u8FD4\u56DE${n.name}`)}height(t){let e=et(t/this.track.len,0,1)*(this.hn-1),i=Math.min(this.hn-2,e|0);return this.H[i]+(this.H[i+1]-this.H[i])*(e-i)}cancel(){if(this.phase==="GUIDE"){this.set(null);return}return this.phase!=="TRANSIT"&&this.phase!=="FINAL"?!1:(this.release("\u8FD4\u822A\u53D6\u6D88\uFF0C\u7531\u4F60\u64CD\u63A7"),!0)}release(t){let e=this.G.player;e.speed=Math.max(this.phase==="FINAL"?170:240,e.speed),e.scale=this.v/e.speed>.8?1:et(this.v/e.speed,Bn,1),e.thr=.8,this.G.setThrottle(.8),this.set(null),this.G.say(t)}skip(){if(this.phase==="TRANSIT")this.s=Math.max(this.s,this.track.len-900),this.v=130;else if(this.phase==="IN"||this.phase==="OUT")this.s=Math.max(this.s,this.track.len-12);else if(this.phase==="REARM")this.t=Math.max(this.t,this.total-.8);else return;this.G.cut=.35}pose(t,e,i,n,r,a,o){let l=this.G.player,h=this.phase==="LINE"?Le(2-this.t):0;o>0&&(l.stick=h?[Math.sin(this.t*4)*h,Math.sin(this.t*5.3)*h,Math.sin(this.t*3.1)*h]:this.ground?[this.nose>.01&&this.phase==="READY"?.5:0,0,0]:[et((r-(this.p1??r))/o*6,-1,1),et((a-(this.b1??a))/o*1.4,-1,1),0]),this.p1=r,this.b1=a,l.pos.set(t,i,-e);let c=new Ze(r,-n,-a,"YXZ");l.q.setFromEuler(c),l.axes();let d=as(n);l.vd.set(d[0]*Math.cos(this.gam||0),Math.sin(this.gam||0),-d[1]*Math.cos(this.gam||0)),l.speed=Math.max(0,this.v/Bn),l.scale=Bn,l.gf=1,l.aoa=0,l.black=0,l.pr=l.rr=l.yr=l.path=0,l.lim="",l.stalled=!1,l.tr=0,l.tv=this.phase==="LINE"?Math.sin(this.t*4)*.3*Le(2-this.t):0}update(t){if(!this.phase)return!1;let e=this.G,i=e.player,n=this.site;this.t+=t;let r=as(n.chi);if(this.hook+=((n.ship&&(this.phase==="FINAL"||this.phase==="GUIDE"&&this.g?.along<4e3||this.phase==="ROLL"&&this.t<4)?1:0)-this.hook)*Math.min(1,t*1.5),this.phase==="GUIDE")return this.g=this.guide(),this.g.along<-1500&&this.g.along>-6e3&&!this.warned&&(this.warned=1,e.say("\u91CD\u98DB\uFF1A\u7E5E\u4E00\u5708\u518D\u9032\u5834")),this.g.along>2e3&&(this.warned=0),!1;if(this.phase==="TRANSIT"){let a=this.track,o=a.len-this.s,l=i.c.vref*Bn,h=Math.min(470,Math.sqrt(l*l*1.1+26*Math.max(0,o-200)));this.v+=et(h-this.v,-26*t,18*t),this.s+=this.v*t,i.burn*=.9;let c=a.pos(this.s),d=a.bend(this.s+this.v*.5,90),u=this.height(this.s),f=Math.exp(-this.t*.8),m=u,_=Math.atan2(this.height(this.s+60)-this.height(this.s-60),120),p=et(Math.atan(d*this.v*this.v/9.81),-1.05,1.05);return this.bank+=(p-this.bank)*Math.min(1,1.6*t),this.gam+=(_-this.gam)*Math.min(1,1.5*t),this.pose(c[0],c[1],m,a.chi(this.s),this.gam+.035+.05*(1-et(this.v/200,0,1))+f*0,this.bank,t),this.s>=a.len&&(this.left=n.final-(this.s-a.len),this.set("FINAL"),e.say(n.ship?"\u9032\u5834\uFF0C\u5C3E\u9264\u653E\u4E0B":"\u9032\u5834\uFF0C\u8D77\u843D\u67B6\u653E\u4E0B")),!0}if(this.phase==="FINAL"){let a=i.c.vref*Bn;this.v+=et(a-this.v,-9*t,3*t),this.left-=this.v*t;let o=Math.max(0,this.left),l=n.ship?0:Le(1-o/260),h=Math.tan(n.glide),c=n.y+3+o*h;n.ship||(c=n.y+3+(o>260?(o-130)*h:h*o*o/520)),this.bank*=1-Math.min(1,2*t),this.gam=-n.glide*(1-l);let d=Math.sin(this.t*.9)*.012*et(o/800,0,1);return this.pose(n.touch[0]-r[0]*this.left,n.touch[1]-r[1]*this.left,c,n.chi,.065+l*.06+(n.ship?.04:0),this.bank+d,t),this.left<=0&&this.touch(),!0}if(this.phase==="ROLL"){if(n.ship){this.v=Math.max(0,this.v-this.dec*t),this.s+=this.v*t;let h=.1*Math.exp(-this.t*3);return this.pose(this.p0[0]+r[0]*this.s,this.p0[1]+r[1]*this.s,n.y+3,n.chi,h-.02*Le(this.v/40),0,t),this.v<=0&&this.t>3.2&&this.taxiIn(),!0}this.v=Math.max(18,this.v-(this.t>1.2?this.dec:1)*t),this.s+=this.v*t;let a=Le(this.s/260),o=[this.p0[0]*(1-a)+n.touch[0]*a,this.p0[1]+this.s];return this.pose(o[0],o[1],n.y+3,n.chi,.12*(1-Le((this.t-.8)/2)),0,t),(this.v<=18.1||o[1]>this.exit-75)&&this.taxiIn(),!0}if(this.phase==="IN"||this.phase==="OUT"){let a=this.track,o=n.ship?2:6,h=n.ship?4.5:25;for(let d=0;d<14;d++){let u=d*(n.ship?1:8),f=Math.abs(a.bend(this.s+u,o)),m=n.ship?3:3.4;h=Math.min(h,Math.sqrt(m/Math.max(f,1e-4)+2*2.2*u))}h=Math.min(h,Math.sqrt(2*1.6*Math.max(0,a.len-this.s)+.04)),this.v+=et(h-this.v,-4*t,2.2*t),this.s+=this.v*t;let c=a.pos(this.s);return this.gam=0,this.pose(c[0],c[1],n.y+3,a.chi(this.s),0,et(-a.bend(this.s,o)*this.v*this.v*.006,-.03,.03),t),this.s>=a.len-.15&&(this.v=0,this.phase==="IN"?this.rearm():(this.set("LINE"),e.say(n.ship?"\u5F48\u5C04\u5668\u5C31\u4F4D":"\u5C0D\u6B63\u8DD1\u9053"))),!0}if(this.phase==="REARM")return this._crew(t),this.t>=this.total&&(this.fresh=null,e.refill(),this.taxiOut()),!0;if(this.phase==="LINE")return i.thr=1,this.auto&&this.t>(n.ship?1.9:1)&&(i.burn+=(1-i.burn)*Math.min(1,4*t)),this.t>(n.ship?3.2:2)&&(this.auto?(this.s=0,this.v=0,this.set("TAKEOFF"),e.audio.play("burner_light",.8)):this.ready()),!0;if(this.phase==="TAKEOFF")return this._takeoff(t),!0;if(this.phase==="READY")return this._ready(t)}ready(){let t=this.site,e=this.G.player;this.s=0,this.v=0,this.gam=0,this.nose=0,this.set("READY"),this.G.setThrottle(0),e.thr=0,this.pose(t.launch[0],t.launch[1],t.y+3,t.launchChi,0,0,0),e.gear=1}_ready(t){let e=this.site,i=this.G,n=i.player,r=n.thr>=.85||n.abCmd,a=n.c.vrot*Bn;e.ship&&(r&&!this.fired?(this.wait=(this.wait||0)+t,this.wait>.8&&(this.fired=!0,i.audio.play("burner_light",1),i.say("\u5F48\u5C04\uFF01"))):this.fired||(this.wait=0)),(e.ship?this.fired:n.thr>.05||this.v>0)&&(this.v+=(e.ship?a*a*1.12/(2*e.run):n.roll0())*t),this.v=Math.max(0,this.v),this.s+=this.v*t,this.v>a*.94&&(this.nose=et(this.nose+(i.input.y>.1||this.v>a*1.12||e.ship&&this.s>e.run-12?.16:-.1)*t,0,.2));let o=as(e.launchChi);return this.pose(e.launch[0]+o[0]*this.s,e.launch[1]+o[1]*this.s,e.y+3,e.launchChi,this.nose,0,t),n.burn+=((r?1:0)-n.burn)*Math.min(1,4*t),!e.ship&&this.s>1240-e.launch[1]+120?(i.playerDown("\u885D\u51FA\u8DD1\u9053"),!0):((this.nose>.1&&this.v>=a*1.02||e.ship&&this.s>e.run+3)&&(this.fired=!1,this.wait=0,n.vd.set(n.f.x,.035,n.f.z).normalize(),n.speed=this.v/Bn,n.scale=Bn,n.path=0,this.set(null),i.airborne()),!0)}_takeoff(t){let e=this.site,i=this.G,n=i.player,r=n.c.vrot*Bn,a=as(e.launchChi);n.burn+=(1-n.burn)*Math.min(1,4*t);let o=this.air||0;this.v+=(e.ship&&this.s<e.run?r*r*1.1/(2*e.run):o?7:(n.thr=1,n.abCmd=!0,n.roll0()))*t,this.s+=this.v*t,!this.air&&(e.ship?this.s>e.run:this.v>r*1.05)&&(this.air=.001,this.alt=0,this.gam=0);let l=e.ship?Le((this.s-e.run+6)/60):Le((this.v/r-.93)/.16);this.air?(this.air+=t,this.gam+=((e.ship?.13:.16)-this.gam)*Math.min(1,t*.9),this.alt+=this.v*Math.sin(this.gam)*t,e.ship&&this.air<1.2&&(this.alt-=1.2*t)):this.gam=0,this.pose(e.launch[0]+a[0]*this.s,e.launch[1]+a[1]*this.s,e.y+3+(this.alt||0),e.launchChi,l*.19,0,t),this.alt>170&&(this.air=0,this.alt=0,n.speed=Math.max(260,n.speed),n.scale=this.v/n.speed,this.G.setThrottle(1),this.set(null),i.airborne())}touch(){let t=this.G,e=t.player,i=this.site,n=[e.pos.x,-e.pos.z];this.p0=n,this.s=0,this.phase==="GUIDE"&&(this.v=e.speed*e.scale),this.gam=0,t.audio.play("tyre",1);for(let r=0;r<10;r++)t.world.puff(L(e.pos.x+(r&1?1.6:-1.6),i.y+.3,e.pos.z+2),L((Math.random()-.5)*6,2,8),1.6,[.8,.8,.8],.5,.5,3.5);i.ship?(this.dec=this.v*this.v/172,t.say("\u9264\u4F4F\u6514\u963B\u7D22")):(this.exit=[-520,120,700,1188].find(r=>r-80-n[1]>60&&(this.v**2-324)/(2*(r-80-n[1]))<5.2)??1188,this.dec=Math.min(8,Math.max(2.5,(this.v**2-324)/(2*Math.max(80,this.exit-80-n[1])))),t.say("\u8457\u9678")),e.thr=0,this.set("ROLL")}taxiIn(){let t=this.G.player,e=this.site,i=[t.pos.x,-t.pos.z];this.track=new Ba(e.ship?yu(i,e.chi,e.spot,e.spotChi,9.5,1):xp([i,[0,this.exit],[-180,this.exit],[-180,e.spot[1]],e.spot],42)),this.s=0,this.set("IN")}taxiOut(){let t=this.site,[e,i]=t.spot;this.track=new Ba(t.ship?yu(t.spot,t.spotChi,t.launch,t.launchChi,9,.7):xp([[e,i],[e-38,i],[e-38,i-36],[-180,i-36],[-180,120],[0,120],[0,205]],24)),this.s=0,this.v=0,this.set("OUT")}rearm(){let t=this.G,e=t.player,i=this.site,n=Us(e.key,t.role),r={1:[],"-1":[]};this.set("REARM"),t.say("\u5730\u52E4\u639B\u5F48\u3001\u52A0\u6CB9\u4E2D"),this.fresh=new Set,this.had={SRM:e.n.srm,LRM:e.n.lrm,ASM:e.n.asm};for(let l of["SRM","LRM","ASM"])for(let h=this.had[l];h<Math.min(e.max[l.toLowerCase()],(n[l]||[]).length);h++)r[n[l][h][0]>=0?1:-1].push({k:l,i:h,p:n[l][h],mesh:uh[l==="ASM"?e.arm:l]});let a=Math.max(r[1].length,r[-1].length),o=et(20/Math.max(1,a),2.3,4.2);this.work={jobs:r,cycle:o,total:Math.max(9,3+a*o+3.2),z:{1:0,"-1":0}},this.total=this.work.total,this.from={gun:e.n.gun,flare:e.n.flare,chaff:e.n.chaff,hp:e.hp}}_crew(){let t=this.G,e=t.player,i=this.work,n=et((this.t-2)/Math.max(1,i.total-5),0,1);for(let r of["gun","flare","chaff"])e.n[r]=Math.round(this.from[r]+(e.max[r]-this.from[r])*n);e.hp=Math.max(e.hp,this.from.hp+(e.maxHp-this.from.hp)*n);for(let r of[1,-1])i.jobs[r].forEach((a,o)=>{!a.done&&this.t-2>=(o+.66)*i.cycle&&(a.done=!0,this.fresh.add(a.k+a.i),e.n[a.k.toLowerCase()]++,t.audio.play("reload",.6),t.say(`${{SRM:"AIM-9X",LRM:"AIM-120",ASM:ti[e.arm]}[a.k]} \u639B\u8F09\u5B8C\u6210`))})}guide(){let t=this.site,e=this.G.player.pos,i=as(t.chi),n=e.x-t.touch[0],r=-e.z-t.touch[1],a=-(n*i[0]+r*i[1]);return{along:a,side:n*i[1]-r*i[0],high:e.y-3-t.y-a*Math.tan(t.glide)}}gates(){let t=this.site,e=as(t.chi),i=[];for(let n=700;n<=6500;n+=640){let r=24+n*.016;i.push({p:L(t.touch[0]-e[0]*n,t.y+3+n*Math.tan(t.glide),-(t.touch[1]-e[1]*n)),w:r,d:n})}return{o:i,r:L(e[1],0,e[0])}}};var Nv=["stabR","stabL","ailR","ailL","flapR","flapL","lefR","lefL","rudR","rudL","nozUR","nozUL","nozLR","nozLL"],_p=Nv.map(s=>({st:90,ai:110,fl:60,le:40,ru:110,no:60})[s.slice(0,2)]),Fv={F22:[22,.55],F16:[20,1],F15:[30,0],F35:[28,.6],F18:[32,.4,!0]};function yp(s,t,e){let[i,n,r]=s.stick||[0,0,0],a=e?1:et(Math.sqrt(9300/Math.max(1,s.qd||9300)),.42,1),o=s.aoa||0,[l,h,c]=Fv[s.key==="EA18G"?"F18":s.key],d=s.gear,u=l*d,f=-20*a*i-(e?0:et(o*.12,-2,4)),m=7*a*n,_=24*a*n,p=u*.45,g=e?2*d:et(Math.max(12*d,1.25*o),0,25),y=26*a*r+(e?0:5*a*n),E=c&&d>.5?12*d:0,w=[f-m,f+m,p-_,p+_,u-_*h,u+_*h,g,g,y-E,y+E,0,0,0,0];if(s.c.tvc){let v=et(-(s.tv||0)*57.3-7*a*i,-20,20),x=6*a*n,b=s.ab?3:-2;w[10]=v-x-b,w[11]=v+x-b,w[12]=v-x+b,w[13]=v+x+b}let T=s.surf??=w.slice();for(let v=0;v<14;v++)T[v]+=et(et(w[v],-32,40)-T[v],-_p[v]*t,_p[v]*t);return T}var Uv=L(),Ov=L(),Mu=s=>(Math.random()-.5)*2*s,mh=class{constructor(t){this.world=t,this.g=new ee,t.scene.add(this.g),this.pool={},this.jbd=0}begin(){for(let t in this.pool)this.pool[t].n=0}end(){for(let t in this.pool)this.pool[t].forEach((e,i)=>e.visible=i<this.pool[t].n)}dispose(){this.world.scene.remove(this.g)}at(t,e,i,n,r=L()){let a=Math.cos(t.chi),o=Math.sin(t.chi);return r.set(t.x+e*a+n*o,t.y+i,-(t.n-e*o+n*a))}put(t,e,i,n,r,a=0,o=0){let l=this.pool[t]??=Object.assign([],{n:0}),h=l[l.n++];return h||(h=qe(t),l.push(h),this.g.add(h)),this.at(e,i,n,r,h.position),h.rotation.set(o,-(e.chi+a),0,"YXZ"),h}hose(t,e,i=.045){let n=this.pool.hose??=Object.assign([],{n:0}),r=n[n.n++];r||(r=new Vt(new bs(1,1,1,7).rotateX(Math.PI/2),new Oe({color:1513498,roughness:.7})),r.castShadow=!0,n.push(r),this.g.add(r)),r.position.copy(t).add(e).multiplyScalar(.5),r.scale.set(i,i,t.distanceTo(e)),r.lookAt(e)}marshal(t,e,i){this.put("CREW:yellow:"+(e<3?"up":(i*2.4|0)%2?"wave":"up2"),t,0,0,15.5,Math.PI)}rearm(t,e,i,n){let r=i-2,a=Le((i-(e.total-2.6))/2.4),o=n?"red":"olive",l=n?9.6:11.6;for(let h of[1,-1]){let c=e.jobs[h],d=r>=0?r/e.cycle|0:0,u=r>=0?r/e.cycle%1:0,f=r>=0?c[d]:null,m=l,_=1,p=e.z[h],g=0,y=0;if(this.put("TRAILER",t,h*(n?13.2:15.8),0,-1.5),f){m=Math.abs(f.p[0]),_=f.p[1]+3;let R=d?c[d-1].p[2]:f.p[2];g=u<.8?Le(u/.34):1-Le((u-.8)/.2),y=u<.7?Le((u-.34)/.26):1-Le((u-.7)/.12),p=u<.34?R+(f.p[2]-R)*g:f.p[2],e.z[h]=p}let E=l+(m-l)*g,w=.92+(_-.19-.92)*y,T=Math.asin(et((w-.8)/2.45,-.5,.62)),v=-h*Math.PI/2,x=E+2.7+5*a;this.put("LOADER",t,h*x,0,p,v),this.put("LARM",t,h*(x-.25),.8,p,v,T);let b=h*(x-.25-2.45*Math.cos(T)),C=.8+2.45*Math.sin(T);this.put("LTABLE",t,b,C,p),f&&u<.66&&this.put(f.mesh,t,b,C+({AGM84:.27,AGM154:.32}[f.mesh]||.19),p),this.put(`CREW:${o}:${y>.5?"work":"stand"}`,t,h*(Math.max(m,1.2)+.9+2.6*(1-y)+6*a),0,p+1.9,v),this.put(`CREW:${o}:stand`,t,h*((n?11:13.6)+2*a),0,-3.6,v+.4)}if(this.put("CREW:yellow:stand",t,1.6+5*a,0,12.6,Math.PI),this.put(`CREW:${n?"brown":"olive"}:${i<e.total-3?"work":"stand"}`,t,-2.6-4*a,0,-4.4,Math.PI/2),n||this.put("TRUCK",t,-8.5,0,-14,70/57.3),a<.5&&i>.8){let h=[n?[-12,.1,-9]:[-6.8,.8,-11.6],[-3.6,.07,-6.2],[-2.3,.1,-4],[-1.7,1.35,-3.4]].map(c=>this.at(t,...c));for(let c=0;c<3;c++)this.hose(h[c],h[c+1])}}catapult(t,e,i,n,r,a){let o=i==="LINE"||i==="READY"||i==="TAKEOFF"&&n<1.6?1:0;if(this.jbd+=et(o-this.jbd,-e/1.6,e/1.2),this.jbd>.01&&this.put("JBD",t,0,.05,-12,0,-52/57.3*Le(this.jbd)),i==="OUT")return;let l=i==="TAKEOFF"||r>.5;if(this.put("CREW:yellow:"+(l||i==="LINE"&&n>1.4?"point":"up"),t,-7.6,0,10.5,l?0:Math.PI/2),this.put("CREW:green:kneel",t,-5.4,0,3.6,Math.PI/2),r<a+60){for(let h=0;h<2;h++)if(Math.random()<e*45){let c=l?Math.max(0,r-45)+Math.random()*Math.min(48,r+3):Math.random()*14;c<a+3&&this.world.puff(this.at(t,Mu(.3),.1,c,Uv),Ov.set(Mu(.8),1.6,Mu(.8)),1.7,[.9,.9,.92],.3,.4,2.8,0,.5)}}}};var xi=256,vp="#04090a",zn="#46ff82",Mn="#1c683e",Ha="#5ad7ff",ei="#ffc83c",gh="#ff463c",os="#e8f0f0",Su=24e3,Fw=L(),Ir=class{constructor(t,e,i){this.world=t,this.key=e=Fn(e),this.eye=oe.eye[e];let n=this.g=new ee;n.visible=!1,t.scene.add(n),this.in=new ee,this.in.position.set(this.eye[0],this.eye[1],-this.eye[2]),n.add(this.in),this.pages=[0,1,2,3].map(()=>{let r=document.createElement("canvas");r.width=r.height=xi;let a=new In(r);return a.flipY=!1,a.colorSpace=Ue,a.generateMipmaps=!1,a.minFilter=Ce,{x:r.getContext("2d"),t:a}}),this.n=0,this.w=0,this.fresh=!0,this.mats=[];for(let r of i.parts){let a=r.part>=10?new Ji({map:this.pages[r.part-10].t,toneMapped:!1,side:Ie,fog:!1}):r.part===7?new Oe({map:i.print,roughness:.8,side:Ie}):r.part===2?new Ji({color:12576980,transparent:!0,opacity:.055,depthWrite:!1,side:Ie,fog:!1}):new Oe({vertexColors:!0,roughness:.78,side:Ie});this.mats.push(a);let o=new Vt(r.geo,a);o.frustumCulled=!1,r.part===2&&(o.renderOrder=50),this.in.add(o)}}dispose(){this.world.scene.remove(this.g);for(let t of this.mats)t.dispose();for(let t of this.pages)t.t.dispose()}update(t,e,i){if(this.g.visible=e,!e){this.fresh=!0;return}let n=t.player;if(this.g.position.copy(n.pos),this.g.quaternion.copy(n.q),this.w-=i,!(!this.fresh&&this.w>0)){this.w=.05;for(let r of this.fresh?[0,1,2,3]:[this.n=(this.n+1)%4]){let a=this.pages[r],o=a.x;o.setTransform(1,0,0,1,0,0),o.fillStyle=vp,o.fillRect(0,0,xi,xi),o.lineWidth=1.5,this[["radar","stores","horizon","engine"][r]](o,t,n),a.t.needsUpdate=!0}this.fresh=!1}}text(t,e,i,n,r=zn,a=19,o="left"){t.font=`700 ${a}px ui-monospace, Menlo, Consolas, monospace`,t.textAlign=o,t.textBaseline="top",t.fillStyle=r,t.fillText(e,i,n)}line(t,e,i,...n){t.strokeStyle=e,t.lineWidth=i,t.beginPath();for(let r=0;r<n.length;r+=2)r?t.lineTo(n[r],n[r+1]):t.moveTo(n[r],n[r+1]);t.stroke()}radar(t,e,i){let o=Math.atan2(i.f.x,-i.f.z),l=Math.cos(o),h=Math.sin(o);t.strokeStyle=Mn;for(let u of[1/3,2/3,1])t.beginPath(),t.arc(128,176,150*u,0,7),t.stroke();for(let u of[-1.047,0,1.047])this.line(t,Mn,1.5,128,176,128+Math.sin(u)*150,176-Math.cos(u)*150);let c=u=>{let f=u.x-i.pos.x,m=i.pos.z-u.z;return[128+(f*l-m*h)/Su*150,176-(f*h+m*l)/Su*150]},d=([u,f])=>u>4&&u<xi-4&&f>24&&f<xi-4;if(!e.strike)for(let u of e.ships){let f=c(u.pos),m=u.radar.state;if(m==="SEARCH")continue;let _=m==="LOCK"?gh:ei;t.strokeStyle=_,t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(...f,11e3/Su*150,0,7),t.stroke(),t.setLineDash([]),this.line(t,_,m==="LOCK"?3:1.5,...f,128,176)}for(let{h:u}of e.seen||[]){let f=c(u.pos);if(!d(f))continue;let m=u===e.target,_=Math.atan2(u.vd?.x??0,-(u.vd?.z??-1))-o;t.save(),t.translate(...f),t.rotate(_),t.fillStyle=m?ei:gh,t.beginPath(),t.moveTo(0,-8),t.lineTo(5,6),t.lineTo(-5,6),t.fill(),t.restore(),m&&(t.strokeStyle=ei,t.lineWidth=2,t.strokeRect(f[0]-11,f[1]-11,22,22))}for(let u of e.missiles){let f=c(u.pos);d(f)&&(t.fillStyle=u.mine?Ha:"#ff78dc",t.beginPath(),t.arc(...f,3,0,7),t.fill())}if(t.fillStyle=Ha,t.beginPath(),t.moveTo(128,167),t.lineTo(134,184),t.lineTo(122,184),t.fill(),e.strike){for(let u of e.strike.alive){let f=c(u.pos),m=u===e.strike.shipT;d(f)&&(t.strokeStyle=m?ei:u.out?Mn:gh,t.lineWidth=2,t.strokeRect(f[0]-5,f[1]-5,10,10))}for(let u of e.strike.wings)if(u.airborne){let f=c(u.jet.pos);d(f)&&(t.fillStyle=Ha,t.fillRect(f[0]-3,f[1]-3,6,6))}}this.text(t,"TSD",8,5),this.text(t,"24KM",xi-8,5,Mn,19,"right"),this.text(t,String((Math.round(o*57.3)+360)%360).padStart(3,"0"),128,5,os,19,"center"),e.target&&this.text(t,`TGT ${(e.target.pos.distanceTo(i.pos)/1e3).toFixed(1)}KM`,8,xi-24,ei)}stores(t,e,i){let n=i.n,r=15.5,a=128,o=118,l=[[0,7.6],[.8,4.6],[1.5,1.8],[6,-2.4],[6,-3.6],[2.2,-3.6],[3.6,-6.4],[1,-5.6]],h=e.craft?.bay||0;this.text(t,"SMS",8,5),this.text(t,e.trip.phase==="REARM"?"LOADING":"RDY",xi-8,5,e.trip.phase==="REARM"?ei:zn,19,"right"),t.strokeStyle=Mn,t.beginPath(),l.forEach(([d,u],f)=>t[f?"lineTo":"moveTo"](a+d*r,o-u*r*.84)),l.slice().reverse().forEach(([d,u])=>t.lineTo(a-d*r,o-u*r*.84)),t.closePath(),t.stroke();for(let d of oe.bays[this.key]||[]){let u=d.cut,f=a+u[0]*r,m=a+(u[0]+u[2]*Math.abs(u[4]))*r;t.strokeStyle=h>.01?ei:Mn,t.strokeRect(Math.min(f,m),o-u[6]*r*.84,Math.max(6,Math.abs(m-f)),(u[6]-u[5])*r*.84)}let c=this.st;for(let[d,u]of[["SRM",Ha],["LRM",zn],["ASM",ei]])(c[d]||[]).forEach((f,m)=>{let _=a+f[0]*r,p=o-f[2]*r*.84;m<n[d.toLowerCase()]?this.line(t,u,4,_,p-11,_,p+11):(t.strokeStyle=Mn,t.lineWidth=1,t.beginPath(),t.arc(_,p,3,0,7),t.stroke())});this.text(t,`9X ${n.srm}`,8,206,Ha),this.text(t,`120 ${n.lrm}`,74,206),this.text(t,`GUN ${n.gun}`,150,206,os),this.text(t,`FLR ${n.flare}`,8,230,ei),this.text(t,`CHF ${n.chaff}`,100,230,ei),i.max.asm&&this.text(t,`${{JSOW:154,HARM:88}[i.arm]||84} ${n.asm}`,184,230,ei)}horizon(t,e,i){let n=Math.asin(Math.max(-1,Math.min(1,i.f.y)))*57.3,r=Math.atan2(-i.r.y,i.u.y),a=3.4;t.fillStyle="#1a4e8c",t.fillRect(0,0,xi,xi),t.save(),t.translate(128,122),t.rotate(-r),t.translate(0,n*a),t.fillStyle="#5c3e22",t.fillRect(-500,0,1e3,900),this.line(t,os,2,-400,0,400,0);for(let o=-80;o<=80;o+=10)if(o&&Math.abs(o-n)<26){let l=o%20?20:34;this.line(t,os,2,-l,-o*a,l,-o*a),o%20===0&&this.text(t,Math.abs(o),50,-o*a-8,os,15,"center")}t.restore(),this.line(t,ei,4,84,122,112,122,120,132,128,122,136,132,144,122,172,122),t.fillStyle=vp,t.fillRect(0,0,70,50),t.fillRect(186,0,70,50),t.fillRect(0,xi-30,xi,30),this.text(t,"KT",6,3,"#2f9a5e",15),this.text(t,Math.round(i.speed),6,22,os),this.text(t,"FT",192,3,"#2f9a5e",15),this.text(t,Math.round(i.pos.y*3.28084),190,22,os,18),this.text(t,"HDG "+String((Math.round(Math.atan2(i.f.x,-i.f.z)*57.3)+360)%360).padStart(3,"0"),6,xi-25),this.text(t,`M${(i.speed/661.5).toFixed(2)}`,108,xi-25),this.text(t,`G${i.gf.toFixed(1)}`,190,xi-25,i.gf>7?ei:zn)}engine(t,e,i){let n=Math.max(0,i.hp/i.maxHp),r=Math.max(0,i.fuel/i.c.ab),a=(o,l,h,c)=>{t.lineWidth=9,t.strokeStyle=Mn,t.beginPath(),t.arc(o,88,44,2.356,7.069),t.stroke(),h>.01&&(t.strokeStyle=c,t.beginPath(),t.arc(o,88,44,2.356,2.356+4.712*Math.min(1,h)),t.stroke()),this.text(t,Math.round(h*100),o,74,os,30,"center"),this.text(t,l,o,124,c,19,"center")};this.text(t,"ENG",8,5),a(70,"THR",i.ab?1:i.thr,i.ab?ei:zn),a(186,"HULL",n,n>.5?zn:n>.25?ei:gh),this.text(t,i.burn>.3?"AFTERBURNER":"DRY THRUST",128,158,i.burn>.3?ei:Mn,19,"center"),t.fillStyle=Mn,t.fillRect(48,184,160,8),t.fillStyle=r>.3?zn:ei,t.fillRect(48,184,160*r,8),this.text(t,`V/S ${Math.round(i.vd.y*i.speed*(i.scale??1)*101.27)} FPM`,128,204,zn,19,"center"),this.text(t,`AOA ${(i.aoa||0).toFixed(1)}`,128,228,zn,19,"center")}};var kv=new re,ze=L(),Hn=L(),Bv=L(),Mp=L(),Bw=L(0,1,0),Sp=1800,zv=1500,bu=1100,Hv=1.5,Gv=115/57.3,Vv=1.05,Wv=.4,Xv=.07,qv=.17,Yv=5,$v=[[-22,12.6,144,-1,.7],[24.6,14.4,138,1,.7],[-26,15.4,-105,-1,-.7],[38.4,14.6,-104,1,-.7]],hs=[{key:"DDG51",name:"\u9A45\u9010\u8266",full:"\u67CF\u514B\u7D1A\u9A45\u9010\u8266",at:[950,-650],len:153.8,beam:9.6,deck:8.5,hp:260,guns:[[0,11.96,30.8,0,1],[0,11.16,-30.3,0,-1]]},{key:"CG47",name:"\u5DE1\u6D0B\u8266",full:"\u63D0\u5EB7\u5FB7\u7F85\u52A0\u7D1A\u5DE1\u6D0B\u8266",at:[-1250,1150],len:172.8,beam:8.4,deck:9.5,hp:290,guns:[[5.1,16.92,5.1,1,0],[-5.1,16.92,5.1,-1,0]]},{key:"LHA6",name:"\u5169\u68F2\u7A81\u64CA\u8266",full:"\u7F8E\u5229\u5805\u865F\u5169\u68F2\u7A81\u64CA\u8266",at:[-1700,-500],len:257,beam:15,deck:19,hp:340,guns:[]}],ls=class{constructor(t,e=null,i=null){this.world=t,this.ships=e,this.g=new ee,t.scene.add(this.g),this.rounds=[];let n=this.mounts=[],r=(a,o,l,h,c,d)=>{let u={pos:L(a,o,-l),eye:L(a,o+2.45,-l),clear:L(h,0,-c).normalize(),burst:0,pause:0,owed:0,base:qe(d?"CIWSDECK":"CIWSBASE"),gun:qe("CIWSGUN")};u.aim=u.clear.clone(),u.base.position.copy(u.pos),d&&h<0&&(u.base.rotation.y=Math.PI),u.gun.position.copy(u.eye),this.g.add(u.base,u.gun),n.push(u)};if(e){for(let a of e)a.c.guns.forEach(([o,l,h,c,d,u,f],m)=>{let _={pos:L(o,l,-h),eye:L(),high:nh[u][0]*f,clear:L(c,0,-d).normalize(),burst:0,pause:0,owed:0,no:m};_.aim=_.clear.clone(),n.push(_),_.of=a,_.at=_.pos.clone(),_.clear0=_.clear.clone()});return}for(let a of $v)r(...a,!0);if(i)for(let a of i)for(let o of a.guns){r(...o,!1);let l=n[n.length-1];l.of=a,l.at=l.pos.clone(),l.clear0=l.clear.clone()}else for(let a of hs)for(let[o,l,h,...c]of a.guns)r(a.at[0]+o,l,a.at[1]+h,...c,!1)}dispose(){this.world.scene.remove(this.g)}follow(){this.mounts=this.mounts.filter(t=>!t.of||t.of.hp>0?!0:(t.base&&(t.base.visible=t.gun.visible=!1),!1));for(let t of this.mounts)t.of&&(t.pos.copy(t.at).applyQuaternion(t.of.q).add(t.of.pos),t.eye.copy(t.pos),t.eye.y+=t.high||2.45,t.clear.copy(t.clear0).applyQuaternion(t.of.q),t.base&&(t.base.position.copy(t.pos),t.base.quaternion.copy(t.of.q),t.gun.position.copy(t.eye)))}firingAt(t){return this.mounts.some(e=>e.firing&&t.includes(e.T))}update(t,e,i,n,r){let a=[];for(let h of e)h.hp>0&&a.push([0,h,Sp]);for(let h of i)h.life>0&&a.push([1,h,Sp]);for(let h of n)h.hp>0&&a.push([2,h,zv]);let o=new Map;for(let h of this.mounts){h.firing=!1,h.pause-=t;let c=null,d=1e9,u=0;for(let g of a){let y=ze.copy(g[1].pos).sub(h.eye),E=y.length();if(E>g[2]*1.35||y.y<-40)continue;let w=Math.hypot(y.x,y.z)||1;if((y.x*h.clear.x+y.z*h.clear.z)/w<-.12)continue;let T=E+[0,700,2600][g[0]];T<d&&(d=T,c=g,u=E)}if(h.T=c?.[1],!c){h.burst=0,this._turn(h,h.clear,t*.25);continue}let f=c[1],m=Hn.copy(f.pos).sub(h.eye);if(f.v?.isVector3?m.addScaledVector(f.v,u/bu):f.vd&&m.addScaledVector(f.vd,f.speed*(f.scale??1)*u/bu),this._turn(h,m.normalize(),t)>.044||u>c[2]){h.burst=0;continue}if(h.burst<=0){if(h.pause>0)continue;h.burst=Vv*X(.9,1.1),r("ciws",h.eye)}for(h.firing=!0,h.burst-=t,h.burst<=0&&(h.pause=Wv*X(.8,1.4)),h.owed+=t*24;h.owed>=1;){h.owed--;let g=h.aim.clone();g.x+=X(-.005,.005),g.y+=X(-.005,.005),g.z+=X(-.005,.005),g.normalize().multiplyScalar(bu),this.rounds.length<170&&this.rounds.push({p:h.eye.clone().addScaledVector(h.aim,2.2).addScaledVector(g,Math.random()*t),v:g,life:Hv})}let p=o.get(f);p?p[1]++:o.set(f,[c[0],1])}for(let h of this.rounds)h.p.addScaledVector(h.v,t),h.v.y-=9.81*t,h.life-=t,h.p.y<0&&(h.life=0);this.rounds=this.rounds.filter(h=>h.life>0);let l=[];for(let[h,[c,d]]of o)c===0&&Math.random()<1-Math.exp(-Math.min(qv,Xv*d)*t)?l.push(h):c===2&&this.wear?.(h,Yv*d*t);return l}_turn(t,e,i){let n=Math.acos(et(t.aim.dot(e),-1,1)),r=Gv*i;if(n<=r)return t.aim.copy(e),0;let a=Bv.copy(e).addScaledVector(t.aim,-t.aim.dot(e));return a.length()<1e-4&&a.copy(t.clear),t.aim.multiplyScalar(Math.cos(r)).addScaledVector(a.normalize(),Math.sin(r)).normalize(),n-r}draw(t){let e=this.world,i=e.cam.position;for(let n of this.mounts){let r=n.pos.distanceTo(i)<7e3;if(n.base)n.base.visible=n.gun.visible=r;else{let o=r&&this.craft?.(n.of)?.guns?.[n.no];o&&(ze.copy(n.aim).applyQuaternion(kv.copy(n.of.q).invert()),o.turn.rotation.y=Math.atan2(-ze.x,-ze.z),o.gun.rotation.x=Math.asin(et(ze.y,-1,1)))}if(r&&n.base&&n.gun.rotation.set(Math.asin(et(n.aim.y,-1,1)),Math.atan2(-n.aim.x,-n.aim.z),0,"YXZ"),!n.firing)continue;let a=.6+Math.random()*.8;ze.copy(n.eye).addScaledVector(n.aim,2.3),e.glow(ze,1.1*a,7,3.8,1.2,2.4),r&&Math.random()<t*18&&e.puff(ze,Hn.copy(n.aim).multiplyScalar(16),2,[.62,.61,.6],.22,.5,3.4,0,2)}for(let n of this.rounds)e.glow(n.p,.17,3.4,1.6,.4,1.25,ze.copy(n.p).addScaledVector(n.v,-.018))}},xh=class{constructor(t){this.G=t,this.time=0,this.later=[],this.flash=[]}after(t,e){this.later.push([this.time+t,e])}local(t,e,i,n,r=L()){return r.set(e,i,-n).applyQuaternion(t.q).add(t.pos)}sound(t,e,i,n){let r=this.G.audio.listener,a=r?e.distanceTo(r.position):0;this.G.audio.at(t,e,i,n*et(1-a/3e4,0,1))}hit(t,e){let i=t.k??(t.key==="DESTROYER"?1:.864516129032258),n=ze.copy(e.pos).sub(t.pos).applyQuaternion(bp.copy(t.q).invert()),r=Hn.copy(e.f).applyQuaternion(bp),a=e.kind==="JSOW"||e.kind==="HARM",o=r.x>0?-1:1,l=et(-n.z+X(-16,16),-50*i,48*i),h=o*(a?2:t.beam||8.6*i),c=a?12.5*i:5,d=this.local(t,h,c,l),u=(a?L(0,1,0):L(o,.25,0)).normalize().applyQuaternion(t.q);this.blast(d,u,a?1.15:1,a),this.sound("ship_hit",d,2.4,.3),t.burns=[...t.burns||[],[h*.55,t.deck||9*i,l]].slice(-3);for(let f of[X(.9,1.6),X(2.4,4.2)])this.after(f,()=>{if(t.sink>14)return;let m=this.local(t,h*.4,c+6,l+X(-14,14));this.G.world.blast(m,1),this.flash.push([m,.16]),this.sound("blast_near_0",m,1.4,.06)})}blast(t,e,i,n){let r=this.G.world,a=L(),o=d=>X(-d,d),l=r.q.puffs<1500?.55:1;this.flash.push([t.clone(),.3]),r.puff(t,Mp,.18,[1.8,1.4,.9],1,26*i,50*i,2.6,0),r.blast(ze.copy(t).addScaledVector(e,6),1.7*i);let h=(d,u,f)=>{for(let m=0;m<d*l;m++)r.puff(ze.set(o(3),o(3),o(3)).add(t),a.copy(e).multiplyScalar(X(u,f)*i).add(Hn.set(o(14),X(6,28),o(14))),X(1,2.3),[1.5,.38,.05],.9,5*i,X(16,26)*i,1.2,1.5)};h(12,25,62),this.after(.1,()=>h(8,10,40));for(let d=0;d<5;d++)this.after(d*.22,()=>{for(let u=0;u<4*l;u++)r.puff(ze.set(o(6),6+o(4),o(6)).add(t),a.copy(e).multiplyScalar(X(2,16)).add(Hn.set(o(6),X(10,28),o(6))),X(7,12),[.07,.063,.06],.75,9*i,X(32,48)*i,.02,.7)});for(let d=0;d<9*l;d++){let u=L().copy(e).multiplyScalar(X(10,60)).add(Hn.set(o(28),X(28,85),o(28))),f=t.clone();for(let m=0;m<7;m++)this.after(m*.16,()=>{f.y<0||(r.puff(f,Mp,1.8,m<3?[1.3,.32,.05]:[.13,.12,.115],.6,1.4,5,m<3?.8:0,1),f.addScaledVector(u,.16),u.y-=9.8*.16*2.2)})}let c=L(t.x+e.x*7,.6,t.z+e.z*7);for(let d=0;d<(n?8:20)*l;d++){let u=X(0,6.283),f=X(4,26);r.puff(c,a.set(Math.cos(u)*f*.6+e.x*9,X(24,62),Math.sin(u)*f*.6+e.z*9),X(1.8,3.2),[.84,.9,.94],.7,4*i,X(13,20)*i,0,1.4)}for(let d=0,u=34*l|0;d<u;d++){let f=6.283*d/u;r.puff(ze.set(c.x+Math.cos(f)*12,1,c.z+Math.sin(f)*12),a.set(Math.cos(f)*85,1,Math.sin(f)*85),1.5,[.86,.91,.94],.4,3.5,12,0,1.5)}}sink(t){let e=t.k??(t.key==="DESTROYER"?1:.864516129032258),i=this.G.world;t.q0=t.q.clone(),t.list=Qe([-1,1])*X(.3,.52),t.stern=X(.16,.26),this.sound("ship_sink",t.pos,2.6,.45),t.burns=[...(t.burns||[]).slice(-1),[0,10*e,-30*e],[0,12*e,12*e]],[-22,14,-44,30].forEach((n,r)=>this.after(.05+r*.42,()=>{let a=this.local(t,X(-3,3),9,n*e);this.flash.push([a,.25]),i.blast(a,2.3-.3*r);for(let o=0;o<6;o++)i.puff(a,ze.set(X(-8,8),X(26,62),X(-8,8)),X(2,4),[1.4,.34,.05],.85,9,X(28,42),.9,.9)}))}update(t){this.time+=t;let e=this.later;this.later=[];for(let i of e)i[0]<=this.time?i[1]():this.later.push(i);for(let i of this.flash)i[1]-=t;this.flash=this.flash.filter(i=>i[1]>0)}spray(t,e,i){i.sp=(i.sp||0)+e;let n=this.G.world;for(;i.sp>9;)i.sp-=9,n.puff(ze.set(t.x-i.f.x*i.sp,.6,t.z-i.f.z*i.sp),Hn.set(X(-2,2),X(2,6),X(-2,2)),1.4,[.88,.93,.96],.32,.8,4.6,0,1.2)}draw(t){let e=this.G.world;for(let[i,n]of this.flash)e.glow(i,34*Math.min(1,n/.12),6,4,2.1,3);for(let i of[...this.G.ships,...this.G.strike?.raid.ships||[],...this.G.sinking])for(let n of i.burns||[]){let r=this.local(i,...n);if(r.y<1)continue;let a=.75+.35*Math.random();e.glow(ze.copy(r).setY(r.y+2),5.5*a,2.6,1.3,.45,1.4),Math.random()<t*12&&e.puff(ze.set(X(-4,4),0,X(-4,4)).add(r),Hn.set(X(-2,2),X(8,15),X(-2,2)),X(.8,1.5),[1.5,.38,.05],.85,5,15,1,.8),Math.random()<t*7&&e.puff(ze.set(X(-3,3),6,X(-3,3)).add(r),Hn.set(X(-2,2)+3,X(10,18),X(-2,2)),X(6,10),[.065,.06,.058],.62,9,50,0,.35)}}},bp=new re;var yh={DECK:"\u98DB\u884C\u7532\u677F",HAWK:"\u9DF9\u773C\u4E00\u865F",CAPT:"\u8266\u9577"},Eu={f_deck:["DECK","\u9DF9\u773C\u4E00\u865F\uFF0C\u51C6\u8A31\u8D77\u98DB\u3002"],f_air:["HAWK","\u9DF9\u773C\u4E00\u865F\u5C31\u4F4D\uFF0C\u96F7\u9054\u958B\u59CB\u641C\u7D22\u3002"],f_new:["HAWK","\u767C\u73FE\u65B0\u76EE\u6A19\uFF0C\u7A0D\u5019\u3002"],f_group:["HAWK","\u6C34\u9762\u8266\u968A\uFF1A\u4E00\u8258\u822A\u6BCD\uFF0C\u516D\u8258\u8B77\u822A\u8266\u3002"],f_fleet:["HAWK","\u662F\u5C71\u6771\u8266\uFF0C\u6574\u500B\u8266\u968A\u6B63\u671D\u6211\u5011\u99DB\u4F86\u3002"],f_j15:["HAWK","\u56DB\u67B6\u6BB2-15 \u885D\u8457\u6211\u65B9\u8266\u968A\u4F86\uFF0C\u4ED6\u5011\u767C\u5C04\u4E86\uFF01"],f_vampire:["HAWK","\u53CD\u8266\u98DB\u5F48\u4F86\u8972\uFF01\u56DB\u679A\uFF0C\u8CBC\u8457\u6D77\u9762\uFF01"],f_brace:["CAPT","\u5168\u54E1\u6293\u7DCA\uFF0C\u6E96\u5099\u627F\u53D7\u649E\u64CA\uFF01"],f_alarm:["CAPT","\u9A45\u9010\u8266\u4E2D\u5F48\uFF01\u5168\u54E1\u6230\u9B25\u90E8\u7F72\uFF0C\u5169\u500B\u7DE8\u968A\u7ACB\u5373\u51FA\u64CA\uFF01"],f_wing1:["DECK","\u4E09\u865F\u5F48\u5C04\u5668\uFF0C\u767C\u5C04\uFF01"],f_wing2:["DECK","\u4E8C\u865F\u5F48\u5C04\u5668\uFF0C\u767C\u5C04\uFF01"],launch:["CAPT","\u6240\u6709\u6230\u6A5F\u8D77\u98DB\uFF0C\u5411\u9577\u6A5F\u96C6\u5408\u3002"],heading:["HAWK","\u653B\u64CA\u9577\u6A5F\uFF0C\u822A\u5411 {h}\uFF0C\u6575\u8266\u968A\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],bandits:["HAWK","\u6575\u6A5F\uFF01\u6BB2-15 \u6B63\u5F9E\u5C71\u6771\u8266\u8D77\u98DB\uFF0C\u4FDD\u6301\u7DE8\u968A\u3002"],weapons:["HAWK","\u6240\u6709\u7DE8\u968A\u89E3\u6563\uFF0C\u81EA\u7531\u958B\u706B\uFF01"],ghost_go:["HAWK","\u58D3\u5236\u7DE8\u968A\uFF0C\u6253\u6389\u6575\u8266\u96F7\u9054\u3002\u53CD\u8266\u7DE8\u968A\u5148\u7B49\u5F85\u3002"],hammer_go:["HAWK","\u6575\u8266\u96F7\u9054\u6B63\u5728\u5931\u6548\uFF0C\u53CD\u8266\u7DE8\u968A\uFF0C\u524D\u9032\u767C\u5C04\uFF01"],carrier_go:["HAWK","\u5C71\u6771\u8266\u8D77\u706B\u4E86\uFF0C\u6240\u6709\u6230\u6A5F\u96C6\u4E2D\u653B\u64CA\u822A\u6BCD\uFF01"],sky_clear:["HAWK","\u7A7A\u4E2D\u5DF2\u7121\u6575\u6A5F\uFF0C\u5168\u529B\u653B\u64CA\u6575\u8266\u3002"],jam_now:["HAWK","\u5486\u54EE\u8005\uFF0C\u73FE\u5728\u958B\u555F\u96FB\u6230\u5E72\u64FE\u3002"],jam_on:["HAWK","\u5E72\u64FE\u751F\u6548\uFF0C\u8D81\u73FE\u5728\u9032\u653B\uFF01"],ship_next:["HAWK","\u4E0B\u4E00\u500B\u76EE\u6A19\u662F\u6575\u8266\uFF0C\u822A\u5411 {h}\uFF0C\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],help_wing:["HAWK","\u50DA\u6A5F\u9700\u8981\u652F\u63F4\uFF0C\u6575\u6A5F\u5728\u822A\u5411 {h}\uFF0C\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],rearm:["HAWK","\u4F60\u7684\u98DB\u5F48\u7528\u5B8C\u4E86\uFF0C\u8FD4\u56DE\u822A\u6BCD\u88DC\u5F48\u3002"],on_you:["HAWK","\u6575\u6A5F\u76EF\u4E0A\u4F60\u4E86\uFF01\u65B9\u4F4D {h}\uFF0C\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],break:["HAWK","\u98DB\u5F48\u4F86\u8972\uFF01\u6025\u8F49\uFF0C\u653E\u5E72\u64FE\u5F48\uFF01"],locked:["HAWK","\u6575\u8266\u9396\u5B9A\u4F60\u4E86\uFF0C\u5FEB\u964D\u4F4E\u9AD8\u5EA6\uFF01"],radar_down:["HAWK","\u547D\u4E2D\uFF0C\u90A3\u8258\u8239\u7684\u96F7\u9054\u5931\u6548\u4E86\u3002"],ship_down:["HAWK","\u4E00\u8258\u6575\u8266\u6B63\u5728\u4E0B\u6C89\uFF01"],splash:["HAWK","\u64CA\u843D\u4E00\u67B6\uFF0C\u6F02\u4EAE\uFF01"],lost_one:["HAWK","\u6211\u5011\u640D\u5931\u4E00\u67B6\uFF0C\u63D0\u9AD8\u8B66\u89BA\u3002"],raid:["HAWK","\u6BB2-15 \u885D\u5411\u6211\u65B9\u8266\u968A\uFF01\u5236\u7A7A\u7D44\u6514\u622A\uFF01\u65B9\u4F4D {h}\uFF0C\u8DDD\u96E2 {d} \u516C\u91CC\u3002"],vampire:["HAWK","\u53CD\u8266\u98DB\u5F48\u6B63\u98DB\u5411\u6211\u65B9\u8266\u968A\uFF01"],raid_over:["HAWK","\u98DB\u5F48\u5168\u6578\u6514\u4E0B\uFF0C\u8266\u968A\u5B89\u5168\u3002"],carrier_hit:["CAPT","\u6211\u8266\u4E2D\u5F48\uFF01\u640D\u7BA1\u968A\u7ACB\u5373\u51FA\u52D5\uFF01"],escort_hit:["CAPT","\u6211\u65B9\u8B77\u822A\u8266\u4E2D\u5F48\uFF01"],won:["HAWK","\u5C71\u6771\u8266\u6B63\u5728\u6C89\u6C92\uFF01\u4EFB\u52D9\u5B8C\u6210\uFF0C\u8FD4\u822A\u3002"]},Kv=["zero","one","two","three","four","five","six","seven","eight","niner"],wp=(s,t=1)=>[...String(s).padStart(t,"0")].map(e=>Kv[e]),wu=class{constructor(t){this.audio=t,this.now=null,this.wait=0}get busy(){return!!this.now||this.wait>0}speak(t,e,i){let[n,r]=Eu[t],a=[t],o=oe.voice.clips;if(e!==void 0){let l=Math.round(e)%360,h=Math.max(1,Math.round(i));a.push(...wp(l,3),t==="heading"?"enemy_at":"range",...wp(h),"km"),r=r.replace("{h}",String(l).padStart(3,"0")).replace("{d}",h)}this.audio.speak(a.map(l=>o[l])),this.now={key:t,who:n,text:r,left:a.reduce((l,h)=>l+o[h][1],0)+.35},this.wait=0}stop(){this.audio.hush(),this.now=null,this.wait=0}update(t){this.now?(this.now.left-=t)<=0&&(this.now=null,this.wait=.45):this.wait=Math.max(0,this.wait-t)}},Pr={won:[10,20,999],break:[9,2,16],vampire:[8,8,30],raid:[8,10,30],carrier_hit:[8,6,25],weapons:[8,8,999],bandits:[8,8,999],locked:[7,3,28],on_you:[7,4,40],escort_hit:[7,7,25],launch:[7,10,999],carrier_go:[6,25,999],hammer_go:[6,25,999],ghost_go:[6,12,999],ship_down:[6,9,14],raid_over:[5,8,30],rearm:[5,25,90],jam_now:[5,6,75],sky_clear:[4,12,150],radar_down:[4,5,22],splash:[4,5,12],lost_one:[4,7,35],jam_on:[3,5,70],heading:[2,6,20],ship_next:[1,5,30],help_wing:[1,5,30]},Ep=17,_h=class{constructor(t){this.S=t,this.voice=new wu(t.G.audio),this.queue=new Map,this.last={},this.t=this.quiet=0,this.focus=this.cleared=!1,this.up=0,this.was={out:0,splash:0,lost:0,sunk:0,jam:!1},this.said=[]}say(t,e){this.t-(this.last[t]??-1e9)>=Pr[t][2]&&!this.queue.has(t)&&this.queue.set(t,[this.t,e])}_speak(t,e){if(this.last[t]=this.t,this.quiet=0,this.said.push([Math.round(this.t),t]),!e)return this.voice.speak(t);let i=e(),n=this.S.flying?this.S.G.player.pos:this.S.G.base,r=i.x-n.x,a=i.z-n.z;this.voice.speak(t,(Math.atan2(r,-a)*57.296+360)%360,Math.hypot(r,a)/1e3)}update(t){this.t+=t,this.voice.update(t),this._watch();for(let[e,[i]]of this.queue)this.t-i>Pr[e][1]&&this.queue.delete(e);if(this.queue.size){let[e,[,i]]=[...this.queue].reduce((a,o)=>Pr[o[0]][0]>Pr[a[0]][0]?o:a),n=Pr[e][0],r=this.voice.now;(r?n>=8&&Pr[r.key][0]<=4:this.voice.wait<=0||n>=9)&&(this.queue.delete(e),this._speak(e,i))}else!this.voice.busy&&(this.quiet+=t)>Ep&&(this.quiet=Ep-5,this._picture())}_watch(){let t=this.S,e=t.G,i=e.player,n=this.was,[r,a]=t.radars(),o=t.ships.filter(d=>d.out&&d.c.radar).length,l=t.ships[0],h=t.sources().length>0;if(o>n.out&&this.say("radar_down"),n.out=o,t.splashes>n.splash&&this.say("splash"),n.splash=t.splashes,t.lost>n.lost&&this.say("lost_one"),n.lost=t.lost,t.sunk>n.sunk&&l.hp>0&&this.say("ship_down"),n.sunk=t.sunk,l.hp<=0){for(let d of[...this.queue.keys()])d!=="won"&&this.queue.delete(d);return this.say("won")}if(h&&!n.jam&&t.engaged&&this.say("jam_on"),n.jam=h,!t.engaged||(!this.cleared&&(r<=a>>1||o>=2)&&(this.cleared=!0,this.say("hammer_go")),!this.focus&&l.hp<l.maxHp*.55&&(this.focus=!0,this.say("carrier_go")),this.up=Math.max(this.up,e.jets.filter(d=>d.deck===void 0).length),this.up&&!e.jets.length&&this.say("sky_clear"),!t.flying))return;e.incoming?.some(d=>d.pos.distanceTo(i.pos)<14e3)&&this.say("break"),e.shipState==="LOCK"&&this.say("locked");let c=e.jets.find(d=>d.deck===void 0&&d.pilot.foe===i&&d.pos.distanceTo(i.pos)<16e3);c&&this.say("on_you",()=>c.pos),i.n.lrm+i.n.srm+i.n.asm<=0&&!e.trip.phase&&this.say("rearm"),e.key==="EA18G"&&t.jammer.ready&&!h&&i.pos.distanceTo(t.guide)<58e3&&this.say("jam_now")}_picture(){let t=this.S,e=t.G,i=e.player;if(!t.flying||e.trip.phase)return;if(!t.engaged)return this.say("heading",()=>t.guide);let n=e.jets.filter(r=>r.deck===void 0).sort((r,a)=>r.pos.distanceTo(i.pos)-a.pos.distanceTo(i.pos));if(n.length&&i.n.lrm+i.n.srm>0&&(i.n.asm<=0||Math.random()<.4))this.say("help_wing",()=>n[0].pos);else if(i.n.asm>0&&t.alive.length){let r=t.shipT||t.ships[0];this.say("ship_next",()=>r.pos)}}};var Jv=[6,14],Zv=[95,130],jv=4,Qv=58e3,t1=45,Tu=s=>Object.assign(s,{top:430,life:240,range:8e4,dmg:t1,name:"\u9DF9\u64CA-83",mesh:"ASM"}),vh=class extends _n{constructor(t,e,i,n,r,a,o){super(t),this.pos.set(e,0,-i),this.face(L(Math.sin(n),0,-Math.cos(n))),this.speed=0,this.len=r,this.k=r/155,this.hp=this.maxHp=a,this.name=o,this.isShip=this.big=this.own=!0}},Mh=class{constructor(t){this.S=t;let e=t.outward,i=Math.atan2(e.x,-e.z)+1.257;this.escorts=hs.map(n=>Object.assign(new vh(n.key,...n.at,i,n.len,n.hp,n.name),{beam:n.beam,deck:n.deck,guns:n.guns,full:n.full})),this.carrier=new vh("CARRIER",0,0,0,320,360,"\u6211\u65B9\u822A\u6BCD"),this.carrier.beam=19,this.carrier.deck=17,this.guns=new ls(t.G.world,null,this.escorts),this.guns.wear=(n,r)=>t.G.hurt(n,r,"CIWS"),this.guns.follow(),this.next=null,this.left=jv,this.live=[],this.hits=0}dispose(){this.guns.dispose()}get ships(){return[...this.escorts.filter(t=>t.hp>0),this.carrier]}firstHit(){let t=this.escorts[0];t.hp=Math.min(t.hp,t.maxHp*.55),t.burns?.length||(t.burns=[[-4,9,8]])}start(){let t=this.S,e=t.G,i=e.jets.filter(n=>n.deck===void 0&&n.hp>n.maxHp*.5&&!n.pilot.raid).sort((n,r)=>n.pos.distanceTo(e.base)-r.pos.distanceTo(e.base)).slice(0,2);if(!i.length)return!1;for(let n of i)n.pilot.raid={n:2,gap:X(0,.6)},n.maxHp=n.hp*=1.7;return t.awacs.say("raid",()=>i[0].pos),!0}way(t,e){let i=t.j,n=L().copy(this.S.G.base).sub(i.pos).setY(0),r=n.length();return n.divideScalar(r||1),n.y=et((4200-i.pos.y)/7e3,-.25,.25),r<Qv&&(t.raid.gap-=e)<=0&&i.f.dot(n)>.9&&(this.fire(i),t.raid.gap=1.1,--t.raid.n<=0&&(t.raid=null)),n}fire(t){let e=this.ships,i=Tu(this.S.G.fire(t,"SSM",e[Math.random()*(e.length-.2)|0],!1));i.speed=330,this.live.push(i),this.S.G.audio.at("asm_launch",t.pos),this.S.awacs.say("vampire")}update(t){let e=this.S,i=e.G,n=i.base;if(e.engaged&&this.left>0&&e.ships[0].hp>0&&(this.next??=X(...Jv),(this.next-=t)<=0&&(this.start()?(this.left--,this.next=X(...Zv)):this.next=8)),this.live.length){for(let r of this.live)!r.dead&&r.target.hp<=0&&(r.target=this.carrier);this.live=this.live.filter(r=>!r.dead&&r.hp>0),!this.live.length&&!i.jets.some(r=>r.pilot.raid)&&(this.hits||e.awacs.say("raid_over"),this.hits=0)}this.guns.follow();for(let r of this.guns.update(t,this.live.filter(a=>a.pos.distanceTo(n)<5e3),[],i.jets.filter(a=>a.pos.distanceTo(n)<5e3),(a,o)=>i.audio.at(a,o,.9)))r.hp=0,r.dead=1,i.world.blast(r.pos,.9)}hit(t,e){let i=this.S.G,n=Math.max(0,t.hp-e.dmg)/t.maxHp;this.hits++,this.S.awacs.say(t===this.carrier?"carrier_hit":"escort_hit"),i.say(n>0?`${t===this.carrier?"":"\u6211\u65B9"}${t.name}\u4E2D\u5F48\uFF0C\u5269 ${Math.round(n*100)}%`:`\u6211\u65B9${t.name}\u6C89\u6C92`,!0),t===this.carrier&&n<=0&&(i.world.blast(t.pos,4,!0),i.end(!1,"\u6211\u65B9\u822A\u6BCD\u88AB\u64CA\u6C89"))}};var Au=[3.306,.954,2.719],e1=[0,3.432,-2.826],i1=2.26,n1=9e3,Ru=4e3,s1=7600,r1=150,Rp=(s,t,e=0,i=0)=>s.setFromEuler(new Ze(e,-t,-i,"YXZ")),Ga=(s,t,e,i,n=L())=>{let r=Math.cos(s.chi),a=Math.sin(s.chi);return n.set(s.x+t*r+i*a,s.y+e,-(s.n-t*a+i*r))},a1={3:[[-23,10],[-31.5,108]],2:[[-5,102],[-7,203]]};function Cu(s,t){let[e,i]=a1[s];return{x:e[0],n:e[1],y:t,chi:Math.atan2(i[0]-e[0],i[1]-e[1]),len:Math.hypot(i[0]-e[0],i[1]-e[1])}}var Dr=class{constructor(t,e,i){this.world=t,this.mid=L().copy(e).setY(s1).addScaledVector(i,n1),this.g=new ee,this.props=[],this.t=0,t.scene.add(this.g),this.g.visible=!1;let n=async(a,o)=>{for(let l of await gi(a)){let h=new Vt(l.geo,l.mat);h.castShadow=l.kind!==2,o.add(h)}},r=a=>{let o=new ee;return o.position.set(a[0],a[1],-a[2]),this.g.add(o),o};n("E2D",this.g),n("E2DDOME",this.dome=r(e1));for(let a of[1,-1]){let o=r([a*Au[0],Au[1],Au[2]]);this.props.push(o),n("E2DPROP",o)}n("E2DGEAR",this.gear=r([0,0,0])),this.gear.visible=!1}orbit(t){let e=t*r1/Ru;return{p:L(Math.sin(e)*Ru,0,-Math.cos(e)*Ru).add(this.mid),chi:e+Math.PI/2}}show(t,e,i,n,r,a){let o=this.g;o.position.copy(t),Rp(o.quaternion,e,i,n),this.dome.rotation.y=-a*.63;for(let l of this.props)l.rotation.z=-a*23;this.gear.visible=r}station(t){let{p:e,chi:i}=this.orbit(t);this.g.visible=e.distanceTo(this.world.cam.position)<9e3,this.g.visible&&this.show(e,i,0,.209,!1,t)}dispose(){this.world.scene.remove(this.g)}},Lr=[["DECK",7,[[.7,"f_deck"]]],["AIR",5.5,[[.5,"f_air"]]],["SCOPE",8,[[1.2,"f_new"],[4.4,"f_group"]]],["FLEET",6.5,[[.5,"f_fleet"]]],["J15",7,[[.6,"f_j15"]]],["VAMPIRE",5.5,[[.3,"f_vampire"]]],["IMPACT",8.5,[[.2,"f_brace"]]],["ALARM",7.5,[[1,"f_alarm"]]],["WING1",6,[[.5,"f_wing1"]]],["WING2",5.5,[[.5,"f_wing2"]]]],Va=290,Tp=[[0,0,0],[-27,-2,-24],[27,3,-24],[54,5,-48]],o1=2.2,Wa=2.6,Ap=2.4,Sh=class{constructor(t){this.G=t,this.S=t.strike,this.i=0,this.t=0,this.found=[],this.cat=Cu(2,t.site.y);let e=L().copy(this.S.guide).sub(t.base);this.bearing=Math.atan2(e.x,-e.z),this.km=Math.hypot(e.x,e.z)/1e3,this.heard=[],this.voice=this.S.awacs.voice,this.flight=[],this.ship=this.S.raid.escorts[0],this.way=L().copy(this.ship.pos).sub(this.S.guide).setY(0).normalize(),this.side=L(-this.way.z,0,this.way.x),this.jets=Tp.map(()=>{let i=new yn("J15");return i.gear=0,i}),this.fly(),this.enter()}get name(){return Lr[this.i][0]}get hidesPlayer(){return this.i<7}play(t,e=.8){let i=this.G.audio.play(t,e);i&&this.heard.push(i)}enter(){let t=this.name;this.cues=[...Lr[this.i][2]],this.line=null,this.flight=[],t==="DECK"?this.play("hawkeye"):t==="VAMPIRE"?this.flight=[[0,0],[-17,26],[-36,58],[15,82]].map(([e,i])=>this.missile(e,i-11500)):t==="IMPACT"?(this.flight=[this.missile(-34,-Va*3.5),this.missile(10,-Va*4.4)],this.flight[0].stops=!0):t==="ALARM"?this.play("klaxon"):t[0]==="W"&&(this.wing=this.S.nextToLaunch(),this.wing?.launch(t==="WING1"?3:2,this.S))}fly(){let t=this.t;this.jets.forEach((e,i)=>{let[n,r,a]=Tp[i],o=Math.sin(t*.9+i*1.7);e.pos.copy(this.G.base).setY(1500+r+.5*Math.cos(t*.7+i)).addScaledVector(this.way,a-47e3+245*t).addScaledVector(this.side,n+.6*o),Rp(e.q,Math.atan2(this.way.x,-this.way.z),0,.028*o),e.axes(),e.vd.copy(this.way),e.speed=480,e.burn=0})}missile(t,e){let i=Tu(new Ls("SSM",L().copy(this.ship.pos).setY(9).addScaledVector(this.way,e).addScaledVector(this.side,t),this.way,this.ship,!1));return i.q.setFromUnitVectors(L(0,0,-1),this.way),i.age=20,i.speed=Va,i}attack(t){let e=this.name,i=this.G,n=i.world;if(e==="J15")this.fly(),this.jets.forEach((r,a)=>{let o=this.flight[a]??=Object.assign(this.missile(0,0),{age:0,speed:245,fall:0});if(this.t<2.5+.42*a){o.pos.set(0,-1.45,1).applyQuaternion(r.q).add(r.pos);return}!o.age&&!(a&1)&&this.play("asm_launch",.9),o.age+=t,o.age<.55?o.fall=Math.min(26,o.fall+9.81*t):(o.fall*=Math.exp(-1.1*t),o.speed+=62*t),o.pos.addScaledVector(o.f,o.speed*t),o.pos.y-=o.fall*t});else for(let r of this.flight)r.age+=t,r.pos.addScaledVector(r.f,Va*t),i.fx.spray(r.pos,Va*t,r);for(let r of this.flight)if(r.age>.55&&(n.glow(L().copy(r.pos).addScaledVector(r.f,-2.4),.9,3.4,2,1,2.6),e==="J15"))for(let a=0;a<2;a++)n.puff(L().copy(r.pos).addScaledVector(r.f,-4-5*a),L(X(-1,1),X(-1,1),X(-1,1)),2.6,[.86,.87,.9],.42,.8,4.6);if(e==="IMPACT"){for(let r of this.S.raid.guns.update(t,this.flight,[],[],(a,o)=>i.audio.at(a,o,.9)))r.hp=1;this.flight=this.flight.filter(r=>{let a=L().copy(this.ship.pos).sub(r.pos).dot(r.f);return r.stops&&a<150?(n.blast(r.pos,1.1),this.play("blast_near_0",.7),!1):!r.stops&&a<9?(i.fx.hit(this.ship,r),this.play("ship_hit",1),this.struck=this.t,!1):!0})}}seenAt(t){let e=L().copy(t.pos).sub(this.G.base),i=(Math.atan2(e.x,-e.z)+6.2832)%6.2832;return(i+(i<.8?6.2832:0))/Ap+.1}update(t){for(this.t+=t,this.voice.update(t);this.cues.length&&this.t>=this.cues[0][0];)this.line=this.cues.shift()[1],this.voice.speak(this.line);if(this.attack(t),this.G.fx.update(t),this.name[0]==="W"){for(let e of this.S.wings)e.state==="LAUNCH"&&e.update(t,this.S);this.wing&&this.wing.run>1.5&&!this.wing.lit&&(this.wing.lit=!0,this.play("burner_light",1))}else this.name==="SCOPE"&&this.S.ships.forEach((e,i)=>{!this.found.some(n=>n.k===i)&&this.t>this.seenAt(e)&&(this.play("lock_seeking",.4),this.found.push({k:i,t:this.t}))});this.t>=Lr[this.i][1]&&(this.t=0,++this.i>=Lr.length?(this.i--,this.end()):this.enter())}end(){if(!this.done){this.done=!0;for(let t of this.heard)try{t.stop()}catch{}this.voice.stop(),this.flight=[],this.S.raid.guns.rounds=[],this.S.hawkeye.g.visible=!1,this.G.film=null,this.G.cut=.35,this.S.openingDone()}}get noise(){let t=this.name,e=this.wing;return t==="DECK"?[.35,0]:t==="AIR"?[.3,0]:t[0]==="W"&&e?[1,e.jet.burn*et(1.4-e.jet.pos.distanceTo(this.G.world.cam.position)/500,0,1)]:[0,0]}_e2d(){if(this.name==="AIR"){let o=this.S.hawkeye.orbit(this.t);return[o.p,o.chi,0,.209,!1]}let t=this.cat,e=Math.max(0,this.t-o1),i=2*t.len/Wa**2,n=Math.min(e,Wa),r=.5*i*n*n,a=0;if(e>Wa){let o=e-Wa;r+=i*n*o,a=2.2*o*o}return[Ga(t,0,i1+a,r),t.chi,.157*Le((e-Wa+.1)/1.4),0,!0]}camera(t){let e=this.name,i=this.t/Lr[this.i][1],n=this.G,r=n.site.y,a,o;if(e==="DECK")a=Ga(this.cat,-17,2.4,40),o=this._e2d()[0].add(L(0,.8,0));else if(e==="AIR"){let[l,h]=this._e2d(),c=h+(150-95*i)/57.3,d=30-5*i;a=L(Math.sin(c)*d,6.5-5*i,-Math.cos(c)*d).add(l),o=l.clone().add(L(0,.8,0))}else if(e==="SCOPE"||e==="FLEET"){let l=this.S.ships[0],h=l.f,c=L(-h.z,0,h.x);a=L().copy(l.pos).addScaledVector(h,330-70*i).addScaledVector(c,150-40*i).setY(34+16*i),o=L().copy(l.pos).addScaledVector(h,40).setY(22)}else if(e==="J15"){let l=this.jets[0].pos,h=Le((this.t-3)/2.5);a=L().copy(l).addScaledVector(this.way,62-26*i).addScaledVector(this.side,-30-4*i).add(L(0,9-11*i,0)),o=L().copy(l).addScaledVector(this.side,9).addScaledVector(this.way,24*h-16).add(L(0,-2.5*i,0))}else if(e==="VAMPIRE"){let l=this.flight[0].pos;a=L().copy(l).addScaledVector(this.way,12*i-30).addScaledVector(this.side,15+3*i).add(L(0,5-2*i,0)),o=L().copy(l).addScaledVector(this.way,34).add(L(0,.4,0))}else if(e==="IMPACT"){let l=this.ship.pos,h=this.struck===void 0?0:.8*Math.exp(-2.4*(this.t-this.struck));a=L().copy(l).addScaledVector(this.way,24*i-225).addScaledVector(this.side,112-10*i).add(L(h*Math.sin(this.t*47),17+9*i+h*Math.sin(this.t*39),0)),o=L().copy(l).addScaledVector(this.way,-20).add(L(0,14,0))}else if(e==="ALARM")a=L(-34+10*i,r+13-7.5*i,-(104+26*i)),o=L(9,r+5+3*(1-i),-40);else{let l=this.wing,h=l.cat,c=L().copy(l.jet.pos);e==="WING1"?(a=Ga(h,11.5,2.2,27),o=c.setY(c.y+.3)):(a=Ga(h,7.5,6.2,-23+6*i),o=c.add(L(Math.sin(h.chi)*6,1,-Math.cos(h.chi)*6)))}t.position.copy(a),t.up.set(0,1,0),t.lookAt(o),t.near=1,(Math.abs(t.fov-52)>.05||t.userData.n!==1)&&(t.fov=52,t.userData.n=1,t.updateProjectionMatrix())}scene(t,e){let i=this.S.hawkeye,n=this.name,r=this.cat,a=this.G.world;if(i.g.visible=this.i<2,this.i<2&&i.show(...this._e2d(),this.t),!(n!=="DECK"||!e)&&(e.put("CREW:yellow:"+(this.t>1.5?"point":"up"),r,-14.5,0,12,Math.PI/2),e.put("CREW:green:kneel",r,-13.4,0,6,Math.PI/2),this.t<4.6))for(let o=0;o<2;o++)Math.random()<t*45&&a.puff(Ga(r,X(-.4,.4),.1,X(0,16)),L(X(-1,1),1.6,X(-1,1)),1.7,[.9,.9,.92],.3,.4,2.8,0,.5)}draw(t){let e=t.x,{w:i,h:n,safe:r}=t,a=Math.max(38,n*.115),[o,l]=Lr[this.i];if(e.lineWidth=1,o==="SCOPE"&&this._scope(t),e.fillStyle="#000",e.fillRect(0,0,i,a),e.fillRect(0,n-a,i,a),this.line){let[c,d]=Eu[this.line],u=yh[c],f=n-a/2-r.b*.3,m=15;e.font=`700 ${m}px B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`;let _=e.measureText(u).width,p=e.measureText(d).width,g=(i-_-p-16)/2;t.text(u,g,f,m,"#ffc65c","left"),t.text(d,g+_+16,f,m,"#eef2f4","left")}let h=Math.max(1-this.t/.3,1-(l-this.t)/.25,0);h>0&&(e.fillStyle=`rgba(0,0,0,${Math.min(1,h)})`,e.fillRect(0,0,i,n))}_scope(t){let e=t.x,{w:i,h:n}=t,r=n*.335,a=i*.3,o=n*.5,l=this.S,h="#184a3a",c=(p,g)=>[a+Math.sin(p)*g,o-Math.cos(p)*g];e.fillStyle="#050e0f",e.fillRect(0,0,i,n),e.strokeStyle=h;for(let p of[1,2,3,4])e.beginPath(),e.arc(a,o,r*p/4,0,7),e.stroke();for(let p=0;p<360;p+=30){let g=p/57.296;t.line(...c(g,r*.96),...c(g,r)),t.text(String(p).padStart(3,"0"),...c(g,r+13),9,"#3c8c69","center",400)}let d=this.t*Ap;e.lineWidth=2;for(let p=0;p<34;p++){let g=1-p/34;e.strokeStyle=`rgba(52,220,126,${g*g})`,t.line(a,o,...c(d-p*.022,r))}e.fillStyle="#6ecdff",e.beginPath(),e.arc(a,o,3.5,0,7),e.fill();let u=i*.56,f=n*.2;t.text("AN/APY-9 \u6D77\u9762\u641C\u7D22",u,f,14,"#5af08c","left"),t.text("\u7BC4\u570D 100 \u516C\u91CC",u,f+18,11,"#3c8c69","left",400),f+=44;let m=this.G.base,_=L().copy(l.guide).sub(m);for(let{k:p,t:g}of this.found){let y=l.ships[p],E=L().copy(y.pos).sub(m).sub(_).multiplyScalar(2.6).add(_),w=a+E.x/1e5*r,T=o+E.z/1e5*r,v=this.t-g<.8,x=v?"#ffcd46":"#ff5c4e";e.fillStyle=e.strokeStyle=x,e.lineWidth=1.5,p?e.strokeRect(w-3,T-3,6,6):e.fillRect(w-3.5,T-3.5,7,7);let b=L().copy(y.pos).sub(m),C=Math.round((Math.atan2(b.x,-b.z)*57.296+360)%360);t.text(`${String(C).padStart(3,"0")}\u3000${Math.round(Math.hypot(b.x,b.z)/1e3)} \u516C\u91CC\u3000${y.kind==="CV17"||y.kind==="T901"?"\u5927\u578B\u8266":"\u4F5C\u6230\u8266"}`,u,f,12,v?"#ffcd46":"#eef2f4","left",400),f+=18}if(this.found.length){let p=l.course,g=a+_.x/1e5*r,y=o+_.z/1e5*r;e.strokeStyle="#ff5c4e",e.setLineDash([5,4]),t.line(g+p.x*20,y+p.z*20,g+p.x*r*.62,y+p.z*r*.62),e.setLineDash([])}this.found.length===7&&(this.t*3|0)%2&&(e.strokeStyle="#ffcd46",e.beginPath(),e.arc(a+_.x/1e5*r,o+_.z/1e5*r,18,0,7),e.stroke())}};var Bu=(s,t,e)=>{if(s<=t[0])return e[0];for(let i=1;i<t.length;i++)if(s<t[i])return e[i-1]+(e[i]-e[i-1])*(s-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},aE=L(0,1,0),tn=L(),wh=L(),Sn=(s,t=L())=>t.copy(s).setY(0).normalize(),Eh=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),l1=22e-9,h1=25,c1=35,u1=9e4,Th=class{constructor(){this.left=this.cool=0}get active(){return this.left>0}get ready(){return this.left<=0&&this.cool<=0}start(){return this.ready?(this.left=h1,!0):!1}update(t){this.left>0?(this.left-=t,this.left<=0&&(this.left=0,this.cool=c1)):this.cool=Math.max(0,this.cool-t)}};function Lu(s,t,e){let i=0;if(!e.length)return 0;let n=tn.copy(t).sub(s).normalize();for(let r of e){let a=wh.copy(r).sub(s),o=a.length()||1,l=Math.max(4e3,o),h=Math.acos(et(a.dot(n)/o,-1,1))*57.3;i+=l1*Bu(h,[12,35],[1,.06])/(l*l)}return i}var Du=(s,t)=>t<=0||s<=0?s:(1/s**4+t)**-.25,Cp={CV17:{name:"\u5C71\u6771\u8266",model:"SHANDONG",len:305,deck:18,hp:1050,radar:52e3,sam:9e3,rails:1,stock:30,guns:Rr("SHANDONG",305)},T055:{name:"055",model:"DESTROYER",len:180,deck:9.5,hp:330,radar:62e3,sam:45e3,rails:3,stock:48,guns:Rr("DESTROYER",180)},T052D:{name:"052D",model:"DESTROYER",len:157,deck:8.5,hp:260,radar:54e3,sam:38e3,rails:2,stock:32,guns:Rr("DESTROYER",157)},T054A:{name:"054A",model:"FRIGATE",len:134,deck:7.5,hp:210,radar:4e4,sam:22e3,rails:1,stock:24,guns:Rr("FRIGATE",134)},T901:{name:"901 \u88DC\u7D66\u8266",model:"SHIP901",len:241,deck:14,hp:420,radar:0,sam:0,rails:0,stock:0,guns:Rr("SHIP901",241)}},Ip=[["CV17",0,0],["T055",250,2500],["T052D",-2500,900],["T052D",2650,700],["T054A",-1900,-2100],["T054A",2050,-2300],["T901",350,-1650]],d1=88e3,Up=30,Pp={ASM:[9500,.33],JSOW:[13e3,.33],HARM:[13e3,.26]},f1=.45,Lp=4,Dp=5,ks={ASM:1,JSOW:1,HARM:1},Nu=class extends _n{constructor(t,e){super(Cp[t].model);let i=this.c=Cp[t];this.kind=t,this.name=i.name+(e?` ${e} \u865F`:""),this.hp=this.maxHp=i.hp,this.k=i.len/155,this.len=i.len,this.isShip=this.big=!0,this.stock=i.stock,this.out=!i.radar,this.tracks=new Map,this.idle=new Os,this.reload=X(0,3),this.gap=X(2,6),this.jam=0,this.speed=Up}get radar(){return this.tracks.get(this.player)||this.idle}reach(t,e,i){if(this.out)return 0;let n=Math.max(1,t.pos.y),r=this.c.radar*ph(t,e)*Bu(n,[25,60,150,450],[.22,.34,.62,1]),a=Du(r,Lu(this.pos,t.pos,i));return this.jam=Math.max(this.jam,1-a/Math.max(1,r)),Math.min(a,4120*(Math.sqrt(28)+Math.sqrt(n)))}look(t,e,i,n,r,a){this.player=i,this.jam=0;for(let o of this.tracks.keys())e.includes(o)||this.tracks.delete(o);for(let o of e){let l=this.tracks.get(o);l||this.tracks.set(o,l=new Os),l.jam=Math.max(0,l.jam-t);let h=o.pos.distanceTo(this.pos),c=this.reach(o,o===i?n:0,a),d=h<c&&o.speed>120&&Math.abs(tn.copy(o.pos).sub(this.pos).dot(o.vd))/(h||1)<.3;if(d&&l.k>=.35&&!l.jam&&r.some(u=>u.chaff&&u.life>0&&u.pos.distanceTo(o.pos)<420)&&(l.jam=5,l.k=Math.min(l.k,.175)),h<c&&!l.jam){let u=h<this.c.sam*1.08?1:.92,f=(.45+1.1*(1-h/c))/8*(d?.45:1);l.k=l.k<=u?Math.min(u,l.k+f*t):Math.max(u,l.k-t/5)}else l.k=Math.max(0,l.k-t/5);l.held=l.k>=1?l.held+t:0}}},Fu=class{constructor(t,e,i){this.ship=t,this.T=e,this.chance=i,this.kind="SHIPSAM",this.pos=t.pos.clone().setY(t.c.deck+3),this.f=tn.copy(e.pos).sub(this.pos).normalize().clone(),this.f.set(this.f.x*.35,1,this.f.z*.35).normalize(),this.speed=120,this.age=0,this.q=new re}step(t){this.age+=t;let e=this.T;if(e.hp<=0||e.dead||this.age>22)return!1;this.speed=Math.min(1500,this.speed+900*t);let i=tn.copy(e.pos).sub(this.pos),n=i.length();return n<this.speed*t+28?Math.random()<this.chance:(i.addScaledVector(e.f,e.speed*Math.min(8,n/(this.speed+e.speed))).normalize(),this.f.lerp(i,Math.min(1,t*(this.age<1?1.2:5))).normalize(),this.pos.addScaledVector(this.f,this.speed*t),this.q.setFromUnitVectors(wh.set(0,0,-1),this.f),null)}},Op={SEAD:["\u58D3\u5236",[["EA18G","SEAD"],["EA18G","SEAD"],["EA18G","SEAD"],["F35","AIR"],["F18","AIR"]]],SEA:["\u53CD\u8266",[["F18","SEA"],["F18","SEA"],["F18","SEA"],["F35","SEA"],["F35","SEA"]]]},p1={SEAD:"\u58D3\u5236\u96F7\u9054",AIR:"\u5236\u7A7A",SEA:"\u53CD\u8266"},m1=68e3,g1=54e3,x1=36e3,_1=3.2,Iu=1.5,bh=2.3,Np=5.5,y1=s=>s==="SEA"?"SEA":"SEAD",Xa=[[0,0,0],[42,-4,-38],[-42,-4,-38],[84,-8,-76],[-84,-8,-76]],v1=[-135,12,185],Pu=500,M1=175,S1=24,b1={EA18G:43e3,F35:4e4,F18:46e3},w1={SEAD:24e3,SEA:15e3,AIR:52e3},Fp=62e3,Uu=(s,t,e,i)=>{let n=new yn(s);return n.pos.copy(t),n.face(Sn(e)),n.speed=i,n.thr=.72,n.gear=0,n};function cs(s,t,e,i,n=.6,r=!1){let a=tn.copy(t).normalize().clone(),o=1.5,l=s.pos.y;(l<260+Math.max(0,-s.vd.y)*900||l-s.pullOut(3.5)<260)&&(a.y=Math.max(a.y,.45),a.normalize(),o=3,n=1),l>10500&&(a.y=Math.min(a.y,-.1)),s.thr=et(s.trim+(e-s.speed)*.0035,.12,1),s.abCmd=r||e-s.speed>130,s.speed>e+60&&(s.abCmd=!1),s.steer(a.normalize(),o,i,n),s.physics(i),s.pos.y=Math.max(20,s.pos.y)}var Ou=class{constructor(t,e,i,n,r,a=e){this.kind=t,this.role=e,this.task=a,this.num=i,this.name=`${Op[e][0]} ${i} \u865F`,this.jam=t==="EA18G"?new Th:null,this.state="FORM",this.timer=0,this.wait=X(0,.5),this.ship=null,this.gap=X(.5,2),this.side=Qe([-1,1]),this.owed=0,this.take(Uu(t,n,r,Pu))}take(t){this.jet=t;let e=Fs(this.kind,this.task);t.wing=this,t.name=this.name,t.arm=e.arm,t.n={srm:e.srm,lrm:e.lrm,asm:e.asm,gun:this.kind==="EA18G"?0:500,flare:12,chaff:12},t.max={...t.n},t.hp=t.maxHp=M1,this.pilot=new Ds(t),this.pilot.blue=!0,this.pilot.foe=null}get alive(){return this.jet.hp>0}get airborne(){return this.alive&&!["DECK","WAIT","LAUNCH"].includes(this.state)}get shown(){return this.alive&&this.state!=="DECK"&&this.state!=="WAIT"}threat(t){let e=null,i=9500;for(let n of t.missiles)if(n.target===this.jet&&!n.friend&&!n.mine&&!n.lost){let r=n.pos.distanceTo(this.jet.pos);r<i&&(i=r,e=n)}return[e,i]}bandit(t){let e=this.jet,i=w1[this.task]*(this.kind==="EA18G"?.55:1);if(e.n.lrm+e.n.srm<=0)return null;let n=null,r=1e9;for(let a of t.G.jets){if(a.hp<=0||a.deck!==void 0)continue;let o=a.pos.distanceTo(e.pos),l=this.task==="AIR"&&a.pilot.raid;if(o<(l?8e4:i)){let h=o-(l?4e4:0)+7e3*t.wings.filter(c=>c!==this&&c.pilot.foe===a).length;h<r&&(r=h,n=a)}}return n}pickShip(t){let e=this.jet,i=null,n=-1e9;for(let r of t.alive){let a=t.G.missiles.filter(h=>h.target===r&&ks[h.kind]),o=r.pos.distanceTo(e.pos),l;if(e.arm==="HARM"){if(r.out)continue;l={T055:1.6,T052D:1.3,T054A:.8,CV17:.7}[r.kind]-.75*a.filter(h=>h.kind==="HARM").length}else{let h=a.reduce((c,d)=>c+d.dmg,0)*.45;if(h>r.hp*1.3)continue;l={CV17:1.5,T055:.75,T052D:.7,T054A:.6,T901:.45}[r.kind]+(r.out?.35:0)-.8*h/r.maxHp,t.awacs.focus?l+=r.kind==="CV17":this.num%2&&r.kind==="CV17"&&t.radars()[0]>2&&(l-=.9)}l-=o/6e4,l>n&&(n=l,i=r)}return i}done(){let t=this.jet;return t.hp<t.maxHp*.45||t.n.asm<=0&&(this.task==="SEA"||t.n.lrm+t.n.srm<=0)}update(t,e){let i=e.G,n=this.jet,r=this.pilot;if(this.jam?.update(t),this.state==="WAIT")return;if(this.state==="LAUNCH")return this.stroke(t,e);if(this.state==="DECK"){(this.timer-=t)<=0&&this.relaunch(e);return}n.cooldown(t),this.gap-=t,(this.wait-=t)<=0?(this.wait=X(.35,.6),this.tick=!0,this.jam&&e.engaged&&this.useJam(e),this.state!=="RTB"&&this.done()&&(this.state="RTB",e.radio(`${this.name}\uFF1A${n.hp<n.maxHp*.45?"\u53D7\u640D":"\u5F48\u85E5\u7528\u5B8C"}\uFF0C\u8FD4\u822A`)),r.foe=this.state==="RTB"||!e.engaged?null:this.bandit(e),r.foe||(r.lockT=0)):this.tick=!1;let[a,o]=this.threat(i);if(!e.engaged&&!a)return this.approach(t,e);if(this.vel=null,a&&(o<6500||!r.foe))return this.evade(a,o,t,i);if(r.foe?.hp>0){this.state="FIGHT";let l=n.n.lrm+n.n.srm;r.update(i,t),n.n.lrm+n.n.srm<l&&e.radio(`${this.name}\uFF1A\u767C\u5C04\u7A7A\u5C0D\u7A7A\u98DB\u5F48`);return}if(this.state==="RTB")return this.home(t,e);this.work(t,e)}evade(t,e,i,n){this.state!=="RTB"&&(this.state="EVADE");let r=this.jet,a=tn.copy(r.pos).sub(t.pos),o=L(a.z,0,-a.x).multiplyScalar(this.side);if(o.dot(r.f)<0&&(o.negate(),this.side*=-1),o.normalize(),o.y=r.pos.y>1500?-.22:0,e<2600&&r.ready("cm")){let l=t.kind==="SRM"?"flare":"chaff";r.n[l]>0&&(r.n[l]--,r.cd.cm=.9,n.decoy(r,l==="chaff"))}cs(r,o,640,i,1,e<5e3)}useJam(t){if(!this.jam.ready||t.sources().length)return;let e=1e9,i=!1;for(let n of t.alive){n.out||(e=Math.min(e,n.pos.distanceTo(this.jet.pos)));for(let r of n.tracks.values())r.k>.2&&(i=!0)}e<62e3&&(e<52e3||i)&&(this.jam.start(),t.radio(`${this.name}\uFF1A\u96FB\u6230\u5E72\u64FE\u958B\u555F`),t.G.audio.at("jammer",this.jet.pos))}launch(t,e){this.cat=Cu(t,e.G.site.y),this.state="LAUNCH",this.run=0,this.stroke(0,e)}stroke(t,e){let i=this.cat,n=this.jet,r=L(Math.sin(i.chi),0,-Math.cos(i.chi)),a=2*i.len/bh**2;this.run+=t;let o=this.run-Iu-bh,l=Math.max(0,this.run-Iu),h=0;if(n.thr=1,n.ab=!1,n.burn=et((this.run-Iu+.8)*3,0,1),o<0)n.pos.set(i.x,i.y+3,-i.n).addScaledVector(r,.5*a*l*l),n.speed=Math.max(20,a*l),n.gear=1;else{let c=Math.min(1,o/Np),d=Math.min(1,o/1.6);h=.192*d*d*(3-2*d),n.speed=a*bh+(300-a*bh)*c*c*(3-2*c),n.pos.addScaledVector(L(r.x*Math.cos(h*.8),Math.sin(h*.8),r.z*Math.cos(h*.8)),n.speed*t),n.gear=et(1-(o-.5)/2.8,0,1)}n.face(L(r.x*Math.cos(h),Math.sin(h),r.z*Math.cos(h))),o>Np&&(this.state="FORM",n.gear=0,n.speed=300)}inTheAir(t,e){this.launch(3,t);let i=this.cat,n=this.jet,r=L(Math.sin(i.chi),0,-Math.cos(i.chi));n.pos.set(i.x,i.y+e*.22,-i.n).addScaledVector(r,e),n.face(r),n.speed=380,n.gear=n.burn=0,this.state="FORM"}approach(t,e){this.state="FORM";let[i,n]=e.leader(this),r=this.jet;if(i)return this.keepPlace(i,n,t);this.vel=null;let a=L().copy(r.pos).sub(e.G.base).setY(0),o=a.length();a.divideScalar(o||1);let l=L(-a.z,0,a.x).addScaledVector(a,-et((o-4200)/1800,-1,1));l.y=et((1500+110*this.num+(this.role==="SEA"?600:0)-r.pos.y)/2500,-.3,.35),cs(r,l,380,t,.55)}keepPlace(t,e,i){let n=this.jet,r=L().copy(t.vd).multiplyScalar(t.speed*(t.scale??1)),a=Math.hypot(r.x,r.z)>40?Sn(r):this.lead?.clone()||Sn(t.f);this.lead=(this.lead||a.clone()).lerp(a,Math.min(1,i*1.6)).normalize();let o=this.lead,l=L(-o.z,0,o.x);this.age=(this.age??X(0,60))+i;let h=L().copy(t.pos).addScaledVector(l,e[0]+Math.sin(this.age*.43)*1.6).addScaledVector(o,e[2]);h.y=Math.max(160+8*this.num,h.y+e[1]+Math.sin(this.age*.61+this.num)*1.3),this.vel||(this.vel=L().copy(n.vd).multiplyScalar(n.speed),this.push=L());let c=h.sub(n.pos),d=c.length(),u=Math.min(.55*d,Math.sqrt(32*d),340),f=L().copy(r).addScaledVector(c,u/(d||1)).sub(this.vel).divideScalar(.8);f.clampLength(0,48),this.push.lerp(f,Math.min(1,i*5)),this.vel.addScaledVector(this.push,i);let m=et(this.vel.length(),190,940);this.vel.setLength(m);let _=L().copy(this.vel).divideScalar(m),p=L().copy(this.push).addScaledVector(_,-this.push.dot(_));p.y+=d<60?22:13,p.normalize(),p.lerpVectors(n.u,p,Math.min(1,i*2.2)).normalize();let g=L().crossVectors(_,p).normalize(),y=L().crossVectors(g,_).multiplyScalar(.035).add(_).normalize();p.crossVectors(g,y),n.pos.addScaledVector(this.vel,i),n.q.setFromRotationMatrix(new ne().makeBasis(g,p,y.negate())),n.axes(),n.vd.copy(_),n.speed=m,n.scale=1;let E=this.push.dot(_);n.thr=et(.7+E*.016,.35,1),n.ab=E>26||m>640,n.burn+=((n.ab?1:0)-n.burn)*Math.min(1,i*3),n.gear=0}follow(t,e,i){let n=this.jet,r=Sn(t.vd),a=L(-r.z,0,r.x),o=L().copy(t.pos).addScaledVector(a,e[0]).addScaledVector(r,e[2]);o.y=Math.max(220,o.y+e[1]);let l=o.sub(n.pos),h=l.dot(r),c=l.length(),d=l.addScaledVector(t.vd,c<6e3?Math.max(700,t.speed*2.2):t.speed*Math.min(12,c/700));cs(n,d,Math.max(280,t.speed+et(h*.3,-140,260)),i,.7,h>900)}get height(){return{EA18G:7600,F35:this.task==="SEA"?7200:7800,F18:6200}[this.kind]+90*this.num}work(t,e){let i=e.G,n=this.jet,r=Eh(e.guide,n.pos),[a,o]=e.leader(this),l=a===i.player&&a,h=e.order==="HOLD"&&l;this.ship&&(this.ship.hp<=0||n.arm==="HARM"&&this.ship.out)&&(this.ship=null),n.n.asm>0&&this.tick&&(!this.ship||Math.random()<.25)&&(this.ship=this.pickShip(e));let c=this.ship;if(c&&n.n.asm>0&&!h){let d=c.pos.distanceTo(n.pos),u=vn(n)*.9;if(d<u+16e3&&(this.task==="SEAD"||e.go())){this.state="ATTACK";let f=L().copy(c.pos).sub(n.pos).normalize(),m=d<u&&this.gap<=0&&n.f.dot(f)>.88;cs(n,L(f.x,(this.height-n.pos.y)/9e3,f.z),560,t,.75),m&&(this.gap=this.task==="SEA"?X(1.3,2):X(3,5),n.n.asm--,e.arm(i.fire(n,n.arm,c,!1),this),e.radio(`${this.name}\uFF1A${ti[n.arm]} \u767C\u5C04\uFF0C\u76EE\u6A19${c.name}`));return}}if(h)return this.state="FORM",this.follow(a,o,t);this.station(t,e,r)}station(t,e,i){let n=this.jet,r=Sn(L().copy(e.guide).sub(n.pos)),a=b1[this.kind],o,l;if(i>a+7e3)this.state="FORM",o=r,l=Pu+(this.role==="SEAD"?40:0);else{this.state="HOLD",l=Pu-40,o=L(-r.z,0,r.x).multiplyScalar(this.side).addScaledVector(r,et((i-a)/5e3,-1,1));let h=Sn(L().copy(e.G.base).sub(e.guide));-r.dot(h)<.8&&o.dot(h)<0&&(this.side*=-1)}o.y=et((this.height-n.pos.y)/6e3,-.35,.35),cs(n,o,l,t,.5)}home(t,e){let i=this.jet,n=L().copy(e.G.base).sub(i.pos).setY(0),r=n.length();if(r<3500){this.state="DECK",this.timer=S1,this.ship=null,this.pilot.foe=null;return}n.normalize(),n.y=et(((r>26e3?5200:Math.max(350,r*.16))-i.pos.y)/6e3,-.3,.3),cs(i,n,620,t,.6,i.fuel>6&&r>4e4)}relaunch(t){let e=t.G.site,i=L(Math.sin(e.launchChi),0,-Math.cos(e.launchChi));this.take(Uu(this.kind,L(e.launch[0],120,-e.launch[1]).addScaledVector(i,420),i,300)),this.state="FORM",t.radio(`${this.name}\uFF1A\u518D\u6B21\u5347\u7A7A`)}},E1=5.2,T1=[60,80,100,120,140,152],A1=[16.7,17.2,18.1,19.5,22.9,25],ku=class extends Ds{constructor(t,e){super(t),this.S=e,this.re=X(0,2),this.foe=null,this.owed=0,this.side=Qe([-1,1])}update(t,e){let i=this.j,n=this.S;if(i.deck!==void 0)return this.jump(e);if(this.owed+=e,this.owed<.031&&i.pos.distanceTo(t.player.pos)>3500)return;if(e=this.owed,this.owed=0,this.locking=!1,this.raid)return this.foe=null,i.cooldown(e),cs(i,n.raid.way(this,e),600,e,.7,i.speed<560);let r=n.blue();if(((this.re-=e)<=0||this.foe&&!r.includes(this.foe))&&(this.re=X(2,3.5),this.foe=this.choose(r)),!this.foe)return i.cooldown(e),this.patrol(e);let a=Lu(i.pos,this.foe.pos,n.sources());this.sight=Du(Fp,a),this.dull=a>0?.5:1,super.update(t,e),this.foe!==t.player&&(this.locking=!1)}choose(t){let e=this.S,i=this.j,n=e.sources(),r=null,a=1e9;for(let o of t){let l=o.pos.distanceTo(i.pos),h=e.alive.some(d=>!d.out&&d.tracks.get(o)?.k>.35);if(Eh(o.pos,e.guide)>58e3||l>Du(Fp,Lu(i.pos,o.pos,n))*ph(o)&&!h&&l>9e3)continue;let c=l+9e3*e.G.jets.filter(d=>d!==i&&d.pilot.foe===o).length;c<a&&(a=c,r=o)}return r}patrol(t){let e=this.S,i=this.j,n=Sn(L().copy(e.G.base).sub(e.guide));(!this.leg||Eh(this.post,i.pos)<2500)&&(this.side*=-1,this.leg=L(-n.z,0,n.x).multiplyScalar(this.side*X(5e3,11e3)).addScaledVector(n,X(11e3,17e3))),this.post=L().copy(e.guide).add(this.leg);let r=Sn(tn.copy(this.post).sub(i.pos));r.y=et((6800-i.pos.y)/6e3,-.3,.3),cs(i,r,470,t,.45)}jump(t){let e=this.S.ships[0],i=this.j,n=152.5;i.deck+=t;let r=Math.min(1,i.deck/E1),a=n*.28+n*.72*r**2.2,o=.244*Math.min(1,1.15*Math.max(0,(a-n*.72)/(n*.28))),l=e.f;i.pos.copy(e.pos).addScaledVector(l,a),i.pos.y=5.4+Bu(a,T1,A1),i.face(L(l.x*Math.cos(o),Math.sin(o),l.z*Math.cos(o))),i.speed=20+170*r,i.thr=1,i.ab=!0,i.burn=1,i.gear=1,(r>=1||e.hp<=0)&&(delete i.deck,i.speed=260,i.abCmd=!0,i.gear=0)}},Ah=class{constructor(t){this.G=t,this.role=y1(t.role),this.jammer=new Th,this.order="ATTACK",this.clock=0,this.harmAt=null,this.waited=0,this.log=[],this.think=0,this.sams=[],this.shipT=null,this.kills=this.lost=this.sunk=this.flightKills=0,this.launchIn=0,this.onDeck=Dp+Lp,this.phase="INBOUND",this.nextLaunch=2,this.wonAt=null,this.stats={shot:0,stopped:0,guns:0,fired:0,hit:0};let e=X(-.42,.42),i=this.outward=L(Math.sin(e),0,-Math.cos(e)),n=L(-i.z,0,i.x),r=e+Math.PI+X(-.12,.12);this.guide=L().copy(t.base).setY(0).addScaledVector(i,d1),this.course=L(Math.sin(r),0,-Math.cos(r));let a={};this.ships=Ip.map(([o,l,h])=>{a[o]=(a[o]||0)+1;let c=new Nu(o,Ip.filter(d=>d[0]===o).length>1?a[o]:0);return c.at=[l,h],c.face(this.course),c}),this.place(0),t.ships=[...this.ships],this.guns=new ls(t.world,this.ships),this.guns.craft=o=>t.crafts.get(o),this.guns.wear=(o,l)=>{(o!==t.player||!t.playerSafe)&&t.hurt(o,l,"CIWS")},this.guns.follow(),this.wings=[];for(let o of["SEAD","SEA"]){let l=[...Op[o][1]],h=o===this.role;h&&l.splice(l.findIndex(c=>c[0]===t.key&&c[1]===t.role),1),l.forEach(([c,d],u)=>{let f=new Ou(c,o,u+(h?2:1),t.base,i,d);f.state="WAIT",this.wings.push(f)})}this.hawkeye=new Dr(t.world,t.base,i),this.splashes=0,this.raid=new Mh(this),this.awacs=new _h(this)}dispose(){this.guns.dispose(),this.hawkeye.dispose(),this.raid.dispose(),this.awacs.voice.stop()}get engaged(){return this.phase==="ENGAGED"}nextToLaunch(){return this.wings.filter(t=>t.alive&&t.state==="WAIT").sort((t,e)=>t.num-e.num||(t.role!==this.role)-(e.role!==this.role))[0]}openingDone(){for(let e of this.wings)e.state==="LAUNCH"&&e.inTheAir(this,1100+300*e.num);let t=3600;for(;this.wings.filter(e=>e.airborne).length<4;)this.nextToLaunch().inTheAir(this,t),t-=900;this.clock=0,this.log=[],this.G.say("\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u5F48\u5C04\u8D77\u98DB"),this.raid.firstHit(),this.awacs.say("launch")}advance(t){let e=this.G,i=e.player;if((this.nextLaunch-=t)<=0){let o=this.nextToLaunch();o?(this.bow=!this.bow&&e.trip.phase!=="READY"&&!e.trip.computer,o.launch(this.bow?2:3,this),this.nextLaunch=_1,e.audio.at("burner_light",o.jet.pos)):this.nextLaunch=1}if(this.engaged)return;let n=this.blueAll(),r=Math.min(1e9,...n.map(o=>Eh(o.pos,this.guide)));this.phase==="INBOUND"&&r<m1&&(this.phase="BANDITS",this.awacs.say("bandits"));let a=Math.min(1e9,...e.jets.filter(o=>o.deck===void 0).flatMap(o=>n.map(l=>o.pos.distanceTo(l.pos))));if(r<g1||a<x1||e.missiles.some(o=>ks[o.kind])){this.phase="ENGAGED";for(let o of["SEAD","AIR","SEA"]){let l=this.wings.filter(h=>h.task===o&&h.alive);l.length&&this.radio(`${p1[o]}\uFF1A${l.map(h=>h.name.replace(/ (\d) 號/,"$1")).join("\u3001")}`)}e.say("\u81EA\u7531\u63A5\u6230\uFF0C\u968A\u53CB\u6703\u81EA\u884C\u653B\u64CA"),this.awacs.say("weapons"),this.awacs.say("ghost_go")}}blueAll(){let t=this.G;return[...this.flying?[t.player]:[],...this.wings.filter(e=>e.airborne).map(e=>e.jet)]}airStart(t,e,i,n){t.pos.copy(e),t.face(Sn(i)),t.speed=n,t.scale=1,t.gear=0,this.G.trip.phase=null,this.G.setThrottle(.78)}addJ15(t,e,i,n="J15"){let r=Uu(n,t,e,i),a=Ci[n];return r.name=Ns[n],r.hp=r.maxHp=100,r.n={srm:a.srm,lrm:a.lrm,asm:0,gun:150,flare:8,chaff:8},r.pilot=new ku(r,this),this.G.jets.push(r),r}place(t){this.guide.addScaledVector(this.course,Up*t);let e=this.course;for(let i of this.ships)i.hp>0&&i.pos.copy(this.guide).addScaledVector(tn.set(-e.z,0,e.x),i.at[0]).addScaledVector(e,i.at[1]).setY(0)}get alive(){return this.ships.filter(t=>t.hp>0)}get flying(){let t=this.G;return!t.dead&&!this.taking&&t.player.hp>0&&!t.trip.ground}blue(){let t=this.G;return[...this.flying&&!t.playerSafe?[t.player]:[],...this.wings.filter(e=>e.airborne).map(e=>e.jet)]}radars(){let t=this.ships.filter(e=>e.c.radar);return[t.filter(e=>e.hp>0&&!e.out).length,t.length]}jamming(){return this.jammer.active&&this.G.key==="EA18G"&&this.flying}sources(){let t=this.wings.filter(e=>e.jam?.active&&e.airborne).map(e=>e.jet.pos);return this.jamming()&&t.push(this.G.player.pos),t.filter(e=>e.distanceTo(this.guide)<u1)}leader(t){if(!this.engaged){let r=Xa[Math.min(4,t.num-1)],a=this.G.trip;return!this.flying||a.phase?[null,Xa[0]]:[this.G.player,t.role===this.role?r:r.map((o,l)=>o+v1[l])]}let e=this.wings.filter(r=>r.role===t.role&&r.airborne&&r.state!=="RTB"),i=Math.max(0,e.indexOf(t)),n=this.G.player;return t.role===this.role&&this.flying&&!this.G.trip.computer&&(this.order==="HOLD"||n.pos.distanceTo(t.jet.pos)<3e4&&n.vd.dot(Sn(tn.copy(this.guide).sub(n.pos),wh))>-.15)?[n,Xa[Math.min(4,i+1)]]:i?[e[0].jet,Xa[Math.min(4,i)]]:[null,Xa[0]]}go(){return this.awacs.cleared||this.harmAt!==null&&this.clock>this.harmAt+12||this.waited>40}radio(t){this.log=[...this.log,[this.clock,t]].slice(-4)}arm(t,e){t.friend=!t.mine,t.by=e,t.kind==="HARM"&&this.harmAt===null&&(this.harmAt=this.clock),this.stats.fired++}jam(){let t=this.G;if(t.key==="EA18G"){if(!this.flying)return t.say("\u5347\u7A7A\u5F8C\u624D\u80FD\u5E72\u64FE");this.jammer.start()?(t.say("\u96FB\u6230\u5E72\u64FE\u958B\u555F\uFF0C\u6575\u65B9\u96F7\u9054\u8DDD\u96E2\u7E2E\u77ED"),t.audio.play("jammer",.8)):t.say(this.jammer.active?"\u5E72\u64FE\u9032\u884C\u4E2D":`\u593E\u8259\u51B7\u537B\u4E2D\uFF0C\u5269 ${Math.ceil(this.jammer.cool)} \u79D2`)}}toggle(){this.order=this.order==="HOLD"?"ATTACK":"HOLD",this.G.say(this.order==="HOLD"?this.engaged?"\u968A\u53CB\uFF1A\u4FDD\u6301\u7DE8\u968A\uFF0C\u66AB\u4E0D\u653B\u64CA":"\u63A5\u6230\u5F8C\uFF0C\u4F60\u7684\u7DE8\u968A\u6703\u7E7C\u7E8C\u8DDF\u8457\u4F60":this.engaged?"\u968A\u53CB\uFF1A\u53EF\u4EE5\u653B\u64CA":"\u63A5\u6230\u5F8C\uFF0C\u968A\u53CB\u6703\u81EA\u884C\u653B\u64CA")}choices(){let t=this.G.player;return this.ships.filter(e=>e.hp>0&&!(t.arm==="HARM"&&e.out)&&e.pos.distanceTo(t.pos)<9e4)}next(){let t=this.choices();if(!t.length)return this.G.say("\u9644\u8FD1\u6C92\u6709\u6575\u8266");this.shipT=t[(t.indexOf(this.shipT)+1)%t.length],this.G.say(`\u653B\u64CA\u76EE\u6A19\uFF1A${this.shipT.name}`)}update(t){let e=this.G,i=new Map(this.alive.map(c=>[c,c.radar.state]));this.clock+=t,this.jammer.update(t),this.place(t),this.advance(t),this.raid.update(t),this.awacs.update(t),this.think+=t;let n=this.blue(),r=this.sources();if(this.think>=.125){for(let c of this.alive)c.look(this.think,n,e.player,e.bayK||0,e.decoys,r);this.think=0}this.defend(t),this.shoot(t,n),this.guns.follow();let a=e.missiles.filter(c=>ks[c.kind]&&(c.mine||c.friend)),o=this.ships[0].pos;for(let c of this.guns.update(t,a.filter(d=>d.pos.distanceTo(o)<7e3),[],n.filter(d=>d.pos.distanceTo(o)<7e3),(d,u)=>e.audio.at(d,u,.9)))this.stats.guns++,this.stopped(c,!0);let l=null;for(let c of this.alive){let d=c.radar;(!l||d.k>l.k)&&(l=d),d.state==="LOCK"&&i.get(c)!=="LOCK"&&this.flying&&e.audio.play("enemy_lock",.6)}e.shipState=this.flying&&!e.playerSafe&&l?l.state:"SEARCH",e.shipK=l?.k||0,e.shipState==="LOCK"&&(e.beingLocked=!0);for(let c of e.missiles)if(c.guide&&!c.lost){let d=c.guide.tracks.get(c.target);c.dark=c.guide.hp>0&&!c.guide.out&&d?.k>=1?0:(c.dark||0)+t,c.dark>1.2&&(c.lost=!0,c.target===e.player&&e.say("\u7529\u958B\u6575\u8266\u98DB\u5F48"))}this.wings.some(c=>c.role==="SEA"&&c.airborne&&c.jet.n.asm>0&&c.jet.pos.distanceTo(this.guide)<56e3)&&(this.waited+=t);for(let c of this.wings){if(!c.alive){c.gone||(c.gone=!0,this.lost++,this.radio(`${c.name}\uFF1A\u88AB\u64CA\u843D`));continue}if(c.owed+=t,c.owed<.031&&c.jet.pos.distanceTo(e.player.pos)>3500)continue;let d=c.owed;c.owed=0,c.update(d,this)}for(let c of this.ships)c.hp<=0&&!c.gone&&(c.gone=!0,this.sunk++,c.last==="mine"?e.score+=c.kind==="CV17"?2100:300:e.score+=500,e.say(`${c.name}\u6C89\u6C92`));if(this.phase!=="INBOUND"&&this.ships[0].hp>0&&this.onDeck>0&&e.jets.length<Lp&&(this.launchIn-=t)<=0){this.launchIn=this.onDeck>Dp+1?4.5:X(14,24);let c=this.addJ15(this.ships[0].pos,this.course,0,this.onDeck%3?"J15":"J31");this.onDeck--,c.deck=0,c.pilot.jump(0)}let h=this.choices();if(!h.includes(this.shipT)){let c=e.player.arm==="HARM"?["T055","T052D","T054A","CV17"]:["CV17","T055","T052D","T054A","T901"];this.shipT=h.sort((d,u)=>c.indexOf(d.kind)-c.indexOf(u.kind))[0]||null}this.ships[0].hp<=0&&!e.over&&(this.wonAt??=this.clock,this.clock>this.wonAt+7&&(e.score+=250*this.wings.filter(c=>c.alive).length,e.end(!0,`\u5C71\u6771\u8266\u5DF2\u64CA\u6C89\uFF0C\u64CA\u6C89\u6575\u8266 ${this.sunk} \u8258\uFF0C\u640D\u5931 ${this.lost} \u67B6`)))}stopped(t,e){t.hp=0,t.dead=1,this.G.world.blast(t.pos,.8),t.mine&&this.G.say(e?"\u98DB\u5F48\u88AB\u8FD1\u8FEB\u7832\u64CA\u843D":"\u98DB\u5F48\u88AB\u6575\u8266\u6514\u622A",!0)}launch(t){let e=this.G.world,i=L().copy(t.pos).setY(t.c.deck+1);if(this.G.audio.at("missile_launch",i,1),i.distanceTo(e.cam.position)<14e3)for(let n=0;n<8;n++)e.puff(i,L(X(-5,5),X(4,15),X(-5,5)),X(3,4.5),[.84,.84,.85],.5,1.6,11,0,.7)}defend(t){let e=this.G,i=e.missiles.filter(r=>ks[r.kind]&&(r.mine||r.friend)&&r.hp>0),n=new Set(this.sams.map(r=>r.T));for(let r of this.alive){if(r.reload-=t,r.reload>0||r.stock<=0||r.out||!i.length||this.sams.filter(l=>l.ship===r).length>=r.c.rails)continue;let a=null,o=1e9;for(let l of i){let h=l.pos.distanceTo(r.pos);h>1500&&h<o&&!n.has(l)&&h<Pp[l.kind][0]*(r.kind==="T055"||r.kind==="T052D"?1:.8)*(1-.35*r.jam)&&(o=h,a=l)}a&&(this.sams.push(new Fu(r,a,Pp[a.kind][1]*(r.jam>.3?f1:1))),n.add(a),r.stock--,r.reload=X(3.6,5.6),this.stats.shot++,this.launch(r))}this.sams=this.sams.filter(r=>{let a=r.step(t);return a&&(this.stats.stopped++,this.stopped(r.T)),a===null})}shoot(t,e){let i=this.G,n=new Map;for(let r of i.missiles)r.guide&&!r.lost&&n.set(r.target,(n.get(r.target)||0)+1);for(let r of this.alive){if(r.gap-=t,r.gap>0||r.stock<=0||r.out)continue;let a=null,o=r.c.sam;for(let h of e){let c=r.tracks.get(h),d=h.pos.distanceTo(r.pos);c?.ready&&d<o&&(n.get(h)||0)<(h===i.player?2:1)&&(o=d,a=h)}if(!a)continue;n.set(a,(n.get(a)||0)+1),r.stock--,r.gap=X(7,11);let l=i.fire(r,"LRM",a,!1,L().copy(r.pos).setY(r.c.deck+3));l.f.copy(a.pos).sub(l.pos).normalize(),l.f.y+=.8,l.f.normalize(),l.speed=400,l.range=r.c.sam*1.25,l.life=46,l.tm=14,l.guide=r,l.mesh="SHIPSAM",this.launch(r),a===i.player&&i.say(`${r.name}\u767C\u5C04\u9632\u7A7A\u98DB\u5F48\uFF0C\u5074\u98DB\u4E26\u653E\u5E72\u64FE\u5F48`,!0)}}hit(t,e){if(t.own)return this.raid.hit(t,e);if(t.isShip){t.last=e.mine?"mine":"wing",this.stats.hit++;let i=Math.max(0,t.hp-e.dmg)/t.maxHp,n=e.kind==="HARM"&&!t.out?(t.out=!0,t.tracks.clear(),e.mine&&(this.G.score+=400),`${t.name}\u96F7\u9054\u5931\u6548`):`\u547D\u4E2D${t.name}\uFF0C\u5269 ${Math.round(i*100)}%`;i>0&&(e.mine?this.G.say(n):this.radio(n))}else Ns[t.key]&&e.friend&&t.hp>0&&t.hp<=e.dmg&&(this.flightKills++,this.radio(`\u968A\u53CB\u64CA\u843D\u4E00\u67B6${t.name}`))}async takeover(){let t=this.G,e=this.wings.filter(d=>d.alive);if(this.taking)return;if(!e.length)return t.dead=1e9,t.end(!1,"\u5169\u500B\u7DE8\u968A\u5168\u6578\u640D\u5931");this.taking=!0;let i=d=>(d.airborne?16:0)+(d.role===this.role?8:0)+(d.state!=="RTB"?4:0)+Math.min(3,d.jet.n.asm)+d.jet.hp/1e3,n=e.sort((d,u)=>i(u)-i(d))[0],r=t.world,a,o;try{[a,o]=await Promise.all([r.aircraft(n.kind,!0,!0,n.task),Un(n.kind)])}catch(d){console.error(d),this.taking=!1,t.dead=2;return}if(t.strike!==this||!n.alive){a.dispose(),this.taking=!1,t.strike===this&&(t.dead=.1);return}this.wings=this.wings.filter(d=>d!==n),this.role=n.role,t.role=n.task;let l=n.jet,h=n.airborne;t.become(n.kind,a,o);let c=t.player;if(this.taking=!1,h){this.airStart(c,l.pos,l.f,l.speed);for(let d of["srm","lrm","asm","flare","chaff"])c.n[d]=Math.min(c.n[d],l.n[d]);c.fuel=Math.min(c.fuel,l.fuel),c.hp=c.maxHp*Math.max(.3,l.hp/l.maxHp);for(let d of t.missiles)d.target===l&&(d.target=c)}else t.trip.ready();n.jam&&(this.jammer=n.jam),t.cut=.35,t.say(`\u63A5\u624B${n.name}\u7684\u6230\u6A5F`)}wakes(t){let e=this.G.world.cam.position,i=this.alive.sort((r,a)=>r.pos.distanceToSquared(e)-a.pos.distanceToSquared(e)),n=e.distanceTo(this.G.base)>3e4;for(let r=0;r<4;r++){let a=i[r];r===3&&!n?t[3].set(0,-42,0,320):a?t[r].set(a.pos.x,a.pos.z,Math.atan2(a.vd.x,-a.vd.z),a.len):t[r].w=0}}draw(t){let e=this.G.world,i=e.cam.position;this.guns.draw(t),this.raid.guns.draw(t),this.G.film||this.hawkeye.station(this.clock);for(let n of this.sams){n.age<9&&e.glow(tn.copy(n.pos).addScaledVector(n.f,-3),1.2,3.4,2.1,1,3),n.tr=(n.tr||0)+n.speed*t;let r=e.q.puffs<1500?34:18;if(n.pos.distanceTo(i)<14e3&&n.age<9)for(;n.tr>r;)n.tr-=r,e.puff(tn.copy(n.pos).addScaledVector(n.f,-n.tr-3),wh.set(X(-2,2),X(-1,2),X(-2,2)),4.5,[.92,.92,.93],.5,1.6,7)}}};var Nr=[{id:"dogfight",name:"\u7A7A\u6230",text:"\u64CA\u843D\u4E09\u6CE2\u6575\u6A5F",jets:["F22","F16","F15"]},{id:"base",name:"\u7A7A\u8ECD\u57FA\u5730\u9632\u885B",text:"\u6514\u622A\u8F5F\u70B8\u6A5F\uFF0C\u4FDD\u4F4F\u6307\u63EE\u4E2D\u5FC3",jets:["F22","F16","F15"]},{id:"carrier",name:"\u822A\u6BCD\u6253\u64CA",text:"\u64CA\u6C89\u6575\u8266\uFF0C\u4FDD\u8B77\u822A\u6BCD",jets:["F35","F18"]},{id:"strike",name:"\u9032\u653B\u822A\u6BCD\u6230\u9B25\u7FA4",text:"\u5E36\u9818\u7DE8\u968A\uFF0C\u64CA\u6C89\u5C71\u6771\u8266",jets:["EA18G","F35","F18"]}],He=L(),Bs=L(),kp=L(),Bp=11e3,R1={F22:"F-22",F16:"F-16",F15:"F-15"},C1={air:[["\u52A0\u639B AIM-120","\u5BB9\u91CF +2\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>s.bonus.lrm+=2],["\u5F37\u5316\u6A5F\u9AD4","\u6700\u5927\u8010\u4E45 +20",s=>{s.bonus.hp+=20,s.player.maxHp+=20,s.player.hp+=20}],["\u5E72\u64FE\u5F48\u83A2\u8259","\u71B1\u7130\u5F48 +10\u3001\u5E72\u64FE\u7D72 +8\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>{s.bonus.flare+=10,s.bonus.chaff+=8}]],base:[["\u6436\u4FEE\u8A2D\u65BD","\u6240\u6709\u8A2D\u65BD\u6062\u5FA9 35%",s=>s.sites.forEach(t=>{t.hp>0&&(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.35))})],["\u5347\u7D1A\u9632\u7A7A\u98DB\u5F48","\u5C04\u7A0B +25%\uFF0C\u88DD\u586B\u5FEB 30%",s=>{s.sam.range*=1.25,s.sam.rate*=.7}],["\u52A0\u639B\u5F48\u85E5","AIM-120 +2\u3001AIM-9X +1\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>{s.bonus.lrm+=2,s.bonus.srm+=1}]]},Rh=class{constructor(t,e,i){this.world=t,this.audio=e,this.input=i,this.state="menu",this.stage=[],this.msgs=[],this.trip=new za(this)}get playerSafe(){return this.trip.safe||this.dead>0}say(t,e=!1){this.msg={s:t,bad:e,t:e?3.5:3}}setThrottle(t){this.input.thr=t,this.player.thr=t}async load(t,e,i=()=>{}){let n=this.world,r=[...new Set([e,...t===3?["F18","F35","J15","J31","DESTROYER","FRIGATE"]:t===0?["F22","F16","F15"]:["F22","F16","F15","B52","B1","B2"],...t===2?["DESTROYER","FRIGATE"]:[],...t>=2?hs.map(h=>h.key):[]])],a=0,o=r.length+3,l=h=>h.then(c=>(i(++a/o),c));await Promise.all([l(n.loadTerrain()),l(t>=2?gi("CARRIER"):eh("airbase").then(h=>this._air??=h)),l(t>=2?eh("deck").then(h=>this._deck??=h):Promise.resolve()),Tr(),Un(e),...t===3?[this.audio.voices(Hi).catch(h=>console.warn("voice",h)),...["SHANDONG","E2D","E2DDOME","E2DPROP","E2DGEAR"].map(h=>gi(h)),...n.q.puffs>=1500?[gi("J15")]:[],gi("F18"),gi("F35"),Un("F18"),Un("F35")]:[],...r.map(h=>l(Promise.all([Ar(h),h===e||h[0]==="B"?gi(h).catch(()=>null):null])))]),n.clouds(),n.particles()}async begin(t,e,i="AIR"){this.clear(),this.role=rs(e,i),this.shipState="SEARCH",this.shipK=0;let n=this.world;this.mi=t,this.key=e,this.mission=Nr[t];let r=t>=2;if(n.ocean=r,n.uni.uOcean.value=r?1:0,this.site=r?vu.ship():vu.base(oe.base_y),this.base=r?L(0,18,0):L(0,oe.base_y,0),r){let o=new ee;for(let l of await gi("CARRIER")){let h=new Vt(l.geo,l.mat);h.receiveShadow=!0,o.add(h)}if(o.add(this._deck),this.add(o),this.add(this._parked??=await n.parked(oe.parked)),t===2)for(let l of hs)this.friends.push({...l,pos:L(l.at[0],0,-l.at[1]),q:new re,craft:await n.ship(l)})}else this.add(this._air);this.lamps=oe.lights[r?"deck":"airbase"].map(o=>({p:L(o[0],o[1],o[2]),c:[o[3]/255,o[4]/255,o[5]/255]}));let a=(o,l,h,c,d,u,f)=>Object.assign({k:o,name:l,pos:L(h,this.base.y+c,-d),hp:u,maxHp:u,r:f});if(this.sites=t===3?[]:r?[Object.assign(a("command","\u822A\u6BCD",0,-4,40,260,60),{isShip:!0})]:t===1?[a("command","\u6307\u63EE\u4E2D\u5FC3",420,10,-290,140,52),a("runway","\u8DD1\u9053",0,0,0,180,210),a("radar","\u96F7\u9054\u7AD9",-520,14,360,100,42)]:[],this.sam={range:8200,rate:1,cd:[2,3],at:[L(-750,this.base.y+14,-520),L(780,this.base.y+14,460)]},this.jets=[],this.bombers=[],this.ships=[],this.bombs=[],this.missiles=[],this.bullets=[],this.decoys=[],this.bonus={lrm:0,srm:0,hp:0,flare:0,chaff:0},this.over=null,this.wrecks=[],this.sinking=[],this.low="",this.gearWant=void 0,this.score=0,this.kills=0,this.wave=0,this.lives=3,this.time=0,this.shotGap=8,this.gap=8,this.rest=0,this.target=null,this.lockT=0,this.locked=!1,this.msg=null,this.cut=0,this.shake=0,this.flash=0,this.hitMark=0,this.dead=0,this.upgrade=null,this.ciws=0,this.lowTold="",this.craft?.dispose(),this.craft=await n.aircraft(e,!0,!0,this.role),this.crew=new mh(n),this.guns=t===2?new ls(n):null,this.guns&&(this.guns.wear=(o,l)=>this.hurt(o,l,"CIWS")),this.gunsTold=0,this.fx=new xh(this),this.pit=new Ir(n,e,await Un(e)),this.pit.st=Us(e,this.role),this.crafts=new Map,this.marks=new Map,this.newJet(!0),t===3?(this.wave=1,this.strike=new Ah(this),this.sites=[this.strike.raid.carrier]):this.nextWave(),this.state="play",t===3){this.filmSeen?this.strike.openingDone():(this.filmSeen=!0,this.film=new Sh(this));return}this.say(t===0?"\u7B2C 1 \u6CE2\uFF1A\u6514\u622A\u6575\u6A5F":r?"\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u5F48\u5C04\u8D77\u98DB":"\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u52A0\u901F\u5F8C\u628A\u6416\u687F\u5F80\u5F8C\u62C9\u8D77\u98DB")}add(t){this.world.scene.add(t),this.stage.push(t)}clear(){for(let t of this.friends||[])t.craft.dispose();if(this.friends=[],this.film){this.film.done=!0;for(let t of this.film.heard)try{t.stop()}catch{}this.film=null}for(let t of this.stage)this.world.scene.remove(t);this.stage=[];for(let t of this.crafts?.values()||[])t.dispose();for(let t of this.marks?.values()||[])this.world.scene.remove(t);this.crew?.dispose(),this.crew=null,this.guns?.dispose(),this.guns=null,this.strike?.dispose(),this.strike=null,this.fx=null,this.pit?.dispose(),this.pit=null,this.trip=new za(this),this.bayT=this.bayK=0,this.craft?.dispose(),this.craft=null,this.crafts=new Map,this.marks=new Map,this.world.uni.uWake?.value.forEach(t=>t.w=0)}newJet(t){let e=this.player=new yn(this.key);if(e.maxHp=100+this.bonus.hp,e.hp=e.maxHp,this.refill(),e.abCmd=!1,this.input.ab=!1,this.dead=0,this.trip.phase=null,this.subs={},this.mi===0){let i=t?0:X(0,6.28);e.pos.set(t?0:Math.sin(i)*6e3,2600,t?6e3:Math.cos(i)*6e3),e.face(L(t?0:-Math.sin(i),0,t?-1:-Math.cos(i))),e.speed=480,this.setThrottle(.75)}else this.trip.ready()}refill(){let t=this.player,e=t.c,i=Fs(this.key,this.role),n=this.bonus;t.arm=i.arm,t.max={srm:i.srm+n.srm,lrm:i.lrm+n.lrm,asm:i.asm,gun:e.gun??500,flare:20+n.flare,chaff:16+n.chaff},t.n={...t.max},t.hp=t.maxHp,t.engine=1,this.subs={},t.fuel=e.ab,this.lowTold=""}become(t,e,i){this.key=t,this.craft.dispose(),this.pit.dispose(),this.craft=e,this.pit=new Ir(this.world,t,i),this.pit.st=Us(t,this.role),this.bayT=this.bayK=0,this.newJet(),this.onJet?.()}swapReady(){let t=this.trip.phase;return this.state==="play"&&!this.over&&!this.dead&&(t==="REARM"||this.rest>0&&(!t||t==="GUIDE"))}async swap(t,e=this.role){e=rs(t,this.trip.phase==="REARM"?e:this.role);let i=this.world,n=t===this.key,[r,a]=await Promise.all([i.aircraft(t,!0,!0,e),Un(t)]);if(!this.swapReady())return r.dispose(),!1;let o=this.player,l=new yn(t),h=this.trip.phase==="REARM";this.key=t,this.role=e,this.player=l;for(let m of["pos","q","vd"])l[m].copy(o[m]);l.axes();for(let m of["speed","scale","thr","abCmd","gear","burn","aoa","gf","stam","black","path","stick"])l[m]=o[m];let c=o.n,d=o.max,u=o.fuel/o.c.ab,f=o.hp/o.maxHp;if(l.maxHp=100+this.bonus.hp,this.refill(),h){for(let m in l.n)l.n[m]=0;if(n){l.hp=l.maxHp*f;for(let m of["gun","flare","chaff"])l.n[m]=Math.min(l.max[m],c[m])}}else{for(let m in l.n)l.n[m]=d[m]?Math.round(l.max[m]*c[m]/d[m]):0;l.hp=l.maxHp*f,l.fuel=l.c.ab*u}for(let m of this.missiles)m.target===o&&(m.target=l);return this.craft.dispose(),this.pit.dispose(),this.craft=r,this.pit=new Ir(i,t,a),this.pit.st=Us(t,e),this.bayT=this.bayK=0,h&&this.trip.rearm(),this.cut=.35,this.say(n?`\u6539\u639B${ah[e]}\u6B66\u5668`:`\u63DB\u4E58 ${l.c.name.split(" ")[0]}`),!0}airborne(){this.say(this.strike&&!this.strike.engaged?"\u5E36\u968A\u98DB\u5411\u6575\u8266\u968A\uFF0C\u968A\u53CB\u6703\u8DDF\u4E0A":"\u5347\u7A7A\uFF0C\u7531\u4F60\u64CD\u63A7"),this.input.showStick?.()}nextWave(){let t=++this.wave;if(this.mi===0){let h=2+t,c=["F22","F16","F15"],d=this.player;for(let u=0;u<h;u++){let f=6.283*u/h+X(-.4,.4),m=X(9e3,17e3),_=u<3?c[u]:Qe(["F16","F16","F15","F15","F22"]),p=this.enemy(_,L(d.pos.x+Math.sin(f)*m,et(d.pos.y+X(-1e3,1800),1500,8500),d.pos.z+Math.cos(f)*m));p.face(He.copy(d.pos).sub(p.pos).applyAxisAngle(L(0,1,0),X(-1,1)).setY(0))}this.say(`\u7B2C ${t} \u6CE2\uFF1A\u6575\u6A5F ${h} \u67B6`);return}let e=t+1,i=["B52","B1","B2"],n=t===3?[...i,Qe(i)]:Array.from({length:e},()=>Qe(["B52","B52","B1","B1","B2"])),r=X(0,6.283),a=L(Math.sin(r),0,Math.cos(r)),o=L(a.z,0,-a.x),l=X(2e4,24e3)+t*900;n.forEach((h,c)=>{let d=a.clone().multiplyScalar(l).addScaledVector(o,(c-(e-1)/2)*X(900,1400)),u=new rh(h,d,this.base);u.pos.y=X(...u.c.alt),u.name=u.c.name,this.bombers.push(u)});for(let h=0;h<t;h++){let c=this.bombers[(h>>1)%this.bombers.length],d=h&1?1:-1,u=[d*(1050+(h>>1)*280),220+(h>>1)*180],f=this.enemy(Qe(["F16","F16","F15","F22"]),L().copy(c.pos).addScaledVector(L().crossVectors(c.vd,L(0,1,0)),u[0]).addScaledVector(c.vd,-u[1]).add(L(0,200,0)),c,u);f.face(c.vd),f.speed=c.speed+40}if(this.mi===2)for(let h=0;h<t;h++){let c=(32+h*25+X(-7,7))/57.3,d=16e3+t*2e3+h*1800,u=(h+t)%2?"DESTROYER":"FRIGATE",f=new _n(u);f.pos.set(Math.sin(c)*d,0,-Math.cos(c)*d),f.face(He.copy(f.pos).negate()),f.hp=f.maxHp=u==="DESTROYER"?260:210,f.speed=18+2*t,f.isShip=f.big=!0,f.name=u==="DESTROYER"?"\u9A45\u9010\u8266":"\u5DE1\u9632\u8266",f.ssm=u==="DESTROYER"?4:3,f.sam=u==="DESTROYER"?6:4,f.cd=14,f.scd=6,f.radar=new Os,this.ships.push(f)}this.say(`\u7B2C ${t} \u6CE2\uFF1A\u8F5F\u70B8\u6A5F ${e} \u67B6${this.mi===2?`\u3001\u6575\u8266 ${t} \u8258`:""}`,!0),this.audio.play("scramble_alarm",.5)}enemy(t,e,i,n){let r=new yn(t);r.pos.copy(e),r.speed=460,r.hp=r.maxHp=90,r.name=R1[t];let a={F22:[2,3],F16:[2,2],F15:[3,4]}[t];return r.n={srm:a[0],lrm:a[1],flare:6,chaff:5,gun:0},r.pilot=new Ds(r,i,n),this.jets.push(r),r}hostiles(){return[...this.bombers,...this.jets,...this.missiles.filter(t=>t.kind==="SSM")]}fire(t,e,i,n,r){let a=new Ls(e,r||He.copy(t.pos).addScaledVector(t.u||L(0,1,0),-1.6),t.f,i,n);return e==="JSOW"?a.speed=t.speed:t.speed&&!t.isShip&&(a.speed=Math.max(a.speed*(e==="ASM"?1:.8),t.speed*(t.scale??1)+60)),this.missiles.push(a),this.audio.at({JSOW:"jsow_release",ASM:"asm_launch",HARM:"asm_launch"}[e]||"missile_launch",a.pos,1),a}shoot(t){let e=this.player,i=t.toLowerCase();if(this.trip.computer||this.trip.phase==="READY"||this.dead)return this.say("\u5347\u7A7A\u5F8C\u624D\u80FD\u767C\u5C04");if(!e.ready(i))return;if(t==="ASM"&&!e.max.asm)return this.say("\u6C92\u6709\u53CD\u8266\u6B66\u5668\uFF0C\u56DE\u822A\u6BCD\u53EF\u6539\u639B\u5236\u6D77",!0);if(!(e.n[i]>0))return this.say({SRM:"AIM-9X",LRM:"AIM-120",ASM:ti[e.arm]}[t]+" \u5DF2\u7528\u5B8C\uFF0C\u8ACB\u8FD4\u822A\u88DC\u5F48",!0);let n=t==="ASM"?this.shipTarget():this.target;if(!n)return this.say(t==="ASM"?this.strike?"\u9644\u8FD1\u6C92\u6709\u53EF\u653B\u64CA\u7684\u6575\u8266":"\u524D\u65B9\u6C92\u6709\u6575\u8266":"\u6C92\u6709\u76EE\u6A19");let r=n.pos.distanceTo(e.pos),a={SRM:5e3,LRM:15e3,ASM:vn(e)}[t];if(n.isShip&&t!=="ASM")return this.say(e.max.asm?`\u6253\u8239\u8ACB\u7528 ${ti[e.arm]} \u6216\u6A5F\u7832`:"\u6253\u8239\u8ACB\u7528\u6A5F\u7832\uFF0C\u6216\u56DE\u822A\u6BCD\u6539\u639B\u5236\u6D77");if(t!=="ASM"&&!this.locked)return this.say("\u5C1A\u672A\u9396\u5B9A");if(r>a)return this.say(`\u8D85\u51FA\u5C04\u7A0B\uFF08${(r/1e3).toFixed(1)} / ${+(a/1e3).toFixed(1)} \u516C\u91CC\uFF09${t==="ASM"&&e.arm==="JSOW"?"\uFF0C\u722C\u9AD8\u6216\u52A0\u901F\u53EF\u4EE5\u6ED1\u66F4\u9060":""}`);if(t==="SRM"&&He.copy(n.pos).sub(e.pos).normalize().dot(e.f)<.35)return this.say("\u76EE\u6A19\u4E0D\u5728\u524D\u65B9");let o=fh(e.key,this.role)[t],l=o[Math.min(e.n[i],o.length)-1];Qi[e.key].inside&&!(e.key==="F35"&&t==="SRM")&&(this.bayT=1.3);let h=this.fire(e,t==="ASM"?e.arm:t,n,!0,L(l[0],l[1],-l[2]).applyQuaternion(e.q).add(e.pos));ks[h.kind]&&this.strike?.arm(h),e.n[i]--,e.cd[i]=t==="ASM"?2:.7,this.world.puff(e.pos,kp,.8,[.9,.9,.9],.5,2,7),this.say({SRM:"FOX 2",LRM:"FOX 3",ASM:`${ti[e.arm]} ${e.arm==="JSOW"?"\u6295\u653E":"\u767C\u5C04"}`}[t])}shipTarget(){let t=this.player;if(this.strike)return this.strike.shipT;if(this.target?.isShip)return this.target;let e=null,i=-9;for(let n of this.ships){let r=n.pos.distanceTo(t.pos),a=He.copy(n.pos).sub(t.pos).normalize().dot(t.f);r<38e3&&a>-.25&&a*.8-r/38e3>i&&(i=a*.8-r/38e3,e=n)}return e}bullet(t,e,i,n){let r=Qi[t.key]?.gun||[0,0,5];this.bullets.push({p:L(r[0],r[1],-r[2]).applyQuaternion(t.q).add(t.pos),v:e.clone().multiplyScalar(1200).addScaledVector(t.vd,t.speed*t.scale*.5),life:1.7,mine:i,at:n})}gun(t){let e=this.player;this.gunT=Math.max(-.05,(this.gunT||0)-t);let i=this.input.gun&&e.n.gun>0&&!this.trip.computer&&!this.trip.phase?.includes("READY")&&!this.dead;if(this.audio.gun(i),this.firing=i,!!i)for(;this.gunT<=0;){this.gunT+=.045,e.n.gun--;let n=e.f.clone(),r=this.target;if(r&&r.pos.distanceTo(e.pos)<1700){let a=this.lead(r).sub(e.pos).normalize();a.dot(n)>.9982&&(n=a)}n.x+=X(-.0022,.0022),n.y+=X(-.0022,.0022),n.z+=X(-.0022,.0022),this.bullet(e,n.normalize(),!0)}}lead(t){let e=this.player,i=1200+e.speed*e.scale*.5,n=L().copy(t.pos);for(let r=0;r<3;r++)n.copy(t.pos).addScaledVector(t.vd,t.speed*(t.scale??1)*n.distanceTo(e.pos)/i);return n}decoy(t,e){for(let i=0;i<(e?1:2);i++)this.decoys.push({pos:t.pos.clone().addScaledVector(t.f,-6),v:L().copy(t.vd).multiplyScalar(t.speed*t.scale*.75).add(L(X(-25,25),X(-40,-10),X(-25,25))),life:e?3.5:4,chaff:e,puff:0});(t===this.player||t.pos.distanceTo(this.player.pos)<1500)&&this.audio.at("flare_0",t.pos,.8)}counter(){let t=this.player;if(this.dead||this.trip.computer||!t.ready("cm"))return;let e=this.missiles.filter(i=>!i.mine&&i.target===t);if(t.n.flare<=0&&t.n.chaff<=0)return this.say("\u5E72\u64FE\u5F48\u5DF2\u7528\u5B8C\uFF0C\u8ACB\u8FD4\u822A\u88DC\u7D66",!0);t.cd.cm=.5,t.n.flare>0&&(t.n.flare--,this.decoy(t,!1)),t.n.chaff>0&&(e.some(i=>i.kind==="LRM")||!e.length)&&(t.n.chaff--,this.decoy(t,!0))}dropBomb(t){let e=this.sites.filter(n=>n.hp>0);if(!e.length)return;let i=e.find(n=>n.k==="command")&&Math.random()<.5?e.find(n=>n.k==="command"):Qe(e);this.bombs.push({pos:t.pos.clone().add(L(0,-3,0)),v:t.vd.clone().multiplyScalar(t.speed*.72),T:i,dmg:t.c.dmg,life:26,q:new re})}hurt(t,e,i,n){if(!(t.hp<=0)&&(t.hp=Math.max(0,t.hp-e),!(typeof t.k=="string"||t.key==="CARRIER"))){if(t===this.player){if(this.shake=Math.min(1,this.shake+e/45),this.flash=.5,t.hp<=0)return this.playerDown("\u4F60\u88AB\u64CA\u843D\u4E86");if(e>20&&Math.random()<.5){let r=Qe(["engine","radar"]);this.subs[r]||(this.subs[r]=1,r==="engine"&&(t.engine=.75),this.say(r==="engine"?"\u5F15\u64CE\u53D7\u640D\uFF0C\u63A8\u529B\u4E0B\u964D":"\u96F7\u9054\u53D7\u640D\uFF0C\u8DDD\u96E2\u7E2E\u77ED",!0))}return}if(n&&(this.hitMark=.25),t.hp<=0){let r=t.big?2.4:1.1;t.isShip&&(t.radar||t.own)?this.fx.sink(t):t.kind!=="SSM"&&(this.world.blast(t.pos,r,t.isShip),this.audio.at(t.pos.distanceTo(this.player.pos)<2500?"blast_kill":"blast_far_0",t.pos,1.2)),n&&(this.kills++,this.strike&&!t.kind&&!t.isShip&&this.strike.splashes++,this.score+=t.isShip?900:t.big?600:t.kind?250:400,this.say(t.kind==="SSM"?"\u53CD\u8266\u98DB\u5F48\u5DF2\u6514\u622A":`\u64CA\u843D ${t.name||"\u76EE\u6A19"}`),t.isShip&&this.say(`\u64CA\u6C89${t.name}`)),!t.isShip&&!t.kind&&this.wrecks.push({pos:t.pos.clone(),v:L().copy(t.vd).multiplyScalar(t.speed*.6),q:t.q.clone(),t:7,c:this.crafts.get(t),s:X(-2,2)}),this.crafts.has(t)&&!t.isShip&&this.crafts.delete(t),t.isShip&&(t.sink=1,this.sinking.push(t))}}}wrecks=[];sinking=[];playerDown(t){if(this.dead)return;let e=this.player;e.hp=0,this.trip.phase=null,this.strike?this.strike.lost++:this.lives--,this.dead=4,this.world.blast(e.pos,1.5,!0),this.audio.play("crash",1),this.audio.engine(0,0),this.say(t,!0),this.lives<=0&&this.end(!1,"\u98DB\u6A5F\u5168\u6578\u640D\u5931")}end(t,e){this.over||(this.over={win:t,why:e,t:3.2},t&&(this.score+=this.sites.reduce((i,n)=>i+Math.max(0,n.hp/n.maxHp)*500,0)|0))}update(t){let e=this.world,i=this.player,n=this.input;if(this.time+=t,this.film)return this.film.update(t),this.draw(t);this.shotGap-=t;for(let r of["shake","flash","hitMark","cut"])this[r]=Math.max(0,this[r]-t);if(this.msg&&(this.msg.t-=t)<=0&&(this.msg=null),this.over&&!this.over.done&&(this.over.t-=t)<=0&&(this.over.done=!0,this.onEnd?.(this.over)),this.dead)this.dead-=t,this.dead<=0&&(this.strike?(this.dead=1,this.strike.takeover()):this.lives>0?(this.newJet(),this.say(`\u5099\u7528\u6A5F\u51FA\u52D5\uFF0C\u5269 ${this.lives} \u67B6`)):this.dead=1);else{i.cooldown(t),i.thr=n.thr,n.ab&&!this.trip.phase?i.abCmd=!0:n.ab?i.abCmd=this.trip.phase==="READY"||this.trip.phase==="GUIDE":i.abCmd=!1,!this.trip.update(t)&&this.player===i&&this.fly(t);let a=this.trip.gear();i.gear+=et(a-i.gear,-t/2.8,t/2.8),this.trip.ground&&(i.gear=1),a!==this.gearWant&&(this.gearWant!==void 0&&!this.trip.ground&&this.audio.play("gear",.7),this.gearWant=a),this.trip.computer||this.lowAmmo(),this.gun(t)}this.targets(t),this.enemies(t),this.shots(t),this.waves(t),this.draw(t)}fly(t){let e=this.player,i=this.input,n=this.site,r=this.trip.phase==="GUIDE",a=this.trip.g,o=r&&a.along<6500&&a.along>-1200&&Math.abs(a.side)<2500,l=e.pos.y-this.world.height(e.pos.x,e.pos.z);if(e.post=e.c.tvc&&e.ab&&Math.hypot(i.x,i.y)>.95&&!o&&l>700,i.expert)e.control(i.y,i.x,0,t);else{let d=e.margin(),u=o?.22:1.15,f=e.best()*(o?1:et((d-1.1)/.8,.25,1)),m=i.y*u;d<1.7&&!o&&(m=Math.min(m,.5*(d-1.15)));let _=e.pos,p=Math.hypot(e.vd.x,e.vd.z)||1,g=e.speed*e.scale,y=e.pullOut(Math.max(2,Math.min(5,e.nmax))),E=l-y,w=-9,T=et(l*.7,15,110);for(let C of r?[]:[1.5,3,5,8]){let R=this.world.height(_.x+e.vd.x*g*C,_.z+e.vd.z*g*C);C<4&&(E=Math.min(E,_.y-R-y)),w=Math.max(w,(R+T-_.y)/(g*p*C))}let v=!r&&(E<T&&e.vd.y<-.01||w>Math.max(0,e.vd.y)+.02);v?(m=Math.max(m,Math.atan(Math.max(.1,w))+.06),d<1.7&&(m=Math.min(m,Math.max(.03,.6*(d-1.1)))),f=e.best()):w>-.15&&!r&&(m=Math.max(m,w-.1));let x=et((m-Math.asin(et(e.vd.y,-1,1)))*(v?3:1.6),-.5*f,f),b=i.x*Math.min(o?.16:.62,f)*(v?.15:1);this.auto=v&&e.vd.y<.3,e.turn(b,x,t)}if(o){let d=et(105+i.thr*300,105,420)+(i.ab?60:0),u=e.speed;e.physics(t),e.speed=u+et(d-u,-20*t,10*t)}else e.physics(t);e.scale+=((o&&a.along<5200||e.pos.y-n.y<220&&Math.hypot(e.pos.x,e.pos.z)<5e3&&e.speed<330?.5144:1)-e.scale)*Math.min(1,t*.45),e.pos.y>12500&&(e.pos.y=12500,e.vd.y=Math.min(0,e.vd.y));let h=e.pos.y-3*e.gear,c=e.pos;if(this.agl=l,r&&e.gear>.95){if(n.ship){let[d,u]=n.lane(c);if(Math.abs(d)<13&&u>-92&&u<95&&h<=n.y+.05&&h>n.y-4){if(u<-1)return this.soft(5.5)?this.trip.touch():this.playerDown("\u8457\u8266\u592A\u91CD");c.y=n.y+3.05,e.vd.y=Math.max(0,e.vd.y),this.bolt||(this.bolt=1,this.say("\u6C92\u9264\u5230\uFF0C\u52A0\u6EFF\u6CB9\u9580\u91CD\u98DB",!0))}else h>n.y+30&&(this.bolt=0)}else if(Math.abs(c.x)<26&&-c.z>-1200&&-c.z<1e3&&h<=n.y)return this.soft(6.5)?this.trip.touch():this.playerDown("\u8457\u9678\u592A\u91CD")}if(n.ship){let[d,u]=n.lane(c);if(c.y<19.5&&c.x>-43&&c.x<37&&-c.z>-124&&-c.z<208)return this.playerDown("\u649E\u4E0A\u822A\u6BCD")}if(c.y-(e.gear>.5?2.6:1)<this.world.height(c.x,c.z))return this.playerDown(this.world.ocean?"\u589C\u5165\u6D77\u9762":"\u649E\u4E0A\u5730\u9762");this.pull=!r&&e.vd.y<-.02&&l-e.pullOut(Math.min(6,e.nmax||5))<Math.max(60,-e.vd.y*e.speed*1.1)}soft(t){let e=this.player;return-e.vd.y*e.speed*e.scale<t&&Math.abs(e.r.y)<.3&&e.speed<215}lowAmmo(){let t=this.player,e=[];if(!this.trip.phase){for(let[i,n]of[["srm","AIM-9X"],["lrm","AIM-120"],["asm",ti[t.arm]]])t.max[i]&&t.n[i]<t.max[i]&&t.n[i]<=(i==="asm"?0:1)&&e.push(`${n} ${t.n[i]?"\u5269 1 \u679A":"\u7528\u5B8C"}`);this.low=e.join("\u3001"),this.low&&this.low!==this.lowTold&&(this.lowTold=this.low,this.say(this.low+"\uFF0C\u53EF\u6309\u300C\u8FD4\u822A\u300D\u88DC\u5F48",!0))}}contacts(){let t=this.player,e=t.c.radar*(this.subs.radar?.6:1),i=[];for(let n of this.strike?this.jets:[...this.hostiles(),...this.ships]){let r=n.pos.distanceTo(t.pos);r>e*(n.isShip?1:et(n.sig**.5,.6,1.1))||i.push({h:n,d:r,c:He.copy(n.pos).sub(t.pos).dot(t.f)/r})}return i}targets(t){let e=this.contacts();this.seen=e;let i=e.find(r=>r.h===this.target&&r.h.hp>0);if(!i||!this.manual&&i.c<-.05){let r=null,a=-9;for(let o of e){if(o.h.isShip&&this.hostiles().length)continue;let l=o.c*1.1-o.d/26e3+(o.h.kind==="SSM"?.15:0);l>a&&(a=l,r=o.h)}r!==this.target&&this.pickTarget(r),this.manual=!1}let n=e.find(r=>r.h===this.target);if(n&&!this.dead&&n.c>(n.d<5e3?.35:.2)&&n.d<38e3){let r=n.d<5e3?.55:1.15;this.lockT+=t,!this.locked&&this.lockT>=r&&(this.locked=!0,this.audio.play("lock_solid",.45))}else this.lockT=Math.max(0,this.lockT-t*2),this.lockT<=0&&(this.locked=!1)}pickTarget(t){this.target=t,this.lockT=0,this.locked=!1,t&&!this.trip.computer&&this.audio.play("lock_seeking",.3)}cycle(){let t=this.contacts().filter(i=>i.c>-.4).sort((i,n)=>i.d-n.d);if(!t.length)return this.say("\u96F7\u9054\u4E0A\u6C92\u6709\u76EE\u6A19");let e=t.findIndex(i=>i.h===this.target);this.pickTarget(t[(e+1)%t.length].h),this.manual=!0}enemies(t){let e=!1;for(let n of this.jets)n.pilot.update(this,t),e||=n.pilot.locking;this.beingLocked=e&&!this.playerSafe,this.strike?this.strike.update(t):this._shipRadars(t),this.shipState==="LOCK"&&(this.beingLocked=!0);for(let n of this.bombers)n.update(this,t);this.bombers=this.bombers.filter(n=>n.hp>0&&!n.away),this.jets=this.jets.filter(n=>n.hp>0);let i=this.player;if(!this.strike)for(let n of this.ships){let r=n.pos.length();if(r>9e3&&n.pos.addScaledVector(n.vd,n.speed*t),n.cd-=t,n.scd-=t,r<26e3&&n.cd<=0&&n.ssm>0){n.ssm--,n.cd=16;let o=this.fire(n,"SSM",this.sites[0],!1,n.pos.clone().add(L(0,16,0)));o.speed=240,o.name="\u53CD\u8266\u98DB\u5F48",this.say("\u6575\u8266\u767C\u5C04\u53CD\u8266\u98DB\u5F48\uFF0C\u64CA\u843D\u5B83",!0)}if(i.pos.distanceTo(n.pos)<Bp&&n.radar.ready&&n.scd<=0&&n.sam>0&&!this.playerSafe&&this.shotGap<=0){n.sam--,n.scd=9,this.shotGap=this.gap;let o=this.fire(n,"LRM",i,!1,n.pos.clone().add(L(0,18,0)));o.f.copy(i.pos).sub(n.pos).normalize(),o.speed=400,o.guide=n}}if(this.ships=this.ships.filter(n=>n.hp>0),this.mi===1&&this.sam.cd.forEach((n,r)=>{if(this.sam.cd[r]-=t,this.sam.cd[r]>0)return;let a=null,o=this.sam.range;for(let l of this.bombers){let h=l.pos.distanceTo(this.sam.at[r]);h<o&&(o=h,a=l)}if(a){this.sam.cd[r]=X(4.8,6)*this.sam.rate;let l=new Ls("LRM",this.sam.at[r],He.copy(a.pos).sub(this.sam.at[r]),a,!1);l.dmg=62,l.friend=!0,l.range=this.sam.range*1.12,l.speed=420,this.missiles.push(l),this.audio.at("missile_launch",l.pos,1)}}),this.fx.update(t),this.ciws-=t,this.guns){let n=this.missiles.filter(r=>r.kind==="SSM");this.gunsTold-=t;for(let r of this.guns.update(t,n,this.bombs,[...this.bombers,...this.jets],(a,o)=>this.audio.at(a,o,.9)))this.hurt(r,9,"CIWS"),this.say("\u8FD1\u8FEB\u7832\u64CA\u843D\u53CD\u8266\u98DB\u5F48");this.gunsTold<=0&&this.guns.firingAt(n)&&(this.gunsTold=12,this.say("\u8FD1\u8FEB\u7832\u958B\u706B"))}if(this.ciws<=0&&(!this.guns||this.guns.firingAt(this.bombs))){let n=this.bombs.find(r=>r.pos.distanceTo(this.base)<1750);n&&(this.ciws=X(1.25,1.75),Math.random()<.7&&(n.life=0,this.world.blast(n.pos,.5)))}}_shipRadars(t){let e=null,i=this.player,n=this.shipState;for(let r of this.ships)r.radar.update(t,r,i,!this.playerSafe&&!this.trip.ground&&i.hp>0,this.decoys,Bp,this.bayK||0),(!e||r.radar.k>e.radar.k)&&(e=r);this.shipState=e?.radar.state||"SEARCH",this.shipK=e?.radar.k||0,this.shipState==="LOCK"&&n!=="LOCK"&&this.audio.play("enemy_lock",.6);for(let r of this.missiles)r.guide&&!r.lost&&(r.dark=r.guide.hp>0&&r.guide.radar.k>=1?0:(r.dark||0)+t,r.dark>1.2&&(r.lost=!0))}shots(t){let e=this.world,i=this.player,n=this.world.cam.position;for(let a of this.decoys)a.life-=t,a.pos.addScaledVector(a.v,t),a.v.y-=9.8*t,a.v.multiplyScalar(1-.5*t),a.chaff?a.puff||(a.puff=1,e.puff(a.pos,He.copy(a.v).multiplyScalar(.2),3,[.8,.82,.85],.35,2,12)):(a.puff-=t,a.puff<=0&&(a.puff=.06,e.puff(a.pos,He.set(X(-4,4),X(-4,4),X(-4,4)),1.4,[.85,.85,.85],.4,1,4.5)),e.glow(a.pos,1.6*Math.min(1,a.life),3,2.3,1.3,7));this.decoys=this.decoys.filter(a=>a.life>0);for(let a of this.missiles){let o=Bs.copy(a.pos),l=a.step(t,this.decoys),h=a.pos.distanceTo(o);if(l==="miss"&&(a.target===i||a.pos.distanceTo(i.pos)<300)&&this.audio.at("missile_pass",a.pos,.8),a.age<a.tm){let c=9+(e.q.puffs<1500?9:0);if(a.trail=(a.trail||0)+h,a.kind!=="SSM"&&a.pos.distanceTo(n)<16e3)for(;a.trail>c;)a.trail-=c,e.puff(He.copy(a.pos).addScaledVector(a.f,-a.trail-2),Bs.set(X(-2,2),X(-1,2),X(-2,2)),a.age<a.tb?5.5:3.6,[.9,.9,.92],.5,1.3,5.5);e.glow(He.copy(a.pos).addScaledVector(a.f,-2),.9,3.2,2,1,3)}if(a.pos.y<34&&(a.kind==="ASM"||a.kind==="SSM")&&a.pos.distanceTo(n)<6e3&&this.fx.spray(a.pos,h,a),l==="hit"){let c=a.target,d=c.isShip&&(c.own||c.radar&&ks[a.kind]);this.strike?.hit(c,a),d?(this.fx.hit(c,a),!this.strike&&c.hp>a.dmg&&this.say(`\u547D\u4E2D${c.name}\uFF0C\u5269 ${Math.round((c.hp-a.dmg)/c.maxHp*100)}%`)):e.blast(a.pos,c.isShip?2:.7),d||this.audio.at(a.pos.distanceTo(i.pos)<2500?"blast_near_0":"blast_far_0",a.pos,1),c===i?this.playerSafe||this.hurt(i,a.kind==="SRM"?34:42,a.kind):this.hurt(c,a.dmg,a.kind,a.mine),c.k==="command"&&c.hp>0&&this.say(`${c.name}\u88AB\u64CA\u4E2D`,!0),a.dead=1}else l==="shot"?(e.blast(a.pos,.8),a.dead=1):l?a.dead=1:a.pos.y<e.height(a.pos.x,a.pos.z)&&(e.blast(a.pos,.6,!0),a.dead=1)}this.missiles=this.missiles.filter(a=>!a.dead),this.incoming=this.missiles.filter(a=>!a.mine&&!a.friend&&a.target===i&&!a.lost&&!a.decoy);let r=this.hostiles().concat(this.ships);for(let a of this.bullets){let o=Bs.copy(a.p);a.p.addScaledVector(a.v,t),a.life-=t;let l=He.copy(a.p).sub(o),h=l.length();l.divideScalar(h);let c=(d,u)=>{let f=et(L().copy(d.pos).sub(o).dot(l),0,h);return L().copy(o).addScaledVector(l,f).distanceTo(d.pos)<u};if(a.mine){for(let d of r)if(d.hp>0&&c(d,d.isShip?45:d.big?21:d.kind?9:11)){this.hurt(d,d.isShip?12:18,"GUN",!0),e.puff(a.p,kp,.25,[1.6,1.1,.6],1,1.5,3,1.5,0),a.life=0;break}}else a.at?a.at.hp>0&&c(a.at,11)&&(this.hurt(a.at,5,"GUN"),a.life=0):!this.playerSafe&&i.hp>0&&c(i,7)&&(this.hurt(i,4,"GUN"),a.life=0);a.p.y<e.height(a.p.x,a.p.z)&&(a.life=0),e.glow(a.p,.16,(a.mine,2.6),a.mine?1.7:.9,.5,1.5,L().copy(a.p).addScaledVector(a.v,-.013))}this.bullets=this.bullets.filter(a=>a.life>0);for(let a of this.bombs){a.life-=t;let o=a.T.pos,l=o.x-a.pos.x,h=o.z-a.pos.z,c=Math.hypot(l,h)||1,d=Math.max(120,Math.hypot(a.v.x,a.v.z)),u=Math.max(1,(a.pos.y-o.y)/Math.max(60,-a.v.y+200));a.v.x+=(l/c*Math.min(d,c/u*1.2)-a.v.x)*Math.min(1,.6*t),a.v.z+=(h/c*Math.min(d,c/u*1.2)-a.v.z)*Math.min(1,.6*t),a.v.y-=40*t,a.pos.addScaledVector(a.v,t),a.q.setFromUnitVectors(He.set(0,0,-1),Bs.copy(a.v).normalize()),a.life>0&&a.pos.y<=o.y+6&&(a.life=0,e.blast(a.pos,2.2,!0),this.audio.at("blast_far_0",a.pos,1.3),c<a.T.r+90&&a.T.hp>0&&(a.T.hp=Math.max(0,a.T.hp-a.dmg),this.say(`${a.T.name}\u88AB\u70B8\u4E2D`,!0)))}this.bombs=this.bombs.filter(a=>a.life>0);for(let a of this.sites){let o=a.hp/a.maxHp;o<.7&&Math.random()<t*(o<.35?5:2.5)&&e.puff(He.copy(a.pos).add(Bs.set(X(-12,12),4,X(-12,12))),Bs.set(X(-3,3)+5,X(9,16),X(-3,3)),7,[.09,.09,.09],.7,6,34,.5,.1)}}waves(t){if(this.over||this.strike)return;if(this.sites[0]&&this.sites[0].hp<=0)return this.world.blast(this.sites[0].pos,4,!0),this.end(!1,`${this.sites[0].name}\u88AB\u6467\u6BC0`);if(!(this.mi===0?!this.jets.length:!this.bombers.length&&!this.bombs.length&&!this.ships.length&&!this.sinking.some(i=>i.sink<5)&&!this.missiles.some(i=>i.kind==="SSM"))){this.rest=0;return}if(this.jets.length){for(let i of this.jets)this.crafts.get(i)?.dispose(),this.crafts.delete(i);this.jets=[]}if(this.wave>=3)return this.end(!0,"\u4EFB\u52D9\u5B8C\u6210");this.rest||(this.rest=9,this.player.hp=Math.min(this.player.maxHp,this.player.hp+40),this.upgrade=C1[this.mi?"base":"air"],this.say(`\u7B2C ${this.wave} \u6CE2\u6E05\u7A7A\uFF0C\u9078\u4E00\u9805\u5347\u7D1A`),this.onUpgrade?.(this.upgrade)),!(this.upgrade||this.mi===0&&this.trip.phase)&&(this.rest-=t)<=0&&this.nextWave()}choose(t){this.upgrade?.[t][2](this),this.upgrade=null}draw(t){let e=this.world,i=this.player,n=this.strike?this.strike.wings.filter(u=>u.shown).map(u=>u.jet):[],r=this.strike?this.strike.raid.escorts.filter(u=>u.hp>0):[],a=new Set([...this.jets,...n,...r,...this.film?.jets||[],...this.bombers,...this.ships,...this.sinking]);for(let u of a){let f=this.crafts.get(u);if(f===void 0){this.crafts.set(u,null);let m=this.crafts;(u.len?e.ship(u):e.aircraft(u.key,(!!u.wing||!!Ns[u.key])&&e.q.puffs>=1500||!!u.big&&!u.isShip,!1,u.wing?.task)).then(_=>{(u.wing||Ns[u.key])&&(_.nearD=u.wing?130:260),m===this.crafts&&a.has(u)&&(u.hp>0||u.isShip)?m.set(u,_):_.dispose()})}else f&&(f.update(u.pos,u.q,{burn:u.burn||0,gear:u.gear||0}),u.wing&&f.has&&f.setStores({SRM:u.n.srm,LRM:u.n.lrm,ASM:u.n.asm}));u.big&&u.isShip||u.ab&&e.glow(He.copy(u.pos).addScaledVector(u.f,-8),.6,2,1.1,.7,1.6)}for(let u of this.friends)u.craft.update(u.pos,u.q);for(let[u,f]of this.crafts)a.has(u)||(f?.dispose(),this.crafts.delete(u));for(let u of this.wrecks)u.t-=t,u.v.y-=30*t,u.pos.addScaledVector(u.v,t),u.q.multiply(new re().setFromAxisAngle(He.set(.3,.1,1).normalize(),u.s*t)),u.c?.update(u.pos,u.q),Math.random()<t*28&&e.puff(u.pos,He.set(X(-4,4),4,X(-4,4)),3.5,[1,.5,.2],.8,3,15,.8),u.pos.y<e.height(u.pos.x,u.pos.z)&&(e.blast(u.pos,1.3,!0),u.t=0),u.t<=0&&u.c?.dispose();this.wrecks=this.wrecks.filter(u=>u.t>0);for(let u of this.sinking){u.sink+=t;let f=Math.min(1,u.sink/48),m=f*f*(3-2*f);u.speed*=Math.exp(-t/6),u.pos.addScaledVector(u.vd,u.speed*t),u.pos.y=-3*Math.min(1,u.sink/12)-58*Math.max(1,u.k||1)*Math.max(0,f-.22)**1.5,u.q.copy(u.q0).multiply(new re().setFromEuler(new Ze(u.stern*m,0,u.list*Math.min(1,m*1.6),"XYZ"))),Math.random()<t*16&&e.puff(this.fx.local(u,Qe([-9,9]),0,X(-70,60),He).setY(.6),Bs.set(X(-2,2),X(2,9),X(-2,2)),3,[.86,.91,.94],.55,3,13,0,1)}this.sinking=this.sinking.filter(u=>u.sink<48),this.fx?.draw(t),this.guns?.draw(t),this.strike?.draw(t);let o=new Set([...this.missiles,...this.bombs,...this.strike?.sams||[],...this.film?.flight||[]]);for(let u of o){let f=this.marks.get(u);f||(f=dh(u.mesh||u.kind||"BOMB",!0),e.scene.add(f),this.marks.set(u,f)),f.position.copy(u.pos),f.quaternion.copy(u.q),f.userData.wing&&(f.userData.wing.visible=u.age>.5)}for(let[u,f]of this.marks)o.has(u)||(e.scene.remove(f),this.marks.delete(u));if(this.strike)this.strike.wakes(e.uni.uWake.value);else if(this.mi===2){let u=e.uni.uWake.value;this.ships.slice(0,3).forEach((f,m)=>u[m].set(f.pos.x,f.pos.z,Math.atan2(f.vd.x,-f.vd.z),150));for(let f=this.ships.length;f<3;f++)u[f].w=0;u[3].set(0,-42,0,320)}if(this.craft.g.visible=!this.dead&&!this.film?.hidesPlayer,!this.dead){this.craft.update(i.pos,i.q,{gear:i.gear,burn:i.burn,thr:i.thr,surf:yp(i,t,this.trip.ground),inside:this.inside,eye:this.pit?.eye});let u=this.trip,f=u.phase==="REARM",m=f?u.had:{SRM:i.n.srm,LRM:i.n.lrm,ASM:i.n.asm};this.craft.setStores(m,f?u.fresh:null),this.bayT=Math.max(0,(this.bayT||0)-t),this.bayK=et((this.bayK||0)+(this.bayT>0||f&&u.t<u.total-2.6?t/.38:-t/.54),0,1),this.craft.setBay(this.bayK,m,f?u.fresh:null)}if(this.pit?.update(this,!!this.inside&&!this.dead,t),this.people(t),this.firing){let u=Qi[i.key].gun,f=He.set(u[0],u[1],-u[2]-1).applyQuaternion(i.q).add(i.pos);e.glow(f,.5+Math.random()*.4,3,2,.9)}if(this.trip.phase){let u=e.cam.position,f=this.site;if(u.distanceTo(this.base)<9e3)for(let m of this.lamps)e.glow(m.p,.22,m.c[0]*1.3,m.c[1]*1.3,m.c[2]*1.3,1.1)}let l=this.trip,h=this.site,c=l.phase==="ROLL",d=this.craft&&!this.dead&&h.ship?this.craft.setHook(l.phase?l.hook:0,c?Math.asin(1.9/2.6):9):null;if(d&&c&&l.hook>.02){let u=d.applyQuaternion(i.q).add(i.pos),f=[-15,15].map(_=>{let p=h.at(_,h.wire);return L(p[0],h.y+.16,-p[1])}),[,m]=h.lane(u);m>h.wire&&(u.y=Math.max(u.y,h.y+.16),this.bar(1,f[0],u,.035,2105893),this.bar(2,f[1],u,.035,2105893),l.v>8&&e.glow(u,.16,3,1.9,.8))}for(let u=0;u<3;u++)this.bars?.[u]&&(this.bars[u].visible=this.bars[u].userData.t===this.time)}people(t){let e=this.crew,i=this.trip,n=this.site;if(!e)return;e.begin();let r=n.y,a={x:n.spot?.[0],n:n.spot?.[1],y:r,chi:n.spotChi},o={x:n.launch?.[0],n:n.launch?.[1],y:r,chi:n.launchChi};this.film&&this.film.scene(t,e),i.phase&&!this.dead&&!this.film?.hidesPlayer?(i.phase==="REARM"?e.rearm(a,i.work,i.t,n.ship):i.phase==="IN"&&i.track.len-i.s<60&&e.marshal(a,i.track.len-i.s,i.t),n.ship&&["OUT","LINE","READY","TAKEOFF"].includes(i.phase)&&e.catapult(o,t,i.phase,i.t,i.phase==="OUT"||i.phase==="LINE"?0:i.s,n.run)):e.jbd=0,e.end()}bar(t,e,i,n,r){this.bars??=[];let a=this.bars[t];a||(a=this.bars[t]=new Vt(new bs(1,1,1,6).rotateX(Math.PI/2),new Oe({color:r,roughness:.5})),this.world.scene.add(a)),a.position.copy(e).add(i).multiplyScalar(.5),a.scale.set(n,n,e.distanceTo(i)),a.lookAt(i),a.visible=!0,a.userData.t=this.time}};var Fr="#7ec8ff",yi="#8dffb9",De="#ffc65c",Ye="#ff6257",Ii="rgba(170,255,205,.82)",Ch=L(),I1='B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif',Ih=class{constructor(t){this.c=t,this.x=t.getContext("2d")}resize(t,e,i){this.w=t,this.h=e,this.safe=i;let n=Math.min(2,devicePixelRatio||1);this.c.width=t*n,this.c.height=e*n,this.x.setTransform(n,0,0,n,0,0)}clear(){this.x.clearRect(0,0,this.w,this.h)}spot(t,e){return Ch.copy(t).project(e),{x:(Ch.x*.5+.5)*this.w,y:(.5-Ch.y*.5)*this.h,back:Ch.z>1}}text(t,e,i,n=13,r=yi,a="center",o=700){let l=this.x;l.font=`${o} ${n}px ${I1}`,l.textAlign=a,l.textBaseline="middle";let h=l.lineWidth,c=l.strokeStyle;l.lineJoin="round",l.lineWidth=2.4,l.strokeStyle="rgba(4,12,18,.45)",l.strokeText(t,e,i),l.fillStyle=r,l.fillText(t,e,i),l.lineWidth=h,l.strokeStyle=c}line(...t){let e=this.x;e.beginPath();for(let i=0;i<t.length;i+=2)i?e.lineTo(t[i],t[i+1]):e.moveTo(t[i],t[i+1]);e.stroke()}draw(t,e){if(this.my=this.w<780&&(t.sites.length>1||t.strike)?104+this.safe.t:Math.max(this.h*.165,58+this.safe.t),this.clear(),t.film)return t.film.draw(this);let i=this.x,{w:n,h:r,safe:a}=this,o=t.player,l=n/2;if(i.lineWidth=1.6,i.strokeStyle=yi,t.dead){this._msg(t,l),this._voice(t,a);return}let h=t.trip.computer;if(!h){let p=this.spot(L().copy(o.pos).addScaledVector(o.f,4e3),e),g=this.spot(L().copy(o.pos).addScaledVector(o.vd,4e3),e);g.back||(i.beginPath(),i.arc(g.x,g.y,6,0,7),i.stroke(),this.line(g.x-14,g.y,g.x-6,g.y),this.line(g.x+6,g.y,g.x+14,g.y),this.line(g.x,g.y-6,g.x,g.y-11)),p.back||(i.strokeStyle=Ii,this.line(p.x-7,p.y,p.x+7,p.y),this.line(p.x,p.y-7,p.x,p.y+7));let y=L(o.f.x,0,o.f.z).normalize(),E=L(-y.z,0,y.x);i.strokeStyle=Ii,i.save(),i.beginPath(),i.rect(l-130,r*.16,260,r*(t.inside?.42:.62)),i.clip();for(let w of[-60,-40,-20,0,20,40,60]){let T=w/57.3,v=L().copy(o.pos).addScaledVector(y,4e3*Math.cos(T));v.y+=4e3*Math.sin(T);let x=w?420:900,b=this.spot(L().copy(v).addScaledVector(E,-x),e),C=this.spot(L().copy(v).addScaledVector(E,x),e);if(b.back||C.back)continue;let R=(C.x-b.x)*.3,N=(C.y-b.y)*.3;i.setLineDash(w<0?[5,4]:[]),this.line(b.x,b.y,b.x+R,b.y+N),this.line(C.x,C.y,C.x-R,C.y-N),w&&this.text(Math.abs(w),b.x-10,b.y,10,Ii)}i.setLineDash([]),i.restore(),i.strokeStyle=yi}let c=l-(h?70:Math.min(170,n*.2)),d=l+(h?70:Math.min(170,n*.2)),u=h?r-a.b-34:r*.47,f=Math.round(o.speed),m=Math.max(0,Math.round(o.pos.y-(t.trip.phase?t.site.y+3:0)));i.lineWidth=1.2,i.strokeStyle=Ii,i.fillStyle="rgba(10,18,20,.28)";for(let[p,g]of[[c,54],[d,70]])i.fillRect(p-g/2,u-13,g,25),i.strokeRect(p-g/2,u-13,g,25);if(i.lineWidth=1.6,i.strokeStyle=yi,!h&&!t.trip.ground){let p=et((o.ps||0)/150,-1,1)*26,g=c+36,y=p<-7?De:yi;i.strokeStyle=Ii,this.line(g-4,u,g+4,u),Math.abs(p)>1.5&&(i.strokeStyle=i.fillStyle=y,i.lineWidth=2.5,this.line(g,u,g,u-p),i.beginPath(),i.moveTo(g,u-p-Math.sign(p)*7),i.lineTo(g-5,u-p),i.lineTo(g+5,u-p),i.fill(),i.lineWidth=1.6),i.strokeStyle=yi}if(this.text(f,c,u,18,o.lim==="STALL"?Ye:yi,"center",700),this.text("\u7BC0",c,u+21,10,Ii),this.text(m.toLocaleString(),d,u,18,t.pull?Ye:yi,"center",700),this.text(t.trip.phase?"\u516C\u5C3A\uFF08\u96E2\u8DD1\u9053\uFF09".replace("\u8DD1\u9053",t.site.ship?"\u7532\u677F":"\u8DD1\u9053"):"\u516C\u5C3A",d,u+21,10,Ii),!h){o.lim==="STALL"?Math.floor(t.time*5)%2&&this.text("\u5931\u901F\uFF0C\u653E\u9B06\u6416\u687F\u4E26\u52A0\u901F",l,r*.62,17,Ye,"center",700):o.lim&&this.text(o.lim==="G"?"G \u529B\u4E0A\u9650":"\u653B\u89D2\u4E0A\u9650",c,u+52,10,De),t.auto&&this.text("\u81EA\u52D5\u62C9\u8D77",l,r*.62,14,De,"center",700),this.text(`${o.gf.toFixed(1)} G`,c,u+37,11,o.gf>7?De:Ii);let p=(Math.round(Math.atan2(o.vd.x,-o.vd.z)*57.3)+360)%360;this.text(String(p).padStart(3,"0")+"\xB0",d,u+37,11,Ii)}if(this._radar(t,a),t.trip.phase==="GUIDE"&&this._gates(t,e,l),!h){for(let p of t.seen||[])if(p.h!==t.target&&p.d<4e4){let g=this.spot(p.h.pos,e);g.back||(i.strokeStyle=p.h.kind?Ye:De,i.globalAlpha=.75,i.beginPath(),i.moveTo(g.x,g.y-14),i.lineTo(g.x-5,g.y-21),i.lineTo(g.x+5,g.y-21),i.closePath(),i.stroke(),i.globalAlpha=1)}t.strike&&this._fleet(t,e,l),this._target(t,e,l)}if(t.hitMark>0){i.strokeStyle="#fff";let p=t.aim||{x:l,y:r*.4};for(let[g,y]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(p.x+g*7,p.y+y*7,p.x+g*14,p.y+y*14)}t.pull&&!t.auto&&o.lim!=="STALL"&&this.text("\u62C9\u8D77",l,r*.62,26,Ye,"center",800);let _=t.incoming||[];if(_.length&&!t.playerSafe){let p=Math.min(..._.map(g=>g.pos.distanceTo(o.pos)));Math.floor(t.time*5)%2&&this.text(`\u98DB\u5F48\u4F86\u8972 ${(p/1e3).toFixed(1)} \u516C\u91CC\uFF0C\u653E\u5E72\u64FE\u5F48\u4E26\u6025\u8F49`,l,this.my+25,15,Ye,"center",800),i.fillStyle=Ye;for(let g of _){let y=L().copy(g.pos).sub(o.pos),E=Math.atan2(y.dot(o.r),y.dot(o.f)),w=l+Math.sin(E)*r*.3,T=r*.47-Math.cos(E)*r*.3;i.save(),i.translate(w,T),i.rotate(E),i.beginPath(),i.moveTo(0,-9),i.lineTo(-7,6),i.lineTo(7,6),i.fill(),i.restore()}}else t.shipState==="LOCK"?this.text("\u6575\u8266\u96F7\u9054\u9396\u5B9A\uFF0C\u8CBC\u6D77\u98DB\uFF0C\u6216\u5074\u98DB\u653E\u5E72\u64FE\u5F48",l,this.my+25,14,Ye,"center",800):t.beingLocked?this.text("\u88AB\u6575\u65B9\u96F7\u9054\u9396\u5B9A",l,this.my+25,13,De):t.shipState==="TRACK"&&this.text(`\u6575\u8266\u96F7\u9054\u8FFD\u8E64\u4E2D ${Math.round(t.shipK*100)}%`,l,this.my+25,13,De);if(this._status(t,a),this._msg(t,l),this._voice(t,a),o.black>.02){let p=i.createRadialGradient(l,r/2,r*.2*(1-o.black),l,r/2,r*(1.1-o.black*.6));p.addColorStop(0,`rgba(0,0,0,${Math.max(0,o.black-.5)})`),p.addColorStop(1,`rgba(0,0,0,${Math.min(1,o.black*1.6)})`),i.fillStyle=p,i.fillRect(0,0,n,r)}t.flash>0&&(i.fillStyle=`rgba(220,40,30,${t.flash*.5})`,i.fillRect(0,0,n,r))}_target(t,e,i){let n=t.target,r=this.x,a=t.player,{w:o,h:l}=this;if(t.aim=null,!n)return;let h=n.pos.distanceTo(a.pos),c=this.spot(n.pos,e),d=t.locked?Ye:yi,u=(h/1e3).toFixed(1)+" \u516C\u91CC";if(r.strokeStyle=d,c.back||c.x<40||c.x>o-40||c.y<30||c.y>l-30){let g=L().copy(n.pos).sub(a.pos).applyQuaternion(e.quaternion.clone().invert()),y=Math.atan2(g.x,g.y),E=i+Math.sin(y)*Math.min(o*.35,270),w=l*.47-Math.cos(y)*l*.29;r.save(),r.translate(E,w),r.rotate(y),r.fillStyle=d,r.beginPath(),r.moveTo(0,-11),r.lineTo(-7,5),r.lineTo(0,1),r.lineTo(7,5),r.fill(),r.restore(),this.text(`${n.name||"\u76EE\u6A19"} ${u}`,E,w+(w>l*.5?-18:20),11,d);return}let f=15;t.locked&&(r.beginPath(),r.moveTo(c.x,c.y-f-3),r.lineTo(c.x+f+3,c.y),r.lineTo(c.x,c.y+f+3),r.lineTo(c.x-f-3,c.y),r.closePath(),r.stroke());for(let[g,y]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(c.x+g*f,c.y+y*(f-7),c.x+g*f,c.y+y*f,c.x+g*(f-7),c.y+y*f);let m=t.strike?.shipT&&this.spot(L().copy(t.strike.shipT.pos).setY(t.strike.shipT.c.deck+12),e),_=m&&!m.back&&Math.abs(m.x-c.x)<120&&Math.abs(m.y-c.y)<60;_?this.text(`${n.name||"\u76EE\u6A19"}\u3000${u}`,c.x+f+60,c.y-6,11,d,"left"):this.text(`${n.name||"\u76EE\u6A19"}\u3000${u}`,c.x,c.y+f+13,11,d);let p=n.hp/n.maxHp;if(p<1&&(r.fillStyle="rgba(0,0,0,.4)",r.fillRect(c.x-16,c.y-f-9,32,3),r.fillStyle=d,r.fillRect(c.x-16,c.y-f-9,32*p,3)),!t.locked&&t.lockT>0&&(r.beginPath(),r.arc(c.x,c.y,f+8,-1.57,-1.57+6.28*Math.min(1,t.lockT/(h<5e3?.55:1.15))),r.stroke()),t.locked&&this.text(n.isShip?a.n.asm?h<vn(a)?`${ti[a.arm]} \u53EF\u767C\u5C04`:`\u5C04\u7A0B ${(vn(a)/1e3).toFixed(0)} \u516C\u91CC\uFF0C\u518D\u9AD8\u6216\u518D\u8FD1\u4E00\u9EDE`:"\u7528\u6A5F\u7832\u653B\u64CA":h<5e3?"AIM-9X \u53EF\u767C\u5C04":h<15e3?"AIM-120 \u53EF\u767C\u5C04":"\u63A5\u8FD1\u4E2D",_?c.x+f+60:c.x,_?c.y-21:c.y-f-18,11,Ye,_?"left":"center"),h<1700){let g=this.spot(t.lead(n),e);g.back||(t.aim=g,r.strokeStyle=De,r.beginPath(),r.arc(g.x,g.y,9,0,7),r.stroke(),r.fillStyle=De,r.fillRect(g.x-1.5,g.y-1.5,3,3),this.text("\u6A5F\u7832",g.x,g.y-16,10,De))}}_radar(t,e){let i=this.x,n=Math.min(44,this.h*.115),r=e.l+14+n,a=e.t+10+n,o=t.player,l=n/(t.strike?48e3:26e3),h=Math.atan2(o.f.x,-o.f.z),c=Math.cos(h),d=Math.sin(h);i.fillStyle="rgba(6,20,26,.42)",i.beginPath(),i.arc(r,a,n,0,7),i.fill(),i.strokeStyle="rgba(141,255,185,.35)",i.lineWidth=1,i.stroke(),i.beginPath(),i.arc(r,a,n/2,0,7),i.stroke();let u=(f,m,_,p)=>{let g=f.x-o.pos.x,y=-(f.z-o.pos.z),E=(g*c-y*d)*l,w=(g*d+y*c)*l,T=Math.hypot(E,w);T>n-3&&(E*=(n-3)/T,w*=(n-3)/T),i.fillStyle=m,p?i.fillRect(r+E-_,a-w-_,2*_,2*_):(i.beginPath(),i.arc(r+E,a-w,_,0,7),i.fill())};i.save(),i.beginPath(),i.arc(r,a,n,0,7),i.clip();for(let f of t.ships){let m=f.radar.state;if(m==="SEARCH")continue;let _=f.pos.x-o.pos.x,p=o.pos.z-f.pos.z,g=r+(_*c-p*d)*l,y=a-(_*d+p*c)*l;i.strokeStyle=m==="LOCK"?Ye:De,i.lineWidth=m==="LOCK"?1.8:1,t.strike||(i.beginPath(),i.arc(g,y,11e3*l,0,7),i.stroke()),this.line(r,a,g,y)}if(i.restore(),u(t.base,Fr,3,!0),t.strike){for(let f of t.strike.alive)u(f.pos,f===t.strike.shipT?"#fff":f.out?Ii:Ye,2.4,!0);for(let f of t.strike.wings)f.airborne&&u(f.jet.pos,Fr,1.8)}for(let f of t.seen||[])u(f.h.pos,f.h===t.target?"#fff":f.h.kind?Ye:De,f.h.big?3:2.2,f.h.isShip);for(let f of t.incoming||[])u(f.pos,Ye,2);i.fillStyle=yi,i.beginPath(),i.moveTo(r,a-5),i.lineTo(r-3.5,a+4),i.lineTo(r+3.5,a+4),i.fill(),i.lineWidth=1.6}_status(t,e){let i=this.x,n=e.l+14+2*Math.min(44,this.h*.115)+12,r=t.player,a=e.t+18,o=(l,h,c)=>{this.text(l,n,a,11,"#e6f4ee","left"),i.fillStyle="rgba(6,20,26,.5)",i.fillRect(n+58,a-3,62,6),i.fillStyle=h<.35?Ye:h<.7?De:c,i.fillRect(n+58,a-3,62*et(h,0,1),6),a+=16};o("\u6A5F\u9AD4",r.hp/r.maxHp,yi);for(let l of t.sites)o(l.name,l.hp/l.maxHp,"#7ec8ff");if(t.strike)return this._flights(t,n,a,e);this.text(`\u7B2C ${t.wave} / 3 \u6CE2\u3000\u5269 ${t.hostiles().filter(l=>!l.kind).length+t.ships.length}\u3000\u6A5F ${t.lives}`,n,a,11,"#e6f4ee","left")}_flights(t,e,i,n){let r=t.strike,a=this.x,o=r.ships[0],l=o.hp/o.maxHp,[h,c]=r.radars(),d="#e6f4ee",u=m=>r.wings.filter(_=>_.role===m&&_.alive).length+(r.role===m&&!t.dead?1:0);if(this.text("\u5C71\u6771\u8266",e,i,11,d,"left"),a.fillStyle="rgba(6,20,26,.5)",a.fillRect(e+58,i-3,62,6),a.fillStyle=Ye,a.fillRect(e+58,i-3,62*et(l,0,1),6),this.text(`\u6575\u8266 ${r.alive.length}/7\u3000\u96F7\u9054 ${h}/${c}\u3000\u6575\u6A5F ${t.jets.length}`,e,i+16,11,d,"left"),this.text(`\u58D3\u5236 ${u("SEAD")}/5\u3000\u53CD\u8266 ${u("SEA")}/5\u3000\u968A\u53CB${r.engaged?r.order==="HOLD"?"\u5F85\u547D":"\u653B\u64CA":"\u7DE8\u968A\u4E2D"}`,e,i+32,11,Fr,"left"),t.trip.computer)return;let f=n.t+10+2*Math.min(44,this.h*.115)+18;f=Math.max(f,i+52);for(let[m,_]of r.log.slice().reverse())r.clock-m<7&&(this.text(_,n.l+14,f,11,"rgba(214,232,240,.9)","left",400),f+=15)}_fleet(t,e,i){let n=t.strike,r=this.x,a=t.player,{w:o,h:l}=this,h=[];for(let c of n.wings)if(c.airborne){let d=c.jet.pos.distanceTo(a.pos);if(d>9e3)continue;let u=this.spot(c.jet.pos,e);if(u.back)continue;r.strokeStyle=Fr,this.line(u.x-5,u.y-11,u.x,u.y-16,u.x+5,u.y-11),d<3500&&this.text(c.name,u.x,u.y-25,10,Fr)}for(let c of[...n.alive].sort((d,u)=>(u===n.shipT)-(d===n.shipT))){let d=c.pos.distanceTo(a.pos),u=c===n.shipT;if(d>8e4&&!u)continue;let f=this.spot(L().copy(c.pos).setY(c.c.deck+12),e),m=u?De:c.out?Ii:Ye;if(f.back||f.x<40||f.x>o-40||f.y<30||f.y>l-30){if(!u)continue;let p=L().copy(c.pos).sub(a.pos).applyQuaternion(e.quaternion.clone().invert()),g=Math.atan2(p.x,p.y),y=i+Math.sin(g)*Math.min(o*.3,230),E=l*.47-Math.cos(g)*l*.25;r.save(),r.translate(y,E),r.rotate(g),r.fillStyle=De,r.beginPath(),r.moveTo(0,-9),r.lineTo(-6,5),r.lineTo(6,5),r.fill(),r.restore(),this.text(`${c.name} ${(d/1e3).toFixed(0)} \u516C\u91CC`,y,E+18,11,De);continue}if(r.strokeStyle=m,r.lineWidth=u?2:1.2,r.strokeRect(f.x-7,f.y-5,14,10),r.lineWidth=1.6,!(!u&&h.some(p=>Math.abs(p[0]-f.x)<62&&Math.abs(p[1]-f.y)<34))&&(h.push([f.x,f.y]),this.text(u?`${c.name}\u3000${(d/1e3).toFixed(0)} \u516C\u91CC`:c.name,f.x,f.y+16,u?12:10,m),u)){let p=vn(a),g=c.c.radar?c.out?"\u96F7\u9054\u5931\u6548":c.jam>.3?"\u96F7\u9054\u53D7\u5E72\u64FE":"\u96F7\u9054\u904B\u4F5C\u4E2D":"\u6C92\u6709\u96F7\u9054";this.text(g,f.x,f.y+30,10,c.out?Ii:c.jam>.3?Fr:De),a.max.asm&&this.text(a.n.asm?d<p?`${ti[a.arm]} \u53EF\u767C\u5C04`:`\u5C04\u7A0B ${(p/1e3).toFixed(0)} \u516C\u91CC`:`${ti[a.arm]} \u7528\u5B8C\uFF0C\u8FD4\u822A\u88DC\u5F48`,f.x,f.y-15,11,a.n.asm&&d<p?Ye:De)}}}_voice(t,e){let i=t.strike?.awacs.voice.now,n=this.x;if(!i)return;let r=e.l+172,a=this.w-e.r-238,o=a-r-16,l=this.w<760?12:15,h=(r+a)/2;n.font=`700 ${l}px B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`;let c=yh[i.who],d=n.measureText(c).width+10,u=[["",d]];for(let p of i.text.match(/[^，。！：]+[，。！：]?/g)){let g=n.measureText(p).width,y=u[u.length-1];y[1]+g>o&&y[0]?u.push([p,g]):(y[0]+=p,y[1]+=g)}let f=l*1.45,m=Math.max(...u.map(p=>p[1])),_=this.h-e.b-(t.trip.computer?66:10)-f*u.length;n.fillStyle="rgba(6,14,18,.62)",n.fillRect(h-m/2-8,_-3,m+16,f*u.length+6),u.forEach(([p,g],y)=>{let E=h-g/2,w=_+f*(y+.5);y||this.text(c,E,w,l,"#ffc65c","left",700),this.text(p,E+(y?0:d),w,l,"#eef2f4","left",700)})}_msg(t,e){t.msg&&this.text(t.msg.s,e,this.my,16,t.msg.bad?De:"#eafff3","center",700),t.trip.label&&t.trip.computer&&this.text(t.trip.label,e,this.my+21,12,Ii)}_gates(t,e,i){let n=this.x,{o:r,r:a}=t.trip.gates(),o=t.trip.g;for(let l of r){if(o&&l.d>o.along-40)continue;let h=[[-1,-.62],[1,-.62],[1,.62],[-1,.62]].map(([c,d])=>this.spot(L().copy(l.p).addScaledVector(a,c*l.w).add(L(0,d*l.w,0)),e));h.some(c=>c.back)||(n.strokeStyle=yi,n.globalAlpha=et(1.15-(o.along-l.d)/4200,.25,1),n.beginPath(),h.forEach((c,d)=>d?n.lineTo(c.x,c.y):n.moveTo(c.x,c.y)),n.closePath(),n.stroke())}if(n.globalAlpha=1,!!o)if(o.along>6500||o.along<-300){let l=t.site,h=[Math.sin(l.chi),Math.cos(l.chi)],c=L(l.touch[0]-h[0]*6e3,l.y+330,-(l.touch[1]-h[1]*6e3)),d=this.spot(c,e),u=t.player,f=c.distanceTo(u.pos);if(!d.back&&d.x>20&&d.x<this.w-20&&d.y>20&&d.y<this.h-20)n.strokeStyle=yi,n.strokeRect(d.x-12,d.y-12,24,24),this.text(`\u9032\u5834\u9EDE ${(f/1e3).toFixed(1)} \u516C\u91CC`,d.x,d.y+24,11);else{let m=L().copy(c).sub(u.pos),_=Math.atan2(m.dot(u.r),m.dot(u.f));this.text(`${_>0?"\u53F3\u8F49 \u25B6":"\u25C0 \u5DE6\u8F49"}\u3000\u9032\u5834\u9EDE ${(f/1e3).toFixed(1)} \u516C\u91CC`,i,this.h*.3,13)}}else{let l=t.player.speed,h=t.player.c.vref;this.text(`${Math.round(o.along)} \u516C\u5C3A\u3000${o.high>12+o.along*.012?"\u504F\u9AD8":o.high<-8-o.along*.012?"\u504F\u4F4E":"\u9AD8\u5EA6\u6B63\u78BA"}\u3000${l>h+25?"\u592A\u5FEB":l<h-18?"\u592A\u6162":"\u901F\u5EA6\u6B63\u78BA"}\uFF08${h} \u7BC0\uFF09`,i,this.h*.74,13,Math.abs(o.high)<12+o.along*.012?yi:De)}}};var zu=["ext_idle","ext_mil","ext_ab","int_mil","wind_low","gun_loop","warning","enemy_lock","roll"],P1=["gun_tail","missile_launch","missile_pass","blast_near_0","blast_far_0","blast_kill","crash","flare_0","altitude_warning","lock_seeking","lock_solid","reload","gear","tyre","scramble_alarm","burner_light","asm_launch","jsow_release","ship_hit","ship_sink","ciws","jammer","hawkeye","klaxon","radio"],Ph=class{constructor(){this.b={},this.l={},this.volume=1,this.listener=null}unlock(){if(this.c){this.c.state!=="running"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let i=e.createDynamicsCompressor();this.out=e.createGain(),this.out.gain.value=this.volume,this.out.connect(i),i.connect(e.destination),e.resume();for(let n of[...zu,...P1])fetch(ih(n)).then(r=>r.arrayBuffer()).then(r=>new Promise((a,o)=>e.decodeAudioData(r,a,o))).then(r=>{this.b[n]=r,zu.includes(n)&&this._loop(n,r)}).catch(r=>console.warn("sound",n,r))}_loop(t,e){let i=this.c,n=e.sampleRate,r=Math.round(.06*n),a=Math.round(.12*n),o=e.length-2*r-a;if(o<n*.2){this._run(t,e);return}let l=i.createBuffer(1,o,n),h=e.getChannelData(0),c=l.getChannelData(0);for(let d=0;d<o;d++){let u=d<a?d/a:1;c[d]=h[r+d]*u+(d<a?h[r+o+d]*(1-u):0)}this._run(t,l)}_run(t,e){let i=this.c.createBufferSource(),n=this.c.createGain();i.buffer=e,i.loop=!0,n.gain.value=0,i.connect(n),n.connect(this.out),i.start(),this.l[t]={s:i,g:n}}async voices(t){if(this.vb||!this.c)return;let e=await fetch(ih("voice")).then(a=>a.arrayBuffer()),i=await new Promise((a,o)=>this.c.decodeAudioData(e,a,o)),n=i.getChannelData(0),r=0;for(;r<n.length&&Math.abs(n[r])<.02;)r++;this.late=r/i.sampleRate-t.index.voice.onset,this.vb=i}speak(t){if(this.hush(),!this.vb||this.c.state!=="running")return;let e=this.vg=this.c.createGain();e.gain.value=1.25,e.connect(this.out);let i=this.c.currentTime+.03;for(let[n,r]of t){let a=this.c.createBufferSource();a.buffer=this.vb,a.connect(e),a.start(i,Math.max(0,n+this.late),r+.04),i+=r}this.until=i}hush(){if(!this.vg)return;let t=this.vg;this.vg=null,this.until=0,t.gain.setTargetAtTime(0,this.c.currentTime,.03),setTimeout(()=>t.disconnect(),200)}set(t,e,i=1){let n=this.l[t];if(!n)return;let r=this.c.currentTime;n.g.gain.setTargetAtTime(e,r,.08),n.s.playbackRate.setTargetAtTime(i,r,.12)}play(t,e=1,i=1,n=0){let r=this.b[t];if(!r||this.c.state!=="running")return;let a=this.c.createBufferSource(),o=this.c.createGain();if(a.buffer=r,a.playbackRate.value=i,o.gain.value=e,a.connect(o),this.c.createStereoPanner){let l=this.c.createStereoPanner();l.pan.value=n,o.connect(l),l.connect(this.out)}else o.connect(this.out);return a.start(),a}at(t,e,i=1,n=0){let r=this.listener;if(!r)return this.play(t,i);let a=e.x-r.position.x,o=e.y-r.position.y,l=e.z-r.position.z,h=Math.hypot(a,o,l),c=r.matrixWorld.elements,d=Math.max(n,i*Math.min(1,260/(h+120))*1.3);if(d<.015)return;let u=Math.min(2.5,h/1400)*1e3,f=(a*c[0]+o*c[1]+l*c[2])/(h+1)*.7;setTimeout(()=>this.play(t,d,.94+Math.random()*.12,f),u)}engine(t,e,i=0,n=!1){let r=(n?.45:1)*(this.until>this.c?.currentTime?.55:1);this.set("ext_idle",t>.01?.28*(1-t*.7)*r:0,.9+t*.4),this.set("ext_mil",n?0:.5*t*t*r,.75+t*.35),this.set("int_mil",n?.6*t:0,.8+t*.3),this.set("ext_ab",.65*e*r,1),this.set("wind_low",Math.min(.5,(i/900)**2*.6)*(n?1.2:.7),.8+i/1400)}gun(t){t!==this.g&&(this.g=t,this.set("gun_loop",t?.8:0),t||this.play("gun_tail",.6))}alarms(t,e,i){this.set("warning",t?.5:0),this.set("enemy_lock",e&&!t?.25:0),this.set("roll",i,.7+i)}quiet(t){this.c&&(t?this.c.suspend():this.c.resume())}silence(){for(let t of zu)this.set(t,0);this.g=!1}};var L1=["F22","F16","F15","F35","F18","EA18G","J15","J31"],Hu={B52:49,B1:45,B2:46},zp=[...hs.map(s=>[s.key,s.full,s.len]),["SHANDONG","\u5C71\u6771\u8266",305],["DESTROYER","055 \u9A45\u9010\u8266",180],["FRIGATE","054A \u8B77\u885B\u8266",134],["SHIP901","901 \u88DC\u7D66\u8266",241]],D1={F22:1,F16:1,F15:1,F35:1,F18:1,EA18G:1,J15:1,J31:1,E2D:1},Lh={front:["\u524D",0,4],rear:["\u5F8C",180,6],left:["\u5DE6",-90,3],right:["\u53F3",90,3],top:["\u4E0A",180,86],below:["\u4E0B",0,-80]},Gu=s=>Ci[s]?.name||fu[s].name,Hp=s=>new re().setFromAxisAngle(L(0,1,0),Math.atan2(-s.x,-s.z)),Gp=L(),N1=L(),F1=L(),Dh=class{constructor(t){this.G=t,this.W=t.world,this.copies=[],this.gear=!1,this.at=L(),this.yaw=this.el=0,this.dist=30,this.off=L(),this.i=0,this.gone=!1,this.list=this.gather(),this.show(0)}get now(){return this.list[this.i]}gather(){let t=this.G,e=[],i=new Set,n=(l,h,c)=>{i.add(l.key),e.push({name:c||Gu(l.key),side:h,len:18,key:l.key,jet:l,where:()=>[l.pos,l.q]})},r=(l,h,c,d,u=9)=>{i.add(l.key),e.push({name:h,side:c,len:d,key:l.key,ship:!0,h:u,where:()=>[l.pos,l.q]})},a=Object.fromEntries(zp.map(l=>[l[0],l[1]]));t.dead||(n(t.player,"\u4F60\u7684\u6230\u6A5F"),e[0].mine=!0);let o=t.strike;if(o)for(let l of o.wings)l.shown&&n(l.jet,"\u968A\u53CB",l.name);for(let l of t.jets)l.hp>0&&n(l,"\u6575\u6A5F");for(let l of t.bombers)l.hp>0&&(i.add(l.key),e.push({name:Gu(l.key),side:"\u6575\u6A5F",len:Hu[l.key],key:l.key,where:()=>[l.pos,l.q]}));if(o){i.add("E2D");let l=o.hawkeye;e.push({name:"E-2D \u9810\u8B66\u6A5F",side:"\u53CB\u8ECD",len:22,key:"E2D",where:()=>[l.g.position,l.g.quaternion]})}if(t.site.ship){let l=L(0,0,0),h=new re;e.push({name:"\u7518\u8FFA\u8FEA\u865F\u822A\u7A7A\u6BCD\u8266",side:"\u53CB\u8ECD",len:333,key:"CARRIER",ship:!0,h:16,where:()=>[l,h]});for(let c of o?o.raid.escorts:t.friends)c.hp>0&&r(c,c.full,"\u53CB\u8ECD",c.len);for(let c of t.ships)c.hp>0&&r(c,o?c.name:a[c.key],"\u6575\u8266",c.len||(c.key==="FRIGATE"?134:155))}return this.more(e,i,t.site.ship),e}more(t,e,i){let n=this.G,r=this.W,a=n.player.pos,o=Hp(n.player.f),l=(u,f)=>L(u,0,-f).applyQuaternion(o).add(a),h=0;for(let u of[...L1,...Object.keys(Hu),"E2D"]){if(e.has(u))continue;let f=l(420+90*(h%4),260+110*(h/4|0));h++,f.y=Math.max(a.y+160,r.height(f.x,f.z)+400);let m={name:u==="E2D"?"E-2D \u9810\u8B66\u6A5F":Gu(u),side:"\u5C55\u793A",len:u==="E2D"?22:Hu[u]||18,key:u,copy:!0,where:()=>[f,o]};t.push(m)}if(!i)return;let c=t.filter(u=>u.ship).map(u=>u.where()[0]),d=u=>c.every(f=>Math.hypot(f.x-u.x,f.z-u.z)>650);for(let[u,f,m]of zp){if(e.has(u))continue;let _=null;for(let p of[1800,2700,3600,4500])for(let g=0;g<9&&!_;g++){let y=.4+g*.69,E=l(Math.sin(y)*p,Math.cos(y)*p).setY(0);d(E)&&(_=E)}if(!_)return;c.push(_),t.push({name:f,side:"\u5C55\u793A",len:m,key:u,ship:!0,copy:!0,h:9,where:()=>[_,o]})}}async build(t){if(t.asked)return;t.asked=!0;let e=this.W,i;try{if(t.key==="E2D"){let n=new Dr(e,L(),L(0,0,-1));n.g.visible=!0,i={update:(r,a,o)=>{n.g.position.copy(r),n.g.quaternion.copy(a),n.gear.visible=o.gear>.5},dispose:()=>n.dispose()}}else t.ship?i=await e.ship(t):(i=await e.aircraft(t.key,!0,!1,t.key==="EA18G"?"SEAD":"AIR"),i.nearD=400,i.setStores({SRM:9,LRM:12,ASM:9}))}catch(n){console.warn("spectator",n),t.asked=!1;return}if(this.gone)return i.dispose();t.craft=i,this.copies.push(i)}async refine(t){let e=this.G,i=t.jet,n=e.crafts,r=n?.get(i);if(!(!i||t.mine||t.asked||!r||r.has)){t.asked=!0;try{let a=await this.W.aircraft(i.key,!0,!1,i.wing?.task);a.nearD=130,n===e.crafts&&n.get(i)===r?(r.dispose(),n.set(i,a)):a.dispose()}catch{t.asked=!1}}}show(t,e=35,i=12){let n=this.list.length;this.i=(t+n)%n;let r=this.now,[,a]=r.where(),o=innerWidth/innerHeight,l=i<-45&&(r.ship||r.mine&&this.G.trip.ground);r.copy?this.build(r):this.refine(r),l&&(e=r.ship?30:13,i=r.ship?1:-4),r.ship&&i>45&&(e=90),this.yaw=e/57.3,this.el=i/57.3,this.off.set(0,0,0),this.dist=r.len*(r.ship?.85:r.len<30?1.2:1)*(!r.ship&&Math.abs(i)>45?1.3:1)/Math.min(1,o/1.7),this.min=r.ship?12:4,this.base=Hp(Gp.set(0,0,-1).applyQuaternion(a)).clone()}side(t){this.show(this.i,Lh[t][1],Lh[t][2])}turn(t,e){this.yaw+=t*.007,this.el=et(this.el+e*.006,-1.5,1.5)}zoom(t){this.dist=et(this.dist*t,this.min,1500)}move(t,e){let i=this.W.cam,n=2*Math.tan(i.fov/114.6)*this.dist/innerHeight;this.off.addScaledVector(Gp.setFromMatrixColumn(i.matrixWorld,0),-t*n).addScaledVector(N1.setFromMatrixColumn(i.matrixWorld,1),e*n);let r=this.now.len*4+200;this.off.length()>r&&this.off.setLength(r)}get wheels(){let t=this.now;return t.copy&&!!D1[t.key]}tick(){let t=this.now,e=this.G,i=this.W.cam;for(let h of this.list)h.craft&&h.craft.update(...h.where(),{gear:this.gear?1:0});let n=this.at.copy(t.where()[0]).add(this.off);n.y+=t.h||0;let r=this.el,a=F1.set(Math.sin(this.yaw)*Math.cos(r),Math.sin(r),-Math.cos(this.yaw)*Math.cos(r)).applyQuaternion(this.base);i.position.copy(n).addScaledVector(a,this.dist);let o=i.position,l=this.W.height(o.x,o.z)+(e.site.ship?.8:1);e.site.ship&&o.x>-43&&o.x<37&&-o.z>-121&&-o.z<207&&n.y>e.site.y-1?l=e.site.y+.4:!e.site.ship&&Math.hypot(o.x,o.z)<1500&&(l=Math.max(l,e.site.y+.4)),o.y<l&&(o.y=l),i.up.set(0,1,0),i.lookAt(n),(i.fov!==45||i.near!==.5)&&(i.fov=45,i.near=i.userData.n=.5,i.updateProjectionMatrix())}dispose(){this.gone=!0;for(let t of this.copies)t.dispose()}};var nt=s=>document.querySelector(s),Pi=document.body,Uh=new URLSearchParams(location.search),qp=matchMedia("(pointer: coarse)").matches,Bt={quality:qp?"medium":"high",expert:!1,invert:!1,sens:1,volume:1,mission:0,jet:"F22",load:{F35:"AIR",F18:"SEA"}};try{let s=JSON.parse(localStorage.getItem("vd-mobile")||"{}");Object.assign(Bt,s,{load:{...Bt.load,...s.load}})}catch{}Uh.get("q")&&(Bt.quality=Uh.get("q"));var Za=()=>{try{localStorage.setItem("vd-mobile",JSON.stringify(Bt))}catch{}},Kt={x:0,y:0,thr:.75,ab:!1,gun:!1,get expert(){return Bt.expert}},_e=new Ph,Fh=new Ih(nt("#hud"));_e.volume=Bt.volume;var ue,j,Li="load",Ge="chase",pe={a:0,e:.12,d:22,on:!1,back:0},ds=new re,Gs=null,fs=0,Vu=!1;function U1(){let s=getComputedStyle(nt("#probe"));return{l:parseFloat(s.paddingLeft)||0,r:parseFloat(s.paddingRight)||0,t:parseFloat(s.paddingTop)||0,b:parseFloat(s.paddingBottom)||0}}function Ju(){ue?.resize(),Fh.resize(innerWidth,innerHeight,U1()),Pi.classList.toggle("tall",innerHeight>innerWidth)}addEventListener("resize",Ju);addEventListener("orientationchange",()=>setTimeout(Ju,300));var Ka=s=>{Li=s,Pi.dataset.mode=s},ci=s=>{document.querySelectorAll(".panel").forEach(t=>t.hidden=t.id!==s),Pi.classList.toggle("modal",!!s)},Wu=nt("#stick"),Yp=nt("#knob"),Or=null,qa=null,Nh=56,Vp=s=>{let t=Math.abs(s);return t<.06?0:Math.sign(s)*((t-.06)/.94)**1.35};nt("#padL").addEventListener("pointerdown",s=>{if(Or===null){Or=s.pointerId,qa=[s.clientX,s.clientY],Wu.style.transform=`translate(${qa[0]}px,${qa[1]}px)`,Wu.classList.add("on");try{s.currentTarget.setPointerCapture(Or)}catch{}s.preventDefault()}});var O1=s=>{if(s.pointerId!==Or)return;let t=(s.clientX-qa[0])/Nh,e=(s.clientY-qa[1])/Nh,i=Math.hypot(t,e);i>1&&(t/=i,e/=i),Yp.style.transform=`translate(${t*Nh}px,${e*Nh}px)`,Kt.x=et(Vp(t)*Bt.sens,-1,1),Kt.y=et(Vp(e)*Bt.sens,-1,1)*(Bt.invert?-1:1)},k1=s=>{s.pointerId===Or&&(Or=null,Kt.x=Kt.y=0,Yp.style.transform="",Wu.classList.remove("on"))};nt("#padL").addEventListener("pointermove",O1);for(let s of["pointerup","pointercancel","lostpointercapture"])nt("#padL").addEventListener(s,k1);var ii={a:0,e:0},Wp=0,Hs=new Map,Ya=0,Oh=nt("#padR");Oh.addEventListener("pointerdown",s=>{let t=performance.now();t-Wp<300&&Ge==="pit"&&(ii.a=ii.e=0),Wp=t,Hs.set(s.pointerId,[s.clientX,s.clientY]);try{Oh.setPointerCapture(s.pointerId)}catch{}Ya=0});Oh.addEventListener("pointermove",s=>{let t=Hs.get(s.pointerId);if(!t)return;let e=s.clientX-t[0],i=s.clientY-t[1];if(Hs.set(s.pointerId,[s.clientX,s.clientY]),Hs.size>1){let n=[...Hs.values()],r=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1]);Ya&&(pe.d=et(pe.d*Ya/r,12,90)),Ya=r;return}if(Ge==="pit"&&j.inside){ii.a=et(ii.a-e*.006,-2.6,2.6),ii.e=et(ii.e-i*.005,-1,1.2);return}pe.a-=e*.008,pe.e=et(pe.e+i*.006,-1.2,1.35),pe.on=!0,pe.back=1.6});for(let s of["pointerup","pointercancel"])Oh.addEventListener(s,t=>{Hs.delete(t.pointerId),Ya=0});var Ja=nt("#thr"),kh=null,$p=s=>{let t=Ja.getBoundingClientRect();Kt.thr=et(1-(s.clientY-t.top-14)/(t.height-28),0,1)};Ja.addEventListener("pointerdown",s=>{kh=s.pointerId;try{Ja.setPointerCapture(kh)}catch{}$p(s)});Ja.addEventListener("pointermove",s=>{s.pointerId===kh&&$p(s)});for(let s of["pointerup","pointercancel"])Ja.addEventListener(s,()=>kh=null);var ui=(s,t,e)=>{let i=nt(s);i.addEventListener("pointerdown",n=>{n.preventDefault(),i.classList.add("down");try{i.setPointerCapture(n.pointerId)}catch{}t(),navigator.vibrate?.(8)});for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,()=>{i.classList.remove("down"),e?.()})};ui("#gun",()=>Kt.gun=!0,()=>Kt.gun=!1);ui("#srm",()=>j.shoot("SRM"));ui("#lrm",()=>j.shoot("LRM"));ui("#asm",()=>j.shoot("ASM"));ui("#cm",()=>j.counter());ui("#jam",()=>j.strike?.jam());ui("#order",()=>j.strike?.toggle());ui("#ship",()=>j.strike?.next());ui("#ab",()=>{Kt.ab=!Kt.ab,Kt.ab&&(Kt.thr=1)});ui("#next",()=>j.cycle());ui("#view",()=>{Ge={chase:"pit",pit:"orbit",orbit:"chase"}[Ge],pe.a=0,pe.e=Ge==="orbit"?.25:.12,pe.on=!1,ii.a=ii.e=0,j.say({chase:"\u8FFD\u5C3E\u8996\u89D2",pit:"\u5EA7\u8259\u8996\u89D2\uFF0C\u62D6\u66F3\u8F49\u982D\uFF0C\u9EDE\u5169\u4E0B\u56DE\u6B63",orbit:"\u74B0\u7E5E\u8996\u89D2\uFF0C\u62D6\u66F3\u756B\u9762\u8F49\u52D5"}[Ge])});ui("#rtb",()=>{let s=j.trip;if(!j.dead){if(s.computer&&s.phase!=="TRANSIT"&&s.phase!=="FINAL")return j.say("\u5730\u52E4\u4F5C\u696D\u4E2D\uFF0C\u53EF\u6309\u300C\u5FEB\u8F49\u300D");if(s.phase==="READY")return j.say("\u5DF2\u5728\u5730\u9762");nt("#rtbNo").textContent=s.phase?"\u53D6\u6D88\u8FD4\u822A":"\u7E7C\u7E8C\u4F5C\u6230",ci("rtbP")}});ui("#swap",()=>Kp());ui("#skip",()=>j.trip.skip());ui("#pause",()=>Bh(!0));ui("#filmX",()=>j.film?.end());nt("#rtbA").onclick=()=>{ci(),j.trip.start(!0)};nt("#rtbM").onclick=()=>{ci(),j.trip.computer&&j.trip.release("\u7531\u4F60\u64CD\u63A7"),j.trip.start(!1)};nt("#rtbNo").onclick=()=>{ci(),j.trip.phase&&j.trip.cancel()};var $a=!1,Vs="AIR";function Kp(){j.swapReady()&&(Vs=j.role==="SEAD"?"AIR":j.role,nt("#upP").hidden=!0,Jp(),ci("swapP"))}function Jp(){let s=j.player.key,t=j.trip.phase==="REARM",e=t&&j.mission.jets.some(i=>ss[i]);nt("#swapH").textContent=e?"\u6230\u6A5F\u8207\u6B66\u5668\u642D\u914D":"\u63DB\u6230\u6A5F",nt("#swapS").textContent=e?"\u5148\u9078\u5236\u7A7A\u6216\u5236\u6D77\uFF0C\u518D\u9EDE\u6230\u6A5F\u3002\u5730\u52E4\u6703\u91CD\u65B0\u639B\u5F48\u4E26\u5168\u90E8\u88DD\u6EFF\u3002":t?"\u5730\u52E4\u6703\u628A\u65B0\u6230\u6A5F\u7684\u5F48\u85E5\u5168\u90E8\u88DD\u6EFF\u3002":"\u7A7A\u4E2D\u63DB\u6A5F\u6703\u4FDD\u7559\u76EE\u524D\u7684\u5F48\u85E5\u3001\u8010\u4E45\u6BD4\u4F8B\uFF0C\u8981\u88DC\u5F48\u8ACB\u8FD4\u822A\u3002",nt("#swapR").innerHTML=e?jp(Vs):"",nt("#swapJ").innerHTML=j.mission.jets.map(i=>{let[n,r]=Ci[i].name.split(/ (.+)/),a=Fs(i,Vs),o=i===s&&rs(i,Vs)===j.role;return`<button data-k="${i}" aria-pressed="${o}"><b>${n}</b><span>${r}</span><span>${a.srm?`AIM-9X ${a.srm}\u3000`:""}AIM-120 ${a.lrm}${a.asm?`\u3000${ti[a.arm]} ${a.asm}`:""}</span><span>${o?"\u76EE\u524D\u99D5\u99DB":i===s?"\u6539\u639B\u9019\u7D44\u6B66\u5668":`\u6700\u5927\u904E\u8F09 ${Ci[i].g} G`}</span></button>`}).join("")}nt("#swapR").onclick=s=>{let t=s.target.closest("button")?.dataset.role;t&&!$a&&(Vs=t,Jp())};var Xu=()=>{ci(),j.upgrade&&(nt("#upP").hidden=!1),fs=performance.now()};nt("#swapNo").onclick=()=>{$a||Xu()};nt("#swapJ").onclick=async s=>{let t=s.target.closest("button")?.dataset.k;if(!(!t||$a)){if(t===j.player.key&&rs(t,Vs)===j.role)return Xu();$a=!0,nt("#swapS").textContent=t===j.player.key?"\u6539\u639B\u4E2D":"\u63DB\u6A5F\u4E2D";try{await j.swap(t,Vs)&&(Bt.jet=t,Bt.load[t]&&(Bt.load[t]=j.role),Za(),Qu(),ii.a=ii.e=0),Xu()}catch(e){console.error(e),nt("#swapS").textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21"}$a=!1}};var Bh=s=>{Li!=="play"||j.over?.done||!nt("#swapP").hidden||s&&!nt("#upP").hidden||(ci(s?"pauseP":null),_e.quiet(s),s||(fs=performance.now()))};nt("#resume").onclick=()=>Bh(!1);nt("#restart").onclick=()=>{_e.quiet(!1),Vh()};nt("#quit").onclick=nt("#endMenu").onclick=()=>{_e.quiet(!1),Yu()};nt("#again").onclick=()=>Vh();var he=null,ja=()=>{let s=he.now;nt("#seeN").textContent=s.name,nt("#seeI").textContent=`${s.side}\uFF0C${he.i+1} / ${he.list.length}`,nt("#seeG").hidden=!he.wheels,nt("#seeG").setAttribute("aria-pressed",he.gear)},Zp=()=>{j.film||j.over||he||(ci(null),Pi.classList.add("see"),nt("#see").hidden=!1,nt("#see").classList.remove("bare"),he=new Dh(j),ja())},Zu=()=>{he&&(he.dispose(),he=null,nt("#see").hidden=!0,Pi.classList.remove("see"),j.cut=.1,ci("pauseP"))};nt("#seeS").innerHTML=Object.entries(Lh).map(([s,[t]])=>`<button data-s="${s}">${t}</button>`).join("");nt("#lookB").onclick=Zp;nt("#seeX").onclick=Zu;nt("#seeP").onclick=()=>{he.show(he.i-1),ja()};nt("#seeQ").onclick=()=>{he.show(he.i+1),ja()};nt("#seeS").onclick=s=>{let t=s.target.closest("button")?.dataset.s;t&&he.side(t)};nt("#seeG").onclick=()=>{he.gear=!he.gear,ja()};{let s=new Map,t=nt("#seeV"),e=0,i=!1;t.addEventListener("pointerdown",n=>{s.size||(e=0,i=!1),s.set(n.pointerId,[n.clientX,n.clientY]),i||=s.size>1;try{t.setPointerCapture(n.pointerId)}catch{}}),t.addEventListener("pointermove",n=>{let r=s.get(n.pointerId);if(!r||!he)return;let a=[n.clientX,n.clientY],o=a[0]-r[0],l=a[1]-r[1];if(e+=Math.abs(o)+Math.abs(l),s.size===1)he.turn(o,l);else if(s.size===2){let h=[...s].find(u=>u[0]!==n.pointerId)[1],c=Math.hypot(r[0]-h[0],r[1]-h[1]),d=Math.hypot(a[0]-h[0],a[1]-h[1]);c>8&&d>8&&he.zoom(c/d),he.move(o/2,l/2)}s.set(n.pointerId,a)});for(let n of["pointerup","pointercancel"])t.addEventListener(n,r=>{s.delete(r.pointerId)&&!s.size&&!i&&e<8&&n==="pointerup"&&nt("#see").classList.toggle("bare")});t.addEventListener("wheel",n=>he?.zoom(Math.exp(n.deltaY*.001)),{passive:!0})}document.addEventListener("visibilitychange",()=>{if(document.hidden){if(he)return;Li==="play"?Bh(!0):_e.quiet(!0)}else Li!=="play"&&_e.quiet(!1)});for(let s of["pointerup","touchend","keydown"])addEventListener(s,()=>_e.unlock(),{passive:!0});for(let s of["contextmenu","gesturestart","dblclick","selectstart"])addEventListener(s,t=>t.preventDefault());addEventListener("touchmove",s=>{s.target.closest(".scroll")||s.preventDefault()},{passive:!1});var zh=new Set;addEventListener("keydown",s=>{if(he){let e={Escape:Zu,ArrowLeft:()=>nt("#seeP").click(),ArrowRight:()=>nt("#seeQ").click()}[s.code];e?.();return}if(Li!=="play"||s.repeat||j.film&&s.code!=="Enter"&&s.code!=="Escape")return;zh.add(s.code);let t={Digit1:()=>j.shoot("LRM"),Digit2:()=>j.shoot("SRM"),Digit3:()=>j.shoot("ASM"),KeyF:()=>j.counter(),KeyX:()=>{Kt.ab=!Kt.ab,Kt.ab&&(Kt.thr=1)},Tab:()=>j.cycle(),KeyT:()=>j.cycle(),KeyV:()=>nt("#view").dispatchEvent(new PointerEvent("pointerdown")),KeyR:()=>nt("#rtb").dispatchEvent(new PointerEvent("pointerdown")),Enter:()=>j.film?j.film.end():j.trip.skip(),Digit5:()=>Kp(),KeyJ:()=>j.strike?.jam(),KeyN:()=>j.strike?.toggle(),KeyY:()=>j.strike?.next(),Escape:()=>Bh(nt("#pauseP").hidden)}[s.code];t&&(t(),s.preventDefault())});addEventListener("keyup",s=>zh.delete(s.code));addEventListener("blur",()=>{zh.clear(),Kt.gun=!1});function B1(s){let t=i=>zh.has(i),e=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t);if(e||Kt.kb){let i=(t("KeyD")||t("ArrowRight")?1:0)-(t("KeyA")||t("ArrowLeft")?1:0),n=(t("KeyS")||t("ArrowDown")?1:0)-(t("KeyW")||t("ArrowUp")?1:0);Kt.x+=(i-Kt.x)*Math.min(1,8*s),Kt.y+=(n-Kt.y)*Math.min(1,8*s),Kt.kb=e,e||(Kt.x=Kt.y=0)}t("ShiftLeft")&&(Kt.thr=Math.min(1,Kt.thr+s*.6)),t("ControlLeft")&&(Kt.thr=Math.max(0,Kt.thr-s*.6)),t("Space")!==!!Kt.sp&&(Kt.sp=t("Space"),Kt.gun=Kt.sp)}var ju=()=>rs(Bt.jet,Bt.load[Bt.jet]),jp=s=>`<div class="role" role="group" aria-label="\u6B66\u5668\u642D\u914D">${Object.entries(ah).map(([t,e])=>`<button data-role="${t}" aria-pressed="${t===s}">${e}</button>`).join("")}</div>`,Qu=()=>{let s=j.player;Pi.classList.toggle("noasm",!s.max.asm),nt("#asm").firstChild.data=ti[s.arm]||"",Pi.classList.toggle("growler",s.key==="EA18G"),Pi.classList.toggle("strike",!!j.strike)};nt("#spec").onclick=s=>{let t=s.target.closest("button")?.dataset.role;t&&(Bt.load[Bt.jet]=t,Hh(),Za(),Gh())};var en=(s,t)=>`<dt>${s}</dt><dd>${t}</dd>`;function Hh(){nt("#missions").innerHTML=Nr.map((i,n)=>`<button data-i="${n}" aria-pressed="${n===Bt.mission}"><img src="img/${i.id}-s.jpg" alt=""><span><b>${i.name}</b><span>${i.text}</span></span></button>`).join("");let s=Nr[Bt.mission].jets;s.includes(Bt.jet)||(Bt.jet=s[0]),nt("#jets").innerHTML=s.map(i=>{let[n,r]=Ci[i].name.split(/ (.+)/);return`<button data-k="${i}" aria-pressed="${i===Bt.jet}"><b>${n}</b><span>${r}</span></button>`}).join("");let t=Ci[Bt.jet],e=Fs(Bt.jet,ju());nt("#spec").innerHTML=`<b>${t.role}</b><dl>${en("\u6975\u901F",{F22:2.23,F16:2.03,F15:2.21,F35:1.57,F18:1.59,EA18G:1.55}[Bt.jet].toFixed(1)+" \u99AC\u8D6B")}${en("\u6700\u5927\u904E\u8F09",t.g+" G")}${e.srm?en("AIM-9X",e.srm):""}${en("AIM-120",e.lrm)}${e.asm?en(ti[e.arm],e.asm):""}${Bt.jet==="EA18G"?en("ALQ-99",3):""}</dl>${Bt.load[Bt.jet]?jp(Bt.load[Bt.jet]):""}`}nt("#missions").onclick=s=>{let t=s.target.closest("button");t&&(Bt.mission=+t.dataset.i,Hh(),Za(),Gh())};nt("#jets").onclick=s=>{let t=s.target.closest("button");t&&(Bt.jet=t.dataset.k,Hh(),Za(),Gh())};var qu=0;async function Gh(){let s=++qu,t=Bt.jet,e=await ue.aircraft(t,!0,!1,ju());if(s!==qu||Li!=="menu")return e.dispose();Gs?.dispose(),Gs=e,Gs.setStores({SRM:9,LRM:9,ASM:9}),z1(t)}var vi=null,Gn={a:0,drag:null};function z1(s){let t=document.createElement("canvas");t.width=1024,t.height=640;let e=t.getContext("2d");e.font="900 760px Stencil, Impact, sans-serif",e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle="#14191c",e.fillText(s==="EA18G"?"18G":s.slice(1),512,590,1e3);let i=new In(t);i.colorSpace=Ue,vi||(vi=new Vt(new ws(1,.625),new Ji({transparent:!0,opacity:.82,toneMapped:!1,fog:!1,depthWrite:!1})),vi.frustumCulled=!1,ue.scene.add(vi)),vi.material.map?.dispose(),vi.material.map=i,vi.material.needsUpdate=!0,vi.visible=!0}nt("#menu").addEventListener("pointerdown",s=>{s.target.closest("button")||(Gn.drag=[s.pointerId,s.clientX])});addEventListener("pointermove",s=>{Gn.drag?.[0]===s.pointerId&&(Gn.a-=(s.clientX-Gn.drag[1])*.008,Gn.drag[1]=s.clientX)});for(let s of["pointerup","pointercancel"])addEventListener(s,()=>Gn.drag=null);function Yu(){j.clear(),j.over=null,_e.silence(),ci(),Ka("menu"),Hh(),Gh()}var Qp=()=>{let s=document.documentElement;qp&&!document.fullscreenElement&&s.requestFullscreen&&s.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})};nt("#go").onclick=()=>{_e.unlock(),Qp(),Vh()};var H1=s=>{document.querySelector("#load source")?.remove(),nt("#art").src=`img/${s}.jpg`,nt("#art").style.objectPosition="50% 25%"};async function Vh(){if(!Vu){Vu=!0,ci(),qu++,H1(Nr[Bt.mission].id),Ka("load"),nt("#bar").style.width="4%",nt("#loadT").textContent=`\u524D\u5F80${Nr[Bt.mission].name}`;try{await j.load(Bt.mission,Bt.jet,s=>nt("#bar").style.width=s*100+"%"),Gs?.dispose(),Gs=null,vi&&(vi.visible=!1),await j.begin(Bt.mission,Bt.jet,ju()),Ge="chase",ii.a=ii.e=0,ds.copy(j.player.q),pe={a:0,e:.12,d:22,on:!1,back:0},Qu(),fs=performance.now(),Ka("play"),ue.scale=1,ue.slow=1/60,ue.hold=5}catch(s){console.error(s),nt("#loadT").textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762"}Vu=!1}}nt("#helpB").onclick=()=>ci("helpP");nt("#setB").onclick=nt("#setB2").onclick=()=>{tm(),ci("setP")};nt("#credB").onclick=()=>ci("credP");document.querySelectorAll(".close").forEach(s=>s.onclick=()=>ci(Li==="play"?"pauseP":null));function tm(){for(let s of document.querySelectorAll("[data-set]")){let t=s.dataset.set;for(let e of s.children)e.setAttribute("aria-pressed",String(Bt[t])===e.dataset.v),e.onclick=()=>{let i=e.dataset.v;i=i==="true"?!0:i==="false"?!1:isNaN(i)?i:+i;let n=Bt[t]!==i;Bt[t]=i,Za(),t==="volume"&&(_e.volume=i,_e.out&&(_e.out.gain.value=i)),tm(),t==="quality"&&n&&(nt("#setNote").textContent="\u756B\u8CEA\u6703\u5728\u91CD\u65B0\u6574\u7406\u9801\u9762\u5F8C\u5957\u7528\u3002")}}}var Ur=L(),em=L(),$u=new re,Xp=new Ze,G1={TRANSIT:[.5,.22,30],FINAL:[2.5,.1,26],ROLL:[2.2,.14,30],IN:[-.8,.3,26],REARM:[.9,.28,17],OUT:[.7,.25,24],LINE:[2.7,.12,20],TAKEOFF:[2.35,.08,27]};function V1(s){if(j.film){j.inside=!1,j.film.camera(ue.cam),ds.copy(j.player.q);return}let t=j.player,e=ue.cam,i=j.trip;j.cut>0&&ds.copy(t.q);let n=62,r=i.computer&&!pe.on&&Ge!=="pit";if(j.view=Ge,pe.back>0&&!Hs.size&&(pe.back-=s,pe.back<=0&&Ge!=="orbit"&&(pe.on=!1)),i.computer&&Ge==="orbit"&&(r=!pe.on),j.dead){e.position.y+=s*4,e.lookAt(t.pos);return}if(j.inside=Ge==="pit"&&!i.ground||Ge==="pit"&&i.phase==="READY",j.inside){let a=j.pit.eye,o=ii.a,l=1-Math.min(1,Math.abs(o)/1.2);e.position.copy(Ur.set(a[0]-Math.sin(o)*.1,a[1]-.05*(1-Math.cos(o)),-a[2]).applyQuaternion(t.q).add(t.pos)),Xp.set(ii.e-.087*l,o,0,"YXZ"),e.quaternion.copy(t.q).multiply($u.setFromEuler(Xp)),n=62+t.burn*3,ue.cam.near=.1,t.burn>.3&&(e.position.y+=(Math.random()-.5)*.0015*t.burn)}else{if(ue.cam.near=1,r||Ge==="orbit"||pe.on||Ge==="pit"){let o=pe.a,l=pe.e,h=pe.d,c=Math.atan2(-t.f.x,-t.f.z);if(r){let d=G1[i.phase]||[.5,.2,26];o=d[0]+i.t*.045,l=d[1],h=d[2]}Ge==="orbit"&&!pe.on&&!r&&(pe.a+=s*.12),Ur.set(Math.sin(c+o)*Math.cos(l),Math.sin(l),Math.cos(c+o)*Math.cos(l)).multiplyScalar(h).add(t.pos),e.position.copy(Ur),e.up.set(0,1,0),e.lookAt(t.pos),ds.copy(t.q)}else{ds.slerp(t.q,1-Math.exp(-5.5*s));let o=20+t.burn*3+Math.min(5,t.speed*.004);Ur.set(0,5.2,o).applyQuaternion(ds).add(t.pos),e.position.copy(Ur),e.quaternion.copy(ds).multiply($u.setFromAxisAngle(em.set(1,0,0),-.075)),pe.a=0,pe.e=.12,n=62+t.burn*5}let a=Math.max(ue.height(e.position.x,e.position.z)+1.6,i.phase&&Math.hypot(e.position.x,e.position.z)<(j.site.ship?130:1500)?j.site.y+1.5:-99);e.position.y<a&&(e.position.y=a,(r||pe.on||Ge==="orbit")&&e.lookAt(t.pos))}if(j.shake>0||j.firing){let a=(j.shake*.5+(j.firing?.035:0))*(j.inside?.08:1);e.position.x+=(Math.random()-.5)*a,e.position.y+=(Math.random()-.5)*a}(Math.abs(e.fov-n)>.05||e.near!==e.userData.n)&&(e.fov+=(n-e.fov)*Math.min(1,5*s),e.userData.n=e.near,e.updateProjectionMatrix())}var zs={srm:nt("#srm i"),lrm:nt("#lrm i"),asm:nt("#asm i"),gun:nt("#gun i"),cm:nt("#cm i"),fill:nt("#thr div"),pct:nt("#thr span")},us=(s,t)=>{s.textContent!==t&&(s.textContent=t)};function Ku(){if(Pi.classList.toggle("cinema",!!j.film),j.film)return;let s=j.player,t=j.trip,e=s.n;us(zs.srm,""+e.srm),us(zs.lrm,""+e.lrm),us(zs.asm,""+e.asm),us(zs.gun,""+e.gun),us(zs.cm,`${e.flare}/${e.chaff}`),zs.fill.style.height=Kt.thr*100+"%",us(zs.pct,Math.round(Kt.thr*100)+"%");let i=j.target,n=i?i.pos.distanceTo(s.pos):1e9,r=(l,h,c)=>nt(l).classList.toggle(h,c);r("#srm","ready",j.locked&&n<5e3&&e.srm>0&&!i?.isShip),r("#lrm","ready",j.locked&&n<15e3&&e.lrm>0&&!i?.isShip),r("#ab","lit",s.ab||Kt.ab&&t.phase==="READY"),r("#ab","out",s.lock>0),r("#cm","warn",!!j.incoming?.length&&!j.playerSafe),r("#rtb","warn",!!j.low&&!t.phase),r("#srm","none",!e.srm),r("#lrm","none",!e.lrm),r("#asm","none",!e.asm),s.lock>0&&(Kt.ab=!1);let a=Math.round(Math.max(0,s.fuel/s.c.ab)*50)*2;a!==Ku.f&&(Ku.f=a,nt("#ab").style.setProperty("--f",a+"%"));let o=j.strike;if(o){let l=o.jammer,h=nt("#jam");us(h.querySelector("i"),l.active?`${Math.ceil(l.left)} \u79D2`:l.cool>0?`\u51B7\u537B ${Math.ceil(l.cool)}`:"\u5C31\u7DD2"),h.classList.toggle("ready",l.active),h.classList.toggle("none",!l.active&&!l.ready),us(nt("#order"),o.order==="HOLD"?"\u968A\u53CB\u653B\u64CA":"\u968A\u53CB\u5F85\u547D");let c=o.shipT;nt("#asm").classList.toggle("ready",!!c&&e.asm>0&&c.pos.distanceTo(s.pos)<vn(s))}Pi.classList.toggle("film",!!t.computer),nt("#swap").hidden=!j.swapReady(),nt("#skip").hidden=!["TRANSIT","IN","REARM","OUT"].includes(t.phase)}function im(s){if(he){j.inside=!1,ue.sk=0,he.tick(),j.draw(0);return}if(Li==="play"&&!Pi.classList.contains("modal")&&!Pi.classList.contains("tall")){B1(s);let t=s>1/45?2:1;for(let e=0;e<t;e++)ue.sk=0,j.update(s/t);W1(),Ku()}Li==="play"&&V1(s)}function W1(){let s=j.player,t=j.trip;if(_e.c){if(_e.listener=ue.cam,j.film){_e.engine(...j.film.noise),_e.alarms(!1,!1,0);return}j.dead||_e.engine(t.computer?{TRANSIT:.6,FINAL:.3,ROLL:.1,IN:.15,REARM:.03,OUT:.15,LINE:.9,TAKEOFF:1}[t.phase]:s.thr,s.burn,s.speed*s.scale,Ge==="pit"),_e.alarms(!!j.incoming?.length&&!j.playerSafe,j.beingLocked,(t.phase==="ROLL"||t.phase==="READY"||t.phase==="TAKEOFF")&&s.pos.y<j.site.y+3.2?Math.min(.5,t.v/90):0),j.pull&&j.time-(_e.pt||-9)>1.6&&(_e.pt=j.time,_e.play("altitude_warning",.7))}}function nm(s){if(Li==="menu"&&Gs){Gn.drag||(Gn.a+=s*.1);let t=Gn.a+2.45,e=ue.cam,i=L(0,3e3,0);e.near=1,e.fov=40,e.updateProjectionMatrix(),e.position.set(Math.sin(t)*31,3005,Math.cos(t)*31),e.lookAt(i);let n=innerWidth;e.setViewOffset(n,innerHeight,-n*.05,innerHeight*.03,n,innerHeight),vi&&(vi.quaternion.copy(e.quaternion),vi.position.copy(i).addScaledVector(Ur.copy(i).sub(e.position).normalize(),24).add(em.set(0,3.2,0)),vi.scale.setScalar(46*Math.min(1,e.aspect/2.16)**.9)),Gs.update(i,$u.identity(),{}),ue.shadowAt(i,!0),ue.sk=0,ue.render(s),e.clearViewOffset(),Fh.clear();return}if(he){ue.shadowAt(he.at,!0),ue.render(0),Fh.clear(),ue.sk=0;return}if(Li==="play"){let t=j.player;ue.shadowAt(t.pos,!0),ue.render(Pi.classList.contains("modal")?0:s),Fh.draw(j,ue.cam),ue.sk=0}}function sm(s){if(requestAnimationFrame(sm),document.hidden)return;let t=Math.min(.05,(s-fs)/1e3||.016);Li==="play"&&!he&&s-fs<200&&ue.adapt((s-fs)/1e3),fs=s,im(t),nm(t)}(async()=>{try{if(!window.DecompressionStream||!document.createElement("canvas").getContext("webgl2"))throw new Error("old");Ka("load"),await cu(),ue=new ch(nt("#scene"),Bt.quality),j=new Rh(ue,_e,Kt),Ju(),j.onJet=()=>{Qu(),ii.a=ii.e=0,ds.copy(j.player.q)},j.onUpgrade=s=>{nt("#ups").innerHTML=s.map((t,e)=>`<button data-i="${e}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join(""),nt("#upP").hidden=!1},nt("#ups").onclick=s=>{let t=s.target.closest("button");t&&(j.choose(+t.dataset.i),nt("#upP").hidden=!0)},j.onEnd=s=>{nt("#endT").textContent=s.win?"\u4EFB\u52D9\u6210\u529F":"\u4EFB\u52D9\u5931\u6557",nt("#endP").className="panel "+(s.win?"win":"lose"),nt("#endS").textContent=s.why,nt("#endD").innerHTML=en("\u64CA\u843D",j.kills)+(j.strike?en("\u968A\u53CB\u64CA\u843D",j.strike.flightKills)+en("\u64CA\u6C89\u6575\u8266",`${j.strike.sunk} / 7`)+en("\u6211\u65B9\u640D\u5931",j.strike.lost):"")+en("\u5F97\u5206",j.score.toLocaleString()),nt("#upP").hidden=!0,ci("endP"),_e.silence()},window.VD={seeOpen:Zp,seeEnd:Zu,get see(){return he},seeN:ja,game:j,world:ue,input:Kt,step:im,render:nm,audio:_e,get mode(){return Li},setView:s=>Ge=s,head:ii,set:Bt,start:Vh,orbit:()=>pe},await Promise.all(["900 40px Stencil","700 14px B612","14px B612"].map(s=>document.fonts.load(s))).catch(()=>{}),Uh.has("still")?Yu():(nt("#loadBox").hidden=!0,nt("#startB").hidden=!1,nt("#startB").onclick=()=>{_e.unlock(),Qp(),nt("#loadBox").hidden=!1,nt("#startB").hidden=!0,Yu()}),Uh.has("still")||requestAnimationFrame(s=>{fs=s,sm(s)})}catch(s){console.error(s),Ka("load"),nt("#loadT").textContent=s.message==="old"?"\u9019\u500B\u700F\u89BD\u5668\u592A\u820A\uFF0C\u8ACB\u66F4\u65B0\u7CFB\u7D71\uFF08iPhone \u9700\u8981 iOS 16.4 \u4EE5\u4E0A\uFF09":"\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762"}})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
