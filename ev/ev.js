(()=>{var _0=0,nf=1,x0=2;var sa=1,y0=2,mo=3,ps=0,Ln=1,Dn=2,ra=0,go=1,sf=2,rf=3,af=4,v0=5;var aa=100,M0=101,b0=102,S0=103,T0=104,A0=200,w0=201,E0=202,R0=203,of=204,lf=205,C0=206,k0=207,P0=208,I0=209,L0=210,D0=211,N0=212,U0=213,F0=214,lu=0,cu=1,uu=2,Ka=3,hu=4,du=5,fu=6,pu=7,Fu=0,O0=1,B0=2,ms=0,cf=1,uf=2,hf=3,Wl=4,df=5,ff=6,pf=7,zd="attached",z0="detached",mf=300,oa=301,_o=302,xo=303,Ou=304,ki=1e3,Ri=1001,qa=1002,cn=1003,Bu=1004;var la=1005;var gn=1006,yo=1007;var ei=1008;var ci=1009,gf=1010,_f=1011,vo=1012,zu=1013,qi=1014,vi=1015,Gn=1016,Gu=1017,Vu=1018,ca=1020,xf=35902,yf=35899,vf=1021,Mf=1022,Ii=1023,Ds=1026,Xs=1027,Hu=1028,Wu=1029,Ar=1030,Xu=1031;var Yu=1033,Xl=33776,Yl=33777,Kl=33778,ql=33779,Ku=35840,qu=35841,Zu=35842,ju=35843,Ju=36196,$u=37492,Qu=37496,eh=37488,th=37489,Zl=37490,nh=37491,ih=37808,sh=37809,rh=37810,ah=37811,oh=37812,lh=37813,ch=37814,uh=37815,hh=37816,dh=37817,fh=37818,ph=37819,mh=37820,gh=37821,_h=36492,xh=36494,yh=36495,vh=36283,Mh=36284,jl=36285,bh=36286;var qr=2300,Zr=2301,au=2302,Gd=2303,Vd=2400,Hd=2401,Wd=2402,G0=2500;var bf=0,Jl=1,Mo=2,V0=3200;var $l=0,H0=1,Ys="",$t="srgb",Zn="srgb-linear",ul="linear",Ot="srgb";var ou=7680;var W0=519,X0=512,Y0=513,K0=514,Sf=515,q0=516,Z0=517,Tf=518,Af=519,wf=35044;var Ef="300 es",Ci=2e3,Za=2001;function j1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function J1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j0(){let n=ja("canvas");return n.style.display="block",n}var Sm={},Ja=null;function hl(...n){let e="THREE."+n.shift();Ja?Ja("log",e,...n):console.log(e,...n)}function J0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=J0(n);let e="THREE."+n.shift();if(Ja)Ja("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=J0(n);let e="THREE."+n.shift();if(Ja)Ja("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Kr(...n){let e=n.join(" ");e in Sm||(Sm[e]=!0,ze(...n))}function $0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Q0={[lu]:lu,[uu]:fu,[hu]:hu,[Ka]:du,[cu]:cu,[fu]:uu,[pu]:pu,[du]:Ka},cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tm=1234567,al=Math.PI/180,jr=180/Math.PI;function Zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function Rf(n,e){return(n%e+e)%e}function $1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Q1(n,e,t){return n!==e?(t-n)/(e-n):0}function ol(n,e,t){return(1-t)*n+t*e}function e_(n,e,t,i){return ol(n,e,1-Math.exp(-t*i))}function t_(n,e=1){return e-Math.abs(Rf(n,e*2)-e)}function n_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function i_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function s_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function r_(n,e){return n+Math.random()*(e-n)}function a_(n){return n*(.5-Math.random())}function o_(n){n!==void 0&&(Tm=n);let e=Tm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function l_(n){return n*al}function c_(n){return n*jr}function u_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function h_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d_(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*u,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(n,e){if(e.constructor===Float32Array)return n;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pf(n,e){if(e.constructor===Float32Array)return n;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var wr={DEG2RAD:al,RAD2DEG:jr,generateUUID:Zi,clamp:mt,euclideanModulo:Rf,mapLinear:$1,inverseLerp:Q1,lerp:ol,damp:e_,pingpong:t_,smoothstep:n_,smootherstep:i_,randInt:s_,randFloat:r_,randFloatSpread:a_,seededRandom:o_,degToRad:l_,radToDeg:c_,isPowerOfTwo:u_,ceilPowerOfTwo:h_,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:d_,normalize:Pf,denormalize:kf},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+_*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+_*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Am.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Am.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fd.copy(this).projectOnVector(e),this.sub(fd)}reflect(e){return this.sub(fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fd=new P,Am=new jn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],_=s[0],g=s[3],m=s[6],y=s[1],M=s[4],v=s[7],b=s[2],T=s[5],x=s[8];return r[0]=a*_+o*y+l*b,r[3]=a*g+o*M+l*T,r[6]=a*m+o*v+l*x,r[1]=c*_+u*y+h*b,r[4]=c*g+u*M+h*T,r[7]=c*m+u*v+h*x,r[2]=d*_+f*y+p*b,r[5]=d*g+f*M+p*T,r[8]=d*m+f*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pd.makeScale(e,t)),this}rotate(e){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pd.makeRotation(-e)),this}translate(e,t){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pd=new st,wm=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f_(){let n={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ot&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(s.r=Ya(s.r),s.g=Ya(s.g),s.b=Ya(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ys?ul:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zn]:{primaries:e,whitePoint:i,transfer:ul,toXYZ:wm,fromXYZ:Em,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:wm,fromXYZ:Em,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}var vt=f_();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ya(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ia,mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ia===void 0&&(Ia=ja("canvas")),Ia.width=e.width,Ia.height=e.height;let s=Ia.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ia}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},p_=0,$a=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(md(s[a].image)):r.push(md(s[a]))}else r=md(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function md(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var m_=0,gd=new P,_n=class n extends cs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=gn,a=ei,o=Ii,l=ci,c=n.DEFAULT_ANISOTROPY,u=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=Zi(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=mf;_n.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,b=(m+1)/2,T=(u+d)/4,x=(h+_)/4,S=(p+g)/4;return M>v&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=x/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=x/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gu=class extends cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $a(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends gu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},dl=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _u=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,h,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,f,p,_,g)}set(e,t,i,s,r,a,o,l,c,u,h,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/La.setFromMatrixColumn(e,0).length(),r=1/La.setFromMatrixColumn(e,1).length(),a=1/La.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,_=c*h;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,_=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g_,e,__)}lookAt(e,t,i){let s=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),fr.crossVectors(i,_i),fr.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),fr.crossVectors(i,_i)),fr.normalize(),Lc.crossVectors(_i,fr),s[0]=fr.x,s[4]=Lc.x,s[8]=_i.x,s[1]=fr.y,s[5]=Lc.y,s[9]=_i.y,s[2]=fr.z,s[6]=Lc.z,s[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],y=i[3],M=i[7],v=i[11],b=i[15],T=s[0],x=s[4],S=s[8],L=s[12],E=s[1],k=s[5],D=s[9],F=s[13],C=s[2],B=s[6],V=s[10],G=s[14],ee=s[3],z=s[7],q=s[11],Z=s[15];return r[0]=a*T+o*E+l*C+c*ee,r[4]=a*x+o*k+l*B+c*z,r[8]=a*S+o*D+l*V+c*q,r[12]=a*L+o*F+l*G+c*Z,r[1]=u*T+h*E+d*C+f*ee,r[5]=u*x+h*k+d*B+f*z,r[9]=u*S+h*D+d*V+f*q,r[13]=u*L+h*F+d*G+f*Z,r[2]=p*T+_*E+g*C+m*ee,r[6]=p*x+_*k+g*B+m*z,r[10]=p*S+_*D+g*V+m*q,r[14]=p*L+_*F+g*G+m*Z,r[3]=y*T+M*E+v*C+b*ee,r[7]=y*x+M*k+v*B+b*z,r[11]=y*S+M*D+v*V+b*q,r[15]=y*L+M*F+v*G+b*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],y=l*f-c*d,M=o*f-c*h,v=o*d-l*h,b=a*f-c*u,T=a*d-l*u,x=a*h-o*u;return t*(_*y-g*M+m*v)-i*(p*y-g*b+m*T)+s*(p*M-_*b+m*x)-r*(p*v-_*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],y=t*o-i*a,M=t*l-s*a,v=t*c-r*a,b=i*l-s*o,T=i*c-r*o,x=s*c-r*l,S=u*_-h*p,L=u*g-d*p,E=u*m-f*p,k=h*g-d*_,D=h*m-f*_,F=d*m-f*g,C=y*F-M*D+v*k+b*E-T*L+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return e[0]=(o*F-l*D+c*k)*B,e[1]=(s*D-i*F-r*k)*B,e[2]=(_*x-g*T+m*b)*B,e[3]=(d*T-h*x-f*b)*B,e[4]=(l*E-a*F-c*L)*B,e[5]=(t*F-s*E+r*L)*B,e[6]=(g*v-p*x-m*M)*B,e[7]=(u*x-d*v+f*M)*B,e[8]=(a*D-o*E+c*S)*B,e[9]=(i*E-t*D-r*S)*B,e[10]=(p*T-_*v+m*y)*B,e[11]=(h*v-u*T-f*y)*B,e[12]=(o*L-a*k-l*S)*B,e[13]=(t*k-i*L+s*S)*B,e[14]=(_*M-p*b-g*y)*B,e[15]=(u*b-h*M+d*y)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,_=a*u,g=a*h,m=o*h,y=l*c,M=l*u,v=l*h,b=i.x,T=i.y,x=i.z;return s[0]=(1-(_+m))*b,s[1]=(f+v)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+M)*x,s[9]=(g-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=La.set(s[0],s[1],s[2]).length(),o=La.set(s[4],s[5],s[6]).length(),l=La.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let c=1/a,u=1/o,h=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=u,Wi.elements[5]*=u,Wi.elements[6]*=u,Wi.elements[8]*=h,Wi.elements[9]*=h,Wi.elements[10]*=h,t.setFromRotationMatrix(Wi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ci,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Ci)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Za)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ci,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Ci)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Za)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},La=new P,Wi=new Qe,g_=new P(0,0,0),__=new P(1,1,1),fr=new P,Lc=new P,_i=new P,Rm=new Qe,Cm=new jn,us=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cm.setFromEuler(this),this.setFromQuaternion(Cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x_=0,km=new P,Da=new jn,Es=new Qe,Dc=new P,jo=new P,y_=new P,v_=new jn,Pm=new P(1,0,0),Im=new P(0,1,0),Lm=new P(0,0,1),Dm={type:"added"},M_={type:"removed"},Na={type:"childadded",child:null},_d={type:"childremoved",child:null},Zt=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new us,i=new jn,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new st}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Da.setFromAxisAngle(e,t),this.quaternion.multiply(Da),this}rotateOnWorldAxis(e,t){return Da.setFromAxisAngle(e,t),this.quaternion.premultiply(Da),this}rotateX(e){return this.rotateOnAxis(Pm,e)}rotateY(e){return this.rotateOnAxis(Im,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,t){return km.copy(e).applyQuaternion(this.quaternion),this.position.add(km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pm,e)}translateY(e){return this.translateOnAxis(Im,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dc.copy(e):Dc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(jo,Dc,this.up):Es.lookAt(Dc,jo,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),Da.setFromRotationMatrix(Es),this.quaternion.premultiply(Da.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dm),Na.child=e,this.dispatchEvent(Na),Na.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M_),_d.child=e,this.dispatchEvent(_d),_d.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Es.multiply(e.parent.matrixWorld)),e.applyMatrix4(Es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dm),Na.child=e,this.dispatchEvent(Na),Na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,y_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,v_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new P(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},b_={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function xd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Rf(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xd(a,r,e+1/3),this.g=xd(a,r,e),this.b=xd(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=eg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return vt.workingToColorSpace(zn.copy(this),e),Math.round(mt(zn.r*255,0,255))*65536+Math.round(mt(zn.g*255,0,255))*256+Math.round(mt(zn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(zn.copy(this),t);let i=zn.r,s=zn.g,r=zn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=$t){vt.workingToColorSpace(zn.copy(this),e);let t=zn.r,i=zn.g,s=zn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(Nc);let i=ol(pr.h,Nc.h,t),s=ol(pr.s,Nc.s,t),r=ol(pr.l,Nc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Ue;Ue.NAMES=eg;var vr=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xi=new P,Rs=new P,yd=new P,Cs=new P,Ua=new P,Fa=new P,Nm=new P,vd=new P,Md=new P,bd=new P,Sd=new Lt,Td=new Lt,Ad=new Lt,yr=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xi.subVectors(e,t),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xi.subVectors(s,t),Rs.subVectors(i,t),yd.subVectors(e,t);let a=Xi.dot(Xi),o=Xi.dot(Rs),l=Xi.dot(yd),c=Rs.dot(Rs),u=Rs.dot(yd),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cs.x),l.addScaledVector(a,Cs.y),l.addScaledVector(o,Cs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Sd.setScalar(0),Td.setScalar(0),Ad.setScalar(0),Sd.fromBufferAttribute(e,t),Td.fromBufferAttribute(e,i),Ad.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sd,r.x),a.addScaledVector(Td,r.y),a.addScaledVector(Ad,r.z),a}static isFrontFacing(e,t,i,s){return Xi.subVectors(i,t),Rs.subVectors(e,t),Xi.cross(Rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),Xi.cross(Rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ua.subVectors(s,i),Fa.subVectors(r,i),vd.subVectors(e,i);let l=Ua.dot(vd),c=Fa.dot(vd);if(l<=0&&c<=0)return t.copy(i);Md.subVectors(e,s);let u=Ua.dot(Md),h=Fa.dot(Md);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ua,a);bd.subVectors(e,r);let f=Ua.dot(bd),p=Fa.dot(bd);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Fa,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Nm.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Nm,o);let m=1/(g+_+d);return a=_*m,o=d*m,t.copy(i).addScaledVector(Ua,a).addScaledVector(Fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},on=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uc.copy(i.boundingBox)),Uc.applyMatrix4(e.matrixWorld),this.union(Uc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jo),Fc.subVectors(this.max,Jo),Oa.subVectors(e.a,Jo),Ba.subVectors(e.b,Jo),za.subVectors(e.c,Jo),mr.subVectors(Ba,Oa),gr.subVectors(za,Ba),Hr.subVectors(Oa,za);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Hr.z,Hr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Hr.z,0,-Hr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Hr.y,Hr.x,0];return!wd(t,Oa,Ba,za,Fc)||(t=[1,0,0,0,1,0,0,0,1],!wd(t,Oa,Ba,za,Fc))?!1:(Oc.crossVectors(mr,gr),t=[Oc.x,Oc.y,Oc.z],wd(t,Oa,Ba,za,Fc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ks),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ks=[new P,new P,new P,new P,new P,new P,new P,new P],Yi=new P,Uc=new on,Oa=new P,Ba=new P,za=new P,mr=new P,gr=new P,Hr=new P,Jo=new P,Fc=new P,Oc=new P,Wr=new P;function wd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wr.fromArray(n,r);let o=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),u=i.dot(Wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var fn=new P,Bc=new le,S_=0,mn=class extends cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wf,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?Sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bc.fromBufferAttribute(this,t),Bc.applyMatrix3(e),this.setXY(t,Bc.x,Bc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.array)}};var fl=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var pl=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},T_=new on,$o=new P,Ed=new P,ai=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):T_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($o,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(Ed)),this.expandByPoint($o.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A_=0,Ei=new Qe,Rd=new Zt,Ga=new P,xi=new on,Qo=new on,An=new P,jt=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(j1(e)?pl:fl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return Rd.lookAt(e),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ga).negate(),this.translate(Ga.x,Ga.y,Ga.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qo.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(xi.min,Qo.min),xi.expandByPoint(An),An.addVectors(xi.max,Qo.max),xi.expandByPoint(An)):(xi.expandByPoint(Qo.min),xi.expandByPoint(Qo.max))}xi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)An.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(An));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)An.fromBufferAttribute(o,c),l&&(Ga.fromBufferAttribute(e,c),An.add(Ga)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new P,l[L]=new P;let u=new P,h=new P,d=new P,f=new le,p=new le,_=new le,g=new P,m=new P;function y(L,E,k){c[L]=c[E]=c[k]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,k),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,k),h.sub(u),d.sub(u),p.sub(f),_.sub(f);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),o[L].add(g),o[E].add(g),o[k].add(g),l[L].add(m),l[E].add(m),l[k].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,E=M.length;L<E;++L){let k=M[L],D=k.start,F=k.count;for(let C=D,B=D+F;C<B;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new P,b=new P,T=new P,x=new P;function S(L){T.fromBufferAttribute(s,L),x.copy(T);let E=o[L];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),b.crossVectors(x,E);let D=b.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,D)}for(let L=0,E=i.count;L<E;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new mn(d,u,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},to=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wf,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Um(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Kn=new P,no=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Sh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){hl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.data.array)}},Cd=new P,w_=new P,E_=new st,qn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Cd.subVectors(i,t).cross(w_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Cd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||E_.getNormalMatrix(e),s=this.coplanarPoint(Cd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},R_=0,Jn=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=go,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=of,this.blendDst=lf,this.blendEquation=aa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=W0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ou,this.stencilZFail=ou,this.stencilZPass=ou,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new qn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ps=new P,kd=new P,zc=new P,Gc=new P,Mr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){kd.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),Gc.copy(this.origin).sub(kd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zc),o=Gc.dot(this.direction),l=-Gc.dot(zc),c=Gc.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kd).addScaledVector(zc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ps.subVectors(e.center,this.origin);let i=Ps.dot(this.direction),s=Ps.dot(Ps)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=i.x-a.x,y=i.y-a.y,M=i.z-a.z,v=Math.abs(l),b=Math.abs(c),T=Math.abs(u),x,S,L,E,k,D,F,C,B,V,G,ee;if(v>=b&&v>=T?(L=l,D=h,B=p,ee=m,l>=0?(x=c,S=u,E=d,k=f,F=_,C=g,V=y,G=M):(x=u,S=c,E=f,k=d,F=g,C=_,V=M,G=y)):b>=T?(L=c,D=d,B=_,ee=y,c>=0?(x=u,S=l,E=f,k=h,F=g,C=p,V=M,G=m):(x=l,S=u,E=h,k=f,F=p,C=g,V=m,G=M)):(L=u,D=f,B=g,ee=M,u>=0?(x=l,S=c,E=h,k=d,F=p,C=_,V=m,G=y):(x=c,S=l,E=d,k=h,F=_,C=p,V=y,G=m)),L===0)return null;let z=x/L,q=S/L,Z=1/L,oe=E-z*D,xe=k-q*D,X=F-z*B,ae=C-q*B,Ce=V-z*ee,Ge=G-q*ee,Te=Ce*ae-Ge*X,He=oe*Ge-xe*Ce,Bt=X*xe-ae*oe;if(s){if(Te<0||He<0||Bt<0)return null}else if((Te<0||He<0||Bt<0)&&(Te>0||He>0||Bt>0))return null;let $e=Te+He+Bt;if($e===0)return null;let yt=Z*(Te*D+He*B+Bt*ee);return($e>0?yt<0:yt>0)?null:this.at(yt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fm=new Qe,Xr=new Mr,Vc=new ai,Om=new P,Hc=new P,Wc=new P,Xc=new P,Pd=new P,Yc=new P,Bm=new P,Kc=new P,Ht=class extends Zt{constructor(e=new jt,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Yc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Pd.fromBufferAttribute(h,e),a?Yc.addScaledVector(Pd,u):Yc.addScaledVector(Pd.sub(t),u))}t.add(Yc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vc.copy(i.boundingSphere),Vc.applyMatrix4(r),Xr.copy(e.ray).recast(e.near),!(Vc.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Vc,Om)===null||Xr.origin.distanceToSquared(Om)>(e.far-e.near)**2))&&(Fm.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(Fm),!(i.boundingBox!==null&&Xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let T=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=qc(this,m,e,i,c,u,h,T,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=qc(this,a,e,i,c,u,h,y,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,b=M;v<b;v+=3){let T=v,x=v+1,S=v+2;s=qc(this,m,e,i,c,u,h,T,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=g,M=g+1,v=g+2;s=qc(this,a,e,i,c,u,h,y,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function C_(n,e,t,i,s,r,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ps,o),l===null)return null;Kc.copy(o),Kc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kc);return c<t.near||c>t.far?null:{distance:c,point:Kc.clone(),object:n}}function qc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Hc),n.getVertexPosition(l,Wc),n.getVertexPosition(c,Xc);let u=C_(n,e,t,i,Hc,Wc,Xc,Bm);if(u){let h=new P;yr.getBarycoord(Bm,Hc,Wc,Xc,h),s&&(u.uv=yr.getInterpolatedAttribute(s,o,l,c,h,new le)),r&&(u.uv1=yr.getInterpolatedAttribute(r,o,l,c,h,new le)),a&&(u.normal=yr.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};yr.getNormal(Hc,Wc,Xc,d.normal),u.face=d,u.barycoord=h}return u}var el=new Lt,zm=new Lt,Gm=new Lt,k_=new Lt,Vm=new Qe,Zc=new P,Id=new ai,Hm=new Qe,Ld=new Mr,ml=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zd,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zc),this.boundingBox.expandByPoint(Zc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zc),this.boundingSphere.expandByPoint(Zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Id.copy(this.boundingSphere),Id.applyMatrix4(s),e.ray.intersectsSphere(Id)!==!1&&(Hm.copy(s).invert(),Ld.copy(e.ray).applyMatrix4(Hm),!(this.boundingBox!==null&&Ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ld)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===z0?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;zm.fromBufferAttribute(s.attributes.skinIndex,e),Gm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(el.copy(t),t.set(0,0,0,0)):(el.set(t.x,t.y,t.z,1),t.set(0,0,0)),el.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Gm.getComponent(r);if(a!==0){let o=zm.getComponent(r);Vm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(k_.copy(el).applyMatrix4(Vm),a)}}return t.isVector4&&(t.w=el.w),t.applyMatrix4(this.bindMatrixInverse)}},io=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},so=class extends _n{constructor(e=null,t=1,i=1,s,r,a,o,l,c=cn,u=cn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wm=new Qe,P_=new Qe,gl=class n{constructor(e=[],t=[]){this.uuid=Zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Qe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:P_;Wm.multiplyMatrices(o,t[r]),Wm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new so(t,e,e,Ii,vi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(ze("Skeleton: No bone found with UUID:",r),a=new io),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ns=class extends mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Va=new Qe,Xm=new Qe,jc=[],Ym=new on,I_=new Qe,tl=new Ht,nl=new ai,Us=class extends Ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,I_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Va),Ym.copy(e.boundingBox).applyMatrix4(Va),this.boundingBox.union(Ym)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Va),nl.copy(e.boundingSphere).applyMatrix4(Va),this.boundingSphere.union(nl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(tl.geometry=this.geometry,tl.material=this.material,tl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(i),e.ray.intersectsSphere(nl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Va),Xm.multiplyMatrices(i,Va),tl.matrixWorld=Xm,tl.raycast(e,jc);for(let a=0,o=jc.length;a<o;a++){let l=jc[a];l.instanceId=r,l.object=this,t.push(l)}jc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,Hu,vi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new ai,L_=new le(.5,.5),Jc=new P,br=class{constructor(e=new qn,t=new qn,i=new qn,s=new qn,r=new qn,a=new qn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,f-u,m-p,b-y).normalize(),s[1].setComponents(c+a,f+u,m+p,b+y).normalize(),s[2].setComponents(c+o,f+h,m+_,b+M).normalize(),s[3].setComponents(c-o,f-h,m-_,b-M).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,b-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,b-v).normalize(),t===Ci)s[5].setComponents(c+l,f+d,m+g,b+v).normalize();else if(t===Za)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=L_.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jc.x=s.normal.x>0?e.max.x:e.min.x,Jc.y=s.normal.y>0?e.max.y:e.min.y,Jc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Km=new Qe,xu=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Km.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new br),i[s].setFromProjectionMatrix(Km,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new br),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ro=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yu=new P,vu=new P,qm=new Qe,il=new Mr,$c=new ai,Dd=new P,Zm=new P,Jr=class extends Zt{constructor(e=new jt,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yu.fromBufferAttribute(t,s-1),vu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yu.distanceTo(vu);e.setAttribute("lineDistance",new dt(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;qm.copy(s).invert(),il.copy(e.ray).applyMatrix4(qm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=u.getX(_),y=u.getX(_+1),M=Qc(this,e,il,l,m,y,_);M&&t.push(M)}if(this.isLineLoop){let _=u.getX(p-1),g=u.getX(f),m=Qc(this,e,il,l,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=Qc(this,e,il,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Qc(this,e,il,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(yu.fromBufferAttribute(o,s),vu.fromBufferAttribute(o,r),t.distanceSqToSegment(yu,vu,Dd,Zm)>i)return;Dd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Dd);if(!(c<e.near||c>e.far))return{distance:c,point:Zm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var jm=new P,Jm=new P,_l=class extends Jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)jm.fromBufferAttribute(t,s),Jm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+jm.distanceTo(Jm);e.setAttribute("lineDistance",new dt(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xl=class extends Jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ao=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$m=new Qe,Xd=new Mr,eu=new ai,tu=new P,yl=class extends Zt{constructor(e=new jt,t=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eu.copy(i.boundingSphere),eu.applyMatrix4(s),eu.radius+=r,e.ray.intersectsSphere(eu)===!1)return;$m.copy(s).invert(),Xd.copy(e.ray).applyMatrix4($m);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);tu.fromBufferAttribute(h,g),Qm(tu,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,_=f;p<_;p++)tu.fromBufferAttribute(h,p),Qm(tu,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qm(n,e,t,i,s,r,a){let o=Xd.distanceSqToPoint(n);if(o<t){let l=new P;Xd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vl=class extends _n{constructor(e=[],t=oa,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$r=class extends _n{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends _n{constructor(e,t,i=qi,s,r,a,o=cn,l=cn,c,u=Ds,h=1){if(u!==Ds&&u!==Xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ml=class extends Ki{constructor(e,t=qi,i=oa,s,r,a=cn,o=cn,l,c=Ds){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bl=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class n extends jt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function p(_,g,m,y,M,v,b,T,x,S,L){let E=v/x,k=b/S,D=v/2,F=b/2,C=T/2,B=x+1,V=S+1,G=0,ee=0,z=new P;for(let q=0;q<V;q++){let Z=q*k-F;for(let oe=0;oe<B;oe++){let xe=oe*E-D;z[_]=xe*y,z[g]=Z*M,z[m]=C,c.push(z.x,z.y,z.z),z[_]=0,z[g]=0,z[m]=T>0?1:-1,u.push(z.x,z.y,z.z),h.push(oe/x),h.push(1-q/S),G+=1}}for(let q=0;q<S;q++)for(let Z=0;Z<x;Z++){let oe=d+Z+B*q,xe=d+Z+B*(q+1),X=d+(Z+1)+B*(q+1),ae=d+(Z+1)+B*q;l.push(oe,xe,ae),l.push(xe,X,ae),ee+=6}o.addGroup(f,ee,L),f+=ee,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Sl=class n extends jt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,u=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qr=class n extends jt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,_=[],g=i/2,m=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function y(){let v=new P,b=new P,T=0,x=(t-e)/i;for(let S=0;S<=r;S++){let L=[],E=S/r,k=E*(t-e)+e;for(let D=0;D<=s;D++){let F=D/s,C=F*l+o,B=Math.sin(C),V=Math.cos(C);b.x=k*B,b.y=-E*i+g,b.z=k*V,h.push(b.x,b.y,b.z),v.set(B,x,V).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-E),L.push(p++)}_.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let E=_[L][S],k=_[L+1][S],D=_[L+1][S+1],F=_[L][S+1];(e>0||L!==0)&&(u.push(E,k,F),T+=3),(t>0||L!==r-1)&&(u.push(k,D,F),T+=3)}c.addGroup(m,T,0),m+=T}function M(v){let b=p,T=new le,x=new P,S=0,L=v===!0?e:t,E=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let k=p;for(let D=0;D<=s;D++){let C=D/s*l+o,B=Math.cos(C),V=Math.sin(C);x.x=L*V,x.y=g*E,x.z=L*B,h.push(x.x,x.y,x.z),d.push(0,E,0),T.x=B*.5+.5,T.y=V*.5*E+.5,f.push(T.x,T.y),p++}for(let D=0;D<s;D++){let F=b+D,C=k+D;v===!0?u.push(C,C+1,F):u.push(C+1,C,F),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new Qe;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},oo=class extends yi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mu=class extends oo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var e0=new P,t0=new P,Nd=new If,Ud=new If,Fd=new If,lo=class extends yi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(t0.subVectors(s[0],s[1]).add(s[0]),c=t0);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(e0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=e0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Nd.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,_,g),Ud.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,_,g),Fd.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Nd.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ud.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Fd.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Nd.calc(l),Ud.calc(l),Fd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function n0(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function D_(n,e){let t=1-n;return t*t*e}function N_(n,e){return 2*(1-n)*n*e}function U_(n,e){return n*n*e}function ll(n,e,t,i){return D_(n,e)+N_(n,t)+U_(n,i)}function F_(n,e){let t=1-n;return t*t*t*e}function O_(n,e){let t=1-n;return 3*t*t*n*e}function B_(n,e){return 3*(1-n)*n*n*e}function z_(n,e){return n*n*n*e}function cl(n,e,t,i,s){return F_(n,e)+O_(n,t)+B_(n,i)+z_(n,s)}var Tl=class extends yi{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(cl(e,s.x,r.x,a.x,o.x),cl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bu=class extends yi{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(cl(e,s.x,r.x,a.x,o.x),cl(e,s.y,r.y,a.y,o.y),cl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends yi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends yi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends yi{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ll(e,s.x,r.x,a.x),ll(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends yi{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ll(e,s.x,r.x,a.x),ll(e,s.y,r.y,a.y),ll(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(n0(o,l.x,c.x,u.x,h.x),n0(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Tu=Object.freeze({__proto__:null,ArcCurve:Mu,CatmullRomCurve3:lo,CubicBezierCurve:Tl,CubicBezierCurve3:bu,EllipseCurve:oo,LineCurve:Al,LineCurve3:Su,QuadraticBezierCurve:wl,QuadraticBezierCurve3:El,SplineCurve:Rl}),Au=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Tu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ea=class extends Au{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Al(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new wl(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Tl(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Rl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new oo(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fs=class extends ea{constructor(e){super(e),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ea().fromJSON(s))}return this}};function G_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=tg(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Y_(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,h=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Cl(r,a,t,o,l,c,0),a}function tg(n,e,t,i,s){let r;if(s===ix(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=i0(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=i0(a/i|0,n[a],n[a+1],r);return r&&co(r,r.next)&&(Pl(r),r=r.next),r}function ta(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(co(t,t.next)||tn(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Cl(n,e,t,i,s,r,a){if(!n)return;!a&&r&&J_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?H_(n,i,s,r):V_(n)){e.push(l.i,n.i,c.i),Pl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=W_(ta(n),e),Cl(n,e,t,i,s,r,2)):a===2&&X_(n,e,t,i,s,r):Cl(ta(n),e,t,i,s,r,1);break}}}function V_(n){let e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&sl(s,o,r,l,a,c,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function H_(n,e,t,i){let s=n.prev,r=n,a=n.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),_=Math.max(o,l,c),g=Math.max(u,h,d),m=Yd(f,p,e,t,i),y=Yd(_,g,e,t,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&sl(o,u,l,h,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&sl(o,u,l,h,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&sl(o,u,l,h,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&sl(o,u,l,h,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function W_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!co(i,s)&&ig(i,t,t.next,s)&&kl(i,s)&&kl(s,i)&&(e.push(i.i,t.i,s.i),Pl(t),Pl(t.next),t=n=s),t=t.next}while(t!==n);return ta(t)}function X_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ex(a,o)){let l=sg(a,o);a=ta(a,a.next),l=ta(l,l.next),Cl(a,e,t,i,s,r,0),Cl(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Y_(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=tg(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Q_(c))}s.sort(K_);for(let r=0;r<s.length;r++)t=q_(s[r],t);return t}function K_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function q_(n,e){let t=Z_(n,e);if(!t)return e;let i=sg(t,n);return ta(i,i.next),ta(t,t.next)}function Z_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(co(n,t))return t;do{if(co(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ng(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);kl(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&j_(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function j_(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function J_(n,e,t,i){let s=n;do s.z===0&&(s.z=Yd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$_(s)}function $_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Yd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Q_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ng(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function sl(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ng(n,e,t,i,s,r,a,o)}function ex(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tx(n,e)&&(kl(n,e)&&kl(e,n)&&nx(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||co(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function co(n,e){return n.x===e.x&&n.y===e.y}function ig(n,e,t,i){let s=iu(tn(n,e,t)),r=iu(tn(n,e,i)),a=iu(tn(t,i,n)),o=iu(tn(t,i,e));return!!(s!==r&&a!==o||s===0&&nu(n,t,e)||r===0&&nu(n,i,e)||a===0&&nu(t,n,i)||o===0&&nu(t,e,i))}function nu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function iu(n){return n>0?1:n<0?-1:0}function tx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ig(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function kl(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function nx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sg(n,e){let t=Kd(n.i,n.x,n.y),i=Kd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function i0(n,e,t,i){let s=Kd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ix(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var qd=class{static triangulate(e,t,i=2){return G_(e,t,i)}},os=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];s0(e),r0(i,e);let a=e.length;t.forEach(s0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,r0(i,t[l]);let o=qd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function s0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function r0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var uo=class n extends jt{constructor(e=new Fs([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sx,M,v=!1,b,T,x,S;if(m){M=m.getSpacedPoints(u),v=!0,d=!1;let se=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,se),T=new P,x=new P,S=new P}d||(g=0,f=0,p=0,_=0);let L=o.extractPoints(c),E=L.shape,k=L.holes;if(!os.isClockWise(E)){E=E.reverse();for(let se=0,me=k.length;se<me;se++){let de=k[se];os.isClockWise(de)&&(k[se]=de.reverse())}}function F(se){let de=10000000000000001e-36,Pe=se[0];for(let Ae=1;Ae<=se.length;Ae++){let ct=Ae%se.length,Ve=se[ct],Rt=Ve.x-Pe.x,Ct=Ve.y-Pe.y,Ut=Rt*Rt+Ct*Ct,O=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Pe.x),Math.abs(Pe.y)),hn=de*O*O;if(Ut<=hn){se.splice(ct,1),Ae--;continue}Pe=Ve}}F(E),k.forEach(F);let C=k.length,B=E;for(let se=0;se<C;se++){let me=k[se];E=E.concat(me)}function V(se,me,de){return me||et("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(me,de)}let G=E.length;function ee(se,me,de){let Pe,Ae,ct,Ve=se.x-me.x,Rt=se.y-me.y,Ct=de.x-se.x,Ut=de.y-se.y,O=Ve*Ve+Rt*Rt,hn=Ve*Ut-Rt*Ct;if(Math.abs(hn)>Number.EPSILON){let At=Math.sqrt(O),Wt=Math.sqrt(Ct*Ct+Ut*Ut),ve=me.x-Rt/At,an=me.y+Ve/At,qe=de.x-Ut/Wt,nt=de.y+Ct/Wt,R=((qe-ve)*Ut-(nt-an)*Ct)/(Ve*Ut-Rt*Ct);Pe=ve+Ve*R-se.x,Ae=an+Rt*R-se.y;let A=Pe*Pe+Ae*Ae;if(A<=2)return new le(Pe,Ae);ct=Math.sqrt(A/2)}else{let At=!1;Ve>Number.EPSILON?Ct>Number.EPSILON&&(At=!0):Ve<-Number.EPSILON?Ct<-Number.EPSILON&&(At=!0):Math.sign(Rt)===Math.sign(Ut)&&(At=!0),At?(Pe=-Rt,Ae=Ve,ct=Math.sqrt(O)):(Pe=Ve,Ae=Rt,ct=Math.sqrt(O/2))}return new le(Pe/ct,Ae/ct)}let z=[];for(let se=0,me=B.length,de=me-1,Pe=se+1;se<me;se++,de++,Pe++)de===me&&(de=0),Pe===me&&(Pe=0),z[se]=ee(B[se],B[de],B[Pe]);let q=[],Z,oe=z.concat();for(let se=0,me=C;se<me;se++){let de=k[se];Z=[];for(let Pe=0,Ae=de.length,ct=Ae-1,Ve=Pe+1;Pe<Ae;Pe++,ct++,Ve++)ct===Ae&&(ct=0),Ve===Ae&&(Ve=0),Z[Pe]=ee(de[Pe],de[ct],de[Ve]);q.push(Z),oe=oe.concat(Z)}let xe;if(g===0)xe=os.triangulateShape(B,k);else{let se=[],me=[];for(let de=0;de<g;de++){let Pe=de/g,Ae=f*Math.cos(Pe*Math.PI/2),ct=p*Math.sin(Pe*Math.PI/2)+_;for(let Ve=0,Rt=B.length;Ve<Rt;Ve++){let Ct=V(B[Ve],z[Ve],ct);He(Ct.x,Ct.y,-Ae),Pe===0&&se.push(Ct)}for(let Ve=0,Rt=C;Ve<Rt;Ve++){let Ct=k[Ve];Z=q[Ve];let Ut=[];for(let O=0,hn=Ct.length;O<hn;O++){let At=V(Ct[O],Z[O],ct);He(At.x,At.y,-Ae),Pe===0&&Ut.push(At)}Pe===0&&me.push(Ut)}}xe=os.triangulateShape(se,me)}let X=xe.length,ae=p+_;for(let se=0;se<G;se++){let me=d?V(E[se],oe[se],ae):E[se];v?(x.copy(b.normals[0]).multiplyScalar(me.x),T.copy(b.binormals[0]).multiplyScalar(me.y),S.copy(M[0]).add(x).add(T),He(S.x,S.y,S.z)):He(me.x,me.y,0)}for(let se=1;se<=u;se++)for(let me=0;me<G;me++){let de=d?V(E[me],oe[me],ae):E[me];v?(x.copy(b.normals[se]).multiplyScalar(de.x),T.copy(b.binormals[se]).multiplyScalar(de.y),S.copy(M[se]).add(x).add(T),He(S.x,S.y,S.z)):He(de.x,de.y,h/u*se)}for(let se=g-1;se>=0;se--){let me=se/g,de=f*Math.cos(me*Math.PI/2),Pe=p*Math.sin(me*Math.PI/2)+_;for(let Ae=0,ct=B.length;Ae<ct;Ae++){let Ve=V(B[Ae],z[Ae],Pe);He(Ve.x,Ve.y,h+de)}for(let Ae=0,ct=k.length;Ae<ct;Ae++){let Ve=k[Ae];Z=q[Ae];for(let Rt=0,Ct=Ve.length;Rt<Ct;Rt++){let Ut=V(Ve[Rt],Z[Rt],Pe);v?He(Ut.x,Ut.y+M[u-1].y,M[u-1].x+de):He(Ut.x,Ut.y,h+de)}}}Ce(),Ge();function Ce(){let se=s.length/3;if(d){let me=0,de=G*me;for(let Pe=0;Pe<X;Pe++){let Ae=xe[Pe];Bt(Ae[2]+de,Ae[1]+de,Ae[0]+de)}me=u+g*2,de=G*me;for(let Pe=0;Pe<X;Pe++){let Ae=xe[Pe];Bt(Ae[0]+de,Ae[1]+de,Ae[2]+de)}}else{for(let me=0;me<X;me++){let de=xe[me];Bt(de[2],de[1],de[0])}for(let me=0;me<X;me++){let de=xe[me];Bt(de[0]+G*u,de[1]+G*u,de[2]+G*u)}}i.addGroup(se,s.length/3-se,0)}function Ge(){let se=s.length/3,me=0;Te(B,me),me+=B.length;for(let de=0,Pe=k.length;de<Pe;de++){let Ae=k[de];Te(Ae,me),me+=Ae.length}i.addGroup(se,s.length/3-se,1)}function Te(se,me){let de=se.length;for(;--de>=0;){let Pe=de,Ae=de-1;Ae<0&&(Ae=se.length-1);for(let ct=0,Ve=u+g*2;ct<Ve;ct++){let Rt=G*ct,Ct=G*(ct+1),Ut=me+Pe+Rt,O=me+Ae+Rt,hn=me+Ae+Ct,At=me+Pe+Ct;$e(Ut,O,hn,At)}}}function He(se,me,de){l.push(se),l.push(me),l.push(de)}function Bt(se,me,de){yt(se),yt(me),yt(de);let Pe=s.length/3,Ae=y.generateTopUV(i,s,Pe-3,Pe-2,Pe-1);Et(Ae[0]),Et(Ae[1]),Et(Ae[2])}function $e(se,me,de,Pe){yt(se),yt(me),yt(Pe),yt(me),yt(de),yt(Pe);let Ae=s.length/3,ct=y.generateSideWallUV(i,s,Ae-6,Ae-3,Ae-2,Ae-1);Et(ct[0]),Et(ct[1]),Et(ct[3]),Et(ct[1]),Et(ct[2]),Et(ct[3])}function yt(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Et(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return rx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Tu[s.type]().fromJSON(s)),new n(i,e.options)}},sx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-h),new le(d,1-p),new le(_,1-m)]:[new le(o,1-l),new le(u,1-h),new le(f,1-p),new le(g,1-m)]}};function rx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Il=class n extends jt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new P,d=new le,f=new P,p=new P,_=new P,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=t;y++){let M=i+y*u*s,v=Math.sin(M),b=Math.cos(M);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*v,h.y=e[T].y,h.z=e[T].x*b,a.push(h.x,h.y,h.z),d.x=y/t,d.y=T/(e.length-1),o.push(d.x,d.y);let x=l[3*T+0]*v,S=l[3*T+1],L=l[3*T+0]*b;c.push(x,S,L)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,b=v,T=v+e.length,x=v+e.length+1,S=v+1;r.push(b,T,S),r.push(x,S,T)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var In=class n extends jt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let y=m*d-a;for(let M=0;M<c;M++){let v=M*h-r;p.push(v,-y,0),_.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,v=y+c*(m+1),b=y+1+c*(m+1),T=y+1+c*m;f.push(M,v,T),f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ll=class n extends jt{constructor(e=new Fs([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;os.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];os.isClockWise(y)===!0&&(p[g]=y.reverse())}let _=os.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=_.length;g<m;g++){let y=_[g],M=y[0]+h,v=y[1]+h,b=y[2]+h;i.push(M,v,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ax(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function ax(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Dl=class n extends jt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,d=new P,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let y=[],M=m/i,v=a+M*o,b=e*Math.cos(v),T=Math.sqrt(e*e-b*b),x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let L=S/t,E=s+L*r;h.x=-T*Math.cos(E),h.y=b,h.z=T*Math.sin(E),p.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(L+x,1-M),y.push(c++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let M=u[m][y+1],v=u[m][y],b=u[m+1][y],T=u[m+1][y+1];(m!==0||a>0)&&f.push(M,v,T),(m!==i-1||l<Math.PI)&&f.push(v,b,T)}this.setIndex(f),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Nl=class n extends jt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new P,f=new P,p=new P;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(m,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ul=class n extends jt{constructor(e=new El(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new le,u=new P,h=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function _(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),y(),m()}function g(M){u=e.getPointAt(M/t,u);let v=a.normals[M],b=a.binormals[M];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,S=Math.sin(x),L=-Math.cos(x);l.x=L*v.x+S*b.x,l.y=L*v.y+S*b.y,l.z=L*v.z+S*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let b=(s+1)*(M-1)+(v-1),T=(s+1)*M+(v-1),x=(s+1)*M+v,S=(s+1)*(M-1)+v;p.push(b,T,S),p.push(T,x,S)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Tu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ua(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(a0(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(a0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vn(n){let e={};for(let t=0;t<n.length;t++){let i=ua(n[t]);for(let s in i)e[s]=i[s]}return e}function a0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ox(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Th={clone:ua,merge:Vn},lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lx,this.fragmentShader=cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wu=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pi=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},un=class extends Pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fl=class extends Jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=Fu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eu=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ru=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function rl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function ux(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function o0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function hx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var hs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cu=class extends hs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vd,endingEnd:Vd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hd:r=e,o=2*t-i;break;case Wd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hd:a=e,l=2*i-t;break;case Wd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*_+.5*p,v=f*g-f*_;for(let b=0;b!==o;++b)r[b]=m*a[u+b]+y*a[c+b]+M*a[l+b]+v*a[h+b];return r}},ku=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Pu=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Iu=class extends hs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,y=h[m],M=h[m+1],v=e*d+p*2,b=u[v],T=u[v+1],x=fx(i,t,y,b,s);r[p]=rg(x,_,M,T,g)}return r}};function rg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function dx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function fx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=rg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=dx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),rl(e.settings)&&(i.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Iu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case au:t=this.InterpolantFactoryMethodSmooth;break;case Gd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return au;case this.InterpolantFactoryMethodBezier:return Gd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;rl(this.settings)&&(l0(this.settings.inTangents,e),l0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;rl(this.settings)&&(c0(this.settings.inTangents,e),c0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&J1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===au,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let _=t[h+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function l0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function c0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Zr;var Os=class extends li{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=qr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Ol.prototype.ValueTypeName="color";var Bs=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Bs.prototype.ValueTypeName="number";var Lu=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zs=class extends li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends li{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=qr;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};Sr.prototype.ValueTypeName="vector";var Bl=class{constructor(e="",t=-1,i=[],s=G0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(mx(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(li.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=ux(l);l=o0(l,1,u),c=o0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Bs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function px(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bs;case"vector":case"vector2":case"vector3":case"vector4":return Sr;case"color":return Ol;case"quaternion":return zs;case"bool":case"boolean":return Os;case"string":return Gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function mx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=px(n.type);if(n.times===void 0){let i=[],s=[];hx(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),rl(n.settings)&&(t.settings={inTangents:xr(n.settings.inTangents,Float32Array),outTangents:xr(n.settings.outTangents,Float32Array)}),t}var ls={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(u0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!u0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function u0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Du=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new Du,ds=class{constructor(e){this.manager=e!==void 0?e:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is={},Zd=class extends Error{constructor(e,t){super(e),this.response=t}},ho=class extends ds{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ls.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Is[e]!==void 0){Is[e].push({onLoad:t,onProgress:i,onError:s});return}Is[e]=[],Is[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Is[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,g=new ReadableStream({start(m){y();function y(){h.read().then(({done:M,value:v})=>{if(M)m.close();else{_+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let T=0,x=u.length;T<x;T++){let S=u[T];S.onProgress&&S.onProgress(b)}m.enqueue(v),y()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Zd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ls.add(`file:${e}`,c);let u=Is[e];delete Is[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Is[e];if(u===void 0)throw this.manager.itemError(e),c;delete Is[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ha=new WeakMap,Nu=class extends ds{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ls.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ha.get(a);h===void 0&&(h=[],Ha.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=ja("img");function l(){u(),t&&t(this);let h=Ha.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ha.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ls.remove(`image:${e}`);let d=Ha.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Ha.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ls.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Vs=class extends ds{constructor(e){super(e)}load(e,t,i,s){let r=new _n,a=new Nu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},na=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zl=class extends na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Od=new Qe,h0=new P,d0=new P,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;h0.setFromMatrixPosition(e.matrixWorld),t.position.copy(h0),d0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(d0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Od.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Od,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Za||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=new P,ru=new jn,as=new P,Gl=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(su,ru,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ru,as.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(su,ru,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ru,as.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_r=new P,f0=new le,p0=new le,pn=class extends Gl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,f0,p0),t.subVectors(p0,f0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(al*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jd=class extends fo{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=jr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vl=class extends na{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jd=class extends fo{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},Hs=class extends na{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fs=class extends Gl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$d=class extends fo{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new $d}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ws=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bd=new WeakMap,Hl=class extends ds{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ls.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Bd.has(a)===!0?(s&&s(Bd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ls.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Bd.set(l,c),ls.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ls.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wa=-90,Xa=1,Tr=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Wa,Xa,e,t);s.layers=this.layers,this.add(s);let r=new pn(Wa,Xa,e,t);r.layers=this.layers,this.add(r);let a=new pn(Wa,Xa,e,t);a.layers=this.layers,this.add(a);let o=new pn(Wa,Xa,e,t);o.layers=this.layers,this.add(o);let l=new pn(Wa,Xa,e,t);l.layers=this.layers,this.add(l);let c=new pn(Wa,Xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Uu=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Df="\\[\\]\\.:\\/",gx=new RegExp("["+Df+"]","g"),Nf="[^"+Df+"]",_x="[^"+Df.replace("\\.","")+"]",xx=/((?:WC+[\/:])*)/.source.replace("WC",Nf),yx=/(WCOD+)?/.source.replace("WCOD",_x),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),bx=new RegExp("^"+xx+yx+vx+Mx+"$"),Sx=["material","materials","bones","map"],Qd=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(e){let t=bx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Qd;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TS=new Float32Array(1);var m0=new Qe,po=class{constructor(e,t,i=0,s=1/0){this.ray=new Mr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return m0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(m0),this}intersectObject(e,t=!0,i=[]){return ef(e,this,i,t),i.sort(g0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ef(e[s],this,i,t);return i.sort(g0),i}};function g0(n,e){return n.distance-e.distance}function ef(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ef(r[a],e,t,!0)}}var tf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Uf(n,e,t,i){let s=Tx(i);switch(t){case vf:return n*e;case Hu:return n*e/s.components*s.byteLength;case Wu:return n*e/s.components*s.byteLength;case Ar:return n*e*2/s.components*s.byteLength;case Xu:return n*e*2/s.components*s.byteLength;case Mf:return n*e*3/s.components*s.byteLength;case Ii:return n*e*4/s.components*s.byteLength;case Yu:return n*e*4/s.components*s.byteLength;case Xl:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qu:case ju:return Math.max(n,16)*Math.max(e,8)/4;case Ku:case Zu:return Math.max(n,8)*Math.max(e,8)/2;case Ju:case $u:case eh:case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qu:case Zl:case nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _h:case xh:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vh:case Mh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jl:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tx(n){switch(n){case ci:case gf:return{byteLength:1,components:1};case vo:case _f:case Gn:return{byteLength:2,components:1};case Gu:case Vu:return{byteLength:2,components:4};case qi:case zu:case vi:return{byteLength:4,components:1};case xf:case yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Eg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function wx(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],_=h[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let _=h[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rx=`#ifdef USE_ALPHAHASH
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
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Jx=`vec3 transformedNormal = objectNormal;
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
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ny="gl_FragColor = linearToOutputTexel( gl_FragColor );",iy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,my=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_y=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,xy=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,My=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sy=`PhysicalMaterial material;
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
#endif`,Ty=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ay=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ry=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uy=`#if defined( USE_POINTS_UV )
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
#endif`,Fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`#ifdef USE_MORPHTARGETS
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
#endif`,Hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zy=`#ifdef USE_NORMALMAP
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
#endif`,jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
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
}`,Lv=`#if DEPTH_PACKING == 3200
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
}`,Dv=`#define DISTANCE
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
}`,Nv=`#define DISTANCE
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`uniform float scale;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,Yv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,qv=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,jv=`#define STANDARD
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
}`,Jv=`#define STANDARD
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
}`,$v=`#define TOON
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
}`,Qv=`#define TOON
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
}`,e2=`uniform float size;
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
}`,t2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 color;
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
}`,s2=`uniform float rotation;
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
}`,r2=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Ex,alphahash_pars_fragment:Rx,alphamap_fragment:Cx,alphamap_pars_fragment:kx,alphatest_fragment:Px,alphatest_pars_fragment:Ix,aomap_fragment:Lx,aomap_pars_fragment:Dx,batching_pars_vertex:Nx,batching_vertex:Ux,begin_vertex:Fx,beginnormal_vertex:Ox,bsdfs:Bx,iridescence_fragment:zx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Vx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Wx,clipping_planes_vertex:Xx,color_fragment:Yx,color_pars_fragment:Kx,color_pars_vertex:qx,color_vertex:Zx,common:jx,defaultnormal_vertex:Jx,displacementmap_pars_vertex:$x,displacementmap_vertex:Qx,emissivemap_fragment:ey,emissivemap_pars_fragment:ty,colorspace_fragment:ny,colorspace_pars_fragment:iy,envmap_fragment:sy,envmap_common_pars_fragment:ry,envmap_pars_fragment:ay,envmap_pars_vertex:oy,envmap_physical_pars_fragment:xy,envmap_vertex:ly,fog_vertex:cy,fog_pars_vertex:uy,fog_fragment:hy,fog_pars_fragment:dy,gradientmap_pars_fragment:fy,lightmap_pars_fragment:py,lights_lambert_fragment:my,lights_lambert_pars_fragment:gy,lights_pars_begin:_y,lights_toon_fragment:yy,lights_toon_pars_fragment:vy,lights_phong_fragment:My,lights_phong_pars_fragment:by,lights_physical_fragment:Sy,lights_physical_pars_fragment:Ty,lights_fragment_begin:Ay,lights_fragment_maps:wy,lights_fragment_end:Ey,lightprobes_pars_fragment:Ry,logdepthbuf_fragment:Cy,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:Py,logdepthbuf_vertex:Iy,map_fragment:Ly,map_pars_fragment:Dy,map_particle_fragment:Ny,map_particle_pars_fragment:Uy,metalnessmap_fragment:Fy,metalnessmap_pars_fragment:Oy,morphinstance_vertex:By,morphcolor_vertex:zy,morphnormal_vertex:Gy,morphtarget_pars_vertex:Vy,morphtarget_vertex:Hy,normal_fragment_begin:Wy,normal_fragment_maps:Xy,normal_pars_fragment:Yy,normal_pars_vertex:Ky,normal_vertex:qy,normalmap_pars_fragment:Zy,clearcoat_normal_fragment_begin:jy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:Qy,opaque_fragment:ev,packing:tv,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:sv,dithering_pars_fragment:rv,roughnessmap_fragment:av,roughnessmap_pars_fragment:ov,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:cv,shadowmap_vertex:uv,shadowmask_pars_fragment:hv,skinbase_vertex:dv,skinning_pars_vertex:fv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:_v,tonemapping_fragment:xv,tonemapping_pars_fragment:yv,transmission_fragment:vv,transmission_pars_fragment:Mv,uv_pars_fragment:bv,uv_pars_vertex:Sv,uv_vertex:Tv,worldpos_vertex:Av,background_vert:wv,background_frag:Ev,backgroundCube_vert:Rv,backgroundCube_frag:Cv,cube_vert:kv,cube_frag:Pv,depth_vert:Iv,depth_frag:Lv,distance_vert:Dv,distance_frag:Nv,equirect_vert:Uv,equirect_frag:Fv,linedashed_vert:Ov,linedashed_frag:Bv,meshbasic_vert:zv,meshbasic_frag:Gv,meshlambert_vert:Vv,meshlambert_frag:Hv,meshmatcap_vert:Wv,meshmatcap_frag:Xv,meshnormal_vert:Yv,meshnormal_frag:Kv,meshphong_vert:qv,meshphong_frag:Zv,meshphysical_vert:jv,meshphysical_frag:Jv,meshtoon_vert:$v,meshtoon_frag:Qv,points_vert:e2,points_frag:t2,shadow_vert:n2,shadow_frag:i2,sprite_vert:s2,sprite_frag:r2},Ee={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},_s={basic:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Vn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Vn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Vn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Vn([Ee.points,Ee.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Vn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Vn([Ee.common,Ee.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Vn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Vn([Ee.sprite,Ee.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Vn([Ee.common,Ee.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Vn([Ee.lights,Ee.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};_s.physical={uniforms:Vn([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var wh={r:0,b:0,g:0},a2=new Qe,Rg=new st;Rg.set(-1,0,0,0,1,0,0,0,1);function o2(n,e,t,i,s,r){let a=new Ue(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=e.get(M,v)}return M}function p(y){let M=!1,v=f(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new Ht(new oi(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:ua(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a2.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rg),c.material.toneMapped=vt.getTransfer(v.colorSpace)!==Ot,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ht(new In(2,2),new Qn({name:"BackgroundMaterial",uniforms:ua(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=vt.getTransfer(v.colorSpace)!==Ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(wh,Lf(n)),t.buffers.color.setClear(wh.r,wh.g,wh.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:_,dispose:m}}function l2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(k,D,F,C,B){let V=!1,G=h(k,C,F,D);r!==G&&(r=G,c(r.object)),V=f(k,C,F,B),V&&p(k,C,F,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(k,D,F,C),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function u(k){return n.deleteVertexArray(k)}function h(k,D,F,C){let B=C.wireframe===!0,V=i[D.id];V===void 0&&(V={},i[D.id]=V);let G=k.isInstancedMesh===!0?k.id:0,ee=V[G];ee===void 0&&(ee={},V[G]=ee);let z=ee[F.id];z===void 0&&(z={},ee[F.id]=z);let q=z[B];return q===void 0&&(q=d(l()),z[B]=q),q}function d(k){let D=[],F=[],C=[];for(let B=0;B<t;B++)D[B]=0,F[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:C,object:k,attributes:{},index:null}}function f(k,D,F,C){let B=r.attributes,V=D.attributes,G=0,ee=F.getAttributes();for(let z in ee)if(ee[z].location>=0){let Z=B[z],oe=V[z];if(oe===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(oe=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(oe=k.instanceColor)),Z===void 0||Z.attribute!==oe||oe&&Z.data!==oe.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function p(k,D,F,C){let B={},V=D.attributes,G=0,ee=F.getAttributes();for(let z in ee)if(ee[z].location>=0){let Z=V[z];Z===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(Z=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(Z=k.instanceColor));let oe={};oe.attribute=Z,Z&&Z.data&&(oe.data=Z.data),B[z]=oe,G++}r.attributes=B,r.attributesNum=G,r.index=C}function _(){let k=r.newAttributes;for(let D=0,F=k.length;D<F;D++)k[D]=0}function g(k){m(k,0)}function m(k,D){let F=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;F[k]=1,C[k]===0&&(n.enableVertexAttribArray(k),C[k]=1),B[k]!==D&&(n.vertexAttribDivisor(k,D),B[k]=D)}function y(){let k=r.newAttributes,D=r.enabledAttributes;for(let F=0,C=D.length;F<C;F++)D[F]!==k[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function M(k,D,F,C,B,V,G){G===!0?n.vertexAttribIPointer(k,D,F,B,V):n.vertexAttribPointer(k,D,F,C,B,V)}function v(k,D,F,C){_();let B=C.attributes,V=F.getAttributes(),G=D.defaultAttributeValues;for(let ee in V){let z=V[ee];if(z.location>=0){let q=B[ee];if(q===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(q=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(q=k.instanceColor)),q!==void 0){let Z=q.normalized,oe=q.itemSize,xe=e.get(q);if(xe===void 0)continue;let X=xe.buffer,ae=xe.type,Ce=xe.bytesPerElement,Ge=ae===n.INT||ae===n.UNSIGNED_INT||q.gpuType===zu;if(q.isInterleavedBufferAttribute){let Te=q.data,He=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Bt=q.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let $e=0;$e<z.locationSize;$e++)m(z.location+$e,Te.meshPerAttribute);k.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let $e=0;$e<z.locationSize;$e++)g(z.location+$e);n.bindBuffer(n.ARRAY_BUFFER,X);for(let $e=0;$e<z.locationSize;$e++)M(z.location+$e,oe/z.locationSize,ae,Z,He*Ce,(Bt+oe/z.locationSize*$e)*Ce,Ge)}else{if(q.isInstancedBufferAttribute){for(let Te=0;Te<z.locationSize;Te++)m(z.location+Te,q.meshPerAttribute);k.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Te=0;Te<z.locationSize;Te++)g(z.location+Te);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Te=0;Te<z.locationSize;Te++)M(z.location+Te,oe/z.locationSize,ae,Z,oe*Ce,oe/z.locationSize*Te*Ce,Ge)}}else if(G!==void 0){let Z=G[ee];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(z.location,Z);break;case 3:n.vertexAttrib3fv(z.location,Z);break;case 4:n.vertexAttrib4fv(z.location,Z);break;default:n.vertexAttrib1fv(z.location,Z)}}}}y()}function b(){L();for(let k in i){let D=i[k];for(let F in D){let C=D[F];for(let B in C){let V=C[B];for(let G in V)u(V[G].object),delete V[G];delete C[B]}}delete i[k]}}function T(k){if(i[k.id]===void 0)return;let D=i[k.id];for(let F in D){let C=D[F];for(let B in C){let V=C[B];for(let G in V)u(V[G].object),delete V[G];delete C[B]}}delete i[k.id]}function x(k){for(let D in i){let F=i[D];for(let C in F){let B=F[C];if(B[k.id]===void 0)continue;let V=B[k.id];for(let G in V)u(V[G].object),delete V[G];delete B[k.id]}}}function S(k){for(let D in i){let F=i[D],C=k.isInstancedMesh===!0?k.id:0,B=F[C];if(B!==void 0){for(let V in B){let G=B[V];for(let ee in G)u(G[ee].object),delete G[ee];delete B[V]}delete F[C],Object.keys(F).length===0&&delete i[D]}}}function L(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function c2(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ii&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ci&&x!==vi&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:T}}function h2(n){let e=this,t=null,i=0,s=!1,r=!1,a=new qn,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,M=y*4,v=m.clippingState||null;l.value=v,v=u(p,d,M,f);for(let b=0;b!==M;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(h[M]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var ha=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:ra});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=gn),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ag=256,d2=3,f2=20,Cg=256,kg=16,p2=3,m2=new P,g2=new Ue,da=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Ht(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=m2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(g2));let g=new Tr(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ag,Cf(e))}_fromTexture(e,t){e.mapping===oa||e.mapping===_o?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=og(e,!1,!1),i=Math.log2(e)-d2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=og(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===oa||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_2(),this._integrationMaterial=x2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-p2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Cg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function og(n,e,t){return new ha(n,{minFilter:ei,generateMipmaps:e,type:Gn,colorSpace:Zn,depthBuffer:t})}function tc(n,e,t){return new Qn({name:n,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:Ln,blending:ra,depthTest:!1,depthWrite:!1})}function _2(){return tc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cg}u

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
	`)}function x2(){return tc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kg}},`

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
	`)}function y2(){return tc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f2}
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
	`)}function lg(){return tc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cg(){return tc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function v2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===xo||f===Ou)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new ha(p.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===xo||f===Ou,_=f===oa||f===_o;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new da(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new da(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===xo?d.mapping=oa:f===Ou&&(d.mapping=_o),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function M2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Kr("WebGLRenderer: "+i+" extension not supported."),s}}}function b2(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function h(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.array.length:g.array.length/3-1,M=g.count>=65535?pl:fl,v=new M(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,L=0;S<y;S+=3){let E=x[S+0],k=x[S+1],D=x[S+2];b[L++]=E,b[L++]=k,b[L++]=k,b[L++]=D,b[L++]=D,b[L++]=E}}else{m=g.version;for(let x=0,S=0;x<y;x+=3){let L=x+0,E=x+1,k=x+2;b[S++]=L,b[S++]=E,b[S++]=E,b[S++]=k,b[S++]=k,b[S++]=L}}v.version=m;let T=r.get(p);T&&e.remove(T),r.set(p,v)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function S2(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function T2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function A2(n,e,t){let i=new WeakMap,s=new Lt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let L=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*b*4*h),x=new dl(T,v,b,h);x.type=vi,x.needsUpdate=!0;let S=M*4;for(let E=0;E<h;E++){let k=g[E],D=m[E],F=y[E],C=v*b*4*E;for(let B=0;B<k.count;B++){let V=B*S;f===!0&&(s.fromBufferAttribute(k,B),T[C+V+0]=s.x,T[C+V+1]=s.y,T[C+V+2]=s.z,T[C+V+3]=0),p===!0&&(s.fromBufferAttribute(D,B),T[C+V+4]=s.x,T[C+V+5]=s.y,T[C+V+6]=s.z,T[C+V+7]=0),_===!0&&(s.fromBufferAttribute(F,B),T[C+V+8]=s.x,T[C+V+9]=s.y,T[C+V+10]=s.z,T[C+V+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new le(v,b)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function w2(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var E2={[cf]:"LINEAR_TONE_MAPPING",[uf]:"REINHARD_TONE_MAPPING",[hf]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[ff]:"AGX_TONE_MAPPING",[pf]:"NEUTRAL_TONE_MAPPING",[df]:"CUSTOM_TONE_MAPPING"};function R2(n,e,t,i,s,r){let a=new Pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new jt;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let h=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(u,h),f=new fs(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,y=null,M=[],v=!1;this.setSize=function(b,T){a.setSize(b,T),o!==null&&o.setSize(b,T),l!==null&&l.setSize(b,T);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let T=a.width,x=a.height;M.length>0&&o===null&&(o=new Pn(T,x,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(T,x,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ki(T,x),r===!0&&(c.format=Xs,c.type=ca)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<M.length;L++){let E=M[L];E.setSize&&E.setSize(T,x),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,T){if(g||b.toneMapping===ms&&M.length===0)return!1;if(y=T,T!==null){let x=T.width,S=T.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return v===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ms,!0},this.hasRenderPass=function(){return v},this.end=function(b,T){b.toneMapping=m,g=!0;let x=a,S=o;for(let L=0;L<M.length;L++){let E=M[L];E.enabled!==!1&&(E.render(b,S,x,T),E.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,h.defines={},vt.getTransfer(p)===Ot&&(h.defines.SRGB_TRANSFER="");let L=E2[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Pg=new _n,Ig=new Ki(1,1),Lg=new Ml(1),Dg=new dl,Ng=new _u,Ug=new vl,ug=[],hg=[],dg=new Float32Array(16),fg=new Float32Array(9),pg=new Float32Array(4);function So(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ug[s];if(r===void 0&&(r=new Float32Array(s),ug[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ch(n,e){let t=hg[e];t===void 0&&(t=new Int32Array(e),hg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function C2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function P2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function I2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function L2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;pg.set(i),n.uniformMatrix2fv(this.addr,!1,pg),yn(t,i)}}function D2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;fg.set(i),n.uniformMatrix3fv(this.addr,!1,fg),yn(t,i)}}function N2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;dg.set(i),n.uniformMatrix4fv(this.addr,!1,dg),yn(t,i)}}function U2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function F2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function O2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function B2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function z2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function G2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function V2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function H2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function kh(n){return n.version===0&&(n.compareFunction=Af,n.needsUpdate=!0),n}function W2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=kh(Ig):r=Pg,t.setTexture2D(e||r,s)}function X2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ng,s)}function Y2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=kh(Lg):r=Ug,t.setTextureCube(e||r,s)}function K2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Dg,s)}function q2(n){switch(n){case 5126:return C2;case 35664:return k2;case 35665:return P2;case 35666:return I2;case 35674:return L2;case 35675:return D2;case 35676:return N2;case 5124:case 35670:return U2;case 35667:case 35671:return F2;case 35668:case 35672:return O2;case 35669:case 35673:return B2;case 5125:return z2;case 36294:return G2;case 36295:return V2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return K2}}function Z2(n,e){n.uniform1fv(this.addr,e)}function j2(n,e){let t=So(e,this.size,2);n.uniform2fv(this.addr,t)}function J2(n,e){let t=So(e,this.size,3);n.uniform3fv(this.addr,t)}function $2(n,e){let t=So(e,this.size,4);n.uniform4fv(this.addr,t)}function Q2(n,e){let t=So(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eM(n,e){let t=So(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tM(n,e){let t=So(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nM(n,e){n.uniform1iv(this.addr,e)}function iM(n,e){n.uniform2iv(this.addr,e)}function sM(n,e){n.uniform3iv(this.addr,e)}function rM(n,e){n.uniform4iv(this.addr,e)}function aM(n,e){n.uniform1uiv(this.addr,e)}function oM(n,e){n.uniform2uiv(this.addr,e)}function lM(n,e){n.uniform3uiv(this.addr,e)}function cM(n,e){n.uniform4uiv(this.addr,e)}function uM(n,e,t){let i=this.cache,s=e.length,r=Ch(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=kh(Ig):a=Pg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hM(n,e,t){let i=this.cache,s=e.length,r=Ch(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ng,r[a])}function dM(n,e,t){let i=this.cache,s=e.length,r=Ch(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=kh(Lg):a=Ug;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function fM(n,e,t){let i=this.cache,s=e.length,r=Ch(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dg,r[a])}function pM(n){switch(n){case 5126:return Z2;case 35664:return j2;case 35665:return J2;case 35666:return $2;case 35674:return Q2;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return aM;case 36294:return oM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return fM}}var Bf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q2(t.type)}},zf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pM(t.type)}},Gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ff=/(\w+)(\])?(\[|\.)?/g;function mg(n,e){n.seq.push(e),n.map[e.id]=e}function mM(n,e,t){let i=n.name,s=i.length;for(Ff.lastIndex=0;;){let r=Ff.exec(i),a=Ff.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mg(t,c===void 0?new Bf(o,n,e):new zf(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Gf(o),mg(t,h)),t=h}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);mM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function gg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gM=37297,_M=0;function xM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var _g=new st;function yM(n){vt._getMatrix(_g,vt.workingColorSpace,n);let e=`mat3( ${_g.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case ul:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xM(n.getShaderSource(e),o)}else return r}function vM(n,e){let t=yM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var MM={[cf]:"Linear",[uf]:"Reinhard",[hf]:"Cineon",[Wl]:"ACESFilmic",[ff]:"AgX",[pf]:"Neutral",[df]:"Custom"};function bM(n,e){let t=MM[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eh=new P;function SM(){vt.getLuminanceCoefficients(Eh);let n=Eh.x.toFixed(4),e=Eh.y.toFixed(4),t=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)}function AM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ec(n){return n!==""}function yg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(n){return n.replace(EM,RM)}function RM(n,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vf(t)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mg(n){return n.replace(CM,kM)}function kM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var PM={[sa]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};function IM(n){return PM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var LM={[_o]:"ENVMAP_MODE_REFRACTION"};function DM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":LM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NM={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[O0]:"ENVMAP_BLENDING_MIX",[B0]:"ENVMAP_BLENDING_ADD"};function UM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":NM[n.combine]||"ENVMAP_BLENDING_NONE"}function FM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=IM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=DM(t),h=UM(t),d=TM(t),f=AM(r),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ec).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ec).join(`
`),g.length>0&&(g+=`
`)):(_=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),g=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ms?"#define TONE_MAPPING":"",t.toneMapping!==ms?gt.tonemapping_pars_fragment:"",t.toneMapping!==ms?bM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,vM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ec).join(`
`)),a=Vf(a),a=yg(a,t),a=vg(a,t),o=Vf(o),o=yg(o,t),o=vg(o,t),a=Mg(a),o=Mg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+a,M=m+g+o,v=gg(s,s.VERTEX_SHADER,y),b=gg(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(E){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(b)||"",C=k.trim(),B=D.trim(),V=F.trim(),G=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,b);else{let z=xg(s,v,"vertex"),q=xg(s,b,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+z+`
`+q)}else C!==""?ze("WebGLProgram: Program Info Log:",C):(B===""||V==="")&&(ee=!1);ee&&(E.diagnostics={runnable:G,programLog:C,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:g}})}s.deleteShader(v),s.deleteShader(b),x=new bo(s,p),S=wM(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,gM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_M++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var OM=0,Hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wf(e),t.set(e,i)),i}},Wf=class{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}};function BM(n){return n===Ar||n===Zl||n===jl}function zM(n,e,t,i,s,r){let a=new Qa,o=new Hf,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,L,E,k,D){let F=E.fog,C=k.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||B,V),ee=d[x.type],z=i.precision;x.precision!==null&&(z=i.getMaxPrecision(x.precision),z!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Z=q!==void 0?q.length:0,oe=0;C.morphAttributes.position!==void 0&&(oe=1),C.morphAttributes.normal!==void 0&&(oe=2),C.morphAttributes.color!==void 0&&(oe=3);let xe,X,ae,Ce;if(ee){let we=_s[ee];xe=we.vertexShader,X=we.fragmentShader}else{xe=x.vertexShader,X=x.fragmentShader;let we=o.getVertexShaderStage(x),zt=o.getFragmentShaderStage(x);o.update(x,we,zt),ae=we.id,Ce=zt.id}let Ge=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),He=k.isInstancedMesh===!0,Bt=k.isBatchedMesh===!0,$e=!!x.map,yt=!!x.matcap,Et=!!G,se=Et&&G.isPMREMTexture===!0,me=!!x.aoMap,de=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Ae=!!x.normalMap,ct=!!x.displacementMap,Ve=!!x.emissiveMap,Rt=!!x.metalnessMap,Ct=!!x.roughnessMap,Ut=x.anisotropy>0,O=x.clearcoat>0,hn=x.diffuseRoughness>0,At=x.dispersion>0,Wt=x.retroreflectivity>0,ve=x.iridescence>0,an=x.sheen>0,qe=x.transmission>0,nt=Ut&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,A=O&&!!x.clearcoatNormalMap,W=O&&!!x.clearcoatRoughnessMap,ce=hn&&!!x.diffuseRoughnessMap,ne=ve&&!!x.iridescenceMap,fe=ve&&!!x.iridescenceThicknessMap,Me=an&&!!x.sheenColorMap,$=an&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ge=!!x.specularColorMap,N=!!x.specularIntensityMap,te=qe&&!!x.transmissionMap,J=qe&&!!x.thicknessMap,_e=!!x.gradientMap,he=!!x.alphaMap,pe=x.alphaTest>0,We=!!x.alphaHash,pt=!!x.extensions,ue=ms;x.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(ue=n.toneMapping);let Ke=se?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ht={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:X,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Bt,batchingColor:Bt&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:yt,envMap:Et,envMapMode:Et&&G.mapping,envMapPMREM:se,envMapMaxLod:se?Ke.length-1:null,envMapSize:se?Ke[0].width:null,aoMap:me,lightMap:de,bumpMap:Pe,normalMap:Ae,displacementMap:ct,emissiveMap:Ve,normalMapObjectSpace:Ae&&x.normalMapType===H0,normalMapTangentSpace:Ae&&x.normalMapType===$l,packedNormalMap:Ae&&x.normalMapType===$l&&BM(x.normalMap.format),metalnessMap:Rt,roughnessMap:Ct,anisotropy:Ut,anisotropyMap:nt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:hn,diffuseRoughnessMap:ce,dispersion:At,retroreflection:Wt,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:an,sheenColorMap:Me,sheenRoughnessMap:$,specularMap:Q,specularColorMap:ge,specularIntensityMap:N,transmission:qe,transmissionMap:te,thicknessMap:J,gradientMap:_e,opaque:x.transparent===!1&&x.blending===go&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:We,combine:x.combine,mapUv:$e&&f(x.map.channel),aoMapUv:me&&f(x.aoMap.channel),lightMapUv:de&&f(x.lightMap.channel),bumpMapUv:Pe&&f(x.bumpMap.channel),normalMapUv:Ae&&f(x.normalMap.channel),displacementMapUv:ct&&f(x.displacementMap.channel),emissiveMapUv:Ve&&f(x.emissiveMap.channel),metalnessMapUv:Rt&&f(x.metalnessMap.channel),roughnessMapUv:Ct&&f(x.roughnessMap.channel),anisotropyMapUv:nt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:N&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:he&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ae||Ut),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!C.attributes.uv&&($e||he),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Te,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===Ot,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===Ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&x.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=d[x.type],L;if(S){let E=_s[S];L=Th.clone(E.uniforms)}else L=x.uniforms;return L}function M(x,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new FM(n,S,x,s),c.push(L),u.set(S,L)),L}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:T}}function GM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function VM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Sg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function l(d,f,p,_,g,m,y){y.reversedDepth===!0&&(g=-g);let M=o(d,f,p,_,g,m);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(d,f,p,_,g,m){let y=o(d,f,p,_,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||VM),i.length>1&&i.sort(f||Sg),s.length>1&&s.sort(f||Sg)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function HM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Tg,n.set(i,[a])):s>=r.length?(a=new Tg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function WM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ue};break;case"SpotLight":t={position:new P,direction:new P,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function XM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var YM=0;function KM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qM(n){let e=new WM,t=XM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Qe,a=new Qe;function o(c){let u=0,h=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,y=0,M=0,v=0,b=0,T=0,x=0,S=0,L=0,E=0;c.sort(KM);for(let D=0,F=c.length;D<F;D++){let C=c[D],B=C.color,V=C.intensity,G=C.distance,ee=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ar?ee=C.shadow.map.texture:ee=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=B.r*V,h+=B.g*V,d+=B.b*V;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],V);E++}else if(C.isSunLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,Z=t.get(C);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=ee;let oe=q.getViewportCount();for(let xe=0;xe<oe;xe++)i.sunShadowMatrix[_+xe]=q.getMatrix(xe),i.sunShadowCascade[_+xe]=q._cascadeData[xe];_+=oe,p++}i.sun[f]=z,f++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,Z=t.get(C);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=ee,i.directionalShadowMatrix[g]=C.shadow.matrix,b++}i.directional[g]=z,g++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(B).multiplyScalar(V),z.distance=G,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[y]=z;let q=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,q.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[y]=q.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=ee,x++}y++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(B).multiplyScalar(V),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=z,M++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let q=C.shadow,Z=t.get(C);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,Z.shadowCameraNear=q.camera.near,Z.shadowCameraFar=q.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=ee,i.pointShadowMatrix[m]=C.shadow.matrix,T++}i.point[m]=z,m++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(V),z.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[v]=z,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let k=i.hash;(k.sunLength!==f||k.directionalLength!==g||k.pointLength!==m||k.spotLength!==y||k.rectAreaLength!==M||k.hemiLength!==v||k.numSunShadows!==p||k.numDirectionalShadows!==b||k.numPointShadows!==T||k.numSpotShadows!==x||k.numSpotMaps!==S||k.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=E,k.sunLength=f,k.directionalLength=g,k.pointLength=m,k.spotLength=y,k.rectAreaLength=M,k.hemiLength=v,k.numSunShadows=p,k.numDirectionalShadows=b,k.numPointShadows=T,k.numSpotShadows=x,k.numSpotMaps=S,k.numLightProbes=E,i.version=YM++)}function l(c,u){let h=0,d=0,f=0,p=0,_=0,g=0,m=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let b=i.sun[h];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(v.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Ag(n){let e=new qM(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ZM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ag(n),e.set(s,[o])):r>=a.length?(o=new Ag(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$M=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],QM=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],wg=new Qe,Ql=new P,Of=new P;function eb(n,e,t){let i=new br,s=new le,r=new le,a=new Lt,o=new Eu,l=new Ru,c={},u=t.maxTextureSize,h={[ps]:Ln,[Ln]:ps,[Dn]:Dn},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:jM,fragmentShader:JM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new jt;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let m=this.type;this.render=function(T,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===y0&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let L=n.getRenderTarget(),E=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ra),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=T.length;C<B;C++){let V=T[C],G=V.shadow;if(G===void 0){ze("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===mo){if(V.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Pn(s.x,s.y,{format:Ar,type:Gn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new Ki(s.x,s.y,vi),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Ds,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn}else V.isPointLight?(G.map=new ha(s.x),G.map.depthTexture=new Ml(s.x,qi)):(G.map=new Pn(s.x,s.y),G.map.depthTexture=new Ki(s.x,s.y,qi)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Ds,this.type===sa?(G.map.depthTexture.compareFunction=z?Tf:Sf,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,S);let Z=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let oe=0;oe<q;oe++){let xe=G.getCamera(oe);if(V.isPointLight){let X=G.camera,ae=G.matrix,Ce=V.distance||X.far;Ce!==X.far&&(X.far=Ce,X.updateProjectionMatrix()),Ql.setFromMatrixPosition(V.matrixWorld),X.position.copy(Ql),Of.copy(X.position),Of.add($M[oe]),X.up.copy(QM[oe]),X.lookAt(Of),X.updateMatrixWorld(),ae.makeTranslation(-Ql.x,-Ql.y,-Ql.z),wg.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(wg,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(G.map),n.clear());let X=G.getViewport(oe);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(a)}i=G.getFrustum(oe),v(x,S,xe,V,Z,this.type)}G.isPointLightShadow!==!0&&this.type===mo&&y(G,S),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,E,k)};function y(T,x){let S=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Pn(s.x,s.y,{format:Ar,type:Gn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,S,f,_,null)}function M(T,x,S,L){let E=null,k=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)E=k;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=E.uuid,F=x.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let B=C[F];B===void 0&&(B=E.clone(),C[F]=B,x.addEventListener("dispose",b)),E=B}if(E.visible=x.visible,E.wireframe=x.wireframe,L===mo?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:h[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=n.properties.get(E);D.light=S}return E}function v(T,x,S,L,E,k){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===mo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let C=e.update(T),B=T.material;if(Array.isArray(B)){let V=C.groups;for(let G=0,ee=V.length;G<ee;G++){let z=V[G],q=B[z.materialIndex];if(q&&q.visible){let Z=M(T,q,L,k);T.onBeforeShadow(n,T,x,S,C,Z,z),n.renderBufferDirect(S,null,C,Z,T,z),T.onAfterShadow(n,T,x,S,C,Z,z)}}}else if(B.visible){let V=M(T,B,L,k);T.onBeforeShadow(n,T,x,S,C,V,null),n.renderBufferDirect(S,null,C,V,T,null),T.onAfterShadow(n,T,x,S,C,V,null)}}let F=T.children;for(let C=0,B=F.length;C<B;C++)v(F[C],x,S,L,E,k)}function b(T){T.target.removeEventListener("dispose",b);for(let S in c){let L=c[S],E=T.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function tb(n,e){function t(){let N=!1,te=new Lt,J=null,_e=new Lt(0,0,0,0);return{setMask:function(he){J!==he&&!N&&(n.colorMask(he,he,he,he),J=he)},setLocked:function(he){N=he},setClear:function(he,pe,We,pt,ue){ue===!0&&(he*=pt,pe*=pt,We*=pt),te.set(he,pe,We,pt),_e.equals(te)===!1&&(n.clearColor(he,pe,We,pt),_e.copy(te))},reset:function(){N=!1,J=null,_e.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,J=null,_e=null,he=null;return{setReversed:function(pe){if(te!==pe){let We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),te=pe;let pt=he;he=null,this.setClear(pt)}},getReversed:function(){return te},setTest:function(pe){pe?Te(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(pe){J!==pe&&!N&&(n.depthMask(pe),J=pe)},setFunc:function(pe){if(te&&(pe=Q0[pe]),_e!==pe){switch(pe){case lu:n.depthFunc(n.NEVER);break;case cu:n.depthFunc(n.ALWAYS);break;case uu:n.depthFunc(n.LESS);break;case Ka:n.depthFunc(n.LEQUAL);break;case hu:n.depthFunc(n.EQUAL);break;case du:n.depthFunc(n.GEQUAL);break;case fu:n.depthFunc(n.GREATER);break;case pu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=pe}},setLocked:function(pe){N=pe},setClear:function(pe){he!==pe&&(he=pe,te&&(pe=1-pe),n.clearDepth(pe))},reset:function(){N=!1,J=null,_e=null,he=null,te=!1}}}function s(){let N=!1,te=null,J=null,_e=null,he=null,pe=null,We=null,pt=null,ue=null;return{setTest:function(Ke){N||(Ke?Te(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Ke){te!==Ke&&!N&&(n.stencilMask(Ke),te=Ke)},setFunc:function(Ke,ht,we){(J!==Ke||_e!==ht||he!==we)&&(n.stencilFunc(Ke,ht,we),J=Ke,_e=ht,he=we)},setOp:function(Ke,ht,we){(pe!==Ke||We!==ht||pt!==we)&&(n.stencilOp(Ke,ht,we),pe=Ke,We=ht,pt=we)},setLocked:function(Ke){N=Ke},setClear:function(Ke){ue!==Ke&&(n.clearStencil(Ke),ue=Ke)},reset:function(){N=!1,te=null,J=null,_e=null,he=null,pe=null,We=null,pt=null,ue=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,y=null,M=null,v=null,b=null,T=null,x=null,S=new Ue(0,0,0),L=0,E=!1,k=null,D=null,F=null,C=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=ee>=1):z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=ee>=2);let q=null,Z={},oe=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),X=new Lt().fromArray(oe),ae=new Lt().fromArray(xe);function Ce(N,te,J,_e){let he=new Uint8Array(4),pe=n.createTexture();n.bindTexture(N,pe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<J;We++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(te+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return pe}let Ge={};Ge[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(Ka),Pe(!1),Ae(nf),Te(n.CULL_FACE),me(ra);function Te(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function He(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Bt(N,te){return d[N]!==te?(n.bindFramebuffer(N,te),d[N]=te,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function $e(N,te){let J=p,_e=!1;if(N){J=f.get(te),J===void 0&&(J=[],f.set(te,J));let he=N.textures;if(J.length!==he.length||J[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,We=he.length;pe<We;pe++)J[pe]=n.COLOR_ATTACHMENT0+pe;J.length=he.length,_e=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,_e=!0);_e&&n.drawBuffers(J)}function yt(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let Et={[aa]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[b0]:n.FUNC_REVERSE_SUBTRACT};Et[S0]=n.MIN,Et[T0]=n.MAX;let se={[A0]:n.ZERO,[w0]:n.ONE,[E0]:n.SRC_COLOR,[of]:n.SRC_ALPHA,[L0]:n.SRC_ALPHA_SATURATE,[P0]:n.DST_COLOR,[C0]:n.DST_ALPHA,[R0]:n.ONE_MINUS_SRC_COLOR,[lf]:n.ONE_MINUS_SRC_ALPHA,[I0]:n.ONE_MINUS_DST_COLOR,[k0]:n.ONE_MINUS_DST_ALPHA,[D0]:n.CONSTANT_COLOR,[N0]:n.ONE_MINUS_CONSTANT_COLOR,[U0]:n.CONSTANT_ALPHA,[F0]:n.ONE_MINUS_CONSTANT_ALPHA};function me(N,te,J,_e,he,pe,We,pt,ue,Ke){if(N===ra){g===!0&&(He(n.BLEND),g=!1);return}if(g===!1&&(Te(n.BLEND),g=!0),N!==v0){if(N!==m||Ke!==E){if((y!==aa||b!==aa)&&(n.blendEquation(n.FUNC_ADD),y=aa,b=aa),Ke)switch(N){case go:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sf:n.blendFunc(n.ONE,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case af:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",N);break}else switch(N){case go:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rf:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",N);break}M=null,v=null,T=null,x=null,S.set(0,0,0),L=0,m=N,E=Ke}return}he=he||te,pe=pe||J,We=We||_e,(te!==y||he!==b)&&(n.blendEquationSeparate(Et[te],Et[he]),y=te,b=he),(J!==M||_e!==v||pe!==T||We!==x)&&(n.blendFuncSeparate(se[J],se[_e],se[pe],se[We]),M=J,v=_e,T=pe,x=We),(pt.equals(S)===!1||ue!==L)&&(n.blendColor(pt.r,pt.g,pt.b,ue),S.copy(pt),L=ue),m=N,E=!1}function de(N,te){N.side===Dn?He(n.CULL_FACE):Te(n.CULL_FACE);let J=N.side===Ln;te&&(J=!J),Pe(J),N.blending===go&&N.transparent===!1?me(ra):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(N){k!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),k=N)}function Ae(N){N!==_0?(Te(n.CULL_FACE),N!==D&&(N===nf?n.cullFace(n.BACK):N===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),D=N}function ct(N){N!==F&&(G&&n.lineWidth(N),F=N)}function Ve(N,te,J){N?(Te(n.POLYGON_OFFSET_FILL),(C!==te||B!==J)&&(C=te,B=J,a.getReversed()&&(te=-te,J=-J),n.polygonOffset(te,J))):He(n.POLYGON_OFFSET_FILL)}function Rt(N){N?Te(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function Ct(N){N===void 0&&(N=n.TEXTURE0+V-1),q!==N&&(n.activeTexture(N),q=N)}function Ut(N,te,J){J===void 0&&(q===null?J=n.TEXTURE0+V-1:J=q);let _e=Z[J];_e===void 0&&(_e={type:void 0,texture:void 0},Z[J]=_e),(_e.type!==N||_e.texture!==te)&&(q!==J&&(n.activeTexture(J),q=J),n.bindTexture(N,te||Ge[N]),_e.type=N,_e.texture=te)}function O(){let N=Z[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function hn(){try{n.compressedTexImage2D(...arguments)}catch(N){et("WebGLState:",N)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(N){et("WebGLState:",N)}}function Wt(){try{n.texSubImage2D(...arguments)}catch(N){et("WebGLState:",N)}}function ve(){try{n.texSubImage3D(...arguments)}catch(N){et("WebGLState:",N)}}function an(){try{n.compressedTexSubImage2D(...arguments)}catch(N){et("WebGLState:",N)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){et("WebGLState:",N)}}function nt(){try{n.texStorage2D(...arguments)}catch(N){et("WebGLState:",N)}}function R(){try{n.texStorage3D(...arguments)}catch(N){et("WebGLState:",N)}}function A(){try{n.texImage2D(...arguments)}catch(N){et("WebGLState:",N)}}function W(){try{n.texImage3D(...arguments)}catch(N){et("WebGLState:",N)}}function ce(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function ne(N,te){h[N]!==te&&(n.pixelStorei(N,te),h[N]=te)}function fe(N){X.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),X.copy(N))}function Me(N){ae.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function $(N,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let _e=J.get(N);_e===void 0&&(_e=n.getUniformBlockIndex(te,N.name),n.uniformBlockBinding(te,_e,_e),J.set(N,_e))}function Q(N,te,J){let he=c.get(te).get(N);l[he]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,J),l[he]=J)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,Z={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,y=null,M=null,v=null,b=null,T=null,x=null,S=new Ue(0,0,0),L=0,E=!1,k=null,D=null,F=null,C=null,B=null,X.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:He,bindFramebuffer:Bt,drawBuffers:$e,useProgram:yt,setBlending:me,setMaterial:de,setFlipSided:Pe,setCullFace:Ae,setLineWidth:ct,setPolygonOffset:Ve,setScissorTest:Rt,activeTexture:Ct,bindTexture:Ut,unbindTexture:O,compressedTexImage2D:hn,compressedTexImage3D:At,texImage2D:A,texImage3D:W,pixelStorei:ne,getParameter:ce,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:nt,texStorage3D:R,texSubImage2D:Wt,texSubImage3D:ve,compressedTexSubImage2D:an,compressedTexSubImage3D:qe,scissor:fe,viewport:Me,reset:ge}}function nb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,A){return g?new OffscreenCanvas(R,A):ja("canvas")}function y(R,A,W){let ce=1,ne=nt(R);if((ne.width>W||ne.height>W)&&(ce=W/Math.max(ne.width,ne.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let fe=Math.floor(ce*ne.width),Me=Math.floor(ce*ne.height);d===void 0&&(d=m(fe,Me));let $=A?m(fe,Me):d;return $.width=fe,$.height=Me,$.getContext("2d").drawImage(R,0,0,fe,Me),ze("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+Me+")."),$}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function M(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,A,W,ce,ne,fe=!1){if(R!==null){if(n[R]!==void 0)return n[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;ce&&(Me=e.get("EXT_texture_norm16"),Me||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=A;if(A===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&Me&&($=Me.R16_EXT),W===n.SHORT&&Me&&($=Me.R16_SNORM_EXT)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),A===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&Me&&($=Me.RG16_EXT),W===n.SHORT&&Me&&($=Me.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_SHORT&&Me&&($=Me.RGB16_EXT),W===n.SHORT&&Me&&($=Me.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),A===n.RGBA){let Q=fe?ul:vt.getTransfer(ne);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=Q===Ot?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&Me&&($=Me.RGBA16_EXT),W===n.SHORT&&Me&&($=Me.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(R,A){let W;return R?A===null||A===qi||A===ca?W=n.DEPTH24_STENCIL8:A===vi?W=n.DEPTH32F_STENCIL8:A===vo&&(W=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qi||A===ca?W=n.DEPTH_COMPONENT24:A===vi?W=n.DEPTH_COMPONENT32F:A===vo&&(W=n.DEPTH_COMPONENT16),W}function S(R,A){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function L(R){let A=new WeakRef(R);i.get(R).__ref=A,p.add(A),_.register(R,A,A)}function E(R){let A=i.get(R).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function k(R){F(R.target)}function D(R){C(R.target)}function F(R){R.removeEventListener("dispose",k),E(R),V(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function C(R){R.removeEventListener("dispose",D),E(R),ee(R)}function B(){for(let R of p){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?C(A):F(A))}p.clear(),h.clear()}function V(R){let A=i.get(R);if(A.__webglInit===void 0)return;let W=R.source,ce=f.get(W);if(ce){let ne=ce[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&G(R),Object.keys(ce).length===0&&f.delete(W)}i.remove(R)}function G(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let W=R.source,ce=f.get(W);delete ce[A.__cacheKey],a.memory.textures--}function ee(R){let A=i.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&F(W),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(A.__webglFramebuffer[ne]))for(let fe=0;fe<A.__webglFramebuffer[ne].length;fe++)n.deleteFramebuffer(A.__webglFramebuffer[ne][fe]);else n.deleteFramebuffer(A.__webglFramebuffer[ne]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ne])}else{if(Array.isArray(A.__webglFramebuffer))for(let ne=0;ne<A.__webglFramebuffer.length;ne++)n.deleteFramebuffer(A.__webglFramebuffer[ne]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ne=0;ne<A.__webglColorRenderbuffer.length;ne++)A.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ne]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ce=R.textures;for(let ne=0,fe=ce.length;ne<fe;ne++){let Me=i.get(ce[ne]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(ce[ne])}i.remove(R)}let z=0;function q(){z=0}function Z(){return z}function oe(R){z=R}function xe(){let R=z;return R>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function X(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function ae(R,A){let W=i.get(R);if(R.isVideoTexture&&an(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ce=R.image;if(ce===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{de(W,R,A);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function Ce(R,A){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){de(W,R,A);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function Ge(R,A){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){de(W,R,A);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function Te(R,A){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Pe(W,R,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let He={[ki]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},Bt={[cn]:n.NEAREST,[Bu]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[yo]:n.LINEAR_MIPMAP_NEAREST,[ei]:n.LINEAR_MIPMAP_LINEAR},$e={[X0]:n.NEVER,[Af]:n.ALWAYS,[Y0]:n.LESS,[Sf]:n.LEQUAL,[K0]:n.EQUAL,[Tf]:n.GEQUAL,[q0]:n.GREATER,[Z0]:n.NOTEQUAL};function yt(R,A){if(A.type===vi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===gn||A.magFilter===yo||A.magFilter===la||A.magFilter===ei||A.minFilter===gn||A.minFilter===yo||A.minFilter===la||A.minFilter===ei)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,He[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,He[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,He[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Bt[A.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Bt[A.minFilter]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,$e[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===cn||A.minFilter!==la&&A.minFilter!==ei||A.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Et(R,A){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",k),L(A));let ce=A.source,ne=f.get(ce);ne===void 0&&(ne={},f.set(ce,ne));let fe=X(A);if(fe!==R.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[fe].usedTimes++;let Me=ne[R.__cacheKey];Me!==void 0&&(ne[R.__cacheKey].usedTimes--,Me.usedTimes===0&&G(A)),R.__cacheKey=fe,R.__webglTexture=ne[fe].texture}return W}function se(R,A,W){return Math.floor(Math.floor(R/W)/A)}function me(R,A,W,ce){let fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,ce,A.data);else{fe.sort((N,te)=>N.start-te.start);let Me=0;for(let N=1;N<fe.length;N++){let te=fe[Me],J=fe[N],_e=te.start+te.count,he=se(J.start,A.width,4),pe=se(te.start,A.width,4);J.start<=_e+1&&he===pe&&se(J.start+J.count-1,A.width,4)===he?te.count=Math.max(te.count,J.start+J.count-te.start):(++Me,fe[Me]=J)}fe.length=Me+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let N=0,te=fe.length;N<te;N++){let J=fe[N],_e=Math.floor(J.start/4),he=Math.ceil(J.count/4),pe=_e%A.width,We=Math.floor(_e/A.width),pt=he,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,We),t.texSubImage2D(n.TEXTURE_2D,0,pe,We,pt,ue,W,ce,A.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function de(R,A,W){let ce=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=n.TEXTURE_3D);let ne=Et(R,A),fe=A.source;t.bindTexture(ce,R.__webglTexture,n.TEXTURE0+W);let Me=i.get(fe);if(fe.version!==Me.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ue=vt.getPrimaries(vt.workingColorSpace),Ke=A.colorSpace===Ys?null:vt.getPrimaries(A.colorSpace),ht=A.colorSpace===Ys||ue===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=y(A.image,!1,s.maxTextureSize);Q=qe(A,Q);let ge=r.convert(A.format,A.colorSpace),N=r.convert(A.type),te=T(A.internalFormat,ge,N,A.normalized,A.colorSpace,A.isVideoTexture);yt(ce,A);let J,_e=A.mipmaps,he=A.isVideoTexture!==!0,pe=Me.__version===void 0||ne===!0,We=fe.dataReady,pt=S(A,Q);if(A.isDepthTexture)te=x(A.format===Xs,A.type),pe&&(he?t.texStorage2D(n.TEXTURE_2D,1,te,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,ge,N,null));else if(A.isDataTexture)if(_e.length>0){he&&pe&&t.texStorage2D(n.TEXTURE_2D,pt,te,_e[0].width,_e[0].height);for(let ue=0,Ke=_e.length;ue<Ke;ue++)J=_e[ue],he?We&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,J.width,J.height,ge,N,J.data):t.texImage2D(n.TEXTURE_2D,ue,te,J.width,J.height,0,ge,N,J.data);A.generateMipmaps=!1}else he?(pe&&t.texStorage2D(n.TEXTURE_2D,pt,te,Q.width,Q.height),We&&me(A,Q,ge,N)):t.texImage2D(n.TEXTURE_2D,0,te,Q.width,Q.height,0,ge,N,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){he&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,te,_e[0].width,_e[0].height,Q.depth);for(let ue=0,Ke=_e.length;ue<Ke;ue++)if(J=_e[ue],A.format!==Ii)if(ge!==null)if(he){if(We)if(A.layerUpdates.size>0){let ht=Uf(J.width,J.height,A.format,A.type);for(let we of A.layerUpdates){let zt=J.data.subarray(we*ht/J.data.BYTES_PER_ELEMENT,(we+1)*ht/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,we,J.width,J.height,1,ge,zt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,Q.depth,ge,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,te,J.width,J.height,Q.depth,0,J.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?We&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,Q.depth,ge,N,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,te,J.width,J.height,Q.depth,0,ge,N,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{he&&pe&&t.texStorage2D(n.TEXTURE_2D,pt,te,_e[0].width,_e[0].height);for(let ue=0,Ke=_e.length;ue<Ke;ue++)J=_e[ue],A.format!==Ii?ge!==null?he?We&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,te,J.width,J.height,0,J.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?We&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,J.width,J.height,ge,N,J.data):t.texImage2D(n.TEXTURE_2D,ue,te,J.width,J.height,0,ge,N,J.data)}else if(A.isDataArrayTexture)if(he){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,te,Q.width,Q.height,Q.depth),We)if(A.layerUpdates.size>0){let ue=Uf(Q.width,Q.height,A.format,A.type);for(let Ke of A.layerUpdates){let ht=Q.data.subarray(Ke*ue/Q.data.BYTES_PER_ELEMENT,(Ke+1)*ue/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,Q.width,Q.height,1,ge,N,ht)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,N,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,Q.width,Q.height,Q.depth,0,ge,N,Q.data);else if(A.isData3DTexture)he?(pe&&t.texStorage3D(n.TEXTURE_3D,pt,te,Q.width,Q.height,Q.depth),We&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,N,Q.data)):t.texImage3D(n.TEXTURE_3D,0,te,Q.width,Q.height,Q.depth,0,ge,N,Q.data);else if(A.isFramebufferTexture){if(pe)if(he)t.texStorage2D(n.TEXTURE_2D,pt,te,Q.width,Q.height);else{let ue=Q.width,Ke=Q.height;for(let ht=0;ht<pt;ht++)t.texImage2D(n.TEXTURE_2D,ht,te,ue,Ke,0,ge,N,null),ue>>=1,Ke>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),Q.parentNode!==ue){ue.appendChild(Q),h.add(A),ue.onpaint=Ke=>{let ht=Ke.changedElements;for(let we of h)ht.includes(we.image)&&(we.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let ht=n.RGBA,we=n.RGBA,zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ht,we,zt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(he&&pe){let ue=nt(_e[0]);t.texStorage2D(n.TEXTURE_2D,pt,te,ue.width,ue.height)}for(let ue=0,Ke=_e.length;ue<Ke;ue++)J=_e[ue],he?We&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ge,N,J):t.texImage2D(n.TEXTURE_2D,ue,te,ge,N,J);A.generateMipmaps=!1}else if(he){if(pe){let ue=nt(Q);t.texStorage2D(n.TEXTURE_2D,pt,te,ue.width,ue.height)}We&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,N,Q)}else t.texImage2D(n.TEXTURE_2D,0,te,ge,N,Q);M(A)&&A.mipmapsAutoUpdate===!0&&v(ce),Me.__version=fe.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Pe(R,A,W){if(A.image.length!==6)return;let ce=Et(R,A),ne=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let fe=i.get(ne);if(ne.version!==fe.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);let Me=vt.getPrimaries(vt.workingColorSpace),$=A.colorSpace===Ys?null:vt.getPrimaries(A.colorSpace),Q=A.colorSpace===Ys||Me===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,te=[];for(let we=0;we<6;we++)!ge&&!N?te[we]=y(A.image[we],!0,s.maxCubemapSize):te[we]=N?A.image[we].image:A.image[we],te[we]=qe(A,te[we]);let J=te[0],_e=r.convert(A.format,A.colorSpace),he=r.convert(A.type),pe=T(A.internalFormat,_e,he,A.normalized,A.colorSpace),We=A.isVideoTexture!==!0,pt=fe.__version===void 0||ce===!0,ue=ne.dataReady,Ke=S(A,J);yt(n.TEXTURE_CUBE_MAP,A);let ht;if(A.isDepthTexture){if(pe=x(A.format===Xs,A.type),pt)if(We)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,J.width,J.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,J.width,J.height,0,_e,he,null)}else if(ge){We&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,pe,J.width,J.height);for(let we=0;we<6;we++){ht=te[we].mipmaps;for(let zt=0;zt<ht.length;zt++){let Sn=ht[zt];A.format!==Ii?_e!==null?We?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,zt,0,0,Sn.width,Sn.height,_e,Sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,zt,pe,Sn.width,Sn.height,0,Sn.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,zt,0,0,Sn.width,Sn.height,_e,he,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,zt,pe,Sn.width,Sn.height,0,_e,he,Sn.data)}}}else{if(ht=A.mipmaps,We&&pt){ht.length>0&&Ke++;let we=nt(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,pe,we.width,we.height)}for(let we=0;we<6;we++)if(N){We?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,te[we].width,te[we].height,_e,he,te[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,te[we].width,te[we].height,0,_e,he,te[we].data);for(let zt=0;zt<ht.length;zt++){let hr=ht[zt].image[we].image;We?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,zt+1,0,0,hr.width,hr.height,_e,he,hr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,zt+1,pe,hr.width,hr.height,0,_e,he,hr.data)}}else{We?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,_e,he,te[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,pe,_e,he,te[we]);for(let zt=0;zt<ht.length;zt++){let Sn=ht[zt];We?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,zt+1,0,0,_e,he,Sn.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,zt+1,pe,_e,he,Sn.image[we])}}}M(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),fe.__version=ne.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Ae(R,A,W,ce,ne,fe){let Me=r.convert(W.format,W.colorSpace),$=r.convert(W.type),Q=T(W.internalFormat,Me,$,W.normalized,W.colorSpace),ge=i.get(A),N=i.get(W);if(N.__renderTarget=A,!ge.__hasExternalTextures){let te=Math.max(1,A.width>>fe),J=Math.max(1,A.height>>fe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,Q,te,J,A.depth,0,Me,$,null):t.texImage2D(ne,fe,Q,te,J,0,Me,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ve(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ne,N.__webglTexture,0,Wt(A)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ne,N.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(R,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let ce=A.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,fe=x(A.stencilBuffer,ne),Me=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(A),fe,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(A),fe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,fe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,R)}else{let ce=A.textures;for(let ne=0;ne<ce.length;ne++){let fe=ce[ne],Me=r.convert(fe.format,fe.colorSpace),$=r.convert(fe.type),Q=T(fe.internalFormat,Me,$,fe.normalized,fe.colorSpace);ve(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(A),Q,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(A),Q,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Q,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(R,A,W){let ce=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(A.depthTexture);ne.__renderTarget=A;let fe=ce?A.depthTexture.image[0]:A.depthTexture.image;(!ne.__webglTexture||fe.width!==A.width||fe.height!==A.height)&&(fe.width=A.width,fe.height=A.height,A.depthTexture.needsUpdate=!0),ce?Te(A.depthTexture,0):ae(A.depthTexture,0);let Me=ne.__webglTexture,$=Wt(A),Q=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ge=A.depthTexture.format===Xs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ds)ve(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,Me,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,Me,0);else if(A.depthTexture.format===Xs)ve(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,Me,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(R){let A=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){let ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=ce}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)Ve(A.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?Ve(A.__webglFramebuffer[0],R,0):Ve(A.__webglFramebuffer,R,0);else if(W){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=n.createRenderbuffer(),ct(A.__webglDepthbuffer[ce],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ct(A.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(R,A,W){let ce=i.get(R);A!==void 0&&Ae(ce.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Rt(R)}function Ut(R){let A=R.texture,W=i.get(R),ce=i.get(A);R.addEventListener("dispose",D),L(R);let ne=R.textures,fe=R.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=A.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(A.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let Q=0;Q<A.mipmaps.length;Q++)W.__webglFramebuffer[$][Q]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<A.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Me)for(let $=0,Q=ne.length;$<Q;$++){let ge=i.get(ne[$]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<ne.length;$++){let Q=ne[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ge=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),te=T(Q.internalFormat,ge,N,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),J=Wt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,te,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),yt(n.TEXTURE_CUBE_MAP,A);for(let $=0;$<6;$++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Ae(W.__webglFramebuffer[$][Q],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else Ae(W.__webglFramebuffer[$],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let $=0,Q=ne.length;$<Q;$++){let ge=ne[$],N=i.get(ge),te=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),yt(te,ge),Ae(W.__webglFramebuffer,R,ge,n.COLOR_ATTACHMENT0+$,te,0),M(ge)&&v(te)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,ce.__webglTexture),yt($,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Ae(W.__webglFramebuffer[Q],R,A,n.COLOR_ATTACHMENT0,$,Q);else Ae(W.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,$,0);M(A)?v($):A.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Rt(R)}function O(R){let A=R.textures;for(let W=0,ce=A.length;W<ce;W++){let ne=A[W];if(M(ne)&&ne.mipmapsAutoUpdate===!0){let fe=b(R),Me=i.get(ne).__webglTexture;t.bindTexture(fe,Me),v(fe),t.unbindTexture()}}}let hn=[];function At(R){if(R.samples>0){if(ve(R)===!1){let A=R.textures,W=R.width,ce=R.height,ne=n.COLOR_BUFFER_BIT,fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(R),$=A.length>1;if($)for(let ge=0;ge<A.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<A.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let N=i.get(A[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,W,ce,0,0,W,ce,ne,n.NEAREST),l===!0&&(hn.length=0,hn.push(n.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&hn.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ge=0;ge<A.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let N=i.get(A[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Wt(R){return Math.min(s.maxSamples,R.samples)}function ve(R){let A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function an(R){let A=a.render.frame;u.get(R)!==A&&(u.set(R,A),R.update())}function qe(R,A){let W=R.colorSpace,ce=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Zn&&W!==Ys&&(vt.getTransfer(W)===Ot?(ce!==Ii||ne!==ci)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",W)),A}function nt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=q,this.getTextureUnits=Z,this.setTextureUnits=oe,this.setTexture2D=ae,this.setTexture2DArray=Ce,this.setTexture3D=Ge,this.setTextureCube=Te,this.rebindTextures=Ct,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ve,this.dispose=B}function ib(n,e){function t(i,s=Ys){let r,a=vt.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===Gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gf)return n.BYTE;if(i===_f)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===zu)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===vf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===Ii)return n.RGBA;if(i===Ds)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===Hu)return n.RED;if(i===Wu)return n.RED_INTEGER;if(i===Ar)return n.RG;if(i===Xu)return n.RG_INTEGER;if(i===Yu)return n.RGBA_INTEGER;if(i===Xl||i===Yl||i===Kl||i===ql)if(a===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ql)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ku||i===qu||i===Zu||i===ju)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ku)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ju||i===$u||i===Qu||i===eh||i===th||i===Zl||i===nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ju||i===$u)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qu)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===eh)return r.COMPRESSED_R11_EAC;if(i===th)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zl)return r.COMPRESSED_RG11_EAC;if(i===nh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===uh||i===hh||i===dh||i===fh||i===ph||i===mh||i===gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ih)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ah)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ch)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ph)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gh)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_h||i===xh||i===yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_h)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===Mh||i===jl||i===bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ca?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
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

}`,Xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qn({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends cs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Xf,m={},y=t.getContextAttributes(),M=null,v=null,b=[],T=[],x=new le,S=null,L=null,E=new pn;E.viewport=new Lt;let k=new pn;k.viewport=new Lt;let D=[E,k],F=new Uu,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ae=b[X];return ae===void 0&&(ae=new eo,b[X]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(X){let ae=b[X];return ae===void 0&&(ae=new eo,b[X]=ae),ae.getGripSpace()},this.getHand=function(X){let ae=b[X];return ae===void 0&&(ae=new eo,b[X]=ae),ae.getHandSpace()};function V(X){let ae=T.indexOf(X.inputSource);if(ae===-1)return;let Ce=b[ae];Ce!==void 0&&(Ce.update(X.inputSource,X.frame,c||a),Ce.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let X=0;X<b.length;X++){let ae=T[X];ae!==null&&(T[X]=null,b[X].disconnect(ae))}C=null,B=null,g.reset();for(let X in m)delete m[X];if(e.setRenderTarget(M),f=null,d=null,h=null,s=null,v=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ge=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=y.stencil?Xs:Ds,Ge=y.stencil?ca:qi);let He={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Pn(d.textureWidth,d.textureHeight,{format:Ii,type:ci,depthTexture:new Ki(d.textureWidth,d.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(X){for(let ae=0;ae<X.removed.length;ae++){let Ce=X.removed[ae],Ge=T.indexOf(Ce);Ge>=0&&(T[Ge]=null,b[Ge].disconnect(Ce))}for(let ae=0;ae<X.added.length;ae++){let Ce=X.added[ae],Ge=T.indexOf(Ce);if(Ge===-1){for(let He=0;He<b.length;He++)if(He>=T.length){T.push(Ce),Ge=He;break}else if(T[He]===null){T[He]=Ce,Ge=He;break}if(Ge===-1)break}let Te=b[Ge];Te&&Te.connect(Ce)}}function z(X,ae){ae===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ae.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ae=X.near,Ce=X.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),F.near=k.near=E.near=ae,F.far=k.far=E.far=Ce,(C!==F.near||B!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,B=F.far),F.layers.mask=X.layers.mask|6,E.layers.mask=F.layers.mask&-5,k.layers.mask=F.layers.mask&-3;let Ge=X.parent,Te=F.cameras;z(F,Ge);for(let He=0;He<Te.length;He++)z(Te[He],Ge);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),q(X,F,Ge)};function q(X,ae,Ce){Ce===null?X.matrix.copy(ae.matrixWorld):(X.matrix.copy(Ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(ae.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ae.projectionMatrix),X.projectionMatrixInverse.copy(ae.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=jr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(X){return m[X]};let Z=null;function oe(X,ae){if(u=ae.getViewerPose(c||a),p=ae,u!==null){let Ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ge=!1;Ce.length!==F.cameras.length&&(F.cameras.length=0,Ge=!0);for(let $e=0;$e<Ce.length;$e++){let yt=Ce[$e],Et=null;if(f!==null)Et=f.getViewport(yt);else{let me=h.getViewSubImage(d,yt);Et=me.viewport,$e===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let se=D[$e];se===void 0&&(se=new pn,se.layers.enable($e),se.viewport=new Lt,D[$e]=se),se.matrix.fromArray(yt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(yt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Et.x,Et.y,Et.width,Et.height),$e===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ge===!0&&F.cameras.push(se)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let $e=h.getDepthInformation(Ce[0]);$e&&$e.isValid&&$e.texture&&g.init($e,s.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let $e=0;$e<Ce.length;$e++){let yt=Ce[$e].camera;if(yt){let Et=m[yt];Et||(Et=new bl,m[yt]=Et);let se=h.getCameraImage(yt);Et.sourceTexture=se}}}}for(let Ce=0;Ce<b.length;Ce++){let Ge=T[Ce],Te=b[Ce];Ge!==null&&Te!==void 0&&Te.update(Ge,ae,c||a)}Z&&Z(X,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let xe=new Eg;xe.setAnimationLoop(oe),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}},ab=new Qe,Fg=new st;Fg.set(-1,0,0,0,1,0,0,0,1);function ob(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Lf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(ab.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lb(n,e,t,i){let s={},r={};function a(y,M){let v=M.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let b=M.program;i.updateUBOMapping(y,b);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let M=n.createBuffer(),v=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,x=v.length;T<x;T++){let S=v[T];if(Array.isArray(S))for(let L=0,E=S.length;L<E;L++)u(S[L],T,L,b);else u(S,T,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,M,v,b){if(d(y,M,v,b)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let L=0;L<x.length;L++){let E=x[L],k=_(E,!0);h(E,y.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function h(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,b){let T=y.value,x=M+"_"+v;if(Array.isArray(T)){b[x]===void 0&&(b[x]=[]);let S=b[x],L=!1;for(let E=0;E<T.length;E++)f(T[E],S,E)===!0&&(L=!0);return L}return f(T,b,x)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let b=M[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,b=16;for(let x=0,S=M.length;x<S;x++){let L=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,k=L.length;E<k;E++){let D=L[E],F=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(M[x])||Array.isArray(D.value),B=v;for(let G=0,ee=F.length;G<ee;G++){let z=F[G],q=_(z,C),Z=v%b,oe=Z%q.boundary,xe=Z+oe;v+=oe,xe!==0&&b-xe<q.storage&&(v+=b-xe),G===0&&(B=v),v+=q.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((v-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let T=v%b;return T>0&&(v+=b-T),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var cb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gs=null;function ub(){return gs===null&&(gs=new so(cb,16,16,Ar,Gn),gs.name="DFG_LUT",gs.minFilter=gn,gs.magFilter=gn,gs.wrapS=Ri,gs.wrapT=Ri,gs.generateMipmaps=!1,gs.needsUpdate=!0),gs}var Rh=class{constructor(e={}){let{canvas:t=j0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ci}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,g=new Set([Yu,Xu,Wu]),m=new Set([ci,qi,vo,ca,Gu,Vu]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,T=null,x=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,k=!1,D=null,F=null,C=null,B=null;this._outputColorSpace=$t;let V=0,G=0,ee=null,z=-1,q=null,Z=new Lt,oe=new Lt,xe=null,X=new Ue(0),ae=0,Ce=t.width,Ge=t.height,Te=1,He=null,Bt=null,$e=new Lt(0,0,Ce,Ge),yt=new Lt(0,0,Ce,Ge),Et=!1,se=new br,me=new xu,de=!1,Pe=!1,Ae=new Qe,ct=new P,Ve=new Lt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Ut(){return ee===null?Te:1}let O=i;function hn(w,U){return t.getContext(w,U)}let At,Wt,ve,an,qe,nt,R,A,W,ce,ne,fe,Me,$,Q,ge,N,te,J,_e,he,pe,We;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",we,!1),O===null){let U="webgl2";if(O=hn(U,w),O===null)throw hn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(w){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",we,!1),et("WebGLRenderer: "+w.message),w}function pt(){At=new M2(O),At.init(),he=new ib(O,At),Wt=new u2(O,At,e,he),ve=new tb(O,At),Wt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),F=O.createFramebuffer(),C=O.createFramebuffer(),B=O.createFramebuffer(),an=new T2(O),qe=new GM,nt=new nb(O,At,ve,qe,Wt,he,an),R=new v2(E),A=new wx(O),pe=new l2(O,A),W=new b2(O,A,an,pe),ce=new w2(O,W,A,pe,an),te=new A2(O,Wt,nt),Q=new h2(qe),ne=new zM(E,R,At,Wt,pe,Q),fe=new ob(E,qe),Me=new HM,$=new ZM(At),N=new o2(E,R,ve,ce,p,l),ge=new eb(E,ce,Wt),We=new lb(O,an,Wt,ve),J=new c2(O,At,an),_e=new S2(O,At,an),an.programs=ne.programs,E.capabilities=Wt,E.extensions=At,E.properties=qe,E.renderLists=Me,E.shadowMap=ge,E.state=ve,E.info=an}_!==ci&&(L=new R2(_,t.width,t.height,o,s,r));let ue=new Yf(E,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=At.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=At.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(w){w!==void 0&&(Te=w,this.setSize(Ce,Ge,!1))},this.getSize=function(w){return w.set(Ce,Ge)},this.setSize=function(w,U,K=!0){if(ue.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=w,Ge=U,t.width=Math.floor(w*Te),t.height=Math.floor(U*Te),K===!0&&(t.style.width=w+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Ce*Te,Ge*Te).floor()},this.setDrawingBufferSize=function(w,U,K){Ce=w,Ge=U,Te=K,t.width=Math.floor(w*K),t.height=Math.floor(U*K),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(_===ci){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy($e)},this.setViewport=function(w,U,K,H){w.isVector4?$e.set(w.x,w.y,w.z,w.w):$e.set(w,U,K,H),ve.viewport(Z.copy($e).multiplyScalar(Ut()).round())},this.getScissor=function(w){return w.copy(yt)},this.setScissor=function(w,U,K,H){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,U,K,H),ve.scissor(oe.copy(yt).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(w){ve.setScissorTest(Et=w)},this.setOpaqueSort=function(w){He=w},this.setTransparentSort=function(w){Bt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,K=!0){let H=0;if(w){let Y=!1;if(ee!==null){let be=ee.texture.format;Y=g.has(be)}if(Y){let be=ee.texture.type,Le=m.has(be),ye=N.getClearColor(),Re=N.getClearAlpha(),Oe=ye.r,at=ye.g,kt=ye.b;Le?(y[0]=Oe,y[1]=at,y[2]=kt,y[3]=Re,O.clearBufferuiv(O.COLOR,0,y)):(M[0]=Oe,M[1]=at,M[2]=kt,M[3]=Re,O.clearBufferiv(O.COLOR,0,M))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),Me.dispose(),$.dispose(),nt.dispose(),qe.dispose(),R.dispose(),ce.dispose(),W.dispose(),pe.dispose(),We.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",fm),ue.removeEventListener("sessionend",pm),zr.stop()};function Ke(w){w.preventDefault(),hl("WebGLRenderer: Context Lost."),k=!0}function ht(){hl("WebGLRenderer: Context Restored."),k=!1;let w=an.autoReset,U=ge.enabled,K=ge.autoUpdate,H=ge.needsUpdate,Y=ge.type;pt(),an.autoReset=w,ge.enabled=U,ge.autoUpdate=K,ge.needsUpdate=H,ge.type=Y}function we(w){et("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function zt(w){let U=w.target;U.removeEventListener("dispose",zt),Sn(U)}function Sn(w){hr(w),qe.remove(w)}function hr(w){let U=qe.get(w).programs;U!==void 0&&(U.forEach(function(K){ne.releaseProgram(K)}),w.isShaderMaterial&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,K,H,Y,be){U===null&&(U=Rt);let Le=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ye=K1(w,U,K,H,Y);ve.setMaterial(H,Le);let Re=K.index,Oe=1;if(H.wireframe===!0){if(Re=W.getWireframeAttribute(K),Re===void 0)return;Oe=2}let at=K.drawRange,kt=K.attributes.position,De=at.start*Oe,Pt=(at.start+at.count)*Oe;be!==null&&(De=Math.max(De,be.start*Oe),Pt=Math.min(Pt,(be.start+be.count)*Oe)),Re!==null?(De=Math.max(De,0),Pt=Math.min(Pt,Re.count)):kt!=null&&(De=Math.max(De,0),Pt=Math.min(Pt,kt.count));let dn=Pt-De;if(dn<0||dn===1/0)return;pe.setup(Y,H,ye,K,Re);let qt,Xt=J;if(Re!==null&&(qt=A.get(Re),Xt=_e,Xt.setIndex(qt)),Y.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*Ut()),Xt.setMode(O.LINES)):Xt.setMode(O.TRIANGLES);else if(Y.isLine){let Fn=H.linewidth;Fn===void 0&&(Fn=1),ve.setLineWidth(Fn*Ut()),Y.isLineSegments?Xt.setMode(O.LINES):Y.isLineLoop?Xt.setMode(O.LINE_LOOP):Xt.setMode(O.LINE_STRIP)}else Y.isPoints?Xt.setMode(O.POINTS):Y.isSprite&&Xt.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Xt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Fn=Y._multiDrawStarts,Ne=Y._multiDrawCounts,Yn=Y._multiDrawCount,Ft=Re?A.get(Re).bytesPerElement:1,Gr=qe.get(H).currentProgram.getUniforms();for(let On=0;On<Yn;On++)Gr.setValue(O,"_gl_DrawID",On),Xt.render(Fn[On]/Ft,Ne[On])}else if(Y.isInstancedMesh)Xt.renderInstances(De,dn,Y.count);else if(K.isInstancedBufferGeometry){let Fn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ne=Math.min(K.instanceCount,Fn);Xt.renderInstances(De,dn,Ne)}else Xt.render(De,dn)};function dm(w,U,K,H){D!==null&&w.isNodeMaterial&&D.setObject(H,w),de===!0&&Q.setState(w,K,!1),w.transparent===!0&&w.side===Dn&&w.forceSinglePass===!1?(w.side=Ln,w.needsUpdate=!0,Zo(w,U,H),w.side=ps,w.needsUpdate=!0,Zo(w,U,H),w.side=Dn):Zo(w,U,H)}this.compile=function(w,U,K=null){K===null&&(K=w),D!==null&&D.renderStart(w,U,K),T=$.get(K),T.init(U),S.push(T),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Pe=this.localClippingEnabled,de=Q.init(this.clippingPlanes,Pe),de===!0&&Q.setGlobalState(this.clippingPlanes,U),D!==null&&ge.render(T.state.shadowsArray,K,U);let H=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let be=Y.material;if(be)if(Array.isArray(be))for(let Le=0;Le<be.length;Le++){let ye=be[Le];dm(ye,K,U,Y),H.add(ye)}else dm(be,K,U,Y),H.add(be)}),T=S.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(w,U,K=null){let H=this.compile(w,U,K);return new Promise(Y=>{function be(){if(H.forEach(function(Le){let Re=qe.get(Le).currentProgram;(Re===void 0||Re.isReady())&&H.delete(Le)}),H.size===0){Y(w);return}setTimeout(be,10)}At.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let hd=null;function X1(w){hd&&hd(w)}function fm(){zr.stop()}function pm(){zr.start()}let zr=new Eg;zr.setAnimationLoop(X1),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(w){hd=w,ue.setAnimationLoop(w),w===null?zr.stop():zr.start()},ue.addEventListener("sessionstart",fm),ue.addEventListener("sessionend",pm),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;D!==null&&D.renderStart(w,U);let K=ue.enabled===!0&&ue.isPresenting===!0,H=L!==null&&(ee===null||K)&&L.begin(E,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,U,ee),T=$.get(w,S.length),T.init(U),T.state.textureUnits=nt.getTextureUnits(),S.push(T),Ae.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?me.setFromArrayCamera(U):se.setFromProjectionMatrix(Ae,Ci,U.reversedDepth),Pe=this.localClippingEnabled,de=Q.init(this.clippingPlanes,Pe),b=Me.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Le=E.xr.getDepthSensingMesh();Le!==null&&dd(Le,U,-1/0,E.sortObjects)}dd(w,U,0,E.sortObjects),b.finish(),D!==null&&D.updateLights(T.state.lightsArray),E.sortObjects===!0&&b.sort(He,Bt),Ct=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ct&&N.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),de===!0&&Q.beginShadows();let Y=T.state.shadowsArray;if(ge.render(Y,w,U),de===!0&&Q.endShadows(),(H&&L.hasRenderPass())===!1){let Le=b.opaque,ye=b.transmissive;if(T.setupLights(),U.isArrayCamera){let Re=U.cameras;if(ye.length>0)for(let Oe=0,at=Re.length;Oe<at;Oe++){let kt=Re[Oe];gm(Le,ye,w,kt)}Ct&&N.render(w);for(let Oe=0,at=Re.length;Oe<at;Oe++){let kt=Re[Oe];mm(b,w,kt,kt.viewport)}}else ye.length>0&&gm(Le,ye,w,U),Ct&&N.render(w),mm(b,w,U)}ee!==null&&G===0&&(nt.updateMultisampleRenderTarget(ee),nt.updateRenderTargetMipmap(ee)),H&&L.end(E),w.isScene===!0&&w.onAfterRender(E,w,U),pe.resetDefaultState(),z=-1,q=null,S.pop(),S.length>0?(T=S[S.length-1],nt.setTextureUnits(T.state.textureUnits),de===!0&&Q.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,D!==null&&D.renderEnd()};function dd(w,U,K,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Le=U.isArrayCamera?me:se;if(!w.frustumCulled||w.intersectsFrustum(Le)){H&&Ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ae);let ye=ce.update(w),Re=w.material;Re.visible&&b.push(w,ye,Re,K,Ve.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Le=U.isArrayCamera?me:se;if(!w.frustumCulled||w.intersectsFrustum(Le)){let ye=ce.update(w),Re=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ve.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ve.copy(ye.boundingSphere.center)),Ve.applyMatrix4(w.matrixWorld).applyMatrix4(Ae)),Array.isArray(Re)){let Oe=ye.groups;for(let at=0,kt=Oe.length;at<kt;at++){let De=Oe[at],Pt=Re[De.materialIndex];Pt&&Pt.visible&&b.push(w,ye,Pt,K,Ve.z,De,U)}}else Re.visible&&b.push(w,ye,Re,K,Ve.z,null,U)}}}let be=w.children;for(let Le=0,ye=be.length;Le<ye;Le++)dd(be[Le],U,K,H)}function mm(w,U,K,H){let{opaque:Y,transmissive:be,transparent:Le}=w;T.setupLightsView(K),de===!0&&Q.setGlobalState(E.clippingPlanes,K),H&&ve.viewport(Z.copy(H)),Y.length>0&&Pc(Y,U,K),be.length>0&&Pc(be,U,K),Le.length>0&&Pc(Le,U,K),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function gm(w,U,K,H){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let De=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Pn(1,1,{generateMipmaps:!0,type:De?Gn:ci,minFilter:ei,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let be=T.state.transmissionRenderTarget[H.id],Le=H.viewport||Z;be.setSize(Le.z*E.transmissionResolutionScale,Le.w*E.transmissionResolutionScale);let ye=E.getRenderTarget(),Re=E.getActiveCubeFace(),Oe=E.getActiveMipmapLevel();E.setRenderTarget(be),E.getClearColor(X),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),Ct&&N.render(K);let at=E.toneMapping;E.toneMapping=ms;let kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),de===!0&&Q.setGlobalState(E.clippingPlanes,H),Pc(w,K,H),nt.updateMultisampleRenderTarget(be),nt.updateRenderTargetMipmap(be),At.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Pt=0,dn=U.length;Pt<dn;Pt++){let qt=U[Pt],{object:Xt,geometry:Fn,material:Ne,group:Yn}=qt;if(Ne.side===Dn&&Xt.layers.test(H.layers)){let Ft=Ne.side;Ne.side=Ln,Ne.needsUpdate=!0,_m(Xt,K,H,Fn,Ne,Yn),Ne.side=Ft,Ne.needsUpdate=!0,De=!0}}De===!0&&(nt.updateMultisampleRenderTarget(be),nt.updateRenderTargetMipmap(be))}E.setRenderTarget(ye,Re,Oe),E.setClearColor(X,ae),kt!==void 0&&(H.viewport=kt),E.toneMapping=at}function Pc(w,U,K){let H=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,be=w.length;Y<be;Y++){let Le=w[Y],{object:ye,geometry:Re,group:Oe}=Le,at=Le.material;at.allowOverride===!0&&H!==null&&(at=H),ye.layers.test(K.layers)&&_m(ye,U,K,Re,at,Oe)}}function _m(w,U,K,H,Y,be){D!==null&&Y.isNodeMaterial&&D.setObject(w,Y),w.onBeforeRender(E,U,K,H,Y,be),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(E,U,K,H,w,be),Y.transparent===!0&&Y.side===Dn&&Y.forceSinglePass===!1?(Y.side=Ln,Y.needsUpdate=!0,E.renderBufferDirect(K,U,H,Y,w,be),Y.side=ps,Y.needsUpdate=!0,E.renderBufferDirect(K,U,H,Y,w,be),Y.side=Dn):E.renderBufferDirect(K,U,H,Y,w,be),w.onAfterRender(E,U,K,H,Y,be)}function xm(w){let U=0;for(let K of w)K.texture!==null&&U++;return U}function Zo(w,U,K){U.isScene!==!0&&(U=Rt);let H=qe.get(w),Y=T.state.lights,be=T.state.shadowsArray,Le=Y.state.version,ye=ne.getParameters(w,Y.state,be,U,K,T.state.lightProbeGridArray),Re=ne.getProgramCacheKey(ye),Oe=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let at=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=R.get(w.envMap||H.environment,at),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",zt),Oe=new Map,H.programs=Oe,H.programVariants=new Map);let kt=Oe.get(Re);if(kt!==void 0){if(H.currentProgram===kt&&H.lightsStateVersion===Le)return vm(w,ye),kt}else ye.uniforms=ne.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,K,ye),w.onBeforeCompile(ye,E),kt=ne.acquireProgram(ye,Re),Oe.set(Re,kt),H.uniforms=ye.uniforms;let De=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=Q.uniform),vm(w,ye),H.needsLights=Z1(w),H.lightsStateVersion=Le,H.needsLights&&(De.ambientLightColor.value=Y.state.ambient,De.lightProbe.value=Y.state.probe,De.sunLights.value=Y.state.sun,De.sunLightShadows.value=Y.state.sunShadow,De.directionalLights.value=Y.state.directional,De.directionalLightShadows.value=Y.state.directionalShadow,De.spotLights.value=Y.state.spot,De.spotLightShadows.value=Y.state.spotShadow,De.rectAreaLights.value=Y.state.rectArea,De.ltc_1.value=Y.state.rectAreaLTC1,De.ltc_2.value=Y.state.rectAreaLTC2,De.pointLights.value=Y.state.point,De.pointLightShadows.value=Y.state.pointShadow,De.hemisphereLights.value=Y.state.hemi,De.sunShadowMatrix.value=Y.state.sunShadowMatrix,De.sunShadowCascade.value=Y.state.sunShadowCascade,De.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,De.spotLightMatrix.value=Y.state.spotLightMatrix,De.spotLightMap.value=Y.state.spotLightMap,De.pointShadowMatrix.value=Y.state.pointShadowMatrix),H.numLightProbeGrids=xm(T.state.lightProbeGridArray),H.currentProgram=kt,H.uniformsList=null,kt}function Y1(w,U,K,H,Y){let be=qe.get(w),Le=be.currentProgram.id+","+H+","+Y,ye=be.programVariants.get(Le);return ye===void 0?(ye=Zo(w,U,K),be.programVariants.set(Le,ye)):(be.currentProgram=ye,be.uniformsList=null,be.outputColorSpace=H,be.toneMapping=Y),ye}function ym(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=bo.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function vm(w,U){let K=qe.get(w);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function K1(w,U,K,H,Y){U.isScene!==!0&&(U=Rt),nt.resetTextureUnits();let be=U.fog,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,ye=ee===null?E.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vt.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Oe=R.get(H.envMap||Le,Re),at=H.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,kt=!!K.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!K.morphAttributes.position,Pt=!!K.morphAttributes.normal,dn=!!K.morphAttributes.color,qt=ms;H.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(qt=E.toneMapping);let Xt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Fn=Xt!==void 0?Xt.length:0,Ne=qe.get(H),Yn=T.state.lights;if(de===!0&&(Pe===!0||w!==q)){let en=w===q&&H.id===z;Q.setState(H,w,en)}let Ft=!1,Gr=!1;H.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Yn.state.version||Y.isBatchedMesh&&Ne.batching===!1||!Y.isBatchedMesh&&Ne.batching===!0||Y.isBatchedMesh&&Ne.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ne.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ne.instancing===!1||!Y.isInstancedMesh&&Ne.instancing===!0||Y.isSkinnedMesh&&Ne.skinning===!1||!Y.isSkinnedMesh&&Ne.skinning===!0||Y.isInstancedMesh&&Ne.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ne.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ne.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ne.instancingMorph===!1&&Y.morphTexture!==null||Ne.envMap!==Oe||H.fog===!0&&Ne.fog!==be||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Q.numPlanes||Ne.numIntersection!==Q.numIntersection)||Ne.vertexAlphas!==at||Ne.vertexTangents!==kt||Ne.morphTargets!==De||Ne.morphNormals!==Pt||Ne.morphColors!==dn||Ne.morphTargetsCount!==Fn||Ne.numLightProbeGrids!==xm(T.state.lightProbeGridArray)?Ft=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==qt)&&(Gr=!0):(Ft=!0,Ne.__version=H.version);let On=Ne.currentProgram;(Ft===!0||Gr===!0)&&(On=Gr===!0?Y1(H,U,Y,ye,qt):Zo(H,U,Y),D&&H.isNodeMaterial&&D.onUpdateProgram(H,On,Ne));let Ic=!1,dr=!1,Vr=!1,Nt=On.getUniforms(),kn=Ne.uniforms;if(ve.useProgram(On.program)&&(Ic=!0,dr=!0,Vr=!0),H.id!==z&&(z=H.id,dr=!0),Ic||q!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Nt.setValue(O,"projectionMatrix",w.projectionMatrix),Nt.setValue(O,"viewMatrix",w.matrixWorldInverse);let Tn=Nt.map.cameraPosition;Tn!==void 0&&Tn.setValue(O,ct.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&Nt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Nt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),q!==w&&(q=w,dr=!0,Vr=!0)}if(Ne.needsLights&&(Yn.state.sunShadowMap.length>0&&Nt.setValue(O,"sunShadowMap",Yn.state.sunShadowMap,nt),Yn.state.directionalShadowMap.length>0&&Nt.setValue(O,"directionalShadowMap",Yn.state.directionalShadowMap,nt),Yn.state.spotShadowMap.length>0&&Nt.setValue(O,"spotShadowMap",Yn.state.spotShadowMap,nt),Yn.state.pointShadowMap.length>0&&Nt.setValue(O,"pointShadowMap",Yn.state.pointShadowMap,nt)),Y.isSkinnedMesh){Nt.setOptional(O,Y,"bindMatrix"),Nt.setOptional(O,Y,"bindMatrixInverse");let en=Y.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Nt.setValue(O,"boneTexture",en.boneTexture,nt))}Y.isBatchedMesh&&(Nt.setOptional(O,Y,"batchingTexture"),Nt.setValue(O,"batchingTexture",Y._matricesTexture,nt),Nt.setOptional(O,Y,"batchingIdTexture"),Nt.setValue(O,"batchingIdTexture",Y._indirectTexture,nt),Nt.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Nt.setValue(O,"batchingColorTexture",Y._colorsTexture,nt));let Hi=K.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&te.update(Y,K,On),(dr||Ne.receiveShadow!==Y.receiveShadow)&&(Ne.receiveShadow=Y.receiveShadow,Nt.setValue(O,"receiveShadow",Y.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(kn.envMapIntensity.value=U.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=ub()),dr){if(Nt.setValue(O,"toneMappingExposure",E.toneMappingExposure),Ne.needsLights&&q1(kn,Vr),be&&H.fog===!0&&fe.refreshFogUniforms(kn,be),fe.refreshMaterialUniforms(kn,H,Te,Ge,T.state.transmissionRenderTarget[w.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let en=v,Tn=0;for(let ws of T.state.lightProbeGridArray)ws.texture!==null&&(en.textures[Tn]=ws.texture,en.min[Tn]=ws.boundingBox.min,en.max[Tn]=ws.boundingBox.max,en.resolution[Tn]=ws.resolution,Tn++);for(let ws in en)en[ws].length=Tn;kn.probesSH.value=en.textures,kn.probesMin.value=en.min,kn.probesMax.value=en.max,kn.probesResolution.value=en.resolution}bo.upload(O,ym(Ne),kn,nt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(bo.upload(O,ym(Ne),kn,nt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Nt.setValue(O,"center",Y.center),Nt.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Nt.setValue(O,"normalMatrix",Y.normalMatrix),Nt.setValue(O,"modelMatrix",Y.matrixWorld),H.uniformsGroups!==void 0){let en=H.uniformsGroups;for(let Tn=0,ws=en.length;Tn<ws;Tn++){let bm=en[Tn];We.update(bm,On),We.bind(bm,On)}}return On}function q1(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Z1(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,U,K){let H=qe.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),qe.get(w.texture).__webglTexture=U,qe.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:K,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let K=qe.get(w);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,K=0){ee=w,V=U,G=K;let H=null,Y=!1,be=!1;if(w){let ye=qe.get(w);if(ye.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,ye.__webglFramebuffer),Z.copy(w.viewport),oe.copy(w.scissor),xe=w.scissorTest,ve.viewport(Z),ve.scissor(oe),ve.setScissorTest(xe),z=-1;return}else if(ye.__webglFramebuffer===void 0)nt.setupRenderTarget(w);else if(ye.__hasExternalTextures)nt.rebindTextures(w,qe.get(w.texture).__webglTexture,qe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let at=w.depthTexture;if(ye.__boundDepthTexture!==at){if(at!==null&&qe.has(at)&&(w.width!==at.image.width||w.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(w)}}let Re=w.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);let Oe=qe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Oe[U])?H=Oe[U][K]:H=Oe[U],Y=!0):w.samples>0&&nt.useMultisampledRTT(w)===!1?H=qe.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?H=Oe[K]:H=Oe,Z.copy(w.viewport),oe.copy(w.scissor),xe=w.scissorTest}else Z.copy($e).multiplyScalar(Te).floor(),oe.copy(yt).multiplyScalar(Te).floor(),xe=Et;if(K!==0&&(H=F),ve.bindFramebuffer(O.FRAMEBUFFER,H)&&ve.drawBuffers(w,H),ve.viewport(Z),ve.scissor(oe),ve.setScissorTest(xe),Y){let ye=qe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,K)}else if(be){let ye=U;for(let Re=0;Re<w.textures.length;Re++){let Oe=qe.get(w.textures[Re]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Re,Oe.__webglTexture,K,ye)}}else if(w!==null&&K!==0){let ye=qe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ye.__webglTexture,K)}z=-1};function Mm(w){let U=qe.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Wt.textureFormatReadable(w.format),U.__typeReadable=Wt.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,K,H,Y,be,Le,ye=0){if(!(w&&w.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re){ve.bindFramebuffer(O.FRAMEBUFFER,Re);try{let Oe=w.textures[ye],at=Oe.format,kt=Oe.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);let De=Mm(Oe);if(De.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&K>=0&&K<=w.height-Y&&O.readPixels(U,K,H,Y,he.convert(at),he.convert(kt),be)}finally{let Oe=ee!==null?qe.get(ee).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,U,K,H,Y,be,Le,ye=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re)if(U>=0&&U<=w.width-H&&K>=0&&K<=w.height-Y){ve.bindFramebuffer(O.FRAMEBUFFER,Re);let Oe=w.textures[ye],at=Oe.format,kt=Oe.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);let De=Mm(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),O.readPixels(U,K,H,Y,he.convert(at),he.convert(kt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let dn=ee!==null?qe.get(ee).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,dn);let qt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await $0(O,qt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Pt),O.deleteSync(qt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,K=0){let H=Math.pow(2,-K),Y=Math.floor(w.image.width*H),be=Math.floor(w.image.height*H),Le=U!==null?U.x:0,ye=U!==null?U.y:0;nt.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Le,ye,Y,be),ve.unbindTexture()},this.copyTextureToTexture=function(w,U,K=null,H=null,Y=0,be=0){let Le,ye,Re,Oe,at,kt,De,Pt,dn,qt=w.isCompressedTexture?w.mipmaps[be]:w.image;if(K!==null)Le=K.max.x-K.min.x,ye=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,Oe=K.min.x,at=K.min.y,kt=K.isBox3?K.min.z:0;else{let Nt=Math.pow(2,-Y);Le=Math.floor(qt.width*Nt),ye=Math.floor(qt.height*Nt),w.isDataArrayTexture?Re=qt.depth:w.isData3DTexture?Re=Math.floor(qt.depth*Nt):Re=1,Oe=0,at=0,kt=0}H!==null?(De=H.x,Pt=H.y,dn=H.z):(De=0,Pt=0,dn=0);let Xt=he.convert(U.format),Fn=he.convert(U.type),Ne;U.isData3DTexture?(nt.setTexture3D(U,0),Ne=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(nt.setTexture2DArray(U,0),Ne=O.TEXTURE_2D_ARRAY):(nt.setTexture2D(U,0),Ne=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Yn=ve.getParameter(O.UNPACK_ROW_LENGTH),Ft=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),Gr=ve.getParameter(O.UNPACK_SKIP_PIXELS),On=ve.getParameter(O.UNPACK_SKIP_ROWS),Ic=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,qt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,qt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),ve.pixelStorei(O.UNPACK_SKIP_ROWS,at),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,kt);let dr=w.isDataArrayTexture||w.isData3DTexture,Vr=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Nt=qe.get(w),kn=qe.get(U),Hi=qe.get(Nt.__renderTarget),en=qe.get(kn.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Hi.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Tn=0;Tn<Re;Tn++)dr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(w).__webglTexture,Y,kt+Tn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.get(U).__webglTexture,be,dn+Tn)),O.blitFramebuffer(Oe,at,Oe+Le,at+ye,De,Pt,De+Le,Pt+ye,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||qe.has(w)){let Nt=qe.get(w),kn=qe.get(U);ve.bindFramebuffer(O.READ_FRAMEBUFFER,C),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Hi=0;Hi<Re;Hi++)dr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.__webglTexture,Y,kt+Hi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nt.__webglTexture,Y),Vr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kn.__webglTexture,be,dn+Hi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,kn.__webglTexture,be),Y!==0?O.blitFramebuffer(Oe,at,Oe+Le,at+ye,De,Pt,De+Le,Pt+ye,O.COLOR_BUFFER_BIT,O.NEAREST):Vr?O.copyTexSubImage3D(Ne,be,De,Pt,dn+Hi,Oe,at,Le,ye):O.copyTexSubImage2D(Ne,be,De,Pt,Oe,at,Le,ye);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vr?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ne,be,De,Pt,dn,Le,ye,Re,Xt,Fn,qt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ne,be,De,Pt,dn,Le,ye,Re,Xt,qt.data):O.texSubImage3D(Ne,be,De,Pt,dn,Le,ye,Re,Xt,Fn,qt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,De,Pt,Le,ye,Xt,Fn,qt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,De,Pt,qt.width,qt.height,Xt,qt.data):O.texSubImage2D(O.TEXTURE_2D,be,De,Pt,Le,ye,Xt,Fn,qt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Yn),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ft),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Gr),ve.pixelStorei(O.UNPACK_SKIP_ROWS,On),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,Ic),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ne),ve.unbindTexture()},this.initRenderTarget=function(w){qe.get(w).__webglFramebuffer===void 0&&nt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?nt.setTextureCube(w,0):w.isData3DTexture?nt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?nt.setTexture2DArray(w,0):nt.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){V=0,G=0,ee=null,ve.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var To=class n extends Ht{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new qn,h=new P,d=new P,f=new P,p=new Qe,_=new P(0,0,-1),g=new Lt,m=new P,y=new P,M=new Lt,v=new Qe,b=new Pn(r,a,{samples:c,type:Gn}),T=new Qn({name:l.name!==void 0?l.name:"unspecified",uniforms:Th.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=v,this.material=T,this.onBeforeRender=function(x,S,L){let E=this.getReflectionCamera(L);if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),p.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),m.subVectors(d,f),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(d),p.extractRotation(L.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(f),y.subVectors(d,_),y.reflect(h).negate(),y.add(d),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(p),E.up.reflect(h),E.lookAt(y),E.far=L.far,E.updateMatrixWorld(),E.projectionMatrix.copy(L.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(E.projectionMatrix),v.multiply(E.matrixWorldInverse),v.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(E.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=E.projectionMatrix;E.isOrthographicCamera?(M.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],M.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],M.z=-L.far,M.w=1):(M.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],M.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],M.z=-1,M.w=(1+D.elements[10])/D.elements[14]),g.multiplyScalar(2/g.dot(M)),D.elements[2]=g.x,D.elements[6]=g.y,E.isOrthographicCamera?(D.elements[10]=g.z-o,D.elements[14]=g.w-1):(D.elements[10]=g.z+1-o,D.elements[14]=g.w),i.visible=!1;let F=x.getRenderTarget(),C=x.xr.enabled,B=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(b),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,E),x.xr.enabled=C,x.shadowMap.autoUpdate=B,x.setRenderTarget(F);let V=L.viewport;V!==void 0&&x.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};To.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function nc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new jt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Og(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);let p=Og(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Og(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new mn(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let _=u.getComponent(d,p);o.setComponent(d+h,p,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Kf(n,e){if(e===bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Mo||e===Jl){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Mo)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Bg(n){let e=new Map,t=new Map,i=n.clone();return zg(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function zg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)zg(n.children[i],e.children[i],t)}var Ph=class extends ds{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Ih(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ih(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new pp(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ws.extractUrlBase(e);a=Ws.resolveURL(c,this.path)}else a=Ws.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ho(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xg){try{a[Mt.KHR_BINARY_GLTF]=new mp(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Mt.KHR_MATERIALS_UNLIT:a[h]=new $f;break;case Mt.KHR_DRACO_MESH_COMPRESSION:a[h]=new gp(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:a[h]=new _p;break;case Mt.KHR_MESH_QUANTIZATION:a[h]=new xp;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function db(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function nn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jf=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Zn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ia(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hs(u),c.distance=h;break;case"spot":c=new Vl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),xs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},$f=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return $n}extendParams(e,t,i){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,$t))}return Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},ep=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}},tp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},np=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},ip=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},sp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Zn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,$t)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},rp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},ap=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],Zn),Promise.all(s)}},op=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},lp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],Zn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,$t)),Promise.all(s)}},cp=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},up=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?un:null}extendMaterialParams(e,t){let i=nn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},hp=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},dp=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},fp=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Ih=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},pp=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Li.TRIANGLES&&c.mode!==Li.TRIANGLE_STRIP&&c.mode!==Li.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let _=new Qe,g=new P,m=new jn,y=new P(1,1,1),M=new Us(p.geometry,p.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,_.compose(g,m,y));let v=null;for(let b in l)if(b==="_COLOR_0"){let T=l[b];M.instanceColor=new Ns(T.array,T.itemSize,T.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(v===null){let x=M.geometry;v=new jt,v.name=x.name;for(let S in x.attributes)v.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)v.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)v.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),M.geometry=v}let T=l[b];v.setAttribute(b,new Ns(T.array,T.itemSize,T.normalized))}Zt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Xg="glTF",ic=12,Gg={JSON:1313821514,BIN:5130562},mp=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ic),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ic,r=new DataView(e,ic),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Gg.JSON){let c=new Uint8Array(e,ic+a,o);this.content=i.decode(c)}else if(l===Gg.BIN){let c=ic+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=vp[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=vp[u]||u.toLowerCase();if(a[u]!==void 0){let d=i.accessors[e.attributes[u]],f=Ao[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let _=f.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}h(f)},o,c,Zn,d)})})}},_p=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},xp=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Lh=class extends hs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,p=e*c,_=p-c,g=-2*f+3*d,m=f-d,y=1-g,M=m-d+h;for(let v=0;v!==o;v++){let b=a[_+v+o],T=a[_+v+l]*u,x=a[p+v+o],S=a[p+v]*u;r[v]=y*b+M*T+g*x+m*S}return r}},fb=new jn,yp=class extends Lh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return fb.fromArray(r).normalize().toArray(r),r}},Li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vg={9728:cn,9729:gn,9984:Bu,9985:yo,9986:la,9987:ei},Hg={33071:Ri,33648:qa,10497:ki},qf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pb={CUBICSPLINE:void 0,LINEAR:Zr,STEP:qr},Zf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mb(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Pi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ps})),n.DefaultMaterial}function fa(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function xs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gb(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function _b(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xb(n){let e,t=n.extensions&&n.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jf(t.attributes):e=n.indices+":"+jf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+jf(n.targets[i]);return e}function jf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Mp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vb=new Qe,bp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new db,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Vs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Hl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ho(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return fa(r,o,s),xs(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Ws.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=qf[s.type],o=Ao[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new mn(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=qf[s.type],c=Ao[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,g;if(f&&f!==h){let m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(y);M||(_=new c(o,m*f,s.count*f/u),M=new to(_,f/u),t.cache.add(y,M)),g=new no(M,l,d%f/u,p)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),g=new mn(_,l,p);if(s.sparse!==void 0){let m=qf.SCALAR,y=Ao[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,b=new y(a[1],M,s.sparse.count*m),T=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new mn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,S=b.length;x<S;x++){let L=b[x];if(g.setX(L,T[x*l]),l>=2&&g.setY(L,T[x*l+1]),l>=3&&g.setZ(L,T[x*l+2]),l>=4&&g.setW(L,T[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Vg[d.magFilter]||gn,u.minFilter=Vg[d.minFilter]||ei,u.wrapS=Hg[d.wrapS]||ki,u.wrapT=Hg[d.wrapT]||ki,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==cn&&u.minFilter!==gn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new _n(g);m.needsUpdate=!0,f(m)}),t.load(Ws.resolveURL(d,r.path),_,void 0,p)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),xs(d,a),d.userData.mimeType=a.mimeType||yb(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ao,Jn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new ro,Jn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Pi}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Mt.KHR_MATERIALS_UNLIT]){let h=s[Mt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Zn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,$t)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Dn);let u=r.alphaMode||Zf.OPAQUE;if(u===Zf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Zf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==$n&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==$n&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==$n){let h=r.emissiveFactor;o.emissive=new Ue().setRGB(h[0],h[1],h[2],Zn)}return r.emissiveTexture!==void 0&&a!==$n&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,$t)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),xs(h,r),t.associations.set(h,{materials:e}),r.extensions&&fa(s,h,r),h})}createUniqueName(e){let t=Yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Wg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=xb(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Wg(new jt,c,t),c.mode===Li.TRIANGLE_STRIP?d=d.then(f=>Kf(f,Jl)):c.mode===Li.TRIANGLE_FAN&&(d=d.then(f=>Kf(f,Mo))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?mb(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let _=u[f],g=a[f],m,y=c[f];if(g.mode===Li.TRIANGLES||g.mode===Li.TRIANGLE_STRIP||g.mode===Li.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&v?new ml(_,y):new Ht(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Li.LINES)m=new _l(_,y);else if(g.mode===Li.LINE_STRIP)m=new Jr(_,y);else if(g.mode===Li.LINE_LOOP)m=new xl(_,y);else if(g.mode===Li.POINTS)m=new yl(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&_b(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),xs(m,r),g.extensions&&fa(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&fa(s,h[0],r),h[0];let d=new wt;r.extensions&&fa(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new pn(wr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new fs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),xs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Qe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new gl(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],_=f.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],_=h[3],g=h[4],m=[];for(let M=0,v=d.length;M<v;M++){let b=d[M],T=f[M],x=p[M],S=_[M],L=g[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let E=i._createAnimationTracks(b,T,x,S,L);if(E)for(let k=0;k<E.length;k++)m.push(E[k])}let y=new Bl(r,void 0,m);return xs(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,vb)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new P().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new io:c.length>1?u=new wt:c.length===1?u=c[0]:u=new Zt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),xs(u,r),r.extensions&&fa(i,u,r),r.matrix!==void 0){let h=new Qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new wt;i.name&&(r.name=s.createUniqueName(i.name)),xs(r,i),i.extensions&&fa(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Bg(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Jn||d instanceof _n)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Er[r.path]===Er.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Er[r.path]){case Er.weights:u=Bs;break;case Er.rotation:u=zs;break;case Er.translation:case Er.scale:u=Sr;break;default:i.itemSize===1?u=Bs:u=Sr;break}let h=s.interpolation!==void 0?pb[s.interpolation]:Zr,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let _=new u(l[f]+"."+Er[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Mp(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof zs?yp:Lh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Mb(n,e,t){let i=e.attributes,s=new on;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=Mp(Ao[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=Mp(Ao[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new ai;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Wg(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=vp[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return vt.workingColorSpace!==Zn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),xs(n,e),Mb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gb(n,e.targets,t):n})}var Dh=class extends vr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new oi;e.deleteAttribute("uv");let t=new Pi({side:Ln}),i=new Pi,s=new Hs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Us(e,i,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ht(e,wo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ht(e,wo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ht(e,wo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ht(e,wo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Ht(e,wo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ht(e,wo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wo(n){return new Fl({color:0,emissive:16777215,emissiveIntensity:n})}var sc=new P;function Di(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;sc.copy(e),sc[i]=0,sc.normalize();let c=.5*a/(a+o),u=1-sc.angleTo(n)/l;return Math.sign(sc[t])===1?u*c:o/(a+o)+c+c*(1-u)}var ji=class n extends oi{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,u=new P(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,_=new P,g=.5/a;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[y+0]=Di(_,c,"z","y",r,i),f[y+1]=1-Di(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[y+0]=1-Di(_,c,"z","y",r,i),f[y+1]=1-Di(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[y+0]=1-Di(_,c,"x","z",r,e),f[y+1]=Di(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[y+0]=1-Di(_,c,"x","z",r,e),f[y+1]=1-Di(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[y+0]=1-Di(_,c,"x","y",r,e),f[y+1]=1-Di(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[y+0]=Di(_,c,"x","y",r,e),f[y+1]=1-Di(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var pa=[["S1","Berjer \xB7 BK",366,76.5,"B",113,55,1050,"22","BK ve KBK ortak y\xFCz\xFC \xB7 g\xF6vde iki yanda 20 cm i\xE7eride. G\xFC\xE7 saha hesab\u0131 bekliyor.",[[190,825.75],[-8,825.75],[-8,-8],[375,-8],[375,123.5]]],["S2","Berjer \xB7 P3",181,0,"G",120,60,970,"11","Berjer Y39. Perde pay\u0131 i\xE7in ileri al\u0131nd\u0131. Gidi\u015F ve d\xF6n\xFC\u015F duvardan.",[[190,825.75],[-8,825.75],[-8,-8],[231.5,-8]]],["S3","Salon \xB7 D1",334,527.375,"K",80,60,880,"22","Anahtar duvar\u0131nda vana pay\u0131 b\u0131rak\u0131ld\u0131.",[[190,825.75],[300,825.75],[300,536],[364.5,536]]],["H1","Hol \xB7 giri\u015F",500,623,"B",80,50,502,"11","Bat\u0131 duvar\u0131 \xB7 kap\u0131 \xF6n\xFCn\xFC kontrol edin \xB7 Gidi\u015F ve d\xF6n\xFC\u015F duvardan.",[[190,825.75],[300,825.75],[300,536],[510,536],[510,653.5]]],["E1","Ebeveyn \xB7 P9",860,984,"B",120,60,1154,"22","P9 \xB7 kapal\u0131 a\xE7\u0131kl\u0131\u011F\u0131n yeniden a\xE7\u0131lmas\u0131 varsay\u0131m\u0131 \xB7 Gidi\u015F ve d\xF6n\xFC\u015F duvardan.",[[190,825.75],[300,825.75],[300,1244],[869,1244],[869,1034.5]]],["\xC71","\xC7ocuk \xB7 P6",0,972,"D",80,60,504,"11","Petek se\xE7ilirse perde \xF6n\xFCnden ge\xE7mez, k\u0131sa perde gerekir. Gidi\u015F ve d\xF6n\xFC\u015F duvardan.",[[190,825.75],[-8,825.75],[-8,1002.5]]],["\xC72","\xC7ocuk \xB7 P7",166,1235,"K",80,60,504,"11","Petek se\xE7ilirse perde \xF6n\xFCnden ge\xE7mez, k\u0131sa perde gerekir. Gidi\u015F ve d\xF6n\xFC\u015F duvardan.",[[190,825.75],[300,825.75],[300,1244],[196.5,1244]]],["B12","Banyo \xB7 havlupan",497,1138,"B",18,57,"\u2014","Sulu","TEY\u0130T \xB7 \xF6zel \xF6l\xE7\xFCde \u0131s\u0131 g\xFCc\xFC ve priz mesafesi \xB7 Gidi\u015F ve d\xF6n\xFC\u015F duvardan.",[[190,825.75],[300,825.75],[300,1244],[505.5,1244],[505.5,1138]]],["S5","Salon \xB7 P1",860,333,"B",200,60,"\u2014","22","TEY\u0130T \xB7 ilave panel, y\xFCk hesab\u0131na eklenmedi \xB7 Gidi\u015F ve d\xF6n\xFC\u015F duvardan.",[[190,825.75],[300,825.75],[300,536],[510,536],[510,538],[869,538],[869,423.5]]]];var Eo=[{id:"M01",oda:"Mutfak",baslik:"P4 tezg\xE2h\u0131",aciklama_kisa:"165 cm kullan\u0131c\u0131 i\xE7in +88 dene.",konum_xyz_cm:[37,345,88],olcu_cm:"Y212,2\u2013687,5 \xB7 X7\u201367 \xB7 +88",sahnede_nasil_gosterilir:"+89 hayalet \xE7izgi ile +88 ta\u015F\u0131 kar\u015F\u0131la\u015Ft\u0131r",panelde_bilgi_metni:"VARSAYIM \xB7 Y212,2\u2013687,5 \xB7 X7\u201367 \xB7 +88. 165 cm kullan\u0131c\u0131 i\xE7in +88 dene. +89 parapette 1 cm kal\u0131r. Dirsekten 10\u201315 a\u015Fa\u011F\u0131da kesme provas\u0131 yap, do\u011Frama alt\u0131 ve ta\u015F d\xF6n\xFC\u015F\xFCn\xFC birlikte \xF6l\xE7. Ada +93 kal\u0131r.",asama:"K M",kim:"Mobilyac\u0131, ta\u015F\xE7\u0131, do\u011Framac\u0131",kaynak:"023",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M02",oda:"Mutfak",baslik:"Schnelle SCH-P34100",aciklama_kisa:"Tek set. Sol k\xF6\u015Fede bardak y\u0131kama, spiral du\u015F, s\xFCzge\xE7, kayan \xE7elik ve vinil tahta, sa\u011Fda damlal\u0131k. Dolap i\xE7i g\xF6r\xFCn\xFCm\xFCnde tahta kayar ve du\u015F uzar. Hazne 72 \xD7 36 \xD7 22 cm VARSAYIM.",konum_xyz_cm:[37,331,88],olcu_cm:"100 \xD7 50 cm \xB7 mod\xFCl 110 cm",sahnede_nasil_gosterilir:"Tek set. Sol k\xF6\u015Fede bardak y\u0131kama, spiral du\u015F, s\xFCzge\xE7, kayan \xE7elik ve vinil tahta, sa\u011Fda damlal\u0131k. Dolap i\xE7i g\xF6r\xFCn\xFCm\xFCnde tahta kayar ve du\u015F uzar. Hazne 72 \xD7 36 \xD7 22 cm VARSAYIM.",panelde_bilgi_metni:"100 \xD7 50 cm \xB7 mod\xFCl 110 cm \xB7 Tek set. Sol k\xF6\u015Fede bardak y\u0131kama, spiral du\u015F, s\xFCzge\xE7, kayan \xE7elik ve vinil tahta, sa\u011Fda damlal\u0131k. Dolap i\xE7i g\xF6r\xFCn\xFCm\xFCnde tahta kayar ve du\u015F uzar. Hazne 72 \xD7 36 \xD7 22 cm VARSAYIM.",asama:"K M",kim:"Ta\u015F\xE7\u0131, tesisat\xE7\u0131",kaynak:"091 033",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M03",oda:"Mutfak",baslik:"Spiral du\u015F",aciklama_kisa:"Du\u015F ba\u015Fl\u0131\u011F\u0131n\u0131 a\u015Fa\u011F\u0131 \xE7ekin. P4 kanat a\xE7\u0131l\u0131m\u0131 ve hortum pay\u0131 kontrol edilecek.",konum_xyz_cm:[35,345,108],olcu_cm:"SCH-P34100 \xB7 VARSAYIM 10 cm hareket",sahnede_nasil_gosterilir:"Du\u015F ba\u015Fl\u0131\u011F\u0131n\u0131 a\u015Fa\u011F\u0131 \xE7ekin. P4 kanat a\xE7\u0131l\u0131m\u0131 ve hortum pay\u0131 kontrol edilecek.",panelde_bilgi_metni:"SCH-P34100 \xB7 VARSAYIM 10 cm hareket \xB7 Du\u015F ba\u015Fl\u0131\u011F\u0131n\u0131 a\u015Fa\u011F\u0131 \xE7ekin. P4 kanat a\xE7\u0131l\u0131m\u0131 ve hortum pay\u0131 kontrol edilecek.",animasyon:"Du\u015F ba\u015Fl\u0131\u011F\u0131n\u0131 a\u015Fa\u011F\u0131 \xE7ekin. P4 kanat a\xE7\u0131l\u0131m\u0131 ve hortum pay\u0131 kontrol edilecek.",asama:"K M",kim:"Do\u011Framac\u0131, tesisat\xE7\u0131",kaynak:"033 W1",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M04",oda:"Mutfak",baslik:"\u0130ki kanatl\u0131 evye dolab\u0131",aciklama_kisa:"VARSAYIM \xB7 sifon X31,7 Y338. Gider +47, vanalar +52. Y386 yan\u0131nda tam entegre makine.",konum_xyz_cm:[37,331,47],olcu_cm:"Y276\u2013386 \xB7 110 cm",sahnede_nasil_gosterilir:"VARSAYIM \xB7 sifon X31,7 Y338. Gider +47, vanalar +52. Y386 yan\u0131nda tam entegre makine.",panelde_bilgi_metni:"Y276\u2013386 \xB7 110 cm \xB7 VARSAYIM \xB7 sifon X31,7 Y338. Gider +47, vanalar +52. Y386 yan\u0131nda tam entegre makine.",animasyon:"VARSAYIM \xB7 sifon X31,7 Y338. Gider +47, vanalar +52. Y386 yan\u0131nda tam entegre makine.",asama:"T M",kim:"Tesisat\xE7\u0131, mobilyac\u0131",kaynak:"004 027 W2",alt_noktalar_xyz_cm:{sicak:[7,353,52],soguk:[7,337,52],gider:[7,345,47]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M05",oda:"Mutfak",baslik:"At\u0131k ay\u0131rma",aciklama_kisa:"\u0130ki dar kova tek rayl\u0131 tablaya oturur. Kova hacmi ve ray a\xE7\u0131kl\u0131\u011F\u0131 VARSAYIM.",konum_xyz_cm:[44,257.5,40],olcu_cm:"Y239\u2013276 \xB7 37 cm",sahnede_nasil_gosterilir:"\u0130ki dar kova tek rayl\u0131 tablaya oturur. Kova hacmi ve ray a\xE7\u0131kl\u0131\u011F\u0131 VARSAYIM.",panelde_bilgi_metni:"Y239\u2013276 \xB7 37 cm \xB7 \u0130ki dar kova tek rayl\u0131 tablaya oturur. Kova hacmi ve ray a\xE7\u0131kl\u0131\u011F\u0131 VARSAYIM.",animasyon:"\u0130ki dar kova tek rayl\u0131 tablaya oturur. Kova hacmi ve ray a\xE7\u0131kl\u0131\u011F\u0131 VARSAYIM.",asama:"K M",kim:"Mobilyac\u0131",kaynak:"020 089 W3",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M06",oda:"Mutfak",baslik:"Tam entegre bula\u015F\u0131k makinesi",aciklama_kisa:"Ye\u015Fil tek par\xE7a kapak. Kumanda \xFCst kenarda.",konum_xyz_cm:[37,416,41],olcu_cm:"59,8 \xD7 81,5 \xD7 55 cm",sahnede_nasil_gosterilir:"Dolap i\xE7i g\xF6r\xFCn\xFCm\xFCnde \xFCst kenardaki kumanda a\xE7\u0131\u011Fa \xE7\u0131kar.",panelde_bilgi_metni:"Bosch SMV4IMX62T \xB7 Y386\u2013446. Tam boy ye\u015Fil panel, kapal\u0131yken g\xF6r\xFCnmeyen \xFCst kenar kumandas\u0131. Dolap i\xE7i ile a\xE7\u0131n. \xD6n panel a\u011F\u0131rl\u0131\u011F\u0131 ve baza a\xE7\u0131lma pay\u0131 servis teyidine ba\u011Fl\u0131.",animasyon:"Alt mente\u015Fe ile \xF6ne a\xE7\u0131l\u0131r.",asama:"K T M",kim:"Beyaz e\u015Fya servisi, elektrik\xE7i, tesisat\xE7\u0131",kaynak:"https://www.bosch-home.com.tr/tr/product/ankastre-urunler/ankastre-bulasik-makineleri/SMV4IMX62T",alt_noktalar_xyz_cm:{vana:[7,365,52],sifon_girisi:[7,365,57],priz_aday:[52,381,40]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M07",oda:"Mutfak",baslik:"K\xF6\u015Fe sepetleri",aciklama_kisa:"\xD6n sepetler \xE7\u0131k\u0131nca arka sepetler a\u011Fza kayar. Dolap i\xE7i ile a\xE7\u0131n. \xD6zel imalat varsay\u0131m\u0131.",konum_xyz_cm:[89,640.5,54],olcu_cm:"45 cm kapak \xB7 2 d\xFCzey",sahnede_nasil_gosterilir:"\xD6n sepetler \xE7\u0131k\u0131nca arka sepetler a\u011Fza kayar. Dolap i\xE7i ile a\xE7\u0131n. \xD6zel imalat varsay\u0131m\u0131.",panelde_bilgi_metni:"\xD6n sepetler \xE7\u0131k\u0131nca arka sepetler a\u011Fza kayar. Dolap i\xE7i ile a\xE7\u0131n. \xD6zel imalat varsay\u0131m\u0131.",animasyon:"\xD6n\xFC \u2212Y a\xE7, \xFCst yar\u0131m ay\u0131 \u2212Y 40 d\u0131\u015Far\u0131 s\xFCp\xFCrerek yakla\u015F\u0131k 90\xB0 d\xF6nd\xFCr, alt\u0131 ba\u011F\u0131ms\u0131z. \u015Eablonla s\u0131n\u0131rla",asama:"K M",kim:"Mobilyac\u0131, mekanizmac\u0131",kaynak:"031 070 073 W5",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M08",oda:"Mutfak",baslik:"\u0130\xE7 \xE7ekmece ve tepsi",aciklama_kisa:"Ocak yan\u0131nda kep\xE7e, dik tepsi ve e\u011Fimli baharatl\u0131k.",konum_xyz_cm:[37,471,65],olcu_cm:"Y446\u2013496 \xB7 50 d\u0131\u015F \xB7 i\xE7 tabla 7 \xB7 dik g\xF6z 12",sahnede_nasil_gosterilir:"Ray, i\xE7 tepsi, b\xF6l\xFCc\xFC ayr\u0131 par\xE7a",panelde_bilgi_metni:"VARSAYIM \xB7 Y446\u2013496 \xB7 50 d\u0131\u015F \xB7 i\xE7 tabla 7 \xB7 dik g\xF6z 12. Ocak yan\u0131nda kep\xE7e, dik tepsi ve e\u011Fimli baharatl\u0131k. 73/74 ve gaz servis b\xF6lmesini s\xF6k\xFClebilir tut, ray\u0131 k\u0131salt. P5 alt\u0131 Y557,4\u2013627,4 g\xF6z\xFCnde tencere ve dik kapak ay\u0131r\u0131c\u0131. Baza LED ve ayak varken basamak yok.",animasyon:"Alt\u0131 +X 42 \xE7ek, i\xE7 tepsiyi sonra +X 32 getir",asama:"K M",kim:"Mobilyac\u0131, gaz firmas\u0131",kaynak:"010 056 073 089",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M09",oda:"Mutfak",baslik:"Ye\u015Fil yan panel",aciklama_kisa:"\u0130ki 59\u2019luk g\xF6z.",konum_xyz_cm:[16,434,168],olcu_cm:"Y374,2\u2013375,8 \xB7 +146\u2026269",sahnede_nasil_gosterilir:"\xDCst dolgu ve gola kesiti",panelde_bilgi_metni:"Yaln\u0131z \xFCst dolab\u0131n yana\u011F\u0131. Pencere, evye ve asma tavanla ayn\u0131 hizada.",animasyon:"Alt kanad\u0131 \xFCst eksenden +X 95\xB0 kald\u0131r, tavanda dur",asama:"K S M",kim:"Mobilyac\u0131",kaynak:"010 040 056 077 091",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M10",oda:"Mutfak",baslik:"Erzak ve buzdolab\u0131",aciklama_kisa:"\u0130ki kapakl\u0131 erzak dolab\u0131 ve \xFCstten havalanan buzdolab\u0131.",konum_xyz_cm:[155,658.5,125],olcu_cm:"X198,9\u2013289,7 \xB7 Y593,5\u2013658,2",sahnede_nasil_gosterilir:"X242,5 aks\u0131n\u0131 ve havaland\u0131rma kesitini g\xF6ster",panelde_bilgi_metni:"Ni\u015Fte ortal\u0131, aks X244,3. Erzak dolab\u0131 iki kapak, 2 \xD7 40 cm. \xDCstte havaland\u0131rma \u0131zgaras\u0131. Yanlarda 2,3 cm. Cihaz g\xF6stermelik, model sonra se\xE7ilecek. Haier HSR5918DNMP k\u0131lavuzu yanlarda en az 10 cm ister; uygun aday LG GCFB48FPLAM: 83 \xD7 185,5 \xD7 69,8 cm, yanlarda 6\u2019\u015Far cm kal\u0131r, arkada en az 10 cm ister.",animasyon:"Kap\u0131y\u0131 g\xFCneye 90\xB0 a\xE7, kuzey taburesinde temas\u0131 bildir",asama:"K T M",kim:"Mobilyac\u0131, servis",kaynak:"025 043 089",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M11",oda:"Mutfak",baslik:"Gazl\u0131 ocak ve s\xFCrg\xFCl\xFC emi\u015F",aciklama_kisa:"Gaz karar\u0131n\u0131 koru.",konum_xyz_cm:[37,526,158],olcu_cm:"60 en \xB7 +88 \u0131zgara referans\u0131 +70 \xB7 kanal \xD815",sahnede_nasil_gosterilir:"K2\u2019yi taral\u0131, \xFCst dolapta yana d\xF6n\xFC\u015F\xFC kesik \xE7iz",panelde_bilgi_metni:"VARSAYIM \xB7 60 en \xB7 +88 \u0131zgara referans\u0131 +70 \xB7 kanal \xD815. Gaz karar\u0131n\u0131 koru. Ger\xE7ek \u0131zgara y\xFCkselirse aspirat\xF6r\xFC ayn\u0131 kadar kald\u0131r, iki cihaz\u0131n b\xFCy\xFCk asgari mesafesini uygula. K2 Y511,8\u2013552,3 delinmez. Y562 ile P5 aras\u0131 10,4 ve kolon taraf\u0131 9,7 cm, lento pay\u0131 belirsiz. G\xFCneyde Y450 +220 d\u0131\u015F \xE7\u0131k\u0131\u015F aday\u0131. Delik k\u0131l\u0131f ve taramadan sonra. Uygunsuzsa izinli filtreli model ve ayr\u0131 ortam havaland\u0131rmas\u0131.",animasyon:"S\xFCrg\xFCy\xFC +X 15 \xE7ek",asama:"K T S M",kim:"Gaz yetkilisi, mekanik\xE7i, elektrik\xE7i",kaynak:"030 W6",alt_noktalar_xyz_cm:{atim_aday:[0,450,220],priz_aday:[25,488,205]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil",yalniz_oneride_goster:!0},{id:"M12",oda:"Mutfak",baslik:"Sabit alt\u0131 ki\u015Filik ada",aciklama_kisa:"Uzun kenarlarda iki\u015Fer, u\xE7larda birer yer.",konum_xyz_cm:[242.5,390.5,93],olcu_cm:"120 \xD7 195 \xB7 X182,5\u2013302,5 Y293\u2013488 \xB7 g\xF6vde 60 \xD7 135",sahnede_nasil_gosterilir:"U\xE7lar\u0131 tam kapatma, alt\u0131 diz hacmini \xE7iz",panelde_bilgi_metni:"VARSAYIM \xB7 120 \xD7 195 \xB7 X182,5\u2013302,5 Y293\u2013488 \xB7 g\xF6vde 60 \xD7 135. Uzun kenarlarda iki\u015Fer, u\xE7larda birer yer. Nominal diz 30, ta\u015F d\xF6n\xFC\u015Fte net 27, u\xE7 a\xE7\u0131kl\u0131\u011F\u0131 62. \u0130ki y\xFCz 30 derin s\u0131\u011F dolap. 115,5 \xE7al\u0131\u015Fma aras\u0131, tabure park\u0131nda yakla\u015F\u0131k 105. Kuzeyde 105,5 ve tabureyle 88,5. Ta\u015F\u0131 gizli karkasa ta\u015F\u0131t, 2,4 g\xF6r\xFCn\xFC\u015F ve 4 toplam kal\u0131nl\u0131k. \u015Eelale yanaklar\u0131nda damar d\xF6nd\xFCr, d\u0131\u015F d\xF6n\xFC\u015F\xFC R3 yumu\u015Fat.",animasyon:"Tabureleri 35 d\u0131\u015Fa kayd\u0131r, kar\u015F\u0131l\u0131kl\u0131 kapaklar\u0131 a\xE7",asama:"K \u015E M",kim:"Ta\u015F\xE7\u0131, metalci, mobilyac\u0131",kaynak:"017 020 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil",tas_xyz_min_max_cm:[[182.5,293,89],[302.5,488,93]]},{id:"M13",oda:"Mutfak",baslik:"Ada prizleri",aciklama_kisa:"Seramik alt\u0131ndan tek besleme merkezde y\xFCkselir. Do\u011Fu ve bat\u0131 y\xFCzlerinde birer priz. Telefon ve diz\xFCst\xFC i\xE7in. G\xF6vde i\xE7inde her iki y\xF6nde 63,5 cm boyuna pay var.",konum_xyz_cm:[242.5,390.5,0],olcu_cm:"X242,5 Y390,5 \xB7 +70",sahnede_nasil_gosterilir:"Seramik alt\u0131ndan tek besleme merkezde y\xFCkselir. Do\u011Fu ve bat\u0131 y\xFCzlerinde birer priz. Telefon ve diz\xFCst\xFC i\xE7in. G\xF6vde i\xE7inde her iki y\xF6nde 63,5 cm boyuna pay var.",panelde_bilgi_metni:"Seramik alt\u0131ndan tek besleme merkezde y\xFCkselir. Do\u011Fu ve bat\u0131 y\xFCzlerinde birer priz. Telefon ve diz\xFCst\xFC i\xE7in. G\xF6vde i\xE7inde her iki y\xF6nde 63,5 cm boyuna pay var.",asama:"T \u015E M",kim:"Elektrik\xE7i, mobilyac\u0131",kaynak:"005 067 R",alt_noktalar_xyz_cm:{sap:[242.5,390.5,0],priz:[276.51,390.5,70],led_dogu:[214,393,7],led_bati:[270,393,7],priz_dogu:[210.5,390.5,70]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M14",oda:"Mutfak",baslik:"Kahve istasyonu",aciklama_kisa:"Do\u011Fuda K1\u2019e kadar.",konum_xyz_cm:[27,50,91],olcu_cm:"Y111,1\u2013212,2 \xB7 derinlik 54",sahnede_nasil_gosterilir:"59\u201364 ve kapak i\xE7ini g\xF6ster",panelde_bilgi_metni:"K1 arkas\u0131na g\xF6re kesim. Tezg\xE2h +91, raflar +143 ve +180. \xDC\xE7 priz kablo kapa\u011F\u0131n\u0131n arkas\u0131nda.",animasyon:"Kablo kapa\u011F\u0131n\u0131 yukar\u0131 20 s\xFCr",asama:"T S M",kim:"Mobilyac\u0131, elektrik\xE7i",kaynak:"035 045 067",alt_noktalar_xyz_cm:{priz1:[3,22,103],priz2:[3,52,103],priz3:[3,82,103],anahtar:[24,87,141],alt:[27,50,143],ust:[27,50,180]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"M15",oda:"Mutfak",baslik:"Haz\u0131rl\u0131k duvar\u0131",aciklama_kisa:"Do\u011Fuda ve kuzeyde ayn\u0131 mat ta\u015F, pencere ve \u0131s\u0131 genle\u015Fme birle\u015Fiminde elastik derz.",konum_xyz_cm:[30,460,145],olcu_cm:"+88\u2026146",sahnede_nasil_gosterilir:"Kablo, dif\xFCz\xF6r ve servis kapa\u011F\u0131n\u0131 ay\u0131r",panelde_bilgi_metni:"Do\u011Fuda yap\u0131\u015F\u0131k ta\u015F, kuzeyde silinebilir duvar. Prizler 71, 72 ve 122.",asama:"T S F M",kim:"Ta\u015F\xE7\u0131, elektrik\xE7i",kaynak:"005 067 087",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B01",oda:"Banyo",baslik:"Du\u015F cam\u0131",aciklama_kisa:"Tek temperli g\xFCvenlik cam\u0131, ta\u015Fla s\u0131f\u0131r g\xF6mme U taban, bat\u0131da \xF6nceden g\xFC\xE7lendirilmi\u015F d\xF6n\xFC\u015Fe ince dik kanal ve hesapl\u0131 \xFCst kay\u0131t.",konum_xyz_cm:[433.25,1149,104],olcu_cm:"125,5 \xD7 208 \xB7 X370,5\u2013496",sahnede_nasil_gosterilir:"Giri\u015F X310\u2013372 a\xE7\u0131k, tabanda kanal kesiti",panelde_bilgi_metni:"Giri\u015F 59,25 cm. Cam ve ta\u015F\u0131y\u0131c\u0131 se\xE7imi saha teyidine ba\u011Fl\u0131.",asama:"K T \u015E F M",kim:"Camc\u0131, yal\u0131t\u0131mc\u0131",kaynak:"001 041 052 083",alt_noktalar_xyz_cm:{dogu:[370.5,1149,0],bati:[490,1149,0]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B02",oda:"Banyo",baslik:"Ya\u011Fmur ba\u015Fl\u0131\u011F\u0131",aciklama_kisa:"X496 duvardan X416,5 ba\u015Fl\u0131\u011Fa 79,5.",konum_xyz_cm:[416.5,1194,220],olcu_cm:"\xD824 \xB7 +220 \xB7 kol 79,5",sahnede_nasil_gosterilir:"Ba\u015Fl\u0131k izd\xFC\u015F\xFCm\xFC ve serbest u\xE7 mesafesini g\xF6ster",panelde_bilgi_metni:"Duvar X496. Ba\u015Fl\u0131k X416,5.",asama:"T F M",kim:"Tesisat\xE7\u0131, camc\u0131",kaynak:"034 055 090",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B03",oda:"Banyo",baslik:"E\u015Fiksiz du\u015F",aciklama_kisa:"Kuru alanla s\u0131f\u0131r ge\xE7i\u015F, kuzeyde 1,39 cm d\xFC\u015F\xFCm.",konum_xyz_cm:[392.5,1219.5,-1.39],olcu_cm:"176,75 cm kanal \xB7 Y1218\u20131221",sahnede_nasil_gosterilir:"Izgaray\u0131 y\xFCzeyle s\u0131f\u0131r g\xF6ster, 0 ve \u22121,39 \xE7izgisi ekle",panelde_bilgi_metni:"VARSAYIM \xB7 Y1150\u2019den itibaren %2 d\xFC\u015F\xFCm.",asama:"K T \u015E F M",kim:"Tesisat\xE7\u0131, \u015Fap\xE7\u0131, yal\u0131t\u0131mc\u0131",kaynak:"002 009 W7 W8",alt_noktalar_xyz_cm:{dogu:[311.25,1219.5,-1.39],bati:[488,1219.5,-1.39]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B04",oda:"Banyo",baslik:"\u0130ki du\u015F ni\u015Fi",aciklama_kisa:"Kuzey X378\u2013408. \xD6n duvar yok. 19 i\xE7inde 8 cep ve 2 arka katman hedefi. Kesit ve yal\u0131t\u0131m onay\u0131 gerekli.",konum_xyz_cm:[393,1235,104],olcu_cm:"2 \xD7 30 \xD7 30 \xD7 6 \xB7 +89 / +126",sahnede_nasil_gosterilir:"2 \xD7 30 \xD7 30 \xD7 6 \xB7 +89 / +126",panelde_bilgi_metni:"Kuzey X378\u2013408. \xD6n duvar yok. 19 i\xE7inde 8 cep ve 2 arka katman hedefi. Kesit ve yal\u0131t\u0131m onay\u0131 gerekli.",asama:"K T S F",kim:"Duvarc\u0131, yal\u0131t\u0131mc\u0131, seramik\xE7i",kaynak:"054 064 W9",alt_noktalar_xyz_cm:{nis1_alt_orta:[393,1235,89],nis2_alt_orta:[393,1235,126]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil",bosluklar_xyz_min_max_cm:[[[378,1235,89],[408,1241,119]],[[378,1235,126],[408,1241,156]]]},{id:"B05",oda:"Banyo",baslik:"Du\u015F bataryas\u0131",aciklama_kisa:"\u0130ki \xE7\u0131k\u0131\u015Fl\u0131 g\xF6vdeyi kaplama dahil min\u2013maks \xE7izgisinde sabitle.",konum_xyz_cm:[496,1166,110],olcu_cm:"X496 \xB7 +110",sahnede_nasil_gosterilir:"G\xF6vdede servis kesiti, \xFCst kolu B02\u2019ye ba\u011Fla",panelde_bilgi_metni:"D6 y\xFCz\xFC. G\xF6mme derinli\u011Fi saha teyidine ba\u011Fl\u0131.",asama:"T S F M",kim:"Tesisat\xE7\u0131",kaynak:"034 063 090 W10",alt_noktalar_xyz_cm:{el:[496,1185,90],tepe:[416.5,1194,220]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B06",oda:"Banyo",baslik:"Do\u011Fu rezervuar\u0131 ve d\xFCz plaka",aciklama_kisa:"D2 hedef cep 6,5. Arkada 8,25. Kesim onayl\u0131 detayla. D\xFC\u011Fme +100, u\xE7 X370,75. Lavaboya 75,75 kal\u0131r.",konum_xyz_cm:[316.75,1081,100],olcu_cm:"Y1052\u20131110 \xB7 +0\u2026116 \xB7 y\xFCz X316,75",sahnede_nasil_gosterilir:"Y1052\u20131110 \xB7 +0\u2026116 \xB7 y\xFCz X316,75",panelde_bilgi_metni:"D2 hedef cep 6,5. Arkada 8,25. Kesim onayl\u0131 detayla. D\xFC\u011Fme +100, u\xE7 X370,75. Lavaboya 75,75 kal\u0131r.",animasyon:"Plakay\u0131 \xF6ne 4 \xE7\u0131kar",asama:"K T S F M",kim:"Tesisat\xE7\u0131, duvarc\u0131",kaynak:"009 016 058 W11",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B07",oda:"Banyo",baslik:"Asma klozet ve taharet",aciklama_kisa:"So\u011Fuk beslemeyi ba\u011F\u0131ms\u0131z ara musluk ve uygun geri ak\u0131\u015F korumas\u0131yla \xFCr\xFCn setine ba\u011Fla.",konum_xyz_cm:[316.75,1081,42],olcu_cm:"Oturma +42 \xB7 gider DN90/110 aks +22 aday \xB7 taharet +65 Y1057",sahnede_nasil_gosterilir:"Taharet vanas\u0131, gizli dirsek ve ayak bo\u015Flu\u011Funu \xE7iz",panelde_bilgi_metni:"VARSAYIM \xB7 Oturma +42 \xB7 gider DN90/110 aks +22 aday \xB7 taharet +65 Y1057. So\u011Fuk beslemeyi ba\u011F\u0131ms\u0131z ara musluk ve uygun geri ak\u0131\u015F korumas\u0131yla \xFCr\xFCn setine ba\u011Fla. Rezervuar giri\u015Fi \xFCstten +105 aday. \u015Ease \u015Fablonu kotlar\u0131 belirler. Y1099\u2019dan cama 50 boyuna fark var, ge\xE7i\u015Fi klozet \xF6n\xFCnden dene. Yava\u015F kapak ve kanals\u0131z i\xE7 y\xFCz se\xE7.",asama:"T F M",kim:"Tesisat\xE7\u0131",kaynak:"014 063 082 090",alt_noktalar_xyz_cm:{gider:[316.75,1081,22],taharet:[316.75,1057,65],rezervuar:[316.75,1081,105]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B09",oda:"Banyo",baslik:"Bat\u0131da entegre lavabo",aciklama_kisa:"Sahnedeki +84 ta\u015F ve +11 k\xE2seyi tek par\xE7a y\u0131kanan y\xFCzeyle de\u011Fi\u015Ftir.",konum_xyz_cm:[470.5,1091.25,85],olcu_cm:"X446,5\u2013496,5 Y1056,25\u20131127,25 \xB7 71 \xD7 50 \xB7 +85 \xB7 alt +29",sahnede_nasil_gosterilir:"K\xE2seyi kald\u0131r, hazneyi ta\u015F i\xE7ine indir",panelde_bilgi_metni:"VARSAYIM \xB7 X446,5\u2013496,5 Y1056,25\u20131127,25 \xB7 71 \xD7 50 \xB7 +85 \xB7 alt +29. Sahnedeki +84 ta\u015F ve +11 k\xE2seyi tek par\xE7a y\u0131kanan y\xFCzeyle de\u011Fi\u015Ftir. Ye\u015Fil dolap ve du\u015F cam\u0131yla iki yanda 21,75 cm. Dolap i\xE7i ile \xE7ekmeceler 32 cm a\xE7\u0131l\u0131r. Gider +52, arka sifon ve U \xE7ekmece. D6\u2019da yatay oyuk a\xE7ma, g\xF6vdeyi dolab\u0131n arka servis y\xFCkseltisinde \xE7\xF6z. \xD6n kenar\u0131 X446,5\u2019de tut.",asama:"K T M",kim:"Ta\u015F\xE7\u0131, mobilyac\u0131, tesisat\xE7\u0131",kaynak:"001 006 058 083",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B10",oda:"Banyo",baslik:"Duvardan lavabo a\u011Fz\u0131",aciklama_kisa:"D6 \xF6n\xFCnde X486,5\u2013496,5 aras\u0131 10 servis kutusu, bitmi\u015F \xE7\u0131k\u0131\u015F y\xFCz\xFC X486,5 ise 16\u2019l\u0131k a\u011F\u0131zla X470,5\u2019yi hedefle.",konum_xyz_cm:[486.5,1091.25,103],olcu_cm:"G\xF6vde +103 \xB7 u\xE7 +101 \xB7 eri\u015Fim 16 \xB7 jet X470,5 \xB7 aks Y1091,25",sahnede_nasil_gosterilir:"A\u011F\u0131z ve hazne merkezini d\xFC\u015Fey \xE7izgiyle ba\u011Fla",panelde_bilgi_metni:"VARSAYIM \xB7 G\xF6vde +103 \xB7 u\xE7 +101 \xB7 eri\u015Fim 16 \xB7 jet X470,5. D6 \xF6n\xFCnde X486,5\u2013496,5 aras\u0131 10 servis kutusu, bitmi\u015F \xE7\u0131k\u0131\u015F y\xFCz\xFC X486,5 ise 16\u2019l\u0131k a\u011F\u0131zla X470,5\u2019yi hedefle. Sipari\u015Fte ger\xE7ek bitmi\u015F y\xFCz esas. S\u0131cak g\xFCney, so\u011Fuk kuzey. Y\xFCksek jetin \xE7ocuk y\xFCz\xFCne sekmesini prova et.",asama:"T S F M",kim:"Tesisat\xE7\u0131, ta\u015F\xE7\u0131",kaynak:"075 090",alt_noktalar_xyz_cm:{uc:[470.5,1091.25,101],gider:[486.5,1091.25,52]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B11",oda:"Banyo",baslik:"Ayna yan\u0131",aciklama_kisa:"Ayd\u0131nlatma ayna kontrol\xFCnde. Priz konumu ve s\u0131n\u0131f\u0131 saha teyidi gerektirir.",konum_xyz_cm:[497,1045.375,125],olcu_cm:"IP44 kapakl\u0131 \xB7 +125 \xB7 D6 X497 Y1045,375 \xB7 dolap Y1056,25\u20131127,25",sahnede_nasil_gosterilir:"Ayd\u0131nlatma ayna kontrol\xFCnde. Priz konumu ve s\u0131n\u0131f\u0131 saha teyidi gerektirir.",panelde_bilgi_metni:"IP44 kapakl\u0131 \xB7 +125 \xB7 Ayd\u0131nlatma ayna kontrol\xFCnde. Priz konumu ve s\u0131n\u0131f\u0131 saha teyidi gerektirir.",animasyon:"Ayd\u0131nlatma ayna kontrol\xFCnde. Priz konumu ve s\u0131n\u0131f\u0131 saha teyidi gerektirir.",asama:"T S M",kim:"Elektrik\xE7i, mobilyac\u0131",kaynak:"026 038 074 R",alt_noktalar_xyz_cm:{anahtar:[474.2,1077.25,118],spot1:[474.5,1072.25,187],spot2:[474.5,1110.25,187],besleme:[496.5,1091.25,183]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B12",oda:"Banyo",baslik:"K\xF6r k\xF6\u015Fe ve havlupan",aciklama_kisa:"Lavabo ile du\u015F aras\u0131ndaki 32 cm bo\u015Flukta \xF6zel \xF6l\xE7\xFC varsay\u0131m\u0131. Bat\u0131 kolu Y1043\u2019e uzan\u0131r. K\xF6\u015Fede d\xF6ner raflar var.",konum_xyz_cm:[491.5,1138,118],olcu_cm:"64,06 \xD7 71 d\u0131\u015F zarf \xB7 derinlik 22/28",sahnede_nasil_gosterilir:"Lavabo ile du\u015F aras\u0131ndaki 32 cm bo\u015Flukta \xF6zel \xF6l\xE7\xFC varsay\u0131m\u0131. Bat\u0131 kolu Y1043\u2019e uzan\u0131r. K\xF6\u015Fede d\xF6ner raflar var.",panelde_bilgi_metni:"Sabit raf ve iki y\xF6ne a\xE7\u0131lan kapaklar. Havlupan yaln\u0131z kalorifer kipinde. Havlupan 18 cm, Y1129\u20131147, aks Y1138.",animasyon:"Sepeti 25\xB0 yat\u0131r",asama:"K T M",kim:"Is\u0131tmac\u0131, mobilyac\u0131, elektrik\xE7i",kaynak:"054 074 R",alt_noktalar_xyz_cm:{gidis:[497,1130,82],donus:[497,1146,82]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil",yalniz_oneride_goster:!0},{id:"B13",oda:"Banyo",baslik:"Karo ve yal\u0131t\u0131m",aciklama_kisa:"Kum beji mat, \u0131slak yal\u0131nayak uygunluk belgeli porselen.",konum_xyz_cm:[393,1186,0],olcu_cm:"Duvar 60 \xD7 120 \xB7 du\u015F 60 \xD7 120 kesim \xB7 derz 0,2 hedef",sahnede_nasil_gosterilir:"Derzleri ni\u015F kenarlar\u0131 ve e\u011Fim k\u0131r\u0131\u011F\u0131na hizala",panelde_bilgi_metni:"VARSAYIM \xB7 Duvar 60 \xD7 120 \xB7 du\u015F 60 \xD7 120 kesim \xB7 derz 0,2 hedef. Kum beji mat, \u0131slak yal\u0131nayak uygunluk belgeli porselen. Derzi \xFCr\xFCndeki alt s\u0131n\u0131rdan dar tutma. Leke dayan\u0131ml\u0131 derz, d\xFCzlem de\u011Fi\u015Fiminde elastik birle\u015Fim. E\u011Fimi karo alt\u0131na kur, giri\u015F \xE7izgisinde kes. Boru man\u015Feti, flan\u015F ve k\xF6\u015Fe band\u0131n\u0131 tek sistemde test et.",asama:"\u015E S F",kim:"Yal\u0131t\u0131mc\u0131, seramik\xE7i",kaynak:"041 064 077 083 W8",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"B14",oda:"Banyo",baslik:"Nem kontroll\xFC emi\u015F",aciklama_kisa:"P8 solunda, lento ve d\u0131\u015F cephe teyitli k\u0131sa ge\xE7i\u015F.",konum_xyz_cm:[353,1235,218],olcu_cm:"Kuzey X353 +218 \xB7 \xD810 aday \xB7 oda yakla\u015F\u0131k 13,5 m\xB3",sahnede_nasil_gosterilir:"P8\u2019e de\u011Fmeyen d\xFCz menfez, tavan spotu yok",panelde_bilgi_metni:"VARSAYIM \xB7 Kuzey X353 +218 \xB7 \xD810 aday \xB7 oda yakla\u015F\u0131k 13,5 m\xB3. P8 solunda, lento ve d\u0131\u015F cephe teyitli k\u0131sa ge\xE7i\u015F. Asma tavan yok. \xC7\u0131kar\u0131labilir d\xFCz y\xFCzl\xFC fan, geri tepme klapesi, nem ve gecikme. 85 m\xB3/saat serbest debi yakla\u015F\u0131k 6,3 de\u011Fi\u015Fim/saat, ger\xE7ek debiyi kap\u0131 kapal\u0131 \xF6l\xE7. Alt hava transferi b\u0131rak. Du\u015F b\xF6lgesine \xFCr\xFCn uygun de\u011Filse motoru d\u0131\u015Far\u0131 al, i\xE7eride pasif dif\xFCz\xF6r.",asama:"K T S M",kim:"Mekanik\xE7i, elektrik\xE7i",kaynak:"009 W12 W13",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil",yalniz_oneride_goster:!0},{id:"C01",oda:"\xC7ama\u015F\u0131r odas\u0131",baslik:"Kombi i\xE7in ayr\u0131lan yer",aciklama_kisa:"YP2 Y722\u2013782 +190\u2013250.",konum_xyz_cm:[30,730.75,116],olcu_cm:"40 \xD7 62,6 \xD7 27 cm",sahnede_nasil_gosterilir:"Bacay\u0131 sabitleme, \xFCst ve alt eksiklerini \xF6l\xE7\xFClendir",panelde_bilgi_metni:"G\xF6vde \xF6rne\u011Fi. Mevcut baca a\xE7\u0131k kalacak. Ba\u015Fka baca deli\u011Fi a\xE7\u0131lmayacak.",asama:"K T M",kim:"Sertifikal\u0131 gaz firmas\u0131, servis",kaynak:"R W14",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil",yalniz_oneride_goster:!0},{id:"C02",oda:"\xC7ama\u015F\u0131r odas\u0131",baslik:"Bug\xFCnk\xFC s\u0131cak su ve gelecek gaz",aciklama_kisa:"Eski 80 L termosifon ve kombi ayn\u0131 anda s\u0131\u011Fmaz.",konum_xyz_cm:[32,706.75,75],olcu_cm:"D3 X7\u201367 \xB7 termosifon \xD845 +98\u2013188 alternatif kullan\u0131m",sahnede_nasil_gosterilir:"\u0130ki zaman se\xE7ene\u011Fini \xFCst \xFCste bindirme",panelde_bilgi_metni:"VARSAYIM \xB7 D3 X7\u201367 \xB7 termosifon \xD845 +98\u2013188 alternatif kullan\u0131m. Eski 80 L termosifon ve kombi ayn\u0131 anda s\u0131\u011Fmaz. VARSAYIM bug\xFCn g\xFCne\u015F ve termosifon, gelecekte d\xF6n\xFC\u015F\xFCm. D3 ta\u015F\u0131ma ve PM_D \xE7ak\u0131\u015Fmas\u0131 \xE7\xF6z\xFClmeden asma. Kombi alt\u0131nda kilitli s\xF6k\xFCl\xFCr dolap, yo\u011Fu\u015Fma ve kesiciler eri\u015Filir. Eski mutfak bacas\u0131 iptal. Gaz hatt\u0131, hava ve at\u0131k gaz terminali yetkili projeyle, cephe deli\u011Fi beklesin.",asama:"K T M",kim:"Makine m\xFChendisi, servis",kaynak:"R W14 W15",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil",yalniz_oneride_goster:!0},{id:"C03",oda:"\xC7ama\u015F\u0131r odas\u0131",baslik:"Makine kulesi ve \xE7ekme tabla",aciklama_kisa:"Altta y\u0131kama zeminde, \xFCstte uyumlu ba\u011Flant\u0131 kiti.",konum_xyz_cm:[37,787.75,85],olcu_cm:"X7\u201367 Y757,75\u2013817,75 \xB7 +0\u201385 / +95\u2013180",sahnede_nasil_gosterilir:"Kule yan\u0131nda ye\u015Fil mod\xFCl ekleme",panelde_bilgi_metni:"VARSAYIM \xB7 X7\u201367 Y757,75\u2013817,75 \xB7 +0\u201385 / +95\u2013180. Altta y\u0131kama zeminde, \xFCstte uyumlu ba\u011Flant\u0131 kiti. Beyaz aray\u0131 ta\u015F\u0131y\u0131c\u0131 mobilya sayma. 60 g\xF6vdeye kapak ve hortum pay\u0131 eklenir. 83/84 X79 kuru, vana X115 +105 ve sifonlu gider +70 ayr\u0131. Kurutma tahliyesi i\xE7in ikinci a\u011F\u0131z. Kapak ve filtre tam a\xE7\u0131ls\u0131n.",animasyon:"Kit tablas\u0131n\u0131 +X 35 \xE7ek, y\xFCk s\u0131n\u0131r\u0131nda dur",asama:"T \u015E M",kim:"Tesisat\xE7\u0131, servis, elektrik\xE7i",kaynak:"029 046 047 048",alt_noktalar_xyz_cm:{vana:[115,817.75,105],gider:[105,817.75,70],ikinci:[125,817.75,70],priz1:[79,817.75,60],priz2:[79,817.75,145]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"C04",oda:"\xC7ama\u015F\u0131r odas\u0131",baslik:"Su toplama ve bak\u0131m",aciklama_kisa:"Kap\u0131 ve makine ayaklar\u0131 d\xFCz kals\u0131n.",konum_xyz_cm:[126,755,-.5],olcu_cm:"10 \xD7 10 \u0131zgara \xB7 yerel %1 \xB7 50 mesafede 0,5 d\xFC\u015F\xFCm",sahnede_nasil_gosterilir:"Izgara kotunu \u22120,5 yerel detayda g\xF6ster",panelde_bilgi_metni:"VARSAYIM \xB7 10 \xD7 10 \u0131zgara \xB7 yerel %1 \xB7 50 mesafede 0,5 d\xFC\u015F\xFCm. Kap\u0131 ve makine ayaklar\u0131 d\xFCz kals\u0131n. S\xF6k\xFClen kuru koku kesici ve membran flan\u015F\u0131 se\xE7. PM_D kotu yeterliyse ba\u011Fla. Makine alt\u0131 ve kolekt\xF6rde pilli alg\u0131lay\u0131c\u0131, suyla dene.",asama:"T \u015E F M",kim:"Tesisat\xE7\u0131, yal\u0131t\u0131mc\u0131",kaynak:"048 W16",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"C05",oda:"\xC7ama\u015F\u0131r odas\u0131",baslik:"Robot ve valiz raf\u0131",aciklama_kisa:"Altta ve \xFCstte iki\u015Fer s\xFCrg\xFC. \u0130\xE7 derinlik 26 cm. X231\u2013291 aras\u0131 robot g\xF6z\xFC a\xE7\u0131k, y\xFCkseklik 90 cm.",konum_xyz_cm:[261,706.75,0],olcu_cm:"X116\u2013291 \xB7 derinlik 31 cm",sahnede_nasil_gosterilir:"Altta ve \xFCstte iki\u015Fer s\xFCrg\xFC. \u0130\xE7 derinlik 26 cm. X231\u2013291 aras\u0131 robot g\xF6z\xFC a\xE7\u0131k, y\xFCkseklik 90 cm.",panelde_bilgi_metni:"Altta ve \xFCstte iki\u015Fer s\xFCrg\xFC. \u0130\xE7 derinlik 26 cm. X231\u2013291 aras\u0131 robot g\xF6z\xFC a\xE7\u0131k, y\xFCkseklik 90 cm.",animasyon:"Robotu +Y 45 \xE7\u0131kar, D2\u2019ye d\xF6nd\xFCr",asama:"K T M",kim:"Mobilyac\u0131, elektrik\xE7i",kaynak:"050 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"C06",oda:"\xC7ama\u015F\u0131r odas\u0131",baslik:"Dyson ve ask\u0131lar",aciklama_kisa:"Dolab\u0131n yeni kenar\u0131 X116. Aral\u0131k 16 cm, kapal\u0131 ge\xE7i\u015F 78 cm.",konum_xyz_cm:[88,719.75,119],olcu_cm:"25 \xD7 26,6 \xD7 120,5 cm",sahnede_nasil_gosterilir:"Dolab\u0131n yeni kenar\u0131 X116. Aral\u0131k 16 cm, kapal\u0131 ge\xE7i\u015F 78 cm.",panelde_bilgi_metni:"Dolab\u0131n yeni kenar\u0131 X116. Aral\u0131k 16 cm, kapal\u0131 ge\xE7i\u015F 78 cm.",animasyon:"Yuvadan 6 kald\u0131r, +Y 20 \xE7\u0131kar",asama:"T M",kim:"Mobilyac\u0131, elektrik\xE7i",kaynak:"046 W17",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"C07",oda:"\xC7ama\u015F\u0131r odas\u0131",baslik:"\xC7ama\u015F\u0131r kap\u0131s\u0131",aciklama_kisa:"4 mm cam varsay\u0131m\u0131 0,82 \xD7 2,06 \xD7 10 \u224816,9 kg ekler.",konum_xyz_cm:[315.25,683.75,105],olcu_cm:"Y729,25\u2013818,25",sahnede_nasil_gosterilir:"Hol y\xFCz\xFCne ayna, iki u\xE7ta fren",panelde_bilgi_metni:"S\xFCrg\xFC park\u0131n\u0131n \xF6n\xFC bo\u015F kal\u0131r.",animasyon:"Parktan +Y 86 kapat, son 10 yava\u015Fla",asama:"K S M",kim:"Kap\u0131 ustas\u0131, camc\u0131",kaynak:"003 038 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"S01",oda:"Salon",baslik:"Salon perdesi",aciklama_kisa:"Duvara s\u0131f\u0131r 8 \xD7 12 cm bo\u015Fluk. T\xFCl ve fon iki ince rayda, sa\u011Fa toplan\u0131r. Kuma\u015F zeminden 2 cm yukar\u0131da biter.",konum_xyz_cm:[613,171,256],olcu_cm:"P2 \xB7 bo\u015Fluk X505\u2013757 \xB7 raylar duvardan 2,4 ve 5,8 cm",sahnede_nasil_gosterilir:"Duvara s\u0131f\u0131r 8 \xD7 12 cm bo\u015Fluk. T\xFCl ve fon iki ince rayda, sa\u011Fa toplan\u0131r. Kuma\u015F zeminden 2 cm yukar\u0131da biter.",panelde_bilgi_metni:"Duvara s\u0131f\u0131r 8 \xD7 12 cm bo\u015Fluk. T\xFCl ve fon iki ince rayda, sa\u011Fa toplan\u0131r. Kuma\u015F zeminden 2 cm yukar\u0131da biter.",animasyon:"Duvara s\u0131f\u0131r 8 \xD7 12 cm bo\u015Fluk. T\xFCl ve fon iki ince rayda, sa\u011Fa toplan\u0131r. Kuma\u015F zeminden 2 cm yukar\u0131da biter.",asama:"K T S M",kim:"Perdeci, klimac\u0131, elektrik\xE7i",kaynak:"020 021 062 R",alt_noktalar_xyz_cm:{ray_bas:[506,158.8,256],park_son:[756,158.8,256]},durum:"KARAR \xB7 klima a\xE7\u0131kta"},{id:"S02",oda:"Salon",baslik:"P2 ge\xE7i\u015Fi ve di\u011Fer pencereler",aciklama_kisa:"Bo\u015Fluk duvara s\u0131f\u0131r, yaln\u0131z pencere ve iki yan\u0131nda 24\u201342 cm toplanma pay\u0131. Ebeveyn ve \xE7ocuk odas\u0131nda asma tavan yok, korni\u015F d\xFCz tavana duvar dibinden a\xE7\u0131kta tak\u0131l\u0131r. Yerden \u0131s\u0131tma esas al\u0131nd\u0131, b\xFCt\xFCn perdeler zeminden 2 cm yukar\u0131da biter. P4 ve P5 stor.",konum_xyz_cm:[613,211.2,1],olcu_cm:"Net bo\u015Fluk 8 \xD7 12 cm \xB7 ray aks aras\u0131 3,4 cm",sahnede_nasil_gosterilir:"Bo\u015Fluk duvara s\u0131f\u0131r, yaln\u0131z pencere ve iki yan\u0131nda 24\u201342 cm toplanma pay\u0131. Ebeveyn ve \xE7ocuk odas\u0131nda asma tavan yok, korni\u015F d\xFCz tavana duvar dibinden a\xE7\u0131kta tak\u0131l\u0131r. Yerden \u0131s\u0131tma esas al\u0131nd\u0131, b\xFCt\xFCn perdeler zeminden 2 cm yukar\u0131da biter. P4 ve P5 stor.",panelde_bilgi_metni:"Bo\u015Fluk duvara s\u0131f\u0131r, yaln\u0131z pencere ve iki yan\u0131nda 24\u201342 cm toplanma pay\u0131. Ebeveyn ve \xE7ocuk odas\u0131nda asma tavan yok, korni\u015F d\xFCz tavana duvar dibinden a\xE7\u0131kta tak\u0131l\u0131r. Yerden \u0131s\u0131tma esas al\u0131nd\u0131, b\xFCt\xFCn perdeler zeminden 2 cm yukar\u0131da biter. P4 ve P5 stor.",animasyon:"Bo\u015Fluk duvara s\u0131f\u0131r, yaln\u0131z pencere ve iki yan\u0131nda 24\u201342 cm toplanma pay\u0131. Ebeveyn ve \xE7ocuk odas\u0131nda asma tavan yok, korni\u015F d\xFCz tavana duvar dibinden a\xE7\u0131kta tak\u0131l\u0131r. Yerden \u0131s\u0131tma esas al\u0131nd\u0131, b\xFCt\xFCn perdeler zeminden 2 cm yukar\u0131da biter. P4 ve P5 stor.",asama:"K M",kim:"Perdeci, mobilyac\u0131",kaynak:"020 059 062 W18",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"S03",oda:"Salon",baslik:"TV kablo servisi",aciklama_kisa:"M_G i\xE7inde 56\u2019dan \xFCniteye k\u0131lavuzlu geni\u015F d\xF6n\xFC\u015F, HDMI fi\u015Fini \xE7ekerek dene.",konum_xyz_cm:[660,527,119],olcu_cm:"20 \xD7 15 cm \xB7 +31 / +119",sahnede_nasil_gosterilir:"Ekran arkas\u0131nda yaln\u0131z ge\xE7i\u015F kutusu",panelde_bilgi_metni:"VARSAYIM \xB7 65\u2033 ekran, merkez +121,5 cm. M_G X660 Y527 +119 i\xE7inde 20 \xD7 15 cm g\xF6mme veri kutusu. \xDCnitede 53\u201355 X602/613/624 +31. HDMI \xD850, CAT6 ve anten ayr\u0131 \xD825 mm. X680 g\xFC\xE7 \xD832 mm ayr\u0131. \u0130ki kot aras\u0131 88 cm. K\u0131lavuz tel, fi\u015F ge\xE7i\u015Fi, d\xF6n\xFC\u015F, priz eri\u015Fimi, ask\u0131 ve duvar derinli\u011Fi onaylanmadan k\u0131r\u0131m yok. TV arkas\u0131nda ilave priz yok. X615 +119 ekran prizi.",animasyon:"Ekran\u0131 12 \xF6ne al, iki g\xFCzerg\xE2h\u0131 g\xF6ster",asama:"K T S M",kim:"Elektrik\xE7i, TV montajc\u0131s\u0131",kaynak:"017 045 086 R",alt_noktalar_xyz_cm:{veri_alt:[660,527,31],guc_alt:[680,527,31],guc_ust:[680,527,119]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"S04",oda:"Salon",baslik:"Salon split",aciklama_kisa:"Mitsubishi Electric MSZ-AP71VG(K) / MUZ-AP71VG \xB7 7,1 kW \xB7 110 \xD7 32,5 \xD7 25,7 cm. KBK + G2 X383,5\u2013493,5, +212\u2026244,5. Perde bo\u015Flu\u011Fu X505\u2019te ba\u015Flar. Alt tavan +256. Servis bo\u015Flu\u011Fu onays\u0131z. S\u0131v\u0131 6,35 ve gaz 12,7 mm. D\u0131\u015F besleme AC0, f\xF6yde 20 A. Etiket, kesit ve korumay\u0131 yetkili elektrik\xE7i do\u011Frulas\u0131n. KBK ve do\u011Framay\u0131 ge\xE7me. D\u0131\u015F konsol ve servis onay\u0131 gerekli.",konum_xyz_cm:[451,153,212],olcu_cm:"X383,5\u2013493,5 \xB7 +212\u2026244,5",sahnede_nasil_gosterilir:"Mitsubishi Electric MSZ-AP71VG(K) / MUZ-AP71VG \xB7 7,1 kW \xB7 110 \xD7 32,5 \xD7 25,7 cm. KBK + G2 X383,5\u2013493,5, +212\u2026244,5. Perde bo\u015Flu\u011Fu X505\u2019te ba\u015Flar. Alt tavan +256. Servis bo\u015Flu\u011Fu onays\u0131z. S\u0131v\u0131 6,35 ve gaz 12,7 mm. D\u0131\u015F besleme AC0, f\xF6yde 20 A. Etiket, kesit ve korumay\u0131 yetkili elektrik\xE7i do\u011Frulas\u0131n. KBK ve do\u011Framay\u0131 ge\xE7me. D\u0131\u015F konsol ve servis onay\u0131 gerekli.",panelde_bilgi_metni:"Mitsubishi Electric MSZ-AP71VG(K) / MUZ-AP71VG \xB7 7,1 kW \xB7 110 \xD7 32,5 \xD7 25,7 cm. KBK + G2 X383,5\u2013493,5, +212\u2026244,5. Perde bo\u015Flu\u011Fu X505\u2019te ba\u015Flar. Alt tavan +256. Servis bo\u015Flu\u011Fu onays\u0131z. S\u0131v\u0131 6,35 ve gaz 12,7 mm. D\u0131\u015F besleme AC0, f\xF6yde 20 A. Etiket, kesit ve korumay\u0131 yetkili elektrik\xE7i do\u011Frulas\u0131n. KBK ve do\u011Framay\u0131 ge\xE7me. D\u0131\u015F konsol ve servis onay\u0131 gerekli.",asama:"K T S M",kim:"Klima servisi, elektrik\xE7i",kaynak:"012 R W19",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"S05",oda:"Salon",baslik:"S\u0131cak spotlar",aciklama_kisa:"P4 Y212,2\u2019den kahve, P3, G2 ve B1 boyunca D1 X292\u2019de bitir.",konum_xyz_cm:[613,193,266],olcu_cm:"+256",sahnede_nasil_gosterilir:"K\xF6\u015Feleri birle\u015Ftir, kap\u0131 \xFCst\xFCn\xFC kesme",panelde_bilgi_metni:"Asma tavan kenar\u0131nda g\xF6mme spotlar, ortada ana lamba.",asama:"T S M",kim:"Al\xE7\u0131c\u0131, boyac\u0131, elektrik\xE7i",kaynak:"011 021 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"S06",oda:"Salon",baslik:"Salon \u0131\u015F\u0131klar\u0131",aciklama_kisa:"50 genel, 52 spot. TV arkas\u0131 kumandal\u0131.",konum_xyz_cm:[395,527.375,110],olcu_cm:"D1 X395 Y527,375 +110",sahnede_nasil_gosterilir:"50 genel, 52 spot. TV arkas\u0131 kumandal\u0131.",panelde_bilgi_metni:"50 genel, 52 spot. TV arkas\u0131 kumandal\u0131.",animasyon:"50 genel, 52 spot. TV arkas\u0131 kumandal\u0131.",asama:"T S M",kim:"Elektrik\xE7i",kaynak:"019 021 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"H01",oda:"Hol",baslik:"Da\u011F\u0131t\u0131m panosu",aciklama_kisa:"G\xF6mme pano. Kap\u0131 ve tavan aras\u0131nda e\u015Fit pay. 58 \xD7 36 \xD7 7 temsilidir.",konum_xyz_cm:[500,743,239.5],olcu_cm:"Merkez X500 Y743 +239,5",sahnede_nasil_gosterilir:"Merkez X500 Y743 +239,5",panelde_bilgi_metni:"G\xF6mme pano. Kap\u0131 ve tavan aras\u0131nda e\u015Fit pay. 58 \xD7 36 \xD7 7 temsilidir.",animasyon:"\xC7\u0131tal\u0131 kapa\u011F\u0131 kald\u0131r, pano kapa\u011F\u0131n\u0131 ba\u011F\u0131ms\u0131z a\xE7",asama:"K T S M",kim:"Elektrik m\xFChendisi, marangoz",kaynak:"020 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"H02",oda:"Hol",baslik:"Hol tavan\u0131",aciklama_kisa:"04 merkez ve hol spotlar\u0131 ayr\u0131.",konum_xyz_cm:[349,745.5,266],olcu_cm:"Spot +256 \xB7 ana lamba +269",sahnede_nasil_gosterilir:"Gece tetiklemesini yaln\u0131z hol grubuna ba\u011Fla",panelde_bilgi_metni:"80 ve 81 genel ve spot kontrol\xFC.",animasyon:"Harekette 1 saniyede k\u0131s\u0131k a\xE7, s\xFCrede s\xF6n",asama:"T S M",kim:"Elektrik\xE7i",kaynak:"012 024 R",alt_noktalar_xyz_cm:{sensor:[405,880,269]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"H03",oda:"Hol",baslik:"S\xFCrg\xFC park\u0131 ve gizli kasa",aciklama_kisa:"Salon ve \xE7ama\u015F\u0131r mevcut d\u0131\u015Ftan park\u0131 korur.",konum_xyz_cm:[403,545.125,209],olcu_cm:"D1 kaba 89 \xB7 D2 kaba 89 ve 90 \xB7 D5 kaba 95 \xB7 D6 kaba 89 \xB7 \xFCst +209",sahnede_nasil_gosterilir:"Park taramas\u0131 ve kasa kesiti",panelde_bilgi_metni:"VARSAYIM \xB7 D1 kaba 89 \xB7 D2 kaba 89 ve 90 \xB7 D5 kaba 95 \xB7 D6 kaba 89 \xB7 \xFCst +209. Salon ve \xE7ama\u015F\u0131r mevcut d\u0131\u015Ftan park\u0131 korur. D1 X312\u2013403 park varsay\u0131m\u0131nda 50\u201352 ters y\xFCzde, derin vida yok. Duvar i\xE7i cep istenirse \xF6rg\xFC s\u0131ras\u0131nda toplam iki kanat boyu ve kasa tolerans\u0131 gerekir. 14,75 bims sonradan oyulmaz. Gizli kasay\u0131 s\u0131va filesi ve g\xF6mme s\xFCp\xFCrgelikle tek numunede bitir. Banyo net 76\u2019y\u0131 \xF6l\xE7.",animasyon:"D1 kanad\u0131n\u0131 \u2212X 88 park et",asama:"K S M",kim:"Kap\u0131 firmas\u0131, s\u0131vac\u0131",kaynak:"003 012 038 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"G01",oda:"Genel",baslik:"Silinebilir duvar dibi",aciklama_kisa:"S\u0131vadan \xF6nce bitmi\u015F kot lazeriyle g\xF6mme al\xFCminyum profil koy.",konum_xyz_cm:null,olcu_cm:"Kuru hacim profil 7 y\xFCksek \xB7 g\xF6lge 0,5 \xB7 \xE7\u0131k\u0131nt\u0131 0",sahnede_nasil_gosterilir:"T\xFCm kuru \xE7evrede kesit, kap\u0131 bo\u015Fluklar\u0131n\u0131 atla",panelde_bilgi_metni:"VARSAYIM \xB7 Kuru hacim profil 7 y\xFCksek \xB7 g\xF6lge 0,5 \xB7 \xE7\u0131k\u0131nt\u0131 0. S\u0131vadan \xF6nce bitmi\u015F kot lazeriyle g\xF6mme al\xFCminyum profil koy. Y\u0131kan\u0131r y\xFCz\xFC duvarla s\u0131f\u0131r kapat. Hareket derzini d\xF6\u015Femeci belirlesin. Kap\u0131 biti\u015Flerinde a\xE7\u0131k u\xE7 yok. Islak alanda yal\u0131t\u0131m\u0131 kesmeden karo d\xF6n\xFC\u015F\xFC kullan.",asama:"K S F M",kim:"S\u0131vac\u0131, d\xF6\u015Femeci",kaynak:"091",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"G02",oda:"Genel",baslik:"\xC7ocuk korumas\u0131",aciklama_kisa:"D4 duvar\u0131nda +86 cm, iki korumal\u0131 priz.",konum_xyz_cm:[116,835.5,86],olcu_cm:"D4 \xB7 +86",sahnede_nasil_gosterilir:"D4 duvar\u0131nda +86 cm, iki korumal\u0131 priz.",panelde_bilgi_metni:"D4 duvar\u0131nda +86 cm, iki korumal\u0131 priz.",asama:"K T M",kim:"Mobilyac\u0131, elektrik\xE7i, do\u011Framac\u0131",kaynak:"027 040 W18 W20",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"G03",oda:"Genel",baslik:"Ana su ve ka\xE7ak kesme",aciklama_kisa:"VARSAYIM daire giri\u015Fi \xE7ama\u015F\u0131ra ula\u015Fabiliyorsa ana vana, filtre ve etiketli da\u011F\u0131t\u0131c\u0131 s\xF6k\xFCl\xFCr alt g\xF6zde.",konum_xyz_cm:[186,706.75,55],olcu_cm:"D3 X156\u2013216 \xB7 servis kapa\u011F\u0131 60 \xD7 55 \xB7 merkez +55",sahnede_nasil_gosterilir:"Vana ve kuru pil eri\u015Fimi",panelde_bilgi_metni:"VARSAYIM \xB7 D3 X156\u2013216 \xB7 servis kapa\u011F\u0131 60 \xD7 55 \xB7 merkez +55. VARSAYIM daire giri\u015Fi \xE7ama\u015F\u0131ra ula\u015Fabiliyorsa ana vana, filtre ve etiketli da\u011F\u0131t\u0131c\u0131 s\xF6k\xFCl\xFCr alt g\xF6zde. Banyo D2 Y1064 eski giri\u015Fiyse ilk kesme vanas\u0131n\u0131 orada eri\u015Filir b\u0131rak, \u015Fase arkas\u0131na hapsetme. Evye, kule, kolekt\xF6r ve lavabo alt\u0131na pilli sens\xF6r. Motorlu kesme manuel kumandal\u0131, ba\u011Flant\u0131s\u0131z alarm\u0131 da dene.",animasyon:"Ka\xE7ak denemesinde yaln\u0131z kullan\u0131m suyu vanas\u0131n\u0131 kapat",asama:"K T M",kim:"Tesisat\xE7\u0131, otomasyoncu",kaynak:"R W16",alt_noktalar_xyz_cm:{evye:[25,333,0],kule:[69,775.75,0],dagitici:[184,714.75,0],lavabo:[474.5,1091.25,0]},durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil",yalniz_oneride_goster:!0},{id:"J01",oda:"\xC7ocuk odas\u0131",baslik:"\xC7ocuk odas\u0131",aciklama_kisa:"\u0130ki s\xFCrg\xFC, kanat eni 101,46 cm. Tek par\xE7a cephe +255\u2019e kadar. \u0130\xE7 derinlik 53,9 cm.",konum_xyz_cm:[232,1120,125],olcu_cm:"Y1034,08\u20131235 \xB7 derinlik 60 cm",sahnede_nasil_gosterilir:"\u0130ki s\xFCrg\xFC, kanat eni 101,46 cm. Tek par\xE7a cephe +255\u2019e kadar. \u0130\xE7 derinlik 53,9 cm.",panelde_bilgi_metni:"\u0130ki s\xFCrg\xFC, kanat eni 101,46 cm. Tek par\xE7a cephe +255\u2019e kadar. \u0130\xE7 derinlik 53,9 cm.",asama:"K T M",kim:"Mobilyac\u0131, klimac\u0131, elektrik\xE7i",kaynak:"007 076 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"E01",oda:"Ebeveyn odas\u0131",baslik:"Yatak ba\u015F\u0131",aciklama_kisa:"Komodinlerden 33 cm yukar\u0131da ayr\u0131 prizler. Aplikler kumandada, oda anahtar\u0131 giri\u015Fte.",konum_xyz_cm:[584,833.5,86],olcu_cm:"M_K \xB7 +86",sahnede_nasil_gosterilir:"Komodinlerden 33 cm yukar\u0131da ayr\u0131 prizler. Aplikler kumandada, oda anahtar\u0131 giri\u015Fte.",panelde_bilgi_metni:"M_K \xB7 +86 \xB7 Komodinlerden 33 cm yukar\u0131da ayr\u0131 prizler. Aplikler kumandada, oda anahtar\u0131 giri\u015Fte.",asama:"T S M",kim:"Elektrik\xE7i, klimac\u0131",kaynak:"017 068 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"E02",oda:"Ebeveyn odas\u0131",baslik:"Kuzey gard\u0131rop",aciklama_kisa:"\xDC\xE7 s\xFCrg\xFC, kanat eni 98,47 cm. \u0130\xE7 derinlik 68,4 cm. K\u0131sa kol sabit. K\xF6\u015Feye ilk g\xF6zden eri\u015Filir.",konum_xyz_cm:[708.5,1162.5,0],olcu_cm:"X563\u2013854 \xB7 derinlik 74,5 cm",sahnede_nasil_gosterilir:"\xDC\xE7 s\xFCrg\xFC, kanat eni 98,47 cm. \u0130\xE7 derinlik 68,4 cm. K\u0131sa kol sabit. K\xF6\u015Feye ilk g\xF6zden eri\u015Filir.",panelde_bilgi_metni:"\xDC\xE7 s\xFCrg\xFC, kanat eni 98,47 cm. \u0130\xE7 derinlik 68,4 cm. K\u0131sa kol sabit. K\xF6\u015Feye ilk g\xF6zden eri\u015Filir.",animasyon:"Aksesuar tepsisini \u2212Y 35 \xE7\u0131kar",asama:"K M",kim:"Mobilyac\u0131",kaynak:"066 091 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"},{id:"A01",oda:"Balkon",baslik:"Balkon oturma k\xF6\u015Feleri",aciklama_kisa:"Bat\u0131daki L bank korunur. Do\u011Fuda kay\u0131s\u0131 tonlar\u0131nda ikili bank ve yuvarlak sehpa.",konum_xyz_cm:[426,23,44],olcu_cm:"Do\u011Fu 64 \xD7 132 cm",sahnede_nasil_gosterilir:"Bat\u0131daki L bank korunur. Do\u011Fuda kay\u0131s\u0131 tonlar\u0131nda ikili bank ve yuvarlak sehpa.",panelde_bilgi_metni:"Bat\u0131daki L bank korunur. Do\u011Fuda kay\u0131s\u0131 tonlar\u0131nda ikili bank ve yuvarlak sehpa.",asama:"T F M",kim:"Elektrik\xE7i, mobilyac\u0131",kaynak:"015 R",durum:"VARSAYIM \xB7 uygulama teyitli de\u011Fil"}];var rc=[["M11 \xB7 76","X0 Y482 +205","\xDCst dolapta servis g\xF6z\xFC. K2 d\u0131\u015F\u0131nda, kanal ve raf konumu sahada do\u011Frulanmal\u0131."],["M08 \xB7 73/74","X48 Y447,35 +37 ve +48","Kuru yan b\xF6lme. Is\u0131, gaz, kablo ve fi\u015F bo\u015Fluklar\u0131 saha teyidi gerektirir."],["M04 \xB7 75","X52 Y384,6 +40","Y386 b\xF6lme yana\u011F\u0131. Kuru servis ayr\u0131m\u0131 ve eri\u015Fim teyidi gerekir."],["M01 \xB7 71/72/122","X2 Y407/463 ve X82 Y689 \xB7 +110","\u0130ki do\u011Fu ve bir kuzey prizi."],["M13 \xB7 58 / 69 / 70","X242,5 Y390,5","Tek zemin \xE7\u0131k\u0131\u015F\u0131. Do\u011Fu ve bat\u0131 prizleri +70."],["M14\u201315 \xB7 59\u201364 / 78\u201379","X10 Y133/163/193 +103","S\xFCrg\xFCl\xFC kapak arkas\u0131nda \xFC\xE7 priz. Raf \u0131\u015F\u0131\u011F\u0131 kumandada."],["M10 \xB7 77","D3 X141 Y689 +160","Erzak raf\u0131nda kuru servis kapa\u011F\u0131. Buzdolab\u0131 fi\u015Fi \xE7ekilmeden ula\u015F\u0131l\u0131r. Su rezervi alt b\xF6lmede ayr\u0131."],["B11 \xB7 92\u201393","X497 Y1045,375 +125","Kapakl\u0131 IP44. 93 dolap beslemesi. Islak hacim b\xF6lgeleri elektrik\xE7i teyidine ba\u011Fl\u0131."],["B10\u201311 \xB7 88\u201391","D5 X420,295 +110","Giri\u015Fte genel ayd\u0131nlatma. Ayna \u0131\u015F\u0131\u011F\u0131 kendi kontrol\xFCnde."],["B14 \xB7 **EK FAN**","K X353 Y1235 +218","Nem otomati\u011Fi i\xE7in s\xFCrekli hat ve n\xF6tr, \xFCr\xFCn isterse tetik. Servis ay\u0131rma hol D5 X420 Y945,75 +200 aday. Kasa, P8 lentosu ve \u0131slak b\xF6lge onayl\u0131 olmal\u0131."],["C01 \xB7 85","D3 X60 Y706,75 +149","Kombi i\xE7in ayr\u0131 nokta. Termosifon alternatifinde ayr\u0131ca kontrol edin."],["C03\u201306 \xB7 83\u201384, 86\u201387, 121","D4 X79 Y817,75 +60/+145 ve X170 +110","Robot X241 Y707,75 +56. Dyson X108 Y706,75 +121."],["C07 / S06","D4 X282 Y817,75 ve D1 X395/386 Y527,375 +110","Salon ve mutfak i\xE7in birer kom\xFCtat\xF6r. TV arka \u0131\u015F\u0131\u011F\u0131 ayr\u0131."],["S01","Y160/170","Tavana gizli iki mekanik ray."],["H02","M_D X500 Y690,5 +110","80 genel, 81 spot."],["S03 \xB7 53\u201356 / 118","M_G Y528 +31 / +119","\xDCnitede \xFC\xE7, ekran arkas\u0131nda tek priz. Veri kutusu ayr\u0131."],["S04/J01/E01 \xB7 57/95/108","G2 480/154/+225, D4 194/836/+226, M_K 716/834/+225","\xDC\xE7\xFC de ayr\u0131 sigortal\u0131 sabit ba\u011Flant\u0131 kutusu. Besleme y\xF6n\xFC \xFCr\xFCnle se\xE7ilir. Servis ay\u0131r\u0131c\u0131lar\u0131 eri\u015Filebilir kuru yanda. 95 sabit, \xE7ocuk prizleri yok."],["G03 \xB7 **EK KA\xC7AK**","D3 220/706,75/+130","Pilli alg\u0131lay\u0131c\u0131lara priz yok. Merkez gerekiyorsa \xFCst kuru g\xF6zde besleme. Motorun t\xFCr\xFC se\xE7ilmeden sabit hat \xE7ekme."],["A01 \xB7 110\u2013111","G2 Y134","X747 kapakl\u0131 priz +105. X500 giri\u015F anahtar\u0131 +110."],["G03","D2 310,25/1064/+55 eski veya D3 186/706,75/+55 yeni","Giri\u015F yerinde ana kesme. D2 giri\u015Finde vana \u015Fase d\u0131\u015F\u0131na Y1020 +55 aday. D3 kolekt\xF6r kapa\u011F\u0131 X156\u2013216. Eski D4 X128 +22 yerine. Saya\xE7, filtre, bas\u0131n\xE7 ve otomatik vana y\xF6n\xFC do\u011Frulan\u0131r."],["C02","D2 310,25/1072/+175 eski g\xFCne\u015F","Dolapta ayr\u0131 servis kapa\u011F\u0131 ile eri\u015Fim. A\xE7\u0131k depo/\u015Febeke bas\u0131n\xE7 uyumunu ve s\u0131cakl\u0131k s\u0131n\u0131rlamas\u0131n\u0131 kontrol et. G\xFCne\u015F ve yedek kaynak birbirini beslemesin."],["C02","D3 X32 s\u0131cak, X42 so\u011Fuk Y706,75 +75, X52 +62","Termosifon i\xE7in hunili emniyet tahliyesi DN32 hedef \u2192 PM_D. Ventil ile depo aras\u0131na kesici koyma. G\xF6vde ask\u0131s\u0131 statik onayl\u0131."],["C01","D Y730,75 +100 servis merkezi","Gelecek kombi so\u011Fuk, s\u0131cak, \u0131s\u0131tma gidi\u015F/d\xF6n\xFC\u015F i\xE7in yer rezervi. Yo\u011Fu\u015Fma Y747,75 +48 sifonlu kabul noktas\u0131 \u2192 PM_D. \xDCr\xFCn olmadan ba\u011Flant\u0131 dizisi a\xE7\u0131lmaz. Mutfak Y452 eski u\xE7lar\u0131 iptal."],["C03","D4 X115 Y817,75 +105, X105 +70, X125 +70","Y\u0131kama so\u011Fuk vanas\u0131, sifonlu DN50 gider ve kurutma ikinci giri\u015F. \xDCr\xFCn pompa kotunu do\u011Frula. PM_D\u2019ye s\xFCrekli d\xFC\u015F\xFCm."],["C04","Zemin 126/755/\u22120,5","Yer s\xFCzgeci DN50 \u2192 PM_D. Sifon alt\u0131n\u0131 \u015Fapta kontrol et. C05 sabit su/gider yok. Sulu model se\xE7ilirse D3 X235 +40 vana ve +25 gider i\xE7in yaln\u0131z bo\u015F yer, 86 ayr\u0131lmadan ba\u011Flanmaz."],["M04/M06","D X7 Y346/330 +52 ve Y338 +47","S\u0131cak/so\u011Fuk ve DN50 evye. Y358 +52 ba\u011F\u0131ms\u0131z bula\u015F\u0131k vanas\u0131, +57 sifon cihaz a\u011Fz\u0131. Makine arkas\u0131nda ek yok. Y318 +52 filtre gerekirse vana yeri, kullan\u0131lmayan uzun k\xF6r su kolu b\u0131rakma."],["M04","Do\u011Fu X8 Y705 veya 728","Tesisat\xE7\u0131 d\u0131\u015Far\u0131 alacak. Zemine indirme. \xDCst dirse\u011Fi yerinde \xF6l\xE7."],["M10","D3 141/687,5/+40","Buzdolab\u0131 i\xE7in bo\u015F k\u0131l\u0131f ve eri\u015Filebilir vana yeri. 77 d\xFC\u015Feyinden ayr\u0131. Su kullanmayan \xFCr\xFCnde aktif k\xF6r hat yok."],["B05/B02","Bat\u0131 X496 Y1166 +110","S\u0131cak/so\u011Fuk ankastre set, el \xE7\u0131k\u0131\u015F\u0131 Y1185 +90, \xFCst kol Y1194 +220, ba\u015Fl\u0131k X418. G\xF6mme derinli\u011Fi karo y\xFCz\xFCnden."],["B03","Kuzey 392,5/1219,5/\u22121,39","Izgara \xFCst kotu. DN50 merkez \xE7\u0131k\u0131\u015F varsay\u0131m\u0131 \u2192 PM_K. Yakla\u015F\u0131k 92 yatayda %2 ile ilave 1,84 d\xFC\u015F\xFCm, sifon \xE7\u0131k\u0131\u015F\u0131ndan itibaren. Kesin boru taban\u0131 bilinmiyor."],["B06/B07","D2 X316,75 Y1081 +22/+105 ve Y1057 +65","Kuzey giderini tesisat\xE7\u0131 d\u0131\u015Far\u0131 alacak. \xDCst dirse\u011Fi yerinde \xF6l\xE7."],["B09/B10","D6 servis y\xFCz\xFC X486,5 Y1091,25 +103, +52","G\xF6vde s\u0131cak/so\u011Fuk \u015Fablonla. A\u011F\u0131z +101. Lavabo DN40/50 sifon \u2192 PM_K. S\u0131cak g\xFCneyde. Eski do\u011Fu lavabo u\xE7lar\u0131n\u0131 ta\u015F\u0131."],["D4","X150\u2013230 Y817,75 +20\u202680","9 devre yerden \u0131s\u0131tma. 80 \xD7 60 \xD7 10 yar\u0131 g\xF6mme dolap."],["G03","Zemin +0","Pil u\xE7lar\u0131 evye 25/333, kule 69/775,75, da\u011F\u0131t\u0131c\u0131 184/714,75, lavabo 474,5/1091,25. Sens\xF6r temas y\xFCzeyi suyu g\xF6recek."],["A01","G2 X738 +60 eski","Bank ve 110 alt\u0131nda kald\u0131\u011F\u0131 i\xE7in beklet. Son kararda ek e\u015Fya yok. Mevcut balkon s\xFCzgeci/\xE7\xF6rten yeri \xF6l\xE7\xFClmeden kapatma."],["M11","D Y450 +220 aday","\xD8150 kanal, d\u0131\u015F ba\u015Fl\u0131k ve klape. K2, P4/P5 lento, \xFCst dolap ve elektrik taramas\u0131. \xD8150 kanal \xE7ap\u0131d\u0131r, karot \xE7ap\u0131 de\u011Fildir."],["M11/C01","D Y470 +75 eski ocak vanas\u0131, Y730,75 kombi aks\u0131","Ocak servis kapa\u011F\u0131 20 \xD7 20. T\xFCp ve gelecek do\u011Falgaz ayr\u0131 yetkili projeler. Mevcut baca a\xE7\u0131k kalacak. Ba\u015Fka baca deli\u011Fi a\xE7\u0131lmayacak."],["B14/C02","K X353 +218 ve D Y716 +262 eski","Banyo nem fan\u0131 i\xE7in cephe uygunlu\u011Fu \u015Fart. \xC7ama\u015F\u0131rda asma tavan olmad\u0131\u011F\u0131 i\xE7in eski gizli kanal iptal. YP2 a\xE7\u0131l\u0131m\u0131n\u0131 koru, gereken do\u011Fal/gaz havaland\u0131rmas\u0131 ayr\u0131ca onaylan\u0131r."],["S04","G2 X406 +207 aday","\u0130\xE7 \xFCnite drenaj a\u011Fz\u0131ndan daha a\u015Fa\u011F\u0131da kal\u0131rsa BK d\u0131\u015F\u0131ndaki onayl\u0131 yo\u011Fu\u015Fma al\u0131c\u0131s\u0131na kesintisiz d\xFC\u015F\xFC\u015F. Eski +216 kullan\u0131lmaz. Yal\u0131t\u0131ml\u0131 bak\u0131r ayr\u0131 k\u0131l\u0131fta."],["J01","D4 X106 +212\u2019den D Y870 +208 aday","\xC7ocuk klima drenaj\u0131 do\u011Fu d\u0131\u015F cephede izinli yo\u011Fu\u015Fma ini\u015Fine. K3 ve D2 kap\u0131 ba\u015F\u0131na girme."],["E01","M_K X740 +212\u2019den B2 Y867 +208 aday","Ebeveyn drenaj\u0131 KM2 \xE7evresinden bat\u0131daki izinli ini\u015Fe. Kolon kesme. Her \xFC\xE7\xFCnde al\u0131c\u0131 bulunmazsa pompa ve alarm\u0131 servis yeniden se\xE7er."],["J01 \xB7 119\u2013120","D4 X116/134 Y835,5 +86","D4 \xFCzerinde iki korumal\u0131 priz."]];var Ro=[{code:"K01",room:"Salon",wall:"G2",out:"BK",net:"AC0",pin:57,feed:[480,154,225],route:[[430,153],[406,153],[406,134],[406,85],[385,85],[385,-26],[366,-26]],drain:[[406,153,210],[406,134,207],[406,85,206],[385,85,205.5],[385,-26,203.5],[366,-26,203]],stand:[310,-19,95],junction:[264,-19,146],via:"G2 \u2192 balkon kenar\u0131 servis k\u0131l\u0131f\u0131 \u2192 BK g\xFCney ucu \u2192 G1 d\u0131\u015F y\xFCz",caution:"Mitsubishi Electric MSZ-AP71VG(K) / MUZ-AP71VG \xB7 7,1 kW \xB7 110 \xD7 32,5 \xD7 25,7 cm. KBK + G2 X383,5\u2013493,5, +212\u2026244,5. Perde bo\u015Flu\u011Fu X505\u2019te ba\u015Flar. Alt tavan +256. Servis bo\u015Flu\u011Fu onays\u0131z. S\u0131v\u0131 6,35 ve gaz 12,7 mm. D\u0131\u015F besleme AC0, f\xF6yde 20 A. Etiket, kesit ve korumay\u0131 yetkili elektrik\xE7i do\u011Frulas\u0131n. KBK ve do\u011Framay\u0131 ge\xE7me. D\u0131\u015F konsol ve servis onay\u0131 gerekli.",size:"24.000",diam:"\xBC\u2033 + \xBD\u2033",length:"2,43",full:"4,36",box:[430,153,225],exit:[366,-26,225]},{code:"K02",room:"Ebeveyn",wall:"M_K",out:"B2",net:"AC6",pin:108,feed:[716,834,225],route:[[732,834],[810,834],[810,867],[860,867],[879,867]],drain:[[740,834,212],[810,834,210.6],[810,867,210],[860,867,208],[879,867,207.5]],stand:[879,914,110],junction:[879,970,146],via:"M_K \u2192 KM2 \xF6n\xFCnde servis d\xF6n\xFC\u015F\xFC \u2192 B2 bat\u0131",caution:"KM2 tahmini s\u0131n\u0131r\u0131n\u0131 \xF6l\xE7. K\xF6\u015Feyi ta\u015F\u0131y\u0131c\u0131ya girmeyen i\xE7 servis kaplamas\u0131nda d\xF6n.",size:"9.000\u201312.000",diam:"\xBC\u2033 + \u215C\u2033",length:"1,80",full:"3,42",box:[732,834,225],exit:[879,867,225]},{code:"K03",room:"\xC7ocuk",wall:"D4",out:"D",net:"AC5",pin:95,feed:[194,836,226],route:[[122,836],[22,836],[22,870],[0,870],[-19,870]],drain:[[106,836,212],[22,836,210.3],[22,870,209],[0,870,208],[-19,870,207.5]],stand:[-19,890,45],junction:[-19,846,146],via:"D4 \u2192 K3 \xF6n\xFCnde servis d\xF6n\xFC\u015F\xFC \u2192 D do\u011Fu",caution:"P6 parapeti +89. D\u0131\u015F cihaz\u0131n \xFCst\xFC a\xE7\u0131kl\u0131\u011F\u0131n alt\u0131nda kalmal\u0131. Zemin pay\u0131 yetmezse konumu de\u011Fi\u015Ftir. K3\u2019e girme.",size:"9.000\u201312.000",diam:"\xBC\u2033 + \u215C\u2033",length:"1,75",full:"3,75",box:[122,836,225],exit:[-19,870,225]}];var ke=n=>document.querySelector(n),Dt=window.plan,ni=Dt.H,je=Math.PI,Rn=innerWidth<700,tr=/kalite=dusuk/.test(location.search),Gt=new vr,Xn=new wt,rr=new wt,bi=new pn(68,1,2,9e3),vs=new pn(34,1,2,9e3),it=new fs,Be=new Rh({antialias:!0,powerPreference:"high-performance"});ke("#v").append(Be.domElement);Gt.add(Xn,rr);Gt.background=new Ue("#e9f3fc");Be.setPixelRatio(Math.min(devicePixelRatio,1.5));Be.shadowMap.enabled=!0;Be.shadowMap.type=sa;Be.shadowMap.autoUpdate=!1;Be.toneMapping=Wl;Be.toneMappingExposure=1;var wb=Object.fromEntries(Dt.walls.map(n=>[n.id,n])),{D1:hi,D2:bs,D3:ui,D4:ko,D5:pc,D6:Vp}=wb,re=ui.a0-682,j=ui.a1+Dt.siva-697,Se=ko.a0-Dt.siva-807,va=ko.a1+Dt.siva-823.5,ie=Vp.a0-Dt.siva-498.5,St=pc.a1+Dt.siva-963,lt=(1034+St+1149-71)/2-1045,i1=(1034+St+1045+lt)/2,Tt=bs.a1+Dt.siva-308.5,Fi=Vp.a1+Dt.siva-515;Gt.environment=new da(Be).fromScene(new Dh,.04).texture;Gt.environmentIntensity=.68;var di=new ia(16772559,3),s1=new zl(16772054,16766381,1.25);di.target.position.set(-425,0,-590);Gt.add(di,di.target,s1);di.castShadow=!0;di.shadow.mapSize.setScalar(Rn||tr?1536:Math.min(4096,Be.capabilities.maxTextureSize));Object.assign(di.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:20,far:4e3});di.shadow.normalBias=.44;di.shadow.bias=-16e-5;di.shadow.radius=2.8;di.shadow.camera.updateProjectionMatrix();var Ss=!tr&&!Rn,Cr=new Pn(1,1,{type:Gn,depthTexture:new Ki(1,1),samples:Rn||tr?0:4}),r1=new vr,Eb=new fs(-1,1,1,-1,0,2),ys=new Qn({uniforms:{dayMix:{value:1},printUV:{value:new Lt(0,0,1,1)},quality:{value:Ss?1:0},img:{value:Cr.texture},dep:{value:Cr.depthTexture},sz:{value:new le},focal:{value:1},zoom:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform float dayMix;uniform vec4 printUV;uniform float quality;uniform sampler2D img,dep;uniform vec2 sz;uniform float focal;uniform float zoom;varying vec2 v;
float depth(vec2 p){if(zoom>0.)return 1.+4999.*texture2D(dep,p).r;return 18000./(9000.-texture2D(dep,p).r*8998.);}
vec3 pos(vec2 p){if(zoom>0.)return vec3((p-.5)*sz*zoom,-depth(p));return vec3((printUV.xy+p*printUV.zw-.5)*sz/printUV.zw/focal,-1.)*depth(p);}
void main(){
vec3 c=texture2D(img,v).rgb;
vec2 d=vec2(.58)/sz;
vec3 aa=.25*(texture2D(img,v+d).rgb+texture2D(img,v-d).rgb+texture2D(img,v+vec2(d.x,-d.y)).rgb+texture2D(img,v+vec2(-d.x,d.y)).rgb);
// Tek piksellik ge\xE7ersiz de\u011Ferleri kom\u015Fudan doldur.
if(!(c.r+c.g+c.b>=0.))c=texture2D(img,v+vec2(3.)/sz).rgb;if(!(aa.r+aa.g+aa.b>=0.))aa=c;
c=mix(c,aa,.48);vec3 p=pos(v);vec2 dx=vec2(1./sz.x,0.),dy=vec2(0.,1./sz.y);
vec3 a=pos(v+dx)-p,b=p-pos(v-dx),e=pos(v+dy)-p,f=p-pos(v-dy);
vec3 norm=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(e.z)<abs(f.z)?e:f)+vec3(0.,0.,1.e-8));
float ao=0.;float phi=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
vec2 dir=vec2(cos(phi),sin(phi));float scale=zoom>0.?36./zoom:min(115.,focal*15./max(-p.z,1.));
float samples=quality>.5?24.:10.;for(int i=0;i<24;i++){if(float(i)>=samples)break;
float t=(float(i)+.5)/samples;vec2 u=v+dir*(1.8+scale*t*t)/sz;
vec3 diff=pos(u)-p;float dist=length(diff);
ao+=smoothstep(.35,2.,dist)*max(dot(norm,diff)/max(dist,.15)-.105,0.)*(1.-smoothstep(1.,zoom>0.?45.:15.,dist));
dir=mat2(-.737,-.675,.675,-.737)*dir;}
if(!(ao>=0.&&ao<1.e4)||!(abs(norm.z)<=1.01)){ao=0.;norm=vec3(0.,0.,1.);}
c*=max(.58,exp(-ao*(zoom>0.?6.:mix(3.15,4.5,dayMix))/samples*(zoom>0.?1.:.45+.55*smoothstep(.1,.48,1.-abs(norm.z)))));
// Local light falloff is carried by the fixtures. Avoid displaced bloom copies.
c+=vec3(.003,.002,.001)*max(0.,1.-length(c))*smoothstep(.12,.83,norm.y*.5+.5);c*=vec3(1.018,.992,.945);vec2 frameUV=printUV.xy+v*printUV.zw;c*=1.045-.27*dot(frameUV-.5,frameUV-.5);
if(-p.z>8000.)c*=mix(vec3(1.),vec3(.58,.92,1.58),dayMix*smoothstep(.13,.45,c.g));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});r1.add(new Ht(new In(2,2),ys));var Un=!1,Ip=0,Lp=()=>Un?vs:Kt?it:bi;function Wh(){if(ys.uniforms.dayMix.value=1-vn,ys.uniforms.quality.value=Ss?1:0,!Be.extensions.has("EXT_color_buffer_float"))return Be.render(Gt,Lp());let n=Be.getDrawingBufferSize(ys.uniforms.sz.value);Cr.setSize(n.x,n.y),ys.uniforms.focal.value=n.y*.5*(Un?vs:bi).projectionMatrix.elements[5],ys.uniforms.zoom.value=Kt&&!Un?2*it.top/(it.zoom*(Ip||n.y)):0,Be.setRenderTarget(Cr),Be.render(Gt,Lp()),Be.setRenderTarget(null),Be.render(r1,Eb)}var Yg=40,Xh=()=>(Yg=Math.imul(Yg,1664525)+1013904223>>>0)/4294967296,a1=n=>{let e=new Vs().load(window.__DOKU[n].map);return e.wrapS=e.wrapT=ki,e.colorSpace=$t,e.anisotropy=Be.capabilities.getMaxAnisotropy(),e},Fe=(n,e,t=.8,i=0)=>new Pi({color:n,map:e||null,roughness:t,metalness:i}),Hp={value:1},Nn=Fe(15723232),_t=Fe(16775920),Xe=Fe(9020807),bt=Fe(6446677),Ze=Fe(14136203),Je=Fe(11644581,null,.32,.65),ut=Fe(2302497,null,.18,.32),Ti=Fe(14999506),Qi=Fe(15852236),CA=Fe(8885610),hc=Fe(13033439,null,.12,.3),Wp=Fe(14933455,null,.13,.85),Xp=new $n({color:new Ue(3.6,1.86,.78),toneMapped:!1}),Rb=Fe(16777215,a1("tablo_1")),ar=Fe(14999251);Object.assign(hc,{transparent:!0,opacity:.13,depthWrite:!1});function bc(n,e,t,i){let s=a1(e);n.onBeforeCompile=r=>{r.uniforms.spotPower=Hp,r.uniforms.fabric={value:s},r.vertexShader=`varying vec3 posW;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
posW=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`varying vec3 posW;uniform float spotPower;uniform sampler2D fabric;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
vec3 p=posW/${t.toFixed(1)};vec3 n=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));vec2 uvw=n.y>.65?p.xz:n.x>.65?p.zy:p.xy;
diffuseColor.rgb*=1.+${i}*(texture2D(fabric,uvw).r-.55);
${n===Nn?`vec2 xy=-posW.xz;
float edge=min(min(abs(xy.x-55.),abs(xy.x-805.)),min(abs(xy.y-208.),abs(xy.y-488.)));
if(xy.x<366.)edge=xy.y>375.?999.:min(abs(xy.x-40.),min(abs(xy.y-40.),abs(xy.x-326.)));else edge=min(abs(xy.x-820.),min(abs(xy.y-193.),abs(xy.y-488.)));
if(xy.y<0.||xy.x>366.&&xy.y<153.)edge=999.;if(xy.y>${(hi.a1+Dt.siva).toFixed(3)})edge=(xy.x>${(bs.a1+Dt.siva).toFixed(3)}&&xy.x<500.&&xy.y<${(pc.a0-Dt.siva).toFixed(3)})?min(min(abs(xy.x-${(bs.a1+42).toFixed(3)}),abs(xy.x-460.)),min(abs(xy.y-${(hi.a1+42).toFixed(3)}),abs(xy.y-${(pc.a0-42).toFixed(3)}))):999.;

diffuseColor.rgb*=.68+.32*smoothstep(0.,45.,posW.y);

if(posW.y>254. && n.y>.85)diffuseColor.rgb*=vec3(1.95,2.19,2.58);
float hLight=245.-posW.y;
if(n.y<.4&&hLight>0.&&edge<90.){
float across=xy.y>${(hi.a1+Dt.siva).toFixed(3)}?min(abs(xy.x-${(bs.a1+22).toFixed(3)}),abs(xy.x-480.)):min(abs(xy.y-173.),min(abs(xy.y-508.),abs(xy.x-840.)));
float along=xy.y>${(hi.a1+Dt.siva).toFixed(3)}?xy.y-637.:(abs(xy.x-840.)<36.?xy.y-243.:xy.x-415.);
float coneD=length(vec2(mod(along+51.,102.)-51.,across));
float fall=(1.-smoothstep(.28,.53,coneD/max(hLight,1.)))*exp(-hLight*.011);
diffuseColor.rgb+=(xy.x>366.&&xy.y<530.?spotPower:1.)*vec3(.66,.32,.108)*fall;
}`:""}
`)},n.customProgramCacheKey=()=>e+t+i}bc(Qi,"kumas",43,.5);bc(Ze,"ahsap",80,.56);bc(Nn,"duvar",135,.19);bc(Ti,"tas",90,.17);bc(ar,"seramik",64,.28);var Sp=new Map;function Bh(n,e){let t=n+e;if(Sp.has(t))return Sp.get(t);let i=!Rn&&!tr&&["oak_veneer_01","rough_linen","marble_01","Marble006"].includes(n)?"pbr/y7/"+n+(n==="Marble006"?"_2K-JPG_"+{map:"Color",rough:"Roughness",normal:"NormalGL"}[e]:"_"+{map:"diff",rough:"rough",normal:"nor_gl"}[e])+".jpg":window.__DOKU[n]?.[e]||"pbr/"+n+(/Marble/.test(n)?"_1K-JPG_"+{map:"Color",rough:"Roughness",normal:"NormalGL"}[e]:"_"+{map:"Diffuse",rough:"Rough",normal:"nor_gl"}[e])+".jpg",s=new Vs().load(i,()=>It=!0);return s.wrapS=s.wrapT=ki,s.anisotropy=Be.capabilities.getMaxAnisotropy(),Sp.set(t,s),s}function Cn(n,e,t,i,s,r,a="plain"){n.name=e+"_"+a+"_"+t;let o=n.onBeforeCompile;n.roughness=r;let l="cila"+[e,t,i,s,r,a].join("/"),c=["map","normal","rough"].map(u=>Bh(e,u));return n.onBeforeCompile=function(u,h){a==="wall"&&o.call(n,u,h),u.uniforms.paper={value:c[0]},u.uniforms.relief={value:c[1]},u.uniforms.polish={value:c[2]},u.vertexShader=`varying vec3 surfPos;
`+u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
surfPos=(modelMatrix*vec4(transformed,1.)).xyz;`),u.fragmentShader=`varying vec3 surfPos;uniform sampler2D paper,relief,polish;
`+u.fragmentShader,u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
vec3 sp=surfPos/${t.toFixed(2)};
vec3 axis=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
vec2 uvP=axis.y>.66?sp.xz:(axis.x>axis.z?sp.zy:sp.xy);
${a==="wood"?"if(axis.y>.66)uvP=uvP.yx;uvP*=vec2(.86,.64);":""}
${a==="island"?`float run=-surfPos.z;
float fold=run<398.?-1.:1.;
float wrapY=axis.z>.65?(run<398.?301.:496.)+fold*(93.-surfPos.y):run;
uvP=vec2(axis.x>.8?(-surfPos.x+93.-surfPos.y):-surfPos.x,wrapY)/206.;`:""}
float alb=dot(texture2D(paper,uvP).rgb,vec3(.28,.55,.17));
float rug=texture2D(polish,uvP).g;
roughnessFactor=clamp(roughnessFactor*(.74+.46*rug),.12,1.);
${a==="marble"||a==="island"?`float streak=texture2D(paper,uvP).r;
if(axis.y>.9 && surfPos.y>85. && surfPos.y<94.){
 float X=-surfPos.x,Y=-surfPos.z;
 float fall=(Y<102.||Y>375.&&Y<558.)?abs(X-26.):(X<195.&&Y>${(617+re).toFixed(2)}?abs(Y-${(652+re).toFixed(2)}):500.);
 diffuseColor.rgb+=vec3(.52,.29,.105)*exp(-fall*fall/430.);
}
if(axis.x>.92 && -surfPos.x<10.){
 float coffee=step(-surfPos.z,102.);float offset=coffee>.5?min(abs(143.-surfPos.y),abs(180.-surfPos.y)):abs(145.-surfPos.y);
 diffuseColor.rgb+=vec3(.56,.26,.065)*exp(-offset*.057);
}
diffuseColor.rgb*=.946+.23*alb;diffuseColor.rgb+=vec3(.38,.36,.30)*smoothstep(.21,.5,streak);diffuseColor.rgb-=.065*vec3(1.,.94,.84)*exp(-abs(streak-.35)*70.);
`:`diffuseColor.rgb*=1.+(alb-${e==="rough_linen"?".56":".59"})*${i.toFixed(3)};`}
`),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec2 reliefXY=texture2D(relief,uvP).xy*2.-1.;
vec3 tx=axis.x>max(axis.y,axis.z)?vec3(0,0,1):vec3(1,0,0);
vec3 ty=axis.y>.66?vec3(0,0,1):vec3(0,1,0);
normal=normalize(normal+mat3(viewMatrix)*(tx*reliefXY.x+ty*reliefXY.y)*${s.toFixed(3)});`)},n.customProgramCacheKey=()=>l,n.needsUpdate=!0,n}Cn(Nn,"duvar",90,.09,.13,.88,"wall");Cn(Xe,"duvar",48,.055,.045,.495);var Fo=Cn(Fe(9020807),"duvar",48,.055,.045,.495),Cb=Fo.onBeforeCompile.bind(Fo);Fo.onBeforeCompile=(n,e)=>{Cb(n,e),n.vertexShader="attribute vec3 doorHalf; varying vec4 edgeData;"+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
edgeData=vec4(uv,doorHalf.xy);`),n.fragmentShader="varying vec4 edgeData;"+n.fragmentShader.replace("#include <opaque_fragment>",`
 vec2 pw=max(fwidth(edgeData.xy),vec2(.001));
 vec2 edge=(edgeData.zw-abs(edgeData.xy)-.13)/pw;
 outgoingLight*=1.-.58*clamp(1.05-min(edge.x,edge.y),0.,1.);
 #include <opaque_fragment>`)};Fo.customProgramCacheKey=()=>"front-finish";Cn(_t,"duvar",45,.06,.06,.6);Cn(Ze,"oak_veneer_01",86,1.15,.27,.49,"wood");Cn(Qi,"rough_linen",38,.72,.47,.9);Cn(Ti,"marble_01",115,.12,.03,.36);Cn(ar,"marble_01",124,.38,.16,.46);var rt=Gt,xt=new wt,Aa=new wt,$h=new wt,js=new wt,Qh=new wt,Ho=new wt;Gt.add(xt,Aa,$h,Qh,Ho);$h.add(js);var Wo=[],ed=[],Dp=[],Ui=new Map;function mi(n,e,t,i,s,r=rt,a=!0){let o=new Ht(n,e);return o.position.set(-t,s,-i),o.castShadow=a&&!e.transparent&&e!==Xp,o.receiveShadow=!0,r.add(o),o}function bn(n){n[4]<173&&n[5]>12&&Wo.push(n),n[4]<45&&n[5]>9&&Dp.push(n)}var Yh=new Map;function I(n,e=Nn,t=!1,i=0,s=rt){let[r,a,o,l,c,u]=n,h=a-r,d=l-o,f=u-c;if(Math.min(h,d,f)<=0)return;t&&bn(n),!i&&Math.min(h,d,f)>1.1&&[Xe,Ze,Qi,Ti,_t].includes(e)&&(i=.17);let p=[h,f,d,i].join("/"),_=Yh.get(p);_||(_=i?new ji(h,f,d,i<.35?1:3,i):new oi(h,f,d).toNonIndexed(),Yh.set(p,_));let g=new jt().copy(_);if(e===Xe&&Math.min(h,d)<=2.1&&Math.max(h,d)>13&&f>10){let m=g.attributes.position,y=g.attributes.uv;for(let v=0;v<m.count;v++)y.setXY(v,h<d?m.getZ(v):m.getX(v),m.getY(v));let M=new mn(new Float32Array(m.count*3),3);for(let v=0;v<m.count;v++)M.setXYZ(v,Math.max(h,d)/2,f/2,0);g.setAttribute("doorHalf",M),e=Fo}if(e===Ze||e===Qi){let m=g.attributes.uv;for(let y=0;y<m.count;y++)m.setXY(y,m.getX(y)*Math.max(h,d)/95,m.getY(y)*Math.max(f,Math.min(h,d))/95)}if(!e.transparent){let m=s.id+"_"+e.id;Ui.has(m)||Ui.set(m,[s,e,[]]),Ui.get(m)[2].push(g.translate(-(r+a)/2,(c+u)/2,-(o+l)/2));return}return mi(g,e,(r+a)/2,(o+l)/2,(c+u)/2,s)}function Ie(n,e,t,i,s,r,a=rt,o=i){return mi(new Qr(o,i,s,32),r,n,e,t+s/2,a)}function Ur(n,e,t,i,s,r,a,o=rt){let l=mi(new Dl(1,20,12),a,n,e,t,o);return l.scale.set(i,s,r),l}var Tp=new Map;function Fr(n,e,t,i,s){if(!Tp.has(n)){let l=document.createElement("canvas");l.width=2048,l.height=2048;let c=l.getContext("2d"),u=n?256:512,h=n?256:1024;c.scale(2,2);for(let d=0;d<1024;d+=u)for(let f=0;f<1024;f+=h)c.fillStyle=n?"#eee8d9":"#d8d0bf",c.fillRect(d,f,u,h),c.strokeStyle=n?"#c7bfb1":"#b6ae9f",c.lineWidth=n?2.56:1.7,c.strokeRect(d,f,u,h);if(n)for(let d=0;d<=1024;d+=u)for(let f=0;f<=1024;f+=h)c.save(),c.translate(d,f),c.rotate(je/4),c.fillStyle="#879e80",c.fillRect(-13.58,-13.58,27.16,27.16),c.restore();Tp.set(n,new $r(l))}let r=Tp.get(n).clone();r.wrapS=r.wrapT=ki,r.repeat.set((t-e)/(n?80:120),(s-i)/(n?80:120)),r.offset.set(-t/(n?80:120),i/(n?80:120)),r.colorSpace=$t,r.anisotropy=Be.capabilities.getMaxAnisotropy();let a=Fe(16777215,r,.56);Cn(a,"marble_01",105,.23,.08,.47,"floor");let o=new In(t-e,s-i,i===(ui.a0+ui.a1)/2?260:1,i===(ui.a0+ui.a1)/2?73:1);if(i===(ui.a0+ui.a1)/2){let l=o.attributes.position;for(let c=0;c<l.count;c++){let u=Math.max(Math.abs((t+e)/2-l.getX(c)-126),Math.abs((i+s)/2+l.getY(c)-755));l.setZ(c,Math.min(0,(u-55)*.01))}o.computeVertexNormals()}mi(o,a,(e+t)/2,(i+s)/2,0,Gt,!1).rotation.x=-je/2}Fr(!0,-1,376,-1,Math.floor((hi.a0+hi.a1)/2));Fr(!0,-1,(bs.a0+bs.a1)/2,Math.floor((hi.a0+hi.a1)/2),(ui.a0+ui.a1)/2);Fr(!1,376,879,-52,Math.floor((hi.a0+hi.a1)/2));Fr(!1,(bs.a0+bs.a1)/2,519,Math.floor((hi.a0+hi.a1)/2),(ui.a0+ui.a1)/2);Fr(!1,0,519,(ui.a0+ui.a1)/2,834);Fr(!1,0,879,834,1150);Fr(!1,0,309+Tt,1150,1254);Fr(!1,497.5+ie,879,1150,1254);for(let[n,e,t,i,s]of Dt.steps)I([n,e,t,i,-65,s],Ti);var kb=Object.assign(Fe(15986400),{transparent:!0,opacity:.78}),Kh={},ti=new wt,Lo=new wt;Gt.add(ti,Lo);ti.renderOrder=-1;function o1(n=!1){let e=3.9285714285714284,t=383.5-4*e,i=493.5+2*e,s=[],r=new Qn({defines:n?{STATIC_PROBE:1}:{},uniforms:{oakMap:{value:Bh("oak_veneer_01","map")},relief:{value:Bh("oak_veneer_01","normal")},polish:{value:Bh("oak_veneer_01","rough")},day:ys.uniforms.dayMix,spotPower:Hp,tint:{value:n?new P(.245,.154,.092):new P(.181,.114,.073)}},vertexShader:`attribute float shade; varying float gain; varying vec2 grain; varying vec3 pos;
   void main(){gain=shade; grain=uv; pos=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D oakMap,relief,polish;
   uniform float day,spotPower;uniform vec3 tint;
   varying float gain; varying vec2 grain;varying vec3 pos;
   void main(){
    float x=-pos.x,h=256.-pos.y;
    float width=fwidth(x);
    #ifdef STATIC_PROBE
    float ray=min(abs(x-415.4),abs(x-514.2));
    float cone=spotPower*(1.-smoothstep(.18,.57,length(vec2(ray,177.+pos.z))/max(1.,h)))*exp(-h*.008);
    #else
    float y=-pos.z;
    bool side=x<366. && y<153.;
    // Salon ray\u0131 (415,4 ve 514,2 / 177), mutfak ray\u0131 (346 / 116,5).
    float radius=1./max(1.,h*.42);
    vec2 offset=side?vec2(y-116.5,x-346.):vec2(x-415.4,y-177.);
    float fall=exp(-dot(offset,offset)*radius*radius);
    if(side){
     offset=vec2(y-24.,x-305.);
     fall+=.58*exp(-dot(offset,offset)*radius*radius);
    }else{
     offset.x-=98.8;
     fall+=exp(-dot(offset,offset)*radius*radius);
    }
    float cone=(side?1.:spotPower)*fall*exp(-h*.010);
    #endif
    float fiber=texture2D(oakMap,grain).g;
    vec2 n=texture2D(relief,grain).xy-.5;
    float satin=1.-texture2D(polish,grain).g;
    float profile=mix(gain,.84,smoothstep(.52,1.45,width));
    vec3 wood=tint*clamp(1.+(fiber-.495)*2.65+.56*n.x+.24*n.y,.48,1.58);
    wood*=profile*(.78+.22*smoothstep(0.,35.,pos.y))*(.85+.15*smoothstep(0.,12.,h));
    wood*=mix(vec3(.55,.545,.52),vec3(1.),day);
    wood*=1.+vec3(1.49,1.21,.87)*cone;
    wood+=vec3(.026,.021,.016)*satin*(.3+cone)*profile;
    #ifndef STATIC_PROBE
    if(side) wood*=.94;
    else if(pos.y>186.){
     vec2 gap=max(abs(vec2(x-438.5,pos.y-227.6))-vec2(54.5,16.35),vec2(0.));
     wood*=1.-.49*exp(-length(gap*vec2(.41,.27)));
    }
    if(x>502.8||y<.12) wood*=.38+.62*smoothstep(.21,.30,y<.12?366.-x:y-153.);
    #endif
    gl_FragColor=vec4(wood,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});function a(_,g,m,y,M,v=0){let b=_.attributes.position,T=_.attributes.uv,x=[];for(let S=0;S<b.count;S++)T.setXY(S,v+(b.getX(S)+.5*b.getZ(S)-g)/124,(m+b.getY(S))/265+v*.61),x.push(M*(1-.26*Math.abs(_.attributes.normal.getX(S))));_.setAttribute("shade",new dt(x,1)),s.push(_.translate(-g,m,-y))}function o(_,g,m,y,M,v,b=0){let T=b?new ji(g-_,y-m,M,1,b):new oi(g-_,y-m,M).toNonIndexed();a(T,(_+g)/2,(m+y)/2,153+M/2,v)}function l(_,g,m,y=0){let M=t+_*e,v=(_+y)*.618034%1,b=[[0,1.92,.51],[.31,1.92,.54],[.41,2.13,.63],[.47,2.49,.75],[.57,2.68,.93],[.78,2.77,1.08],[1.18,2.8,1.04]],T=b.concat([...b].reverse().map(([D,F,C])=>[e-D,F,C*.9])),x=[],S=[],L=[];function E(D,F){let[C,B,V]=T[D];x.push(-M-C,F,-153-B),S.push(v-C/118,F/268+v*.67),L.push(V*(1+.022*Math.cos(_*4)))}for(let D=1;D<T.length;D++){E(D-1,g),E(D,g),E(D,m),E(D-1,g),E(D,m),E(D-1,m);for(let F of[g,m]){let[C]=T[D-1],[B]=T[D],V=G=>{x.push(-M-G,F,-154.6),S.push(v-G/118,F/268+v*.67),L.push(.58)};F===g?(V(C),V(B),E(D,F),V(C),E(D,F),E(D-1,F)):(V(C),E(D,F),V(B),V(C),E(D-1,F),E(D,F))}}let k=new jt;for(let[D,F,C]of[["position",x,3],["uv",S,2],["shade",L,1]])k.setAttribute(D,new dt(F,C));k.computeVertexNormals(),s.push(k)}o(366,503,0,5.5,1.62,.61),o(366,503,255.1,256,.88,.36);let c=t-366,u=c+2.8;n?o(366,t,5.5,255.1,2.8,.67,.15):(a(new ji(u,249.6,u,2,.19),(363.2+t)/2,130.3,(153-c+155.8)/2,.88),o(363.2,366,0,5.5,1.62,.61),o(363.2,366,255.1,256,.88,.36)),o(i,503,5.5,255.1,2.8,.67,.15);let h=201,d=383.5-e,f=493.5+e;if(n){for(let _=0;_<34;_++){let g=t+(_+.5)*e;l(_,5.5,g<d||g>f?255.1:h)}o(t,i,5.5,h,1.88,.54),o(t,d,h,255.1,1.88,.54),o(f,i,h,255.1,1.88,.54),o(d,f,h,211,1.92,.92),o(d,f,245.5,255.1,1.92,.92),o(d,383.5,211,245.5,1.92,.92),o(493.5,f,211,245.5,1.92,.92)}else{for(let m=0;m<34;m++){let y=t+(m+.5)*e;y<383.5||y>493.5?l(m,5.5,255.1):(l(m,5.5,211.9),l(m,245.5,255.1))}o(t,i,5.5,211.9,1.88,.54),o(t,383.5,211.9,255.1,1.88,.54),o(493.5,i,211.9,255.1,1.88,.54),o(383.5,493.5,245.5,255.1,1.88,.54)}if(!n){let _=s.length,g=153-c-38*e,m=t-g,y=t+38*e;o(m,y,0,5.5,1.62,.61),o(m,y,255.1,256,.88,.36),o(m,t,5.5,255.1,2.8,.67,.15);for(let M=0;M<38;M++)l(M,5.5,255.1,41);o(t,y,5.5,255.1,1.88,.54);for(let M of s.slice(_))M.rotateY(-je/2).translate(-519,0,m)}let p=mi(nc(s),r,0,0,0,ti);return p.userData.detail="L01",p}var Kg=o1();Lo.visible=!1;for(let n of Dt.walls){let g=function(m,y){if(!(y<=m)){if(p(m,y,u,h,0,d,Nn,!0),ed.push(f(m,y,u,h,0,d)),e==="BK"){for(let[M,v,b,T]of[[0,7,_t,.025],[7,7.5,bt,.04]])I(f(m,y,u-T,h+T,M,v),b,!1,0,Lo),I(f(m,0,u-T,h+T,M,v),b,!1,0,ti),I(f(0,y,u+.05,h+T,M,v),b,!1,0,ti);return}if(e==="G2"&&m===391){for(let[M,v,b,T]of[[0,7,_t,.025],[7,7.5,bt,.04]])I([366,391,152.9,153+T,M,v],b,!1,0,Lo),I(f(m,y,u-T,h+T,M,v),b,!1,0,Lo),I(f(m,y,u-T,h-.05,M,v),b,!1,0,ti);return}p(m,y,u-.025,h+.025,0,7,_t),p(m,y,u-.04,h+.04,7,7.5,bt)}},{id:e,axis:t,r0:i,r1:s,a0:r,a1:a,ops:o}=n,l=/^D\d/.test(e),c=l?Dt.siva:0,u=r-c,h=a+c,d=n.h||ni,f=(m,y,M,v,b,T)=>t==="x"?[m,y,M,v,b,T]:[M,v,m,y,b,T],p=(m,y,M,v,b,T,x,S=!1)=>{let L={D6:[[1128,1153,499,516,0,ni]],K:[[378,408,1235,1243,89,119],[378,408,1235,1243,126,156]],D2:[[1052,1110,300.5+Tt,309+Tt,0,116]],D4:[[150,230,806+Se,811.5+Se,20,80]],M_D:[[714,772,499,507,221.5,257.5]]};function E(k,D,F,C,B,V,G){if(D<=k||C<=F||V<=B)return;let ee=L[e]?.[G];if(!ee)return I(f(k,D,F,C,B,V),x,S);let[z,q,Z,oe,xe,X]=ee;if(z>=D||q<=k||Z>=C||oe<=F||xe>=V||X<=B)return E(k,D,F,C,B,V,G+1);z=Math.max(z,k),q=Math.min(q,D),Z=Math.max(Z,F),oe=Math.min(oe,C),xe=Math.max(xe,B),X=Math.min(X,V),E(k,z,F,C,B,V,G+1),E(q,D,F,C,B,V,G+1),E(z,q,F,Z,B,V,G+1),E(z,q,oe,C,B,V,G+1),E(z,q,Z,oe,B,xe,G+1),E(z,q,Z,oe,X,V,G+1)}E(m,y,M,v,b,T,0)};Kh[e]=[i,s,r,a];let _=i;if(e==="D4"){let m=Dt.cols.find(y=>y.id==="K3");h>m.y1&&(p(0,i,m.y1,h,0,d,Nn,!0),p(0,i,h,h+.04,0,7.5,_t))}if(e==="D1"){let m=Dt.walls.find(y=>y.id==="D2");p(m.a0-Dt.siva,i,u,m.r0,0,d,Nn),p(m.a0-Dt.siva,i,u-.025,u,0,7,_t),p(m.a0-Dt.siva,i,u-.04,u,7,7.5,bt)}for(let m of o.sort((y,M)=>y.r0-M.r0)){let{id:y,r0:M,r1:v,head:b,sill:T}=m,x=(u+h)/2;if(Kh[y]=[M,v,T,b],g(_,M),_=v,p(M,v,u,h,b,d,Nn),p(M,v,u,h,0,T,Nn,!0),l){for(let k of[M,v-2])p(k,k+2,u-.6,h+.6,0,b,_t,!0);p(M,v,u-.7,h+.7,b-2,b,_t);let E=(v-M-m.net)/2;for(let k of[M,v-E])p(k,k+E,u+2,h-2,0,b-2,_t,!0);if(m.park){let[k,D]=m.park,F=y==="\xC7ocuk"?u-5:h+1;p(k,D,F,F+4,0,b-2,_t,!0),p(Math.min(k,M),Math.max(D,v),F-1,F+5,208,211,_t);let C=k<M?D-8:k+6;p(C,C+3,F-.2,F+4.2,90,104,Je),p(C+.4,C+2.6,F-.26,F+4.26,90.5,103.5,bt)}else I([M+3,M+7,h,h+80,0,b-2],_t,!0),I([M+2,M+14,h+62,h+74,98,100],Je,!1,.8),I([M+7,M+8,h+70,h+75,96,101],Je,!1,.7);continue}if(y==="DKAPI"||y==="MDIS"){p(M,v,x-4,x+4,T,b,y==="DKAPI"?_t:bt,!0),p(M,v,u,h,Math.max(T,0),b,_t,!0),p(M+2,v-2,u-1,u,T+2,b-2,Ti),p(M+7,M+21,u-6,u,98,100,Je);continue}let S=(M+v)/2,L=y==="P2";L&&(p(S+4,v-4,x,x+1,4,b-4,hc,!0),M=S);for(let E of[M,v-4,...!L&&v-M>100?[S-2]:[]])p(E,E+4,x-4,x+4,T,b,bt);for(let E of[T,b-4])p(M+4,v-4,x-4,x+4,E,E+4,bt);if(L||(p(M,v,x,x+1,T,b,hc),p(M-1,v+1,u-2,h+2,T-2,T,Ti)),y==="P5"){let E=(T+b)/2;p(M+4,v-4,x-3,x+.4,E-.5,E+3.5,bt);for(let k of[M+4,v-7])p(k,k+3,x+1.2,x+4.6,T+4,E+2.5,bt);for(let k of[T+4,E-1.5])p(M+4,v-4,x+1.2,x+4.6,k,k+4,bt);for(let k of[(M+v)/2-14,(M+v)/2+8])p(k,k+6,x+4.6,x+5.8,T+5.2,T+6.4,Je)}if(["P8","YP2"].includes(y)&&p(M,v,x+1,x+1.1,T,b,kb),["P4","P5"].includes(y)){let E=y==="P7"?u-4:h+3;I(f(M,v,E,E+1,b-32,b+9),Qi,!1,0,xt),I(f(M,v,E-1,E+2,b-33,b-32),_t,!1,0,xt),I(f(M+2,M+2.3,E+1,E+1.4,b-78,b),_t,!1,0,xt)}}if(g(_,s),e.startsWith("PR")){p(i,s,u+6,h-6,60,ni,hc);for(let m=i;m<s;m+=91)p(m,m+3,u+5,h-5,60,ni,bt);p(i,s,u+5,h-5,60,64,bt),p(i,s,u+4,u+5,184,ni,Qi)}}for(let{id:n,x0:e,x1:t,y0:i,y1:s}of Dt.cols)Kh[n]=[e,t,i,s],I([e,t,i,s,0,ni],Nn,!0),ed.push([e,t,i,s]);I([-19,882,-70,1254,ni,ni+5],Nn,!1,0,Xn);var Pb=Wo.slice();rt=xt;function l1(n,e,t,i,s){for(let r of[n,e-2.5])I([r,r+2.5,t,t+1.2,i,s],_t);for(let r of[i,s-2.5])I([n,e,t,t+1.2,r,r+2.5],_t)}l1(538,782,526.7,57,209);for(let n of[[571,621],[631,776],[786,835]])l1(...n,833.6,35,211);for(let n of[565,795]){let e=n===565?680:825;for(let t of[n,e])I([498.7,500,t,t+2.5,23,211],_t);for(let t of[23,209])I([498.7,500,n,e,t,t+2.5],_t)}var dc=Fe(2503464);function ts(n,e,t="s",i=Xe,s=1){let[r,a,o,l,c,u]=n;I(n,dc,!0);for(let h=0;h<s;h++)for(let d=0;d<e;d++){let f=d/e,p=(d+1)/e,_=c+(u-c)*h/s+.14,g=c+(u-c)*(h+1)/s-.14;I(t==="s"||t==="n"?[r+(a-r)*f+.14,r+(a-r)*p-.14,t==="s"?o-2:l,t==="s"?o:l+2,_,g]:[t==="e"?r-2:a,t==="e"?r:a+2,o+(l-o)*f+.14,o+(l-o)*p-.14,_,g],i,!1,.17)}}function Yp(n,e,t,i){I([n,e,t,i,.1,1.5],Qi,!1,.7);for(let s of[n+4,e-5])I([s,s+1,t+3,i-3,1.5,1.6],Ti)}function wa(n,e,t,i,s){let r=new Hs(16758122,i,s,2);return r.position.set(-n,t,-e),Gt.add(r),r}Yp(527,776,311,480);Yp(578,834,874,1105);Yp(47,216,1026,1149);var Sc=new wt,td=new wt;xt.add(Sc);Gt.add(td);td.visible=!1;for(let n of[18,40])I([560,760,490,528,n,n+3],Ze,!0,0,n===40?Sc:xt);for(let n of[560,644,757])I([n,n+3,490,528,21,40],Ze);I([600,720,371,431,36,42],Ze,!0,3);for(let n of[620,700])Ie(n,401,1,11,35,Ze);for(let n of[595,811])ts([n-21,n+21,836,872,0,51],1,"n",Ze,2),Ie(n,838,133,2.5,40,Xp),Ur(n,838,153,5,5,5,Je),wa(n,848,152,390,82);for(let n of[674,730])I([n-21,n+21,834,837,134,179],Ze),I([n-19,n+19,837,838,136,177],_t),I([n-15,n+15,838,838.2,141,172],Rb);ts([515+Fi,558+Fi,1028,1124,0,82],1,"w",Xe,5);I([515+Fi,560+Fi,1028,1124,82,85],Ze);for(let[n,e,t]of[[516+Fi,Xp,37],[517+Fi,Wp,36]]){I([n,n+1,1076-t,1076+t,99,153],e);let i=Ie(n+.5,1076,152.5,t,1,e);i.rotation.z=je/2}wa(535+Fi,1076,145,480,96);var c1=[],Oo=Cn(Fe(9020807),"duvar",48,.093,.079,.48),Ib=Oo.onBeforeCompile.bind(Oo);Oo.onBeforeCompile=(n,e)=>{Ib(n,e),n.vertexShader=`varying vec2 faceUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
faceUV=uv;`),n.fragmentShader=`varying vec2 faceUV;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
 vec2 edgeDist=abs(faceUV);
 vec2 footprint=max(fwidth(faceUV),vec2(.0001));
 vec2 seamCoverage=clamp((.19+.94*footprint-edgeDist)/footprint,vec2(0.),min(vec2(1.),.38/footprint+.44));
 float edge=min(edgeDist.x,edgeDist.y);
 outgoingLight*=1.-.56*max(seamCoverage.x,seamCoverage.y);
 outgoingLight+=vec3(.07,.061,.05)*exp(-abs(edge-.23)*14.);
 #include <opaque_fragment>`)};Oo.customProgramCacheKey=()=>"lake-3mm";function nd(n,e,t,i,s,r,a=rt){let o=n==="w",l=o?[e-2,e,t+.15,i-.15,s+.15,r-.15]:[t+.15,i-.15,e,e+2,s+.15,r-.15];I(l,Xe,!1,.14,a),c1.push([n,e,t+.15,i-.15,s+.15,r-.15]);let c=new In(i-t,r-s,2,2),u=c.attributes.uv,h=(i-t)/2,d=(r-s)/2;for(let p=0;p<u.count;p++)u.setXY(p,h-Math.abs(c.attributes.position.getX(p)),d-Math.abs(c.attributes.position.getY(p)));o&&c.rotateY(-je/2),c.translate(o?-e-.06:-(t+i)/2,(s+r)/2,o?-(t+i)/2:-e+.06);let f=mi(c,Oo,0,0,0,a,!1);f.raycast=()=>{}}function Or(n,e,t="s",i=null,s=null){let[r,a,o,l,c,u]=n,h=t==="w";bn(n);let d=n.slice();o===589+re&&(d[2]=587+re),I(d,Xe);let f=i??(h?o:r),p=s??(h?l:a);for(let _=0;_<e;_++)nd(t,h?a+2:o===589+re?585+re:o-2,f+(p-f)*_/e,f+(p-f)*(_+1)/e,c,u)}Or([0,31,493,558,160.3,269],1,"w");Or([0,31,558,572.3,160.3,269],1,"w");Or([0,31,647+re,680+re,146,269],1,"w");Or([31,115,650+re,680+re,146,269],2,"s",33,115);Or([195,292,589+re,680+re,198,269],2,"s",195,292);I([8,66,496,556,69.5,84.3],ut);I([0,7,212.2,679+re,10,87.95],Ti);var es=([n,e,t])=>new P(-n,t,-e),Ma=new wt,zh=!1,ba,Co=!1;xt.add(Ma);function nr(n,e,t=rt){zh&&(t=Ma),n.index&&(n=n.toNonIndexed());let i=t.id+"_"+e.id;Ui.has(i)||Ui.set(i,[t,e,[]]),Ui.get(i)[2].push(n)}function Oi(n,e,t,i=!1){let s=new lo(n.map(es),i,"centripetal");nr(new Ul(s,Math.max(8,n.length*3),e,8,i),t)}function Ye(n,e,t,i,s){let r=es(n),a=es(e),o=r.clone().lerp(a,.5),l=a.clone().sub(r),c=new Qr(i,t,l.length(),t>=12?64:14);c.applyQuaternion(new jn().setFromUnitVectors(new P(0,1,0),l.normalize())),nr(c.translate(...o.toArray()),s)}function Sa(n,e,t,i,s,r,a,o=0,l=0,c=.24){let u=[];for(let f=0;f<60;f++){let p=f*je/30,_=Math.sign(Math.cos(p))*Math.pow(Math.abs(Math.cos(p)),.32),g=Math.sign(Math.sin(p))*Math.pow(Math.abs(Math.sin(p)),.32),m=new P(.5*i*_,.5*r*g,0).applyAxisAngle(new P(1,0,0),l).applyAxisAngle(new P(0,1,0),o);u.push([n-m.x,e-m.z,t+m.y])}Oi(u.map(([f,p,_])=>[n+(f-n)*.967,p,t+(_-t)*.969]),.14,a,!0);let h=new ji(i,r,s,5,Math.min(i,r,s)*c),d=h.attributes.position;for(let f=0;f<d.count;f++){let p=d.getX(f),_=d.getY(f),g=d.getZ(f),m=p*2/i,y=_*2/r,M=g*2/s,v=Math.sin(14*m+1.8*Math.sin(4*y))*Math.sin(11*y+2*m)*.19,b=.93*Math.pow(Math.abs(m),4)*Math.sin(19*y+2*m)+.37*Math.pow(Math.abs(y),5)*Math.sin(22*m);d.setXYZ(f,p*(1+.025*(1-y*y)),_+.52*(1-m*m)*(1-M*M)+v,g+(2.9*(1-m*m)*(1-y*y)+v+b+.32*Math.sin(23*m+4*y)*Math.pow(Math.abs(y),3))*M)}h.computeVertexNormals(),h.rotateX(l),h.rotateY(o),h.translate(-n,t,-e),mi(h,a,0,0,0).userData.detail="Yastik"}var kA=Fe(12890001),u1=Cn(Fe(14796708),"rough_linen",21,1.04,.51,.83),ac=Fe(4800051,null,.33,.73);function Lb(n,e,t){let i=Math.cos(t*je/2),s=Math.sin(t*je/2),r=(l,c,u)=>[n+i*l+s*c,e-s*l+i*c,u];for(let l of[-1,1])for(let c of[-1,1]){let u=r(l*16,c*15,.55),h=r(l*12.8,c*11.8,59.8);Ye(u,h,.74,1.14,ac),Ye(r(l*16,c*15,0),r(l*15.9,c*14.9,2.4),.85,.84,Bi)}for(let l of[-1,1])Ye(r(l*14.8,-13.9,21),r(l*14.8,13.9,21),.63,.63,ac),Oi([r(l*12.8,-11.8,58),r(l*14,-15,63),r(l*14,-16,77)],.95,ac);Ye(r(-14.8,13.9,21),r(14.8,13.9,21),.94,.94,Bi),Ye(r(-14.8,-13.9,21),r(14.8,-13.9,21),.61,.61,ac),nr(new Qr(14.5,14,1.6,40).translate(-n,58.9,-e),ac);let a=new ji(38,6.7,36,5,3.2),o=new ji(38,17,4.6,6,2.2);for(let[l,c]of[[a,0],[o,1]]){let u=l.attributes.position;for(let h=0;h<u.count;h++){let d=u.getX(h),f=u.getY(h),p=u.getZ(h),_=d/19,g=c?r(d,Math.max(-19,p-17.2+6.1*_*_-.085*f),79+f+1.6*(1-_*_)):r(d*(1-.09*(p/18)**2),p*(1-.15*_*_),62.6+f-.68*(1-_*_)*(1-(p/18)**2));u.setXYZ(h,...es(g).toArray())}l.computeVertexNormals(),nr(l,u1)}bn([n-19,n+19,e-19,e+19,0,64])}var Db={},Nb=n=>Db[n]??=new Promise((e,t)=>{let i=document.createElement("script");i.src="../veri/kitaplik/"+n+".js",i.onerror=()=>t(Error(n)),i.onload=()=>new Ph().parse((Uint8Array.fromBase64?Uint8Array.fromBase64(window.__KIT[n]):Uint8Array.from(atob(window.__KIT[n]),s=>s.charCodeAt(0))).buffer,"",s=>e(s.scene),t),document.head.append(i)});function Tc(n){let e=new un({color:n,sheen:.45,sheenColor:13941649,sheenRoughness:.78});Cn(e,"rough_linen",39,1.52,.66,.91);let t=e.onBeforeCompile.bind(e);return e.onBeforeCompile=(i,s)=>{t(i,s),i.uniforms.dayCloth=ys.uniforms.dayMix,i.fragmentShader="uniform float dayCloth;"+i.fragmentShader.replace("#include <opaque_fragment>",`
float facingUp=clamp(inverseTransformDirection(normalize(vNormal),viewMatrix).y,0.,1.);
outgoingLight*=mix(1.,.74+.39*facingUp,dayCloth);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"woven-pile",e}var Bo=Tc(14470067),ns=Tc(8491630),kr=Tc(13482910);async function Kp(n,e,t=0,i=null,s=rt,r=!0){let a=(await Nb(n)).clone(),[o,l,c,u,h,d]=e;a.rotation.y=t;let f=new on().setFromObject(a),p=f.getSize(new P),_=new wt;_.add(a),_.scale.set((l-o)/p.x,(d-h)/p.y,(u-c)/p.z);let g=f.getCenter(new P).multiply(_.scale);_.position.set(-(o+l)/2,(h+d)/2,-(c+u)/2).sub(g),s.add(_),a.traverse(m=>{if(!m.isMesh)return;let y=m.material;if(i&&y.color&&y.metalness<.4&&!y.transparent)m.material=i;else if(/^klima/.test(n))m.material=y.color.getHSL({}).l>.25?_t:ut;else if(/^yatak/.test(n)&&y.color&&y.metalness<.3){let M=y.color.getHSL({});m.material=/blue pillow|body bed|^body/.test(y.name)?ns:/blanket|shawl/.test(y.name)?kr:Bo}m.castShadow=!y.transparent,m.receiveShadow=!0}),s===rr&&a.traverse(m=>{if(m.isMesh){m.material=m.material.clone(),m.material.colorWrite=m.material.depthWrite=!0;let y=m.material;y.emissive?.setRGB(0,0,0),y.transparent=!1,y.opacity=1,y.alphaTest=.46,y.side=Dn,y.userData.treeBase=y.color.clone(),m.castShadow=!0,/fruit/i.test(y.name)&&(m.visible=!1)}}),r&&bn(e)}var id=[];for(let{m:n,cb:e,r:t}of Dt.models){if(!/^(kanepe|yatak|camasir_bosch|firin|evye|ocak|kettle|kahve_makinesi|robot)/.test(n))continue;let i=null;if(!/^(evye|ocak)/.test(n)&&(n.startsWith("kanepe")&&(n="kanepe_wowin",e=[522,750,211.2,305.2,1,96],i=Bo),!n.startsWith("yatak_tek"))){if(n.startsWith("robot")){if(e[0]<100)continue;e=[241.5,276.5,699+j,734+j,0,10]}if(n==="kahve_makinesi"&&(e=[15,42,148.1,176.1,91,124],t=je),n==="kettle"&&(e=[17,39,121.1,141.1,91,117],t=je),n.startsWith("firin")&&(e=[12.2,67,496.3,555.7,10,69.5]),n.startsWith("camasir")&&(e=e[4]===0?[7.1,66.9,748+Se,807+Se,0,84.5]:[7.1,66.9,745.7+Se,807+Se,95,179.2]),n.startsWith("camasir")){let[s,r,a,o,l,c]=e;bn(e),I([s,r-1.7,a,o,l,c],_t,!1,1.1);let u=Fe(4608086,null,.22,.32),h=(a+o)/2;for(let[d,f,p]of[[23,1.4,Je],[21.8,1.1,ut],[19,.8,u],[16,.55,Je],[14,.35,u]])Ye([r-f,h,l+39],[r-f-.45,h,l+39],d,d,p);Ur(r-.3,h,l+39,.3,13,13,Object.assign(Fe(7574172,null,.08,.69),{transparent:!0,opacity:.48}));for(let d=0;d<24;d++){let f=d*je/12;Ye([r-.33,h+11*Math.cos(f),l+39+11*Math.sin(f)],[r-.39,h+11*Math.cos(f),l+39+11*Math.sin(f)],.62,.62,Je)}Ye([r-.32,h,l+39],[r-.4,h,l+39],7,7,Je),I([r-2,r-.15,a+1,o-1,c-15,c-.5],_t,!1,.55),I([r-.15,r-.01,a+5,a+23,c-12,c-4],ut),Ye([r,h,c-8],[r-1,h,c-8],4,4,Je);continue}id.push(Kp(n,e,t+je/2,i))}}I([-2500,2600,-1700,2750,-75,-57],Cn(Fe(11048041),"grass_path_2",260,1.55,.38,.86),!1,0,rr);for(let n of[[-370,-350,-420,1610],[1190,1210,-420,1610],[-370,1190,-420,-400],[-370,1190,1590,1610]])I([...n,-57,112],Cn(Fe(13811362),"plastered_wall",175,1.35,.31,.87),!1,0,rr);for(let n=0;n<3;n++)Sa(563+n*70,236,74,62,22,42,Bo,0,.015,.45);for(let n of[555,706])Sa(n,254,72,42,14,40,ns,n===555?.19:-.18,-.26,.43);I([615,788,836,848,54,116],ns,!1,5);for(let n of[666,743])Sa(n,880,76,42,21,30,ns,.06,-.13,.42);var sd=new Vs().load(Rn?"pbr/citrus2048.jpg":"pbr/citrus8192.jpg",()=>It=!0);sd.colorSpace=$t;sd.mapping=xo;Gt.background=sd;Gt.backgroundIntensity=1.35;var Ub=[[-199,205],[-248,440],[-218,682],[-180,1030],[125,-223],[385,-262],[659,-249],[1093,350],[1053,986],[230,1442],[472,1508]].map(([n,e])=>[n<0?-505:n>860?1345:n,e<0?-555:e>1235?1745:e]);for(let[n,e]of Ub){id.push(Kp("bitki_zeytin",[n-109,n+109,e-109,e+109,-62,363],Xh()*je,null,rr,!1));for(let t=0;t<26;t++)Xh()}var Ac=new wt;Gt.add(Ac);Ac.visible=!1;for(let[n,e,t,i]of ed)I([n,e,t,i,ni+.5,ni+1],bt,!1,0,Ac);for(let n=0;n<178+11*47560;n++)Xh();for(let n of[79,93,106])Ie(n,649+re,88,6,13,_t),Ie(n,649+re,101,6,1,Ze);for(let n of[574,790])I([n,n+40,836,872,51,53],Ze);I([615,715,138,139,4,220],hc);for(let n of[615,711])I([n,n+4,135,139,0,224],bt);for(let n of[0,220])I([619,711,135,139,n,n+4],bt);var Ea=[];function qp(n,e,t,i,s,r,a){let o=new To(e,{color:a,textureWidth:Rn||tr?384:1024,textureHeight:Rn||tr?384:1024,multisample:Rn?0:4,clipBias:1e-4});if(n==="banyo"){let l=o.onBeforeRender;o.onBeforeRender=function(c,u,h,...d){if(h===bi){let f=Si.visible;Si.visible=!1,l.call(this,c,u,h,...d),Si.visible=f}},o.material.fragmentShader=o.material.fragmentShader.replace("blendOverlay( base.rgb, color )","base.rgb*.88")}n==="salon"&&(o.material.fragmentShader=o.material.fragmentShader.replace("blendOverlay( base.rgb, color )","vec3(.009,.012,.016)+.062*min(base.rgb,vec3(.78))")),o.position.set(-t,s,-i),o.rotation.y=r,o.name=n,Ea.push(o),xt.add(o)}var Xo=new Fs;Xo.moveTo(-36,0);Xo.lineTo(36,0);Xo.lineTo(36,54);Xo.absarc(0,54,36,0,je,!1);Xo.closePath();qp("ebeveyn",new Ll(Xo),518.25+Fi,1076,99,-je/2,12367528);qp("banyo",new In(65,75),481.5+ie,1080+lt,148,je/2,11184810);qp("salon",new In(144,82),660,520.55,121.5,0,4606025);var Bi=Fe(9530947,null,.34,.7),Yo=Fe(10847072),Ai=Fe(16776180,null,.26),fi=new $n({color:new Ue(3.8,2.07,.85),toneMapped:!1}),qg=[5661491,7569742,9740650].map(n=>{let e=Fe(n);return e.side=Dn,e});function Br(n,e,t,i=1){let s=[[0,0],[5,0],[5.3,.6],[5.3,1],[6.5,2],[7.1,5],[7.2,9],[6.7,11],[4.7,13],[4.7,14],[4,14],[4,12],[0,12]];nr(new Il(s.map(([a,o])=>new le(a*i,o*i)),48).translate(-n,t,-e),Ai);let r=(a,o,l)=>[n+i*o*Math.cos(a),e+i*o*Math.sin(a),t+i*l];for(let a=0;a<20;a++){let o=a*2.4,l=5+Xh()*8,c=34-1.2*l+a%3;Ye([n,e,t+i*12],r(o,l*.46,c-2),.19*i,.1*i,qg[0]);let u=new In(1,1,4,12),h=u.attributes.position;for(let d=0;d<h.count;d++){let f=h.getX(d)*2,p=h.getY(d)+.5,_=f*(.04+2.5*Math.sin(Math.PI*p)**.76),[g,m,y]=r(o,l*(.42+.87*p),c-2+4*p-7*p*p*(l/13)+1.7*Math.sin(Math.PI*p)+.36*Math.abs(_));h.setXYZ(d,-g+_*i*Math.sin(o),y,-m-_*i*Math.cos(o))}u.computeVertexNormals(),nr(u,qg[a%3])}}function wc(n,e,t=0,i){id.push(Kp(n,e,t,i))}var zi={L0:["Genel",fi.clone(),[]],SP:["Spot",fi.clone(),[]],TVL:["TV arkas\u0131",fi.clone(),[]]};function Zp(n,...e){let t=wa(...e);return t.userData.nominal=t.intensity,zi[n][2].push(t),t}zi.TVL[1].name="TVL";I([605,715,525.7,526.4,150,151],zi.TVL[1]);for(let n of[628,692])Zp("TVL",n,521,155,720,98);Zp("SP",813,392,244,1580,245);function Fb(n,e,t,i=17){Ie(n,e,t-4,i,4,Bi,Xn),Ie(n,e,t-5,i-1,1.7,n===658?zi.L0[1]:fi,Xn)}var h1=[[658,345,269],[223,352,269],[405,746,269],[79,752+(j+Se)/2,269],[207,752+(j+Se)/2,269],[400,1095,269],[146,1029+va/2,269],[684,1034,269],[505,41,269],[744,41,269]];for(let[n,e,t]of h1)Fb(n,e,t,n===79||n===207||e===41?10:17),n===658?Zp("L0",n,e,235,5100,385):wa(n,e,235,3600,330);var rd=[];function or(n,e,t,i,s,r){let a=e===i,o=t-n,l=i-e,c=s*20;r==="H"&&((d,f,p,_,g)=>I(a?[Math.min(n,t),Math.max(n,t),e+d-f,e+d+f,p,_]:[n+d-f,n+d+f,Math.min(e,i),Math.max(e,i),p,_],g,!1,0,Xn))(0,20,256,269,Nn);let h=Math.max(1,Math.round((Math.abs(o)+Math.abs(l))/106));for(let d=0;d<h;d++){let f=(d+.5)/h,p=n+o*f,_=e+l*f;r==="M"&&p===20&&(_=[72,243,333][d]),r==="M"&&_===20&&(_=24),r==="S"&&_===173&&(_=177),r==="S"&&p===840&&(p=836),!(r==="H"&&p>470&&Math.abs(_-743)<57)&&(rd.push([p,_,r]),Ie(p,_,255.76,4.7,.28,_t,Xn),Ie(p,_,255.71,3.8,.12,Je,Xn),Ie(p,_,255.66,3.25,.12,r==="S"?zi.SP[1]:fi,Xn))}}I([0,40,40,374.2,256,269],Nn,!1,0,Xn);I([326,366,40,193,256,269],Nn,!1,0,Xn);I([292,820,488,528,256,269],Nn,!1,0,Xn);or(20,40,20,374.2,1,"M");or(0,20,366,20,1,"M");or(346,40,346,193,-1,"M");or(366,173,860,173,1,"S");or(840,193,840,488,-1,"S");or(292,508,860,508,-1,"S");var jp=bs.a1+2,Np=hi.a1+22,Up=pc.a0-22;or(jp,Np,500,Np,1,"H");or(jp,Up,500,Up,-1,"H");for(let n of[jp+20,480])or(n,Np+20,n,Up-20,n===480?-1:1,"H");var Pr=Cn(Fe(14340031,null,.235),"Marble006",165,.8,.065,.27,"marble"),Gh=Cn(Fe(14340031,null,.225),"Marble006",165,.8,.055,.24,"island");I([182.5,302.5,293,488,90.6,93],Gh,!1,.42);I([187,298,297,484,89,90.6],Yo,!1,.48);bn([182.5,302.5,293,488,89,93]);for(let n of[293,484]){let e=n>400,t=e?458:293;for(let s of[182.5,273.5]){I([s,s+29,n,n+4,0,90.6],Gh,!1,.45),bn([s,s+29,n,n+4,0,89]);let r=s<200?s+26:s;I([r,r+3,t,t+30,0,90.45],Gh,!1,.34)}let i=e?458:320;I([211.5,273.5,i,i+3,0,89],Gh,!1,.48)}for(let n of[323,413])ts([212.5,242.5,n,n+45,8,89],1,"e",Xe,2);ts([212.5,242.5,368,413,8,63],1,"e",Xe,2);ts([212.5,242.5,368,413,77,89],1,"e");ts([242.5,272.5,323,368,8,89],1,"w",Xe,2);ts([242.5,272.5,413,458,8,89],1,"w",Xe,2);ts([242.5,272.5,368,413,8,48],1,"w");I([242.5,272.5,368,413,48,50],Ze);I([242.5,252,368,413,50,89],Ze);I([252,270,406,413,50,89],Ze);I([216,269,327,454,0,8],bt);for(let n of[[191,348,1],[191,432,1],[301,348,-1],[301,432,-1],[242.5,295,0],[242.5,486,2]])zh=n[2]===2,Lb(...n),zh&&(ba=Wo.at(-1)),zh=!1;Ie(245,400,93,11,4,Ze,xt,15);for(let n of[0,2,4])Ur(245+6*Math.cos(n),400+6*Math.sin(n),100,4,4,4,Fe(14320165));Br(243,370,93,1.1);I([195,196.5,620+re,679+re,8,197.98],Xe);I([115,196.5,625+re,678+re,0,8],bt);var ft=Fe(14144462,null,.26,.76),rn=new un({color:14868700,roughness:.14,metalness:.92,clearcoat:.36,clearcoatRoughness:.13}),$i=[];rn.envMapIntensity=1.35;ft.envMapIntensity=1.15;function Gi(n,e){let t=new wt;return xt.add(t),t.userData.detail=n,$i.push(i=>e(t,i)),t}function tt(n,e,t=Ze,i=.25){I(e,t,!1,i,n)}function Ir(n,e,t,i,s,r){let a=es([e,t,i]);return Gi(n,(o,l)=>{o.rotation[s]=r*l,o.position.copy(a).sub(a.clone().applyEuler(o.rotation))})}var gi=new un({color:5396058,metalness:.68,roughness:.34,clearcoat:.14}),Ra=new un({color:1317149,metalness:.42,roughness:.11,clearcoat:1});function lr(n,e,t,i,s,r,a=0,o="#f6f1e7"){let l=document.createElement("canvas");l.width=512,l.height=96;let c=l.getContext("2d");c.textAlign="center",c.fillStyle=o,c.font="bold 70px Arial",c.fillText(n,256,73,492);let u=new $r(l);u.colorSpace=$t;let h=mi(new In(e,t),new $n({map:u,transparent:!0,depthWrite:!1}),i,s,r,rt,!1);h.rotation.y=a}gi.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
float brush=.5+.5*sin(gl_FragCoord.y*1.71);
roughnessFactor+=.009*(brush-.5);`)};bn([198.85,289.65,585+re,649.7+re,0,177.5]);I([198.85,289.65,592+re,649.7+re,2,177.5],gi,!1,.74);I([199.15,289.35,590.8+re,592+re,4,176.7],ut);I([198.85,289.65,585+re,646+re,0,4],bt,!1,.28);for(let[n,e]of[[198.85,248.45],[249.05,289.65]]){I([n,e,585.16+re,591+re,4,177.5],gi,!1,.57);let t=n<241.75?e-2:n;I([t,t+2,585.12+re,585.5+re,64,127],ut,!1,.5);let i=n<241.75?t:t+1.78;I([i,i+.22,585.07+re,585.2+re,64,127],ft,!1,.1)}I([248.75,248.95,585.3+re,590+re,6,175],ut);lr("Haier",10,2.3,210.75,585.05+re,167);I([263.75,273.75,585.09+re,585.1+re,104,130],Ra,!1,.45);lr("\u221218\xB0",8,2,268.75,585.02+re,125,0,"#bedce7");lr("04\xB0",8,2,268.75,585.02+re,121);for(let n of[108,111,114])I([267.75,269.75,584.9+re,585.1+re,n,n+.13],Je);for(let n of[195,291])I([n,n+.98,586+re,591+re,178,198],gi,!1,.12);for(let n of[205,243,281])I([n,n+.65,590+re,591+re,178,198],ut);I([196,291,679+re,680+re,178,198],ut);I([195,196.5,591+re,619.99+re,178,198],Xe);I([291.85,291.97,591+re,680+re,178,198],Xe);for(let n of[178,197.4])I([196,291,585.6+re,586+re,n,n+.55],gi);for(let n=179.6;n<197;n+=2.2)I([196,291,586.3+re,590+re,n,n+.46],gi,!1,.17);var Ec=new wt,mc=new wt;xt.add(Ec);Gt.add(mc);Ec.attach(Ea.find(n=>n.name==="salon"));rt=Ec;I([587.455,732.545,520.7,523.27,79.93,163.07],Ra,!1,.38);I([654,666,520.6,521,79.54,80],ut,!1,.1);rt=xt;I([634,674,523.27,528,108,110],ut);for(let n of[640,670])I([n-1,n+1,523.3,527,95,108],ft);for(let n=0;n<2;n++){let e=Ir("S03",560,490,21,"x",1.42);Sc.add(e);let t=560+n*85;tt(e,[t+.2,t+(n?114.8:84.8),488.25,490,21,39.7],Ze,.32),tt(e,[t+41,t+59,488.05,488.28,38.1,38.6],Bi);for(let i of[t+9,t+90])Ye([i,491,21],[i+4,491,21],.8,.8,Je)}rt=mc;I([649.9,670.1,527.2,528,111.5,126.5],ft,!1,.35);I([651,669,527.05,527.22,112.4,125.6],bt);for(let n of[31,119])for(let e of[655,660,665,680])Ye([e,526.2,n],[e,528,n],e===680?1.85:1.53,e===680?1.85:1.53,ut),e===665?Ye([e,526,n],[e,526.2,n],.95,.95,rn):I([e-1,e+1,526,526.2,n-.52,n+.52],Je);for(let[n,e]of[[655,11231536],[660,2580608],[665,8290665],[680,3421491]]){let t=Fe(e);rt=td;let i=n===655?2.5:n===680?1.6:1.25;Ye([n,531,31],[n,531,119],i,i,t),rt=mc,Oi([[n,525.9,31],[n,521,30],[n+4,516,25],[685+(n-655)*.75,516,24]],.36,t),rt=Ec,Oi([[n,525.9,119],[n,524.8,120],[n+2,524.2,123],[n+5,523.29,123]],.34,t),rt=mc}rt=xt;I([682,713,500,516,21,24.9],Ra,!1,.65);I([686,687,499.95,500,22.6,23],fi);function Ob(n,e,t,i,s,r,a,o,l,c){for(let g of[[n,r[0],t,i],[r[1],e,t,i],[...r,t,a[0]],[...r,a[1],i]])I([...g,s-2,s],c,!1,.1);let[u,h]=r,[d,f]=a;for(let g of[[u-.5,u,d,f],[h,h+.5,d,f],[u,h,d-.5,d],[u,h,f,f+.5]])I([...g,s-o,s-2],l);I([u,h,d,f,s-o-1,s-o],l,!1,.45);let p=u+(h-u)*.4,_=(d+f)/2;Ie(p,_,s-o,4.6,.13,ut),Ie(p,_,s-o+.14,4.1,.3,ft);for(let g=0;g<12;g++){let m=g*je/6;Ie(p+3*Math.cos(m),_+3*Math.sin(m),s-o+.45,.31,.08,ut)}Ie(p,_,s-o+.5,1.1,.34,rn)}var Ca=Fe(3619388,null,.33,.58),d1=Fe(2565926,null,.44,.2);for(let n of[[7,13,212.2,619+re],[61,67,212.2,619+re],[13,61,212.2,275.2],[13,61,373.2,619+re]])I([...n,86,88],Pr);for(let n of[[12,24,274.2,374.2],[60,62,274.2,374.2],[24,60,274.2,300.2],[24,60,372.2,374.2]])I([...n,87.7,88.32],Ca,!1,.18);for(let n of[[23.55,24,300.2,372.2],[60,60.45,300.2,372.2],[24,60,299.75,300.2],[24,60,372.2,372.65]])I([...n,66,88.32],Ca);I([23.55,60.45,299.75,372.65,65.4,66],Ca,!1,.24);Ie(31.7,338.2,66,4.75,.15,ft);Ie(31.7,338.2,66.15,4.3,.18,gi);Oi([[31.7,338.2,66],[31.7,338.2,57]],1.8,_t);for(let n=0;n<12;n++)Ie(31.7+3.4*Math.sin(n*je/6),338.2+3.4*Math.cos(n*je/6),66.33,.35,.08,ut);I([14,60,276.2,299,88.32,88.55],d1,!1,.11);for(let n=18;n<=58;n+=3)for(let e=278.2;e<298.2;e+=3)Ye([n,e,88.54],[n,e,88.6],.28,.28,ut);for(let n of[23.9,59.4])I([n,n+.7,300.2,372.2,87.45,88.04],Je);var Jp=Gi("M02",(n,e)=>n.position.z=21*e);tt(Jp,[23.4,60.6,301.2,323.2,88.39,89.56],gi,.54);tt(Jp,[23.8,60.2,301.6,322.8,89.56,89.73],d1,.08);tt(Jp,[25,26.7,307.2,317.2,89.73,89.8],ut,.03);for(let n of[23.35,59.25])I([n,n+1.4,350.2,371.2,88.34,88.74],ft,!1,.18);for(let n of[350.2,370.8])I([24.75,59.25,n,n+.4,80,88.72],gi,!1,.19);for(let n=25;n<59;n+=1.3)Ye([n,350.2,80],[n,371.2,80],.36,.36,Je);for(let n of[24.75,58.85])I([n,n+.4,350.2,371.2,80,88.72],gi);for(let n=0;n<3;n++)Ur(32+9*n,358.2+3*(n%2),84.3,4,4,4,n===2?ns:Fe(12011301));I([12.1,23.5,300.2,374.1,88.32,91.8],Ca,!1,.36);I([23.48,23.7,310.2,328.2,90,90.6],ut);for(let n of[331.2,334.7,338.2,341.7,345.2])I([18,22.7,n-1.55,n+1.55,91.8,92.45],gi,!1,.27);I([13.3,17.4,319.2,330.2,91.8,91.93],ut,!1,.06);for(let n of[307.2,323.2,352.2])Ie(16,n,91.8,2.32,2.4,gi),Ie(16,n,94.2,2.17,.15,Je);Ie(18,367.8,91.8,4.9,.38,ut);for(let n=0;n<8;n++){let e=n*je/4;Ye([18,367.8,92.5],[18+4.35*Math.sin(e),367.8+4.35*Math.cos(e),93.65],.49,.33,ft)}Ie(18,367.8,92.18,1.2,1.6,rn);Ie(18,367.8,93.78,.6,.1,ut);Oi([[17,298.2,88.5],[17,298.2,109],[23,298.2,112],[29,298.2,105]],.59,rn);Ie(17,298.2,88.5,1.6,5,Ca);I([7,115,619+re,679+re,86,88],Pr);I([0,2,374.25,572.4,88,145.98],Pr);I([0,2,558,572.4,145.98,160.3],Pr);I([0,33,374.2,375.8,146,269],Xe);Ie(15,338.2,91.8,2.5,1.3,gi);Ie(15,338.2,93,1.64,16,Ca);Oi([[15,338.2,107],[15,338.2,119],[18,338.2,127],[24,338.2,129],[33,338.2,126],[35,338.2,120]],1.29,Ca);var $p=Gi("M03",(n,e)=>n.position.y=-10*e);Ie(35,338.2,108.4,1.87,12,ft,$p);Ie(35,338.2,108.2,1.67,.22,ut,$p);var Zg=Ie(35,338.2,120,.78,1,ut);$i.push(n=>{Zg.scale.y=1+10*n,Zg.position.y=120.5-5*n});tt($p,[36.75,37.28,337.55,338.85,110,115],bt);for(let n of[[7,65,212.2,619+re,8,86],[7,115,619+re,679+re,8,86]])bn(n);for(let[n,e]of[[212,386],[446,679+re]])I([7,61,n,e,0,10],bt);I([61,114,625+re,679+re,0,10],bt);for(let n of[239,276,384.6,446,494.9,556])I([8,64.8,n,n+1.35,10,85.8],Xe);for(let n of[494.95,555.78])I([64.82,66.9,n,n+1.18,10,85.88],Xe);for(let[n,e]of[[239,386],[446,494.9]])I([64.9,66.94,n,e,83.08,85.94],Xe);I([7.15,66.92,212.2,213.76,8,85.96],Xe,!1,.18);for(let[n,e]of[[213.8,239],[557.4,618.9+re]])ts([9,65,n,e,10,86],1,"w",Xe,3);for(let[n,e]of[[239,276],[276,386],[446,496]])I([10,65,n,e,9,10],Ze),I([62,65,n,e,82,86],bt);var f1=Gi("M13",(n,e)=>n.position.x=-13*e);tt(f1,[274.51,276.51,368,413,48.2,63],Xe);tt(f1,[274.51,276.51,368,413,77,89],Xe);I([274.51,276.51,368,413,63.15,76.85],Ze);I([210.5,212.5,368.12,412.88,63.15,76.85],Ze);var Vh=Gi("M05",(n,e)=>n.position.x=-42*e),Bb=Gi("M08",(n,e)=>n.position.x=-39*e);for(let[n,e,t,i]of[[Vh,239,276,11],[Bb,446,496,55]]){tt(n,[65,67,e+.15,t-.15,i,83],Xe),tt(n,[20,65,e+2,t-1,i,i+2]);for(let s of[e+2,t-3])tt(n,[20,65,s,s+1.4,i,i+10]),tt(n,[21,64,s-.2,s+1.6,i+1,i+3],Je);tt(n,[63.7,64.85,e+1,t-1,82,83],Xe)}for(let n of[241.5,258.5])tt(Vh,[25,60,n,n+16,14,44],bt,1.4),tt(Vh,[24,61,n-.5,n+16.5,43,45],ft,1),tt(Vh,[25,60,n+.7,n+15.3,44.7,45.4],n===241.5?Xe:ut,.55);var qh=Gi("M08",(n,e)=>n.position.x=-24*e);tt(qh,[18,63,448,494,70,71]);for(let n of[448,457,466,475,483,493])tt(qh,[18,62,n,n+.8,71,77]);for(let n of[452,461,470,479])tt(qh,[31,50,n,n+1,71,72],ft),tt(qh,[49,55,n-1,n+2,71,72.5],rn,.74);I([65,67,446,496,10,54.8],Xe);var zb=Ir("M04",66,276,0,"y",1.46);tt(zb,[65,67,276.2,330.8,10,83],Xe);var Gb=Ir("M04",66,386,0,"y",-1.46);tt(Gb,[65,67,331.2,385.8,10,83],Xe);Oi([[31.7,338.2,57.5],[31.7,338.2,57],[28,338.2,46],[23,338.2,40],[17,338.2,47],[7,338.2,47]],2.5,_t);for(let n of[337,353,365])Ye([7,n,52],[17,n,52],1.6,1.5,rn);var Lr=Ir("M06",66,386,10,"z",1.18);tt(Lr,[65,67,386.15,445.85,10.12,85.78],Xe,.17);tt(Lr,[61.5,64.98,386.5,445.5,11,85.05],ft);tt(Lr,[61.72,64.8,388,444,85.05,85.22],ut,.07);for(let n=0;n<6;n++){let e=392+4.7*n;tt(Lr,[62.3,64.2,e,e+2.8,85.22,85.33],Je,.05),tt(Lr,[63.05,63.26,e+.7,e+2.1,85.33,85.37],_t,.015)}tt(Lr,[62,64.5,424,433,85.22,85.3],Ra,.04);for(let n=0;n<3;n++)tt(Lr,[63,63.4,426+n*2,426.9+n*2,85.3,85.36],fi,.015);tt(Lr,[62.35,64,437,440,85.22,85.33],ft,.05);I([10,12,386.1,445.9,4,85.5],ft);I([12,65,386.1,445.9,4,9],bt);for(let n of[24,51]){for(let e=390;e<444;e+=3)Ye([15,e,n],[60,e,n],.28,.28,Je);for(let e of[n,n+9])Ye([60,389,e],[60,443,e],.38,.38,ft);for(let e=390;e<444;e+=6)Ye([60,e,n],[60,e,n+9],.25,.25,ft);for(let e=398;e<434;e+=5)Ye([40,e,n+10],[40,e+1,n+10],10,10,Ai)}I([7,115,620+re,679+re,10,12],Ze);I([113,114.95,621.05+re,679+re,10,85.92],Xe);var Vb=Ir("M07",112,620+re,0,"y",-1.58);tt(Vb,[67,112,619+re,621+re,10,85.9],Xe);I([112,115,619+re,621+re,10,86],Xe);for(let n of[18,52]){for(let e of[626+re,667+re])I([11,111,e,e+1.3,n-2,n],ft);for(let e of[71,104]){let t=Gi("M07",(i,s)=>i.position.z=24*Math.min(1,Math.max(0,(s-.39)/.33)));tt(t,[e,e+1.4,625+re,668+re,n-1,n],rn)}for(let e of[0,1]){let t=Gi("M07",(s,r)=>{let a=Math.min(1,Math.max(0,(r-.39)/.33)),o=Math.max(0,(r-.72)/.28);s.position.x=e?0:-52*o,s.position.z=e?48*a:0}),i=e?69:17;tt(t,[i,i+39,625+re,668+re,n,n+1.7]);for(let s of[626+re,667+re])tt(t,[i,i+39,s,s+.65,n+2,n+7],ft);for(let s of[i+1,i+38])tt(t,[s,s+.6,626+re,667+re,n+2,n+7],rn);for(let s of[i+10,i+28])for(let r of[636+re,655+re])Ie(s,r,n+1.7,7,12,e?Ai:ns,t),Ie(s,r,n+13.7,7.2,1.3,Yo,t)}}Or([0,31,375.85,493,186,269],2,"w");for(let n of[375.9,434.4,491])I([1,31,n,n+2,146,186],Ze);for(let n of[146,165])I([1,31,375.85,493,n,n+1.6],Ze);for(let n of[375.85,434.4]){let e=Ir("M09",32,n,186,"z",-1.3);nd("w",33,n,n===434.4?493:434.4,146,186,e);for(let t=0;t<4;t++)Ie(21,n+8+t*13,147.6,5,12,Ai)}Or([115,195,621+re,679+re,8,146],2);Or([115,195,621+re,679+re,146,269],2);I([11,63,496.9,555.1,84.3,88.8],ft,!1,.32);for(let n=0;n<4;n++){let e=510+n*10.5;Ie(59,e,88.8,1.82,1.96,ut),Ie(59,e,90.76,1.66,.14,ft),I([58.9,59.1,e,e+1.48,90.9,91],bt)}for(let n of[511,541])for(let e of[22,45]){Ie(e,n,90.5,5,.38,ut);for(let t=0;t<15;t++){let i=t*je*2/15;Ye([e+5.2*Math.cos(i),n+5.2*Math.sin(i),90.4],[e+6.4*Math.cos(i),n+6.4*Math.sin(i),90.4],.15,.15,bt)}}for(let n=0;n<14;n++)I([66,66.25,499+3.85*n,501+3.85*n,71,72],Je);I([66,66.3,519,533,75,80],Ra);lr("12:38",9,2.8,66.41,526,77.5,-je/2,"#ffaa61");lr("BOSCH",8,1.8,67.3,526,65,-je/2);for(let n of[22,45])for(let e of[511,541]){Ie(n,e,88.8,7,1.7,Je),Ie(n,e,90.5,6.4,.6,ut);for(let t of[-1,1])I([n+t*9-1,n+t*9+1,e-11,e+11,89,92],ut),I([n-11,n+11,e+t*9-1,e+t*9+1,89,92],ut)}var Ko=Gi("M11",(n,e)=>n.position.x=-20*e);rt=Ko;lr("BOSCH",7,1.6,34.12,526,158.8,-je/2,"#343534");rt=xt;tt(Ko,[5.6,33.6,496,556,157.3,160.3],ft);tt(Ko,[33.6,34,496,556,157.3,160.3],_t);tt(Ko,[34,34.05,541,553,157.65,159.85],ut);for(let n=0;n<4;n++)tt(Ko,[34.05,34.2,542+n*2.7,543+n*2.7,158.3,159.3],Je);for(let n of[502,550])Ie(19,n,157,1.7,.3,fi);for(let n=0;n<24;n++)tt(Ko,[10,31,498+2.3*n,499+2.3*n,157,157.3],bt,.08);I([6,30,496,556,160.3,174.8],ut);var Hb=Gi("M14",(n,e)=>n.position.y=23*e);tt(Hb,[12.1,13.4,112,211,92,114],Xe);for(let[n,e,t]of[[111.1,151.6,7.05],[151.6,212.2,0]])I([t,51,n,e,8,88],Xe,!0),I([t,54,n,e,88,91],Pr),I([t,47,n,e,0,8],bt),I([t,32,n,e,183,269],Xe),I([t,10,n,e,91,183],Pr);for(let n of[126,140,154,168]){let e=new Nl(2.05,.52,9,24);e.rotateY(je/2),e.translate(-20,151,-n-5),nr(e,Ai)}for(let n=0;n<3;n++)nd("w",53,111.1+n*33.7,144.8+n*33.7,8,88);for(let n=0;n<2;n++)nd("w",34,111.1+n*50.55,161.65+n*50.55,183,269);for(let n of[143,180])I([10,31,111.1,212.2,n,n+3],Ze);for(let n of[126,140,154,168])Ie(20,n,146,4,9,Ai,xt,5),Ie(20,n,154.93,4.45,.11,bt);Ie(27,194,91,6,22,ut);Ie(27,194,113,5,8,Wp,xt,7);Br(18,193,146,.84);wa(29,166,138,800,112);wa(32,447,143,590,142);for(let n of[151,298])wc("berjer_vingli",[n-37,n+37,39,116,0,87],je+(n===151?.22:-.22),n===151?kr:ns);Ie(232,78,0,12,46,Ze);Ie(232,78,46,28,3,Pr);bn([204,260,50,106,0,49]);Br(232,78,49,.76);var Qp=Fe(16184557,null,.34,.07),ad=Fe(11842730,null,.44,.27),p1=Fe(5263694,null,.52,.24);function Rc(n,e,t,i,s){let r=new Fs;t.forEach(([o,l],c)=>r[c?"lineTo":"moveTo"](-o,l)),r.closePath();let a=new uo(r,{depth:e-n-2*i,bevelThickness:i,bevelSize:i,bevelSegments:6,curveSegments:20});if(n===401){let o=a.attributes.position,l=a.attributes.normal;for(let c=0;c<o.count;c++){let u=-o.getX(c),h=o.getY(c);if(u>176.2&&h>221.8&&h<239.9&&l.getX(c)<-.6){let d=.023*(h-229)+.002*Math.max(0,h-231)**2;l.setXYZ(c,-Math.cos(d),Math.sin(d),0)}}}a.rotateY(-je/2),a.translate(-n-i,0,0),nr(a,s)}rt=js;bn([383.5,493.5,153,178.7,212,244.5]);Rc(400,500,[[154.2,217],[157,214],[164,213.25],[171,214],[175,219],[176,232],[174,239.9],[164,240.8],[154.2,240.8]],1.15,Qp);Rc(401,499,[[173.3,221.6],[177.9,221.6],[178.35,226],[178.4,231],[178,235.3],[176.8,239.8],[171,241.1],[164,241.3],[166,238],[173,236]],.55,Qp);Rc(404,496,[[164,214],[169,212.7],[174,214.6],[178,221],[175,221.6],[169,218]],.22,p1);for(let n=407;n<496;n+=4.25)Ye([n,174,215],[n,177.99,220.7],.16,.19,ad);Rc(404.4,495.6,[[162,214],[168,212.3],[173,213.6],[177.35,216.5],[177.3,217.2],[171,215.9],[165,215.2]],.21,Qp);Rc(405,495,[[173,216.2],[177.8,217.8],[177.8,218.55],[172,217.5]],.07,ad);for(let n of[402,497.85])I([n,n+.15,159,174,240.8,241.15],ad);for(let n=154.6;n<163;n+=1.4)I([406,494,n,n+.67,241.94,242],p1);I([409,412,178.94,179,224.7,225],fi,!1,.05);I([414,415,178.94,179,224.45,225.1],ad,!1,.08);lr("MITSUBISHI ELECTRIC",16,1.42,450,179.02,231,je,"#343733");rt=$h;wc("klima_ic_split",[106,186,824+va,849+va,212,242],je);wc("klima_ic_split",[659,740,834,859,212,242],je);rt=xt;wc("kanepe_melaina_131",[740,820,314.2,458,0,88],je/2,ns);rt=Sc;Br(647,400,42,.78);rt=xt;Br(79,640+re,89,1);Br(529+Fi,1107,85,.8);Br(586,854,51,.7);var em=new wt;xt.add(em);var m1=[];function od(n,e,t,i,s,r,a,o,l,c=xt){let u=new wt,h=[];c.add(u);function d(E){if(E>0&&h.length){for(let k of h)k();h.length=0;for(let[k,[D,F,C]]of Ui)D===u&&(mi(nc(C),F,0,0,0,u),Ui.delete(k));Yh.clear()}u.visible=E>0}let f=e==="e",p=e==="n",_=e==="s",g=i-t,m=p?1:1.6,y=p?1.4:1.3,M=2*m+y+.8,v=r-.8,b=(g-.4+2.4*(l-1))/l,T=b-2.4,x=(E,k,D,F,C,B)=>f?[s+D,s+F,t+E,t+k,C,B]:[t+E,t+k,...p?[s-F,s-D]:[s+D,s+F],C,B];function S(E,k,D,F,C,B,V,G=c,ee=.08){I(x(E,k,D,F,C,B),V,!1,ee,G)}for(let E of[0,g-.12])S(E,E+.12,0,M,a,o,Xe,c,.025);bn(x(0,g,0,r,a,o));let L=_?-48:0;S(L,g,v,r,a,o,Ze),S(L,L+1.6,M,v,a,o,Xe),S(g-1.6,g,M,v,a,o,Xe);for(let E of[a,o-1.6])S(L+1.6,g-1.6,M,v,E,E+1.6,Ze);for(let E of[a+.24,o-.59])for(let k of[0,m+y])S(.3,g-.3,k+.2,k+m-.2,E,E+.35,bt);_&&(bn([515,563,1153,1235,0,255]),I([515,562.98,1153,s+M,0,255],Xe,!1,.12,c),I([515,563,1153,1235,255,269],Xe,!1,.12,c));for(let E=0;E<l;E++){let k=.2+T*E,D=k+b,F=E%2?0:m+y,C=new wt;c.add(C);let B=f?"z":"x",V=f?E===1?T:0:E===0?-(l===3?T-2.8:T):0,G={name:n,reveal:d,pivot:C,axis:B,travel:V,range:x(k,D,F,F+m,a+.6,o-.6)};m1.push(G),$i.push(Z=>{E||d(Z),C.position[B]=V*Z}),S(k,D,F+.09,F+m,a+.6,o-.6,Xe,C,.13);let ee=E===0?D-5:k+3.8;S(ee,ee+1.2,F+.02,F+.09,a+.63,o-.63,Bi,C,.03),S(ee+.27,ee+.94,F,F+.02,a+.76,o-.76,bt,C,0);let z=E*g/l+2,q=(E+1)*g/l-2;if(E&&S(z-2.8,z-1.2,M,v,a+1.6,o-1.6,Ze),p&&a&&E===0||f&&E===1||_&&E===0){let Z=p?72:f?1150-t:91,oe=p?6.5:8,xe=p?202:252;S(Z-2,Z+2,oe-.55,oe+.55,xe-.5,xe+.5,_t),S(Z-1,Z+1,oe-.56,oe+.56,xe+.5,o-1.6,Je)}h.push(()=>{function Z(oe,xe,X,ae,Ce,Ge,Te,He=u,Bt=.08){S(oe,xe,X,ae,Ce,Ge,Te,u,Bt)}if(p)Z(z,q,M,v,a+38,a+39.6,Ze);else{Z(_&&!E?L+1.6:z,q,M,v,a+48,a+49.6,Ze),Z(_&&!E?L+1.6:z,q,M,v,o-48,o-46.4,Ze);let oe=(M+v)/2;Z(z,q,oe,oe+2,o-62,o-60,Je);for(let xe=0;xe<8;xe++){let X=z+6+xe*5;Z(X,X+.65,oe+.6,oe+1.2,o-70,o-62,Bi),Z(X-1.6,X+2,oe-18,oe+18,o-158+xe%3*6,o-70,[Qi,Bo,kr,_t][xe%4],c,1.2)}}for(let oe of p?[a+1.6,a+39.6]:[a+1.6,o-46.4])for(let xe=0;xe<3;xe++){let X=oe+xe*5.2;Z(z+4,Math.min(q-2,z+38),M+3,v-2,X,X+5,[Qi,kr,Bo][xe],c,1.3)}})}}od("\xC7ocuk gard\u0131rop","e",1034.08,1235,232,60,0,255,2,em);I([232,292,1034.08,1235,255,269],Xe);od("Gard\u0131rop","s",563,854,1160.5,74.5,0,255,3);I([563,854,1160.5,1235,255,269],Xe);for(let n of[[715,853,75,133],[801,864,-47,75]])I([...n,0,31],Ze,!0,2),I([...n,31,44],Bo,!1,5);for(let n of[748,817])I([n-33,n+33,113,133,42,86],kr,!1,6);for(let n of[-16,44])I([839,858,n-29,n+29,42,86],kr,!1,6);I([768,839,93,112,44,78],ns,!1,8);Ie(733,9,0,11,55,Bi);Ie(733,9,55,32,3,Ze);bn([701,765,-23,41,0,58]);var Wb=Tc(9937538),g1=Tc(14864305);I([393,457,-45,87,0,30],Ze,!0,2.7);for(let n of[-12,53])Sa(426,n,37,61,64,15,g1),Sa(402,n,63,17,64,52,Wb,0,0,.32);for(let n of[-39,81])I([399,456,n-5,n+5,40,62],g1,!1,4);Sa(418,56,59,18,35,35,ns,.16,-.12);Ie(491,6,0,11,45,Ze);Ie(491,6,45,25,3,Pr);Br(491,6,48,.53);bn([466,516,-19,31,0,48]);I([7,67,747+Se,807+Se,84.5,95],_t);I([7.2,66.8,745.15+Se,745.7+Se,95,104],_t);for(let n=0;n<10;n++)I([11,38,745+Se,745.18+Se,96+n*.7,96.25+n*.7],bt);I([10,64,745.18+Se,745.76+Se,164,178.6],Ai,!1,.46);I([13,32,745+Se,745.25+Se,166,176],Ra,!1,.26);lr("02:15",13,3.2,22,744.96+Se,171,0,"#fac689");Ye([39,744+Se,171],[39,745.22+Se,171],4.1,4.1,ft);lr("BOSCH",12,2.3,55,745.02+Se,172,0,"#33373a");rt=Qh;I([0,27,701+j,741+j,116,178.6],Ai,!0,1.7);I([27,27.5,705+j,737+j,122,135],bt);I([27.5,28,716+j,726+j,125,131],ut);for(let n of[710+j,731+j])Ur(28,n,128,1,2,2,Je);for(let n of[706+j,714+j,722+j,730+j,737+j])Ie(16,n,91,1,25,Je);rt=xt;ts([0,33,699+j,742+j,0,90],1,"w");I([0,36,699+j,743+j,90,92],Ze);for(let n=0;n<6;n++){let e=162+n*20;I([e-1,e+1,800+Se,807+Se,157,159],Bi),Ur(e,800+Se,158,2,2,2,Ze)}od("\xC7ama\u015F\u0131r dolab\u0131","n",116,229,728+j,31,0,90,2);od("\xC7ama\u015F\u0131r dolab\u0131","n",116,291,728+j,31,90,209,2);I([291.05,291.95,697+j,730+j,0,209],Xe,!0);I([231,291,697+j,698+j,0,90],Ze);I([230,231,697+j,730+j,0,90],Xe);var _1=Fe(5849214,null,.34,.28),tm=Fe(12027720,null,.28,.62),wi=Fe(4671564,null,.32,.42),x1=Fe(12177612,null,.12,.16);Object.assign(x1,{transparent:!0,opacity:.36,depthWrite:!1});I([81,94,697+j,699.5+j,111,140],wi,!1,1.15);I([81.5,93.5,699.4+j,708+j,114,119],wi,!1,1);I([82.7,92.3,699.4+j,703+j,128,136],wi,!1,1);Oi([[92,699+j,118],[96,699+j,110],[101,699+j,108],[105,699+j,117],[108,699+j,121]],.34,ut);for(let n of[114,137])Ur(87.5,699.5+j,n,.63,.4,.63,Je);var Po=new wt;xt.add(Po);rt=Po;var is=(n,e,t,i,s,r,a)=>Ye([87.5,n,e],[87.5,t,i],s,r,a);is(703+j,137,710+j,134,5.25,5.65,_1);for(let n=0;n<14;n++)is(703+j+n*.41,137-n*.175,703.16+j+n*.41,136.94-n*.175,5.46+n*.024,5.46+n*.024,wi);is(709+j,134,718+j,129,5.8,5.8,wi);for(let n=0;n<11;n++){let e=n*je*2/11,t=87.5+5.6*Math.sin(e),i=5.6*Math.cos(e);Ye([t,712+j+i*.43,133+i*.9],[t,718+j+i*.43,130+i*.9],1.72,.92,tm)}is(717+j,129,717.5+j,114,5.5,5.2,x1);is(717+j,129,717.5+j,117,3.6,2.3,Je);is(717.5+j,115,717.5+j,113,5.5,5.5,wi);is(707+j,130,704+j,119,1.85,2.3,wi);I([83,92,701+j,714+j,117,121],wi,!1,1.4);I([86,89,708+j,711+j,126,129],Fe(12072232),!1,.6);is(717.5+j,113,716+j,106,2.3,1.68,wi);is(716+j,106,710+j,26,1.49,1.49,tm);is(710+j,26,709+j,21,1.95,2.15,wi);is(709+j,21,714+j,19,2,2.4,wi);I([75,100,706+j,717+j,16.5,21.6],wi,!1,2.1);Ye([75.5,719.7+j,18.4],[99.5,719.7+j,18.4],2.4,2.4,_1);for(let n of[75,98])Ye([n,711+j,18.5],[n+2,711+j,18.5],2.48,2.48,ut);for(let n of[76,81,86,91,96])Ye([n,719.7+j,18.4],[n+.7,719.7+j,18.4],2.41,2.41,tm);I([76,99,715+j,720+j,20.8,21.7],Je,!1,.38);rt=xt;bn([75,100,697+j,723+j,16,142]);for(let n=0;n<5;n++){let e=162+n*20;Ye([n*20+162,800+Se,158],[e,807+Se,158],.88,.88,Ze),Ye([e,799.6+Se,158],[e,800.4+Se,158],1.62,1.62,Bi)}for(let n of[705+j,726+j])Ye([30.6,n,131],[31.4,n,131],.3,.3,_t);for(let n=0;n<16;n++)I([30.02,30.22,706+j+n*1.85,707+j+n*1.85,176,180],Je,!1,.09);I([30.02,30.22,702+j,740+j,138,138.25],Je);for(let n=0;n<3;n++)Ur(31.1,713+j+n*2,120,.28,.27,.27,n===0?fi:wi);for(let n of[663,700]){let e=n===663?36:30;I([n-e/2,n+e/2,402,423,42,44],n===663?kr:Xe,!1,.4),I([n-e/2+.1,n+e/2-.1,402.3,422.7,42.28,43.7],_t,!1,.22)}rt=Ho;I([504,507,714,772,221.5,257.5],Ti);I([503,504,716,770,223.5,255.5],bt);for(let n of[225.5,240.5])for(let e=0;e<12;e++){let t=718+e*4.2;I([501,503,t,t+4,n,n+12],_t),I([500,501,t+.55,t+3.45,n+4,n+8],e===0?Bi:ut)}var Cc=new wt;Cc.position.set(-498.8,239.5,-714);Ho.add(Cc);I([0,1,0,58,-18,18],Yo,!1,0,Cc);for(let n=0;n<19;n++)I([-1,0,n*3,n*3+2,-18,18],Ze,!1,0,Cc);rt=xt;I([300.5+Tt,315.5+Tt,1052,1110,0,115],ar,!0);I([314.24+Tt,315.54+Tt,1068.7,1093.3,91.8,108.2],ft);for(let[n,e]of[[1076,3.6],[1087,2.6]])Ye([315.54+Tt,n,100],[315.61+Tt,n,100],e,e,ut),Ye([315.61+Tt,n,100],[315.67+Tt,n,100],e-.18,e-.18,rn);wc("klozet_asma",[315.5+Tt,369.5+Tt,1062.75,1099.25,8,43],-je/2);ts([309+Tt,328+Tt,1052,1110,118,269],2,"w",Xe,2);I([300.5+Tt,318+Tt,1052,1110,115,118],Ze);Ye([315.5+Tt,1057,65],[320.5+Tt,1057,65],2.5,1.4,rn);Ie(359,1123,0,9,25,Ai);Ie(359,1123,25,9.2,.6,Bi);Ie(359,1123,25.6,9.2,1.3,Yo);I([366,370,1120,1126,1,2],ft);{let n=453+ie,e=498+ie,t=1046+lt,i=1115+lt;bn([n,e,t,i,29,65]);for(let s of[t,i-1])I([n,e,s,s+1,29,65],dc);I([e-1,e,t+1,i-1,29,65],dc);for(let s of[29,47]){let r=Gi("B09",(a,o)=>a.position.x=32*o);tt(r,[n-2,n,t+.14,i-.14,s+.14,s+17.86],Ze,.17),tt(r,[n,n+10,t+2,i-2,s+1,s+2],Ze);for(let a of[t+2,i-26]){tt(r,[n+10,n+39,a,a+24,s+1,s+2],Ze);for(let o of[a,a+23])tt(r,[n,n+39,o,o+1,s+2,s+13],Ze);tt(r,[n+38,n+39,a+1,a+23,s+2,s+13],Ze)}}I([n,n+2,t,i,65,83],Ze);for(let s of[t,i-1])I([n+2,e,s,s+1,65,83],dc)}Ob(448+ie,498+ie,1045+lt,1116+lt,85,[457+ie,485+ie],[1059+lt,1101+lt],14,Ai,Ai);I([488+ie,498+ie,1045+lt,1116+lt,85,110],ar);Ye([488+ie,1080+lt,103],[485+ie,1080+lt,103],3.2,3.2,ft);Oi([[486+ie,1080+lt,103],[477+ie,1080+lt,103],[473+ie,1080+lt,102.8],[470.9+ie,1080+lt,101]],1.18,rn);Ye([488+ie,1091+lt,103],[484+ie,1091+lt,103],2.35,2.35,ft);Ye([484+ie,1091+lt,103],[484+ie,1091+lt,109],.65,.65,rn);var Si=new To(new In(125.3,207.8),{color:10000792,textureWidth:Rn||tr?256:768,textureHeight:Rn||tr?256:768,multisample:Rn?0:4,clipBias:1e-4});Si.position.set(-(434.75+ie),104,-1148.94);Si.name="banyo";Si.raycast=()=>{};Object.assign(Si.material,{transparent:!0,depthWrite:!1});Si.material.fragmentShader=Si.material.fragmentShader.replace("color ), 1.0","color ), .115");var Xb=Si.onBeforeRender;Si.onBeforeRender=function(n,e,t,...i){if(t===bi){let s=Ea.filter(r=>r!==this&&r.visible);s.forEach(r=>r.visible=!1),Xb.call(this,n,e,t,...i),s.forEach(r=>r.visible=!0)}};Ea.push(Si);xt.add(Si);var Fp=new un({color:13953510,roughness:.055,metalness:.13,envMapIntensity:1.65,transparent:!0,opacity:.09,clearcoat:1,depthWrite:!1});I([372+ie,497.5+ie,1149,1150,0,208],Fp,!0);var y1=Object.assign(Fe(7574928,null,.1,.65),{transparent:!0,opacity:.48});I([372+ie,372.16+ie,1149,1150,0,208],y1);I([372+ie,497.5+ie,1149,1150,207.8,208],y1);I([372+ie,497.5+ie,1148.6,1150.4,-1,.04],Je);I([497.4+ie,497.5+ie,1148.6,1150.4,0,208],Je);function nm(n,e,t,i,s,r,a){let o=new In(e-n,i-t),l=o.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),h=l.getY(c);l.setXYZ(c,u,h>0?r:s,-h)}o.computeVertexNormals(),mi(o,a,(n+e)/2,(i+t)/2,0)}for(let[n,e]of[[309+Tt,369],[369,429],[429,497.5+ie]])nm(n,e,1150,1218,0,-1.36,ar);for(let n of[369,429])nm(n,n+.2,1150,1218,.015,-1.345,bt);nm(309+Tt,497.5+ie,1218,1235,-1.42,-1.42,ar);I([310+Tt,489.5+ie,1218,1221,-2,-1.4],ut);I([310.3+Tt,489.2+ie,1218.52,1220.48,-1.4,-1.39],ft);for(let n of[1218,1220.8])I([310+Tt,489.5+ie,n,n+.2,-1.42,-1.36],rn);Ye([497.5+ie,1194,220],[496.5+ie,1194,220],3.7,3.7,ft);Ye([497.5+ie,1194,220],[418+ie,1194,220],1.2,1.2,rn);Ie(418+ie,1194,217,1.6,3,rn);Ie(418+ie,1194,216,12,1.2,rn);Ie(418+ie,1194,215.9,11.6,.16,ft);for(let n=0;n<32;n++)for(let e of[5,8,10.6])Ie(418+ie+e*Math.cos(n*je/16),1194+e*Math.sin(n*je/16),215.5,.24,.42,bt);I([496.5+ie,497.5+ie,1153,1179,105,115],ft,!1,1);for(let n of[1159,1172])Ye([497.5+ie,n,110],[492.5+ie,n,110],3.25,3.25,rn),Ye([492.5+ie,n,110],[492.5+ie,n,112.9],.23,.23,ut);Oi([[497.5+ie,1185,90],[490.5+ie,1185,86],[485.5+ie,1186,52],[481.5+ie,1194,39],[482.5+ie,1161,58],[490.5+ie,1158,135]],.76,ft);Ye([497.5+ie,1158,138],[490.5+ie,1158,138],2,2,rn);Ie(490.5+ie,1158,134,1.65,21,rn);Ye([491.5+ie,1158,155],[489.5+ie,1158,155],5,5,ft);I([482+ie,498+ie,1045+lt,1116+lt,110,188],Ze);I([481.7+ie,482+ie,1058+lt,1114+lt,111,186],Wp);I([470+ie,498+ie,1044+lt,1117+lt,188,192],Ze);var v1=[];for(let n of[1061+lt,1099+lt])Ie(476+ie,n,187,3,1,Je),v1.push(Ie(476+ie,n,186.6,2.5,.5,fi));var cc=wa(461+ie,1080+lt,172,2050,148);rt=Aa;for(let n of[1130,1146])Ie(493+ie,n,89,1,57,Je);for(let n=89;n<147;n+=5)I([491+ie,493+ie,1129,1147,n,n+1.8],Je,!1,.8);rt=xt;rt=Aa;Sa(488+ie,1138,122,4,13,24,Qi);for(let n of[112,115])I([485.8+ie,486.2+ie,1132,1144,n,n+.45],u1);rt=xt;var Rr=pc.ops[0].r1+5+15.19+1;bn([Rr,498+ie,963+St,985+St,0,269]);bn([472+ie,498+ie,985+St,1034+St,0,269]);I([Rr,498+ie,963+St,964.6+St,0,269],Xe);for(let n of[Rr,496.4+ie])I([n,n+1.6,964.6+St,983+St,0,269],Xe);I([496.4+ie,498+ie,983+St,1034+St,0,269],Xe);for(let n of[985+St,1032.4+St])I([472+ie,496.4+ie,n,n+1.6,0,269],Xe);for(let n of[0,44,89,134,179,224,267])I([Rr+1.6,496.4+ie,964.6+St,983+St,n,n+1.6],Ze),I([472+ie,496.4+ie,986.6+St,1032.4+St,n,n+1.6],Ze);for(let n of[45.6,90.6,135.6]){for(let e of[441+ie,452+ie])Ie(e,975+St,n,3.5,13,Ai),Ie(e,975+St,n+13,3.6,1.3,Yo);for(let e=0;e<3;e++)I([477+ie,494+ie,994+St,1029+St,n+e*5,n+e*5+4.9],e%2?Qi:kr,!1,1.9)}I([470+ie,498+ie,983+St,985+St,0,269],Xe);I([470+ie,472+ie,985+St,987+St,0,269],Xe);for(let[n,e]of[[.15,134.6],[134.9,268.85]]){let t=Ir("B12",Rr,985+St,0,"y",-1.87),i=Ir("B12",470+ie,1034+St,0,"y",1.52),s=$i.at(-2),r=$i.at(-1);$i[$i.length-2]=a=>s(Math.max(0,2*a-1)),$i[$i.length-1]=a=>r(Math.min(1,2*a)),tt(t,[Rr+.1,469.8+ie,983+St,985+St,n,e],Xe),tt(i,[470+ie,472+ie,987.2+St,1033.9+St,n,e],Xe);for(let a of[n+10,n+65,e-10])I([Rr+1.6,Rr+4,976+St,983+St,a,a+3],Je),I([472+ie,479+ie,1030+St,1032.4+St,a,a+3],Je)}I([497.5+ie,498.5+ie,1150,1235,0,ni],ar,!0);for(let[n,e,t]of[[963+St,1052,0],[1052,1110,116],[1110,1235,0]])I([309+Tt,310+Tt,n,e,t,269],ar);for(let n=970;n<1235;n+=60)I([310+Tt,310.1+Tt,n,n+.25,n>=1052&&n<1110?116:0,269],Ti);for(let n=60;n<269;n+=60)for(let[e,t]of n<116?[[963+St,1052],[1110,1235]]:[[963+St,1235]])I([310+Tt,310.1+Tt,e,t,n,n+.24],Ti);for(let n of[89,126])I([378,408,1241,1243,n,n+30],ar);for(let n of[89,126])for(let e=0;e<3;e++){let t=384+e*9,i=15+e*3;Ie(t,1238,n,2.65,i,e===1?ns:Ai),Ie(t,1238,n+i,1.5,3,Bi)}var im=Object.assign(Fe(13354167),{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});for(let n of[60,120,180,240])I([309+Tt,497.5+ie,1234.81,1234.9,n,n+.2],im);for(let n of[369,489])I([n,n+.2,1234.81,1234.9,0,269],im);for(let n of[60,120,180,240])I([497.33+ie,497.45+ie,1150,1235,n,n+.2],im);for(let n=0;n<5;n++){let e=125+n*19;I([e,e+13,700,724,92,140],Ti)}var sm=Cn(Fe(16775402),"rough_linen",28,.43,.38,.98);Object.assign(sm,{side:Dn,transparent:!0,opacity:.33,depthWrite:!1,forceSinglePass:!0});var Dr=Cn(Fe(13022876),"rough_linen",27,1.42,.64,.93);Dr.side=Dn;Dr.emissive.setRGB(.14,.119,.093);var Yb=Dr.onBeforeCompile.bind(Dr);Dr.onBeforeCompile=(n,e)=>{Yb(n,e),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
float flax=texture2D(paper,uvP*.41).r;
float foldLight=.56+.51*abs(dot(normal,normalize(vViewPosition)));
outgoingLight=(vec3(.084,.056,.031)+.27*min(outgoingLight,vec3(.52,.38,.24))+.032*diffuseColor.rgb)*foldLight*clamp(1.+1.8*(flax-.53),.64,1.45);
#include <opaque_fragment>`)};Dr.customProgramCacheKey=()=>"linen-finish";var rm=[["P1","y",153,528,860,-1,203,463,233,433,1,-1,2],["P2","x",366,860,153,1,505,757,511,715,1,1,2],["P3","x",0,366,0,1,76,286,106,256,-1,1,2],["P6","y",823.5+va,1235,0,1,882,1062,911.8,1031.8,-1,1,2],["P7","x",0,292,1235,-1,76,230,106,226,-1,-1,2],["P9","y",833.5,1235,860,-1,884,1084,914,1054,1,-1,2]].map(([n,e,t,i,s,r,a,o,l,c,u,h,d])=>({id:n,axis:e,lo:t,hi:i,wallAt:s,dir:r,base:0,from:a,to:o,a:l,b:c,t:u,f:h,hem:d})),M1=[],b1=[],S1=[],Kb=8,qb=40,Zb=12,T1=ni-1-Zb,Ap=Fe(13748923,null,.33,.45),jb=Fe(7498851);function ld(n,e,t,i,s){let{axis:r,wallAt:a,dir:o}=n,l=a+o*i,c=a+o*s;return r==="x"?[e,t,Math.min(l,c),Math.max(l,c)]:[Math.min(l,c),Math.max(l,c),e,t]}var A1=n=>["P6","P7","P9"].includes(n.id),w1=rm.filter(n=>!A1(n)),am=w1.map(n=>ld(n,n.from,n.to,0,Kb));function E1(n,e,t,i,s){let r=l=>[...new Set([...n,...e].flatMap(c=>c.slice(l,l+2)))].sort((c,u)=>c-u),a=r(0),o=r(2);for(let l=1;l<a.length;l++)for(let c=1;c<o.length;c++){let u=a[l-1],h=a[l],d=o[c-1],f=o[c],p=([_,g,m,y])=>u>=_&&h<=g&&d>=m&&f<=y;n.some(p)&&!e.some(p)&&I([u,h,d,f,t,i],s,!1,0,Xn)}}E1(am,[],ni-1,ni,Nn);E1(w1.map(n=>ld(n,n.lo,n.hi,0,qb)),am,T1,ni,Nn);function Jb(n){let{id:e,axis:t,from:i,to:s,dir:r,wallAt:a,a:o,b:l,t:c,f:u,hem:h}=n;for(let d=0;d<2;d++){let V=function(ee){let z=Math.min(x-1,Math.floor(ee*x));return(C.slice(0,z).reduce((q,Z)=>q+Z,0)+C[z]*(ee*x-z))/B},G=function(ee){let z=b-y*(M+1.4)*ee,q=Math.min(z,T),Z=Math.max(z,T);for(let oe=0;oe<=x;oe++){let xe=q+(Z-q)*V(oe/x);D.setMatrixAt(oe,new Qe().makeTranslation(t==="x"?-xe:-p,266.25,t==="x"?-p:-xe))}D.instanceMatrix.needsUpdate=!0;for(let oe=0;oe<=L;oe++)for(let xe=0;xe<=S;xe++){let X=xe/S,ae=oe/L,Ce=2*je*x*X+.97*ae*Math.sin(X*16+ae*2)+.51*ae*ae+.68*Math.sin(ae*6+X*15)*ae,Ge=q+(Z-q)*V(X)+1.55*Math.sin(je*X)*ae*Math.sin(X*10+ae*2)+ae*ae*(1.8*Math.sin(X*6)+.65*Math.sin(17*X))+2.35*Math.sin(je*ae)*Math.cos(X*5)+1.25*ae*Math.sin(ae*9+X*7)+(X-.5)*6.2*ae*ae,Te=(d?1.02:.8)*(1+.34*Math.sin(X*22+ae)+.19*Math.cos(X*41))+ae*.2-.12*ee,He=p+r*(Te*Math.sin(Ce)+.2*Math.sin(2*Ce)+.2*ae*Math.cos(X*32+ae*8)+.2*Math.sin(ae*8+X*5)),Bt=265.55*(1-ae)+(h+1.08*Math.cos(Ce)+.51*Math.sin(17*X))*ae;k.setXYZ(oe*(S+1)+xe,t==="x"?-Ge:-He,Bt,t==="x"?-He:-Ge)}k.needsUpdate=!0,E.computeVertexNormals(),E.computeBoundingBox(),E.computeBoundingSphere()},f=d?5.8:2.4,p=a+r*f,_=i+1,g=s-1;S1.push({id:e,axis:t,start:_,end:g,cross:p});let m=(ee,z,q,Z,oe)=>I([...ld(n,_,g,f+ee,f+z),q,Z],oe,!1,0,Xn);m(-.7,.7,267.82,268,jb);for(let ee of[-1,1])m(ee<0?-.7:.56,ee<0?-.56:.7,267.08,267.82,Ap),m(ee<0?-1.15:.32,ee<0?-.32:1.15,266.91,267.08,Ap);let y=d?u:c,M=l-o,v=y>0?s-l-3:o-i-3,b=y>0?l:o,T=b+y*v,x=Math.round(M/(d?29:18)),S=x*24,L=52,E=new In(1,1,S,L),k=E.attributes.position,D=new Us(new oi(.52,1.82,.52),Ap,x+1);D.frustumCulled=!1,xt.add(D);let F=mi(E,d?Dr:sm,0,0,0,xt,!1);F.frustumCulled=!1,F.userData.detail=e==="P2"?"S01":"S02";let C=Array.from({length:x},(ee,z)=>[.55,1.49,.88,1.24,.6,1.36,.78,1.1][z%8]),B=C.reduce((ee,z)=>ee+z,0);G(0),M1.push(G),b1.push({id:e,j:d,geo:E})}}for(let n of rm)Jb(n),A1(n)&&I([...ld(n,n.from,n.to,.8,7.4),267.1,269],_t,!1,.3,Xn);function $b(){let n=e=>[-e.max.x,-e.min.x,-e.max.z,-e.min.z,e.min.y,e.max.y].map(t=>+t.toFixed(3));return{wall:Dt.walls.find(e=>e.id==="D2").a0-Dt.siva,closet:n(new on().setFromObject(em,!0)),soffit:T1,voidRects:am,rails:S1,pockets:rm,fabrics:b1.map(({id:e,j:t,geo:i})=>[e,t,...n(i.boundingBox)])}}for(let n of[105,125])Ye([n,806+Se,70],[n,801+Se,70],3.2,2.6,Je);Ye([115,807+Se,105],[115,800+Se,105],2.6,1.5,rn);Ye([112,800+Se,105],[118,800+Se,105],.86,.86,Fe(3499394));Oi([[115,801+Se,105],[114,800+Se,98],[100,802+Se,82],[71,803+Se,68],[65,803+Se,57]],1,Yo);I([121,131,750,760,-1,-.49],ft);for(let n=122;n<=130;n++)I([n,n+.44,751,759,-.49,-.45],ut);for(let n of[5.9,4.7,3.3])Ie(15,715+j,178.6,n,1+(6-n)*.74,n===4.7?ut:ft);for(let n of[[214,271,368,369,14,84],[521,532,1152,1153,0,260]])I(n,Xe);function Qb(){let n=new ha(256,{type:Gn,generateMipmaps:!0,minFilter:ei}),e=new Tr(3,1600,n);e.position.set(-42,122,-345);for(let a of Ea)a.visible=!1;let t=o1(!0);Kg.visible=!1,e.update(Be,Gt);let i=new da(Be),s=i.fromCubemap(n.texture).texture;for(let a of[rn,ft,gi,Ra])a.envMap=s,a.needsUpdate=!0;e.position.set(-400,140,-1110),e.update(Be,Gt);let r=i.fromCubemap(n.texture).texture;for(let a of[rn,ft])a.envMap=r,a.envMapIntensity=.54,a.metalness=.98,a.roughness=.105,a.emissive.setScalar(0);Kg.visible=!0,ti.remove(t),t.geometry.dispose(),t.material.dispose(),i.dispose(),n.dispose()}var Ks=Fe(15196889,null,.31,.15),Nh=Fe(12236717,null,.42,.22),jg=Fe(5459782),Zh=[];for(let[n,e,t,i,s,r,a,o,l,c,u]of pa){let f=function(b,T,x){return h?[t+d*T,i+b,x]:[t+b,i+d*T,x]},p=function(b,T,x,S,L,E,k,D=.1){let F=f(b,x,L),C=f(T,S,E);I([Math.min(F[0],C[0]),Math.max(F[0],C[0]),Math.min(F[1],C[1]),Math.max(F[1],C[1]),L,E],k,!1,D)},_=function(b,T,x,S,L,E,k,D){Ye(f(b,T,x),f(S,L,E),k,k,D)},v=function(b,T,x,S,L=0){_(b,L,x,b,L+.49,x,1.94,Ks),_(b,L+.47,x,b,L+.68,x,1.68,Je),_(b,L+.6,x,b,T,x,.79,Je),_(b,T-1.7,x,b,T+.78,x,1.18,ft),_(b,T+.78,x,b,T+1.36,x,.96,Ks),_(b,T,x,b,T,S,.82,Je),_(b,T,S-1.65,b,T,S-.35,1.28,ft)};rt=new wt,Aa.add(rt),Zh.push(rt);let h=s==="B"||s==="D",d=["B","K"].includes(s)?-1:1,g=r/2,m=12,y=m+a,M=l==="33"?18:l==="22"?13:9;if(n==="B12"){for(let b of[1-g,g-1])v(b,5.5,82,89);continue}p(-g,g,l==="11"?2.8:2.6,M-.9,m,y,Nh,.6),p(-g,g,M-1,M,m,y,Ks,.43);for(let b=m+11;b<y-4;b+=11)p(-g+.55,g-.55,M-.03,M+.035,b,b+.11,Nh,.025);p(-g+3,-g+7,M,M+.12,m+2,m+3,Je,.05),p(-g+.9,g-.9,4,M-1.2,y-.22,y+.03,jg);for(let b=-g+1;b<g-.5;b+=1.25)p(b,b+.52,3.6,M-.75,y,y+.14,Ks,.04);for(let b of[-1,1])p(b*(g-10)-1,b*(g-10)+1,0,4,m+6,y-6,Nh),_(g*b,6,y-4,(g+1)*b,6,y-4,1.4,Je),_(g*b,6,m+3,(g+2)*b,6,m+3,1.3,Je);for(let b of[g-12,g-7])v(b,6,8.75,m,0);if(n!=="S1"){for(let[b,T,x,S]of[[1,3,ft,1.7],[3,4,jg,2.2],[4,9,Ks,2.35],[9,9.3,Je,2.2],[9.3,10,Ks,2]])_(g+b,6,y-4,g+T,6,y-4,S,x);for(let b=-1.5;b<=1.5;b+=.6)_(g+5,6+b,y-4+Math.sqrt(5.55-b*b),g+8,6+b,y-4+Math.sqrt(5.55-b*b),.08,Nh)}}var cd=new wt;Aa.add(cd);rt=xt;I([150,230,810.8+Se,811.5+Se,20,80],bt);for(let n of[150,229])I([n,n+1,801.5+Se,811+Se,20,80],Ks);for(let n of[20,79])I([150,230,801.5+Se,811+Se,n,n+1],Ks);I([150,230,801.5+Se,802+Se,20,80],Ks,!1,.15,xt);I([188,192,801+Se,801.5+Se,48,52],Je,!1,.1,xt);rt=cd;for(let n of[39,60]){Ye([151,806+Se,n],[229,806+Se,n],2,2,Je);for(let e=0;e<pa.length;e++){let t=158+8*e;Ie(t,806+Se,n,1.65,6,Fe(n===60?10766385:3305097)),Ye([t,806+Se,n],[t,808+Se,n],.82,.82,_t)}}rt=Gt;var er=new wt,wp=Fe(13194026),Ep=Fe(2587034);Gt.add(er);er.visible=!1;rt=er;var Hn=!new URLSearchParams(location.search).has("kalorifer"),Do=(()=>{let n=[];function t(p){let _=[p[0]];for(let g=1;g<p.length-1;g++){let[m,y]=p[g],[M,v]=p[g-1],[b,T]=p[g+1],x=Math.sign(M-m),S=Math.sign(v-y),L=Math.sign(b-m),E=Math.sign(T-y);if(!(x*L+S*E<0)){if(Math.abs(x)+Math.abs(S)!==1||Math.abs(L)+Math.abs(E)!==1||x*L+S*E!==0)throw Error("Y\xF6n "+[m,y]);for(let k=0;k<=10;k++){let D=k*Math.PI/20,F=8*(1-Math.sin(D)),C=8*(1-Math.cos(D));_.push([m+x*F+L*C,y+S*F+E*C])}}}return _.push(p.at(-1)),_.filter((g,m)=>!m||Math.hypot(g[0]-_[m-1][0],g[1]-_[m-1][1])>.001)}let i=p=>154+3.8*p,s=p=>738+j+(p-2)*3.04;function r(p,_,g){let m=t(g);if(p==="Banyo"){let M=m.slice(0,m.findIndex(([T,x])=>T===452&&x===1011)+1),v=(T,x)=>{let[S,L]=M.at(-1);for(let E=1;E<=40;E++){let k=E/40;M.push([S+k*(T-S),L+(x-L)*(1-Math.cos(k*Math.PI))/2])}};for(let T=0;T<10;T++){let x=T===9?480:T%2?436:350,S=1019+113*T/9;v(x,S-8);for(let L=1;L<=24;L++){let E=L*Math.PI/24;M.push([x+(T%2?8:-8)*Math.sin(E),S-8*Math.cos(E)])}}let b=m.findIndex(([T,x])=>T===329&&x===1140);if(b<0)throw Error("Banyo d\xF6n\xFC\u015F\xFC");m=M.concat(m.slice(b))}let y=Math.floor(m.length*.82);n.push({name:p,region:_,path:m.slice(0,y+1),start:[],end:m.slice(y),x:g[3][0],y:g[3][1],pts:g})}let a=p=>[[i(p),798.5+Se],[i(p),s(p)]],o=p=>{let _=317+4*(p-2),g=553+4*(p-2),m=416+6*(p-2);return[...a(p),[_,s(p)],[_,g],[m,g]]};function l(p,_,g,m=1){let y=_<12?o:a;r(p,m,[...y(_),...g,...y(_+1).reverse()])}r("\xC7M",1,[[154,798.5+Se],[154,790+j],[77,790+j],[77,707+j],[103,707+j],[103,740+j],[137,740+j],[137,758+j],[97,758+j],[97,776+j],[157.8,776+j],[157.8,798.5+Se]]),l("M2",2,[[416,518],[281,518],[281,538],[184,538],[184,555],[281,555],[281,575],[185,575],[185,608],[78,608],[78,290],[97,290],[97,589],[165,589],[165,555],[117,555],[117,290],[137,290],[137,535],[157,535],[157,290],[174,290],[174,518],[193,518],[193,498],[260,498],[260,514],[422,514]]);let c=[[428,510],[315,510],[315,270]];for(let p=0;p<14;p++){let _=270-p*20,g=_>212?78:_>100?65:10,m=_<=50?241:333;p%2===0?c.push([g,_],[g,_-20]):p<13&&c.push([m,_],[m,_-20])}c.push([261,10],[261,50],[330,50],[330,10],[355,10],[355,270],[335,270],[335,506],[434,506]),l("M1",4,c);let u=[[440,502],[355,502],[355,290],[375,290]];for(let p=0;p<10;p++){let _=375+p*160/9,g=p%2?p===9?490:478:163;u.push([_,g]),p<9&&u.push([375+(p+1)*160/9,g])}u.push([446,490]),l("S1",6,u),l("Balkon",8,[[452,495],[555,495],[555,80],[435,80],[435,-41],[814,-41],[814,0],[455,0],[455,20],[814,20],[814,40],[455,40],[455,60],[575,60],[575,499],[458,499]]);let h=[[464,503],[595,503]];for(let p=0;p<14;p++){let _=595+p*19,g=p%2?497:163;h.push([_,g]),p<13&&h.push([_+19,g])}h.push([842,517],[470,517]),l("S2",10,h),l("Hol",12,[[362,s(12)],[362,601],[490,601],[490,621],[382,621],[382,641],[490,641],[490,661],[382,661],[382,681],[490,681],[490,701],[382,701],[382,721],[490,721],[490,741],[382,741],[382,s(13)]]);let d=[[486,s(14)],[486,860],[570,860],[570,844]];for(let p=0;p<16;p++){let _=844+p*20.5,g=_>1020?585:543;p%2===0?d.push([_===844?824:_>=1090?844:850,_],[_===844?824:_>=1090?844:850,_+20.5]):p<15&&d.push([p===1?578:g,_],[p===1?578:g,_+20.5])}d.push([570,1151.5],[570,1020],[524,1020],[524,901],[561,901],[561,881],[486,881],[486,921],[466,921],[466,800+j],[446,800+j],[446,936],[426,936],[426,800+j],[406,800+j],[406,s(15)]),l("Yatak",14,d,2),l("Banyo",16,[[390,s(16)],[390,972],[416,972],[416,995],[460,995],[460,1011],[342,1011],[342,1124],[488,1124],[488,1140],[321,1140],[321,994],[370,994],[370,s(17)]],2);let f=[[346,s(18)],[346,918],[282,918],[282,1023],[262,1023],[262,906],[242,906],[242,1023],[222,1023],[222,1225]];for(let p=0;p<20;p++){let _=1225-p*((1225-ko.a1-Dt.siva-9)/19),g=_>1100&&_<1190||_<860?17:10;p%2===0?f.push([g,_],[g,1225-(p+1)*((1225-ko.a1-Dt.siva-9)/19)]):p<19&&f.push([p===15?222:202,_],[p===15?222:202,1225-(p+1)*((1225-ko.a1-Dt.siva-9)/19)])}return f.push([283,1225-19*((1225-ko.a1-Dt.siva-9)/19)],[283,865],[222,865],[222,885],[326,885],[326,s(19)]),l("\xC7ocuk",18,f,3),n})();function eS(){if(er.children.length)return;let n=rt;rt=er;for(let e of Do){for(let[t,i]of[[e.path,wp],[e.end,Ep]])for(let s=1;s<t.length;s++)Ye([...t[s-1],2],[...t[s],2],.8,.8,i);for(let[t,i,s]of[[e.path[0][0],60,wp],[e.end.at(-1)[0],39,Ep]])Ye([t,i===60?805+Se:808+Se,i],[t,798.5+Se,2],.8,.8,s),Ie(t,i===60?805+Se:808+Se,i,1.6,5,s)}for(let[e,t,i]of[[805+Se,60,wp],[808+Se,39,Ep]]){Ye([151,e,t],[229,e,t],1.9,1.9,Je);let s=t===60?18:24;for(let[r,a]of[[[s,718+j,115],[s,718+j,t]],[[s,718+j,t],[s,t===60?732+j:728+j,t]],[[s,t===60?732+j:728+j,t],[t===60?141:145,t===60?732+j:728+j,t]],[[t===60?141:145,t===60?732+j:728+j,t],[t===60?141:145,e,t]],[[t===60?141:145,e,t],[151,e,t]]])Ye(r,a,1,1,i)}for(let[e,[t,i,s]]of Ui)t===er&&(mi(nc(s),i,0,0,0,t),Ui.delete(e));rt=n}rt=Gt;function tS(){Yh.clear();for(let[c,u,h]of Ui.values())mi(nc(h),u,0,0,0,c);Ui.clear(),Gt.traverse(c=>{if(c.isMesh)for(let u of[].concat(c.material))for(let h of[u.map,u.normalMap,u.roughnessMap])h?.isTexture&&!h.isRenderTargetTexture&&(h.generateMipmaps=!0,h.minFilter=ei,h.anisotropy=Be.capabilities.getMaxAnisotropy(),h.needsUpdate=!0)});let n=new on().setFromObject(Po,!0),e=n.getSize(new P);Po.scale.set(25/e.x,120.5/e.y,26.6/e.z),Po.position.copy(new P(-75,142,-699.5-j).sub(n.max.clone().multiply(Po.scale)));let t=new on().setFromObject(js,!0),i=t.getSize(new P);js.scale.set(110/i.x,32.5/i.y,25.7/i.z),js.position.copy(new P(-383.5,212,-153).sub(new P(t.max.x,t.min.y,t.max.z).multiply(js.scale)));let s=document.createElement("canvas");s.width=1536,s.height=2250;let r=s.getContext("2d");r.scale(1.6,1.6);for(let c of Dp){if(c===ba)continue;let[u,h,d,f]=c;r.fillStyle="#42271891",r.shadowColor="#351801d2",r.shadowBlur=35,r.fillRect(910-h,1290-f,h-u,f-d)}r.shadowBlur=0,r.shadowColor="transparent";function a(c,u,h,d,f){r.save(),r.translate(910-c,1290-u),r.scale(h,d);let p=r.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,"rgba(57,34,18,"+f+")"),p.addColorStop(.42,"rgba(68,43,22,"+f*.37+")"),p.addColorStop(1,"rgba(68,43,22,0)"),r.fillStyle=p,r.fillRect(-1,-1,2,2),r.restore()}for(let[c,u,h]of[[191,348,1],[191,432,1],[301,348,-1],[301,432,-1],[242.5,295,0]]){let d=Math.cos(h*je/2),f=Math.sin(h*je/2);for(let p of[-16,16])for(let _ of[-15,15])a(c+d*p+f*_,u-f*p+d*_,5,5,.89)}for(let c of Dp){if(c===ba)continue;let[u,h,d,f]=c;h-u<10||f-d<10||(r.shadowBlur=12,r.shadowColor="#38200dd1",r.fillStyle="#39251054",r.fillRect(910-h,1290-f,h-u,f-d))}let o=new $r(s);o.colorSpace=$t;let l=mi(new In(960,1406.25),new $n({map:o,transparent:!0,depthWrite:!1,opacity:.96}),430,586.875,.18,xt,!1);l.rotation.x=-je/2}var om={salon:"Salon",mutfak:"Mutfak",balkon:"Cam balkon",wc:"\xC7ama\u015F\u0131r odas\u0131",cocuk:"\xC7ocuk odas\u0131",banyo:"Banyo",ebeveyn:"Ebeveyn odas\u0131",hol:"Hol"};function ii(n,e){return Dt.zones.find(t=>{let i=!1;for(let s=t.poly.length-1,r=0;r<t.poly.length;s=r++){let[a,o]=t.poly[r],[l,c]=t.poly[s];o>e!=c>e&&n<(l-a)*(e-o)/(c-o)+a&&(i=!i)}return i})?.id}var wn=446,En=737,Ni=.39,zo=-.09,Kt=!1,It=!0,Ji={},gc=0,_c=0,R1=!1;function xc(n,e,t=15){return ti.visible&&Math.hypot(Math.max(363.2-n,n-366,0),Math.max(-e,e-155.8,0))<t||ti.visible&&Math.hypot(Math.max(366-n,n-503,0),Math.max(153-e,e-155.8,0))<t?!1:!!ii(n,e)&&!(xt.visible?Wo:Pb).some(([i,s,r,a])=>Math.hypot(Math.max(0,i-n,n-s),Math.max(0,r-e,e-a))<t)}function Nr(n,e,t=Ni,i=-.1){let s=ii(n,e);if(!s)return!1;for(let r=0;r<=205;r+=4)for(let a=0;a<6.28;a+=.12){let o=n+r*Math.cos(a),l=e+r*Math.sin(a);if(ii(o,l)===s&&xc(o,l))return wn=o,En=l,Ni=t,zo=i,si(!1),!0}return!1}function si(n){Un=!1,document.body.classList.remove("orbit"),ke("#around")&&(ke("#around").textContent="D\u0131\u015Ftan bak"),Kt=n,cd.visible=n&&ot.isi,Ac.visible=n,Xn.visible=rr.visible=!n,document.body.classList.toggle("top",n),ke("#bird").textContent=n?"Eve d\xF6n":"Ku\u015F bak\u0131\u015F\u0131",ke("#card").hidden=!0,Be.toneMappingExposure=n?.63-.2*vn:.91-.13*vn,Gt.background=n?new Ue(12170153):sd,Be.shadowMap.needsUpdate=It=!0}function ka(){let n=innerWidth/innerHeight;Be.setSize(innerWidth,innerHeight),bi.aspect=n,bi.fov=n<.8?92:78,vs.aspect=n,vs.updateProjectionMatrix(),bi.updateProjectionMatrix();let e=Math.max(706,476/n);Object.assign(it,{near:1,far:5e3,left:-e*n,right:e*n,top:e,bottom:-e}),it.position.set(-430,2050,-590),it.up.set(0,0,-1),it.lookAt(-430,0,-590),it.updateProjectionMatrix(),It=!0}var vn=0;function C1(){let n=+ke("#hour").value,e=(n-6)/14*je;ke("#time").textContent=String(n|0).padStart(2,"0")+":"+String(Math.round(n%1*60)).padStart(2,"0"),di.position.set(-425+1570*Math.cos(e)-2010*Math.exp(-((n-11)**2)/3),150+870*Math.sin(e),180),di.color.set(16756837).lerp(new Ue(16765338),Math.sin(e)),di.intensity=5.1*Math.pow(Math.sin(e),.54),vn=wr.smoothstep(n,16,19),di.intensity*=1-.83*vn,s1.intensity=.587-.362*vn,Gt.environmentIntensity=.332-.197*vn,dc.emissive.setRGB(.089,.108,.064).multiplyScalar(1-.7*vn);for(let t of[Xe,Oo,Fo])t.emissive.setRGB(.016,.021,.011).multiplyScalar(1-.76*vn);Gt.backgroundIntensity=1.45-1.37*vn,rr.traverse(t=>{let i=t.material;i?.userData.treeBase&&i.color.copy(i.userData.treeBase).multiplyScalar(1-.992*vn),i?.emissive&&(i.userData.baseLight??=i.emissive.toArray(),i.emissive.fromArray(i.userData.baseLight),i.name.startsWith("plastered")&&i.emissive.setRGB(.26,.23,.17),i.emissive.multiplyScalar(1-.99*vn))}),Be.toneMappingExposure=Kt?.63-.2*vn:.91-.13*vn,Gt.traverse(t=>{t.isPointLight&&t.intensity&&(t.userData.dayBase??=t.intensity,t.intensity=t.userData.dayBase*(.54+1.87*vn),t.color.set(16758122).lerp(new Ue(16764821),vn))});for(let t of[fi,zi.SP[1],zi.L0[1]])t.isMeshBasicMaterial&&t.color.setRGB(2.3+5*vn,1.53+2*vn,.72+.42*vn);It=Be.shadowMap.needsUpdate=!0}var jh=ke("#map"),Qt=jh.getContext("2d");function nS(){Qt.setTransform(1,0,0,1,0,0),Qt.clearRect(0,0,300,434),Qt.setTransform(-.3,0,0,-.3,280,396);for(let n of Dt.zones){Qt.beginPath();for(let e of n.poly)Qt.lineTo(...e);Qt.closePath(),Qt.fillStyle=ii(wn,En)===n.id?"#c9d4b9":"#eee9de",Qt.fill()}for(let[n,e]of[[Wo,"#b5ad9e"],[ed,"#47473d"]]){Qt.fillStyle=e;for(let[t,i,s,r]of n)Qt.fillRect(t,s,i-t,r-s)}Qt.translate(wn,En),Qt.rotate(Ni),Qt.fillStyle="#a34620",Qt.beginPath(),Qt.moveTo(-23,19),Qt.lineTo(0,66),Qt.lineTo(23,19),Qt.fill(),Qt.beginPath(),Qt.arc(0,0,24,0,2*je),Qt.lineWidth=7,Qt.strokeStyle="white",Qt.stroke(),Qt.fill()}var lm={hol:.2,wc:je/2,salon:0,mutfak:je/2,cocuk:je,banyo:0,ebeveyn:je,balkon:-je/2};jh.onpointerdown=n=>{let e=jh.getBoundingClientRect(),t=(280-300*(n.clientX-e.left)/e.width)/.3,i=(396-434*(n.clientY-e.top)/e.height)/.3;Nr(t,i,lm[ii(t,i)])};ke("#hour").oninput=C1;ke("#bird").onclick=()=>si(!Kt);onresize=()=>{ka(),pi&&B1()};var Io;Be.domElement.onpointerdown=n=>{if(!(Jt||Wn||Un)){if(Kt){if(sn||sr)return;let e=new P(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight,0).unproject(it),t=ii(-e.x,-e.z);ke("#card").hidden=!t,t&&(ke("#card").textContent=om[t]+"\u3000\xB7\u3000\u0130\xE7eri gir \u2192",ke("#card").onclick=()=>Nr(-e.x,-e.z,lm[t]));return}Io=n,Be.domElement.setPointerCapture(n.pointerId)}};Be.domElement.onpointermove=n=>{Io?.pointerId===n.pointerId&&(Ni+=(n.clientX-Io.clientX)*.004,zo=Math.max(-1.42,Math.min(1.42,zo-(n.clientY-Io.clientY)*.004)),Io=n,It=!0)};Be.domElement.onlostpointercapture=()=>Io=null;var Js=ke("#stick");Js.onpointerdown=n=>{Js.setPointerCapture(n.pointerId),Js.onpointermove(n)};Js.onpointermove=n=>{if(!Js.hasPointerCapture(n.pointerId))return;let e=Js.getBoundingClientRect(),t=n.clientX-e.x-52,i=n.clientY-e.y-52,s=Math.max(31,Math.hypot(t,i));gc=t/s,_c=-i/s,Js.firstChild.style.transform="translate("+gc*30+"px,"+-_c*30+"px)"};Js.onlostpointercapture=()=>{gc=_c=0,Js.firstChild.style.transform=""};onkeydown=n=>{n.code.startsWith("Arrow")&&n.preventDefault(),Ji[n.code]=1,ke("#info").hidden=!0};onkeyup=n=>Ji[n.code]=0;onblur=()=>{Ji={},gc=_c=0};rt=Ho;var Rp=1,iS=new Set([40,41,42,43,44,45,46,47,48,49,65,66,68,109,114,115,117]),ir=[],Op=["Salon","Mutfak","Hol","\xC7ama\u015F\u0131r","Banyo","\xC7ocuk","Ebeveyn","Balkon"],k1={salon:0,mutfak:1,hol:2,wc:3,banyo:4,cocuk:5,ebeveyn:6,balkon:7},Uh=Fe(16184298,null,.31),Cp=Fe(14341836,null,.48),Fh=Fe(6512212);function sS(n,e,t,i,s,r,a,o){let l={x:-je/2,"-x":je/2,y:je,"-y":0}[i];function c(p,_,g,m,y){nr(p.translate(g,m,y).rotateY(l).translate(-n,t,-e),_,o)}function u(p,_,g,m,y,M,v,b=.1){c(new ji(p,_,g,2,b),m,y,M,v)}function h(p,_,g,m,y){c(new Sl(p,44),_,g,m,y)}if(u(7.9,7.9,.13,Fh,0,0,.064),!s){u(8,8,.72,Uh,0,0,.45,.32),u(6.04,6.04,.1,Fh,0,0,.84);for(let p of a?[-1,1]:[0])c(new ji(a?2.86:5.85,5.82,.49,3,.14).rotateX(.07),Uh,p*1.48,0,1.1);return}let d=new Fs;d.moveTo(-3.4,-3.93),d.lineTo(3.4,-3.93),d.quadraticCurveTo(3.93,-3.93,3.93,-3.4),d.lineTo(3.93,3.4),d.quadraticCurveTo(3.93,3.93,3.4,3.93),d.lineTo(-3.4,3.93),d.quadraticCurveTo(-3.93,3.93,-3.93,3.4),d.lineTo(-3.93,-3.4),d.quadraticCurveTo(-3.93,-3.93,-3.4,-3.93);let f=new ea;f.absarc(0,0,2.15,0,2*je,!0),d.holes.push(f),c(new uo(d,{depth:.95,bevelThickness:.07,bevelSize:.07,bevelSegments:3,curveSegments:24}),Uh,0,0,.17),h(2.155,Cp,0,0,.21);for(let p of[-1,1])h(.34,Fh,p*.95,0,.23),h(.26,ut,p*.95,0,.245),u(.7,.25,.93,Je,0,1.94*p,.74),u(.58,.18,.55,ft,0,1.76*p,.87);h(.19,ft,0,0,.235),u(.27,.046,.03,Fh,0,0,.26),r&&(u(6.46,6.34,.39,Uh,0,0,1.44,.17),u(5,.56,.63,Cp,0,3.19,1.43),u(2,.37,.52,Cp,0,-3.12,1.58))}function ss(n,e,t,i,s,r,a,o,l="",c=!1){let u=e==="Kuzey tezg\xE2h"?"122":String(Rp++).padStart(2,"0");for(;iS.has(Rp);)Rp++;let h=["L0","L1","L2"].includes(o),d=["SP","MSP","HSP"].includes(o);ir.push({id:u,room:n,name:e,type:t,a:i,b:s,z:r,wall:a,net:o,hidden:c,side:l}),l&&!d&&sS(i,s,r,l,t==="Priz",o==="BA"||o==="BL",h,["KHV","ADA","TEZ","BA","ROB","BUZ","FR","OC","DAV","BM"].includes(o)?xt:Ho)}var Go=(n,e,t,i,s,r)=>ss(n,e,"Kumanda",t,i,s,"Ak\u0131ll\u0131 kontrol",r),cr=(n,e,t,i,s,r,a,o)=>ss(n,e,"Anahtar",t,i,s,r,a,o),ri=(n,e,t,i,s,r,a,o,l)=>ss(n,e,"Priz",t,i,s,r,a,o,l),rs=(n,e,t,i,s,r,a)=>ss(n,e,"I\u015F\u0131k",t,i,s,r,a);ss(2,"Da\u011F\u0131t\u0131m panosu","Pano",500,743,239.5,"M_D / kap\u0131 \xFCst\xFC","DB");for(let[n,e]of[0,1,2,3,3,4,5,6,7,7].entries()){let[t,i,s]=h1[n];rs(e,"Tavan"+([3,7].includes(e)?" "+(n===3||n===8?"1":"2"):""),t,i,s,"Tavan","L"+e)}var rS=rd.splice(2,1);for(let[n,e,t]of rd)rs(t==="H"?2:t==="S"?0:1,"G\xF6mme spot",n,e,256,"Bant",t==="H"?"HSP":t==="S"?"SP":"MSP");for(let[n,e]of["Salon genel","Mutfak genel","Salon spot"].entries())cr(n===1?1:0,e,n===1?386:395,527.375,110,"D1 giri\u015F yan\u0131",["L0","L1","SP"][n],"-y");for(let n of[602,613,624])ri(0,"TV \xFCnitesi",n,528,31,"M_G raf i\xE7inde","TV","-y",!0);ss(0,"TV medya borusu","Data",660,527,119,"M_G ekran arkas\u0131","TV");ss(0,"Salon klima","Hat",480,154,225,"G2","AC0","",!0);ss(1,"Ada tek \xE7\u0131k\u0131\u015F","Hat",242.5,390.5,0,"Seramik alt\u0131","ADA");for(let n of[133,163,193])ri(1,"Kahve i\xE7i",10,n,103,"Do\u011Fu / kablo kapa\u011F\u0131","KHV","x",!0);Go(1,"Kahve raf\u0131",27,161,143,"KLED");rs(1,"Kahve g\xF6mme \u0131\u015F\u0131k",27,161,143,"Alt raf","KLED");rs(1,"Kahve g\xF6mme \u0131\u015F\u0131k",27,161,180,"\xDCst raf","KLED");for(let n of["TVL"])Go(0,zi[n][0],395,527.375,110,n);ri(1,"Ada do\u011Fu",210.5,390.5,70,"Ada sabit kay\u0131t","ADA","-x");ri(1,"Ada bat\u0131",276.51,390.5,70,"Ada sabit kay\u0131t","ADA","x");for(let n of[407,463])ri(1,"Tezg\xE2h",2,n,110,"Do\u011Fu","TEZ","x");ri(1,"Kuzey tezg\xE2h",82,680.5+re,110,"D3","TEZ","-y");for(let[n,e,t,i,s,r]of[["F\u0131r\u0131n",48,447.35,37,"FR","Do\u011Fu kom\u015Fu mod\xFCl"],["Ocak",48,447.35,48,"OC","Do\u011Fu"],["Bula\u015F\u0131k",52,384.6,40,"BM","Do\u011Fu kom\u015Fu mod\xFCl"],["Davlumbaz",0,482,205,"DAV","K2 d\u0131\u015F\u0131nda servis g\xF6z\xFC"],["Buzdolab\u0131",141,680.5+re,160,"BUZ","D3 yan mod\xFCl"]])ri(1,n,e,t,i,r,s,{BUZ:"-y",DAV:"x",BM:"-y",FR:"y",OC:"y"}[s],!0);rs(1,"\xDCst dolap alt\u0131",30,460,145,"Do\u011Fu","L1");rs(1,"\xDCst dolap alt\u0131",104,652+re,145,"Kuzey","L1");cr(2,"Hol ana",500,690.5,110,"M_D sa\u011F","L2","-x");cr(2,"Hol spot",500,690.5,110,"M_D sa\u011F","HSP","-x");cr(3,"\xC7ama\u015F\u0131r",282,807+Se,110,"D4 sabit duvar","L3","-y");for(let[n,e,t,i,s,r]of[["\xC7ama\u015F\u0131r makinesi",79,807+Se,60,"CM","Kuzey"],["Kurutma",79,807+Se,145,"KR","Kuzey"],["Kombi",60,697+j,149,"KOM","G\xFCney"],["Robot",241,698+j,56,"ROB","G\xFCney"],["Dyson",108,697+j,121,"DYS","G\xFCney"]])ri(3,n,e,t,i,r,s,r==="G\xFCney"?"y":"-y");cr(4,"Banyo ana",420.295,963.5,110,"D5 giri\u015F solu","L4","y");Go(4,"Ayna dokunmatik",475.7+ie,1066+lt,118,"AY");for(let n of[1061+lt,1099+lt])rs(4,"Ayna spot",476+ie,n,187,"Dolap alt\u0131","AY");ri(4,"Ayna yan\u0131 \xB7 IP44 kapakl\u0131",Vp.a0-Dt.siva,i1,125,"D6 \xB7 iki dolap aras\u0131","BA","-x");ss(4,"Ayna dolab\u0131 beslemesi","Hat",498+ie,1052+lt,125,"Dolap i\xE7i","BA","",!0);cr(5,"\xC7ocuk",269.5,835.5,110,"D4","L5","y");ss(5,"Klima sabit besleme","Hat",194,824+va,226,"D4","AC5");cr(6,"Giri\u015F",518,839.5,110,"KM1 y\xFCz\xFC","L6","y");for(let n of[595,811]){let e=n===595?"AP1":"AP2";rs(6,"Aplik",n,838,153,"M_K",e),ri(6,"Komodin",n-11,833.5,86,"M_K","EB","y"),Go(6,"Aplik",n,838,153,e),Go(6,"Oda",518,839.5,110,"L6")}ri(6,"\u015Eifonyer",515+Fi,1035,98,"D6","EB","x");Go(6,"\u015Eifonyer LED",516+Fi,1076,148,"SF");rs(6,"Kemer LED",516+Fi,1076,148,"D6","SF");ss(6,"Klima","Hat",716,834,225,"M_K","AC6","",!0);ri(7,"Masa yan\u0131",747,134,105,"G2","BL","-y");cr(7,"Balkon",500,134,110,"G2","L7","-y");function aS(n){let{room:e,a:t,b:i,z:s,net:r}=n,a=[[500,743,239.5],[500,743,265]],o=(l,c,u=265)=>a.push([l,c,u]);if(r==="DB")return[a[0]];if((e<2||e===7)&&(o(495,527),r==="ADA"||n.name.startsWith("Ada ")?(o(300,527),o(300,527,-3),o(242.5,527,-3),o(242.5,390.5,-3),o(242.5,390.5,0),o(242.5,390.5,s),o(t,390.5,s)):["L1","MSP"].includes(r)&&n.type==="Anahtar"?o(t,527):e===1?(o(292,527),i>580?(o(292,680+re),o(t,680+re)):(o(2,527),o(2,i))):r==="TV"?(o(612,527),o(612,527,s),o(t,527,s)):e===7?(o(495,154),o(t,154)):o(t,527)),e===3||e===5){let l=e===5?836:i>=800?807+Se:698+j;o(309+Tt,743),o(309+Tt,l),o(t,l)}return(e===4||e===6)&&(o(501,840),o(e===4?496.5:515.5,840),o(e===4?496.5:515.5,i)),e===2&&o(495,i),r!=="ADA"&&!n.name.startsWith("Ada ")&&r!=="TV"&&o(t,i),o(t,i,s),a.filter((l,c)=>!c||l.some((u,h)=>u!==a[c-1][h]))}for(let[n,e]of rS)rs(1,"G\xF6mme spot",n,e,256,"Bant","MSP");cr(1,"Mutfak spot",386,527.375,110,"D1 giri\u015F yan\u0131","MSP","-y");rs(0,"TV arka \u0131\u015F\u0131\u011F\u0131",660,526,150,"M_G","TVL");ri(0,"TV arkas\u0131",615,528,119,"M_G","TV","-y",!0);for(let n of[116,134])ri(5,"\xC7ocuk D4",n,823.5+va,86,"D4","CO","y");ri(3,"\xDCt\xFC ve \xE7al\u0131\u015Fma",170,807+Se,110,"D4","UT","-y");for(let n of ir)n.path=n.type==="Kumanda"?[]:aS(n);var P1=document.createElement("div");P1.innerHTML=`<style>
#tools{position:fixed;top:22px;left:50%;transform:translateX(-50%);background:#243125ef;display:flex;border-radius:4px;white-space:nowrap}#tools button,#grid button{height:40px;padding:0 14px;font-size:13px}#tools button.active,#grid button.active{background:#e8c88b;color:#302715}#grid{position:fixed;top:79px;left:20px;width:305px;max-height:calc(100dvh - 170px);overflow:auto;touch-action:pan-y;background:#172820f5;padding:13px;color:#faf4e5;border-radius:4px}#grid *{touch-action:pan-y}#grid select{padding:8px;font:inherit;width:100%;background:#fff9ed;color:#233127}#grid button{display:block;text-align:left;width:100%;border:0;border-bottom:1px solid #ffffff26;height:auto;padding:8px 3px}#grid .active small{color:#4b401f}#grid em{float:right;font:12px monospace}#grid p{font-size:12px;line-height:1.45;color:#e1cdab}#wires{position:fixed;inset:0;pointer-events:none;width:100%;height:100%}#wires g{pointer-events:auto;cursor:pointer}body.power header,body.power #info,body.power #stick{display:none}
@media(max-width:800px){#tools{top:155px;left:12px;transform:none;flex-wrap:wrap;max-width:calc(100vw - 24px)}#tools button{font-size:12px;padding:0 9px}body.top #tools,body.power #tools{top:10px}body.top header{display:none}#grid{left:8px;top:auto;bottom:78px;max-height:29vh;width:calc(100vw - 16px)}body.power #map{display:none}body.power #v canvas{transform:translateY(-16vh) scale(.83)}body.power #grid{z-index:3}body.power #wires{z-index:1}body.power #tools{z-index:4}}
</style><div id="tools"><button id="el">Devreler</button><button id="fuse">Panoyu a\xE7</button><button id="sink">Ayna \u0131\u015F\u0131\u011F\u0131</button></div><aside id="grid" hidden></aside><svg id="wires"></svg>`;document.body.append(P1);var Jt=!1,ln=null,$s=-1;var Oh=!1,Bp=!1,Vo=document.createElement("aside");Vo.id="dimmer";document.body.append(Vo);document.head.insertAdjacentHTML("beforeend",`<style>
#dimmer{position:fixed;z-index:5;right:14px;bottom:86px;width:224px;background:#243125f7;padding:12px;font-size:13px;color:white}
#dimmer button{display:flex;justify-content:space-between;width:100%;padding:9px 0;border-bottom:1px solid #ffffff32;text-align:left}
#dimmer span{color:#ffce8d}#dimmer small{display:block;margin-top:8px;line-height:1.35}
#tools{flex-wrap:wrap;justify-content:center}#tools button{flex-shrink:0}
@media(max-width:800px){#dimmer{left:8px;bottom:77px;width:calc(100vw - 16px);padding:9px}#dimmer button{display:inline-flex;width:48%;margin-right:2%;padding:6px 4px;font-size:12px}body.power #dimmer{bottom:calc(29dvh + 81px)}}
</style>`);function ur(n=!0){Vo.hidden=!n,Vo.innerHTML="<strong>Salon</strong><br>"+Object.entries(zi).map(([e,[t,i,s]])=>'<button data-light="'+e+'" aria-pressed="'+(s[0].intensity>0)+'">'+t+"<span>"+(s[0].intensity>0?"A\xE7\u0131k":"Kapal\u0131")+"</span></button>").join("")+""}ur(!1);Vo.onclick=n=>{let e=n.target.closest("[data-light]")?.dataset.light;if(!e)return;let[,t,i]=zi[e],s=!(i[0].intensity>0);i.forEach(r=>r.intensity=s?r.userData.nominal:0),t.color.copy(s?fi.color:new Ue(9801089)),e==="SP"&&(Hp.value=+s),Jt&&um(ir.find(r=>r.net===e&&["Anahtar","Kumanda"].includes(r.type)).id),ur(),It=!0};function cm(){let n=ke("#grid");n.hidden=!Jt,Jt&&(n.scrollTop=0,n.innerHTML='<select aria-label="Mek\xE2n"><option value="-1">B\xFCt\xFCn ev \xB7 '+ir.length+" nokta</option>"+Op.map((e,t)=>'<option value="'+t+'">'+e+"</option>").join("")+"</select><p>"+(ln?Op[ln.room]+" \xB7 "+ln.net+" \xB7 "+ln.name+" \xB7 "+ln.wall+" \xB7 +"+ln.z+" cm<br>Kesik \xE7izgi pano beslemesi, d\xFCz \xE7izgi kumanda ili\u015Fkisi.":"Bir anahtar se\xE7erek devresini izle. Kotlar bitmi\u015F zeminden cm. Yollar taslakt\u0131r.")+"</p>"+ir.filter(e=>$s<0||e.room===$s).sort((e,t)=>(t.type==="Anahtar")-(e.type==="Anahtar")).map(e=>'<button data-id="'+e.id+'" class="'+(e.net===ln?.net?"active":"")+'"><em>+'+e.z+"</em>"+e.id+"\u3000"+e.name+"<br><small>"+e.type+" \xB7 "+e.net+"</small></button>").join(""),n.firstChild.value=$s,n.firstChild.onchange=e=>{$s=+e.target.value,ln=null,cm(),It=!0})}function um(n){ln=ir.find(e=>e.id===n),ln&&($s=ln.room),cm(),It=!0}ke("#grid").onclick=n=>{let e=n.target.closest("[data-id]");e&&um(e.dataset.id)};ke("#wires").onclick=n=>{let e=n.target.closest("[data-id]");e&&um(e.dataset.id)};function Ts(){Jt=!Jt,ur(Jt),document.body.classList.toggle("power",Jt),ke("#el").classList.toggle("active",Jt),Jt?(Bp=Kt,$s=Kt?-1:k1[ii(wn,En)],ln=null,si(!0)):si(Bp),cm(),It=!0}ke("#el").onclick=Ts;var _a=document.createElement("button");_a.textContent="Ni\u015F \xF6l\xE7\xFCs\xFC";ke("#tools").append(_a);var No=!1;_a.onclick=()=>{No=!No,_a.classList.toggle("active",No),It=!0};ke("#bird").onclick=()=>{Jt?(Bp=!1,Ts()):si(Un||!Kt)};ke("#bird").addEventListener("click",()=>It=!0);ke("#fuse").onclick=()=>{Jt&&Ts(),Oh=!Oh,Cc.rotation.y=Oh?-1.62:0,ke("#fuse").textContent=Oh?"Panoyu kapat":"Panoyu a\xE7",Nr(367,743,-je/2,.44),Be.shadowMap.needsUpdate=!0};ke("#sink").onclick=()=>{cc.intensity=cc.intensity?0:2050;for(let n of v1)n.material=cc.intensity?fi:Ti;ke("#sink").textContent=cc.intensity?"Ayna \u0131\u015F\u0131\u011F\u0131":"Aynay\u0131 yak",It=!0};function oS(){Uo.hidden=!0;let n=ke("#wires");if(n.innerHTML="",_a.hidden=Jt||Kt||ii(wn,En)!=="banyo",_a.hidden&&(No=!1,_a.classList.remove("active")),!Kt&&!Jt&&!No)return;let e=(a,o,l=0)=>{let c=new P(-a,l,-o).project(Kt?it:bi),u=Jt&&innerWidth<=800?.83:1;return[(c.x*u+1)*innerWidth/2,(1-c.y*u)*innerHeight/2-(u<1?.16*innerHeight:0),c.z]},t="",i=[];function s(a,o,l,c="#233930",u="",h=!1){let d=l.length*(h?6:7)+12,f=h?17:22;t+='<g data-id="'+u+'" transform="translate('+a+" "+o+')"><rect x="'+-d/2+'" y="'+-f/2+'" width="'+d+'" height="'+f+'" rx="3" fill="'+c+'"/><text text-anchor="middle" fill="white" y="4" font-size="'+(h?10:12)+'">'+l+"</text></g>"}function r(a,o="#ae5623",l=!1){t+='<polyline points="'+a.map(c=>c.slice(0,2).join(",")).join(" ")+'" stroke="'+o+'" fill="none" stroke-width="2" '+(l?'stroke-dasharray="5 3"':"")+"/>"}if(No){let a=[89,126].map((o,l)=>[[[378,1235,o],[408,1235,o],[408,1235,o+30],[378,1235,o+30]],"N"+(l+1)+" \xB7 30 \xD7 30 \xD7 6 \xB7 +"+o]);for(let[o,l]of a){let c=o.map(u=>e(...u));c.some(u=>u[2]>1||u[2]<-1)||(r([...c,c[0]],"#c3722f",!0),s((c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2,l,"#823f1c","",!0))}n.innerHTML=t;return}if(Jt){let a=ir.filter(o=>ln?o.net===ln.net:$s<0||o.room===$s);if(ln){let[o,l]=e(500,743,239.5);s(o,l,"Pano +239,5","#28302b","01",!0),i.push([o,l,75]);for(let c of a)c.type!=="Kumanda"&&(r(c.path.map(u=>e(...u)),"#b0511d",!0),ln.type==="Anahtar"&&c.type==="I\u015F\u0131k"&&r([[ln.a,ln.b,ln.z],[ln.a,ln.b,265],[c.a,ln.b,265],[c.a,c.b,265],[c.a,c.b,c.z]].map(u=>e(...u)),"#11795b"))}for(let o of a){if(o.type==="Kumanda")continue;let[l,c,u]=e(o.a,o.b,o.z);if(u>1||u<-1)continue;let h=o.type==="Anahtar"?"#944721":o.type==="I\u015F\u0131k"?"#73531d":"#164b40",d=$s<0?o.id:innerWidth<800?o.id+" +"+o.z:o.id+" \xB7 "+o.name+" +"+o.z,f=d.length*6+14,p=l,_=c,g=!1;for(let m=0;m<140;m++){let y=[0,1,-1][m%3]*(f+4),M=Math.ceil(m/6)*20*(m%6<3?-1:1);if(p=l+y,_=c+M,!(p-f/2<(innerWidth>800?330:4)||p+f/2>innerWidth-4||_<65||_>innerHeight-(innerWidth>800?85:innerHeight*.3+80))&&i.every(([v,b,T])=>Math.abs(_-b)>18||Math.abs(p-v)>(f+T)/2)){g=!0;break}}t+='<circle cx="'+l+'" cy="'+c+'" r="3.5" fill="'+h+'"/>',g&&(i.push([p,_,f]),t+='<path d="M'+l+" "+c+" L"+p+" "+_+'" stroke="'+h+'" stroke-width=".8" fill="none"/>',s(p,_,d,h,o.id,!0))}}else{if(sr||Object.keys(ot).some(o=>o!=="mob"&&ot[o]))return;let a=(o,l,c,u,h)=>{let d=e(o,l),f=e(c,u);r([d,f]);for(let[p,_]of[d,f])r([[p-(l===u?0:6),_-(l===u?6:0)],[p+(l===u?0:6),_+(l===u?6:0)]]);s((d[0]+f[0])/2,(d[1]+f[1])/2,h,"#834121","",!0)};innerWidth>650?(s(...e(234,221).slice(0,2),"Ada \xB7 6 ki\u015Filik","#253b30","",!0),a(67,405,182.5,405,"115,5"),a(182.5,275,302.5,275,"120 cm"),a(326,293,326,488,"195 cm"),r([e(242.5,630+re),e(242.5,293)],"#91643f",!0),a(242.5,ba[3],242.5,585+re,Co?"58,5 net":"88,5 net"),a(181,93,181,293,"200 cm")):s(...e(242,396).slice(0,2),"120 \xD7 195","#834121","",!0)}n.innerHTML=t}var ma=document.createElement("button");ma.id="quality";ke("#tools").append(ma);function I1(){ma.textContent=Ss?"Y\xFCksek":"Normal",ma.title="G\xF6r\xFCnt\xFC kalitesi",ma.setAttribute("aria-label","G\xF6r\xFCnt\xFC kalitesi "+ma.textContent),Be.setPixelRatio(Ss?Math.min(devicePixelRatio,Rn?3:2):Math.min(devicePixelRatio,1)*.86),Cr.samples=Ss?Math.min(4,Be.capabilities.maxSamples):0,Cr.dispose(),ka(),It=!0}ma.onclick=()=>{Ss=!Ss,I1()};I1();document.body.insertAdjacentHTML("beforeend",`<style>
#tools{z-index:5;flex-wrap:wrap;max-width:calc(100vw - 315px);justify-content:center;width:max-content}#tools button{padding:0 11px}
#spec,#services{position:fixed;z-index:6;right:18px;top:80px;width:min(335px,92vw);max-height:calc(100dvh - 170px);overflow:auto;background:#faf6ed;color:#24362d;box-shadow:0 12px 50px #1b241d38;padding:20px;box-sizing:border-box;line-height:1.5;border-radius:5px}
#spec *,#services *,#services,#spec{touch-action:pan-y}
#spec select,#services select{width:100%;padding:9px;background:transparent;color:inherit;border:1px solid #bbb9a9;font:inherit}
#spec h2,#services h2{font:32px/1.05 SerifY;margin:15px 0}
#spec p,#services p{font-size:13px;margin:10px 0}#spec b{display:block;border-top:1px solid #d7d1c3;padding-top:8px;font-size:12px}
#spec button,#services button{color:inherit;text-align:left;padding:6px 0;font:inherit}
#spec .close,#services .close{float:right;font-size:22px;line-height:16px;padding:0 0 10px 12px}
#services{left:14px;right:auto}#services label{margin-right:7px}#services input{accent-color:#365040}
#services .row{display:block;width:100%;border-bottom:1px solid #dcd5c7;font-size:12px}#services .sel{color:#994423;font-weight:bold}
#services small{display:block;color:#665e50}#services summary{cursor:pointer}
@media(max-width:970px){#tools{top:154px;left:10px;max-width:calc(100vw - 20px);transform:none}#tools button{font-size:12px;padding:0 8px;height:33px}#spec,#services{top:auto;bottom:10px;right:10px;left:10px;width:auto;max-height:50dvh;padding:14px}body.services #services{max-height:37dvh}body.services #tools{top:8px}body.services header,body.services #map{display:none}}
</style><aside id="spec" hidden></aside><aside id="services" hidden></aside>`);function As(n,e,t){let i=document.createElement("button");return i.textContent=e,i.id=n,i.onclick=t,ke("#tools").insertBefore(i,ke("#fuse")),i}function lS(n,e,t){let i=0,s=0,r=0,a=As(n,e,()=>{let o=++s,l=performance.now(),c=i;r=1-r,a.classList.toggle("active",!!r),a.setAttribute("aria-pressed",!!r);function u(h){if(o!==s)return;let d=Math.min(1,(h-l)/850);i=c+(r-c)*d*d*(3-2*d);for(let f of t)f(i);It=!0,d<1?requestAnimationFrame(u):Be.shadowMap.needsUpdate=!0}requestAnimationFrame(u)})}As("salonLights","Salon \u0131\u015F\u0131klar\u0131",()=>ur(Vo.hidden));var sn=!1,Jg=!1,Qs=null,xa=[!0,!0,!0];var cS=As("tesisat","Tesisat",Vi);lS("openers","Dolap i\xE7i",$i);var oc=0,kp=0,Pp=[0,0],L1=As("curtain","Perde",()=>N1(2)),D1=As("sheer","T\xFCl",()=>N1(1));L1.title="T\xFCl ve fonu birlikte \xE7ek veya a\xE7";D1.title="Yaln\u0131z t\xFCl\xFC \xE7ek veya a\xE7";function N1(n){oc=n===oc?0:n;let e=[+(oc>0),+(oc===2)],t=Pp.slice(),i=performance.now();for(let[r,a]of[D1,L1].entries()){let o=oc===r+1;a.classList.toggle("active",o),a.setAttribute("aria-pressed",String(o))}cancelAnimationFrame(kp);function s(r){let a=Math.max(0,Math.min(1,(r-i)/850));for(let o=0;o<2;o++)Pp[o]=t[o]+(e[o]-t[o])*a*a*(3-2*a);M1.forEach((o,l)=>{t[l%2]!==e[l%2]&&o(Pp[l%2])}),It=!0,a<1?kp=requestAnimationFrame(s):Be.shadowMap.needsUpdate=!0}kp=requestAnimationFrame(s)}var lc=As("photo4","4K kare al",async()=>{let n=innerHeight>innerWidth,e=n?Math.round(3840*innerWidth/innerHeight):3840,t=n?3840:2160,i=Lp(),s=i.aspect,r=Be.getPixelRatio(),a=Ss,o=[it.left,it.right,it.top,it.bottom],l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d",{alpha:!1}),u=130,h=n?720:960;lc.disabled=!0,lc.textContent="\xC7iziliyor\u2026";try{if(Ss=!0,Ip=t,Be.setPixelRatio(1),Cr.samples=Math.min(4,Be.capabilities.maxSamples),Kt){let d=Math.max(it.top,it.right*t/e);it.top=d,it.bottom=-d,it.left=-d*e/t,it.right=-it.left}Be.setSize(h+2*u,h+2*u,!1);for(let d=0;d<t;d+=h)for(let f=0;f<e;f+=h){i.setViewOffset(e,t,f-u,d-u,h+2*u,h+2*u),ys.uniforms.printUV.value.set((f-u)/e,1-(d+h+u)/t,(h+u*2)/e,(h+u*2)/t),Wh();let p=Math.min(e-f,h),_=Math.min(t-d,h);c.drawImage(Be.domElement,u,u,p,_,f,d,p,_)}}finally{ys.uniforms.printUV.value.set(0,0,1,1),i.clearViewOffset(),i.isPerspectiveCamera&&(i.aspect=s),[it.left,it.right,it.top,it.bottom]=o,i.updateProjectionMatrix(),Ip=0,Ss=a,Cr.samples=a?Math.min(4,Be.capabilities.maxSamples):0,Be.setPixelRatio(r),Be.setSize(innerWidth,innerHeight),It=!0,Wh(),lc.disabled=!1,lc.textContent="4K kare al"}l.toBlob(d=>{if(!d){lc.textContent="Tekrar dene";return}let f=document.createElement("a");f.href=URL.createObjectURL(d),f.download="Y40-"+(Un?"distan":Kt?"kat":ii(wn,En))+"-4K.png",f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),3e4),l.width=l.height=1},"image/png")}),$g=As("seatOut","Tabureyi \xE7ek",()=>{Co=!Co;let n=Co?30:0;Ma.position.z=-n,ba[2]=467+n,ba[3]=505+n,$g.textContent=Co?"Tabureyi it":"Tabureyi \xE7ek",$g.classList.toggle("active",Co),Be.shadowMap.needsUpdate=It=!0}),Mn=ke("#spec"),qs=ke("#services"),uS={K:"K\u0131r\u0131m",\u015E:"\u015Eap",T:"Kaba tesisat",S:"S\u0131va",F:"Yal\u0131t\u0131m ve fayans",M:"Montaj"};Eo.push({id:"L01",oda:"Salon",baslik:"Lambiri",olcu_cm:"Klima y\xFCz\xFC 137 \xD7 256 cm \xB7 Berjer y\xFCz\xFC 153 \xD7 256 cm \xB7 Kal\u0131nl\u0131k 2,8 cm",panelde_bilgi_metni:"Dikey damarl\u0131, f\xFCme me\u015Fe kaplama tavana kadar uzan\u0131r. Klima yerinde kal\u0131r.",asama:"M",kim:"Marangoz"});var Jh=As("lambiri","Lambiri",()=>{ti.visible=!ti.visible,Lo.visible=!ti.visible,Jh.classList.toggle("active",ti.visible),Jh.setAttribute("aria-pressed",String(ti.visible)),!ti.visible&&Mn.querySelector("select")?.value==="L01"&&(Mn.hidden=!0),It=Be.shadowMap.needsUpdate=!0});Jh.classList.add("active");Jh.setAttribute("aria-pressed","true");As("details","Detaylar",()=>{Mn.hidden?Mi(Eo.find(n=>n.oda===Op[k1[ii(wn,En)]])?.id||"M02"):Mn.hidden=!0});var hS={M12:"Y293\u2013488 \xB7 X242,5 \xB7 kuzeyde park 88,5 cm, 30 cm \xE7ekince 58,5 cm",M13:"Merkez X242,5 Y390,5 \xB7 iki y\xFCz +70 cm",C01:"40 \xD7 27 \xD7 62,6 cm \xF6rnek g\xF6vde \xB7 mevcut baca a\xE7\u0131k, yeni delik yok",B04:"2 \xD7 30 \xD7 30 \xD7 6 cm net \xB7 +89 / +126"},Qg={M03:"SCH-P34100 \xB7 spiral du\u015F, \u015Felale ve bardak y\u0131kay\u0131c\u0131.",M06:"Bosch SMV4IMX62T \xB7 598 \xD7 815 \xD7 550 mm.",M10:"Haier HSR5918DNMP \xB7 908 \xD7 1775 \xD7 647 mm.",M11:"Bosch HBF514BS1T \xB7 594 \xD7 595 \xD7 548 mm. PCP6A5I90 \xB7 582 \xD7 45 \xD7 520 mm. DFT63CA21T \xB7 600 \xD7 175 \xD7 280 mm.",S03:"Samsung Q60D 65\u2033 \xB7 1450,9 \xD7 831,4 \xD7 25,7 mm.",C03:"Bosch WGK244Z0TR \xB7 598 \xD7 845 \xD7 590 mm. WTH22200TR \xB7 598 \xD7 842 \xD7 613 mm. Ara kit uyumu kontrol edilmeli.",C05:"Robot s\xFCp\xFCrge \xB7 \xD835 cm \xB7 hesap y\xFCksekli\u011Fi 10 cm.",C06:"Dyson V15 Detect \xB7 250 \xD7 1205 \xD7 266 mm.",B06:"Geberit Sigma01 \xB7 246 \xD7 164 \xD7 13 mm.",B07:"VitrA Sento \xB7 365 mm en, 540 mm derinlik."};function Mi(n){ur(!1),sn&&Vi(),Jt&&Ts();let e=Eo.find(i=>i.id===n);if(!e)return;let t=(Qg[n]?"<strong>\xD6l\xE7\xFC referans\u0131</strong> \xB7 "+Qg[n]+"<br><br>":"")+e.panelde_bilgi_metni;Mn.hidden=!1,Mn.innerHTML='<button class="close" aria-label="Kapat">\xD7</button><small>'+e.oda+"\u3000/\u3000"+n+"</small><h2>"+e.baslik+"</h2><b>\xD6l\xE7\xFC</b>"+(hS[n]||e.olcu_cm)+"<p>"+t+"</p><b>A\u015Fama</b><p>"+e.asama.split(" ").map(i=>uS[i]).join(" \u2192 ")+"</p><b>Usta</b><p>"+e.kim+'</p><select aria-label="Detay se\xE7">'+Eo.map(i=>'<option value="'+i.id+'">'+i.id+" \xB7 "+i.baslik+"</option>").join("")+"</select>",Mn.querySelector("select").value=n,Mn.querySelector("select").onchange=i=>Mi(i.target.value),Mn.querySelector("button").onclick=()=>Mn.hidden=!0,Mn.scrollTop=0}var Hh;Be.domElement.addEventListener("pointerdown",n=>Hh=[n.clientX,n.clientY]);var dS=[["C03",70,130,807.75,818.75,52,155],["S02",0,8,210,646,176,240],["S02",65,128,0,20,0,256],["S02",0,9,911,1032,179,240],["S02",106,226,1226,1235,177,240],["S06",384,403,525,529,105,115],["G03",155,218,704.75,741.75,20,88],["H03",307,510,540,556,1,220],["H03",290,314,638.25,818.25,210,220],["B13",311.25,496,1220,1234,0,101],["M03",12,38,330,347,92,131],["M02",12,62,274,375,65,94],["M01",6,68,212,620+re,85,88.5],["M05",8,110,239,276,9,84],["M04",8,66,276,386,10,68],["M06",7,69,386,446,9,86],["M08",8,108,446,495,9,85],["M07",7,115,620+re,679+re,8,86],["M09",0,34,374,493,146,269],["M10",115,290,585+re,679+re,0,269],["M11",7,68,496,557,10,162],["M13",212,275,323,458,0,89],["M12",182,303,293,488,90,94],["M14",0,54,111.1,212.2,0,269],["M15",0,31,383,493,90,146],["B02",402.5,496,1180,1208,214,223],["B03",310.25,496,1150,1235,-3,1],["B04",378,408,1234,1241,89,156],["B05",477,497,1151,1216,32,166],["B06",301.75,317.25,1052,1111,54,117],["B07",316.75,370.75,1063,1099,8,48],["B06",310.25,331.25,1052,1110,118,269],["B10",468.5,489.5,1072+lt,1096+lt,99,109],["B09",446.5,496.5,1045+lt,1116+lt,27,88],["B11",469.5,496.5,1045+lt,1116+lt,110,192],["B12",432.44,496.5,963.5,1034.5,0,269],["B12",484.5,497.5,1129,1147,80,147],["C01",0,31,710.75,750.75,115,190],["C03",7,130,757.75,817.75,17,181],["C04",120,132,749,761,-1,2],["C05",230,291,706.75,743.75,0,91],["C06",75,100,706.75,732.75,16,142],["C07",312.25,316.25,638.25,729.25,0,207],["S04",383.5,493.5,153,180,211,245],["S01",510,766,164,186,1,263],["S02",839,859,214,482.5,0,260],["S03",587,735,515,528,78,165],["S03",560,760,488,528,18,43],["H01",497,507,714,772,221.5,257.5],["E02",514.5,855,1153,1235,0,269],["E01",559,830,834,912,50,189],["J01",100,190,836,862,211,245],["J01",232,292,1034.08,1235,0,269],["A01",715,860,-47,134,0,96],["B01",370.5,496,1149,1150,0,208]];Be.domElement.addEventListener("pointerup",n=>{if(Kt||Jt||!Hh||Math.hypot(n.clientX-Hh[0],n.clientY-Hh[1])>5)return;let e=new po;e.setFromCamera(new le(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),bi);let t=e.intersectObjects(Gt.children.filter(i=>i.visible&&i!==rr&&i!==Ac),!0);for(let i of t){let{x:s,y:r,z:a}=i.point;if(s=-s,a=-a,i.object.material===Fp&&!n.shiftKey)return Mi("B01");for(let l=i.object;l;l=l.parent)if(l.userData.detail)return Mi(l.userData.detail);if(i.object.material===sm||i.object.material===Dr)return Mi(s>800||a<100?"S02":"S01");let o=dS.find(([,l,c,u,h,d,f])=>s>=l-.1&&s<=c+.1&&a>=u-.1&&a<=h+.1&&r>=d-.1&&r<=f+.1);if(o)return Mi(o[0]);if(r<7.6&&r>0)return Mi("G01");if(r>=244)return Mi(ii(wn,En)==="hol"?"H02":"S05");if(!i.object.material.transparent)break}t[0]?.object.material===Fp?Mi("B01"):Mn.hidden=!0});var e1=["Su","Gider","Elektrik"],U1=["#136986","#92512d","#876612"],Ta=[];function Vt(n,e,t,...i){for(let[s,r,a]of i)Ta.push({k:n,i:e,desc:t,a:s,b:r,z:a})}Vt(0,19,"Ana vana se\xE7enekleri",[309+Tt,1064,55],[309+Tt,1020,55],[186,697+j,55]);Vt(0,20,"G\xFCne\u015F",[309+Tt,1072,175]);Vt(0,21,"Termosifon rezervi",[32,697+j,75],[42,697+j,75]);Vt(1,21,"Emniyet tahliyesi",[52,697+j,62]);Vt(0,22,"Kombi rezervi",[0,721+j,100]);Vt(1,22,"Yo\u011Fu\u015Fma",[0,738+j,48]);Vt(0,23,"Makine vanas\u0131",[115,807+Se,105]);Vt(1,23,"Y\u0131kama / kurutma",[105,807+Se,70],[125,807+Se,70]);Vt(1,24,"Yer s\xFCzgeci",[126,755,-.5]);Vt(0,24,"Robot \u2022 bo\u015F yer",[235,697+j,40]);Vt(1,24,"Robot \u2022 bo\u015F yer",[235,697+j,25]);Vt(0,25,"Evye / makine / filtre",[7,346,52],[7,330,52],[7,358,52],[7,318,52]);Vt(1,25,"Evye ve sifon",[7,338,47],[7,358,57]);Vt(1,26,"PM_D \u2022 \xFCst dirse\u011Fi \xF6l\xE7, Y705 veya 728",[8,728,null]);Vt(0,27,"Buzdolab\u0131 rezervi",[141,679+re,40]);Vt(0,28,"Du\u015F",[497.5+ie,1166,110],[497.5+ie,1185,90],[497.5+ie,1194,220]);Vt(1,29,"\xC7izgi kanal",[392.5,1219.5,-1.39]);Vt(1,29,"PM_K \u2022 \xFCst dirse\u011Fi \xF6l\xE7, X484,5 veya 494,5",[484.5,1228,null]);Vt(1,30,"WC",[315.5+Tt,1081,22]);Vt(0,30,"Rezervuar / taharet",[315.5+Tt,1081,105],[315.5+Tt,1057,65]);Vt(0,31,"Lavabo",[488+ie,1080+lt,103]);Vt(1,31,"Lavabo",[488+ie,1080+lt,52]);Vt(0,33,"Ka\xE7ak alg\u0131s\u0131",[25,333,0],[69,765+Se,0],[184,705+j,0],[476+ie,1080+lt,0]);Vt(0,34,"Balkon \u2022 beklemede",[738,134,60]);Vt(1,38,"Salon klima",[406,153,207]);Vt(1,39,"\xC7ocuk klima",[106,824+va,212],[0,870,208]);Vt(1,40,"Ebeveyn klima",[740,834,212],[860,867,208]);var F1=[["76"],["73","74"],["75"],["71","72","122"],["58","69","70"],[...Array.from({length:6},(n,e)=>String(e+59)),"78","79"],["77"],["92","93"],["88","89","90","91","07"],[],["85"],["83","84","86","87","121"],["82","50","51","52"],[],["80","81"],["53","54","55","56","118"],["57","95","108"],[],["109","110","111"]];F1[rc.findIndex(n=>n[0].startsWith("J01 \xB7 119"))]=["119","120"];for(let n of ir){if(n.type==="Kumanda")continue;let e=zi[n.net]&&n.type==="Anahtar"?12:F1.findIndex(t=>t?.includes(n.id));Vt(2,e,n.id+" "+n.name+(rc[e]?.[0].includes("\xC7AKI\u015EMA")?" \u2022 \xE7ak\u0131\u015Fma":""),[n.a,n.b,n.z])}for(let[n,e,...t]of[["Ada merkezi",4,[242.5,390.5,0]],["Ayna",8,[498+ie,1080+lt,183]],["Fan",9,[353,1235,218],[420,945.75,200]],["TS",10,[148,807+Se,150]],["Gece",14,[405,880,269]],["Data / g\xFC\xE7",15,[660,527,31],[680,527,31],[680,527,119]],["Ka\xE7ak",17,[220,697+j,130]]])Vt(2,e,n+" \u2022 aday",...t);function Vi(){Wn&&qo(),Jt&&Ts(),ur(!1),sn=!sn,Mn.hidden=!0,qs.hidden=!sn,cS.classList.toggle("active",sn),document.body.classList.toggle("services",sn),sn?(Jg=Kt,si(!0),Qs=null,yc()):(z1(),si(Jg))}jh.addEventListener("pointerdown",()=>{sn&&Vi()},!0);ke("#el").onclick=()=>{sn&&Vi(),Mn.hidden=!0,Ts()};ke("#bird").addEventListener("click",n=>{sn&&(n.stopImmediatePropagation(),Vi())},!0);ke("#fuse").addEventListener("click",()=>{sn&&Vi()},!0);function yc(){let n=Ta[Qs],e=n&&rc[n.i];qs.innerHTML='<button class="close">\xD7</button><h2>Tesisat</h2>'+e1.map((i,s)=>'<label><input type="checkbox" '+(xa[s]?"checked":"")+">"+i+"</label>").join("")+"<p>XYZ \xB7 cm\u3000/\u3000Adaylar saha teyidi bekliyor.</p>"+(n?"<b>"+n.desc+" \xB7 "+[n.a,n.b,n.z??"?"].join(" / ")+"</b><p>"+(e?e.join(" \xB7 ").replaceAll("**","").replace("270/420","270/412").replace("Y393","Y385").replace("260/420","260/412").replace("Y450 +60","Y442 +60"):"Elektrik men\xFCs\xFCnden devreyi izleyin.")+"</p>":"")+"<details><summary>Hava, baca ve gaz notlar\u0131</summary>"+rc.slice(35).map(i=>"<p>"+i.join(" \xB7 ")+"</p>").join("")+"</details>"+Ta.map((i,s)=>xa[i.k]?'<button class="row '+(s===Qs?"sel":"")+'" data-row="'+s+'">'+i.desc+"<small>"+e1[i.k]+"\u3000"+[i.a,i.b,i.z??"?"].join(" / ")+"</small></button>":"").join(""),qs.querySelector(".close").onclick=Vi,qs.querySelectorAll("input").forEach((i,s)=>i.onchange=()=>{xa[s]=i.checked,Qs=null,yc()}),qs.querySelectorAll(".row").forEach(i=>i.onclick=()=>{pi&&z1(),Qs=+i.dataset.row,yc()}),pS();let t=document.createElement("button");t.textContent="TV \xB7 duvar kesiti ve prizler \u2197",t.style="display:block;font-weight:bold;color:#83512d",t.onclick=qo,qs.querySelector("h2").after(t),qs.scrollTop=0,It=!0}function fS(){let n=ke("#wires"),e="";for(let[t,i]of Ta.entries()){if(pi||!xa[i.k])continue;let s=es([i.a,i.b,i.z||0]).project(it),r=(1+s.x)*innerWidth/2,a=(1-s.y)*innerHeight/2;e+='<g data-pt="'+t+'"><circle cx="'+r+'" cy="'+a+'" r="4.6" stroke="white" fill="'+U1[i.k]+'"><title>'+i.desc+"</title></circle></g>"}if(Qs!=null){let t=Ta[Qs],i=es([t.a,t.b,0]).project(it),s=(1+i.x)*innerWidth/2,r=(1-i.y)*innerHeight/2;e+='<circle cx="'+s+'" cy="'+r+'" r="12" stroke="#ab421a" stroke-width="3" fill="none"/>'}n.innerHTML=(pi?"":e)+G1()+(!pi&&xa[2]?H1():"")}ke("#wires").addEventListener("click",n=>{let e=n.target.closest("[data-pt]");e&&(Qs=+e.dataset.pt,yc())});document.head.insertAdjacentHTML("beforeend",`<style>
#services label{white-space:nowrap;display:inline-flex;align-items:center;gap:3px;font-size:13px}#services input{width:16px;height:16px;margin:3px;flex:none}
@media(max-width:970px){
body.services #v canvas,body.services #wires{transform:translateY(-15dvh) scale(.8);transform-origin:center}
body.services #services{max-height:35dvh}body.services #stick,body.services nav,body.services #info{display:none}
}
</style>`);var pi=null,zp=!0,O1=["#ed7528","#1673c8","#ffda37"];function B1(){if(!pi)return;let[n,e]=pi.route[0],[t,i]=pi.stand,s=innerWidth/innerHeight,r=Math.max(240,192/s),a=innerWidth>970?165*r*2/innerHeight:0;it.zoom=it.top/r,it.position.set(-(n+t)/2-a,2050,-(e+i)/2),it.updateMatrixWorld(),it.updateProjectionMatrix(),It=!0}function Gp(n){pi=n,Qs=null,it.zoom=1,ka(),n&&B1(),yc(),It=!0}function z1(){pi=null,it.zoom=1,ka(),It=!0}function pS(){let n=pi,e=document.createElement("div");e.className="acMenu",e.innerHTML='<div class="acLegend">'+["Bak\u0131r","Gider","Elektrik"].map((s,r)=>'<span><i style="background:'+O1[r]+'"></i>'+s+"</span>").join("")+'</div><div class="acTabs">'+Ro.map(s=>'<button data-ac="'+s.code+'" class="'+(n===s?"chosen":"")+'">'+s.room+"</button>").join("")+"</div>",n&&(e.innerHTML+='<section><button id="allAC">\u2190 T\xFCm kat</button><h3>'+n.code+" \xB7 "+n.room+"</h3><small>\xD6N TES\u0130SAT\u3000/\u3000ADAY \xB7 XYZ cm</small><p><strong>K\u0131r\u0131mdan \xF6nce klimac\u0131yla</strong> kotlar\u0131, al\u0131c\u0131y\u0131 ve \xFCr\xFCn \u015Fablonunu do\u011Frulay\u0131n.</p><b>\u0130\xE7 kutu \xB7 "+n.wall+"</b>\u3000"+n.box.join("/")+"<p>Yal\u0131t\u0131ml\u0131 bak\u0131r \xE7ifti, sinyal ve gider. \u0130ki u\xE7 k\xF6r tapal\u0131 ve "+n.code+" etiketli.</p><b>Bak\u0131r \xB7 "+n.size+" BTU/h</b><p>"+n.diam+" \xF6neri \xB7 "+n.via+"<br>"+n.length+" m \xE7\u0131k\u0131\u015Fa \xB7 yakla\u015F\u0131k "+n.full+" m konsola</p><b>D\u0131\u015F cephe \xB7 "+n.out+"</b><p>\xC7\u0131k\u0131\u015F\u3000"+n.exit.join("/")+"<br>Konsol\u3000"+(n.code==="K01"?"G1 ":"")+n.stand.join("/")+"<br>Buat\u3000"+n.junction.join("/")+"</p><b>Yo\u011Fu\u015Fma \xB7 en az %1</b><p>"+n.drain.map(s=>s.join("/")).join(" \u2192 ")+"<br>Ayr\u0131 ini\u015F, hava aral\u0131kl\u0131 sifonlu al\u0131c\u0131 ve pis su aday\u0131. Kot teyidi ve su testi gerekli.</p><b>"+n.net+" \xB7 "+n.pin+" sabit kutu</b><p>"+n.feed.join("/")+" \xB7 Ayr\u0131 sigorta, priz yok. Besleme y\xF6n\xFC modele ba\u011Fl\u0131.</p><p>"+n.caution+"</p></section>"),qs.querySelector("h2").after(e),e.querySelectorAll("[data-ac]").forEach(s=>s.onclick=()=>Gp(Ro.find(r=>r.code===s.dataset.ac))),n&&(e.querySelector("#allAC").onclick=()=>Gp(null));let t=document.createElement("label");t.innerHTML='<input id="cuOn" type="checkbox">Bak\u0131r';let i=t.firstChild;i.checked=zp,i.onchange=()=>{zp=i.checked,It=!0},qs.querySelector("label:last-of-type").after(t)}function G1(){let n="",e=!!pi,t=([i,s])=>{let r=es([i,s,0]).project(it);return[(r.x+1)*innerWidth/2,(1-r.y)*innerHeight/2]};for(let i of pi?[pi]:Ro){let v=function(b,T,x){let S=14+x.length*6.55;return b=Math.max(S/2+3,Math.min(innerWidth-S/2-3,b)),'<g transform="translate('+b+" "+T+')"><rect x="'+-S/2+'" y="-11" width="'+S+'" height="22" rx="3" fill="#203b32"/><text text-anchor="middle" y="4" fill="white" font-size="12">'+x+"</text></g>"},s=i.code==="K02"?-1:1,[r,a]=t(i.stand),[o,l]=t(i.exit),[c,u]=t(i.junction),[h,d]=t(i.box),f=i.code==="K01",p=f?0:s*(e?40:17),_=f?e?38:14:0,g=e?1:.72,m=i.route.map(t),y=[t(i.feed),...m,[c,u],[c+p,u+_],[r+p,a+_]],M=(b,T)=>{let x=b.map(S=>S.join(",")).join(" ");return'<polyline points="'+x+'" stroke="#222e30" stroke-width="6" fill="none"/><polyline points="'+x+'" stroke="'+O1[T]+'" stroke-width="3.7" fill="none"/>'};n+='<g data-ac="'+i.code+'" stroke-linejoin="round" stroke-linecap="round"><title>'+i.code+" \xB7 "+i.room+"</title>",(!sn||zp)&&(n+=M([...m,[r,l],[r,a],[r+p,a+_]],0)),(!sn||xa[1])&&(n+=M(i.drain.map(t).map(([b,T])=>[b+7,T+7]),1)),(!sn||xa[2])&&(n+=M(y.map(([b,T])=>[b-6,T-6]),2)+'<rect x="'+(c-12)+'" y="'+(u-12)+'" width="12" height="12" rx="2" fill="#ffda37" stroke="#223830"/>'),n+='<circle cx="'+o+'" cy="'+l+'" r="6" fill="white" stroke="#324338" stroke-width="3"/><rect x="'+(h-8)+'" y="'+(d-8)+'" width="16" height="16" rx="2" fill="#263c34" stroke="white" stroke-width="2"/>',n+='<g transform="translate('+(r+p)+" "+(a+_)+") rotate("+(f?90:0)+") scale("+g+')"><rect x="-15" y="-27" width="30" height="54" rx="4" fill="#fffaf0" stroke="#304638" stroke-width="2"/><circle cy="-8" r="10" fill="#59736e"/><path d="M-6 -8 H6 M0 -14 V-2 M-9 11 H9 M-9 16 H9" stroke="#b8c7bf" stroke-width="2"/></g>',n+=v(r+p+(e&&innerWidth>700?s*85:0),a+_+(e?innerWidth>700?0:-44:34),i.code+(e?" \xB7 D\u0131\u015F \xFCnite":"")),e&&(n+=v(h,d-32,"\u0130\xE7 kutu +225")+v(o,l+(i.code==="K01"?-32:34),i.out+" \xE7\u0131k\u0131\u015F")+v(c+(f?35:-s*34),u-16,"Buat")),n+="</g>"}return n}ke("#wires").addEventListener("click",n=>{let e=n.target.closest("[data-ac]");e&&(sn||Vi(),Gp(Ro.find(t=>t.code===e.dataset.ac)))});document.head.insertAdjacentHTML("beforeend",`<style>
.acMenu{font-size:13px}.acLegend,.acTabs{display:flex;gap:7px;margin:8px 0}.acLegend{justify-content:space-between;background:#24382f;color:white;padding:8px;font-size:12px}.acLegend i{vertical-align:middle;display:inline-block;width:16px;height:4px;margin-right:5px}
#services .acTabs button{flex:1;border:1px solid #b2bda9;text-align:center;border-radius:3px}#services .acTabs .chosen{background:#354e40;color:white}
#services section{margin-bottom:12px;padding-bottom:5px;border-bottom:1px solid #999c8e}#services h3{font:27px SerifY;margin:0 0 3px}#services #allAC{float:right;color:#775334}#services section p{line-height:1.35;margin:6px 0 10px}#services>.close{position:sticky;top:0;background:#faf6ed}
</style>`);document.head.insertAdjacentHTML("beforeend",`<style>
body.multiplan.top:not(.services):not(.power) nav{left:auto;right:14px;transform:none;width:auto}
body.multiplan.top:not(.services):not(.power) nav>*:not(#bird){display:none}
body.multiplan.top:not(.services):not(.power) #bird{margin:0}
body.multiplan.top:not(.services) #tools{width:max-content}
@media(max-width:700px){body:not(.top):not(.medya) #tools{top:8px;left:8px;width:calc(100vw - 16px);max-width:100vw}
body:not(.top):not(.medya) #map{top:auto;bottom:86px;width:90px;height:121px}
body:not(.top):not(.medya) header{top:172px;pointer-events:none}
body:not(.top):not(.medya) #tools button,body:not(.top) #tabs a{padding:0 5px;font-size:11.5px}
body:not(.top) #tabs a{display:none}
body:not(.top) header small{display:none}
body:not(.top):not(.medya) #tools button{padding:0 4px}
body:not(.top):not(.medya) header{top:132px}
body:not(.top) #room{font-size:20px}
body:not(.top) #dimmer{bottom:auto;top:225px}}
#dimmer[hidden]{display:none}
body.multiplan.top:not(.services) #key{max-width:calc(100% - 148px);bottom:15px}
@media(max-width:1050px){body.multiplan.top:not(.services) #tools{width:calc(100vw - 20px)}
body.multiplan.top:not(.services) header{display:none}body.multiplan.top #tabs button{padding:0 2px;font-size:11px}body.multiplan.top #key{bottom:9px}}
</style>`);function kc(){let n=Object.keys(ot).some(e=>e!=="mob"&&ot[e]);if(document.body.classList.toggle("multiplan",n&&!sr),!sr&&n&&Kt&&!Jt&&!sn){let e=Math.max(837,570*innerHeight/innerWidth),t=ke("#tools").getBoundingClientRect().bottom+12;e=Math.max(e,710*innerHeight/Math.max(220,innerHeight-t-(innerWidth<1050?80:15))),it.zoom=it.top/e,it.position.set(-430,2050,-(570+(t-(innerWidth<1050?80:15))*e/innerHeight)),it.updateProjectionMatrix(),It=!0}}var sr=new URLSearchParams(location.search).has("kalorifer"),ot={mob:!0,elektrik:!1,su:!1,isi:!1,klima:!1},mS=["E\u015Fyalar","Elektrik","Su / Gider","Is\u0131tma","Klima"],ya=-1;document.head.insertAdjacentHTML("beforeend",`<style>
#tools{max-width:calc(100vw - 370px);top:14px}#tools button{height:33px;padding:0 10px}
#tabs{display:flex;width:100%;justify-content:center;border-bottom:1px solid #faf6e736}
#tabs button,#tabs a{font:600 13px Y;color:white;line-height:34px;height:34px}
#tabs button.active{color:#233c31;background:#f1d095}
#tabs a{padding:0 10px;color:#ffdfad;text-decoration:none}
#heatPanel{position:fixed;right:18px;top:94px;max-height:calc(100dvh - 105px);overflow:auto;width:284px;background:#fffaf2;color:#203c32;padding:17px;box-shadow:0 9px 28px #33281820;z-index:6}
#heatPanel,#heatPanel *{touch-action:pan-y}
#heatPanel h2{font:36px SerifY;margin:0}
#heatPanel small{color:#795532}#heatPanel button{color:inherit;display:block;width:100%;text-align:left;padding:8px 4px;border-bottom:1px solid #ccc5b8;font:14px Y}
#heatPanel b{float:right}#heatPanel button.active{background:#ecdec6}
#heatPanel p{font:13px/1.4 Y}body.heatOnly #tools,body.heatOnly nav,body.heatOnly header,body.heatOnly #stick,body.heatOnly #info{display:none}
body.heatOnly #heatPanel{top:18px;max-height:calc(100dvh - 36px)}
#key{position:fixed;left:18px;bottom:19px;font:13px Y;background:#fffaf2;color:#2c392f;padding:10px 13px;pointer-events:none}
@media(max-width:1050px){#tools{max-width:calc(100vw - 20px);left:10px;top:151px;transform:none}body.top #tools{top:6px}
#tabs{flex-wrap:wrap}#tabs button,#tabs a,#tools button{font-size:12px;padding:0 6px;height:29px;line-height:29px}
#heatPanel,body.heatOnly #heatPanel{top:auto;left:8px;bottom:7px;max-height:31dvh;width:calc(100% - 16px);padding:10px}#key{bottom:75px;font-size:11px;left:8px}
body.heatOnly #key{top:5px;bottom:auto}}
</style>`);var Pa=document.createElement("div");Pa.id="tabs";ke("#tools").prepend(Pa);document.body.insertAdjacentHTML("beforeend",'<aside hidden id="heatPanel"></aside><div hidden id="key"></div>');var uc=ke("#heatPanel"),Uo=ke("#key");function ud(){let n=xt.visible;xt.visible=ot.mob,!n&&ot.mob&&!xc(wn,En)&&Nr(wn,En,Ni,zo),$h.visible=ot.klima||ot.mob,Ho.visible=ot.elektrik||ot.mob,Aa.visible=!Hn&&(ot.isi||ot.mob),er.visible=Hn&&ot.isi,er.visible&&eS(),cd.visible=ot.isi&&Kt,Qh.visible=ot.mob||ot.isi||ot.su,Zh.forEach(e=>e.visible=!0);for(let e in ot){let t=ke("#ly_"+e);t.classList.toggle("active",ot[e]),t.setAttribute("aria-pressed",ot[e])}It=Be.shadowMap.needsUpdate=!0}function gS(){let n=[bs.a0,hi.a0-Dt.siva],e=1e5,t;return Ma.updateWorldMatrix(!0,!0),Ma.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.attributes.position;for(let r=0;r<s.count;r++){let a=new P().fromBufferAttribute(s,r).applyMatrix4(i.matrixWorld),o=new P().fromBufferAttribute(s,r%3===2?r-2:r+1).applyMatrix4(i.matrixWorld),l=-a.x,c=-a.z,u=a.x-o.x,h=a.z-o.z,d=Math.min(1,Math.max(0,((n[0]-l)*u+(n[1]-c)*h)/(u*u+h*h||1))),f=l+u*d,p=c+h*d,_=Math.hypot(n[0]-f,n[1]-p);_<e&&(e=_,t=[f,p])}}),{min:e,nearest:t}}function V1(n,e,t){si(!0),ka(),it.position.set(-n,2050,-e),it.zoom=it.top/t,it.updateProjectionMatrix(),It=!0}function _S(){it.zoom=1,ka(),ya=-1}function vc(n){ya=n,pa[n]||(ya=n=-1);let e=pa[n],t=innerWidth>1050,i=e?Math.max(145,154*innerHeight/innerWidth):Math.max(775,530*innerHeight/innerWidth);t||(i*=1.49),V1((e?e[2]:430)-(t?146*i*2/innerHeight:0),(e?e[3]:590)-(t?0:i*.285),i),uc.innerHTML='<h2>Kalorifer</h2><small>9 kol \xB7 g\xFC\xE7 hesab\u0131 yenilenmeli</small><button id="allRad">\u2196 T\xFCm kat</button>'+pa.map(([s,r,a,o,l,c,u,h,d,f],p)=>'<button data-r="'+p+'" class="'+(p===n?"active":"")+'"><b>'+(h==="\u2014"?"Teyit":h+" W")+"</b>"+s+"\u3000"+r+"<br><small>"+c+" \xD7 "+u+" cm \xB7 "+(d==="Sulu"?d:"Tip "+d)+(f.startsWith("DUR")?" \xB7 \xC7ak\u0131\u015Fma":f.startsWith("TEY\u0130T")?" \xB7 Teyit":"")+"</small></button>").join("")+"<p>"+(e?e[1]+" \xB7 "+e[9]:"Turuncu i\u015Faretler saha teyidi gerektirir. G\xFC\xE7ler oda y\xFCk\xFC pay\u0131d\u0131r.")+'</p><a href="./">Eve d\xF6n</a>',ke("#allRad").onclick=()=>vc(-1),uc.querySelectorAll("[data-r]").forEach(s=>s.onclick=()=>{vc(+s.dataset.r),t||(uc.scrollTop=uc.scrollHeight)})}ke("#bird").addEventListener("click",()=>{Kt&&kc()});function xS(){document.body.classList.add("heatOnly"),ot.mob=!1,ot.isi=!0,uc.hidden=!1,ud(),vc(+(new URLSearchParams(location.search).get("petek")??-1))}Object.keys(ot).forEach((n,e)=>{let t=document.createElement("button");t.id="ly_"+n,t.textContent=mS[e],Pa.append(t),t.onclick=()=>{if(Jt&&Ts(),sn&&Vi(),Mn.hidden=!0,n==="mob"){Wh();let i=document.createElement("canvas");i.width=Be.domElement.width,i.height=Be.domElement.height,i.getContext("2d").drawImage(Be.domElement,0,0),i.style="position:fixed;inset:0;width:100%;height:100%;pointer-events:none",ke("#v").append(i),i.animate([{opacity:1},{opacity:0}],380).onfinish=()=>i.remove()}else _S(),ot[n]||si(!0);ot[n]=!ot[n],ur(ot.elektrik),ud(),kc()}});Pa.insertAdjacentHTML("beforeend",'<a target="_blank" rel="noopener" href="?kalorifer=1">Petek listesi \u2197</a>');Pa.insertAdjacentHTML("beforeend",'<button id="under" aria-pressed="false" aria-label="Kalorifer \u2194 Yerden \u0131s\u0131tma">\u2194 Yerden \u0131s\u0131tma</button>');var ga=ke("#under");ga.onclick=()=>{Hn=!Hn,ga.classList.toggle("active",Hn),ga.setAttribute("aria-pressed",String(Hn)),ga.textContent=Hn?"Yerden \u0131s\u0131tma \u2713":"\u2194 Yerden \u0131s\u0131tma",Pa.querySelector("a").hidden=Hn,!Hn&&!ot.isi&&(Uo.hidden=!0),Jt&&Ts(),sn&&Vi(),Hn&&ot.isi&&!Kt&&si(!0),Hn&&!ot.isi&&ke("#ly_isi").click(),ud(),kc()};Hn&&(ga.classList.add("active"),ga.setAttribute("aria-pressed","true"),ga.textContent="Yerden \u0131s\u0131tma \u2713",Pa.querySelector("a").hidden=!0);ud();function yS(){let n="",e=[],t=([i,s])=>{let r=es([i,s,0]).project(it);return[(r.x+1)*innerWidth/2,(1-r.y)*innerHeight/2]};if(!Object.entries(ot).some(([i,s])=>i!=="mob"&&s)){Uo.hidden=!0;return}for(let i of Ta)if(!(Hn&&i.i===32)&&(i.k===2?ot.elektrik:ot.su)){let[s,r]=t([i.a,i.b]);n+="<g><title>"+i.desc+" \xB7 +"+i.z+' cm</title><circle cx="'+s+'" cy="'+r+'" r="4" stroke="white" fill="'+U1[i.k]+'"/></g>'}if(ot.elektrik){let i=[[300,527],[242.5,527],[242.5,390.5],[210.5,390.5],[276.51,390.5]].map(t);n+='<polyline points="'+i.join(" ")+'" fill="none" stroke="#985021" stroke-width="3"/>';for(let[s,[r,a]]of i.entries())s>1&&(n+='<circle cx="'+r+'" cy="'+a+'" r="4.5" fill="'+(s===2?"#1d423a":"#cd6e20")+'" stroke="white"/>');for(let[s,r,a,o]of[[0,242.5,390.5,"Ada \xB7 1 hat / 2 priz"],[1,395,527.375,"D1 \xB7 Salon"]]){let[l,c]=t([r,a]);n+='<g data-place="'+s+'"><rect x="'+(l-56)+'" y="'+(c-31)+'" width="112" height="21" rx="2" fill="#243125"/><text x="'+l+'" y="'+(c-17)+'" text-anchor="middle" fill="white" font-size="12">'+o+"</text></g>"}}if(ot.su&&e.push("Su / gider"),ot.elektrik&&e.push("Elektrik"),ot.klima&&(n+=G1(),e.push("Klima")),ot.isi){let i=function(r){for(let a of[0,1])n+='<polyline fill="none" stroke-linejoin="round" stroke="'+(a?"#16618c":"#bf4227")+'" stroke-width="'+(a?2:2.5)+'" '+(a?'stroke-dasharray="5 2"':"")+' points="'+r.map(([o,l])=>t([o+(a-.5)*4,l+(a-.5)*4]).join(",")).join(" ")+'"/>'},s=function(r,a,o,l,c){let[u,h]=t([r,a]),d=o.length*7+14;n+='<g data-rad="'+c+'" transform="translate('+u+" "+h+')"><rect x="'+-d/2+'" y="-10" width="'+d+'" height="20" rx="4" fill="'+l+'"/><text text-anchor="middle" fill="white" y="4" font-size="12">'+o+"</text></g>"};if(e.push('<b style="color:#ae381c">\u2501 Gidi\u015F</b>\u3000<b style="color:#126388">\u2504 D\xF6n\xFC\u015F</b>'),i(Hn?[[21,718+j],[21,736+j],[145,736+j],[145,805+Se],[190,805+Se]]:[[-8,721+j],[-8,815+Se],[190,815+Se]]),Hn){let r=function(a,o,l){n+='<polyline stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="'+o+'" stroke-width="'+l+'" points="'+a.map(c=>t(c).join(",")).join(" ")+'"/>'};for(let a of Do)r(a.path,"#b84320",Rn?1.25:1.8),r(a.start,"#b84320",1.3),r(a.end,"#146185",1.35);for(let a of Do){let[o,l]=t([a.x,a.y]);n+='<text x="'+o+'" y="'+l+'" text-anchor="middle" font-size="12" font-weight="bold" paint-order="stroke" stroke="#fffaf1" stroke-width="3" fill="#203c32">'+a.name+"</text>"}e.push("VARSAYIM \xB7 10 devre \xB7 65 mm \u015Fap<br>M mutfak \xB7 S salon \xB7 \xC7M \xE7ama\u015F\u0131r")}else pa.forEach(([r,a,o,l,c,u,h,d,f,p,_],g)=>{if(ya>=0&&g!==ya)return;let m=o+({B:-7,D:7}[c]||0),y=l+({G:7,K:-7}[c]||0);i(_),s(m+(ya>=0?32:0),y,r,/^(DUR|TEYİT)/.test(p)?"#a14b10":"#193f34",g)});if(Hn)for(let[r,a,o,l,c]of[[21,718+j,"Kombi",-8,24],[190,805+Se,"Kollekt\xF6r",0,-21]]){let[u,h]=t([r,a]);n+='<path d="M'+u+" "+h+"l"+l+" "+c+'" stroke="#1b4134"/><text x="'+(u+l)+'" y="'+(h+c+4)+'" text-anchor="middle" font-size="12" paint-order="stroke" stroke="#fffaf1" stroke-width="3" fill="#1b4134">'+o+"</text>"}else s(24,718+j,"Kombi","#293535",-1),s(190,805+Se,"Kollekt\xF6r","#293535",-1)}ke("#wires").innerHTML=n+(ot.elektrik?H1():""),Uo.innerHTML=e.join("\u3000\xB7\u3000"),Uo.hidden=!1}ke("#wires").addEventListener("click",n=>{let e=n.target.closest("[data-place]");if(e)return e.dataset.place==="1"?ur():Mi("M13");let t=n.target.closest("[data-rad]");t&&(sr?vc(+t.dataset.rad):window.open("?kalorifer=1&petek="+t.dataset.rad,"_blank","noopener"))});window.addEventListener("resize",()=>{sr?vc(ya):kc()});var Wn=!1,t1;function qo(){if(!sr){if(ur(!1),sn&&Vi(),Jt&&Ts(),!Wn)t1=[wn,En,Ni,zo,Kt,window.qa.eye],xt.visible=!0,si(!1),Nr(660,335,0,-.04),window.qa.eye=81;else{let[n,e,t,i,s,r]=t1;Nr(n,e,t,i),si(s),window.qa.eye=r,xt.visible=ot.mob,s&&kc()}Wn=!Wn,document.body.classList.toggle("medya",Wn),Ec.visible=Sc.visible=!Wn,td.visible=Wn,Mn.hidden=!0,ke("#medya").classList.toggle("active",Wn),ke("#medya").textContent=Wn?"TV\u2019den d\xF6n":"TV tesisat\u0131",It=Be.shadowMap.needsUpdate=!0}}As("medya","TV tesisat\u0131",qo);document.head.insertAdjacentHTML("beforeend",`<style>
body.medya #tools{width:auto;max-width:95%;top:12px;left:50%;transform:translateX(-50%)}
body.medya #tools>*:not(#medya):not(#details),body.medya header,body.medya #stick,body.medya nav,body.medya #map{display:none}
body.medya #wires{z-index:3}
</style>`);ke("#details").addEventListener("click",n=>{Wn&&(n.stopImmediatePropagation(),Mn.hidden?Mi("S03"):Mn.hidden=!0)},!0);function H1(){let n=es([660,527,0]).project(it),e=(n.x+1)*innerWidth/2,t=(1-n.y)*innerHeight/2;return'<g data-screen="1" transform="translate('+e+" "+t+')"><path d="M-35 0H21" stroke="#693b24" stroke-width="4"/><rect x="-30" y="4" width="60" height="21" fill="#613722" rx="4"/><text y="18" text-anchor="middle" fill="white" font-size="12">TV kesiti</text></g>'}ke("#wires").addEventListener("click",n=>{n.target.closest("[data-screen]")&&qo()});ke("#bird").addEventListener("click",()=>{Wn&&qo()},!0);function vS(){if(Kt||!Wn||Jt||sn)return;let n=ke("#wires"),e="",t=(r,a)=>{let o=es([r,526,a]).project(bi);return[(o.x+1)*innerWidth/2,(1-o.y)*innerHeight/2]};function i(r,a,o){e+='<polyline points="'+r.map(l=>l.join(",")).join(" ")+'" fill="none" stroke="'+a+'" stroke-width="'+o+'" stroke-linecap="round"/>'}function s(r,a,o,l,c,u){let[h,d]=t(r,a),f=o.length*6.8+20,p=Math.max(f/2+4,Math.min(innerWidth-f/2-4,h+c)),_=d+u;i([[h,d],[p,_]],l,1.5),e+='<g data-tv="1" transform="translate('+p+" "+_+')"><rect x="'+-f/2+'" y="-13" width="'+f+'" height="26" rx="4" fill="'+l+'"/><text text-anchor="middle" y="4" font-size="12" fill="white">'+o+"</text></g>"}for(let[r,a]of[[655,"#a94c1c"],[660,"#186587"],[665,"#445c37"],[680,"#452f48"]])i([t(r,31),t(r,119)],a,Rn?2.5:5);s(660,119,"Kutu 20 \xD7 15 cm   +119","#22362e",Rn?60:150,-30),s(655,95,"HDMI   \xD850 mm","#a94c1c",100,0),s(660,79,"CAT6   \xD825 mm","#186587",100,8),s(665,63,"Anten   \xD825 mm","#445c37",100,14),s(680,88,"G\xFC\xE7   \xD832 mm","#452f48",-100,Rn?-43:0),s(613,31,"53\u201355   \xDC\xE7 priz   +31","#22362e",Rn?-16:38,53),n.innerHTML=e}ke("#wires").addEventListener("click",n=>{n.target.closest("[data-tv]")&&Mi("S03")});var Ms={az:.62,el:1.05,dist:0},Zs=new Map,fc=0,hm=0;function MS(){let n=Math.max(2650,1900/vs.aspect);Ms.dist=wr.clamp(Ms.dist||n,700,n*1.35);let{az:e,el:t,dist:i}=Ms,s=Math.cos(t);vs.position.set(-430+i*s*Math.sin(e),60+i*Math.sin(t),-590+i*s*Math.cos(e)),vs.lookAt(-430,60,-590),vs.updateMatrixWorld()}function bS(){if(Un)return si(!1);Wn&&qo(),Jt&&Ts(),sn&&Vi(),Mn.hidden=!0,!sr&&(si(!0),Un=!0,Ms.dist=0,document.body.classList.add("orbit"),ke("#bird").textContent="Ku\u015F bak\u0131\u015F\u0131",ke("#around").textContent="\u0130\xE7eri d\xF6n",ke("#card").hidden=!0,It=!0)}ke("#bird").insertAdjacentHTML("afterend",'<button id="around">D\u0131\u015Ftan bak</button>');ke("#around").onclick=bS;var Mc=Be.domElement;Mc.addEventListener("pointerdown",n=>{Un&&(Zs.set(n.pointerId,[n.clientX,n.clientY]),Zs.size===1&&(hm=0),fc=0,Mc.setPointerCapture(n.pointerId))});Mc.addEventListener("pointermove",n=>{if(!Un||!Zs.has(n.pointerId))return;let[e,t]=Zs.get(n.pointerId);if(Zs.set(n.pointerId,[n.clientX,n.clientY]),hm+=Math.hypot(n.clientX-e,n.clientY-t),Zs.size===1)Ms.az-=(n.clientX-e)*.006,Ms.el=wr.clamp(Ms.el+(n.clientY-t)*.005,.42,1.5);else{let[i,s]=[...Zs.values()],r=Math.hypot(i[0]-s[0],i[1]-s[1]);fc&&(Ms.dist*=fc/Math.max(20,r)),fc=r}It=!0});function SS(n){if(!Zs.delete(n.pointerId)||(fc=0,!Un||n.type!=="pointerup"||Zs.size||hm>8))return;let e=new po;e.setFromCamera(new le(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),vs);let t=e.ray.intersectPlane(new qn(new P(0,1,0),0),new P),i=t&&ii(-t.x,-t.z);ke("#card").hidden=!i,i&&(ke("#card").textContent=om[i]+"\u3000\xB7\u3000\u0130\xE7eri gir \u2192",ke("#card").onclick=()=>Nr(-t.x,-t.z,lm[i]))}for(let n of["pointerup","pointercancel"])Mc.addEventListener(n,SS);Mc.addEventListener("wheel",n=>{Un&&(n.preventDefault(),Ms.dist*=Math.exp(n.deltaY*.0012),It=!0)},{passive:!1});document.head.insertAdjacentHTML("beforeend",`<style>body.orbit #map,body.orbit #stick,body.orbit #info,body.power #around,body.services #around{display:none}
body.orbit #v{cursor:grab}nav>#around{background:#e8c987;color:#22301f;font-weight:600;padding:0 14px!important;border:0}nav>#around:hover{color:#000}body.multiplan.top:not(.services):not(.power) nav>#around{display:block}
@media(max-width:700px){nav{max-width:calc(100vw - 12px);padding:0 9px!important;gap:6px!important}nav>svg{display:none}nav input{width:15vw}nav button{padding:0 0 0 7px!important;font-size:12.5px}}</style>`);var n1=performance.now();function W1(n){requestAnimationFrame(W1);let e=Math.min(.3,(n-n1)/1e3);n1=n;let t=_c+(Ji.KeyW||Ji.ArrowUp||0)-(Ji.KeyS||Ji.ArrowDown||0),i=gc+(Ji.KeyD||Ji.ArrowRight||0)-(Ji.KeyA||Ji.ArrowLeft||0);if(!Wn&&!Kt&&(t||i)){let s=e*145/Math.max(1,Math.hypot(t,i))/45,r=(-t*Math.sin(Ni)-i*Math.cos(Ni))*s,a=(t*Math.cos(Ni)-i*Math.sin(Ni))*s;for(let o=0;o<45;o++)xc(wn+r,En)&&(wn+=r),xc(wn,En+a)&&(En+=a);It=!0}if(It){It=!1,mc.visible=Wn||ot.mob||ot.elektrik,Un&&MS(),bi.position.set(-wn,window.qa.eye||160,-En),bi.rotation.set(zo,-Ni,0,"YXZ"),ke("#room").textContent=Un?"D\u0131\u015Ftan":Kt?"Kat plan\u0131":om[ii(wn,En)]||"Ge\xE7i\u015F";for(let s of Ea)s.visible=!Kt&&ii(wn,En)===s.name;if(nS(),Wh(),window.qa.frames++,Un){ke("#wires").innerHTML="",Uo.hidden=!0;return}oS(),sn?fS():!Jt&&Kt&&yS(),vS()}}window.qa={slidesY40:m1,lav:{lavY:lt,lavSocket:i1,light:cc.position.toArray()},circuits:Do,motion:$i,get orbit(){return Un},turnView:Ms,dolly:vs,scene:Gt,cam:bi,roof:Xn,outside:rr,reflectors:Ea,get ek(){return $b()},get stats9(){return{calls:Be.info.render.calls,panels:Zh.length,zones:Do.map(n=>n.name),dpr:Be.getPixelRatio(),spots:rd}},get acEdges(){let n=new on().setFromObject(js,!0);return[-n.max.x,-n.min.x]},get system(){return{heat:Aa.visible,floor:er.visible,count:Do.length,boiler:Qh.visible}},get heatBounds(){return Zh.map(n=>new on().setFromObject(n,!0).min.y)},lights:zi,layers:ot,stoolMeasure:gS,focusPlan:V1,northSeat:Ma,split:js,ortho:it,get acSize(){return new on().setFromObject(js,!0).getSize(new P).toArray()},seams:c1,hvac:Ro,get north(){let n=new on().setFromObject(Ma,!0);return{edge:-n.min.z,net:585+re+n.min.z,park:585+re-ba[3]}},eye:160,detay:Eo,tesis:Ta,showDetail:Mi,frames:0,zone:ii,pins:ir,jump:Nr,view:si,free:xc,record:Kh,blocks:Wo,get state(){return{x:wn,y:En,yaw:Ni,top:Kt,ready:R1,calls:Be.info.render.calls,tri:Be.info.render.triangles}}};Ah.onLoad=()=>It=!0;Promise.all(id).then(()=>{tS(),ka(),C1(),!tr&&Be.extensions.has("EXT_color_buffer_float")&&Qb(),W1(performance.now()),R1=!0,sr&&xS(),ke("#busy").hidden=!0,setTimeout(()=>ke("#info").hidden=!0,4200)}).catch(n=>{ke("#busy").textContent="Model a\xE7\u0131lamad\u0131 \xB7 "+n.message,console.error(n)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
