(()=>{var rd=0,Jc=1,ad=2;var _s=1,od=2,cr=3,on=0,Ve=1,Ce=2,ys=0,hr=1,jr=2,Zc=3,Kc=4,Qr=5;var vs=100,ld=101,cd=102,hd=103,ud=104,dd=200,ta=201,fd=202,pd=203,jc=204,ur=205,md=206,gd=207,xd=208,_d=209,yd=210,vd=211,Md=212,Sd=213,bd=214,mo=0,go=1,xo=2,Ks=3,_o=4,yo=5,vo=6,Mo=7,Qc=0,Ed=1,wd=2,Fi=0,th=1,eh=2,ih=3,ea=4,nh=5,sh=6,rh=7;var ah=300,Tn=301,Zn=302,ia=303,na=304,Gn=1e3,nn=1001,So=1002,Se=1003,qo=1004;var oh=1005;var Re=1006,Td=1007;var An=1008;var ri=1009,lh=1010,ch=1011,dr=1012,Yo=1013,qi=1014,Ui=1015,wi=1016,$o=1017,Jo=1018,Ms=1020,hh=35902,uh=35899,dh=1021,fh=1022,Ti=1023,rn=1026,ln=1027,sa=1028,Zo=1029,Kn=1030,Ko=1031;var jo=1033,ra=33776,aa=33777,oa=33778,la=33779,Qo=35840,tl=35841,el=35842,il=35843,nl=36196,sl=37492,rl=37496,al=37488,ol=37489,ca=37490,ll=37491,cl=37808,hl=37809,ul=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,xl=37816,_l=37817,yl=37818,vl=37819,Ml=37820,Sl=37821,bl=36492,El=36494,wl=36495,Tl=36283,Al=36284,ha=36285,Rl=36286;var Ir=2300,bo=2301,uo=2302,Gc=2303,Vc=2400,Wc=2401,Xc=2402;var Ad=3200;var Cl=0,Rd=1,Rn="",Ne="srgb",Pr="srgb-linear",Lr="linear",re="srgb";var fo=7680;var Cd=519,Id=512,Pd=513,Ld=514,ph=515,Dd=516,Nd=517,mh=518,gh=519,Fd=35044,fr=35048;var xh="300 es",Ni=2e3,js=2001;function Ep(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wp.Float16Array=Float16Array);function Tp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ud(){let s=Qs("canvas");return s.style.display="block",s}var Lu={},tr=null;function _h(...s){let t="THREE."+s.shift();tr?tr("log",t,...s):console.log(t,...s)}function Od(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=Od(s);let t="THREE."+s.shift();if(tr)tr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=Od(s);let t="THREE."+s.shift();if(tr)tr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function sn(...s){let t=s.join(" ");t in Lu||(Lu[t]=!0,Ft(...s))}function Bd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var kd={[mo]:mo,[xo]:vo,[_o]:_o,[Ks]:yo,[go]:go,[vo]:xo,[Mo]:Mo,[yo]:Ks},an=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,Eo=180/Math.PI;function ua(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[s&255]+ii[s>>8&255]+ii[s>>16&255]+ii[s>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function Ap(s,t){return(s%t+t)%t}function yc(s,t,e){return(1-e)*s+e*t}function Il(s){return Math.pow(2,Math.floor(Math.log2(s)))}function yh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Cp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new O,Du=new he,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=n[0],p=n[3],m=n[6],y=n[1],w=n[4],E=n[7],T=n[2],v=n[5],x=n[8];return r[0]=a*_+o*y+l*T,r[3]=a*p+o*w+l*v,r[6]=a*m+o*E+l*x,r[1]=c*_+h*y+u*T,r[4]=c*p+h*w+u*v,r[7]=c*m+h*E+u*x,r[2]=d*_+f*y+g*T,r[5]=d*p+f*w+g*v,r[8]=d*m+f*E+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new Ot,Nu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let s={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(n.r=bn(n.r),n.g=bn(n.g),n.b=bn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(n.r=Zs(n.r),n.g=Zs(n.g),n.b=Zs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Rn?Lr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Pr]:{primaries:t,whitePoint:i,transfer:Lr,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:re,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}var te=Ip();function bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Us,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Us===void 0&&(Us=Qs("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bn(e[i]/255)*255):e[i]=bn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pp=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ua(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Sc(n[a].image)):r.push(Sc(n[a]))}else r=Sc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Lp=0,bc=new O,si=class s extends an{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=nn,n=nn,r=Re,a=An,o=Ti,l=ri,c=s.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ua(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=ah;si.DEFAULT_ANISOTROPY=1;var ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,E=(f+1)/2,T=(m+1)/2,v=(h+d)/4,x=(u+_)/4,b=(g+p)/4;return w>E&&w>T?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=v/i,r=x/i):E>T?E<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(E),i=v/n,r=b/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=x/r,n=b/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends an{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new si({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new er(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends To{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Dr=class extends si{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Se,this.minFilter=Se,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends si{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Se,this.minFilter=Se,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dp,t,Np)}lookAt(t,e,i){let n=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Bn.crossVectors(i,Mi),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Bn.crossVectors(i,Mi)),Bn.normalize(),za.crossVectors(Mi,Bn),n[0]=Bn.x,n[4]=za.x,n[8]=Mi.x,n[1]=Bn.y,n[5]=za.y,n[9]=Mi.y,n[2]=Bn.z,n[6]=za.z,n[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],y=i[3],w=i[7],E=i[11],T=i[15],v=n[0],x=n[4],b=n[8],C=n[12],R=n[1],D=n[5],F=n[9],L=n[13],B=n[2],W=n[6],Z=n[10],G=n[14],tt=n[3],q=n[7],et=n[11],Mt=n[15];return r[0]=a*v+o*R+l*B+c*tt,r[4]=a*x+o*D+l*W+c*q,r[8]=a*b+o*F+l*Z+c*et,r[12]=a*C+o*L+l*G+c*Mt,r[1]=h*v+u*R+d*B+f*tt,r[5]=h*x+u*D+d*W+f*q,r[9]=h*b+u*F+d*Z+f*et,r[13]=h*C+u*L+d*G+f*Mt,r[2]=g*v+_*R+p*B+m*tt,r[6]=g*x+_*D+p*W+m*q,r[10]=g*b+_*F+p*Z+m*et,r[14]=g*C+_*L+p*G+m*Mt,r[3]=y*v+w*R+E*B+T*tt,r[7]=y*x+w*D+E*W+T*q,r[11]=y*b+w*F+E*Z+T*et,r[15]=y*C+w*L+E*G+T*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=l*f-c*d,w=o*f-c*u,E=o*d-l*u,T=a*f-c*h,v=a*d-l*h,x=a*u-o*h;return e*(_*y-p*w+m*E)-i*(g*y-p*T+m*v)+n*(g*w-_*T+m*x)-r*(g*E-_*v+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*o-i*a,w=e*l-n*a,E=e*c-r*a,T=i*l-n*o,v=i*c-r*o,x=n*c-r*l,b=h*_-u*g,C=h*p-d*g,R=h*m-f*g,D=u*p-d*_,F=u*m-f*_,L=d*m-f*p,B=y*L-w*F+E*D+T*R-v*C+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return t[0]=(o*L-l*F+c*D)*W,t[1]=(n*F-i*L-r*D)*W,t[2]=(_*x-p*v+m*T)*W,t[3]=(d*v-u*x-f*T)*W,t[4]=(l*R-a*L-c*C)*W,t[5]=(e*L-n*R+r*C)*W,t[6]=(p*E-g*x-m*w)*W,t[7]=(h*x-d*E+f*w)*W,t[8]=(a*F-o*R+c*b)*W,t[9]=(i*R-e*F-r*b)*W,t[10]=(g*v-_*E+m*y)*W,t[11]=(u*E-h*v-f*y)*W,t[12]=(o*C-a*D-l*b)*W,t[13]=(e*D-i*C+n*b)*W,t[14]=(_*w-g*T-p*y)*W,t[15]=(h*T-u*w+d*y)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,p=a*u,m=o*u,y=l*c,w=l*h,E=l*u,T=i.x,v=i.y,x=i.z;return n[0]=(1-(_+m))*T,n[1]=(f+E)*T,n[2]=(g-w)*T,n[3]=0,n[4]=(f-E)*v,n[5]=(1-(d+m))*v,n[6]=(p+y)*v,n[7]=0,n[8]=(g+w)*x,n[9]=(p-y)*x,n[10]=(1-(d+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Os.set(n[0],n[1],n[2]).length(),o=Os.set(n[4],n[5],n[6]).length(),l=Os.set(n[8],n[9],n[10]).length();r<0&&(a=-a),zi.copy(this);let c=1/a,h=1/o,u=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,e.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Ni)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===js)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Ni)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===js)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Os=new O,zi=new oe,Dp=new O(0,0,0),Np=new O(1,1,1),Bn=new O,za=new O,Mi=new O,Uu=new oe,Ou=new he,Je=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,Bu=new O,Bs=new he,xn=new oe,Ha=new O,Tr=new O,Up=new O,Op=new he,ku=new O(1,0,0),zu=new O(0,1,0),Hu=new O(0,0,1),Gu={type:"added"},Bp={type:"removed"},ks={type:"childadded",child:null},Ec={type:"childremoved",child:null},wc=!0,Tc=!0,pi=class s extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Je,i=new he,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ot}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ha.copy(t):Ha.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Tr,Ha,this.up):xn.lookAt(Ha,Tr,this.up),this.quaternion.setFromRotationMatrix(xn),n&&(xn.extractRotation(n.matrixWorld),Bs.setFromRotationMatrix(xn),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),ks.child=t,this.dispatchEvent(ks),ks.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=t}};pi.DEFAULT_UP=new O(0,1,0);var ie=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Ac(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=Ap(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ac(a,r,t+1/3),this.g=Ac(a,r,t),this.b=Ac(a,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return te.workingToColorSpace(ni.copy(this),t),Math.round(Kt(ni.r*255,0,255))*65536+Math.round(Kt(ni.g*255,0,255))*256+Math.round(Kt(ni.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(ni.copy(this),e);let i=ni.r,n=ni.g,r=ni.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=Ne){te.workingToColorSpace(ni.copy(this),t);let e=ni.r,i=ni.g,n=ni.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(hs),Hi.s===0&&(Hi.h=hs.h),hs.s===0&&(hs.h=Hi.h);let i=yc(Hi.h,hs.h,e),n=yc(Hi.s,hs.s,e),r=yc(Hi.l,hs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Gt;Gt.NAMES=zd;var Fr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nr=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new O,_n=new O,Rc=new O,yn=new O,zs=new O,Hs=new O,Vu=new O,Cc=new O,Ic=new O,Pc=new O,Lc=new ne,Dc=new ne,Nc=new ne,Ur=class s{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Gi.subVectors(t,e),n.cross(Gi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Gi.subVectors(n,e),_n.subVectors(i,e),Rc.subVectors(t,e);let a=Gi.dot(Gi),o=Gi.dot(_n),l=Gi.dot(Rc),c=_n.dot(_n),h=_n.dot(Rc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Lc.setScalar(0),Dc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,i),Nc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(t,e,i,n){return Gi.subVectors(i,e),_n.subVectors(t,e),Gi.cross(_n).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Gi.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;zs.subVectors(n,i),Hs.subVectors(r,i),Cc.subVectors(t,i);let l=zs.dot(Cc),c=Hs.dot(Cc);if(l<=0&&c<=0)return e.copy(i);Ic.subVectors(t,n);let h=zs.dot(Ic),u=Hs.dot(Ic);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(zs,a);Pc.subVectors(t,r);let f=zs.dot(Pc),g=Hs.dot(Pc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Hs,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Vu.subVectors(r,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(Vu,o);let m=1/(p+_+d);return a=_*m,o=d*m,e.copy(i).addScaledVector(zs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vi):Vi.fromBufferAttribute(r,a),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),Va.subVectors(this.max,Ar),Gs.subVectors(t.a,Ar),Vs.subVectors(t.b,Ar),Ws.subVectors(t.c,Ar),!Fc(zp,Gs,Vs,Ws,Va)))return!1;kn.subVectors(Vs,Gs),zn.subVectors(Ws,Vs),us.subVectors(Gs,Ws);let e=[0,-kn.z,kn.y,0,-zn.z,zn.y,0,-us.z,us.y,kn.z,0,-kn.x,zn.z,0,-zn.x,us.z,0,-us.x,-kn.y,kn.x,0,-zn.y,zn.x,0,-us.y,us.x,0];return Fc(e,Gs,Vs,Ws,Va)?(Wa.crossVectors(kn,zn),e=[Wa.x,Wa.y,Wa.z],Fc(e,Gs,Vs,Ws,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vn=[new O,new O,new O,new O,new O,new O,new O,new O],Vi=new O,Ga=new Vn,Gs=new O,Vs=new O,Ws=new O,kn=new O,zn=new O,us=new O,Ar=new O,Va=new O,Wa=new O,ds=new O,zp=[1,0,0,0,1,0,0,0,1];function Fc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ds.fromArray(s,r);let o=n.x*Math.abs(ds.x)+n.y*Math.abs(ds.y)+n.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ae=new O,Xa=new Ht,Hp=0,$e=class extends an{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fd,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?yh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cp(t,this.array)}};var Or=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Br=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gp=new Vn,Rr=new O,Uc=new O,sr=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Rr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Uc)),this.expandByPoint(Rr.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vp=0,Di=new oe,Oc=new pi,Xs=new O,Si=new Vn,Cr=new Vn,tn=new O,qa=new O,Ya=new O,Ge=class s extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ep(t)?Br:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,i){return Di.makeTranslation(t,e,i),this.applyMatrix4(Di),this}scale(t,e,i){return Di.makeScale(t,e,i),this.applyMatrix4(Di),this}lookAt(t){return Oc.lookAt(t),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Si.min),Ya.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(qa.addVectors(Si.min,Cr.min),Ya.addVectors(Si.max,Cr.max),Si.expandByPoint(qa),Si.expandByPoint(Ya)):(Si.expandByPoint(Cr.min),Si.expandByPoint(Cr.max))}Si.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)tn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),tn.add(Xs)),n=Math.max(n,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $e(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let h=new O,u=new O,d=new O,f=new Ht,g=new Ht,_=new Ht,p=new O,m=new O;function y(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(F),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(F),o[C].add(p),o[R].add(p),o[D].add(p),l[C].add(m),l[R].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,R=w.length;C<R;++C){let D=w[C],F=D.start,L=D.count;for(let B=F,W=Math.min(t.count,F+L);B<W;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let E=new O,T=new O,v=new O,x=new O;function b(C){v.fromBufferAttribute(n,C),x.copy(v);let R=o[C];E.copy(R),E.sub(v.multiplyScalar(v.dot(R))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),T.crossVectors(x,R);let F=T.dot(l[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,F)}for(let C=0,R=i.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new $e(d,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bc=new O,Wp=new O,Xp=new Ot,fi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Bc.subVectors(i,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Bc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xp.getNormalMatrix(t),n=this.coplanarPoint(Bc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,Wn=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ua(),this.name="",this.type="Material",this.blending=hr,this.side=on,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=ur,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mn=new O,kc=new O,$a=new O,Ja=new O,Ro=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){kc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Ja.dot(this.direction),l=-Ja.dot($a),c=Ja.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(kc).addScaledVector($a,d),f}intersectSphere(t,e){if(t.radius<0)return null;Mn.subVectors(t.center,this.origin);let i=Mn.dot(this.direction),n=Mn.dot(Mn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=i.x-a.x,y=i.y-a.y,w=i.z-a.z,E=Math.abs(l),T=Math.abs(c),v=Math.abs(h),x,b,C,R,D,F,L,B,W,Z,G,tt;if(E>=T&&E>=v?(C=l,F=u,W=g,tt=m,l>=0?(x=c,b=h,R=d,D=f,L=_,B=p,Z=y,G=w):(x=h,b=c,R=f,D=d,L=p,B=_,Z=w,G=y)):T>=v?(C=c,F=d,W=_,tt=y,c>=0?(x=h,b=l,R=f,D=u,L=p,B=g,Z=w,G=m):(x=l,b=h,R=u,D=f,L=g,B=p,Z=m,G=w)):(C=h,F=f,W=p,tt=w,h>=0?(x=l,b=c,R=u,D=d,L=g,B=_,Z=m,G=y):(x=c,b=l,R=d,D=u,L=_,B=g,Z=y,G=m)),C===0)return null;let q=x/C,et=b/C,Mt=1/C,St=R-q*F,Zt=D-et*F,K=L-q*W,_t=B-et*W,Et=Z-q*tt,It=G-et*tt,yt=Et*_t-It*K,zt=St*It-Zt*Et,we=K*Zt-_t*St;if(n){if(yt<0||zt<0||we<0)return null}else if((yt<0||zt<0||we<0)&&(yt>0||zt>0||we>0))return null;let Pt=yt+zt+we;if(Pt===0)return null;let ae=Mt*(yt*F+zt*W+we*tt);return(Pt>0?ae<0:ae>0)?null:this.at(ae/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wi=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wu=new oe,fs=new Ro,Za=new sr,Xu=new O,Ka=new O,ja=new O,Qa=new O,qu=new O,Yu=new O,$u=new O,to=new Ht,eo=new Ht,io=new Ht,zc=new ne,no=new ne,Ju=new O,so=new O,Xt=class extends pi{constructor(t=new Ge,e=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){no.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(zc.fromBufferAttribute(a[c],e),o?no.addScaledVector(zc,u):no.addScaledVector(zc.sub(i),u))}i.add(no)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(Za.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Za,Xu)===null||fs.origin.distanceToSquared(Xu)>(t.far-t.near)**2))&&(Wu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=y,T=w;E<T;E+=3){let v=o.getX(E),x=o.getX(E+1),b=o.getX(E+2);n=ro(this,m,t,i,c,h,u,v,x,b),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=o.getX(p),w=o.getX(p+1),E=o.getX(p+2);n=ro(this,a,t,i,c,h,u,y,w,E),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let E=y,T=w;E<T;E+=3){let v=E,x=E+1,b=E+2;n=ro(this,m,t,i,c,h,u,v,x,b),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,w=p+1,E=p+2;n=ro(this,a,t,i,c,h,u,y,w,E),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Yp(s,t,e,i,n,r,a,o){let l;if(t.side===Ve?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===on,o),l===null)return null;so.copy(o),so.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:s}}function ro(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Ka),s.getVertexAttribute("position",l,ja),s.getVertexAttribute("position",c,Qa);let h=Yp(s,t,e,i,Ka,ja,Qa,Ju);if(h){let u=new O;Ur.getBarycoord(Ju,Ka,ja,Qa,u),n&&(s.getVertexAttribute("uv",o,to),s.getVertexAttribute("uv",l,eo),s.getVertexAttribute("uv",c,io),h.uv=new Ht().addScaledVector(to,u.x).addScaledVector(eo,u.y).addScaledVector(io,u.z)),r&&(s.getVertexAttribute("uv1",o,to),s.getVertexAttribute("uv1",l,eo),s.getVertexAttribute("uv1",c,io),h.uv1=new Ht().addScaledVector(to,u.x).addScaledVector(eo,u.y).addScaledVector(io,u.z)),a&&(s.getVertexAttribute("normal",o,qu),s.getVertexAttribute("normal",l,Yu),s.getVertexAttribute("normal",c,$u),h.normal=new O().addScaledVector(qu,u.x).addScaledVector(Yu,u.y).addScaledVector($u,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};Ur.getNormal(Ka,ja,Qa,d.normal),h.face=d,h.barycoord=u}return h}var rr=class extends si{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Se,h=Se,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends $e{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ps=new sr,$p=new Ht(.5,.5),ao=new O,qn=class{constructor(t=new fi,e=new fi,i=new fi,n=new fi,r=new fi,a=new fi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],w=r[13],E=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,m-g,T-y).normalize(),n[1].setComponents(c+a,f+h,m+g,T+y).normalize(),n[2].setComponents(c+o,f+u,m+_,T+w).normalize(),n[3].setComponents(c-o,f-u,m-_,T-w).normalize(),i)n[4].setComponents(l,d,p,E).normalize(),n[5].setComponents(c-l,f-d,m-p,T-E).normalize();else if(n[4].setComponents(c-l,f-d,m-p,T-E).normalize(),e===Ni)n[5].setComponents(c+l,f+d,m+p,T+E).normalize();else if(e===js)n[5].setComponents(l,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=$p.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ao.x=n.normal.x>0?t.max.x:t.min.x,ao.y=n.normal.y>0?t.max.y:t.min.y,ao.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new oe,Co=class s{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new qn),i[n].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new qn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var kr=class extends si{constructor(t=[],e=Tn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},En=class extends si{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wn=class extends si{constructor(t,e,i=qi,n,r,a,o=Se,l=Se,c,h=rn,u=1){if(h!==rn&&h!==ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zr=class extends wn{constructor(t,e=qi,i=Tn,n,r,a=Se,o=Se,l,c=rn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Hr=class extends si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class s extends Ge{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(_,p,m,y,w,E,T,v,x,b,C){let R=E/x,D=T/b,F=E/2,L=T/2,B=v/2,W=x+1,Z=b+1,G=0,tt=0,q=new O;for(let et=0;et<Z;et++){let Mt=et*D-L;for(let St=0;St<W;St++){let Zt=St*R-F;q[_]=Zt*y,q[p]=Mt*w,q[m]=B,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[m]=v>0?1:-1,h.push(q.x,q.y,q.z),u.push(St/x),u.push(1-et/b),G+=1}}for(let et=0;et<b;et++)for(let Mt=0;Mt<x;Mt++){let St=d+Mt+W*et,Zt=d+Mt+W*(et+1),K=d+(Mt+1)+W*(et+1),_t=d+(Mt+1)+W*et;l.push(St,Zt,_t),l.push(Zt,K,_t),tt+=6}o.addGroup(f,tt,C),f+=tt,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ar=class s extends Ge{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=i*2+r,_=n+1,p=new O,m=new O;for(let y=0;y<=g;y++){let w=0,E=0,T=0,v=0;if(y<=i){let C=y/i,R=C*Math.PI/2;E=-h-t*Math.cos(R),T=t*Math.sin(R),v=-t*Math.cos(R),w=C*u}else if(y<=i+r){let C=(y-i)/r;E=-h+C*e,T=t,v=0,w=u+C*d}else{let C=(y-i-r)/i,R=C*Math.PI/2;E=h+t*Math.sin(R),T=t*Math.cos(R),v=t*Math.sin(R),w=u+d+C*u}let x=Math.max(0,Math.min(1,w/f)),b=0;y===0?b=-.5/n:y===g&&(b=.5/n);for(let C=0;C<=n;C++){let R=C/n,D=R*Math.PI*2,F=Math.sin(D),L=Math.cos(D);m.x=-T*L,m.y=E,m.z=T*F,o.push(m.x,m.y,m.z),p.set(-T*L,v,T*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+b,x)}if(y>0){let C=(y-1)*_;for(let R=0;R<n;R++){let D=C+R,F=C+R+1,L=y*_+R,B=y*_+R+1;a.push(D,F,L),a.push(F,B,L)}}}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gr=class s extends Ge{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ms=class s extends Ge{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=i/2,m=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function y(){let E=new O,T=new O,v=0,x=(e-t)/i;for(let b=0;b<=r;b++){let C=[],R=b/r,D=R*(e-t)+t;for(let F=0;F<=n;F++){let L=F/n,B=L*l+o,W=Math.sin(B),Z=Math.cos(B);T.x=D*W,T.y=-R*i+p,T.z=D*Z,u.push(T.x,T.y,T.z),E.set(W,x,Z).normalize(),d.push(E.x,E.y,E.z),f.push(L,1-R),C.push(g++)}_.push(C)}for(let b=0;b<n;b++)for(let C=0;C<r;C++){let R=_[C][b],D=_[C+1][b],F=_[C+1][b+1],L=_[C][b+1];(t>0||C!==0)&&(h.push(R,D,L),v+=3),(e>0||C!==r-1)&&(h.push(D,F,L),v+=3)}c.addGroup(m,v,0),m+=v}function w(E){let T=g,v=new Ht,x=new O,b=0,C=E===!0?t:e,R=E===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let D=g;for(let F=0;F<=n;F++){let B=F/n*l+o,W=Math.cos(B),Z=Math.sin(B);x.x=C*Z,x.y=p*R,x.z=C*W,u.push(x.x,x.y,x.z),d.push(0,R,0),v.x=W*.5+.5,v.y=Z*.5*R+.5,f.push(v.x,v.y),g++}for(let F=0;F<n;F++){let L=T+F,B=D+F;E===!0?h.push(B,B+1,L):h.push(B+1,B,L),b+=3}c.addGroup(m,b,E===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Io=class s extends Ge{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new O,E=new O,T=new O;for(let v=0;v<e.length;v+=3)f(e[v+0],w),f(e[v+1],E),f(e[v+2],T),l(w,E,T,y)}function l(y,w,E,T){let v=T+1,x=[];for(let b=0;b<=v;b++){x[b]=[];let C=y.clone().lerp(E,b/v),R=w.clone().lerp(E,b/v),D=v-b;for(let F=0;F<=D;F++)F===0&&b===v?x[b][F]=C:x[b][F]=C.clone().lerp(R,F/D)}for(let b=0;b<v;b++)for(let C=0;C<2*(v-b)-1;C++){let R=Math.floor(C/2);C%2===0?(d(x[b][R+1]),d(x[b+1][R]),d(x[b][R])):(d(x[b][R+1]),d(x[b+1][R+1]),d(x[b+1][R]))}}function c(y){let w=new O;for(let E=0;E<r.length;E+=3)w.x=r[E+0],w.y=r[E+1],w.z=r[E+2],w.normalize().multiplyScalar(y),r[E+0]=w.x,r[E+1]=w.y,r[E+2]=w.z}function h(){let y=new O;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let E=p(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;a.push(E,1-T)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let w=a[y+0],E=a[y+2],T=a[y+4],v=Math.max(w,E,T),x=Math.min(w,E,T);v>.9&&x<.1&&(w<.2&&(a[y+0]+=1),E<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let E=y*3;w.x=t[E+0],w.y=t[E+1],w.z=t[E+2]}function g(){let y=new O,w=new O,E=new O,T=new O,v=new Ht,x=new Ht,b=new Ht;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),E.set(r[C+6],r[C+7],r[C+8]),v.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),T.copy(y).add(w).add(E).divideScalar(3);let D=p(T);_(v,R+0,y,D),_(x,R+2,w,D),_(b,R+4,E,D)}}function _(y,w,E,T){T<0&&y.x===1&&(a[w]=y.x-1),E.x===0&&E.z===0&&(a[w]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Vr=class s extends Io{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var gs=class s extends Ge{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*d-a;for(let w=0;w<c;w++){let E=w*u-r;g.push(E,-y,0),_.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,E=y+c*(m+1),T=y+1+c*(m+1),v=y+1+c*m;f.push(w,E,v),f.push(E,T,v)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ss(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Ku(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Ku(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ai(s){let t={};for(let e=0;e<s.length;e++){let i=Ss(s[e]);for(let n in i)t[n]=i[n]}return t}function Ku(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Hd={clone:Ss,merge:ai},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Lo=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function oo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Yn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends Yn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,o=2*e-i;break;case Xc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,l=2*i-e;break;case Xc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*_+.5*g,E=f*p-f*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+y*a[c+T]+w*a[l+T]+E*a[u+T];return r}},Fo=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Uo=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends Yn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(n-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*d+g*2,y=u[m],w=u[m+1],E=t*d+g*2,T=h[E],v=h[E+1],x=Qp(i,e,y,T,n);r[g]=Gd(x,_,w,v,p)}return r}};function Gd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function jp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Qp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Gd(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=jp(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),oo(t.settings)&&(i.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;oo(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;oo(this.settings)&&(Qu(this.settings.inTangents,t),Qu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Tp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,oo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ju(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Qu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=bo;var $n=class extends Ei{constructor(t,e,i){super(t,e,i)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Ir;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Bo.prototype.ValueTypeName="color";var ko=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};ko.prototype.ValueTypeName="number";var zo=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)he.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wr=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Ei{constructor(t,e,i){super(t,e,i)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Ir;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Ho.prototype.ValueTypeName="vector";var po={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(td(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!td(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function td(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Go=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new Go,or=class{constructor(t){this.manager=t!==void 0?t:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,Vo=class extends or{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=po.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ys.get(a);u===void 0&&(u=[],Ys.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Qs("img");function l(){h(),e&&e(this);let u=Ys.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),po.remove(`image:${t}`);let d=Ys.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),po.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Xr=class extends or{constructor(t){super(t)}load(t,e,i,n){let r=new si,a=new Vo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},qr=class extends pi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yr=class extends qr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hc=new oe,ed=new O,id=new O,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qn,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Hc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new O,co=new he,en=new O,$r=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,en.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(lo,co,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,en.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Hn=new O,nd=new Ht,sd=new Ht,ci=class extends $r{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,nd,sd),e.subVectors(sd,nd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_c*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jr=class extends $r{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qc=class extends Wo{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xs=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $s=-90,Js=1,lr=class extends pi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ci($s,Js,t,e);n.layers=this.layers,this.add(n);let r=new ci($s,Js,t,e);r.layers=this.layers,this.add(r);let a=new ci($s,Js,t,e);a.layers=this.layers,this.add(a);let o=new ci($s,Js,t,e);o.layers=this.layers,this.add(o);let l=new ci($s,Js,t,e);l.layers=this.layers,this.add(l);let c=new ci($s,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Xo=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",tm=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",em="[^"+Mh.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Sh),nm=/(WCOD+)?/.source.replace("WCOD",em),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),am=new RegExp("^"+im+nm+sm+rm+"$"),om=["material","materials","bones","map"],ho=["__proto__","constructor","prototype"],Yc=class{constructor(t,e,i){let n=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);om.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(ho.includes(i)||ho.includes(e.objectIndex)||ho.includes(n)||ho.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Yc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $v=new Float32Array(1);var $c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};var Sn=lm();function lm(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function cm(s){Math.abs(s)>65504&&Ft("DataUtils.toHalfFloat(): Value out of range."),s=Kt(s,-65504,65504),Sn.floatView[0]=s;let t=Sn.uint32View[0],e=t>>23&511;return Sn.baseTable[e]+((t&8388607)>>Sn.shiftTable[e])}function hm(s){let t=s>>10;return Sn.uint32View[0]=Sn.mantissaTable[Sn.offsetTable[t]+(s&1023)]+Sn.exponentTable[t],Sn.floatView[0]}var Kr=class{static toHalfFloat(t){return cm(t)}static fromHalfFloat(t){return hm(t)}};function bh(s,t,e,i){let n=um(i);switch(e){case dh:return s*t;case sa:return s*t/n.components*n.byteLength;case Zo:return s*t/n.components*n.byteLength;case Kn:return s*t*2/n.components*n.byteLength;case Ko:return s*t*2/n.components*n.byteLength;case fh:return s*t*3/n.components*n.byteLength;case Ti:return s*t*4/n.components*n.byteLength;case jo:return s*t*4/n.components*n.byteLength;case ra:case aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tl:case il:return Math.max(s,16)*Math.max(t,8)/4;case Qo:case el:return Math.max(s,8)*Math.max(t,8)/2;case nl:case sl:case al:case ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case rl:case ca:case ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bl:case El:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Tl:case Al:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ha:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(s){switch(s){case ri:case lh:return{byteLength:1,components:1};case dr:case ch:case wi:return{byteLength:2,components:1};case $o:case Jo:return{byteLength:2,components:4};case qi:case Yo:case Ui:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function df(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fm(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let g=1;g<d.length;g++){let _=d[f],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform float backgroundBlurriness;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:_m,alphatest_pars_fragment:ym,aomap_fragment:vm,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:bm,begin_vertex:Em,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Fm,color_vertex:Um,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:km,displacementmap_vertex:zm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Gm,colorspace_fragment:Vm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Ym,envmap_pars_vertex:$m,envmap_physical_pars_fragment:r0,envmap_vertex:Jm,fog_vertex:Zm,fog_pars_vertex:Km,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:t0,lightmap_pars_fragment:e0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:n0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:d0,lights_fragment_maps:f0,lights_fragment_end:p0,lightprobes_pars_fragment:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:y0,map_fragment:v0,map_pars_fragment:M0,map_particle_fragment:S0,map_particle_pars_fragment:b0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:w0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:I0,normal_fragment_begin:P0,normal_fragment_maps:L0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:F0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:H0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:Z0,shadowmap_vertex:K0,shadowmask_pars_fragment:j0,skinbase_vertex:Q0,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ig,specularmap_fragment:ng,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:ag,transmission_fragment:og,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:dg,background_vert:fg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:xg,cube_frag:_g,depth_vert:yg,depth_frag:vg,distance_vert:Mg,distance_frag:Sg,equirect_vert:bg,equirect_frag:Eg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Ig,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Ng,meshphong_vert:Fg,meshphong_frag:Ug,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:zg,points_vert:Hg,points_frag:Gg,shadow_vert:Vg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},pa=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new kr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Xi(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:ys});r.uniforms.tEquirect.value=e;let a=new Xt(n,r),o=e.minFilter;return e.minFilter===An&&(e.minFilter=Re),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Dl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Xt(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Tn||t.mapping===Zn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nl(s,t,e){return new pa(s,{minFilter:An,generateMipmaps:t,type:wi,colorSpace:Pr,depthBuffer:e})}function gr(s,t,e){return new Ze({name:s,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ve,blending:ys,depthTest:!1,depthWrite:!1})}function Wd(s){return gr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xd(s){return gr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yg=256,qd=256,$g=512,Th=class{constructor(t){this._cubeMapGenerator=new Dl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Il(6/r),16),Yg),o=Math.min(2*a,qd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Nl(a,!1,!1),i.texture.minFilter=Re);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Tn||t.mapping===Zn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Il(n),qd),$g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jg(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},hn={basic:{uniforms:ai([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ai([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ai([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ai([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ai([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ai([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ai([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ai([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ai([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ai([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ai([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:ai([xt.common,xt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:ai([xt.lights,xt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};hn.physical={uniforms:ai([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Pl={r:0,b:0,g:0},Zg=new oe,ff=new Ot;ff.set(-1,0,0,0,1,0,0,0,1);function Kg(s,t,e,i,n,r){let a=new Gt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let x=v.mapping;(x===Tn||x===Zn||x===ia||x===na)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(T):v=t.get(v)}return v}function p(T){let v=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==b){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Th(s)),x.renderTarget=g.fromTexture(v,b,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(T){let v=!1,x=_(T);x===null?w(a,o):x&&x.isColor&&(w(x,1),v=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(T,v){let x=_(v);x&&x.isCubeTexture?(c===void 0&&(c=new Xt(new Xi(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ss(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ff),c.material.toneMapped=te.getTransfer(x.colorSpace)!==re,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Xt(new gs(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ss(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,v){T.getRGB(Pl,vh(s)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,v,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:m,addToRenderList:y,dispose:E}}function jg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(D,F,L,B,W){let Z=!1,G=u(D,B,L,F);r!==G&&(r=G,c(r.object)),Z=f(D,B,L,W),Z&&g(D,B,L,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,E(D,F,L,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,F,L,B){let W=B.wireframe===!0,Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);let G=D.isInstancedMesh===!0?D.id:0,tt=Z[G];tt===void 0&&(tt={},Z[G]=tt);let q=tt[L.id];q===void 0&&(q={},tt[L.id]=q);let et=q[W];return et===void 0&&(et=d(l()),q[W]=et),et}function d(D){let F=[],L=[],B=[];for(let W=0;W<e;W++)F[W]=0,L[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:B,object:D,attributes:{},index:null}}function f(D,F,L,B){let W=r.attributes,Z=F.attributes,G=0,tt=L.getAttributes();for(let q in tt)if(tt[q].location>=0){let Mt=W[q],St=Z[q];if(St===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),Mt===void 0||Mt.attribute!==St||St&&Mt.data!==St.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function g(D,F,L,B){let W={},Z=F.attributes,G=0,tt=L.getAttributes();for(let q in tt)if(tt[q].location>=0){let Mt=Z[q];Mt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor));let St={};St.attribute=Mt,Mt&&Mt.data&&(St.data=Mt.data),W[q]=St,G++}r.attributes=W,r.attributesNum=G,r.index=B}function _(){let D=r.newAttributes;for(let F=0,L=D.length;F<L;F++)D[F]=0}function p(D){m(D,0)}function m(D,F){let L=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;L[D]=1,B[D]===0&&(s.enableVertexAttribArray(D),B[D]=1),W[D]!==F&&(s.vertexAttribDivisor(D,F),W[D]=F)}function y(){let D=r.newAttributes,F=r.enabledAttributes;for(let L=0,B=F.length;L<B;L++)F[L]!==D[L]&&(s.disableVertexAttribArray(L),F[L]=0)}function w(D,F,L,B,W,Z,G){G===!0?s.vertexAttribIPointer(D,F,L,W,Z):s.vertexAttribPointer(D,F,L,B,W,Z)}function E(D,F,L,B){_();let W=B.attributes,Z=L.getAttributes(),G=F.defaultAttributeValues;for(let tt in Z){let q=Z[tt];if(q.location>=0){let et=W[tt];if(et===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let Mt=et.normalized,St=et.itemSize,Zt=t.get(et);if(Zt===void 0)continue;let K=Zt.buffer,_t=Zt.type,Et=Zt.bytesPerElement,It=_t===s.INT||_t===s.UNSIGNED_INT||et.gpuType===Yo;if(et.isInterleavedBufferAttribute){let yt=et.data,zt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,we=et.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Pt=0;Pt<q.locationSize;Pt++)m(q.location+Pt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)p(q.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Pt=0;Pt<q.locationSize;Pt++)w(q.location+Pt,St/q.locationSize,_t,Mt,zt*Et,(we+St/q.locationSize*Pt)*Et,It)}else{if(et.isInstancedBufferAttribute){for(let yt=0;yt<q.locationSize;yt++)m(q.location+yt,et.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<q.locationSize;yt++)p(q.location+yt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let yt=0;yt<q.locationSize;yt++)w(q.location+yt,St/q.locationSize,_t,Mt,St*Et,St/q.locationSize*yt*Et,It)}}else if(G!==void 0){let Mt=G[tt];if(Mt!==void 0)switch(Mt.length){case 2:s.vertexAttrib2fv(q.location,Mt);break;case 3:s.vertexAttrib3fv(q.location,Mt);break;case 4:s.vertexAttrib4fv(q.location,Mt);break;default:s.vertexAttrib1fv(q.location,Mt)}}}}y()}function T(){C();for(let D in i){let F=i[D];for(let L in F){let B=F[L];for(let W in B){let Z=B[W];for(let G in Z)h(Z[G].object),delete Z[G];delete B[W]}}delete i[D]}}function v(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let L in F){let B=F[L];for(let W in B){let Z=B[W];for(let G in Z)h(Z[G].object),delete Z[G];delete B[W]}}delete i[D.id]}function x(D){for(let F in i){let L=i[F];for(let B in L){let W=L[B];if(W[D.id]===void 0)continue;let Z=W[D.id];for(let G in Z)h(Z[G].object),delete Z[G];delete W[D.id]}}}function b(D){for(let F in i){let L=i[F],B=D.isInstancedMesh===!0?D.id:0,W=L[B];if(W!==void 0){for(let Z in W){let G=W[Z];for(let tt in G)h(G[tt].object),delete G[tt];delete W[Z]}delete L[B],Object.keys(L).length===0&&delete i[F]}}}function C(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Qg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ti&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Ui&&!b&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),v=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:E,maxSamples:T,samples:v}}function ex(s){let t=this,e=null,i=0,n=!1,r=!1,a=new fi,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!n||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,w=y*4,E=m.clippingState||null;l.value=E,E=h(g,d,w,f);for(let T=0;T!==w;++T)E[T]=e[T];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,E=f;w!==_;++w,E+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Yd=256,ix=3,nx=20,pf=256,mf=16,sx=3,rx=new O,ax=new Gt,mr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=rx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ax));let p=new lr(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yd,Il(t))}_fromTexture(t,e){t.mapping===Tn||t.mapping===Zn?this._setSize(t.image.length===0?Yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Nl(t,!1,!1),i=Math.log2(t)-ix;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=lx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-sx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(pf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cx());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ox(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pf}u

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
	`)}function lx(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mf}},`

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
	`)}function cx(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function hx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ia||f===na)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new pa(g.height);return _.fromEquirectangularTexture(s,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===ia||f===na,_=f===Tn||f===Zn;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new mr(s)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new mr(s)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===ia?d.mapping=Tn:f===na&&(d.mapping=Zn),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function ux(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&sn("WebGLRenderer: "+i+" extension not supported."),n}}}function dx(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,w=p.count>=65535?Br:Or,E=new w(Math.ceil(y/3)*6,1),T=E.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,C=0;b<y;b+=3){let R=x[b+0],D=x[b+1],F=x[b+2];T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=F,T[C++]=F,T[C++]=R}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let C=x+0,R=x+1,D=x+2;T[b++]=C,T[b++]=R,T[b++]=R,T[b++]=D,T[b++]=D,T[b++]=C}}E.version=m;let v=r.get(g);v&&t.remove(v),r.set(g,E)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in n){let _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function fx(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function px(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function mx(s,t,e){let i=new WeakMap,n=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let E=o.attributes.position.count*w,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let v=new Float32Array(E*T*4*u),x=new Dr(v,E,T,u);x.type=Ui,x.needsUpdate=!0;let b=w*4;for(let R=0;R<u;R++){let D=p[R],F=m[R],L=y[R],B=E*T*4*R;for(let W=0;W<D.count;W++){let Z=W*b;f===!0&&(n.fromBufferAttribute(D,W),v[B+Z+0]=n.x,v[B+Z+1]=n.y,v[B+Z+2]=n.z,v[B+Z+3]=0),g===!0&&(n.fromBufferAttribute(F,W),v[B+Z+4]=n.x,v[B+Z+5]=n.y,v[B+Z+6]=n.z,v[B+Z+7]=0),_===!0&&(n.fromBufferAttribute(L,W),v[B+Z+8]=n.x,v[B+Z+9]=n.y,v[B+Z+10]=n.z,v[B+Z+11]=L.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new Ht(E,T)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function gx(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var xx={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[ea]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function _x(s,t,e,i,n,r){let a=new bi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ge;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let u=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(h,u),f=new Jr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,w=[],E=!1,T=performance.now();this.setSize=function(v,x){a.setSize(v,x),o!==null&&o.setSize(v,x),l!==null&&l.setSize(v,x);for(let b=0;b<w.length;b++){let C=w[b];C.setSize&&C.setSize(v,x)}},this.setEffects=function(v){w=v,E=w.length>0&&w[0].isRenderPass===!0;let x=a.width,b=a.height;w.length>0&&o===null&&(o=new bi(x,b,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new bi(x,b,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new wn(x,b),r===!0&&(c.format=ln,c.type=Ms)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(x,b),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(v,x){if(p||v.toneMapping===Fi&&w.length===0)return!1;if(y=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return E===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Fi,!0},this.hasRenderPass=function(){return E},this.end=function(v){v.toneMapping=m,p=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let C=a,R=o;for(let D=0;D<w.length;D++){let F=w[D];F.enabled!==!1&&(F.render(v,R,C,b),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==v.outputColorSpace||_!==v.toneMapping){g=v.outputColorSpace,_=v.toneMapping,u.defines={},te.getTransfer(g)===re&&(u.defines.SRGB_TRANSFER="");let D=xx[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(y),v.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var gf=new si,xf=new wn(1,1),_f=new zr(1),yf=new Dr,vf=new Ao,Mf=new kr,$d=[],Jd=[],Zd=new Float32Array(16),Kd=new Float32Array(9),jd=new Float32Array(4);function xr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=$d[n];if(r===void 0&&(r=new Float32Array(n),$d[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ul(s,t){let e=Jd[t];e===void 0&&(e=new Int32Array(t),Jd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function yx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function Sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function bx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;jd.set(i),s.uniformMatrix2fv(this.addr,!1,jd),Oe(e,i)}}function Ex(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;Kd.set(i),s.uniformMatrix3fv(this.addr,!1,Kd),Oe(e,i)}}function wx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,i))return;Zd.set(i),s.uniformMatrix4fv(this.addr,!1,Zd),Oe(e,i)}}function Tx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function Rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function Cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function Ix(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function Lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function Dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function Ol(s){return s.version===0&&(s.compareFunction=gh,s.needsUpdate=!0),s}function Nx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ol(xf):r=gf,e.setTexture2D(t||r,n)}function Fx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||vf,n)}function Ux(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ol(_f):r=Mf,e.setTextureCube(t||r,n)}function Ox(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||yf,n)}function Bx(s){switch(s){case 5126:return yx;case 35664:return vx;case 35665:return Mx;case 35666:return Sx;case 35674:return bx;case 35675:return Ex;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Ix;case 36294:return Px;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Ox}}function kx(s,t){s.uniform1fv(this.addr,t)}function zx(s,t){let e=xr(t,this.size,2);s.uniform2fv(this.addr,e)}function Hx(s,t){let e=xr(t,this.size,3);s.uniform3fv(this.addr,e)}function Gx(s,t){let e=xr(t,this.size,4);s.uniform4fv(this.addr,e)}function Vx(s,t){let e=xr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Wx(s,t){let e=xr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Xx(s,t){let e=xr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qx(s,t){s.uniform1iv(this.addr,t)}function Yx(s,t){s.uniform2iv(this.addr,t)}function $x(s,t){s.uniform3iv(this.addr,t)}function Jx(s,t){s.uniform4iv(this.addr,t)}function Zx(s,t){s.uniform1uiv(this.addr,t)}function Kx(s,t){s.uniform2uiv(this.addr,t)}function jx(s,t){s.uniform3uiv(this.addr,t)}function Qx(s,t){s.uniform4uiv(this.addr,t)}function t_(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ol(xf):a=gf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function e_(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||vf,r[a])}function i_(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ol(_f):a=Mf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function n_(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||yf,r[a])}function s_(s){switch(s){case 5126:return kx;case 35664:return zx;case 35665:return Hx;case 35666:return Gx;case 35674:return Vx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return $x;case 35669:case 35673:return Jx;case 5125:return Zx;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return n_}}var Ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},Rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s_(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Qd(s,t){s.seq.push(t),s.map[t.id]=t}function r_(s,t,e){let i=s.name,n=i.length;for(Eh.lastIndex=0;;){let r=Eh.exec(i),a=Eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Qd(e,c===void 0?new Ah(o,s,t):new Rh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ch(o),Qd(e,u)),e=u}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);r_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function tf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var a_=37297,o_=0;function l_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ef=new Ot;function c_(s){te._getMatrix(ef,te.workingColorSpace,s);let t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Lr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l_(s.getShaderSource(t),o)}else return r}function h_(s,t){let e=c_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u_={[th]:"Linear",[eh]:"Reinhard",[ih]:"Cineon",[ea]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function d_(s,t){let e=u_[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new O;function f_(){te.getLuminanceCoefficients(Ll);let s=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function m_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function g_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function fa(s){return s!==""}function sf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(s){return s.replace(x_,__)}function __(s,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(s){return s.replace(y_,v_)}function v_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function of(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var M_={[_s]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function S_(s){return M_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b_={[Zn]:"ENVMAP_MODE_REFRACTION"};function E_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":b_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w_={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[wd]:"ENVMAP_BLENDING_ADD"};function T_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":w_[s.combine]||"ENVMAP_BLENDING_NONE"}function A_(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=S_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E_(e),u=T_(e),d=p_(e),f=m_(r),g=n.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(_=[of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?d_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,h_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=Ih(a),a=sf(a,e),a=rf(a,e),o=Ih(o),o=sf(o,e),o=rf(o,e),a=af(a),o=af(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+a,w=m+p+o,E=tf(n,n.VERTEX_SHADER,y),T=tf(n,n.FRAGMENT_SHADER,w);n.attachShader(g,E),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function v(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(E)||"",L=n.getShaderInfoLog(T)||"",B=D.trim(),W=F.trim(),Z=L.trim(),G=!0,tt=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,E,T);else{let q=nf(n,E,"vertex"),et=nf(n,T,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+q+`
`+et)}else B!==""?Ft("WebGLProgram: Program Info Log:",B):(W===""||Z==="")&&(tt=!1);tt&&(R.diagnostics={runnable:G,programLog:B,vertexShader:{log:W,prefix:_},fragmentShader:{log:Z,prefix:p}})}n.deleteShader(E),n.deleteShader(T),x=new pr(n,g),b=g_(n,g)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(g,a_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=T,this}var R_=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lh(t),e.set(t,i)),i}},Lh=class{constructor(t){this.id=R_++,this.code=t,this.usedTimes=0}};function C_(s){return s===Kn||s===ca||s===ha}function I_(s,t,e,i,n,r){let a=new Nr,o=new Ph,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,C,R,D,F){let L=R.fog,B=D.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||W,Z),tt=d[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let et=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Mt=et!==void 0?et.length:0,St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let Zt,K,_t,Et;if(tt){let gt=hn[tt];Zt=gt.vertexShader,K=gt.fragmentShader}else{Zt=x.vertexShader,K=x.fragmentShader;let gt=o.getVertexShaderStage(x),Wt=o.getFragmentShaderStage(x);o.update(x,gt,Wt),_t=gt.id,Et=Wt.id}let It=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),zt=D.isInstancedMesh===!0,we=D.isBatchedMesh===!0,Pt=!!x.map,ae=!!x.matcap,_e=!!G,jt=_e&&G.isPMREMTexture===!0,qe=!!x.aoMap,be=!!x.lightMap,Ci=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Oi=!!x.displacementMap,Ye=!!x.emissiveMap,vi=!!x.metalnessMap,Ii=!!x.roughnessMap,Pi=x.anisotropy>0,N=x.clearcoat>0,Li=x.diffuseRoughness>0,ve=x.dispersion>0,Me=x.retroreflectivity>0,ht=x.iridescence>0,Le=x.sheen>0,Lt=x.transmission>0,Bt=Pi&&!!x.anisotropyMap,A=N&&!!x.clearcoatMap,M=N&&!!x.clearcoatNormalMap,k=N&&!!x.clearcoatRoughnessMap,nt=Li&&!!x.diffuseRoughnessMap,j=ht&&!!x.iridescenceMap,lt=ht&&!!x.iridescenceThicknessMap,ut=Le&&!!x.sheenColorMap,$=Le&&!!x.sheenRoughnessMap,J=!!x.specularMap,ct=!!x.specularColorMap,bt=!!x.specularIntensityMap,I=Lt&&!!x.transmissionMap,Y=Lt&&!!x.thicknessMap,st=!!x.gradientMap,at=!!x.alphaMap,pt=x.alphaTest>0,mt=!!x.alphaHash,Dt=!!x.extensions,rt=Fi;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(rt=s.toneMapping);let Vt=jt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Rt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Zt,fragmentShader:K,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:we,batchingColor:we&&D._colorsTexture!==null,instancing:zt,instancingColor:zt&&D.instanceColor!==null,instancingMorph:zt&&D.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:ae,envMap:_e,envMapMode:_e&&G.mapping,envMapPMREM:jt,envMapMaxLod:jt?Vt.length-1:null,envMapSize:jt?Vt[0].width:null,aoMap:qe,lightMap:be,bumpMap:Ci,normalMap:ye,displacementMap:Oi,emissiveMap:Ye,normalMapObjectSpace:ye&&x.normalMapType===Rd,normalMapTangentSpace:ye&&x.normalMapType===Cl,packedNormalMap:ye&&x.normalMapType===Cl&&C_(x.normalMap.format),metalnessMap:vi,roughnessMap:Ii,anisotropy:Pi,anisotropyMap:Bt,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Li,diffuseRoughnessMap:nt,dispersion:ve,retroreflection:Me,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:Le,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:J,specularColorMap:ct,specularIntensityMap:bt,transmission:Lt,transmissionMap:I,thicknessMap:Y,gradientMap:st,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:pt,alphaHash:mt,combine:x.combine,mapUv:Pt&&f(x.map.channel),aoMapUv:qe&&f(x.aoMap.channel),lightMapUv:be&&f(x.lightMap.channel),bumpMapUv:Ci&&f(x.bumpMap.channel),normalMapUv:ye&&f(x.normalMap.channel),displacementMapUv:Oi&&f(x.displacementMap.channel),emissiveMapUv:Ye&&f(x.emissiveMap.channel),metalnessMapUv:vi&&f(x.metalnessMap.channel),roughnessMapUv:Ii&&f(x.roughnessMap.channel),anisotropyMapUv:Bt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ct&&f(x.specularColorMap.channel),specularIntensityMapUv:bt&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:at&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||Pi),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Pt||at),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===re,decodeVideoTextureEmissive:Ye&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ce,flipSided:x.side===Ve,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=d[x.type],C;if(b){let R=hn[b];C=Hd.clone(R.uniforms)}else C=x.uniforms;return C}function w(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new A_(s,b,x,n),c.push(C),h.set(b,C)),C}function E(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function v(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:v}}function P_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function L_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function lf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,p,m){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function l(d,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let w=o(d,f,g,_,p,m);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):e.push(w)}function c(d,f,g,_,p,m){let y=o(d,f,g,_,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||L_),i.length>1&&i.sort(f||lf),n.length>1&&n.sort(f||lf)}function u(){for(let d=t,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function D_(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new cf,s.set(i,[a])):n>=r.length?(a=new cf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function N_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Gt};break;case"SpotLight":e={position:new O,direction:new O,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function F_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var U_=0;function O_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function B_(s){let t=new N_,e=F_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new O,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0,f=0,g=0,_=0,p=0,m=0,y=0,w=0,E=0,T=0,v=0,x=0,b=0,C=0;c.sort(O_);for(let D=0,F=c.length;D<F;D++){let L=c[D],B=L.color,W=L.intensity,Z=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Kn?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*W,u+=B.g*W,d+=B.b*W;else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,et=e.get(L);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=G;let Mt=q.getViewportCount();for(let St=0;St<Mt;St++)i.sunShadowMatrix[_+St]=q.getMatrix(St),i.sunShadowCascade[_+St]=q._cascadeData[St];_+=Mt,g++}i.sun[f]=tt,f++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,et=e.get(L);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=L.shadow.matrix,T++}i.directional[p]=tt,p++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(B).multiplyScalar(W),tt.distance=Z,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,i.spot[y]=tt;let q=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[y]=q.matrix,L.castShadow){let et=e.get(L);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=G,x++}y++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(B).multiplyScalar(W),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=tt,w++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let q=L.shadow,et=e.get(L);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=L.shadow.matrix,v++}i.point[m]=tt,m++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(W),tt.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[E]=tt,E++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==E||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=w,i.point.length=m,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=E,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=b,i.version=U_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let E=c[y];if(E.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),u++}else if(E.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),d++}else if(E.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function hf(s){let t=new B_(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function k_(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new hf(s),t.set(n,[o])):r>=a.length?(o=new hf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,G_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],V_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],uf=new oe,da=new O,wh=new O;function W_(s,t,e){let i=new qn,n=new Ht,r=new Ht,a=new ne,o=new Lo,l=new Do,c={},h=e.maxTextureSize,u={[on]:Ve,[Ve]:on,[Ce]:Ce},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:z_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let m=this.type;this.render=function(v,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===od&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ys),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=v.length;B<W;B++){let Z=v[B],G=Z.shadow;if(G===void 0){Ft("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let tt=G.getFrameExtents();n.multiply(tt),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/tt.x),n.x=r.x*tt.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/tt.y),n.y=r.y*tt.y,G.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===cr){if(Z.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new bi(n.x,n.y,{format:Kn,type:wi,minFilter:Re,magFilter:Re,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new wn(n.x,n.y,Ui),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=rn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Se,G.map.depthTexture.magFilter=Se}else Z.isPointLight?(G.map=new pa(n.x),G.map.depthTexture=new zr(n.x,qi)):(G.map=new bi(n.x,n.y),G.map.depthTexture=new wn(n.x,n.y,qi)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=rn,this.type===_s?(G.map.depthTexture.compareFunction=q?mh:ph,G.map.depthTexture.minFilter=Re,G.map.depthTexture.magFilter=Re):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Se,G.map.depthTexture.magFilter=Se);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let et=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,b);let Mt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let St=0;St<et;St++){let Zt=G.getCamera(St);if(Z.isPointLight){let K=G.camera,_t=G.matrix,Et=Z.distance||K.far;Et!==K.far&&(K.far=Et,K.updateProjectionMatrix()),da.setFromMatrixPosition(Z.matrixWorld),K.position.copy(da),wh.copy(K.position),wh.add(G_[St]),K.up.copy(V_[St]),K.lookAt(wh),K.updateMatrixWorld(),_t.makeTranslation(-da.x,-da.y,-da.z),uf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(uf,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,St),s.clear();else{St===0&&(s.setRenderTarget(G.map),s.clear());let K=G.getViewport(St);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}i=G.getFrustum(St),E(x,b,Zt,Z,Mt,this.type)}G.isPointLightShadow!==!0&&this.type===cr&&y(G,b),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,R,D)};function y(v,x){let b=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new bi(n.x,n.y,{format:Kn,type:wi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(x,null,b,f,_,null)}function w(v,x,b,C){let R=null,D=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,L=x.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let W=B[L];W===void 0&&(W=R.clone(),B[L]=W,x.addEventListener("dispose",T)),R=W}if(R.visible=x.visible,R.wireframe=x.wireframe,C===cr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=b}return R}function E(v,x,b,C,R,D){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===cr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let B=t.update(v),W=v.material;if(Array.isArray(W)){let Z=B.groups;for(let G=0,tt=Z.length;G<tt;G++){let q=Z[G],et=W[q.materialIndex];if(et&&et.visible){let Mt=w(v,et,C,D);v.onBeforeShadow(s,v,x,b,B,Mt,q),s.renderBufferDirect(b,null,B,Mt,v,q),v.onAfterShadow(s,v,x,b,B,Mt,q)}}}else if(W.visible){let Z=w(v,W,C,D);v.onBeforeShadow(s,v,x,b,B,Z,null),s.renderBufferDirect(b,null,B,Z,v,null),v.onAfterShadow(s,v,x,b,B,Z,null)}}let L=v.children;for(let B=0,W=L.length;B<W;B++)E(L[B],x,b,C,R,D)}function T(v){v.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],R=v.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function X_(s,t){function e(){let I=!1,Y=new ne,st=null,at=new ne(0,0,0,0);return{setMask:function(pt){st!==pt&&!I&&(s.colorMask(pt,pt,pt,pt),st=pt)},setLocked:function(pt){I=pt},setClear:function(pt,mt,Dt,rt,Vt){Vt===!0&&(pt*=rt,mt*=rt,Dt*=rt),Y.set(pt,mt,Dt,rt),at.equals(Y)===!1&&(s.clearColor(pt,mt,Dt,rt),at.copy(Y))},reset:function(){I=!1,st=null,at.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,st=null,at=null,pt=null;return{setReversed:function(mt){if(Y!==mt){let Dt=t.get("EXT_clip_control");mt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=mt;let rt=pt;pt=null,this.setClear(rt)}},getReversed:function(){return Y},setTest:function(mt){mt?yt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(mt){st!==mt&&!I&&(s.depthMask(mt),st=mt)},setFunc:function(mt){if(Y&&(mt=kd[mt]),at!==mt){switch(mt){case mo:s.depthFunc(s.NEVER);break;case go:s.depthFunc(s.ALWAYS);break;case xo:s.depthFunc(s.LESS);break;case Ks:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case vo:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=mt}},setLocked:function(mt){I=mt},setClear:function(mt){pt!==mt&&(pt=mt,Y&&(mt=1-mt),s.clearDepth(mt))},reset:function(){I=!1,st=null,at=null,pt=null,Y=!1}}}function n(){let I=!1,Y=null,st=null,at=null,pt=null,mt=null,Dt=null,rt=null,Vt=null;return{setTest:function(Rt){I||(Rt?yt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!I&&(s.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,gt,Wt){(st!==Rt||at!==gt||pt!==Wt)&&(s.stencilFunc(Rt,gt,Wt),st=Rt,at=gt,pt=Wt)},setOp:function(Rt,gt,Wt){(mt!==Rt||Dt!==gt||rt!==Wt)&&(s.stencilOp(Rt,gt,Wt),mt=Rt,Dt=gt,rt=Wt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){Vt!==Rt&&(s.clearStencil(Rt),Vt=Rt)},reset:function(){I=!1,Y=null,st=null,at=null,pt=null,mt=null,Dt=null,rt=null,Vt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,E=null,T=null,v=null,x=null,b=new Gt(0,0,0),C=0,R=!1,D=null,F=null,L=null,B=null,W=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=tt>=2);let et=null,Mt={},St=s.getParameter(s.SCISSOR_BOX),Zt=s.getParameter(s.VIEWPORT),K=new ne().fromArray(St),_t=new ne().fromArray(Zt);function Et(I,Y,st,at){let pt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(I,mt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<st;Dt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(Y+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return mt}let It={};It[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(s.DEPTH_TEST),a.setFunc(Ks),ye(!1),Oi(Jc),yt(s.CULL_FACE),be(ys);function yt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function zt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function we(I,Y){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[I]===Y?!1:(s.bindFramebuffer(I,Y),d[I]=Y,!0)}function Pt(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function ae(I,Y){let st=g,at=!1;if(I){st=f.get(Y),st===void 0&&(st=[],f.set(Y,st));let pt=I.textures;if(st.length!==pt.length||st[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Dt=pt.length;mt<Dt;mt++)st[mt]=s.COLOR_ATTACHMENT0+mt;st.length=pt.length,at=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,at=!0);at&&s.drawBuffers(st)}function _e(I){return _!==I?(s.useProgram(I),_=I,!0):!1}let jt={[vs]:s.FUNC_ADD,[ld]:s.FUNC_SUBTRACT,[cd]:s.FUNC_REVERSE_SUBTRACT};jt[hd]=s.MIN,jt[ud]=s.MAX;let qe={[dd]:s.ZERO,[ta]:s.ONE,[fd]:s.SRC_COLOR,[jc]:s.SRC_ALPHA,[yd]:s.SRC_ALPHA_SATURATE,[xd]:s.DST_COLOR,[md]:s.DST_ALPHA,[pd]:s.ONE_MINUS_SRC_COLOR,[ur]:s.ONE_MINUS_SRC_ALPHA,[_d]:s.ONE_MINUS_DST_COLOR,[gd]:s.ONE_MINUS_DST_ALPHA,[vd]:s.CONSTANT_COLOR,[Md]:s.ONE_MINUS_CONSTANT_COLOR,[Sd]:s.CONSTANT_ALPHA,[bd]:s.ONE_MINUS_CONSTANT_ALPHA};function be(I,Y,st,at,pt,mt,Dt,rt,Vt,Rt){if(I===ys){p===!0&&(zt(s.BLEND),p=!1);return}if(p===!1&&(yt(s.BLEND),p=!0),I!==Qr){if(I!==m||Rt!==R){if((y!==vs||T!==vs)&&(s.blendEquation(s.FUNC_ADD),y=vs,T=vs),Rt)switch(I){case hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jr:s.blendFunc(s.ONE,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",I);break}else switch(I){case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",I);break}w=null,E=null,v=null,x=null,b.set(0,0,0),C=0,m=I,R=Rt}return}pt=pt||Y,mt=mt||st,Dt=Dt||at,(Y!==y||pt!==T)&&(s.blendEquationSeparate(jt[Y],jt[pt]),y=Y,T=pt),(st!==w||at!==E||mt!==v||Dt!==x)&&(s.blendFuncSeparate(qe[st],qe[at],qe[mt],qe[Dt]),w=st,E=at,v=mt,x=Dt),(rt.equals(b)===!1||Vt!==C)&&(s.blendColor(rt.r,rt.g,rt.b,Vt),b.copy(rt),C=Vt),m=I,R=!1}function Ci(I,Y){I.side===Ce?zt(s.CULL_FACE):yt(s.CULL_FACE);let st=I.side===Ve;Y&&(st=!st),ye(st),I.blending===hr&&I.transparent===!1?be(ys):be(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let at=I.stencilWrite;o.setTest(at),at&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),vi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(I){D!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),D=I)}function Oi(I){I!==rd?(yt(s.CULL_FACE),I!==F&&(I===Jc?s.cullFace(s.BACK):I===ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),F=I}function Ye(I){I!==L&&(G&&s.lineWidth(I),L=I)}function vi(I,Y,st){I?(yt(s.POLYGON_OFFSET_FILL),(B!==Y||W!==st)&&(B=Y,W=st,a.getReversed()&&(Y=-Y,st=-st),s.polygonOffset(Y,st))):zt(s.POLYGON_OFFSET_FILL)}function Ii(I){I?yt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function Pi(I){I===void 0&&(I=s.TEXTURE0+Z-1),et!==I&&(s.activeTexture(I),et=I)}function N(I,Y,st){st===void 0&&(et===null?st=s.TEXTURE0+Z-1:st=et);let at=Mt[st];at===void 0&&(at={type:void 0,texture:void 0},Mt[st]=at),(at.type!==I||at.texture!==Y)&&(et!==st&&(s.activeTexture(st),et=st),s.bindTexture(I,Y||It[I]),at.type=I,at.texture=Y)}function Li(){let I=Mt[et];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ve(){try{s.compressedTexImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function ht(){try{s.texSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Le(){try{s.texSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Lt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function M(){try{s.texStorage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function k(){try{s.texImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function nt(){try{s.texImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function lt(I,Y){u[I]!==Y&&(s.pixelStorei(I,Y),u[I]=Y)}function ut(I){K.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function $(I){_t.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),_t.copy(I))}function J(I,Y){let st=c.get(Y);st===void 0&&(st=new WeakMap,c.set(Y,st));let at=st.get(I);at===void 0&&(at=s.getUniformBlockIndex(Y,I.name),s.uniformBlockBinding(Y,at,at),st.set(I,at))}function ct(I,Y,st){let pt=c.get(Y).get(I);l[pt]!==st&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,st),l[pt]=st)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,Mt={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,E=null,T=null,v=null,x=null,b=new Gt(0,0,0),C=0,R=!1,D=null,F=null,L=null,B=null,W=null,K.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:zt,bindFramebuffer:we,getBoundFramebuffer:Pt,drawBuffers:ae,useProgram:_e,setBlending:be,setMaterial:Ci,setFlipSided:ye,setCullFace:Oi,setLineWidth:Ye,setPolygonOffset:vi,setScissorTest:Ii,activeTexture:Pi,bindTexture:N,unbindTexture:Li,compressedTexImage2D:ve,compressedTexImage3D:Me,texImage2D:k,texImage3D:nt,pixelStorei:lt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:A,texStorage3D:M,texSubImage2D:ht,texSubImage3D:Le,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Bt,scissor:ut,viewport:$,reset:bt}}function q_(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return p?new OffscreenCanvas(A,M):Qs("canvas")}function y(A,M,k){let nt=1,j=Bt(A);if((j.width>k||j.height>k)&&(nt=k/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(nt*j.width),ut=Math.floor(nt*j.height);d===void 0&&(d=m(lt,ut));let $=M?m(lt,ut):d;return $.width=lt,$.height=ut,$.getContext("2d").drawImage(A,0,0,lt,ut),Ft("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+ut+")."),$}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.type===Ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(A,M,k,nt,j,lt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8),k===s.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),k===s.SHORT&&ut&&($=ut.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),M===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8),k===s.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),k===s.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),k===s.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){let J=lt?Lr:te.getTransfer(j);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=J===re?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),k===s.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,M){let k;return A?M===null||M===qi||M===Ms?k=s.DEPTH24_STENCIL8:M===Ui?k=s.DEPTH32F_STENCIL8:M===dr&&(k=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qi||M===Ms?k=s.DEPTH_COMPONENT24:M===Ui?k=s.DEPTH_COMPONENT32F:M===dr&&(k=s.DEPTH_COMPONENT16),k}function b(A,M){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Se&&A.minFilter!==Re?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=new WeakRef(A);i.get(A).__ref=M,g.add(M),_.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function D(A){L(A.target)}function F(A){B(A.target)}function L(A){A.removeEventListener("dispose",D),R(A),Z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function B(A){A.removeEventListener("dispose",F),R(A),tt(A)}function W(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):L(M))}g.clear(),u.clear()}function Z(A){let M=i.get(A);if(M.__webglInit===void 0)return;let k=A.source,nt=f.get(k);if(nt){let j=nt[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(A),Object.keys(nt).length===0&&f.delete(k)}i.remove(A)}function G(A){let M=i.get(A);s.deleteTexture(M.__webglTexture);let k=A.source,nt=f.get(k);delete nt[M.__cacheKey],a.memory.textures--}function tt(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&L(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let lt=0;lt<M.__webglFramebuffer[j].length;lt++)s.deleteFramebuffer(M.__webglFramebuffer[j][lt]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=A.textures;for(let j=0,lt=nt.length;j<lt;j++){let ut=i.get(nt[j]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(nt[j])}i.remove(A)}let q=0;function et(){q=0}function Mt(){return q}function St(A){q=A}function Zt(){let A=q;return A>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,A}function K(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function _t(A,M){let k=i.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let nt=A.image;if(nt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{be(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function Et(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){be(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function It(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){be(k,A,M);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function yt(A,M){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Ci(k,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}let zt={[Gn]:s.REPEAT,[nn]:s.CLAMP_TO_EDGE,[So]:s.MIRRORED_REPEAT},we={[Se]:s.NEAREST,[qo]:s.NEAREST_MIPMAP_NEAREST,[oh]:s.NEAREST_MIPMAP_LINEAR,[Re]:s.LINEAR,[Td]:s.LINEAR_MIPMAP_NEAREST,[An]:s.LINEAR_MIPMAP_LINEAR},Pt={[Id]:s.NEVER,[gh]:s.ALWAYS,[Pd]:s.LESS,[ph]:s.LEQUAL,[Ld]:s.EQUAL,[mh]:s.GEQUAL,[Dd]:s.GREATER,[Nd]:s.NOTEQUAL};function ae(A,M){let k=M.magFilter,nt=M.minFilter;if(M.type===Ui&&M.format!==rn&&M.format!==ln&&t.has("OES_texture_float_linear")===!1&&((k!==Se||nt!==Se&&nt!==qo)&&sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Se,nt=nt!==Se&&nt!==Re&&M.mipmaps.length>0?qo:Se),s.texParameteri(A,s.TEXTURE_WRAP_S,zt[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,zt[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,zt[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,we[k]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,we[nt]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Se||M.minFilter!==oh&&M.minFilter!==An||M.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function _e(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),C(M));let nt=M.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let lt=K(M);if(lt!==A.__cacheKey){j[lt]===void 0&&(j[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[lt].usedTimes++;let ut=j[A.__cacheKey];ut!==void 0&&(j[A.__cacheKey].usedTimes--,ut.usedTimes===0&&G(M)),A.__cacheKey=lt,A.__webglTexture=j[lt].texture}return k}function jt(A,M,k){return Math.floor(Math.floor(A/k)/M)}function qe(A,M,k,nt){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,nt,M.data);else{lt.sort((bt,I)=>bt.start-I.start);let ut=0;for(let bt=1;bt<lt.length;bt++){let I=lt[ut],Y=lt[bt],st=I.start+I.count,at=jt(Y.start,M.width,4),pt=jt(I.start,M.width,4);Y.start<=st+1&&at===pt&&jt(Y.start+Y.count-1,M.width,4)===at?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ut,lt[ut]=Y)}lt.length=ut+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let bt=0,I=lt.length;bt<I;bt++){let Y=lt[bt],st=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),pt=st%M.width,mt=Math.floor(st/M.width),Dt=at,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(s.TEXTURE_2D,0,pt,mt,Dt,rt,k,nt,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct)}}function be(A,M,k){let nt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=s.TEXTURE_3D);let j=_e(A,M),lt=M.source;e.bindTexture(nt,A.__webglTexture,s.TEXTURE0+k);let ut=i.get(lt);if(lt.version!==ut.__version||j===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=te.getPrimaries(te.workingColorSpace),Vt=M.colorSpace===Rn?null:te.getPrimaries(M.colorSpace),Rt=M.colorSpace===Rn||rt===Vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let J=y(M.image,!1,n.maxTextureSize);J=Lt(M,J);let ct=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),I=v(M.internalFormat,ct,bt,M.normalized,M.colorSpace,M.isVideoTexture);ae(nt,M);let Y,st=M.mipmaps,at=M.isVideoTexture!==!0,pt=ut.__version===void 0||j===!0,mt=lt.dataReady,Dt=b(M,J);if(M.isDepthTexture)I=x(M.format===ln,M.type),pt&&(at?e.texStorage2D(s.TEXTURE_2D,1,I,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,I,J.width,J.height,0,ct,bt,null));else if(M.isDataTexture)if(st.length>0){at&&pt&&e.texStorage2D(s.TEXTURE_2D,Dt,I,st[0].width,st[0].height);for(let rt=0,Vt=st.length;rt<Vt;rt++)Y=st[rt],at?mt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ct,bt,Y.data):e.texImage2D(s.TEXTURE_2D,rt,I,Y.width,Y.height,0,ct,bt,Y.data);M.generateMipmaps=!1}else at?(pt&&e.texStorage2D(s.TEXTURE_2D,Dt,I,J.width,J.height),mt&&qe(M,J,ct,bt)):e.texImage2D(s.TEXTURE_2D,0,I,J.width,J.height,0,ct,bt,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,I,st[0].width,st[0].height,J.depth);for(let rt=0,Vt=st.length;rt<Vt;rt++)if(Y=st[rt],M.format!==Ti)if(ct!==null)if(at){if(mt)if(M.layerUpdates.size>0){let Rt=bh(Y.width,Y.height,M.format,M.type);for(let gt of M.layerUpdates){let Wt=Y.data.subarray(gt*Rt/Y.data.BYTES_PER_ELEMENT,(gt+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,gt,Y.width,Y.height,1,ct,Wt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,J.depth,ct,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,I,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,J.depth,ct,bt,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,I,Y.width,Y.height,J.depth,0,ct,bt,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{at&&pt&&e.texStorage2D(s.TEXTURE_2D,Dt,I,st[0].width,st[0].height);for(let rt=0,Vt=st.length;rt<Vt;rt++)Y=st[rt],M.format!==Ti?ct!==null?at?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,I,Y.width,Y.height,0,Y.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?mt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Y.width,Y.height,ct,bt,Y.data):e.texImage2D(s.TEXTURE_2D,rt,I,Y.width,Y.height,0,ct,bt,Y.data)}else if(M.isDataArrayTexture)if(at){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,I,J.width,J.height,J.depth),mt)if(M.layerUpdates.size>0){let rt=bh(J.width,J.height,M.format,M.type);for(let Vt of M.layerUpdates){let Rt=J.data.subarray(Vt*rt/J.data.BYTES_PER_ELEMENT,(Vt+1)*rt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Vt,J.width,J.height,1,ct,bt,Rt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,bt,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ct,bt,J.data);else if(M.isData3DTexture)at?(pt&&e.texStorage3D(s.TEXTURE_3D,Dt,I,J.width,J.height,J.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,bt,J.data)):e.texImage3D(s.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ct,bt,J.data);else if(M.isFramebufferTexture){if(pt)if(at)e.texStorage2D(s.TEXTURE_2D,Dt,I,J.width,J.height);else{let rt=J.width,Vt=J.height;for(let Rt=0;Rt<Dt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,I,rt,Vt,0,ct,bt,null),rt>>=1,Vt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let rt=s.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==rt){rt.appendChild(J),u.add(M),rt.onpaint=Wt=>{let Te=Wt.changedElements;for(let Bi of u)Te.includes(Bi.image)&&(Bi.needsUpdate=!0)},rt.requestPaint();return}let Vt;try{Vt=rt.getElementImageDefaultSize(J)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;rt.requestPaint();return}let Rt=Math.ceil(Vt.width),gt=Math.ceil(Vt.height);if(Rt===0||gt===0)return;(pt||A.__width!==Rt||A.__height!==gt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,gt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=gt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Rt,height:gt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(st.length>0){if(at&&pt){let rt=Bt(st[0]);e.texStorage2D(s.TEXTURE_2D,Dt,I,rt.width,rt.height)}for(let rt=0,Vt=st.length;rt<Vt;rt++)Y=st[rt],at?mt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ct,bt,Y):e.texImage2D(s.TEXTURE_2D,rt,I,ct,bt,Y);M.generateMipmaps=!1}else if(at){if(pt){let rt=Bt(J);e.texStorage2D(s.TEXTURE_2D,Dt,I,rt.width,rt.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,bt,J)}else e.texImage2D(s.TEXTURE_2D,0,I,ct,bt,J);w(M)&&M.mipmapsAutoUpdate===!0&&E(nt),ut.__version=lt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ci(A,M,k){if(M.image.length!==6)return;let nt=_e(A,M),j=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);let lt=i.get(j);if(j.version!==lt.__version||nt===!0){e.activeTexture(s.TEXTURE0+k);let ut=te.getPrimaries(te.workingColorSpace),$=M.colorSpace===Rn?null:te.getPrimaries(M.colorSpace),J=M.colorSpace===Rn||ut===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,bt=M.image[0]&&M.image[0].isDataTexture,I=[];for(let gt=0;gt<6;gt++)!ct&&!bt?I[gt]=y(M.image[gt],!0,n.maxCubemapSize):I[gt]=bt?M.image[gt].image:M.image[gt],I[gt]=Lt(M,I[gt]);let Y=I[0],st=r.convert(M.format,M.colorSpace),at=r.convert(M.type),pt=v(M.internalFormat,st,at,M.normalized,M.colorSpace),mt=M.isVideoTexture!==!0,Dt=lt.__version===void 0||nt===!0,rt=j.dataReady,Vt=b(M,Y);ae(s.TEXTURE_CUBE_MAP,M);let Rt;if(M.isDepthTexture){if(pt=x(M.format===ln,M.type),Dt)if(mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,Y.width,Y.height,0,st,at,null)}else if(ct){mt&&Dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Vt,pt,Y.width,Y.height);for(let gt=0;gt<6;gt++){Rt=I[gt].mipmaps;for(let Wt=0;Wt<Rt.length;Wt++){let Te=Rt[Wt];M.format!==Ti?st!==null?mt?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,Te.width,Te.height,st,Te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,pt,Te.width,Te.height,0,Te.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,Te.width,Te.height,st,at,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,pt,Te.width,Te.height,0,st,at,Te.data)}}}else{if(Rt=M.mipmaps,mt&&Dt){Rt.length>0&&Vt++;let gt=Bt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Vt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,I[gt].width,I[gt].height,st,at,I[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,I[gt].width,I[gt].height,0,st,at,I[gt].data);for(let Wt=0;Wt<Rt.length;Wt++){let Bi=Rt[Wt].image[gt].image;mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,Bi.width,Bi.height,st,at,Bi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,pt,Bi.width,Bi.height,0,st,at,Bi.data)}}else{mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,st,at,I[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,st,at,I[gt]);for(let Wt=0;Wt<Rt.length;Wt++){let Te=Rt[Wt];mt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,st,at,Te.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,pt,st,at,Te.image[gt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),lt.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ye(A,M,k,nt,j,lt){let ut=r.convert(k.format,k.colorSpace),$=r.convert(k.type),J=v(k.internalFormat,ut,$,k.normalized,k.colorSpace),ct=i.get(M),bt=i.get(k);if(bt.__renderTarget=M,!ct.__hasExternalTextures){let I=Math.max(1,M.width>>lt),Y=Math.max(1,M.height>>lt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,J,I,Y,M.depth,0,ut,$,null):e.texImage2D(j,lt,J,I,Y,0,ut,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ht(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,j,bt.__webglTexture,0,Me(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,j,bt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Oi(A,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let nt=M.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,lt=x(M.stencilBuffer,j),ut=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(M),lt,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(M),lt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,lt,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{let nt=M.textures;for(let j=0;j<nt.length;j++){let lt=nt[j],ut=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),J=v(lt.internalFormat,ut,$,lt.normalized,lt.colorSpace);ht(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(M),J,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(M),J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(A,M,k){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(M.depthTexture);j.__renderTarget=M;let lt=nt?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||lt.width!==M.width||lt.height!==M.height)&&(lt.width=M.width,lt.height=M.height,M.depthTexture.needsUpdate=!0),nt?yt(M.depthTexture,0):_t(M.depthTexture,0);let ut=j.__webglTexture,$=Me(M),J=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ct=M.depthTexture.format===ln?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===rn)ht(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,J,ut,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ct,J,ut,0);else if(M.depthTexture.format===ln)ht(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,J,ut,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ct,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vi(A){let M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=nt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Ye(M.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Ye(M.__webglFramebuffer[0],A,0):Ye(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=s.createRenderbuffer(),Oi(M.__webglDepthbuffer[nt],A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Oi(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ii(A,M,k){let nt=i.get(A);M!==void 0&&ye(nt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&vi(A)}function Pi(A){let M=A.texture,k=i.get(A),nt=i.get(M);A.addEventListener("dispose",F),C(A);let j=A.textures,lt=A.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=M.version,a.memory.textures++),lt){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[$][J]=s.createFramebuffer()}else k.__webglFramebuffer[$]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)k.__webglFramebuffer[$]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ut)for(let $=0,J=j.length;$<J;$++){let ct=i.get(j[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ht(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];k.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let ct=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),I=v(J.internalFormat,ct,bt,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=Me(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,k.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Oi(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),ae(s.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ye(k.__webglFramebuffer[$][J],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else ye(k.__webglFramebuffer[$],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(M)?E(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,J=j.length;$<J;$++){let ct=j[$],bt=i.get(ct),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),ae(I,ct),ye(k.__webglFramebuffer,A,ct,s.COLOR_ATTACHMENT0+$,I,0),w(ct)&&E(I)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),ae($,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ye(k.__webglFramebuffer[J],A,M,s.COLOR_ATTACHMENT0,$,J);else ye(k.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,$,0);w(M)?E($):M.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&vi(A)}function N(A){let M=A.textures;for(let k=0,nt=M.length;k<nt;k++){let j=M[k];if(w(j)&&j.mipmapsAutoUpdate===!0){let lt=T(A),ut=i.get(j).__webglTexture;e.bindTexture(lt,ut),E(lt),e.unbindTexture()}}}let Li=[];function ve(A){if(A.samples>0){if(ht(A)===!1){let M=A.textures,k=A.width,nt=A.height,j=s.COLOR_BUFFER_BIT,lt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),$=M.length>1;if($)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let bt=i.get(M[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,k,nt,0,0,k,nt,j,s.NEAREST),l===!0&&(Li.length=0,Li.push(s.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Li.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Li))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let bt=i.get(M[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Me(A){return Math.min(n.maxSamples,A.samples)}function ht(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Le(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Lt(A,M){let k=A.colorSpace,nt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Pr&&k!==Rn&&(te.getTransfer(k)===re?(nt!==Ti||j!==ri)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",k)),M}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=et,this.getTextureUnits=Mt,this.setTextureUnits=St,this.setTexture2D=_t,this.setTexture2DArray=Et,this.setTexture3D=It,this.setTextureCube=yt,this.rebindTextures=Ii,this.setupRenderTarget=Pi,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=vi,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ht,this.dispose=W}function Y_(s,t){function e(i,n=Rn){let r,a=te.getTransfer(n);if(i===ri)return s.UNSIGNED_BYTE;if(i===$o)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Jo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===hh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===uh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===lh)return s.BYTE;if(i===ch)return s.SHORT;if(i===dr)return s.UNSIGNED_SHORT;if(i===Yo)return s.INT;if(i===qi)return s.UNSIGNED_INT;if(i===Ui)return s.FLOAT;if(i===wi)return s.HALF_FLOAT;if(i===dh)return s.ALPHA;if(i===fh)return s.RGB;if(i===Ti)return s.RGBA;if(i===rn)return s.DEPTH_COMPONENT;if(i===ln)return s.DEPTH_STENCIL;if(i===sa)return s.RED;if(i===Zo)return s.RED_INTEGER;if(i===Kn)return s.RG;if(i===Ko)return s.RG_INTEGER;if(i===jo)return s.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===la)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qo||i===tl||i===el||i===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===sl||i===rl||i===al||i===ol||i===ca||i===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nl||i===sl)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===al)return r.COMPRESSED_R11_EAC;if(i===ol)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return r.COMPRESSED_RG11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===Ml||i===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ml)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===El||i===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Al||i===ha||i===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ze({vertexShader:$_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends an{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Dh,m={},y=e.getContextAttributes(),w=null,E=null,T=[],v=[],x=new Ht,b=null,C=null,R=new ci;R.viewport=new ne;let D=new ci;D.viewport=new ne;let F=[R,D],L=new Xo,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _t=T[K];return _t===void 0&&(_t=new ir,T[K]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(K){let _t=T[K];return _t===void 0&&(_t=new ir,T[K]=_t),_t.getGripSpace()},this.getHand=function(K){let _t=T[K];return _t===void 0&&(_t=new ir,T[K]=_t),_t.getHandSpace()};function Z(K){let _t=v.indexOf(K.inputSource);if(_t===-1)return;let Et=T[_t];Et!==void 0&&(Et.update(K.inputSource,K.frame,c||a),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",tt);for(let K=0;K<T.length;K++){let _t=v[K];_t!==null&&(v[K]=null,T[K].disconnect(_t))}B=null,W=null,p.reset();for(let K in m)delete m[K];if(t.setRenderTarget(w),f=null,d=null,u=null,n=null,E=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",G),n.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,It=null,yt=null;y.depth&&(yt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?ln:rn,It=y.stencil?Ms:qi);let zt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(zt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new bi(d.textureWidth,d.textureHeight,{format:Ti,type:ri,depthTexture:new wn(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new bi(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Zt.setContext(n),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(K){for(let _t=0;_t<K.removed.length;_t++){let Et=K.removed[_t],It=v.indexOf(Et);It>=0&&(v[It]=null,T[It].disconnect(Et))}for(let _t=0;_t<K.added.length;_t++){let Et=K.added[_t],It=v.indexOf(Et);if(It===-1){for(let zt=0;zt<T.length;zt++)if(zt>=v.length){v.push(Et),It=zt;break}else if(v[zt]===null){v[zt]=Et,It=zt;break}if(It===-1)break}let yt=T[It];yt&&yt.connect(Et)}}function q(K,_t){_t===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_t.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let _t=K.near,Et=K.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),L.near=D.near=R.near=_t,L.far=D.far=R.far=Et,(B!==L.near||W!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,W=L.far),L.layers.mask=K.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let It=K.parent,yt=L.cameras;q(L,It);for(let zt=0;zt<yt.length;zt++)q(yt[zt],It);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),et(K,L,It)};function et(K,_t,Et){Et===null?K.matrix.copy(_t.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(_t.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_t.projectionMatrix),K.projectionMatrixInverse.copy(_t.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Eo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(K){return m[K]};let Mt=null;function St(K,_t){if(h=_t.getViewerPose(c||a),g=_t,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let It=!1;Et.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let Pt=0;Pt<Et.length;Pt++){let ae=Et[Pt],_e=null;if(f!==null)_e=f.getViewport(ae);else{let qe=u.getViewSubImage(d,ae);_e=qe.viewport,Pt===0&&(t.setRenderTargetTextures(E,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(E))}let jt=F[Pt];jt===void 0&&(jt=new ci,jt.layers.enable(Pt),jt.viewport=new ne,F[Pt]=jt),jt.matrix.fromArray(ae.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ae.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(_e.x,_e.y,_e.width,_e.height),Pt===0&&(L.matrix.copy(jt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(jt)}let yt=n.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Pt=u.getDepthInformation(Et[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,n.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<Et.length;Pt++){let ae=Et[Pt].camera;if(ae){let _e=m[ae];_e||(_e=new Hr,m[ae]=_e);let jt=u.getCameraImage(ae);_e.sourceTexture=jt}}}}for(let Et=0;Et<T.length;Et++){let It=v[Et],yt=T[Et];It!==null&&yt!==void 0&&yt.update(It,_t,c||a)}Mt&&Mt(K,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),g=null}let Zt=new df;Zt.setAnimationLoop(St),this.setAnimationLoop=function(K){Mt=K},this.dispose=function(){}}},Z_=new oe,Sf=new Ot;Sf.set(-1,0,0,0,1,0,0,0,1);function K_(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,vh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,y,w,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ve&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ve&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,E=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ve&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function j_(s,t,e,i){let n={},r={};function a(y,w){let E=w.program;i.uniformBlockBinding(y,E,n[y.id])}function o(y,w){let E=n[y.id];E===void 0&&(g(y),E=l(y),n[y.id]=E,y.addEventListener("dispose",p));let T=w.program;i.updateUBOMapping(y,T);let v=t.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let w=s.createBuffer(),E=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=n[y.id],E=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let v=0,x=E.length;v<x;v++){let b=E[v];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)h(b[C],v,C,T);else h(b,v,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,w,E,T){if(d(y,w,E,T)===!0){let v=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let R=x[C],D=_(R,!0);u(R,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,y.__data)}}function u(y,w,E){typeof y=="number"||typeof y=="boolean"?w[E]=y:y.isMatrix3?(w[E]=y.elements[0],w[E+1]=y.elements[1],w[E+2]=y.elements[2],w[E+3]=0,w[E+4]=y.elements[3],w[E+5]=y.elements[4],w[E+6]=y.elements[5],w[E+7]=0,w[E+8]=y.elements[6],w[E+9]=y.elements[7],w[E+10]=y.elements[8],w[E+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-E),E):y.toArray(w,E)}function d(y,w,E,T){let v=y.value,x=w+"_"+E;if(Array.isArray(v)){T[x]===void 0&&(T[x]=[]);let b=T[x],C=!1;for(let R=0;R<v.length;R++)f(v[R],b,R)===!0&&(C=!0);return C}return f(v,T,x)}function f(y,w,E){if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:ArrayBuffer.isView(y)?w[E]=y.slice():w[E]=y.clone(),!0;{let T=w[E];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let w=y.uniforms,E=0,T=16;for(let x=0,b=w.length;x<b;x++){let C=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,D=C.length;R<D;R++){let F=C[R],L=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(w[x])||Array.isArray(F.value),W=E;for(let G=0,tt=L.length;G<tt;G++){let q=L[G],et=_(q,B),Mt=E%T,St=Mt%et.boundary,Zt=Mt+St;E+=St,Zt!==0&&T-Zt<et.storage&&(E+=T-Zt),G===0&&(W=E),E+=et.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((E-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let v=E%T;return v>0&&(E+=T-v),y.__size=E,y.__cache={},this}function _(y,w){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(y){let w=y.target;w.removeEventListener("dispose",p),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function m(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:m}}var Q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cn=null;function ty(){return cn===null&&(cn=new rr(Q_,16,16,Kn,wi),cn.name="DFG_LUT",cn.minFilter=Re,cn.magFilter=Re,cn.wrapS=nn,cn.wrapT=nn,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}var Fl=class{constructor(t={}){let{canvas:e=Ud(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ri}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,p=new Set([jo,Ko,Zo]),m=new Set([ri,qi,dr,Ms,$o,Jo]),y=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,L=null,B=null,W=null;this._outputColorSpace=Ne;let Z=0,G=0,tt=null,q=-1,et=null,Mt=new ne,St=new ne,Zt=null,K=new Gt(0),_t=0,Et=e.width,It=e.height,yt=1,zt=null,we=null,Pt=new ne(0,0,Et,It),ae=new ne(0,0,Et,It),_e=!1,jt=new qn,qe=new Co,be=!1,Ci=!1,ye=new oe,Oi=new O,Ye=new ne,vi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ii=!1;function Pi(){return tt===null?yt:1}let N=i;function Li(S,P){return e.getContext(S,P)}let ve,Me,ht,Le,Lt,Bt,A,M,k,nt,j,lt,ut,$,J,ct,bt,I,Y,st,at,pt,mt;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){let P="webgl2";if(N=Li(P,S),N===null)throw Li(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(S){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Nt("WebGLRenderer: "+S.message),S}function Dt(){ve=new ux(N),ve.init(),at=new Y_(N,ve),Me=new tx(N,ve,t,at),ht=new X_(N,ve),Me.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),L=N.createFramebuffer(),B=N.createFramebuffer(),W=N.createFramebuffer(),Le=new px(N),Lt=new P_,Bt=new q_(N,ve,ht,Lt,Me,at,Le),A=new hx(R),M=new fm(N),pt=new jg(N,M),k=new dx(N,M,Le,pt),nt=new gx(N,k,M,pt,Le),I=new mx(N,Me,Bt),J=new ex(Lt),j=new I_(R,A,ve,Me,pt,J),lt=new K_(R,Lt),ut=new D_,$=new k_(ve),bt=new Kg(R,A,ht,nt,g,l),ct=new W_(R,nt,Me),mt=new j_(N,Le,Me,ht),Y=new Qg(N,ve,Le),st=new fx(N,ve,Le),Le.programs=j.programs,R.capabilities=Me,R.extensions=ve,R.properties=Lt,R.renderLists=ut,R.shadowMap=ct,R.state=ht,R.info=Le}_!==ri&&(C=new _x(_,e.width,e.height,o,n,r));let rt=new Nh(R,N);this.xr=rt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(S){S===void 0||S===yt||(yt=S,this.setSize(Et,It,!1))},this.getSize=function(S){return S.set(Et,It)},this.setSize=function(S,P,V=!0){if(rt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=S,It=P,e.width=Math.floor(S*yt),e.height=Math.floor(P*yt),V===!0&&(e.style.width=S+"px",e.style.height=P+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(Et*yt,It*yt).floor()},this.setDrawingBufferSize=function(S,P,V){Et=S,It=P,yt=V,e.width=Math.floor(S*V),e.height=Math.floor(P*V),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,P)},this.setEffects=function(S){if(_===ri){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let P=0;P<S.length;P++)if(S[P].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Mt)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,P,V,z){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,P,V,z),ht.viewport(Mt.copy(Pt).multiplyScalar(Pi()).round())},this.getScissor=function(S){return S.copy(ae)},this.setScissor=function(S,P,V,z){S.isVector4?ae.set(S.x,S.y,S.z,S.w):ae.set(S,P,V,z),ht.scissor(St.copy(ae).multiplyScalar(Pi()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){ht.setScissorTest(_e=S)},this.setOpaqueSort=function(S){zt=S},this.setTransparentSort=function(S){we=S},this.getClearColor=function(S){return S.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(S=!0,P=!0,V=!0){let z=0;if(S){let H=!1;if(tt!==null){let dt=tt.texture.format;H=p.has(dt)}if(H){let dt=tt.texture.type,wt=m.has(dt),ft=bt.getClearColor(),vt=bt.getClearAlpha(),Ct=ft.r,Ut=ft.g,Qt=ft.b;wt?(y[0]=Ct,y[1]=Ut,y[2]=Qt,y[3]=vt,N.clearBufferuiv(N.COLOR,0,y)):(w[0]=Ct,w[1]=Ut,w[2]=Qt,w[3]=vt,N.clearBufferiv(N.COLOR,0,w))}else z|=N.COLOR_BUFFER_BIT}P&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),C!==null&&C.dispose(),bt.dispose(),ut.dispose(),$.dispose(),Bt.dispose(),Lt.dispose(),A.dispose(),nt.dispose(),k.dispose(),pt.dispose(),mt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Su),rt.removeEventListener("sessionend",bu),os.stop()};function Vt(S){S.preventDefault(),_h("WebGLRenderer: Context Lost."),D=!0}function Rt(){_h("WebGLRenderer: Context Restored."),D=!1;let S=Le.autoReset,P=ct.enabled,V=ct.autoUpdate,z=ct.needsUpdate,H=ct.type;Dt(),Le.autoReset=S,ct.enabled=P,ct.autoUpdate=V,ct.needsUpdate=z,ct.type=H}function gt(S){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Wt(S){let P=S.target;P.removeEventListener("dispose",Wt),Te(P)}function Te(S){Bi(S),Lt.remove(S)}function Bi(S){let P=Lt.get(S).programs;P!==void 0&&(P.forEach(function(V){j.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,P,V,z,H,dt){P===null&&(P=vi);let wt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ft=Mp(S,P,V,z,H);ht.setMaterial(z,wt);let vt=V.index,Ct=1;if(z.wireframe===!0){if(vt=k.getWireframeAttribute(V),vt===void 0)return;Ct=2}let Ut=V.drawRange,Qt=V.attributes.position,At=Ut.start*Ct,Yt=(Ut.start+Ut.count)*Ct;dt!==null&&(At=Math.max(At,dt.start*Ct),Yt=Math.min(Yt,(dt.start+dt.count)*Ct)),vt!==null?(At=Math.max(At,0),Yt=Math.min(Yt,vt.count)):Qt!=null&&(At=Math.max(At,0),Yt=Math.min(Yt,Qt.count));let Ee=Yt-At;if(Ee<0||Ee===1/0)return;pt.setup(H,z,ft,V,vt);let de,ce=Y;if(vt!==null&&(de=M.get(vt),ce=st,ce.setIndex(de)),H.isMesh)z.wireframe===!0?(ht.setLineWidth(z.wireframeLinewidth*Pi()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(H.isLine){let ti=z.linewidth;ti===void 0&&(ti=1),ht.setLineWidth(ti*Pi()),H.isLineSegments?ce.setMode(N.LINES):H.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else H.isPoints?ce.setMode(N.POINTS):H.isSprite&&ce.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ti=H._multiDrawStarts,Tt=H._multiDrawCounts,li=H._multiDrawCount,se=vt?M.get(vt).bytesPerElement:1,ls=Lt.get(z).currentProgram.getUniforms();for(let ei=0;ei<li;ei++)ls.setValue(N,"_gl_DrawID",ei),ce.render(ti[ei]/se,Tt[ei])}else if(H.isInstancedMesh)ce.renderInstances(At,Ee,H.count);else if(V.isInstancedBufferGeometry){let ti=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tt=Math.min(V.instanceCount,ti);ce.renderInstances(At,Ee,Tt)}else ce.render(At,Ee)};function Mu(S,P,V,z){F!==null&&S.isNodeMaterial&&F.setObject(z,S),be===!0&&J.setState(S,V,!1),S.transparent===!0&&S.side===Ce&&S.forceSinglePass===!1?(S.side=Ve,S.needsUpdate=!0,wr(S,P,z),S.side=on,S.needsUpdate=!0,wr(S,P,z),S.side=Ce):wr(S,P,z)}this.compile=function(S,P,V=null){V===null&&(V=S),F!==null&&F.renderStart(S,P,V),v=$.get(V),v.init(P),b.push(v),V.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),S!==V&&S.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),Ci=this.localClippingEnabled,be=J.init(this.clippingPlanes,Ci),be===!0&&J.setGlobalState(this.clippingPlanes,P),F!==null&&ct.render(v.state.shadowsArray,V,P);let z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let wt=0;wt<dt.length;wt++){let ft=dt[wt];Mu(ft,V,P,H),z.add(ft)}else Mu(dt,V,P,H),z.add(dt)}),v=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(S,P,V=null){let z=this.compile(S,P,V);return new Promise(H=>{function dt(){if(z.forEach(function(wt){let vt=Lt.get(wt).currentProgram;(vt===void 0||vt.isReady())&&z.delete(wt)}),z.size===0){H(S);return}setTimeout(dt,10)}ve.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let gc=null;function yp(S){gc&&gc(S)}function Su(){os.stop()}function bu(){os.start()}let os=new df;os.setAnimationLoop(yp),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(S){gc=S,rt.setAnimationLoop(S),S===null?os.stop():os.start()},rt.addEventListener("sessionstart",Su),rt.addEventListener("sessionend",bu),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(S,P);let V=rt.enabled===!0&&rt.isPresenting===!0,z=C!==null&&(tt===null||V)&&C.begin(R,tt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(P),P=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,P,tt),v=$.get(S,b.length),v.init(P),v.state.textureUnits=Bt.getTextureUnits(),b.push(v),ye.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?qe.setFromArrayCamera(P):jt.setFromProjectionMatrix(ye,Ni,P.reversedDepth),Ci=this.localClippingEnabled,be=J.init(this.clippingPlanes,Ci),T=ut.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&xc(wt,P,-1/0,R.sortObjects)}xc(S,P,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(zt,we),Ii=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ii&&bt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),be===!0&&J.beginShadows();let H=v.state.shadowsArray;if(ct.render(H,S,P),be===!0&&J.endShadows(),(z&&C.hasRenderPass())===!1){let wt=T.opaque,ft=T.transmissive;if(v.setupLights(),P.isArrayCamera){let vt=P.cameras;if(ft.length>0)for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){let Qt=vt[Ct];wu(wt,ft,S,Qt)}Ii&&bt.render(S);for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){let Qt=vt[Ct];Eu(T,S,Qt,Qt.viewport)}}else ft.length>0&&wu(wt,ft,S,P),Ii&&bt.render(S),Eu(T,S,P)}tt!==null&&G===0&&(Bt.updateMultisampleRenderTarget(tt),Bt.updateRenderTargetMipmap(tt)),z&&C.end(R),S.isScene===!0&&S.onAfterRender(R,S,P),pt.resetDefaultState(),q=-1,et=null,b.pop(),b.length>0?(v=b[b.length-1],Bt.setTextureUnits(v.state.textureUnits),be===!0&&J.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function xc(S,P,V,z){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(P);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){let wt=P.isArrayCamera?qe:jt;if(!S.frustumCulled||S.intersectsFrustum(wt)){z&&Ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);let ft=nt.update(S),vt=S.material;vt.visible&&T.push(S,ft,vt,V,Ye.z,null,P)}}else if(S.isMesh||S.isLine||S.isPoints){let wt=P.isArrayCamera?qe:jt;if(!S.frustumCulled||S.intersectsFrustum(wt)){let ft=nt.update(S),vt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ye.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ye.copy(ft.boundingSphere.center)),Ye.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(vt)){let Ct=ft.groups;for(let Ut=0,Qt=Ct.length;Ut<Qt;Ut++){let At=Ct[Ut],Yt=vt[At.materialIndex];Yt&&Yt.visible&&T.push(S,ft,Yt,V,Ye.z,At,P)}}else vt.visible&&T.push(S,ft,vt,V,Ye.z,null,P)}}}let dt=S.children;for(let wt=0,ft=dt.length;wt<ft;wt++)xc(dt[wt],P,V,z)}function Eu(S,P,V,z){let{opaque:H,transmissive:dt,transparent:wt}=S;v.setupLightsView(V),be===!0&&J.setGlobalState(R.clippingPlanes,V),z&&ht.viewport(Mt.copy(z)),H.length>0&&Ba(H,P,V),dt.length>0&&Ba(dt,P,V),wt.length>0&&Ba(wt,P,V),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function wu(S,P,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[z.id]===void 0){let At=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[z.id]=new bi(1,1,{generateMipmaps:!0,type:At?wi:ri,minFilter:An,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let dt=v.state.transmissionRenderTarget[z.id],wt=z.viewport||Mt;dt.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),vt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(K),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),Ii&&bt.render(V);let Ut=R.toneMapping;R.toneMapping=Fi;let Qt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),v.setupLightsView(z),be===!0&&J.setGlobalState(R.clippingPlanes,z),Ba(S,V,z),Bt.updateMultisampleRenderTarget(dt),Bt.updateRenderTargetMipmap(dt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Yt=0,Ee=P.length;Yt<Ee;Yt++){let de=P[Yt],{object:ce,geometry:ti,material:Tt,group:li}=de;if(Tt.side===Ce&&ce.layers.test(z.layers)){let se=Tt.side;Tt.side=Ve,Tt.needsUpdate=!0,Tu(ce,V,z,ti,Tt,li),Tt.side=se,Tt.needsUpdate=!0,At=!0}}At===!0&&(Bt.updateMultisampleRenderTarget(dt),Bt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,vt,Ct),R.setClearColor(K,_t),Qt!==void 0&&(z.viewport=Qt),R.toneMapping=Ut}function Ba(S,P,V){let z=P.isScene===!0?P.overrideMaterial:null;for(let H=0,dt=S.length;H<dt;H++){let wt=S[H],{object:ft,geometry:vt,group:Ct}=wt,Ut=wt.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),ft.layers.test(V.layers)&&Tu(ft,P,V,vt,Ut,Ct)}}function Tu(S,P,V,z,H,dt){F!==null&&H.isNodeMaterial&&F.setObject(S,H),S.onBeforeRender(R,P,V,z,H,dt),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,P,V,z,S,dt),H.transparent===!0&&H.side===Ce&&H.forceSinglePass===!1?(H.side=Ve,H.needsUpdate=!0,R.renderBufferDirect(V,P,z,H,S,dt),H.side=on,H.needsUpdate=!0,R.renderBufferDirect(V,P,z,H,S,dt),H.side=Ce):R.renderBufferDirect(V,P,z,H,S,dt),S.onAfterRender(R,P,V,z,H,dt)}function Au(S){let P=0;for(let V of S)V.texture!==null&&P++;return P}function wr(S,P,V){P.isScene!==!0&&(P=vi);let z=Lt.get(S),H=v.state.lights,dt=v.state.shadowsArray,wt=H.state.version,ft=j.getParameters(S,H.state,dt,P,V,v.state.lightProbeGridArray),vt=j.getProgramCacheKey(ft),Ct=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let Ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,Ut),z.envMapRotation=z.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,Ct===void 0&&(S.addEventListener("dispose",Wt),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Qt=Ct.get(vt);if(Qt!==void 0){if(z.currentProgram===Qt&&z.lightsStateVersion===wt)return Cu(S,ft),Qt}else ft.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,V,ft),S.onBeforeCompile(ft,R),Qt=j.acquireProgram(ft,vt),Ct.set(vt,Qt),z.uniforms=ft.uniforms;let At=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=J.uniform),Cu(S,ft),z.needsLights=bp(S),z.lightsStateVersion=wt,z.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Au(v.state.lightProbeGridArray),z.currentProgram=Qt,z.uniformsList=null,Qt}function vp(S,P,V,z,H){let dt=Lt.get(S),wt=dt.currentProgram.id+","+z+","+H,ft=dt.programVariants.get(wt);return ft===void 0?(ft=wr(S,P,V),dt.programVariants.set(wt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=H),ft}function Ru(S){if(S.uniformsList===null){let P=S.currentProgram.getUniforms();S.uniformsList=pr.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function Cu(S,P){let V=Lt.get(S);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Mp(S,P,V,z,H){P.isScene!==!0&&(P=vi),Bt.resetTextureUnits();let dt=P.fog,wt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,ft=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:te.workingColorSpace,vt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=A.get(z.envMap||wt,vt),Ut=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Qt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),At=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,Ee=!!V.morphAttributes.color,de=Fi;z.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(de=R.toneMapping);let ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ti=ce!==void 0?ce.length:0,Tt=Lt.get(z),li=v.state.lights;if(be===!0&&(Ci===!0||S!==et)){let pe=S===et&&z.id===q;J.setState(z,S,pe)}let se=!1,ls=!1;z.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==li.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Ct||z.fog===!0&&Tt.fog!==dt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==Qt||Tt.morphTargets!==At||Tt.morphNormals!==Yt||Tt.morphColors!==Ee||Tt.morphTargetsCount!==ti||Tt.numLightProbeGrids!==Au(v.state.lightProbeGridArray)?se=!0:(Tt.outputColorSpace!==ft||Tt.toneMapping!==de)&&(ls=!0):(se=!0,Tt.__version=z.version);let ei=Tt.currentProgram;(se===!0||ls===!0)&&(ei=ls===!0?vp(z,P,H,ft,de):wr(z,P,H),F&&z.isNodeMaterial&&F.onUpdateProgram(z,ei,Tt));let ka=!1,On=!1,cs=!1,ee=ei.getUniforms(),He=Tt.uniforms;if(ht.useProgram(ei.program)&&(ka=!0,On=!0,cs=!0),z.id!==q&&(q=z.id,On=!0),ka||et!==S){ht.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ee.setValue(N,"projectionMatrix",S.projectionMatrix),ee.setValue(N,"viewMatrix",S.matrixWorldInverse);let De=ee.map.cameraPosition;De!==void 0&&De.setValue(N,Oi.setFromMatrixPosition(S.matrixWorld)),Me.logarithmicDepthBuffer&&ee.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ee.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),et!==S&&(et=S,On=!0,cs=!0)}if(Tt.needsLights&&(li.state.sunShadowMap.length>0&&ee.setValue(N,"sunShadowMap",li.state.sunShadowMap,Bt),li.state.directionalShadowMap.length>0&&ee.setValue(N,"directionalShadowMap",li.state.directionalShadowMap,Bt),li.state.spotShadowMap.length>0&&ee.setValue(N,"spotShadowMap",li.state.spotShadowMap,Bt),li.state.pointShadowMap.length>0&&ee.setValue(N,"pointShadowMap",li.state.pointShadowMap,Bt)),H.isSkinnedMesh){ee.setOptional(N,H,"bindMatrix"),ee.setOptional(N,H,"bindMatrixInverse");let pe=H.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ee.setValue(N,"boneTexture",pe.boneTexture,Bt))}H.isBatchedMesh&&(ee.setOptional(N,H,"batchingTexture"),ee.setValue(N,"batchingTexture",H._matricesTexture,Bt),ee.setOptional(N,H,"batchingIdTexture"),ee.setValue(N,"batchingIdTexture",H._indirectTexture,Bt),ee.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ee.setValue(N,"batchingColorTexture",H._colorsTexture,Bt));let ki=V.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&I.update(H,V,ei),(On||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,ee.setValue(N,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(He.envMapIntensity.value=P.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=ty()),On){if(ee.setValue(N,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&Sp(He,cs),dt&&z.fog===!0&&lt.refreshFogUniforms(He,dt),lt.refreshMaterialUniforms(He,z,yt,It,v.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let pe=E,De=0;for(let Qi of v.state.lightProbeGridArray)Qi.texture!==null&&(pe.textures[De]=Qi.texture,pe.min[De]=Qi.boundingBox.min,pe.max[De]=Qi.boundingBox.max,pe.resolution[De]=Qi.resolution,pe.intensity[De]=Qi.intensity,De++);for(let Qi in pe)pe[Qi].length=De;He.probesSH.value=pe.textures,He.probesMin.value=pe.min,He.probesMax.value=pe.max,He.probesResolution.value=pe.resolution,He.probesIntensity.value=pe.intensity}pr.upload(N,Ru(Tt),He,Bt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(pr.upload(N,Ru(Tt),He,Bt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ee.setValue(N,"center",H.center),ee.setValue(N,"modelViewMatrix",H.modelViewMatrix),ee.setValue(N,"normalMatrix",H.normalMatrix),ee.setValue(N,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let pe=z.uniformsGroups;for(let De=0,Qi=pe.length;De<Qi;De++){let Pu=pe[De];mt.update(Pu,ei),mt.bind(Pu,ei)}}return ei}function Sp(S,P){S.ambientLightColor.needsUpdate=P,S.sunLights.needsUpdate=P,S.sunLightShadows.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function bp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(S,P,V){let z=Lt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=P,Lt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,P){let V=Lt.get(S);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,V=0){tt=S,Z=P,G=V;let z=null,H=!1,dt=!1;if(S){let ft=Lt.get(S);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(N.FRAMEBUFFER,ft.__webglFramebuffer),Mt.copy(S.viewport),St.copy(S.scissor),Zt=S.scissorTest,ht.viewport(Mt),ht.scissor(St),ht.setScissorTest(Zt),q=-1;return}else if(ft.__webglFramebuffer===void 0)Bt.setupRenderTarget(S);else if(ft.__hasExternalTextures)Bt.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ut=S.depthTexture;if(ft.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(S.width!==Ut.image.width||S.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(S)}}let vt=S.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(dt=!0);let Ct=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?z=Ct[P][V]:z=Ct[P],H=!0):S.samples>0&&Bt.useMultisampledRTT(S)===!1?z=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[V]:z=Ct,Mt.copy(S.viewport),St.copy(S.scissor),Zt=S.scissorTest}else Mt.copy(Pt).multiplyScalar(yt).round(),St.copy(ae).multiplyScalar(yt).round(),Zt=_e;if(V!==0&&(z=L),ht.bindFramebuffer(N.FRAMEBUFFER,z)&&ht.drawBuffers(S,z),ht.viewport(Mt),ht.scissor(St),ht.setScissorTest(Zt),H){let ft=Lt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,ft.__webglTexture,V)}else if(dt){let ft=P;for(let vt=0;vt<S.textures.length;vt++){let Ct=Lt.get(S.textures[vt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,V,ft)}}else if(S!==null&&V!==0){let ft=Lt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ft.__webglTexture,V)}q=-1};function Iu(S){let P=Lt.get(S);return(P.__readFormat!==S.format||P.__readType!==S.type)&&(P.__readFormat=S.format,P.__readType=S.type,P.__formatReadable=Me.textureFormatReadable(S.format),P.__typeReadable=Me.textureTypeReadable(S.type)),P}this.readRenderTargetPixels=function(S,P,V,z,H,dt,wt,ft=0){if(!(S&&S.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt]),Array.isArray(vt)&&(vt=vt[0]),vt){let Ct=ht.getBoundFramebuffer(N.READ_FRAMEBUFFER);ht.bindFramebuffer(N.READ_FRAMEBUFFER,vt);try{let Ut=S.textures[ft],Qt=Ut.format,At=Ut.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft);let Yt=Iu(Ut);if(Yt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=S.width-z&&V>=0&&V<=S.height-H&&N.readPixels(P,V,z,H,at.convert(Qt),at.convert(At),dt)}finally{ht.bindFramebuffer(N.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,P,V,z,H,dt,wt,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(P>=0&&P<=S.width-z&&V>=0&&V<=S.height-H){let Ct=ht.getBoundFramebuffer(N.READ_FRAMEBUFFER);ht.bindFramebuffer(N.READ_FRAMEBUFFER,vt);let Ut=S.textures[ft],Qt=Ut.format,At=Ut.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft);let Yt=Iu(Ut);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ee),N.bufferData(N.PIXEL_PACK_BUFFER,dt.byteLength,N.STREAM_READ),N.readPixels(P,V,z,H,at.convert(Qt),at.convert(At),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(N.READ_FRAMEBUFFER,Ct);let de=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bd(N,de,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ee),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,dt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ee),N.deleteSync(de),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,P=null,V=0){let z=Math.pow(2,-V),H=Math.floor(S.image.width*z),dt=Math.floor(S.image.height*z),wt=P!==null?P.x:0,ft=P!==null?P.y:0;Bt.setTexture2D(S,0),ht.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,wt,ft,H,dt),ht.unbindTexture()},this.copyTextureToTexture=function(S,P,V=null,z=null,H=0,dt=0){let wt,ft,vt,Ct,Ut,Qt,At,Yt,Ee,de=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(V!==null)wt=V.max.x-V.min.x,ft=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Ut=V.min.y,Qt=V.isBox3?V.min.z:0;else{let ee=Math.pow(2,-H);wt=Math.floor(S.width*ee),ft=Math.floor(S.height*ee),S.isDataArrayTexture?vt=de.depth:S.isData3DTexture?vt=Math.floor(de.depth*ee):vt=1,Ct=0,Ut=0,Qt=0}z!==null?(At=z.x,Yt=z.y,Ee=z.z):(At=0,Yt=0,Ee=0);let ce=at.convert(P.format),ti=at.convert(P.type),Tt;P.isData3DTexture?(Bt.setTexture3D(P,0),Tt=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Bt.setTexture2DArray(P,0),Tt=N.TEXTURE_2D_ARRAY):(Bt.setTexture2D(P,0),Tt=N.TEXTURE_2D),ht.activeTexture(N.TEXTURE0),ht.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),ht.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ht.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let li=ht.getParameter(N.UNPACK_ROW_LENGTH),se=ht.getParameter(N.UNPACK_IMAGE_HEIGHT),ls=ht.getParameter(N.UNPACK_SKIP_PIXELS),ei=ht.getParameter(N.UNPACK_SKIP_ROWS),ka=ht.getParameter(N.UNPACK_SKIP_IMAGES);ht.pixelStorei(N.UNPACK_ROW_LENGTH,de.width),ht.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de.height),ht.pixelStorei(N.UNPACK_SKIP_PIXELS,Ct),ht.pixelStorei(N.UNPACK_SKIP_ROWS,Ut),ht.pixelStorei(N.UNPACK_SKIP_IMAGES,Qt);let On=S.isDataArrayTexture||S.isData3DTexture,cs=P.isDataArrayTexture||P.isData3DTexture;if(S.isDepthTexture){let ee=Lt.get(S),He=Lt.get(P),ki=Lt.get(ee.__renderTarget),pe=Lt.get(He.__renderTarget);ht.bindFramebuffer(N.READ_FRAMEBUFFER,ki.__webglFramebuffer),ht.bindFramebuffer(N.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let De=0;De<vt;De++)On&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,H,Qt+De),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,dt,Ee+De)),N.blitFramebuffer(Ct,Ut,Ct+wt,Ut+ft,At,Yt,At+wt,Yt+ft,N.DEPTH_BUFFER_BIT,N.NEAREST);ht.bindFramebuffer(N.READ_FRAMEBUFFER,null),ht.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Lt.has(S)){let ee=Lt.get(S),He=Lt.get(P);ht.bindFramebuffer(N.READ_FRAMEBUFFER,B),ht.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let ki=0;ki<vt;ki++)On?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ee.__webglTexture,H,Qt+ki):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ee.__webglTexture,H),cs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.__webglTexture,dt,Ee+ki):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,He.__webglTexture,dt),H!==0?N.blitFramebuffer(Ct,Ut,Ct+wt,Ut+ft,At,Yt,At+wt,Yt+ft,N.COLOR_BUFFER_BIT,N.NEAREST):cs?N.copyTexSubImage3D(Tt,dt,At,Yt,Ee+ki,Ct,Ut,wt,ft):N.copyTexSubImage2D(Tt,dt,At,Yt,Ct,Ut,wt,ft);ht.bindFramebuffer(N.READ_FRAMEBUFFER,null),ht.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else cs?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Tt,dt,At,Yt,Ee,wt,ft,vt,ce,ti,de.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Tt,dt,At,Yt,Ee,de.width,de.height,vt,ce,de.data):N.texSubImage3D(Tt,dt,At,Yt,Ee,wt,ft,vt,ce,ti,de):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,dt,At,Yt,wt,ft,ce,ti,de.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,dt,At,Yt,de.width,de.height,ce,de.data):N.texSubImage2D(N.TEXTURE_2D,dt,At,Yt,wt,ft,ce,ti,de);ht.pixelStorei(N.UNPACK_ROW_LENGTH,li),ht.pixelStorei(N.UNPACK_IMAGE_HEIGHT,se),ht.pixelStorei(N.UNPACK_SKIP_PIXELS,ls),ht.pixelStorei(N.UNPACK_SKIP_ROWS,ei),ht.pixelStorei(N.UNPACK_SKIP_IMAGES,ka),dt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(Tt),ht.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&Bt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Bt.setTextureCube(S,0):S.isData3DTexture?Bt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Bt.setTexture2DArray(S,0):Bt.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){Z=0,G=0,tt=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Fh=new URL("assets/",document.baseURI).href,bf="?v=8",fe=null,jn=s=>s==="EA18G"?"F18":s,ey=new Xr,hi=new Map;async function Ef(){return fe=await(await wf("index.json")).json(),fe}async function wf(s){for(let t=0;;t++)try{let e=await fetch(Fh+s+bf);if(e.ok)return e;throw new Error(s+" "+e.status)}catch(e){if(t>=2)throw e;await new Promise(i=>setTimeout(i,600*(t+1)))}}async function _r(s){let t=await wf(s);return new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()}function bs(s,t=!0){let e=s+t;return hi.has(e)||hi.set(e,ey.loadAsync(Fh+"tex/"+s+bf).then(i=>(i.flipY=!1,i.wrapS=i.wrapT=Gn,i.anisotropy=4,t&&(i.colorSpace=Ne),i))),hi.get(e)}function ma(s,t){let e=new Ge,i=t.nv,n=new Uint16Array(s,t.at.p,i*3),r=new Float32Array(i*3);for(let o=0;o<3;o++)for(let l=0;l<i;l++)r[l*3+o]=n[o*i+l]/65535*t.sc[o]+t.lo[o];let a=(o,l,c)=>{let h=new o(s,l,i*c),u=new o(i*c);for(let d=0;d<c;d++)for(let f=0;f<i;f++)u[f*c+d]=h[d*i+f];return u};if(e.setAttribute("position",new $e(r,3)),e.setAttribute("normal",new $e(a(Int8Array,t.at.n,3),3,!0)),"u"in t.at&&e.setAttribute("uv",new $e(a(Float32Array,t.at.u,2),2)),"c"in t.at){let o=a(Uint8Array,t.at.c,3),l=new Float32Array(o.length);for(let c=0;c<o.length;c++){let h=o[c]/255;l[c]=h<=.04045?h/12.92:((h+.055)/1.055)**2.4}e.setAttribute("color",new $e(l,3))}return e.setIndex(new $e(i>65535?new Uint32Array(s,t.at.i,t.ni):new Uint16Array(s,t.at.i,t.ni),1)),e}var iy={F22:[.35,.5,.75],F18:[.1,.55,1],B52:[0,.62,.9],B1:[0,.58,.8],B2:[0,.5,.55],CARRIER:[0,.85,.95],SHANDONG:[0,.8,.95],FRIGATE:[0,.75,.95],J15:[.05,.6,.95],E2D:[0,.6,.95],E2DDOME:[0,.6,.95],E2DPROP:[0,.6,.95],E2DGEAR:[0,.7,.95]};async function mi(s){return s=jn(s),hi.has("m"+s)||hi.set("m"+s,(async()=>{let t=await _r(s+".bin"),e=[];for(let i of fe.models[s].parts){let n=iy[s]||[1,1,1],r=new Fe({metalness:n[0],roughness:n[1],vertexColors:"c"in i.at,side:s==="J15"?Ce:on}),a=n[2];r.color.setRGB(a,a,a),i.t0>=0&&(r.map=await bs(`${s}_${i.t0}.jpg`)),i.t1>=0&&(r.normalMap=await bs(`${s}_${i.t1}.jpg`,!1)),i.t2>=0&&(r.roughnessMap=r.metalnessMap=await bs(`${s}_${i.t2}.jpg`,!1),r.metalness=r.roughness=1),i.kind===2&&Object.assign(r,{transparent:!0,opacity:.42,roughness:.06,metalness:.55,depthWrite:!1,vertexColors:!1,map:null,normalMap:null,roughnessMap:null,metalnessMap:null,color:new Gt(.1,.1,.09)}),e.push({kind:i.kind,leg:i.leg,geo:ma(t,i),mat:r})}return e})()),hi.get("m"+s)}var ny=new Fe({vertexColors:!0,roughness:.62,metalness:.05,side:Ce}),Tf={};async function ga(){return hi.has("kit")||hi.set("kit",_r("kit.bin").then(s=>{for(let t of fe.kit)(Tf[t.name]??=[]).push(ma(s,t))})),hi.get("kit")}function gi(s){let t=new Xt(Tf[s][0],ny);return t.castShadow=!0,t}async function Qn(s){return s=jn(s),hi.has("p"+s)||hi.set("p"+s,Promise.all([_r("pit_"+s+".bin"),bs("panel.jpg")]).then(([t,e])=>({print:e,parts:fe.pit[s].map(i=>({part:i.part,geo:ma(t,i)}))}))),hi.get("p"+s)}var sy=new Fe({vertexColors:!0,roughness:.55,metalness:.05});async function xa(s){return s=jn(s),fe.models[s].far?(hi.has("f"+s)||hi.set("f"+s,_r(s+"_far.bin").then(t=>({geo:ma(t,fe.models[s].far[0]),mat:sy}))),hi.get("f"+s)):mi(s)}async function Uh(s){let t=await _r(s+".bin"),e=new ie;for(let i of fe.batches[s]){let n=i.name==="ground",r=new Xt(ma(t,i),new Fe({vertexColors:!0,roughness:n?.95:.8,polygonOffset:n,polygonOffsetFactor:-3,polygonOffsetUnits:-30}));r.receiveShadow=!0,e.add(r)}return e}async function Af(){let s=fe.terrain,t=s.n,e=new Uint8Array(await _r("terrain.bin")),i=new Float32Array(t*t),n=t*t,r=new Int32Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a*t+o,c=e[l]|e[n+l]<<8,h=c&1?-(c+1>>1):c>>1;r[l]=h+(o?r[l-1]:a?r[l-t]:0),i[l]=s.lo+r[l]*s.scale}return{n:t,step:s.step,H:i}}var Rf=s=>Fh+"snd/"+s+".mp3";var In=Math.PI/180,_a=(s,t,e)=>{if(s<=t[0])return e[0];for(let i=1;i<t.length;i++)if(s<=t[i])return e[i-1]+(e[i]-e[i-1])*(s-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},yr=(s,t,e)=>s<t?t:s>e?e:s;function Pf(s){s=Math.max(0,s);let t,e;return s<11e3?(t=288.15-.0065*s,e=101325*(t/288.15)**5.2559):(t=216.65,e=22632*Math.exp(-(s-11e3)/6341.6)),{rho:e/(287.05*t),a:Math.sqrt(1.4*287.05*t)}}var ry=[-.0982,-.0784,-.0489,-.0066,.049,.1072,.1283,.13,.1536,.1605,.1552,.1382],ay=[.692,.287,-.025,-.367,-.75,-1.112,-1.418,-1.658,-2.008,-2.2,-2.328,-2.311],oy=[-.0224,-.0196,-.0202,-.0033,.0099,.0224,.0221,.0278,.0301,.0305,.0328,.0309],ly=[.725,.248,-.1,-.428,-.774,-1.139,-1.355,-1.65,-1.883,-2.077,-2.204,-2.208];function Cf(s,t,e){let i=yr(s,-10,45),n=yr((1.38*i+1.45-6.335*t*t)/25,0,1),r=Math.min(10,(i+10)/5|0),a=(i+10)/5-r,o=d=>d[r]+(d[r+1]-d[r])*a,l=o(oy),c=o(ly);l+=(o(ry)-l)*n,c+=(o(ay)-c)*n;let h=Math.sin(i*In),u=Math.cos(i*In);return e.cl=l*h-c*u,e.cd=-l*u-c*h,e}var cy={},hy={};function ya(s,t,e,i={}){let n=s.crit,r=yr(t,-15,n),{cl:a,cd:o}=Cf(r,e,cy);if(r<-10&&(a+=(r+10)*.045,o+=(-10-r)*.012),t>n||t<-15){let h=Math.abs(t),u=h-(t>=0?n:15);a*=(1-.4*Math.min(1,u/6))*Math.max(0,Math.sin(2*yr(h,45,90)*In)),o=Math.max(o*(1+.03*u),2.05*Math.sin(Math.min(90,h)*In)**2)}let l=_a(e,[.92,1.1,1.4,2,2.5],[1,.92,.76,.52,.42]),c=_a(e,[.88,.96,1.08,1.4,2,2.5],[0,.25,1,.92,.68,.56]);return i.cl=a*l*s.lift,i.cd=s.cd0+.022*s.wave*c+Math.max(0,o-Cf(0,e,hy).cd)*s.ind*l,i}var If=[0,3048,6096,9144,12192,15240],uy=[[2824,1890,3069,4492,5916,7562],[267,111,1535,3358,5026,6783],[-4537,-3158,-1334,1557,4048,6049],[-12010,-8451,-5782,-1099,2669,4893],[-16013,-6227,-2647,-1521,-890,3114]],dy=[[56401,40699,28080,17970,10987,6227],[56089,41420,29401,19082,11565,6939],[56223,43764,31536,20728,12632,7384],[55111,45263,34472,23663,14456,8585],[51953,43804,35806,27133,16902,10275]],fy=[[95276,69834,49929,32573,19727,11565],[100970,74993,54488,36269,22240,12610],[107820,84112,61204,41300,25354,14300],[115959,93742,71057,49440,30513,17570],[128485,103723,81398,59977,38440,22494]];function Oh(s,t,e){let i=yr(t,.2,1),n=Math.min(3,(i-.2)/.2+1e-9|0),r=(i-.2)/.2-n,a=_a(e,If,s[n]),o=_a(e,If,s[n+1]),l=a+(o-a)*r;return t>1&&(l*=1+(_a(t,[1,1.4,1.8,2.1,2.5],[1,1.22,1.38,1.42,1.3])-1)*Math.min(1,e/1e4)),l}function va(s,t,e,i,n){if(e)return s.wet*Oh(fy,i,n)/106e3;let r=Oh(uy,i,n),a=Oh(dy,i,n);return s.dry/65256*(r+(a-r)*yr(t,0,1))}var U=(s=0,t=0,e=0)=>new O(s,t,e),it=(s,t,e)=>s<t?t:s>e?e:s,X=(s,t)=>s+Math.random()*(t-s),We=s=>s[Math.random()*s.length|0],Sa=U(0,1,0),Ie=U(),Bl=U(),Lf=U(),Ma=new he,Df=new oe,my=U(),gy=U(),xy=U(),un={},Ln={F22:{name:"F-22 \u731B\u79BD",role:"\u533F\u8E64\u7A7A\u512A",radar:6e4,sig:.62,srm:2,lrm:6,asm:0,man:1,pitch:1,roll:1,yaw:1,g:9,mass:29410,wing:78.04,dry:232e3,wet:312e3,lift:1,cd0:.019,wave:.45,ind:1.2,lim:30,crit:34,mach:2.25,vmax:1,ab:14,abr:12,tvc:1,vref:150,vrot:160},F16:{name:"F-16 \u6230\u96BC",role:"\u8F15\u578B\u591A\u7528\u9014",radar:5e4,sig:1,srm:2,lrm:4,asm:0,man:.94,pitch:.95,roll:1.02,yaw:.91,g:9,mass:12020,wing:27.87,dry:76300,wet:131200,lift:1,cd0:.0195,wave:1,ind:1,lim:25,crit:29,mach:2.05,vmax:1,ab:12,abr:11,vref:146,vrot:156},F15:{name:"F-15E \u6253\u64CA\u9DF9",role:"\u91CD\u578B\u7A7A\u512A",radar:5e4,sig:1.12,srm:4,lrm:8,asm:0,man:.88,pitch:.9,roll:.9,yaw:.88,g:9,mass:20185,wing:56.5,dry:129800,wet:211400,lift:.95,cd0:.02,wave:.65,ind:1.05,lim:26,crit:30,mach:2.5,vmax:1,ab:13,abr:12,vref:148,vrot:162},F35:{name:"F-35C \u9583\u96FB II",role:"\u533F\u8E64\u8266\u8F09\u6A5F",radar:7e4,sig:.48,srm:2,lrm:4,asm:0,man:.92,pitch:.94,roll:.93,yaw:.93,g:7.5,mass:21200,wing:62.1,dry:125e3,wet:191e3,lift:1.05,cd0:.02,wave:1.25,ind:1.35,lim:28,crit:32,mach:1.6,vmax:.9,ab:12,abr:12,vref:142,vrot:150},F18:{name:"F/A-18E \u8D85\u7D1A\u5927\u9EC3\u8702",role:"\u8266\u8F09\u591A\u7528\u9014",radar:56e3,sig:.92,srm:2,lrm:6,asm:0,man:.98,pitch:1.02,roll:.98,yaw:.98,g:7.5,mass:21320,wing:46.5,dry:115600,wet:195800,lift:1.12,cd0:.021,wave:1.25,ind:1,lim:30,crit:34,mach:1.6,vmax:.9,ab:13,abr:11,vref:138,vrot:145}};Object.assign(Ln,{EA18G:{...Ln.F18,name:"EA-18G \u5486\u54EE\u8005",role:"\u96FB\u5B50\u4F5C\u6230",sig:1,srm:0,lrm:2,gun:0,roll:.86,cd0:.0285,mass:23900},J15:{name:"\u6BB2-15 \u98DB\u9BCA",role:"\u6575\u65B9\u8266\u8F09\u6A5F",radar:55e3,sig:1.1,srm:4,lrm:8,asm:0,man:.92,pitch:.94,roll:.92,yaw:.92,g:8,mass:25500,wing:67.84,dry:15e4,wet:245e3,lift:1.08,cd0:.021,wave:.8,ind:1.02,lim:28,crit:32,mach:2.2,vmax:.95,ab:13,abr:12,vref:148,vrot:155}});var _y={B52:{name:"B-52",speed:310,hp:220,range:5200,bombs:4,sig:1.35,alt:[4200,6100],dmg:32,cm:8},B1:{name:"B-1B",speed:455,hp:165,range:4700,bombs:3,sig:1.05,alt:[2700,4700],dmg:38,cm:6},B2:{name:"B-2",speed:350,hp:185,range:4300,bombs:2,sig:.48,alt:[3900,6100],dmg:48,cm:4}},ts=class{constructor(t){this.key=t,this.pos=U(),this.q=new he,this.f=U(0,0,-1),this.u=U(0,1,0),this.r=U(1,0,0),this.vd=U(0,0,-1),this.speed=300,this.hp=100,this.maxHp=100,this.sig=1,this.scale=1}axes(){this.f.set(0,0,-1).applyQuaternion(this.q),this.u.set(0,1,0).applyQuaternion(this.q),this.r.set(1,0,0).applyQuaternion(this.q)}face(t,e=Sa){return Ie.copy(t).normalize(),Df.lookAt(Bl.set(0,0,0),Ie,e),this.q.setFromRotationMatrix(Df),this.axes(),this.vd.copy(this.f),this}vel(t=U()){return t.copy(this.vd).multiplyScalar(this.speed*this.scale)}},es=class extends ts{constructor(t){super(t);let e=this.c=Ln[t];this.sig=e.sig,this.thr=.75,this.ab=!1,this.fuel=e.ab,this.lock=0,this.pr=this.rr=this.yr=0,this.gf=1,this.aoa=0,this.black=0,this.stam=1,this.engine=1,this.max={srm:e.srm,lrm:e.lrm,asm:e.asm,gun:500,flare:20,chaff:16},this.n={...this.max},this.cd={},this.gear=0,this.burn=0,this.tv=this.tr=0,this.path=this.slip=this.brake=this.mach=this.ps=0,this.trim=.5,this.auth=1,this.lim="",this.stalled=!1}cooldown(t){for(let e in this.cd)this.cd[e]=Math.max(0,this.cd[e]-t)}ready(t){return!(this.cd[t]>0)}air(){let t=Pf(this.pos.y),e=Math.max(0,this.speed)*.514444;this.rho=t.rho,this.mach=e/t.a,this.qd=.5*t.rho*e*e}flow(){this.aoa=Math.atan2(-this.vd.dot(this.u),this.vd.dot(this.f))/In,this.slip=Math.asin(it(this.vd.dot(this.r),-1,1)),this.stalled=this.aoa>this.c.crit}limits(){let t=this.u.y-this.vd.y*this.u.dot(this.vd),e=Math.sqrt(Math.max(1e-9,1-this.u.dot(this.vd)**2));return[t/e,1+(this.c.g-1.8+.8*this.stam)*(.45+.55*this.auth),-3]}load(t){return ya(this.c,t,this.mach,un),this.qd*this.c.wing*(un.cl*Math.cos(t*In)+un.cd*Math.sin(t*In))/(this.c.mass*9.80665)}alphaFor(t){let e=-12,i=this.c.lim,n=this.load(e)-t,r=this.load(i)-t;if(this.short=r<=0||n>=0,r<=0)return i;if(n>=0)return e;let a=e;for(let o=0;o<7;o++){a=e-n*(i-e)/(r-n);let l=this.load(a)-t;if(Math.abs(l)<.004)break;l<0?(e=a,n=l,r*=.6):(i=a,r=l,n*=.6)}return a}stickFor(t){let[e,i,n]=this.limits(),r=t-e;return it(r>=0?r/Math.max(.5,i-e):r/Math.max(.5,e-n),-1,1)}margin(){return this.air(),ya(this.c,this.c.lim,this.mach,un),Math.sqrt(this.qd*this.c.wing*un.cl/(this.c.mass*9.80665))}best(){this.air();let t=Math.max(1.02,Math.min(this.limits()[1],this.load(this.c.lim)));return this.nmax=t,9.80665*Math.sqrt(t*t-1)/Math.max(30,this.speed*.514444)}control(t,e,i,n){this.stick=[t,e,i];let r=this.c;this.auth=Math.max(.18,(.38+.62*this.stam)*(1-.78*this.black)),this.air();let a=this.auth*r.man,o=it(this.qd/9300,.06,1),l=!!(r.tvc&&this.post),c=it((26e3-this.qd)/2e4,0,1),h=0;if(r.tvc){h=c*Math.min(1.3,.25+.75*this.thr+(this.ab?.32:0))*(l?1:.35);let v=Math.min(1,(l?18:6.5)*n),x=.35*Math.min(1,h);this.tv+=(it(t,-1,1)*x-this.tv)*v,this.tr+=(it(e,-1,1)*x*.35-this.tr)*v}let[u,d,f]=this.limits(),g=this.alphaFor(u+t*(t>=0?d-u:u-f)),_=this.short;l&&t>.35&&_&&(g=r.lim+((this.ab?64:56)-r.lim)*(t-.35)/.65*c),this.lim=this.stalled?"STALL":t>.3&&_?"AOA":t>.9?"G":"";let p=this.stalled&&!l,m=.95*r.pitch*a*Math.max(o,.85*Math.min(1,h))*(p?.55:1),y=it(this.path+(3+1.2*Math.min(1,h))*(g-this.aoa)*In,-(p?Math.max(m,.45):m),m),w=e*2.05*r.roll*a*Math.max(.3,o)*it(1-(Math.abs(this.aoa)-12)/34,.3,1);p&&(this.rock=(this.rock||0)+n,w+=.45*Math.sin(this.rock*3.1));let E=i*.32*r.yaw*a*o+2.4*this.slip*Math.max(.15,o);this.pr+=(y-this.pr)*Math.min(1,(8.5+3*Math.min(1,h))*n),this.rr+=(w-this.rr)*Math.min(1,6*(.4+.6*o)*n),this.yr+=(E-this.yr)*Math.min(1,4*(.4+.6*o)*n),Ma.copy(this.q).invert(),Ie.copy(this.aoa<60?this.vd:this.f).applyQuaternion(Ma).multiplyScalar(this.rr*n),Ie.x+=this.pr*n,Ie.y-=this.yr*n;let T=Ie.length();T>1e-7&&(Ma.setFromAxisAngle(Ie.divideScalar(T),T),this.q.multiply(Ma).normalize(),this.axes())}pullTo(t,e,i){let n=t.multiplyScalar(this.speed*.514444/9.80665);n.y+=1,n.addScaledVector(this.vd,-n.dot(this.vd));let r=Math.atan2(n.dot(this.r),n.dot(this.u)),a=Math.max(0,Math.cos(r));this.bank=r,this.control(it(this.stickFor(Math.min(n.length(),i)*a*a),-.35,1),it(r*1.6,-1,1),0,e)}turn(t,e,i){let n=Bl.crossVectors(this.vd,Sa);n.lengthSq()<.01&&n.copy(this.r),n.normalize(),Lf.crossVectors(n,this.vd),this.pullTo(Ie.set(0,0,0).addScaledVector(n,t).addScaledVector(Lf,e),i,20)}steer(t,e,i,n=1){let r=this.margin();r<1.9&&t.y>.45*(r-1.2)&&(t.y=.45*(r-1.2),t.normalize()),r<1.9&&(this.abCmd=!0,this.thr=1);let a=it(t.dot(this.f),-1,1),o=Ie.copy(t).addScaledVector(this.f,-a),l=o.length();l<1e-4?o.copy(this.r):o.divideScalar(l),this.pullTo(o.multiplyScalar(Math.min(e*.75*Math.acos(a),.62)),i,1+(this.c.g-1)*n)}physics(t){let e=this.c;this.abCmd&&this.fuel>0&&!(this.lock>0)?(this.ab=!0,this.fuel-=t,this.fuel<=0&&(this.abCmd=!1,this.lock=5)):(this.ab=!1,this.lock=Math.max(0,this.lock-t),this.fuel=Math.min(e.ab,this.fuel+t*e.ab/e.abr)),this.burn+=((this.ab?1:0)-this.burn)*Math.min(1,5*t),this.air(),this.flow();let i=this.pos.y,n=this.qd*e.wing,r=my.copy(this.vd).multiplyScalar(this.speed*.514444);ya(e,this.aoa,this.mach,un),this.brake+=((this.thr<.04&&!this.ab?1:0)-this.brake)*Math.min(1,2.5*t);let a=n*(un.cd+.055*this.brake),o=n*un.cl,l=va(e,this.thr,this.ab,this.mach,i)*this.engine;l>0&&(l*=it(1-Math.max((this.speed*Math.sqrt(this.rho/1.225)-790*e.vmax)/20,(this.mach-e.mach+.03)/.06),0,1));let c=gy.copy(this.u).addScaledVector(this.vd,-this.u.dot(this.vd)).normalize(),h=xy.set(0,0,0).addScaledVector(this.f,l).addScaledVector(this.vd,-a).addScaledVector(c,o).addScaledVector(this.r,-n*1.1*Math.sin(this.slip)).divideScalar(e.mass),u=h.dot(this.u)/9.80665;this.gf+=(u-this.gf)*Math.min(1,12*t),h.y-=9.80665,r.addScaledVector(h,t);let d=Math.max(1,r.length());this.path=h.dot(c)/d,d>10&&this.vd.copy(r).divideScalar(d),this.speed=Math.max(20,d/.514444),this.flow();let f=va(e,0,!1,this.mach,i),g=va(e,1,!1,this.mach,i);this.trim=it((a-f)/Math.max(1,g-f),0,1),this.ps=(l-a)*d/(e.mass*9.80665);let _=this.gf;_>5.5?this.stam-=(_-5.5)/4.5*.2*t:_>-.5&&_<=4&&(this.stam+=.13*t),this.stam=it(this.stam,0,1),this.black=it(this.black+(_>8.2?(_-8.2)*.24:this.stam<.18&&_>5?.22:-.34)*t,0,1),this.pos.addScaledVector(this.vd,this.speed*this.scale*t)}roll0(){let t=this.c;return this.air(),ya(t,0,this.mach,un),(va(t,this.thr,this.abCmd&&this.fuel>0,this.mach,this.pos.y)-this.qd*t.wing*un.cd)/t.mass-.02*9.80665}pullOut(t){if(this.vd.y>=0)return 0;let e=this.speed;return e*e*.514444/(9.80665*Math.max(.6,t-1))*(1-Math.sqrt(Math.max(0,1-this.vd.y**2)))*this.scale+1.2*-this.vd.y*e*this.scale}},yy={SRM:[650,1740,900,250,2,5.1,12.5,90,20,72,108,5e3,34,.105,1800],LRM:[820,2240,820,300,2.4,8.6,31,100,26,30,52,15e3,25,.085,5600],JSOW:[450,600,0,0,0,0,240,215,32,9,20,9e4,0,0,4e3],HARM:[700,1500,420,110,2.6,9,75,45,34,22,34,62e3,9,.05,6e3],ASM:[310,520,150,55,3,16,90,165,34,12,20,38e3,8,.025,4500],SSM:[240,290,60,20,1.5,400,200,24,45,10,20,45e3,0,.01,3e3]},ba=class{constructor(t,e,i,n,r){let a=yy[t];this.kind=t,this.key=t,this.pos=e.clone(),this.f=i.clone().normalize(),this.vd=this.f,this.q=new he,this.target=n,this.mine=r,this.age=0,this.gone=0,this.drop=0,this.scale=1,this.sig=.55,this.hp=1,this.maxHp=1,[this.speed,this.top,this.boost,this.sustain,this.tb,this.tm,this.life,this.dmg,this.fuse,this.t0,this.t1,this.range,this.coast,this.loss,this.term]=a}step(t,e){if(this.age+=t,this.life-=t,this.hp<=0)return"shot";if(this.life<=0)return"miss";let i=this.target&&this.target.hp>0&&!this.lost?this.target:null;if(this.kind==="JSOW")return this.glide(t,i);if(i&&(this.kind==="SRM"||this.kind==="LRM")&&i.vd&&!i.isShip){if(this.chk=(this.chk??.1)-t,this.decoy&&this.decoy.life<=0&&(this.decoy=null),!this.decoy&&this.chk<=0){let r=this.kind==="SRM";this.chk=r?.14:.25;let a=i.pos.distanceTo(this.pos),o=Ie.copy(i.pos).sub(this.pos).divideScalar(a||1),l=Math.abs(i.vd.dot(o))<.3&&i.speed>120;for(let c of e){if(c.chaff===r)continue;let h=Bl.copy(c.pos).sub(this.pos),u=h.length();if(!(r?u>560||h.dot(this.f)<.1*u:a<600||c.pos.distanceTo(i.pos)>420)&&Math.random()<(r?.5:l?.22:.06)){this.decoy=c;break}}!r&&l&&a>600&&Math.random()<.05&&(this.lost=!0)}this.decoy&&(i=this.decoy)}let n=0;if(i){let r=Ie.copy(i.pos).sub(this.pos),a=r.length();if(a<this.fuse+this.speed*t*.5)return i===this.target?"hit":"miss";let o=this.kind==="LRM",l=Math.min(o?7:2.4,a/Math.max(o?760:620,this.speed)),c=o?a>this.term?.68:.42:a>this.term?.46:.3;i.vd?r.addScaledVector(i.vd,i.speed*(i.scale??1)*l*c):i.v&&r.addScaledVector(i.v,l*c),this.kind==="HARM"&&a>14e3&&(r.y+=Math.min(1650,(a-14e3)*.12+280)),o&&a>8500&&(r.y+=Math.min(1650,(a-8500)*.12+280)),(this.kind==="ASM"||this.kind==="SSM")&&a>this.term*.35&&(r.y=a*it(((this.kind==="ASM"?22:18)-this.pos.y)/Math.min(a,1300),-.26,.06)),r.normalize();let h=Math.acos(it(r.dot(this.f),-1,1)),u=(a<this.term?this.t1:this.t0)/57.3*it(this.speed/(this.top*.62),.48,1)*t*(this.age<.35?.25:1);if(h>1e-5){let d=Math.min(1,u/h),f=Math.sin(h)||1;n=d*h,this.f.multiplyScalar(Math.sin((1-d)*h)/f).addScaledVector(r,Math.sin(d*h)/f).normalize()}}return this.speed=this.age<this.tb?Math.min(this.top,this.speed+this.boost*t):this.age<this.tm?Math.min(this.top,this.speed+this.sustain*t):Math.max(this.kind==="SSM"?240:520,this.speed-this.coast*t),n&&this.kind!=="SSM"&&this.kind!=="ASM"&&(this.speed=Math.max(500,this.speed-this.speed*this.loss*n)),this.pos.addScaledVector(this.f,this.speed*t),this.gone+=this.speed*t,this.q.setFromUnitVectors(Ie.set(0,0,-1),this.f),this.gone>this.range?"miss":null}glide(t,e){let i=Math.max(60,this.speed*.514444),n=i<120?-.22:i<185?-1/9:-.02,r=!1,a=Bl.set(this.f.x,0,this.f.z);if(e){let h=Ie.copy(e.pos).sub(this.pos);h.y+=6;let u=h.length();if(u<this.fuse)return"hit";e.vd&&h.addScaledVector(e.vd,e.speed*(e.scale??1)*Math.min(20,u/this.speed));let d=Math.hypot(h.x,h.z),f=h.y/Math.max(1,d);a.set(h.x,0,h.z),r=u<this.term||f<-.3,(r||f<n*2.2)&&(n=f)}this.age<.8&&(n=-.1),a.normalize(),a.y=n,a.normalize();let o=Math.acos(it(a.dot(this.f),-1,1)),l=(r?this.t1:this.t0)/57.3*t;if(o>1e-5){let h=Math.min(1,l/o),u=Math.sin(o)||1;this.f.multiplyScalar(Math.sin((1-h)*o)/u).addScaledVector(a,Math.sin(h*o)/u).normalize()}let c=this.speed*t;return i+=9.80665/i*(-this.f.y-1/9)*c,this.speed=it(i,60,290)/.514444,this.pos.addScaledVector(this.f,c),this.gone+=c,this.q.setFromUnitVectors(Ie.set(0,0,-1),this.f),this.gone>this.range?"miss":null}},$i={F35:{AIR:{srm:2,lrm:4,asm:0},SEA:{srm:2,lrm:2,asm:2,arm:"JSOW"},SEAD:{srm:2,lrm:2,asm:2,arm:"HARM"}},F18:{AIR:{srm:2,lrm:10,asm:0},SEA:{srm:2,lrm:2,asm:4,arm:"ASM"},SEAD:{srm:2,lrm:2,asm:4,arm:"HARM"}},EA18G:{SEA:{srm:0,lrm:2,asm:2,arm:"HARM"},SEAD:{srm:0,lrm:2,asm:2,arm:"HARM"}}},Ea={AIR:"\u5236\u7A7A",SEA:"\u5236\u6D77"},Ke={ASM:"AGM-84",JSOW:"AGM-154",HARM:"AGM-88"},ws=(s,t)=>$i[s]?.[t]||$i[s]?.AIR||Ln[s],fn=s=>s.arm==="HARM"?s.pos.y<3e3?26e3+16e3*it((s.pos.y-100)/2900,0,1):42e3+16e3*it((s.pos.y-3e3)/6e3,0,1):s.arm==="JSOW"?it(9*.85*(s.pos.y+((s.speed*.514444)**2-25600)/19.62),2500,6e4):38e3,Es=class{constructor(t,e,i){this.j=t,this.anchor=e,this.slot=i,this.state="ATTACK",this.t=0,this.lockT=0,this.side=We([-1,1]),this.bias=X(-60,60),this.wait=X(2,6),this.aim=null,this.think=0,this.burst=0}update(t,e){let i=this.j,n=this.foe||t.player,r=n===t.player,a=U().copy(n.pos).sub(i.pos),o=a.length(),l=a.clone().divideScalar(o||1),c=i.f.dot(l);i.cooldown(e),this.t-=e,this.wait-=e;let h=null,u=1.5,d=480+this.bias,f=.6,g=(!r||!t.playerSafe)&&n.hp>0,_=t.missiles.find(v=>(this.blue?!v.mine&&!v.friend:v.mine||v.friend)&&v.target===i&&v.pos.distanceTo(i.pos)<(v.kind==="LRM"?4200:1700));if(_&&this.state!=="EVADE"&&(this.state="EVADE",this.t=X(2.2,3.6),this.side=We([-1,1]),Math.random()<.7)){let v=_.kind==="SRM"?"flare":"chaff";i.n[v]>0&&(i.n[v]--,t.decoy(i,v==="chaff"))}this.state!=="ATTACK"&&this.t<=0&&(this.state="ATTACK");let p=U().crossVectors(i.vd,Sa).normalize();if(this.state==="EVADE")h=p.multiplyScalar(this.side).addScaledVector(i.vd,.25),h.y+=Math.sin(this.t*2.1)*.35,u=3,f=.9,d=600,i.abCmd=!0;else if(this.state==="EXTEND")h=U().copy(i.vd).addScaledVector(p,this.side*.25),h.y=.12,d=600,i.abCmd=!1;else if(this.anchor&&this.anchor.hp>0&&!(g&&o<7e3)){let v=this.anchor,x=U().crossVectors(v.vd,Sa).normalize(),b=U().copy(v.pos).addScaledVector(x,this.slot[0]).addScaledVector(v.vd,900-this.slot[1]);b.y+=180;let C=U().copy(v.pos).addScaledVector(v.vd,-this.slot[1]).sub(i.pos).dot(v.vd);h=b.sub(i.pos),d=it(v.speed+C*.25,260,640),u=.9,i.abCmd=!1}else{if(this.think-=e,!this.aim||this.think<=0){this.think=X(.1,.22);let v=Math.min(2.4,o/1200)*X(.35,.7);this.aim=U().copy(n.pos).addScaledVector(n.vd,n.speed*n.scale*v).add(Ie.set(X(-24,24),X(-24,24),X(-24,24)))}o<2600&&(f=.85),h=this.aim.clone().sub(i.pos),g||(this.ring=(this.ring??X(0,6.28))+e*.06,h=U(t.base.x+Math.sin(this.ring)*7e3,3200,t.base.z+Math.cos(this.ring)*7e3).sub(i.pos)),d=it(n.speed+(o>5e3?140:o>1800?40:-20)+this.bias,360,720),i.abCmd=o>9e3||c<.2&&o<4e3,(o<520||c<-.2&&o<1500&&Math.random()<e*.4)&&(this.state="EXTEND",this.t=X(3,5.5),this.side=We([-1,1]))}this.circle=this.state==="ATTACK"&&(o<3e3?c<.98:o<5e3&&!this.locking)?(this.circle||0)+e:0,this.circle>14&&(this.circle=0,this.state="EXTEND",this.t=X(5,8),this.side=We([-1,1]));let m=i.pos.y-t.world.height(i.pos.x+i.vd.x*900,i.pos.z+i.vd.z*900),y=Math.min(m,i.pos.y-t.world.height(i.pos.x,i.pos.z));h.normalize(),(y<420+Math.max(0,-i.vd.y)*900||y-i.pullOut(4.5)<500)&&(h.y=Math.max(h.y,.55),h.normalize(),u=3,f=1),i.pos.y>10500&&(h.y=Math.min(h.y,-.1)),i.thr=it(i.trim+(d-i.speed)*.0035,.12,1),i.speed>d+60?i.abCmd=!1:d-i.speed>130&&(i.abCmd=!0),i.steer(h.normalize(),u,e,f),i.physics(e),i.pos.y=Math.max(i.pos.y,t.world.height(i.pos.x,i.pos.z)+25);let w=n.sig*(n.ab?1.18:1),E=o<4200&&c>.86,T=o<Math.min(this.sight||1e9,13500*Math.min(1.1,.55+w*.5))&&c>.8;if(this.locking=!1,g&&(E||T)&&this.state==="ATTACK"){if(this.lockT+=e*(this.dull||1),this.locking=!0,this.lockT>(E?2:3.6)&&(!r||t.shotGap<=0)&&this.wait<=0){let v=E&&i.n.srm>0?"srm":T&&o>2500&&i.n.lrm>0?"lrm":null;if(v){i.n[v]--,this.wait=X(9,15),this.lockT=0,r&&(t.shotGap=t.gap);let x=t.fire(i,v.toUpperCase(),n,!1);this.blue?x.friend=!0:i.key==="J15"&&(x.mesh=v==="srm"?"PL10":"PL15")}}}else this.lockT=Math.max(0,this.lockT-e*2);if(g&&o<1100&&c>.95&&!(this.blue&&!i.n.gun)&&this.state==="ATTACK"&&(this.trig=(this.trig??0)+e,this.burst-=e,this.trig>3.4&&(this.trig=0),this.trig<1&&this.burst<=0)){this.burst=.09;let v=.015,x=U().copy(n.pos).addScaledVector(n.vd,n.speed*n.scale*o/1450).sub(i.pos).normalize();x.dot(i.f)>.97&&t.bullet(i,x.add(Ie.set(X(-v,v),X(-v,v),X(-v,v))).normalize(),!1,r?null:n)}}},kl=class extends ts{constructor(t,e,i){super(t);let n=this.c=_y[t];this.pos.copy(e),this.hp=this.maxHp=n.hp,this.sig=n.sig,this.speed=n.speed+X(-18,18),this.big=!0,this.cm=n.cm,this.cmT=0,this.jink=0,this.side=1,this.left=n.bombs,this.gap=0,this.face(Ie.set(i.x-e.x,0,i.z-e.z)),this.bank=0}update(t,e){let i=U(t.base.x-this.pos.x,0,t.base.z-this.pos.z),n=i.length();i.divideScalar(n||1),this.cmT-=e,this.jink-=e;let r=t.missiles.find(c=>c.mine&&c.target===this&&c.pos.distanceTo(this.pos)<3200);r&&(this.jink<=0&&(this.jink=2.4,this.side*=-1),this.cmT<=0&&this.cm>0&&(this.cm--,this.cmT=1.1,t.decoy(this,r.kind!=="SRM")));let a=i;this.done?(this.esc=(this.esc||0)+e,a=this.esc>4?i.negate().add(Ie.set(i.z,0,-i.x).multiplyScalar(.4)):this.vd.clone(),n>13500&&this.esc>9&&(this.away=!0)):this.jink>0&&a.add(Ie.set(i.z,0,-i.x).multiplyScalar(.75*this.side)),a.normalize();let o=it(Math.atan2(this.vd.z*a.x-this.vd.x*a.z,this.vd.x*a.x+this.vd.z*a.z),-1,1),l=it(o*.9,-.09,.09);this.vd.applyAxisAngle(Sa,l*e),this.bank+=(it(-l*4.2,-.5,.5)-this.bank)*Math.min(1,e),this.face(this.vd.clone()),this.q.multiply(Ma.setFromAxisAngle(Ie.set(0,0,-1),this.bank)),this.axes(),this.vd.y=0,this.vd.normalize(),this.pos.addScaledVector(this.vd,this.speed*e),!this.done&&n<this.c.range&&(this.done=!0),this.done&&this.left>0&&(this.gap-=e)<=0&&(this.gap=X(.32,.55),this.left--,t.dropBomb(this))}};var Bh=new O(.55,.62,.56).normalize(),Nf=new Gt(.56,.69,.82),Ff=21e-6,vy={low:{ratio:1,N:40,clouds:26,shadow:0,puffs:1e3,plume:10,aa:!1},medium:{ratio:1.5,N:56,clouds:44,shadow:1024,puffs:1800,plume:14,aa:!0},high:{ratio:2,N:64,clouds:64,shadow:2048,puffs:2600,plume:20,aa:!0}},Ji=(s=0,t=0,e=0)=>new O(s,t,e),zl=`
uniform vec3 uSun, uHaze; uniform float uTime, uHazeD;
vec3 sky(vec3 d) {
  float h = max(d.y, 0.), s = max(dot(d, uSun), 0.);
  vec3 c = mix(uHaze, vec3(.115, .27, .56), 1. - exp(-h * 4.2));
  c = mix(c, vec3(.055, .15, .40), smoothstep(.35, 1., h));
  return c + vec3(1., .86, .62) * (pow(s, 8.) * .10 + pow(s, 90.) * .35);
}
float haze(float dist) { float f = dist * uHazeD; return exp(-f * f); }
`,Hl=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Gl=class{constructor(t,e){this.q=vy[e],this.canvas=t;let i=this.r=new Fl({canvas:t,antialias:this.q.aa,powerPreference:"high-performance"});if(i.localClippingEnabled=!0,i.toneMapping=ea,i.toneMappingExposure=1.12,i.shadowMap.enabled=!!this.q.shadow,i.shadowMap.type=_s,this.scene=new nr,this.scene.fog=new Fr(Nf,Ff),this.cam=new ci(62,2,1,11e4),this.uni={uSun:{value:Bh},uHaze:{value:Nf},uHazeD:{value:Ff},uTime:{value:0}},this.sun=new Zr(16773596,3.3),this.sun.position.copy(Bh),this.scene.add(this.sun,this.sun.target),this.scene.add(new Yr(12375278,5921352,.55)),this.q.shadow){let n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(this.q.shadow,this.q.shadow),n.bias=-6e-4,n.normalBias=.04,Object.assign(n.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:260}),n.camera.updateProjectionMatrix()}this.scale=1,this._sky(),this.resize()}resize(){let t=innerWidth,e=innerHeight;this.w=t,this.h=e,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.q.ratio)*this.scale),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}adapt(t){this.slow=(this.slow??1/60)*.98+t*.02,this.hold=(this.hold??4)-t,this.hold<0&&(this.slow>1/38&&this.scale>.55?(this.scale-=.12,this.hold=3,this.resize()):this.slow<1/57&&this.scale<1&&(this.scale=Math.min(1,this.scale+.06),this.hold=10,this.resize()))}_sky(){let t=new Vr(1,4),e=new Ze({uniforms:this.uni,side:Ve,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position * 50., 1.); }",fragmentShader:zl+`varying vec3 d;
        float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
        void main(){ vec3 v = normalize(d), c = sky(v);
          if (v.y > .02) { vec2 p = v.xz / (v.y + .12) * vec2(1.6, .7); float n = n2(p*2.) * .5 + n2(p * 5.) * .3 + n2(p * 13.) * .2; c = mix(c, vec3(.92,.95,1.), smoothstep(.52, .85, n) * .38 * smoothstep(.02, .25, v.y)); }
          c += vec3(1., .93, .8) * smoothstep(.99985, .99993, dot(v, uSun)) * 14.;
          gl_FragColor = vec4(c, 1.); ${Hl} }`});this.dome=new Xt(t,e),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.scene.add(this.dome);let i=new nr,n=this.dome.clone();i.add(n);let r=new Xt(new Gr(40,24).rotateX(-Math.PI/2).translate(0,-4,0),new Wi({color:4608063}));i.add(r);let a=new mr(this.r),o=this.r.toneMapping;this.r.toneMapping=Fi,this.scene.environment=a.fromScene(i,0,.1,100).texture,this.scene.environmentIntensity=.75,this.r.toneMapping=o,a.dispose()}async loadTerrain(){if(this.land)return;let t=await Af(),e=t.n;this.land=t;let i=new Uint16Array(e*e),n=new Uint8Array(e*e*4),r=t.H,a=e-1;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*e+c;i[h]=Kr.toHalfFloat(r[h]);let u=(r[l*e+(c+1&a)]-r[l*e+(c-1&a)])/(2*t.step),d=(r[(l+1&a)*e+c]-r[(l-1&a)*e+c])/(2*t.step),f=g=>Math.round((Math.sign(g)*Math.sqrt(Math.min(1,Math.abs(g)/4))*.5+.5)*255);n[h*4]=f(-u),n[h*4+1]=f(d),n[h*4+3]=255}let o=(l,c,h,u)=>{let d=new rr(l,e,e,c,h);return d.wrapS=d.wrapT=Gn,d.magFilter=Re,d.minFilter=u?An:Re,d.generateMipmaps=u,d.needsUpdate=!0,d};this.uni.uH={value:o(i,sa,wi,!1)},this.uni.uN={value:o(n,Ti,ri,!0)},this.uni.uMask={value:await bs("mask.jpg",!1)},this.uni.uDet={value:await bs("detail.png",!1)},this.uni.uOcean={value:0},this.uni.uWake={value:[0,1,2,3].map(()=>new ne)},this._ground()}height(t,e){if(this.ocean)return 0;let i=this.land,n=i.n-1,r=t/i.step+512,a=-e/i.step+512,o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,u=i.H,d=i.n,f=(g,_)=>u[(_&n)*d+(g&n)];return Math.max(0,(f(o,l)*(1-c)+f(o+1,l)*c)*(1-h)+(f(o,l+1)*(1-c)+f(o+1,l+1)*c)*h)}_ground(){let t=this.q.N,e=new Ze({uniforms:this.uni,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4,vertexShader:`uniform sampler2D uH; uniform float uOcean; varying vec3 w; varying float raw;
        void main(){
          float s = length(modelMatrix[0].xyz); vec2 g = position.xz;
          float a = smoothstep(.80, .97, max(abs(g.x), abs(g.y)) / ${t}.);
          g -= (g - 2. * floor(g * .5 + .001)) * a;                       // slide odd points onto the coarser ring
          vec2 p = g * s + modelMatrix[3].xz;
          raw = uOcean > .5 ? -60. : textureLod(uH, (vec2(p.x, -p.y) / 48. + 512.5) / 1024., 0.).r;
          w = vec3(p.x, max(raw, 0.), p.y);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,fragmentShader:zl+`uniform sampler2D uH, uN, uMask, uDet; uniform float uOcean; uniform vec4 uWake[4]; varying vec3 w; varying float raw;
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
          gl_FragColor = vec4(mix(uHaze, c, haze(dist)), 1.); ${Hl} }`});this.rings=[];let i=a=>{let o=[],l=[],c=new Map,h=2*t+1,u=(f,g)=>{let _=g*h+f;return c.has(_)||(c.set(_,o.length/3),o.push(f-t,0,g-t)),c.get(_)};for(let f=0;f<2*t;f++)for(let g=0;g<2*t;g++){if(a&&Math.min(g,f)>t/2&&Math.max(g,f)<t*1.5-2)continue;let _=u(g,f),p=u(g+1,f),m=u(g,f+1),y=u(g+1,f+1);g+f&1?l.push(_,m,p,p,m,y):l.push(_,m,y,_,y,p)}let d=new Ge;return d.setAttribute("position",new le(o,3)),d.setIndex(l),d},n=i(!1),r=i(!0);this.ground=new ie,this.scene.add(this.ground);for(let a=0;a<6;a++){let o=new Xt(a?r:n,e);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.renderOrder=5+a,this.rings.push(o),this.ground.add(o)}}_moveGround(){let t=this.cam.position,e=48;for(let i of this.rings){let n=2*e;i.matrix.makeScale(e,1,e).setPosition(Math.round(t.x/n)*n,0,Math.round(t.z/n)*n),i.matrixWorldNeedsUpdate=!0,e*=2}}clouds(){if(this.cl)return;let t=document.createElement("canvas"),e=t.width=t.height=128,i=t.getContext("2d");i.clearRect(0,0,e,e);let n=7,r=()=>(n=n*16807%2147483647)/2147483647,a=Array.from({length:7},()=>[r()*6.28,12+r()*22,10+r()*14]);for(let h=0;h<420;h++){let u=a[h%7],d=r()*6.28,f=Math.sqrt(r())*u[2],g=3+r()*13,_=64+Math.cos(u[0])*u[1]+Math.cos(d)*f,p=64+Math.sin(u[0])*u[1]*.8+Math.sin(d)*f,m=i.createRadialGradient(_,p,0,_,p,g);m.addColorStop(0,"rgba(255,255,255,.16)"),m.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=m,i.fillRect(0,0,e,e)}this.puffTex=new En(t);let o=this.q.clouds,l=14;this.R=26e3,this.cData=[];for(let h=0;h<o;h++){let u=350+r()*750,d=[];for(let f=0;f<l;f++)d.push([(r()-.5)*2.4*u,r()*r()*u*.8,(r()-.5)*1.8*u,u*(.35+r()*.6),r()]);this.cData.push({x:r()*2*this.R,z:r()*2*this.R,y:1500+r()*900,L:d,d:0})}let c=new xs;c.setAttribute("position",new le([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),this.cAt=new Xn(new Float32Array(o*l*4),4),this.cBt=new Xn(new Float32Array(o*l*2),2),this.cAt.setUsage(fr),this.cBt.setUsage(fr),c.setAttribute("a",this.cAt),c.setAttribute("b",this.cBt),this.cl=new Xt(c,new Ze({uniforms:{...this.uni,uT:{value:this.puffTex}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 a; attribute vec2 b; varying vec2 u; varying vec2 k; varying vec3 w; void main(){ u = position.xy * .5 + .5; k = b; vec4 v = viewMatrix * vec4(a.xyz, 1.); float r = b.x * 6.28; vec2 q = mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy; w = a.xyz; v.xy += q * a.w; gl_Position = projectionMatrix * v; }",fragmentShader:zl+`uniform sampler2D uT; varying vec2 u, k; varying vec3 w; void main(){ float d = length(w - cameraPosition), a = texture2D(uT, u).a; a = smoothstep(.02, 1., a) * .8 * smoothstep(150., 900., d) * (1. - smoothstep(20000., 25500., d)); if (a < .01) discard;
        vec3 c = mix(vec3(.50, .57, .68), vec3(1.06, 1.03, .98), smoothstep(-.1, .9, k.y)); gl_FragColor = vec4(mix(uHaze, c, haze(d)), a); ${Hl} }`})),this.cl.frustumCulled=!1,this.cl.renderOrder=30,this.scene.add(this.cl)}_clouds(t){if(this.cT=(this.cT??0)-t,this.cT>0)return;this.cT=.25;let e=this.cam.position,i=this.R,n=(a,o)=>o+((a-o)%(2*i)+3*i)%(2*i)-i,r=0;for(let a of this.cData)a.X=n(a.x+this.uni.uTime.value*6,e.x),a.Z=n(a.z,e.z),a.d=(a.X-e.x)**2+(a.Z-e.z)**2+(a.y-e.y)**2;this.cData.sort((a,o)=>o.d-a.d);for(let a of this.cData)for(let o of a.L)this.cAt.setXYZW(r,a.X+o[0],a.y+o[1],a.Z+o[2],o[3]),this.cBt.setXY(r++,o[4],o[1]/o[3]+.35);this.cAt.needsUpdate=this.cBt.needsUpdate=!0}particles(){if(this.pp)return;let t=this.pn=this.q.puffs,e=new xs;this.pi=0,this.pd=[t,0],e.setAttribute("position",new le([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.pa=["a","b","c","e"].map(r=>{let a=new Xn(new Float32Array(t*4).fill(r==="a"?-1e6:0),4);return a.setUsage(fr),e.setAttribute(r,a),a}),this.pp=new Xt(e,new Ze({uniforms:{...this.uni,uT:{value:this.puffTex}},transparent:!0,depthWrite:!1,blending:Qr,blendSrc:ta,blendDst:ur,vertexShader:`attribute vec4 a, b, c, e; uniform float uTime; varying vec2 u; varying vec4 k; varying float dd, far;   // a: pos, birth  b: velocity, life  c: colour, alpha  e: size0, size1, glow, drag
        void main(){ float t = uTime - a.w, f = t / max(b.w, .001); if (f < 0. || f > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          vec3 p = a.xyz + b.xyz * (e.w > 0. ? (1. - exp(-e.w * t)) / e.w : t); float s = mix(e.x, e.y, 1. - (1. - f) * (1. - f));
          float r = fract(a.x * .37 + a.w) * 6.28; vec4 v = viewMatrix * vec4(p, 1.); dd = -v.z / max(s, 1.); far = -v.z; v.xy += mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy * s; gl_Position = projectionMatrix * v;
          u = position.xy * .5 + .5; float hot = e.z * pow(1. - f, 2.); k = vec4(c.rgb * (1. + hot * vec3(1.9, 1.15, .55)), c.a * (1. - f) * min(1., f * 12. + .35)); if (e.z > 0.) k.rgb = mix(vec3(.16), k.rgb, clamp(hot * 2.2, 0., 1.)); }`,fragmentShader:zl+`uniform sampler2D uT; varying vec2 u; varying vec4 k; varying float dd, far; void main(){ float a = smoothstep(.02, .9, texture2D(uT, u).a) * k.a * smoothstep(.7, 2.2, dd); if (a < .004) discard; gl_FragColor = vec4(mix(uHaze, k.rgb, haze(far)), 1.); ${Hl} gl_FragColor.rgb *= a; gl_FragColor.a = a * (1. - clamp(max(k.r - 1.6, 0.) * .5, 0., .9)); }`})),this.pp.frustumCulled=!1,this.pp.renderOrder=40,this.scene.add(this.pp);let i=420,n=new xs;this.sn=i,n.setAttribute("position",e.getAttribute("position")),n.setIndex([0,1,2,0,2,3]),this.sa=["a","b","c"].map(r=>{let a=new Xn(new Float32Array(i*4),4);return a.setUsage(fr),n.setAttribute(r,a),a}),this.sp=new Xt(n,new Ze({uniforms:{uH:{value:1}},transparent:!0,depthWrite:!1,blending:jr,vertexShader:`attribute vec4 a, b, c; varying vec2 u; varying vec4 k; uniform float uH;       // a: head, size m   b: tail, least size px   c: colour
        void main(){ vec4 p = viewMatrix * vec4(a.xyz, 1.), q = viewMatrix * vec4(b.xyz, 1.); vec2 d = p.xy / -p.z - q.xy / -q.z; float l = length(d); vec2 x = l > 1e-5 ? d / l : vec2(1., 0.), y = vec2(-x.y, x.x);
          vec4 v = position.x > 0. ? p : q; float s = max(a.w, b.w * -v.z / uH); v.xy += (x * position.x + y * position.y) * s; gl_Position = p.z > -1. || q.z > -1. ? vec4(2.) : projectionMatrix * v; u = position.xy; k = c; }`,fragmentShader:"varying vec2 u; varying vec4 k; void main(){ float r = max(0., 1. - dot(u, u)); gl_FragColor = vec4(k.rgb * k.a * (r * r + pow(r, 12.) * 1.5), 1.); }"})),this.sp.frustumCulled=!1,this.sp.renderOrder=41,this.scene.add(this.sp),this.sk=0}puff(t,e,i,n,r,a,o,l=0,c=1.2){let h=this.pi=(this.pi+1)%this.pn,[u,d,f,g]=this.pa;u.setXYZW(h,t.x,t.y,t.z,this.uni.uTime.value),d.setXYZW(h,e.x,e.y,e.z,i),f.setXYZW(h,n[0],n[1],n[2],r),g.setXYZW(h,a,o,l,c),this.pNew=!0}glow(t,e,i,n,r,a=0,o=t){let l=this.sk;if(l>=this.sn)return;this.sk++;let[c,h,u]=this.sa;c.setXYZW(l,t.x,t.y,t.z,e),h.setXYZW(l,o.x,o.y,o.z,a),u.setXYZW(l,i,n,r,1)}blast(t,e=1,i=!1){let n=a=>(Math.random()-.5)*2*a,r=Ji();this.puff(t,r,.22,[1.6,1.3,.9],1,14*e,30*e,2.4,0);for(let a=0;a<12;a++)this.puff(t,r.set(n(60),n(60)+(i?40:0),n(60)).multiplyScalar(e),.9+Math.random()*.9,[1.4,.38,.06],.95,5*e,20*e,1.1,2.2);for(let a=0;a<9;a++)this.puff(t,r.set(n(40),n(30)+(i?45:12),n(40)).multiplyScalar(e),3+Math.random()*2.5,[.12,.115,.11],.7,9*e,34*e,0,1.4);for(let a=0;a<8;a++)this.puff(t,r.set(n(150),n(120)+30,n(150)).multiplyScalar(e),.8+Math.random(),[1.5,.8,.3],1,1.2*e,.4,2,.6)}async aircraft(t,e=!0,i=!1,n="AIR"){await ga();let[r,a]=await Promise.all([xa(t),e&&fe.models[jn(t)].parts?.length?mi(t):null]);return new zh(this,t,r,a,i,n)}async ship(t){await ga();let e=new ie,i={DESTROYER:155,FRIGATE:134,SHANDONG:305,SHIP901:241}[t.key];if(t.key==="SHANDONG"||t.key==="FRIGATE")for(let n of await mi(t.key))e.add(new Xt(n.geo,n.mat));else if(t.key==="SHIP901"){let n=gi(t.key);n.castShadow=!1,e.add(n)}else{let n=await xa(t.key);e.add(new Xt(n.geo,n.mat))}return e.scale.setScalar(t.len/i),this.scene.add(e),{g:e,update(n,r){e.position.copy(n),e.quaternion.copy(r)},dispose:()=>this.scene.remove(e)}}render(t){let e=this.uni;if(e.uTime.value+=t,this.dome.position.copy(this.cam.position),this.cam.updateMatrixWorld(),this.rings&&this._moveGround(),this.cl&&this._clouds(t),this.pNew){for(let i of this.pa)i.needsUpdate=!0;this.pNew=!1}if(this.sp){this.sp.geometry.instanceCount=this.sk;for(let i of this.sa)i.clearUpdateRanges(),i.addUpdateRange(0,this.sk*4),i.needsUpdate=!0;this.sp.material.uniforms.uH.value=this.h/(2*Math.tan(this.cam.fov*Math.PI/360)),this.sk=0}this.r.render(this.scene,this.cam)}shadowAt(t,e){this.q.shadow&&(this.sun.castShadow=e,this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(Bh,130))}},My={F22:[[[0,-1.15,4],[1,0,0],-92,0,[0,.05,-1.05],.2],[[1.2,-1.6,-2.3],[0,0,1],75,0,[-1,.35,0],.4]],F16:[[[0,-1.75,2.1],[1,0,0],95,90,[0,.25,0]],[[.75,-1.45,-.9],[1,0,0],-127,0,[-.65,.2,-1.5]]],F15:[[[0,-.75,3.3],[1,0,0],-95,0,[0,0,0]],[[1.25,-1.15,-1.7],[1,0,0],-92,90,[-.35,.15,-.6]]],F35:[[[0,-.95,3.8],[1,0,0],-95,0,[0,.1,0]],[[1.95,-.75,-1.6],[1,0,0],-88,0,[-.18,.72,-.6]]],F18:[[[0,-1.05,4.75],[1,0,0],-92,0,[0,.05,-.8],.2],[[.9,-1.15,-1.85],[1,0,0],90,90,[.04,-.5,0],0,6]]},Sy={F22:[-.8,-.55,9],F16:[-1.45,-.8,.75],F15:[-.45,-.8,1.6],F35:[-.62,-.5,2.2],F18:[-1.02,-.9,1.2]},by={F35:[0,-1.05,-4.6],F18:[0,-1.7,-5.45]},Ey={F22:[[-.8,-1.02,-7.05,.5,.3],[.8,-1.02,-7.05,.5,.3]],F16:[[0,-1.1,-7.05,.46,.46]],F15:[[-.84,-.59,-8.15,.42,.42],[.84,-.59,-8.15,.42,.42]],F35:[[0,-.52,-6.15,.5,.5]],J15:[[-1.3,-.88,-9.1,.46,.46],[1.3,-.88,-9.1,.46,.46]],F18:[[-.45,-1.06,-7.95,.34,.34],[.45,-1.06,-7.95,.34,.34]],B1:[-4.4,-3.05,3.05,4.4].map(s=>[s,-3.36,-11.7,.56,.56])},$t=(s,t,e,i=0)=>[[s,t,e,i],[-s,t,e,-i]],Hh=$t(1.31,-2.04,-2.3,Math.PI/4),pn={F22:{inside:!0,SRM:$t(1.47,-1.5,.2),LRM:[...$t(.22,-1.9,.12),...$t(.8,-1.9,.12),...$t(.51,-1.9,.02)],gun:[1.56,-.4,2.35]},F35:{inside:!0,SRM:$t(4.35,-.9,-1.9),LRM:[...$t(.62,-1.5,-.15),...$t(1.04,-1.5,-.15)],gun:[0,-1.8,2.05]},F16:{SRM:$t(3.03,-1.6,-1.35),LRM:[...$t(4.8,-1.06,-2.35),...$t(3.97,-1.62,-2.1)],gun:[-.78,-.3,2.6]},F15:{SRM:[...$t(2.46,-.69,-.85),...$t(3.39,-.69,-.85)],LRM:[...$t(2.03,-1.5,.1),...$t(2.03,-1.46,-3.9),...$t(.98,-1.58,-1.85),...$t(.98,-1.5,-5.6)],gun:[1.55,.05,2.9]},F18:{SRM:$t(6.62,-.91,-2.1),LRM:[...Hh,...$t(2,-1.76,-.7),...$t(2.48,-1.76,-.7),...$t(3.18,-1.76,-1.1),...$t(3.66,-1.76,-1.1)],rack:[...$t(2.24,-1.6,-.7),...$t(3.42,-1.6,-1.1)],pad:$t(1.247,-1.977,-2.4,Math.PI/4),gun:[0,-.45,8]}},Uf={F35:{LRM:$t(.58,-1.22,-.15),ASM:$t(.98,-1.13,-.17)},F18:{LRM:Hh,rack:null,ASM:[...$t(2.24,-1.73,-.75),...$t(3.42,-1.73,-1.05)]}};pn.EA18G={LRM:Hh,pad:pn.F18.pad,ASM:$t(4.62,-1.62,-1.55),gun:pn.F18.gun,fixed:[["ALQ218",$t(6.62,-.8,-2.35)],["ALQ99",[...$t(3.42,-1.92,-1),[0,-2.42,-.6,0]]],["TANK480",$t(2.24,-1.98,-.7)]]};pn.J15={gun:[1.2,.1,5],fixed:[["PL15",[[0,-.78,.6,0],[0,-.78,-3.7,0],...$t(1.56,-1.86,-3.2),...$t(3.36,-1.16,-2.3),...$t(4.65,-1.16,-3.4)]],["PL10",[...$t(7.42,-.62,-4.5),...$t(5.95,-.86,-4)]]]};var Xl=(s,t)=>(t==="SEA"||t==="SEAD")&&Uf[s]?{...pn[s],...Uf[s]}:pn[s],Ts=(s,t)=>({...Xl(s,t),...fe.racks[fe.racks[s+t]?s+t:s]}),wy=new Fe({color:2896932,roughness:.6}),Ty=new ar(.24,2.4,4,10).rotateX(Math.PI/2),Ay=new ar(.28,4.8,4,10).rotateX(Math.PI/2),Ry=new Fe({color:10132632,roughness:.5}),Vl={SRM:"AIM9",LRM:"AIM120",ASM:"AGM84",JSOW:"AGM154",HARM:"AGM88",SHIPSAM:"SHIPSAM",PL15:"PL15",PL10:"PL10"},Cy=new Fe({color:9410200,roughness:.7}),Iy=new Xi(.56,.1,2.3),Py=new Xi(.1,.3,2.6),Ly=new Xi(.1,.13,1.3);function Wl(s,t){if(s==="JSOW"&&t){let e=new ie,i=gi("GLIDEWING");return e.add(gi("AGM154"),i),e.userData.wing=i,e}return Vl[s]?gi(Vl[s]):s==="SSM"?new Xt(Ay,Ry):new Xt(Ty,wy)}var Dy=new Xi(4.4,4.4,1).translate(0,0,.5),Ny=s=>new Ze({uniforms:{burn:{value:0},mil:{value:0},t:{value:0},flat_:{value:0},thin:{value:0}},transparent:!0,depthWrite:!1,side:Ve,blending:Qr,blendSrc:ta,blendDst:ur,vertexShader:"varying vec3 q; varying vec3 e; void main(){ q = position; e = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`precision highp float; uniform float burn, mil, t, flat_, thin; varying vec3 q, e;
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
      float o = 1. - exp(-(outer * .55 + core + hot) * len * mil * mix(.12, 1.15, burn)); col = 1. - exp(-col * 1.15); gl_FragColor = vec4(pow(col, vec3(.80)), o * .82); }`}),Fy=`varying vec3 vO; uniform float uTol; bool inBox(vec4 a, vec4 b) { vec2 q = vO.xy - a.xy; float s = dot(q, a.zw), d = dot(q, vec2(a.w, -a.z)), k = abs(fract((abs(vO.x) + vO.y) / .31) - .5) * .2; return s > 0. && s < abs(b.x) && abs(d) < uTol && vO.z > b.y + k && vO.z < b.z - k; }
`;function Of(s,t,e,i,n){return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`varying vec3 vO;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO = vec3(position.xy, -position.z);`),r.fragmentShader=Fy+e+r.fragmentShader.replace("#include <clipping_planes_fragment>",i+`
#include <clipping_planes_fragment>`)},s.customProgramCacheKey=()=>t,s}var zh=class{constructor(t,e,i,n,r=!1,a="AIR"){this.st=Xl(e,a),this.role=a,this.arm=$i[e]?.[a]?.arm||"ASM",this.world=t,this.kind=e,this.key=e=jn(e),this.g=new ie,this.gear=0,this.nearD=500,this.far=new Xt(i.geo,i.mat),this.g.add(this.far),this.own=r,this.mats=[],this.near=new ie,this.g.add(this.near),this.legs=[],this.doors=[],this.shut=[],this.pit=[],this.skin=[],this.stores={},this.flaps=[],t.scene.add(this.g),this.bays=r&&fe.bays[e]||[],this.bay=0,this.cut={uHole:{value:new ne},uA:{value:[0,1,2,3].map(()=>new ne)},uB:{value:[0,1,2,3].map(()=>new ne)},uN:{value:0},uTol:{value:.3}},n&&this._near(n),this.has=!!n,this.near.visible=!1,this.bays.length&&this._bays();let o=n&&r&&fe.wells[e];if(o&&(this.cut.uTol.value=.13,this.wellN=o.length,this.wellDoors=this._hang(o)),n)for(let[l,c,h]of[[this.st?.rack,Iy,0],[e==="F35"&&this.st.SRM,Py,.11],[this.st?.pad,Ly,0]])for(let u of l||[]){let d=new Xt(c,Cy);d.position.set(u[0],u[1]+h,-u[2]),d.rotation.z=u[3]||0,d.castShadow=!0,this.near.add(d)}if(n&&e==="F18"&&this.setHook(0),this.st?.fixed){this.pods=new ie;for(let[l,c]of this.st.fixed)for(let h of c){let u=gi(l);u.position.set(h[0],h[1],-h[2]),this.pods.add(u)}this.g.add(this.pods),e==="J15"&&(this.wheels=gi("J15GEAR"),this.g.add(this.wheels))}this.plumes=(Ey[e]||[]).map(l=>{let c=new Xt(Dy,Ny(t.q.plume));return c.position.set(l[0],l[1],-l[2]),c.userData.r=l,c.visible=!1,c.renderOrder=42,c.frustumCulled=!1,c.material.uniforms.flat_.value=e==="F22"?1:0,this.g.add(c),c})}_near(t){let e=My[this.key],i={},n=fe.models[this.key].doors||[],r={},a={};for(let o of t){let l=o.mat;this.own&&o.kind!==2&&(l=o.mat.clone(),this.mats.push(l),Of(l,"skin",`uniform vec4 uHole, uA[4], uB[4]; uniform int uN;
`,`for (int i = 0; i < 4; i++) if (i < uN && inBox(uA[i], uB[i])) discard;
if (uHole.w > .5 && length((vO - uHole.xyz) * vec3(1.45, vO.y < uHole.y ? .8 : 1.6, vO.z < uHole.z ? .62 : .60)) < 1.) discard;`,this.cut));let c=new Xt(o.geo,l);c.castShadow=o.kind<2||o.kind===4,c.receiveShadow=o.kind<2;let h=o.leg||"",u=+h.slice(1);if(o.kind===1&&e&&h[0]==="l"){if(!i[u]){let f=e[u?1:0],g=u===2?-1:1,_=new ie,p=Ji(f[0][0]*g,f[0][1],-f[0][2]);_.position.copy(p);let m=Ji(f[1][0],f[1][1]*g,-f[1][2]*g);i[u]={o:_,at:p,ax:m,w:-f[2]*Math.PI/180,turn:f[3]*g*Math.PI/180,off:Ji(f[4][0]*g,f[4][1],-f[4][2]),late:f[5]||0,quick:f[6]||1.3,n:u,clip:this.own?[new fi,new fi]:null},this.near.add(_),this.legs.push(i[u])}let d=i[u];d.clip&&(c.material=o.mat.clone(),c.material.clippingPlanes=d.clip,this.mats.push(c.material)),c.position.copy(d.at).negate(),d.o.add(c)}else if(o.kind===1&&h[0]==="d"){if(!r[u]){let d=n[u],f=new ie;d.axis===2?f.position.set(d.p[0],d.p[1],0):f.position.set(0,d.p[0],-d.p[1]),r[u]={o:f,axis:d.axis,a:d.a*Math.PI/180,ajar:d.ajar,leg:d.leg,at:f.position.clone(),slide:d.slide},this.near.add(f),this.doors.push(r[u])}c.position.copy(r[u].o.position).negate(),r[u].o.add(c)}else if(h[0]==="s"){if(!a[u]){let d=fe.models[this.key].surf[u],f=new ie;f.position.set(d.p[0],d.p[1],-d.p[2]),a[u]={o:f,i:u,ax:Ji(d.a[0],d.a[1],-d.a[2])},this.near.add(f),this.flaps.push(a[u])}c.position.copy(a[u].o.position).negate(),a[u].o.add(c)}else this.near.add(c),o.kind===1&&(c.userData.gear=h==="t"?2:1,this.shut.push(c)),o.kind===4&&(c.userData.gear=0,this.shut.push(c)),o.kind===5?this.pit.push(c):o.kind!==2?this.skin.push(c):this.glass=c}}_bays(){this.boxes=new ie,this.near.add(this.boxes);for(let e of this.bays)this.boxes.add(gi(`BAY:${this.key}:${e.name}`));this.bayDoors=this._hang(this.bays);let t=Ts(this.key,this.role);this.rack={};for(let e of["SRM","LRM","ASM"])t[e]&&!(this.key==="F35"&&e==="SRM")&&(this.rack[e]=t[e].map(i=>{let n=Wl(e==="ASM"?this.arm:e);return n.position.set(i[0],i[1],-i[2]),this.near.add(n),n}))}_hang(t){let e=[],i=this.skin.filter(r=>r.userData.gear===void 0||r.userData.gear===0),n=Ji();return t.forEach((r,a)=>{this.cut.uA.value[a].fromArray(r.cut,0),this.cut.uB.value[a].fromArray(r.cut,4);for(let o of r.doors){let l=new ie;l.position.set(o[0],o[1],0);let c={uDA:{value:new ne(...o.slice(0,4))},uDB:{value:new ne(...o.slice(4))},uTol:this.cut.uTol};for(let u of i){let d=u.geometry.attributes.position,f=u.geometry.index.array,g=[],_=w=>(n.fromBufferAttribute(d,w),n);for(let w=0;w<f.length;w+=3){let E=9,T=-9,v=9,x=-9,b=99,C=-99;for(let F=0;F<3;F++)_(f[w+F]),E=Math.min(E,n.x),T=Math.max(T,n.x),v=Math.min(v,n.y),x=Math.max(x,n.y),b=Math.min(b,-n.z),C=Math.max(C,-n.z);let R=o[0]+o[2]*o[4],D=o[1]+o[3]*o[4];T>Math.min(o[0],R)-.1&&E<Math.max(o[0],R)+.1&&x>Math.min(o[1],D)-.3&&v<Math.max(o[1],D)+.3&&C>o[5]&&b<o[6]&&g.push(f[w],f[w+1],f[w+2])}if(!g.length)continue;let p=new Ge;for(let w in u.geometry.attributes)p.setAttribute(w,u.geometry.attributes[w]);p.setIndex(g);let m=u.material.clone();m.side=Ce,this.mats.push(m),Of(m,"door",`uniform vec4 uDA, uDB;
`,"if (!inBox(uDA, uDB)) discard;",c);let y=new Xt(p,m);y.position.copy(l.position).negate(),l.add(y)}let h=Ji(o[3],-o[2],0).multiplyScalar(Math.sign(o[2]));e.push({o:l,w:o[7]*Math.sign(o[2]*h.y-o[3]*h.x)}),this.near.add(l)}}),e}setBay(t,e,i){if(!this.bayDoors)return;this.bay=t;let n=t*t*(3-2*t),r=t>.002;this.cut.uN.value=r?this.bays.length:0,this.boxes.visible=r;for(let a of this.bayDoors)a.o.visible=r,a.o.rotation.z=a.w*n;for(let a in this.rack)this.rack[a].forEach((o,l)=>o.visible=r&&(l<e[a]||!!i?.has(a+l)))}setHook(t,e=9){let i=by[this.key];if(!i)return null;this.hook||(this.hook=gi("HOOK"),this.hook.position.set(i[0],i[1],-i[2]),this.g.add(this.hook));let n=this.key==="F18";this.hook.visible=n||t>.01;let r=Math.min(e,((n?-7:4)+(n?55:44)*t*t*(3-2*t))/57.3);return this.hook.rotation.x=r,Ji(i[0],i[1]-Math.sin(r)*2.6,-i[2]+Math.cos(r)*2.6)}setGear(t){let e=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),i=e((.86-t)/.54),n=e((.32-t)/.3),r=e((1-t)/.12),a=t<.003;for(let o of this.legs)if(o.o.quaternion.setFromAxisAngle(o.ax,o.w*i),o.turn&&o.o.quaternion.multiply(Uy.setFromAxisAngle(Oy,-o.turn*Math.min(1,i*o.quick))),o.o.position.copy(o.at).addScaledVector(o.off,o.late?e((i-o.late)/(1-o.late)):i),o.o.visible=t>.14,o.clip){let l=Sy[this.key],c=Math.sign(o.at.x);o.clip[0].set(By,l[o.n?1:0]).applyMatrix4(this.g.matrixWorld),o.clip[1].set(kh.set(-(c||1),0,0),(o.n?l[2]:9)+(1-i)*4).applyMatrix4(this.g.matrixWorld)}for(let o of this.doors){let l=o.leg?i:o.ajar?r*(1-n):n;o.axis===2?o.o.rotation.z=o.a*l:o.o.rotation.x=-o.a*l,o.slide&&o.o.position.set(o.at.x+o.slide[0]*n,o.at.y+o.slide[1]*n,o.at.z-o.slide[2]*n),o.o.visible=!a&&!(o.leg&&t<.14)}if(this.wellDoors){let o=e((t-.02)/.3),l=o>.001;this.cut.uN.value=l?this.wellN:0;for(let c of this.wellDoors)c.o.visible=l,c.o.rotation.z=c.w*o}for(let o of this.shut)o.visible=o.userData.gear===2?t>=.3:o.userData.gear?!a:a}setStores(t,e){let i=this.st;if(i)for(let n of["SRM","LRM","ASM"]){if(!i[n]||i.inside&&!(this.key==="F35"&&n==="SRM"))continue;(this.stores[n]??=i[n].map(a=>{let o=Wl(n==="ASM"?this.arm:n);return o.position.set(a[0],a[1],-a[2]),o.rotation.z=a[3]||0,this.near.add(o),o})).forEach((a,o)=>a.visible=o<t[n]||!!e?.has(n+o))}}update(t,e,{gear:i=0,burn:n=0,thr:r=0,inside:a=!1,eye:o=null,surf:l=null}={}){this.g.position.copy(t),this.g.quaternion.copy(e);let c=t.distanceTo(this.world.cam.position),h=this.has&&(c<this.nearD||a);if(this.pods&&(this.pods.visible=c<1600),this.wheels&&(this.wheels.visible=i>.5),this.near.visible=h,this.far.visible=!h,h){this.g.updateMatrixWorld(),this.setGear(i);for(let _ of this.pit)_.visible=!a&&c<60;if(this.glass&&(this.glass.visible=!a),this.own){let _=this.cut.uHole.value;a&&o?_.set(o[0],o[1],o[2],1):_.w=0}}if(l&&h)for(let _ of this.flaps)_.o.quaternion.setFromAxisAngle(_.ax,-l[_.i]/57.3);let u=Math.max(n,r),d=u>.05&&c<(n>.03?5e3:300)&&!a,f=this.world,g=1-Math.exp(-Math.max(0,t.y)/9e3);for(let _ of this.plumes){if(_.visible=d,!d)continue;let p=_.userData.r,m=_.material.uniforms,y=Math.sqrt(p[3]*p[4]),w=l&&this.key==="F22"?-(p[0]>0?l[10]+l[12]:l[11]+l[13])/114.6:0;if(_.rotation.x=-w,_.position.set(p[0],p[1]+Math.sin(w)*.9,-p[2]),_.scale.set(p[3],p[4],(5+10*n)*y*1.8*(.45+.55*u)*(1+.5*g)),m.burn.value=n,m.mil.value=u,m.thin.value=g,m.t.value=f.uni.uTime.value,n>.03){kh.set(p[0],p[1],-p[2]+.1).applyQuaternion(e).add(t);let E=n*(.9+.1*Math.sin(m.t.value*71));f.glow(kh,y*2.3,1.1*E,.55*E,.2*E,1.4)}}}dispose(){this.world.scene.remove(this.g);for(let t of this.plumes)t.material.dispose();for(let t of this.mats)t.dispose()}},Uy=new he,kh=Ji(),Oy=Ji(0,1,0),By=Ji(0,-1,0);var ky={DESTROYER:34e3,FRIGATE:27e3},zy=28,Gh=.35,Hy=9,Bf=5,Gy=(s,t,e)=>{if(s<=t[0])return e[0];for(let i=1;i<t.length;i++)if(s<t[i])return e[i-1]+(e[i]-e[i-1])*(s-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},ql=(s,t=0)=>(s.key==="F35"?.42+(s.n.srm>0?.03:0)+.3*t:.86+.014*Math.min(10,s.n.lrm+2*s.n.asm))*(s.ab?1.06:1);function Vy(s,t,e){let i=Math.max(1,t.pos.y),n=(ky[s.key]||3e4)*ql(t,e)*Gy(i,[25,60,150,450],[.22,.34,.62,1]);return Math.min(n,4120*(Math.sqrt(zy)+Math.sqrt(i)))}var As=class{constructor(){this.reset()}reset(){this.k=this.held=this.jam=0}get state(){return this.k>=1?"LOCK":this.k>=Gh?"TRACK":"SEARCH"}get ready(){return this.held>=1.6}update(t,e,i,n,r,a,o){if(this.jam=Math.max(0,this.jam-t),!n)return this.reset(),this.state;let l=i.pos.distanceTo(e.pos),c=Vy(e,i,o),h=i.speed>120&&Math.abs((i.pos.x-e.pos.x)*i.vd.x+(i.pos.y-e.pos.y)*i.vd.y+(i.pos.z-e.pos.z)*i.vd.z)/(l||1)<.3;if(h&&this.k>=Gh&&!this.jam&&r.some(u=>u.chaff&&u.life>0&&u.pos.distanceTo(i.pos)<420)&&(this.jam=5,this.k=Math.min(this.k,Gh/2)),l<c&&!this.jam){let u=(.45+1.1*(1-l/c))/Hy*(h?.45:1),d=l<a*1.12?1:.92;this.k=this.k<=d?Math.min(d,this.k+u*t):Math.max(d,this.k-t/Bf)}else this.k=it(this.k-t/Bf,0,1);return this.held=this.k>=1?this.held+t:0,this.state}};var Be=s=>(s=it(s,0,1),s*s*(3-2*s)),Dn=.5144,Wy=s=>Math.atan2(Math.sin(s),Math.cos(s)),is=s=>[Math.sin(s),Math.cos(s)];function Vh(s,t,e,i,n,r){let a=null,o=(w,E,T)=>[w[0]+T*n*Math.cos(E),w[1]-T*n*Math.sin(E)];for(let w of[1,-1])for(let E of[1,-1]){let T=o(s,t,w),v=o(e,i,E),x=v[0]-T[0],b=v[1]-T[1],C=Math.hypot(x,b),R=Math.atan2(x,b),D;if(w===E){if(C<1e-6)continue;D=R}else{if(C<2*n)continue;D=R+w*Math.asin(2*n/C)}let F=G=>(G%6.283185307+6.283185307)%6.283185307,L=F(w*(D-t)),B=F(E*(i-D)),W=w===E?C:Math.sqrt(C*C-4*n*n),Z=n*(L+B)+W;(!a||Z<a.T)&&(a={T:Z,s1:w,s2:E,d1:L,d2:B,L:W,h:D})}let{s1:l,s2:c,d1:h,d2:u,L:d,h:f}=a,g=[],_=(w,E,T,v)=>{let x=o(w,E,T),b=Math.max(1,Math.ceil(v*n/r));for(let C=0;C<=b;C++){let R=E+T*v*C/b;g.push([x[0]-T*n*Math.cos(R),x[1]+T*n*Math.sin(R)])}return g[g.length-1]},p=_(s,t,l,h),m=is(f),y=Math.max(1,Math.ceil(d/r));for(let w=1;w<=y;w++)g.push([p[0]+m[0]*d*w/y,p[1]+m[1]*d*w/y]);return _(g[g.length-1],f,c,u),g}function kf(s,t){let e=[s[0]];for(let i=1;i<s.length-1;i++){let n=s[i],r=[s[i-1][0]-n[0],s[i-1][1]-n[1]],a=[s[i+1][0]-n[0],s[i+1][1]-n[1]],o=Math.hypot(...r),l=Math.hypot(...a),c=Math.min(t,o*.5,l*.5),h=[n[0]+r[0]/o*c,n[1]+r[1]/o*c],u=[n[0]+a[0]/l*c,n[1]+a[1]/l*c];for(let d=0;d<=12;d++){let f=d/12;e.push([0,1].map(g=>(1-f)**2*h[g]+2*f*(1-f)*n[g]+f*f*u[g]))}}return e.push(s[s.length-1]),e}var wa=class{constructor(t){this.P=t.filter((i,n)=>!n||Math.hypot(i[0]-t[n-1][0],i[1]-t[n-1][1])>.001),this.s=[0];let e=[];for(let i=1;i<this.P.length;i++){let n=this.P[i-1],r=this.P[i];this.s.push(this.s[i-1]+Math.hypot(r[0]-n[0],r[1]-n[1]));let a=Math.atan2(r[0]-n[0],r[1]-n[1]);e.length&&(a=e[e.length-1]+Wy(a-e[e.length-1])),e.push(a)}this.len=this.s[this.s.length-1],this.h=this.P.map((i,n)=>n===0?e[0]:n===e.length?e[n-1]:(e[n-1]+e[n])/2)}_at(t){t=it(t,0,this.len);let e=0,i=this.s.length-1;for(;i-e>1;){let n=e+i>>1;this.s[n]<=t?e=n:i=n}return[e,(t-this.s[e])/Math.max(1e-6,this.s[i]-this.s[e])]}pos(t){let[e,i]=this._at(t),n=this.P[e],r=this.P[e+1];return[n[0]+(r[0]-n[0])*i,n[1]+(r[1]-n[1])*i]}chi(t){let[e,i]=this._at(t);return this.h[e]+(this.h[e+1]-this.h[e])*i}bend(t,e){let i=Math.max(0,t-e),n=Math.min(this.len,t+e);return(this.chi(n)-this.chi(i))/Math.max(1,n-i)}},Wh={base(s){return{name:"\u57FA\u5730",ship:!1,y:s+.42,chi:0,glide:3/57.3,final:3400,touch:[0,-800],spot:[-292,-100],spotChi:-Math.PI/2,launch:[0,205],launchChi:0}},ship(){let s=fe.lane,t=s.angle,e=(r,a)=>[r*Math.cos(t)+a*Math.sin(t)+s.origin[0],-r*Math.sin(t)+a*Math.cos(t)+s.origin[1]],[i,n]=s.cat;return{name:"\u822A\u6BCD",ship:!0,y:s.deck+.05,chi:t,glide:3.5/57.3,final:3300,touch:e(0,-44),wire:-38,at:e,spot:[-6,66],spotChi:0,launch:i,launchChi:Math.atan2(n[0]-i[0],n[1]-i[1]),run:Math.hypot(n[0]-i[0],n[1]-i[1]),lane:r=>{let a=r.x-s.origin[0],o=-r.z-s.origin[1];return[a*Math.cos(t)-o*Math.sin(t),a*Math.sin(t)+o*Math.cos(t)]}}}},Xy={TRANSIT:"\u8FD4\u822A",FINAL:"\u9032\u5834",ROLL:"\u8457\u9678",IN:"\u6ED1\u884C",REARM:"\u639B\u5F48",OUT:"\u6ED1\u884C",LINE:"\u5C31\u4F4D",TAKEOFF:"\u8D77\u98DB",GUIDE:"\u624B\u52D5\u9032\u5834",READY:"\u7B49\u5F85\u8D77\u98DB"},Ta=class{constructor(t){this.G=t,this.phase=null,this.auto=!0,this.hook=0,this.fresh=null}get site(){return this.G.site}get label(){return Xy[this.phase]||""}get flying(){return this.phase==="TRANSIT"||this.phase==="FINAL"||this.phase==="TAKEOFF"}get ground(){return["ROLL","IN","REARM","OUT","LINE","READY"].includes(this.phase)}get computer(){return this.phase&&this.phase!=="GUIDE"&&this.phase!=="READY"}get safe(){return this.ground||this.phase==="TRANSIT"||this.phase==="TAKEOFF"||this.phase==="FINAL"&&this.left<3e3||this.phase==="GUIDE"&&this.g&&this.g.along<3500&&Math.abs(this.g.side)<300&&this.G.player.speed<260}set(t){this.phase=t,this.t=0,this.G.onPhase?.(t)}gear(){let t=this.G.player;return this.ground?1:this.phase==="FINAL"?this.left<this.site.final-500?1:0:this.phase==="TAKEOFF"?t.pos.y-3-this.site.y<8?1:0:this.phase==="GUIDE"&&this.g&&this.g.along<5200&&(this.g.along>-400||!this.site.ship&&this.g.along>-1800&&t.pos.y-this.site.y<60)?1:0}start(t){let e=this.G,i=e.player,n=this.site;if(this.auto=t,i.abCmd=!1,!t){this.set("GUIDE"),e.say("\u8DDF\u8457\u7DA0\u8272\u65B9\u6846\u9032\u5834\uFF0C\u6CB9\u9580\u6536\u5230 150 \u7BC0\u9644\u8FD1");return}let r=Math.atan2(i.vd.x,-i.vd.z),a=is(n.chi),o=[n.touch[0]-a[0]*n.final,n.touch[1]-a[1]*n.final],l=this.track=new wa(Vh([i.pos.x,-i.pos.z],r,o,n.chi,2300,25)),c=this.hn=Math.ceil(l.len/100)+1,h=[],u=n.y+3+(n.final-(n.ship?0:130))*Math.tan(n.glide);for(let g=0;g<c;g++){let _=g*l.len/(c-1),p=l.pos(_),m=Be(_/l.len),y=i.pos.y*(1-m)+u*m,w=Be((l.len-_)/3500);h.push(Math.max(y,(e.world.height(p[0],-p[1])+320)*w+u*(1-w)*(w<1?1:0)))}h[c-1]=u;let d=l.len/(c-1),f=.28*d;for(let g=c-2;g>=0;g--)h[g]=Math.max(h[g],h[g+1]-f*2);for(let g=0;g<6;g++)for(let _=1;_<c-1;_++)h[_]=Math.max(h[_],(h[_-1]+h[_+1])/2*.5+h[_]*.5);h[0]=i.pos.y,this.H=h,this.s=0,this.v=i.speed*i.scale,this.bank=0,this.y0=i.pos.y,this.gam=i.vd.y,this.set("TRANSIT"),e.say(`\u96FB\u8166\u64CD\u63A7\uFF0C\u8FD4\u56DE${n.name}`)}height(t){let e=it(t/this.track.len,0,1)*(this.hn-1),i=Math.min(this.hn-2,e|0);return this.H[i]+(this.H[i+1]-this.H[i])*(e-i)}cancel(){if(this.phase==="GUIDE"){this.set(null);return}return this.phase!=="TRANSIT"&&this.phase!=="FINAL"?!1:(this.release("\u8FD4\u822A\u53D6\u6D88\uFF0C\u7531\u4F60\u64CD\u63A7"),!0)}release(t){let e=this.G.player;e.speed=Math.max(this.phase==="FINAL"?170:240,e.speed),e.scale=this.v/e.speed>.8?1:it(this.v/e.speed,Dn,1),e.thr=.8,this.G.setThrottle(.8),this.set(null),this.G.say(t)}skip(){if(this.phase==="TRANSIT")this.s=Math.max(this.s,this.track.len-900),this.v=130;else if(this.phase==="IN"||this.phase==="OUT")this.s=Math.max(this.s,this.track.len-12);else if(this.phase==="REARM")this.t=Math.max(this.t,this.total-.8);else return;this.G.cut=.35}pose(t,e,i,n,r,a,o){let l=this.G.player,c=this.phase==="LINE"?Be(2-this.t):0;o>0&&(l.stick=c?[Math.sin(this.t*4)*c,Math.sin(this.t*5.3)*c,Math.sin(this.t*3.1)*c]:this.ground?[this.nose>.01&&this.phase==="READY"?.5:0,0,0]:[it((r-(this.p1??r))/o*6,-1,1),it((a-(this.b1??a))/o*1.4,-1,1),0]),this.p1=r,this.b1=a,l.pos.set(t,i,-e);let h=new Je(r,-n,-a,"YXZ");l.q.setFromEuler(h),l.axes();let u=is(n);l.vd.set(u[0]*Math.cos(this.gam||0),Math.sin(this.gam||0),-u[1]*Math.cos(this.gam||0)),l.speed=Math.max(0,this.v/Dn),l.scale=Dn,l.gf=1,l.aoa=0,l.black=0,l.pr=l.rr=l.yr=l.path=0,l.lim="",l.stalled=!1,l.tr=0,l.tv=this.phase==="LINE"?Math.sin(this.t*4)*.3*Be(2-this.t):0}update(t){if(!this.phase)return!1;let e=this.G,i=e.player,n=this.site;this.t+=t;let r=is(n.chi);if(this.hook+=((n.ship&&(this.phase==="FINAL"||this.phase==="GUIDE"&&this.g?.along<4e3||this.phase==="ROLL"&&this.t<4)?1:0)-this.hook)*Math.min(1,t*1.5),this.phase==="GUIDE")return this.g=this.guide(),this.g.along<-1500&&this.g.along>-6e3&&!this.warned&&(this.warned=1,e.say("\u91CD\u98DB\uFF1A\u7E5E\u4E00\u5708\u518D\u9032\u5834")),this.g.along>2e3&&(this.warned=0),!1;if(this.phase==="TRANSIT"){let a=this.track,o=a.len-this.s,l=i.c.vref*Dn,c=Math.min(470,Math.sqrt(l*l*1.1+26*Math.max(0,o-200)));this.v+=it(c-this.v,-26*t,18*t),this.s+=this.v*t,i.burn*=.9;let h=a.pos(this.s),u=a.bend(this.s+this.v*.5,90),d=this.height(this.s),f=Math.exp(-this.t*.8),g=d,_=Math.atan2(this.height(this.s+60)-this.height(this.s-60),120),p=it(Math.atan(u*this.v*this.v/9.81),-1.05,1.05);return this.bank+=(p-this.bank)*Math.min(1,1.6*t),this.gam+=(_-this.gam)*Math.min(1,1.5*t),this.pose(h[0],h[1],g,a.chi(this.s),this.gam+.035+.05*(1-it(this.v/200,0,1))+f*0,this.bank,t),this.s>=a.len&&(this.left=n.final-(this.s-a.len),this.set("FINAL"),e.say(n.ship?"\u9032\u5834\uFF0C\u5C3E\u9264\u653E\u4E0B":"\u9032\u5834\uFF0C\u8D77\u843D\u67B6\u653E\u4E0B")),!0}if(this.phase==="FINAL"){let a=i.c.vref*Dn;this.v+=it(a-this.v,-9*t,3*t),this.left-=this.v*t;let o=Math.max(0,this.left),l=n.ship?0:Be(1-o/260),c=Math.tan(n.glide),h=n.y+3+o*c;n.ship||(h=n.y+3+(o>260?(o-130)*c:c*o*o/520)),this.bank*=1-Math.min(1,2*t),this.gam=-n.glide*(1-l);let u=Math.sin(this.t*.9)*.012*it(o/800,0,1);return this.pose(n.touch[0]-r[0]*this.left,n.touch[1]-r[1]*this.left,h,n.chi,.065+l*.06+(n.ship?.04:0),this.bank+u,t),this.left<=0&&this.touch(),!0}if(this.phase==="ROLL"){if(n.ship){this.v=Math.max(0,this.v-this.dec*t),this.s+=this.v*t;let c=.1*Math.exp(-this.t*3);return this.pose(this.p0[0]+r[0]*this.s,this.p0[1]+r[1]*this.s,n.y+3,n.chi,c-.02*Be(this.v/40),0,t),this.v<=0&&this.t>3.2&&this.taxiIn(),!0}this.v=Math.max(18,this.v-(this.t>1.2?this.dec:1)*t),this.s+=this.v*t;let a=Be(this.s/260),o=[this.p0[0]*(1-a)+n.touch[0]*a,this.p0[1]+this.s];return this.pose(o[0],o[1],n.y+3,n.chi,.12*(1-Be((this.t-.8)/2)),0,t),(this.v<=18.1||o[1]>this.exit-75)&&this.taxiIn(),!0}if(this.phase==="IN"||this.phase==="OUT"){let a=this.track,o=n.ship?2:6,c=n.ship?4.5:25;for(let u=0;u<14;u++){let d=u*(n.ship?1:8),f=Math.abs(a.bend(this.s+d,o)),g=n.ship?3:3.4;c=Math.min(c,Math.sqrt(g/Math.max(f,1e-4)+2*2.2*d))}c=Math.min(c,Math.sqrt(2*1.6*Math.max(0,a.len-this.s)+.04)),this.v+=it(c-this.v,-4*t,2.2*t),this.s+=this.v*t;let h=a.pos(this.s);return this.gam=0,this.pose(h[0],h[1],n.y+3,a.chi(this.s),0,it(-a.bend(this.s,o)*this.v*this.v*.006,-.03,.03),t),this.s>=a.len-.15&&(this.v=0,this.phase==="IN"?this.rearm():(this.set("LINE"),e.say(n.ship?"\u5F48\u5C04\u5668\u5C31\u4F4D":"\u5C0D\u6B63\u8DD1\u9053"))),!0}if(this.phase==="REARM")return this._crew(t),this.t>=this.total&&(this.fresh=null,e.refill(),this.taxiOut()),!0;if(this.phase==="LINE")return i.thr=1,this.auto&&this.t>(n.ship?1.9:1)&&(i.burn+=(1-i.burn)*Math.min(1,4*t)),this.t>(n.ship?3.2:2)&&(this.auto?(this.s=0,this.v=0,this.set("TAKEOFF"),e.audio.play("burner_light",.8)):this.ready()),!0;if(this.phase==="TAKEOFF")return this._takeoff(t),!0;if(this.phase==="READY")return this._ready(t)}ready(){let t=this.site,e=this.G.player;this.s=0,this.v=0,this.gam=0,this.nose=0,this.set("READY"),this.G.setThrottle(0),e.thr=0,this.pose(t.launch[0],t.launch[1],t.y+3,t.launchChi,0,0,0),e.gear=1}_ready(t){let e=this.site,i=this.G,n=i.player,r=n.thr>=.85||n.abCmd,a=n.c.vrot*Dn;e.ship&&(r&&!this.fired?(this.wait=(this.wait||0)+t,this.wait>.8&&(this.fired=!0,i.audio.play("burner_light",1),i.say("\u5F48\u5C04\uFF01"))):this.fired||(this.wait=0)),(e.ship?this.fired:n.thr>.05||this.v>0)&&(this.v+=(e.ship?a*a*1.12/(2*e.run):n.roll0())*t),this.v=Math.max(0,this.v),this.s+=this.v*t,this.v>a*.94&&(this.nose=it(this.nose+(i.input.y>.1||this.v>a*1.12||e.ship&&this.s>e.run-12?.16:-.1)*t,0,.2));let o=is(e.launchChi);return this.pose(e.launch[0]+o[0]*this.s,e.launch[1]+o[1]*this.s,e.y+3,e.launchChi,this.nose,0,t),n.burn+=((r?1:0)-n.burn)*Math.min(1,4*t),!e.ship&&this.s>1240-e.launch[1]+120?(i.playerDown("\u885D\u51FA\u8DD1\u9053"),!0):((this.nose>.1&&this.v>=a*1.02||e.ship&&this.s>e.run+3)&&(this.fired=!1,this.wait=0,n.vd.set(n.f.x,.035,n.f.z).normalize(),n.speed=this.v/Dn,n.scale=Dn,n.path=0,this.set(null),i.airborne()),!0)}_takeoff(t){let e=this.site,i=this.G,n=i.player,r=n.c.vrot*Dn,a=is(e.launchChi);n.burn+=(1-n.burn)*Math.min(1,4*t);let o=this.air||0;this.v+=(e.ship&&this.s<e.run?r*r*1.1/(2*e.run):o?7:(n.thr=1,n.abCmd=!0,n.roll0()))*t,this.s+=this.v*t,!this.air&&(e.ship?this.s>e.run:this.v>r*1.05)&&(this.air=.001,this.alt=0,this.gam=0);let l=e.ship?Be((this.s-e.run+6)/60):Be((this.v/r-.93)/.16);this.air?(this.air+=t,this.gam+=((e.ship?.13:.16)-this.gam)*Math.min(1,t*.9),this.alt+=this.v*Math.sin(this.gam)*t,e.ship&&this.air<1.2&&(this.alt-=1.2*t)):this.gam=0,this.pose(e.launch[0]+a[0]*this.s,e.launch[1]+a[1]*this.s,e.y+3+(this.alt||0),e.launchChi,l*.19,0,t),this.alt>170&&(this.air=0,this.alt=0,n.speed=Math.max(260,n.speed),n.scale=this.v/n.speed,this.G.setThrottle(1),this.set(null),i.airborne())}touch(){let t=this.G,e=t.player,i=this.site,n=[e.pos.x,-e.pos.z];this.p0=n,this.s=0,this.phase==="GUIDE"&&(this.v=e.speed*e.scale),this.gam=0,t.audio.play("tyre",1);for(let r=0;r<10;r++)t.world.puff(U(e.pos.x+(r&1?1.6:-1.6),i.y+.3,e.pos.z+2),U((Math.random()-.5)*6,2,8),1.6,[.8,.8,.8],.5,.5,3.5);i.ship?(this.dec=this.v*this.v/172,t.say("\u9264\u4F4F\u6514\u963B\u7D22")):(this.exit=[-520,120,700,1188].find(r=>r-80-n[1]>60&&(this.v**2-324)/(2*(r-80-n[1]))<5.2)??1188,this.dec=Math.min(8,Math.max(2.5,(this.v**2-324)/(2*Math.max(80,this.exit-80-n[1])))),t.say("\u8457\u9678")),e.thr=0,this.set("ROLL")}taxiIn(){let t=this.G.player,e=this.site,i=[t.pos.x,-t.pos.z];this.track=new wa(e.ship?Vh(i,e.chi,e.spot,e.spotChi,9.5,1):kf([i,[0,this.exit],[-180,this.exit],[-180,e.spot[1]],e.spot],42)),this.s=0,this.set("IN")}taxiOut(){let t=this.site,[e,i]=t.spot;this.track=new wa(t.ship?Vh(t.spot,t.spotChi,t.launch,t.launchChi,9,.7):kf([[e,i],[e-38,i],[e-38,i-36],[-180,i-36],[-180,120],[0,120],[0,205]],24)),this.s=0,this.v=0,this.set("OUT")}rearm(){let t=this.G,e=t.player,i=this.site,n=Ts(e.key,t.role),r={1:[],"-1":[]};this.set("REARM"),t.say("\u5730\u52E4\u639B\u5F48\u3001\u52A0\u6CB9\u4E2D"),this.fresh=new Set,this.had={SRM:e.n.srm,LRM:e.n.lrm,ASM:e.n.asm};for(let l of["SRM","LRM","ASM"])for(let c=this.had[l];c<Math.min(e.max[l.toLowerCase()],(n[l]||[]).length);c++)r[n[l][c][0]>=0?1:-1].push({k:l,i:c,p:n[l][c],mesh:Vl[l==="ASM"?e.arm:l]});let a=Math.max(r[1].length,r[-1].length),o=it(20/Math.max(1,a),2.3,4.2);this.work={jobs:r,cycle:o,total:Math.max(9,3+a*o+3.2),z:{1:0,"-1":0}},this.total=this.work.total,this.from={gun:e.n.gun,flare:e.n.flare,chaff:e.n.chaff,hp:e.hp}}_crew(){let t=this.G,e=t.player,i=this.work,n=it((this.t-2)/Math.max(1,i.total-5),0,1);for(let r of["gun","flare","chaff"])e.n[r]=Math.round(this.from[r]+(e.max[r]-this.from[r])*n);e.hp=Math.max(e.hp,this.from.hp+(e.maxHp-this.from.hp)*n);for(let r of[1,-1])i.jobs[r].forEach((a,o)=>{!a.done&&this.t-2>=(o+.66)*i.cycle&&(a.done=!0,this.fresh.add(a.k+a.i),e.n[a.k.toLowerCase()]++,t.audio.play("reload",.6),t.say(`${{SRM:"AIM-9X",LRM:"AIM-120",ASM:Ke[e.arm]}[a.k]} \u639B\u8F09\u5B8C\u6210`))})}guide(){let t=this.site,e=this.G.player.pos,i=is(t.chi),n=e.x-t.touch[0],r=-e.z-t.touch[1],a=-(n*i[0]+r*i[1]);return{along:a,side:n*i[1]-r*i[0],high:e.y-3-t.y-a*Math.tan(t.glide)}}gates(){let t=this.site,e=is(t.chi),i=[];for(let n=700;n<=6500;n+=640){let r=24+n*.016;i.push({p:U(t.touch[0]-e[0]*n,t.y+3+n*Math.tan(t.glide),-(t.touch[1]-e[1]*n)),w:r,d:n})}return{o:i,r:U(e[1],0,e[0])}}};var qy=["stabR","stabL","ailR","ailL","flapR","flapL","lefR","lefL","rudR","rudL","nozUR","nozUL","nozLR","nozLL"],zf=qy.map(s=>({st:90,ai:110,fl:60,le:40,ru:110,no:60})[s.slice(0,2)]),Yy={F22:[22,.55],F16:[20,1],F15:[30,0],F35:[28,.6],F18:[32,.4,!0]};function Hf(s,t,e){let[i,n,r]=s.stick||[0,0,0],a=e?1:it(Math.sqrt(9300/Math.max(1,s.qd||9300)),.42,1),o=s.aoa||0,[l,c,h]=Yy[s.key==="EA18G"?"F18":s.key],u=s.gear,d=l*u,f=-20*a*i-(e?0:it(o*.12,-2,4)),g=7*a*n,_=24*a*n,p=d*.45,m=e?2*u:it(Math.max(12*u,1.25*o),0,25),y=26*a*r+(e?0:5*a*n),w=h&&u>.5?12*u:0,E=[f-g,f+g,p-_,p+_,d-_*c,d+_*c,m,m,y-w,y+w,0,0,0,0];if(s.c.tvc){let v=it(-(s.tv||0)*57.3-7*a*i,-20,20),x=6*a*n,b=s.ab?3:-2;E[10]=v-x-b,E[11]=v+x-b,E[12]=v-x+b,E[13]=v+x+b}let T=s.surf??=E.slice();for(let v=0;v<14;v++)T[v]+=it(it(E[v],-32,40)-T[v],-zf[v]*t,zf[v]*t);return T}var $y=U(),Jy=U(),Xh=s=>(Math.random()-.5)*2*s,Yl=class{constructor(t){this.world=t,this.g=new ie,t.scene.add(this.g),this.pool={},this.jbd=0}begin(){for(let t in this.pool)this.pool[t].n=0}end(){for(let t in this.pool)this.pool[t].forEach((e,i)=>e.visible=i<this.pool[t].n)}dispose(){this.world.scene.remove(this.g)}at(t,e,i,n,r=U()){let a=Math.cos(t.chi),o=Math.sin(t.chi);return r.set(t.x+e*a+n*o,t.y+i,-(t.n-e*o+n*a))}put(t,e,i,n,r,a=0,o=0){let l=this.pool[t]??=Object.assign([],{n:0}),c=l[l.n++];return c||(c=gi(t),l.push(c),this.g.add(c)),this.at(e,i,n,r,c.position),c.rotation.set(o,-(e.chi+a),0,"YXZ"),c}hose(t,e,i=.045){let n=this.pool.hose??=Object.assign([],{n:0}),r=n[n.n++];r||(r=new Xt(new ms(1,1,1,7).rotateX(Math.PI/2),new Fe({color:1513498,roughness:.7})),r.castShadow=!0,n.push(r),this.g.add(r)),r.position.copy(t).add(e).multiplyScalar(.5),r.scale.set(i,i,t.distanceTo(e)),r.lookAt(e)}marshal(t,e,i){this.put("CREW:yellow:"+(e<3?"up":(i*2.4|0)%2?"wave":"up2"),t,0,0,15.5,Math.PI)}rearm(t,e,i,n){let r=i-2,a=Be((i-(e.total-2.6))/2.4),o=n?"red":"olive",l=n?9.6:11.6;for(let c of[1,-1]){let h=e.jobs[c],u=r>=0?r/e.cycle|0:0,d=r>=0?r/e.cycle%1:0,f=r>=0?h[u]:null,g=l,_=1,p=e.z[c],m=0,y=0;if(this.put("TRAILER",t,c*(n?13.2:15.8),0,-1.5),f){g=Math.abs(f.p[0]),_=f.p[1]+3;let R=u?h[u-1].p[2]:f.p[2];m=d<.8?Be(d/.34):1-Be((d-.8)/.2),y=d<.7?Be((d-.34)/.26):1-Be((d-.7)/.12),p=d<.34?R+(f.p[2]-R)*m:f.p[2],e.z[c]=p}let w=l+(g-l)*m,E=.92+(_-.19-.92)*y,T=Math.asin(it((E-.8)/2.45,-.5,.62)),v=-c*Math.PI/2,x=w+2.7+5*a;this.put("LOADER",t,c*x,0,p,v),this.put("LARM",t,c*(x-.25),.8,p,v,T);let b=c*(x-.25-2.45*Math.cos(T)),C=.8+2.45*Math.sin(T);this.put("LTABLE",t,b,C,p),f&&d<.66&&this.put(f.mesh,t,b,C+({AGM84:.27,AGM154:.32}[f.mesh]||.19),p),this.put(`CREW:${o}:${y>.5?"work":"stand"}`,t,c*(Math.max(g,1.2)+.9+2.6*(1-y)+6*a),0,p+1.9,v),this.put(`CREW:${o}:stand`,t,c*((n?11:13.6)+2*a),0,-3.6,v+.4)}if(this.put("CREW:yellow:stand",t,1.6+5*a,0,12.6,Math.PI),this.put(`CREW:${n?"brown":"olive"}:${i<e.total-3?"work":"stand"}`,t,-2.6-4*a,0,-4.4,Math.PI/2),n||this.put("TRUCK",t,-8.5,0,-14,70/57.3),a<.5&&i>.8){let c=[n?[-12,.1,-9]:[-6.8,.8,-11.6],[-3.6,.07,-6.2],[-2.3,.1,-4],[-1.7,1.35,-3.4]].map(h=>this.at(t,...h));for(let h=0;h<3;h++)this.hose(c[h],c[h+1])}}catapult(t,e,i,n,r,a){let o=i==="LINE"||i==="READY"||i==="TAKEOFF"&&n<1.6?1:0;if(this.jbd+=it(o-this.jbd,-e/1.6,e/1.2),this.jbd>.01&&this.put("JBD",t,0,.05,-12,0,-52/57.3*Be(this.jbd)),i==="OUT")return;let l=i==="TAKEOFF"||r>.5;if(this.put("CREW:yellow:"+(l||i==="LINE"&&n>1.4?"point":"up"),t,-7.6,0,10.5,l?0:Math.PI/2),this.put("CREW:green:kneel",t,-5.4,0,3.6,Math.PI/2),r<a+60){for(let c=0;c<2;c++)if(Math.random()<e*45){let h=l?Math.max(0,r-45)+Math.random()*Math.min(48,r+3):Math.random()*14;h<a+3&&this.world.puff(this.at(t,Xh(.3),.1,h,$y),Jy.set(Xh(.8),1.6,Xh(.8)),1.7,[.9,.9,.92],.3,.4,2.8,0,.5)}}}};var ui=256,Gf="#04090a",Nn="#46ff82",mn="#1c683e",Aa="#5ad7ff",je="#ffc83c",$l="#ff463c",ns="#e8f0f0",qh=24e3,Ob=U(),vr=class{constructor(t,e,i){this.world=t,this.key=e=jn(e),this.eye=fe.eye[e];let n=this.g=new ie;n.visible=!1,t.scene.add(n),this.in=new ie,this.in.position.set(this.eye[0],this.eye[1],-this.eye[2]),n.add(this.in),this.pages=[0,1,2,3].map(()=>{let r=document.createElement("canvas");r.width=r.height=ui;let a=new En(r);return a.flipY=!1,a.colorSpace=Ne,a.generateMipmaps=!1,a.minFilter=Re,{x:r.getContext("2d"),t:a}}),this.n=0,this.w=0,this.fresh=!0,this.mats=[];for(let r of i.parts){let a=r.part>=10?new Wi({map:this.pages[r.part-10].t,toneMapped:!1,side:Ce,fog:!1}):r.part===7?new Fe({map:i.print,roughness:.8,side:Ce}):r.part===2?new Wi({color:12576980,transparent:!0,opacity:.055,depthWrite:!1,side:Ce,fog:!1}):new Fe({vertexColors:!0,roughness:.78,side:Ce});this.mats.push(a);let o=new Xt(r.geo,a);o.frustumCulled=!1,r.part===2&&(o.renderOrder=50),this.in.add(o)}}dispose(){this.world.scene.remove(this.g);for(let t of this.mats)t.dispose();for(let t of this.pages)t.t.dispose()}update(t,e,i){if(this.g.visible=e,!e){this.fresh=!0;return}let n=t.player;if(this.g.position.copy(n.pos),this.g.quaternion.copy(n.q),this.w-=i,!(!this.fresh&&this.w>0)){this.w=.05;for(let r of this.fresh?[0,1,2,3]:[this.n=(this.n+1)%4]){let a=this.pages[r],o=a.x;o.setTransform(1,0,0,1,0,0),o.fillStyle=Gf,o.fillRect(0,0,ui,ui),o.lineWidth=1.5,this[["radar","stores","horizon","engine"][r]](o,t,n),a.t.needsUpdate=!0}this.fresh=!1}}text(t,e,i,n,r=Nn,a=19,o="left"){t.font=`700 ${a}px ui-monospace, Menlo, Consolas, monospace`,t.textAlign=o,t.textBaseline="top",t.fillStyle=r,t.fillText(e,i,n)}line(t,e,i,...n){t.strokeStyle=e,t.lineWidth=i,t.beginPath();for(let r=0;r<n.length;r+=2)r?t.lineTo(n[r],n[r+1]):t.moveTo(n[r],n[r+1]);t.stroke()}radar(t,e,i){let o=Math.atan2(i.f.x,-i.f.z),l=Math.cos(o),c=Math.sin(o);t.strokeStyle=mn;for(let d of[1/3,2/3,1])t.beginPath(),t.arc(128,176,150*d,0,7),t.stroke();for(let d of[-1.047,0,1.047])this.line(t,mn,1.5,128,176,128+Math.sin(d)*150,176-Math.cos(d)*150);let h=d=>{let f=d.x-i.pos.x,g=i.pos.z-d.z;return[128+(f*l-g*c)/qh*150,176-(f*c+g*l)/qh*150]},u=([d,f])=>d>4&&d<ui-4&&f>24&&f<ui-4;if(!e.strike)for(let d of e.ships){let f=h(d.pos),g=d.radar.state;if(g==="SEARCH")continue;let _=g==="LOCK"?$l:je;t.strokeStyle=_,t.lineWidth=2,t.setLineDash([5,5]),t.beginPath(),t.arc(...f,11e3/qh*150,0,7),t.stroke(),t.setLineDash([]),this.line(t,_,g==="LOCK"?3:1.5,...f,128,176)}for(let{h:d}of e.seen||[]){let f=h(d.pos);if(!u(f))continue;let g=d===e.target,_=Math.atan2(d.vd?.x??0,-(d.vd?.z??-1))-o;t.save(),t.translate(...f),t.rotate(_),t.fillStyle=g?je:$l,t.beginPath(),t.moveTo(0,-8),t.lineTo(5,6),t.lineTo(-5,6),t.fill(),t.restore(),g&&(t.strokeStyle=je,t.lineWidth=2,t.strokeRect(f[0]-11,f[1]-11,22,22))}for(let d of e.missiles){let f=h(d.pos);u(f)&&(t.fillStyle=d.mine?Aa:"#ff78dc",t.beginPath(),t.arc(...f,3,0,7),t.fill())}if(t.fillStyle=Aa,t.beginPath(),t.moveTo(128,167),t.lineTo(134,184),t.lineTo(122,184),t.fill(),e.strike){for(let d of e.strike.alive){let f=h(d.pos),g=d===e.strike.shipT;u(f)&&(t.strokeStyle=g?je:d.out?mn:$l,t.lineWidth=2,t.strokeRect(f[0]-5,f[1]-5,10,10))}for(let d of e.strike.wings)if(d.airborne){let f=h(d.jet.pos);u(f)&&(t.fillStyle=Aa,t.fillRect(f[0]-3,f[1]-3,6,6))}}this.text(t,"TSD",8,5),this.text(t,"24KM",ui-8,5,mn,19,"right"),this.text(t,String((Math.round(o*57.3)+360)%360).padStart(3,"0"),128,5,ns,19,"center"),e.target&&this.text(t,`TGT ${(e.target.pos.distanceTo(i.pos)/1e3).toFixed(1)}KM`,8,ui-24,je)}stores(t,e,i){let n=i.n,r=15.5,a=128,o=118,l=[[0,7.6],[.8,4.6],[1.5,1.8],[6,-2.4],[6,-3.6],[2.2,-3.6],[3.6,-6.4],[1,-5.6]],c=e.craft?.bay||0;this.text(t,"SMS",8,5),this.text(t,e.trip.phase==="REARM"?"LOADING":"RDY",ui-8,5,e.trip.phase==="REARM"?je:Nn,19,"right"),t.strokeStyle=mn,t.beginPath(),l.forEach(([u,d],f)=>t[f?"lineTo":"moveTo"](a+u*r,o-d*r*.84)),l.slice().reverse().forEach(([u,d])=>t.lineTo(a-u*r,o-d*r*.84)),t.closePath(),t.stroke();for(let u of fe.bays[this.key]||[]){let d=u.cut,f=a+d[0]*r,g=a+(d[0]+d[2]*Math.abs(d[4]))*r;t.strokeStyle=c>.01?je:mn,t.strokeRect(Math.min(f,g),o-d[6]*r*.84,Math.max(6,Math.abs(g-f)),(d[6]-d[5])*r*.84)}let h=this.st;for(let[u,d]of[["SRM",Aa],["LRM",Nn],["ASM",je]])(h[u]||[]).forEach((f,g)=>{let _=a+f[0]*r,p=o-f[2]*r*.84;g<n[u.toLowerCase()]?this.line(t,d,4,_,p-11,_,p+11):(t.strokeStyle=mn,t.lineWidth=1,t.beginPath(),t.arc(_,p,3,0,7),t.stroke())});this.text(t,`9X ${n.srm}`,8,206,Aa),this.text(t,`120 ${n.lrm}`,74,206),this.text(t,`GUN ${n.gun}`,150,206,ns),this.text(t,`FLR ${n.flare}`,8,230,je),this.text(t,`CHF ${n.chaff}`,100,230,je),i.max.asm&&this.text(t,`${{JSOW:154,HARM:88}[i.arm]||84} ${n.asm}`,184,230,je)}horizon(t,e,i){let n=Math.asin(Math.max(-1,Math.min(1,i.f.y)))*57.3,r=Math.atan2(-i.r.y,i.u.y),a=3.4;t.fillStyle="#1a4e8c",t.fillRect(0,0,ui,ui),t.save(),t.translate(128,122),t.rotate(-r),t.translate(0,n*a),t.fillStyle="#5c3e22",t.fillRect(-500,0,1e3,900),this.line(t,ns,2,-400,0,400,0);for(let o=-80;o<=80;o+=10)if(o&&Math.abs(o-n)<26){let l=o%20?20:34;this.line(t,ns,2,-l,-o*a,l,-o*a),o%20===0&&this.text(t,Math.abs(o),50,-o*a-8,ns,15,"center")}t.restore(),this.line(t,je,4,84,122,112,122,120,132,128,122,136,132,144,122,172,122),t.fillStyle=Gf,t.fillRect(0,0,70,50),t.fillRect(186,0,70,50),t.fillRect(0,ui-30,ui,30),this.text(t,"KT",6,3,"#2f9a5e",15),this.text(t,Math.round(i.speed),6,22,ns),this.text(t,"FT",192,3,"#2f9a5e",15),this.text(t,Math.round(i.pos.y*3.28084),190,22,ns,18),this.text(t,"HDG "+String((Math.round(Math.atan2(i.f.x,-i.f.z)*57.3)+360)%360).padStart(3,"0"),6,ui-25),this.text(t,`M${(i.speed/661.5).toFixed(2)}`,108,ui-25),this.text(t,`G${i.gf.toFixed(1)}`,190,ui-25,i.gf>7?je:Nn)}engine(t,e,i){let n=Math.max(0,i.hp/i.maxHp),r=Math.max(0,i.fuel/i.c.ab),a=(o,l,c,h)=>{t.lineWidth=9,t.strokeStyle=mn,t.beginPath(),t.arc(o,88,44,2.356,7.069),t.stroke(),c>.01&&(t.strokeStyle=h,t.beginPath(),t.arc(o,88,44,2.356,2.356+4.712*Math.min(1,c)),t.stroke()),this.text(t,Math.round(c*100),o,74,ns,30,"center"),this.text(t,l,o,124,h,19,"center")};this.text(t,"ENG",8,5),a(70,"THR",i.ab?1:i.thr,i.ab?je:Nn),a(186,"HULL",n,n>.5?Nn:n>.25?je:$l),this.text(t,i.burn>.3?"AFTERBURNER":"DRY THRUST",128,158,i.burn>.3?je:mn,19,"center"),t.fillStyle=mn,t.fillRect(48,184,160,8),t.fillStyle=r>.3?Nn:je,t.fillRect(48,184,160*r,8),this.text(t,`V/S ${Math.round(i.vd.y*i.speed*(i.scale??1)*101.27)} FPM`,128,204,Nn,19,"center"),this.text(t,`AOA ${(i.aoa||0).toFixed(1)}`,128,228,Nn,19,"center")}};var di=U(),Fn=U(),Zy=U(),Vf=U(),zb=U(0,1,0),Wf=1800,Ky=1500,Yh=1100,jy=1.5,Qy=115/57.3,tv=1.05,ev=.4,iv=.07,nv=.17,sv=5,rv=[[-36.4,14.6,142,-1,.7],[17.4,14.6,136,1,.7],[-36,14.6,-112,-1,-.7],[20.2,14.6,-92,1,-.7]],av=[[950,-650,1],[-1250,1150,134/155]],ov=[[0,11.9,29.5,0,1],[0,11.8,-51,0,-1]],Mr=class{constructor(t,e=null){this.world=t,this.ships=e,this.g=new ie,t.scene.add(this.g),this.rounds=[];let i=this.mounts=[],n=(r,a,o,l,c,h)=>{let u={pos:U(r,a,-o),eye:U(r,a+2.45,-o),clear:U(l,0,-c).normalize(),burst:0,pause:0,owed:0,base:gi(h?"CIWSDECK":"CIWSBASE"),gun:gi("CIWSGUN")};u.aim=u.clear.clone(),u.base.position.copy(u.pos),h&&l<0&&(u.base.rotation.y=Math.PI),u.gun.position.copy(u.eye),this.g.add(u.base,u.gun),i.push(u)};if(e){for(let r of e)for(let a of r.c.guns){n(...a,!1);let o=i[i.length-1];o.of=r,o.at=o.pos.clone(),o.clear0=o.clear.clone()}return}for(let r of rv)n(...r,!0);for(let[r,a,o]of av)for(let l of ov)n(r+l[0]*o,l[1]*o,a+l[2]*o,l[3],l[4],!1)}dispose(){this.world.scene.remove(this.g)}follow(){this.mounts=this.mounts.filter(t=>t.of.hp>0?!0:(t.base.visible=t.gun.visible=!1,!1));for(let t of this.mounts)t.pos.copy(t.at).applyQuaternion(t.of.q).add(t.of.pos),t.eye.copy(t.pos),t.eye.y+=2.45,t.clear.copy(t.clear0).applyQuaternion(t.of.q),t.base.position.copy(t.pos),t.base.quaternion.copy(t.of.q),t.gun.position.copy(t.eye)}firingAt(t){return this.mounts.some(e=>e.firing&&t.includes(e.T))}update(t,e,i,n,r){let a=[];for(let c of e)c.hp>0&&a.push([0,c,Wf]);for(let c of i)c.life>0&&a.push([1,c,Wf]);for(let c of n)c.hp>0&&a.push([2,c,Ky]);let o=new Map;for(let c of this.mounts){c.firing=!1,c.pause-=t;let h=null,u=1e9,d=0;for(let m of a){let y=di.copy(m[1].pos).sub(c.eye),w=y.length();if(w>m[2]*1.35||y.y<-40)continue;let E=Math.hypot(y.x,y.z)||1;if((y.x*c.clear.x+y.z*c.clear.z)/E<-.12)continue;let T=w+[0,700,2600][m[0]];T<u&&(u=T,h=m,d=w)}if(c.T=h?.[1],!h){c.burst=0,this._turn(c,c.clear,t*.25);continue}let f=h[1],g=Fn.copy(f.pos).sub(c.eye);if(f.v?.isVector3?g.addScaledVector(f.v,d/Yh):f.vd&&g.addScaledVector(f.vd,f.speed*(f.scale??1)*d/Yh),this._turn(c,g.normalize(),t)>.044||d>h[2]){c.burst=0;continue}if(c.burst<=0){if(c.pause>0)continue;c.burst=tv*X(.9,1.1),r("ciws",c.eye)}for(c.firing=!0,c.burst-=t,c.burst<=0&&(c.pause=ev*X(.8,1.4)),c.owed+=t*24;c.owed>=1;){c.owed--;let m=c.aim.clone();m.x+=X(-.005,.005),m.y+=X(-.005,.005),m.z+=X(-.005,.005),m.normalize().multiplyScalar(Yh),this.rounds.length<170&&this.rounds.push({p:c.eye.clone().addScaledVector(c.aim,2.2).addScaledVector(m,Math.random()*t),v:m,life:jy})}let p=o.get(f);p?p[1]++:o.set(f,[h[0],1])}for(let c of this.rounds)c.p.addScaledVector(c.v,t),c.v.y-=9.81*t,c.life-=t,c.p.y<0&&(c.life=0);this.rounds=this.rounds.filter(c=>c.life>0);let l=[];for(let[c,[h,u]]of o)h===0&&Math.random()<1-Math.exp(-Math.min(nv,iv*u)*t)?l.push(c):h===2&&this.wear?.(c,sv*u*t);return l}_turn(t,e,i){let n=Math.acos(it(t.aim.dot(e),-1,1)),r=Qy*i;if(n<=r)return t.aim.copy(e),0;let a=Zy.copy(e).addScaledVector(t.aim,-t.aim.dot(e));return a.length()<1e-4&&a.copy(t.clear),t.aim.multiplyScalar(Math.cos(r)).addScaledVector(a.normalize(),Math.sin(r)).normalize(),n-r}draw(t){let e=this.world,i=e.cam.position;for(let n of this.mounts){let r=n.pos.distanceTo(i)<7e3;if(n.base.visible=n.gun.visible=r,r&&n.gun.rotation.set(Math.asin(it(n.aim.y,-1,1)),Math.atan2(-n.aim.x,-n.aim.z),0,"YXZ"),!n.firing)continue;let a=.6+Math.random()*.8;di.copy(n.eye).addScaledVector(n.aim,2.3),e.glow(di,1.1*a,7,3.8,1.2,2.4),r&&Math.random()<t*18&&e.puff(di,Fn.copy(n.aim).multiplyScalar(16),2,[.62,.61,.6],.22,.5,3.4,0,2)}for(let n of this.rounds)e.glow(n.p,.17,3.4,1.6,.4,1.25,di.copy(n.p).addScaledVector(n.v,-.018))}},Jl=class{constructor(t){this.G=t,this.time=0,this.later=[],this.flash=[]}after(t,e){this.later.push([this.time+t,e])}local(t,e,i,n,r=U()){return r.set(e,i,-n).applyQuaternion(t.q).add(t.pos)}sound(t,e,i,n){let r=this.G.audio.listener,a=r?e.distanceTo(r.position):0;this.G.audio.at(t,e,i,n*it(1-a/3e4,0,1))}hit(t,e){let i=t.k??(t.key==="DESTROYER"?1:.864516129032258),n=di.copy(e.pos).sub(t.pos).applyQuaternion(Xf.copy(t.q).invert()),r=Fn.copy(e.f).applyQuaternion(Xf),a=e.kind==="JSOW"||e.kind==="HARM",o=r.x>0?-1:1,l=it(-n.z+X(-16,16),-50*i,48*i),c=o*(a?2:8.6*i),h=a?12.5*i:5,u=this.local(t,c,h,l),d=(a?U(0,1,0):U(o,.25,0)).normalize().applyQuaternion(t.q);this.blast(u,d,a?1.15:1,a),this.sound("ship_hit",u,2.4,.3),t.burns=[...t.burns||[],[c*.55,9*i,l]].slice(-3);for(let f of[X(.9,1.6),X(2.4,4.2)])this.after(f,()=>{if(t.sink>14)return;let g=this.local(t,c*.4,h+6,l+X(-14,14));this.G.world.blast(g,1),this.flash.push([g,.16]),this.sound("blast_near_0",g,1.4,.06)})}blast(t,e,i,n){let r=this.G.world,a=U(),o=u=>X(-u,u),l=r.q.puffs<1500?.55:1;this.flash.push([t.clone(),.3]),r.puff(t,Vf,.18,[1.8,1.4,.9],1,26*i,50*i,2.6,0),r.blast(di.copy(t).addScaledVector(e,6),1.7*i);let c=(u,d,f)=>{for(let g=0;g<u*l;g++)r.puff(di.set(o(3),o(3),o(3)).add(t),a.copy(e).multiplyScalar(X(d,f)*i).add(Fn.set(o(14),X(6,28),o(14))),X(1,2.3),[1.5,.38,.05],.9,5*i,X(16,26)*i,1.2,1.5)};c(12,25,62),this.after(.1,()=>c(8,10,40));for(let u=0;u<5;u++)this.after(u*.22,()=>{for(let d=0;d<4*l;d++)r.puff(di.set(o(6),6+o(4),o(6)).add(t),a.copy(e).multiplyScalar(X(2,16)).add(Fn.set(o(6),X(10,28),o(6))),X(7,12),[.07,.063,.06],.75,9*i,X(32,48)*i,.02,.7)});for(let u=0;u<9*l;u++){let d=U().copy(e).multiplyScalar(X(10,60)).add(Fn.set(o(28),X(28,85),o(28))),f=t.clone();for(let g=0;g<7;g++)this.after(g*.16,()=>{f.y<0||(r.puff(f,Vf,1.8,g<3?[1.3,.32,.05]:[.13,.12,.115],.6,1.4,5,g<3?.8:0,1),f.addScaledVector(d,.16),d.y-=9.8*.16*2.2)})}let h=U(t.x+e.x*7,.6,t.z+e.z*7);for(let u=0;u<(n?8:20)*l;u++){let d=X(0,6.283),f=X(4,26);r.puff(h,a.set(Math.cos(d)*f*.6+e.x*9,X(24,62),Math.sin(d)*f*.6+e.z*9),X(1.8,3.2),[.84,.9,.94],.7,4*i,X(13,20)*i,0,1.4)}for(let u=0,d=34*l|0;u<d;u++){let f=6.283*u/d;r.puff(di.set(h.x+Math.cos(f)*12,1,h.z+Math.sin(f)*12),a.set(Math.cos(f)*85,1,Math.sin(f)*85),1.5,[.86,.91,.94],.4,3.5,12,0,1.5)}}sink(t){let e=t.k??(t.key==="DESTROYER"?1:.864516129032258),i=this.G.world;t.q0=t.q.clone(),t.list=We([-1,1])*X(.3,.52),t.stern=X(.16,.26),this.sound("ship_sink",t.pos,2.6,.45),t.burns=[...(t.burns||[]).slice(-1),[0,10*e,-30*e],[0,12*e,12*e]],[-22,14,-44,30].forEach((n,r)=>this.after(.05+r*.42,()=>{let a=this.local(t,X(-3,3),9,n*e);this.flash.push([a,.25]),i.blast(a,2.3-.3*r);for(let o=0;o<6;o++)i.puff(a,di.set(X(-8,8),X(26,62),X(-8,8)),X(2,4),[1.4,.34,.05],.85,9,X(28,42),.9,.9)}))}update(t){this.time+=t;let e=this.later;this.later=[];for(let i of e)i[0]<=this.time?i[1]():this.later.push(i);for(let i of this.flash)i[1]-=t;this.flash=this.flash.filter(i=>i[1]>0)}spray(t,e,i){i.sp=(i.sp||0)+e;let n=this.G.world;for(;i.sp>9;)i.sp-=9,n.puff(di.set(t.x-i.f.x*i.sp,.6,t.z-i.f.z*i.sp),Fn.set(X(-2,2),X(2,6),X(-2,2)),1.4,[.88,.93,.96],.32,.8,4.6,0,1.2)}draw(t){let e=this.G.world;for(let[i,n]of this.flash)e.glow(i,34*Math.min(1,n/.12),6,4,2.1,3);for(let i of[...this.G.ships,...this.G.sinking])for(let n of i.burns||[]){let r=this.local(i,...n);if(r.y<1)continue;let a=.75+.35*Math.random();e.glow(di.copy(r).setY(r.y+2),5.5*a,2.6,1.3,.45,1.4),Math.random()<t*12&&e.puff(di.set(X(-4,4),0,X(-4,4)).add(r),Fn.set(X(-2,2),X(8,15),X(-2,2)),X(.8,1.5),[1.5,.38,.05],.85,5,15,1,.8),Math.random()<t*7&&e.puff(di.set(X(-3,3),6,X(-3,3)).add(r),Fn.set(X(-2,2)+3,X(10,18),X(-2,2)),X(6,10),[.065,.06,.058],.62,9,50,0,.35)}}},Xf=new he;var $h=[3.306,.954,2.719],lv=[0,3.432,-2.826],cv=2.26,hv=9e3,Jh=4e3,uv=7600,dv=150,fv=(s,t,e=0,i=0)=>s.setFromEuler(new Je(e,-t,-i,"YXZ")),Ra=(s,t,e,i,n=U())=>{let r=Math.cos(s.chi),a=Math.sin(s.chi);return n.set(s.x+t*r+i*a,s.y+e,-(s.n-t*a+i*r))},pv={3:[[-30.1,4],[-36.7,92]],2:[[-12.1,95],[-14.8,198]]};function Zh(s,t){let[e,i]=pv[s];return{x:e[0],n:e[1],y:t,chi:Math.atan2(i[0]-e[0],i[1]-e[1]),len:Math.hypot(i[0]-e[0],i[1]-e[1])}}var Zl=class{constructor(t,e,i){this.world=t,this.mid=U().copy(e).setY(uv).addScaledVector(i,hv),this.g=new ie,this.props=[],this.t=0,t.scene.add(this.g),this.g.visible=!1;let n=async(a,o)=>{for(let l of await mi(a)){let c=new Xt(l.geo,l.mat);c.castShadow=l.kind!==2,o.add(c)}},r=a=>{let o=new ie;return o.position.set(a[0],a[1],-a[2]),this.g.add(o),o};n("E2D",this.g),n("E2DDOME",this.dome=r(lv));for(let a of[1,-1]){let o=r([a*$h[0],$h[1],$h[2]]);this.props.push(o),n("E2DPROP",o)}n("E2DGEAR",this.gear=r([0,0,0])),this.gear.visible=!1}orbit(t){let e=t*dv/Jh;return{p:U(Math.sin(e)*Jh,0,-Math.cos(e)*Jh).add(this.mid),chi:e+Math.PI/2}}show(t,e,i,n,r,a){let o=this.g;o.position.copy(t),fv(o.quaternion,e,i,n),this.dome.rotation.y=-a*.63;for(let l of this.props)l.rotation.z=-a*23;this.gear.visible=r}station(t){let{p:e,chi:i}=this.orbit(t);this.g.visible=e.distanceTo(this.world.cam.position)<9e3,this.g.visible&&this.show(e,i,0,.209,!1,t)}dispose(){this.world.scene.remove(this.g)}},Ca=[["DECK",7,"\u98DB\u884C\u7532\u677F","\u9DF9\u773C\u4E00\u865F\uFF0C\u51C6\u8A31\u8D77\u98DB"],["AIR",6.5,"\u9DF9\u773C\u4E00\u865F","\u62B5\u9054 7,600 \u516C\u5C3A\uFF0C\u96F7\u9054\u958B\u59CB\u641C\u7D22"],["SCOPE",8.5,"\u9DF9\u773C\u4E00\u865F",""],["FLEET",6,"\u9DF9\u773C\u4E00\u865F","\u78BA\u8A8D\u76EE\u6A19\uFF1A\u5C71\u6771\u8266\uFF0C\u516D\u8258\u8B77\u822A\u8266"],["ALARM",7.5,"\u8266\u9577","\u5168\u8266\u6230\u9B25\u90E8\u7F72\uFF0C\u5169\u500B\u7DE8\u968A\u7ACB\u5373\u5347\u7A7A"],["WING1",6,"\u98DB\u884C\u7532\u677F",""],["WING2",5.5,"\u98DB\u884C\u7532\u677F",""]],mv=2.2,Ia=2.6,qf=2.4,Kl=class{constructor(t){this.G=t,this.S=t.strike,this.i=0,this.t=0,this.found=[],this.cat=Zh(2,t.site.y);let e=U().copy(this.S.guide).sub(t.base);this.bearing=Math.atan2(e.x,-e.z),this.km=Math.hypot(e.x,e.z)/1e3,this.heard=[],this.enter()}get name(){return Ca[this.i][0]}get hidesPlayer(){return this.i<4}play(t,e=.8){let i=this.G.audio.play(t,e);i&&this.heard.push(i)}enter(){let t=this.name;t==="DECK"?this.play("hawkeye"):t==="AIR"||t==="FLEET"?this.play("radio"):t==="ALARM"?this.play("klaxon"):t[0]==="W"&&(this.wing=this.S.nextToLaunch(),this.wing?.launch(t==="WING1"?3:2,this.S))}seenAt(t){let e=U().copy(t.pos).sub(this.G.base),i=(Math.atan2(e.x,-e.z)+6.2832)%6.2832;return(i+(i<.8?6.2832:0))/qf+.1}update(t){if(this.t+=t,this.name[0]==="W"){for(let e of this.S.wings)e.state==="LAUNCH"&&e.update(t,this.S);this.wing&&this.wing.run>1.5&&!this.wing.lit&&(this.wing.lit=!0,this.play("burner_light",1))}else this.name==="SCOPE"&&this.S.ships.forEach((e,i)=>{!this.found.some(n=>n.k===i)&&this.t>this.seenAt(e)&&(this.play(this.found.length?"lock_seeking":"radio",.5),this.found.push({k:i,t:this.t}))});this.t>=Ca[this.i][1]&&(this.t=0,++this.i>=Ca.length?(this.i--,this.end()):this.enter())}end(){if(!this.done){this.done=!0;for(let t of this.heard)try{t.stop()}catch{}this.S.hawkeye.g.visible=!1,this.G.film=null,this.G.cut=.35,this.S.openingDone()}}get noise(){let t=this.name,e=this.wing;return t==="DECK"?[.35,0]:t==="AIR"?[.3,0]:t[0]==="W"&&e?[1,e.jet.burn*it(1.4-e.jet.pos.distanceTo(this.G.world.cam.position)/500,0,1)]:[0,0]}_e2d(){if(this.name==="AIR"){let o=this.S.hawkeye.orbit(this.t);return[o.p,o.chi,0,.209,!1]}let t=this.cat,e=Math.max(0,this.t-mv),i=2*t.len/Ia**2,n=Math.min(e,Ia),r=.5*i*n*n,a=0;if(e>Ia){let o=e-Ia;r+=i*n*o,a=2.2*o*o}return[Ra(t,0,cv+a,r),t.chi,.157*Be((e-Ia+.1)/1.4),0,!0]}camera(t){let e=this.name,i=this.t/Ca[this.i][1],n=this.G,r=n.site.y,a,o;if(e==="DECK")a=Ra(this.cat,-17,2.4,40),o=this._e2d()[0].add(U(0,.8,0));else if(e==="AIR"){let[l,c]=this._e2d(),h=c+(150-95*i)/57.3,u=30-5*i;a=U(Math.sin(h)*u,6.5-5*i,-Math.cos(h)*u).add(l),o=l.clone().add(U(0,.8,0))}else if(e==="SCOPE"||e==="FLEET"){let l=this.S.ships[0],c=l.f,h=U(-c.z,0,c.x);a=U().copy(l.pos).addScaledVector(c,330-70*i).addScaledVector(h,150-40*i).setY(34+16*i),o=U().copy(l.pos).addScaledVector(c,40).setY(22)}else if(e==="ALARM")a=U(-34+10*i,r+13-7.5*i,-(104+26*i)),o=U(9,r+5+3*(1-i),-40);else{let l=this.wing,c=l.cat,h=U().copy(l.jet.pos);e==="WING1"?(a=Ra(c,11.5,2.2,27),o=h.setY(h.y+.3)):(a=Ra(c,7.5,6.2,-23+6*i),o=h.add(U(Math.sin(c.chi)*6,1,-Math.cos(c.chi)*6)))}t.position.copy(a),t.up.set(0,1,0),t.lookAt(o),t.near=1,(Math.abs(t.fov-52)>.05||t.userData.n!==1)&&(t.fov=52,t.userData.n=1,t.updateProjectionMatrix())}scene(t,e){let i=this.S.hawkeye,n=this.name,r=this.cat,a=this.G.world;if(i.g.visible=this.i<2,this.i<2&&i.show(...this._e2d(),this.t),!(n!=="DECK"||!e)&&(e.put("CREW:yellow:"+(this.t>1.5?"point":"up"),r,-14.5,0,12,Math.PI/2),e.put("CREW:green:kneel",r,-13.4,0,6,Math.PI/2),this.t<4.6))for(let o=0;o<2;o++)Math.random()<t*45&&a.puff(Ra(r,X(-.4,.4),.1,X(0,16)),U(X(-1,1),1.6,X(-1,1)),1.7,[.9,.9,.92],.3,.4,2.8,0,.5)}draw(t){let e=t.x,{w:i,h:n,safe:r}=t,a=Math.max(38,n*.115),[o,l,c,h]=Ca[this.i],u=h;if(e.lineWidth=1,o==="SCOPE"&&this._scope(t),e.fillStyle="#000",e.fillRect(0,0,i,a),e.fillRect(0,n-a,i,a),o==="SCOPE"?u=this.found.length===7?`\u6C34\u9762\u8266\u968A\uFF0C\u65B9\u4F4D ${String(Math.round((this.bearing*57.296+360)%360)).padStart(3,"0")}\uFF0C\u8DDD\u96E2 ${Math.round(this.km)} \u516C\u91CC`:this.found.length?"\u767C\u73FE\u65B0\u76EE\u6A19":"\u7B2C\u4E00\u8F2A\u6383\u63CF\uFF0C\u6C92\u6709\u767C\u73FE":o[0]==="W"&&this.wing&&(u=`${this.wing.name}\uFF0C${o==="WING1"?"\u4E09":"\u4E8C"}\u865F\u5F48\u5C04\u5668\uFF0C\u5F48\u5C04`),this.t>.35){let f=n-a/2-r.b*.3,g=15;e.font=`700 ${g}px B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`;let _=e.measureText(c).width,p=e.measureText(u).width,m=(i-_-p-16)/2;t.text(c,m,f,g,"#ffc65c","left"),t.text(u,m+_+16,f,g,"#eef2f4","left")}let d=Math.max(1-this.t/.3,1-(l-this.t)/.25,0);d>0&&(e.fillStyle=`rgba(0,0,0,${Math.min(1,d)})`,e.fillRect(0,0,i,n))}_scope(t){let e=t.x,{w:i,h:n}=t,r=n*.335,a=i*.3,o=n*.5,l=this.S,c="#184a3a",h=(p,m)=>[a+Math.sin(p)*m,o-Math.cos(p)*m];e.fillStyle="#050e0f",e.fillRect(0,0,i,n),e.strokeStyle=c;for(let p of[1,2,3,4])e.beginPath(),e.arc(a,o,r*p/4,0,7),e.stroke();for(let p=0;p<360;p+=30){let m=p/57.296;t.line(...h(m,r*.96),...h(m,r)),t.text(String(p).padStart(3,"0"),...h(m,r+13),9,"#3c8c69","center",400)}let u=this.t*qf;e.lineWidth=2;for(let p=0;p<34;p++){let m=1-p/34;e.strokeStyle=`rgba(52,220,126,${m*m})`,t.line(a,o,...h(u-p*.022,r))}e.fillStyle="#6ecdff",e.beginPath(),e.arc(a,o,3.5,0,7),e.fill();let d=i*.56,f=n*.2;t.text("AN/APY-9 \u6D77\u9762\u641C\u7D22",d,f,14,"#5af08c","left"),t.text("\u7BC4\u570D 100 \u516C\u91CC",d,f+18,11,"#3c8c69","left",400),f+=44;let g=this.G.base,_=U().copy(l.guide).sub(g);for(let{k:p,t:m}of this.found){let y=l.ships[p],w=U().copy(y.pos).sub(g).sub(_).multiplyScalar(2.6).add(_),E=a+w.x/1e5*r,T=o+w.z/1e5*r,v=this.t-m<.8,x=v?"#ffcd46":"#ff5c4e";e.fillStyle=e.strokeStyle=x,e.lineWidth=1.5,p?e.strokeRect(E-3,T-3,6,6):e.fillRect(E-3.5,T-3.5,7,7);let b=U().copy(y.pos).sub(g),C=Math.round((Math.atan2(b.x,-b.z)*57.296+360)%360);t.text(`${String(C).padStart(3,"0")}\u3000${Math.round(Math.hypot(b.x,b.z)/1e3)} \u516C\u91CC\u3000${y.kind==="CV17"||y.kind==="T901"?"\u5927\u578B\u8266":"\u4F5C\u6230\u8266"}`,d,f,12,v?"#ffcd46":"#eef2f4","left",400),f+=18}this.found.length===7&&(this.t*3|0)%2&&(e.strokeStyle="#ffcd46",e.beginPath(),e.arc(a+_.x/1e5*r,o+_.z/1e5*r,18,0,7),e.stroke())}};var au=(s,t,e)=>{if(s<=t[0])return e[0];for(let i=1;i<t.length;i++)if(s<t[i])return e[i-1]+(e[i]-e[i-1])*(s-t[i-1])/(t[i]-t[i-1]);return e[e.length-1]},Zb=U(0,1,0),Zi=U(),Ql=U(),gn=(s,t=U())=>t.copy(s).setY(0).normalize(),tc=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),gv=22e-9,xv=25,_v=35,yv=9e4,ec=class{constructor(){this.left=this.cool=0}get active(){return this.left>0}get ready(){return this.left<=0&&this.cool<=0}start(){return this.ready?(this.left=xv,!0):!1}update(t){this.left>0?(this.left-=t,this.left<=0&&(this.left=0,this.cool=_v)):this.cool=Math.max(0,this.cool-t)}};function Qh(s,t,e){let i=0;if(!e.length)return 0;let n=Zi.copy(t).sub(s).normalize();for(let r of e){let a=Ql.copy(r).sub(s),o=a.length()||1,l=Math.max(4e3,o),c=Math.acos(it(a.dot(n)/o,-1,1))*57.3;i+=gv*au(c,[12,35],[1,.06])/(l*l)}return i}var tu=(s,t)=>t<=0||s<=0?s:(1/s**4+t)**-.25,Yf={CV17:{name:"\u5C71\u6771\u8266",model:"SHANDONG",len:305,deck:18,hp:700,radar:52e3,sam:9e3,rails:1,stock:30,guns:[[-29,12,96,-1,.5],[26,12,100,1,.5],[-24,12,-120,-1,-.6],[22,12,-118,1,-.6]]},T055:{name:"055",model:"DESTROYER",len:180,deck:9.5,hp:330,radar:62e3,sam:45e3,rails:3,stock:48,guns:[[0,13.8,34,0,1],[0,13.7,-59,0,-1]]},T052D:{name:"052D",model:"DESTROYER",len:157,deck:8.5,hp:260,radar:54e3,sam:38e3,rails:2,stock:32,guns:[[0,11.9,29.5,0,1],[0,11.8,-51,0,-1]]},T054A:{name:"054A",model:"FRIGATE",len:134,deck:7.5,hp:210,radar:4e4,sam:22e3,rails:1,stock:24,guns:[[0,10.3,25.5,0,1],[0,10.2,-44,0,-1]]},T901:{name:"901 \u88DC\u7D66\u8266",model:"SHIP901",len:241,deck:14,hp:420,radar:0,sam:0,rails:0,stock:0,guns:[[-8,24,96,-.4,1],[8,24,-92,.4,-1]]}},$f=[["CV17",0,0],["T055",250,2500],["T052D",-2500,900],["T052D",2650,700],["T054A",-1900,-2100],["T054A",2050,-2300],["T901",350,-1650]],vv=88e3,tp=15,Jf={ASM:[9500,.26],JSOW:[13e3,.26],HARM:[13e3,.26]},Mv=.45,Zf=4,Kf=5,Cs={ASM:1,JSOW:1,HARM:1},eu=class extends ts{constructor(t,e){super(Yf[t].model);let i=this.c=Yf[t];this.kind=t,this.name=i.name+(e?` ${e} \u865F`:""),this.hp=this.maxHp=i.hp,this.k=i.len/155,this.len=i.len,this.isShip=this.big=!0,this.stock=i.stock,this.out=!i.radar,this.tracks=new Map,this.idle=new As,this.reload=X(0,3),this.gap=X(2,6),this.jam=0,this.speed=tp}get radar(){return this.tracks.get(this.player)||this.idle}reach(t,e,i){if(this.out)return 0;let n=Math.max(1,t.pos.y),r=this.c.radar*ql(t,e)*au(n,[25,60,150,450],[.22,.34,.62,1]),a=tu(r,Qh(this.pos,t.pos,i));return this.jam=Math.max(this.jam,1-a/Math.max(1,r)),Math.min(a,4120*(Math.sqrt(28)+Math.sqrt(n)))}look(t,e,i,n,r,a){this.player=i,this.jam=0;for(let o of this.tracks.keys())e.includes(o)||this.tracks.delete(o);for(let o of e){let l=this.tracks.get(o);l||this.tracks.set(o,l=new As),l.jam=Math.max(0,l.jam-t);let c=o.pos.distanceTo(this.pos),h=this.reach(o,o===i?n:0,a),u=c<h&&o.speed>120&&Math.abs(Zi.copy(o.pos).sub(this.pos).dot(o.vd))/(c||1)<.3;if(u&&l.k>=.35&&!l.jam&&r.some(d=>d.chaff&&d.life>0&&d.pos.distanceTo(o.pos)<420)&&(l.jam=5,l.k=Math.min(l.k,.175)),c<h&&!l.jam){let d=c<this.c.sam*1.08?1:.92,f=(.45+1.1*(1-c/h))/8*(u?.45:1);l.k=l.k<=d?Math.min(d,l.k+f*t):Math.max(d,l.k-t/5)}else l.k=Math.max(0,l.k-t/5);l.held=l.k>=1?l.held+t:0}}},iu=class{constructor(t,e,i){this.ship=t,this.T=e,this.chance=i,this.kind="SHIPSAM",this.pos=t.pos.clone().setY(t.c.deck+3),this.f=Zi.copy(e.pos).sub(this.pos).normalize().clone(),this.f.set(this.f.x*.35,1,this.f.z*.35).normalize(),this.speed=120,this.age=0,this.q=new he}step(t){this.age+=t;let e=this.T;if(e.hp<=0||e.dead||this.age>22)return!1;this.speed=Math.min(1500,this.speed+900*t);let i=Zi.copy(e.pos).sub(this.pos),n=i.length();return n<this.speed*t+28?Math.random()<this.chance:(i.addScaledVector(e.f,e.speed*Math.min(8,n/(this.speed+e.speed))).normalize(),this.f.lerp(i,Math.min(1,t*(this.age<1?1.2:5))).normalize(),this.pos.addScaledVector(this.f,this.speed*t),this.q.setFromUnitVectors(Ql.set(0,0,-1),this.f),null)}},ep={SEAD:["\u58D3\u5236",[["EA18G","SEAD"],["EA18G","SEAD"],["F35","SEAD"],["F35","SEAD"],["F35","AIR"]]],SEA:["\u53CD\u8266",[["F18","SEA"],["F18","SEA"],["F18","SEA"],["F35","SEA"],["F35","AIR"]]]},Sv={SEAD:"\u58D3\u5236\u96F7\u9054",AIR:"\u5236\u7A7A",SEA:"\u53CD\u8266"},bv=68e3,Ev=54e3,wv=36e3,Tv=3.2,Kh=1.5,jl=2.3,jf=5.5,ip={SEAD:"\u9632\u7A7A\u58D3\u5236",SEA:"\u53CD\u8266"},Pa=[[0,0,0],[42,-4,-38],[-42,-4,-38],[84,-8,-76],[-84,-8,-76]],Av=[-135,12,185],jh=500,Rv=175,Cv=24,Iv={EA18G:43e3,F35:4e4,F18:46e3},Pv={SEAD:24e3,SEA:15e3,AIR:52e3},Qf=62e3,nu=(s,t,e,i)=>{let n=new es(s);return n.pos.copy(t),n.face(gn(e)),n.speed=i,n.thr=.72,n.gear=0,n};function Rs(s,t,e,i,n=.6,r=!1){let a=Zi.copy(t).normalize().clone(),o=1.5,l=s.pos.y;(l<260+Math.max(0,-s.vd.y)*900||l-s.pullOut(3.5)<260)&&(a.y=Math.max(a.y,.45),a.normalize(),o=3,n=1),l>10500&&(a.y=Math.min(a.y,-.1)),s.thr=it(s.trim+(e-s.speed)*.0035,.12,1),s.abCmd=r||e-s.speed>130,s.speed>e+60&&(s.abCmd=!1),s.steer(a.normalize(),o,i,n),s.physics(i),s.pos.y=Math.max(20,s.pos.y)}var su=class{constructor(t,e,i,n,r,a=e){this.kind=t,this.role=e,this.task=a,this.num=i,this.name=`${ep[e][0]} ${i} \u865F`,this.jam=t==="EA18G"?new ec:null,this.state="FORM",this.timer=0,this.wait=X(0,.5),this.ship=null,this.gap=X(.5,2),this.side=We([-1,1]),this.owed=0,this.take(nu(t,n,r,jh))}take(t){this.jet=t;let e=ws(this.kind,this.task);t.wing=this,t.name=this.name,t.arm=e.arm,t.n={srm:e.srm,lrm:e.lrm,asm:e.asm,gun:this.kind==="EA18G"?0:500,flare:12,chaff:12},t.max={...t.n},t.hp=t.maxHp=Rv,this.pilot=new Es(t),this.pilot.blue=!0,this.pilot.foe=null}get alive(){return this.jet.hp>0}get airborne(){return this.alive&&!["DECK","WAIT","LAUNCH"].includes(this.state)}get shown(){return this.alive&&this.state!=="DECK"&&this.state!=="WAIT"}threat(t){let e=null,i=9500;for(let n of t.missiles)if(n.target===this.jet&&!n.friend&&!n.mine&&!n.lost){let r=n.pos.distanceTo(this.jet.pos);r<i&&(i=r,e=n)}return[e,i]}bandit(t){let e=this.jet,i=Pv[this.task]*(this.kind==="EA18G"?.55:1);if(e.n.lrm+e.n.srm<=0)return null;let n=null,r=1e9;for(let a of t.G.jets){if(a.hp<=0||a.deck!==void 0)continue;let o=a.pos.distanceTo(e.pos);if(o<i){let l=o+7e3*t.wings.filter(c=>c!==this&&c.pilot.foe===a).length;l<r&&(r=l,n=a)}}return n}pickShip(t){let e=this.jet,i=null,n=-1e9;for(let r of t.alive){let a=t.G.missiles.filter(c=>c.target===r&&Cs[c.kind]),o=r.pos.distanceTo(e.pos),l;if(e.arm==="HARM"){if(r.out)continue;l={T055:1.6,T052D:1.3,T054A:.8,CV17:.7}[r.kind]-.75*a.filter(c=>c.kind==="HARM").length}else{let c=a.reduce((h,u)=>h+u.dmg,0)*.45;if(c>r.hp*1.3)continue;l={CV17:1.5,T055:.75,T052D:.7,T054A:.6,T901:.45}[r.kind]+(r.out?.35:0)-.8*c/r.maxHp,this.num%2&&r.kind==="CV17"&&t.radars()[0]>2&&(l-=.9)}l-=o/6e4,l>n&&(n=l,i=r)}return i}done(){let t=this.jet;return t.hp<t.maxHp*.45||t.n.asm<=0&&(this.task==="SEA"||t.n.lrm+t.n.srm<=0)}update(t,e){let i=e.G,n=this.jet,r=this.pilot;if(this.jam?.update(t),this.state==="WAIT")return;if(this.state==="LAUNCH")return this.stroke(t,e);if(this.state==="DECK"){(this.timer-=t)<=0&&this.relaunch(e);return}n.cooldown(t),this.gap-=t,(this.wait-=t)<=0?(this.wait=X(.35,.6),this.tick=!0,this.jam&&e.engaged&&this.useJam(e),this.state!=="RTB"&&this.done()&&(this.state="RTB",e.radio(`${this.name}\uFF1A${n.hp<n.maxHp*.45?"\u53D7\u640D":"\u5F48\u85E5\u7528\u5B8C"}\uFF0C\u8FD4\u822A`)),r.foe=this.state==="RTB"||!e.engaged?null:this.bandit(e),r.foe||(r.lockT=0)):this.tick=!1;let[a,o]=this.threat(i);if(!e.engaged&&!a)return this.approach(t,e);if(this.vel=null,a&&(o<6500||!r.foe))return this.evade(a,o,t,i);if(r.foe?.hp>0){this.state="FIGHT";let l=n.n.lrm+n.n.srm;r.update(i,t),n.n.lrm+n.n.srm<l&&e.radio(`${this.name}\uFF1A\u767C\u5C04\u7A7A\u5C0D\u7A7A\u98DB\u5F48`);return}if(this.state==="RTB")return this.home(t,e);this.work(t,e)}evade(t,e,i,n){this.state!=="RTB"&&(this.state="EVADE");let r=this.jet,a=Zi.copy(r.pos).sub(t.pos),o=U(a.z,0,-a.x).multiplyScalar(this.side);if(o.dot(r.f)<0&&(o.negate(),this.side*=-1),o.normalize(),o.y=r.pos.y>1500?-.22:0,e<2600&&r.ready("cm")){let l=t.kind==="SRM"?"flare":"chaff";r.n[l]>0&&(r.n[l]--,r.cd.cm=.9,n.decoy(r,l==="chaff"))}Rs(r,o,640,i,1,e<5e3)}useJam(t){if(!this.jam.ready||t.sources().length)return;let e=1e9,i=!1;for(let n of t.alive){n.out||(e=Math.min(e,n.pos.distanceTo(this.jet.pos)));for(let r of n.tracks.values())r.k>.2&&(i=!0)}e<62e3&&(e<52e3||i)&&(this.jam.start(),t.radio(`${this.name}\uFF1A\u96FB\u6230\u5E72\u64FE\u958B\u555F`),t.G.audio.at("jammer",this.jet.pos))}launch(t,e){this.cat=Zh(t,e.G.site.y),this.state="LAUNCH",this.run=0,this.stroke(0,e)}stroke(t,e){let i=this.cat,n=this.jet,r=U(Math.sin(i.chi),0,-Math.cos(i.chi)),a=2*i.len/jl**2;this.run+=t;let o=this.run-Kh-jl,l=Math.max(0,this.run-Kh),c=0;if(n.thr=1,n.ab=!1,n.burn=it((this.run-Kh+.8)*3,0,1),o<0)n.pos.set(i.x,i.y+3,-i.n).addScaledVector(r,.5*a*l*l),n.speed=Math.max(20,a*l),n.gear=1;else{let h=Math.min(1,o/jf),u=Math.min(1,o/1.6);c=.192*u*u*(3-2*u),n.speed=a*jl+(300-a*jl)*h*h*(3-2*h),n.pos.addScaledVector(U(r.x*Math.cos(c*.8),Math.sin(c*.8),r.z*Math.cos(c*.8)),n.speed*t),n.gear=it(1-(o-.5)/2.8,0,1)}n.face(U(r.x*Math.cos(c),Math.sin(c),r.z*Math.cos(c))),o>jf&&(this.state="FORM",n.gear=0,n.speed=300)}inTheAir(t,e){this.launch(3,t);let i=this.cat,n=this.jet,r=U(Math.sin(i.chi),0,-Math.cos(i.chi));n.pos.set(i.x,i.y+e*.22,-i.n).addScaledVector(r,e),n.face(r),n.speed=380,n.gear=n.burn=0,this.state="FORM"}approach(t,e){this.state="FORM";let[i,n]=e.leader(this),r=this.jet;if(i)return this.keepPlace(i,n,t);this.vel=null;let a=U().copy(r.pos).sub(e.G.base).setY(0),o=a.length();a.divideScalar(o||1);let l=U(-a.z,0,a.x).addScaledVector(a,-it((o-4200)/1800,-1,1));l.y=it((1500+110*this.num+(this.role==="SEA"?600:0)-r.pos.y)/2500,-.3,.35),Rs(r,l,380,t,.55)}keepPlace(t,e,i){let n=this.jet,r=U().copy(t.vd).multiplyScalar(t.speed*(t.scale??1)),a=Math.hypot(r.x,r.z)>40?gn(r):this.lead?.clone()||gn(t.f);this.lead=(this.lead||a.clone()).lerp(a,Math.min(1,i*1.6)).normalize();let o=this.lead,l=U(-o.z,0,o.x);this.age=(this.age??X(0,60))+i;let c=U().copy(t.pos).addScaledVector(l,e[0]+Math.sin(this.age*.43)*1.6).addScaledVector(o,e[2]);c.y=Math.max(160+8*this.num,c.y+e[1]+Math.sin(this.age*.61+this.num)*1.3),this.vel||(this.vel=U().copy(n.vd).multiplyScalar(n.speed),this.push=U());let h=c.sub(n.pos),u=h.length(),d=Math.min(.55*u,Math.sqrt(32*u),340),f=U().copy(r).addScaledVector(h,d/(u||1)).sub(this.vel).divideScalar(.8);f.clampLength(0,48),this.push.lerp(f,Math.min(1,i*5)),this.vel.addScaledVector(this.push,i);let g=it(this.vel.length(),190,940);this.vel.setLength(g);let _=U().copy(this.vel).divideScalar(g),p=U().copy(this.push).addScaledVector(_,-this.push.dot(_));p.y+=u<60?22:13,p.normalize(),p.lerpVectors(n.u,p,Math.min(1,i*2.2)).normalize();let m=U().crossVectors(_,p).normalize(),y=U().crossVectors(m,_).multiplyScalar(.035).add(_).normalize();p.crossVectors(m,y),n.pos.addScaledVector(this.vel,i),n.q.setFromRotationMatrix(new oe().makeBasis(m,p,y.negate())),n.axes(),n.vd.copy(_),n.speed=g,n.scale=1;let w=this.push.dot(_);n.thr=it(.7+w*.016,.35,1),n.ab=w>26||g>640,n.burn+=((n.ab?1:0)-n.burn)*Math.min(1,i*3),n.gear=0}follow(t,e,i){let n=this.jet,r=gn(t.vd),a=U(-r.z,0,r.x),o=U().copy(t.pos).addScaledVector(a,e[0]).addScaledVector(r,e[2]);o.y=Math.max(220,o.y+e[1]);let l=o.sub(n.pos),c=l.dot(r),h=l.length(),u=l.addScaledVector(t.vd,h<6e3?Math.max(700,t.speed*2.2):t.speed*Math.min(12,h/700));Rs(n,u,Math.max(280,t.speed+it(c*.3,-140,260)),i,.7,c>900)}get height(){return{EA18G:7600,F35:this.task==="SEA"?7200:7800,F18:6200}[this.kind]+90*this.num}work(t,e){let i=e.G,n=this.jet,r=tc(e.guide,n.pos),[a,o]=e.leader(this),l=a===i.player&&a,c=e.order==="HOLD"&&l;this.ship&&(this.ship.hp<=0||n.arm==="HARM"&&this.ship.out)&&(this.ship=null),n.n.asm>0&&this.tick&&(!this.ship||Math.random()<.25)&&(this.ship=this.pickShip(e));let h=this.ship;if(h&&n.n.asm>0&&!c){let u=h.pos.distanceTo(n.pos),d=fn(n)*.9;if(u<d+16e3&&(this.task==="SEAD"||e.go())){this.state="ATTACK";let f=U().copy(h.pos).sub(n.pos).normalize(),g=u<d&&this.gap<=0&&n.f.dot(f)>.88;Rs(n,U(f.x,(this.height-n.pos.y)/9e3,f.z),560,t,.75),g&&(this.gap=this.task==="SEA"?X(1.3,2):X(3,5),n.n.asm--,e.arm(i.fire(n,n.arm,h,!1),this),e.radio(`${this.name}\uFF1A${Ke[n.arm]} \u767C\u5C04\uFF0C\u76EE\u6A19${h.name}`));return}}if(c)return this.state="FORM",this.follow(a,o,t);this.station(t,e,r)}station(t,e,i){let n=this.jet,r=gn(U().copy(e.guide).sub(n.pos)),a=Iv[this.kind],o,l;if(i>a+7e3)this.state="FORM",o=r,l=jh+(this.role==="SEAD"?40:0);else{this.state="HOLD",l=jh-40,o=U(-r.z,0,r.x).multiplyScalar(this.side).addScaledVector(r,it((i-a)/5e3,-1,1));let c=gn(U().copy(e.G.base).sub(e.guide));-r.dot(c)<.8&&o.dot(c)<0&&(this.side*=-1)}o.y=it((this.height-n.pos.y)/6e3,-.35,.35),Rs(n,o,l,t,.5)}home(t,e){let i=this.jet,n=U().copy(e.G.base).sub(i.pos).setY(0),r=n.length();if(r<3500){this.state="DECK",this.timer=Cv,this.ship=null,this.pilot.foe=null;return}n.normalize(),n.y=it(((r>26e3?5200:Math.max(350,r*.16))-i.pos.y)/6e3,-.3,.3),Rs(i,n,620,t,.6,i.fuel>6&&r>4e4)}relaunch(t){let e=t.G.site,i=U(Math.sin(e.launchChi),0,-Math.cos(e.launchChi));this.take(nu(this.kind,U(e.launch[0],120,-e.launch[1]).addScaledVector(i,420),i,300)),this.state="FORM",t.radio(`${this.name}\uFF1A\u518D\u6B21\u5347\u7A7A`)}},Lv=5.2,Dv=[60,80,100,120,140,152],Nv=[16.7,17.2,18.1,19.5,22.9,25],ru=class extends Es{constructor(t,e){super(t),this.S=e,this.re=X(0,2),this.foe=null,this.owed=0,this.side=We([-1,1])}update(t,e){let i=this.j,n=this.S;if(i.deck!==void 0)return this.jump(e);if(this.owed+=e,this.owed<.031&&i.pos.distanceTo(t.player.pos)>3500)return;e=this.owed,this.owed=0,this.locking=!1;let r=n.blue();if(((this.re-=e)<=0||this.foe&&!r.includes(this.foe))&&(this.re=X(2,3.5),this.foe=this.choose(r)),!this.foe)return i.cooldown(e),this.patrol(e);let a=Qh(i.pos,this.foe.pos,n.sources());this.sight=tu(Qf,a),this.dull=a>0?.5:1,super.update(t,e),this.foe!==t.player&&(this.locking=!1)}choose(t){let e=this.S,i=this.j,n=e.sources(),r=null,a=1e9;for(let o of t){let l=o.pos.distanceTo(i.pos),c=e.alive.some(u=>!u.out&&u.tracks.get(o)?.k>.35);if(tc(o.pos,e.guide)>58e3||l>tu(Qf,Qh(i.pos,o.pos,n))*ql(o)&&!c&&l>9e3)continue;let h=l+9e3*e.G.jets.filter(u=>u!==i&&u.pilot.foe===o).length;h<a&&(a=h,r=o)}return r}patrol(t){let e=this.S,i=this.j,n=gn(U().copy(e.G.base).sub(e.guide));(!this.leg||tc(this.post,i.pos)<2500)&&(this.side*=-1,this.leg=U(-n.z,0,n.x).multiplyScalar(this.side*X(5e3,11e3)).addScaledVector(n,X(11e3,17e3))),this.post=U().copy(e.guide).add(this.leg);let r=gn(Zi.copy(this.post).sub(i.pos));r.y=it((6800-i.pos.y)/6e3,-.3,.3),Rs(i,r,470,t,.45)}jump(t){let e=this.S.ships[0],i=this.j,n=152.5;i.deck+=t;let r=Math.min(1,i.deck/Lv),a=n*.28+n*.72*r**2.2,o=.244*Math.min(1,1.15*Math.max(0,(a-n*.72)/(n*.28))),l=e.f;i.pos.copy(e.pos).addScaledVector(l,a),i.pos.y=5.4+au(a,Dv,Nv),i.face(U(l.x*Math.cos(o),Math.sin(o),l.z*Math.cos(o))),i.speed=20+170*r,i.thr=1,i.ab=!0,i.burn=1,i.gear=1,(r>=1||e.hp<=0)&&(delete i.deck,i.speed=260,i.abCmd=!0,i.gear=0)}},ic=class{constructor(t){this.G=t,this.role=t.role,this.jammer=new ec,this.order="ATTACK",this.clock=0,this.harmAt=null,this.waited=0,this.log=[],this.think=0,this.sams=[],this.shipT=null,this.kills=this.lost=this.sunk=this.flightKills=0,this.launchIn=0,this.onDeck=Kf+Zf,this.phase="INBOUND",this.nextLaunch=2,this.nextCall=14,this.wonAt=null,this.stats={shot:0,stopped:0,guns:0,fired:0,hit:0};let e=X(-.42,.42),i=this.outward=U(Math.sin(e),0,-Math.cos(e)),n=U(-i.z,0,i.x),r=e+Math.PI/2*We([-1,1])+X(-.3,.3);this.guide=U().copy(t.base).setY(0).addScaledVector(i,vv),this.course=U(Math.sin(r),0,-Math.cos(r));let a={};this.ships=$f.map(([o,l,c])=>{a[o]=(a[o]||0)+1;let h=new eu(o,$f.filter(u=>u[0]===o).length>1?a[o]:0);return h.at=[l,c],h.face(this.course),h}),this.place(0),t.ships=[...this.ships],this.guns=new Mr(t.world,this.ships),this.guns.wear=(o,l)=>{(o!==t.player||!t.playerSafe)&&t.hurt(o,l,"CIWS")},this.guns.follow(),this.wings=[];for(let o of["SEAD","SEA"]){let l=[...ep[o][1]],c=o===this.role;if(c){let h=l.findIndex(u=>u[0]===t.key);l.splice(h>=0?h:o==="SEAD"?l.length-1:0,1)}l.forEach(([h,u],d)=>{let f=new su(h,o,d+(c?2:1),t.base,i,u);f.state="WAIT",this.wings.push(f)})}this.hawkeye=new Zl(t.world,t.base,i)}dispose(){this.guns.dispose(),this.hawkeye.dispose()}get engaged(){return this.phase==="ENGAGED"}nextToLaunch(){return this.wings.filter(t=>t.alive&&t.state==="WAIT").sort((t,e)=>t.num-e.num||(t.role!==this.role)-(e.role!==this.role))[0]}openingDone(){for(let e of this.wings)e.state==="LAUNCH"&&e.inTheAir(this,1100+300*e.num);let t=3600;for(;this.wings.filter(e=>e.airborne).length<4;)this.nextToLaunch().inTheAir(this,t),t-=900;this.clock=0,this.log=[],this.G.say("\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u5F48\u5C04\u8D77\u98DB"),this.radio("\u8266\u9577\uFF1A\u5168\u6A5F\u5347\u7A7A\uFF0C\u8DDF\u4E0A\u9818\u968A")}advance(t){let e=this.G,i=e.player;if((this.nextLaunch-=t)<=0){let o=this.nextToLaunch();o?(this.bow=!this.bow&&e.trip.phase!=="READY"&&!e.trip.computer,o.launch(this.bow?2:3,this),this.nextLaunch=Tv,e.audio.at("burner_light",o.jet.pos)):this.nextLaunch=1}if(this.engaged)return;let n=this.blueAll(),r=Math.min(1e9,...n.map(o=>tc(o.pos,this.guide)));if(this.phase==="INBOUND"){if(this.flying&&!e.trip.phase&&(this.nextCall-=t)<=0){this.nextCall=24;let o=this.guide.x-i.pos.x,l=this.guide.z-i.pos.z;this.radio(`\u9DF9\u773C\u4E00\u865F\uFF1A\u822A\u5411 ${String(Math.round((Math.atan2(o,-l)*57.296+360)%360)).padStart(3,"0")}\uFF0C\u6575\u8266\u968A ${Math.round(Math.hypot(o,l)/1e3)} \u516C\u91CC`)}r<bv&&(this.phase="BANDITS",this.radio("\u9DF9\u773C\u4E00\u865F\uFF1A\u5C71\u6771\u8266\u4E0A\u7684\u6BB2-15 \u6B63\u5728\u8D77\u98DB"),e.say("\u6BB2-15 \u8D77\u98DB\u4E86\uFF0C\u4FDD\u6301\u7DE8\u968A",!0),e.audio.play("radio",.8))}let a=Math.min(1e9,...e.jets.filter(o=>o.deck===void 0).flatMap(o=>n.map(l=>o.pos.distanceTo(l.pos))));if(r<Ev||a<wv||e.missiles.some(o=>Cs[o.kind])){this.phase="ENGAGED";for(let o of["SEAD","AIR","SEA"]){let l=this.wings.filter(c=>c.task===o&&c.alive);l.length&&this.radio(`${Sv[o]}\uFF1A${l.map(c=>c.name.replace(/ (\d) 號/,"$1")).join("\u3001")}`)}this.radio("\u9DF9\u773C\u4E00\u865F\uFF1A\u5168\u968A\u89E3\u6563\uFF0C\u81EA\u7531\u63A5\u6230"),e.say("\u81EA\u7531\u63A5\u6230\uFF0C\u968A\u53CB\u6703\u81EA\u884C\u653B\u64CA"),e.audio.play("radio",.8)}}blueAll(){let t=this.G;return[...this.flying?[t.player]:[],...this.wings.filter(e=>e.airborne).map(e=>e.jet)]}airStart(t,e,i,n){t.pos.copy(e),t.face(gn(i)),t.speed=n,t.scale=1,t.gear=0,this.G.trip.phase=null,this.G.setThrottle(.78)}addJ15(t,e,i){let n=nu("J15",t,e,i);return n.name="\u6BB2-15",n.hp=n.maxHp=100,n.n={srm:4,lrm:8,asm:0,gun:150,flare:8,chaff:8},n.pilot=new ru(n,this),this.G.jets.push(n),n}place(t){this.guide.addScaledVector(this.course,tp*t);let e=this.course;for(let i of this.ships)i.hp>0&&i.pos.copy(this.guide).addScaledVector(Zi.set(-e.z,0,e.x),i.at[0]).addScaledVector(e,i.at[1]).setY(0)}get alive(){return this.ships.filter(t=>t.hp>0)}get flying(){let t=this.G;return!t.dead&&!this.taking&&t.player.hp>0&&!t.trip.ground}blue(){let t=this.G;return[...this.flying&&!t.playerSafe?[t.player]:[],...this.wings.filter(e=>e.airborne).map(e=>e.jet)]}radars(){let t=this.ships.filter(e=>e.c.radar);return[t.filter(e=>e.hp>0&&!e.out).length,t.length]}jamming(){return this.jammer.active&&this.G.key==="EA18G"&&this.flying}sources(){let t=this.wings.filter(e=>e.jam?.active&&e.airborne).map(e=>e.jet.pos);return this.jamming()&&t.push(this.G.player.pos),t.filter(e=>e.distanceTo(this.guide)<yv)}leader(t){if(!this.engaged){let r=Pa[Math.min(4,t.num-1)],a=this.G.trip;return!this.flying||a.phase?[null,Pa[0]]:[this.G.player,t.role===this.role?r:r.map((o,l)=>o+Av[l])]}let e=this.wings.filter(r=>r.role===t.role&&r.airborne&&r.state!=="RTB"),i=Math.max(0,e.indexOf(t)),n=this.G.player;return t.role===this.role&&this.flying&&!this.G.trip.computer&&(this.order==="HOLD"||n.pos.distanceTo(t.jet.pos)<3e4&&n.vd.dot(gn(Zi.copy(this.guide).sub(n.pos),Ql))>-.15)?[n,Pa[Math.min(4,i+1)]]:i?[e[0].jet,Pa[Math.min(4,i)]]:[null,Pa[0]]}go(){return this.harmAt!==null&&this.clock>this.harmAt+12||this.waited>40}radio(t){this.log=[...this.log,[this.clock,t]].slice(-4)}arm(t,e){t.friend=!t.mine,t.by=e,t.kind==="HARM"&&this.harmAt===null&&(this.harmAt=this.clock),this.stats.fired++}jam(){let t=this.G;if(t.key==="EA18G"){if(!this.flying)return t.say("\u5347\u7A7A\u5F8C\u624D\u80FD\u5E72\u64FE");this.jammer.start()?(t.say("\u96FB\u6230\u5E72\u64FE\u958B\u555F\uFF0C\u6575\u65B9\u96F7\u9054\u8DDD\u96E2\u7E2E\u77ED"),t.audio.play("jammer",.8)):t.say(this.jammer.active?"\u5E72\u64FE\u9032\u884C\u4E2D":`\u593E\u8259\u51B7\u537B\u4E2D\uFF0C\u5269 ${Math.ceil(this.jammer.cool)} \u79D2`)}}toggle(){this.order=this.order==="HOLD"?"ATTACK":"HOLD",this.G.say(this.order==="HOLD"?this.engaged?"\u968A\u53CB\uFF1A\u4FDD\u6301\u7DE8\u968A\uFF0C\u66AB\u4E0D\u653B\u64CA":"\u63A5\u6230\u5F8C\uFF0C\u4F60\u7684\u7DE8\u968A\u6703\u7E7C\u7E8C\u8DDF\u8457\u4F60":this.engaged?"\u968A\u53CB\uFF1A\u53EF\u4EE5\u653B\u64CA":"\u63A5\u6230\u5F8C\uFF0C\u968A\u53CB\u6703\u81EA\u884C\u653B\u64CA")}choices(){let t=this.G.player;return this.ships.filter(e=>e.hp>0&&!(t.arm==="HARM"&&e.out)&&e.pos.distanceTo(t.pos)<9e4)}next(){let t=this.choices();if(!t.length)return this.G.say("\u9644\u8FD1\u6C92\u6709\u6575\u8266");this.shipT=t[(t.indexOf(this.shipT)+1)%t.length],this.G.say(`\u653B\u64CA\u76EE\u6A19\uFF1A${this.shipT.name}`)}update(t){let e=this.G,i=new Map(this.alive.map(h=>[h,h.radar.state]));this.clock+=t,this.jammer.update(t),this.place(t),this.advance(t),this.think+=t;let n=this.blue(),r=this.sources();if(this.think>=.125){for(let h of this.alive)h.look(this.think,n,e.player,e.bayK||0,e.decoys,r);this.think=0}this.defend(t),this.shoot(t,n),this.guns.follow();let a=e.missiles.filter(h=>Cs[h.kind]&&(h.mine||h.friend)),o=this.ships[0].pos;for(let h of this.guns.update(t,a.filter(u=>u.pos.distanceTo(o)<7e3),[],n.filter(u=>u.pos.distanceTo(o)<7e3),(u,d)=>e.audio.at(u,d,.9)))this.stats.guns++,this.stopped(h,!0);let l=null;for(let h of this.alive){let u=h.radar;(!l||u.k>l.k)&&(l=u),u.state==="LOCK"&&i.get(h)!=="LOCK"&&this.flying&&e.audio.play("enemy_lock",.6)}e.shipState=this.flying&&!e.playerSafe&&l?l.state:"SEARCH",e.shipK=l?.k||0,e.shipState==="LOCK"&&(e.beingLocked=!0);for(let h of e.missiles)if(h.guide&&!h.lost){let u=h.guide.tracks.get(h.target);h.dark=h.guide.hp>0&&!h.guide.out&&u?.k>=1?0:(h.dark||0)+t,h.dark>1.2&&(h.lost=!0,h.target===e.player&&e.say("\u7529\u958B\u6575\u8266\u98DB\u5F48"))}this.wings.some(h=>h.role==="SEA"&&h.airborne&&h.jet.n.asm>0&&h.jet.pos.distanceTo(this.guide)<56e3)&&(this.waited+=t);for(let h of this.wings){if(!h.alive){h.gone||(h.gone=!0,this.lost++,this.radio(`${h.name}\uFF1A\u88AB\u64CA\u843D`));continue}if(h.owed+=t,h.owed<.031&&h.jet.pos.distanceTo(e.player.pos)>3500)continue;let u=h.owed;h.owed=0,h.update(u,this)}for(let h of this.ships)h.hp<=0&&!h.gone&&(h.gone=!0,this.sunk++,h.last==="mine"?e.score+=h.kind==="CV17"?2100:300:e.score+=500,e.say(`${h.name}\u6C89\u6C92`));if(this.phase!=="INBOUND"&&this.ships[0].hp>0&&this.onDeck>0&&e.jets.length<Zf&&(this.launchIn-=t)<=0){this.launchIn=this.onDeck>Kf+1?4.5:X(14,24),this.onDeck--;let h=this.addJ15(this.ships[0].pos,this.course,0);h.deck=0,h.pilot.jump(0)}let c=this.choices();if(!c.includes(this.shipT)){let h=e.player.arm==="HARM"?["T055","T052D","T054A","CV17"]:["CV17","T055","T052D","T054A","T901"];this.shipT=c.sort((u,d)=>h.indexOf(u.kind)-h.indexOf(d.kind))[0]||null}this.ships[0].hp<=0&&!e.over&&(this.wonAt??=this.clock,this.clock>this.wonAt+7&&(e.score+=250*this.wings.filter(h=>h.alive).length,e.end(!0,`\u5C71\u6771\u8266\u5DF2\u64CA\u6C89\uFF0C\u64CA\u6C89\u6575\u8266 ${this.sunk} \u8258\uFF0C\u640D\u5931 ${this.lost} \u67B6`)))}stopped(t,e){t.hp=0,t.dead=1,this.G.world.blast(t.pos,.8),t.mine&&this.G.say(e?"\u98DB\u5F48\u88AB\u8FD1\u8FEB\u7832\u64CA\u843D":"\u98DB\u5F48\u88AB\u6575\u8266\u6514\u622A",!0)}launch(t){let e=this.G.world,i=U().copy(t.pos).setY(t.c.deck+1);if(this.G.audio.at("missile_launch",i,1),i.distanceTo(e.cam.position)<14e3)for(let n=0;n<8;n++)e.puff(i,U(X(-5,5),X(4,15),X(-5,5)),X(3,4.5),[.84,.84,.85],.5,1.6,11,0,.7)}defend(t){let e=this.G,i=e.missiles.filter(r=>Cs[r.kind]&&(r.mine||r.friend)&&r.hp>0),n=new Set(this.sams.map(r=>r.T));for(let r of this.alive){if(r.reload-=t,r.reload>0||r.stock<=0||r.out||!i.length||this.sams.filter(l=>l.ship===r).length>=r.c.rails)continue;let a=null,o=1e9;for(let l of i){let c=l.pos.distanceTo(r.pos);c>1500&&c<o&&!n.has(l)&&c<Jf[l.kind][0]*(r.kind==="T055"||r.kind==="T052D"?1:.8)*(1-.35*r.jam)&&(o=c,a=l)}a&&(this.sams.push(new iu(r,a,Jf[a.kind][1]*(r.jam>.3?Mv:1))),n.add(a),r.stock--,r.reload=X(3.6,5.6),this.stats.shot++,this.launch(r))}this.sams=this.sams.filter(r=>{let a=r.step(t);return a&&(this.stats.stopped++,this.stopped(r.T)),a===null})}shoot(t,e){let i=this.G,n=new Map;for(let r of i.missiles)r.guide&&!r.lost&&n.set(r.target,(n.get(r.target)||0)+1);for(let r of this.alive){if(r.gap-=t,r.gap>0||r.stock<=0||r.out)continue;let a=null,o=r.c.sam;for(let c of e){let h=r.tracks.get(c),u=c.pos.distanceTo(r.pos);h?.ready&&u<o&&(n.get(c)||0)<(c===i.player?2:1)&&(o=u,a=c)}if(!a)continue;n.set(a,(n.get(a)||0)+1),r.stock--,r.gap=X(7,11);let l=i.fire(r,"LRM",a,!1,U().copy(r.pos).setY(r.c.deck+3));l.f.copy(a.pos).sub(l.pos).normalize(),l.f.y+=.8,l.f.normalize(),l.speed=400,l.range=r.c.sam*1.25,l.life=46,l.tm=14,l.guide=r,l.mesh="SHIPSAM",this.launch(r),a===i.player&&i.say(`${r.name}\u767C\u5C04\u9632\u7A7A\u98DB\u5F48\uFF0C\u5074\u98DB\u4E26\u653E\u5E72\u64FE\u5F48`,!0)}}hit(t,e){if(t.isShip){t.last=e.mine?"mine":"wing",this.stats.hit++;let i=Math.max(0,t.hp-e.dmg)/t.maxHp,n=e.kind==="HARM"&&!t.out?(t.out=!0,t.tracks.clear(),e.mine&&(this.G.score+=400),`${t.name}\u96F7\u9054\u5931\u6548`):`\u547D\u4E2D${t.name}\uFF0C\u5269 ${Math.round(i*100)}%`;i>0&&(e.mine?this.G.say(n):this.radio(n))}else t.key==="J15"&&e.friend&&t.hp>0&&t.hp<=e.dmg&&(this.flightKills++,this.radio("\u968A\u53CB\u64CA\u843D\u4E00\u67B6\u6BB2-15"))}async takeover(){let t=this.G,e=this.wings.filter(u=>u.alive);if(this.taking)return;if(!e.length)return t.dead=1e9,t.end(!1,"\u5169\u500B\u7DE8\u968A\u5168\u6578\u640D\u5931");this.taking=!0;let i=u=>(u.airborne?16:0)+(u.role===this.role?8:0)+(u.state!=="RTB"?4:0)+Math.min(3,u.jet.n.asm)+u.jet.hp/1e3,n=e.sort((u,d)=>i(d)-i(u))[0],r=t.world,a,o;try{[a,o]=await Promise.all([r.aircraft(n.kind,!0,!0,n.role),Qn(n.kind)])}catch(u){console.error(u),this.taking=!1,t.dead=2;return}if(t.strike!==this||!n.alive){a.dispose(),this.taking=!1,t.strike===this&&(t.dead=.1);return}this.wings=this.wings.filter(u=>u!==n),this.role=t.role=n.role;let l=n.jet,c=n.airborne;t.become(n.kind,a,o);let h=t.player;if(this.taking=!1,c){this.airStart(h,l.pos,l.f,l.speed);for(let u of["srm","lrm","asm","flare","chaff"])h.n[u]=Math.min(h.n[u],l.n[u]);h.fuel=Math.min(h.fuel,l.fuel),h.hp=h.maxHp*Math.max(.3,l.hp/l.maxHp);for(let u of t.missiles)u.target===l&&(u.target=h)}else t.trip.ready();n.jam&&(this.jammer=n.jam),t.cut=.35,t.say(`\u63A5\u624B${n.name}\u7684\u6230\u6A5F`)}wakes(t){let e=this.G.world.cam.position,i=this.alive.sort((r,a)=>r.pos.distanceToSquared(e)-a.pos.distanceToSquared(e)),n=e.distanceTo(this.G.base)>3e4;for(let r=0;r<4;r++){let a=i[r];r===3&&!n?t[3].set(0,-42,0,320):a?t[r].set(a.pos.x,a.pos.z,Math.atan2(a.vd.x,-a.vd.z),a.len):t[r].w=0}}draw(t){let e=this.G.world,i=e.cam.position;this.guns.draw(t),this.G.film||this.hawkeye.station(this.clock);for(let n of this.sams){n.age<9&&e.glow(Zi.copy(n.pos).addScaledVector(n.f,-3),1.2,3.4,2.1,1,3),n.tr=(n.tr||0)+n.speed*t;let r=e.q.puffs<1500?34:18;if(n.pos.distanceTo(i)<14e3&&n.age<9)for(;n.tr>r;)n.tr-=r,e.puff(Zi.copy(n.pos).addScaledVector(n.f,-n.tr-3),Ql.set(X(-2,2),X(-1,2),X(-2,2)),4.5,[.92,.92,.93],.5,1.6,7)}}};var Ps=[{id:"dogfight",name:"\u7A7A\u6230",text:"\u64CA\u843D\u4E09\u6CE2\u6575\u6A5F",jets:["F22","F16","F15"]},{id:"base",name:"\u7A7A\u8ECD\u57FA\u5730\u9632\u885B",text:"\u6514\u622A\u8F5F\u70B8\u6A5F\uFF0C\u4FDD\u4F4F\u6307\u63EE\u4E2D\u5FC3",jets:["F22","F16","F15"]},{id:"carrier",name:"\u822A\u6BCD\u6253\u64CA",text:"\u64CA\u6C89\u6575\u8266\uFF0C\u4FDD\u8B77\u822A\u6BCD",jets:["F35","F18"]},{id:"strike",name:"\u9032\u653B\u822A\u6BCD\u6230\u9B25\u7FA4",text:"\u5E36\u9818\u7DE8\u968A\uFF0C\u64CA\u6C89\u5C71\u6771\u8266",jets:["EA18G","F35","F18"]}],ke=U(),Is=U(),np=U(),sp=11e3,Fv={F22:"F-22",F16:"F-16",F15:"F-15"},Uv={air:[["\u52A0\u639B AIM-120","\u5BB9\u91CF +2\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>s.bonus.lrm+=2],["\u5F37\u5316\u6A5F\u9AD4","\u6700\u5927\u8010\u4E45 +20",s=>{s.bonus.hp+=20,s.player.maxHp+=20,s.player.hp+=20}],["\u5E72\u64FE\u5F48\u83A2\u8259","\u71B1\u7130\u5F48 +10\u3001\u5E72\u64FE\u7D72 +8\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>{s.bonus.flare+=10,s.bonus.chaff+=8}]],base:[["\u6436\u4FEE\u8A2D\u65BD","\u6240\u6709\u8A2D\u65BD\u6062\u5FA9 35%",s=>s.sites.forEach(t=>{t.hp>0&&(t.hp=Math.min(t.maxHp,t.hp+t.maxHp*.35))})],["\u5347\u7D1A\u9632\u7A7A\u98DB\u5F48","\u5C04\u7A0B +25%\uFF0C\u88DD\u586B\u5FEB 30%",s=>{s.sam.range*=1.25,s.sam.rate*=.7}],["\u52A0\u639B\u5F48\u85E5","AIM-120 +2\u3001AIM-9X +1\uFF0C\u4E0B\u6B21\u88DC\u7D66\u6642\u88DD\u4E0A",s=>{s.bonus.lrm+=2,s.bonus.srm+=1}]]},nc=class{constructor(t,e,i){this.world=t,this.audio=e,this.input=i,this.state="menu",this.stage=[],this.msgs=[],this.trip=new Ta(this)}get playerSafe(){return this.trip.safe||this.dead>0}say(t,e=!1){this.msg={s:t,bad:e,t:e?3.5:3}}setThrottle(t){this.input.thr=t,this.player.thr=t}async load(t,e,i=()=>{}){let n=this.world,r=[...new Set([e,...t===3?["F18","F35","J15","DESTROYER","FRIGATE"]:t===0?["F22","F16","F15"]:["F22","F16","F15","B52","B1","B2"],...t===2?["DESTROYER","FRIGATE"]:[]])],a=0,o=r.length+3,l=c=>c.then(h=>(i(++a/o),h));await Promise.all([l(n.loadTerrain()),l(t>=2?mi("CARRIER"):Uh("airbase").then(c=>this._air??=c)),l(t>=2?Uh("deck").then(c=>this._deck??=c):Promise.resolve()),ga(),Qn(e),...t===3?[...["SHANDONG","E2D","E2DDOME","E2DPROP","E2DGEAR"].map(c=>mi(c)),...n.q.puffs>=1500?[mi("J15")]:[],mi("F18"),mi("F35"),Qn("F18"),Qn("F35")]:[],...r.map(c=>l(Promise.all([xa(c),c===e||c[0]==="B"?mi(c).catch(()=>null):null])))]),n.clouds(),n.particles()}async begin(t,e,i="AIR"){this.clear(),this.role=$i[e]?i:"AIR",this.shipState="SEARCH",this.shipK=0;let n=this.world;this.mi=t,this.key=e,this.mission=Ps[t];let r=t>=2;if(n.ocean=r,n.uni.uOcean.value=r?1:0,this.site=r?Wh.ship():Wh.base(fe.base_y),this.base=r?U(0,18,0):U(0,fe.base_y,0),r){let o=new ie;for(let l of await mi("CARRIER")){let c=new Xt(l.geo,l.mat);c.receiveShadow=!0,o.add(c)}o.add(this._deck),this.add(o)}else this.add(this._air);this.lamps=fe.lights[r?"deck":"airbase"].map(o=>({p:U(o[0],o[1],o[2]),c:[o[3]/255,o[4]/255,o[5]/255]}));let a=(o,l,c,h,u,d,f)=>Object.assign({k:o,name:l,pos:U(c,this.base.y+h,-u),hp:d,maxHp:d,r:f});if(this.sites=t===3?[]:r?[Object.assign(a("command","\u822A\u6BCD",0,-4,40,260,60),{isShip:!0})]:t===1?[a("command","\u6307\u63EE\u4E2D\u5FC3",420,10,-290,140,52),a("runway","\u8DD1\u9053",0,0,0,180,210),a("radar","\u96F7\u9054\u7AD9",-520,14,360,100,42)]:[],this.sam={range:8200,rate:1,cd:[2,3],at:[U(-750,this.base.y+14,-520),U(780,this.base.y+14,460)]},this.jets=[],this.bombers=[],this.ships=[],this.bombs=[],this.missiles=[],this.bullets=[],this.decoys=[],this.bonus={lrm:0,srm:0,hp:0,flare:0,chaff:0},this.over=null,this.wrecks=[],this.sinking=[],this.low="",this.gearWant=void 0,this.score=0,this.kills=0,this.wave=0,this.lives=3,this.time=0,this.shotGap=8,this.gap=8,this.rest=0,this.target=null,this.lockT=0,this.locked=!1,this.msg=null,this.cut=0,this.shake=0,this.flash=0,this.hitMark=0,this.dead=0,this.upgrade=null,this.ciws=0,this.lowTold="",this.craft?.dispose(),this.craft=await n.aircraft(e,!0,!0,this.role),this.crew=new Yl(n),this.guns=t===2?new Mr(n):null,this.guns&&(this.guns.wear=(o,l)=>this.hurt(o,l,"CIWS")),this.gunsTold=0,this.fx=new Jl(this),this.pit=new vr(n,e,await Qn(e)),this.pit.st=Ts(e,this.role),this.crafts=new Map,this.marks=new Map,this.newJet(!0),t===3?(this.wave=1,this.strike=new ic(this)):this.nextWave(),this.state="play",t===3){this.filmSeen?this.strike.openingDone():(this.filmSeen=!0,this.film=new Kl(this));return}this.say(t===0?"\u7B2C 1 \u6CE2\uFF1A\u6514\u622A\u6575\u6A5F":r?"\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u5F48\u5C04\u8D77\u98DB":"\u6CB9\u9580\u63A8\u5230\u5E95\uFF0C\u52A0\u901F\u5F8C\u628A\u6416\u687F\u5F80\u5F8C\u62C9\u8D77\u98DB")}add(t){this.world.scene.add(t),this.stage.push(t)}clear(){if(this.film){this.film.done=!0;for(let t of this.film.heard)try{t.stop()}catch{}this.film=null}for(let t of this.stage)this.world.scene.remove(t);this.stage=[];for(let t of this.crafts?.values()||[])t.dispose();for(let t of this.marks?.values()||[])this.world.scene.remove(t);this.crew?.dispose(),this.crew=null,this.guns?.dispose(),this.guns=null,this.strike?.dispose(),this.strike=null,this.fx=null,this.pit?.dispose(),this.pit=null,this.trip=new Ta(this),this.bayT=this.bayK=0,this.craft?.dispose(),this.craft=null,this.crafts=new Map,this.marks=new Map,this.world.uni.uWake?.value.forEach(t=>t.w=0)}newJet(t){let e=this.player=new es(this.key);if(e.maxHp=100+this.bonus.hp,e.hp=e.maxHp,this.refill(),e.abCmd=!1,this.input.ab=!1,this.dead=0,this.trip.phase=null,this.subs={},this.mi===0){let i=t?0:X(0,6.28);e.pos.set(t?0:Math.sin(i)*6e3,2600,t?6e3:Math.cos(i)*6e3),e.face(U(t?0:-Math.sin(i),0,t?-1:-Math.cos(i))),e.speed=480,this.setThrottle(.75)}else this.trip.ready()}refill(){let t=this.player,e=t.c,i=ws(this.key,this.role),n=this.bonus;t.arm=i.arm,t.max={srm:i.srm+n.srm,lrm:i.lrm+n.lrm,asm:i.asm,gun:e.gun??500,flare:20+n.flare,chaff:16+n.chaff},t.n={...t.max},t.hp=t.maxHp,t.engine=1,this.subs={},t.fuel=e.ab,this.lowTold=""}become(t,e,i){this.key=t,this.craft.dispose(),this.pit.dispose(),this.craft=e,this.pit=new vr(this.world,t,i),this.pit.st=Ts(t,this.role),this.bayT=this.bayK=0,this.newJet(),this.onJet?.()}swapReady(){let t=this.trip.phase;return this.state==="play"&&!this.over&&!this.dead&&(t==="REARM"||this.rest>0&&(!t||t==="GUIDE"))}async swap(t,e=this.role){(this.strike||this.trip.phase!=="REARM"||!$i[t])&&(e=this.role);let i=this.world,n=t===this.key,[r,a]=await Promise.all([i.aircraft(t,!0,!0,e),Qn(t)]);if(!this.swapReady())return r.dispose(),!1;let o=this.player,l=new es(t),c=this.trip.phase==="REARM";this.key=t,this.role=e,this.player=l;for(let g of["pos","q","vd"])l[g].copy(o[g]);l.axes();for(let g of["speed","scale","thr","abCmd","gear","burn","aoa","gf","stam","black","path","stick"])l[g]=o[g];let h=o.n,u=o.max,d=o.fuel/o.c.ab,f=o.hp/o.maxHp;if(l.maxHp=100+this.bonus.hp,this.refill(),c){for(let g in l.n)l.n[g]=0;if(n){l.hp=l.maxHp*f;for(let g of["gun","flare","chaff"])l.n[g]=Math.min(l.max[g],h[g])}}else{for(let g in l.n)l.n[g]=u[g]?Math.round(l.max[g]*h[g]/u[g]):0;l.hp=l.maxHp*f,l.fuel=l.c.ab*d}for(let g of this.missiles)g.target===o&&(g.target=l);return this.craft.dispose(),this.pit.dispose(),this.craft=r,this.pit=new vr(i,t,a),this.pit.st=Ts(t,e),this.bayT=this.bayK=0,c&&this.trip.rearm(),this.cut=.35,this.say(n?`\u6539\u639B${Ea[e]}\u6B66\u5668`:`\u63DB\u4E58 ${l.c.name.split(" ")[0]}`),!0}airborne(){this.say(this.strike&&!this.strike.engaged?"\u5E36\u968A\u98DB\u5411\u6575\u8266\u968A\uFF0C\u968A\u53CB\u6703\u8DDF\u4E0A":"\u5347\u7A7A\uFF0C\u7531\u4F60\u64CD\u63A7"),this.input.showStick?.()}nextWave(){let t=++this.wave;if(this.mi===0){let c=2+t,h=["F22","F16","F15"],u=this.player;for(let d=0;d<c;d++){let f=6.283*d/c+X(-.4,.4),g=X(9e3,17e3),_=d<3?h[d]:We(["F16","F16","F15","F15","F22"]),p=this.enemy(_,U(u.pos.x+Math.sin(f)*g,it(u.pos.y+X(-1e3,1800),1500,8500),u.pos.z+Math.cos(f)*g));p.face(ke.copy(u.pos).sub(p.pos).applyAxisAngle(U(0,1,0),X(-1,1)).setY(0))}this.say(`\u7B2C ${t} \u6CE2\uFF1A\u6575\u6A5F ${c} \u67B6`);return}let e=t+1,i=["B52","B1","B2"],n=t===3?[...i,We(i)]:Array.from({length:e},()=>We(["B52","B52","B1","B1","B2"])),r=X(0,6.283),a=U(Math.sin(r),0,Math.cos(r)),o=U(a.z,0,-a.x),l=X(2e4,24e3)+t*900;n.forEach((c,h)=>{let u=a.clone().multiplyScalar(l).addScaledVector(o,(h-(e-1)/2)*X(900,1400)),d=new kl(c,u,this.base);d.pos.y=X(...d.c.alt),d.name=d.c.name,this.bombers.push(d)});for(let c=0;c<t;c++){let h=this.bombers[(c>>1)%this.bombers.length],u=c&1?1:-1,d=[u*(1050+(c>>1)*280),220+(c>>1)*180],f=this.enemy(We(["F16","F16","F15","F22"]),U().copy(h.pos).addScaledVector(U().crossVectors(h.vd,U(0,1,0)),d[0]).addScaledVector(h.vd,-d[1]).add(U(0,200,0)),h,d);f.face(h.vd),f.speed=h.speed+40}if(this.mi===2)for(let c=0;c<t;c++){let h=(32+c*25+X(-7,7))/57.3,u=16e3+t*2e3+c*1800,d=(c+t)%2?"DESTROYER":"FRIGATE",f=new ts(d);f.pos.set(Math.sin(h)*u,0,-Math.cos(h)*u),f.face(ke.copy(f.pos).negate()),f.hp=f.maxHp=d==="DESTROYER"?260:210,f.speed=18+2*t,f.isShip=f.big=!0,f.name=d==="DESTROYER"?"\u9A45\u9010\u8266":"\u5DE1\u9632\u8266",f.ssm=d==="DESTROYER"?4:3,f.sam=d==="DESTROYER"?6:4,f.cd=14,f.scd=6,f.radar=new As,this.ships.push(f)}this.say(`\u7B2C ${t} \u6CE2\uFF1A\u8F5F\u70B8\u6A5F ${e} \u67B6${this.mi===2?`\u3001\u6575\u8266 ${t} \u8258`:""}`,!0),this.audio.play("scramble_alarm",.5)}enemy(t,e,i,n){let r=new es(t);r.pos.copy(e),r.speed=460,r.hp=r.maxHp=90,r.name=Fv[t];let a={F22:[2,3],F16:[2,2],F15:[3,4]}[t];return r.n={srm:a[0],lrm:a[1],flare:6,chaff:5,gun:0},r.pilot=new Es(r,i,n),this.jets.push(r),r}hostiles(){return[...this.bombers,...this.jets,...this.missiles.filter(t=>t.kind==="SSM")]}fire(t,e,i,n,r){let a=new ba(e,r||ke.copy(t.pos).addScaledVector(t.u||U(0,1,0),-1.6),t.f,i,n);return e==="JSOW"?a.speed=t.speed:t.speed&&!t.isShip&&(a.speed=Math.max(a.speed*(e==="ASM"?1:.8),t.speed*(t.scale??1)+60)),this.missiles.push(a),this.audio.at({JSOW:"jsow_release",ASM:"asm_launch",HARM:"asm_launch"}[e]||"missile_launch",a.pos,1),a}shoot(t){let e=this.player,i=t.toLowerCase();if(this.trip.computer||this.trip.phase==="READY"||this.dead)return this.say("\u5347\u7A7A\u5F8C\u624D\u80FD\u767C\u5C04");if(!e.ready(i))return;if(t==="ASM"&&!e.max.asm)return this.say("\u6C92\u6709\u53CD\u8266\u6B66\u5668\uFF0C\u56DE\u822A\u6BCD\u53EF\u6539\u639B\u5236\u6D77",!0);if(!(e.n[i]>0))return this.say({SRM:"AIM-9X",LRM:"AIM-120",ASM:Ke[e.arm]}[t]+" \u5DF2\u7528\u5B8C\uFF0C\u8ACB\u8FD4\u822A\u88DC\u5F48",!0);let n=t==="ASM"?this.shipTarget():this.target;if(!n)return this.say(t==="ASM"?this.strike?"\u9644\u8FD1\u6C92\u6709\u53EF\u653B\u64CA\u7684\u6575\u8266":"\u524D\u65B9\u6C92\u6709\u6575\u8266":"\u6C92\u6709\u76EE\u6A19");let r=n.pos.distanceTo(e.pos),a={SRM:5e3,LRM:15e3,ASM:fn(e)}[t];if(n.isShip&&t!=="ASM")return this.say(e.max.asm?`\u6253\u8239\u8ACB\u7528 ${Ke[e.arm]} \u6216\u6A5F\u7832`:"\u6253\u8239\u8ACB\u7528\u6A5F\u7832\uFF0C\u6216\u56DE\u822A\u6BCD\u6539\u639B\u5236\u6D77");if(t!=="ASM"&&!this.locked)return this.say("\u5C1A\u672A\u9396\u5B9A");if(r>a)return this.say(`\u8D85\u51FA\u5C04\u7A0B\uFF08${(r/1e3).toFixed(1)} / ${+(a/1e3).toFixed(1)} \u516C\u91CC\uFF09${t==="ASM"&&e.arm==="JSOW"?"\uFF0C\u722C\u9AD8\u6216\u52A0\u901F\u53EF\u4EE5\u6ED1\u66F4\u9060":""}`);if(t==="SRM"&&ke.copy(n.pos).sub(e.pos).normalize().dot(e.f)<.35)return this.say("\u76EE\u6A19\u4E0D\u5728\u524D\u65B9");let o=Xl(e.key,this.role)[t],l=o[Math.min(e.n[i],o.length)-1];pn[e.key].inside&&!(e.key==="F35"&&t==="SRM")&&(this.bayT=1.3);let c=this.fire(e,t==="ASM"?e.arm:t,n,!0,U(l[0],l[1],-l[2]).applyQuaternion(e.q).add(e.pos));Cs[c.kind]&&this.strike?.arm(c),e.n[i]--,e.cd[i]=t==="ASM"?2:.7,this.world.puff(e.pos,np,.8,[.9,.9,.9],.5,2,7),this.say({SRM:"FOX 2",LRM:"FOX 3",ASM:`${Ke[e.arm]} ${e.arm==="JSOW"?"\u6295\u653E":"\u767C\u5C04"}`}[t])}shipTarget(){let t=this.player;if(this.strike)return this.strike.shipT;if(this.target?.isShip)return this.target;let e=null,i=-9;for(let n of this.ships){let r=n.pos.distanceTo(t.pos),a=ke.copy(n.pos).sub(t.pos).normalize().dot(t.f);r<38e3&&a>-.25&&a*.8-r/38e3>i&&(i=a*.8-r/38e3,e=n)}return e}bullet(t,e,i,n){let r=pn[t.key]?.gun||[0,0,5];this.bullets.push({p:U(r[0],r[1],-r[2]).applyQuaternion(t.q).add(t.pos),v:e.clone().multiplyScalar(1200).addScaledVector(t.vd,t.speed*t.scale*.5),life:1.7,mine:i,at:n})}gun(t){let e=this.player;this.gunT=Math.max(-.05,(this.gunT||0)-t);let i=this.input.gun&&e.n.gun>0&&!this.trip.computer&&!this.trip.phase?.includes("READY")&&!this.dead;if(this.audio.gun(i),this.firing=i,!!i)for(;this.gunT<=0;){this.gunT+=.045,e.n.gun--;let n=e.f.clone(),r=this.target;if(r&&r.pos.distanceTo(e.pos)<1700){let a=this.lead(r).sub(e.pos).normalize();a.dot(n)>.9982&&(n=a)}n.x+=X(-.0022,.0022),n.y+=X(-.0022,.0022),n.z+=X(-.0022,.0022),this.bullet(e,n.normalize(),!0)}}lead(t){let e=this.player,i=1200+e.speed*e.scale*.5,n=U().copy(t.pos);for(let r=0;r<3;r++)n.copy(t.pos).addScaledVector(t.vd,t.speed*(t.scale??1)*n.distanceTo(e.pos)/i);return n}decoy(t,e){for(let i=0;i<(e?1:2);i++)this.decoys.push({pos:t.pos.clone().addScaledVector(t.f,-6),v:U().copy(t.vd).multiplyScalar(t.speed*t.scale*.75).add(U(X(-25,25),X(-40,-10),X(-25,25))),life:e?3.5:4,chaff:e,puff:0});(t===this.player||t.pos.distanceTo(this.player.pos)<1500)&&this.audio.at("flare_0",t.pos,.8)}counter(){let t=this.player;if(this.dead||this.trip.computer||!t.ready("cm"))return;let e=this.missiles.filter(i=>!i.mine&&i.target===t);if(t.n.flare<=0&&t.n.chaff<=0)return this.say("\u5E72\u64FE\u5F48\u5DF2\u7528\u5B8C\uFF0C\u8ACB\u8FD4\u822A\u88DC\u7D66",!0);t.cd.cm=.5,t.n.flare>0&&(t.n.flare--,this.decoy(t,!1)),t.n.chaff>0&&(e.some(i=>i.kind==="LRM")||!e.length)&&(t.n.chaff--,this.decoy(t,!0))}dropBomb(t){let e=this.sites.filter(n=>n.hp>0);if(!e.length)return;let i=e.find(n=>n.k==="command")&&Math.random()<.5?e.find(n=>n.k==="command"):We(e);this.bombs.push({pos:t.pos.clone().add(U(0,-3,0)),v:t.vd.clone().multiplyScalar(t.speed*.72),T:i,dmg:t.c.dmg,life:26,q:new he})}hurt(t,e,i,n){if(!(t.hp<=0)&&(t.hp=Math.max(0,t.hp-e),!t.k)){if(t===this.player){if(this.shake=Math.min(1,this.shake+e/45),this.flash=.5,t.hp<=0)return this.playerDown("\u4F60\u88AB\u64CA\u843D\u4E86");if(e>20&&Math.random()<.5){let r=We(["engine","radar"]);this.subs[r]||(this.subs[r]=1,r==="engine"&&(t.engine=.75),this.say(r==="engine"?"\u5F15\u64CE\u53D7\u640D\uFF0C\u63A8\u529B\u4E0B\u964D":"\u96F7\u9054\u53D7\u640D\uFF0C\u8DDD\u96E2\u7E2E\u77ED",!0))}return}if(n&&(this.hitMark=.25),t.hp<=0){let r=t.big?2.4:1.1;t.isShip&&t.radar?this.fx.sink(t):t.kind!=="SSM"&&(this.world.blast(t.pos,r,t.isShip),this.audio.at(t.pos.distanceTo(this.player.pos)<2500?"blast_kill":"blast_far_0",t.pos,1.2)),n&&(this.kills++,this.score+=t.isShip?900:t.big?600:t.kind?250:400,this.say(t.kind==="SSM"?"\u53CD\u8266\u98DB\u5F48\u5DF2\u6514\u622A":`\u64CA\u843D ${t.name||"\u76EE\u6A19"}`),t.isShip&&this.say(`\u64CA\u6C89${t.name}`)),!t.isShip&&!t.kind&&this.wrecks.push({pos:t.pos.clone(),v:U().copy(t.vd).multiplyScalar(t.speed*.6),q:t.q.clone(),t:7,c:this.crafts.get(t),s:X(-2,2)}),this.crafts.has(t)&&!t.isShip&&this.crafts.delete(t),t.isShip&&(t.sink=1,this.sinking.push(t))}}}wrecks=[];sinking=[];playerDown(t){if(this.dead)return;let e=this.player;e.hp=0,this.trip.phase=null,this.strike?this.strike.lost++:this.lives--,this.dead=4,this.world.blast(e.pos,1.5,!0),this.audio.play("crash",1),this.audio.engine(0,0),this.say(t,!0),this.lives<=0&&this.end(!1,"\u98DB\u6A5F\u5168\u6578\u640D\u5931")}end(t,e){this.over||(this.over={win:t,why:e,t:3.2},t&&(this.score+=this.sites.reduce((i,n)=>i+Math.max(0,n.hp/n.maxHp)*500,0)|0))}update(t){let e=this.world,i=this.player,n=this.input;if(this.time+=t,this.film)return this.film.update(t),this.draw(t);this.shotGap-=t;for(let r of["shake","flash","hitMark","cut"])this[r]=Math.max(0,this[r]-t);if(this.msg&&(this.msg.t-=t)<=0&&(this.msg=null),this.over&&!this.over.done&&(this.over.t-=t)<=0&&(this.over.done=!0,this.onEnd?.(this.over)),this.dead)this.dead-=t,this.dead<=0&&(this.strike?(this.dead=1,this.strike.takeover()):this.lives>0?(this.newJet(),this.say(`\u5099\u7528\u6A5F\u51FA\u52D5\uFF0C\u5269 ${this.lives} \u67B6`)):this.dead=1);else{i.cooldown(t),i.thr=n.thr,n.ab&&!this.trip.phase?i.abCmd=!0:n.ab?i.abCmd=this.trip.phase==="READY"||this.trip.phase==="GUIDE":i.abCmd=!1,!this.trip.update(t)&&this.player===i&&this.fly(t);let a=this.trip.gear();i.gear+=it(a-i.gear,-t/2.8,t/2.8),this.trip.ground&&(i.gear=1),a!==this.gearWant&&(this.gearWant!==void 0&&!this.trip.ground&&this.audio.play("gear",.7),this.gearWant=a),this.trip.computer||this.lowAmmo(),this.gun(t)}this.targets(t),this.enemies(t),this.shots(t),this.waves(t),this.draw(t)}fly(t){let e=this.player,i=this.input,n=this.site,r=this.trip.phase==="GUIDE",a=this.trip.g,o=r&&a.along<6500&&a.along>-1200&&Math.abs(a.side)<2500,l=e.pos.y-this.world.height(e.pos.x,e.pos.z);if(e.post=e.c.tvc&&e.ab&&Math.hypot(i.x,i.y)>.95&&!o&&l>700,i.expert)e.control(i.y,i.x,0,t);else{let u=e.margin(),d=o?.22:1.15,f=e.best()*(o?1:it((u-1.1)/.8,.25,1)),g=i.y*d;u<1.7&&!o&&(g=Math.min(g,.5*(u-1.15)));let _=e.pos,p=Math.hypot(e.vd.x,e.vd.z)||1,m=e.speed*e.scale,y=e.pullOut(Math.max(2,Math.min(5,e.nmax))),w=l-y,E=-9,T=it(l*.7,15,110);for(let C of r?[]:[1.5,3,5,8]){let R=this.world.height(_.x+e.vd.x*m*C,_.z+e.vd.z*m*C);C<4&&(w=Math.min(w,_.y-R-y)),E=Math.max(E,(R+T-_.y)/(m*p*C))}let v=!r&&(w<T&&e.vd.y<-.01||E>Math.max(0,e.vd.y)+.02);v?(g=Math.max(g,Math.atan(Math.max(.1,E))+.06),u<1.7&&(g=Math.min(g,Math.max(.03,.6*(u-1.1)))),f=e.best()):E>-.15&&!r&&(g=Math.max(g,E-.1));let x=it((g-Math.asin(it(e.vd.y,-1,1)))*(v?3:1.6),-.5*f,f),b=i.x*Math.min(o?.16:.62,f)*(v?.15:1);this.auto=v&&e.vd.y<.3,e.turn(b,x,t)}if(o){let u=it(105+i.thr*300,105,420)+(i.ab?60:0),d=e.speed;e.physics(t),e.speed=d+it(u-d,-20*t,10*t)}else e.physics(t);e.scale+=((o&&a.along<5200||e.pos.y-n.y<220&&Math.hypot(e.pos.x,e.pos.z)<5e3&&e.speed<330?.5144:1)-e.scale)*Math.min(1,t*.45),e.pos.y>12500&&(e.pos.y=12500,e.vd.y=Math.min(0,e.vd.y));let c=e.pos.y-3*e.gear,h=e.pos;if(this.agl=l,r&&e.gear>.95){if(n.ship){let[u,d]=n.lane(h);if(Math.abs(u)<13&&d>-92&&d<95&&c<=n.y+.05&&c>n.y-4){if(d<-1)return this.soft(5.5)?this.trip.touch():this.playerDown("\u8457\u8266\u592A\u91CD");h.y=n.y+3.05,e.vd.y=Math.max(0,e.vd.y),this.bolt||(this.bolt=1,this.say("\u6C92\u9264\u5230\uFF0C\u52A0\u6EFF\u6CB9\u9580\u91CD\u98DB",!0))}else c>n.y+30&&(this.bolt=0)}else if(Math.abs(h.x)<26&&-h.z>-1200&&-h.z<1e3&&c<=n.y)return this.soft(6.5)?this.trip.touch():this.playerDown("\u8457\u9678\u592A\u91CD")}if(n.ship){let[u,d]=n.lane(h);if(h.y<19.5&&Math.abs(h.x)<34&&-h.z>-124&&-h.z<208)return this.playerDown("\u649E\u4E0A\u822A\u6BCD")}if(h.y-(e.gear>.5?2.6:1)<this.world.height(h.x,h.z))return this.playerDown(this.world.ocean?"\u589C\u5165\u6D77\u9762":"\u649E\u4E0A\u5730\u9762");this.pull=!r&&e.vd.y<-.02&&l-e.pullOut(Math.min(6,e.nmax||5))<Math.max(60,-e.vd.y*e.speed*1.1)}soft(t){let e=this.player;return-e.vd.y*e.speed*e.scale<t&&Math.abs(e.r.y)<.3&&e.speed<215}lowAmmo(){let t=this.player,e=[];if(!this.trip.phase){for(let[i,n]of[["srm","AIM-9X"],["lrm","AIM-120"],["asm",Ke[t.arm]]])t.max[i]&&t.n[i]<t.max[i]&&t.n[i]<=(i==="asm"?0:1)&&e.push(`${n} ${t.n[i]?"\u5269 1 \u679A":"\u7528\u5B8C"}`);this.low=e.join("\u3001"),this.low&&this.low!==this.lowTold&&(this.lowTold=this.low,this.say(this.low+"\uFF0C\u53EF\u6309\u300C\u8FD4\u822A\u300D\u88DC\u5F48",!0))}}contacts(){let t=this.player,e=t.c.radar*(this.subs.radar?.6:1),i=[];for(let n of this.strike?this.jets:[...this.hostiles(),...this.ships]){let r=n.pos.distanceTo(t.pos);r>e*(n.isShip?1:it(n.sig**.5,.6,1.1))||i.push({h:n,d:r,c:ke.copy(n.pos).sub(t.pos).dot(t.f)/r})}return i}targets(t){let e=this.contacts();this.seen=e;let i=e.find(r=>r.h===this.target&&r.h.hp>0);if(!i||!this.manual&&i.c<-.05){let r=null,a=-9;for(let o of e){if(o.h.isShip&&this.hostiles().length)continue;let l=o.c*1.1-o.d/26e3+(o.h.kind==="SSM"?.15:0);l>a&&(a=l,r=o.h)}r!==this.target&&this.pickTarget(r),this.manual=!1}let n=e.find(r=>r.h===this.target);if(n&&!this.dead&&n.c>(n.d<5e3?.35:.2)&&n.d<38e3){let r=n.d<5e3?.55:1.15;this.lockT+=t,!this.locked&&this.lockT>=r&&(this.locked=!0,this.audio.play("lock_solid",.45))}else this.lockT=Math.max(0,this.lockT-t*2),this.lockT<=0&&(this.locked=!1)}pickTarget(t){this.target=t,this.lockT=0,this.locked=!1,t&&!this.trip.computer&&this.audio.play("lock_seeking",.3)}cycle(){let t=this.contacts().filter(i=>i.c>-.4).sort((i,n)=>i.d-n.d);if(!t.length)return this.say("\u96F7\u9054\u4E0A\u6C92\u6709\u76EE\u6A19");let e=t.findIndex(i=>i.h===this.target);this.pickTarget(t[(e+1)%t.length].h),this.manual=!0}enemies(t){let e=!1;for(let n of this.jets)n.pilot.update(this,t),e||=n.pilot.locking;this.beingLocked=e&&!this.playerSafe,this.strike?this.strike.update(t):this._shipRadars(t),this.shipState==="LOCK"&&(this.beingLocked=!0);for(let n of this.bombers)n.update(this,t);this.bombers=this.bombers.filter(n=>n.hp>0&&!n.away),this.jets=this.jets.filter(n=>n.hp>0);let i=this.player;if(!this.strike)for(let n of this.ships){let r=n.pos.length();if(r>9e3&&n.pos.addScaledVector(n.vd,n.speed*t),n.cd-=t,n.scd-=t,r<26e3&&n.cd<=0&&n.ssm>0){n.ssm--,n.cd=16;let o=this.fire(n,"SSM",this.sites[0],!1,n.pos.clone().add(U(0,16,0)));o.speed=240,o.name="\u53CD\u8266\u98DB\u5F48",this.say("\u6575\u8266\u767C\u5C04\u53CD\u8266\u98DB\u5F48\uFF0C\u64CA\u843D\u5B83",!0)}if(i.pos.distanceTo(n.pos)<sp&&n.radar.ready&&n.scd<=0&&n.sam>0&&!this.playerSafe&&this.shotGap<=0){n.sam--,n.scd=9,this.shotGap=this.gap;let o=this.fire(n,"LRM",i,!1,n.pos.clone().add(U(0,18,0)));o.f.copy(i.pos).sub(n.pos).normalize(),o.speed=400,o.guide=n}}if(this.ships=this.ships.filter(n=>n.hp>0),this.mi===1&&this.sam.cd.forEach((n,r)=>{if(this.sam.cd[r]-=t,this.sam.cd[r]>0)return;let a=null,o=this.sam.range;for(let l of this.bombers){let c=l.pos.distanceTo(this.sam.at[r]);c<o&&(o=c,a=l)}if(a){this.sam.cd[r]=X(4.8,6)*this.sam.rate;let l=new ba("LRM",this.sam.at[r],ke.copy(a.pos).sub(this.sam.at[r]),a,!1);l.dmg=62,l.friend=!0,l.range=this.sam.range*1.12,l.speed=420,this.missiles.push(l),this.audio.at("missile_launch",l.pos,1)}}),this.fx.update(t),this.ciws-=t,this.guns){let n=this.missiles.filter(r=>r.kind==="SSM");this.gunsTold-=t;for(let r of this.guns.update(t,n,this.bombs,[...this.bombers,...this.jets],(a,o)=>this.audio.at(a,o,.9)))this.hurt(r,9,"CIWS"),this.say("\u8FD1\u8FEB\u7832\u64CA\u843D\u53CD\u8266\u98DB\u5F48");this.gunsTold<=0&&this.guns.firingAt(n)&&(this.gunsTold=12,this.say("\u8FD1\u8FEB\u7832\u958B\u706B"))}if(this.ciws<=0&&(!this.guns||this.guns.firingAt(this.bombs))){let n=this.bombs.find(r=>r.pos.distanceTo(this.base)<1750);n&&(this.ciws=X(1.25,1.75),Math.random()<.7&&(n.life=0,this.world.blast(n.pos,.5)))}}_shipRadars(t){let e=null,i=this.player,n=this.shipState;for(let r of this.ships)r.radar.update(t,r,i,!this.playerSafe&&!this.trip.ground&&i.hp>0,this.decoys,sp,this.bayK||0),(!e||r.radar.k>e.radar.k)&&(e=r);this.shipState=e?.radar.state||"SEARCH",this.shipK=e?.radar.k||0,this.shipState==="LOCK"&&n!=="LOCK"&&this.audio.play("enemy_lock",.6);for(let r of this.missiles)r.guide&&!r.lost&&(r.dark=r.guide.hp>0&&r.guide.radar.k>=1?0:(r.dark||0)+t,r.dark>1.2&&(r.lost=!0))}shots(t){let e=this.world,i=this.player,n=this.world.cam.position;for(let a of this.decoys)a.life-=t,a.pos.addScaledVector(a.v,t),a.v.y-=9.8*t,a.v.multiplyScalar(1-.5*t),a.chaff?a.puff||(a.puff=1,e.puff(a.pos,ke.copy(a.v).multiplyScalar(.2),3,[.8,.82,.85],.35,2,12)):(a.puff-=t,a.puff<=0&&(a.puff=.06,e.puff(a.pos,ke.set(X(-4,4),X(-4,4),X(-4,4)),1.4,[.85,.85,.85],.4,1,4.5)),e.glow(a.pos,1.6*Math.min(1,a.life),3,2.3,1.3,7));this.decoys=this.decoys.filter(a=>a.life>0);for(let a of this.missiles){let o=Is.copy(a.pos),l=a.step(t,this.decoys),c=a.pos.distanceTo(o);if(l==="miss"&&(a.target===i||a.pos.distanceTo(i.pos)<300)&&this.audio.at("missile_pass",a.pos,.8),a.age<a.tm){let h=9+(e.q.puffs<1500?9:0);if(a.trail=(a.trail||0)+c,a.kind!=="SSM"&&a.pos.distanceTo(n)<16e3)for(;a.trail>h;)a.trail-=h,e.puff(ke.copy(a.pos).addScaledVector(a.f,-a.trail-2),Is.set(X(-2,2),X(-1,2),X(-2,2)),a.age<a.tb?5.5:3.6,[.9,.9,.92],.5,1.3,5.5);e.glow(ke.copy(a.pos).addScaledVector(a.f,-2),.9,3.2,2,1,3)}if(a.pos.y<34&&(a.kind==="ASM"||a.kind==="SSM")&&a.pos.distanceTo(n)<6e3&&this.fx.spray(a.pos,c,a),l==="hit"){let h=a.target,u=h.isShip&&h.radar&&Cs[a.kind];this.strike?.hit(h,a),u?(this.fx.hit(h,a),!this.strike&&h.hp>a.dmg&&this.say(`\u547D\u4E2D${h.name}\uFF0C\u5269 ${Math.round((h.hp-a.dmg)/h.maxHp*100)}%`)):e.blast(a.pos,h.isShip?2:.7),u||this.audio.at(a.pos.distanceTo(i.pos)<2500?"blast_near_0":"blast_far_0",a.pos,1),h===i?this.playerSafe||this.hurt(i,a.kind==="SRM"?34:42,a.kind):this.hurt(h,a.dmg,a.kind,a.mine),h.k==="command"&&h.hp>0&&this.say(`${h.name}\u88AB\u64CA\u4E2D`,!0),a.dead=1}else l==="shot"?(e.blast(a.pos,.8),a.dead=1):l?a.dead=1:a.pos.y<e.height(a.pos.x,a.pos.z)&&(e.blast(a.pos,.6,!0),a.dead=1)}this.missiles=this.missiles.filter(a=>!a.dead),this.incoming=this.missiles.filter(a=>!a.mine&&!a.friend&&a.target===i&&!a.lost&&!a.decoy);let r=this.hostiles().concat(this.ships);for(let a of this.bullets){let o=Is.copy(a.p);a.p.addScaledVector(a.v,t),a.life-=t;let l=ke.copy(a.p).sub(o),c=l.length();l.divideScalar(c);let h=(u,d)=>{let f=it(U().copy(u.pos).sub(o).dot(l),0,c);return U().copy(o).addScaledVector(l,f).distanceTo(u.pos)<d};if(a.mine){for(let u of r)if(u.hp>0&&h(u,u.isShip?45:u.big?21:u.kind?9:11)){this.hurt(u,u.isShip?12:18,"GUN",!0),e.puff(a.p,np,.25,[1.6,1.1,.6],1,1.5,3,1.5,0),a.life=0;break}}else a.at?a.at.hp>0&&h(a.at,11)&&(this.hurt(a.at,5,"GUN"),a.life=0):!this.playerSafe&&i.hp>0&&h(i,7)&&(this.hurt(i,4,"GUN"),a.life=0);a.p.y<e.height(a.p.x,a.p.z)&&(a.life=0),e.glow(a.p,.16,(a.mine,2.6),a.mine?1.7:.9,.5,1.5,U().copy(a.p).addScaledVector(a.v,-.013))}this.bullets=this.bullets.filter(a=>a.life>0);for(let a of this.bombs){a.life-=t;let o=a.T.pos,l=o.x-a.pos.x,c=o.z-a.pos.z,h=Math.hypot(l,c)||1,u=Math.max(120,Math.hypot(a.v.x,a.v.z)),d=Math.max(1,(a.pos.y-o.y)/Math.max(60,-a.v.y+200));a.v.x+=(l/h*Math.min(u,h/d*1.2)-a.v.x)*Math.min(1,.6*t),a.v.z+=(c/h*Math.min(u,h/d*1.2)-a.v.z)*Math.min(1,.6*t),a.v.y-=40*t,a.pos.addScaledVector(a.v,t),a.q.setFromUnitVectors(ke.set(0,0,-1),Is.copy(a.v).normalize()),a.life>0&&a.pos.y<=o.y+6&&(a.life=0,e.blast(a.pos,2.2,!0),this.audio.at("blast_far_0",a.pos,1.3),h<a.T.r+90&&a.T.hp>0&&(a.T.hp=Math.max(0,a.T.hp-a.dmg),this.say(`${a.T.name}\u88AB\u70B8\u4E2D`,!0)))}this.bombs=this.bombs.filter(a=>a.life>0);for(let a of this.sites){let o=a.hp/a.maxHp;o<.7&&Math.random()<t*(o<.35?5:2.5)&&e.puff(ke.copy(a.pos).add(Is.set(X(-12,12),4,X(-12,12))),Is.set(X(-3,3)+5,X(9,16),X(-3,3)),7,[.09,.09,.09],.7,6,34,.5,.1)}}waves(t){if(this.over||this.strike)return;if(this.sites[0]&&this.sites[0].hp<=0)return this.world.blast(this.sites[0].pos,4,!0),this.end(!1,`${this.sites[0].name}\u88AB\u6467\u6BC0`);if(!(this.mi===0?!this.jets.length:!this.bombers.length&&!this.bombs.length&&!this.ships.length&&!this.sinking.some(i=>i.sink<5)&&!this.missiles.some(i=>i.kind==="SSM"))){this.rest=0;return}if(this.jets.length){for(let i of this.jets)this.crafts.get(i)?.dispose(),this.crafts.delete(i);this.jets=[]}if(this.wave>=3)return this.end(!0,"\u4EFB\u52D9\u5B8C\u6210");this.rest||(this.rest=9,this.player.hp=Math.min(this.player.maxHp,this.player.hp+40),this.upgrade=Uv[this.mi?"base":"air"],this.say(`\u7B2C ${this.wave} \u6CE2\u6E05\u7A7A\uFF0C\u9078\u4E00\u9805\u5347\u7D1A`),this.onUpgrade?.(this.upgrade)),!(this.upgrade||this.mi===0&&this.trip.phase)&&(this.rest-=t)<=0&&this.nextWave()}choose(t){this.upgrade?.[t][2](this),this.upgrade=null}draw(t){let e=this.world,i=this.player,n=this.strike?this.strike.wings.filter(u=>u.shown).map(u=>u.jet):[],r=new Set([...this.jets,...n,...this.bombers,...this.ships,...this.sinking]);for(let u of r){let d=this.crafts.get(u);if(d===void 0){this.crafts.set(u,null);let f=this.crafts;(u.len?e.ship(u):e.aircraft(u.key,(!!u.wing||u.key==="J15")&&e.q.puffs>=1500||!!u.big&&!u.isShip,!1,u.wing?.role)).then(g=>{(u.wing||u.key==="J15")&&(g.nearD=u.wing?130:260),f===this.crafts&&r.has(u)&&(u.hp>0||u.isShip)?f.set(u,g):g.dispose()})}else d&&(d.update(u.pos,u.q,{burn:u.burn||0,gear:u.gear||0}),u.wing&&d.has&&d.setStores({SRM:u.n.srm,LRM:u.n.lrm,ASM:u.n.asm}));u.big&&u.isShip||u.ab&&e.glow(ke.copy(u.pos).addScaledVector(u.f,-8),.6,2,1.1,.7,1.6)}for(let[u,d]of this.crafts)r.has(u)||(d?.dispose(),this.crafts.delete(u));for(let u of this.wrecks)u.t-=t,u.v.y-=30*t,u.pos.addScaledVector(u.v,t),u.q.multiply(new he().setFromAxisAngle(ke.set(.3,.1,1).normalize(),u.s*t)),u.c?.update(u.pos,u.q),Math.random()<t*28&&e.puff(u.pos,ke.set(X(-4,4),4,X(-4,4)),3.5,[1,.5,.2],.8,3,15,.8),u.pos.y<e.height(u.pos.x,u.pos.z)&&(e.blast(u.pos,1.3,!0),u.t=0),u.t<=0&&u.c?.dispose();this.wrecks=this.wrecks.filter(u=>u.t>0);for(let u of this.sinking){u.sink+=t;let d=Math.min(1,u.sink/48),f=d*d*(3-2*d);u.speed*=Math.exp(-t/6),u.pos.addScaledVector(u.vd,u.speed*t),u.pos.y=-3*Math.min(1,u.sink/12)-58*Math.max(1,u.k||1)*Math.max(0,d-.22)**1.5,u.q.copy(u.q0).multiply(new he().setFromEuler(new Je(u.stern*f,0,u.list*Math.min(1,f*1.6),"XYZ"))),Math.random()<t*16&&e.puff(this.fx.local(u,We([-9,9]),0,X(-70,60),ke).setY(.6),Is.set(X(-2,2),X(2,9),X(-2,2)),3,[.86,.91,.94],.55,3,13,0,1)}this.sinking=this.sinking.filter(u=>u.sink<48),this.fx?.draw(t),this.guns?.draw(t),this.strike?.draw(t);let a=new Set([...this.missiles,...this.bombs,...this.strike?.sams||[]]);for(let u of a){let d=this.marks.get(u);d||(d=Wl(u.mesh||u.kind||"BOMB",!0),e.scene.add(d),this.marks.set(u,d)),d.position.copy(u.pos),d.quaternion.copy(u.q),d.userData.wing&&(d.userData.wing.visible=u.age>.5)}for(let[u,d]of this.marks)a.has(u)||(e.scene.remove(d),this.marks.delete(u));if(this.strike)this.strike.wakes(e.uni.uWake.value);else if(this.mi===2){let u=e.uni.uWake.value;this.ships.slice(0,3).forEach((d,f)=>u[f].set(d.pos.x,d.pos.z,Math.atan2(d.vd.x,-d.vd.z),150));for(let d=this.ships.length;d<3;d++)u[d].w=0;u[3].set(0,-42,0,320)}if(this.craft.g.visible=!this.dead&&!this.film?.hidesPlayer,!this.dead){this.craft.update(i.pos,i.q,{gear:i.gear,burn:i.burn,thr:i.thr,surf:Hf(i,t,this.trip.ground),inside:this.inside,eye:this.pit?.eye});let u=this.trip,d=u.phase==="REARM",f=d?u.had:{SRM:i.n.srm,LRM:i.n.lrm,ASM:i.n.asm};this.craft.setStores(f,d?u.fresh:null),this.bayT=Math.max(0,(this.bayT||0)-t),this.bayK=it((this.bayK||0)+(this.bayT>0||d&&u.t<u.total-2.6?t/.38:-t/.54),0,1),this.craft.setBay(this.bayK,f,d?u.fresh:null)}if(this.pit?.update(this,!!this.inside&&!this.dead,t),this.people(t),this.firing){let u=pn[i.key].gun,d=ke.set(u[0],u[1],-u[2]-1).applyQuaternion(i.q).add(i.pos);e.glow(d,.5+Math.random()*.4,3,2,.9)}if(this.trip.phase){let u=e.cam.position,d=this.site;if(u.distanceTo(this.base)<9e3)for(let f of this.lamps)e.glow(f.p,.22,f.c[0]*1.3,f.c[1]*1.3,f.c[2]*1.3,1.1)}let o=this.trip,l=this.site,c=o.phase==="ROLL",h=this.craft&&!this.dead&&l.ship?this.craft.setHook(o.phase?o.hook:0,c?Math.asin(1.9/2.6):9):null;if(h&&c&&o.hook>.02){let u=h.applyQuaternion(i.q).add(i.pos),d=[-15,15].map(g=>{let _=l.at(g,l.wire);return U(_[0],l.y+.16,-_[1])}),[,f]=l.lane(u);f>l.wire&&(u.y=Math.max(u.y,l.y+.16),this.bar(1,d[0],u,.035,2105893),this.bar(2,d[1],u,.035,2105893),o.v>8&&e.glow(u,.16,3,1.9,.8))}for(let u=0;u<3;u++)this.bars?.[u]&&(this.bars[u].visible=this.bars[u].userData.t===this.time)}people(t){let e=this.crew,i=this.trip,n=this.site;if(!e)return;e.begin();let r=n.y,a={x:n.spot?.[0],n:n.spot?.[1],y:r,chi:n.spotChi},o={x:n.launch?.[0],n:n.launch?.[1],y:r,chi:n.launchChi};this.film&&this.film.scene(t,e),i.phase&&!this.dead&&!this.film?.hidesPlayer?(i.phase==="REARM"?e.rearm(a,i.work,i.t,n.ship):i.phase==="IN"&&i.track.len-i.s<60&&e.marshal(a,i.track.len-i.s,i.t),n.ship&&["OUT","LINE","READY","TAKEOFF"].includes(i.phase)&&e.catapult(o,t,i.phase,i.t,i.phase==="OUT"||i.phase==="LINE"?0:i.s,n.run)):e.jbd=0,e.end()}bar(t,e,i,n,r){this.bars??=[];let a=this.bars[t];a||(a=this.bars[t]=new Xt(new ms(1,1,1,6).rotateX(Math.PI/2),new Fe({color:r,roughness:.5})),this.world.scene.add(a)),a.position.copy(e).add(i).multiplyScalar(.5),a.scale.set(n,n,e.distanceTo(i)),a.lookAt(i),a.visible=!0,a.userData.t=this.time}};var Sr="#7ec8ff",xi="#8dffb9",Pe="#ffc65c",Xe="#ff6257",Ai="rgba(170,255,205,.82)",sc=U(),Ov='B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif',rc=class{constructor(t){this.c=t,this.x=t.getContext("2d")}resize(t,e,i){this.w=t,this.h=e,this.safe=i;let n=Math.min(2,devicePixelRatio||1);this.c.width=t*n,this.c.height=e*n,this.x.setTransform(n,0,0,n,0,0)}clear(){this.x.clearRect(0,0,this.w,this.h)}spot(t,e){return sc.copy(t).project(e),{x:(sc.x*.5+.5)*this.w,y:(.5-sc.y*.5)*this.h,back:sc.z>1}}text(t,e,i,n=13,r=xi,a="center",o=700){let l=this.x;l.font=`${o} ${n}px ${Ov}`,l.textAlign=a,l.textBaseline="middle";let c=l.lineWidth,h=l.strokeStyle;l.lineJoin="round",l.lineWidth=2.4,l.strokeStyle="rgba(4,12,18,.45)",l.strokeText(t,e,i),l.fillStyle=r,l.fillText(t,e,i),l.lineWidth=c,l.strokeStyle=h}line(...t){let e=this.x;e.beginPath();for(let i=0;i<t.length;i+=2)i?e.lineTo(t[i],t[i+1]):e.moveTo(t[i],t[i+1]);e.stroke()}draw(t,e){if(this.my=this.w<780&&t.sites.length>1?104+this.safe.t:Math.max(this.h*.165,58+this.safe.t),this.clear(),t.film)return t.film.draw(this);let i=this.x,{w:n,h:r,safe:a}=this,o=t.player,l=n/2;if(i.lineWidth=1.6,i.strokeStyle=xi,t.dead){this._msg(t,l);return}let c=t.trip.computer;if(!c){let p=this.spot(U().copy(o.pos).addScaledVector(o.f,4e3),e),m=this.spot(U().copy(o.pos).addScaledVector(o.vd,4e3),e);m.back||(i.beginPath(),i.arc(m.x,m.y,6,0,7),i.stroke(),this.line(m.x-14,m.y,m.x-6,m.y),this.line(m.x+6,m.y,m.x+14,m.y),this.line(m.x,m.y-6,m.x,m.y-11)),p.back||(i.strokeStyle=Ai,this.line(p.x-7,p.y,p.x+7,p.y),this.line(p.x,p.y-7,p.x,p.y+7));let y=U(o.f.x,0,o.f.z).normalize(),w=U(-y.z,0,y.x);i.strokeStyle=Ai,i.save(),i.beginPath(),i.rect(l-130,r*.16,260,r*(t.inside?.42:.62)),i.clip();for(let E of[-60,-40,-20,0,20,40,60]){let T=E/57.3,v=U().copy(o.pos).addScaledVector(y,4e3*Math.cos(T));v.y+=4e3*Math.sin(T);let x=E?420:900,b=this.spot(U().copy(v).addScaledVector(w,-x),e),C=this.spot(U().copy(v).addScaledVector(w,x),e);if(b.back||C.back)continue;let R=(C.x-b.x)*.3,D=(C.y-b.y)*.3;i.setLineDash(E<0?[5,4]:[]),this.line(b.x,b.y,b.x+R,b.y+D),this.line(C.x,C.y,C.x-R,C.y-D),E&&this.text(Math.abs(E),b.x-10,b.y,10,Ai)}i.setLineDash([]),i.restore(),i.strokeStyle=xi}let h=l-(c?70:Math.min(170,n*.2)),u=l+(c?70:Math.min(170,n*.2)),d=c?r-a.b-34:r*.47,f=Math.round(o.speed),g=Math.max(0,Math.round(o.pos.y-(t.trip.phase?t.site.y+3:0)));i.lineWidth=1.2,i.strokeStyle=Ai,i.fillStyle="rgba(10,18,20,.28)";for(let[p,m]of[[h,54],[u,70]])i.fillRect(p-m/2,d-13,m,25),i.strokeRect(p-m/2,d-13,m,25);if(i.lineWidth=1.6,i.strokeStyle=xi,!c&&!t.trip.ground){let p=it((o.ps||0)/150,-1,1)*26,m=h+36,y=p<-7?Pe:xi;i.strokeStyle=Ai,this.line(m-4,d,m+4,d),Math.abs(p)>1.5&&(i.strokeStyle=i.fillStyle=y,i.lineWidth=2.5,this.line(m,d,m,d-p),i.beginPath(),i.moveTo(m,d-p-Math.sign(p)*7),i.lineTo(m-5,d-p),i.lineTo(m+5,d-p),i.fill(),i.lineWidth=1.6),i.strokeStyle=xi}if(this.text(f,h,d,18,o.lim==="STALL"?Xe:xi,"center",700),this.text("\u7BC0",h,d+21,10,Ai),this.text(g.toLocaleString(),u,d,18,t.pull?Xe:xi,"center",700),this.text(t.trip.phase?"\u516C\u5C3A\uFF08\u96E2\u8DD1\u9053\uFF09".replace("\u8DD1\u9053",t.site.ship?"\u7532\u677F":"\u8DD1\u9053"):"\u516C\u5C3A",u,d+21,10,Ai),!c){o.lim==="STALL"?Math.floor(t.time*5)%2&&this.text("\u5931\u901F\uFF0C\u653E\u9B06\u6416\u687F\u4E26\u52A0\u901F",l,r*.62,17,Xe,"center",700):o.lim&&this.text(o.lim==="G"?"G \u529B\u4E0A\u9650":"\u653B\u89D2\u4E0A\u9650",h,d+52,10,Pe),t.auto&&this.text("\u81EA\u52D5\u62C9\u8D77",l,r*.62,14,Pe,"center",700),this.text(`${o.gf.toFixed(1)} G`,h,d+37,11,o.gf>7?Pe:Ai);let p=(Math.round(Math.atan2(o.vd.x,-o.vd.z)*57.3)+360)%360;this.text(String(p).padStart(3,"0")+"\xB0",u,d+37,11,Ai)}if(this._radar(t,a),t.trip.phase==="GUIDE"&&this._gates(t,e,l),!c){for(let p of t.seen||[])if(p.h!==t.target&&p.d<4e4){let m=this.spot(p.h.pos,e);m.back||(i.strokeStyle=p.h.kind?Xe:Pe,i.globalAlpha=.75,i.beginPath(),i.moveTo(m.x,m.y-14),i.lineTo(m.x-5,m.y-21),i.lineTo(m.x+5,m.y-21),i.closePath(),i.stroke(),i.globalAlpha=1)}t.strike&&this._fleet(t,e,l),this._target(t,e,l)}if(t.hitMark>0){i.strokeStyle="#fff";let p=t.aim||{x:l,y:r*.4};for(let[m,y]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(p.x+m*7,p.y+y*7,p.x+m*14,p.y+y*14)}t.pull&&!t.auto&&o.lim!=="STALL"&&this.text("\u62C9\u8D77",l,r*.62,26,Xe,"center",800);let _=t.incoming||[];if(_.length&&!t.playerSafe){let p=Math.min(..._.map(m=>m.pos.distanceTo(o.pos)));Math.floor(t.time*5)%2&&this.text(`\u98DB\u5F48\u4F86\u8972 ${(p/1e3).toFixed(1)} \u516C\u91CC\uFF0C\u653E\u5E72\u64FE\u5F48\u4E26\u6025\u8F49`,l,this.my+25,15,Xe,"center",800),i.fillStyle=Xe;for(let m of _){let y=U().copy(m.pos).sub(o.pos),w=Math.atan2(y.dot(o.r),y.dot(o.f)),E=l+Math.sin(w)*r*.3,T=r*.47-Math.cos(w)*r*.3;i.save(),i.translate(E,T),i.rotate(w),i.beginPath(),i.moveTo(0,-9),i.lineTo(-7,6),i.lineTo(7,6),i.fill(),i.restore()}}else t.shipState==="LOCK"?this.text("\u6575\u8266\u96F7\u9054\u9396\u5B9A\uFF0C\u8CBC\u6D77\u98DB\uFF0C\u6216\u5074\u98DB\u653E\u5E72\u64FE\u5F48",l,this.my+25,14,Xe,"center",800):t.beingLocked?this.text("\u88AB\u6575\u65B9\u96F7\u9054\u9396\u5B9A",l,this.my+25,13,Pe):t.shipState==="TRACK"&&this.text(`\u6575\u8266\u96F7\u9054\u8FFD\u8E64\u4E2D ${Math.round(t.shipK*100)}%`,l,this.my+25,13,Pe);if(this._status(t,a),this._msg(t,l),o.black>.02){let p=i.createRadialGradient(l,r/2,r*.2*(1-o.black),l,r/2,r*(1.1-o.black*.6));p.addColorStop(0,`rgba(0,0,0,${Math.max(0,o.black-.5)})`),p.addColorStop(1,`rgba(0,0,0,${Math.min(1,o.black*1.6)})`),i.fillStyle=p,i.fillRect(0,0,n,r)}t.flash>0&&(i.fillStyle=`rgba(220,40,30,${t.flash*.5})`,i.fillRect(0,0,n,r))}_target(t,e,i){let n=t.target,r=this.x,a=t.player,{w:o,h:l}=this;if(t.aim=null,!n)return;let c=n.pos.distanceTo(a.pos),h=this.spot(n.pos,e),u=t.locked?Xe:xi,d=(c/1e3).toFixed(1)+" \u516C\u91CC";if(r.strokeStyle=u,h.back||h.x<40||h.x>o-40||h.y<30||h.y>l-30){let m=U().copy(n.pos).sub(a.pos).applyQuaternion(e.quaternion.clone().invert()),y=Math.atan2(m.x,m.y),w=i+Math.sin(y)*Math.min(o*.35,270),E=l*.47-Math.cos(y)*l*.29;r.save(),r.translate(w,E),r.rotate(y),r.fillStyle=u,r.beginPath(),r.moveTo(0,-11),r.lineTo(-7,5),r.lineTo(0,1),r.lineTo(7,5),r.fill(),r.restore(),this.text(`${n.name||"\u76EE\u6A19"} ${d}`,w,E+(E>l*.5?-18:20),11,u);return}let f=15;t.locked&&(r.beginPath(),r.moveTo(h.x,h.y-f-3),r.lineTo(h.x+f+3,h.y),r.lineTo(h.x,h.y+f+3),r.lineTo(h.x-f-3,h.y),r.closePath(),r.stroke());for(let[m,y]of[[1,1],[1,-1],[-1,1],[-1,-1]])this.line(h.x+m*f,h.y+y*(f-7),h.x+m*f,h.y+y*f,h.x+m*(f-7),h.y+y*f);let g=t.strike?.shipT&&this.spot(U().copy(t.strike.shipT.pos).setY(t.strike.shipT.c.deck+12),e),_=g&&!g.back&&Math.abs(g.x-h.x)<120&&Math.abs(g.y-h.y)<60;_?this.text(`${n.name||"\u76EE\u6A19"}\u3000${d}`,h.x+f+60,h.y-6,11,u,"left"):this.text(`${n.name||"\u76EE\u6A19"}\u3000${d}`,h.x,h.y+f+13,11,u);let p=n.hp/n.maxHp;if(p<1&&(r.fillStyle="rgba(0,0,0,.4)",r.fillRect(h.x-16,h.y-f-9,32,3),r.fillStyle=u,r.fillRect(h.x-16,h.y-f-9,32*p,3)),!t.locked&&t.lockT>0&&(r.beginPath(),r.arc(h.x,h.y,f+8,-1.57,-1.57+6.28*Math.min(1,t.lockT/(c<5e3?.55:1.15))),r.stroke()),t.locked&&this.text(n.isShip?a.n.asm?c<fn(a)?`${Ke[a.arm]} \u53EF\u767C\u5C04`:`\u5C04\u7A0B ${(fn(a)/1e3).toFixed(0)} \u516C\u91CC\uFF0C\u518D\u9AD8\u6216\u518D\u8FD1\u4E00\u9EDE`:"\u7528\u6A5F\u7832\u653B\u64CA":c<5e3?"AIM-9X \u53EF\u767C\u5C04":c<15e3?"AIM-120 \u53EF\u767C\u5C04":"\u63A5\u8FD1\u4E2D",_?h.x+f+60:h.x,_?h.y-21:h.y-f-18,11,Xe,_?"left":"center"),c<1700){let m=this.spot(t.lead(n),e);m.back||(t.aim=m,r.strokeStyle=Pe,r.beginPath(),r.arc(m.x,m.y,9,0,7),r.stroke(),r.fillStyle=Pe,r.fillRect(m.x-1.5,m.y-1.5,3,3),this.text("\u6A5F\u7832",m.x,m.y-16,10,Pe))}}_radar(t,e){let i=this.x,n=Math.min(44,this.h*.115),r=e.l+14+n,a=e.t+10+n,o=t.player,l=n/(t.strike?48e3:26e3),c=Math.atan2(o.f.x,-o.f.z),h=Math.cos(c),u=Math.sin(c);i.fillStyle="rgba(6,20,26,.42)",i.beginPath(),i.arc(r,a,n,0,7),i.fill(),i.strokeStyle="rgba(141,255,185,.35)",i.lineWidth=1,i.stroke(),i.beginPath(),i.arc(r,a,n/2,0,7),i.stroke();let d=(f,g,_,p)=>{let m=f.x-o.pos.x,y=-(f.z-o.pos.z),w=(m*h-y*u)*l,E=(m*u+y*h)*l,T=Math.hypot(w,E);T>n-3&&(w*=(n-3)/T,E*=(n-3)/T),i.fillStyle=g,p?i.fillRect(r+w-_,a-E-_,2*_,2*_):(i.beginPath(),i.arc(r+w,a-E,_,0,7),i.fill())};i.save(),i.beginPath(),i.arc(r,a,n,0,7),i.clip();for(let f of t.ships){let g=f.radar.state;if(g==="SEARCH")continue;let _=f.pos.x-o.pos.x,p=o.pos.z-f.pos.z,m=r+(_*h-p*u)*l,y=a-(_*u+p*h)*l;i.strokeStyle=g==="LOCK"?Xe:Pe,i.lineWidth=g==="LOCK"?1.8:1,t.strike||(i.beginPath(),i.arc(m,y,11e3*l,0,7),i.stroke()),this.line(r,a,m,y)}if(i.restore(),d(t.base,Sr,3,!0),t.strike){for(let f of t.strike.alive)d(f.pos,f===t.strike.shipT?"#fff":f.out?Ai:Xe,2.4,!0);for(let f of t.strike.wings)f.airborne&&d(f.jet.pos,Sr,1.8)}for(let f of t.seen||[])d(f.h.pos,f.h===t.target?"#fff":f.h.kind?Xe:Pe,f.h.big?3:2.2,f.h.isShip);for(let f of t.incoming||[])d(f.pos,Xe,2);i.fillStyle=xi,i.beginPath(),i.moveTo(r,a-5),i.lineTo(r-3.5,a+4),i.lineTo(r+3.5,a+4),i.fill(),i.lineWidth=1.6}_status(t,e){let i=this.x,n=e.l+14+2*Math.min(44,this.h*.115)+12,r=t.player,a=e.t+18,o=(l,c,h)=>{this.text(l,n,a,11,"#e6f4ee","left"),i.fillStyle="rgba(6,20,26,.5)",i.fillRect(n+58,a-3,62,6),i.fillStyle=c<.35?Xe:c<.7?Pe:h,i.fillRect(n+58,a-3,62*it(c,0,1),6),a+=16};o("\u6A5F\u9AD4",r.hp/r.maxHp,xi);for(let l of t.sites)o(l.name,l.hp/l.maxHp,"#7ec8ff");if(t.strike)return this._flights(t,n,a,e);this.text(`\u7B2C ${t.wave} / 3 \u6CE2\u3000\u5269 ${t.hostiles().filter(l=>!l.kind).length+t.ships.length}\u3000\u6A5F ${t.lives}`,n,a,11,"#e6f4ee","left")}_flights(t,e,i,n){let r=t.strike,a=this.x,o=r.ships[0],l=o.hp/o.maxHp,[c,h]=r.radars(),u="#e6f4ee",d=g=>r.wings.filter(_=>_.role===g&&_.alive).length+(r.role===g&&!t.dead?1:0);if(this.text("\u5C71\u6771\u8266",e,i,11,u,"left"),a.fillStyle="rgba(6,20,26,.5)",a.fillRect(e+58,i-3,62,6),a.fillStyle=Xe,a.fillRect(e+58,i-3,62*it(l,0,1),6),this.text(`\u6575\u8266 ${r.alive.length}/7\u3000\u96F7\u9054 ${c}/${h}\u3000\u6BB2-15 ${t.jets.length}`,e,i+16,11,u,"left"),this.text(`\u58D3\u5236 ${d("SEAD")}/5\u3000\u53CD\u8266 ${d("SEA")}/5\u3000\u968A\u53CB${r.engaged?r.order==="HOLD"?"\u5F85\u547D":"\u653B\u64CA":"\u7DE8\u968A\u4E2D"}`,e,i+32,11,Sr,"left"),t.trip.computer)return;let f=n.t+10+2*Math.min(44,this.h*.115)+18;f=Math.max(f,i+52);for(let[g,_]of r.log.slice().reverse())r.clock-g<7&&(this.text(_,n.l+14,f,11,"rgba(214,232,240,.9)","left",400),f+=15)}_fleet(t,e,i){let n=t.strike,r=this.x,a=t.player,{w:o,h:l}=this,c=[];for(let h of n.wings)if(h.airborne){let u=h.jet.pos.distanceTo(a.pos);if(u>9e3)continue;let d=this.spot(h.jet.pos,e);if(d.back)continue;r.strokeStyle=Sr,this.line(d.x-5,d.y-11,d.x,d.y-16,d.x+5,d.y-11),u<3500&&this.text(h.name,d.x,d.y-25,10,Sr)}for(let h of[...n.alive].sort((u,d)=>(d===n.shipT)-(u===n.shipT))){let u=h.pos.distanceTo(a.pos),d=h===n.shipT;if(u>8e4&&!d)continue;let f=this.spot(U().copy(h.pos).setY(h.c.deck+12),e),g=d?Pe:h.out?Ai:Xe;if(f.back||f.x<40||f.x>o-40||f.y<30||f.y>l-30){if(!d)continue;let p=U().copy(h.pos).sub(a.pos).applyQuaternion(e.quaternion.clone().invert()),m=Math.atan2(p.x,p.y),y=i+Math.sin(m)*Math.min(o*.3,230),w=l*.47-Math.cos(m)*l*.25;r.save(),r.translate(y,w),r.rotate(m),r.fillStyle=Pe,r.beginPath(),r.moveTo(0,-9),r.lineTo(-6,5),r.lineTo(6,5),r.fill(),r.restore(),this.text(`${h.name} ${(u/1e3).toFixed(0)} \u516C\u91CC`,y,w+18,11,Pe);continue}if(r.strokeStyle=g,r.lineWidth=d?2:1.2,r.strokeRect(f.x-7,f.y-5,14,10),r.lineWidth=1.6,!(!d&&c.some(p=>Math.abs(p[0]-f.x)<62&&Math.abs(p[1]-f.y)<34))&&(c.push([f.x,f.y]),this.text(d?`${h.name}\u3000${(u/1e3).toFixed(0)} \u516C\u91CC`:h.name,f.x,f.y+16,d?12:10,g),d)){let p=fn(a),m=h.c.radar?h.out?"\u96F7\u9054\u5931\u6548":h.jam>.3?"\u96F7\u9054\u53D7\u5E72\u64FE":"\u96F7\u9054\u904B\u4F5C\u4E2D":"\u6C92\u6709\u96F7\u9054";this.text(m,f.x,f.y+30,10,h.out?Ai:h.jam>.3?Sr:Pe),this.text(a.n.asm?u<p?`${Ke[a.arm]} \u53EF\u767C\u5C04`:`\u5C04\u7A0B ${(p/1e3).toFixed(0)} \u516C\u91CC`:`${Ke[a.arm]} \u7528\u5B8C\uFF0C\u8FD4\u822A\u88DC\u5F48`,f.x,f.y-15,11,a.n.asm&&u<p?Xe:Pe)}}}_msg(t,e){t.msg&&this.text(t.msg.s,e,this.my,16,t.msg.bad?Pe:"#eafff3","center",700),t.trip.label&&t.trip.computer&&this.text(t.trip.label,e,this.my+21,12,Ai)}_gates(t,e,i){let n=this.x,{o:r,r:a}=t.trip.gates(),o=t.trip.g;for(let l of r){if(o&&l.d>o.along-40)continue;let c=[[-1,-.62],[1,-.62],[1,.62],[-1,.62]].map(([h,u])=>this.spot(U().copy(l.p).addScaledVector(a,h*l.w).add(U(0,u*l.w,0)),e));c.some(h=>h.back)||(n.strokeStyle=xi,n.globalAlpha=it(1.15-(o.along-l.d)/4200,.25,1),n.beginPath(),c.forEach((h,u)=>u?n.lineTo(h.x,h.y):n.moveTo(h.x,h.y)),n.closePath(),n.stroke())}if(n.globalAlpha=1,!!o)if(o.along>6500||o.along<-300){let l=t.site,c=[Math.sin(l.chi),Math.cos(l.chi)],h=U(l.touch[0]-c[0]*6e3,l.y+330,-(l.touch[1]-c[1]*6e3)),u=this.spot(h,e),d=t.player,f=h.distanceTo(d.pos);if(!u.back&&u.x>20&&u.x<this.w-20&&u.y>20&&u.y<this.h-20)n.strokeStyle=xi,n.strokeRect(u.x-12,u.y-12,24,24),this.text(`\u9032\u5834\u9EDE ${(f/1e3).toFixed(1)} \u516C\u91CC`,u.x,u.y+24,11);else{let g=U().copy(h).sub(d.pos),_=Math.atan2(g.dot(d.r),g.dot(d.f));this.text(`${_>0?"\u53F3\u8F49 \u25B6":"\u25C0 \u5DE6\u8F49"}\u3000\u9032\u5834\u9EDE ${(f/1e3).toFixed(1)} \u516C\u91CC`,i,this.h*.3,13)}}else{let l=t.player.speed,c=t.player.c.vref;this.text(`${Math.round(o.along)} \u516C\u5C3A\u3000${o.high>12+o.along*.012?"\u504F\u9AD8":o.high<-8-o.along*.012?"\u504F\u4F4E":"\u9AD8\u5EA6\u6B63\u78BA"}\u3000${l>c+25?"\u592A\u5FEB":l<c-18?"\u592A\u6162":"\u901F\u5EA6\u6B63\u78BA"}\uFF08${c} \u7BC0\uFF09`,i,this.h*.74,13,Math.abs(o.high)<12+o.along*.012?xi:Pe)}}};var ou=["ext_idle","ext_mil","ext_ab","int_mil","wind_low","gun_loop","warning","enemy_lock","roll"],Bv=["gun_tail","missile_launch","missile_pass","blast_near_0","blast_far_0","blast_kill","crash","flare_0","altitude_warning","lock_seeking","lock_solid","reload","gear","tyre","scramble_alarm","burner_light","asm_launch","jsow_release","ship_hit","ship_sink","ciws","jammer","hawkeye","klaxon","radio"],ac=class{constructor(){this.b={},this.l={},this.volume=1,this.listener=null}unlock(){if(this.c){this.c.state!=="running"&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let i=e.createDynamicsCompressor();this.out=e.createGain(),this.out.gain.value=this.volume,this.out.connect(i),i.connect(e.destination),e.resume();for(let n of[...ou,...Bv])fetch(Rf(n)).then(r=>r.arrayBuffer()).then(r=>new Promise((a,o)=>e.decodeAudioData(r,a,o))).then(r=>{this.b[n]=r,ou.includes(n)&&this._loop(n,r)}).catch(r=>console.warn("sound",n,r))}_loop(t,e){let i=this.c,n=e.sampleRate,r=Math.round(.06*n),a=Math.round(.12*n),o=e.length-2*r-a;if(o<n*.2){this._run(t,e);return}let l=i.createBuffer(1,o,n),c=e.getChannelData(0),h=l.getChannelData(0);for(let u=0;u<o;u++){let d=u<a?u/a:1;h[u]=c[r+u]*d+(u<a?c[r+o+u]*(1-d):0)}this._run(t,l)}_run(t,e){let i=this.c.createBufferSource(),n=this.c.createGain();i.buffer=e,i.loop=!0,n.gain.value=0,i.connect(n),n.connect(this.out),i.start(),this.l[t]={s:i,g:n}}set(t,e,i=1){let n=this.l[t];if(!n)return;let r=this.c.currentTime;n.g.gain.setTargetAtTime(e,r,.08),n.s.playbackRate.setTargetAtTime(i,r,.12)}play(t,e=1,i=1,n=0){let r=this.b[t];if(!r||this.c.state!=="running")return;let a=this.c.createBufferSource(),o=this.c.createGain();if(a.buffer=r,a.playbackRate.value=i,o.gain.value=e,a.connect(o),this.c.createStereoPanner){let l=this.c.createStereoPanner();l.pan.value=n,o.connect(l),l.connect(this.out)}else o.connect(this.out);return a.start(),a}at(t,e,i=1,n=0){let r=this.listener;if(!r)return this.play(t,i);let a=e.x-r.position.x,o=e.y-r.position.y,l=e.z-r.position.z,c=Math.hypot(a,o,l),h=r.matrixWorld.elements,u=Math.max(n,i*Math.min(1,260/(c+120))*1.3);if(u<.015)return;let d=Math.min(2.5,c/1400)*1e3,f=(a*h[0]+o*h[1]+l*h[2])/(c+1)*.7;setTimeout(()=>this.play(t,u,.94+Math.random()*.12,f),d)}engine(t,e,i=0,n=!1){let r=n?.45:1;this.set("ext_idle",t>.01?.28*(1-t*.7)*r:0,.9+t*.4),this.set("ext_mil",n?0:.5*t*t,.75+t*.35),this.set("int_mil",n?.6*t:0,.8+t*.3),this.set("ext_ab",.65*e*r,1),this.set("wind_low",Math.min(.5,(i/900)**2*.6)*(n?1.2:.7),.8+i/1400)}gun(t){t!==this.g&&(this.g=t,this.set("gun_loop",t?.8:0),t||this.play("gun_tail",.6))}alarms(t,e,i){this.set("warning",t?.5:0),this.set("enemy_lock",e&&!t?.25:0),this.set("roll",i,.7+i)}quiet(t){this.c&&(t?this.c.suspend():this.c.resume())}silence(){for(let t of ou)this.set(t,0);this.g=!1}};var ot=s=>document.querySelector(s),ji=document.body,lc=new URLSearchParams(location.search),lp=matchMedia("(pointer: coarse)").matches,kt={quality:lp?"medium":"high",expert:!1,invert:!1,sens:1,volume:1,mission:0,jet:"F22",load:{F35:"AIR",F18:"SEA"},flight:"SEAD"};try{let s=JSON.parse(localStorage.getItem("vd-mobile")||"{}");Object.assign(kt,s,{load:{...kt.load,...s.load}})}catch{}lc.get("q")&&(kt.quality=lc.get("q"));var Oa=()=>{try{localStorage.setItem("vd-mobile",JSON.stringify(kt))}catch{}},Jt={x:0,y:0,thr:.75,ab:!1,gun:!1,get expert(){return kt.expert}},ge=new ac,cu=new rc(ot("#hud"));ge.volume=kt.volume;var xe,Q,Ri="load",ze="chase",ue={a:0,e:.12,d:22,on:!1,back:0},rs=new he,Ns=null,as=0,lu=!1;function kv(){let s=getComputedStyle(ot("#probe"));return{l:parseFloat(s.paddingLeft)||0,r:parseFloat(s.paddingRight)||0,t:parseFloat(s.paddingTop)||0,b:parseFloat(s.paddingBottom)||0}}function xu(){xe?.resize(),cu.resize(innerWidth,innerHeight,kv()),ji.classList.toggle("tall",innerHeight>innerWidth)}addEventListener("resize",xu);addEventListener("orientationchange",()=>setTimeout(xu,300));var Fa=s=>{Ri=s,ji.dataset.mode=s},yi=s=>{document.querySelectorAll(".panel").forEach(t=>t.hidden=t.id!==s),ji.classList.toggle("modal",!!s)},hu=ot("#stick"),cp=ot("#knob"),Er=null,La=null,oc=56,rp=s=>{let t=Math.abs(s);return t<.06?0:Math.sign(s)*((t-.06)/.94)**1.35};ot("#padL").addEventListener("pointerdown",s=>{if(Er===null){Er=s.pointerId,La=[s.clientX,s.clientY],hu.style.transform=`translate(${La[0]}px,${La[1]}px)`,hu.classList.add("on");try{s.currentTarget.setPointerCapture(Er)}catch{}s.preventDefault()}});var zv=s=>{if(s.pointerId!==Er)return;let t=(s.clientX-La[0])/oc,e=(s.clientY-La[1])/oc,i=Math.hypot(t,e);i>1&&(t/=i,e/=i),cp.style.transform=`translate(${t*oc}px,${e*oc}px)`,Jt.x=it(rp(t)*kt.sens,-1,1),Jt.y=it(rp(e)*kt.sens,-1,1)*(kt.invert?-1:1)},Hv=s=>{s.pointerId===Er&&(Er=null,Jt.x=Jt.y=0,cp.style.transform="",hu.classList.remove("on"))};ot("#padL").addEventListener("pointermove",zv);for(let s of["pointerup","pointercancel","lostpointercapture"])ot("#padL").addEventListener(s,Hv);var Qe={a:0,e:0},ap=0,Ds=new Map,Da=0,cc=ot("#padR");cc.addEventListener("pointerdown",s=>{let t=performance.now();t-ap<300&&ze==="pit"&&(Qe.a=Qe.e=0),ap=t,Ds.set(s.pointerId,[s.clientX,s.clientY]);try{cc.setPointerCapture(s.pointerId)}catch{}Da=0});cc.addEventListener("pointermove",s=>{let t=Ds.get(s.pointerId);if(!t)return;let e=s.clientX-t[0],i=s.clientY-t[1];if(Ds.set(s.pointerId,[s.clientX,s.clientY]),Ds.size>1){let n=[...Ds.values()],r=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1]);Da&&(ue.d=it(ue.d*Da/r,12,90)),Da=r;return}if(ze==="pit"&&Q.inside){Qe.a=it(Qe.a-e*.006,-2.6,2.6),Qe.e=it(Qe.e-i*.005,-1,1.2);return}ue.a-=e*.008,ue.e=it(ue.e+i*.006,-1.2,1.35),ue.on=!0,ue.back=1.6});for(let s of["pointerup","pointercancel"])cc.addEventListener(s,t=>{Ds.delete(t.pointerId),Da=0});var Ua=ot("#thr"),hc=null,hp=s=>{let t=Ua.getBoundingClientRect();Jt.thr=it(1-(s.clientY-t.top-14)/(t.height-28),0,1)};Ua.addEventListener("pointerdown",s=>{hc=s.pointerId;try{Ua.setPointerCapture(hc)}catch{}hp(s)});Ua.addEventListener("pointermove",s=>{s.pointerId===hc&&hp(s)});for(let s of["pointerup","pointercancel"])Ua.addEventListener(s,()=>hc=null);var oi=(s,t,e)=>{let i=ot(s);i.addEventListener("pointerdown",n=>{n.preventDefault(),i.classList.add("down");try{i.setPointerCapture(n.pointerId)}catch{}t(),navigator.vibrate?.(8)});for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,()=>{i.classList.remove("down"),e?.()})};oi("#gun",()=>Jt.gun=!0,()=>Jt.gun=!1);oi("#srm",()=>Q.shoot("SRM"));oi("#lrm",()=>Q.shoot("LRM"));oi("#asm",()=>Q.shoot("ASM"));oi("#cm",()=>Q.counter());oi("#jam",()=>Q.strike?.jam());oi("#order",()=>Q.strike?.toggle());oi("#ship",()=>Q.strike?.next());oi("#ab",()=>{Jt.ab=!Jt.ab,Jt.ab&&(Jt.thr=1)});oi("#next",()=>Q.cycle());oi("#view",()=>{ze={chase:"pit",pit:"orbit",orbit:"chase"}[ze],ue.a=0,ue.e=ze==="orbit"?.25:.12,ue.on=!1,Qe.a=Qe.e=0,Q.say({chase:"\u8FFD\u5C3E\u8996\u89D2",pit:"\u5EA7\u8259\u8996\u89D2\uFF0C\u62D6\u66F3\u8F49\u982D\uFF0C\u9EDE\u5169\u4E0B\u56DE\u6B63",orbit:"\u74B0\u7E5E\u8996\u89D2\uFF0C\u62D6\u66F3\u756B\u9762\u8F49\u52D5"}[ze])});oi("#rtb",()=>{let s=Q.trip;if(!Q.dead){if(s.computer&&s.phase!=="TRANSIT"&&s.phase!=="FINAL")return Q.say("\u5730\u52E4\u4F5C\u696D\u4E2D\uFF0C\u53EF\u6309\u300C\u5FEB\u8F49\u300D");if(s.phase==="READY")return Q.say("\u5DF2\u5728\u5730\u9762");ot("#rtbNo").textContent=s.phase?"\u53D6\u6D88\u8FD4\u822A":"\u7E7C\u7E8C\u4F5C\u6230",yi("rtbP")}});oi("#swap",()=>up());oi("#skip",()=>Q.trip.skip());oi("#pause",()=>uc(!0));oi("#filmX",()=>Q.film?.end());ot("#rtbA").onclick=()=>{yi(),Q.trip.start(!0)};ot("#rtbM").onclick=()=>{yi(),Q.trip.computer&&Q.trip.release("\u7531\u4F60\u64CD\u63A7"),Q.trip.start(!1)};ot("#rtbNo").onclick=()=>{yi(),Q.trip.phase&&Q.trip.cancel()};var Na=!1,Fs="AIR";function up(){Q.swapReady()&&(Fs=Q.role,ot("#upP").hidden=!0,dp(),yi("swapP"))}function dp(){let s=Q.player.key,t=Q.trip.phase==="REARM",e=t&&!Q.strike&&Q.mission.jets.some(i=>$i[i]);ot("#swapH").textContent=e?"\u6230\u6A5F\u8207\u6B66\u5668\u642D\u914D":"\u63DB\u6230\u6A5F",ot("#swapS").textContent=e?"\u5148\u9078\u5236\u7A7A\u6216\u5236\u6D77\uFF0C\u518D\u9EDE\u6230\u6A5F\u3002\u5730\u52E4\u6703\u91CD\u65B0\u639B\u5F48\u4E26\u5168\u90E8\u88DD\u6EFF\u3002":t?"\u5730\u52E4\u6703\u628A\u65B0\u6230\u6A5F\u7684\u5F48\u85E5\u5168\u90E8\u88DD\u6EFF\u3002":"\u7A7A\u4E2D\u63DB\u6A5F\u6703\u4FDD\u7559\u76EE\u524D\u7684\u5F48\u85E5\u3001\u8010\u4E45\u6BD4\u4F8B\uFF0C\u8981\u88DC\u5F48\u8ACB\u8FD4\u822A\u3002",ot("#swapR").innerHTML=e?du(Fs):"",ot("#swapJ").innerHTML=Q.mission.jets.map(i=>{let[n,r]=Ln[i].name.split(/ (.+)/),a=ws(i,Fs),o=i===s&&Fs===Q.role;return`<button data-k="${i}" aria-pressed="${o}"><b>${n}</b><span>${r}</span><span>${a.srm?`AIM-9X ${a.srm}\u3000`:""}AIM-120 ${a.lrm}${a.asm?`\u3000${Ke[a.arm]} ${a.asm}`:""}</span><span>${o?"\u76EE\u524D\u99D5\u99DB":i===s?"\u6539\u639B\u9019\u7D44\u6B66\u5668":`\u6700\u5927\u904E\u8F09 ${Ln[i].g} G`}</span></button>`}).join("")}ot("#swapR").onclick=s=>{let t=s.target.closest("button")?.dataset.role;t&&!Na&&(Fs=t,dp())};var uu=()=>{yi(),Q.upgrade&&(ot("#upP").hidden=!1),as=performance.now()};ot("#swapNo").onclick=()=>{Na||uu()};ot("#swapJ").onclick=async s=>{let t=s.target.closest("button")?.dataset.k;if(!(!t||Na)){if(t===Q.player.key&&Fs===Q.role)return uu();Na=!0,ot("#swapS").textContent=t===Q.player.key?"\u6539\u639B\u4E2D":"\u63DB\u6A5F\u4E2D";try{await Q.swap(t,Fs)&&(kt.jet=t,$i[t]&&!Q.strike&&(kt.load[t]=Q.role),Oa(),vu(),Qe.a=Qe.e=0),uu()}catch(e){console.error(e),ot("#swapS").textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21"}Na=!1}};var uc=s=>{Ri!=="play"||Q.over?.done||!ot("#swapP").hidden||s&&!ot("#upP").hidden||(yi(s?"pauseP":null),ge.quiet(s),s||(as=performance.now()))};ot("#resume").onclick=()=>uc(!1);ot("#restart").onclick=()=>{ge.quiet(!1),mc()};ot("#quit").onclick=ot("#endMenu").onclick=()=>{ge.quiet(!1),pu()};ot("#again").onclick=()=>mc();document.addEventListener("visibilitychange",()=>{document.hidden?Ri==="play"?uc(!0):ge.quiet(!0):Ri!=="play"&&ge.quiet(!1)});for(let s of["pointerup","touchend","keydown"])addEventListener(s,()=>ge.unlock(),{passive:!0});for(let s of["contextmenu","gesturestart","dblclick","selectstart"])addEventListener(s,t=>t.preventDefault());addEventListener("touchmove",s=>{s.target.closest(".scroll")||s.preventDefault()},{passive:!1});var dc=new Set;addEventListener("keydown",s=>{if(Ri!=="play"||s.repeat||Q.film&&s.code!=="Enter"&&s.code!=="Escape")return;dc.add(s.code);let t={Digit1:()=>Q.shoot("LRM"),Digit2:()=>Q.shoot("SRM"),Digit3:()=>Q.shoot("ASM"),KeyF:()=>Q.counter(),KeyX:()=>{Jt.ab=!Jt.ab,Jt.ab&&(Jt.thr=1)},Tab:()=>Q.cycle(),KeyT:()=>Q.cycle(),KeyV:()=>ot("#view").dispatchEvent(new PointerEvent("pointerdown")),KeyR:()=>ot("#rtb").dispatchEvent(new PointerEvent("pointerdown")),Enter:()=>Q.film?Q.film.end():Q.trip.skip(),Digit5:()=>up(),KeyJ:()=>Q.strike?.jam(),KeyN:()=>Q.strike?.toggle(),KeyY:()=>Q.strike?.next(),Escape:()=>uc(ot("#pauseP").hidden)}[s.code];t&&(t(),s.preventDefault())});addEventListener("keyup",s=>dc.delete(s.code));addEventListener("blur",()=>{dc.clear(),Jt.gun=!1});function Gv(s){let t=i=>dc.has(i),e=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(t);if(e||Jt.kb){let i=(t("KeyD")||t("ArrowRight")?1:0)-(t("KeyA")||t("ArrowLeft")?1:0),n=(t("KeyS")||t("ArrowDown")?1:0)-(t("KeyW")||t("ArrowUp")?1:0);Jt.x+=(i-Jt.x)*Math.min(1,8*s),Jt.y+=(n-Jt.y)*Math.min(1,8*s),Jt.kb=e,e||(Jt.x=Jt.y=0)}t("ShiftLeft")&&(Jt.thr=Math.min(1,Jt.thr+s*.6)),t("ControlLeft")&&(Jt.thr=Math.max(0,Jt.thr-s*.6)),t("Space")!==!!Jt.sp&&(Jt.sp=t("Space"),Jt.gun=Jt.sp)}var _u=()=>Ps[kt.mission].id==="strike",yu=()=>_u()?kt.flight:kt.load[kt.jet],du=(s,t=Ea)=>`<div class="role" role="group" aria-label="${t===Ea?"\u6B66\u5668\u642D\u914D":"\u7DE8\u968A"}">${Object.entries(t).map(([e,i])=>`<button data-role="${e}" aria-pressed="${e===s}">${i}</button>`).join("")}</div>`,vu=()=>{let s=Q.player;ji.classList.toggle("noasm",!s.max.asm),ot("#asm").firstChild.data=Ke[s.arm]||"",ji.classList.toggle("growler",s.key==="EA18G"),ji.classList.toggle("strike",!!Q.strike)};ot("#spec").onclick=s=>{let t=s.target.closest("button")?.dataset.role;t&&(_u()?kt.flight=t:kt.load[kt.jet]=t,fc(),Oa(),pc())};var Ki=(s,t)=>`<dt>${s}</dt><dd>${t}</dd>`;function fc(){ot("#missions").innerHTML=Ps.map((i,n)=>`<button data-i="${n}" aria-pressed="${n===kt.mission}"><img src="img/${i.id}-s.jpg" alt=""><span><b>${i.name}</b><span>${i.text}</span></span></button>`).join("");let s=Ps[kt.mission].jets;s.includes(kt.jet)||(kt.jet=s[0]),ot("#jets").innerHTML=s.map(i=>{let[n,r]=Ln[i].name.split(/ (.+)/);return`<button data-k="${i}" aria-pressed="${i===kt.jet}"><b>${n}</b><span>${r}</span></button>`}).join("");let t=Ln[kt.jet],e=ws(kt.jet,yu());ot("#spec").innerHTML=`<b>${t.role}</b><dl>${Ki("\u6975\u901F",{F22:2.23,F16:2.03,F15:2.21,F35:1.57,F18:1.59,EA18G:1.55}[kt.jet].toFixed(1)+" \u99AC\u8D6B")}${Ki("\u6700\u5927\u904E\u8F09",t.g+" G")}${e.srm?Ki("AIM-9X",e.srm):""}${Ki("AIM-120",e.lrm)}${e.asm?Ki(Ke[e.arm],e.asm):""}${kt.jet==="EA18G"?Ki("ALQ-99",3):""}</dl>${_u()?du(kt.flight,ip):$i[kt.jet]?du(kt.load[kt.jet]):""}`}ot("#missions").onclick=s=>{let t=s.target.closest("button");t&&(kt.mission=+t.dataset.i,fc(),Oa(),pc())};ot("#jets").onclick=s=>{let t=s.target.closest("button");t&&(kt.jet=t.dataset.k,fc(),Oa(),pc())};var fu=0;async function pc(){let s=++fu,t=kt.jet,e=await xe.aircraft(t,!0,!1,yu());if(s!==fu||Ri!=="menu")return e.dispose();Ns?.dispose(),Ns=e,Ns.setStores({SRM:9,LRM:9,ASM:9}),Vv(t)}var _i=null,Un={a:0,drag:null};function Vv(s){let t=document.createElement("canvas");t.width=1024,t.height=640;let e=t.getContext("2d");e.font="900 760px Stencil, Impact, sans-serif",e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle="#14191c",e.fillText(s==="EA18G"?"18G":s.slice(1),512,590,1e3);let i=new En(t);i.colorSpace=Ne,_i||(_i=new Xt(new gs(1,.625),new Wi({transparent:!0,opacity:.82,toneMapped:!1,fog:!1,depthWrite:!1})),_i.frustumCulled=!1,xe.scene.add(_i)),_i.material.map?.dispose(),_i.material.map=i,_i.material.needsUpdate=!0,_i.visible=!0}ot("#menu").addEventListener("pointerdown",s=>{s.target.closest("button")||(Un.drag=[s.pointerId,s.clientX])});addEventListener("pointermove",s=>{Un.drag?.[0]===s.pointerId&&(Un.a-=(s.clientX-Un.drag[1])*.008,Un.drag[1]=s.clientX)});for(let s of["pointerup","pointercancel"])addEventListener(s,()=>Un.drag=null);function pu(){Q.clear(),Q.over=null,ge.silence(),yi(),Fa("menu"),fc(),pc()}var fp=()=>{let s=document.documentElement;lp&&!document.fullscreenElement&&s.requestFullscreen&&s.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})};ot("#go").onclick=()=>{ge.unlock(),fp(),mc()};var Wv=s=>{document.querySelector("#load source")?.remove(),ot("#art").src=`img/${s}.jpg`,ot("#art").style.objectPosition="50% 25%"};async function mc(){if(!lu){lu=!0,yi(),fu++,Wv(Ps[kt.mission].id),Fa("load"),ot("#bar").style.width="4%",ot("#loadT").textContent=`\u524D\u5F80${Ps[kt.mission].name}`;try{await Q.load(kt.mission,kt.jet,s=>ot("#bar").style.width=s*100+"%"),Ns?.dispose(),Ns=null,_i&&(_i.visible=!1),await Q.begin(kt.mission,kt.jet,yu()),ze="chase",Qe.a=Qe.e=0,rs.copy(Q.player.q),ue={a:0,e:.12,d:22,on:!1,back:0},vu(),as=performance.now(),Fa("play"),xe.scale=1,xe.slow=1/60,xe.hold=5}catch(s){console.error(s),ot("#loadT").textContent="\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762"}lu=!1}}ot("#helpB").onclick=()=>yi("helpP");ot("#setB").onclick=ot("#setB2").onclick=()=>{pp(),yi("setP")};ot("#credB").onclick=()=>yi("credP");document.querySelectorAll(".close").forEach(s=>s.onclick=()=>yi(Ri==="play"?"pauseP":null));function pp(){for(let s of document.querySelectorAll("[data-set]")){let t=s.dataset.set;for(let e of s.children)e.setAttribute("aria-pressed",String(kt[t])===e.dataset.v),e.onclick=()=>{let i=e.dataset.v;i=i==="true"?!0:i==="false"?!1:isNaN(i)?i:+i;let n=kt[t]!==i;kt[t]=i,Oa(),t==="volume"&&(ge.volume=i,ge.out&&(ge.out.gain.value=i)),pp(),t==="quality"&&n&&(ot("#setNote").textContent="\u756B\u8CEA\u6703\u5728\u91CD\u65B0\u6574\u7406\u9801\u9762\u5F8C\u5957\u7528\u3002")}}}var br=U(),mp=U(),mu=new he,op=new Je,Xv={TRANSIT:[.5,.22,30],FINAL:[2.5,.1,26],ROLL:[2.2,.14,30],IN:[-.8,.3,26],REARM:[.9,.28,17],OUT:[.7,.25,24],LINE:[2.7,.12,20],TAKEOFF:[2.35,.08,27]};function qv(s){if(Q.film){Q.inside=!1,Q.film.camera(xe.cam),rs.copy(Q.player.q);return}let t=Q.player,e=xe.cam,i=Q.trip;Q.cut>0&&rs.copy(t.q);let n=62,r=i.computer&&!ue.on&&ze!=="pit";if(Q.view=ze,ue.back>0&&!Ds.size&&(ue.back-=s,ue.back<=0&&ze!=="orbit"&&(ue.on=!1)),i.computer&&ze==="orbit"&&(r=!ue.on),Q.dead){e.position.y+=s*4,e.lookAt(t.pos);return}if(Q.inside=ze==="pit"&&!i.ground||ze==="pit"&&i.phase==="READY",Q.inside){let a=Q.pit.eye,o=Qe.a,l=1-Math.min(1,Math.abs(o)/1.2);e.position.copy(br.set(a[0]-Math.sin(o)*.1,a[1]-.05*(1-Math.cos(o)),-a[2]).applyQuaternion(t.q).add(t.pos)),op.set(Qe.e-.087*l,o,0,"YXZ"),e.quaternion.copy(t.q).multiply(mu.setFromEuler(op)),n=62+t.burn*3,xe.cam.near=.1,t.burn>.3&&(e.position.y+=(Math.random()-.5)*.0015*t.burn)}else{if(xe.cam.near=1,r||ze==="orbit"||ue.on||ze==="pit"){let o=ue.a,l=ue.e,c=ue.d,h=Math.atan2(-t.f.x,-t.f.z);if(r){let u=Xv[i.phase]||[.5,.2,26];o=u[0]+i.t*.045,l=u[1],c=u[2]}ze==="orbit"&&!ue.on&&!r&&(ue.a+=s*.12),br.set(Math.sin(h+o)*Math.cos(l),Math.sin(l),Math.cos(h+o)*Math.cos(l)).multiplyScalar(c).add(t.pos),e.position.copy(br),e.up.set(0,1,0),e.lookAt(t.pos),rs.copy(t.q)}else{rs.slerp(t.q,1-Math.exp(-5.5*s));let o=20+t.burn*3+Math.min(5,t.speed*.004);br.set(0,5.2,o).applyQuaternion(rs).add(t.pos),e.position.copy(br),e.quaternion.copy(rs).multiply(mu.setFromAxisAngle(mp.set(1,0,0),-.075)),ue.a=0,ue.e=.12,n=62+t.burn*5}let a=Math.max(xe.height(e.position.x,e.position.z)+1.6,i.phase&&Math.hypot(e.position.x,e.position.z)<(Q.site.ship?130:1500)?Q.site.y+1.5:-99);e.position.y<a&&(e.position.y=a,(r||ue.on||ze==="orbit")&&e.lookAt(t.pos))}if(Q.shake>0||Q.firing){let a=(Q.shake*.5+(Q.firing?.035:0))*(Q.inside?.08:1);e.position.x+=(Math.random()-.5)*a,e.position.y+=(Math.random()-.5)*a}(Math.abs(e.fov-n)>.05||e.near!==e.userData.n)&&(e.fov+=(n-e.fov)*Math.min(1,5*s),e.userData.n=e.near,e.updateProjectionMatrix())}var Ls={srm:ot("#srm i"),lrm:ot("#lrm i"),asm:ot("#asm i"),gun:ot("#gun i"),cm:ot("#cm i"),fill:ot("#thr div"),pct:ot("#thr span")},ss=(s,t)=>{s.textContent!==t&&(s.textContent=t)};function gu(){if(ji.classList.toggle("cinema",!!Q.film),Q.film)return;let s=Q.player,t=Q.trip,e=s.n;ss(Ls.srm,""+e.srm),ss(Ls.lrm,""+e.lrm),ss(Ls.asm,""+e.asm),ss(Ls.gun,""+e.gun),ss(Ls.cm,`${e.flare}/${e.chaff}`),Ls.fill.style.height=Jt.thr*100+"%",ss(Ls.pct,Math.round(Jt.thr*100)+"%");let i=Q.target,n=i?i.pos.distanceTo(s.pos):1e9,r=(l,c,h)=>ot(l).classList.toggle(c,h);r("#srm","ready",Q.locked&&n<5e3&&e.srm>0&&!i?.isShip),r("#lrm","ready",Q.locked&&n<15e3&&e.lrm>0&&!i?.isShip),r("#ab","lit",s.ab||Jt.ab&&t.phase==="READY"),r("#ab","out",s.lock>0),r("#cm","warn",!!Q.incoming?.length&&!Q.playerSafe),r("#rtb","warn",!!Q.low&&!t.phase),r("#srm","none",!e.srm),r("#lrm","none",!e.lrm),r("#asm","none",!e.asm),s.lock>0&&(Jt.ab=!1);let a=Math.round(Math.max(0,s.fuel/s.c.ab)*50)*2;a!==gu.f&&(gu.f=a,ot("#ab").style.setProperty("--f",a+"%"));let o=Q.strike;if(o){let l=o.jammer,c=ot("#jam");ss(c.querySelector("i"),l.active?`${Math.ceil(l.left)} \u79D2`:l.cool>0?`\u51B7\u537B ${Math.ceil(l.cool)}`:"\u5C31\u7DD2"),c.classList.toggle("ready",l.active),c.classList.toggle("none",!l.active&&!l.ready),ss(ot("#order"),o.order==="HOLD"?"\u968A\u53CB\u653B\u64CA":"\u968A\u53CB\u5F85\u547D");let h=o.shipT;ot("#asm").classList.toggle("ready",!!h&&e.asm>0&&h.pos.distanceTo(s.pos)<fn(s))}ji.classList.toggle("film",!!t.computer),ot("#swap").hidden=!Q.swapReady(),ot("#skip").hidden=!["TRANSIT","IN","REARM","OUT"].includes(t.phase)}function gp(s){if(Ri==="play"&&!ji.classList.contains("modal")&&!ji.classList.contains("tall")){Gv(s);let t=s>1/45?2:1;for(let e=0;e<t;e++)xe.sk=0,Q.update(s/t);Yv(),gu()}Ri==="play"&&qv(s)}function Yv(){let s=Q.player,t=Q.trip;if(ge.c){if(ge.listener=xe.cam,Q.film){ge.engine(...Q.film.noise),ge.alarms(!1,!1,0);return}Q.dead||ge.engine(t.computer?{TRANSIT:.6,FINAL:.3,ROLL:.1,IN:.15,REARM:.03,OUT:.15,LINE:.9,TAKEOFF:1}[t.phase]:s.thr,s.burn,s.speed*s.scale,ze==="pit"),ge.alarms(!!Q.incoming?.length&&!Q.playerSafe,Q.beingLocked,(t.phase==="ROLL"||t.phase==="READY"||t.phase==="TAKEOFF")&&s.pos.y<Q.site.y+3.2?Math.min(.5,t.v/90):0),Q.pull&&Q.time-(ge.pt||-9)>1.6&&(ge.pt=Q.time,ge.play("altitude_warning",.7))}}function xp(s){if(Ri==="menu"&&Ns){Un.drag||(Un.a+=s*.1);let t=Un.a+2.45,e=xe.cam,i=U(0,3e3,0);e.near=1,e.fov=40,e.updateProjectionMatrix(),e.position.set(Math.sin(t)*31,3005,Math.cos(t)*31),e.lookAt(i);let n=innerWidth;e.setViewOffset(n,innerHeight,-n*.05,innerHeight*.03,n,innerHeight),_i&&(_i.quaternion.copy(e.quaternion),_i.position.copy(i).addScaledVector(br.copy(i).sub(e.position).normalize(),24).add(mp.set(0,3.2,0)),_i.scale.setScalar(46*Math.min(1,e.aspect/2.16)**.9)),Ns.update(i,mu.identity(),{}),xe.shadowAt(i,!0),xe.sk=0,xe.render(s),e.clearViewOffset(),cu.clear();return}if(Ri==="play"){let t=Q.player;xe.shadowAt(t.pos,!0),xe.render(ji.classList.contains("modal")?0:s),cu.draw(Q,xe.cam),xe.sk=0}}function _p(s){if(requestAnimationFrame(_p),document.hidden)return;let t=Math.min(.05,(s-as)/1e3||.016);Ri==="play"&&s-as<200&&xe.adapt((s-as)/1e3),as=s,gp(t),xp(t)}(async()=>{try{if(!window.DecompressionStream||!document.createElement("canvas").getContext("webgl2"))throw new Error("old");Fa("load"),await Ef(),xe=new Gl(ot("#scene"),kt.quality),Q=new nc(xe,ge,Jt),xu(),Q.onJet=()=>{vu(),Qe.a=Qe.e=0,rs.copy(Q.player.q)},Q.onUpgrade=s=>{ot("#ups").innerHTML=s.map((t,e)=>`<button data-i="${e}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join(""),ot("#upP").hidden=!1},ot("#ups").onclick=s=>{let t=s.target.closest("button");t&&(Q.choose(+t.dataset.i),ot("#upP").hidden=!0)},Q.onEnd=s=>{ot("#endT").textContent=s.win?"\u4EFB\u52D9\u6210\u529F":"\u4EFB\u52D9\u5931\u6557",ot("#endP").className="panel "+(s.win?"win":"lose"),ot("#endS").textContent=s.why,ot("#endD").innerHTML=Ki("\u64CA\u843D",Q.kills)+(Q.strike?Ki("\u968A\u53CB\u64CA\u843D",Q.strike.flightKills)+Ki("\u64CA\u6C89\u6575\u8266",`${Q.strike.sunk} / 7`)+Ki("\u6211\u65B9\u640D\u5931",Q.strike.lost):"")+Ki("\u5F97\u5206",Q.score.toLocaleString()),ot("#upP").hidden=!0,yi("endP"),ge.silence()},window.VD={game:Q,world:xe,input:Jt,step:gp,render:xp,audio:ge,get mode(){return Ri},setView:s=>ze=s,head:Qe,set:kt,start:mc,orbit:()=>ue},await Promise.all(["900 40px Stencil","700 14px B612","14px B612"].map(s=>document.fonts.load(s))).catch(()=>{}),lc.has("still")?pu():(ot("#loadBox").hidden=!0,ot("#startB").hidden=!1,ot("#startB").onclick=()=>{ge.unlock(),fp(),ot("#loadBox").hidden=!1,ot("#startB").hidden=!0,pu()}),lc.has("still")||requestAnimationFrame(s=>{as=s,_p(s)})}catch(s){console.error(s),Fa("load"),ot("#loadT").textContent=s.message==="old"?"\u9019\u500B\u700F\u89BD\u5668\u592A\u820A\uFF0C\u8ACB\u66F4\u65B0\u7CFB\u7D71\uFF08iPhone \u9700\u8981 iOS 16.4 \u4EE5\u4E0A\uFF09":"\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u91CD\u65B0\u6574\u7406\u9801\u9762"}})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
