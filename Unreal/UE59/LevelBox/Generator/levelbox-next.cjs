"use strict";var or=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(n){throw e=[n],n}};function Nn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yt[r&255]+yt[r>>8&255]+yt[r>>16&255]+yt[r>>24&255]+"-"+yt[t&255]+yt[t>>8&255]+"-"+yt[t>>16&15|64]+yt[t>>24&255]+"-"+yt[e&63|128]+yt[e>>8&255]+"-"+yt[e>>16&255]+yt[e>>24&255]+yt[n&255]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]).toLowerCase()}function rt(r,t,e){return Math.max(t,Math.min(e,r))}function sa(r,t){return(r%t+t)%t}function Ki(r,t,e){return(1-e)*r+e*t}function yn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Et(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function po(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ds(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Us(r){r in Wr||(Wr[r]=!0,console.warn(r))}function ra(){let r={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(i,s,c){return this.enabled===!1||s===c||!s||!c||(this.spaces[s].transfer===fi&&(i.r=se(i.r),i.g=se(i.g),i.b=se(i.b)),this.spaces[s].primaries!==this.spaces[c].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===fi&&(i.r=nn(i.r),i.g=nn(i.g),i.b=nn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ys?Cs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,c){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Rs]:{primaries:t,whitePoint:n,transfer:Cs,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:t,whitePoint:n,transfer:fi,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),r}function se(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function nn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function ts(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?mi.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ns(r,t,e,n,i){for(let s=0,c=r.length-3;s<=c;s+=3){Ae.fromArray(r,s);let o=i.x*Math.abs(Ae.x)+i.y*Math.abs(Ae.y)+i.z*Math.abs(Ae.z),h=t.dot(Ae),a=e.dot(Ae),l=n.dot(Ae);if(Math.max(-Math.max(h,a,l),Math.min(h,a,l))>o)return!1}return!0}function ms(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}function _a(r,t,e,n,i,s,c,o){let h;if(t.side===oo?h=n.intersectTriangle(c,s,i,!0,o):h=n.intersectTriangle(i,s,c,t.side===di,o),h===null)return null;ai.copy(o),ai.applyMatrix4(r.matrixWorld);let a=e.ray.origin.distanceTo(ai);return a<e.near||a>e.far?null:{distance:a,point:ai.clone(),object:r}}function ci(r,t,e,n,i,s,c,o,h,a){r.getVertexPosition(o,ii),r.getVertexPosition(h,si),r.getVertexPosition(a,ri);let l=_a(r,t,e,n,ii,si,ri,io);if(l){let u=new F;_e.getBarycoord(io,ii,si,ri,u),i&&(l.uv=_e.getInterpolatedAttribute(i,o,h,a,u,new gt)),s&&(l.uv1=_e.getInterpolatedAttribute(s,o,h,a,u,new gt)),c&&(l.normal=_e.getInterpolatedAttribute(c,o,h,a,u,new F),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let m={a:o,b:h,c:a,normal:new F,materialIndex:0};_e.getNormal(ii,si,ri,m.normal),l.face=m,l.barycoord=u}return l}function go(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function bt(r){let t={};for(let e=0;e<r.length;e++){let n=go(r[e]);for(let i in n)t[i]=n[i]}return t}function hi(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function va(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var di,oo,Fs,_s,ys,vs,Ms,zs,ks,Os,Rn,Bs,Vs,Hs,Gs,Ws,Xs,bs,En,Ss,ws,ao,co,lo,qs,ho,uo,Cn,pi,ui,Ts,Es,As,fo,Ys,Ft,Rs,Cs,fi,Ce,Ps,Is,An,Ls,Pe,yt,Su,ia,gt,re,F,$i,Gr,tt,Qi,Wr,Xr,qr,Nt,Xe,mi,oa,gi,aa,es,Ie,sn,qt,Qt,Vt,Yn,qe,Ye,je,de,pe,Ee,vn,jn,Zn,Ae,ca,Mn,is,Le,te,ss,Jn,me,rs,Kn,os,xi,_t,Ze,Ht,la,ha,ge,$n,Ct,Yr,jr,De,_i,ua,Zr,Je,ee,Qn,bn,fa,da,Jr,Kr,$r,Qr,pa,Ke,as,oe,Gt,ne,cs,ie,$e,Qe,to,ls,hs,us,fs,ds,ps,_e,mo,xe,ti,ut,vt,ma,Pn,yi,dt,ei,ga,At,vi,Mi,ye,xa,Ut,gs,tn,Pt,Sn,mt,Ue,eo,Re,ni,no,ii,si,ri,xs,oi,io,ai,ve,In,bi,Ln,en,so,li,ro,ya,wn,Tn,rn,Dn,Ne,Si,wi,Ti,It,Me,Ei,Ai,Ri,Un,be,Ci,Pi,xo,Ii,js,Ma,Zs,ba,Sa,wa,Ta,Ea,Aa,Ra,Ns,ht,wu,Js=or(()=>{di=0,oo=1,Fs=2,_s=1,ys=100,vs=204,Ms=205,zs=0,ks=1,Os=2,Rn=3,Bs=4,Vs=5,Hs=6,Gs=7,Ws=0,Xs=300,bs=1e3,En=1001,Ss=1002,ws=1003,ao=1006,co=1008,lo=1009,qs=1015,ho=1023,uo=1028,Cn=2300,pi=2301,ui=2302,Ts=2400,Es=2401,As=2402,fo=0,Ys="",Ft="srgb",Rs="srgb-linear",Cs="linear",fi="srgb",Ce=7680,Ps=519,Is=35044,An=2e3,Ls=2001,Pe=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,c=i.length;s<c;s++)i[s].call(this,t);t.target=null}}},yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=Math.PI/180,ia=180/Math.PI;gt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=rt(this.x,t.x,e.x),this.y=rt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=rt(this.x,t,e),this.y=rt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,c=this.y-t.y;return this.x=s*n-c*i+t.x,this.y=s*i+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,c,o){let h=n[i+0],a=n[i+1],l=n[i+2],u=n[i+3],m=s[c+0],f=s[c+1],g=s[c+2],p=s[c+3];if(o===0){t[e+0]=h,t[e+1]=a,t[e+2]=l,t[e+3]=u;return}if(o===1){t[e+0]=m,t[e+1]=f,t[e+2]=g,t[e+3]=p;return}if(u!==p||h!==m||a!==f||l!==g){let x=1-o,d=h*m+a*f+l*g+u*p,_=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let y=Math.sqrt(v),M=Math.atan2(y,d*_);x=Math.sin(x*M)/y,o=Math.sin(o*M)/y}let S=o*_;if(h=h*x+m*S,a=a*x+f*S,l=l*x+g*S,u=u*x+p*S,x===1-o){let y=1/Math.sqrt(h*h+a*a+l*l+u*u);h*=y,a*=y,l*=y,u*=y}}t[e]=h,t[e+1]=a,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,c){let o=n[i],h=n[i+1],a=n[i+2],l=n[i+3],u=s[c],m=s[c+1],f=s[c+2],g=s[c+3];return t[e]=o*g+l*u+h*f-a*m,t[e+1]=h*g+l*m+a*u-o*f,t[e+2]=a*g+l*f+o*m-h*u,t[e+3]=l*g-o*u-h*m-a*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,c=t._order,o=Math.cos,h=Math.sin,a=o(n/2),l=o(i/2),u=o(s/2),m=h(n/2),f=h(i/2),g=h(s/2);switch(c){case"XYZ":this._x=m*l*u+a*f*g,this._y=a*f*u-m*l*g,this._z=a*l*g+m*f*u,this._w=a*l*u-m*f*g;break;case"YXZ":this._x=m*l*u+a*f*g,this._y=a*f*u-m*l*g,this._z=a*l*g-m*f*u,this._w=a*l*u+m*f*g;break;case"ZXY":this._x=m*l*u-a*f*g,this._y=a*f*u+m*l*g,this._z=a*l*g+m*f*u,this._w=a*l*u-m*f*g;break;case"ZYX":this._x=m*l*u-a*f*g,this._y=a*f*u+m*l*g,this._z=a*l*g-m*f*u,this._w=a*l*u+m*f*g;break;case"YZX":this._x=m*l*u+a*f*g,this._y=a*f*u+m*l*g,this._z=a*l*g-m*f*u,this._w=a*l*u-m*f*g;break;case"XZY":this._x=m*l*u-a*f*g,this._y=a*f*u-m*l*g,this._z=a*l*g+m*f*u,this._w=a*l*u+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],c=e[1],o=e[5],h=e[9],a=e[2],l=e[6],u=e[10],m=n+o+u;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(l-h)*f,this._y=(s-a)*f,this._z=(c-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(l-h)/f,this._x=.25*f,this._y=(i+c)/f,this._z=(s+a)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-a)/f,this._x=(i+c)/f,this._y=.25*f,this._z=(h+l)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(c-i)/f,this._x=(s+a)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,c=t._w,o=e._x,h=e._y,a=e._z,l=e._w;return this._x=n*l+c*o+i*a-s*h,this._y=i*l+c*h+s*o-n*a,this._z=s*l+c*a+n*h-i*o,this._w=c*l-n*o-i*h-s*a,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,c=this._w,o=c*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=c,this._x=n,this._y=i,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let f=1-e;return this._w=f*c+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let a=Math.sqrt(h),l=Math.atan2(a,o),u=Math.sin((1-e)*l)/a,m=Math.sin(e*l)/a;return this._w=c*u+this._w*m,this._x=n*u+this._x*m,this._y=i*u+this._y*m,this._z=s*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,c=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*c,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*c,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,c=t.y,o=t.z,h=t.w,a=2*(c*i-o*n),l=2*(o*e-s*i),u=2*(s*n-c*e);return this.x=e+h*a+c*u-o*l,this.y=n+h*l+o*a-s*u,this.z=i+h*u+s*l-c*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=rt(this.x,t.x,e.x),this.y=rt(this.y,t.y,e.y),this.z=rt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=rt(this.x,t,e),this.y=rt(this.y,t,e),this.z=rt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,c=e.x,o=e.y,h=e.z;return this.x=i*h-s*o,this.y=s*c-n*h,this.z=n*o-i*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $i.copy(this).projectOnVector(t),this.sub($i)}reflect(t){return this.sub($i.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$i=new F,Gr=new re,tt=class r{constructor(t,e,n,i,s,c,o,h,a){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,c,o,h,a)}set(t,e,n,i,s,c,o,h,a){let l=this.elements;return l[0]=t,l[1]=i,l[2]=o,l[3]=e,l[4]=s,l[5]=h,l[6]=n,l[7]=c,l[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,c=n[0],o=n[3],h=n[6],a=n[1],l=n[4],u=n[7],m=n[2],f=n[5],g=n[8],p=i[0],x=i[3],d=i[6],_=i[1],v=i[4],S=i[7],y=i[2],M=i[5],b=i[8];return s[0]=c*p+o*_+h*y,s[3]=c*x+o*v+h*M,s[6]=c*d+o*S+h*b,s[1]=a*p+l*_+u*y,s[4]=a*x+l*v+u*M,s[7]=a*d+l*S+u*b,s[2]=m*p+f*_+g*y,s[5]=m*x+f*v+g*M,s[8]=m*d+f*S+g*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],c=t[4],o=t[5],h=t[6],a=t[7],l=t[8];return e*c*l-e*o*a-n*s*l+n*o*h+i*s*a-i*c*h}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],c=t[4],o=t[5],h=t[6],a=t[7],l=t[8],u=l*c-o*a,m=o*h-l*s,f=a*s-c*h,g=e*u+n*m+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return t[0]=u*p,t[1]=(i*a-l*n)*p,t[2]=(o*n-i*c)*p,t[3]=m*p,t[4]=(l*e-i*h)*p,t[5]=(i*s-o*e)*p,t[6]=f*p,t[7]=(n*h-a*e)*p,t[8]=(c*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,c,o){let h=Math.cos(s),a=Math.sin(s);return this.set(n*h,n*a,-n*(h*c+a*o)+c+t,-i*a,i*h,-i*(-a*c+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qi.makeScale(t,e)),this}rotate(t){return this.premultiply(Qi.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qi.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qi=new tt;Wr={};Xr=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qr=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Nt=ra();mi=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xe===void 0&&(Xe=Ds("canvas")),Xe.width=t.width,Xe.height=t.height;let i=Xe.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Xe}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let c=0;c<s.length;c++)s[c]=se(s[c]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(se(e[n]/255)*255):e[n]=se(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},oa=0,gi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let c=0,o=i.length;c<o;c++)i[c].isDataTexture?s.push(ts(i[c].image)):s.push(ts(i[c]))}else s=ts(i);n.url=s}return e||(t.images[this.uuid]=n),n}};aa=0,es=new F,Ie=class r extends Pe{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=En,i=En,s=ao,c=co,o=ho,h=lo,a=r.DEFAULT_ANISOTROPY,l=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aa++}),this.uuid=Nn(),this.name="",this.source=new gi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=c,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=h,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(es).x}get height(){return this.source.getSize(es).y}get depth(){return this.source.getSize(es).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Ss:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Ss:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Xs;Ie.DEFAULT_ANISOTROPY=1;sn=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*i+c[12]*s,this.y=c[1]*e+c[5]*n+c[9]*i+c[13]*s,this.z=c[2]*e+c[6]*n+c[10]*i+c[14]*s,this.w=c[3]*e+c[7]*n+c[11]*i+c[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,h=t.elements,a=h[0],l=h[4],u=h[8],m=h[1],f=h[5],g=h[9],p=h[2],x=h[6],d=h[10];if(Math.abs(l-m)<.01&&Math.abs(u-p)<.01&&Math.abs(g-x)<.01){if(Math.abs(l+m)<.1&&Math.abs(u+p)<.1&&Math.abs(g+x)<.1&&Math.abs(a+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(a+1)/2,S=(f+1)/2,y=(d+1)/2,M=(l+m)/4,b=(u+p)/4,w=(g+x)/4;return v>S&&v>y?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=M/n,s=b/n):S>y?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=M/i,s=w/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=b/s,i=w/s),this.set(n,i,s,e),this}let _=Math.sqrt((x-g)*(x-g)+(u-p)*(u-p)+(m-l)*(m-l));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(u-p)/_,this.z=(m-l)/_,this.w=Math.acos((a+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=rt(this.x,t.x,e.x),this.y=rt(this.y,t.y,e.y),this.z=rt(this.z,t.z,e.z),this.w=rt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=rt(this.x,t,e),this.y=rt(this.y,t,e),this.z=rt(this.z,t,e),this.w=rt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qt=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let c=0,o=s.count;c<o;c++)t.isMesh===!0?t.getVertexPosition(c,Vt):Vt.fromBufferAttribute(s,c),Vt.applyMatrix4(t.matrixWorld),this.expandByPoint(Vt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yn.copy(n.boundingBox)),Yn.applyMatrix4(t.matrixWorld),this.union(Yn)}let i=t.children;for(let s=0,c=i.length;s<c;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vt),Vt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vn),jn.subVectors(this.max,vn),qe.subVectors(t.a,vn),Ye.subVectors(t.b,vn),je.subVectors(t.c,vn),de.subVectors(Ye,qe),pe.subVectors(je,Ye),Ee.subVectors(qe,je);let e=[0,-de.z,de.y,0,-pe.z,pe.y,0,-Ee.z,Ee.y,de.z,0,-de.x,pe.z,0,-pe.x,Ee.z,0,-Ee.x,-de.y,de.x,0,-pe.y,pe.x,0,-Ee.y,Ee.x,0];return!ns(e,qe,Ye,je,jn)||(e=[1,0,0,0,1,0,0,0,1],!ns(e,qe,Ye,je,jn))?!1:(Zn.crossVectors(de,pe),e=[Zn.x,Zn.y,Zn.z],ns(e,qe,Ye,je,jn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qt=[new F,new F,new F,new F,new F,new F,new F,new F],Vt=new F,Yn=new qt,qe=new F,Ye=new F,je=new F,de=new F,pe=new F,Ee=new F,vn=new F,jn=new F,Zn=new F,Ae=new F;ca=new qt,Mn=new F,is=new F,Le=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ca.setFromPoints(t).getCenter(n);let i=0;for(let s=0,c=t.length;s<c;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mn.subVectors(t,this.center);let e=Mn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Mn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(is.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mn.copy(t.center).add(is)),this.expandByPoint(Mn.copy(t.center).sub(is))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},te=new F,ss=new F,Jn=new F,me=new F,rs=new F,Kn=new F,os=new F,xi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,te)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=te.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(te.copy(this.origin).addScaledVector(this.direction,e),te.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ss.copy(t).add(e).multiplyScalar(.5),Jn.copy(e).sub(t).normalize(),me.copy(this.origin).sub(ss);let s=t.distanceTo(e)*.5,c=-this.direction.dot(Jn),o=me.dot(this.direction),h=-me.dot(Jn),a=me.lengthSq(),l=Math.abs(1-c*c),u,m,f,g;if(l>0)if(u=c*h-o,m=c*o-h,g=s*l,u>=0)if(m>=-g)if(m<=g){let p=1/l;u*=p,m*=p,f=u*(u+c*m+2*o)+m*(c*u+m+2*h)+a}else m=s,u=Math.max(0,-(c*m+o)),f=-u*u+m*(m+2*h)+a;else m=-s,u=Math.max(0,-(c*m+o)),f=-u*u+m*(m+2*h)+a;else m<=-g?(u=Math.max(0,-(-c*s+o)),m=u>0?-s:Math.min(Math.max(-s,-h),s),f=-u*u+m*(m+2*h)+a):m<=g?(u=0,m=Math.min(Math.max(-s,-h),s),f=m*(m+2*h)+a):(u=Math.max(0,-(c*s+o)),m=u>0?s:Math.min(Math.max(-s,-h),s),f=-u*u+m*(m+2*h)+a);else m=c>0?-s:s,u=Math.max(0,-(c*m+o)),f=-u*u+m*(m+2*h)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ss).addScaledVector(Jn,m),f}intersectSphere(t,e){te.subVectors(t.center,this.origin);let n=te.dot(this.direction),i=te.dot(te)-n*n,s=t.radius*t.radius;if(i>s)return null;let c=Math.sqrt(s-i),o=n-c,h=n+c;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,c,o,h,a=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,m=this.origin;return a>=0?(n=(t.min.x-m.x)*a,i=(t.max.x-m.x)*a):(n=(t.max.x-m.x)*a,i=(t.min.x-m.x)*a),l>=0?(s=(t.min.y-m.y)*l,c=(t.max.y-m.y)*l):(s=(t.max.y-m.y)*l,c=(t.min.y-m.y)*l),n>c||s>i||((s>n||isNaN(n))&&(n=s),(c<i||isNaN(i))&&(i=c),u>=0?(o=(t.min.z-m.z)*u,h=(t.max.z-m.z)*u):(o=(t.max.z-m.z)*u,h=(t.min.z-m.z)*u),n>h||o>i)||((o>n||n!==n)&&(n=o),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,te)!==null}intersectTriangle(t,e,n,i,s){rs.subVectors(e,t),Kn.subVectors(n,t),os.crossVectors(rs,Kn);let c=this.direction.dot(os),o;if(c>0){if(i)return null;o=1}else if(c<0)o=-1,c=-c;else return null;me.subVectors(this.origin,t);let h=o*this.direction.dot(Kn.crossVectors(me,Kn));if(h<0)return null;let a=o*this.direction.dot(rs.cross(me));if(a<0||h+a>c)return null;let l=-o*me.dot(os);return l<0?null:this.at(l/c,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class r{constructor(t,e,n,i,s,c,o,h,a,l,u,m,f,g,p,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,c,o,h,a,l,u,m,f,g,p,x)}set(t,e,n,i,s,c,o,h,a,l,u,m,f,g,p,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=s,d[5]=c,d[9]=o,d[13]=h,d[2]=a,d[6]=l,d[10]=u,d[14]=m,d[3]=f,d[7]=g,d[11]=p,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ze.setFromMatrixColumn(t,0).length(),s=1/Ze.setFromMatrixColumn(t,1).length(),c=1/Ze.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,c=Math.cos(n),o=Math.sin(n),h=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let m=c*l,f=c*u,g=o*l,p=o*u;e[0]=h*l,e[4]=-h*u,e[8]=a,e[1]=f+g*a,e[5]=m-p*a,e[9]=-o*h,e[2]=p-m*a,e[6]=g+f*a,e[10]=c*h}else if(t.order==="YXZ"){let m=h*l,f=h*u,g=a*l,p=a*u;e[0]=m+p*o,e[4]=g*o-f,e[8]=c*a,e[1]=c*u,e[5]=c*l,e[9]=-o,e[2]=f*o-g,e[6]=p+m*o,e[10]=c*h}else if(t.order==="ZXY"){let m=h*l,f=h*u,g=a*l,p=a*u;e[0]=m-p*o,e[4]=-c*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=c*l,e[9]=p-m*o,e[2]=-c*a,e[6]=o,e[10]=c*h}else if(t.order==="ZYX"){let m=c*l,f=c*u,g=o*l,p=o*u;e[0]=h*l,e[4]=g*a-f,e[8]=m*a+p,e[1]=h*u,e[5]=p*a+m,e[9]=f*a-g,e[2]=-a,e[6]=o*h,e[10]=c*h}else if(t.order==="YZX"){let m=c*h,f=c*a,g=o*h,p=o*a;e[0]=h*l,e[4]=p-m*u,e[8]=g*u+f,e[1]=u,e[5]=c*l,e[9]=-o*l,e[2]=-a*l,e[6]=f*u+g,e[10]=m-p*u}else if(t.order==="XZY"){let m=c*h,f=c*a,g=o*h,p=o*a;e[0]=h*l,e[4]=-u,e[8]=a*l,e[1]=m*u+p,e[5]=c*l,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*l,e[10]=p*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(la,t,ha)}lookAt(t,e,n){let i=this.elements;return Ct.subVectors(t,e),Ct.lengthSq()===0&&(Ct.z=1),Ct.normalize(),ge.crossVectors(n,Ct),ge.lengthSq()===0&&(Math.abs(n.z)===1?Ct.x+=1e-4:Ct.z+=1e-4,Ct.normalize(),ge.crossVectors(n,Ct)),ge.normalize(),$n.crossVectors(Ct,ge),i[0]=ge.x,i[4]=$n.x,i[8]=Ct.x,i[1]=ge.y,i[5]=$n.y,i[9]=Ct.y,i[2]=ge.z,i[6]=$n.z,i[10]=Ct.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,c=n[0],o=n[4],h=n[8],a=n[12],l=n[1],u=n[5],m=n[9],f=n[13],g=n[2],p=n[6],x=n[10],d=n[14],_=n[3],v=n[7],S=n[11],y=n[15],M=i[0],b=i[4],w=i[8],T=i[12],A=i[1],E=i[5],R=i[9],I=i[13],N=i[2],L=i[6],C=i[10],D=i[14],P=i[3],U=i[7],z=i[11],B=i[15];return s[0]=c*M+o*A+h*N+a*P,s[4]=c*b+o*E+h*L+a*U,s[8]=c*w+o*R+h*C+a*z,s[12]=c*T+o*I+h*D+a*B,s[1]=l*M+u*A+m*N+f*P,s[5]=l*b+u*E+m*L+f*U,s[9]=l*w+u*R+m*C+f*z,s[13]=l*T+u*I+m*D+f*B,s[2]=g*M+p*A+x*N+d*P,s[6]=g*b+p*E+x*L+d*U,s[10]=g*w+p*R+x*C+d*z,s[14]=g*T+p*I+x*D+d*B,s[3]=_*M+v*A+S*N+y*P,s[7]=_*b+v*E+S*L+y*U,s[11]=_*w+v*R+S*C+y*z,s[15]=_*T+v*I+S*D+y*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],c=t[1],o=t[5],h=t[9],a=t[13],l=t[2],u=t[6],m=t[10],f=t[14],g=t[3],p=t[7],x=t[11],d=t[15];return g*(+s*h*u-i*a*u-s*o*m+n*a*m+i*o*f-n*h*f)+p*(+e*h*f-e*a*m+s*c*m-i*c*f+i*a*l-s*h*l)+x*(+e*a*u-e*o*f-s*c*u+n*c*f+s*o*l-n*a*l)+d*(-i*o*l-e*h*u+e*o*m+i*c*u-n*c*m+n*h*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],c=t[4],o=t[5],h=t[6],a=t[7],l=t[8],u=t[9],m=t[10],f=t[11],g=t[12],p=t[13],x=t[14],d=t[15],_=u*x*a-p*m*a+p*h*f-o*x*f-u*h*d+o*m*d,v=g*m*a-l*x*a-g*h*f+c*x*f+l*h*d-c*m*d,S=l*p*a-g*u*a+g*o*f-c*p*f-l*o*d+c*u*d,y=g*u*h-l*p*h-g*o*m+c*p*m+l*o*x-c*u*x,M=e*_+n*v+i*S+s*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/M;return t[0]=_*b,t[1]=(p*m*s-u*x*s-p*i*f+n*x*f+u*i*d-n*m*d)*b,t[2]=(o*x*s-p*h*s+p*i*a-n*x*a-o*i*d+n*h*d)*b,t[3]=(u*h*s-o*m*s-u*i*a+n*m*a+o*i*f-n*h*f)*b,t[4]=v*b,t[5]=(l*x*s-g*m*s+g*i*f-e*x*f-l*i*d+e*m*d)*b,t[6]=(g*h*s-c*x*s-g*i*a+e*x*a+c*i*d-e*h*d)*b,t[7]=(c*m*s-l*h*s+l*i*a-e*m*a-c*i*f+e*h*f)*b,t[8]=S*b,t[9]=(g*u*s-l*p*s-g*n*f+e*p*f+l*n*d-e*u*d)*b,t[10]=(c*p*s-g*o*s+g*n*a-e*p*a-c*n*d+e*o*d)*b,t[11]=(l*o*s-c*u*s-l*n*a+e*u*a+c*n*f-e*o*f)*b,t[12]=y*b,t[13]=(l*p*i-g*u*i+g*n*m-e*p*m-l*n*x+e*u*x)*b,t[14]=(g*o*i-c*p*i-g*n*h+e*p*h+c*n*x-e*o*x)*b,t[15]=(c*u*i-l*o*i+l*n*h-e*u*h-c*n*m+e*o*m)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,c=t.x,o=t.y,h=t.z,a=s*c,l=s*o;return this.set(a*c+n,a*o-i*h,a*h+i*o,0,a*o+i*h,l*o+n,l*h-i*c,0,a*h-i*o,l*h+i*c,s*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,c){return this.set(1,n,s,0,t,1,c,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,c=e._y,o=e._z,h=e._w,a=s+s,l=c+c,u=o+o,m=s*a,f=s*l,g=s*u,p=c*l,x=c*u,d=o*u,_=h*a,v=h*l,S=h*u,y=n.x,M=n.y,b=n.z;return i[0]=(1-(p+d))*y,i[1]=(f+S)*y,i[2]=(g-v)*y,i[3]=0,i[4]=(f-S)*M,i[5]=(1-(m+d))*M,i[6]=(x+_)*M,i[7]=0,i[8]=(g+v)*b,i[9]=(x-_)*b,i[10]=(1-(m+p))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ze.set(i[0],i[1],i[2]).length(),c=Ze.set(i[4],i[5],i[6]).length(),o=Ze.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ht.copy(this);let a=1/s,l=1/c,u=1/o;return Ht.elements[0]*=a,Ht.elements[1]*=a,Ht.elements[2]*=a,Ht.elements[4]*=l,Ht.elements[5]*=l,Ht.elements[6]*=l,Ht.elements[8]*=u,Ht.elements[9]*=u,Ht.elements[10]*=u,e.setFromRotationMatrix(Ht),n.x=s,n.y=c,n.z=o,this}makePerspective(t,e,n,i,s,c,o=An,h=!1){let a=this.elements,l=2*s/(e-t),u=2*s/(n-i),m=(e+t)/(e-t),f=(n+i)/(n-i),g,p;if(h)g=s/(c-s),p=c*s/(c-s);else if(o===An)g=-(c+s)/(c-s),p=-2*c*s/(c-s);else if(o===Ls)g=-c/(c-s),p=-c*s/(c-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=m,a[12]=0,a[1]=0,a[5]=u,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=g,a[14]=p,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,s,c,o=An,h=!1){let a=this.elements,l=2/(e-t),u=2/(n-i),m=-(e+t)/(e-t),f=-(n+i)/(n-i),g,p;if(h)g=1/(c-s),p=c/(c-s);else if(o===An)g=-2/(c-s),p=-(c+s)/(c-s);else if(o===Ls)g=-1/(c-s),p=-s/(c-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=0,a[12]=m,a[1]=0,a[5]=u,a[9]=0,a[13]=f,a[2]=0,a[6]=0,a[10]=g,a[14]=p,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ze=new F,Ht=new _t,la=new F(0,0,0),ha=new F(1,1,1),ge=new F,$n=new F,Ct=new F,Yr=new _t,jr=new re,De=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],c=i[4],o=i[8],h=i[1],a=i[5],l=i[9],u=i[2],m=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-c,s)):(this._x=Math.atan2(m,a),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(h,a)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-c,a)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-c,a));break;case"YZX":this._z=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,a),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(m,a),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jr.setFromEuler(this),this.setFromQuaternion(jr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};De.DEFAULT_ORDER="XYZ";_i=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ua=0,Zr=new F,Je=new re,ee=new _t,Qn=new F,bn=new F,fa=new F,da=new re,Jr=new F(1,0,0),Kr=new F(0,1,0),$r=new F(0,0,1),Qr={type:"added"},pa={type:"removed"},Ke={type:"childadded",child:null},as={type:"childremoved",child:null},oe=class r extends Pe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new De,n=new re,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new tt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _i,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Je.setFromAxisAngle(t,e),this.quaternion.multiply(Je),this}rotateOnWorldAxis(t,e){return Je.setFromAxisAngle(t,e),this.quaternion.premultiply(Je),this}rotateX(t){return this.rotateOnAxis(Jr,t)}rotateY(t){return this.rotateOnAxis(Kr,t)}rotateZ(t){return this.rotateOnAxis($r,t)}translateOnAxis(t,e){return Zr.copy(t).applyQuaternion(this.quaternion),this.position.add(Zr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jr,t)}translateY(t){return this.translateOnAxis(Kr,t)}translateZ(t){return this.translateOnAxis($r,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ee.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qn.copy(t):Qn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ee.lookAt(bn,Qn,this.up):ee.lookAt(Qn,bn,this.up),this.quaternion.setFromRotationMatrix(ee),i&&(ee.extractRotation(i.matrixWorld),Je.setFromRotationMatrix(ee),this.quaternion.premultiply(Je.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qr),Ke.child=t,this.dispatchEvent(Ke),Ke.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pa),as.child=t,this.dispatchEvent(as),as.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ee.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ee.multiply(t.parent.matrixWorld)),t.applyMatrix4(ee),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qr),Ke.child=t,this.dispatchEvent(Ke),Ke.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,t,fa),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,da,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,c=i.length;s<c;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let a=0,l=h.length;a<l;a++){let u=h[a];s(t.shapes,u)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,a=this.material.length;h<a;h++)o.push(s(t.materials,this.material[h]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];i.animations.push(s(t.animations,h))}}if(e){let o=c(t.geometries),h=c(t.materials),a=c(t.textures),l=c(t.images),u=c(t.shapes),m=c(t.skeletons),f=c(t.animations),g=c(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),a.length>0&&(n.textures=a),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function c(o){let h=[];for(let a in o){let l=o[a];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};oe.DEFAULT_UP=new F(0,1,0);oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gt=new F,ne=new F,cs=new F,ie=new F,$e=new F,Qe=new F,to=new F,ls=new F,hs=new F,us=new F,fs=new sn,ds=new sn,ps=new sn,_e=class r{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gt.subVectors(t,e),i.cross(Gt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Gt.subVectors(i,e),ne.subVectors(n,e),cs.subVectors(t,e);let c=Gt.dot(Gt),o=Gt.dot(ne),h=Gt.dot(cs),a=ne.dot(ne),l=ne.dot(cs),u=c*a-o*o;if(u===0)return s.set(0,0,0),null;let m=1/u,f=(a*h-o*l)*m,g=(c*l-o*h)*m;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ie)===null?!1:ie.x>=0&&ie.y>=0&&ie.x+ie.y<=1}static getInterpolation(t,e,n,i,s,c,o,h){return this.getBarycoord(t,e,n,i,ie)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ie.x),h.addScaledVector(c,ie.y),h.addScaledVector(o,ie.z),h)}static getInterpolatedAttribute(t,e,n,i,s,c){return fs.setScalar(0),ds.setScalar(0),ps.setScalar(0),fs.fromBufferAttribute(t,e),ds.fromBufferAttribute(t,n),ps.fromBufferAttribute(t,i),c.setScalar(0),c.addScaledVector(fs,s.x),c.addScaledVector(ds,s.y),c.addScaledVector(ps,s.z),c}static isFrontFacing(t,e,n,i){return Gt.subVectors(n,e),ne.subVectors(t,e),Gt.cross(ne).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gt.subVectors(this.c,this.b),ne.subVectors(this.a,this.b),Gt.cross(ne).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,c,o;$e.subVectors(i,n),Qe.subVectors(s,n),ls.subVectors(t,n);let h=$e.dot(ls),a=Qe.dot(ls);if(h<=0&&a<=0)return e.copy(n);hs.subVectors(t,i);let l=$e.dot(hs),u=Qe.dot(hs);if(l>=0&&u<=l)return e.copy(i);let m=h*u-l*a;if(m<=0&&h>=0&&l<=0)return c=h/(h-l),e.copy(n).addScaledVector($e,c);us.subVectors(t,s);let f=$e.dot(us),g=Qe.dot(us);if(g>=0&&f<=g)return e.copy(s);let p=f*a-h*g;if(p<=0&&a>=0&&g<=0)return o=a/(a-g),e.copy(n).addScaledVector(Qe,o);let x=l*g-f*u;if(x<=0&&u-l>=0&&f-g>=0)return to.subVectors(s,i),o=(u-l)/(u-l+(f-g)),e.copy(i).addScaledVector(to,o);let d=1/(x+p+m);return c=p*d,o=m*d,e.copy(n).addScaledVector($e,c).addScaledVector(Qe,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xe={h:0,s:0,l:0},ti={h:0,s:0,l:0};ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ft){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Nt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Nt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Nt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Nt.workingColorSpace){if(t=sa(t,1),e=rt(e,0,1),n=rt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,c=2*n-s;this.r=ms(c,s,t+1/3),this.g=ms(c,s,t),this.b=ms(c,s,t-1/3)}return Nt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,c=i[1],o=i[2];switch(c){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],c=s.length;if(c===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ft){let n=mo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=se(t.r),this.g=se(t.g),this.b=se(t.b),this}copyLinearToSRGB(t){return this.r=nn(t.r),this.g=nn(t.g),this.b=nn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ft){return Nt.workingToColorSpace(vt.copy(this),t),Math.round(rt(vt.r*255,0,255))*65536+Math.round(rt(vt.g*255,0,255))*256+Math.round(rt(vt.b*255,0,255))}getHexString(t=Ft){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Nt.workingColorSpace){Nt.workingToColorSpace(vt.copy(this),e);let n=vt.r,i=vt.g,s=vt.b,c=Math.max(n,i,s),o=Math.min(n,i,s),h,a,l=(o+c)/2;if(o===c)h=0,a=0;else{let u=c-o;switch(a=l<=.5?u/(c+o):u/(2-c-o),c){case n:h=(i-s)/u+(i<s?6:0);break;case i:h=(s-n)/u+2;break;case s:h=(n-i)/u+4;break}h/=6}return t.h=h,t.s=a,t.l=l,t}getRGB(t,e=Nt.workingColorSpace){return Nt.workingToColorSpace(vt.copy(this),e),t.r=vt.r,t.g=vt.g,t.b=vt.b,t}getStyle(t=Ft){Nt.workingToColorSpace(vt.copy(this),t);let e=vt.r,n=vt.g,i=vt.b;return t!==Ft?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xe),this.setHSL(xe.h+t,xe.s+e,xe.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xe),t.getHSL(ti);let n=Ki(xe.h,ti.h,e),i=Ki(xe.s,ti.s,e),s=Ki(xe.l,ti.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vt=new ut;ut.NAMES=mo;ma=0,Pn=class extends Pe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=_s,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vs,this.blendDst=Ms,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Rn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ps,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ce,this.stencilZFail=Ce,this.stencilZPass=Ce,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ms&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ps&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ce&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ce&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ce&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let c=[];for(let o in s){let h=s[o];delete h.metadata,c.push(h)}return c}if(e){let s=i(t.textures),c=i(t.images);s.length>0&&(n.textures=s),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new De,this.combine=Ws,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dt=new F,ei=new gt,ga=0,At=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ga++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Is,this.updateRanges=[],this.gpuType=qs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix3(t),this.setXY(e,ei.x,ei.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dt.fromBufferAttribute(this,e),dt.applyMatrix3(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dt.fromBufferAttribute(this,e),dt.applyMatrix4(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dt.fromBufferAttribute(this,e),dt.applyNormalMatrix(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dt.fromBufferAttribute(this,e),dt.transformDirection(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Et(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Et(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Et(e,this.array),n=Et(n,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Is&&(t.usage=this.usage),t}},vi=class extends At{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Mi=class extends At{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ye=class extends At{constructor(t,e,n){super(new Float32Array(t),e,n)}},xa=0,Ut=new _t,gs=new oe,tn=new F,Pt=new qt,Sn=new qt,mt=new F,Ue=class r extends Pe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xa++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(po(t)?Mi:vi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new tt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ut.makeRotationFromQuaternion(t),this.applyMatrix4(Ut),this}rotateX(t){return Ut.makeRotationX(t),this.applyMatrix4(Ut),this}rotateY(t){return Ut.makeRotationY(t),this.applyMatrix4(Ut),this}rotateZ(t){return Ut.makeRotationZ(t),this.applyMatrix4(Ut),this}translate(t,e,n){return Ut.makeTranslation(t,e,n),this.applyMatrix4(Ut),this}scale(t,e,n){return Ut.makeScale(t,e,n),this.applyMatrix4(Ut),this}lookAt(t){return gs.lookAt(t),gs.updateMatrix(),this.applyMatrix4(gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tn).negate(),this.translate(tn.x,tn.y,tn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let c=t[i];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Pt.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Pt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Pt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Pt.min),this.boundingBox.expandByPoint(Pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Pt.setFromBufferAttribute(t),e)for(let s=0,c=e.length;s<c;s++){let o=e[s];Sn.setFromBufferAttribute(o),this.morphTargetsRelative?(mt.addVectors(Pt.min,Sn.min),Pt.expandByPoint(mt),mt.addVectors(Pt.max,Sn.max),Pt.expandByPoint(mt)):(Pt.expandByPoint(Sn.min),Pt.expandByPoint(Sn.max))}Pt.getCenter(n);let i=0;for(let s=0,c=t.count;s<c;s++)mt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(mt));if(e)for(let s=0,c=e.length;s<c;s++){let o=e[s],h=this.morphTargetsRelative;for(let a=0,l=o.count;a<l;a++)mt.fromBufferAttribute(o,a),h&&(tn.fromBufferAttribute(t,a),mt.add(tn)),i=Math.max(i,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let c=this.getAttribute("tangent"),o=[],h=[];for(let w=0;w<n.count;w++)o[w]=new F,h[w]=new F;let a=new F,l=new F,u=new F,m=new gt,f=new gt,g=new gt,p=new F,x=new F;function d(w,T,A){a.fromBufferAttribute(n,w),l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),m.fromBufferAttribute(s,w),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,A),l.sub(a),u.sub(a),f.sub(m),g.sub(m);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(p.copy(l).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),x.copy(u).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(E),o[w].add(p),o[T].add(p),o[A].add(p),h[w].add(x),h[T].add(x),h[A].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let w=0,T=_.length;w<T;++w){let A=_[w],E=A.start,R=A.count;for(let I=E,N=E+R;I<N;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new F,S=new F,y=new F,M=new F;function b(w){y.fromBufferAttribute(i,w),M.copy(y);let T=o[w];v.copy(T),v.sub(y.multiplyScalar(y.dot(T))).normalize(),S.crossVectors(M,T);let E=S.dot(h[w])<0?-1:1;c.setXYZW(w,v.x,v.y,v.z,E)}for(let w=0,T=_.length;w<T;++w){let A=_[w],E=A.start,R=A.count;for(let I=E,N=E+R;I<N;I+=3)b(t.getX(I+0)),b(t.getX(I+1)),b(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let i=new F,s=new F,c=new F,o=new F,h=new F,a=new F,l=new F,u=new F;if(t)for(let m=0,f=t.count;m<f;m+=3){let g=t.getX(m+0),p=t.getX(m+1),x=t.getX(m+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,p),c.fromBufferAttribute(e,x),l.subVectors(c,s),u.subVectors(i,s),l.cross(u),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),o.add(l),h.add(l),a.add(l),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(p,h.x,h.y,h.z),n.setXYZ(x,a.x,a.y,a.z)}else for(let m=0,f=e.count;m<f;m+=3)i.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),c.fromBufferAttribute(e,m+2),l.subVectors(c,s),u.subVectors(i,s),l.cross(u),n.setXYZ(m+0,l.x,l.y,l.z),n.setXYZ(m+1,l.x,l.y,l.z),n.setXYZ(m+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mt.fromBufferAttribute(t,e),mt.normalize(),t.setXYZ(e,mt.x,mt.y,mt.z)}toNonIndexed(){function t(o,h){let a=o.array,l=o.itemSize,u=o.normalized,m=new a.constructor(h.length*l),f=0,g=0;for(let p=0,x=h.length;p<x;p++){o.isInterleavedBufferAttribute?f=h[p]*o.data.stride+o.offset:f=h[p]*l;for(let d=0;d<l;d++)m[g++]=a[f++]}return new At(m,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let h=i[o],a=t(h,n);e.setAttribute(o,a)}let s=this.morphAttributes;for(let o in s){let h=[],a=s[o];for(let l=0,u=a.length;l<u;l++){let m=a[l],f=t(m,n);h.push(f)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let o=0,h=c.length;o<h;o++){let a=c[o];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let a in h)h[a]!==void 0&&(t[a]=h[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let a=n[h];t.data.attributes[h]=a.toJSON(t.data)}let i={},s=!1;for(let h in this.morphAttributes){let a=this.morphAttributes[h],l=[];for(let u=0,m=a.length;u<m;u++){let f=a[u];l.push(f.toJSON(t.data))}l.length>0&&(i[h]=l,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let a in i){let l=i[a];this.setAttribute(a,l.clone(e))}let s=t.morphAttributes;for(let a in s){let l=[],u=s[a];for(let m=0,f=u.length;m<f;m++)l.push(u[m].clone(e));this.morphAttributes[a]=l}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let a=0,l=c.length;a<l;a++){let u=c[a];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eo=new _t,Re=new xi,ni=new Le,no=new F,ii=new F,si=new F,ri=new F,xs=new F,oi=new F,io=new F,ai=new F,ve=class extends oe{constructor(t=new Ue,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=i.length;s<c;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){oi.set(0,0,0);for(let h=0,a=s.length;h<a;h++){let l=o[h],u=s[h];l!==0&&(xs.fromBufferAttribute(u,t),c?oi.addScaledVector(xs,l):oi.addScaledVector(xs.sub(e),l))}e.add(oi)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ni.copy(n.boundingSphere),ni.applyMatrix4(s),Re.copy(t.ray).recast(t.near),!(ni.containsPoint(Re.origin)===!1&&(Re.intersectSphere(ni,no)===null||Re.origin.distanceToSquared(no)>(t.far-t.near)**2))&&(eo.copy(s).invert(),Re.copy(t.ray).applyMatrix4(eo),!(n.boundingBox!==null&&Re.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Re)))}_computeIntersections(t,e,n){let i,s=this.geometry,c=this.material,o=s.index,h=s.attributes.position,a=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,m=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(c))for(let g=0,p=m.length;g<p;g++){let x=m[g],d=c[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let S=_,y=v;S<y;S+=3){let M=o.getX(S),b=o.getX(S+1),w=o.getX(S+2);i=ci(this,d,t,n,a,l,u,M,b,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let x=g,d=p;x<d;x+=3){let _=o.getX(x),v=o.getX(x+1),S=o.getX(x+2);i=ci(this,c,t,n,a,l,u,_,v,S),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(h!==void 0)if(Array.isArray(c))for(let g=0,p=m.length;g<p;g++){let x=m[g],d=c[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let S=_,y=v;S<y;S+=3){let M=S,b=S+1,w=S+2;i=ci(this,d,t,n,a,l,u,M,b,w),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),p=Math.min(h.count,f.start+f.count);for(let x=g,d=p;x<d;x+=3){let _=x,v=x+1,S=x+2;i=ci(this,c,t,n,a,l,u,_,v,S),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};In=class extends oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},bi=class extends Ie{constructor(t=null,e=1,n=1,i,s,c,o,h,a=ws,l=ws,u,m){super(null,c,o,h,a,l,i,s,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ln=class extends At{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},en=new _t,so=new _t,li=[],ro=new qt,ya=new _t,wn=new ve,Tn=new Le,rn=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ya)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,en),ro.copy(t.boundingBox).applyMatrix4(en),this.boundingBox.union(ro)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Le),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,en),Tn.copy(t.boundingSphere).applyMatrix4(en),this.boundingSphere.union(Tn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,c=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[c+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wn.geometry=this.geometry,wn.material=this.material,wn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tn.copy(this.boundingSphere),Tn.applyMatrix4(n),t.ray.intersectsSphere(Tn)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,en),so.multiplyMatrices(n,en),wn.matrixWorld=so,wn.raycast(t,li);for(let c=0,o=li.length;c<o;c++){let h=li[c];h.instanceId=s,h.object=this,e.push(h)}li.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(i*this.count),i,this.count,uo,qs));let s=this.morphTexture.source.data.data,c=0;for(let a=0;a<n.length;a++)c+=n[a];let o=this.geometry.morphTargetsRelative?1:1-c,h=i*t;s[h]=o,s.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dn=class extends Pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new De,this.combine=Ws,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Ne=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let c;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}c=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=e[--n-1],t>=s)break t}c=n,n=0;break e}break n}for(;n<c;){let o=n+c>>>1;t<e[o]?c=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let c=0;c!==i;++c)e[c]=n[s+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Si=class extends Ne{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ts,endingEnd:Ts}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,c=t+1,o=i[s],h=i[c];if(o===void 0)switch(this.getSettings_().endingStart){case Es:s=t,o=2*e-n;break;case As:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Es:c=t,h=2*n-e;break;case As:c=1,h=n+i[1]-i[0];break;default:c=t-1,h=e}let a=(n-e)*.5,l=this.valueSize;this._weightPrev=a/(e-o),this._weightNext=a/(h-n),this._offsetPrev=s*l,this._offsetNext=c*l}interpolate_(t,e,n,i){let s=this.resultBuffer,c=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,l=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),p=g*g,x=p*g,d=-m*x+2*m*p-m*g,_=(1+m)*x+(-1.5-2*m)*p+(-.5+m)*g+1,v=(-1-f)*x+(1.5+f)*p+.5*g,S=f*x-f*p;for(let y=0;y!==o;++y)s[y]=d*c[l+y]+_*c[a+y]+v*c[h+y]+S*c[u+y];return s}},wi=class extends Ne{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,c=this.sampleValues,o=this.valueSize,h=t*o,a=h-o,l=(n-e)/(i-e),u=1-l;for(let m=0;m!==o;++m)s[m]=c[a+m]*u+c[h+m]*l;return s}},Ti=class extends Ne{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},It=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hi(e,this.TimeBufferType),this.values=hi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hi(t.times,Array),values:hi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ti(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Si(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cn:e=this.InterpolantFactoryMethodDiscrete;break;case pi:e=this.InterpolantFactoryMethodLinear;break;case ui:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cn;case this.InterpolantFactoryMethodLinear:return pi;case this.InterpolantFactoryMethodSmooth:return ui}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,c=i-1;for(;s!==i&&n[s]<t;)++s;for(;c!==-1&&n[c]>e;)--c;if(++c,s!==0||c!==i){s>=c&&(c=Math.max(c,1),s=c-1);let o=this.getValueSize();this.times=n.slice(s,c),this.values=this.values.slice(s*o,c*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(c!==null&&c>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,c),t=!1;break}c=h}if(i!==void 0&&va(i))for(let o=0,h=i.length;o!==h;++o){let a=i[o];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ui,s=t.length-1,c=1;for(let o=1;o<s;++o){let h=!1,a=t[o],l=t[o+1];if(a!==l&&(o!==1||a!==t[0]))if(i)h=!0;else{let u=o*n,m=u-n,f=u+n;for(let g=0;g!==n;++g){let p=e[u+g];if(p!==e[m+g]||p!==e[f+g]){h=!0;break}}}if(h){if(o!==c){t[c]=t[o];let u=o*n,m=c*n;for(let f=0;f!==n;++f)e[m+f]=e[u+f]}++c}}if(s>0){t[c]=t[s];for(let o=s*n,h=c*n,a=0;a!==n;++a)e[h+a]=e[o+a];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};It.prototype.ValueTypeName="";It.prototype.TimeBufferType=Float32Array;It.prototype.ValueBufferType=Float32Array;It.prototype.DefaultInterpolation=pi;Me=class extends It{constructor(t,e,n){super(t,e,n)}};Me.prototype.ValueTypeName="bool";Me.prototype.ValueBufferType=Array;Me.prototype.DefaultInterpolation=Cn;Me.prototype.InterpolantFactoryMethodLinear=void 0;Me.prototype.InterpolantFactoryMethodSmooth=void 0;Ei=class extends It{constructor(t,e,n,i){super(t,e,n,i)}};Ei.prototype.ValueTypeName="color";Ai=class extends It{constructor(t,e,n,i){super(t,e,n,i)}};Ai.prototype.ValueTypeName="number";Ri=class extends Ne{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,c=this.sampleValues,o=this.valueSize,h=(n-e)/(i-e),a=t*o;for(let l=a+o;a!==l;a+=4)re.slerpFlat(s,0,c,a-o,c,a,h);return s}},Un=class extends It{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ri(this.times,this.values,this.getValueSize(),t)}};Un.prototype.ValueTypeName="quaternion";Un.prototype.InterpolantFactoryMethodSmooth=void 0;be=class extends It{constructor(t,e,n){super(t,e,n)}};be.prototype.ValueTypeName="string";be.prototype.ValueBufferType=Array;be.prototype.DefaultInterpolation=Cn;be.prototype.InterpolantFactoryMethodLinear=void 0;be.prototype.InterpolantFactoryMethodSmooth=void 0;Ci=class extends It{constructor(t,e,n,i){super(t,e,n,i)}};Ci.prototype.ValueTypeName="vector";Pi=class{constructor(t,e,n){let i=this,s=!1,c=0,o=0,h,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,c,o),s=!0},this.itemEnd=function(l){c++,i.onProgress!==void 0&&i.onProgress(l,c,o),c===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return a.push(l,u),this},this.removeHandler=function(l){let u=a.indexOf(l);return u!==-1&&a.splice(u,2),this},this.getHandler=function(l){for(let u=0,m=a.length;u<m;u+=2){let f=a[u],g=a[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xo=new Pi,Ii=class{constructor(t){this.manager=t!==void 0?t:xo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";js="\\[\\]\\.:\\/",Ma=new RegExp("["+js+"]","g"),Zs="[^"+js+"]",ba="[^"+js.replace("\\.","")+"]",Sa=/((?:WC+[\/:])*)/.source.replace("WC",Zs),wa=/(WCOD+)?/.source.replace("WCOD",ba),Ta=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zs),Ea=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zs),Aa=new RegExp("^"+Sa+wa+Ta+Ea+"$"),Ra=["material","materials","bones","map"],Ns=class{constructor(t,e,n){let i=n||ht.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ht=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ma,"")}static parseTrackName(t){let e=Aa.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ra.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let c=0;c<s.length;c++){let o=s[c];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===a){a=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let c=t[i];if(c===void 0){let a=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=s}else c.fromArray!==void 0&&c.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(h=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Ns;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];wu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var Ca,Pa,Ia,La,Da,Ua,Na,Fa,za,ka,Oa,Ba,Va,Ha,Ga,Wa,Xa,qa,Ya,ja,Za,Ja,Ka,$a,Qa,tc,ec,nc,ic,sc,rc,oc,ac,cc,lc,hc,uc,fc,dc,pc,mc,gc,xc,_c,yc,vc,Mc,bc,Sc,wc,Tc,Ec,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Uc,Nc,Fc,zc,kc,Oc,Bc,Vc,Hc,Gc,Wc,Xc,qc,Yc,jc,Zc,Jc,Kc,$c,Qc,tl,el,nl,il,sl,rl,ol,al,cl,ll,hl,ul,fl,dl,pl,ml,gl,xl,_l,yl,vl,Ml,bl,Sl,wl,Tl,El,Al,Rl,Cl,Pl,Il,Ll,Dl,Ul,Nl,Fl,zl,kl,Ol,Bl,Vl,Hl,Gl,Wl,Xl,ql,Yl,jl,Zl,Jl,Kl,$l,Ql,th,eh,nh,ih,sh,rh,oh,ah,it,W,_o,Fe,on,I0,L0,D0,U0,N0,yo=or(()=>{Js();Js();Ca=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pa=`#ifdef USE_ALPHAHASH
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
#endif`,Ia=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,La=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Da=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ua=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Na=`#ifdef USE_AOMAP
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
#endif`,Fa=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,za=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ka=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oa=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ba=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Va=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ha=`#ifdef USE_IRIDESCENCE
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
#endif`,Ga=`#ifdef USE_BUMPMAP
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
#endif`,Wa=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ya=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ja=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Za=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ja=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ka=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$a=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Qa=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tc=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ec=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ic=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rc="gl_FragColor = linearToOutputTexel( gl_FragColor );",oc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ac=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lc=`#ifdef USE_ENVMAP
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
#endif`,hc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gc=`#ifdef USE_GRADIENTMAP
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
}`,xc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_c=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vc=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Mc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,bc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ec=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Ac=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rc=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ic=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kc=`#if defined( USE_POINTS_UV )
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
#endif`,Oc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wc=`#ifdef USE_MORPHTARGETS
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
#endif`,Xc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kc=`#ifdef USE_NORMALMAP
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
#endif`,$c=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,el=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,il=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ol=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,al=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ll=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ul=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,fl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,dl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,pl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ml=`#ifdef USE_SKINNING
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
#endif`,gl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xl=`#ifdef USE_SKINNING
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
#endif`,_l=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ml=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bl=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sl=`#ifdef USE_TRANSMISSION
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
#endif`,wl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,El=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Al=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cl=`uniform sampler2D t2D;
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
}`,Pl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Il=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ll=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ul=`#include <common>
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
}`,Nl=`#if DEPTH_PACKING == 3200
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
}`,Fl=`#define DISTANCE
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
}`,zl=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,kl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ol=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bl=`uniform float scale;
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
}`,Vl=`uniform vec3 diffuse;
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
}`,Hl=`#include <common>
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
}`,Gl=`uniform vec3 diffuse;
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
}`,Wl=`#define LAMBERT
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
}`,Xl=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ql=`#define MATCAP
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
}`,Yl=`#define MATCAP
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
}`,jl=`#define NORMAL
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
}`,Zl=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jl=`#define PHONG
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
}`,Kl=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$l=`#define STANDARD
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
}`,Ql=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,th=`#define TOON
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
}`,eh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nh=`uniform float size;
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
}`,ih=`uniform vec3 diffuse;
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
}`,sh=`#include <common>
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
}`,rh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,oh=`uniform float rotation;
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
}`,ah=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Ca,alphahash_pars_fragment:Pa,alphamap_fragment:Ia,alphamap_pars_fragment:La,alphatest_fragment:Da,alphatest_pars_fragment:Ua,aomap_fragment:Na,aomap_pars_fragment:Fa,batching_pars_vertex:za,batching_vertex:ka,begin_vertex:Oa,beginnormal_vertex:Ba,bsdfs:Va,iridescence_fragment:Ha,bumpmap_pars_fragment:Ga,clipping_planes_fragment:Wa,clipping_planes_pars_fragment:Xa,clipping_planes_pars_vertex:qa,clipping_planes_vertex:Ya,color_fragment:ja,color_pars_fragment:Za,color_pars_vertex:Ja,color_vertex:Ka,common:$a,cube_uv_reflection_fragment:Qa,defaultnormal_vertex:tc,displacementmap_pars_vertex:ec,displacementmap_vertex:nc,emissivemap_fragment:ic,emissivemap_pars_fragment:sc,colorspace_fragment:rc,colorspace_pars_fragment:oc,envmap_fragment:ac,envmap_common_pars_fragment:cc,envmap_pars_fragment:lc,envmap_pars_vertex:hc,envmap_physical_pars_fragment:Mc,envmap_vertex:uc,fog_vertex:fc,fog_pars_vertex:dc,fog_fragment:pc,fog_pars_fragment:mc,gradientmap_pars_fragment:gc,lightmap_pars_fragment:xc,lights_lambert_fragment:_c,lights_lambert_pars_fragment:yc,lights_pars_begin:vc,lights_toon_fragment:bc,lights_toon_pars_fragment:Sc,lights_phong_fragment:wc,lights_phong_pars_fragment:Tc,lights_physical_fragment:Ec,lights_physical_pars_fragment:Ac,lights_fragment_begin:Rc,lights_fragment_maps:Cc,lights_fragment_end:Pc,logdepthbuf_fragment:Ic,logdepthbuf_pars_fragment:Lc,logdepthbuf_pars_vertex:Dc,logdepthbuf_vertex:Uc,map_fragment:Nc,map_pars_fragment:Fc,map_particle_fragment:zc,map_particle_pars_fragment:kc,metalnessmap_fragment:Oc,metalnessmap_pars_fragment:Bc,morphinstance_vertex:Vc,morphcolor_vertex:Hc,morphnormal_vertex:Gc,morphtarget_pars_vertex:Wc,morphtarget_vertex:Xc,normal_fragment_begin:qc,normal_fragment_maps:Yc,normal_pars_fragment:jc,normal_pars_vertex:Zc,normal_vertex:Jc,normalmap_pars_fragment:Kc,clearcoat_normal_fragment_begin:$c,clearcoat_normal_fragment_maps:Qc,clearcoat_pars_fragment:tl,iridescence_pars_fragment:el,opaque_fragment:nl,packing:il,premultiplied_alpha_fragment:sl,project_vertex:rl,dithering_fragment:ol,dithering_pars_fragment:al,roughnessmap_fragment:cl,roughnessmap_pars_fragment:ll,shadowmap_pars_fragment:hl,shadowmap_pars_vertex:ul,shadowmap_vertex:fl,shadowmask_pars_fragment:dl,skinbase_vertex:pl,skinning_pars_vertex:ml,skinning_vertex:gl,skinnormal_vertex:xl,specularmap_fragment:_l,specularmap_pars_fragment:yl,tonemapping_fragment:vl,tonemapping_pars_fragment:Ml,transmission_fragment:bl,transmission_pars_fragment:Sl,uv_pars_fragment:wl,uv_pars_vertex:Tl,uv_vertex:El,worldpos_vertex:Al,background_vert:Rl,background_frag:Cl,backgroundCube_vert:Pl,backgroundCube_frag:Il,cube_vert:Ll,cube_frag:Dl,depth_vert:Ul,depth_frag:Nl,distanceRGBA_vert:Fl,distanceRGBA_frag:zl,equirect_vert:kl,equirect_frag:Ol,linedashed_vert:Bl,linedashed_frag:Vl,meshbasic_vert:Hl,meshbasic_frag:Gl,meshlambert_vert:Wl,meshlambert_frag:Xl,meshmatcap_vert:ql,meshmatcap_frag:Yl,meshnormal_vert:jl,meshnormal_frag:Zl,meshphong_vert:Jl,meshphong_frag:Kl,meshphysical_vert:$l,meshphysical_frag:Ql,meshtoon_vert:th,meshtoon_frag:eh,points_vert:nh,points_frag:ih,shadow_vert:sh,shadow_frag:rh,sprite_vert:oh,sprite_frag:ah},W={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},_o={basic:{uniforms:bt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:bt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new ut(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:bt([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:bt([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:bt([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new ut(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:bt([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:bt([W.points,W.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:bt([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:bt([W.common,W.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:bt([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:bt([W.sprite,W.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:bt([W.common,W.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:bt([W.lights,W.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};_o.physical={uniforms:bt([_o.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};Fe=(1+Math.sqrt(5))/2,on=1/Fe,I0=[new F(-Fe,on,0),new F(Fe,on,0),new F(-on,0,Fe),new F(on,0,Fe),new F(0,Fe,-on),new F(0,Fe,on),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],L0=new Float32Array(16),D0=new Float32Array(9),U0=new Float32Array(4),N0={[zs]:ks,[Os]:Hs,[Bs]:Gs,[Rn]:Vs,[ks]:zs,[Hs]:Os,[Gs]:Bs,[Vs]:Rn}});function hn(r,t=0){let e=r*.51+t,n=r*.25,i=[[-e,-.28]];for(let s=0;s<=12;s++){let c=Math.PI*s/12;i.push([-e*Math.cos(c),n+(r*.4+t)*Math.sin(c)])}return i.push([e,-.28]),i}var jt=(r,t)=>Math.max(0,H(r,t.x,t.z))+.2;function Oi(r){let t=(r.w??16)*.5,e=-t+(r.tunnelWays==="both"||r.tunnelWays==="foot"?3.5:1),n=t-(r.tunnelWays==="both"||r.tunnelWays==="bike"?3.5:1),i=r.boreTracks??O(Math.floor((n-e)/5),1,4);return{count:i,pitch:Math.min(5.5,(n-e)/i),center:(e+n)*.5}}function Bi(r){let t=Math.floor(r/42);return Array.from({length:t},(e,n)=>{let i=(n+1)*r/(t+1);return[i-5,i+5]})}function ar(r){let t=[];for(let e of r.routes){if(e.kind!=="tunnel")continue;let n=e.points[0],i=e.points.at(-1),s=e.points.reduce((a,l,u)=>u?a+X(l,e.points[u-1]):0,0);if(!s)continue;let c=(jt(r,i)-jt(r,n))/s,o=jt(r,n),h=0;for(let a=1;a<e.points.length;a++){let l=e.points[a-1],u=e.points[a],m=X(l,u);if(!m)continue;let f=(u.x-l.x)/m,g=(u.z-l.z)/m,p=([M,,b])=>(M-l.x)*f+(b-l.z)*g,x=([M,,b])=>(b-l.z)*f-(M-l.x)*g,d=o,_=M=>M[1]-d-c*p(M);o+=m*c;let v=[p,M=>m-p(M),M=>_(M)+.14];if(e.openCuts){let M=h;h+=m;let b=e.w*.51;for(let[w,T]of Bi(s)){let A=w-M,E=T-M;E<=0||A>=m||t.push({planes:[...v,R=>p(R)-A,R=>E-p(R),R=>b-x(R),R=>b+x(R)],minX:Math.min(l.x,u.x)-b,maxX:Math.max(l.x,u.x)+b,minZ:Math.min(l.z,u.z)-b,maxZ:Math.max(l.z,u.z)+b})}}let S=hn(e.w);for(let M=1;M<S.length;M++){let[b,w]=S[M-1],[T,A]=S[M];v.push(E=>(T-b)*(w-_(E))+(A-w)*(x(E)-b))}let y=.52*e.w;t.push({planes:v,minX:Math.min(l.x,u.x)-y,maxX:Math.max(l.x,u.x)+y,minZ:Math.min(l.z,u.z)-y,maxZ:Math.max(l.z,u.z)+y})}}return t}function Io(r,t){if(t.some(n=>r.every(i=>n(i.p)<0)))return[r];let e=[];for(let n of t){let i=[],s=[];for(let c=0;c<r.length;c++){let o=r[c],h=r[(c+1)%r.length],a=n(o.p),l=n(h.p);if(a<=0&&i.push(o),a>=0&&s.push(o),a*l<0){let u=a/(a-l),m={p:o.p.map((f,g)=>k(f,h.p[g],u)),c:o.c.clone().lerp(h.c,u)};i.push(m),s.push(m)}}if(i.length>=3&&e.push(i),s.length<3)break;r=s}return e}function cr(r,t,e,n,i,s,c,o){let h=Math.min(t[0],e[0],n[0]),a=Math.max(t[0],e[0],n[0]),l=Math.min(t[2],e[2],n[2]),u=Math.max(t[2],e[2],n[2]),m;for(let f of r)a<f.minX||h>f.maxX||u<f.minZ||l>f.maxZ||(m??=[[{p:t,c:i},{p:e,c:s},{p:n,c}]],m=m.flatMap(g=>Io(g,f.planes)));if(!m)return!1;for(let f of m)for(let g=2;g<f.length;g++){let[p,x,d]=[f[0],f[g-1],f[g]];Math.abs((x.p[0]-p.p[0])*(d.p[2]-p.p[2])-(x.p[2]-p.p[2])*(d.p[0]-p.p[0]))>1e-8&&o(p,x,d)}return!0}function ke(r,t,e){let n=r.length-1;return r.map((i,s)=>{if(s===0||s===n)return t[s];let c=0,o=0,h=(l,u,m)=>{let f=m*Math.max(0,1-((u-i.length)/e)**2)**3;o+=f,c+=(l-t[s])*f},a=l=>{let u=(r[Math.min(n,l+1)].length-r[Math.max(0,l-1)].length)/2;h(t[l],r[l].length,u),i.length<e&&h(2*t[0]-t[l],-r[l].length,u),r[n].length-i.length<e&&h(2*t[n]-t[l],2*r[n].length-r[l].length,u)};for(let l=s;l>=0&&i.length-r[l].length<e;l--)a(l);for(let l=s+1;l<=n&&r[l].length-i.length<e;l++)a(l);return o?t[s]+c/o:t[s]})}function Oe(r,t){let e=le(t.points,2.5),n=[],i=r.settings.size/1e3;for(let l=0;l<e.length;l++){let u=e[l],m=e[Math.max(0,l-1)],f=e[Math.min(e.length-1,l+1)],g=Math.atan2(f.z-m.z,f.x-m.x),p=Math.sin(g)*t.w/2,x=Math.cos(g)*t.w/2,d=H(r,u.x,u.z),_=H(r,u.x+p,u.z-x),v=H(r,u.x-p,u.z+x),S=Math.max(.6,k(d,(_+v)/2,.35))+.26,y=l?n[l-1].length+X(e[l-1],u):0;n.push({...u,y:S,ground:d,length:y,angle:g,grade:0,steps:0})}let s=n.at(-1).length,c=t.kind==="foot"&&t.stairs==="manual";if(!c&&s>0){let l=t.kind==="bike"?24:18,u=ke(n,n.map(m=>m.y),l);for(let[m,f]of n.entries())f.y+=O(u[m]-f.y,-2.2,2.2)}let o=t.accessFor&&r.objects.find(l=>l.id===t.accessFor);if(o&&s>0){let l=H(r,o.x,o.z)+(o.offset??0)+(o.kind==="station"?1.04:["house","shop","tower"].includes(o.kind)?.22:.63),u=Math.min(s,Math.max(3,Math.abs(l-n.at(-1).y)*2.2));for(let m of n)if(m.length>s-u){let f=(m.length-s+u)/u;m.y=m.y*(1-f)+l*f}}if(c&&s>0)for(let l of n)l.y+=(t.lift??0)*l.length/(s*i);let h=0;for(let l=1;l<n.length;l++){let u=n[l-1],m=n[l],f=m.length-u.length;if(f<1e-6)continue;let g=Math.abs(m.y-u.y)*i;m.grade=100*g/(f*i),h=Math.max(h,m.grade)}let a=0;if(t.kind==="foot"&&t.stairs!=="off"){let l=u=>n[u].grade+1e-6>=(t.grade??lr);for(let u=1;u<n.length;){if(!c&&!l(u)){u++;continue}let m=Math.sign(n[u].y-n[u-1].y),f=u+1;for(;f<n.length&&(c||l(f)&&m===Math.sign(n[f].y-n[f-1].y));)f++;if(c||n[f-1].length-n[u-1].length>=8)for(let g=u;g<f;g++){let p=n[g-1],x=n[g],d=Math.abs(x.y-p.y)*i,_=(x.length-p.length)*i;d<1e-5||(x.steps=Math.max(1,Math.min(Math.round(d/.17),Math.floor(_/.2))),a+=x.steps)}u=f}}return{profile:n,length:s*i,maxGrade:h,steps:a}}var Be=r=>{let t=O(r);return t*t*(3-2*t)},Vi=r=>r.kind==="rail"?.093:.185;function hr(r,t,e){if(r.length<2)return;let n=r.length-1,i=r[n].length,s=Vi(t),c=t.kind==="rail"?.58:.16,o=r.map(f=>Math.max(f.ground<.4||t.base==="bridge"?3.2:.55,f.ground+c)),h=f=>k(t.startHeight??0,t.endHeight??0,f/i)/e;if(t.base==="bridge"){for(let f of r)f.y=k(o[0],o[n],f.length/i)+h(f.length),f.bridge=!0;return}for(let f=1;f<n;f++){if(r[f].ground>=2)continue;let g=f-1;for(;f<n&&r[f].ground<2;)f++;for(let p=g+1;p<f;p++)o[p]=k(o[g],o[f],(r[p].length-r[g].length)/(r[f].length-r[g].length))}let a=t.kind==="rail"?54:32,l=ke(r,o,a),u=l.slice();for(let f of[1,-1])for(let g=f===1?1:n-1;g>=0&&g<=n;g+=f){let p=Math.abs(r[g].length-r[g-f].length)*s;l[g]=Math.max(l[g],l[g-f]-p),u[g]=Math.min(u[g],u[g-f]+p)}let m=ke(r,l.map((f,g)=>Math.max(r[g].ground<=0?2.4:.55,k(u[g],f,.32))),a);r.forEach((f,g)=>{f.y=m[g]+h(f.length)}),ur(r,t)}function ur(r,t){if(t.base==="bridge"||t.base==="solid"||t.base==="slope")return;let e=-1;for(let n of r)n.bridge=!1;for(let n=0;n<r.length;n++){let i=r[n];if(i.ground>0&&i.y-i.ground<(t.kind==="rail"?8:10))continue;let s=n,c=!1;for(;s>0&&r[s-1].y-r[s-1].ground>2.7;)s--;for(;n<r.length&&(r[n].ground<=0||r[n].y-r[n].ground>2.7);)r[n].ground<=0&&(c=!0),n++;if(!(!c&&r[n-1].length-r[s].length<27)){e>=0&&r[s].length-r[e].length<15&&(s=e);for(let o=s;o<n;o++)r[o].bridge=!0;e=n-1}}}function fr(r,t){let e=new Map;for(let n of t){let i=0,s=0;for(let{route:c,at:o}of n.links){let h=r.get(c),a=n.radius+3;e.has(c)||e.set(c,[]),e.get(c).push({node:n,at:o,run:a});let l=c.base==="bridge"?8:c.kind==="rail"?2:1;for(let u of h)Math.abs(u.length-o)<a&&(i+=u.y*l,s+=l)}s&&(n.y=i/s)}for(let n of e.values())n.sort((i,s)=>i.at-s.at);for(let n=0;n<64;n++){let i=0;for(let[s,c]of e)for(let o=1;o<c.length;o++){let h=c[o-1],a=c[o],l=Math.max(0,a.at-h.at-h.run-a.run)*Vi(s)*.64,u=a.node.y-h.node.y,m=(u-O(u,-l,l))/2;i=Math.max(i,Math.abs(m)),h.node.y+=m,a.node.y-=m}if(i<1e-5)break}for(let[n,i]of e){let s=r.get(n),c=s.map(l=>l.y),o=n.kind==="rail"?82:51,h=0;for(let[l,u]of s.entries()){for(;h<i.length&&i[h].at<u.length;)h++;let m=i[h-1],f=i[h],g=m?u.length-m.at-m.run:1/0,p=f?f.at-u.length-f.run:1/0;if(g<=0||p<=0){u.y=g<p?m.node.y:f.node.y;continue}let x=(d,_)=>Be(_/Math.max(o,Math.abs(c[l]-d.node.y)*1.6/Vi(n)));if(m&&f){let d=k(m.node.y,f.node.y,Be(g/(g+p)));u.y=k(d,c[l],x(m,g)*x(f,p))}else{let d=m??f,_=m?s.at(-1).length-m.at-m.run:f.at-f.run,v=Math.min(g,p),S=m?n.endHeight:n.startHeight;u.y=k(d.node.y,c[l],S?Math.max(x(d,v),Be(v/_)):x(d,v))}}let a=ke(s,s.map(l=>l.y),n.kind==="rail"?29:23);s.forEach((l,u)=>{l.y=a[u]}),ur(s,n)}}function dr(r,t,e){let n={...r,heights:r.heights.slice()},i=new Float64Array(r.heights.length).fill(1/0),{min:s,nx:c,north:o,nz:h}=ot(r),a=g=>O(Math.round((g-s)/V),0,c),l=g=>O(Math.round((g-o)/V),0,h);for(let[g,p]of t){if(g.kind!=="road"&&g.kind!=="rail")continue;let x=$(g,-1)+.7,d=$(g,1)+.7,_=Math.max(x,d)+V*1.56;for(let v=1;v<p.length;v++){let S=p[v-1],y=p[v],M=y.x-S.x,b=y.z-S.z,w=Math.hypot(M,b);if(w)for(let T=l(S.z-_);T<=l(S.z+_);T++)for(let A=a(S.x-_);A<=a(S.x+_);A++){let E=T*(c+1)+A,R=r.heights[E];if(R<=0)continue;let I=A*V+s-S.x,N=T*V+o-S.z,L=(I*M+N*b)/w;if(L<-V*1.55||L>w+V*1.55)continue;let C=(N*M-I*b)/w,D=Math.max(0,Math.abs(C)-(C<0?x:d)),P=Math.hypot(D,L-O(L,0,w));if(P>V*1.55)continue;let U=k(S.y,y.y,O(L/w)),z=Be((P-V*1.27)/(V*.28)),B=(y.y-S.y)/w,q=g.kind==="rail"?.46:.125,j=v===1&&L<0||v===p.length-1&&L>w,G=U+(j?0:B*(L-O(L,0,w))),Y=k(G-q,R,z);if(Y>=i[E])continue;i[E]=Y;let Z=S.bridge||y.bridge||g.base==="bridge"?Math.min(R,Y):O(R,k(G-q-.14,R,z),Y);n.heights[E]=Z}}}for(let[g,p]of t)if(g.kind==="road"||g.kind==="rail")for(let[x,d]of p.entries()){let _=p[Math.max(0,x-1)],v=p[Math.min(x+1,p.length-1)],S=(v.y-_.y)/(v.length-_.length||1),y=$(g,1)+.8,M=-$(g,-1)-.8,b=Math.ceil((y-M)/2);for(let w=0;w<=b;w++){let T=k(M,y,w/b),A=O(Math.floor((d.x-T*Math.sin(d.angle)-s)/V),0,c-1),E=O(Math.floor((d.z+T*Math.cos(d.angle)-o)/V),0,h-1);for(let R of[0,1,c+1,c+2]){let I=E*(c+1)+A+R,N=s+V*(I%(c+1))-d.x,L=o+V*Math.floor(I/(c+1))-d.z,C=N*Math.cos(d.angle)+L*Math.sin(d.angle),D=A===0||A===c-1||E===0||E===h-1,P=d.y+(D?Math.min(0,S*C):S*C)-.105;n.heights[I]=Math.min(n.heights[I],P)}}}for(let[g,p]of t)if(g.kind==="road")for(let[x,d]of[[p[0],-1],[p.at(-1),1]]){let _=Math.max($(g,1),$(g,-1))+.7+V*Math.SQRT2;for(let v=l(x.z-_);v<=l(x.z+_);v++)for(let S=a(x.x-_);S<=a(x.x+_);S++){let y=s+S*V-x.x,M=o+v*V-x.z,b=v*(c+1)+S;Math.hypot(y,M)>_||d*(y*Math.cos(x.angle)+M*Math.sin(x.angle))<-V||(i[b]=Math.min(i[b],x.y-.11),n.heights[b]=Math.min(n.heights[b],i[b]))}}let u=n.heights.slice(),m=new Float64Array(u.length).fill(1/0);for(let g of r.objects){if(!["house","tower","shop","konbini","fuel","station","stop","parking"].includes(g.kind)||Math.abs(g.offset??0)>.001)continue;let p=Math.hypot(g.w,g.d)*.5+3*V,x=Math.cos(g.angle),d=Math.sin(g.angle),_=[],v=[];for(let y=l(g.z-p);y<=l(g.z+p);y++)for(let M=a(g.x-p);M<=a(g.x+p);M++){let b=M*V+s-g.x,w=y*V+o-g.z,T=y*(c+1)+M,A=Math.abs(x*b+d*w)-g.w/2,E=Math.abs(x*w-d*b)-g.d/2,R=Math.hypot(Math.max(0,A),Math.max(0,E))+Math.min(0,Math.max(A,E));R>V*2.35||n.heights[T]<=0||(R<=V*.8&&v.push(n.heights[T]),_.push({id:T,d:R}))}if(!v.length)continue;v.sort((y,M)=>y-M);let S=v[Math.floor((v.length-1)*.36)];for(let{id:y,d:M}of _){if(M>=m[y])continue;m[y]=M;let b=n.heights[y],w=Be((M-V*1.12)/(V*1.23)),T=k(S,b,w);u[y]=Number.isFinite(i[y])?b:T}}n.heights=u;let f=e?r.routes.filter(g=>g.kind==="foot"||g.kind==="bike"):[];if(e&&f.length){let g=u.slice(),p=new Float64Array(u.length).fill(1/0);for(let x of f){let{profile:d}=Oe(n,x);if(e.set(x,d),x.stairs==="manual")continue;let _=x.w/2+V*1.65;for(let v=1;v<d.length;v++){let S=d[v-1],y=d[v],M=y.x-S.x,b=y.z-S.z,w=y.length-S.length;if(!(w<.001))for(let T=l(Math.min(S.z,y.z)-_);T<=l(Math.max(S.z,y.z)+_);T++)for(let A=a(Math.min(S.x,y.x)-_);A<=a(Math.max(S.x,y.x)+_);A++){let E=T*(c+1)+A,R=u[E];if(R<=0||i[E]<1/0||m[E]<=V)continue;let I=A*V+s-S.x,N=T*V+o-S.z,L=(I*M+N*b)/w,C=(N*M-I*b)/w,D=Math.hypot(Math.max(0,Math.abs(C)-x.w/2),L-O(L,0,w));if(D>=_-x.w/2||D>=p[E])continue;p[E]=D;let P=Be((D-V*.95)/(V*.7)),U=k(S.y,y.y,O(L/w))-.19;g[E]=k(O(U,R-4.5,R+3.5),R,P)}}}n.heights=g}return n}function he(r,t){let e=t.kind==="road"||t.kind==="rail",n=le(t.points,e?2.45:3.8),i=r.settings.size/1e3,s=[];for(let h=0;h<n.length;h++){let a=n[h],l=n[Math.max(0,h-1)],u=n[Math.min(h+1,n.length-1)],m=X(l,a)||1,f=X(a,u)||1,g=Math.atan2((u.z-a.z)/f+(a.z-l.z)/m,(u.x-a.x)/f+(a.x-l.x)/m),p=H(r,a.x,a.z),x=Math.max(p+1,5);s.push({...a,ground:p,angle:g,y:x,length:h?s[h-1].length+X(l,a):0})}let c=s[0],o=s.at(-1);for(let h of s){let a=h.length/(o.length||1);t.kind==="tunnel"?h.y=k(jt(r,c),jt(r,o),a):t.kind==="pier"&&(h.y=t.deck!==void 0?Math.max(t.deck,h.ground+.45):Math.max(h.ground+.23,1.15))}if(e){let h=Math.max($(t,-1),$(t,1))+.8,a=s.map((l,u)=>{let m=u,f=u,g=Math.min(h*.55,9);for(;m>0&&l.length-s[m].length<g;)m--;for(;f<s.length-1&&s[f].length-l.length<g;)f++;return Math.atan2(s[f].z-s[m].z,s[f].x-s[m].x)});for(let l=1;l<a.length;l++){let u=a[l]-a[l-1];a[l]=a[l-1]+Math.atan2(Math.sin(u),Math.cos(u))}for(let l=0;l<8;l++)for(let u=1;u<a.length;u++){let m=(s[u].length-s[u-1].length)*.9/h,f=a[u]-a[u-1],g=(f-Math.max(-m,Math.min(m,f)))/2;a[u]-=g,a[u-1]+=g}s.forEach((l,u)=>l.angle=a[u]),hr(s,t,i)}return s}function et(r,t){let e=0,n=r.length-1;for(;e+1<n;){let o=e+n>>1;r[o].length<t?e=o:n=o}let i=r[e],s=r[n],c=(t-i.length)/(s.length-i.length||1);return{x:k(i.x,s.x,c),z:k(i.z,s.z,c),y:k(i.y,s.y,c),ground:k(i.ground,s.ground,c),length:t,angle:i.angle+c*Math.atan2(Math.sin(s.angle-i.angle),Math.cos(s.angle-i.angle)),bridge:c<.5?i.bridge:s.bridge}}function Q(r,t){return{...r,x:r.x-Math.sin(r.angle)*t,z:r.z+Math.cos(r.angle)*t}}var xt=(r,t)=>r.kind==="pier"||r.base==="bridge"||!!t.bridge&&(!r.base||r.base==="auto");function zn(r,t,e,n){if([n-1.4,n,n+1.4].some(s=>xt(t,et(e,s))))return!1;let i=et(e,n);return[-1,1].every(s=>{let c=Q(i,s*($(t,s)+2.4)),o=H(r,c.x,c.z);return o>.25&&i.y-o<1.8})}function pr(r,t){let e=new Map,n=new Map,i=[],s=(o,h)=>o.x*h.z-o.z*h.x,c=(o,h)=>({x:o.x-h.x,z:o.z-h.z});for(let[o,h]of r)if(!(o.kind!=="rail"&&o.kind!=="road"))for(let a=1;a<h.length;a++){let l=h[a-1],u=h[a],m={a:l,b:u,route:o},f=c(u,l),g=new Set;for(let p=Math.floor((Math.min(l.x,u.x)-.01)/16);p<=Math.floor((Math.max(l.x,u.x)+.01)/16);p++)for(let x=Math.floor((Math.min(l.z,u.z)-.01)/16);x<=Math.floor((Math.max(l.z,u.z)+.01)/16);x++){let d=p+x*128,_=n.get(d)??[];for(let v of _){if(v.route===o||g.has(v))continue;g.add(v);let S=c(v.b,v.a),y=c(v.a,l),M=s(f,S),b,w;if(Math.abs(M)<1e-7){if(o.kind!==v.route.kind)continue;b=l===h[0]?0:u===h.at(-1)?1:-1;let P=r.get(v.route);w=v.a===P[0]?0:v.b===P.at(-1)?1:-1;let U=(q,j)=>q.x*j.x+q.z*j.z,z=b===0?l:u,B=w===0?v.a:v.b;if(!(b>=0&&w>=0&&X(z,B)<.001&&U(f,S)*(b===w?1:-1)<0))if(o.kind==="rail"&&o.branch&&b>=0&&X(l,u)>.001&&U(S,S)>.001){if(w=U(c(z,v.a),S)/U(S,S),Math.abs(s(c(z,v.a),S))>.001*Math.sqrt(U(S,S)))continue}else if(v.route.kind==="rail"&&v.route.branch&&w>=0&&X(v.a,v.b)>.001&&U(f,f)>.001){if(b=U(c(B,l),f)/U(f,f),Math.abs(s(c(B,l),f))>.001*Math.sqrt(U(f,f)))continue}else continue}else b=s(y,S)/M,w=s(y,f)/M;if(b<-1e-5||b>1.00001||w<-1e-5||w>1.00001)continue;let T=k(l.y,u.y,b),A=k(v.a.y,v.b.y,w),E=[{route:o,at:k(l.length,u.length,b)},{route:v.route,at:k(v.a.length,v.b.length,w)}],R=(P,U)=>k(P.startHeight??0,P.endHeight??0,U/(r.get(P).at(-1).length||1)),I=Math.abs(R(o,E[0].at)-R(v.route,E[1].at))>1.8;if(Math.abs(T-A)*t>1.8&&(I||xt(o,et(h,E[0].at))||xt(v.route,et(r.get(v.route),E[1].at)))){if(Math.abs(M)<1e-7)continue;let P=E[T>A?0:1],U=E[T>A?1:0].route,z=Math.abs(M)/(X(l,u)*X(v.a,v.b)),B=Math.sqrt(Math.max(0,1-z*z)),j=(Math.max($(U,-1),$(U,1))+2.5+.33*P.route.w*B)/Math.max(z,.1),G=e.get(P.route)??[],Y=G.find(J=>Math.abs(J.at-P.at)<.01);Y?Y.radius=Math.max(Y.radius,j):G.push({at:P.at,radius:j}),e.set(P.route,G);continue}let N={x:k(l.x,u.x,b),z:k(l.z,u.z,b)},L=Math.max(T,A),C=i.find(P=>X(P,N)<.65&&Math.abs(P.y-L)*t<1.8);if(C){for(let P of E)C.links.some(U=>U.route===P.route)||C.links.push(P);continue}let D=Math.max(...E.flatMap(({route:P})=>[$(P,-1),$(P,1)]))+3.5;i.push({...N,y:L,radius:D,links:E,angle:Math.atan2(S.z,S.x),kind:"junction"})}_.push(m),n.set(d,_)}}for(let o of[...i]){if(o.links.length!==2)continue;let h=o.links.find(({route:l,at:u})=>l.kind==="rail"&&l.branch&&Math.min(u,r.get(l).at(-1).length-u)<.1);if(!h)continue;let a=o.links.find(l=>l!==h);if(a.route.kind==="rail")for(let l=i.length-1;l>=0;l--){let u=i[l];if(u===o||u.links.length!==2)continue;let m=u.links.find(x=>x.route===h.route),f=u.links.find(x=>x.route===a.route);if(!m||!f||Math.abs(m.at-h.at)>30||Math.abs(f.at-a.at)>30)continue;let g=et(r.get(m.route),m.at),p=et(r.get(f.route),f.at);Math.abs(Math.cos(g.angle-p.angle))>=.97&&i.splice(l,1)}}for(let o of i){let h=o.links.filter(l=>l.route.kind==="rail").length,a=o.links.reduce((l,u)=>l+(Math.min(u.at,r.get(u.route).at(-1).length-u.at)<.5?1:2),0);if(a===2&&h!==1&&(o.continuation=!0),!h&&o.links.length===2&&!o.continuation){let l=o.links.map(f=>et(r.get(f.route),f.at).angle),u=Math.acos(Math.min(1,Math.abs(Math.cos(l[0]-l[1]))))*.5,m=o.radius-3.5;o.radius=Math.max(o.radius,Math.min(o.radius*2.35,m/Math.tan(u)+3.5))}o.kind=h&&h<o.links.length?"crossing":h?a<4?"switch":"railcross":a>=4?"junction":o.links.some(l=>l.route.branch)?"exit":"fork"}fr(r,i);for(let[o,h]of r)if(o.kind==="pier"&&!o.harbor)for(let a of[h[0],h.at(-1)]){let l=2,u=a.y;for(let[f,g]of r)if(f.kind==="road"){for(let p of g)if(!(xt(f,p)||Math.abs(p.y-a.y)>1.8))for(let x of[-1,1]){let d=X(Q(p,x*($(f,x)+.62)),a);d<l&&(l=d,u=p.y+.19)}}if(l===2)continue;let m=Math.min(.48*h.at(-1).length,Math.max(7,Math.abs(u-h[Math.floor(h.length/2)].y)*5));for(let f of h){let g=Math.min(1,Math.abs(f.length-a.length)/m);f.y=k(u,f.y,g*g*(3-2*g))}}for(let o of i)for(let{route:h,at:a}of o.links){let l=r.get(h);for(let u of[a-o.radius,a+o.radius]){if(u<=0||u>=l.at(-1).length)continue;let m=l.findIndex(f=>f.length>=u);m>0&&Math.min(l[m].length-u,u-l[m-1].length)>.001&&l.splice(m,0,et(l,u))}}return{junctions:i,clearances:e}}function kn(r,t,e){let n=[],i=(r.parkAngle??45)*Math.PI/180,s=3.1/Math.sin(i);for(let c of[-1,1])if(Zt(r,c))for(let o=5;o<t.at(-1).length-5;o+=s){if(e.some(u=>u.links.some(m=>m.route===r&&Math.abs(m.at-o)<u.radius+5)))continue;let h=et(t,o);if(xt(r,h))continue;let a=Q(h,c*(r.w/2+3.75)),l=Q(et(t,o+s/2),c*(r.w/2+3.75));l.angle+=c*i,n.push({...a,divider:l,angle:a.angle+c*i})}return n}var un=r=>r.kind==="road"||r.kind==="rail",Mt=r=>["shop","house","tower","konbini","fuel","station","parking","stop","plaza"].includes(r.kind);function Lo(r){return{region:r,traffic:["jp","gb"].includes(r)?"left":"right",limit:r==="jp"?40:r==="gb"?48:r==="us"?56:50,w:r==="jp"?10:r==="us"?18:r==="gb"?12:14,lanes:2,forwardLanes:1,left:"foot",right:"foot",parking:"none",parkAngle:45,line:r==="us"?"double":r==="jp"?"solid":"dash",arrows:!0,crosswalk:!0,lamps:!1}}var fe=()=>Math.random().toString(36).slice(2,12);function gr(r){for(let t of r.routes)t.id??="r"+fe();for(let t of r.objects)t.id??="o"+fe(),Mt(t)&&(t.role??=t.kind==="shop"||t.kind==="konbini"?"shop":t.kind==="house"||t.kind==="tower"?"home":"service")}function Hi(r,t=2.2){if(r.length<=2)return r.map(({x:i,z:s})=>({x:i,z:s}));let e=new Set([0,r.length-1]),n=[[0,r.length-1]];for(;n.length;){let[i,s]=n.pop(),c=t,o=0,h={kind:"road",points:[r[i],r[s]],w:1};for(let a=i+1;a<s;a++){let l=ct(r[a],h).d;l>c&&(c=l,o=a)}o&&(e.add(o),n.push([i,o],[o,s]))}return r.filter((i,s)=>e.has(s)).map(({x:i,z:s})=>({x:i,z:s}))}function Gi(r){return r.knots??Hi(r.points)}function Bn(r,t,e,n=!0){let i=r[t],s=e==="incoming"?-1:1,c=r[t+s]??i,o=n?r[t-s]??i:i,h=X(i,c)/Math.max(.001,3*X(o,c)),a=i[e]??{x:(c.x-o.x)*h,z:(c.z-o.z)*h};return{x:i.x+a.x,z:i.z+a.z}}function mr(r,t,e,n=!0){let i=r[t],s=r[t+1],c=Bn(r,t,"outgoing",n),o=Bn(r,t+1,"incoming",n),h=1-e,a=-500-Math.ceil(Math.max(0,-500-Math.min(i.x,s.x))/1e3)*1e3,l=500+Math.ceil(Math.max(0,Math.max(i.x,s.x)-500)/1e3)*1e3,u=-500-Math.ceil(Math.max(0,-500-Math.min(i.z,s.z))/1e3)*1e3,m=500+Math.ceil(Math.max(0,Math.max(i.z,s.z)-500)/1e3)*1e3,f=g=>O(i[g]*h**3+3*c[g]*e*h*h+3*o[g]*e*e*h+s[g]*e**3,g==="x"?a:u,g==="x"?l:m);return{x:f("x"),z:f("z")}}function Jt(r){let t=r.knots;if(r.shape&&r.shape!=="ridge"&&t.length>=3){let n=[t.at(-1),...t,t[0],t[1]],i=O(Math.floor(600/t.length),2,18);r.points=t.flatMap((s,c)=>Array.from({length:i},(o,h)=>mr(n,c+1,h/i,r.smooth))),r.points.push({...r.points[0]});return}let e=[{x:t[0].x,z:t[0].z}];r.shape==="ridge"&&(e[0].peak=t[0].peak??r.rise??60),r.kind==="river"&&(e[0].width=t[0].width??r.w);for(let n=0;n<t.length-1;n++){let i=t[n],s=t[n+1],c=X(i,s)+X(i,Bn(t,n,"outgoing",r.smooth))+X(s,Bn(t,n+1,"incoming",r.smooth)),o=i.outgoing||s.incoming||r.smooth!==!1&&(t.length>2||r.kind==="river")?O(Math.ceil(c/7),6,128):1;for(let h=1;h<=o;h++){let a=mr(t,n,h/o,r.smooth);if(r.kind==="river"){let l=h/o;a.width=k(i.width??r.w,s.width??r.w,r.smooth===!1?l:l*l*(3-2*l))}if(r.shape==="ridge"){let l=h/o;a.peak=k(i.peak??r.rise??60,s.peak??r.rise??60,l*l*(3-2*l))}X(e.at(-1),a)>.003&&e.push(a)}}r.points=e}function fn(r,t,e,n=!1){r.knots=n?Hi(t):structuredClone(t),r.smooth=e,Jt(r)}function ue(r,t,e){let n=t.points.at(e),i=t.points.at(e===0?1:-2);if(!n||!i)return!1;let s=Math.atan2(n.z-i.z,n.x-i.x),c=e===0?-1:1,o=H(r,n.x,n.z);if(o<2)return!1;for(let h of[-1,1]){let a=h*($(t,c*h)+1),l=H(r,n.x-a*Math.sin(s),n.z+a*Math.cos(s));if(l<.7||Math.abs(o-l)>Math.max(4,Math.abs(a)*.48))return!1}return!0}function Do(r,t){if(t.points.length<2)return!1;if(!ue(r,t,0)||!ue(r,t,-1)){let e=le(t.points,3),n=0,i=e.length-1,s=(c,o)=>ue(r,{...t,points:[e[c],e[o]]},0);for(;n<i&&!s(n,n+1);)n++;for(;i>n&&!ue(r,{...t,points:[e[i-1],e[i]]},-1);)i--;if(i<=n||X(e[n],e[i])<4)return!1;t.points=e.slice(n,i+1),delete t.knots}return!0}function xr(r){return r.points.reduce((t,e,n)=>n?t+X(e,r.points[n-1]):0,0)}function Rt(r,t){let e=0,n=0,i=1/0;for(let s=1;s<r.points.length;s++){let c=r.points[s-1],o=r.points[s],h=ct(t,{...r,points:[c,o]});h.d<i&&(n=e+X(c,h.point),i=h.d),e+=X(c,o)}return n/(e||1)}function _r(r,t){let e=t*xr(r);for(let n=1;n<r.points.length;n++){let i=r.points[n-1],s=r.points[n],c=X(i,s);if(e<=c||n===r.points.length-1)return{x:i.x+(s.x-i.x)*e/(c||1),z:i.z+(s.z-i.z)*e/(c||1),angle:Math.atan2(s.z-i.z,s.x-i.x)};e-=c}throw Error("Strecke ist zu kurz")}function Uo(r,t,e,n=10){if(!un(t))return;let i=(s,c,o)=>{let h={x:o.x,z:o.z};s.points[c===0?0:s.points.length-1]=h,s.knots&&(Object.assign(s.knots.at(c),h),Jt(s))};for(let s of[0,-1]){let c=t.points.at(s),o=n,h;for(let a of r.routes){if(t===a||t.kind!==a.kind)continue;let l=ct(c,a);l.d<o&&(!e||ct(c,e).d>.01||l.d<.01)&&(o=l.d,h=l.point)}h&&o>1e-4&&i(t,s,h)}if(!(!e||t.points.length<2)){for(let s of r.routes)if(!(t===s||t.kind!==s.kind))for(let c of[0,-1]){let o=s.points.at(c);ct(o,e).d<.02&&ct(o,t).d>.02&&i(s,c,_r(t,Rt(e,o)))}}}function No(r){let{nx:t,nz:e,min:n,north:i}=ot(r),s=t+1,c=new Set;r.heights.forEach((o,h)=>{if(o>0||c.has(h))return;let a=[h];c.add(h);let l=!1;for(let u of a){(u%s===0||u%s===t||u<s||u>=e*s)&&(l=!0);for(let m of[u-1,u+1,u-s,u+s])!c.has(m)&&r.heights[m]<=0&&(c.add(m),a.push(m))}if(!l&&a.length<165&&a.some(u=>r.routes.some(m=>Ve(m,{x:u%s*V+n,z:Math.floor(u/s)*V+i})<V)))for(let u of a)r.heights[u]=2.5})}function yr(r){r.routes.forEach((t,e)=>{t.id="r"+r.settings.seed+"a"+e}),No(r),r.routes=r.routes.filter(t=>{if(!un(t))return!0;if(t.kind==="road"&&(t.left="foot",t.right="foot"),!Do(r,t))return!1;let e=t.points;fn(t,e,!0,!0),(!ue(r,t,0)||!ue(r,t,-1))&&(t.points=e,delete t.knots);let{w:n,left:i,right:s,parking:c,...o}=Lo(r.settings.country??"de");return Object.assign(t,o,{frontage:"mixed",architecture:r.settings.styleSet}),xr(t)>16});for(let t of r.routes){if(!un(t))continue;let e=structuredClone(t);Uo(r,t,void 0,18),(!ue(r,t,0)||!ue(r,t,-1))&&Object.assign(t,e)}}function Kt(r,t,e=0){let n=Math.cos(r.angle),i=Math.sin(r.angle),s=t.x-r.x,c=t.z-r.z;return Math.abs(s*n+c*i)<r.w/2+e&&Math.abs(c*n-s*i)<r.d/2+e}function dn(r,t,e){if(!un(t)&&t.kind!=="tunnel")return!1;let n=Math.cos(r.angle),i=Math.sin(r.angle),s=o=>(o.x-r.x)*n+(o.z-r.z)*i,c=o=>(o.z-r.z)*n-(o.x-r.x)*i;for(let o=1;o<t.points.length;o++){let h=t.points[o-1],a=t.points[o],l=a.x-h.x,u=a.z-h.z,m=(r.z-h.z)*l-(r.x-h.x)*u<0?-1:1,f=$(t,m)+(r.source?1.7:.65),g=s(h),p=c(h),x=s(a)-g,d=c(a)-p,_=r.w/2+f,v=r.d/2+f;if(!(Math.abs(g+x/2)>_+Math.abs(x)/2||Math.abs(p+d/2)>v+Math.abs(d)/2)&&!(Math.abs(g*d-p*x)>_*Math.abs(d)+v*Math.abs(x))){if(e&&t.kind==="tunnel"&&t.points.length===2){let S=(y,M)=>{let b=O(((y-h.x)*l+(M-h.z)*u)/(l*l+u*u||1));return H(e,y,M)>k(jt(e,h),jt(e,a),b)+.65*t.w+1};if(S(r.x,r.z)&&[-1,1].every(y=>[-1,1].every(M=>S(r.x+(y*r.w*n-M*r.d*i)/2,r.z+(y*r.w*i+M*r.d*n)/2))))continue}return!0}}return!1}function On(r,t){let e=!!t.attached&&(t.offset??0)>1;if(!st(r,t.x,t.z)||!e&&H(r,t.x,t.z)<1)return!1;for(let n of[-1,1])for(let i of[-1,1]){let s=t.x+(n*t.w*Math.cos(t.angle)-i*t.d*Math.sin(t.angle))/2,c=t.z+(i*t.d*Math.cos(t.angle)+n*t.w*Math.sin(t.angle))/2;if(!st(r,s,c)||!e&&H(r,s,c)<.4)return!1}return!r.routes.some(n=>dn(t,n,r))}function Vn(r,t){let e=new Map(t?.routes.map(o=>[o.id,o])),n=new Set(r.routes.filter(o=>{let h=e.get(o.id);return h&&(JSON.stringify(o.points)!==JSON.stringify(h.points)||$(h,-1)!==$(o,-1)||$(h,1)!==$(o,1)||o.base!==h.base||o.startHeight!==h.startHeight||o.endHeight!==h.endHeight)})),i=[],s=new Set,c=0;for(let o of[...r.objects].sort((h,a)=>+!!h.source-+!!a.source)){if(!Mt(o))continue;let h=o.source??o.attached,a=h?r.routes.find(f=>f.id===h):void 0,l=a?e.get(a.id):void 0,u={...o};if(a&&l&&(n.has(a)||o.kind==="station"&&t?.objects.find(f=>f.id===o.id)?.d!==o.d)){let f=ct(o,l),g=(o.z-f.point.z)*Math.cos(f.angle)-(o.x-f.point.x)*Math.sin(f.angle)>0?1:-1,p=Rt(l,o),x=_r(a,p),d=g*($(a,g)+o.d/2+(o.attached?1.5:4));Object.assign(o,{x:x.x-d*Math.sin(x.angle),z:x.z+d*Math.cos(x.angle),angle:x.angle+(g>0?Math.PI:0)+(o.yawOffset??0)})}if(a&&o.attached&&(o.kind==="station"||o.kind==="stop")){let f=he(r,a);o.offset=et(f,Rt(a,o)*f.at(-1).length).y-H(r,o.x,o.z)-.65}let m=()=>On(r,o)&&!i.some(f=>X(o,f)<(Math.max(o.w,o.d)+Math.max(f.w,f.d))*.49);if(a&&o.kind==="station"&&!On(r,o))return-1;if(!On(r,o)||o.source&&!m()){let f=!1;for(let g=1;g<=10&&!f;g++)for(let p=0;p<16;p++){let x=p*Math.PI/8,d={...o,x:o.x+g*6*Math.cos(x),z:o.z+g*6*Math.sin(x)};if(!(!On(r,d)||i.some(_=>X(d,_)<(Math.max(d.w,d.d)+Math.max(_.w,_.d))*.55))){Object.assign(o,d),f=!0;break}}if(!f){if(!o.source||o.label||r.quests?.some(g=>g.steps.includes(o.id))||r.people?.some(g=>g.home===o.id||g.goal===o.id))return-1;s.add(o);continue}}X(o,u)>.05&&c++,i.push(o)}return r.objects=r.objects.filter(o=>!s.has(o)&&(o.kind!=="tree"||Wi(r,o,o.w)&&!i.some(h=>Kt(h,o,o.w*.22))&&!r.routes.some(h=>un(h)&&Ve(h,o)<o.w*.24||h.kind==="tunnel"&&dn(o,h,r)))),c}function vr(r,t,e,n=100,i=70,s=75){let c={id:"area"+fe(),kind:"foot",shape:r,points:[],seed:e,w:n,rise:i,cover:s};return fn(c,t,!0),c}function we(r,t){let e=!1,n=t.points;for(let i=0,s=n.length-1;i<n.length;s=i++){let c=n[s],o=n[i];c.z>r.z!=o.z>r.z&&r.x<(o.x-c.x)*(r.z-c.z)/(o.z-c.z)+c.x&&(e=!e)}return e}function Fo(r){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let s of r.points)t=Math.min(t,s.x),e=Math.min(e,s.z),n=Math.max(n,s.x),i=Math.max(i,s.z);return{x:t,z:e,u:n,v:i}}function Hn(r,t,e){let{min:n,north:i,nx:s,nz:c}=ot(r),o=Fo(t),h=t.shape==="ridge"?t.w:0;for(let a=Math.max(0,Math.ceil((o.z-h-i)/V));a<=Math.min(c,(o.v+h-i)/V);a++)for(let l=Math.max(0,Math.ceil((o.x-h-n)/V));l<=Math.min(s,(o.u+h-n)/V);l++){let u={x:l*V+n,z:a*V+i};st(r,u.x,u.z)&&(h||we(u,t))&&e(u,a*(s+1)+l)}}function Mr(r){let t=r.ground??r.heights;for(let[n,i]of r.landDelta??[])t[n]=O(t[n]-i,-36,390);let e=new Map;for(let n of r.shapes??[])n.shape!=="ridge"&&n.shape!=="pond"||(Jt(n),Hn(r,n,(i,s)=>{if(n.shape==="pond"){if(pn(r,i,5)||mn(r,i,3))return;let g=O(ct(i,n).d/9);e.set(s,k(t[s],-7,g*(2-g))-t[s]);return}if(t[s]<=0)return;let c=1/0,o=0;for(let g=1;g<n.points.length;g++){let p=n.points[g-1],x=n.points[g],d=x.x-p.x,_=x.z-p.z,v=O(((i.x-p.x)*d+(i.z-p.z)*_)/(d*d+_*_||1)),S=(i.x-p.x-v*d)**2+(i.z-p.z-v*_)**2;S<c&&(c=S,o=k(p.peak??70,x.peak??70,v))}let h=g=>Lt(i.x,i.z,g,n.seed??0),a=O(1-Math.sqrt(c)/n.w);if(!a)return;let l=1+(.31*h(79)+.14*h(29)+.075*h(12))*O(o/60),u=n.tileFade&&n.generatedPlot?O((500-Math.max(Math.abs(i.x-n.generatedPlot[0]*1e3),Math.abs(i.z-n.generatedPlot[1]*1e3)))/70):1,m=o*a**1.65*l*O(t[s]/6)*u*u*(3-2*u),f=e.get(s)??0;f>=0&&m>f&&e.set(s,m)}));r.landDelta=[];for(let[n,i]of e){let s=O(+(t[n]+i).toFixed(3),-36,390);s!==t[n]&&r.landDelta.push([n,s-t[n]]),t[n]=s}}function Xi(r){return(r.shapes??[]).filter(t=>t.shape==="clearing")}var He=12,gn=180;function Sr(r){if(!["coast","valley"].includes(r.land)||r.water<8)return;let t=r.seed===xn.seed?0:Tt(r.seed)()*6.28,e=Math.round(O(53+(r.water-35)*.95,He,100)),n={id:"river"+r.seed,kind:"river",w:e,depth:13,bank:26,smooth:!0,knots:[],points:[]};for(let i=-500;i<=(r.land==="coast"?400:500);i+=50){let s=r.land==="coast"?O((i-80)/240):0,o=20+(Math.sin(i/121+t)*61+Math.sin(i/79+t*.6)*11+10*Lt(0,i,185,r.seed))*(1-s*s*.64),h=r.land==="coast"?O((i-140)/222):0,a=Math.round(O(e*(.78+.22*(i+500)/1e3)+6*Lt(o,i,155,r.seed)+64*h*h*(3-2*h),He,gn));n.knots.push({x:o,z:i,width:a})}return ko(n,5)||Jt(n),n}function zo(r,t,e,n){let i=r.points[t-1],s=r.points[t],c=s.x-i.x,o=s.z-i.z,h=O(((e-i.x)*c+(n-i.z)*o)/(c*c+o*o||1));return{radius:k(i.width??r.w,s.width??r.w,h)*.5,d:Math.hypot(e-i.x-h*c,n-i.z-h*o)}}function Gn(r){let t=r.routes.filter(i=>i.kind==="river");if(!t.length){r.ground&&(r.heights=r.ground,delete r.ground);return}let e=r.ground??=r.heights.slice(),n=r.heights=e.slice();for(let i of t)qi(r,i,(s,c,o)=>{let h=e[s],a=i.bank??18,l=i.depth??12,u=i.shore==="sand"?i.beach??12:0,m=O((c-u)/a),f=Math.min(h,.35+Math.max(0,c)*.09),g=c<=0?-l*(1-((c+o)/o)**2):u>0?k(f,h,m*m*(3-2*m)):i.shore==="rock"?h*Math.sqrt(m):h*m*(2-m),p=g;if(c>0&&i.shore&&i.shore!=="natural"){let{nx:x,min:d,north:_}=ot(r),v=d+s%(x+1)*V,S=Math.floor(s/(x+1))*V+_,y=O(c/a),M=1;for(let b of r.routes)if(b.kind==="road"||b.kind==="rail")for(let w of[b.points[0],b.points.at(-1)])M=Math.min(M,O((Math.hypot(w.x-v,w.z-S)-b.w-28)/15));p=k(h*y*(2-y),g,M)}p<n[s]&&(n[s]=Math.round(p*100)/100)})}function qi(r,t,e){let{min:n,nx:i,north:s,nz:c}=ot(r),o=(t.bank??18)+(t.shore==="sand"?t.beach??12:0);for(let h=1;h<t.points.length;h++){let a=t.points[h-1],l=t.points[h],u=Math.max(a.width??t.w,l.width??t.w)*.5+o,m=(_,v)=>Math.max(0,Math.ceil((Math.min(_,v)-u-s)/V)),f=(_,v)=>Math.min(c,Math.floor((Math.max(_,v)+u-s)/V)),g=Math.max(0,Math.ceil((Math.min(a.x,l.x)-u-n)/V)),p=Math.min(i,Math.floor((Math.max(a.x,l.x)+u-n)/V)),x=m(a.z,l.z),d=f(a.z,l.z);for(let _=x;_<=d;_++)for(let v=g;v<=p;v++){let S=_*(i+1)+v,{d:y,radius:M}=zo(t,h,v*V+n,_*V+s);y<M+o&&e(S,y-M,M)}}}function ko(r,t=12){let e=r.knots;if(e.length<3)return 0;let n=new Set([0,e.length-1]),i=[[0,e.length-1]];for(;i.length;){let[s,c]=i.pop(),o=e[s],h=e[c],a=h.x-o.x,l=h.z-o.z,u=t,m=-1;for(let f=s+1;f<c;f++){let g=e[f],p=O(((g.x-o.x)*a+(g.z-o.z)*l)/(a*a+l*l||1)),x=Math.hypot(g.x-o.x-p*a,g.z-o.z-p*l),d=Math.abs((g.width??r.w)-k(o.width??r.w,h.width??r.w,p))/2,_=x+d;_>u&&(u=_,m=f)}m>0&&(n.add(m),i.push([s,m],[m,c]))}if(n.size===e.length)return 0;r.knots=e.filter((s,c)=>n.has(c));for(let s=0;s<e.length;s++)n.has(s)&&(n.has(s-1)||delete e[s].incoming,n.has(s+1)||delete e[s].outgoing);return Jt(r),e.length-n.size}var Yi={de:"Deutschland",jp:"Japan",gb:"Gro\xDFbritannien",us:"USA",fr:"Frankreich"},ji={modern:"Modern",alpine:"Alpin",japan:"Japan",med:"Mediterran",brick:"Backstein"},Tr={decor:"Kulisse",home:"Bewohnbar",npc:"NPC-Geb\xE4ude",shop:"Gesch\xE4ft",quest:"Questort",service:"Infrastruktur"},Er={surface:"Fahrbahn",stripe:"Fahrstreifen",sign:"Pfeile & Zeichen",crosswalk:"Zebrastreifen",walk:"Gehweg"},Dt=180,V=1e3/Dt,Ar={auto:"Automatisch",bridge:"Br\xFCcke",solid:"Fundament",slope:"B\xF6schung"},Rr={none:"Keine",left:"Links",right:"Rechts",both:"Beidseitig"},Zi={none:"Keine",foot:"Gehweg",bike:"Radweg",both:"Rad + Gehweg"},Cr={auto:"Automatisch",manual:"Treppe",off:"Stufenlos"},lr=22,Oo=r=>r==="both"?6:r==="foot"||r==="bike"?3:0,Zt=(r,t)=>r.parking==="both"||r.parking===(t<0?"left":"right"),Bo=(r,t)=>r.w/2+Oo(t<0?r.left:r.right),$=(r,t)=>Bo(r,t)+(Zt(r,t)?6.5:0),Vo=["field","meadow","hedge"],pt=r=>Vo.includes(r),Pr={grain:"Getreide",greens:"Gem\xFCse",lavender:"Lavendel",soil:"Ackerboden"},Ir={wild:"Blumenwiese",grass:"Grasland",dry:"Sommerwiese"},Lr={auto:"Automatisch",front:"Vorne",right:"Rechts",back:"Hinten",left:"Links"},xn={land:"coast",seed:28471,size:1e3,relief:65,coastWidth:52,cliffs:18,datum:12,ranges:!0,water:35,density:55,maxSlope:32,town:!0,autoLots:!0,country:"de",styleSet:"modern"};var O=(r,t=0,e=1)=>Math.max(t,Math.min(r,e)),k=(r,t,e)=>r+(t-r)*e,X=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z);function Tt(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function Wn(r,t,e){let n=Math.imul(r,1836311903)^Math.imul(t,2971215073)^Math.imul(e,1234567);return n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/2147483648-1}function Xt(r){let t=O(r);return t*t*(3-2*t)}function Lt(r,t,e,n){r/=e,t/=e;let i=Math.floor(r),s=Math.floor(t),c=Xt(r-i),o=Xt(t-s);return k(k(Wn(i,s,n),Wn(i+1,s,n),c),k(Wn(i,s+1,n),Wn(i+1,s+1,n),c),o)}function ot(r){let{left:t=0,right:e=0,top:n=0,bottom:i=0,plots:s}=r.tiles??{},c=1+t+e,o=1+n+i;return{min:-500-t*1e3,max:500+e*1e3,north:-500-n*1e3,south:500+i*1e3,nx:Dt*c,nz:Dt*o,cols:c,rows:o,count:s?.length??c*o,center:(e-t)*500,centerZ:(i-n)*500}}function Dr(r){let{cols:t,rows:e}=ot(r);return r.tiles?.plots??Array.from({length:t*e},(n,i)=>[i%t-(r.tiles?.left??0),Math.floor(i/t)-(r.tiles?.top??0)])}function st(r,t,e){if(!r.tiles?.plots){let{min:n,max:i,north:s,south:c}=ot(r);return t>=n&&t<=i&&e>=s&&e<=c}for(let[n,i]of r.tiles.plots)if(Math.abs(t-n*1e3)<=500.000001&&Math.abs(e-i*1e3)<=500.000001)return!0;return!1}function H(r,t,e){let{min:n,nx:i,north:s,nz:c}=ot(r),o=O((t-n)/V,0,i-1e-5),h=O((e-s)/V,0,c-1e-5),a=Math.floor(o),l=Math.floor(h),u=l*(i+1)+a,m=o-a,f=h-l,g=r.heights;return m+f<=1?g[u]+(g[u+1]-g[u])*m+(g[u+i+1]-g[u])*f:g[u+i+2]+(g[u+i+1]-g[u+i+2])*(1-m)+(g[u+1]-g[u+i+2])*(1-f)}function Ho(r,t=!1,e){let{seed:n,land:i}=r,s=Tt(n),c=n===xn.seed?0:s()*6.28,o=[],h=(l,u,m,f)=>o.push([l+(s()-.5)*95,u+(s()-.5)*85,m,f*(.86+.25*s())]);if(i==="coast")h(-388,-318,306,150),h(-220,-398,271,211),h(-90,-330,185,118),h(283,-419,275,138),h(452,-277,188,78),h(-487,34,201,57),h(-356,339,139,32);else if(i==="valley")for(let l=0;l<5;l++)for(let u of[-1,1])h(u*(383+s()*80),l*223-441,250+s()*100,94+s()*105);else if(i==="mountains")for(let l=0;l<17;l++){let u=l/17*Math.PI*2;h(Math.cos(u)*431,Math.sin(u)*429,207+s()*155,123+s()*166)}e&&r.ranges!==!1&&o.length&&r.relief>0&&((i==="coast"?[[0,1,2],[3,4],[5,6]]:i==="valley"?[[0,2,4,6,8],[1,3,5,7,9]]:[[0,1,2,3,4],[4,5,6,7,8],[8,9,10,11,12],[12,13,14,15,16,0]]).forEach((u,m)=>{let f=u.map(x=>{let[d,_,,v]=o[x];return{x:O(d,-490,490),z:O(_,-490,490),peak:Math.round(v*r.relief/65)}}),g=Math.round(u.reduce((x,d)=>x+o[d][2],0)/u.length*.82),p=vr("ridge",f,n+m,g,f[0].peak);p.id="range"+n+"a"+m,p.generatedPlot=[0,0],e.push(p)}),o.length=0);let a=[];for(let l=0;l<=Dt;l++)for(let u=0;u<=Dt;u++){let m=u*V-500,f=l*V-500,g=y=>Lt(m,f,y,n),p=g(26)*.55+g(13)*.3+g(7)*.15,x=g(145)*.55+g(65)*.32+p*.32,d=0;for(let[y,M,b,w]of o){let T=O(1-Math.hypot(m-y,f-M)/b);d=Math.max(d,T**1.45*w)}let _=d*(1+.53*x+.11*p)+Xt(d/48)*(17*g(62)+6*p),S=(r.datum??12)+x*10+5*g(234)+p*1.1+(_+5*x)*r.relief/65;if(i==="flat")S=r.datum??12;else if(i==="mountains"){let y=Math.hypot((m-100)*1.12,f+133)-113+g(63)*15+x*23;S=k(-17,S,Xt((y+62)/113))}else{if(t){let y=20+Math.sin(f/89+c)*75+Math.sin(f/44+.5*c)*18+27*g(121),M=i==="coast"?Xt((f-140)/222):0,b=Math.abs(m-y)-27-7*x-63*M;S=k(-13,S,Xt((b+21)/52))}if(i==="coast"){let y=Math.min(293-f+65*Math.sin(m/107+.35+c)+42*g(125)+p*11,423-m+62*Math.sin(f/137+c)+26*x),M=Xt(((r.cliffs??18)*.018-1+.95*g(160)+.28*x)*1.8),b=r.coastWidth??52,w=k(-17+x*3,3,Xt((y+74)/77))+Math.max(0,S-3)*Xt((y-2)/(b+9));S=k(w,k(-22,S+16,Xt((y+19)/24)),M)}}a.push(+O(S+(35-r.water)*.48,-36,360).toFixed(2))}return a}function ct(r,t){let e=1/0,n=t.points[0],i=0;for(let s=1;s<t.points.length;s++){let c=t.points[s-1],o=t.points[s],h=o.x-c.x,a=o.z-c.z,l=O(((r.x-c.x)*h+(r.z-c.z)*a)/(h*h+a*a||1)),u=c.x+h*l,m=c.z+a*l,f=(u-r.x)**2+(m-r.z)**2;f<e&&(n={x:u,z:m},e=f,i=Math.atan2(a,h))}return{point:n,d:Math.sqrt(e),angle:i}}function Go(r,t,e=9){let n;for(let i of r.routes){if(i.kind!=="road"&&i.kind!=="foot")continue;let s=ct(t,i),c=Math.sin(s.angle),o=Math.cos(s.angle),h=(t.z-s.point.z)*o-(t.x-s.point.x)*c<0?-1:1,a=h*($(i,h)+(i.kind==="road"?.62:-.08)),l={x:s.point.x-c*a,z:s.point.z+o*a},u=X(l,t);u<e&&st(r,l.x,l.z)&&(n={point:l,route:i,side:h},e=u)}return n}function Ve(r,t){let e=ct(t,r),n=(t.z-e.point.z)*Math.cos(e.angle)-(t.x-e.point.x)*Math.sin(e.angle);return e.d-$(r,n)}var pn=(r,t,e)=>r.routes.some(n=>n.kind!=="river"&&Ve(n,t)<e),mn=(r,t,e)=>r.objects.some(n=>n.kind!=="tree"&&!pt(n.kind)&&(n.x-t.x)**2+(n.z-t.z)**2<(Math.max(n.d,n.w)*.56+e)**2);function le(r,t=4){let e=[r[0]];for(let n=1;n<r.length;n++){let i=r[n-1],s=r[n],c=Math.ceil(X(i,s)/t);for(let o=1;o<=c;o++)e.push({x:k(i.x,s.x,o/c),z:k(i.z,s.z,o/c)})}return e}function Wo(r){let t=r;for(let e=0;e<3;e++){let n=[t[0]];for(let i=1;i<t.length;i++){let s=t[i-1],c=t[i];for(let o of[.25,.75])n.push({x:k(s.x,c.x,o),z:k(s.z,c.z,o)})}n.push(t[t.length-1]),t=n}return t}function Wi(r,t,e){let n=H(r,t.x,t.z),i=O(e*.46,3.8,10),s=Math.tan((r.settings.maxSlope??32)*Math.PI/180);if(n<=.8||!st(r,t.x-i,t.z)||!st(r,t.x+i,t.z)||!st(r,t.x,t.z-i)||!st(r,t.x,t.z+i))return!1;for(let c of[i*.38,i])for(let o=0;o<8;o++){let h=o*Math.PI/4,a=H(r,t.x+Math.cos(h)*c,t.z+Math.sin(h)*c);if(a<=.3||Math.abs(a-n)>s*c)return!1}return!0}function br(r,t,e){let n=9+e()*17;Wi(r,t,n*.5)&&r.objects.push({...t,kind:"tree",w:n*.5,d:n*.5,h:n,angle:e()*6.28,style:e()})}function wr(r,t,e,n="mixed",i){let s=le(t.points,3);for(let c of[1,-1]){let o=12;for(let h=1;h<s.length;h++){let a=s[h-1],l=s[h];if(o-=X(a,l),o>0)continue;let u=Math.atan2(l.z-a.z,l.x-a.x),m=11+e()*10,f=12+e()*8,g=$(t,c)+4+f*.5,p=l.x-Math.sin(u)*c*g,x=l.z+Math.cos(u)*c*g,d=i?X({x:p,z:x},i):180;if(o=m+3+3*e(),!st(r,p-22,x-22)||!st(r,p+22,x+22)||H(r,p,x)<6||H(r,p,x)>31||i&&d>238||pn(r,{x:p,z:x},Math.max(m,f)*.51+1)||mn(r,{x:p,z:x},m*.46)||e()<.06)continue;let _=d<104&&e()<.32;r.objects.push({kind:n==="mixed"?_?"tower":e()<.14?"shop":"house":n,source:t.id,architecture:t.architecture??r.settings.styleSet,x:p,z:x,w:m,d:f,h:_?30+e()*30:n==="shop"?10:9+e()*(d<131?20:11),style:e(),angle:u+(c>0?Math.PI:0)});let v=r.objects.at(-1);if(r.settings.autoLots!==!1&&["tower","shop"].includes(v.kind)&&t.kind==="road"){let S=m/2+13,y={x:p+Math.cos(u)*S,z:x+Math.sin(u)*S};st(r,y.x,y.z)&&H(r,y.x,y.z)>2&&Math.abs(H(r,y.x,y.z)-H(r,p,x))<2&&!pn(r,y,7)&&!mn(r,y,8)&&(r.objects.push({...y,kind:"parking",w:18,d:13,h:1,angle:v.angle,style:v.style,source:t.id}),o+=21)}}}}function Xo(r){let t=Tt(r.settings.seed),e=r.settings.land==="coast",n=r.settings.land==="flat",i=(s,c=14,o=!0,h="road")=>{let a=s.map(([u,m])=>({x:u,z:m})),l=o?Wo(a):a;if(h==="road"){if(H(r,l[0].x,l[0].z)<3||H(r,l.at(-1).x,l.at(-1).z)<3){l=le(l,5);for(let u=0;u<2;u++){for(;l.length&&H(r,l[0].x,l[0].z)<3;)l.shift();l.reverse()}}if(l.length<2)return}r.routes.push({kind:h,w:c,points:l})};if(e)i([[-500,240],[-371,174],[-328,109],[-292,47],[-205,27],[-76,27],[63,27],[143,27],[236,72],[312,34],[340,-67],[280,-188],[320,-278],[500,-312]],18),i([[-214,27],[-214,-137],[-200,-199],[-80,-228],[40,-287],[87,-400],[58,-500]],14),i([[-303,52],[-316,-38],[-246,-122],[-148,-119],[-48,-114],[74,-115],[207,-132],[292,-155]],13),i([[-372,174],[-226,181],[-91,193],[24,138],[174,139],[237,162],[276,251],[257,354]],13),i([[142,139],[142,27],[142,-66],[183,-128],[239,-239],[246,-339]],14),i([[236,72],[236,-52],[266,-145]],11),i([[151,-43],[332,-43]],10,!1),i([[-214,27],[-214,181]],13,!1),i([[-130,-116],[-130,186]],12,!1),i([[-298,104],[-43,104]],11,!1),i([[-297,-47],[-130,-47]],11,!1),i([[-77,27],[-77,104]],11,!1),i([[-213,181],[-217,245],[-260,302]],3,!0,"pier");else{i([[-80,-500],[-114,-331],[-240,-193],[-176,-57],[-176,168],[-59,262],[-109,393],[-60,500]],17),i([[-405,224],[-289,110],[-185,75],[288,75],[322,0],[263,-323]],16),i([[-212,-126],[-96,-143],[69,-56],[204,-36],[203,173],[129,213],[-175,169]],13);for(let s of[-96,-23,121])i([[s,s===121?-43:s===-96?-130:-100],[s,s<0?180:206]],12,!1);i([[-181,-9],[201,-9]],12,!1),n&&i([[-500,-245],[500,-245]],12,!1)}for(let s of r.routes)if(s.kind==="pier"&&!s.harbor){let c=Go(r,s.points[0],26);if(c){let o=c.point,h=s.points.at(-1),a=Math.min(1,63/X(o,h)),l={x:k(o.x,h.x,a),z:k(o.z,h.z,a)};s.points=[o,{x:k(o.x,l.x,.54),z:k(o.z,l.z,.54)},l],delete s.knots}}yr(r);for(let s of r.routes)s.kind==="road"&&wr(r,s,t,"mixed",{x:-148,z:35});if(e)for(let s of r.routes.slice(0,7))wr(r,s,t,"mixed",{x:233,z:-19})}function Ur(r,t="Unbenannte Karte"){let e=[],n={format:"levelbox-1",settings:{...r},name:t,heights:Ho(r,!1,e),shapes:e,routes:[],objects:[]};Mr(n);let i=Sr(r);if(i&&(n.routes.push(i),Gn(n),n.routes.pop()),r.town){let h=n.ground?n.heights.slice():void 0;Xo(n),h&&n.ground&&n.heights.forEach((a,l)=>{a!==h[l]&&(n.ground[l]=a)}),Vn(n)}i&&n.routes.push(i);let s=Tt(r.seed),{density:c,seed:o}=r;for(let h=0;h<c*119;h++){let a=s()*990-495,l=s()*990-495,u=H(n,a,l);u<5||u>115+s()*28||Lt(a,l,87,o+7)+Lt(a,l,34,o+8)*.62+Lt(a,l,14,o+9)*.28<.38-c*.005-(u>24?.18:0)&&s()>.05||pn(n,{x:a,z:l},6)||mn(n,{x:a,z:l},6)||br(n,{x:a,z:l},s)}return n.objects.forEach((h,a)=>{h.id="o"+o+"a"+a,h.kind==="tree"&&(h.zone="tile0x0tree")}),gr(n),n}var $t=(r,t)=>{let e=ct(t,r);return(t.z-e.point.z)*Math.cos(e.angle)-(t.x-e.point.x)*Math.sin(e.angle)<0?-1:1};function Nr(r,t,e,n,i,s,c=$t(t,n)){let o=e.at(-1).length,h=Math.min(o/2,i/2+2),a=et(e,O(Rt(t,n)*o,h,o-h)),{x:l,z:u}=Q(a,c*($(t,c)+s/2+1.5));return{x:l,z:u,angle:a.angle+(c>0?Math.PI:0),attached:t.id,offset:a.y-H(r,l,u)-.65}}function Ji(r,t,e){let n=Math.min(e.w*.85,t-3),i=n/2+1;return{width:n,center:O(Rt(r,e)*t,i,t-i)}}function Fr(r,t){if(!t.id)return[];let e=t.points.reduce((n,i,s)=>s?n+X(i,t.points[s-1]):n,0);return r.objects.filter(n=>n.kind==="station"&&(n.attached===t.id||n.lines?.includes(t.id)||t.yard&&t.yard===n.id)).map(n=>{let i=Rt(t,n),s=t.yard?-$t(t,n):$t(t,n);n.attached!==t.id&&e>=11&&(i=Ji(t,e,n).center/e);let c=s<0?0:(t.tracks??1)-1;return{o:n,f:i,lane:c}}).sort((n,i)=>n.f-i.f)}var zr=r=>r.kind==="rail"||r.kind==="tunnel"&&r.interior==="rail",Te=r=>r.kind==="tunnel"?Oi(r).count:r.tracks??1;function _n(r,t){if(r.kind==="tunnel"){let{count:e,pitch:n,center:i}=Oi(r);return i+n*(t-(e-1)/2)}return r.w*((t+.5)/Te(r)-.5)}function qo(r,t){let e=[];for(let[n,i]of r)if(!(n.kind!=="tunnel"||!zr(n)||i.length<2))for(let s of[i[0],i.at(-1)]){let c=[{route:n,at:s.length}];for(let[o,h]of r)if(!(o.kind!=="rail"||!h.length))for(let a of[h[0],h.at(-1)])X(s,a)>.45||Math.abs(a.y-s.y)>1.5||(s===i[0]==(a===h[0])?-1:1)*Math.cos(s.angle-a.angle)<.25||c.push({route:o,at:a.length});c.length>1&&e.push({x:s.x,z:s.z,y:s.y,angle:s.angle,kind:"switch",links:c,radius:n.w*.5})}return e.length?[...t,...e]:t}function kr(r,t){let e=new Map;for(let n of qo(r,t)){if(n.kind!=="switch"||n.continuation)continue;let i=n.links.filter(o=>zr(o.route)),s=i.find(o=>o.route.kind==="tunnel")??i.find(o=>Math.min(o.at,r.get(o.route).at(-1).length-o.at)>=.5);if(!s)continue;let c=et(r.get(s.route),s.at);for(let o of i){if(o===s)continue;let{route:h,at:a}=o,l=r.get(h),u=l.at(-1).length;if(Math.min(a,u-a)>=.5)continue;let m=a<u/2?1:-1,f=Math.min(u*.45,28),g=et(l,a),p=et(l,O(a+m*f,0,u)),x=Math.cos(g.angle-c.angle),d=Te(h),_=Te(s.route),v=(p.z-c.z)*Math.cos(c.angle)-(p.x-c.x)*Math.sin(c.angle),S=x>=0,y=e.get(h)??[];for(let M=0;M<d;M++){let b=S?M:d-1-M,w=d<_&&v>=0?_-d+b:Math.min(_-1,b),T=Q(c,_n(s.route,w));S||(T.angle+=Math.PI),y.push({at:a,lane:M,host:s.route,hostLane:w,run:f,source:Q(g,_n(h,M)),target:T})}e.set(h,y)}}return e}function Xn(r,t,e,n=[]){let i=Q(t,_n(r,e));for(let s of n){if(s.lane!==e)continue;let c=O(Math.abs(t.length-s.at)/s.run),o=1-c*c*(3-2*c),{source:h,target:a}=s;i.x+=(a.x-h.x)*o,i.z+=(a.z-h.z)*o,i.y+=(a.y-h.y)*o;let l=a.angle-h.angle;i.angle+=Math.atan2(Math.sin(l),Math.cos(l))*o}return i}var Or=[0,5.5,11,16.5,22];function Ge(r){let t=r.lanes??2,e=t===1?1:O(r.forwardLanes??Math.ceil(t/2),1,t-1),n=t===1?1:t-e,i=r.traffic==="left";return{count:t,forward:e,back:n,divider:i?e:n}}function Br(r,t,e){let{count:n,forward:i,back:s}=Ge(r);return(r.traffic==="left"?-1:1)*t*r.w*(.5-(e%(t>0?i:s)+.5)/n)}var Yo=(r,t)=>r.routes.find(e=>e.kind==="rail"&&!e.yard&&e.id&&e.id===t.attached),jo=(r,t)=>r.routes.filter(e=>e.kind==="rail"&&!e.yard&&e.id&&e.id!==t.attached&&ct(t,e).d<115);function Zo(r,t,e=.5){return[r.angle,t.angle].every(n=>[n,n+Math.PI/2].every(i=>{let s=c=>(c.w*Math.abs(Math.cos(i-c.angle))+c.d*Math.abs(Math.sin(i-c.angle)))/2;return Math.abs(Math.cos(i)*(r.x-t.x)+Math.sin(i)*(r.z-t.z))<s(r)+s(t)+e}))}function Jo(r,t){let e=Math.cos(t.angle),n=Math.sin(t.angle),i=Math.max(2,Math.ceil(t.w/5)),s=Math.max(2,Math.ceil(t.d/5));for(let c=0;c<=i;c++)for(let o=0;o<=s;o++){let h=(c/i-.5)*t.w,a=(o/s-.5)*t.d,l=t.x+h*e-a*n,u=t.z+h*n+a*e;if(!st(r,l,u)||H(r,l,u)<.45)return!1}return!0}function Ko(r,t,e,n,i){let s=et(t,e);if(i.some(h=>(h.kind==="switch"||h.kind==="railcross"||h.kind==="crossing")&&h.links.some(a=>a.route===r&&Math.abs(e-a.at)<n/2+h.radius+3)))return!1;let c=e-n/2,o=e+n/2;return![et(t,c),...t.filter(h=>h.length>c&&h.length<o),et(t,o)].some(h=>{let a=(h.z-s.z)*Math.cos(s.angle)-(h.x-s.x)*Math.sin(s.angle);return xt(r,h)||Math.abs(a)>.84||Math.abs(h.y-s.y)>1.25})}function $o(r,t,e,n,i,s,c,o){for(let h=Math.min(i,e.at(-1).length-4);h>=12;h-=2){let a=Nr(r,t,e,n,h,s,c),l=O(Rt(t,n)*e.at(-1).length,h/2+2,e.at(-1).length-h/2-2);if(o){if(Ko(t,e,l,h,o)&&Jo(r,{...a,w:h,d:s}))return{...a,w:h};continue}let u=et(e,l);if(![-1,-.5,.5,1].some(m=>{let f=et(e,l+m*h/2),g=(f.z-u.z)*Math.cos(u.angle)-(f.x-u.x)*Math.sin(u.angle);return Math.abs(g)>.84||Math.abs(f.y-u.y)>1.25}))return{...a,w:h}}}function Qo(r,t,e,n,i){let s=-$t(e,t),c=n.at(-1).length,o=c*Rt(e,t),h=$(e,s)+7+i*11,a=t.w/2+4,l=Math.max(26,h*1.65),u=Math.max(0,o-a-l),m=Math.min(c,o+a+l);if(o-a-u<14||m-o-a<14)return;let f=[],g=Math.ceil((m-u)/3);for(let x=0;x<=g;x++){let d=u+(m-u)*x/g,_=O(Math.min((d-u)/(o-a-u),(m-d)/(m-o-a))),v=et(n,d),S=Q(v,s*h*_*_*(3-2*_));if(!st(r,S.x,S.z)||H(r,S.x,S.z)<.5||Math.abs(H(r,S.x,S.z)-v.ground)>3||r.routes.some(y=>y!==e&&!y.yard&&["rail","road","river"].includes(y.kind)&&ct(S,y).d<y.w/2+3))return;f.push({x:S.x,z:S.z})}let p={id:"y"+t.id+i,kind:"rail",w:Or[1],tracks:1,branch:!0,limit:40,cars:e.cars,points:f,yard:t.id,startHeight:(e.startHeight??0)*(1-u/c)+(e.endHeight??0)*u/c,endHeight:(e.startHeight??0)*(1-m/c)+(e.endHeight??0)*m/c};if(!r.objects.some(x=>Mt(x)&&dn(x,p,r)))return p}function Vr(r,t){r.routes=r.routes.filter(n=>!n.yard);let e=r.routes.filter(n=>n.kind==="rail");for(let n of r.objects){if(n.kind!=="station")continue;let i=Yo(r,n);if(!i&&(i=e.filter(h=>ct(n,h).d<=45).sort((h,a)=>ct(n,h).d-ct(n,a).d)[0],!i))continue;let s=he(r,i);if(s.length<2)return"Das Gleis ist zu kurz.";let c=$o(r,i,s,n,n.w,n.d,$t(i,n));if(!c)return"Zu wenig gerades Gleis f\xFCr den Bahnhof.";Object.assign(n,c),delete n.yawOffset;let o=jo(r,n);if(n.lines?.some(h=>!o.some(a=>a.id===h)))return"Anschluss zu weit entfernt. L\xF6se zuerst die Streckenverbindung.";for(let h=0;h<(n.extra??0);h++){let a=Qo(r,n,i,s,h);if(!a||r.routes.length>=1e3)return"Kein freier Platz f\xFCr das Zusatzgleis. Mehr Anlauf an beiden Enden oder seitlichen Abstand lassen.";r.routes.push(a)}}if(t)for(let n of r.routes.filter(i=>i.accessFor)){let i=r.objects.find(c=>c.id===n.accessFor),s=t.objects.find(c=>c.id===n.accessFor);!i||!s||X(i,s)<.05&&Math.abs(i.angle-s.angle)<.001&&i.d===s.d&&i.w===s.w||(r.routes=r.routes.filter(c=>c!==n),ea(r,i,"walk")?r.routes.at(-1).id=n.id:(delete n.accessFor,r.routes.push(n)))}return""}function Hr(r,t,e){let n=[];for(let[i,s]of e){if(i.kind!=="rail"||!(i.yard===t.id&&t.id||t.lines?.includes(i.id)))continue;let{width:c,center:o}=Ji(i,s.at(-1).length,t);if(c<8)continue;let h=et(s,o),a=i.yard?-$t(i,t):$t(i,t),l=Q(h,a*(i.w/2+2.25));n.push({...l,length:c,depth:4.1})}return n}function ta(r,t){if(!st(r,t.x,t.z)||H(r,t.x,t.z)<1)return!1;for(let e of[-1,1])for(let n of[-1,1]){let i=t.x+(e*t.w*Math.cos(t.angle)-n*t.d*Math.sin(t.angle))/2,s=t.z+(e*t.w*Math.sin(t.angle)+n*t.d*Math.cos(t.angle))/2;if(!st(r,i,s)||H(r,i,s)<1||Math.abs(H(r,i,s)-H(r,t.x,t.z))>3)return!1}return!r.routes.some(e=>dn(t,e,r)||e.kind==="foot"&&ct(t,e).d<t.d*.5+e.w*.5)&&!r.objects.some(e=>Mt(e)&&Zo(t,e,1.5))}function ea(r,t,e){if(!t.id||r.objects.length>=15e3||r.routes.length>=1e3)return!1;if(r.objects.some(i=>i.parent===t.id&&i.kind===(e==="bus"?"stop":e))||e==="walk"&&r.routes.some(i=>i.accessFor===t.id))return!0;let n=r.routes.filter(i=>i.kind==="road"||e==="walk"&&i.kind==="foot"&&!i.accessFor).filter(i=>ct(t,i).d<150).sort((i,s)=>ct(t,i).d-ct(t,s).d);for(let i of n){let s=he(r,i),c=s.at(-1).length,o=$t(i,t),h=Rt(i,t)*c,a=e==="bus"?14:O(t.w*.8,18,38),l=e==="bus"?5:15;for(let u of[0,1,-1,2,-2,3,-3,4,-4]){let m=h+u*(e==="walk"?8:a*.68);if(m<0||m>c)continue;let f=et(s,m);if(e==="walk"){let d=Q(f,o*(i.kind==="foot"?0:$(i,o)+.7)),_=t.kind==="station"?t.angle+Math.PI:Math.atan2(t.x-d.x,d.z-t.z),v=_-t.angle,S=Math.min(t.w/Math.max(.001,Math.abs(2*Math.sin(v))),t.d/Math.max(.001,Math.abs(2*Math.cos(v))))+1.25,y={x:t.x-Math.sin(_)*S,z:t.z+Math.cos(_)*S},M=X(y,d);if(M<2||M>145)continue;let b=!0;for(let T=0;T<=Math.ceil(M);T++){let A=T/Math.ceil(M),E={x:y.x+(d.x-y.x)*A,z:y.z+(d.z-y.z)*A};if(!st(r,E.x,E.z)||H(r,E.x,E.z)<.35||r.objects.some(R=>Mt(R)&&Kt(R,E,.65))||r.routes.some(R=>["road","rail"].includes(R.kind)&&ct(E,R).d<R.w/2+.3)){b=!1;break}}if(!b)continue;let w={kind:"foot",w:3,id:"r"+fe(),stairs:"auto",grade:8,points:[{x:d.x,z:d.z},y],accessFor:t.id};return fn(w,w.points,!1),r.routes.push(w),!0}if(m<a/2||c-m<a/2)continue;let{x:g,z:p}=Q(f,o*($(i,o)+l/2+1.5)),x={id:"o"+fe(),kind:e==="bus"?"stop":"parking",angle:f.angle+(o>0?Math.PI:0),x:g,z:p,w:a,d:l,h:e==="bus"?5:1,attached:i.id,style:.5,parent:t.id};if(ta(r,x))return r.objects.push(x),!0}}return!1}function We(r,t){let e=[];if(!r.length)return e;let n=r.at(-1),i=t(n);for(let s of r){let c=t(s);if(i<0!=c<0){let o=i/(i-c);e.push({u:n.u+(s.u-n.u)*o,v:n.v+(s.v-n.v)*o,y:n.y+(s.y-n.y)*o})}c>=0&&e.push(s),n=s,i=c}return e}var na={grain:[11767878,15056218,16767875],greens:[8543296,6788420,10336584],lavender:[6642502,7689367,12292822],soil:[6965299,9988169,11435607],wild:[6856777,7843416,12243820],grass:[5804869,7645519,10275688],dry:[10398295,12498777,15914890]};function qn(r){let{min:t,nx:e,north:n,nz:i}=ot(r),s=new Set,c=2,o=(l,u)=>Math.round(l/c)+8192*Math.round(u/c);function h(l,u,m){let f=u.x-l.x,g=u.z-l.z,p=f*f+g*g||1,x=Math.max(1,Math.ceil(Math.sqrt(p)/24));for(let d=0;d<x;d++){let _=l.x+f*d/x,v=l.z+g*d/x,S=_+f/x,y=v+g/x;for(let M=Math.floor((Math.min(_,S)-m)/c)*c;M<=Math.max(_,S)+m;M+=c)for(let b=Math.floor((Math.min(v,y)-m)/c)*c;b<=Math.max(v,y)+m;b+=c){let w=O(((M-l.x)*f+(b-l.z)*g)/p);(M-l.x-w*f)**2+(b-l.z-w*g)**2<m*m&&s.add(o(M,b))}}}for(let l of r.routes)if(l.kind!=="tunnel")for(let u=1;u<l.points.length;u++){let m=l.points[u-1],f=l.points[u];h(m,f,Math.max(m.width??l.w,f.width??l.w)/2+2)}for(let l of r.objects)if(Mt(l)){let u=Math.hypot(l.w,l.d)/2+2;for(let m=l.x-u;m<=l.x+u;m+=c)for(let f=l.z-u;f<=l.z+u;f+=c)Kt(l,{x:m,z:f},1.6)&&s.add(o(m,f))}let a=(l,u)=>st(r,l,u)&&!s.has(o(l,u));return(l,u)=>{if(!pt(l.kind))return;let m=Math.cos(l.angle),f=Math.sin(l.angle),g=Tt(l.style*2147483647>>>0),p=(C,D,P)=>[l.x+m*C-f*D,P,l.z+f*C+m*D];function x(C,D){return{u:(C-l.x)*m+(D-l.z)*f,v:(D-l.z)*m-(C-l.x)*f,y:H(r,C,D)}}let d=l.kind==="field",_=l.kind==="hedge",v=(l.cover??75)/100,[S,y,M]=na[d?l.crop??"grain":l.meadow??"wild"],b=l.rowGap??4,w=Math.max(1,Math.round(l.d/b)),T=l.d/w,A=Math.hypot(l.w,l.d)/2+V,E=Math.tan((r.settings.maxSlope??32)*Math.PI/180),R=(C,D)=>d||_||Math.hypot(C/l.w,D/l.d)<=.5;function I(C,D,P){let U=C.map(z=>p(z.u,z.v,z.y+P));for(let z=2;z<U.length;z++)u(U[0],U[z-1],U[z],D)}function N(C,D,P){if(Math.min(C.y,D.y,P.y)<.2||Math.max(C.y,D.y,P.y)-Math.min(C.y,D.y,P.y)>V*E*1.25)return;let U=[C,D,P];for(let J of[-1,1])U=We(U,Z=>l.w/2-J*Z.u),U=We(U,Z=>l.d/2-J*Z.v);if(U.length<3)return;if(!d&&!_)for(let J=0;J<24&&U.length;J++){let Z=J*Math.PI/12;U=We(U,at=>.495-Math.cos(Z)*at.u/l.w-Math.sin(Z)*at.v/l.d)}if(U.length<3)return;let z=U.reduce((J,Z)=>J+Z.u,0)/U.length,B=U.reduce((J,Z)=>J+Z.v,0)/U.length,[q,,j]=p(z,B,0);if(!a(q,j)||(I(U,_?3561268:d||g()<.8?S:y,.055),!d))return;let G=Math.floor((Math.min(...U.map(J=>J.v))+l.d/2)/T),Y=Math.floor((Math.max(...U.map(J=>J.v))+l.d/2)/T);for(let J=G;J<=Y;J++){let Z=(J+.5)*T-l.d/2,at=T*(.1+v*.32),K=We(We(U,nt=>nt.v-Z+at),nt=>Z+at-nt.v);K.length<3||(I(K,y,.115),I(We(K,nt=>nt.v-Z-at*.56),M,.155))}}for(let C=Math.max(0,Math.floor((l.z-A-n)/V));C<Math.min(i,(l.z+A-n)/V);C++)for(let D=Math.max(0,Math.floor((l.x-A-t)/V));D<Math.min(e,(l.x+A-t)/V);D++){let P=D*V+t,U=C*V+n,z=x(P,U),B=x(P+V,U),q=x(P,U+V),j=x(P+V,U+V);N(z,q,B),N(q,j,B)}if(d&&l.crop==="soil")return;let L=_?Math.ceil(l.w/Math.max(.7,l.d*.35)):Math.min(3e3,Math.round(l.w*l.d*v/(d?5:7)));for(let C=0;C<L;C++){let D=((_?(C+.5)/L:g())-.5)*l.w,P=d?(Math.floor(g()*w)+.5)*T-l.d/2:_?0:(g()-.5)*l.d;if(!R(D,P))continue;let[U,,z]=p(D,P,0),B=H(r,U,z);if(!a(U,z)||B<.45||Math.max(Math.abs(H(r,U+1,z)-B),Math.abs(H(r,U,z+1)-B))>E)continue;let q=l.h*(.67+.33*g());if(_){let j=l.d*(.42+.08*g()),G=(Y,J,Z)=>p(D+Math.cos(Y*Math.PI/4)*j*J,P+Math.sin(Y*Math.PI/4)*j*J,B+Z);for(let Y=0;Y<8;Y++){let J=G(Y,.84,-.4),Z=G(Y+1,.84,-.4),at=G(Y,1,q*.61),K=G(Y+1,1,q*.61);u(J,at,Z,3497273),u(Z,at,K,4617025),u(at,p(D,P,B+q),K,g()<.55?6525250:7446095)}}else{let j=Math.min(.68,.24+q*.24),G=p(D+.18,P,B+q+.12);u(p(D-j,P,B),G,p(D+j,P,B),y),u(p(D,P-j,B),G,p(D,P+j,B),M);let Y=!d&&(l.meadow??"wild")==="wild"&&g()<.22,J=Y?[16774621,16042820,14775381,11640285][Math.floor(g()*4)]:M,Z=Y?.45:.24;u(p(D+.18-Z,P-Z,B+q),p(D+.18,P+Z,B+q+.17),p(D+.18+Z,P-Z,B+q),J)}}}}function lh(r,t,e=0){let n=e,i=1/0;for(let s of r.routes){if(!["road","foot","bike"].includes(s.kind))continue;let c=ct(t,s),o=Math.max(0,c.d-s.w/2);o>=i||(i=o,n=c.d<.001?c.angle:Math.atan2(t.x-c.point.x,c.point.z-t.z))}return n}function vo(r){for(let t of r.objects)if(t.kind==="lamp"){let e=t.yawOffset??0,n=lh(r,t,t.angle-e)+e;t.angle=Math.atan2(Math.sin(n),Math.cos(n))}}var hh=r=>1-O(Math.sin((r-6)*Math.PI/12)*2.7+.23);function Mo(r,t){let e=r.settings.size/10;return t.map((n,i)=>({SourceId:n.id,Index:i,Type:"Point",Position:{X:n.x*e,Y:n.z*e,Z:n.y*e},Yaw:n.angle*180/Math.PI,TemperatureK:3e3,IntensityCd:420,RadiusCm:Math.max(800,e*14),NightFactor:hh(r.hour??14)}))}function an(r,t){let e=t<0?r.left:r.right;return(e==="both"?["bike","foot"]:e&&e!=="none"?[e]:[]).map((i,s)=>({kind:i,offset:r.w/2+.7+(Zt(r,t)?6.5:0)+s*3}))}function Fn(r,t,e,n,i){let s=r.links.find(c=>c.route===t);return!s||Math.abs((e.length+n.length)/2-s.at)>=r.radius||r.kind==="crossing"||r.kind==="switch"||r.kind==="railcross"?!1:r.continuation?!0:r.links.some(c=>{if(c===s)return!1;let o=c.route.points,h=X(o[0],r)<.75,a=X(o.at(-1),r)<.75;if(!h&&!a)return!0;let l=h?o[1]:o.at(-2);return i*((l.z-r.z)*Math.cos(e.angle)-(l.x-r.x)*Math.sin(e.angle))>0})}function Ks(r,t){return t.links.flatMap(({route:e,at:n})=>{let i=r.get(e);return[-1,1].flatMap(s=>{let c=n+s*t.radius;if(c<0||c>i.at(-1).length)return[];let o=et(i,c),h=(o.angle+(s<0?Math.PI:0)+2*Math.PI)%(2*Math.PI);return[{route:e,p:o,dir:s,angle:h}]})}).sort((e,n)=>e.angle-n.angle)}function $s(r,t,e,n,i){let s=[];for(let c=0;c<=8;c++){let o=c/8,h=1-o,a=(l,u)=>k(r[l],t[l],o*o*(3-2*o))-3*o*h*i*(h*u(e)+o*u(n));s.push({...r,x:a("x",Math.cos),z:a("z",Math.sin),y:k(r.y,t.y,o),angle:0})}return s.forEach((c,o)=>{let h=s[Math.max(0,o-1)],a=s[Math.min(8,o+1)];c.angle=o===0?e+Math.PI:o===8?n:Math.atan2(a.z-h.z,a.x-h.x)}),s}var Se=(r,t)=>r.w/2+(Zt(r,t)?6.5:0);function Li(r,t){let e=[];for(let n of t){if(!["junction","fork","exit"].includes(n.kind))continue;let i=Ks(r,n);for(let s=0;s<i.length;s++){let c=i[s],o=i[(s+1)%i.length];if(c.route===o.route&&!n.continuation)continue;let h=(o.angle-c.angle+2*Math.PI)%(2*Math.PI);if(h<.68||h>(n.continuation?Math.PI*2-.68:Math.PI+.2))continue;let a=Q(c.p,c.dir*Se(c.route,c.dir)),l=Q(o.p,-o.dir*Se(o.route,-o.dir)),u=X(a,l);if(u<.1||u>n.radius*2.7)continue;let m=$s(a,l,c.angle,o.angle,Math.min(u*.43,n.radius*.65));for(let f of an(c.route,c.dir)){let g=an(o.route,-o.dir).find(_=>_.kind===f.kind);if(!g)continue;let p=f.offset+1.5-Se(c.route,c.dir),x=g.offset+1.5-Se(o.route,-o.dir),d=m.map((_,v)=>Q(_,-k(p,x,v/(m.length-1))));e.push({route:c.route,kind:f.kind,points:d})}}}return e}var ze=r=>["shop","tower","house"].includes(r.kind),So={front:0,right:-Math.PI/2,back:Math.PI,left:Math.PI/2};function bo(r,t,e,n=t.doorOffset??0){let i=e==="left"||e==="right",s=t.angle+So[e],c=-Math.sin(s),o=Math.cos(s),h=n/100*(i?t.d:t.w)/2,a=(i?t.w:t.d)/2,l=H(r,t.x,t.z)+(t.offset??0)+(["stop","station","plaza"].includes(t.kind)?1.05:ze(t)?.22:.63),u={x:t.x+c*a+o*h,z:t.z+o*a-c*h,y:l};return{door:u,angle:s,face:e,offset:n,step:{x:u.x+c,z:u.z+o,y:l},length:0}}function Di(r,t,e,n=r,i){let s=new Map,c=[];for(let a of r.routes){if(a.kind==="foot"||a.kind==="pier"){let f=a.kind==="foot"?i?.get(a)??Oe(n,a).profile:t.get(a);for(let g=1;g<f.length;g++){let p=f[g-1],x=f[g];c.push({route:a,a:p,b:x,width:a.w,stairs:"steps"in x&&!!x.steps})}}if(a.kind!=="road"&&a.kind!=="rail")continue;let l=t.get(a),u=e.filter(f=>f.links.some(g=>g.route===a)),m=[];for(let f of[-1,1]){let g=an(a,f).find(d=>d.kind==="foot");if(!g)continue;let p=f*(g.offset+1.5);m.push(p);let x=l.map(d=>({...Q(d,p),y:d.y+.18}));for(let d=1;d<l.length;d++)u.some(_=>Fn(_,a,l[d-1],l[d],f))||c.push({a:x[d-1],b:x[d],width:3,route:a,elevated:xt(a,l[d-1])||xt(a,l[d])})}if(!(a.kind==="rail"||a.crosswalk===!1||m.length<2))for(let f of u){if(f.kind==="crossing"||f.continuation)continue;let g=f.links.find(p=>p.route===a);for(let p of[-1,1]){let x=g.at+p*(f.radius+1.6);if(x<1.6||x>l.at(-1).length-1.6||!zn(n,a,l,x))continue;let d=et(l,x);d.y+=.18,c.push({a:Q(d,m[0]),b:Q(d,m[1]),width:2.4,route:a,crossing:!0})}}}for(let a of Li(t,e))if(a.kind==="foot"){let l=a.points.map(u=>({...u,y:u.y+.18}));for(let u=1;u<l.length;u++)c.push({route:a.route,a:l[u-1],b:l[u],width:3})}let o=r.objects.filter(Mt),h=r.routes.filter(a=>a.kind==="road"||a.kind==="rail");for(let a of o){if(a.kind==="parking")continue;let l=(a.kind==="station"?65:42)+Math.hypot(a.w,a.d)/2,u=c.filter(_=>!_.crossing&&!_.elevated&&Math.abs(a.x-_.a.x)<l&&Math.abs(a.z-_.a.z)<l),m=o.filter(_=>_!==a&&X(a,_)<l+Math.hypot(_.w,_.d)/2),f=h.filter(_=>ct(a,_).d<l+_.w/2),g=a.face&&a.face!=="auto"?[a.face]:Object.keys(So),p=1/0,x=bo(ze(a)?n:r,a,g[0]),d=a.doorOffset===void 0?[0,-35,35,-65,65]:[a.doorOffset];for(let _ of d){if(_!==0&&x.link&&x.offset===0)break;for(let v of g){let S=bo(ze(a)?n:r,a,v,_),y=S.step;for(let M of u){let{a:b,b:w}=M,T=w.x-b.x,A=w.z-b.z,E=O(((y.x-b.x)*T+(y.z-b.z)*A)/(T*T+A*A||1)),R={x:b.x+E*T,z:b.z+E*A,y:k(b.y,w.y,E)},I=X(y,R),N=I+(v==="front"?0:1.75)+((a.source||a.attached)&&M.route.id!==(a.source??a.attached)?6:0);if(N>=p||I>(a.kind==="station"?56:36)||Math.abs(R.y-y.y)>.75+I*.34||-(R.x-y.x)*Math.sin(S.angle)+(R.z-y.z)*Math.cos(S.angle)<I*.28)continue;let C=!0,D=Math.max(1,Math.ceil(I));for(let U=0;U<=D;U++){let z=k(y.x,R.x,U/D),B=k(y.z,R.z,U/D),q={x:z,z:B},j=Math.min(H(r,z,B),H(n,z,B));if(!st(r,z,B)||j<.1||j>k(y.y,R.y,U/D)+.12||m.some(G=>Kt(G,q,.95))||f.some(G=>ct(q,G).d<G.w/2+.38)){C=!1;break}}if(!C)continue;p=N;let P={...y,y:k(y.y,R.y,1/(1+I))};x={...S,step:P,link:R,route:M.route,length:I+1}}}}s.set(a,x)}return{doors:s,spans:c}}yo();var cn=r=>new ut(r),Qs=new Map;function zt(r){return typeof r!="number"?r:(Qs.has(r)||Qs.set(r,cn(r)),Qs.get(r))}var To={terrain:"Gel\xE4nde",water:"Gew\xE4sser",road:"Stra\xDFen",harbor:"Hafen & Stege",paths:"Geh- & Radwege",rail:"Bahnstrecken",buildings:"Bebauung",forest:"Vegetation"},wo=r=>r.kind==="pier"?"harbor":r.kind==="river"?"water":r.kind==="foot"||r.kind==="bike"?"paths":r.kind==="tree"||pt(r.kind)?"forest":r.kind==="rail"?"rail":"points"in r?"road":"buildings",Ui=class r{constructor(t){this.name=t}name;uv=[];textures=new Map;tex(t,e){let n=t.textures?.[e];if(!n)return this;let i=e+"_"+n;return this.textures.has(i)||this.textures.set(i,new r(this.name)),this.textures.get(i)}paint(t,e,n,i,s,c,o,h=0,a=1){let l=this.tex(t,e);if(l===this){this.quad(n,i,s,c,o);return}l.quad(n,i,s,c,16777215),l.uv.push(0,h,1,h,1,a,1,a,0,a,0,h)}pos=[];rgb=[];ranges=[];vertex(t,e){this.pos.push(...t);let n=zt(e);this.rgb.push(O(n.r),O(n.g),O(n.b))}tri(t,e,n,i,s=i,c=i){this.vertex(t,i),this.vertex(e,s),this.vertex(n,c)}quad(t,e,n,i,s){this.tri(t,e,n,s),this.tri(n,i,t,s)}end(t){for(let e of this.textures.values())e.end(t);this.ranges.push({end:this.pos.length/9,entity:t})}mesh(t=!1){let e=new Ue;if(e.setAttribute("position",new ye(this.pos,3)),e.setAttribute("color",new ye(this.rgb,3)),this.uv.length&&e.setAttribute("uv",new ye(this.uv,2)),e.computeVertexNormals(),this.name==="terrain"||this.name==="forest"&&!t){let s=e.getAttribute("normal"),c=e.getAttribute("position"),o=new Map,h=a=>this.name==="terrain"?Math.round(c.getX(a)*1e4)*2e7+Math.round(c.getZ(a)*1e4):Math.round(c.getX(a)*5e3)*1e9+Math.round(c.getZ(a)*5e3)*3e4+Math.round(c.getY(a)*5e3);for(let a=0;a<c.count;a++){if(this.name==="terrain"&&s.getY(a)<=.001)continue;let l=h(a),u=o.get(l)??new F;u.x+=s.getX(a),u.y+=s.getY(a),u.z+=s.getZ(a),o.set(l,u)}for(let a of o.values())a.normalize();for(let a=0;a<c.count;a++){if(this.name==="terrain"&&s.getY(a)<=.001)continue;let l=o.get(h(a));s.setXYZ(a,l.x,l.y,l.z)}}let n=new Dn({vertexColors:!0,side:Fs}),i=new ve(e,n);return i.name=this.name,i.receiveShadow=!0,i.castShadow=this.name!=="water",i}box(t,e,n,i,s,c,o,h,a=h){let l=Math.cos(o),u=Math.sin(o),m=(p,x,d)=>[t+l*p-u*x,e+d,n+u*p+l*x],f=[m(-i/2,-c/2,0),m(-i/2,c/2,0),m(i/2,c/2,0),m(i/2,-c/2,0)],g=f.map(([p,x,d])=>[p,x+s,d]);this.quad(g[0],g[1],g[2],g[3],a),this.quad(f[3],f[2],f[1],f[0],h);for(let p=0;p<4;p++){let x=(p+1)%4;this.quad(f[p],f[x],g[x],g[p],h)}}};function uh(r,t,e){let n=r.settings.seed,i=Tt(n),s=[],c=[],o=[],h=[],{min:a,nx:l,north:u,nz:m}=ot(r),f=new Float32Array(r.heights.length),g=new Uint32Array(r.heights.length);for(let y of r.routes)y.kind==="river"&&y.shore&&y.shore!=="natural"&&qi(r,y,(M,b)=>{let w=y.shore==="sand"?y.beach??12:y.bank??18,T=O((w-b)/V);T>f[M]&&(f[M]=T,g[M]=y.shore==="sand"?15386764:y.shore==="rock"?7829878:7971428)});let p=Xi(r);for(let y of r.shapes??[])["grassland","woods","park","court"].includes(y.shape??"")&&Hn(r,y,(M,b)=>{p.some(w=>we(M,w))||(g[b]=y.shape==="court"?12104613:y.shape==="woods"?5011526:y.shape==="park"?9549919:11651178,f[b]=y.shape==="court"?1:(y.cover??75)/100)});let x=new Float32Array((m+1)*(l+1));for(let y of r.objects){if(pt(y.kind))continue;let M=y.kind==="tree"?y.h*.52:Math.hypot(y.w,y.d)*.65;for(let b=Math.max(0,Math.floor((y.z-u-M)/V));b<=Math.min(m,(y.z-u+M)/V);b++)for(let w=Math.max(0,Math.floor((y.x-a-M)/V));w<=Math.min(l,(y.x-a+M)/V);w++){let T=Math.hypot(w*V+a-y.x,b*V+u-y.z);T<M&&(x[b*(l+1)+w]+=.56*(1-T/M))}}for(let y=0;y<=m;y++)for(let M=0;M<=l;M++){let b=M*V+a,w=y*V+u,T=y*(l+1)+M,A=r.heights[T];if(r.tiles?.plots&&!st(r,b,w)){s.length++,o.length++,c.length++,h.length++;continue}let E=Lt(b,w,60,n+20),R=Lt(b,w,17,n+3),I=(Math.abs(A-r.heights[M===l?T-1:T+1])+Math.abs(A-r.heights[y===m?T-l-1:T+l+1]))/V,N=O((A+E*14-27)/80),L=O((I-.8)*.82+(A-90)/93+E*.46),C=cn(8954487).lerp(zt(12764562),O(.27+.6*E+.18*R)).lerp(zt(5536102),O(N+R*.14+E*.4)).lerp(zt(8751494),L).lerp(zt(13684416),O((A+R*12-85)/108)).lerp(zt(16447725),O((A+E*20-160)/35));C.lerp(zt(15061913),O((5.5+R*1.1-A)/3)),C.lerp(zt(16772547),O((2-A)/1.8)),f[T]&&A>=0&&C.lerp(zt(g[T]),f[T]*.92),C.multiplyScalar((.985+.018*i()+R*.045)*(1-Math.min(.53,x[T]))),s.push([b,A,w]),o.push(C),c.push([b,0,w]),h.push(cn(2187647).lerp(zt(3444379),O(1+A/25)).lerp(zt(7716279),O(1+A/9)).lerp(zt(12180684),O((A+1.6)/2.6)).multiplyScalar(.95+E*.06+R*.05+i()*.06))}let d=ar(r),_=(y,M,b)=>t.tri(y.p,M.p,b.p,y.c,M.c,b.c);function v(y,M,b){(!d.length||!cr(d,s[y],s[M],s[b],o[y],o[M],o[b],_))&&t.tri(s[y],s[M],s[b],o[y],o[M],o[b]);let w=[y,M,b],T=[],A=[];for(let E=0;E<3;E++){let R=w[E],I=w[(E+1)%3],N=s[R],L=s[I],C=N[1],D=L[1];if(C<0&&(T.push([N[0],.025,N[2]]),A.push(h[R])),C<0!=D<0){let P=C/(C-D);T.push([k(N[0],L[0],P),.025,k(N[2],L[2],P)]),A.push(h[R].clone().lerp(h[I],P))}}for(let E=2;E<T.length;E++)e.tri(T[0],T[E-1],T[E],A[0],A[E-1],A[E])}function S(y,M){let b=s[y],w=s[M],T=(E,R)=>[E[0],R,E[2]],A=(E,R)=>T(E,Math.max(-41,E[1]-R));if(t.quad(b,w,A(w,4),A(b,4),b[1]>5?7439181:12757622),t.quad(A(b,4),A(w,4),A(w,10),A(b,10),9008730),t.quad(A(b,10),A(w,10),T(w,-44),T(b,-44),6575944),t.quad(T(b,-44),T(w,-44),T(w,-49),T(b,-49),4603705),b[1]<0||w[1]<0){let E=T(b,b[1]),R=T(w,w[1]);if(b[1]>0||w[1]>0){let I=[k(b[0],w[0],b[1]/(b[1]-w[1])),0,k(b[2],w[2],b[1]/(b[1]-w[1]))];b[1]<0?e.tri(c[y],I,E,2133422):e.tri(I,c[M],R,2133422)}else e.tri(c[y],c[M],R,2526894,2526894,1596537),e.tri(R,E,c[y],1596537,1596537,2526894)}}for(let[y,M]of Dr(r)){let b=y*1e3,w=M*1e3,T=!st(r,b-1e3,w),A=!st(r,b+1e3,w),E=!st(r,b,w-1e3),R=!st(r,b,w+1e3),I=(y+(r.tiles?.left??0))*Dt+(M+(r.tiles?.top??0))*Dt*(l+1);for(let N=0;N<Dt;N++)for(let L=0;L<Dt;L++){let C=I+N*(l+1)+L,D=C+1,P=C+l+1,U=P+1;v(C,P,D),v(P,U,D),!L&&T&&S(C,P),!N&&E&&S(D,C),L===Dt-1&&A&&S(U,D),N===Dt-1&&R&&S(P,U)}t.quad([b-500,-49,w-500],[b+500,-49,w-500],[b+500,-49,w+500],[b-500,-49,w+500],4472117)}}function fh(r,t,e){let{x:n,z:i,h:s,style:c,angle:o}=t,h=c<.79,a=t.w*(h?.52:.69),l=cn(h?1457974:4813902).lerp(cn(h?5734760:9677149),h?c*1.21:(c-.79)*4.65),u=(p,x,d)=>Array.from({length:d},(_,v)=>[n+Math.cos(o+v*2*Math.PI/d)*p,e+s*x,i+Math.sin(o+v*2*Math.PI/d)*p]),m=u(t.w*.047,-.21,7),f=u(t.w*.022,.65,7);for(let p=0;p<7;p++){let x=(p+1)%7;r.quad(m[p],f[p],f[x],m[x],6310194)}let g=Tt(123+Math.floor(c*1e4));if(h)for(let x=0;x<6;x++){let d=a*(1-x*.148),_=o+x*2.39,v=.16+x*.126,S=[n,e+s*Math.min(1,v+.29-x*.016),i],y=[n,e+s*(v+.026),i],M=[],b=[];for(let A=0;A<14;A++){let E=(A%2?.61:1)*(.87+.25*g()),R=(A+g()*.23)*2*Math.PI/14+_,I=d*E*Math.cos(R),N=d*E*Math.sin(R);M.push([n+I,e+s*(v+.038*(1-E)+g()*.05),i+N]),b.push([n+I*.61,e+s*(v+.13-.008*x+g()*.024),i+N*.61])}let w=l.clone().multiplyScalar(.67+x*.107),T=w.clone().multiplyScalar(.46);for(let A=0;A<14;A++){let E=(A+1)%14,R=w.clone().multiplyScalar(.85+.42*g());r.tri(M[E],y,M[A],T),r.tri(M[A],b[A],M[E],w,R,w),r.tri(M[E],b[A],b[E],w,R,R),r.tri(b[A],S,b[E],R,w,R)}}else for(let p=0;p<8;p++){let x=o+p*2.4,d=p===7?0:a*(.47+.13*g()),_=n+Math.sin(x)*d,v=i+Math.cos(x)*d,S=e+s*(p===7?.794:.49+p*.041+.05*g()),y=s*(p===7?.206:.17+g()*.07),M=a*(p===7?.68:.48+.11*g()),b=8,w=[-.62,.07,.72].map(R=>Array.from({length:b},(I,N)=>{let L=x+(N+R*.45)*2*Math.PI/b,C=M*Math.sqrt(1-R*R)*(.89+.2*g());return[_+Math.cos(L)*C,S+(R+.14*g()-.07)*y,v+Math.sin(L)*C]})),T=l.clone().multiplyScalar(.69+.063*p),A=T.clone().multiplyScalar(.55),E=T.clone().multiplyScalar(1.27);for(let R=0;R<b;R++){let I=(R+1)%b;r.tri(w[0][R],w[0][I],[_,S-y,v],A);for(let N=0;N<2;N++){let L=w[N],C=w[N+1],D=N?T:A,P=N?E:T;r.tri(L[R],C[R],L[I],D,P,D),r.tri(L[I],C[R],C[I],D,P,P)}r.tri(w[2][R],[_,S+y,v],w[2][I],E)}}}function dh(r,t,e,n,i){let{door:s,angle:c,step:o,link:h}=i;if(ze(n)){let x=-Math.sin(c),d=Math.cos(c),_=(b,w,T,A,E,R,I,N=I)=>t.box(s.x+d*b+x*T,s.y+w,s.z-x*b+d*T,A,E,R,c,I,N),v=n.kind==="shop",S=Math.min(n.w,n.d,v?2.45:1.75),y=3162442;_(0,0,.045,S,2.44,.24,2371640),_(0,.09,.18,S-.22,2.22,.05,v?5404294:9462087),_(0,1.99,.211,S-.28,.25,.04,10864335),_(0,.12,.222,.065,1.87,.036,y);for(let b of[-1,1])_(b*S*.22,v?.24:.74,.214,S*.37,v?1.67:1.17,.03,4283240),_(b*S*.22,1.53,.237,S*.37,.38,.015,7574686),_(b*.12,.85,.29,.036,.47,.055,16177569),_(b*S*.55,1.76,.083,.15,.4,.15,y),_(b*S*.55,1.84,.17,.1,.24,.051,16768146);let M=S+(v?1.75:.93);_(0,2.47,.66,M,.15,1.52,y,6321531),_(0,2.4,.63,M-.18,.065,1.36,12751970),v&&_(0,2.3,1.45,M,.31,.11,11293494),_(0,-.045,.39,S+.35,.065,.66,10130052,12300961)}if(!h)return;let a=X(o,h),l=s.z-o.z,u=o.x-s.x,m=a>.001?(o.z-h.z)/a:l,f=a>.001?(h.x-o.x)/a:u,g=1/(1+m*l+f*u),p=(x,d)=>{let _=X(x,d);if(_<.001)return;let v=(S,y)=>[S.x+y*(S===o?(l+m)*g:(x.z-d.z)/_),S.y+.032,S.z+y*(S===o?(u+f)*g:(d.x-x.x)/_)];e.quad(v(x,-1),v(x,1),v(d,1),v(d,-1),14077369);for(let S of[-1,1]){let y=v(x,S),M=v(d,S),b=T=>{let A=k(y[0],M[0],T),E=k(y[2],M[2],T);return[A,Math.min(k(y[1],M[1],T)-.3,H(r,A,E)-.48),E]},w=Math.max(1,Math.ceil(_/3));for(let T=0;T<w;T++){let A=I=>[k(y[0],M[0],I),k(y[1],M[1],I),k(y[2],M[2],I)],E=T/w,R=(T+1)/w;e.quad(A(E),A(R),b(R),b(E),10788240)}}};p(s,o),p(o,h),e.end(n)}function ph(r){let t=r.architecture??"modern";if(!ze(r)||!(r.roof==="gable"||r.roof!=="flat"&&r.kind==="house"&&(t==="modern"?r.style<.39:t!=="japan"||r.style<.82)))return;let e=t==="japan"?.84:.46,n=r.w/2+e,i=r.d/2+e;return{L:n,D:i,peak:r.h+i*(t==="japan"?.38:.5),inset:t==="japan"?Math.min(n*.58,i*.75):0}}function mh(r,t,e,n,i){let s=Hr(t,e,n);if(!s.length)return;let c=Math.max(i+e.h,...s.map(f=>f.y+6.6))+1.2,o=3163734,h=2523530,a=(f,g,p,x,d)=>{let _=Math.ceil((c-p)/.19),v=Math.min(d*.4,(c-p)*1.5);for(let S=0;S<_;S++){let y=(S+.5)*v/_;r.box(f+y*Math.cos(x),c-(S+1)*(c-p)/_-.16,g+y*Math.sin(x),v/_+.03,.21,1.9,x,13817294)}r.box(f,p,g,1.6,c-p,2.1,x,o),r.box(f,c-.24,g,3,.24,3,x,13949146)},l=e.x-Math.sin(e.angle)*e.d*.39,u=e.z+Math.cos(e.angle)*e.d*.39;a(l,u,i+1.04,e.angle,e.w),s.sort((f,g)=>X({x:l,z:u},f)-X({x:l,z:u},g));let m={x:l,z:u};for(let f of s){let g=f.y+.39;r.box(f.x,g-1.6,f.z,f.length,1.6,f.depth,f.angle,13553608);for(let v of[-1,1]){let S=f.depth*.42*v;r.box(f.x-S*Math.sin(f.angle),g,f.z+S*Math.cos(f.angle),f.length,.03,.19,f.angle,16763721);for(let y=1;y<=3;y++){let M=f.length*.14*y*v,b=f.x+M*Math.cos(f.angle),w=f.z+M*Math.sin(f.angle),T=H(t,b,w)-.4;T<g-1&&r.box(b,T,w,.75,g-T,.9,f.angle,o),v<0&&r.box(b,g,w,.25,3.8,.25,f.angle,o)}}r.box(f.x-Math.cos(f.angle)*f.length*.27,g+3.8,f.z-Math.sin(f.angle)*f.length*.27,f.length*.42,.23,f.depth,f.angle,h),a(f.x,f.z,g,f.angle,f.length);let p=X(m,f),x=Math.atan2(f.z-m.z,f.x-m.x);if(p<1)continue;let d=(m.x+f.x)/2,_=(m.z+f.z)/2;m=f,r.box(d,c-.4,_,p,.4,2.9,x,13752281);for(let v of[-1,1])r.box(d-Math.sin(x)*1.34*v,c,_+Math.cos(x)*1.34*v,p,1,.12,x,o)}}function gh(r,t,e,n){let{w:i,d:s}=e,c=Math.cos(e.angle),o=Math.sin(e.angle),h=(L,C,D)=>{let P=e.x+c*L-o*C,U=e.z+o*L+c*C;return[P,H(t,P,U)+D,U]},a=4804177,l=15985623,u=(L,C,D,P,U,z)=>{let B=Math.ceil(D/1.8),q=Math.ceil(P/1.8);for(let j=0;j<q;j++)for(let G=0;G<B;G++){let Y=L-D/2+G*D/B,J=Y+D/B,Z=C-P/2+j*P/q,at=Z+P/q;r.quad(h(Y,Z,U),h(Y,at,U),h(J,at,U),h(J,Z,U),z)}};u(0,0,i,s,.085,a);let m=(L,C,D)=>{let P=Math.min(5.5,s*.31),U=D*s*.46,z=Math.max(1,Math.floor(C/3.2));u(L,U,C,.13,.11,l);for(let B=0;B<=z;B++){let q=L-C/2+B*C/z;u(q,U-D*P/2,.13,P,.11,l)}};if(m(0,i*.89,-1),s>14&&i>=18)for(let L of[-1,1])m(L*i*.3,i*.3,1);let[f,g,p]=h(-i*.44,s*.43,.08);r.box(f,g,p,.23,2.8,.23,e.angle,5594208),r.box(f,g+2.06,p,1.76,1.59,.24,e.angle,2255278);let x=(L,C,D,P)=>r.box(f+c*L-o*.135,g+C,p+o*L+c*.135,D,P,.06,e.angle,l);x(-.33,2.32,.19,1.08),x(.02,3.22,.61,.18),x(.02,2.75,.61,.17),x(.28,2.75,.18,.64);let d=[...n.keys()].find(L=>L.kind==="road"&&!!L.id&&L.id===(e.attached??e.source));if(!d)return;let _=n.get(d),v=et(_,Rt(d,e)*_.at(-1).length),S=Math.cos(e.angle-v.angle),y=Math.sign((e.z-v.z)*Math.cos(v.angle)-(e.x-v.x)*Math.sin(v.angle)),[M,b,w]=h(0,s/2,.085),T=Q(v,y*(d.w/2-.05)),A=Math.hypot(M-T.x,w-T.z);if(xt(d,v)||y*S>-.85||A>$(d,y)-d.w/2+11||Math.abs(b-T.y)>.3+A*.22)return;let E=Math.max(2,Math.ceil(A/1.15)),R=Math.min(2.6,i*.17),I=(L,C)=>{let[D,,P]=h(C,s/2,0),U={x:T.x+C*c,z:T.z+C*o},z=k(U.x,D,L),B=k(U.z,P,L),q=k(T.y+.035,b,L),j=Math.max(q,H(t,z,B)+.09);return[z,j,B]},N=Array.from({length:E+1},(L,C)=>[I(C/E,-R),I(C/E,R)]);if(!N.some(L=>L.some(([C,D,P])=>!st(t,C,P)||H(t,C,P)<.1||D-H(t,C,P)>.65)))for(let L=1;L<=E;L++){let[C,D]=N[L-1],[P,U]=N[L];r.quad(C,D,U,P,a)}}function xh(r,t,e,n,i=0){let{x:s,z:c,w:o,h,d:a,kind:l,angle:u,style:m}=t,f=(g,p,x,d,_,v,S,y=S)=>r.box(s+Math.cos(u)*g-Math.sin(u)*x,e+p,c+Math.sin(u)*g+Math.cos(u)*x,d,_,v,u,S,y);if(l==="lamp"||l==="bench"||l==="signpost"){let g=o/(l==="bench"?3:l==="signpost"?2:1),p=a,x=h/(l==="lamp"?7:l==="signpost"?3:1),d=(_,v,S,y,M,b,w)=>f(_*g,v*x,S*p,y*g,M*x,b*p,w);if(l==="lamp")d(0,0,0,.24,7,.24,4214874),d(0,7,1,.28,.2,2.2,4214874),d(0,6.77,2,.8,.25,1.3,16768146);else if(l==="bench"){for(let _ of[-1.05,1.05])d(_,0,0,.2,.54,.7,3424843);for(let _=-1;_<=1;_++)d(0,.53,_*.32,3,.12,.28,11434064);d(0,.76,-.48,3,.48,.12,9790022)}else d(0,0,0,.15,3,.15,6844538),d(0,1.5,0,1,.45,.16,15592679),d(0,1.65,.1,.89,.4,.05,2255496),d(0,2.16,.14,.58,.07,.07,16053224);return}if(l==="rock"){for(let g=0;g<8;g++){let p=(x,d)=>[s+Math.cos(u+x*Math.PI/4)*o*d,e+h*(d===.5?-.22:.59+.15*Math.sin(x*3)),c+Math.sin(u+x*Math.PI/4)*a*d];r.quad(p(g,.5),p(g,.34),p(g+1,.34),p(g+1,.5),8225148),r.tri(p(g,.34),[s,e+h,c],p(g+1,.34),9672081)}return}if(l==="fuel"||l==="konbini"){f(0,-3,0,o,3.54,a,9673109,6581879);let g=16183258,p=4547705,x=15657694;for(let _ of[-1,1])f(_*(o*.5-.2),.54,0,.4,.18,a,13750984);f(0,.54,-a*.5+.2,o,.18,.4,13750984);let d=(_,v,S,y,M)=>{let b=Math.max(1,Math.floor(S/3.2));for(let w=0;w<=b;w++)f(_-S/2+S*w/b,.55,v,.15,.06,y,g);f(_,.55,v+M*y*.5,S,.06,.17,g);for(let w=0;w<b;w++)f(_-S/2+S*(w+.5)/b,.56,v+M*y*.35,S/b*.56,.21,.33,16106324)};if(l==="fuel"){f(0,.56,-a*.36,o*.54,h*.48,a*.21,x),f(0,h*.14,-a*.25,o*.46,h*.28,.23,p),f(0,h*.48,-a*.36,o*.58,.5,a*.24,14048312);for(let _ of[-1,1]){let v=_*o*.235;f(v,.55,a*.1,2.7,.3,a*.33,x),f(v,.8,a*.1,.85,h-.8,.85,12371133);for(let S of[-1,1]){let y=a*(.1+S*.118);f(v,.85,y,1.3,1.9,1,14836279),f(v,1.7,y,1.4,.7,1.05,3425875)}}f(0,h-.8,a*.1,o*.78,.84,a*.5,16117732),f(0,h-.57,a*.1,o*.795,.38,a*.512,15558454),f(-o*.415,.54,a*.39,1,h*.74,.8,5464683),f(-o*.415,h*.57,a*.39,3,h*.35,.96,15623988);for(let _ of[.64,.73,.82])f(-o*.415,h*_,a*.39,2.15,.22,1,x)}else{f(0,.54,-a*.2,o*.87,h-.65,a*.48,x),f(0,h*.17,a*.04,o*.78,h*.5,.34,p);for(let _=-3;_<=3;_++)f(_*o*.11,h*.16,a*.05,.23,h*.52,.28,x);f(0,.56,a*.055,o*.14,h*.61,.48,9027270),f(0,h*.68,-a*.19,o*.93,h*.22,a*.58,x);for(let[_,v]of[1284485,16362049,15292982].entries())f(0,h*(.7+.058*_),a*.106,o*.93,h*.05,.26,v);f(0,h-.14,-a*.2,o*.93,.25,a*.54,x),f(o*.22,h+.11,-a*.22,o*.18,.75,a*.13,10924721);for(let _ of[-1,1])d(_*o*.277,a*.3,o*.32,Math.min(5,a*.3),-1)}return}if(l==="station"){let _=a*.5+i;f(0,-1,0,o,1.9,a,7896962,12895935),f(0,.9,i/2,o,.14,a+i,14802901),i>0&&f(0,.47,(a+i)/2,o,.43,i,10067611),f(0,1.04,_-.62,o,.025,.42,16761409),f(0,1.04,_-1.08,o,.02,.15,16643813);let v=Math.max(2,Math.round(o/7));for(let S=0;S<=v;S++){let y=o*.85*(S/v-.5);f(y,1.04,-a*.04,.32,h-1.04,.32,3163734),f(y,h-.4,0,.24,.4,a*.69,3163734),f(y,h-.48,a*.2,.2,.08,a*.22,16772533),S>0&&S<v&&f(y,1.04,a*.2,.04,.016,a*.5,10529448)}f(0,h,0,o*.96,.25,a*.76,3163734,8557980);for(let S of[-1,1]){f(0,h-.05,S*a*.38,o*.96,.36,.15,1473413),f(0,h+.25,S*a*.24,o*.92,.065,a*.18,3691109);for(let y=0;y<v;y++)f(o*.92*(y/v-.5),h+.315,S*a*.24,.08,.04,a*.18,11912907)}f(-o*.24,1.04,-a*.19,o*.34,h-1.12,a*.39,14605263);for(let S=0;S<4;S++){let y=o*(-.36+S*.08);f(y,1.32,.08,o*.073,(h-1.5)*.62,.16,6394525),f(y,h-.94,.09,o*.075,.46,.18,3163734)}for(let S of[.09,.32]){f(o*S,1.04,-a*.18,o*.13,.5,1.1,3163734);for(let y=0;y<3;y++)f(o*S,1.55,-a*.18+y*.32,o*.15,.12,.27,11630925);f(o*S,1.6,-a*.19,o*.15,.8,.15,11630925)}for(let S of[-1,1]){let y=S*o*.32;f(y,h-1.7,a*.22,o*.18,1.12,.22,1322566);for(let M of[-1,1])f(y+M*o*.055,h-.6,a*.22,.08,.6,.08,3163734);f(y,h-1.34,a*.22+.12,o*.13,.22,.05,16762992)}return}if(l==="stop"){f(0,-1,0,o,2,a,13289661),f(0,1,-a*.38,o*.9,h*.75,.6,6787988);for(let g of[-1,1])f(o*.4*g,1,a*.33,.5,h*.75,.5,4806759);f(0,h*.75+1,0,o,1,a,14916687)}else if(l==="plaza"){f(0,-3,0,o,3+h,a,13091247,14933710),f(0,h,0,o*.85,.12*h,a*.85,13091246);for(let g of[-1,1])for(let p of[-1,1])f(o*.34*g,h,a*.34*p,o*.14,.8*h,1.3*h,9598300)}else{let g=t.architecture??"modern",[p,x,d]={modern:[14606297,6714749,6979719],alpine:[15260612,7885899,9594699],japan:[14342090,4345433,5521976],med:[15918542,12414286,5403253],brick:[11695970,5527649,14537924]}[g],_=cn(p).multiplyScalar(.9+m*.13),v=O(Math.round(h/3.65),1,24),S=(h-.2)/v,y=g==="japan"||g==="alpine",M=l==="tower",b=y?6901312:g==="brick"?12429715:15328986;if(f(0,-4,0,o+.3,4.12,a+.3,9868426,12630702),f(0,.1,0,o+.16,.16,a+.16,8947582),f(0,.22,0,o,Math.max(.15,h-.22),a,_),t.windows!==!1)for(let[T,A]of["front","left","back","right"].entries()){let E=u+T*Math.PI/2,R=Math.cos(E),I=Math.sin(E),N=T%2?a:o,L=(T%2?o:a)/2,C=(G,Y,J)=>[s+R*G-I*(L+J),e+Y,c+I*G+R*(L+J)],D=(G,Y,J,Z,at,K,nt,ft=nt)=>{let[Ot,Wt,Bt]=C(G,Y,J);r.box(Ot,Wt,Bt,Z,at,K,E,nt,ft)},P=(G,Y,J,Z,at,K,nt=K)=>{let ft=C(G-Z/2,Y,J),Ot=C(G+Z/2,Y,J),Wt=C(G-Z/2,Y+at,J),Bt=C(G+Z/2,Y+at,J);r.tri(ft,Ot,Bt,K,K,nt),r.tri(ft,Bt,Wt,K,nt,nt)},U=n?.face===A,z=(n?.offset??0)*N/200,B=O(Math.floor(N/(M?3.7:4.7)),2,6),q=(N-.75)/B,j=g==="modern"&&m>.34;if(j&&N>6){let G=T%2===0?1:-1;D(G*(N/2-.29),.8,.075,.52,h-.8,.22,b)}for(let G=0;G<v;G++){let Y=.21+S*G,J=l==="shop"&&!G,Z=Y+S*(J?.092:.246),at=S*(J?.62:M?.65:.54);for(let K=0;K<B;K++){let nt=(K-(B-1)/2)*q,ft=q*(J?.88:M?.81:y?.64:.68);if(!G&&U&&Math.abs(nt-z)<ft/2+(J?1.28:1.03))continue;let Ot=(K*41+G*7+T+Math.floor(m*101))%9===1,Wt=Ot?12627342:3427418,Bt=Ot?12627342:(K+G)%3===1?7836833:9612466;if(P(nt,Z,.026,ft,at,1977654),P(nt,Z+.092,.044,ft-.16,at-.19,Wt,Bt),P(nt,Z+.077,.061,.071,at-.132,3950411),ft>2.25&&P(nt,Z+at*.69,.07,ft-.12,.056,3293770),!M){let wt=Z-.045,ln=ft/2+.088;r.quad(C(nt+ln,wt,.02),C(nt-ln,wt,.02),C(nt-ln,wt,.27),C(nt+ln,wt,.27),b),P(nt,wt-.085,.27,ln*2,.09,y?d:11315615)}}if(G&&(y||M)&&D(0,Y-.17,.13,N+.27,.19,.32,y?d:8688026),G&&T%2===0&&N>=9&&(y||g==="med"||j&&m>.53)&&(!M||G%3===0)){let K=y?N*.83:q*1.39,nt=y?0:(m>.7?1:-1)*(N/2-K/2-.7);D(nt,Y-.12,.66,K,.16,1.48,b,12827043),D(nt,Y+.09,1.28,K-.16,.72,.072,y?9005397:7836311);for(let ft of[-1,1])D(nt+ft*(K/2-.1),Y+.04,.68,.085,.87,1.25,b);D(nt,Y+.91,1.28,K,.08,.105,d);for(let ft=1;ft<4;ft++)P(nt+(ft/4-.5)*K,Y,1.331,.066,.94,d)}}}let w=ph(t);if(w){let T=(C,D,P)=>[s+Math.cos(u)*C-Math.sin(u)*P,e+D,c+Math.sin(u)*C+Math.cos(u)*P],{L:A,D:E,peak:R,inset:I}=w,N=T(-A+I,R,0),L=T(A-I,R,0);for(let C of[-1,1]){let D=T(-A,h,C*E),P=T(A,h,C*E);C>0?r.quad(P,L,N,D,x):r.quad(D,N,L,P,x),f(0,h-.19,C*E,2*A,.19,.22,d),I?r.tri(T(C*A,h,E),C>0?L:N,T(C*A,h,-E),x):r.tri(T(C*o/2,h,E),T(C*o/2,R,0),T(C*o/2,h,-E),_)}f(0,R-.08,0,(A-I)*2+.14,.21,.32,d),m<.28&&(f(o*.26,h,-a*.21,.98,R-h+.52,.95,12096380),f(o*.26,R+.51,-a*.21,1.2,.19,1.16,4081741))}else{f(0,h-.26,0,o+.48,.35,a+.48,b,8685701);for(let T of[-1,1])f(0,h+.08,T*a/2,o+.32,.42,.29,b),f(T*o/2,h+.08,0,.29,.42,a-.29,b);if(m>.47&&o>5&&a>5&&(f(o*.13,h+.09,a*.18,o*.32,1.92,a*.26,14145745),f(o*.13,h+2,a*.18,o*.32+.36,.19,a*.26+.36,d,8819349),f(o*.13,h+.24,a*.31,1,1.58,.1,d)),m<.72&&o>7&&a>7)for(let T of[-.22,-.06]){f(-o*.18,h+.2,a*T,o*.4,.26,a*.14,3753300,5533056);for(let A=-1;A<=1;A++)f(o*(-.18+A*.1),h+.46,a*T,.055,.045,a*.14,11319740)}}}}function _h(r,t,e,n){let i=e.kind==="bike",s=e.w/2;for(let c=1;c<n.length;c++){let o=n[c-1],h=n[c],a=(u,m,f)=>[k(o.x-Math.sin(o.angle)*m,h.x-Math.sin(h.angle)*m,u),f,k(o.z+Math.cos(o.angle)*m,h.z+Math.cos(h.angle)*m,u)],l=h.steps||1;for(let u=0;u<l;u++){let m=u/l,f=(u+1)/l,g=k(o.y,h.y,m),p=k(o.y,h.y,f),x=h.steps?Math.max(g,p):g,d=h.steps?x:p,_=(v,S,y,M)=>r.quad(a(m,v,x+y),a(m,S,x+y),a(f,S,d+y),a(f,v,d+y),M);_(-s,s,0,e.trail?e.trail==="dirt"?12227685:11770999:i?11489346:h.steps?15063745:14272681);for(let v of[-1,1]){let S=s*v,y=(M,b)=>{let[w,,T]=a(M,S,b);return Math.min(b-.12,Math.max(-.25,H(t,w,T)-.18))};r.quad(a(m,S,x),a(f,S,d),a(f,S,y(f,d)),a(m,S,y(m,x)),8750976),i&&_(S*.85,S*.92,.035,16116695)}if(e.trail==="dirt")for(let v of[-1,1])_(v*s*.43,v*s*.69,.012,10057551);if(h.steps){let v=p>g?m:f;r.quad(a(v,-s,g),a(v,s,g),a(v,s,p),a(v,-s,p),9010800);let S=k(v,p>g?f:m,.16);r.quad(a(v,-s,x+.012),a(v,s,x+.012),a(S,s,x+.012),a(S,-s,x+.012),11905422)}i&&c%3!==0&&_(-.075,.075,.035,16773071)}}}function yh(r,t,e,n){for(let i of[-1,1])for(let{kind:s,offset:c}of an(t,i))for(let o=1;o<e.length;o++){let h=e[o-1],a=e[o];if(n.some(m=>Fn(m,t,h,a,i)))continue;let l=(m,f,g)=>[m.x-i*(c+f)*Math.sin(m.angle),m.y+g,m.z+i*(c+f)*Math.cos(m.angle)],u=(m,f,g,p,x)=>i>0?r.quad(l(h,m,f),l(h,g,p),l(a,g,p),l(a,m,f),x):r.quad(l(h,g,p),l(h,m,f),l(a,m,f),l(a,g,p),x);if(s==="foot"?r.paint(t,"walk",l(h,i>0?0:3,.18),l(h,i>0?3:0,.18),l(a,i>0?3:0,.18),l(a,i>0?0:3,.18),13223351,h.length/3,a.length/3):u(0,.18,3,.18,10835271),s==="foot"&&!t.textures?.walk){for(let m=Math.ceil(h.length/2)*2;m<a.length;m+=2){let f=(d,_)=>{let v=(d-h.length)/(a.length-h.length),S=l(h,_,.186),y=l(a,_,.186);return[k(S[0],y[0],v),k(S[1],y[1],v),k(S[2],y[2],v)]},g=Math.min(m+.024,a.length),p=i>0?0:2.82,x=2.82-p;r.quad(f(m,p),f(m,x),f(g,x),f(g,p),11250078)}u(1.38,.187,1.403,.187,11250078)}c===t.w*.5+.7+(Zt(t,i)?6.5:0)&&u(0,.18,0,-.52,10722962),u(3,.18,3,xt(t,h)||xt(t,a)?-.68:-1.7,9671050),u(2.82,.2,3,.2,16313299),s==="bike"&&o%3&&u(1.43,.22,1.57,.22,16772574)}}function Ni(r,t,e){let n=t*100/(e||1),i=r.lightFrom??0,s=r.lightTo??100;return n>=Math.min(i,s)&&n<=Math.max(i,s)}function Eo(r,t,e,n){r.box(e.x,e.y-.22,e.z,.19,7.22,.19,e.angle,4740960);let i=Q(e,-1.23),s=Q(e,-2.16);r.box(i.x,e.y+6.85,i.z,.4,.19,2.62,e.angle,4543330),r.box(s.x,e.y+6.65,s.z,.56,.2,1.1,e.angle,16768666),n.push({x:s.x,y:e.y+6.58,z:s.z,angle:e.angle+Math.PI,id:t.id??"",layer:"road"})}function Ao(r,t,e){r.box(t.x,t.y-.22,t.z,.16,3.8,.16,t.angle,4475988),r.box(t.x,t.y+2.42,t.z,.34,1.23,.49,t.angle,2501424);let n=t.x+e*.187*Math.cos(t.angle),i=t.z+e*.187*Math.sin(t.angle);for(let[s,c]of[2118213,7755043,16728101].entries())r.box(n,t.y+2.52+s*.375,i,.07,.29,.29,t.angle,c)}function vh(r,t,e,n,i){for(let s of[-1,1]){let c=s<0?n[0]:n.at(-1);if(xt(e,c)||i.some(l=>l.links.some(u=>u.route===e&&Math.abs(u.at-c.length)<l.radius)))continue;let o=e.w*.5,h=l=>$(e,l)+.7,a=(l,u,m)=>{let f=c.angle+(l/20-.5)*Math.PI+(s<0?Math.PI:0),g=c.x+u*Math.cos(f),p=c.z+u*Math.sin(f);return[g,Number.isFinite(m)?c.y+m:Math.min(c.y-.3,H(r,g,p)-.1),p]};for(let l=0;l<20;l++){let u=k(h(-s),h(s),l/20),m=k(h(-s),h(s),(l+1)/20),f=a(l,o,0),g=a(l+1,o,0),p=a(l,o+.7,.18),x=a(l+1,o+.7,.18),d=a(l,u,.18),_=a(l+1,m,.18);t.tri([c.x,c.y,c.z],g,f,5397344),t.quad(f,g,x,p,12171436),(u>o+.701||m>o+.701)&&t.quad(p,x,_,d,13223351),t.quad(d,_,a(l+1,m,NaN),a(l,u,NaN),9671050)}}}function Mh(r,t,e,n,i,s,c,o=[],h=[]){let{w:a,kind:l}=n,u=l==="rail",m=l==="pier",f=l==="tunnel",g=t.settings.size/1e3,p=s.filter(M=>M.links.some(b=>b.route===n)),x=m?[]:[...c].filter(([M])=>M.kind==="pier"),d=f&&n.openCuts?Bi(i.at(-1).length):[],_=hn(a,1.18),v=hn(a),S=hn(a,.54),y=0;for(let M=1;M<i.length;M++){let b=i[M-1],w=i[M],T=(xt(n,b)||xt(n,w))&&!f,A=p.find(I=>Math.abs(I.links.find(N=>N.route===n).at-(b.length+w.length)*.5)<I.radius),E=(I,N,L)=>[I.x-Math.sin(I.angle)*N,I.y+L,I.z+Math.cos(I.angle)*N],R=(I,N,L,C,D)=>I<=N?e.quad(E(b,I,L),E(b,N,C),E(w,N,C),E(w,I,L),D):e.quad(E(b,N,C),E(b,I,L),E(w,I,L),E(w,N,C),D);if(u||m){let I=A?.kind==="crossing"?-.06:0;R(-a/2,a/2,I,I,u?8750469:n.harbor==="breakwater"?7831173:n.harbor==="quay"?12961209:12620901)}else e.paint(n,"surface",E(b,-a/2,0),E(b,a/2,0),E(w,a/2,0),E(w,-a/2,0),5397344,b.length/a,w.length/a);for(let I of[-1,1]){let N=I*a/2,L=I*($(n,I)+.7),C=A&&Fn(A,n,b,w,I),D=I*Se(n,I);if((!C&&!T||m)&&R(D,D,0,m?-.32:-1.7,9737617),!C&&!u&&!m&&R(D,D+I*.7,0,.18,12171436),!C&&Zt(n,I)&&R(N,D,0,0,5857122),T&&!m&&!C){let P=L-I*.14;R(L,L,-.68,.15,9674661),R(L,L,.15,.95,7830909),R(P,P,.15,.95,10265765),R(L,P,.95,.95,14342088)}if(n.base==="solid"||n.base==="slope"){let P=U=>{let z=Math.max(0,U.y-U.ground),[B,,q]=E(U,L+(n.base==="slope"?I*z*1.25:0),0);return[B,H(t,B,q)-.35,q]};e.quad(E(b,L,.04),E(w,L,.04),P(w),P(b),n.base==="solid"?10065804:8825169)}}if(T&&!m&&R(-$(n,-1)-.7,$(n,1)+.7,-.68,-.68,11317420),u){let I=n.tracks??1,N=a/I;for(let L=0;L<I;L++){if(A?.kind!=="crossing")for(let P=Math.ceil(b.length/2.5)*2.5;P<w.length;P+=2.5){let U=Xn(n,et(i,P),L,h);e.box(U.x,U.y,U.z,.42,.18,Math.min(3.55,N*.78),U.angle,6641998)}let C=Xn(n,b,L,h),D=Xn(n,w,L,h);for(let P of[-1,1]){let U=P*Math.min(.9,N*.18),z=j=>{let G=p.find(Y=>Y.kind==="crossing"&&X(Y,j)<Y.radius+5);return G?.045+.305*O((X(G,j)-G.radius)/5):.35},B=U-Math.min(.115,N*.023),q=U+Math.min(.115,N*.023);e.quad(E(C,B,z(b)),E(C,q,z(b)),E(D,q,z(w)),E(D,B,z(w)),3753290);for(let j of[B,q])e.quad(E(C,j,z(b)),E(C,j,0),E(D,j,0),E(D,j,z(w)),5002069)}}}else if(m){if(e.box(b.x,b.y,b.z,1,.25,a*.94,b.angle,n.harbor==="breakwater"?7830657:n.harbor==="quay"?11184540:10516818),n.harbor&&M%3===1)for(let I of[-1,1]){let N=Q(b,a*.4*I);e.box(N.x,b.y+.15,N.z,.38,.7,.38,b.angle,2504510),e.box(N.x,b.y+.85,N.z,.56,.14,.56,b.angle,16105819)}}else if(!A&&!f&&n.line!=="off"){let{count:I,divider:N}=Ge(n);for(let L=1;L<I;L++){let C=a*(L/I-.5),D=L===N,P=D&&(n.line==="solid"||n.line==="double"),U=10*Math.floor((b.length+5)/10),z=P?b.length:Math.max(b.length,U),B=P?w.length:Math.min(w.length,U+5);if(B<=z)continue;let q=(G,Y)=>{let J=(G-b.length)/(w.length-b.length),Z=E(b,Y,.09),at=E(w,Y,.09);return[k(Z[0],at[0],J),k(Z[1],at[1],J),k(Z[2],at[2],J)]},j=D&&n.line!=="double"?.18:.12;for(let G of D&&n.line==="double"?[-.28,.28]:[0]){let Y=C+G;e.paint(n,"stripe",q(z,Y-j),q(z,Y+j),q(B,Y+j),q(B,Y-j),P&&n.region!=="gb"?15645280:16052696,z/5,B/5)}}}if(T&&!o.some(I=>Math.abs(b.length-I.at)<=I.radius)&&(b.length>=y||M===i.length-1&&b.length>y-(n.spacing??24)*.6/g)){y=b.length+(n.spacing??(m?13:24))/g;for(let I of[-1,1]){let[N,L,C]=E(b,I*a*.33,0),D=Math.min(L-1,H(t,N,C)-1);x.some(([P,U])=>U.some(z=>z.y<L&&X({x:N,z:C},z)<P.w/2+1.8))||L-D>(m?.35:2.25)&&e.box(N,D,C,m?.34:1.55,L-D-(m?.16:.61),m?.34:1.55,b.angle,m?7689285:11909042)}}if(n.lamps&&!A&&Math.floor((b.length+16)/32)!==Math.floor((w.length+16)/32)&&Ni(n,w.length,i.at(-1).length)&&Eo(e,n,Q(w,$(n,1)+.26),r),f){let I=n.tunnelWays==="foot"||n.tunnelWays==="both",N=n.tunnelWays==="bike"||n.tunnelWays==="both",L=-a*.5+(I?3.5:1),C=a*.5-(N?3.5:1),D=(L+C)*.5,P=d.some(([z,B])=>(b.length+w.length)*.5>=z&&(b.length+w.length)*.5<B);if(n.interior==="rail"){R(L,C,.018,.018,6777195);let z=Te(n);for(let B=0;B<z;B++){let q=_n(n,B);for(let j=Math.ceil(b.length/1.6)*1.6;j<w.length;j+=1.6){let G=Q(et(i,j),q);e.box(G.x,G.y+.02,G.z,.23,.14,2.52,G.angle,7493964)}for(let j of[-1,1]){let G=q+j*.72;R(G-.075,G+.075,.24,.24,12040631),R(G,G,.05,.24,5594468)}}}else{Math.floor(b.length/4)%2===0&&R(D-.12,D+.12,.045,.045,16773072);for(let z of[L+.28,C-.28])R(z-.09,z+.09,.045,.045,16117211)}I&&(R(-a*.5,L,.2,.2,13289145),R(L,L,0,.2,9999754)),N&&(R(C,a*.5,.2,.2,11888721),R(C,C,0,.2,9597532),R(C+.2,C+.3,.23,.23,16772046));let U=(z,B,q,j)=>{let G=E(z,B,q);return[G[0]+Math.cos(z.angle)*j,G[1],G[2]+Math.sin(z.angle)*j]};for(let z=1;z<v.length;z++){let[B,q]=v[z-1],[j,G]=v[z],[Y,J]=S[z-1],[Z,at]=S[z];if(!P){R(B,j,q,G,z===1||z===v.length-1?4870747:3160644),R(Y,Z,J,at,9016474);for(let[K,nt]of[[b,-1],[w,1]]){if(nt<0?M!==1:M!==i.length-1)continue;let[ft,Ot]=_[z-1],[Wt,Bt]=_[z],wt=nt*1.35;e.quad(U(K,B,q,wt),U(K,j,G,wt),U(K,Wt,Bt,wt),U(K,ft,Ot,wt),z%3===0?13357518:11779518),e.quad(U(K,B,q,wt),E(K,B,q),E(K,j,G),U(K,j,G,wt),5530475),e.quad(U(K,ft,Ot,wt),U(K,Wt,Bt,wt),E(K,Wt,Bt),E(K,ft,Ot),9608863),e.quad(E(K,ft,Ot),E(K,Wt,Bt),E(K,Z,at),E(K,Y,J),8622225)}}}for(let z of[-1,1]){if(P){let Z=z*a*.506,at=K=>{let nt=E(K,Z,0);return nt[1]=Math.max(K.y+.7,H(t,nt[0],nt[2])+.18),nt};e.quad(E(b,Z,0),E(w,Z,0),at(w),at(b),9213085);continue}let B=z*a*.506;R(B,B,0,a*.155,9016216),R(B,B,a*.155,a*.17,14988642),(z<0?!I:!N)&&(R(z*(a*.5-.92),z*a*.51,.17,.17,10266282),R(z*(a*.5-.92),z*(a*.5-.92),0,.17,6450806));let q=Z=>[a*.503*z*Math.cos(Z),a*(.25+.394*Math.sin(Z))],[j,G]=q(Math.PI/4),[Y,J]=q(Math.PI/3);R(j,Y,G,J,2240055),M%3===1&&R(k(j,Y,.32)-z*.02,k(j,Y,.68)-z*.02,k(G,J,.32)-.04,k(G,J,.68)-.04,16773062)}}}if(n.base==="solid"||n.base==="slope")for(let M of[i[0],i.at(-1)]){let b=[-1,1].map(T=>Q(M,T*($(n,T)+.7))),w=[-1,1].map(T=>Q(M,T*($(n,T)+.7+(n.base==="slope"?(M.y-M.ground)*1.25:0))));e.quad([b[0].x,M.y,b[0].z],[b[1].x,M.y,b[1].z],[w[1].x,H(t,w[1].x,w[1].z)-.35,w[1].z],[w[0].x,H(t,w[0].x,w[0].z)-.35,w[0].z],10000265)}n.kind==="road"&&vh(t,e,n,i,p);for(let M of kn(n,i,p)){let b=M.divider;e.box(b.x,b.y+.1,b.z,5.6,.07,.19,b.angle,16774349),e.box(M.x+2.25*Math.cos(M.angle),M.y+.13,M.z+2.25*Math.sin(M.angle),.32,.18,1.55,M.angle,16172642)}if(n.kind==="road")for(let M of p){let b=M.links.find(w=>w.route===n);if(!(M.kind==="crossing"||M.continuation))for(let w of[-1,1]){let T=b.at+w*(M.radius+1.6);if(T<1.6||T>i.at(-1).length-1.6)continue;let A=et(i,T);if(n.signals&&Ni(n,b.at,i.at(-1).length)){let R=n.traffic==="left"?w:-w;Ao(e,Q(A,R*(n.w/2+1.23)),w)}let E=(R,I,N,L,C,D)=>{let P=(U,z)=>[I.x+U*Math.cos(D)-z*Math.sin(D),I.y+.18,I.z+U*Math.sin(D)+z*Math.cos(D)];e.paint(n,R,P(-C/2,N-L/2),P(-C/2,N+L/2),P(C/2,N+L/2),P(C/2,N-L/2),15658718)};if(n.crosswalk!==!1&&zn(t,n,i,T))if(n.textures?.crosswalk)E("crosswalk",A,0,a*.86,2.4,A.angle);else{let R=Math.max(4,Math.round(a*.7));for(let I=0;I<R;I++)E("crosswalk",A,((I+.5)/R-.5)*a*.88,a*.43/R,2.1,A.angle)}if(n.arrows||n.textures?.sign){let R=T+w*4.5;if(R<2||R>i.at(-1).length-2)continue;let I=et(i,R),N=I.angle+(w>0?Math.PI:0),{forward:L,back:C,count:D}=Ge(n);for(let P=0;P<(w>0?C:L);P++){let U=Q(I,Br(n,-w,P));if(n.textures?.sign)E("sign",U,0,Math.min(2.6,a/D*.85),3.8,N);else{E("sign",U,0,.32,2.9,N);for(let z of[-1,1]){let B=Q({...U,angle:N},z*.39);E("sign",{...B,x:B.x+Math.cos(N),z:B.z+Math.sin(N)},0,.3,1.26,N-z*.78)}}}}}}for(let M of p)if(M.links[0].route===n){if(M.kind==="crossing"){let b=M.links.find(T=>T.route.kind==="road"),w=et(c.get(b.route),b.at).angle;for(let T of[-1,1]){let A=($(b.route,T)+1.4)*T,E=-T*(M.radius+2),R=M.x+E*Math.cos(w)-A*Math.sin(w),I=M.z+E*Math.sin(w)+A*Math.cos(w);e.box(R,M.y-1,I,.23,4.6,.23,w,3686467);for(let N of[-1,1]){let L=(C,D)=>[R-C*Math.sin(w),M.y+3+D+N*C*.75,I+C*Math.cos(w)];e.quad(L(-.76,-.105),L(.76,-.105),L(.76,.105),L(-.76,.105),N===1?16381676:14897985)}}}else if(M.kind==="railcross")e.box(M.x,M.y+.38,M.z,3,.24,.9,M.angle,3620676);else if(M.kind!=="switch"){let b=Ks(c,M),w=[M.x,M.y+.018,M.z];for(let T=0;T<b.length;T++){let A=b[T],E=b[(T+1)%b.length];if(A.route===E.route&&!M.continuation||(E.angle-A.angle+2*Math.PI)%(2*Math.PI)>Math.PI+.32&&!M.continuation)continue;let I=Q(A.p,A.dir*Se(A.route,A.dir)),N=Q(E.p,-E.dir*Se(E.route,-E.dir)),L=Math.min(X(I,N)*.43,M.radius*.65),C=$s(I,N,A.angle,E.angle,L);for(let D=1;D<C.length;D++){let P=C[D-1],U=C[D];e.tri(w,[U.x,U.y+.012,U.z],[P.x,P.y+.012,P.z],5397344);let z=Q(P,-.7),B=Q(U,-.7);e.quad([P.x,P.y+.012,P.z],[U.x,U.y+.012,U.z],[B.x,B.y+.18,B.z],[z.x,z.y+.18,z.z],12171436)}}}}}var tr=new Map;function bh(r,t,e){let n=new Map;for(let i of e.objects)if(i.kind==="tree"){let s=i.style<.79?Math.floor(i.style/.79*6):i.style<.9?6:7;n.has(s)||n.set(s,[]),n.get(s).push(i)}for(let[i,s]of n){if(!tr.has(i)){let l=new Ui("forest");fh(l,{kind:"tree",x:0,z:0,w:10,d:10,h:20,angle:0,style:[.045,.18,.3,.44,.56,.73,.85,.96][i]},0),tr.set(i,l.mesh())}let c=tr.get(i),o=new rn(c.geometry,c.material,s.length);o.name="forest",o.castShadow=o.receiveShadow=!0;let h=new _t,a=new F;s.forEach((l,u)=>{h.makeRotationY(-l.angle).scale(a.set(l.w/10,l.h/20,l.w/10)),h.setPosition(l.x,H(e,l.x,l.z),l.z),o.setMatrixAt(u,h)}),r.add(o),t.set(o,s.map((l,u)=>({entity:l,end:u+1})))}}function Sh(r){let t=r.children.filter(m=>m instanceof rn&&m.name==="forest"),e=t.reduce((m,f)=>m+f.geometry.getAttribute("position").count*f.count,0);if(!e)return;let n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3),c=0,o=new _t,h=new tt,a=new F;for(let m of t){let f=m.geometry.attributes;for(let g=0;g<m.count;g++){m.getMatrixAt(g,o),h.getNormalMatrix(o),s.set(f.color.array,c);for(let p=0;p<f.position.count;p++)a.fromBufferAttribute(f.position,p).applyMatrix4(o).toArray(n,c),a.fromBufferAttribute(f.normal,p).applyNormalMatrix(h).toArray(i,c)}r.remove(m)}let l=new Ue;l.setAttribute("position",new At(n,3)),l.setAttribute("normal",new At(i,3)),l.setAttribute("color",new At(s,3));let u=new ve(l,t[0].material);u.name="forest",r.add(u)}function er(r,t=!1){vo(r);let e=[],n=new In,i=new Map,s=new Map,c=Object.fromEntries(Object.keys(To).map(p=>[p,new Ui(p)]));for(let p of r.routes)p.kind!=="river"&&p.kind!=="foot"&&p.kind!=="bike"&&s.set(p,he(r,p));let{junctions:o,clearances:h}=pr(s,r.settings.size/1e3),a=kr(s,o),l=Li(s,o),u=new Map,m=dr(r,s,u);uh(m,c.terrain,c.water);let f=Di(r,s,o,m,u);for(let p of r.routes){if(p.kind==="river")continue;if(p.kind==="foot"||p.kind==="bike"){let _=u.get(p);if(_h(c.paths,m,p,_),p.lamps||p.signals){let v=_.at(-1).length;for(let S=Math.min(12,v/2);S<v;S+=25)p.lamps&&Ni(p,S,v)&&Eo(c.paths,p,Q(et(_,S),p.w*.5+.35),e);if(p.signals){let S=-20;for(let y of _)y.length-S<14||!Ni(p,y.length,v)||(o.some(M=>X(M,y)<M.radius+2)||r.routes.some(M=>M.kind==="road"&&Math.abs(Ve(M,y))<1.6))&&(Ao(c.paths,Q(y,p.w*.5+.35),1),S=y.length)}}c.paths.end(p);continue}let x=c[wo(p)],d=s.get(p);if((p.kind==="road"||p.kind==="rail")&&(p.left||p.right)){for(let _ of l)if(_.route===p)for(let v=1;v<_.points.length;v++){let S=_.points[v-1],y=_.points[v],M=(b,w,T=.18)=>{let A=Q(b,w);return[A.x,A.y+T,A.z]};for(let b of[-1,1]){let w=b*1.5,T=A=>{let E=M(A,w);return E[1]=Math.min(A.y-.12,H(m,E[0],E[2])-.12),E};c.paths.quad(M(S,w),M(y,w),T(y),T(S),10065806)}c.paths.quad(M(S,-1.5,.2),M(S,-1.32,.2),M(y,-1.32,.2),M(y,-1.5,.2),16313299),c.paths.quad(M(S,-1.5),M(S,1.5),M(y,1.5),M(y,-1.5),_.kind==="bike"?10835271:13223351)}yh(c.paths,p,d,o),c.paths.end(p)}Mh(e,m,x,p,d,o,s,h.get(p),a.get(p)),x.end(p)}for(let p of r.shapes??[])if(p.shape==="grassland"||p.shape==="park"||p.shape==="court"){let x=p.shape==="court"?c.paths:c.forest,d=Tt(p.seed??1),_=Xi(r);Hn(m,p,(v,S)=>{if(!(m.heights[S]<.5||_.some(y=>we(v,y)))){if(p.shape==="court"){if(!st(r,v.x+V,v.z+V))return;let y=[[0,0],[0,V],[V,V],[V,0]].map(([b,w])=>({x:v.x+b,z:v.z+w}));if(!y.every(b=>we(b,p)))return;let M=b=>{let w=y[b];return[w.x,H(m,w.x,w.z)+.058,w.z]};x.tri(M(0),M(1),M(3),12630700),x.tri(M(3),M(1),M(2),12630700);return}for(let y=0;y<6;y++){let M=v.x+(d()-.5)*V,b=v.z+(d()-.5)*V;if(d()>(p.cover??75)*.01||!we({x:M,z:b},p)||_.some(A=>we({x:M,z:b},A))||!st(r,M,b))continue;let w=H(m,M,b);if(w<=.2)continue;let T=.2+d()*.42;x.tri([M-.25,w-.06,b],[M+.25,w-.06,b],[M+.12,w+T,b],d()<.12?16768417:7378760)}}}),x.end(p)}let g=r.objects.some(p=>pt(p.kind))?qn(m):void 0;for(let p of r.objects){if(g&&pt(p.kind)){let _=c.forest;g(p,(v,S,y,M)=>_.tri(v,S,y,M)),_.end(p);continue}if((p.kind==="station"||p.kind==="stop")&&(p.offset??0)>1.5){let _=p.kind==="station"?c.rail:c.road,v=H(r,p.x,p.z)+(p.offset??0),S=Math.max(2,Math.ceil(p.w/18));for(let y=0;y<S;y++)for(let M of[-1,1]){let b=(y/(S-1)-.5)*p.w*.8,w=M*p.d*.31,T=p.x+b*Math.cos(p.angle)-w*Math.sin(p.angle),A=p.z+b*Math.sin(p.angle)+w*Math.cos(p.angle),E=Math.min(v-.1,H(r,T,A)-.35);_.box(T,E,A,1.5,v-E,1.5,p.angle,11120297)}_.box(p.x,v-1.6,p.z,p.w,1.6,p.d,p.angle,12105904),_.end(p)}let x=c[wo(p)],d=H(r,p.x,p.z)+(p.offset??0);if(p.kind!=="tree"){if(p.kind==="parking"){gh(x,m,p,s),x.end(p);continue}{let _=f.doors.get(p),v=p.kind==="lamp"||ze(p)||p.kind==="bench"||p.kind==="signpost"?H(m,p.x,p.z)+(p.offset??0):d;p.kind==="lamp"&&e.push({x:p.x-Math.sin(p.angle)*2*p.d,y:v+p.h*.96,z:p.z+Math.cos(p.angle)*2*p.d,angle:p.angle,id:p.id??"",layer:"buildings"});let S=0;if(p.kind==="station"&&p.attached){let y=r.routes.find(M=>M.id===p.attached&&M.kind==="rail");if(y){let M=y.w/(y.tracks??1),b=Math.min(4.5,M*.63)/2+.52;S=Math.max(0,1.5+M/2-b)}}xh(x,p,v,_,S),p.kind==="station"&&mh(x,r,p,s,v),_&&dh(m,x,c.paths,p,_),c.paths.end(p)}x.end(p)}}for(let p of Object.values(c)){for(let[d,_]of p.textures){if(!_.pos.length)continue;let v=_.mesh();v.userData.paint=d,n.add(v),i.set(v,_.ranges)}if(!p.pos.length)continue;let x=p.mesh(p.name==="forest");x.name==="forest"&&(x.userData.planting=!0),n.add(x),i.set(x,p.ranges)}return bh(n,i,m),t&&Sh(n),{root:n,ownership:i,tracks:s,paths:u,junctions:o,access:f,graded:m,lights:e}}var Ro={resident:"Bewohner",staff:"Angestellte",vendor:"Verkauf",quest:"Questgeber",visitor:"Besuch"},wh=r=>Mt(r)&&(r.role==="home"||r.role==="npc"),Th=r=>Mt(r)&&r.role!=="decor";var Fi=2,zi=class{constructor(t,e,n=[],i=Di(t,e,n)){this.access=i;this.offset=ot(t).min,this.north=ot(t).north;let s=this.cols=500*ot(t).cols+1;this.rows=500*ot(t).rows+1,this.count=s*this.rows,this.steps=[1,-1,s,-s,s+1,s-1,-s+1,-s-1],this.floor=new Float32Array(this.count),this.cost=new Float32Array(this.count),this.stairs=new Uint8Array(this.count),this.components=new Int32Array(this.count);for(let o=0;o<this.count;o++){let h=this.floor[o]=H(t,this.xCoord(o%this.cols),this.zCoord(Math.floor(o/this.cols)));this.cost[o]=0}let c=(o,h,a)=>{let l=this.xCell(o.x-h),u=this.xCell(o.x+h),m=this.zCell(o.z-h),f=this.zCell(o.z+h);for(let g=m;g<=f;g++)for(let p=l;p<=u;p++)a(g*this.cols+p,this.xCoord(p),this.zCoord(g))};for(let{a:o,b:h,width:a,stairs:l,crossing:u}of i.spans){let m=h.x-o.x,f=h.z-o.z,g=Math.hypot(m,f);if(!g)continue;let p=Math.max(1.7,a*.5);c(o,g+p,(x,d,_)=>{let v=((d-o.x)*m+(_-o.z)*f)/(g*g),S=O(v);if(Math.hypot(d-o.x-S*m,_-o.z-S*f)>p)return;let y=k(o.y,h.y,S);this.cost[x]&&(v<0||v>1||this.floor[x]>y+.6)||(this.stairs[x]=l?1:0,this.floor[x]=y,this.cost[x]=u?1.15:1)})}for(let o of t.objects)this.items.set(o.id,o),!(!Mt(o)||["plaza","parking","stop"].includes(o.kind))&&c(o,Math.hypot(o.w,o.d)*.5+2,(h,a,l)=>{Kt(o,{x:a,z:l},.9)&&(this.cost[h]=0)})}access;north;rows;zCell=t=>O(Math.round((t-this.north)/Fi),0,this.rows-1);zCoord=t=>t*Fi+this.north;cols;count;offset;steps;xCell=t=>O(Math.round((t-this.offset)/Fi),0,this.cols-1);xCoord=t=>t*Fi+this.offset;floor;cost;items=new Map;trips=new Map;stairs;point(t){return{x:this.xCoord(t%this.cols),z:this.zCoord(Math.floor(t/this.cols)),y:this.floor[t]}}entrance(t){let e=this.access.doors.get(t)?.link;if(!e)return-1;let{x:n,z:i}=e,s=-1,c=2.4;for(let o=this.zCell(i-3);o<=this.zCell(i+3);o++)for(let h=this.xCell(n-3);h<=this.xCell(n+3);h++){let a=o*this.cols+h,l=Math.hypot(this.xCoord(h)-n,this.zCoord(o)-i);this.cost[a]&&l<c&&Math.abs(e.y-this.floor[a])<1.8&&(c=l,s=a)}return s}components;componentCount=0;labels=new Map;component(t){if(this.labels.has(t))return this.labels.get(t);let e=this.entrance(t);if(e>=0&&!this.components[e]){let i=++this.componentCount,s=[e];for(this.components[e]=i;s.length;){let c=s.pop();for(let o of this.steps){let h=c+o;!this.components[h]&&this.stepDistance(c,h)&&(this.components[h]=i,s.push(h))}}}let n=e<0?0:this.components[e];return this.labels.set(t,n),n}connected(t,e){return!!this.component(t)&&this.component(t)===this.component(e)}stepDistance(t,e){if(!this.cost[e]||Math.abs(t%this.cols-e%this.cols)>1)return 0;let n=Math.abs(t-e)!==this.cols&&Math.abs(t-e)!==1;if(n&&(!this.cost[t-t%this.cols+e%this.cols]||!this.cost[e-e%this.cols+t%this.cols]))return 0;let i=n?Math.SQRT2:1;return Math.abs(this.floor[t]-this.floor[e])>(this.stairs[t]&&this.stairs[e]?2.3:1.55)*i?0:i}trip(t){let e=t.home+"/"+t.goal,n=this.trips.get(e);if(n)return n;let i=this.items.get(t.home),s=this.items.get(t.goal),c=i&&wh(i)?this.entrance(i):-1,o=s&&Th(s)?this.entrance(s):-1,h=i&&this.access.doors.get(i),a=s&&this.access.doors.get(s),l=c>=0&&o>=0&&i!==s?this.route(c,o):[];if(l.length&&h?.link&&a?.link){l.unshift(h.step,h.link),l.push(a.link,a.step);for(let f=l.length-1;f>0;f--)X(l[f],l[f-1])<.001&&Math.abs(l[f].y-l[f-1].y)<.001&&l.splice(f,1)}let u=0;for(let f=1;f<l.length;f++)u+=Math.hypot(X(l[f],l[f-1]),l[f].y-l[f-1].y);let m={home:c>=0?h?.step:void 0,goal:o>=0?a?.step:void 0,path:l,length:u,issue:i?c<0?"Gehweg am Haus fehlt":s?o<0?"Gehweg am Ziel fehlt":i===s?"Anderes Ziel w\xE4hlen":l.length?"":"Gehwege getrennt":"Ziel zuweisen":"Zuhause zuweisen"};return this.trips.size>=256&&this.trips.clear(),this.trips.set(e,m),m}route(t,e){let n=new Float32Array(this.count).fill(1/0),i=new Int32Array(this.count),s=new Uint8Array(this.count),c=[],o=(a,l)=>{let u=c.length;for(;u;){let m=u-1>>1;if(c[m][1]<=l)break;c[u]=c[m],u=m}c[u]=[a,l]},h=()=>{let[a]=c[0],l=c.pop();if(c.length){let u=0;for(;u*2+1<c.length;){let m=u*2+1;if(m+1<c.length&&c[m+1][1]<c[m][1]&&m++,c[m][1]>=l[1])break;c[u]=c[m],u=m}c[u]=l}return a};for(n[t]=0,o(t,0);c.length;){let a=h();if(!s[a]){if(s[a]=1,a===e){let l=[this.point(e)];for(let u=e;u!==t;)u=i[u],l.push(this.point(u));return l.reverse()}for(let l of this.steps){let u=a+l,m=this.stepDistance(a,u);if(!m||s[u])continue;let f=Math.abs(this.floor[a]-this.floor[u]),g=n[a]+m*(this.cost[a]+this.cost[u])*.5+f*.6;g>=n[u]||(i[u]=a,n[u]=g,o(u,g+Math.hypot(u%this.cols-e%this.cols,Math.floor(u/this.cols)-Math.floor(e/this.cols))))}}}return[]}};function nr(r,t,e=0,n=r.geometry.getAttribute("position").count){let i=r.geometry.getAttribute("position"),s=r.userData.original??r.geometry.getAttribute("color"),c=new Uint8Array((n-e)*16),o=new DataView(c.buffer);for(let u=e;u<n;u++){let m=(u-e)*16;o.setFloat32(m,i.getX(u)*t,!0),o.setFloat32(m+4,i.getZ(u)*t,!0),o.setFloat32(m+8,i.getY(u)*t,!0),c[m+12]=Math.round(s.getX(u)*255),c[m+13]=Math.round(s.getY(u)*255),c[m+14]=Math.round(s.getZ(u)*255),c[m+15]=255}let h="";for(let u=0;u<c.length;u+=16384)h+=String.fromCharCode(...c.subarray(u,u+16384));let a=r.geometry.getAttribute("uv"),l=a?Array.from({length:n-e},(u,m)=>({X:a.getX(e+m),Y:a.getY(e+m)})):void 0;return{Layer:r.name,Buffer:btoa(h),MaterialKey:r.userData.paint??r.name,UVs:l}}function ir(r,t){let e=r.settings.size/10,n=(p,x,d)=>({X:p*e,Y:x*e,Z:d*e}),i=[],s=new Map(r.routes.map((p,x)=>[p,x])),c=(p,x,d,_,v,S,y,M=[0,0,0],b=[],w=0)=>{let T=(Math.imul(Math.round(x*1e3),2654435761)^Math.imul(Math.round(d*1e3),1597334677)^Math.round(w*99991)^r.settings.seed)>>>1,A=y>=0?S==="Base"||S==="Entrance"||S==="Doorstep"||S==="WalkConnection"||S==="Roof"?r.objects[y]:r.routes[y]:void 0,E=A&&"x"in A?A:void 0;return{ObjectId:A?.id??"",Label:E?.label??"",Usage:E?.role??"",Architecture:E?.architecture??"",Roof:E?.roof??"auto",Slot:p,SocketName:S,OwnerIndex:y,Seed:T,Position:n(x,d,_),Yaw:v*180/Math.PI,Size:n(M[0],M[1],M[2]),Links:b}};for(let[p,x]of r.objects.entries()){if(pt(x.kind))continue;let d=H(["tree","lamp","bench","signpost","parking","house","shop","tower"].includes(x.kind)?t.graded:r,x.x,x.z)+(x.offset??0);i.push(c(x.kind,x.x,x.z,d,x.angle,"Base",p,[x.w,x.d,x.h],[],x.style));let _=t.access.doors.get(x);if(!_)continue;let{door:v,step:S,link:y,angle:M}=_;i.push(c("doorstep",S.x,S.z,S.y,M,"Doorstep",p)),y&&i.push(c("walkConnection",y.x,y.z,y.y,M,"WalkConnection",p,[],[s.get(_.route)])),i.push(c("entrance",v.x,v.z,v.y,M,"Entrance",p)),i.push(c("roof",x.x,x.z,d+x.h,x.angle,"Roof",p))}for(let p of t.junctions)i.push({...c(p.kind,p.x,p.z,p.y,p.angle,"Junction",-1,[0,0,0],p.links.map(x=>s.get(x.route))),Distances:p.links.map(x=>x.at*e)});let o=r.routes.map((p,x)=>{let d=p.kind==="river"?p.points.map((_,v)=>{let S=p.points[Math.max(v-1,0)],y=p.points[Math.min(v+1,p.points.length-1)];return{x:_.x,z:_.z,y:0,ground:H(r,_.x,_.z),angle:Math.atan2(y.z-S.z,y.x-S.x),length:0}}):t.tracks.get(p)??t.paths.get(p)??Oe(r,p).profile;for(let _ of["Start","End"]){let v=_==="Start"?d[0]:d.at(-1);i.push(c(p.kind+"End",v.x,v.z,v.y,v.angle+(_==="Start"?Math.PI:0),_,x))}if(p.kind==="road"||p.kind==="rail"){for(let v of kn(p,d,t.junctions))i.push(c("parkingBay",v.x,v.z,v.y+.18,v.angle,"Parking",x));let _=(p.kind==="road"?2800:4200)/e;if(p.kind==="rail")for(let v=_/2;v<d.at(-1).length;v+=_){if(t.junctions.some(y=>y.links.some(M=>M.route===p&&Math.abs(M.at-v)<y.radius+3)))continue;let S=Q(et(d,v),$(p,1)+.45);i.push(c("catenary",S.x,S.z,S.y+.2,S.angle,"Side",x))}}if(p.lamps&&p.id)for(let _ of t.lights){if(_.id!==p.id)continue;let v=_.angle-Math.PI;i.push(c("streetlight",_.x-2.16*Math.sin(v),_.z+2.16*Math.cos(v),_.y-6.58,v,"Side",x))}return{RouteId:p.id??"",...p.yard?{StationOwner:p.yard}:{},...p.accessFor?{AccessFor:p.accessFor}:{},...p.harbor?{HarborPart:p.harbor,DeckHeightCm:(p.deck??0)*e}:{},Region:p.region??r.settings.country??"de",Traffic:p.traffic??"right",Limit:p.limit??(p.kind==="rail"?80:50),...p.kind==="rail"?{TrainCars:p.cars??3,Stations:Fr(r,p).map(({o:_,f:v,lane:S})=>({ObjectId:_.id,Label:_.label??"",Track:S+1,DistanceCm:v*d.at(-1).length*e,DwellSeconds:_.dwell??8}))}:{},Marking:p.line??"dash",Crosswalk:p.crosswalk!==!1,Arrows:p.arrows!==!1,Lamps:!!p.lamps,Signals:!!p.signals,FixtureRange:[p.lightFrom??0,p.lightTo??100],...p.trail?{Trail:p.trail,TrailSeed:p.seed}:{},...p.kind==="tunnel"?{Interior:p.interior??"road",BoreTracks:p.interior==="rail"?Te(p):0,Ways:p.tunnelWays??"none",OpenSections:!!p.openCuts}:{},Kind:p.kind,Width:p.w*e,PointWidths:p.kind==="river"?p.points.map(_=>(_.width??p.w)*e):[],Depth:(p.depth??0)*e,Shore:p.shore??"natural",BeachWidth:(p.beach??12)*e,BankWidth:(p.bank??0)*e,ForwardLines:p.kind==="road"?Ge(p).forward:0,Lines:p.kind==="rail"?p.tracks??1:p.kind==="road"?p.lanes??2:1,Support:p.base??"auto",Branch:!!p.branch,Left:p.left??"none",Right:p.right??"none",Parking:p.parking??"none",ParkingAngle:p.parkAngle??45,Points:d.map(_=>n(_.x,_.z,_.y))}}),h=r.people?.length?new zi(r,t.tracks,t.junctions,t.access):void 0,a=p=>n(p.x,p.z,p.y),l=(r.people??[]).map(p=>{let x=h.trip(p);return{CharacterId:p.id,Label:p.name,Role:p.role,Avatar:p.avatar,HomeId:p.home,GoalId:p.goal,HeightCm:p.cm,SpeedCm:p.speed,StartHour:p.start,EndHour:p.end,Enabled:p.enabled,HasSpawn:!!x.home,HasGoal:!!x.goal&&!!x.path.length,Spawn:x.home?a(x.home):void 0,Destination:x.goal?a(x.goal):void 0,PreviewPath:x.path.map(a)}}),u=t.root.children.filter(p=>p.userData.planting||!["buildings","forest"].includes(p.name)).map(p=>nr(p,e)),m=[],f=[];for(let p of t.root.children){if(p.name!=="buildings")continue;let x=0;for(let{end:d,entity:_}of t.ownership.get(p)??[]){let{id:v,kind:S}=_;v&&d>x&&(["station","parking","bench","lamp","signpost","stop"].includes(S)?m.push({...nr(p,e,x*3,d*3),Layer:S,MaterialKey:S,OwnerId:v}):["house","shop","tower","konbini","fuel","plaza"].includes(S)&&f.push({mesh:p,start:x,end:d,id:v,kind:S})),x=d}}let g=965e3-[...u,...m].reduce((p,x)=>p+x.Buffer.length/64,0);for(let{mesh:p,start:x,end:d,id:_,kind:v}of f)d-x>g||(g-=d-x,m.push({...nr(p,e,x*3,d*3),Layer:v,MaterialKey:v,OwnerId:_}));return{Format:"levelbox-ue-1",MapName:r.name,Hour:r.hour??14,Tiles:{...ot(r),left:r.tiles?.left??0,right:r.tiles?.right??0,top:r.tiles?.top??0,bottom:r.tiles?.bottom??0,plots:r.tiles?.plots},Lights:Mo(r,t.lights),Characters:l,Images:r.images??{},Quests:(r.quests??[]).map(p=>({QuestId:p.id,Label:p.name,Steps:p.steps,Objectives:p.notes??[],Description:p.description??""})),Seed:r.settings.seed,Routes:o,Sockets:i,Surfaces:[...u,...m]}}function sr(r){try{if(r.length>32e6)throw Error();let t=JSON.parse(r),e=t.settings;String(t.format)==="mapform-1"&&(t.format="levelbox-1");let n=(d,_,v)=>Number.isFinite(d)&&d===O(d,_,v);if(t.tiles!==void 0){if(!t.tiles)throw Error();let{left:d,right:_,top:v=0,bottom:S=0,plots:y}=t.tiles;if(t.tiles.settings!==void 0){if(!t.tiles.settings||typeof t.tiles.settings!="object"||Array.isArray(t.tiles.settings))throw Error();for(let[M,b]of Object.entries(t.tiles.settings))if(!/^-?\d+,-?\d+$/.test(M)||!b||typeof b!="object"||b.seed!==void 0&&!n(b.seed,0,999999)||b.land!==void 0&&!["coast","mountains","valley","flat"].includes(b.land)||[b.density,b.relief,b.water].some(w=>w!==void 0&&!n(w,0,100))||[b.trees,b.houses,b.roads].some(w=>w!==void 0&&typeof w!="boolean"))throw Error()}if(![d,_,v,S].every(M=>Number.isInteger(M)&&M>=0)||(1+d+_)*(1+v+S)>25||ot(t).count>9||y&&(!Array.isArray(y)||!y.some(([M,b])=>!M&&!b)||new Set(y.map(M=>M.join(","))).size!==y.length||!y.every(M=>Array.isArray(M)&&M.length===2&&M.every(Number.isInteger)&&n(M[0],-d,_)&&n(M[1],-v,S))))throw Error()}if(t.hour!==void 0&&!n(t.hour,0,24))throw Error();let{min:i,max:s,nx:c,north:o,south:h,nz:a}=ot(t),l=({x:d,z:_})=>n(d,i-1,s+1)&&n(_,o-1,h+1),u=({w:d})=>n(d,1,100);if(t.format!=="levelbox-1"||typeof t.name!="string"||t.name.length>64||!["flat","coast","valley","mountains"].includes(e.land)||![500,1e3,2e3,4e3].includes(e.size)||typeof e.town!="boolean"||![e.relief,e.density,e.water].every(d=>n(d,0,100))||!n(e.seed,0,999999)||t.heights.length!==(a+1)*(c+1)||!t.heights.every(d=>n(d,-36,390))||e.maxSlope!==void 0&&!n(e.maxSlope,5,50)||t.ground!==void 0&&(t.ground.length!==t.heights.length||!t.ground.every(d=>n(d,-36,390)))||t.routes.some(d=>d.kind==="river")!==!!t.ground||t.routes.length>1e3||t.objects.length>15e3||!t.objects.every(d=>(d.dwell===void 0||d.kind==="station"&&n(d.dwell,0,120))&&(d.face===void 0||typeof d.face=="string"&&Object.hasOwn(Lr,d.face))&&(d.doorOffset===void 0||n(d.doorOffset,-75,75))&&l(d)&&n(d.w,.1,pt(d.kind)?320:100)&&n(d.h,.1,200)&&n(d.d,.1,pt(d.kind)?320:100)&&(d.assetScale===void 0||n(d.assetScale,.1,8))&&(d.yawOffset===void 0||n(d.yawOffset,-7,7))&&(d.crop===void 0||typeof d.crop=="string"&&Object.hasOwn(Pr,d.crop))&&(d.meadow===void 0||typeof d.meadow=="string"&&Object.hasOwn(Ir,d.meadow))&&(d.cover===void 0||n(d.cover,0,100))&&(d.rowGap===void 0||n(d.rowGap,2,12))&&n(d.angle,-50,50)&&n(d.style,0,1)&&(d.offset===void 0||n(d.offset,-500,500))&&["house","tower","shop","plaza","stop","station","tree","field","meadow","hedge","parking","fuel","konbini","bench","signpost","lamp","rock"].includes(d.kind)&&!("points"in d))||!t.routes.every(d=>["road","pier","tunnel","rail","foot","bike","river"].includes(d.kind)&&[d.left,d.right].every(_=>_===void 0||(d.kind==="road"||d.kind==="rail")&&typeof _=="string"&&Object.hasOwn(Zi,_))&&(d.stairs===void 0||d.kind==="foot"&&typeof d.stairs=="string"&&Object.hasOwn(Cr,d.stairs))&&(d.grade===void 0||n(d.grade,1,100))&&(d.lift===void 0||n(d.lift,0,20))&&(d.base===void 0||typeof d.base=="string"&&Object.hasOwn(Ar,d.base))&&(d.parking===void 0||typeof d.parking=="string"&&Object.hasOwn(Rr,d.parking))&&(d.parkAngle===void 0||[30,45,60,90].includes(d.parkAngle))&&(d.cars===void 0||d.kind==="rail"&&[1,2,3,4,5,6].includes(d.cars))&&(d.tracks===void 0||[1,2,3,4].includes(d.tracks))&&(d.branch===void 0||typeof d.branch=="boolean")&&(d.spacing===void 0||n(d.spacing,5,100))&&[d.startHeight,d.endHeight].every(_=>_===void 0||n(_,0,60))&&(d.kind==="river"?!!d.knots&&n(d.w,He,gn)&&n(d.bank??18,6,64)&&n(d.beach??0,0,80)&&["natural","sand","rock","meadow"].includes(d.shore??"natural")&&n(d.depth??12,2,34)&&d.points.every(_=>_.width===void 0||n(_.width,He,gn)):u(d))&&d.points.length>=2&&d.points.every(l)))throw Error();let m=0;for(let d of t.routes)for(let _=1;_<d.points.length;_++){let v=d.points[_],S=d.points[_-1];m+=1+Math.hypot(v.x-S.x,v.z-S.z)/4}if(m>5e4)throw Error();let f=d=>typeof d=="string"&&/^[a-zA-Z0-9]{1,48}$/.test(d);if(!n(e.datum??12,3,80)||!n(e.coastWidth??52,4,150)||!n(e.cliffs??18,0,100)||t.maskedTrees&&(!Array.isArray(t.maskedTrees)||t.maskedTrees.length>15e3||t.maskedTrees.some(d=>d.kind!=="tree"||d.zone!==void 0&&!f(d.zone)||!l(d)||!n(d.w,.1,100)||!n(d.d,.1,100)||!n(d.h,.1,200)||!Number.isFinite(d.style)||!Number.isFinite(d.angle)))||t.shapes&&(!Array.isArray(t.shapes)||t.shapes.length>120||!t.shapes.every(d=>d.id&&f(d.id)&&d.kind==="foot"&&["ridge","park","court","pond","district","woods","grassland","clearing"].includes(d.shape??"")&&n(d.w,1,350)&&n(d.rise??70,0,460)&&n(d.cover??75,0,100)&&Array.isArray(d.points)&&d.points.length>=2&&d.points.length<=66e3&&d.points.every(l)&&Array.isArray(d.knots)&&d.knots.length>=(d.shape==="ridge"?2:3)&&d.knots.length<=512&&d.knots.every(_=>l(_)&&n(_.peak??0,0,460)&&[_.incoming,_.outgoing].every(v=>v===void 0||n(v.x,-1e3,1e3)&&n(v.z,-1e3,1e3)))))||t.landDelta&&(!Array.isArray(t.landDelta)||t.landDelta.length>t.heights.length||t.landDelta.some(([d,_])=>!Number.isInteger(d)||d<0||d>=t.heights.length||!n(_,-427,427))))throw Error();let g=d=>typeof d=="string"&&d.length<=60,p=new Set;for(let d of[...t.routes,...t.objects,...t.shapes??[]]){if(d.id){if(!f(d.id)||p.has(d.id))throw Error();p.add(d.id)}if("zone"in d&&d.zone!==void 0&&!f(d.zone)||"generatedPlot"in d&&d.generatedPlot!==void 0&&(!Array.isArray(d.generatedPlot)||d.generatedPlot.length!==2||!d.generatedPlot.every(Number.isInteger))||d.architecture&&!Object.hasOwn(ji,d.architecture))throw Error()}for(let d of t.objects)if(d.extra!==void 0&&(d.kind!=="station"||![0,1,2,3].includes(d.extra))||d.lines!==void 0&&(d.kind!=="station"||!Array.isArray(d.lines)||d.lines.length>6||!d.lines.every(f)||new Set(d.lines).size!==d.lines.length)||d.parent!==void 0&&!f(d.parent)||d.attached!==void 0&&!f(d.attached)||d.label!==void 0&&!g(d.label)||d.source&&!f(d.source)||d.role&&!Object.hasOwn(Tr,d.role))throw Error();for(let d of t.routes){if(d.boreTracks!==void 0&&(d.kind!=="tunnel"||![1,2,3,4].includes(d.boreTracks))||d.interior!==void 0&&(d.kind!=="tunnel"||!["rail","road"].includes(d.interior))||d.tunnelWays!==void 0&&!["none","foot","bike","both"].includes(d.tunnelWays)||d.shape||!n(d.lightFrom??0,0,100)||!n(d.lightTo??100,0,100)||d.trail&&!["hike","dirt"].includes(d.trail)||d.seed!==void 0&&!n(d.seed,0,4294967295))throw Error();let _=d.recipe;if(_&&(!d.trail||!d.group||!f(d.group)||!n(_.seed,0,999999)||!n(_.branches,0,6)||!Number.isInteger(_.branches)||!["hike","dirt"].includes(_.trail)||typeof _.benches!="boolean"||!n(_.w,1,16)||!Array.isArray(_.stops)||_.stops.length<2||_.stops.length>32||!_.stops.every(l))||d.yard!==void 0&&(d.kind!=="rail"||!f(d.yard)||!t.objects.some(v=>v.kind==="station"&&v.id===d.yard))||d.accessFor!==void 0&&(d.kind!=="foot"||!f(d.accessFor))||d.deck!==void 0&&(d.kind!=="pier"||!n(d.deck,0,400))||d.harbor!==void 0&&(d.kind!=="pier"||!["quay","pier","finger","breakwater"].includes(d.harbor)))throw Error()}if(t.reference&&(!l(t.reference)||!n(t.reference.cm,120,225)||!n(t.reference.yaw,0,360))||t.islands!==void 0&&!Array.isArray(t.islands))throw Error();for(let d of t.islands??[]){let{cells:_,knots:v,planted:S,cleared:y}=d;if(!Array.isArray(_)||_.length%3||_.length>t.heights.length*3||!Array.isArray(v)||v.length<3||v.length>512||!Array.isArray(S)||S.length>15e3||!S.every(l)||!Array.isArray(y)||y.length>15e3)throw Error();for(let M=0;M<_.length;M+=3)if(!Number.isInteger(_[M])||!n(_[M],0,t.heights.length-1)||!n(_[M+1],-36,390)||!n(_[M+2],-36,390))throw Error();for(let M of v){if(!l(M))throw Error();for(let b of[M.incoming,M.outgoing])if(b&&(!n(b.x,-1001,1001)||!n(b.z,-1001,1001)))throw Error()}for(let M of y)if(M.kind!=="tree"||"points"in M||!l(M)||!u(M)||!n(M.h,1,200)||!n(M.d,1,100)||!n(M.angle,-50,50)||!Number.isFinite(M.style)||M.id!==void 0&&!f(M.id))throw Error()}let x=(t.islands??[]).map(d=>d.recipe);t.islandRecipe!==void 0&&x.push(t.islandRecipe);for(let d of x)if(!Number.isInteger(d.seed)||!n(d.seed,0,999999)||!n(d.variation,0,100)||!n(d.trees,0,100)||!n(d.peak,5,180)||!n(d.beach,4,50)||!Array.isArray(d.outline)||d.outline.length<3||d.outline.length>512||!d.outline.every(l))throw Error();if(t.people!==void 0){if(!Array.isArray(t.people)||t.people.length>128)throw Error();for(let d of t.people){if(!f(d.id)||p.has(d.id)||!g(d.name)||!d.name.trim()||typeof d.avatar!="string"||!/^[a-zA-Z][a-zA-Z0-9_]{0,47}$/.test(d.avatar)||typeof d.enabled!="boolean"||typeof d.role!="string"||!Object.hasOwn(Ro,d.role)||![d.home,d.goal].every(_=>_===""||f(_))||!n(d.cm,120,225)||!n(d.speed,50,350)||![d.start,d.end].every(_=>Number.isInteger(_)&&n(_,0,23)))throw Error();p.add(d.id)}}if(t.quests&&!Array.isArray(t.quests))throw Error();for(let d of t.quests??[])if(!f(d.id)||!g(d.name)||!Array.isArray(d.steps)||!d.steps.every(f)||d.notes!==void 0&&(!Array.isArray(d.notes)||d.notes.length!==d.steps.length||d.notes.some(_=>typeof _!="string"||_.length>200))||d.description!==void 0&&(typeof d.description!="string"||d.description.length>500))throw Error();if(e.country&&!Object.hasOwn(Yi,e.country)||e.styleSet&&!Object.hasOwn(ji,e.styleSet))throw Error();for(let[d,_]of Object.entries(t.images??{}))if(!f(d)||typeof _!="string"||!/^data:image\/(png|webp|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(_))throw Error();for(let d of[...t.routes,...Object.values(t.profiles??{})]){if(d.lanes!==void 0&&(!Number.isInteger(d.lanes)||!n(d.lanes,1,8))||d.forwardLanes!==void 0&&(!Number.isInteger(d.forwardLanes)||!n(d.forwardLanes,1,Math.max(1,(d.lanes??2)-1)))||d.region&&!Object.hasOwn(Yi,d.region)||d.limit!==void 0&&!n(d.limit,1,200))throw Error();if(d.knots){if(!Array.isArray(d.knots)||d.knots.length<2||d.knots.length>5e3)throw Error();for(let _ of d.knots){if(!l(_)||_.width!==void 0&&!n(_.width,He,gn))throw Error();for(let v of[_.incoming,_.outgoing])if(v&&(!n(v.x,-1001,1001)||!n(v.z,-1001,1001)))throw Error()}}for(let[_,v]of Object.entries(d.textures??{}))if(!Object.hasOwn(Er,_)||!f(v)||!t.images?.[v])throw Error()}for(let[d,_]of Object.entries(t.profiles??{}))if(!g(d)||!n(_.w,1,100)||_.lanes===void 0||[_.left,_.right].some(v=>v!==void 0&&!Object.hasOwn(Zi,v)))throw Error();if(t.routes.some(d=>d.points.every(_=>_.x===d.points[0].x&&_.z===d.points[0].z)))throw Error();return t}catch{throw Error("Ung\xFCltige oder zu gro\xDFe Level Box-Datei.")}}var St=require("node:fs"),Co=require("node:zlib");function Po(r,t){let{min:n,north:i,cols:s,rows:c}=ot(r),o=512*s,h=512*c,a=o*3+1,l=Buffer.alloc(a*h),u=(d,_,v,S,y)=>{if(d<0||_<0||d>=o||_>=h)return;let M=_*a+1+3*d;l[M]=Math.max(0,Math.min(v,255)),l[M+1]=Math.max(0,Math.min(S,255)),l[M+2]=Math.max(0,Math.min(y,255))};for(let d=0;d<h;d++)for(let _=0;_<o;_++){let v=1e3*_/512+n,S=1e3*d/512+i;if(!st(r,v,S)){u(_,d,28,34,41);continue}let y=H(r,v,S),M=Math.max(-36,Math.min(42,(y-H(r,v-4,S-4))*5)),b=Math.min(1,y/90),w=Math.max(0,Math.min(1,(y-70)/80)),T=Math.floor(y/16)!==Math.floor(H(r,v-1,S-1)/16)?-16:0,A=M+T;y<=0?u(_,d,30,Math.max(70,132+y*2),Math.max(108,158+y*2)):y<2.1?u(_,d,200,192,145):u(_,d,98+60*b+45*w+A,138+9*b+48*w+A,95+25*b+65*w+A)}let m=d=>Math.round((d/r.settings.size/100-i/1e3)*512),f=d=>Math.round((d/r.settings.size/100-n/1e3)*512);if(r.objects.some(d=>pt(d.kind))){let d=qn(r),_=([v,,S])=>[(v-n)*512/1e3,(S-i)*512/1e3];for(let v of r.objects)pt(v.kind)&&d(v,(S,y,M,b)=>{let[w,T]=_(S),[A,E]=_(y),[R,I]=_(M),N=A-w,L=E-T,C=R-w,D=I-T,P=N*D-L*C;if(!(Math.abs(P)<1e-5))for(let U=Math.ceil(Math.min(T,E,I));U<=Math.max(T,E,I);U++)for(let z=Math.ceil(Math.min(w,A,R));z<=Math.max(w,A,R);z++){let B=((z-w)*D-(U-T)*C)/P,q=(N*(U-T)-L*(z-w))/P;B>=0&&q>=0&&B+q<=1&&u(z,U,b>>16,b>>8&255,b&255)}})}let g=(d,_,v,S)=>{for(let y=-v;y<=v;y++)for(let M=-v;M<=v;M++)u(d+y,_+M,...S)};for(let d of t.Sockets)if(d.SocketName==="Base"){let _=d.Slot==="tree";g(f(d.Position.X),m(d.Position.Y),_?1:2,_?[47,95,72]:[244,193,118])}for(let d of t.Routes)if(d.Kind!=="river")for(let _=1;_<d.Points.length;_++){let v=d.Points[_-1],S=d.Points[_],y=f(v.X),M=m(v.Y),b=f(S.X)-y,w=m(S.Y)-M,T=Math.max(1,Math.abs(b),Math.abs(w));for(let A=0;A<=T;A++)g(Math.round(y+A*b/T),Math.round(M+A*w/T),1,[239,241,222])}let p=d=>{let _=Buffer.alloc(4);return _.writeUInt32BE(d>>>0),_},x=(d,_)=>{let v=-1,S=Buffer.concat([Buffer.from(d),_]);for(let y of S){v^=y;for(let M=0;M<8;M++)v=v>>>1^(v&1?3988292384:0)}return Buffer.concat([p(_.length),S,p(~v)])};return Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),x("IHDR",Buffer.concat([p(o),p(h),Buffer.from([8,2,0,0,0])])),x("IDAT",(0,Co.deflateSync)(l)),x("IEND",Buffer.alloc(0))])}var kt=process.argv[2],ae={...xn,...JSON.parse((0,St.readFileSync)(kt+"/settings.json","utf8").replace(/^\uFEFF/,""))};if(!["coast","valley","mountains","flat"].includes(ae.land)||![500,1e3,2e3,4e3].includes(ae.size))throw Error("Invalid terrain or size");for(let r of["seed","relief","water","density","maxSlope"])if(!Number.isInteger(ae[r])||ae[r]<0||ae[r]>(r==="seed"?999999:100))throw Error("Invalid "+r);Math.random=Tt(ae.seed^19522);var lt=(0,St.existsSync)(kt+"/source.json")?sr((0,St.readFileSync)(kt+"/source.json","utf8")):Ur(ae,"Level Box \xB7 "+ae.land+" "+ae.seed);if((0,St.existsSync)(kt+"/edits.json")){let r=structuredClone(lt),t=JSON.parse((0,St.readFileSync)(kt+"/edits.json","utf8"));for(let n of t){let i=lt.routes.find(h=>h.id===n.id);if(!i||!["river","road","rail","foot","bike","pier"].includes(i.kind))throw Error("Route nicht gefunden");let s=Gi(i),c=n.points;if(c.length<2||c.length>2048)throw Error("Ung\xFCltige Spline");let o=s.length===c.length;i.knots=c.map(({x:h,z:a},l)=>{if(!Number.isFinite(h)||!Number.isFinite(a)||h<ot(lt).min-.01||h>ot(lt).max+.01||a<ot(lt).north-.01||a>ot(lt).south+.01)throw Error("Kontrollpunkt au\xDFerhalb der Karte");if(l&&Math.hypot(h-c[l-1].x,a-c[l-1].z)<.02)throw Error("Doppelte Kontrollpunkte");let u=s[Math.round(l*(s.length-1)/(c.length-1))];return{x:h,z:a,...o?{incoming:u.incoming,outgoing:u.outgoing}:{},...i.kind==="river"?{width:u.width??i.w}:{}}}),o||(i.smooth=!0),Jt(i)}if(Gn(lt),lt.routes=lt.routes.filter(n=>!n.yard),Vn(lt,r)<0)throw Error("Kein freier Bauplatz nach Spline-\xC4nderung");let e=Vr(lt,r);if(e)throw Error(e);sr(JSON.stringify(lt))}if(process.argv.includes("--preview")){let r=lt.settings.size/10,t=lt.routes.map(i=>({Kind:i.kind,Points:i.points.map(s=>({X:s.x*r,Y:s.z*r}))})),e=lt.objects.filter(i=>!pt(i.kind)).map(i=>({Slot:i.kind,SocketName:"Base",Position:{X:i.x*r,Y:i.z*r}}));(0,St.writeFileSync)(kt+"/Map.levelbox.json",JSON.stringify(lt)),(0,St.writeFileSync)(kt+"/Preview.png",Po(lt,{Routes:t,Sockets:e}));let n=lt.objects.filter(i=>i.kind==="tree").length;(0,St.writeFileSync)(kt+"/Summary.json",JSON.stringify({trees:n,buildings:e.length-n,plots:lt.objects.length-e.length,routes:t.length})),process.exit(0)}var ki=er(lt),ce=ir(lt,ki);ce.LevelBoxGenerator={version:2,settings:lt.settings};var Yt=lt.settings.size/10;for(let[r,t]of lt.routes.entries()){let e=ce.Routes[r],n=Gi(t);e.Controls=n.map(i=>{let s=e.Points[0],c=1/0;for(let o of e.Points){let h=Math.hypot(o.X-i.x*Yt,o.Y-i.z*Yt);h<c&&(c=h,s=o)}return{X:i.x*Yt,Y:i.z*Yt,Z:t.kind==="river"?0:s.Z}})}for(let r of ce.Sockets){if(r.SocketName!=="Base")continue;let t=lt.objects[r.OwnerIndex];if(!t||t.kind==="station"||Math.abs(t.offset??0)>.001)continue;if(t.kind==="lamp"){r.Size.X=.38*Yt*t.w,r.Size.Y=t.h*.225*Yt;continue}if(t.kind==="tree"){r.Position.Z=H(ki.graded,t.x,t.z)*Yt-3;continue}if(!["house","shop","tower","station","stop","fuel","konbini"].includes(t.kind))continue;let e=1/0,n=-1/0,i=Math.min(32,Math.max(6,Math.ceil(Math.max(t.w,t.d)/2)));for(let o=0;o<=i;o++)for(let h=0;h<=i;h++){let a=t.w*(o/i-.5),l=t.d*(h/i-.5),u=H(ki.graded,t.x+a*Math.cos(t.angle)-l*Math.sin(t.angle),t.z+l*Math.cos(t.angle)+a*Math.sin(t.angle))*Yt;e=Math.min(e,u),n=Math.max(n,u)}let s=Math.max(e,Math.min(n,H(ki.graded,t.x,t.z)*Yt+32)),c=s+1-r.Position.Z;r.Position.Z=s+1,r.FoundationZ=e-Math.max(18,Yt*.4);for(let o of ce.Sockets)o.ObjectId===r.ObjectId&&["Entrance","Roof"].includes(o.SocketName)&&(o.Position.Z+=c)}var rr={tiles:ot(lt).count,lights:ce.Lights.length,plots:lt.objects.filter(r=>pt(r.kind)).length,trees:0,buildings:0,routes:lt.routes.length,triangles:0};for(let r of ce.Sockets)r.SocketName==="WalkConnection"&&(r.Size={X:0,Y:0,Z:0}),r.SocketName==="Base"&&rr[r.Slot==="tree"?"trees":"buildings"]++;for(let r of ce.Surfaces)rr.triangles+=Buffer.from(r.Buffer,"base64").length/48;(0,St.writeFileSync)(kt+"/Map.levelbox.json",JSON.stringify(lt));(0,St.writeFileSync)(kt+"/Map.levelbox.ue.json",JSON.stringify(ce));(0,St.writeFileSync)(kt+"/Preview.png",Po(lt,ce));(0,St.writeFileSync)(kt+"/Summary.json",JSON.stringify(rr));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
