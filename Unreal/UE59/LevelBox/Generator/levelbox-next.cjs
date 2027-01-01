"use strict";var Lr=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(n){throw e=[n],n}};function Wn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]+"-"+Tt[t&255]+Tt[t>>8&255]+"-"+Tt[t>>16&15|64]+Tt[t>>24&255]+"-"+Tt[e&63|128]+Tt[e>>8&255]+"-"+Tt[e>>16&255]+Tt[e>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function ct(r,t,e){return Math.max(t,Math.min(e,r))}function La(r,t){return(r%t+t)%t}function vs(r,t,e){return(1-e)*r+e*t}function Rn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function It(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function Yo(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function sr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function rr(r){r in wo||(wo[r]=!0,console.warn(r))}function Da(){let r={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,s,h){return this.enabled===!1||s===h||!s||!h||(this.spaces[s].transfer===Li&&(i.r=he(i.r),i.g=he(i.g),i.b=he(i.b)),this.spaces[s].primaries!==this.spaces[h].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Li&&(i.r=mn(i.r),i.g=mn(i.g),i.b=mn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yr?tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,h){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Qs]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:To,fromXYZ:Eo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:t,whitePoint:n,transfer:Li,toXYZ:To,fromXYZ:Eo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),r}function he(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function mn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Ts(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ui.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function As(r,t,e,n,i){for(let s=0,h=r.length-3;s<=h;s+=3){ze.fromArray(r,s);let o=i.x*Math.abs(ze.x)+i.y*Math.abs(ze.y)+i.z*Math.abs(ze.z),l=t.dot(ze),c=e.dot(ze),a=n.dot(ze);if(Math.max(-Math.max(l,c,a),Math.min(l,c,a))>o)return!1}return!0}function Bs(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}function qa(r,t,e,n,i,s,h,o){let l;if(t.side===Bo?l=n.intersectTriangle(h,s,i,!0,o):l=n.intersectTriangle(i,s,h,t.side===Di,o),l===null)return null;Ai.copy(o),Ai.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ai);return c<e.near||c>e.far?null:{distance:c,point:Ai.clone(),object:r}}function Ri(r,t,e,n,i,s,h,o,l,c){r.getVertexPosition(o,Si),r.getVertexPosition(l,wi),r.getVertexPosition(c,Ti);let a=qa(r,t,e,n,Si,wi,Ti,ko);if(a){let f=new F;Te.getBarycoord(ko,Si,wi,Ti,f),i&&(a.uv=Te.getInterpolatedAttribute(i,o,l,c,f,new St)),s&&(a.uv1=Te.getInterpolatedAttribute(s,o,l,c,f,new St)),h&&(a.normal=Te.getInterpolatedAttribute(h,o,l,c,f,new F),a.normal.dot(n.direction)>0&&a.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new F,materialIndex:0};Te.getNormal(Si,wi,Ti,p.normal),a.face=p,a.barycoord=f}return a}function Zo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Rt(r){let t={};for(let e=0;e<r.length;e++){let n=Zo(r[e]);for(let i in n)t[i]=n[i]}return t}function Pi(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ja(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Di,Bo,ar,Gs,Ws,Xs,qs,cr,lr,hr,kn,ur,fr,dr,pr,mr,gr,Ys,Un,js,Zs,Vo,Ho,Go,xr,Wo,Xo,Fn,zi,Ii,Js,Ks,$s,qo,yr,Gt,Qs,tr,Li,Ne,er,nr,Nn,ir,ke,Tt,If,Ia,St,ue,F,Ss,So,st,ws,wo,To,Eo,Ht,sn,Ui,za,Ni,Ua,Es,Fe,gn,$t,re,qt,di,rn,on,an,be,Me,De,Cn,pi,mi,ze,Na,Pn,Rs,Oe,oe,Cs,gi,ve,Ps,xi,Is,ki,_t,cn,Yt,ka,Fa,Se,yi,zt,Ao,Ro,Be,Fi,Oa,Co,ln,ae,_i,In,Ba,Va,Po,Io,Lo,Do,Ha,hn,Ls,fe,jt,ce,Ds,le,un,fn,zo,zs,Us,Ns,ks,Fs,Os,Te,jo,we,bi,gt,Et,Ga,On,Oi,yt,Mi,Wa,Lt,Bi,Vi,Ee,Xa,Vt,Vs,dn,Ut,Ln,vt,Ve,Uo,Ue,vi,No,Si,wi,Ti,Hs,Ei,ko,Ai,Ae,Bn,Hi,Vn,pn,Fo,Ci,Oo,Ya,Dn,zn,xn,Hn,He,Gi,Wi,Xi,Nt,Re,qi,Yi,ji,Gn,Ce,Zi,Ji,Jo,Ki,_r,Za,br,Ja,Ka,$a,Qa,tc,ec,nc,or,mt,Lf,Mr=Lr(()=>{Di=0,Bo=1,ar=2,Gs=1,Ws=100,Xs=204,qs=205,cr=0,lr=1,hr=2,kn=3,ur=4,fr=5,dr=6,pr=7,mr=0,gr=300,Ys=1e3,Un=1001,js=1002,Zs=1003,Vo=1006,Ho=1008,Go=1009,xr=1015,Wo=1023,Xo=1028,Fn=2300,zi=2301,Ii=2302,Js=2400,Ks=2401,$s=2402,qo=0,yr="",Gt="srgb",Qs="srgb-linear",tr="linear",Li="srgb",Ne=7680,er=519,nr=35044,Nn=2e3,ir=2001,ke=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,h=i.length;s<h;s++)i[s].call(this,t);t.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=Math.PI/180,Ia=180/Math.PI;St=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ct(this.x,t.x,e.x),this.y=ct(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ct(this.x,t,e),this.y=ct(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ct(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,h=this.y-t.y;return this.x=s*n-h*i+t.x,this.y=s*i+h*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,h,o){let l=n[i+0],c=n[i+1],a=n[i+2],f=n[i+3],p=s[h+0],d=s[h+1],m=s[h+2],x=s[h+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=a,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==p||c!==d||a!==m){let g=1-o,u=l*p+c*d+a*m+f*x,y=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let b=Math.sqrt(_),w=Math.atan2(b,u*y);g=Math.sin(g*w)/b,o=Math.sin(o*w)/b}let M=o*y;if(l=l*g+p*M,c=c*g+d*M,a=a*g+m*M,f=f*g+x*M,g===1-o){let b=1/Math.sqrt(l*l+c*c+a*a+f*f);l*=b,c*=b,a*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=a,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,h){let o=n[i],l=n[i+1],c=n[i+2],a=n[i+3],f=s[h],p=s[h+1],d=s[h+2],m=s[h+3];return t[e]=o*m+a*f+l*d-c*p,t[e+1]=l*m+a*p+c*f-o*d,t[e+2]=c*m+a*d+o*p-l*f,t[e+3]=a*m-o*f-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,h=t._order,o=Math.cos,l=Math.sin,c=o(n/2),a=o(i/2),f=o(s/2),p=l(n/2),d=l(i/2),m=l(s/2);switch(h){case"XYZ":this._x=p*a*f+c*d*m,this._y=c*d*f-p*a*m,this._z=c*a*m+p*d*f,this._w=c*a*f-p*d*m;break;case"YXZ":this._x=p*a*f+c*d*m,this._y=c*d*f-p*a*m,this._z=c*a*m-p*d*f,this._w=c*a*f+p*d*m;break;case"ZXY":this._x=p*a*f-c*d*m,this._y=c*d*f+p*a*m,this._z=c*a*m+p*d*f,this._w=c*a*f-p*d*m;break;case"ZYX":this._x=p*a*f-c*d*m,this._y=c*d*f+p*a*m,this._z=c*a*m-p*d*f,this._w=c*a*f+p*d*m;break;case"YZX":this._x=p*a*f+c*d*m,this._y=c*d*f+p*a*m,this._z=c*a*m-p*d*f,this._w=c*a*f-p*d*m;break;case"XZY":this._x=p*a*f-c*d*m,this._y=c*d*f-p*a*m,this._z=c*a*m+p*d*f,this._w=c*a*f+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],h=e[1],o=e[5],l=e[9],c=e[2],a=e[6],f=e[10],p=n+o+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(a-l)*d,this._y=(s-c)*d,this._z=(h-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(a-l)/d,this._x=.25*d,this._y=(i+h)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(i+h)/d,this._y=.25*d,this._z=(l+a)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(h-i)/d,this._x=(s+c)/d,this._y=(l+a)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ct(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,h=t._w,o=e._x,l=e._y,c=e._z,a=e._w;return this._x=n*a+h*o+i*c-s*l,this._y=i*a+h*l+s*o-n*c,this._z=s*a+h*c+n*l-i*o,this._w=h*a-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,h=this._w,o=h*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=h,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*h+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),a=Math.atan2(c,o),f=Math.sin((1-e)*a)/c,p=Math.sin(e*a)/c;return this._w=h*f+this._w*p,this._x=n*f+this._x*p,this._y=i*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(So.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(So.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,h=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*h,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*h,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*h,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,h=t.y,o=t.z,l=t.w,c=2*(h*i-o*n),a=2*(o*e-s*i),f=2*(s*n-h*e);return this.x=e+l*c+h*f-o*a,this.y=n+l*a+o*c-s*f,this.z=i+l*f+s*a-h*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ct(this.x,t.x,e.x),this.y=ct(this.y,t.y,e.y),this.z=ct(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ct(this.x,t,e),this.y=ct(this.y,t,e),this.z=ct(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,h=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*h-n*l,this.z=n*o-i*h,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ss.copy(this).projectOnVector(t),this.sub(Ss)}reflect(t){return this.sub(Ss.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ct(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ss=new F,So=new ue,st=class r{constructor(t,e,n,i,s,h,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,h,o,l,c)}set(t,e,n,i,s,h,o,l,c){let a=this.elements;return a[0]=t,a[1]=i,a[2]=o,a[3]=e,a[4]=s,a[5]=l,a[6]=n,a[7]=h,a[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,h=n[0],o=n[3],l=n[6],c=n[1],a=n[4],f=n[7],p=n[2],d=n[5],m=n[8],x=i[0],g=i[3],u=i[6],y=i[1],_=i[4],M=i[7],b=i[2],w=i[5],v=i[8];return s[0]=h*x+o*y+l*b,s[3]=h*g+o*_+l*w,s[6]=h*u+o*M+l*v,s[1]=c*x+a*y+f*b,s[4]=c*g+a*_+f*w,s[7]=c*u+a*M+f*v,s[2]=p*x+d*y+m*b,s[5]=p*g+d*_+m*w,s[8]=p*u+d*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],h=t[4],o=t[5],l=t[6],c=t[7],a=t[8];return e*h*a-e*o*c-n*s*a+n*o*l+i*s*c-i*h*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],h=t[4],o=t[5],l=t[6],c=t[7],a=t[8],f=a*h-o*c,p=o*l-a*s,d=c*s-h*l,m=e*f+n*p+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(i*c-a*n)*x,t[2]=(o*n-i*h)*x,t[3]=p*x,t[4]=(a*e-i*l)*x,t[5]=(i*s-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(h*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,h,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*h+c*o)+h+t,-i*c,i*l,-i*(-c*h+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ws.makeScale(t,e)),this}rotate(t){return this.premultiply(ws.makeRotation(-t)),this}translate(t,e){return this.premultiply(ws.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ws=new st;wo={};To=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eo=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht=Da();Ui=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sn===void 0&&(sn=sr("canvas")),sn.width=t.width,sn.height=t.height;let i=sn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=sn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let h=0;h<s.length;h++)s[h]=he(s[h]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(he(e[n]/255)*255):e[n]=he(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},za=0,Ni=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:za++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let h=0,o=i.length;h<o;h++)i[h].isDataTexture?s.push(Ts(i[h].image)):s.push(Ts(i[h]))}else s=Ts(i);n.url=s}return e||(t.images[this.uuid]=n),n}};Ua=0,Es=new F,Fe=class r extends ke{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Un,i=Un,s=Vo,h=Ho,o=Wo,l=Go,c=r.DEFAULT_ANISOTROPY,a=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ua++}),this.uuid=Wn(),this.name="",this.source=new Ni(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=h,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Es).x}get height(){return this.source.getSize(Es).y}get depth(){return this.source.getSize(Es).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ys:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case js:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ys:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case js:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=gr;Fe.DEFAULT_ANISOTROPY=1;gn=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,h=t.elements;return this.x=h[0]*e+h[4]*n+h[8]*i+h[12]*s,this.y=h[1]*e+h[5]*n+h[9]*i+h[13]*s,this.z=h[2]*e+h[6]*n+h[10]*i+h[14]*s,this.w=h[3]*e+h[7]*n+h[11]*i+h[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],a=l[4],f=l[8],p=l[1],d=l[5],m=l[9],x=l[2],g=l[6],u=l[10];if(Math.abs(a-p)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(a+p)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,b=(u+1)/2,w=(a+p)/4,v=(f+x)/4,S=(m+g)/4;return _>M&&_>b?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=w/n,s=v/n):M>b?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=w/i,s=S/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=v/s,i=S/s),this.set(n,i,s,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(p-a)*(p-a));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-x)/y,this.z=(p-a)/y,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ct(this.x,t.x,e.x),this.y=ct(this.y,t.y,e.y),this.z=ct(this.z,t.z,e.z),this.w=ct(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ct(this.x,t,e),this.y=ct(this.y,t,e),this.z=ct(this.z,t,e),this.w=ct(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$t=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let h=0,o=s.count;h<o;h++)t.isMesh===!0?t.getVertexPosition(h,qt):qt.fromBufferAttribute(s,h),qt.applyMatrix4(t.matrixWorld),this.expandByPoint(qt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),di.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),di.copy(n.boundingBox)),di.applyMatrix4(t.matrixWorld),this.union(di)}let i=t.children;for(let s=0,h=i.length;s<h;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qt),qt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cn),pi.subVectors(this.max,Cn),rn.subVectors(t.a,Cn),on.subVectors(t.b,Cn),an.subVectors(t.c,Cn),be.subVectors(on,rn),Me.subVectors(an,on),De.subVectors(rn,an);let e=[0,-be.z,be.y,0,-Me.z,Me.y,0,-De.z,De.y,be.z,0,-be.x,Me.z,0,-Me.x,De.z,0,-De.x,-be.y,be.x,0,-Me.y,Me.x,0,-De.y,De.x,0];return!As(e,rn,on,an,pi)||(e=[1,0,0,0,1,0,0,0,1],!As(e,rn,on,an,pi))?!1:(mi.crossVectors(be,Me),e=[mi.x,mi.y,mi.z],As(e,rn,on,an,pi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(re[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),re[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),re[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),re[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),re[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),re[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),re[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),re[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(re),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},re=[new F,new F,new F,new F,new F,new F,new F,new F],qt=new F,di=new $t,rn=new F,on=new F,an=new F,be=new F,Me=new F,De=new F,Cn=new F,pi=new F,mi=new F,ze=new F;Na=new $t,Pn=new F,Rs=new F,Oe=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Na.setFromPoints(t).getCenter(n);let i=0;for(let s=0,h=t.length;s<h;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pn.subVectors(t,this.center);let e=Pn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Pn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pn.copy(t.center).add(Rs)),this.expandByPoint(Pn.copy(t.center).sub(Rs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oe=new F,Cs=new F,gi=new F,ve=new F,Ps=new F,xi=new F,Is=new F,ki=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oe.copy(this.origin).addScaledVector(this.direction,e),oe.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Cs.copy(t).add(e).multiplyScalar(.5),gi.copy(e).sub(t).normalize(),ve.copy(this.origin).sub(Cs);let s=t.distanceTo(e)*.5,h=-this.direction.dot(gi),o=ve.dot(this.direction),l=-ve.dot(gi),c=ve.lengthSq(),a=Math.abs(1-h*h),f,p,d,m;if(a>0)if(f=h*l-o,p=h*o-l,m=s*a,f>=0)if(p>=-m)if(p<=m){let x=1/a;f*=x,p*=x,d=f*(f+h*p+2*o)+p*(h*f+p+2*l)+c}else p=s,f=Math.max(0,-(h*p+o)),d=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(h*p+o)),d=-f*f+p*(p+2*l)+c;else p<=-m?(f=Math.max(0,-(-h*s+o)),p=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c):p<=m?(f=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(f=Math.max(0,-(h*s+o)),p=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c);else p=h>0?-s:s,f=Math.max(0,-(h*p+o)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Cs).addScaledVector(gi,p),d}intersectSphere(t,e){oe.subVectors(t.center,this.origin);let n=oe.dot(this.direction),i=oe.dot(oe)-n*n,s=t.radius*t.radius;if(i>s)return null;let h=Math.sqrt(s-i),o=n-h,l=n+h;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,h,o,l,c=1/this.direction.x,a=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),a>=0?(s=(t.min.y-p.y)*a,h=(t.max.y-p.y)*a):(s=(t.max.y-p.y)*a,h=(t.min.y-p.y)*a),n>h||s>i||((s>n||isNaN(n))&&(n=s),(h<i||isNaN(i))&&(i=h),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,oe)!==null}intersectTriangle(t,e,n,i,s){Ps.subVectors(e,t),xi.subVectors(n,t),Is.crossVectors(Ps,xi);let h=this.direction.dot(Is),o;if(h>0){if(i)return null;o=1}else if(h<0)o=-1,h=-h;else return null;ve.subVectors(this.origin,t);let l=o*this.direction.dot(xi.crossVectors(ve,xi));if(l<0)return null;let c=o*this.direction.dot(Ps.cross(ve));if(c<0||l+c>h)return null;let a=-o*ve.dot(Is);return a<0?null:this.at(a/h,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class r{constructor(t,e,n,i,s,h,o,l,c,a,f,p,d,m,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,h,o,l,c,a,f,p,d,m,x,g)}set(t,e,n,i,s,h,o,l,c,a,f,p,d,m,x,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=s,u[5]=h,u[9]=o,u[13]=l,u[2]=c,u[6]=a,u[10]=f,u[14]=p,u[3]=d,u[7]=m,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/cn.setFromMatrixColumn(t,0).length(),s=1/cn.setFromMatrixColumn(t,1).length(),h=1/cn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*h,e[9]=n[9]*h,e[10]=n[10]*h,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,h=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),a=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let p=h*a,d=h*f,m=o*a,x=o*f;e[0]=l*a,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=m+d*c,e[10]=h*l}else if(t.order==="YXZ"){let p=l*a,d=l*f,m=c*a,x=c*f;e[0]=p+x*o,e[4]=m*o-d,e[8]=h*c,e[1]=h*f,e[5]=h*a,e[9]=-o,e[2]=d*o-m,e[6]=x+p*o,e[10]=h*l}else if(t.order==="ZXY"){let p=l*a,d=l*f,m=c*a,x=c*f;e[0]=p-x*o,e[4]=-h*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=h*a,e[9]=x-p*o,e[2]=-h*c,e[6]=o,e[10]=h*l}else if(t.order==="ZYX"){let p=h*a,d=h*f,m=o*a,x=o*f;e[0]=l*a,e[4]=m*c-d,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=h*l}else if(t.order==="YZX"){let p=h*l,d=h*c,m=o*l,x=o*c;e[0]=l*a,e[4]=x-p*f,e[8]=m*f+d,e[1]=f,e[5]=h*a,e[9]=-o*a,e[2]=-c*a,e[6]=d*f+m,e[10]=p-x*f}else if(t.order==="XZY"){let p=h*l,d=h*c,m=o*l,x=o*c;e[0]=l*a,e[4]=-f,e[8]=c*a,e[1]=p*f+x,e[5]=h*a,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*a,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ka,t,Fa)}lookAt(t,e,n){let i=this.elements;return zt.subVectors(t,e),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),Se.crossVectors(n,zt),Se.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),Se.crossVectors(n,zt)),Se.normalize(),yi.crossVectors(zt,Se),i[0]=Se.x,i[4]=yi.x,i[8]=zt.x,i[1]=Se.y,i[5]=yi.y,i[9]=zt.y,i[2]=Se.z,i[6]=yi.z,i[10]=zt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,h=n[0],o=n[4],l=n[8],c=n[12],a=n[1],f=n[5],p=n[9],d=n[13],m=n[2],x=n[6],g=n[10],u=n[14],y=n[3],_=n[7],M=n[11],b=n[15],w=i[0],v=i[4],S=i[8],T=i[12],C=i[1],E=i[5],R=i[9],A=i[13],L=i[2],k=i[6],P=i[10],D=i[14],U=i[3],I=i[7],z=i[11],V=i[15];return s[0]=h*w+o*C+l*L+c*U,s[4]=h*v+o*E+l*k+c*I,s[8]=h*S+o*R+l*P+c*z,s[12]=h*T+o*A+l*D+c*V,s[1]=a*w+f*C+p*L+d*U,s[5]=a*v+f*E+p*k+d*I,s[9]=a*S+f*R+p*P+d*z,s[13]=a*T+f*A+p*D+d*V,s[2]=m*w+x*C+g*L+u*U,s[6]=m*v+x*E+g*k+u*I,s[10]=m*S+x*R+g*P+u*z,s[14]=m*T+x*A+g*D+u*V,s[3]=y*w+_*C+M*L+b*U,s[7]=y*v+_*E+M*k+b*I,s[11]=y*S+_*R+M*P+b*z,s[15]=y*T+_*A+M*D+b*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],h=t[1],o=t[5],l=t[9],c=t[13],a=t[2],f=t[6],p=t[10],d=t[14],m=t[3],x=t[7],g=t[11],u=t[15];return m*(+s*l*f-i*c*f-s*o*p+n*c*p+i*o*d-n*l*d)+x*(+e*l*d-e*c*p+s*h*p-i*h*d+i*c*a-s*l*a)+g*(+e*c*f-e*o*d-s*h*f+n*h*d+s*o*a-n*c*a)+u*(-i*o*a-e*l*f+e*o*p+i*h*f-n*h*p+n*l*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],h=t[4],o=t[5],l=t[6],c=t[7],a=t[8],f=t[9],p=t[10],d=t[11],m=t[12],x=t[13],g=t[14],u=t[15],y=f*g*c-x*p*c+x*l*d-o*g*d-f*l*u+o*p*u,_=m*p*c-a*g*c-m*l*d+h*g*d+a*l*u-h*p*u,M=a*x*c-m*f*c+m*o*d-h*x*d-a*o*u+h*f*u,b=m*f*l-a*x*l-m*o*p+h*x*p+a*o*g-h*f*g,w=e*y+n*_+i*M+s*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/w;return t[0]=y*v,t[1]=(x*p*s-f*g*s-x*i*d+n*g*d+f*i*u-n*p*u)*v,t[2]=(o*g*s-x*l*s+x*i*c-n*g*c-o*i*u+n*l*u)*v,t[3]=(f*l*s-o*p*s-f*i*c+n*p*c+o*i*d-n*l*d)*v,t[4]=_*v,t[5]=(a*g*s-m*p*s+m*i*d-e*g*d-a*i*u+e*p*u)*v,t[6]=(m*l*s-h*g*s-m*i*c+e*g*c+h*i*u-e*l*u)*v,t[7]=(h*p*s-a*l*s+a*i*c-e*p*c-h*i*d+e*l*d)*v,t[8]=M*v,t[9]=(m*f*s-a*x*s-m*n*d+e*x*d+a*n*u-e*f*u)*v,t[10]=(h*x*s-m*o*s+m*n*c-e*x*c-h*n*u+e*o*u)*v,t[11]=(a*o*s-h*f*s-a*n*c+e*f*c+h*n*d-e*o*d)*v,t[12]=b*v,t[13]=(a*x*i-m*f*i+m*n*p-e*x*p-a*n*g+e*f*g)*v,t[14]=(m*o*i-h*x*i-m*n*l+e*x*l+h*n*g-e*o*g)*v,t[15]=(h*f*i-a*o*i+a*n*l-e*f*l-h*n*p+e*o*p)*v,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,h=t.x,o=t.y,l=t.z,c=s*h,a=s*o;return this.set(c*h+n,c*o-i*l,c*l+i*o,0,c*o+i*l,a*o+n,a*l-i*h,0,c*l-i*o,a*l+i*h,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,h){return this.set(1,n,s,0,t,1,h,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,h=e._y,o=e._z,l=e._w,c=s+s,a=h+h,f=o+o,p=s*c,d=s*a,m=s*f,x=h*a,g=h*f,u=o*f,y=l*c,_=l*a,M=l*f,b=n.x,w=n.y,v=n.z;return i[0]=(1-(x+u))*b,i[1]=(d+M)*b,i[2]=(m-_)*b,i[3]=0,i[4]=(d-M)*w,i[5]=(1-(p+u))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(m+_)*v,i[9]=(g-y)*v,i[10]=(1-(p+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=cn.set(i[0],i[1],i[2]).length(),h=cn.set(i[4],i[5],i[6]).length(),o=cn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Yt.copy(this);let c=1/s,a=1/h,f=1/o;return Yt.elements[0]*=c,Yt.elements[1]*=c,Yt.elements[2]*=c,Yt.elements[4]*=a,Yt.elements[5]*=a,Yt.elements[6]*=a,Yt.elements[8]*=f,Yt.elements[9]*=f,Yt.elements[10]*=f,e.setFromRotationMatrix(Yt),n.x=s,n.y=h,n.z=o,this}makePerspective(t,e,n,i,s,h,o=Nn,l=!1){let c=this.elements,a=2*s/(e-t),f=2*s/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i),m,x;if(l)m=s/(h-s),x=h*s/(h-s);else if(o===Nn)m=-(h+s)/(h-s),x=-2*h*s/(h-s);else if(o===ir)m=-h/(h-s),x=-h*s/(h-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=a,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,h,o=Nn,l=!1){let c=this.elements,a=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i),m,x;if(l)m=1/(h-s),x=h/(h-s);else if(o===Nn)m=-2/(h-s),x=-(h+s)/(h-s);else if(o===ir)m=-1/(h-s),x=-s/(h-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=a,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cn=new F,Yt=new _t,ka=new F(0,0,0),Fa=new F(1,1,1),Se=new F,yi=new F,zt=new F,Ao=new _t,Ro=new ue,Be=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],h=i[4],o=i[8],l=i[1],c=i[5],a=i[9],f=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-a,d),this._z=Math.atan2(-h,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-h,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-h,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-a,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-a,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ao.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ao,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ro.setFromEuler(this),this.setFromQuaternion(Ro,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Be.DEFAULT_ORDER="XYZ";Fi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Oa=0,Co=new F,ln=new ue,ae=new _t,_i=new F,In=new F,Ba=new F,Va=new ue,Po=new F(1,0,0),Io=new F(0,1,0),Lo=new F(0,0,1),Do={type:"added"},Ha={type:"removed"},hn={type:"childadded",child:null},Ls={type:"childremoved",child:null},fe=class r extends ke{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oa++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new Be,n=new ue,i=new F(1,1,1);function s(){n.setFromEuler(e,!1)}function h(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new st}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ln.setFromAxisAngle(t,e),this.quaternion.multiply(ln),this}rotateOnWorldAxis(t,e){return ln.setFromAxisAngle(t,e),this.quaternion.premultiply(ln),this}rotateX(t){return this.rotateOnAxis(Po,t)}rotateY(t){return this.rotateOnAxis(Io,t)}rotateZ(t){return this.rotateOnAxis(Lo,t)}translateOnAxis(t,e){return Co.copy(t).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Po,t)}translateY(t){return this.translateOnAxis(Io,t)}translateZ(t){return this.translateOnAxis(Lo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ae.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_i.copy(t):_i.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),In.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ae.lookAt(In,_i,this.up):ae.lookAt(_i,In,this.up),this.quaternion.setFromRotationMatrix(ae),i&&(ae.extractRotation(i.matrixWorld),ln.setFromRotationMatrix(ae),this.quaternion.premultiply(ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Do),hn.child=t,this.dispatchEvent(hn),hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ha),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ae.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ae.multiply(t.parent.matrixWorld)),t.applyMatrix4(ae),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Do),hn.child=t,this.dispatchEvent(hn),hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let h=this.children[n].getObjectByProperty(t,e);if(h!==void 0)return h}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,h=i.length;s<h;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(In,t,Ba),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(In,Va,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,h=i.length;s<h;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,a=l.length;c<a;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=h(t.geometries),l=h(t.materials),c=h(t.textures),a=h(t.images),f=h(t.shapes),p=h(t.skeletons),d=h(t.animations),m=h(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),a.length>0&&(n.images=a),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function h(o){let l=[];for(let c in o){let a=o[c];delete a.metadata,l.push(a)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};fe.DEFAULT_UP=new F(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;jt=new F,ce=new F,Ds=new F,le=new F,un=new F,fn=new F,zo=new F,zs=new F,Us=new F,Ns=new F,ks=new gn,Fs=new gn,Os=new gn,Te=class r{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),jt.subVectors(t,e),i.cross(jt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){jt.subVectors(i,e),ce.subVectors(n,e),Ds.subVectors(t,e);let h=jt.dot(jt),o=jt.dot(ce),l=jt.dot(Ds),c=ce.dot(ce),a=ce.dot(Ds),f=h*c-o*o;if(f===0)return s.set(0,0,0),null;let p=1/f,d=(c*l-o*a)*p,m=(h*a-o*l)*p;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,le)===null?!1:le.x>=0&&le.y>=0&&le.x+le.y<=1}static getInterpolation(t,e,n,i,s,h,o,l){return this.getBarycoord(t,e,n,i,le)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,le.x),l.addScaledVector(h,le.y),l.addScaledVector(o,le.z),l)}static getInterpolatedAttribute(t,e,n,i,s,h){return ks.setScalar(0),Fs.setScalar(0),Os.setScalar(0),ks.fromBufferAttribute(t,e),Fs.fromBufferAttribute(t,n),Os.fromBufferAttribute(t,i),h.setScalar(0),h.addScaledVector(ks,s.x),h.addScaledVector(Fs,s.y),h.addScaledVector(Os,s.z),h}static isFrontFacing(t,e,n,i){return jt.subVectors(n,e),ce.subVectors(t,e),jt.cross(ce).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jt.subVectors(this.c,this.b),ce.subVectors(this.a,this.b),jt.cross(ce).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,h,o;un.subVectors(i,n),fn.subVectors(s,n),zs.subVectors(t,n);let l=un.dot(zs),c=fn.dot(zs);if(l<=0&&c<=0)return e.copy(n);Us.subVectors(t,i);let a=un.dot(Us),f=fn.dot(Us);if(a>=0&&f<=a)return e.copy(i);let p=l*f-a*c;if(p<=0&&l>=0&&a<=0)return h=l/(l-a),e.copy(n).addScaledVector(un,h);Ns.subVectors(t,s);let d=un.dot(Ns),m=fn.dot(Ns);if(m>=0&&d<=m)return e.copy(s);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(fn,o);let g=a*m-d*f;if(g<=0&&f-a>=0&&d-m>=0)return zo.subVectors(s,i),o=(f-a)/(f-a+(d-m)),e.copy(i).addScaledVector(zo,o);let u=1/(g+x+p);return h=x*u,o=p*u,e.copy(n).addScaledVector(un,h).addScaledVector(fn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},we={h:0,s:0,l:0},bi={h:0,s:0,l:0};gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ht.workingColorSpace){if(t=La(t,1),e=ct(e,0,1),n=ct(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,h=2*n-s;this.r=Bs(h,s,t+1/3),this.g=Bs(h,s,t),this.b=Bs(h,s,t-1/3)}return Ht.colorSpaceToWorking(this,i),this}setStyle(t,e=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,h=i[1],o=i[2];switch(h){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],h=s.length;if(h===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(h===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gt){let n=jo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=he(t.r),this.g=he(t.g),this.b=he(t.b),this}copyLinearToSRGB(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gt){return Ht.workingToColorSpace(Et.copy(this),t),Math.round(ct(Et.r*255,0,255))*65536+Math.round(ct(Et.g*255,0,255))*256+Math.round(ct(Et.b*255,0,255))}getHexString(t=Gt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.workingToColorSpace(Et.copy(this),e);let n=Et.r,i=Et.g,s=Et.b,h=Math.max(n,i,s),o=Math.min(n,i,s),l,c,a=(o+h)/2;if(o===h)l=0,c=0;else{let f=h-o;switch(c=a<=.5?f/(h+o):f/(2-h-o),h){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=a,t}getRGB(t,e=Ht.workingColorSpace){return Ht.workingToColorSpace(Et.copy(this),e),t.r=Et.r,t.g=Et.g,t.b=Et.b,t}getStyle(t=Gt){Ht.workingToColorSpace(Et.copy(this),t);let e=Et.r,n=Et.g,i=Et.b;return t!==Gt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(we),this.setHSL(we.h+t,we.s+e,we.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(we),t.getHSL(bi);let n=vs(we.h,bi.h,e),i=vs(we.s,bi.s,e),s=vs(we.l,bi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new gt;gt.NAMES=jo;Ga=0,On=class extends ke{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=Gs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xs,this.blendDst=qs,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=er,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ne,this.stencilZFail=Ne,this.stencilZPass=Ne,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xs&&(n.blendSrc=this.blendSrc),this.blendDst!==qs&&(n.blendDst=this.blendDst),this.blendEquation!==Ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==kn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==er&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ne&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ne&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ne&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let h=[];for(let o in s){let l=s[o];delete l.metadata,h.push(l)}return h}if(e){let s=i(t.textures),h=i(t.images);s.length>0&&(n.textures=s),h.length>0&&(n.images=h)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oi=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.combine=mr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yt=new F,Mi=new St,Wa=0,Lt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wa++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nr,this.updateRanges=[],this.gpuType=xr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mi.fromBufferAttribute(this,e),Mi.applyMatrix3(t),this.setXY(e,Mi.x,Mi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyMatrix3(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyMatrix4(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyNormalMatrix(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.transformDirection(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=It(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array),i=It(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array),i=It(i,this.array),s=It(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nr&&(t.usage=this.usage),t}},Bi=class extends Lt{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Vi=class extends Lt{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Ee=class extends Lt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xa=0,Vt=new _t,Vs=new fe,dn=new F,Ut=new $t,Ln=new $t,vt=new F,Ve=class r extends ke{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xa++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yo(t)?Vi:Bi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vt.makeRotationFromQuaternion(t),this.applyMatrix4(Vt),this}rotateX(t){return Vt.makeRotationX(t),this.applyMatrix4(Vt),this}rotateY(t){return Vt.makeRotationY(t),this.applyMatrix4(Vt),this}rotateZ(t){return Vt.makeRotationZ(t),this.applyMatrix4(Vt),this}translate(t,e,n){return Vt.makeTranslation(t,e,n),this.applyMatrix4(Vt),this}scale(t,e,n){return Vt.makeScale(t,e,n),this.applyMatrix4(Vt),this}lookAt(t){return Vs.lookAt(t),Vs.updateMatrix(),this.applyMatrix4(Vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dn).negate(),this.translate(dn.x,dn.y,dn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let h=t[i];n.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ut.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(t),e)for(let s=0,h=e.length;s<h;s++){let o=e[s];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ut.min,Ln.min),Ut.expandByPoint(vt),vt.addVectors(Ut.max,Ln.max),Ut.expandByPoint(vt)):(Ut.expandByPoint(Ln.min),Ut.expandByPoint(Ln.max))}Ut.getCenter(n);let i=0;for(let s=0,h=t.count;s<h;s++)vt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(vt));if(e)for(let s=0,h=e.length;s<h;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,a=o.count;c<a;c++)vt.fromBufferAttribute(o,c),l&&(dn.fromBufferAttribute(t,c),vt.add(dn)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let h=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<n.count;S++)o[S]=new F,l[S]=new F;let c=new F,a=new F,f=new F,p=new St,d=new St,m=new St,x=new F,g=new F;function u(S,T,C){c.fromBufferAttribute(n,S),a.fromBufferAttribute(n,T),f.fromBufferAttribute(n,C),p.fromBufferAttribute(s,S),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,C),a.sub(c),f.sub(c),d.sub(p),m.sub(p);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(x.copy(a).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(E),g.copy(f).multiplyScalar(d.x).addScaledVector(a,-m.x).multiplyScalar(E),o[S].add(x),o[T].add(x),o[C].add(x),l[S].add(g),l[T].add(g),l[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,T=y.length;S<T;++S){let C=y[S],E=C.start,R=C.count;for(let A=E,L=E+R;A<L;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let _=new F,M=new F,b=new F,w=new F;function v(S){b.fromBufferAttribute(i,S),w.copy(b);let T=o[S];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),M.crossVectors(w,T);let E=M.dot(l[S])<0?-1:1;h.setXYZW(S,_.x,_.y,_.z,E)}for(let S=0,T=y.length;S<T;++S){let C=y[S],E=C.start,R=C.count;for(let A=E,L=E+R;A<L;A+=3)v(t.getX(A+0)),v(t.getX(A+1)),v(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new F,s=new F,h=new F,o=new F,l=new F,c=new F,a=new F,f=new F;if(t)for(let p=0,d=t.count;p<d;p+=3){let m=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),h.fromBufferAttribute(e,g),a.subVectors(h,s),f.subVectors(i,s),a.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(a),l.add(a),c.add(a),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),h.fromBufferAttribute(e,p+2),a.subVectors(h,s),f.subVectors(i,s),a.cross(f),n.setXYZ(p+0,a.x,a.y,a.z),n.setXYZ(p+1,a.x,a.y,a.z),n.setXYZ(p+2,a.x,a.y,a.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vt.fromBufferAttribute(t,e),vt.normalize(),t.setXYZ(e,vt.x,vt.y,vt.z)}toNonIndexed(){function t(o,l){let c=o.array,a=o.itemSize,f=o.normalized,p=new c.constructor(l.length*a),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*a;for(let u=0;u<a;u++)p[m++]=c[d++]}return new Lt(p,a,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let a=0,f=c.length;a<f;a++){let p=c[a],d=t(p,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let h=this.groups;for(let o=0,l=h.length;o<l;o++){let c=h[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],a=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];a.push(d.toJSON(t.data))}a.length>0&&(i[l]=a,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let a=i[c];this.setAttribute(c,a.clone(e))}let s=t.morphAttributes;for(let c in s){let a=[],f=s[c];for(let p=0,d=f.length;p<d;p++)a.push(f[p].clone(e));this.morphAttributes[c]=a}this.morphTargetsRelative=t.morphTargetsRelative;let h=t.groups;for(let c=0,a=h.length;c<a;c++){let f=h[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uo=new _t,Ue=new ki,vi=new Oe,No=new F,Si=new F,wi=new F,Ti=new F,Hs=new F,Ei=new F,ko=new F,Ai=new F,Ae=class extends fe{constructor(t=new Ve,e=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,h=i.length;s<h;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,h=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Ei.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let a=o[l],f=s[l];a!==0&&(Hs.fromBufferAttribute(f,t),h?Ei.addScaledVector(Hs,a):Ei.addScaledVector(Hs.sub(e),a))}e.add(Ei)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vi.copy(n.boundingSphere),vi.applyMatrix4(s),Ue.copy(t.ray).recast(t.near),!(vi.containsPoint(Ue.origin)===!1&&(Ue.intersectSphere(vi,No)===null||Ue.origin.distanceToSquared(No)>(t.far-t.near)**2))&&(Uo.copy(s).invert(),Ue.copy(t.ray).applyMatrix4(Uo),!(n.boundingBox!==null&&Ue.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ue)))}_computeIntersections(t,e,n){let i,s=this.geometry,h=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,a=s.attributes.uv1,f=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(h))for(let m=0,x=p.length;m<x;m++){let g=p[m],u=h[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,b=_;M<b;M+=3){let w=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);i=Ri(this,u,t,n,c,a,f,w,v,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,u=x;g<u;g+=3){let y=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);i=Ri(this,h,t,n,c,a,f,y,_,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(h))for(let m=0,x=p.length;m<x;m++){let g=p[m],u=h[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,b=_;M<b;M+=3){let w=M,v=M+1,S=M+2;i=Ri(this,u,t,n,c,a,f,w,v,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,u=x;g<u;g+=3){let y=g,_=g+1,M=g+2;i=Ri(this,h,t,n,c,a,f,y,_,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};Bn=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hi=class extends Fe{constructor(t=null,e=1,n=1,i,s,h,o,l,c=Zs,a=Zs,f,p){super(null,h,o,l,c,a,i,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vn=class extends Lt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pn=new _t,Fo=new _t,Ci=[],Oo=new $t,Ya=new _t,Dn=new Ae,zn=new Oe,xn=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ya)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $t),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pn),Oo.copy(t.boundingBox).applyMatrix4(pn),this.boundingBox.union(Oo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pn),zn.copy(t.boundingSphere).applyMatrix4(pn),this.boundingSphere.union(zn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,h=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[h+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Dn.geometry=this.geometry,Dn.material=this.material,Dn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zn.copy(this.boundingSphere),zn.applyMatrix4(n),t.ray.intersectsSphere(zn)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,pn),Fo.multiplyMatrices(n,pn),Dn.matrixWorld=Fo,Dn.raycast(t,Ci);for(let h=0,o=Ci.length;h<o;h++){let l=Ci[h];l.instanceId=s,l.object=this,e.push(l)}Ci.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(i*this.count),i,this.count,Xo,xr));let s=this.morphTexture.source.data.data,h=0;for(let c=0;c<n.length;c++)h+=n[c];let o=this.geometry.morphTargetsRelative?1:1-h,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hn=class extends On{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.combine=mr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};He=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let h;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}h=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}h=n,n=0;break e}break n}for(;n<h;){let o=n+h>>>1;t<e[o]?h=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let h=0;h!==i;++h)e[h]=n[s+h];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gi=class extends He{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Js,endingEnd:Js}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,h=t+1,o=i[s],l=i[h];if(o===void 0)switch(this.getSettings_().endingStart){case Ks:s=t,o=2*e-n;break;case $s:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ks:h=t,l=2*n-e;break;case $s:h=1,l=n+i[1]-i[0];break;default:h=t-1,l=e}let c=(n-e)*.5,a=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*a,this._offsetNext=h*a}interpolate_(t,e,n,i){let s=this.resultBuffer,h=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,a=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,u=-p*g+2*p*x-p*m,y=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,M=d*g-d*x;for(let b=0;b!==o;++b)s[b]=u*h[a+b]+y*h[c+b]+_*h[l+b]+M*h[f+b];return s}},Wi=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,h=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,a=(n-e)/(i-e),f=1-a;for(let p=0;p!==o;++p)s[p]=h[c+p]*f+h[l+p]*a;return s}},Xi=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Nt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pi(e,this.TimeBufferType),this.values=Pi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pi(t.times,Array),values:Pi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fn:e=this.InterpolantFactoryMethodDiscrete;break;case zi:e=this.InterpolantFactoryMethodLinear;break;case Ii:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fn;case this.InterpolantFactoryMethodLinear:return zi;case this.InterpolantFactoryMethodSmooth:return Ii}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,h=i-1;for(;s!==i&&n[s]<t;)++s;for(;h!==-1&&n[h]>e;)--h;if(++h,s!==0||h!==i){s>=h&&(h=Math.max(h,1),s=h-1);let o=this.getValueSize();this.times=n.slice(s,h),this.values=this.values.slice(s*o,h*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let h=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(h!==null&&h>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,h),t=!1;break}h=l}if(i!==void 0&&ja(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ii,s=t.length-1,h=1;for(let o=1;o<s;++o){let l=!1,c=t[o],a=t[o+1];if(c!==a&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,p=f-n,d=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[p+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==h){t[h]=t[o];let f=o*n,p=h*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++h}}if(s>0){t[h]=t[s];for(let o=s*n,l=h*n,c=0;c!==n;++c)e[l+c]=e[o+c];++h}return h!==t.length?(this.times=t.slice(0,h),this.values=e.slice(0,h*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Nt.prototype.ValueTypeName="";Nt.prototype.TimeBufferType=Float32Array;Nt.prototype.ValueBufferType=Float32Array;Nt.prototype.DefaultInterpolation=zi;Re=class extends Nt{constructor(t,e,n){super(t,e,n)}};Re.prototype.ValueTypeName="bool";Re.prototype.ValueBufferType=Array;Re.prototype.DefaultInterpolation=Fn;Re.prototype.InterpolantFactoryMethodLinear=void 0;Re.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Nt{constructor(t,e,n,i){super(t,e,n,i)}};qi.prototype.ValueTypeName="color";Yi=class extends Nt{constructor(t,e,n,i){super(t,e,n,i)}};Yi.prototype.ValueTypeName="number";ji=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,h=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let a=c+o;c!==a;c+=4)ue.slerpFlat(s,0,h,c-o,h,c,l);return s}},Gn=class extends Nt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ji(this.times,this.values,this.getValueSize(),t)}};Gn.prototype.ValueTypeName="quaternion";Gn.prototype.InterpolantFactoryMethodSmooth=void 0;Ce=class extends Nt{constructor(t,e,n){super(t,e,n)}};Ce.prototype.ValueTypeName="string";Ce.prototype.ValueBufferType=Array;Ce.prototype.DefaultInterpolation=Fn;Ce.prototype.InterpolantFactoryMethodLinear=void 0;Ce.prototype.InterpolantFactoryMethodSmooth=void 0;Zi=class extends Nt{constructor(t,e,n,i){super(t,e,n,i)}};Zi.prototype.ValueTypeName="vector";Ji=class{constructor(t,e,n){let i=this,s=!1,h=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(a){o++,s===!1&&i.onStart!==void 0&&i.onStart(a,h,o),s=!0},this.itemEnd=function(a){h++,i.onProgress!==void 0&&i.onProgress(a,h,o),h===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(a){i.onError!==void 0&&i.onError(a)},this.resolveURL=function(a){return l?l(a):a},this.setURLModifier=function(a){return l=a,this},this.addHandler=function(a,f){return c.push(a,f),this},this.removeHandler=function(a){let f=c.indexOf(a);return f!==-1&&c.splice(f,2),this},this.getHandler=function(a){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(a))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jo=new Ji,Ki=class{constructor(t){this.manager=t!==void 0?t:Jo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";_r="\\[\\]\\.:\\/",Za=new RegExp("["+_r+"]","g"),br="[^"+_r+"]",Ja="[^"+_r.replace("\\.","")+"]",Ka=/((?:WC+[\/:])*)/.source.replace("WC",br),$a=/(WCOD+)?/.source.replace("WCOD",Ja),Qa=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",br),tc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",br),ec=new RegExp("^"+Ka+$a+Qa+tc+"$"),nc=["material","materials","bones","map"],or=class{constructor(t,e,n){let i=n||mt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mt=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Za,"")}static parseTrackName(t){let e=ec.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);nc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let h=0;h<s.length;h++){let o=s[h];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===c){c=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let h=t[i];if(h===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=h,this.propertyIndex=s}else h.fromArray!==void 0&&h.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=h):Array.isArray(h)?(l=this.BindingType.EntireArray,this.resolvedProperty=h):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=or;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Lf=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var ic,sc,rc,oc,ac,cc,lc,hc,uc,fc,dc,pc,mc,gc,xc,yc,_c,bc,Mc,vc,Sc,wc,Tc,Ec,Ac,Rc,Cc,Pc,Ic,Lc,Dc,zc,Uc,Nc,kc,Fc,Oc,Bc,Vc,Hc,Gc,Wc,Xc,qc,Yc,jc,Zc,Jc,Kc,$c,Qc,tl,el,nl,il,sl,rl,ol,al,cl,ll,hl,ul,fl,dl,pl,ml,gl,xl,yl,_l,bl,Ml,vl,Sl,wl,Tl,El,Al,Rl,Cl,Pl,Il,Ll,Dl,zl,Ul,Nl,kl,Fl,Ol,Bl,Vl,Hl,Gl,Wl,Xl,ql,Yl,jl,Zl,Jl,Kl,$l,Ql,th,eh,nh,ih,sh,rh,oh,ah,ch,lh,hh,uh,fh,dh,ph,mh,gh,xh,yh,_h,bh,Mh,vh,Sh,wh,Th,Eh,Ah,Rh,Ch,Ph,Ih,Lh,Dh,zh,Uh,at,Z,Ko,Ge,yn,Fx,Ox,Bx,Vx,Hx,vr=Lr(()=>{Mr();Mr();ic=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sc=`#ifdef USE_ALPHAHASH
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
#endif`,rc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ac=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lc=`#ifdef USE_AOMAP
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
#endif`,hc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uc=`#ifdef USE_BATCHING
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
#endif`,fc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gc=`#ifdef USE_IRIDESCENCE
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
#endif`,xc=`#ifdef USE_BUMPMAP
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
#endif`,yc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_c=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ec=`#define PI 3.141592653589793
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
} // validated`,Ac=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rc=`vec3 transformedNormal = objectNormal;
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
#endif`,Cc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ic=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dc="gl_FragColor = linearToOutputTexel( gl_FragColor );",zc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uc=`#ifdef USE_ENVMAP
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
#endif`,Nc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kc=`#ifdef USE_ENVMAP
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
#endif`,Fc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oc=`#ifdef USE_ENVMAP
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
#endif`,Bc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wc=`#ifdef USE_GRADIENTMAP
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
}`,Xc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jc=`uniform bool receiveShadow;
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
#endif`,Zc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$c=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tl=`PhysicalMaterial material;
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
#endif`,el=`struct PhysicalMaterial {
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
}`,nl=`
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
#endif`,il=`#if defined( RE_IndirectDiffuse )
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
#endif`,sl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ol=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,al=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ll=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ul=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fl=`#if defined( USE_POINTS_UV )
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
#endif`,dl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ml=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yl=`#ifdef USE_MORPHTARGETS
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
#endif`,_l=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ml=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tl=`#ifdef USE_NORMALMAP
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
#endif`,El=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Al=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Il=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ll=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ul=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ol=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vl=`float getShadowMask() {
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
}`,Hl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gl=`#ifdef USE_SKINNING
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
#endif`,Wl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xl=`#ifdef USE_SKINNING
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
#endif`,ql=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jl=`#ifdef USE_TRANSMISSION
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
#endif`,Kl=`#ifdef USE_TRANSMISSION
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
#endif`,$l=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ql=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,th=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ih=`uniform sampler2D t2D;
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
}`,sh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ah=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ch=`#include <common>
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
}`,lh=`#if DEPTH_PACKING == 3200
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
}`,hh=`#define DISTANCE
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
}`,uh=`#define DISTANCE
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
}`,fh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ph=`uniform float scale;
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
}`,mh=`uniform vec3 diffuse;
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
}`,gh=`#include <common>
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
}`,xh=`uniform vec3 diffuse;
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
}`,yh=`#define LAMBERT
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
}`,_h=`#define LAMBERT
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
}`,bh=`#define MATCAP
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
}`,Mh=`#define MATCAP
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
}`,vh=`#define NORMAL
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
}`,Sh=`#define NORMAL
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
}`,wh=`#define PHONG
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
}`,Th=`#define PHONG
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
}`,Eh=`#define STANDARD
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
}`,Ah=`#define STANDARD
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
}`,Rh=`#define TOON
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
}`,Ch=`#define TOON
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
}`,Ph=`uniform float size;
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
}`,Ih=`uniform vec3 diffuse;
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
}`,Lh=`#include <common>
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
}`,Dh=`uniform vec3 color;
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
}`,zh=`uniform float rotation;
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
}`,Uh=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:ic,alphahash_pars_fragment:sc,alphamap_fragment:rc,alphamap_pars_fragment:oc,alphatest_fragment:ac,alphatest_pars_fragment:cc,aomap_fragment:lc,aomap_pars_fragment:hc,batching_pars_vertex:uc,batching_vertex:fc,begin_vertex:dc,beginnormal_vertex:pc,bsdfs:mc,iridescence_fragment:gc,bumpmap_pars_fragment:xc,clipping_planes_fragment:yc,clipping_planes_pars_fragment:_c,clipping_planes_pars_vertex:bc,clipping_planes_vertex:Mc,color_fragment:vc,color_pars_fragment:Sc,color_pars_vertex:wc,color_vertex:Tc,common:Ec,cube_uv_reflection_fragment:Ac,defaultnormal_vertex:Rc,displacementmap_pars_vertex:Cc,displacementmap_vertex:Pc,emissivemap_fragment:Ic,emissivemap_pars_fragment:Lc,colorspace_fragment:Dc,colorspace_pars_fragment:zc,envmap_fragment:Uc,envmap_common_pars_fragment:Nc,envmap_pars_fragment:kc,envmap_pars_vertex:Fc,envmap_physical_pars_fragment:Zc,envmap_vertex:Oc,fog_vertex:Bc,fog_pars_vertex:Vc,fog_fragment:Hc,fog_pars_fragment:Gc,gradientmap_pars_fragment:Wc,lightmap_pars_fragment:Xc,lights_lambert_fragment:qc,lights_lambert_pars_fragment:Yc,lights_pars_begin:jc,lights_toon_fragment:Jc,lights_toon_pars_fragment:Kc,lights_phong_fragment:$c,lights_phong_pars_fragment:Qc,lights_physical_fragment:tl,lights_physical_pars_fragment:el,lights_fragment_begin:nl,lights_fragment_maps:il,lights_fragment_end:sl,logdepthbuf_fragment:rl,logdepthbuf_pars_fragment:ol,logdepthbuf_pars_vertex:al,logdepthbuf_vertex:cl,map_fragment:ll,map_pars_fragment:hl,map_particle_fragment:ul,map_particle_pars_fragment:fl,metalnessmap_fragment:dl,metalnessmap_pars_fragment:pl,morphinstance_vertex:ml,morphcolor_vertex:gl,morphnormal_vertex:xl,morphtarget_pars_vertex:yl,morphtarget_vertex:_l,normal_fragment_begin:bl,normal_fragment_maps:Ml,normal_pars_fragment:vl,normal_pars_vertex:Sl,normal_vertex:wl,normalmap_pars_fragment:Tl,clearcoat_normal_fragment_begin:El,clearcoat_normal_fragment_maps:Al,clearcoat_pars_fragment:Rl,iridescence_pars_fragment:Cl,opaque_fragment:Pl,packing:Il,premultiplied_alpha_fragment:Ll,project_vertex:Dl,dithering_fragment:zl,dithering_pars_fragment:Ul,roughnessmap_fragment:Nl,roughnessmap_pars_fragment:kl,shadowmap_pars_fragment:Fl,shadowmap_pars_vertex:Ol,shadowmap_vertex:Bl,shadowmask_pars_fragment:Vl,skinbase_vertex:Hl,skinning_pars_vertex:Gl,skinning_vertex:Wl,skinnormal_vertex:Xl,specularmap_fragment:ql,specularmap_pars_fragment:Yl,tonemapping_fragment:jl,tonemapping_pars_fragment:Zl,transmission_fragment:Jl,transmission_pars_fragment:Kl,uv_pars_fragment:$l,uv_pars_vertex:Ql,uv_vertex:th,worldpos_vertex:eh,background_vert:nh,background_frag:ih,backgroundCube_vert:sh,backgroundCube_frag:rh,cube_vert:oh,cube_frag:ah,depth_vert:ch,depth_frag:lh,distanceRGBA_vert:hh,distanceRGBA_frag:uh,equirect_vert:fh,equirect_frag:dh,linedashed_vert:ph,linedashed_frag:mh,meshbasic_vert:gh,meshbasic_frag:xh,meshlambert_vert:yh,meshlambert_frag:_h,meshmatcap_vert:bh,meshmatcap_frag:Mh,meshnormal_vert:vh,meshnormal_frag:Sh,meshphong_vert:wh,meshphong_frag:Th,meshphysical_vert:Eh,meshphysical_frag:Ah,meshtoon_vert:Rh,meshtoon_frag:Ch,points_vert:Ph,points_frag:Ih,shadow_vert:Lh,shadow_frag:Dh,sprite_vert:zh,sprite_frag:Uh},Z={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ko={basic:{uniforms:Rt([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Rt([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new gt(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Rt([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Rt([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Rt([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new gt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Rt([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Rt([Z.points,Z.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Rt([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Rt([Z.common,Z.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Rt([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Rt([Z.sprite,Z.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Rt([Z.common,Z.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Rt([Z.lights,Z.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ko.physical={uniforms:Rt([Ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};Ge=(1+Math.sqrt(5))/2,yn=1/Ge,Fx=[new F(-Ge,yn,0),new F(Ge,yn,0),new F(-yn,0,Ge),new F(yn,0,Ge),new F(0,Ge,-yn),new F(0,Ge,yn),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ox=new Float32Array(16),Bx=new Float32Array(9),Vx=new Float32Array(4),Hx={[cr]:lr,[hr]:dr,[ur]:pr,[kn]:fr,[lr]:cr,[dr]:hr,[pr]:ur,[fr]:kn}});function We(r,t,e){let n=r.length-1;return r.map((i,s)=>{if(s===0||s===n)return t[s];let h=0,o=0,l=(a,f,p)=>{let d=p*Math.max(0,1-((f-i.length)/e)**2)**3;o+=d,h+=(a-t[s])*d},c=a=>{let f=(r[Math.min(n,a+1)].length-r[Math.max(0,a-1)].length)/2;l(t[a],r[a].length,f),i.length<e&&l(2*t[0]-t[a],-r[a].length,f),r[n].length-i.length<e&&l(2*t[n]-t[a],2*r[n].length-r[a].length,f)};for(let a=s;a>=0&&i.length-r[a].length<e;a--)c(a);for(let a=s+1;a<=n&&r[a].length-i.length<e;a++)c(a);return o?t[s]+h/o:t[s]})}function Dr(r,t,e,n){let i=ut(e,r),s=f=>(f.z-i.point.z)*Math.cos(i.angle)-(f.x-i.point.x)*Math.sin(i.angle),h=Math.sign(Math.abs(s(e))<.01&&n?s(n):s(e))||1,o=Q(r,h)+.7,l,c=0,a=0;for(let f=0;f<t.length;f++){let p=t[f],d=t[f-1],m=p.x-h*o*Math.sin(p.angle),x=p.z+h*o*Math.cos(p.angle);if(f){let g=m-c,u=x-a,y=Math.hypot(g,u),_=O(((e.x-c)*g+(e.z-a)*u)/(y*y||1)),M={x:N(c,m,_),z:N(a,x,_)},b=X(e,M);y>.001&&(!l||b<l.gap)&&(l={...M,road:r,side:h,width:o,gap:b,at:N(d.length,p.length,_),angle:Math.atan2(u,g),slope:(p.y-d.y)/y,y:N(d.y,p.y,_)+.18,bridge:r.base==="bridge"||!!d.bridge||!!p.bridge})}c=m,a=x}return l}function Zn(r,t,e){if(r.kind==="stop"&&!r.attached)return;let n=ss(r,t);if(!n)return;let i=r.kind==="stop",s=i?r.w/2:Math.min(2.6,r.w*.14),h=n.at,o=t.get(n.road).at(-1).length;if(!(i&&(n.gap>4||Math.cos(r.angle-n.angle)*n.side>-.97))&&!(h<s||o-h<s)&&!e.some(l=>!l.continuation&&l.links.some(c=>c.route===n.road&&Math.abs(c.at-h)<l.radius+s+3)))return n}var bn=.035;function Jn(r,t,e,n,i){let s=t.x+Math.cos(t.angle)*n-Math.sin(t.angle)*i,h=t.z+Math.sin(t.angle)*n+Math.cos(t.angle)*i,o=G(r,s,h)+.085;if(!e)return o;let l=Math.max(0,Math.abs(n)-Math.min(2.6,t.w*.14)),c=Math.hypot(e.gap+t.d/2-i,l),a=e.y+bn-e.side*n*e.slope;return Math.max(o,a-.08*c)}function ss(r,t){let e=r.x-Math.sin(r.angle)*r.d/2,n=r.z+Math.cos(r.angle)*r.d/2,i=r.attached??r.source,s;for(let[h,o]of t){if(h.kind!=="road"||i&&i!==h.id)continue;let l=Dr(h,o,{x:e,z:n});!l||l.bridge||l.side*Math.cos(r.angle-l.angle)>-.7||l.gap>(i?22:14)||(!s||s.gap>l.gap)&&(s=l)}return s}var Xe=r=>r.angle+r.side*Math.PI/2;function Kn(r,t,e,n=1.25){let i;for(let[s,h]of r){if(s.kind!=="road"||ut(t,s).d>s.w/2+14+n)continue;let o=Dr(s,h,t,e);if(!o||o.bridge||i&&o.gap>=i.gap)continue;let l=Xe(o),c=a=>(a.x-o.x)*Math.cos(l)+(a.z-o.z)*Math.sin(l);c(t)>n||o.gap>Math.max(n,o.width+.25)||c(e)<=Math.max(.15,X(e,t)*.14)||(i=o)}return i}function qe(r,t,e,n=r){let i=ge(t.points,t.kind==="bike"?1.8:2.5),s=t.accessFor&&r.objects.find(x=>x.id===t.accessFor),h=new Map;if(e&&t.stairs!=="manual")for(let x of[!1,!0]){x&&i.reverse();let g=i.find(M=>X(M,i[0])>20)??i.at(-1),u=x&&s,y=u?void 0:Kn(e,i[0],g),_=y??i[0];if(y||u){let M=u?u.angle+Math.round((Math.atan2(_.z-u.z,_.x-u.x)-u.angle)/(Math.PI/2))*Math.PI/2:Xe(y),b=Math.cos(M),w=Math.sin(M),v=Math.min(Math.max(5,t.w*1.7),X(i[0],i.at(-1))*.4),S=i.findIndex((T,C)=>C>0&&((T.x-_.x)*b+(T.z-_.z)*w>=v||C===i.length-1));if(S>0&&(i[S].x-_.x)*b+(i[S].z-_.z)*w>.15){let T=i[S],C=X(_,T),E=Math.max(2,Math.ceil(C/1.8)),R=Math.min(v,C)*.55,A=Array.from({length:E},(L,k)=>{let P=k/E,D=1-P;return{x:N(_.x,T.x,P*P)+2*P*D*b*R,z:N(_.z,T.z,P*P)+2*P*D*w*R}});i.splice(0,S,...A),y?h.set(i[0],y):i[1]={x:_.x+b*X(_,i[1]),z:_.z+w*X(_,i[1])}}}x&&i.reverse()}let o=[],l=r.settings.size/1e3;for(let x=0;x<i.length;x++){let g=i[x],u=i[Math.max(0,x-1)],y=i[Math.min(i.length-1,x+1)],_=h.get(g),M=_?Xe(_)+(x?Math.PI:0):Math.atan2(y.z-u.z,y.x-u.x),b=Math.sin(M)*t.w/2,w=Math.cos(M)*t.w/2,v=G(r,g.x,g.z),S=G(r,g.x+b,g.z-w),T=G(r,g.x-b,g.z+w),C=Math.max(.6,N(v,(S+T)/2,.35))+.18,E=x?o[x-1].length+X(i[x-1],g):0;o.push({...g,y:C,ground:v,length:E,angle:M,grade:0,steps:0,..._?{lip:_}:{}})}let c=o.at(-1).length,a=t.kind==="foot"&&t.stairs==="manual";if(!a&&c>0){let x=t.kind==="bike"?29:18,g=We(o,o.map(u=>u.y),x);for(let[u,y]of o.entries())y.y+=O(g[u]-y.y,-2.2,2.2)}let f=o[0],p=o.at(-1);for(let x of[f,p]){let g=x.lip?.y??(x===p&&s?G(["house","shop","tower"].includes(s.kind)?r:n,s.x,s.z)+(s.offset??0)+(s.kind==="station"||s.kind==="stop"?1.05:["house","shop","tower"].includes(s.kind)?.22:.63):void 0);if(g===void 0||!c)continue;let u=Math.min(c,Math.max(t.kind==="bike"?16:10,Math.abs(g-x.y)*7));for(let y of o){let _=O(Math.abs(y.length-x.length)/u),M=_*_*(3-2*_);y.y=N(g,y.y,M),x.lip&&_<1&&(y.bank=(x===f?-1:1)*x.lip.side*x.lip.slope*(1-M))}}if(a&&c>0)for(let x of o)x.y+=(t.lift??0)*x.length/(c*l);let d=0;for(let x=1;x<o.length;x++){let g=o[x-1],u=o[x],y=u.length-g.length;if(y<1e-6)continue;let _=Math.abs(u.y-g.y)*l;u.grade=100*_/(y*l),d=Math.max(d,u.grade)}let m=0;if(t.kind==="foot"&&t.stairs!=="off"){let x=g=>o[g].grade+1e-6>=(t.grade??zr);for(let g=1;g<o.length;){if(!a&&!x(g)){g++;continue}let u=Math.sign(o[g].y-o[g-1].y),y=g+1;for(;y<o.length&&(a||x(y)&&u===Math.sign(o[y].y-o[y-1].y));)y++;let _=o[y-1].length-o[g-1].length,M=Math.abs(o[y-1].y-o[g-1].y)*l;if(a||_>=8&&M>=.68)for(let b=g;b<y;b++){let w=o[b-1],v=o[b],S=Math.abs(v.y-w.y)*l,T=(v.length-w.length)*l;S<1e-5||(v.steps=Math.max(1,Math.min(Math.round(S/.17),Math.floor(T/.2))),m+=v.steps)}g=y}}return{profile:o,length:c*l,maxGrade:d,steps:m}}var Ye=r=>{let t=O(r);return t*t*(3-2*t)},rs=r=>r.kind==="rail"?.093:.185;function Ur(r,t,e){if(r.length<2)return;let n=r.length-1,i=r[n].length,s=rs(t),h=t.kind==="rail"?.58:.16,o=r.map(d=>Math.max(d.ground<.4||t.base==="bridge"?3.2:.55,d.ground+h)),l=d=>N(t.startHeight??0,t.endHeight??0,d/i)/e;if(t.base==="bridge"){for(let d of r)d.y=N(o[0],o[n],d.length/i)+l(d.length),d.bridge=!0;return}for(let d=1;d<n;d++){if(r[d].ground>=2)continue;let m=d-1;for(;d<n&&r[d].ground<2;)d++;for(let x=m+1;x<d;x++)o[x]=N(o[m],o[d],(r[x].length-r[m].length)/(r[d].length-r[m].length))}let c=t.kind==="rail"?54:32,a=We(r,o,c),f=a.slice();for(let d of[1,-1])for(let m=d===1?1:n-1;m>=0&&m<=n;m+=d){let x=Math.abs(r[m].length-r[m-d].length)*s;a[m]=Math.max(a[m],a[m-d]-x),f[m]=Math.min(f[m],f[m-d]+x)}let p=We(r,a.map((d,m)=>Math.max(r[m].ground<=0?2.4:.55,N(f[m],d,.32))),c);r.forEach((d,m)=>{d.y=p[m]+l(d.length)}),Nr(r,t)}function Nr(r,t){if(t.base==="bridge"||t.base==="solid"||t.base==="slope")return;let e=-1;for(let n of r)n.bridge=!1;for(let n=0;n<r.length;n++){let i=r[n];if(i.ground>0&&i.y-i.ground<(t.kind==="rail"?8:10))continue;let s=n,h=!1;for(;s>0&&r[s-1].y-r[s-1].ground>2.7;)s--;for(;n<r.length&&(r[n].ground<=0||r[n].y-r[n].ground>2.7);)r[n].ground<=0&&(h=!0),n++;if(!(!h&&r[n-1].length-r[s].length<27)){e>=0&&r[s].length-r[e].length<15&&(s=e);for(let o=s;o<n;o++)r[o].bridge=!0;e=n-1}}}function kr(r,t){let e=new Map;for(let n of t){let i=0,s=0;for(let{route:h,at:o}of n.links){let l=r.get(h),c=n.radius+3;e.has(h)||e.set(h,[]),e.get(h).push({node:n,at:o,run:c});let a=h.base==="bridge"?8:h.kind==="rail"?2:1;for(let f of l)Math.abs(f.length-o)<c&&(i+=f.y*a,s+=a)}s&&(n.y=i/s)}for(let n of e.values())n.sort((i,s)=>i.at-s.at);for(let n=0;n<64;n++){let i=0;for(let[s,h]of e)for(let o=1;o<h.length;o++){let l=h[o-1],c=h[o],a=Math.max(0,c.at-l.at-l.run-c.run)*rs(s)*.64,f=c.node.y-l.node.y,p=(f-O(f,-a,a))/2;i=Math.max(i,Math.abs(p)),l.node.y+=p,c.node.y-=p}if(i<1e-5)break}for(let[n,i]of e){let s=r.get(n),h=s.map(a=>a.y),o=n.kind==="rail"?82:51,l=0;for(let[a,f]of s.entries()){for(;l<i.length&&i[l].at<f.length;)l++;let p=i[l-1],d=i[l],m=p?f.length-p.at-p.run:1/0,x=d?d.at-f.length-d.run:1/0;if(m<=0||x<=0){f.y=m<x?p.node.y:d.node.y;continue}let g=(u,y)=>Ye(y/Math.max(o,Math.abs(h[a]-u.node.y)*1.6/rs(n)));if(p&&d){let u=N(p.node.y,d.node.y,Ye(m/(m+x)));f.y=N(u,h[a],g(p,m)*g(d,x))}else{let u=p??d,y=p?s.at(-1).length-p.at-p.run:d.at-d.run,_=Math.min(m,x),M=p?n.endHeight:n.startHeight;f.y=N(u.node.y,h[a],M?Math.max(g(u,_),Ye(_/y)):g(u,_))}}let c=We(s,s.map(a=>a.y),n.kind==="rail"?29:23);s.forEach((a,f)=>{a.y=c[f]}),Nr(s,n)}}function $n(r,t,e){let n={...r,heights:r.heights.slice()},i=new Float64Array(r.heights.length).fill(1/0),{min:s,nx:h,north:o,nz:l}=rt(r),c=m=>O(Math.round((m-s)/B),0,h),a=m=>O(Math.round((m-o)/B),0,l);for(let[m,x]of t){if(m.kind!=="road"&&m.kind!=="rail")continue;let g=Q(m,-1)+.7,u=Q(m,1)+.7,y=Math.max(g,u)+B*1.56;for(let _=1;_<x.length;_++){let M=x[_-1],b=x[_],w=b.x-M.x,v=b.z-M.z,S=Math.hypot(w,v);if(S)for(let T=a(M.z-y);T<=a(M.z+y);T++)for(let C=c(M.x-y);C<=c(M.x+y);C++){let E=T*(h+1)+C,R=r.heights[E];if(R<=0)continue;let A=C*B+s-M.x,L=T*B+o-M.z,k=(A*w+L*v)/S;if(k<-B*1.55||k>S+B*1.55)continue;let P=(L*w-A*v)/S,D=Math.max(0,Math.abs(P)-(P<0?g:u)),U=Math.hypot(D,k-O(k,0,S));if(U>B*1.55)continue;let I=N(M.y,b.y,O(k/S)),z=Ye((U-B*1.27)/(B*.28)),V=(b.y-M.y)/S,j=m.kind==="rail"?.46:.125,J=_===1&&k<0||_===x.length-1&&k>S,W=I+(J?0:V*(k-O(k,0,S))),Y=N(W-j,R,z);if(Y>=i[E])continue;i[E]=Y;let q=M.bridge||b.bridge||m.base==="bridge"?Math.min(R,Y):O(R,N(W-j-.14,R,z),Y);n.heights[E]=q}}}for(let[m,x]of t)if(m.kind==="road"||m.kind==="rail")for(let[g,u]of x.entries()){let y=x[Math.max(0,g-1)],_=x[Math.min(g+1,x.length-1)],M=(_.y-y.y)/(_.length-y.length||1),b=Q(m,1)+.8,w=-Q(m,-1)-.8,v=Math.ceil((b-w)/2);for(let S=0;S<=v;S++){let T=N(w,b,S/v),C=O(Math.floor((u.x-T*Math.sin(u.angle)-s)/B),0,h-1),E=O(Math.floor((u.z+T*Math.cos(u.angle)-o)/B),0,l-1);for(let R of[0,1,h+1,h+2]){let A=E*(h+1)+C+R,L=s+B*(A%(h+1))-u.x,k=o+B*Math.floor(A/(h+1))-u.z,P=L*Math.cos(u.angle)+k*Math.sin(u.angle),D=C===0||C===h-1||E===0||E===l-1,U=u.y+(D?Math.min(0,M*P):M*P)-.105;n.heights[A]=Math.min(n.heights[A],U)}}}for(let[m,x]of t)if(m.kind==="road")for(let[g,u]of[[x[0],-1],[x.at(-1),1]]){let y=Math.max(Q(m,1),Q(m,-1))+.7+B*Math.SQRT2;for(let _=a(g.z-y);_<=a(g.z+y);_++)for(let M=c(g.x-y);M<=c(g.x+y);M++){let b=s+M*B-g.x,w=o+_*B-g.z,v=_*(h+1)+M;Math.hypot(b,w)>y||u*(b*Math.cos(g.angle)+w*Math.sin(g.angle))<-B||(i[v]=Math.min(i[v],g.y-.11),n.heights[v]=Math.min(n.heights[v],i[v]))}}let f=n.heights.slice(),p=new Float64Array(f.length).fill(1/0);for(let m of r.objects){if(!["house","tower","shop","konbini","fuel","station","stop","parking"].includes(m.kind)||Math.abs(m.offset??0)>.001)continue;let x=Math.hypot(m.w,m.d)*.5+3*B,g=Math.cos(m.angle),u=Math.sin(m.angle),y=[],_=[];for(let b=a(m.z-x);b<=a(m.z+x);b++)for(let w=c(m.x-x);w<=c(m.x+x);w++){let v=w*B+s-m.x,S=b*B+o-m.z,T=b*(h+1)+w,C=Math.abs(g*v+u*S)-m.w/2,E=Math.abs(g*S-u*v)-m.d/2,R=Math.hypot(Math.max(0,C),Math.max(0,E))+Math.min(0,Math.max(C,E));R>B*2.35||n.heights[T]<=0||(R<=B*.8&&_.push(n.heights[T]),y.push({id:T,d:R}))}if(!_.length)continue;_.sort((b,w)=>b-w);let M=_[Math.floor((_.length-1)*.36)];for(let{id:b,d:w}of y){if(w>=p[b])continue;p[b]=w;let v=n.heights[b],S=Ye((w-B*1.12)/(B*1.23)),T=N(M,v,S);f[b]=Number.isFinite(i[b])?v:T}}n.heights=f;let d=e?r.routes.filter(m=>m.kind==="foot"||m.kind==="bike"):[];if(e&&d.length){let m=f.slice(),x=new Float64Array(f.length).fill(1/0);for(let g of d){let{profile:u}=qe(n,g,t,r);if(e.set(g,u),g.stairs==="manual")continue;let y=g.w/2+B*1.65;for(let _=1;_<u.length;_++){let M=u[_-1],b=u[_],w=b.x-M.x,v=b.z-M.z,S=b.length-M.length;if(!(S<.001))for(let T=a(Math.min(M.z,b.z)-y);T<=a(Math.max(M.z,b.z)+y);T++)for(let C=c(Math.min(M.x,b.x)-y);C<=c(Math.max(M.x,b.x)+y);C++){let E=T*(h+1)+C,R=f[E];if(R<=0||i[E]<1/0||p[E]<=B)continue;let A=C*B+s-M.x,L=T*B+o-M.z,k=(A*w+L*v)/S,P=(L*w-A*v)/S,D=Math.hypot(Math.max(0,Math.abs(P)-g.w/2),k-O(k,0,S));if(D>=y-g.w/2||D>=x[E])continue;x[E]=D;let U=Ye((D-B*1.28)/(B*.37)),I=(b.y-M.y)/S,z=M.y+I*k+N(M.bank??0,b.bank??0,O(k/S))*P-.17;m[E]=N(z,R,U)}}}n.heights=m}return n}function Mn(r,t=0){let e=r*.51+t,n=r*.25,i=[[-e,-.28]];for(let s=0;s<=12;s++){let h=Math.PI*s/12;i.push([-e*Math.cos(h),n+(r*.4+t)*Math.sin(h)])}return i.push([e,-.28]),i}var te=(r,t)=>Math.max(0,G(r,t.x,t.z))+.2;function Qn(r){let t=(r.w??16)*.5,e=-t+(r.tunnelWays==="both"||r.tunnelWays==="foot"?3.5:1),n=t-(r.tunnelWays==="both"||r.tunnelWays==="bike"?3.5:1),i=r.boreTracks??O(Math.floor((n-e)/5),1,4);return{count:i,pitch:Math.min(5.5,(n-e)/i),center:(e+n)*.5}}function os(r){let t=Math.floor(r/42);return Array.from({length:t},(e,n)=>{let i=(n+1)*r/(t+1);return[i-5,i+5]})}function Fr(r){let t=[];for(let e of r.routes){if(e.kind!=="tunnel")continue;let n=e.points[0],i=e.points.at(-1),s=e.points.reduce((c,a,f)=>f?c+X(a,e.points[f-1]):0,0);if(!s)continue;let h=(te(r,i)-te(r,n))/s,o=te(r,n),l=0;for(let c=1;c<e.points.length;c++){let a=e.points[c-1],f=e.points[c],p=X(a,f);if(!p)continue;let d=(f.x-a.x)/p,m=(f.z-a.z)/p,x=([T,,C])=>(T-a.x)*d+(C-a.z)*m,g=([T,,C])=>(C-a.z)*d-(T-a.x)*m,u=o,y=T=>T[1]-u-h*x(T);o+=p*h;let _=(T,C)=>{let E=X(T,C);if(!E)return 0;let R=(C.x-T.x)/E,A=(C.z-T.z)/E;return O((d*A-m*R)/Math.max(.001,1+d*R+m*A),-1,1)},M=c>1?_(e.points[c-2],a):0,b=c+1<e.points.length?_(f,e.points[c+1]):0,w=[T=>x(T)+M*g(T),T=>p-x(T)-b*g(T),T=>y(T)+.14],v=.52*e.w*Math.hypot(1,Math.max(Math.abs(M),Math.abs(b)));if(e.openCuts){let T=l;l+=p;let C=e.w*.51;for(let[E,R]of os(s)){let A=E-T,L=R-T;if(L<=0||A>=p)continue;let k=[...w,P=>C-g(P),P=>C+g(P)];A>0&&k.push(P=>x(P)-A),L<p&&k.push(P=>L-x(P)),t.push({planes:k,minX:Math.min(a.x,f.x)-v,maxX:Math.max(a.x,f.x)+v,minZ:Math.min(a.z,f.z)-v,maxZ:Math.max(a.z,f.z)+v})}}let S=Mn(e.w);for(let T=1;T<S.length;T++){let[C,E]=S[T-1],[R,A]=S[T];w.push(L=>(R-C)*(E-y(L))+(A-E)*(g(L)-C))}t.push({planes:w,minX:Math.min(a.x,f.x)-v,maxX:Math.max(a.x,f.x)+v,minZ:Math.min(a.z,f.z)-v,maxZ:Math.max(a.z,f.z)+v})}}return t}function aa(r,t){if(t.some(n=>r.every(i=>n(i.p)<0)))return[r];let e=[];for(let n of t){let i=[],s=[];for(let h=0;h<r.length;h++){let o=r[h],l=r[(h+1)%r.length],c=n(o.p),a=n(l.p);if(c<=0&&i.push(o),c>=0&&s.push(o),c*a<0){let f=c/(c-a),p={p:o.p.map((d,m)=>N(d,l.p[m],f)),c:o.c.clone().lerp(l.c,f)};i.push(p),s.push(p)}}if(i.length>=3&&e.push(i),s.length<3)break;r=s}return e}function Or(r,t,e,n,i,s,h,o){let l=Math.min(t[0],e[0],n[0]),c=Math.max(t[0],e[0],n[0]),a=Math.min(t[2],e[2],n[2]),f=Math.max(t[2],e[2],n[2]),p;for(let d of r)c<d.minX||l>d.maxX||f<d.minZ||a>d.maxZ||(p??=[[{p:t,c:i},{p:e,c:s},{p:n,c:h}]],p=p.flatMap(m=>aa(m,d.planes)));if(!p)return!1;for(let d of p)for(let m=2;m<d.length;m++){let[x,g,u]=[d[0],d[m-1],d[m]];Math.abs((g.p[0]-x.p[0])*(u.p[2]-x.p[2])-(g.p[2]-x.p[2])*(u.p[0]-x.p[0]))>1e-8&&o(x,g,u)}return!0}function wt(r,t){let e=t.kind==="road"||t.kind==="rail",n=ge(t.points,e?2.45:3.8),i=r.settings.size/1e3,s=[];for(let l=0;l<n.length;l++){let c=n[l],a=n[Math.max(0,l-1)],f=n[Math.min(l+1,n.length-1)],p=X(a,c)||1,d=X(c,f)||1,m=Math.atan2((f.z-c.z)/d+(c.z-a.z)/p,(f.x-c.x)/d+(c.x-a.x)/p),x=G(r,c.x,c.z),g=Math.max(x+1,5);s.push({...c,ground:x,angle:m,y:g,length:l?s[l-1].length+X(a,c):0})}let h=s[0],o=s.at(-1);for(let l of s){let c=l.length/(o.length||1);t.kind==="tunnel"?l.y=N(te(r,h),te(r,o),c):t.kind==="pier"&&(l.y=t.deck!==void 0?Math.max(t.deck,l.ground+.45):Math.max(l.ground+.23,1.15))}if(e){let l=Math.max(Q(t,-1),Q(t,1))+.8,c=s.map((a,f)=>{let p=f,d=f,m=Math.min(l*.55,9);for(;p>0&&a.length-s[p].length<m;)p--;for(;d<s.length-1&&s[d].length-a.length<m;)d++;return Math.atan2(s[d].z-s[p].z,s[d].x-s[p].x)});for(let a=1;a<c.length;a++){let f=c[a]-c[a-1];c[a]=c[a-1]+Math.atan2(Math.sin(f),Math.cos(f))}for(let a=0;a<8;a++)for(let f=1;f<c.length;f++){let p=(s[f].length-s[f-1].length)*.9/l,d=c[f]-c[f-1],m=(d-Math.max(-p,Math.min(p,d)))/2;c[f]-=m,c[f-1]+=m}s.forEach((a,f)=>a.angle=c[f]),Ur(s,t,i)}return s}function tt(r,t){let e=0,n=r.length-1;for(;e+1<n;){let o=e+n>>1;r[o].length<t?e=o:n=o}let i=r[e],s=r[n],h=(t-i.length)/(s.length-i.length||1);return{x:N(i.x,s.x,h),z:N(i.z,s.z,h),y:N(i.y,s.y,h),ground:N(i.ground,s.ground,h),length:t,angle:i.angle+h*Math.atan2(Math.sin(s.angle-i.angle),Math.cos(s.angle-i.angle)),bridge:h<.5?i.bridge:s.bridge}}function it(r,t){return{...r,x:r.x-Math.sin(r.angle)*t,z:r.z+Math.cos(r.angle)*t}}var bt=(r,t)=>r.kind==="pier"||r.base==="bridge"||!!t.bridge&&(!r.base||r.base==="auto");function ti(r,t,e,n){if([n-1.4,n,n+1.4].some(s=>bt(t,tt(e,s))))return!1;let i=tt(e,n);return[-1,1].every(s=>{let h=it(i,s*(Q(t,s)+2.4)),o=G(r,h.x,h.z);return o>.25&&i.y-o<1.8})}function xe(r,t){let e=new Map,n=new Map,i=[],s=(o,l)=>o.x*l.z-o.z*l.x,h=(o,l)=>({x:o.x-l.x,z:o.z-l.z});for(let[o,l]of r)if(!(o.kind!=="rail"&&o.kind!=="road"))for(let c=1;c<l.length;c++){let a=l[c-1],f=l[c],p={a,b:f,route:o},d=h(f,a),m=new Set;for(let x=Math.floor((Math.min(a.x,f.x)-.01)/16);x<=Math.floor((Math.max(a.x,f.x)+.01)/16);x++)for(let g=Math.floor((Math.min(a.z,f.z)-.01)/16);g<=Math.floor((Math.max(a.z,f.z)+.01)/16);g++){let u=x+g*128,y=n.get(u)??[];for(let _ of y){if(_.route===o||m.has(_))continue;m.add(_);let M=h(_.b,_.a),b=h(_.a,a),w=s(d,M),v,S;if(Math.abs(w)<1e-7){if(o.kind!==_.route.kind)continue;v=a===l[0]?0:f===l.at(-1)?1:-1;let I=r.get(_.route);S=_.a===I[0]?0:_.b===I.at(-1)?1:-1;let z=(J,W)=>J.x*W.x+J.z*W.z,V=v===0?a:f,j=S===0?_.a:_.b;if(!(v>=0&&S>=0&&X(V,j)<.001&&z(d,M)*(v===S?1:-1)<0))if(o.kind==="rail"&&o.branch&&v>=0&&X(a,f)>.001&&z(M,M)>.001){if(S=z(h(V,_.a),M)/z(M,M),Math.abs(s(h(V,_.a),M))>.001*Math.sqrt(z(M,M)))continue}else if(_.route.kind==="rail"&&_.route.branch&&S>=0&&X(_.a,_.b)>.001&&z(d,d)>.001){if(v=z(h(j,a),d)/z(d,d),Math.abs(s(h(j,a),d))>.001*Math.sqrt(z(d,d)))continue}else continue}else v=s(b,M)/w,S=s(b,d)/w;if(v<-1e-5||v>1.00001||S<-1e-5||S>1.00001)continue;let T=N(a.y,f.y,v),C=N(_.a.y,_.b.y,S),E=[{route:o,at:N(a.length,f.length,v)},{route:_.route,at:N(_.a.length,_.b.length,S)}],R=(I,z)=>N(I.startHeight??0,I.endHeight??0,z/(r.get(I).at(-1).length||1)),A=E.find(I=>I.route.approach&&r.get(I.route).at(-1).length-I.at<.02),L=Math.abs(R(o,E[0].at)-R(_.route,E[1].at))>1.8;if(!A&&Math.abs(T-C)*t>1.8&&(L||bt(o,tt(l,E[0].at))||bt(_.route,tt(r.get(_.route),E[1].at)))){if(Math.abs(w)<1e-7)continue;let I=E[T>C?0:1],z=E[T>C?1:0].route,V=Math.abs(w)/(X(a,f)*X(_.a,_.b)),j=Math.sqrt(Math.max(0,1-V*V)),W=(Math.max(Q(z,-1),Q(z,1))+2.5+.33*I.route.w*j)/Math.max(V,.1),Y=e.get(I.route)??[],H=Y.find(q=>Math.abs(q.at-I.at)<.01);H?H.radius=Math.max(H.radius,W):Y.push({at:I.at,radius:W}),e.set(I.route,Y);continue}let k={x:N(a.x,f.x,v),z:N(a.z,f.z,v)},P=Math.max(T,C),D=i.find(I=>X(I,k)<.65&&Math.abs(I.y-P)*t<1.8);if(D){for(let I of E)D.links.some(z=>z.route===I.route)||D.links.push(I);continue}let U=Math.max(...E.flatMap(({route:I})=>[Q(I,-1),Q(I,1)]))+3.5;i.push({...k,y:P,radius:U,links:E,angle:Math.atan2(M.z,M.x),kind:"junction"})}y.push(p),n.set(u,y)}}for(let o of[...i]){if(o.links.length!==2)continue;let l=o.links.find(({route:a,at:f})=>a.kind==="rail"&&a.branch&&Math.min(f,r.get(a).at(-1).length-f)<.1);if(!l)continue;let c=o.links.find(a=>a!==l);if(c.route.kind==="rail")for(let a=i.length-1;a>=0;a--){let f=i[a];if(f===o||f.links.length!==2)continue;let p=f.links.find(g=>g.route===l.route),d=f.links.find(g=>g.route===c.route);if(!p||!d||Math.abs(p.at-l.at)>30||Math.abs(d.at-c.at)>30)continue;let m=tt(r.get(p.route),p.at),x=tt(r.get(d.route),d.at);Math.abs(Math.cos(m.angle-x.angle))>=.97&&i.splice(a,1)}}for(let o of i){let l=o.links.filter(a=>a.route.kind==="rail").length,c=o.links.reduce((a,f)=>a+(Math.min(f.at,r.get(f.route).at(-1).length-f.at)<.5?1:2),0);if(c===2&&l!==1&&(o.continuation=!0),!l&&o.links.length===2&&!o.continuation){let a=o.links.map(d=>tt(r.get(d.route),d.at).angle),f=Math.acos(Math.min(1,Math.abs(Math.cos(a[0]-a[1]))))*.5,p=o.radius-3.5;o.radius=Math.max(o.radius,Math.min(o.radius*2.35,p/Math.tan(f)+3.5))}if(l&&l<o.links.length){let a=o.radius*3;for(let f of o.links)for(let p of o.links){if(f.route.kind===p.route.kind)continue;let d=tt(r.get(f.route),f.at).angle-tt(r.get(p.route),p.at).angle,m=g=>Math.max(Q(g,-1),Q(g,1))+.7,x=(m(p.route)+Math.abs(Math.cos(d))*m(f.route))/Math.max(.15,Math.abs(Math.sin(d)));o.radius=Math.max(o.radius,Math.min(x+2,a))}}o.kind=l&&l<o.links.length?"crossing":l?c<4?"switch":"railcross":c>=4?"junction":o.links.some(a=>a.route.branch)?"exit":"fork"}kr(r,i);for(let[o,l]of r)if(!(o.kind!=="tunnel"||l.length<2)){for(let c of[l[0],l.at(-1)])for(let[a,f]of r)if(!(a.kind!==(o.interior??"road")||f.length<2))for(let p of[f[0],f.at(-1)]){if(X(p,c)>.03)continue;let d=f.at(-1).length,m=i.flatMap(y=>y.links.filter(_=>_.route===a).map(_=>({j:y,d:Math.abs(_.at-p.length)}))).sort((y,_)=>y.d-_.d)[0],x=m?Math.max(m.d*.55,m.d-m.j.radius):d*.5,g=Math.min(x,Math.max(14,Math.abs(c.y-p.y)*12));if(g<.001)continue;let u=c.y-p.y;for(let y of f){let _=Math.abs(y.length-p.length),M=O(_/g);if(a.approach&&m&&_<=m.d){let b=O(_/x);y.y=N(c.y,m.j.y,b*b*(3-2*b)),y.bridge=y.ground<0||y.y-y.ground>5}else y.y+=u*(1-M*M*(3-2*M))}a.approach&&(p.angle=c.angle+(Math.cos(p.angle-c.angle)<0?Math.PI:0))}}for(let[o,l]of r)if(o.kind==="pier"&&!o.harbor)for(let c of[l[0],l.at(-1)]){let a=c===l[0]?l[1]:l.at(-2);if(!a)continue;let f=Kn(r,c,a,2);if(!f||f.gap>2)continue;let{x:p,z:d,y:m}=f;Object.assign(c,{x:p,z:d,angle:Xe(f)+(c===l[0]?0:Math.PI)});let x=Math.min(l.at(-1).length,Math.max(9,Math.abs(m-l[Math.floor(l.length/2)].y)*6));for(let g of l){if(!x)continue;let u=Math.min(1,Math.abs(g.length-c.length)/x);g.y=N(m,g.y,u*u*(3-2*u))}}for(let o of i)for(let{route:l,at:c}of o.links){let a=r.get(l);for(let f of[c-o.radius,c+o.radius]){if(f<=0||f>=a.at(-1).length)continue;let p=a.findIndex(d=>d.length>=f);p>0&&Math.min(a[p].length-f,f-a[p-1].length)>.001&&a.splice(p,0,tt(a,f))}}return{junctions:i,clearances:e}}function ei(r,t,e){let n=[],i=(r.parkAngle??45)*Math.PI/180,s=3.1/Math.sin(i);for(let h of[-1,1])if(ee(r,h))for(let o=5;o<t.at(-1).length-5;o+=s){if(e.some(f=>f.links.some(p=>p.route===r&&Math.abs(p.at-o)<f.radius+5)))continue;let l=tt(t,o);if(bt(r,l))continue;let c=it(l,h*(r.w/2+3.75)),a=it(tt(t,o+s/2),h*(r.w/2+3.75));a.angle+=h*i,n.push({...c,divider:a,angle:c.angle+h*i})}return n}var ni=r=>({width:r.width??28,shelf:r.shelf??24,drop:r.drop??3});function Br(r,t,e){let n=ni(r),i=ni(t);return{width:N(n.width,i.width,e),shelf:N(n.shelf,i.shelf,e),drop:N(n.drop,i.drop,e)}}function vn(r,t,e){let{min:n,north:i,nx:s,nz:h}=rt(r),o=r.settings.size/1e3,l=r.ground??r.heights,c=r.objects.filter(p=>xt(p)),a=new Map;for(let p=1;p<t.points.length;p++){let d=t.points[p-1],m=t.points[p],x=m.x-d.x,g=m.z-d.z,u=x*x+g*g,y=Math.max(d.width,m.width,d.shelf,m.shelf)*1.32+B;if(!(!u||!Number.isFinite(y)))for(let _=Math.max(0,Math.ceil((Math.min(d.z,m.z)-y-i)/B));_<=Math.min(h,(Math.max(d.z,m.z)+y-i)/B);_++){let M=i+_*B;for(let b=Math.max(0,Math.ceil((Math.min(d.x,m.x)-y-n)/B));b<=Math.min(s,(Math.max(d.x,m.x)+y-n)/B);b++){let w=n+b*B,v=_*(s+1)+b,S=O(((w-d.x)*x+(M-d.z)*g)/u),T=Math.hypot(w-d.x-S*x,M-d.z-S*g);if(T>y||T>=(a.get(v)?.distance??1/0))continue;let C=l[v]<0,E=C?N(d.shelf,m.shelf,S):N(d.width,m.width,S),R=T/E,A=O(1-(T-E)/Math.max(E*.32,B));if(!A||!ot(r,w,M))continue;let L=C?-Math.max(.06/o,N(d.drop,m.drop,S)*Math.min(R,1.3)):Math.min(l[v],(.14+Math.min(3.2,T*o*.07))/o);a.set(v,{distance:T,target:L,mix:A*A*(3-2*A)})}}}let f=0;for(let[p,d]of a){let m={x:n+p%(s+1)*B,z:i+Math.floor(p/(s+1))*B};Pe(r,m,2)||c.some(x=>kt(x,m,2))||(e(p,d.mix,d.target),f++)}return f}var Sn=r=>r.kind==="road"||r.kind==="rail",xt=r=>["shop","house","tower","konbini","fuel","station","parking","stop","plaza"].includes(r.kind);function ca(r){return{region:r,traffic:["jp","gb"].includes(r)?"left":"right",limit:r==="jp"?40:r==="gb"?48:r==="us"?56:50,w:r==="jp"?10:r==="us"?18:r==="gb"?12:14,lanes:2,forwardLanes:1,left:"foot",right:"foot",parking:"none",parkAngle:45,line:r==="us"?"double":r==="jp"?"solid":"dash",arrows:!0,crosswalk:!0,lamps:!1}}var ne=()=>Math.random().toString(36).slice(2,12);function Hr(r){for(let t of r.routes)t.id??="r"+ne();for(let t of r.objects)t.id??="o"+ne(),xt(t)&&(t.role??=t.kind==="shop"||t.kind==="konbini"?"shop":t.kind==="house"||t.kind==="tower"?"home":"service")}function ii(r,t=2.2){if(r.length<=2)return r.map(({x:i,z:s})=>({x:i,z:s}));let e=new Set([0,r.length-1]),n=[[0,r.length-1]];for(;n.length;){let[i,s]=n.pop(),h=t,o=0,l={kind:"road",points:[r[i],r[s]],w:1};for(let c=i+1;c<s;c++){let a=ut(r[c],l).d;a>h&&(h=a,o=c)}o&&(e.add(o),n.push([i,o],[o,s]))}return r.filter((i,s)=>e.has(s)).map(({x:i,z:s})=>({x:i,z:s}))}function as(r){return r.knots??ii(r.points)}function si(r,t,e,n=!0){let i=r[t],s=e==="incoming"?-1:1,h=r[t+s]??i,o=n?r[t-s]??i:i,l=X(i,h)/Math.max(.001,3*X(o,h)),c=i[e]??{x:(h.x-o.x)*l,z:(h.z-o.z)*l};return{x:i.x+c.x,z:i.z+c.z}}function Vr(r,t,e,n=!0){let i=r[t],s=r[t+1],h=si(r,t,"outgoing",n),o=si(r,t+1,"incoming",n),l=1-e,c=-500-Math.ceil(Math.max(0,-500-Math.min(i.x,s.x))/1e3)*1e3,a=500+Math.ceil(Math.max(0,Math.max(i.x,s.x)-500)/1e3)*1e3,f=-500-Math.ceil(Math.max(0,-500-Math.min(i.z,s.z))/1e3)*1e3,p=500+Math.ceil(Math.max(0,Math.max(i.z,s.z)-500)/1e3)*1e3,d=m=>O(i[m]*l**3+3*h[m]*e*l*l+3*o[m]*e*e*l+s[m]*e**3,m==="x"?c:f,m==="x"?a:p);return{x:d("x"),z:d("z")}}function Zt(r){let t=r.knots;if(r.shape&&r.shape!=="ridge"&&r.shape!=="beach"&&t.length>=3){let n=[t.at(-1),...t,t[0],t[1]],i=O(Math.floor(600/t.length),2,18);r.points=t.flatMap((s,h)=>Array.from({length:i},(o,l)=>Vr(n,h+1,l/i,r.smooth))),r.points.push({...r.points[0]});return}let e=[{x:t[0].x,z:t[0].z}];r.shape==="beach"&&Object.assign(e[0],ni(t[0])),r.shape==="ridge"&&(e[0].peak=t[0].peak??r.rise??60),r.kind==="river"&&(e[0].width=t[0].width??r.w);for(let n=0;n<t.length-1;n++){let i=t[n],s=t[n+1],h=X(i,s)+X(i,si(t,n,"outgoing",r.smooth))+X(s,si(t,n+1,"incoming",r.smooth)),o=i.outgoing||s.incoming||r.smooth!==!1&&(t.length>2||r.kind==="river")?O(Math.ceil(h/7),6,128):1;for(let l=1;l<=o;l++){let c=Vr(t,n,l/o,r.smooth);if(r.shape==="beach"&&Object.assign(c,Br(i,s,l/o)),r.kind==="river"){let a=l/o;c.width=N(i.width??r.w,s.width??r.w,r.smooth===!1?a:a*a*(3-2*a))}if(r.shape==="ridge"){let a=l/o;c.peak=N(i.peak??r.rise??60,s.peak??r.rise??60,a*a*(3-2*a))}X(e.at(-1),c)>.003&&e.push(c)}}r.points=e}function je(r,t,e,n=!1){r.knots=n?ii(t):structuredClone(t),r.smooth=e,Zt(r)}function ye(r,t,e){let n=t.points.at(e),i=t.points.at(e===0?1:-2);if(!n||!i)return!1;let s=Math.atan2(n.z-i.z,n.x-i.x),h=e===0?-1:1,o=G(r,n.x,n.z);if(o<2)return!1;for(let l of[-1,1]){let c=l*(Q(t,h*l)+1),a=G(r,n.x-c*Math.sin(s),n.z+c*Math.cos(s));if(a<.7||Math.abs(o-a)>Math.max(4,Math.abs(c)*.48))return!1}return!0}function la(r,t){if(t.points.length<2)return!1;if(!ye(r,t,0)||!ye(r,t,-1)){let e=ge(t.points,3),n=0,i=e.length-1,s=(h,o)=>ye(r,{...t,points:[e[h],e[o]]},0);for(;n<i&&!s(n,n+1);)n++;for(;i>n&&!ye(r,{...t,points:[e[i-1],e[i]]},-1);)i--;if(i<=n||X(e[n],e[i])<4)return!1;t.points=e.slice(n,i+1),delete t.knots}return!0}function cs(r){return r.points.reduce((t,e,n)=>n?t+X(e,r.points[n-1]):0,0)}function At(r,t){let e=0,n=0,i=1/0;for(let s=1;s<r.points.length;s++){let h=r.points[s-1],o=r.points[s],l=ut(t,{...r,points:[h,o]});l.d<i&&(n=e+X(h,l.point),i=l.d),e+=X(h,o)}return n/(e||1)}function Gr(r,t){let e=t*cs(r);for(let n=1;n<r.points.length;n++){let i=r.points[n-1],s=r.points[n],h=X(i,s);if(e<=h||n===r.points.length-1)return{x:i.x+(s.x-i.x)*e/(h||1),z:i.z+(s.z-i.z)*e/(h||1),angle:Math.atan2(s.z-i.z,s.x-i.x)};e-=h}throw Error("Strecke ist zu kurz")}function ha(r,t,e,n=10){if(!Sn(t))return;let i=(s,h,o)=>{let l={x:o.x,z:o.z};s.points[h===0?0:s.points.length-1]=l,s.knots&&(Object.assign(s.knots.at(h),l),Zt(s))};for(let s of[0,-1]){let h=t.points.at(s),o=n,l;for(let c of r.routes){if(t===c||t.kind!==c.kind)continue;let a=ut(h,c);a.d<o&&(!e||ut(h,e).d>.01||a.d<.01)&&(o=a.d,l=a.point)}l&&o>1e-4&&i(t,s,l)}if(!(!e||t.points.length<2)){for(let s of r.routes)if(!(t===s||t.kind!==s.kind))for(let h of[0,-1]){let o=s.points.at(h);ut(o,e).d<.02&&ut(o,t).d>.02&&i(s,h,Gr(t,At(e,o)))}}}function ua(r){let{nx:t,nz:e,min:n,north:i}=rt(r),s=t+1,h=new Set;r.heights.forEach((o,l)=>{if(o>0||h.has(l))return;let c=[l];h.add(l);let a=!1;for(let f of c){(f%s===0||f%s===t||f<s||f>=e*s)&&(a=!0);for(let p of[f-1,f+1,f-s,f+s])!h.has(p)&&r.heights[p]<=0&&(h.add(p),c.push(p))}if(!a&&c.length<165&&c.some(f=>r.routes.some(p=>Je(p,{x:f%s*B+n,z:Math.floor(f/s)*B+i})<B)))for(let f of c)r.heights[f]=2.5})}function Wr(r){r.routes.forEach((t,e)=>{t.id="r"+r.settings.seed+"a"+e}),ua(r),r.routes=r.routes.filter(t=>{if(!Sn(t))return!0;if(t.kind==="road"&&(t.left="foot",t.right="foot"),!la(r,t))return!1;let e=t.points;je(t,e,!0,!0),(!ye(r,t,0)||!ye(r,t,-1))&&(t.points=e,delete t.knots);let{w:n,left:i,right:s,parking:h,...o}=ca(r.settings.country??"de");return Object.assign(t,o,{frontage:"mixed",architecture:r.settings.styleSet}),cs(t)>16});for(let t of r.routes){if(!Sn(t))continue;let e=structuredClone(t);ha(r,t,void 0,18),(!ye(r,t,0)||!ye(r,t,-1))&&Object.assign(t,e)}}function kt(r,t,e=0){let n=Math.cos(r.angle),i=Math.sin(r.angle),s=t.x-r.x,h=t.z-r.z;return Math.abs(s*n+h*i)<r.w/2+e&&Math.abs(h*n-s*i)<r.d/2+e}function ie(r,t,e){if(!Sn(t)&&t.kind!=="tunnel")return!1;let n=e&&t.kind==="tunnel"?cs(t):0,i=0,s=Math.cos(r.angle),h=Math.sin(r.angle),o=c=>(c.x-r.x)*s+(c.z-r.z)*h,l=c=>(c.z-r.z)*s-(c.x-r.x)*h;for(let c=1;c<t.points.length;c++){let a=t.points[c-1],f=t.points[c],p=f.x-a.x,d=f.z-a.z,m=n?Math.hypot(p,d):0;i+=m;let x=(r.z-a.z)*p-(r.x-a.x)*d<0?-1:1,g=Q(t,x)+(r.source?1.7:.65),u=o(a),y=l(a),_=o(f)-u,M=l(f)-y,b=r.w/2+g,w=r.d/2+g;if(!(Math.abs(u+_/2)>b+Math.abs(_)/2||Math.abs(y+M/2)>w+Math.abs(M)/2)&&!(Math.abs(u*M-y*_)>b*Math.abs(M)+w*Math.abs(_))){if(e&&n){let v=(S,T)=>{let C=O(((S-a.x)*p+(T-a.z)*d)/(p*p+d*d||1)),E=(i-m+C*m)/n;return G(e,S,T)>N(te(e,t.points[0]),te(e,t.points.at(-1)),E)+.65*t.w+1};if(v(r.x,r.z)&&[-1,1].every(S=>[-1,1].every(T=>v(r.x+(S*r.w*s-T*r.d*h)/2,r.z+(S*r.w*h+T*r.d*s)/2))))continue}return!0}}return!1}function Ze(r,t){let e=!!t.attached&&(t.offset??0)>1;if(!ot(r,t.x,t.z)||!e&&G(r,t.x,t.z)<1)return!1;for(let n of[-1,1])for(let i of[-1,1]){let s=t.x+(n*t.w*Math.cos(t.angle)-i*t.d*Math.sin(t.angle))/2,h=t.z+(i*t.d*Math.cos(t.angle)+n*t.w*Math.sin(t.angle))/2;if(!ot(r,s,h)||!e&&G(r,s,h)<.4)return!1}return!r.routes.some(n=>ie(t,n,r))}function ri(r,t){let e=new Map(t?.routes.map(o=>[o.id,o])),n=new Set(r.routes.filter(o=>{let l=e.get(o.id);return l&&(JSON.stringify(o.points)!==JSON.stringify(l.points)||Q(l,-1)!==Q(o,-1)||Q(l,1)!==Q(o,1)||o.base!==l.base||o.startHeight!==l.startHeight||o.endHeight!==l.endHeight)})),i=[],s=new Set,h=0;for(let o of[...r.objects].sort((l,c)=>+!!l.source-+!!c.source)){if(!xt(o))continue;let l=o.source??o.attached,c=l?r.routes.find(d=>d.id===l):void 0,a=c?e.get(c.id):void 0,f={...o};if(c&&a&&(n.has(c)||o.kind==="station"&&t?.objects.find(d=>d.id===o.id)?.d!==o.d)){let d=ut(o,a),m=(o.z-d.point.z)*Math.cos(d.angle)-(o.x-d.point.x)*Math.sin(d.angle)>0?1:-1,x=At(a,o),g=Gr(c,x),u=m*(Q(c,m)+o.d/2+(o.attached?1.5:4));Object.assign(o,{x:g.x-u*Math.sin(g.angle),z:g.z+u*Math.cos(g.angle),angle:g.angle+(m>0?Math.PI:0)+(o.yawOffset??0)})}if(c&&o.attached&&(o.kind==="station"||o.kind==="stop")){let d=wt(r,c);o.offset=tt(d,At(c,o)*d.at(-1).length).y-G(r,o.x,o.z)-.65}let p=()=>Ze(r,o)&&!i.some(d=>X(o,d)<(Math.max(o.w,o.d)+Math.max(d.w,d.d))*.49);if(c&&o.kind==="station"&&!Ze(r,o))return-1;if(!Ze(r,o)||o.source&&!p()){let d=!1;for(let m=1;m<=10&&!d;m++)for(let x=0;x<16;x++){let g=x*Math.PI/8,u={...o,x:o.x+m*6*Math.cos(g),z:o.z+m*6*Math.sin(g)};if(!(!Ze(r,u)||i.some(y=>X(u,y)<(Math.max(u.w,u.d)+Math.max(y.w,y.d))*.55))){Object.assign(o,u),d=!0;break}}if(!d){if(!o.source||o.label||r.quests?.some(m=>m.steps.includes(o.id))||r.people?.some(m=>m.home===o.id||m.goal===o.id))return-1;s.add(o);continue}}X(o,f)>.05&&h++,i.push(o)}return r.objects=r.objects.filter(o=>!s.has(o)&&(o.kind!=="tree"||ls(r,o,o.w)&&!i.some(l=>kt(l,o,o.w*.22))&&!r.routes.some(l=>Sn(l)&&Je(l,o)<o.w*.24||l.kind==="tunnel"&&ie(o,l,r)))),h}function _e(r,t){let e=t<0?r.left:r.right;return(e==="both"?["bike","foot"]:e&&e!=="none"?[e]:[]).map((i,s)=>({kind:i,offset:r.w/2+.7+(ee(r,t)?6.5:0)+s*3}))}function wn(r,t,e,n,i){let s=r.links.find(h=>h.route===t);return!s||Math.abs((e.length+n.length)/2-s.at)>=r.radius||r.kind==="crossing"||r.kind==="switch"||r.kind==="railcross"?!1:r.continuation?!0:r.links.some(h=>{if(h===s)return!1;let o=h.route.points,l=X(o[0],r)<.75,c=X(o.at(-1),r)<.75;if(!l&&!c)return!0;let a=l?o[1]:o.at(-2);return i*((a.z-r.z)*Math.cos(e.angle)-(a.x-r.x)*Math.sin(e.angle))>0})}function Xr(r,t){return t.links.flatMap(({route:e,at:n})=>{let i=r.get(e);return[-1,1].flatMap(s=>{let h=n+s*t.radius;if(h<0||h>i.at(-1).length)return[];let o=tt(i,h),l=(o.angle+(s<0?Math.PI:0)+2*Math.PI)%(2*Math.PI);return[{route:e,p:o,dir:s,angle:l}]})}).sort((e,n)=>e.angle-n.angle)}function fa(r,t,e,n,i){let s=[];for(let h=0;h<=8;h++){let o=h/8,l=1-o,c=(a,f)=>N(r[a],t[a],o*o*(3-2*o))-3*o*l*i*(l*f(e)+o*f(n));s.push({...r,x:c("x",Math.cos),z:c("z",Math.sin),y:N(r.y,t.y,o),angle:0})}return s.forEach((h,o)=>{let l=s[Math.max(0,o-1)],c=s[Math.min(8,o+1)];h.angle=o===0?e+Math.PI:o===8?n:Math.atan2(c.z-l.z,c.x-l.x)}),s}var Ie=(r,t)=>r.w/2+(ee(r,t)?6.5:0);function qr(r,t){return t.map(e=>{if(e.continuation||e.links.length!==2||e.links.some(i=>i.route.kind!=="road"))return e;let n=Xr(r,e);return n.length!==2||n[0].route===n[1].route||Math.cos(n[0].angle-n[1].angle)>.75?e:{...e,continuation:!0}})}function oi(r,t){let e=Xr(r,t);return e.flatMap((n,i)=>{let s=e[(i+1)%e.length];if(n.route===s.route&&!t.continuation)return[];let h=(s.angle-n.angle+2*Math.PI)%(2*Math.PI);if(h<.01||h>(t.continuation?2*Math.PI-.01:Math.PI+.32))return[];function o(l,c){let a=it(n.p,n.dir*(Ie(n.route,n.dir)+l)),f=it(s.p,-s.dir*(Ie(s.route,-s.dir)+c));return fa(a,f,n.angle,s.angle,Math.min(X(a,f)*.43,t.radius*.65))}return[{a:n,b:s,asphalt:o(0,0),curb:o(.7,.7),boundary:o}]})}function ai(r,t){let e=[];for(let n of t)if(["junction","fork","exit"].includes(n.kind))for(let{a:i,b:s,curb:h,boundary:o}of oi(r,n)){let l=_e(i.route,i.dir),c=_e(s.route,-s.dir),a=h,f=.7,p=.7;for(let d of["bike","foot"]){let m=l.some(y=>y.kind===d),x=c.some(y=>y.kind===d);if(!m&&!x)continue;m&&(f+=3),x&&(p+=3);let g=o(f,p),u=a.map((y,_)=>({...y,x:(y.x+g[_].x)/2,z:(y.z+g[_].z)/2}));e.push({route:m?i.route:s.route,kind:d,points:u,inner:a,outer:g}),a=g}}return e}var se=r=>["shop","tower","house"].includes(r.kind),Yr={front:0,right:-Math.PI/2,back:Math.PI,left:Math.PI/2};function hs(r,t,e,n=t.doorOffset??0){let i=e==="left"||e==="right",s=t.angle+Yr[e],h=-Math.sin(s),o=Math.cos(s),l=n/100*(i?t.d:t.w)/2,c=(i?t.w:t.d)/2,a=G(r,t.x,t.z)+(t.offset??0)+(["stop","station","plaza"].includes(t.kind)?1.05:se(t)?.22:.63),f={x:t.x+h*c+o*l,z:t.z+o*c-h*l,y:a};return{door:f,angle:s,face:e,offset:n,step:{x:f.x+h,z:f.z+o,y:a},length:0}}function Ke(r,t,e,n=r,i){let s=new Map,h=new Map,o=[];for(let a of r.routes){if(a.kind==="foot"||a.kind==="pier"){let m=a.kind==="foot"?i?.get(a)??qe(n,a,t,r).profile:t.get(a);for(let x=1;x<m.length;x++){let g=m[x-1],u=m[x];o.push({route:a,a:g,b:u,width:a.w,stairs:"steps"in u&&!!u.steps})}}if(a.kind!=="road"&&a.kind!=="rail")continue;let f=t.get(a),p=e.filter(m=>m.links.some(x=>x.route===a)),d=[];for(let m of[-1,1]){let x=_e(a,m).find(y=>y.kind==="foot");if(!x)continue;let g=m*(x.offset+1.5);d.push(g);let u=f.map(y=>({...it(y,g),y:y.y+.18}));for(let y=1;y<f.length;y++)p.some(_=>wn(_,a,f[y-1],f[y],m))||o.push({a:u[y-1],b:u[y],width:3,route:a,elevated:bt(a,f[y-1])||bt(a,f[y])})}if(!(a.kind==="rail"||a.crosswalk===!1||d.length<2))for(let m of p){if(m.kind==="crossing"||m.continuation)continue;let x=m.links.find(g=>g.route===a);for(let g of[-1,1]){let u=x.at+g*(m.radius+1.6);if(u<1.6||u>f.at(-1).length-1.6||!ti(n,a,f,u))continue;let y=tt(f,u);y.y+=.18,o.push({a:it(y,d[0]),b:it(y,d[1]),width:2.4,route:a,crossing:!0})}}}for(let a of ai(t,e))if(a.kind==="foot"){let f=a.points.map(p=>({...p,y:p.y+.18}));for(let p=1;p<f.length;p++)o.push({route:a.route,a:f[p-1],b:f[p],width:3})}let l=r.objects.filter(xt),c=r.routes.filter(a=>a.kind==="road"||a.kind==="rail");for(let a of l){if(a.kind==="parking"||a.kind==="stop"&&a.attached){let _=Zn(a,t,e);if(!_)continue;h.set(a,_);let M=_e(_.road,_.side).find(T=>T.kind==="foot");if(!M)continue;let b=it(tt(t.get(_.road),_.at),_.side*(M.offset+1.5)),w={x:b.x,z:b.z,y:_.y},v=hs(n,a,"front",0);v.door.y=a.kind==="parking"?Jn(n,a,_,0,a.d/2):_.y;let S={x:_.x,z:_.z,y:_.y+(a.kind==="parking"?bn:0)};s.set(a,{...v,step:S,link:w,route:_.road,length:X(v.door,S)+X(S,w)});continue}let f=(a.kind==="station"?65:42)+Math.hypot(a.w,a.d)/2,p=o.filter(_=>!_.crossing&&!_.elevated&&!_.stairs&&Math.abs(a.x-_.a.x)<f&&Math.abs(a.z-_.a.z)<f),d=l.filter(_=>_!==a&&X(a,_)<f+Math.hypot(_.w,_.d)/2),m=c.filter(_=>ut(a,_).d<f+_.w/2),x=a.face&&a.face!=="auto"?[a.face]:a.kind==="station"?["back","left","right"]:Object.keys(Yr),g=1/0,u=hs(se(a)?n:r,a,x[0]),y=a.doorOffset===void 0?[0,-35,35,-65,65]:[a.doorOffset];for(let _ of y){if(_!==0&&u.link&&u.offset===0)break;for(let M of x){let b=hs(se(a)?n:r,a,M,_),w=b.step;for(let v of p){let{a:S,b:T}=v,C=T.x-S.x,E=T.z-S.z,R=O(((w.x-S.x)*C+(w.z-S.z)*E)/(C*C+E*E||1)),A={x:S.x+R*C,z:S.z+R*E,y:N(S.y,T.y,R)},L=X(w,A),k=L+(v.route.accessFor&&v.route.accessFor===a.id?-12:0)+(M===(a.kind==="station"?"back":"front")?0:1.75)+((a.source||a.attached)&&v.route.id!==(a.source??a.attached)?6:0);if(k>=g||L>(a.kind==="station"?56:36)||Math.abs(A.y-w.y)>.75+L*.34||-(A.x-w.x)*Math.sin(b.angle)+(A.z-w.z)*Math.cos(b.angle)+.001<L*.28)continue;let D=!0,U=Math.max(1,Math.ceil(L/1.3)),I=[],z=Math.min(4,L*.35),V={...w,y:N(w.y,A.y,1/(1+L))},j=1,J=V;for(let W=0;W<=U;W++){let Y=W/U,H=1-Y,q=Y*Y*(2-Y),et=3*Y*H*H*z,$=N(w.x,A.x,q)-Math.sin(b.angle)*et,K=N(w.z,A.z,q)+Math.cos(b.angle)*et,nt={x:$,z:K},dt=G(n,$,K),ht=N(V.y,A.y,Y);if(!ot(r,$,K)||dt<.1||dt>ht+(W===0||W===U?.12:1.6)||d.some(ft=>kt(ft,nt,.95))||m.some(ft=>ut(nt,ft).d<ft.w/2+.38)){D=!1;break}W>0&&W<U&&I.push({x:$,z:K,y:Math.max(dt+.11,ht)}),j+=X(J,nt),J={x:$,z:K,y:ht}}D&&(g=k,u={...b,step:V,approach:I,link:A,route:v.route,length:j})}}}s.set(a,u)}return{doors:s,spans:o,frontages:h}}function jr(r){let t=r.objects.filter(c=>c.source&&(se(c)||c.kind==="parking"));if(!t.length)return;let e=new Map;for(let c of r.routes)(c.kind==="road"||c.kind==="rail"||c.kind==="pier")&&e.set(c,wt(r,c));let{junctions:n}=xe(e,r.settings.size/1e3);function i(){let c=$n(r,e),{doors:a}=Ke(r,e,n,c);return t.filter(f=>{if(f.kind!=="parking")return!a.get(f)?.link;let p=ss(f,e);if(!p)return!0;let d=f.x-Math.sin(f.angle)*f.d/2,m=f.z+Math.cos(f.angle)*f.d/2;return Math.abs(G(c,d,m)-p.y)>.65+p.gap*.23})}let s=new Set(i());if(!s.size)return;let h=r.objects.filter(c=>xt(c)&&!s.has(c)),o=[];for(let[c,a]of e)if(c.kind==="road"){let f=n.filter(d=>d.links.some(m=>m.route===c)),p=9;for(let d of a)if(!(d.length<p||d.length>a.at(-1).length-9||d.bridge)&&(p=d.length+4,!f.some(m=>X(d,m)<m.radius+10)))for(let m of[-1,1]){let x=m<0?c.left:c.right;(x==="foot"||x==="both")&&o.push({p:d,road:c,side:m})}}for(let c of s){let a=o.filter(f=>X(c,f.p)<165).map(f=>({...f,cost:X(c,f.p)+(f.road.id===c.source?0:26)})).sort((f,p)=>f.cost-p.cost);for(let{road:f,side:p,p:d}of a){let m=it(d,p*(Q(f,p)+4+c.d/2)),x={...c,x:m.x,z:m.z,angle:d.angle+(p>0?Math.PI:0),source:f.id};if(!(Math.abs(G(r,x.x,x.z)-d.y)>1.65||h.some(g=>X(x,g)<.51*(Math.hypot(x.w,x.d)+Math.hypot(g.w,g.d)))||!Ze(r,x))){Object.assign(c,x),h.push(c);break}}}let l=new Set(i());r.objects=r.objects.filter(c=>!l.has(c))}function Zr(r,t,e,n=100,i=70,s=75){let h={id:"area"+ne(),kind:"foot",shape:r,points:[],seed:e,w:n,rise:i,cover:s};return je(h,t,!0),h}function Le(r,t){let e=!1,n=t.points;for(let i=0,s=n.length-1;i<n.length;s=i++){let h=n[s],o=n[i];h.z>r.z!=o.z>r.z&&r.x<(o.x-h.x)*(r.z-h.z)/(o.z-h.z)+h.x&&(e=!e)}return e}function da(r){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let s of r.points)t=Math.min(t,s.x),e=Math.min(e,s.z),n=Math.max(n,s.x),i=Math.max(i,s.z);return{x:t,z:e,u:n,v:i}}function ci(r,t,e){let{min:n,north:i,nx:s,nz:h}=rt(r),o=da(t),l=t.shape==="ridge"?t.w:0;for(let c=Math.max(0,Math.ceil((o.z-l-i)/B));c<=Math.min(h,(o.v+l-i)/B);c++)for(let a=Math.max(0,Math.ceil((o.x-l-n)/B));a<=Math.min(s,(o.u+l-n)/B);a++){let f={x:a*B+n,z:c*B+i};ot(r,f.x,f.z)&&(l||Le(f,t))&&e(f,c*(s+1)+a)}}function Jr(r){let t=r.ground??r.heights;for(let[n,i]of r.landDelta??[])t[n]=O(t[n]-i,-36,390);let e=new Map;for(let n of r.shapes??[])n.shape!=="ridge"&&n.shape!=="pond"||(Zt(n),ci(r,n,(i,s)=>{if(n.shape==="pond"){if(Pe(r,i,5)||Tn(r,i,3))return;let m=O(ut(i,n).d/9);e.set(s,N(t[s],-7,m*(2-m))-t[s]);return}if(t[s]<=0)return;let h=1/0,o=0;for(let m=1;m<n.points.length;m++){let x=n.points[m-1],g=n.points[m],u=g.x-x.x,y=g.z-x.z,_=O(((i.x-x.x)*u+(i.z-x.z)*y)/(u*u+y*y||1)),M=(i.x-x.x-_*u)**2+(i.z-x.z-_*y)**2;M<h&&(h=M,o=N(x.peak??70,g.peak??70,_))}let l=m=>Ft(i.x,i.z,m,n.seed??0),c=O(1-Math.sqrt(h)/n.w);if(!c)return;let a=1+(.31*l(79)+.14*l(29)+.075*l(12))*O(o/60),f=n.tileFade&&n.generatedPlot?O((500-Math.max(Math.abs(i.x-n.generatedPlot[0]*1e3),Math.abs(i.z-n.generatedPlot[1]*1e3)))/70):1,p=o*c**1.65*a*O(t[s]/6)*f*f*(3-2*f),d=e.get(s)??0;d>=0&&p>d&&e.set(s,p)}));for(let n of r.shapes??[])n.shape==="beach"&&(Zt(n),vn(r,n,(i,s,h)=>{let o=t[i]+(e.get(i)??0);e.set(i,N(o,h,s)-t[i])}));r.landDelta=[];for(let[n,i]of e){let s=O(+(t[n]+i).toFixed(3),-36,390);s!==t[n]&&r.landDelta.push([n,s-t[n]]),t[n]=s}}function us(r){return(r.shapes??[]).filter(t=>t.shape==="clearing")}var $e=12,En=180;function $r(r){if(!["coast","valley"].includes(r.land)||r.water<8)return;let t=r.seed===An.seed?0:Pt(r.seed)()*6.28,e=Math.round(O(53+(r.water-35)*.95,$e,100)),n={id:"river"+r.seed,kind:"river",w:e,depth:13,bank:26,smooth:!0,knots:[],points:[]};for(let i=-500;i<=(r.land==="coast"?400:500);i+=50){let s=r.land==="coast"?O((i-80)/240):0,o=20+(Math.sin(i/121+t)*61+Math.sin(i/79+t*.6)*11+10*Ft(0,i,185,r.seed))*(1-s*s*.64),l=r.land==="coast"?O((i-140)/222):0,c=Math.round(O(e*(.78+.22*(i+500)/1e3)+6*Ft(o,i,155,r.seed)+64*l*l*(3-2*l),$e,En));n.knots.push({x:o,z:i,width:c})}return ma(n,5)||Zt(n),n}function pa(r,t,e,n){let i=r.points[t-1],s=r.points[t],h=s.x-i.x,o=s.z-i.z,l=O(((e-i.x)*h+(n-i.z)*o)/(h*h+o*o||1));return{radius:N(i.width??r.w,s.width??r.w,l)*.5,d:Math.hypot(e-i.x-l*h,n-i.z-l*o)}}function li(r){let t=r.routes.filter(i=>i.kind==="river");if(!t.length){r.ground&&(r.heights=r.ground,delete r.ground);return}let e=r.ground??=r.heights.slice(),n=r.heights=e.slice();for(let i of t)fs(r,i,(s,h,o)=>{let l=e[s],c=i.bank??18,a=i.depth??12,f=i.shore==="sand"?i.beach??12:0,p=O((h-f)/c),d=Math.min(l,.35+Math.max(0,h)*.09),m=h<=0?-a*(1-((h+o)/o)**2):f>0?N(d,l,p*p*(3-2*p)):i.shore==="rock"?l*Math.sqrt(p):l*p*(2-p),x=m;if(h>0&&i.shore&&i.shore!=="natural"){let{nx:g,min:u,north:y}=rt(r),_=u+s%(g+1)*B,M=Math.floor(s/(g+1))*B+y,b=O(h/c),w=1;for(let v of r.routes)if(v.kind==="road"||v.kind==="rail")for(let S of[v.points[0],v.points.at(-1)])w=Math.min(w,O((Math.hypot(S.x-_,S.z-M)-v.w-28)/15));x=N(l*b*(2-b),m,w)}x<n[s]&&(n[s]=Math.round(x*100)/100)})}function fs(r,t,e){let{min:n,nx:i,north:s,nz:h}=rt(r),o=(t.bank??18)+(t.shore==="sand"?t.beach??12:0);for(let l=1;l<t.points.length;l++){let c=t.points[l-1],a=t.points[l],f=Math.max(c.width??t.w,a.width??t.w)*.5+o,p=(y,_)=>Math.max(0,Math.ceil((Math.min(y,_)-f-s)/B)),d=(y,_)=>Math.min(h,Math.floor((Math.max(y,_)+f-s)/B)),m=Math.max(0,Math.ceil((Math.min(c.x,a.x)-f-n)/B)),x=Math.min(i,Math.floor((Math.max(c.x,a.x)+f-n)/B)),g=p(c.z,a.z),u=d(c.z,a.z);for(let y=g;y<=u;y++)for(let _=m;_<=x;_++){let M=y*(i+1)+_,{d:b,radius:w}=pa(t,l,_*B+n,y*B+s);b<w+o&&e(M,b-w,w)}}}function ma(r,t=12){let e=r.knots;if(e.length<3)return 0;let n=new Set([0,e.length-1]),i=[[0,e.length-1]];for(;i.length;){let[s,h]=i.pop(),o=e[s],l=e[h],c=l.x-o.x,a=l.z-o.z,f=t,p=-1;for(let d=s+1;d<h;d++){let m=e[d],x=O(((m.x-o.x)*c+(m.z-o.z)*a)/(c*c+a*a||1)),g=Math.hypot(m.x-o.x-x*c,m.z-o.z-x*a),u=Math.abs((m.width??r.w)-N(o.width??r.w,l.width??r.w,x))/2,y=g+u;y>f&&(f=y,p=d)}p>0&&(n.add(p),i.push([s,p],[p,h]))}if(n.size===e.length)return 0;r.knots=e.filter((s,h)=>n.has(h));for(let s=0;s<e.length;s++)n.has(s)&&(n.has(s-1)||delete e[s].incoming,n.has(s+1)||delete e[s].outgoing);return Zt(r),e.length-n.size}var ds={de:"Deutschland",jp:"Japan",gb:"Gro\xDFbritannien",us:"USA",fr:"Frankreich"},ps={modern:"Modern",alpine:"Alpin",japan:"Japan",med:"Mediterran",brick:"Backstein"},to={decor:"Kulisse",home:"Bewohnbar",npc:"NPC-Geb\xE4ude",shop:"Gesch\xE4ft",quest:"Questort",service:"Infrastruktur"},eo={surface:"Fahrbahn",stripe:"Fahrstreifen",sign:"Pfeile & Zeichen",crosswalk:"Zebrastreifen",walk:"Gehweg"},Ot=180,B=1e3/Ot,no={auto:"Automatisch",bridge:"Br\xFCcke",solid:"Fundament",slope:"B\xF6schung"},io={none:"Keine",left:"Links",right:"Rechts",both:"Beidseitig"},ms={none:"Keine",foot:"Gehweg",bike:"Radweg",both:"Rad + Gehweg"},so={auto:"Automatisch",manual:"Treppe",off:"Stufenlos"},zr=22,ga=r=>r==="both"?6:r==="foot"||r==="bike"?3:0,ee=(r,t)=>r.parking==="both"||r.parking===(t<0?"left":"right"),xa=(r,t)=>r.w/2+ga(t<0?r.left:r.right),Q=(r,t)=>xa(r,t)+(ee(r,t)?6.5:0),ya=["field","meadow","hedge"],Mt=r=>ya.includes(r),ro={grain:"Getreide",greens:"Gem\xFCse",lavender:"Lavendel",soil:"Ackerboden"},oo={wild:"Blumenwiese",grass:"Grasland",dry:"Sommerwiese"},ao={auto:"Automatisch",front:"Vorne",right:"Rechts",back:"Hinten",left:"Links"},co=r=>r.kind==="stop"&&!r.taxi||r.kind==="station"||r.kind==="konbini",An={land:"coast",seed:28471,size:1e3,relief:65,coastWidth:52,cliffs:18,datum:12,ranges:!0,water:35,density:55,maxSlope:32,town:!0,autoLots:!0,country:"de",styleSet:"modern"};var O=(r,t=0,e=1)=>Math.max(t,Math.min(r,e)),N=(r,t,e)=>r+(t-r)*e,X=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z);function Pt(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296)}function hi(r,t,e){let n=Math.imul(r,1836311903)^Math.imul(t,2971215073)^Math.imul(e,1234567);return n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/2147483648-1}function Jt(r){let t=O(r);return t*t*(3-2*t)}function Ft(r,t,e,n){r/=e,t/=e;let i=Math.floor(r),s=Math.floor(t),h=Jt(r-i),o=Jt(t-s);return N(N(hi(i,s,n),hi(i+1,s,n),h),N(hi(i,s+1,n),hi(i+1,s+1,n),h),o)}function rt(r){let{left:t=0,right:e=0,top:n=0,bottom:i=0,plots:s}=r.tiles??{},h=1+t+e,o=1+n+i;return{min:-500-t*1e3,max:500+e*1e3,north:-500-n*1e3,south:500+i*1e3,nx:Ot*h,nz:Ot*o,cols:h,rows:o,count:s?.length??h*o,center:(e-t)*500,centerZ:(i-n)*500}}function lo(r){let{cols:t,rows:e}=rt(r);return r.tiles?.plots??Array.from({length:t*e},(n,i)=>[i%t-(r.tiles?.left??0),Math.floor(i/t)-(r.tiles?.top??0)])}function ot(r,t,e){if(!r.tiles?.plots){let{min:n,max:i,north:s,south:h}=rt(r);return t>=n&&t<=i&&e>=s&&e<=h}for(let[n,i]of r.tiles.plots)if(Math.abs(t-n*1e3)<=500.000001&&Math.abs(e-i*1e3)<=500.000001)return!0;return!1}function G(r,t,e){let{min:n,nx:i,north:s,nz:h}=rt(r),o=O((t-n)/B,0,i-1e-5),l=O((e-s)/B,0,h-1e-5),c=Math.floor(o),a=Math.floor(l),f=a*(i+1)+c,p=o-c,d=l-a,m=r.heights;return p+d<=1?m[f]+(m[f+1]-m[f])*p+(m[f+i+1]-m[f])*d:m[f+i+2]+(m[f+i+1]-m[f+i+2])*(1-p)+(m[f+1]-m[f+i+2])*(1-d)}function _a(r,t=!1,e){let{seed:n,land:i}=r,s=Pt(n),h=n===An.seed?0:s()*6.28,o=[],l=(a,f,p,d)=>o.push([a+(s()-.5)*95,f+(s()-.5)*85,p,d*(.86+.25*s())]);if(i==="coast")l(-388,-318,306,150),l(-220,-398,271,211),l(-90,-330,185,118),l(283,-419,275,138),l(452,-277,188,78),l(-487,34,201,57),l(-356,339,139,32);else if(i==="valley")for(let a=0;a<5;a++)for(let f of[-1,1])l(f*(383+s()*80),a*223-441,250+s()*100,94+s()*105);else if(i==="mountains")for(let a=0;a<17;a++){let f=a/17*Math.PI*2;l(Math.cos(f)*431,Math.sin(f)*429,207+s()*155,123+s()*166)}e&&r.ranges!==!1&&o.length&&r.relief>0&&((i==="coast"?[[0,1,2],[3,4],[5,6]]:i==="valley"?[[0,2,4,6,8],[1,3,5,7,9]]:[[0,1,2,3,4],[4,5,6,7,8],[8,9,10,11,12],[12,13,14,15,16,0]]).forEach((f,p)=>{let d=f.map(g=>{let[u,y,,_]=o[g];return{x:O(u,-490,490),z:O(y,-490,490),peak:Math.round(_*r.relief/65)}}),m=Math.round(f.reduce((g,u)=>g+o[u][2],0)/f.length*.82),x=Zr("ridge",d,n+p,m,d[0].peak);x.id="range"+n+"a"+p,x.generatedPlot=[0,0],e.push(x)}),o.length=0);let c=[];for(let a=0;a<=Ot;a++)for(let f=0;f<=Ot;f++){let p=f*B-500,d=a*B-500,m=b=>Ft(p,d,b,n),x=m(26)*.55+m(13)*.3+m(7)*.15,g=m(145)*.55+m(65)*.32+x*.32,u=0;for(let[b,w,v,S]of o){let T=O(1-Math.hypot(p-b,d-w)/v);u=Math.max(u,T**1.45*S)}let y=u*(1+.53*g+.11*x)+Jt(u/48)*(17*m(62)+6*x),M=(r.datum??12)+g*10+5*m(234)+x*1.1+(y+5*g)*r.relief/65;if(i==="flat")M=r.datum??12;else if(i==="mountains"){let b=Math.hypot((p-100)*1.12,d+133)-113+m(63)*15+g*23;M=N(-17,M,Jt((b+62)/113))}else{if(t){let b=20+Math.sin(d/89+h)*75+Math.sin(d/44+.5*h)*18+27*m(121),w=i==="coast"?Jt((d-140)/222):0,v=Math.abs(p-b)-27-7*g-63*w;M=N(-13,M,Jt((v+21)/52))}if(i==="coast"){let b=Math.min(293-d+65*Math.sin(p/107+.35+h)+42*m(125)+x*11,423-p+62*Math.sin(d/137+h)+26*g),w=Jt(((r.cliffs??18)*.018-1+.95*m(160)+.28*g)*1.8),v=r.coastWidth??52,S=N(-17+g*3,3,Jt((b+74)/77))+Math.max(0,M-3)*Jt((b-2)/(v+9));M=N(S,N(-22,M+16,Jt((b+19)/24)),w)}}c.push(+O(M+(35-r.water)*.48,-36,360).toFixed(2))}return c}function ut(r,t){let e=1/0,n=t.points[0],i=0;for(let s=1;s<t.points.length;s++){let h=t.points[s-1],o=t.points[s],l=o.x-h.x,c=o.z-h.z,a=O(((r.x-h.x)*l+(r.z-h.z)*c)/(l*l+c*c||1)),f=h.x+l*a,p=h.z+c*a,d=(f-r.x)**2+(p-r.z)**2;d<e&&(n={x:f,z:p},e=d,i=Math.atan2(c,l))}return{point:n,d:Math.sqrt(e),angle:i}}function ba(r,t,e=9){let n;for(let i of r.routes){if(i.kind!=="road"&&i.kind!=="foot")continue;let s=ut(t,i),h=Math.sin(s.angle),o=Math.cos(s.angle),l=(t.z-s.point.z)*o-(t.x-s.point.x)*h<0?-1:1,c=l*(Q(i,l)+(i.kind==="road"?.62:-.08)),a={x:s.point.x-h*c,z:s.point.z+o*c},f=X(a,t);f<e&&ot(r,a.x,a.z)&&(n={point:a,route:i,side:l},e=f)}return n}function Je(r,t){let e=ut(t,r),n=(t.z-e.point.z)*Math.cos(e.angle)-(t.x-e.point.x)*Math.sin(e.angle);return e.d-Q(r,n)}var Pe=(r,t,e)=>r.routes.some(n=>n.kind!=="river"&&Je(n,t)<e),Tn=(r,t,e)=>r.objects.some(n=>n.kind!=="tree"&&!Mt(n.kind)&&(n.x-t.x)**2+(n.z-t.z)**2<(Math.max(n.d,n.w)*.56+e)**2);function ge(r,t=4){let e=[r[0]];for(let n=1;n<r.length;n++){let i=r[n-1],s=r[n],h=Math.ceil(X(i,s)/t);for(let o=1;o<=h;o++)e.push({x:N(i.x,s.x,o/h),z:N(i.z,s.z,o/h)})}return e}function Ma(r){let t=r;for(let e=0;e<3;e++){let n=[t[0]];for(let i=1;i<t.length;i++){let s=t[i-1],h=t[i];for(let o of[.25,.75])n.push({x:N(s.x,h.x,o),z:N(s.z,h.z,o)})}n.push(t[t.length-1]),t=n}return t}function ls(r,t,e){let n=G(r,t.x,t.z),i=1e3/r.settings.size,s=O(e*.46,3.8*i,10*i),h=Math.tan((r.settings.maxSlope??32)*Math.PI/180);if(n<=.45*i||!ot(r,t.x-s,t.z)||!ot(r,t.x+s,t.z)||!ot(r,t.x,t.z-s)||!ot(r,t.x,t.z+s))return!1;for(let o of[s*.38,s])for(let l=0;l<8;l++){let c=l*Math.PI/4,a=G(r,t.x+Math.cos(c)*o,t.z+Math.sin(c)*o);if(a<=.18*i||Math.abs(a-n)>h*o)return!1}return!0}function Kr(r,t,e,n=!1,i){let s=(n?9+e()*6:9+e()*17)*1e3/r.settings.size;ls(r,t,s*.5)&&r.objects.push({...t,...n?{palm:!0}:{},...i?{zone:i}:{},kind:"tree",w:s*.5,d:s*.5,h:s,angle:e()*6.28,style:e()})}function Qr(r,t,e,n="mixed",i){let s=ge(t.points,3);for(let h of[1,-1]){let o=12;for(let l=1;l<s.length;l++){let c=s[l-1],a=s[l];if(o-=X(c,a),o>0)continue;let f=Math.atan2(a.z-c.z,a.x-c.x),p=11+e()*10,d=12+e()*8,m=Q(t,h)+4+d*.5,x=a.x-Math.sin(f)*h*m,g=a.z+Math.cos(f)*h*m,u=i?X({x,z:g},i):180;if(o=p+3+3*e(),!ot(r,x-22,g-22)||!ot(r,x+22,g+22)||G(r,x,g)<6||G(r,x,g)>31||i&&u>238||Pe(r,{x,z:g},Math.max(p,d)*.51+1)||Tn(r,{x,z:g},p*.46)||e()<.06)continue;let y=u<104&&e()<.32;r.objects.push({kind:n==="mixed"?y?"tower":e()<.14?"shop":"house":n,source:t.id,architecture:t.architecture??r.settings.styleSet,x,z:g,w:p,d,h:y?30+e()*30:n==="shop"?10:9+e()*(u<131?20:11),style:e(),angle:f+(h>0?Math.PI:0)});let _=r.objects.at(-1);if(r.settings.autoLots!==!1&&["tower","shop"].includes(_.kind)&&t.kind==="road"){let M=p/2+13,b={x:x+Math.cos(f)*M,z:g+Math.sin(f)*M};ot(r,b.x,b.z)&&G(r,b.x,b.z)>2&&Math.abs(G(r,b.x,b.z)-G(r,x,g))<2&&!Pe(r,b,7)&&!Tn(r,b,8)&&(r.objects.push({...b,kind:"parking",w:18,d:13,h:1,angle:_.angle,style:_.style,source:t.id}),o+=21)}}}}function va(r){let t=Pt(r.settings.seed),e=r.settings.land==="coast",n=r.settings.land==="flat",i=(s,h=14,o=!0,l="road")=>{let c=s.map(([f,p])=>({x:f,z:p})),a=o?Ma(c):c;if(l==="road"){if(G(r,a[0].x,a[0].z)<3||G(r,a.at(-1).x,a.at(-1).z)<3){a=ge(a,5);for(let f=0;f<2;f++){for(;a.length&&G(r,a[0].x,a[0].z)<3;)a.shift();a.reverse()}}if(a.length<2)return}r.routes.push({kind:l,w:h,points:a})};if(e)i([[-500,240],[-371,174],[-328,109],[-292,47],[-205,27],[-76,27],[63,27],[143,27],[236,72],[312,34],[340,-67],[280,-188],[320,-278],[500,-312]],18),i([[-214,27],[-214,-137],[-200,-199],[-80,-228],[40,-287],[87,-400],[58,-500]],14),i([[-303,52],[-316,-38],[-246,-122],[-148,-119],[-48,-114],[74,-115],[207,-132],[292,-155]],13),i([[-372,174],[-226,181],[-91,193],[24,138],[174,139],[237,162],[276,251],[257,354]],13),i([[142,139],[142,27],[142,-66],[183,-128],[239,-239],[246,-339]],14),i([[236,72],[236,-52],[266,-145]],11),i([[151,-43],[332,-43]],10,!1),i([[-214,27],[-214,181]],13,!1),i([[-130,-116],[-130,186]],12,!1),i([[-298,104],[-43,104]],11,!1),i([[-297,-47],[-130,-47]],11,!1),i([[-77,27],[-77,104]],11,!1),i([[-213,181],[-217,245],[-260,302]],3,!0,"pier");else{i([[-80,-500],[-114,-331],[-240,-193],[-176,-57],[-176,168],[-59,262],[-109,393],[-60,500]],17),i([[-405,224],[-289,110],[-185,75],[288,75],[322,0],[263,-323]],16),i([[-212,-126],[-96,-143],[69,-56],[204,-36],[203,173],[129,213],[-175,169]],13);for(let s of[-96,-23,121])i([[s,s===121?-43:s===-96?-130:-100],[s,s<0?180:206]],12,!1);i([[-181,-9],[201,-9]],12,!1),n&&i([[-500,-245],[500,-245]],12,!1)}for(let s of r.routes)if(s.kind==="pier"&&!s.harbor){let h=ba(r,s.points[0],26);if(h){let o=h.point,l=s.points.at(-1),c=Math.min(1,63/X(o,l)),a={x:N(o.x,l.x,c),z:N(o.z,l.z,c)};s.points=[o,{x:N(o.x,a.x,.54),z:N(o.z,a.z,.54)},a],delete s.knots}}Wr(r);for(let s of r.routes)s.kind==="road"&&Qr(r,s,t,"mixed",{x:-148,z:35});if(e)for(let s of r.routes.slice(0,7))Qr(r,s,t,"mixed",{x:233,z:-19})}function ho(r,t="Unbenannte Karte"){let e=[],n={format:"levelbox-1",settings:{...r},name:t,heights:_a(r,!1,e),shapes:e,routes:[],objects:[]};Jr(n);let i=$r(r);if(i&&(n.routes.push(i),li(n),n.routes.pop()),r.town){let l=n.ground?n.heights.slice():void 0;va(n),l&&n.ground&&n.heights.forEach((c,a)=>{c!==l[a]&&(n.ground[a]=c)}),ri(n)}i&&n.routes.push(i),r.town&&jr(n);let s=Pt(r.seed),{density:h,seed:o}=r;for(let l=0;l<h*119;l++){let c=s()*990-495,a=s()*990-495,f=G(n,c,a);f<5||f>115+s()*28||Ft(c,a,87,o+7)+Ft(c,a,34,o+8)*.62+Ft(c,a,14,o+9)*.28<.38-h*.005-(f>24?.18:0)&&s()>.05||Pe(n,{x:c,z:a},6)||Tn(n,{x:c,z:a},6)||Kr(n,{x:c,z:a},s)}return n.objects.forEach((l,c)=>{l.id="o"+o+"a"+c,l.kind==="tree"&&(l.zone="tile0x0tree")}),Hr(n),n}var Bt=(r,t)=>{let e=ut(t,r);return(t.z-e.point.z)*Math.cos(e.angle)-(t.x-e.point.x)*Math.sin(e.angle)<0?-1:1};function xs(r,t,e,n,i,s,h=Bt(t,n)){let o=e.at(-1).length,l=Math.min(o/2,i/2+2),c=tt(e,O(At(t,n)*o,l,o-l)),{x:a,z:f}=it(c,h*(Q(t,h)+s/2+1.5));return{x:a,z:f,angle:c.angle+(h>0?Math.PI:0),attached:t.id,offset:c.y-G(r,a,f)-.65}}function Qe(r,t,e){let n=Math.min(e.w*.85,t-3),i=n/2+1;return{width:n,center:O(At(r,e)*t,i,t-i)}}function ys(r,t){if(!t.id)return[];let e=t.points.reduce((n,i,s)=>s?n+X(i,t.points[s-1]):n,0);return r.objects.filter(n=>n.kind==="station"&&(n.attached===t.id||n.lines?.includes(t.id)||t.yard&&t.yard===n.id)).flatMap(n=>{let i=At(t,n),s=t.yard?-Bt(t,n):Bt(t,n);n.attached!==t.id&&e>=11&&(i=Qe(t,e,n).center/e);let h=s<0?0:(t.tracks??1)-1,o=[{o:n,f:i,lane:h}];return n.attached===t.id&&n.opposite&&(t.tracks??1)>1&&o.push({o:n,f:i,lane:(t.tracks??1)-1-h}),o}).sort((n,i)=>n.f-i.f)}var uo=r=>r.kind==="rail"||r.kind==="tunnel"&&r.interior==="rail",Kt=r=>r.kind==="tunnel"?Qn(r).count:r.tracks??1;function ui(r,t){let e=r.kind==="tunnel"?Qn(r).pitch:r.w/Kt(r),n=Math.min(1/t,e/1.76);return{head:.07*n,offset:(1.435+.07)*.5*n,tieLength:Math.min(2.6/t,e*.94),tieWidth:.26/t,tieSpacing:.62/t,carWidth:Math.min(3/t,e*.9)}}function fo(r,t,e){for(let[n,i]of t){if(n.kind!=="rail"||!n.id||i.length<2)continue;let s=i.at(-1).length,h=new Set,o=ys(r,n).flatMap(({o:c,f:a})=>{if(h.has(c))return[];h.add(c);let f=a*s,p=(n.id===c.attached?c.w:Qe(n,s,c).width)/2+.05;return[{start:Math.max(0,f-p),end:Math.min(s,f+p),y:tt(i,f).y}]});if(!o.length)continue;let l=e.flatMap(c=>c.links.filter(a=>a.route===n).map(a=>({start:a.at-c.radius,end:a.at+c.radius})));for(let[c,a]of o.entries()){let{start:f,end:p}=a,d=o[c-1]?.end??0,m=o[c+1]?.start??s;for(let u of l)u.end<=f&&(d=Math.max(d,u.end)),u.start>=p&&(m=Math.min(m,u.start));if(l.some(u=>u.start<p&&u.end>f))continue;for(let u of[f,p]){let y=i.findIndex(_=>_.length>=u);y>0&&Math.min(i[y].length-u,u-i[y-1].length)>.001&&i.splice(y,0,tt(i,u))}let x=u=>{let y=O(u);return y*y*(3-2*y)},g=O((p-f)*1.25,22,82);for(let u of i){let y=u.length;if(y<d||y>m)continue;let _=y<f?x((f-y)/Math.min(g,f-d)):y>p?x((y-p)/Math.min(g,m-p)):0;u.y=a.y+(u.y-a.y)*_}}}}function po(r,t){return t.flatMap(e=>{let n=e.kind==="crossing"&&e.links.find(i=>i.route===r);return n?[{at:n.at,radius:e.radius}]:[]})}function _s(r,t,e){let n=1;for(let i of r)n=Math.min(n,O((Math.abs(i.at-t)-i.radius)*e/5));return .045+(.23/e-.045)*n}function gs(r,t){if(r.kind==="tunnel"){let{count:e,pitch:n,center:i}=Qn(r);return i+n*(t-(e-1)/2)}return r.w*((t+.5)/Kt(r)-.5)}function Sa(r,t){let e=[];for(let[n,i]of r)if(!(n.kind!=="tunnel"||!uo(n)||i.length<2))for(let s of[i[0],i.at(-1)]){let h=[{route:n,at:s.length}];for(let[o,l]of r)if(!(o.kind!=="rail"||!l.length))for(let c of[l[0],l.at(-1)])X(s,c)>.45||Math.abs(c.y-s.y)>1.5||(s===i[0]==(c===l[0])?-1:1)*Math.cos(s.angle-c.angle)<.25||h.push({route:o,at:c.length});h.length>1&&e.push({x:s.x,z:s.z,y:s.y,angle:s.angle,kind:"switch",links:h,radius:n.w*.5})}return e.length?[...t,...e]:t}function mo(r,t){let e=new Map;for(let n of Sa(r,t)){if(n.kind!=="switch"||n.continuation)continue;let i=n.links.filter(o=>uo(o.route)),s=i.find(o=>o.route.kind==="tunnel")??i.find(o=>Math.min(o.at,r.get(o.route).at(-1).length-o.at)>=.5);if(!s)continue;let h=tt(r.get(s.route),s.at);for(let o of i){if(o===s)continue;let{route:l,at:c}=o,a=r.get(l),f=a.at(-1).length;if(Math.min(c,f-c)>=.5)continue;let p=c<f/2?1:-1,d=Math.min(f*.45,28),m=tt(a,c),x=tt(a,O(c+p*d,0,f)),g=Math.cos(m.angle-h.angle),u=Kt(l),y=Kt(s.route),_=(x.z-h.z)*Math.cos(h.angle)-(x.x-h.x)*Math.sin(h.angle),M=g>=0,b=e.get(l)??[];for(let w=0;w<u;w++){let v=M?w:u-1-w,S=u<y&&_>=0?y-u+v:Math.min(y-1,v),T=it(h,gs(s.route,S));M||(T.angle+=Math.PI),b.push({at:c,lane:w,host:s.route,hostLane:S,run:d,source:it(m,gs(l,w)),target:T})}e.set(l,b)}}return e}function tn(r,t,e,n=[]){let i=it(t,gs(r,e));for(let s of n){if(s.lane!==e)continue;let h=O(Math.abs(t.length-s.at)/s.run),o=1-h*h*(3-2*h),{source:l,target:c}=s;i.x+=(c.x-l.x)*o,i.z+=(c.z-l.z)*o,i.y+=(c.y-l.y)*o;let a=c.angle-l.angle;i.angle+=Math.atan2(Math.sin(a),Math.cos(a))*o}return i}var go=[0,5.5,11,16.5,22];function en(r){let t=r.lanes??2,e=t===1?1:O(r.forwardLanes??Math.ceil(t/2),1,t-1),n=t===1?1:t-e,i=r.traffic==="left";return{count:t,forward:e,back:n,divider:i?e:n}}function xo(r,t,e){let{count:n,forward:i,back:s}=en(r);return(r.traffic==="left"?-1:1)*t*r.w*(.5-(e%(t>0?i:s)+.5)/n)}var wa=(r,t)=>r.routes.find(e=>e.kind==="rail"&&!e.yard&&e.id&&e.id===t.attached),Ta=(r,t)=>r.routes.filter(e=>e.kind==="rail"&&!e.yard&&e.id&&e.id!==t.attached&&ut(t,e).d<115);function bs(r,t,e=.5){return[r.angle,t.angle].every(n=>[n,n+Math.PI/2].every(i=>{let s=h=>(h.w*Math.abs(Math.cos(i-h.angle))+h.d*Math.abs(Math.sin(i-h.angle)))/2;return Math.abs(Math.cos(i)*(r.x-t.x)+Math.sin(i)*(r.z-t.z))<s(r)+s(t)+e}))}function Ms(r,t){let e=Math.cos(t.angle),n=Math.sin(t.angle),i=Math.max(2,Math.ceil(t.w/5)),s=Math.max(2,Math.ceil(t.d/5));for(let h=0;h<=i;h++)for(let o=0;o<=s;o++){let l=(h/i-.5)*t.w,c=(o/s-.5)*t.d,a=t.x+l*e-c*n,f=t.z+l*n+c*e;if(!ot(r,a,f)||G(r,a,f)<.45)return!1}return!0}function yo(r,t,e,n,i){let s=tt(t,e);if(i.some(l=>(l.kind==="switch"||l.kind==="railcross"||l.kind==="crossing")&&l.links.some(c=>c.route===r&&Math.abs(e-c.at)<n/2+l.radius+3)))return!1;let h=e-n/2,o=e+n/2;return![tt(t,h),...t.filter(l=>l.length>h&&l.length<o),tt(t,o)].some(l=>{let c=(l.z-s.z)*Math.cos(s.angle)-(l.x-s.x)*Math.sin(s.angle);return bt(r,l)||Math.abs(c)>.11||Math.abs(l.y-s.y)>Math.max(1.25,n*.052)})}function _o(r,t,e,n,i,s){let h=e.at(-1).length,o=i/2+2;if(h<i+2)return;let l=O(At(t,n)*h,o,h-o),c=o+Math.max(7,t.w*.45),a=Math.max(0,l-c),f=Math.min(h,l+c),p=tt(e,a),d=tt(e,f),m=X(p,d);if(m<(f-a)*.9)return;let x=(d.x-p.x)/m,g=(d.z-p.z)/m,u=S=>(S.z-p.z)*x-(S.x-p.x)*g;if(e.every(S=>S.length<a||S.length>f||Math.abs(u(S))<.035))return t;let y=Math.max(16,t.w*1.6);if(s.some(S=>!S.links.some(T=>T.route.yard)&&S.links.some(T=>T.route===t&&T.at>a-y&&T.at<f+y)))return;let _=[],M=!1,b=0,w=S=>{(!_.length||X(S,_.at(-1))>.002)&&_.push({x:S.x,z:S.z})};for(let S of e){let T=b<t.points.length&&X(S,t.points[b])<.001;if(T&&b++,S.length>=a&&S.length<=f){if(Math.abs(u(S))>Math.min(11,i*.32)||bt(t,S))return;continue}S.length>f&&!M&&(w(p),w(d),M=!0);let C=Math.min(y,S.length<a?a:h-f),E=O(1-Math.max(a-S.length,S.length-f)/C);if(!T&&!E)continue;let R=u(S)*E*E*(3-2*E);S.length===0||S.length===h?w(S):w({x:S.x+R*g,z:S.z-R*x})}f===h&&(w(p),w(d));let v={...t,points:_};if(!(_.some(S=>!ot(r,S.x,S.z))||r.objects.some(S=>xt(S)&&S.attached!==t.id&&ie(S,v,r)&&!ie(S,t,r))))return v}function bo(r,t){for(let e of r.objects)if(e.kind==="station")for(let n of r.routes){if(n.kind!=="rail"||!n.id||n.yard||!(e.attached===n.id||e.lines?.includes(n.id)))continue;let i=wt(r,n),s=i.at(-1).length;if(i.length<2||s<11)continue;let h=e.attached===n.id?Math.min(e.w,s-4):Qe(n,s,e).width,o=_o(r,n,i,e,h,t);o&&o!==n&&(n.points=o.points)}}function Ea(r,t,e,n,i,s,h,o){for(let l=Math.min(i,e.at(-1).length-4);l>=12;l-=2){let c=o?_o(r,t,e,n,l,o):t;if(!c)continue;let a=c===t?e:wt(r,c),f=a.at(-1).length;if(f<l+3.99)continue;let p=xs(r,c,a,n,l,s,h),d=O(At(c,n)*f,l/2+2,f-l/2-2);if(o){if(yo(t,a,d,l,o)&&Ms(r,{...p,w:l,d:s}))return{...p,w:l};continue}let m=tt(e,d);if(![-1,-.5,.5,1].some(x=>{let g=tt(e,d+x*l/2),u=(g.z-m.z)*Math.cos(m.angle)-(g.x-m.x)*Math.sin(m.angle);return Math.abs(u)>.11||Math.abs(g.y-m.y)>Math.max(1.25,l*.052)}))return{...p,w:l}}}function Aa(r,t,e,n,i){let s=-Bt(e,t),h=n.at(-1).length,o=h*At(e,t),l=Q(e,s)+((e.tracks??1)>1?9:7)+i*11,c=t.w/2+4,a=Math.max(26,l*1.65),f=Math.max(0,o-c-a),p=Math.min(h,o+c+a);if(o-c-f<14||p-o-c<14)return;let d=[],m=Math.ceil((p-f)/3);for(let g=0;g<=m;g++){let u=f+(p-f)*g/m,y=O(Math.min((u-f)/(o-c-f),(p-u)/(p-o-c))),_=tt(n,u),M=it(_,s*l*y*y*(3-2*y));if(!ot(r,M.x,M.z)||G(r,M.x,M.z)<.5||Math.abs(G(r,M.x,M.z)-_.ground)>3||r.routes.some(b=>b!==e&&!b.yard&&["rail","road","river"].includes(b.kind)&&ut(M,b).d<b.w/2+3))return;d.push({x:M.x,z:M.z})}let x={id:"y"+t.id+i,kind:"rail",w:go[1],tracks:1,branch:!0,limit:40,cars:e.cars,points:d,yard:t.id,startHeight:(e.startHeight??0)*(1-f/h)+(e.endHeight??0)*f/h,endHeight:(e.startHeight??0)*(1-p/h)+(e.endHeight??0)*p/h};if(!r.objects.some(g=>xt(g)&&ie(g,x,r)))return x}function Mo(r,t){r.routes=r.routes.filter(n=>!n.yard);let e=r.routes.filter(n=>n.kind==="rail");for(let n of r.objects){if(n.kind!=="station")continue;let i=wa(r,n);if(!i&&(i=e.filter(a=>ut(n,a).d<=45).sort((a,f)=>ut(n,a).d-ut(n,f).d)[0],!i))continue;let s=wt(r,i);if(s.length<2)return"Das Gleis ist zu kurz.";let h=Ea(r,i,s,n,n.w,n.d,Bt(i,n));if(!h)return"Zu wenig gerades Gleis f\xFCr den Bahnhof.";Object.assign(n,h),delete n.yawOffset;let o=-Bt(i,n),l={...n,...xs(r,i,s,n,n.w,5,o),d:5};n.opposite=(i.tracks??1)>1&&Ms(r,l)&&!r.routes.some(a=>a!==i&&!a.yard&&ie(l,a,r))&&!r.objects.some(a=>a!==n&&xt(a)&&bs(a,l));let c=Ta(r,n);if(n.lines?.some(a=>!c.some(f=>f.id===a)))return"Anschluss zu weit entfernt. L\xF6se zuerst die Streckenverbindung.";for(let a of c.filter(f=>n.lines?.includes(f.id))){let f=wt(r,a),{width:p,center:d}=Qe(a,f.at(-1).length,n);if(p<8||!yo(a,f,d,p,[]))return"Die angeschlossene Strecke braucht am Bahnsteig einen freien Abschnitt an Land."}for(let a=0;a<(n.extra??0);a++){let f=Aa(r,n,i,s,a);if(!f||r.routes.length>=1e3)return"Kein freier Platz f\xFCr das Zusatzgleis. Mehr Anlauf an beiden Enden oder seitlichen Abstand lassen.";r.routes.push(f)}}if(t)for(let n of r.routes.filter(i=>i.accessFor)){let i=r.objects.find(h=>h.id===n.accessFor),s=t.objects.find(h=>h.id===n.accessFor);!i||!s||X(i,s)<.05&&Math.abs(i.angle-s.angle)<.001&&i.d===s.d&&i.w===s.w||(r.routes=r.routes.filter(h=>h!==n),Ca(r,i,"walk")?r.routes.at(-1).id=n.id:(delete n.accessFor,r.routes.push(n)))}return""}function vo(r,t,e){let n=[];for(let[i,s]of e){if(i.kind!=="rail")continue;let h=i.id===t.attached&&t.opposite;if(!(h||i.yard===t.id&&t.id||t.lines?.includes(i.id)))continue;let{width:o,center:l}=Qe(i,s.at(-1).length,t);if(o<8)continue;let c=tt(s,h?At(i,t)*s.at(-1).length:l),a=i.yard||h?-Bt(i,t):Bt(i,t),p=!!(i.yard&&i.id==="y"+t.id+((t.extra??1)-1)||h&&!t.extra),d=p?6.5:4.1,m=a===1?i.right:i.left,x=it(c,a*(Q(i,a)+d/2+(m&&m!=="none"?.7:.18))),g={x:x.x,z:x.z,y:x.y,angle:x.angle+(a>0?Math.PI:0),length:o,depth:d,hall:p,route:i,side:a},u={...g,w:o,d,h:4,kind:"station",style:0};!Ms(r,u)||r.objects.some(y=>y!==t&&xt(y)&&bs(y,u,.1))||r.routes.some(y=>y!==i&&ie(u,y,r))||n.push(g)}return n}function Ra(r,t){if(!ot(r,t.x,t.z)||G(r,t.x,t.z)<1)return!1;for(let e of[-1,1])for(let n of[-1,1]){let i=t.x+(e*t.w*Math.cos(t.angle)-n*t.d*Math.sin(t.angle))/2,s=t.z+(e*t.w*Math.sin(t.angle)+n*t.d*Math.cos(t.angle))/2;if(!ot(r,i,s)||G(r,i,s)<1||Math.abs(G(r,i,s)-G(r,t.x,t.z))>3)return!1}return!r.routes.some(e=>ie(t,e,r)||e.kind==="foot"&&wt(r,e).some(n=>kt(t,n,e.w*.5)))&&!r.objects.some(e=>xt(e)&&bs(t,e,1.5))}function Ca(r,t,e){if(!t.id||r.objects.length>=15e3||r.routes.length>=1e3)return!1;let n=e==="bus"||e==="taxi";if(r.objects.some(o=>o.parent===t.id&&o.kind===(n?"stop":e)&&!!o.taxi==(e==="taxi")&&r.routes.some(l=>l.kind==="road"&&l.id===o.attached))||e==="walk"&&r.routes.some(o=>o.accessFor===t.id))return!0;let i=r.routes.filter(o=>o.kind==="road"||e==="walk"&&o.kind==="foot"&&!o.accessFor).filter(o=>ut(t,o).d<150).sort((o,l)=>ut(t,o).d-ut(t,l).d),s=new Map;if(e!=="walk")for(let o of r.routes)(o.kind==="road"||o.kind==="rail")&&s.set(o,wt(r,o));let h=s.size?xe(s,r.settings.size/1e3).junctions:[];for(let o of i){let l=s.get(o)??wt(r,o),c=l.at(-1).length,a=Bt(o,t),f=At(o,t)*c,p=n?14:O(t.w*.8,18,38),d=n?5:15;for(let m of[0,1,-1,2,-2,3,-3,4,-4]){let x=f+m*(e==="walk"?8:p*.68);if(x<0||x>c)continue;let g=tt(l,x);if(bt(o,g))continue;if(e==="walk"){let b=it(g,a*(o.kind==="foot"?0:Q(o,a)+.7)),w={front:0,right:-Math.PI/2,back:Math.PI,left:Math.PI/2},v=Math.atan2(t.x-b.x,b.z-t.z)-t.angle,S=t.face&&t.face!=="auto"?w[t.face]:t.kind==="station"?Math.PI:Math.round(v*2/Math.PI)*Math.PI/2,T=t.angle+S,C=Math.abs(Math.sin(S))>.5,E=(C?t.w:t.d)/2+1,R=(t.doorOffset??0)*(C?t.d:t.w)/200,A={x:t.x-Math.sin(T)*E+Math.cos(T)*R,z:t.z+Math.cos(T)*E+Math.sin(T)*R},L=X(A,b);if(L<2||L>145)continue;let k=!0;for(let D=0;D<=Math.ceil(L);D++){let U=D/Math.ceil(L),I={x:A.x+(b.x-A.x)*U,z:A.z+(b.z-A.z)*U};if(!ot(r,I.x,I.z)||G(r,I.x,I.z)<.35||r.objects.some(z=>xt(z)&&kt(z,I,.65))||r.routes.some(z=>["road","rail"].includes(z.kind)&&ut(I,z).d<z.w/2+.3)){k=!1;break}}if(!k)continue;let P={kind:"foot",w:3,id:"r"+ne(),stairs:"auto",grade:8,points:[{x:b.x,z:b.z},A],accessFor:t.id};return je(P,P.points,!1),r.routes.push(P),!0}if(x<p/2||c-x<p/2||[-1,1].some(b=>{let w=tt(l,x+b*p/2),v=(w.z-g.z)*Math.cos(g.angle)-(w.x-g.x)*Math.sin(g.angle);return bt(o,w)||Math.abs(v)>.6||Math.abs(w.y-g.y)>.75}))continue;let{x:u,z:y}=it(g,a*(Q(o,a)+d/2+1.5)),_={id:"o"+ne(),kind:n?"stop":"parking",angle:g.angle+(a>0?Math.PI:0),taxi:e==="taxi"||void 0,offset:n?g.y-G(r,u,y)-.82:void 0,label:n?(e==="taxi"?"Taxistand":"Bushalt")+" \xB7 "+(t.label??"Bahnhof"):void 0,x:u,z:y,w:p,d,h:e==="bus"?5:1,attached:o.id,style:.5,parent:t.id},M=Zn(_,s,h);if(!(!M||!Ra(r,_)))return n&&(_.offset=M.y-1-G(r,u,y)),r.objects.push(_),!0}}return!1}function nn(r,t){let e=[];if(!r.length)return e;let n=r.at(-1),i=t(n);for(let s of r){let h=t(s);if(i<0!=h<0){let o=i/(i-h);e.push({u:n.u+(s.u-n.u)*o,v:n.v+(s.v-n.v)*o,y:n.y+(s.y-n.y)*o})}h>=0&&e.push(s),n=s,i=h}return e}var Pa={grain:[11767878,15056218,16767875],greens:[8543296,6788420,10336584],lavender:[6642502,7689367,12292822],soil:[6965299,9988169,11435607],wild:[6856777,7843416,12243820],grass:[5804869,7645519,10275688],dry:[10398295,12498777,15914890]};function fi(r){let{min:t,nx:e,north:n,nz:i}=rt(r),s=new Set,h=2,o=(a,f)=>Math.round(a/h)+8192*Math.round(f/h);function l(a,f,p){let d=f.x-a.x,m=f.z-a.z,x=d*d+m*m||1,g=Math.max(1,Math.ceil(Math.sqrt(x)/24));for(let u=0;u<g;u++){let y=a.x+d*u/g,_=a.z+m*u/g,M=y+d/g,b=_+m/g;for(let w=Math.floor((Math.min(y,M)-p)/h)*h;w<=Math.max(y,M)+p;w+=h)for(let v=Math.floor((Math.min(_,b)-p)/h)*h;v<=Math.max(_,b)+p;v+=h){let S=O(((w-a.x)*d+(v-a.z)*m)/x);(w-a.x-S*d)**2+(v-a.z-S*m)**2<p*p&&s.add(o(w,v))}}}for(let a of r.routes)if(a.kind!=="tunnel")for(let f=1;f<a.points.length;f++){let p=a.points[f-1],d=a.points[f];l(p,d,Math.max(p.width??a.w,d.width??a.w)/2+2)}for(let a of r.objects)if(xt(a)){let f=Math.hypot(a.w,a.d)/2+2;for(let p=a.x-f;p<=a.x+f;p+=h)for(let d=a.z-f;d<=a.z+f;d+=h)kt(a,{x:p,z:d},1.6)&&s.add(o(p,d))}let c=(a,f)=>ot(r,a,f)&&!s.has(o(a,f));return(a,f)=>{if(!Mt(a.kind))return;let p=Math.cos(a.angle),d=Math.sin(a.angle),m=Pt(a.style*2147483647>>>0),x=(P,D,U)=>[a.x+p*P-d*D,U,a.z+d*P+p*D];function g(P,D){return{u:(P-a.x)*p+(D-a.z)*d,v:(D-a.z)*p-(P-a.x)*d,y:G(r,P,D)}}let u=a.kind==="field",y=a.kind==="hedge",_=(a.cover??75)/100,[M,b,w]=Pa[u?a.crop??"grain":a.meadow??"wild"],v=a.rowGap??4,S=Math.max(1,Math.round(a.d/v)),T=a.d/S,C=Math.hypot(a.w,a.d)/2+B,E=Math.tan((r.settings.maxSlope??32)*Math.PI/180),R=(P,D)=>u||y||Math.hypot(P/a.w,D/a.d)<=.5;function A(P,D,U){let I=P.map(z=>x(z.u,z.v,z.y+U));for(let z=2;z<I.length;z++)f(I[0],I[z-1],I[z],D)}function L(P,D,U){if(Math.min(P.y,D.y,U.y)<.2||Math.max(P.y,D.y,U.y)-Math.min(P.y,D.y,U.y)>B*E*1.25)return;let I=[P,D,U];for(let H of[-1,1])I=nn(I,q=>a.w/2-H*q.u),I=nn(I,q=>a.d/2-H*q.v);if(I.length<3)return;if(!u&&!y)for(let H=0;H<24&&I.length;H++){let q=H*Math.PI/12;I=nn(I,et=>.495-Math.cos(q)*et.u/a.w-Math.sin(q)*et.v/a.d)}if(I.length<3)return;let z=I.reduce((H,q)=>H+q.u,0)/I.length,V=I.reduce((H,q)=>H+q.v,0)/I.length,[j,,J]=x(z,V,0);if(!c(j,J)||(A(I,y?3561268:u||m()<.8?M:b,.055),!u))return;let W=Math.floor((Math.min(...I.map(H=>H.v))+a.d/2)/T),Y=Math.floor((Math.max(...I.map(H=>H.v))+a.d/2)/T);for(let H=W;H<=Y;H++){let q=(H+.5)*T-a.d/2,et=T*(.1+_*.32),$=nn(nn(I,K=>K.v-q+et),K=>q+et-K.v);$.length<3||(A($,b,.115),A(nn($,K=>K.v-q-et*.56),w,.155))}}for(let P=Math.max(0,Math.floor((a.z-C-n)/B));P<Math.min(i,(a.z+C-n)/B);P++)for(let D=Math.max(0,Math.floor((a.x-C-t)/B));D<Math.min(e,(a.x+C-t)/B);D++){let U=D*B+t,I=P*B+n,z=g(U,I),V=g(U+B,I),j=g(U,I+B),J=g(U+B,I+B);L(z,j,V),L(j,J,V)}if(u&&a.crop==="soil")return;let k=y?Math.ceil(a.w/Math.max(.7,a.d*.35)):Math.min(3e3,Math.round(a.w*a.d*_/(u?5:7)));for(let P=0;P<k;P++){let D=((y?(P+.5)/k:m())-.5)*a.w,U=u?(Math.floor(m()*S)+.5)*T-a.d/2:y?0:(m()-.5)*a.d;if(!R(D,U))continue;let[I,,z]=x(D,U,0),V=G(r,I,z);if(!c(I,z)||V<.45||Math.max(Math.abs(G(r,I+1,z)-V),Math.abs(G(r,I,z+1)-V))>E)continue;let j=a.h*(.67+.33*m());if(y){let J=a.d*(.42+.08*m()),W=(Y,H,q)=>x(D+Math.cos(Y*Math.PI/4)*J*H,U+Math.sin(Y*Math.PI/4)*J*H,V+q);for(let Y=0;Y<8;Y++){let H=W(Y,.84,-.4),q=W(Y+1,.84,-.4),et=W(Y,1,j*.61),$=W(Y+1,1,j*.61);f(H,et,q,3497273),f(q,et,$,4617025),f(et,x(D,U,V+j),$,m()<.55?6525250:7446095)}}else{let J=Math.min(.68,.24+j*.24),W=x(D+.18,U,V+j+.12);f(x(D-J,U,V),W,x(D+J,U,V),b),f(x(D,U-J,V),W,x(D,U+J,V),w);let Y=!u&&(a.meadow??"wild")==="wild"&&m()<.22,H=Y?[16774621,16042820,14775381,11640285][Math.floor(m()*4)]:w,q=Y?.45:.24;f(x(D+.18-q,U-q,V+j),x(D+.18,U+q,V+j+.17),x(D+.18+q,U-q,V+j),H)}}}}function kh(r,t,e=0){let n=e,i=1/0;for(let s of r.routes){if(!["road","foot","bike"].includes(s.kind))continue;let h=ut(t,s),o=Math.max(0,h.d-s.w/2);o>=i||(i=o,n=h.d<.001?h.angle:Math.atan2(t.x-h.point.x,h.point.z-t.z))}return n}function $o(r){for(let t of r.objects)if(t.kind==="lamp"){let e=t.yawOffset??0,n=kh(r,t,t.angle-e)+e;t.angle=Math.atan2(Math.sin(n),Math.cos(n))}}var Fh=r=>1-O(Math.sin((r-6)*Math.PI/12)*2.7+.23);function Qo(r,t){let e=r.settings.size/10;return t.map((n,i)=>({SourceId:n.id,Index:i,Type:"Point",Position:{X:n.x*e,Y:n.z*e,Z:n.y*e},Yaw:n.angle*180/Math.PI,TemperatureK:3e3,IntensityCd:420,RadiusCm:Math.max(800,e*14),NightFactor:Fh(r.hour??14)}))}vr();var _n=r=>new gt(r),Sr=new Map;function Wt(r){return typeof r!="number"?r:(Sr.has(r)||Sr.set(r,_n(r)),Sr.get(r))}var ea={terrain:"Gel\xE4nde",water:"Gew\xE4sser",road:"Stra\xDFen",harbor:"Hafen & Stege",paths:"Geh- & Radwege",rail:"Bahnstrecken",buildings:"Bebauung",forest:"Vegetation"},ta=r=>r.kind==="pier"?"harbor":r.kind==="river"?"water":r.kind==="foot"||r.kind==="bike"?"paths":r.kind==="tree"||Mt(r.kind)?"forest":r.kind==="rail"?"rail":"points"in r?"road":"buildings",$i=class r{constructor(t){this.name=t}name;uv=[];textures=new Map;tex(t,e){let n=t.textures?.[e];if(!n)return this;let i=e+"_"+n;return this.textures.has(i)||this.textures.set(i,new r(this.name)),this.textures.get(i)}paint(t,e,n,i,s,h,o,l=0,c=1){let a=this.tex(t,e);if(a===this){this.quad(n,i,s,h,o);return}a.quad(n,i,s,h,16777215),a.uv.push(0,l,1,l,1,c,1,c,0,c,0,l)}pos=[];rgb=[];ranges=[];vertex(t,e){this.pos.push(...t);let n=Wt(e);this.rgb.push(O(n.r),O(n.g),O(n.b))}tri(t,e,n,i,s=i,h=i){this.vertex(t,i),this.vertex(e,s),this.vertex(n,h)}quad(t,e,n,i,s){this.tri(t,e,n,s),this.tri(n,i,t,s)}end(t){for(let e of this.textures.values())e.end(t);this.ranges.push({end:this.pos.length/9,entity:t})}mesh(t=!1){let e=new Ve;if(e.setAttribute("position",new Ee(this.pos,3)),e.setAttribute("color",new Ee(this.rgb,3)),this.uv.length&&e.setAttribute("uv",new Ee(this.uv,2)),e.computeVertexNormals(),this.name==="terrain"||this.name==="forest"&&!t){let s=e.getAttribute("normal"),h=e.getAttribute("position"),o=new Map,l=c=>this.name==="terrain"?Math.round(h.getX(c)*1e4)*2e7+Math.round(h.getZ(c)*1e4):Math.round(h.getX(c)*5e3)*1e9+Math.round(h.getZ(c)*5e3)*3e4+Math.round(h.getY(c)*5e3);for(let c=0;c<h.count;c++){if(this.name==="terrain"&&s.getY(c)<=.001)continue;let a=l(c),f=o.get(a)??new F;f.x+=s.getX(c),f.y+=s.getY(c),f.z+=s.getZ(c),o.set(a,f)}for(let c of o.values())c.normalize();for(let c=0;c<h.count;c++){if(this.name==="terrain"&&s.getY(c)<=.001)continue;let a=o.get(l(c));s.setXYZ(c,a.x,a.y,a.z)}}let n=new Hn({vertexColors:!0,side:ar}),i=new Ae(e,n);return i.name=this.name,i.receiveShadow=!0,i.castShadow=this.name!=="water",i}box(t,e,n,i,s,h,o,l,c=l){let a=Math.cos(o),f=Math.sin(o),p=(x,g,u)=>[t+a*x-f*g,e+u,n+f*x+a*g],d=[p(-i/2,-h/2,0),p(-i/2,h/2,0),p(i/2,h/2,0),p(i/2,-h/2,0)],m=d.map(([x,g,u])=>[x,g+s,u]);this.quad(m[0],m[1],m[2],m[3],c),this.quad(d[3],d[2],d[1],d[0],l);for(let x=0;x<4;x++){let g=(x+1)%4;this.quad(d[x],d[g],m[g],m[x],l)}}};function Oh(r,t,e,n=r,i=new Map){let s=r.settings.seed,h=Pt(s),o=[],l=[],c=[],a=[],{min:f,nx:p,north:d,nz:m}=rt(r),x=new Float32Array(r.heights.length),g=new Uint32Array(r.heights.length);for(let v of r.routes)v.kind==="river"&&v.shore&&v.shore!=="natural"&&fs(r,v,(S,T)=>{let C=v.shore==="sand"?v.beach??12:v.bank??18,E=O((C-T)/B);E>x[S]&&(x[S]=E,g[S]=v.shore==="sand"?15386764:v.shore==="rock"?7829878:7971428)});let u=us(r);for(let v of r.shapes??[])["grassland","woods","park","court"].includes(v.shape??"")&&ci(r,v,(S,T)=>{u.some(C=>Le(S,C))||(g[T]=v.shape==="court"?12104613:v.shape==="woods"?5011526:v.shape==="park"?9549919:11651178,x[T]=v.shape==="court"?1:(v.cover??75)/100)});for(let v of n.shapes??[])v.shape==="beach"&&vn(n,v,(S,T)=>{T>=x[S]&&(x[S]=T,g[S]=15846017)});let y=new Float32Array((m+1)*(p+1));for(let v of r.objects){if(Mt(v.kind))continue;let S=v.kind==="tree"?v.h*.52:Math.hypot(v.w,v.d)*.65;for(let T=Math.max(0,Math.floor((v.z-d-S)/B));T<=Math.min(m,(v.z-d+S)/B);T++)for(let C=Math.max(0,Math.floor((v.x-f-S)/B));C<=Math.min(p,(v.x-f+S)/B);C++){let E=Math.hypot(C*B+f-v.x,T*B+d-v.z);E<S&&(y[T*(p+1)+C]+=.56*(1-E/S))}}for(let v=0;v<=m;v++)for(let S=0;S<=p;S++){let T=S*B+f,C=v*B+d,E=v*(p+1)+S,R=r.heights[E];if(r.tiles?.plots&&!ot(r,T,C)){o.length++,c.length++,l.length++,a.length++;continue}let A=Ft(T,C,60,s+20),L=Ft(T,C,17,s+3),k=(Math.abs(R-r.heights[S===p?E-1:E+1])+Math.abs(R-r.heights[v===m?E-p-1:E+p+1]))/B,P=O((R+A*14-27)/80),D=O((k-.8)*.82+(R-90)/93+A*.46),U=_n(8954487).lerp(Wt(12764562),O(.27+.6*A+.18*L)).lerp(Wt(5536102),O(P+L*.14+A*.4)).lerp(Wt(8751494),D).lerp(Wt(13684416),O((R+L*12-85)/108)).lerp(Wt(16447725),O((R+A*20-160)/35));U.lerp(Wt(15061913),O((5.5+L*1.1-R)/3)),U.lerp(Wt(16772547),O((2-R)/1.8)),x[E]&&R>=0&&U.lerp(Wt(g[E]),x[E]*.92),U.multiplyScalar((.985+.018*h()+L*.045)*(1-Math.min(.53,y[E]))),o.push([T,R,C]),c.push(U),l.push([T,0,C]),a.push(_n(2187647).lerp(Wt(3444379),O(1+R/25)).lerp(Wt(7716279),O(1+R/9)).lerp(Wt(12180684),O((R+1.6)/2.6)).multiplyScalar(.95+A*.06+L*.05+h()*.06))}let _=Fr(n);for(let v of i.values())if(v.length>1)for(let S of v)_.push(Er(S).cut);let M=(v,S,T)=>t.tri(v.p,S.p,T.p,v.c,S.c,T.c);function b(v,S,T){(!_.length||!Or(_,o[v],o[S],o[T],c[v],c[S],c[T],M))&&t.tri(o[v],o[S],o[T],c[v],c[S],c[T]);let C=[v,S,T],E=[],R=[];for(let A=0;A<3;A++){let L=C[A],k=C[(A+1)%3],P=o[L],D=o[k],U=P[1],I=D[1];if(U<0&&(E.push([P[0],.025,P[2]]),R.push(a[L])),U<0!=I<0){let z=U/(U-I);E.push([N(P[0],D[0],z),.025,N(P[2],D[2],z)]),R.push(a[L].clone().lerp(a[k],z))}}for(let A=2;A<E.length;A++)e.tri(E[0],E[A-1],E[A],R[0],R[A-1],R[A])}function w(v,S){let T=o[v],C=o[S],E=(A,L)=>[A[0],L,A[2]],R=(A,L)=>E(A,Math.max(-41,A[1]-L));if(t.quad(T,C,R(C,4),R(T,4),T[1]>5?7439181:12757622),t.quad(R(T,4),R(C,4),R(C,10),R(T,10),9008730),t.quad(R(T,10),R(C,10),E(C,-44),E(T,-44),6575944),t.quad(E(T,-44),E(C,-44),E(C,-49),E(T,-49),4603705),T[1]<0||C[1]<0){let A=E(T,T[1]),L=E(C,C[1]);if(T[1]>0||C[1]>0){let k=[N(T[0],C[0],T[1]/(T[1]-C[1])),0,N(T[2],C[2],T[1]/(T[1]-C[1]))];T[1]<0?e.tri(l[v],k,A,2133422):e.tri(k,l[S],L,2133422)}else e.tri(l[v],l[S],L,2526894,2526894,1596537),e.tri(L,A,l[v],1596537,1596537,2526894)}}for(let[v,S]of lo(r)){let T=v*1e3,C=S*1e3,E=!ot(r,T-1e3,C),R=!ot(r,T+1e3,C),A=!ot(r,T,C-1e3),L=!ot(r,T,C+1e3),k=(v+(r.tiles?.left??0))*Ot+(S+(r.tiles?.top??0))*Ot*(p+1);for(let P=0;P<Ot;P++)for(let D=0;D<Ot;D++){let U=k+P*(p+1)+D,I=U+1,z=U+p+1,V=z+1;b(U,z,I),b(z,V,I),!D&&E&&w(U,z),!P&&A&&w(I,U),D===Ot-1&&R&&w(V,I),P===Ot-1&&L&&w(z,V)}t.quad([T-500,-49,C-500],[T+500,-49,C-500],[T+500,-49,C+500],[T-500,-49,C+500],4472117)}}function Bh(r,t,e){let n=t.h,i=t.w,s=i*(.065+.11*t.style),h=l=>t.x+s*l*l,o=(l,c)=>{let a=2*Math.PI*c/7,f=i*(.032-.015*l+.008*Math.exp(-l*22));return[h(l)+f*Math.cos(a),e+n*l,t.z+f*Math.sin(a)]};for(let l=0;l<8;l++){let c=l===0?-.035:l*.103,a=(l+1)*.103;for(let f=0;f<7;f++)r.quad(o(c,f),o(a,f),o(a,f+1),o(c,f+1),l%2?10846293:9925196)}for(let l=0;l<14;l++){let c=l*2.39996,a=Math.cos(c),f=Math.sin(c),p=l/13,d=i*(.24+.29*Math.sin(.53+p*2.4)),m=(x,g)=>{let u=g*i*.055*Math.sin(.16+x*2.95)*(1-.28*x),y=d*x;return[h(.824)+a*y-f*u,e+n*(.822+(.36-.17*p)*x-(.19+.144*p)*x*x)-Math.abs(u)*.65,t.z+f*y+a*u]};for(let x=0;x<5;x++)for(let g of[-1,1]){let u=x/5,y=(x+1)/5,_=p<.34?g===1?9025101:7710533:p<.76?g===1?4953154:3438908:g===1?3696698:4619320,M=m(u,0),b=m(y,0),w=m(Math.min(1,y+.02),g),v=m(u+.06,g);g>0?r.quad(v,w,b,M,_):r.quad(M,b,w,v,_)}}}function Vh(r,t,e){if(t.palm)return Bh(r,t,e);let{x:n,z:i,h:s,style:h,angle:o}=t,l=h<.79,c=t.w*(l?.52:.69),a=_n(l?1457974:4813902).lerp(_n(l?5734760:9677149),l?h*1.21:(h-.79)*4.65),f=(x,g,u)=>Array.from({length:u},(y,_)=>[n+Math.cos(o+_*2*Math.PI/u)*x,e+s*g,i+Math.sin(o+_*2*Math.PI/u)*x]),p=f(t.w*.047,-.21,7),d=f(t.w*.022,.65,7);for(let x=0;x<7;x++){let g=(x+1)%7;r.quad(p[x],d[x],d[g],p[g],6310194)}let m=Pt(123+Math.floor(h*1e4));if(l)for(let g=0;g<6;g++){let u=c*(1-g*.148),y=o+g*2.39,_=.16+g*.126,M=[n,e+s*Math.min(1,_+.29-g*.016),i],b=[n,e+s*(_+.026),i],w=[],v=[];for(let C=0;C<14;C++){let E=(C%2?.61:1)*(.87+.25*m()),R=(C+m()*.23)*2*Math.PI/14+y,A=u*E*Math.cos(R),L=u*E*Math.sin(R);w.push([n+A,e+s*(_+.038*(1-E)+m()*.05),i+L]),v.push([n+A*.61,e+s*(_+.13-.008*g+m()*.024),i+L*.61])}let S=a.clone().multiplyScalar(.67+g*.107),T=S.clone().multiplyScalar(.46);for(let C=0;C<14;C++){let E=(C+1)%14,R=S.clone().multiplyScalar(.85+.42*m());r.tri(w[E],b,w[C],T),r.tri(w[C],v[C],w[E],S,R,S),r.tri(w[E],v[C],v[E],S,R,R),r.tri(v[C],M,v[E],R,S,R)}}else for(let x=0;x<8;x++){let g=o+x*2.4,u=x===7?0:c*(.47+.13*m()),y=n+Math.sin(g)*u,_=i+Math.cos(g)*u,M=e+s*(x===7?.794:.49+x*.041+.05*m()),b=s*(x===7?.206:.17+m()*.07),w=c*(x===7?.68:.48+.11*m()),v=8,S=[-.62,.07,.72].map(R=>Array.from({length:v},(A,L)=>{let k=g+(L+R*.45)*2*Math.PI/v,P=w*Math.sqrt(1-R*R)*(.89+.2*m());return[y+Math.cos(k)*P,M+(R+.14*m()-.07)*b,_+Math.sin(k)*P]})),T=a.clone().multiplyScalar(.69+.063*x),C=T.clone().multiplyScalar(.55),E=T.clone().multiplyScalar(1.27);for(let R=0;R<v;R++){let A=(R+1)%v;r.tri(S[0][R],S[0][A],[y,M-b,_],C);for(let L=0;L<2;L++){let k=S[L],P=S[L+1],D=L?T:C,U=L?E:T;r.tri(k[R],P[R],k[A],D,U,D),r.tri(k[A],P[R],P[A],D,U,U)}r.tri(S[2][R],[y,M+b,_],S[2][A],E)}}}function Hh(r,t,e,n,i){let{door:s,angle:h,step:o,link:l}=i;if(se(n)){let p=-Math.sin(h),d=Math.cos(h),m=(_,M,b,w,v,S,T,C=T)=>t.box(s.x+d*_+p*b,s.y+M,s.z-p*_+d*b,w,v,S,h,T,C),x=n.kind==="shop",g=Math.min(n.w,n.d,x?2.45:1.75),u=3162442;m(0,0,.045,g,2.44,.24,2371640),m(0,.09,.18,g-.22,2.22,.05,x?5404294:9462087),m(0,1.99,.211,g-.28,.25,.04,10864335),m(0,.12,.222,.065,1.87,.036,u);for(let _ of[-1,1])m(_*g*.22,x?.24:.74,.214,g*.37,x?1.67:1.17,.03,4283240),m(_*g*.22,1.53,.237,g*.37,.38,.015,7574686),m(_*.12,.85,.29,.036,.47,.055,16177569),m(_*g*.55,1.76,.083,.15,.4,.15,u),m(_*g*.55,1.84,.17,.1,.24,.051,16768146);let y=g+(x?1.75:.93);m(0,2.47,.66,y,.15,1.52,u,6321531),m(0,2.4,.63,y-.18,.065,1.36,12751970),x&&m(0,2.3,1.45,y,.31,.11,11293494),m(0,-.045,.39,g+.35,.065,.66,10130052,12300961)}if(!l)return;let c=[s,o,...i.approach??[],l],a=c.map((p,d)=>{let m=c[Math.max(0,d-1)],x=c[Math.min(c.length-1,d+1)],g=d<2||X(m,x)<.001?i.angle+Math.PI/2:Math.atan2(x.z-m.z,x.x-m.x);return{x:-Math.sin(g),z:Math.cos(g)}}),f=(p,d,m)=>{let x=X(p,d);if(x<.001)return;let g=(u,y)=>{let _=a[u===p?m-1:m];return[u.x+y*_.x,u.y+.024,u.z+y*_.z]};e.quad(g(p,-1),g(p,1),g(d,1),g(d,-1),14077369);for(let u of[-1,1]){let y=g(p,u),_=g(d,u),M=w=>{let v=N(y[0],_[0],w),S=N(y[2],_[2],w);return[v,Math.min(N(y[1],_[1],w)-.3,G(r,v,S)-.48),S]},b=Math.max(1,Math.ceil(x/3));for(let w=0;w<b;w++){let v=C=>[N(y[0],_[0],C),N(y[1],_[1],C),N(y[2],_[2],C)],S=w/b,T=(w+1)/b;e.quad(v(S),v(T),M(T),M(S),10788240)}}};for(let p=1;p<c.length;p++)f(c[p-1],c[p],p);e.end(n)}function Gh(r){let t=r.architecture??"modern";if(!se(r)||!(r.roof==="gable"||r.roof!=="flat"&&r.kind==="house"&&(t==="modern"?r.style<.39:t!=="japan"||r.style<.82)))return;let e=t==="japan"?.84:.46,n=r.w/2+e,i=r.d/2+e;return{L:n,D:i,peak:r.h+i*(t==="japan"?.38:.5),inset:t==="japan"?Math.min(n*.58,i*.75):0}}function Wh(r,t,e){let n=r.routes.find(f=>f.id===t.attached&&f.kind==="rail"),i=n&&e.get(n),s=r.settings.size/1e3,h=1/s,o={unit:h,bottom:0,headroom:2.55*h},l=(f,p,d,m)=>{let x=p===1?f.right:f.left;if(x&&x!=="none")return{apron:Math.max(0,d-.7),floor:m+.18};let g=f.w/Kt(f),u=ui(f,s).carWidth;return{apron:Math.max(0,d+(g-u)/2-.16*h),floor:m+.39}},c={floor:G(r,t.x,t.z)+(t.offset??0)+1.04,apron:0};if(n&&i){let f=tt(i,At(n,t)*i.at(-1).length);c=l(n,Bt(n,t),1.5,f.y)}let a=[{...t,...c,...o,hall:!0}];for(let{route:f,side:p,...d}of vo(r,t,e)){let m=p===1?f.right:f.left;a.push({...t,...d,...o,...l(f,p,m&&m!=="none"?.7:.18,d.y),w:d.length,d:d.depth,h:Math.max(4.6,t.h*.82),hall:!!d.hall})}return a.sort((f,p)=>X(t,f)-X(t,p)),a}function Er(r){let t=Math.min(1.15*r.unit,r.d*(r.hall?.18:.28),r.w*.12),e=Math.min(t+(r.floor-r.bottom)*1.62,r.w*.42),n=r.hall?r.d*.2:0,i=Math.cos(r.angle),s=Math.sin(r.angle),h=(p,d)=>({x:r.x+p*i-d*s,z:r.z+p*s+d*i}),o=h(0,n),l=([p,,d])=>(p-o.x)*i+(d-o.z)*s,c=([p,,d])=>(d-o.z)*i-(p-o.x)*s,a=e+t,f={minX:o.x-a,maxX:o.x+a,minZ:o.z-a,maxZ:o.z+a,planes:[p=>l(p)+t,p=>e-l(p),p=>t-c(p),p=>t+c(p)]};return{run:e,v:n,point:h,center:o,cut:f,half:t}}function Xh(r,t){let{min:e,north:n,nx:i,nz:s}=rt(r);for(let h of t.values())for(let o of h){let l=Math.cos(o.angle),c=Math.sin(o.angle),a=Math.hypot(o.w,o.d+2*o.apron)*.5+2*B;for(let f=Math.max(0,Math.floor((o.z-n-a)/B));f<=Math.min(s,(o.z-n+a)/B);f++)for(let p=Math.max(0,Math.floor((o.x-e-a)/B));p<=Math.min(i,(o.x-e+a)/B);p++){let d=e+p*B-o.x,m=n+f*B-o.z,x=f*(i+1)+p,g=Math.max(Math.abs(d*l+m*c)-o.w*.5,Math.abs(m*l-d*c-o.apron/2)-(o.d+o.apron)*.5);if(g>2*B||r.heights[x]<=0)continue;let u=O(r.heights[x],o.floor-1.45,o.floor-.44),y=m*l-d*c>o.d*.5+o.apron?Math.min(r.heights[x],u):u;r.heights[x]=N(y,r.heights[x],O((g-B)/B))}}for(let h of t.values()){let{unit:o,headroom:l}=h[0],c=1/0,a;for(let f of h){let{center:p,point:d}=Er(f);if(c=Math.min(c,f.floor-1.85),a){let m=Math.max(1,Math.ceil(X(a,p)/(B*.5)));for(let x=0;x<=m;x++)c=Math.min(c,G(r,N(a.x,p.x,x/m),N(a.z,p.z,x/m))-.5*o)}if(f.hall){let m=1,x=0;for(let g=0;g<3;g++){let u=d(0,-f.d/2-m);x=O(f.floor-G(r,u.x,u.z),0,3),m=Math.max(.6,x*1.7)}x>.08&&(f.exit={run:m,rise:x,steps:Math.ceil(x/(.18*o)),width:Math.min(f.w*.38,3.8*o)})}a=p}for(let f of h)f.bottom=c-l}}function qh(r,t){let{bottom:s,unit:h,headroom:o}=t[0],l=.12*h,c=.98*h,a,f=0;for(let p of t){let{w:d,d:m,angle:x,floor:g,apron:u}=p,{point:y,center:_,run:M,v:b,half:w}=Er(p),v=(A,L,k,P,D,U,I)=>{let z=y(A,L);r.box(z.x,k,z.z,P,D,U,x,I)},S=(A,L,k,P)=>{L<=A||P<=k||v((A+L)/2,(k+P)/2,g-1.6,L-A,1.6,P-k,14605780)},T=-d/2,C=d/2,E=-m/2,R=m/2+u;if(t.length>1){S(T,-w,E,R),S(M,C,E,R),S(-w,M,E,b-w),S(-w,M,b+w,R);let A=g-s,L=Math.ceil(A/(.18*h)),k=M-w;for(let P=0;P<L;P++)v(w+(P+.5)*k/L,b,s-.1,k/L,(P+1)*A/L+.1,2*w,11384248);for(let P of[-1,1]){v(w+k/2,b+P*w,s,k,A,l,10267053),v(0,b+P*w,s+o,2*w,A-o,l,10267053);let D=Math.max(2,Math.ceil((M+w)/(1.65*h)));for(let U=0;U<=D;U++)v(-w+U*(M+w)/D,b+P*w,g,l,c,l,3163734);v(k/2,b+P*w,g+c,M+w,l,l,15907654),v(k/2,b+P*w,g+c*.48,M+w,l*.6,l*.6,3163734)}if(v(-w,b,s,l,A+c,2*w,3163734),v(0,b,s-.25,2*w,.25,2*w,12041662),v(M+.18*h,b,g,.26*h,.022,2*w,15907654),a){let P=X(a,_),D=Math.atan2(_.z-a.z,_.x-a.x),U=P-f-w,I=Math.min(f,w),z=a.x+(f+U/2)*Math.cos(D),V=a.z+(f+U/2)*Math.sin(D);if(U>0){r.box(z,s-.25,V,U,.25,2*I,D,11712443),r.box(z,s+o,V,U,l,2*I+l,D,3163734),r.box(z,s+o-l*.5,V,U*.92,l*.5,.18*h,D,16773045);for(let j of[-1,1]){let J=z-j*I*Math.sin(D),W=V+j*I*Math.cos(D);r.box(J,s,W,U,o,l,D,12634826),r.box(J,s+1.3*h,W,U,.18*h,l+.02,D,2523530)}}}a=_,f=w}else S(T,C,E,R);if(p.exit){let{steps:A,rise:L,width:k,run:P}=p.exit;for(let D=0;D<A;D++){let U=L*(1-D/A);v(0,E-P*(D+.5)/A,g-L-.2,k,U+.2,P/A,12239553);for(let I of[-1,1]){let z=I*(k/2-.06);(D===0||D===A-1||D%4===0)&&v(z,E-P*(D+.5)/A,g-L+U,l,c,l,3163734),v(z,E-P*(D+.5)/A,g-L+U+c,l,l,P/A+.03,3163734)}}}if(p.hall)Tr(r,{...p,h:Math.max(p.h,2.1+2.35*h)},g-1.04,void 0,u);else{v(0,R-.3,g,d,.03,.19,16763721);let A=g+Math.max(3.8,2.65*h);v(0,u/2,A,d*.96,.24,m+u,2523530);let L=Math.max(2,Math.ceil(d/8));for(let k=0;k<=L;k++){let P=d*.9*(k/L-.5);v(P,E+.4,g,.24,A-g,.24,3163734),v(P,u/2,A-.27,.16,.27,m+u-.25,3163734)}for(let k of[-1,1])v(0,u/2+k*(m+u)*.49,A-.12,d*.96,.14,.12,3163734),v(0,u/2+k*(m+u)*.37,A-.09,d*.9,.09,.13,16773045)}}}function Yh(r,t,e,n){let{w:i,d:s}=e,h=Math.cos(e.angle),o=Math.sin(e.angle),l=(v,S,T)=>{let C=e.x+h*v-o*S,E=e.z+o*v+h*S;return[C,Jn(t,e,n,v,S)+T-.085,E]},c=4804177,a=15985623,f=(v,S,T,C,E,R)=>{let A=Math.ceil(T/1.8),L=Math.ceil(C/1.8);for(let k=0;k<L;k++)for(let P=0;P<A;P++){let D=v-T/2+P*T/A,U=D+T/A,I=S-C/2+k*C/L,z=I+C/L;r.quad(l(D,I,E),l(D,z,E),l(U,z,E),l(U,I,E),R)}};f(0,0,i,s,.085,c);let p=(v,S,T)=>{let C=Math.min(5.5,s*.31),E=T*s*.46,R=Math.max(1,Math.floor(S/3.2));f(v,E,S,.13,.11,a);for(let A=0;A<=R;A++){let L=v-S/2+A*S/R;f(L,E-T*C/2,.13,C,.11,a)}};if(p(0,i*.89,-1),s>14&&i>=18)for(let v of[-1,1])p(v*i*.3,i*.3,1);let[d,m,x]=l(-i*.44,s*.43,.08);r.box(d,m,x,.23,2.8,.23,e.angle,5594208),r.box(d,m+2.06,x,1.76,1.59,.24,e.angle,2255278);let g=(v,S,T,C)=>r.box(d+h*v-o*.135,m+S,x+o*v+h*.135,T,C,.06,e.angle,a);if(g(-.33,2.32,.19,1.08),g(.02,3.22,.61,.18),g(.02,2.75,.61,.17),g(.28,2.75,.18,.64),!n)return;let u=Math.min(2.6,i*.14),y=Math.max(2,Math.ceil(n.gap)),_=n.width-Ie(n.road,n.side),M=[],b=_+1.1;for(let v of[Math.max(b,n.width-n.road.w*.5+.08),...n.width-n.road.w*.5+.08>b?[b]:[],..._>.701?[_-.7]:[],0])M.push([-u,u].map(S=>Ar(n,v,-n.side*S,bn)));let w=M.at(-1);for(let v=1;v<=y;v++)M.push([-u,u].map((S,T)=>{let C=w[T],E=l(S,s/2,.085),R=v/y,A=N(C[0],E[0],R),L=N(C[2],E[2],R);return[A,Math.max(N(C[1],E[1],R),G(t,A,L)+.085),L]}));if(!M.some(v=>v.some(([S,,T])=>!ot(t,S,T)||G(t,S,T)<.1)))for(let v=1;v<M.length;v++){let[S,T]=M[v-1],[C,E]=M[v];r.quad(S,T,E,C,c);for(let[R,A]of[[S,C],[T,E]]){let L=([k,P,D])=>[k,Math.min(P-.08,G(t,k,D)-.1),D];r.quad(R,A,L(A),L(R),7172724)}}}function jh(r,t,e,n){let i=Math.cos(e.angle),s=Math.sin(e.angle),h=Math.max(2,Math.ceil(e.w/1.5)),o=c=>{let a=e.w*(c/h-.5),f=e.x+i*a-s*e.d/2,p=e.z+s*a+i*e.d/2,d=Ar(n,0,-n.side*a,0);return[[f,n.y,p],d]},l=([c,a,f])=>[c,Math.min(a-.1,G(t,c,f)-.1),f];for(let c=1;c<=h;c++){let[a,f]=o(c-1),[p,d]=o(c);r.quad(a,f,d,p,13289661),c===1&&r.quad(a,f,l(f),l(a),10065806),c===h&&r.quad(p,d,l(d),l(p),10065806)}}function Tr(r,t,e,n,i=0){let{x:s,z:h,w:o,h:l,d:c,kind:a,angle:f,style:p}=t,d=(m,x,g,u,y,_,M,b=M)=>r.box(s+Math.cos(f)*m-Math.sin(f)*g,e+x,h+Math.sin(f)*m+Math.cos(f)*g,u,y,_,f,M,b);if(a==="lamp"||a==="bench"||a==="signpost"){let m=o/(a==="bench"?3:a==="signpost"?2:1),x=c,g=l/(a==="lamp"?7.2:a==="signpost"?3:1.24),u=(y,_,M,b,w,v,S)=>d(y*m,_*g,M*x,b*m,w*g,v*x,S);if(a==="lamp")u(0,0,0,.24,7,.24,4214874),u(0,7,1,.28,.2,2.2,4214874),u(0,6.77,2,.8,.25,1.3,16768146);else if(a==="bench"){for(let y of[-1.05,1.05])u(y,0,0,.2,.54,.7,3424843);for(let y=-1;y<=1;y++)u(0,.53,y*.32,3,.12,.28,11434064);u(0,.76,-.48,3,.48,.12,9790022)}else u(0,0,0,.15,3,.15,6844538),u(0,1.5,0,1,.45,.16,15592679),u(0,1.65,.1,.89,.4,.05,2255496),u(0,2.16,.14,.58,.07,.07,16053224);return}if(a==="rock"){for(let m=0;m<8;m++){let x=(g,u)=>[s+Math.cos(f+g*Math.PI/4)*o*u,e+l*(u===.5?-.22:.59+.15*Math.sin(g*3)),h+Math.sin(f+g*Math.PI/4)*c*u];r.quad(x(m,.5),x(m,.34),x(m+1,.34),x(m+1,.5),8225148),r.tri(x(m,.34),[s,e+l,h],x(m+1,.34),9672081)}return}if(a==="fuel"||a==="konbini"){d(0,-3,0,o,3.54,c,9673109,6581879);let m=16183258,x=4547705,g=15657694;for(let y of[-1,1])d(y*(o*.5-.2),.54,0,.4,.18,c,13750984);d(0,.54,-c*.5+.2,o,.18,.4,13750984);let u=(y,_,M,b,w)=>{let v=Math.max(1,Math.floor(M/3.2));for(let S=0;S<=v;S++)d(y-M/2+M*S/v,.55,_,.15,.06,b,m);d(y,.55,_+w*b*.5,M,.06,.17,m);for(let S=0;S<v;S++)d(y-M/2+M*(S+.5)/v,.56,_+w*b*.35,M/v*.56,.21,.33,16106324)};if(a==="fuel"){d(0,.56,-c*.36,o*.54,l*.48,c*.21,g),d(0,l*.14,-c*.25,o*.46,l*.28,.23,x),d(0,l*.48,-c*.36,o*.58,.5,c*.24,14048312);for(let y of[-1,1]){let _=y*o*.235;d(_,.55,c*.1,2.7,.3,c*.33,g),d(_,.8,c*.1,.85,l-.8,.85,12371133);for(let M of[-1,1]){let b=c*(.1+M*.118);d(_,.85,b,1.3,1.9,1,14836279),d(_,1.7,b,1.4,.7,1.05,3425875)}}d(0,l-.8,c*.1,o*.78,.84,c*.5,16117732),d(0,l-.57,c*.1,o*.795,.38,c*.512,15558454),d(-o*.415,.54,c*.39,1,l*.74,.8,5464683),d(-o*.415,l*.57,c*.39,3,l*.35,.96,15623988);for(let y of[.64,.73,.82])d(-o*.415,l*y,c*.39,2.15,.22,1,g)}else{d(0,.54,-c*.2,o*.87,l-.65,c*.48,g),d(0,l*.17,c*.04,o*.78,l*.5,.34,x);for(let y=-3;y<=3;y++)d(y*o*.11,l*.16,c*.05,.23,l*.52,.28,g);d(0,.56,c*.055,o*.14,l*.61,.48,9027270),d(0,l*.68,-c*.19,o*.93,l*.22,c*.58,g);for(let[y,_]of[1284485,16362049,15292982].entries())d(0,l*(.7+.058*y),c*.106,o*.93,l*.05,.26,_);d(0,l-.14,-c*.2,o*.93,.25,c*.54,g),d(o*.22,l+.11,-c*.22,o*.18,.75,c*.13,10924721);for(let y of[-1,1])u(y*o*.277,c*.3,o*.32,Math.min(5,c*.3),-1)}return}if(a==="station"){let u=c*.5+i,y=c+i-.5;d(0,1.04,u-.62,o,.025,.42,16761409),d(0,1.04,u-1.08,o,.02,.15,16643813);let _=Math.max(2,Math.round(o/7));for(let M=0;M<=_;M++){let b=o*.85*(M/_-.5);Math.abs(b)>1.65&&d(b,1.04,-c*.085,.32,l-1.04,.32,3163734),d(b,l-.4,i/2,.24,.4,y-.3,3163734),d(b,l-.48,c*.2,.2,.08,c*.22,16772533),M>0&&M<_&&(b<-1.3||b>8.5)&&d(b,1.04,c*.2,.04,.016,c*.5,10529448)}d(0,l,i/2,o*.96,.25,y,3163734,8557980);for(let M of[-1,1]){d(0,l-.05,i/2+M*y*.5,o*.96,.36,.15,1473413),d(0,l+.25,i/2+M*y*.28,o*.92,.065,y*.25,3691109);for(let b=0;b<_;b++)d(o*.92*(b/_-.5),l+.315,i/2+M*y*.28,.08,.04,y*.25,11912907)}d(-o*.24,1.04,-c*.19,o*.34,l-1.12,c*.39,14605263);for(let M=0;M<4;M++){let b=o*(-.36+M*.08);d(b,1.32,.08,o*.073,(l-1.5)*.62,.16,6394525),d(b,l-.94,.09,o*.075,.46,.18,3163734)}for(let M of[.09,.32]){d(o*M,1.04,-c*.18,o*.13,.5,1.1,3163734);for(let b=0;b<3;b++)d(o*M,1.55,-c*.18+b*.32,o*.15,.12,.27,11630925);d(o*M,1.6,-c*.19,o*.15,.8,.15,11630925)}for(let M of[-1,1]){let b=M*o*.32;d(b,l-1.7,c*.22,o*.18,1.12,.22,1322566);for(let w of[-1,1])d(b+w*o*.055,l-.6,c*.22,.08,.6,.08,3163734);d(b,l-1.34,c*.22+.12,o*.13,.22,.05,16762992)}return}if(a==="stop"){if(d(0,-1,i/2,o,2,c+i,13289661),t.taxi){for(let m of[-1,1]){d(o*.36*m,1,0,.2,3.2,.2,2965322),d(o*.36*m,3.5,0,2,.82,.16,16763703);for(let x=0;x<4;x++)d(o*.36*m-.75+x*.5,3.54,.09,.25,.24,.05,2699059)}d(0,1.01,c*.41,o*.92,.035,.23,16763703);return}d(0,1,-c*.38,o*.9,l*.75,.6,6787988);for(let m of[-1,1])d(o*.4*m,1,c*.33,.5,l*.75,.5,4806759);d(0,l*.75+1,0,o,1,c,14916687)}else if(a==="plaza"){d(0,-3,0,o,3+l,c,13091247,14933710),d(0,l,0,o*.85,.12*l,c*.85,13091246);for(let m of[-1,1])for(let x of[-1,1])d(o*.34*m,l,c*.34*x,o*.14,.8*l,1.3*l,9598300)}else{let m=t.architecture??"modern",[x,g,u]={modern:[14606297,6714749,6979719],alpine:[15260612,7885899,9594699],japan:[14342090,4345433,5521976],med:[15918542,12414286,5403253],brick:[11695970,5527649,14537924]}[m],y=_n(x).multiplyScalar(.9+p*.13),_=O(Math.round(l/3.65),1,24),M=(l-.2)/_,b=m==="japan"||m==="alpine",w=a==="tower",v=b?6901312:m==="brick"?12429715:15328986;if(d(0,-4,0,o+.3,4.12,c+.3,9868426,12630702),d(0,.1,0,o+.16,.16,c+.16,8947582),d(0,.22,0,o,Math.max(.15,l-.22),c,y),t.windows!==!1)for(let[T,C]of["front","left","back","right"].entries()){let E=f+T*Math.PI/2,R=Math.cos(E),A=Math.sin(E),L=T%2?c:o,k=(T%2?o:c)/2,P=(W,Y,H)=>[s+R*W-A*(k+H),e+Y,h+A*W+R*(k+H)],D=(W,Y,H,q,et,$,K,nt=K)=>{let[dt,ht,ft]=P(W,Y,H);r.box(dt,ht,ft,q,et,$,E,K,nt)},U=(W,Y,H,q,et,$,K=$)=>{let nt=P(W-q/2,Y,H),dt=P(W+q/2,Y,H),ht=P(W-q/2,Y+et,H),ft=P(W+q/2,Y+et,H);r.tri(nt,dt,ft,$,$,K),r.tri(nt,ft,ht,$,K,K)},I=n?.face===C,z=(n?.offset??0)*L/200,V=O(Math.floor(L/(w?3.7:4.7)),2,6),j=(L-.75)/V,J=m==="modern"&&p>.34;if(J&&L>6){let W=T%2===0?1:-1;D(W*(L/2-.29),.8,.075,.52,l-.8,.22,v)}for(let W=0;W<_;W++){let Y=.21+M*W,H=a==="shop"&&!W,q=Y+M*(H?.092:.246),et=M*(H?.62:w?.65:.54);for(let $=0;$<V;$++){let K=($-(V-1)/2)*j,nt=j*(H?.88:w?.81:b?.64:.68);if(!W&&I&&Math.abs(K-z)<nt/2+(H?1.28:1.03))continue;let dt=($*41+W*7+T+Math.floor(p*101))%9===1,ht=dt?12627342:3427418,ft=dt?12627342:($+W)%3===1?7836833:9612466;if(U(K,q,.026,nt,et,1977654),U(K,q+.092,.044,nt-.16,et-.19,ht,ft),U(K,q+.077,.061,.071,et-.132,3950411),nt>2.25&&U(K,q+et*.69,.07,nt-.12,.056,3293770),!w){let pt=q-.045,Dt=nt/2+.088;r.quad(P(K+Dt,pt,.02),P(K-Dt,pt,.02),P(K-Dt,pt,.27),P(K+Dt,pt,.27),v),U(K,pt-.085,.27,Dt*2,.09,b?u:11315615)}}if(W&&(b||w)&&D(0,Y-.17,.13,L+.27,.19,.32,b?u:8688026),W&&T%2===0&&L>=9&&(b||m==="med"||J&&p>.53)&&(!w||W%3===0)){let $=b?L*.83:j*1.39,K=b?0:(p>.7?1:-1)*(L/2-$/2-.7);D(K,Y-.12,.66,$,.16,1.48,v,12827043),D(K,Y+.09,1.28,$-.16,.72,.072,b?9005397:7836311);for(let nt of[-1,1])D(K+nt*($/2-.1),Y+.04,.68,.085,.87,1.25,v);D(K,Y+.91,1.28,$,.08,.105,u);for(let nt=1;nt<4;nt++)U(K+(nt/4-.5)*$,Y,1.331,.066,.94,u)}}}let S=Gh(t);if(S){let T=(P,D,U)=>[s+Math.cos(f)*P-Math.sin(f)*U,e+D,h+Math.sin(f)*P+Math.cos(f)*U],{L:C,D:E,peak:R,inset:A}=S,L=T(-C+A,R,0),k=T(C-A,R,0);for(let P of[-1,1]){let D=T(-C,l,P*E),U=T(C,l,P*E);P>0?r.quad(U,k,L,D,g):r.quad(D,L,k,U,g),d(0,l-.19,P*E,2*C,.19,.22,u),A?r.tri(T(P*C,l,E),P>0?k:L,T(P*C,l,-E),g):r.tri(T(P*o/2,l,E),T(P*o/2,R,0),T(P*o/2,l,-E),y)}d(0,R-.08,0,(C-A)*2+.14,.21,.32,u),p<.28&&(d(o*.26,l,-c*.21,.98,R-l+.52,.95,12096380),d(o*.26,R+.51,-c*.21,1.2,.19,1.16,4081741))}else{d(0,l-.26,0,o+.48,.35,c+.48,v,8685701);for(let T of[-1,1])d(0,l+.08,T*c/2,o+.32,.42,.29,v),d(T*o/2,l+.08,0,.29,.42,c-.29,v);if(p>.47&&o>5&&c>5&&(d(o*.13,l+.09,c*.18,o*.32,1.92,c*.26,14145745),d(o*.13,l+2,c*.18,o*.32+.36,.19,c*.26+.36,u,8819349),d(o*.13,l+.24,c*.31,1,1.58,.1,u)),p<.72&&o>7&&c>7)for(let T of[-.22,-.06]){d(-o*.18,l+.2,c*T,o*.4,.26,c*.14,3753300,5533056);for(let C=-1;C<=1;C++)d(o*(-.18+C*.1),l+.46,c*T,.055,.045,c*.14,11319740)}}}}function Zh(r,t,e){if(!t.railings||t.railings==="none"||e.length<2)return;let n=4608603;for(let i of[-1,1]){if(t.railings!=="both"&&t.railings!==(i<0?"left":"right"))continue;let s=i*(t.w/2-.09),h=(c,a,f)=>{let p=it(c,s+f);return[p.x,p.y+a,p.z]},o=e.at(-1).length,l=Math.max(1,Math.ceil(o/2.2));for(let c=0;c<=l;c++){let a=it(tt(e,o*c/l),s);r.box(a.x,a.y-.04,a.z,.087,1.12,.087,a.angle,n)}for(let c=1;c<e.length;c++){let a=e[c-1],f=e[c];for(let p of[.55,1.08]){let d=g=>[h(g,p,-.04),h(g,p,.04),h(g,p-.08,.04),h(g,p-.08,-.04)],m=d(a),x=d(f);for(let g=0;g<4;g++){let u=(g+1)%4;r.quad(m[g],m[u],x[u],x[g],n)}}}}}function Jh(r,t,e,n){let i=e.kind==="bike",s=e.w/2;for(let h=1;h<n.length;h++){let o=n[h-1],l=n[h],c=(f,p,d)=>[N(o.x-Math.sin(o.angle)*p,l.x-Math.sin(l.angle)*p,f),d+p*N(o.bank??0,l.bank??0,f),N(o.z+Math.cos(o.angle)*p,l.z+Math.cos(l.angle)*p,f)],a=l.steps||1;for(let f=0;f<a;f++){let p=f/a,d=(f+1)/a,m=N(o.y,l.y,p),x=N(o.y,l.y,d),g=l.steps?Math.max(m,x):m,u=l.steps?g:x,y=(_,M,b,w)=>r.quad(c(p,_,g+b),c(p,M,g+b),c(d,M,u+b),c(d,_,u+b),w);y(-s,s,0,e.trail?e.trail==="dirt"?12227685:11770999:i?11489346:l.steps?15063745:14272681);for(let _ of[-1,1]){let M=s*_,b=(w,v)=>{let[S,,T]=c(w,M,v);return Math.min(v-.12,Math.max(-.25,G(t,S,T)-.18))};r.quad(c(p,M,g),c(d,M,u),c(d,M,b(d,u)),c(p,M,b(p,g)),8750976),i&&y(M*.85,M*.92,.035,16116695)}if(e.trail==="dirt")for(let _ of[-1,1])y(_*s*.43,_*s*.69,.012,10057551);if(l.steps){let _=x>m?p:d;r.quad(c(_,-s,m),c(_,s,m),c(_,s,x),c(_,-s,x),9010800);let M=N(_,x>m?d:p,.16);r.quad(c(_,-s,g+.012),c(_,s,g+.012),c(M,s,g+.012),c(M,-s,g+.012),11905422)}i&&h%3!==0&&y(-.075,.075,.035,16773071)}}if(i){for(let h of[n[0],n.at(-1)])if(h.lip){let o=h.lip,l=_e(o.road,o.side).find(d=>d.kind==="bike"),c=l?o.width-l.offset-1.5:o.width-o.road.w*.5+.35,a=o.width-Ie(o.road,o.side),f=[...new Set([0,Math.min(c,a-.7),Math.min(c,a),c])].sort((d,m)=>d-m),p=(d,m,x=0)=>{let g=s+Math.min(1,d*.33);return Ar(o,d,m*g,x+.04)};for(let d=1;d<f.length;d++){let m=f[d-1],x=f[d];r.quad(p(m,-1),p(m,1),p(x,1),p(x,-1),11489346);for(let g of[-1,1])r.quad(p(m,g*.85,.02),p(m,g*.92,.02),p(x,g*.92,.02),p(x,g*.85,.02),16773071)}}}}function Ar(r,t,e,n){let i=Math.cos(r.angle),s=Math.sin(r.angle),h=r.width-Ie(r.road,r.side);return[r.x+s*t*r.side+i*e,r.y+r.slope*e-.18*O((t-h+.7)/.7)+n,r.z-i*t*r.side+s*e]}function Kh(r,t,e,n){let i=n.flatMap(s=>s.kind==="crossing"?s.links.filter(h=>h.route===t).map(h=>({at:h.at,radius:s.radius})):[]);for(let s of[-1,1])for(let{kind:h,offset:o}of _e(t,s))for(let l=1;l<e.length;l++){let c=e[l-1],a=e[l];if(n.some(x=>wn(x,t,c,a,s)))continue;let f=x=>i.reduce((g,u)=>Math.min(g,O((Math.abs(x.length-u.at)-u.radius)/3)),1),p=f(c)===0&&f(a)===0,d=(x,g,u)=>[x.x-s*(o+g)*Math.sin(x.angle),x.y+(u>0?N(t.kind==="road"?.008:.012,u,f(x)):u),x.z+s*(o+g)*Math.cos(x.angle)],m=(x,g,u,y,_)=>s>0?r.quad(d(c,x,g),d(c,u,y),d(a,u,y),d(a,x,g),_):r.quad(d(c,u,y),d(c,x,g),d(a,x,g),d(a,u,y),_);if(h==="foot"?r.paint(t,"walk",d(c,s>0?0:3,.18),d(c,s>0?3:0,.18),d(a,s>0?3:0,.18),d(a,s>0?0:3,.18),13223351,c.length/3,a.length/3):m(0,.18,3,.18,10835271),!p){if(h==="foot"&&!t.textures?.walk){for(let x=Math.ceil(c.length/2)*2;x<a.length;x+=2){let g=(M,b)=>{let w=(M-c.length)/(a.length-c.length),v=d(c,b,.186),S=d(a,b,.186);return[N(v[0],S[0],w),N(v[1],S[1],w),N(v[2],S[2],w)]},u=Math.min(x+.024,a.length),y=s>0?0:2.82,_=2.82-y;r.quad(g(x,y),g(x,_),g(u,_),g(u,y),11250078)}m(1.38,.187,1.403,.187,11250078)}o===t.w*.5+.7+(ee(t,s)?6.5:0)&&m(0,.18,0,-.52,10722962),m(3,.18,3,bt(t,c)||bt(t,a)?-.68:-1.7,9671050),m(2.82,.2,3,.2,16313299),h==="bike"&&l%3&&m(1.43,.22,1.57,.22,16772574)}}}function Qi(r,t,e){let n=t*100/(e||1),i=r.lightFrom??0,s=r.lightTo??100;return n>=Math.min(i,s)&&n<=Math.max(i,s)}function na(r,t,e,n){r.box(e.x,e.y-.22,e.z,.19,7.22,.19,e.angle,4740960);let i=it(e,-1.23),s=it(e,-2.16);r.box(i.x,e.y+6.85,i.z,.4,.19,2.62,e.angle,4543330),r.box(s.x,e.y+6.65,s.z,.56,.2,1.1,e.angle,16768666),n.push({x:s.x,y:e.y+6.58,z:s.z,angle:e.angle+Math.PI,id:t.id??"",layer:"road"})}function ia(r,t,e){r.box(t.x,t.y-.22,t.z,.16,3.8,.16,t.angle,4475988),r.box(t.x,t.y+2.42,t.z,.34,1.23,.49,t.angle,2501424);let n=t.x+e*.187*Math.cos(t.angle),i=t.z+e*.187*Math.sin(t.angle);for(let[s,h]of[2118213,7755043,16728101].entries())r.box(n,t.y+2.52+s*.375,i,.07,.29,.29,t.angle,h)}function $h(r,t,e,n,i,s,h){let o=e.kind==="rail";if(!(X(n[0],n.at(-1))<.1))for(let l of[-1,1]){let c=l<0?n[0]:n.at(-1);if([...h].some(([d,m])=>d.kind==="tunnel"&&(d.interior??"road")===e.kind&&[m[0],m.at(-1)].some(x=>X(c,x)<.1))||bt(e,c)||s.some(d=>Math.abs(d.at-c.length)<.5)||i.some(d=>d.links.some(m=>m.route===e&&Math.abs(m.at-c.length)<d.radius)))continue;if(o)for(let d=0;d<Kt(e);d++){let m=tn(e,c,d),x=r.settings.size/1e3,g=ui(e,x),u=g.carWidth/3,y=(_,M,b,w,v,S,T)=>{let C=it(m,M*u);t.box(C.x+l*_*Math.cos(c.angle)/x,c.y+b/x,C.z+l*_*Math.sin(c.angle)/x,w/x,v/x,S*u,c.angle,T)};for(let _ of[-1,1]){let M=_*g.offset/u;y(.68,M,0,1.9,.26,.4,3488834),y(.48,M,.25,.36,1.22,.38,3950160),y(.18,M,1.02,.37,.45,.5,2106923)}y(.48,0,1,.34,.62,2.82,12795958);for(let _ of[-1.15,0,1.15])y(.48,_,1,.36,.63,.36,16116687)}let a=e.w*.5,f=d=>Q(e,d)+.7,p=(d,m,x)=>{let g=c.angle+(d/20-.5)*Math.PI+(l<0?Math.PI:0),u=c.x+m*Math.cos(g),y=c.z+m*Math.sin(g);return[u,Number.isFinite(x)?c.y+x:Math.min(c.y-.3,G(r,u,y)-.1),y]};for(let d=0;d<20;d++){let m=N(f(-l),f(l),d/20),x=N(f(-l),f(l),(d+1)/20),g=p(d,a,0),u=p(d+1,a,0),y=p(d,a+.7,.18),_=p(d+1,a+.7,.18),M=p(d,m,.18),b=p(d+1,x,.18);t.tri([c.x,c.y,c.z],u,g,o?8750469:5397344),t.quad(g,u,_,y,12171436),(m>a+.701||x>a+.701)&&t.quad(y,_,b,M,13223351),t.quad(M,b,p(d+1,x,NaN),p(d,m,NaN),9671050)}}}function Qh(r,t,e,n,i,s,h,o=[],l=[]){let{w:c,kind:a}=n,f=a==="rail",p=a==="pier",d=a==="tunnel",m=t.settings.size/1e3,x=s.filter(E=>E.links.some(R=>R.route===n)),g=n.kind==="road"?x.flatMap(E=>{if(E.kind==="crossing"||E.continuation)return[];let R=E.links.find(A=>A.route===n);return[-1,1].flatMap(A=>{let L=R.at+A*(E.radius+1.6);if(L<1.6||L>i.at(-1).length-1.6)return[];let k=n.crosswalk!==!1&&ti(t,n,i,L);return[{node:E,link:R,dir:A,d:L,zebra:k}]})}):[],u=g.filter(E=>E.zebra),y=new Set(x.filter(E=>E.continuation&&n.kind==="road"&&oi(h,E).length===2)),_=f||d&&n.interior==="rail"?ui(n,m):void 0,M=f?po(n,x):[],b=p?[]:[...h].filter(([E])=>E.kind==="pier"),w=d&&n.openCuts?os(i.at(-1).length):[],v=Mn(c,1.18),S=Mn(c),T=Mn(c,.54),C=0;for(let E=1;E<i.length;E++){let R=i[E-1],A=i[E],L=(bt(n,R)||bt(n,A))&&!d,k=x.find(I=>Math.abs(I.links.find(z=>z.route===n).at-(R.length+A.length)*.5)<I.radius);if(k&&y.has(k))continue;let P=(I,z,V)=>[I.x-Math.sin(I.angle)*z,I.y+V,I.z+Math.cos(I.angle)*z],D=(I,z,V,j,J)=>I<=z?e.quad(P(R,I,V),P(R,z,j),P(A,z,j),P(A,I,V),J):e.quad(P(R,z,j),P(R,I,V),P(A,I,V),P(A,z,j),J),U=p&&!n.harbor&&Math.abs(A.y-R.y)>.24*(A.length-R.length);if(U){let I=Math.max(1,Math.ceil(Math.abs(A.y-R.y)/.18)),z=(V,j,J)=>{let W=tt(i,N(R.length,A.length,V)),Y=it(W,j);return[Y.x,J,Y.z]};for(let V=0;V<I;V++){let j=V/I,J=(V+1)/I,W=N(R.y,A.y,j),Y=N(R.y,A.y,J),H=Math.max(W,Y),q=W>Y?J:j;e.quad(z(j,-c/2,H),z(j,c/2,H),z(J,c/2,H),z(J,-c/2,H),12293481),e.quad(z(q,-c/2,W),z(q,c/2,W),z(q,c/2,Y),z(q,-c/2,Y),9595206)}}else if(f||p){let I=k?.kind==="crossing",z=I?.018:0;D(-c/2,c/2,z,z,I?6647408:f?8750469:n.harbor==="breakwater"?7831173:n.harbor==="quay"?12961209:12620901)}else e.paint(n,"surface",P(R,-c/2,0),P(R,c/2,0),P(A,c/2,0),P(A,-c/2,0),5397344,R.length/c,A.length/c);for(let I of[-1,1]){let z=I*c/2,V=I*(Q(n,I)+.7),j=k&&(k.kind==="crossing"||wn(k,n,R,A,I)),J=I*Ie(n,I);if(k?.kind==="crossing"&&!f&&D(z,J+I*.7,.004,.008,5594465),(!j&&!L||p)&&D(J,J,0,p?-.32:-1.7,9737617),!j&&!f&&!p&&D(J,J+I*.7,0,.18,12171436),!j&&ee(n,I)&&D(z,J,0,0,5857122),L&&!p&&!j){let W=V-I*.14;D(V,V,-.68,.15,9674661),D(V,V,.15,.95,7830909),D(W,W,.15,.95,10265765),D(V,W,.95,.95,14342088)}if(n.base==="solid"||n.base==="slope"){let W=Y=>{let H=Math.max(0,Y.y-Y.ground),[q,,et]=P(Y,V+(n.base==="slope"?I*H*1.25:0),0);return[q,G(t,q,et)-.35,et]};e.quad(P(R,V,.04),P(A,V,.04),W(A),W(R),n.base==="solid"?10065804:8825169)}}if(L&&!p&&D(-Q(n,-1)-.7,Q(n,1)+.7,-.68,-.68,11317420),_){let I=Kt(n),{head:z,offset:V,tieLength:j,tieSpacing:J,tieWidth:W}=_,Y=_s(M,R.length,m),H=_s(M,A.length,m);for(let q=0;q<I;q++){if(k?.kind!=="crossing")for(let K=Math.ceil((R.length+J/2)/J);(K-.5)*J<A.length;K++){let nt=(K-.5)*J,dt=tn(n,tt(i,nt-W*.5),q,l),ht=tn(n,tt(i,nt+W*.5),q,l),ft=j/2,pt=(d?.018:0)+.034/m;e.quad(P(dt,-ft,pt),P(dt,ft,pt),P(ht,ft,pt),P(ht,-ft,pt),6641998)}let et=tn(n,R,q,l),$=tn(n,A,q,l);for(let K of[-1,1]){let nt=K*V,dt=nt-z/2,ht=nt+z/2;k?.kind==="crossing"&&e.quad(P(et,dt-z,.023),P(et,ht+z,.023),P($,ht+z,.023),P($,dt-z,.023),2173746),e.quad(P(et,dt,Y),P(et,ht,Y),P($,ht,H),P($,dt,H),d||k?.kind==="crossing"?10924472:3753290);for(let ft of[dt,ht])e.quad(P(et,ft,Y),P(et,ft,0),P($,ft,0),P($,ft,H),5002069)}}}else if(p){if(U||e.box(R.x,R.y-.06,R.z,.15,.07,c*.94,R.angle,n.harbor==="breakwater"?7830657:n.harbor==="quay"?11184540:10516818),n.harbor&&E%3===1)for(let I of[-1,1]){let z=it(R,c*.4*I);e.box(z.x,R.y+.15,z.z,.38,.7,.38,R.angle,2504510),e.box(z.x,R.y+.85,z.z,.56,.14,.56,R.angle,16105819)}}else if(!k&&!d&&n.line!=="off"){let{count:I,divider:z}=en(n);for(let V=1;V<I;V++){let j=c*(V/I-.5),J=V===z,W=J&&(n.line==="solid"||n.line==="double"),Y=10*Math.floor((R.length+5)/10),H=W?R.length:Math.max(R.length,Y),q=W?A.length:Math.min(A.length,Y+5);for(let{d:K,dir:nt}of u)q<=K-1.6||H>=K+1.6||(nt>0?H=K+1.6:q=K-1.6);if(q<=H)continue;let et=(K,nt)=>{let dt=(K-R.length)/(A.length-R.length),ht=P(R,nt,.09),ft=P(A,nt,.09);return[N(ht[0],ft[0],dt),N(ht[1],ft[1],dt),N(ht[2],ft[2],dt)]},$=J&&n.line!=="double"?.18:.12;for(let K of J&&n.line==="double"?[-.28,.28]:[0]){let nt=j+K;e.paint(n,"stripe",et(H,nt-$),et(H,nt+$),et(q,nt+$),et(q,nt-$),W&&n.region!=="gb"?15645280:16052696,H/5,q/5)}}}if(L&&!o.some(I=>Math.abs(R.length-I.at)<=I.radius)&&(R.length>=C||E===i.length-1&&R.length>C-(n.spacing??24)*.6/m)){C=R.length+(n.spacing??(p?13:24))/m;for(let I of[-1,1]){let[z,V,j]=P(R,I*c*.33,0),J=Math.min(V-1,G(t,z,j)-1);b.some(([W,Y])=>Y.some(H=>H.y<V&&X({x:z,z:j},H)<W.w/2+1.8))||V-J>(p?.35:2.25)&&e.box(z,J,j,p?.34:1.55,V-J-(p?.16:.61),p?.34:1.55,R.angle,p?7689285:11909042)}}if(n.lamps&&!k&&Math.floor((R.length+16)/32)!==Math.floor((A.length+16)/32)&&Qi(n,A.length,i.at(-1).length)&&na(e,n,it(A,Q(n,1)+.26),r),d){let I=n.tunnelWays==="foot"||n.tunnelWays==="both",z=n.tunnelWays==="bike"||n.tunnelWays==="both",V=-c*.5+(I?3.5:1),j=c*.5-(z?3.5:1),J=(V+j)*.5,W=w.some(([H,q])=>(R.length+A.length)*.5>=H&&(R.length+A.length)*.5<q);if(n.interior==="rail")D(V,j,.018,.018,6777195);else{Math.floor(R.length/4)%2===0&&D(J-.12,J+.12,.045,.045,16773072);for(let H of[V+.28,j-.28])D(H-.09,H+.09,.045,.045,16117211)}I&&(D(-c*.5,V,.2,.2,13289145),D(V,V,0,.2,9999754)),z&&(D(j,c*.5,.2,.2,11888721),D(j,j,0,.2,9597532),D(j+.2,j+.3,.23,.23,16772046));let Y=(H,q,et,$)=>{let K=P(H,q,et);return[K[0]+Math.cos(H.angle)*$,K[1],K[2]+Math.sin(H.angle)*$]};for(let H=1;H<S.length;H++){let[q,et]=S[H-1],[$,K]=S[H],[nt,dt]=T[H-1],[ht,ft]=T[H];if(!W){D(q,$,et,K,H===1||H===S.length-1?4870747:3160644),D(nt,ht,dt,ft,9016474);for(let[pt,Dt]of[[R,-1],[A,1]]){if(Dt<0?E!==1:E!==i.length-1)continue;let[Xn,qn]=v[H-1],[Yn,jn]=v[H],me=Dt*1.35;e.quad(Y(pt,q,et,me),Y(pt,$,K,me),Y(pt,Yn,jn,me),Y(pt,Xn,qn,me),H%3===0?13357518:11779518),e.quad(Y(pt,q,et,me),P(pt,q,et),P(pt,$,K),Y(pt,$,K,me),5530475),e.quad(Y(pt,Xn,qn,me),Y(pt,Yn,jn,me),P(pt,Yn,jn),P(pt,Xn,qn),9608863),e.quad(P(pt,Xn,qn),P(pt,Yn,jn),P(pt,ht,ft),P(pt,nt,dt),8622225)}}}for(let H of[-1,1]){if(W){let ht=H*c*.506,ft=pt=>{let Dt=P(pt,ht,0);return Dt[1]=Math.max(pt.y+.7,G(t,Dt[0],Dt[2])+.18),Dt};e.quad(P(R,ht,0),P(A,ht,0),ft(A),ft(R),9213085);continue}let q=H*c*.506;D(q,q,0,c*.155,9016216),D(q,q,c*.155,c*.17,14988642),(H<0?!I:!z)&&(D(H*(c*.5-.92),H*c*.51,.17,.17,10266282),D(H*(c*.5-.92),H*(c*.5-.92),0,.17,6450806));let et=ht=>[c*.503*H*Math.cos(ht),c*(.25+.394*Math.sin(ht))],[$,K]=et(Math.PI/4),[nt,dt]=et(Math.PI/3);D($,nt,K,dt,2240055),E%3===1&&D(N($,nt,.32)-H*.02,N($,nt,.68)-H*.02,N(K,dt,.32)-.04,N(K,dt,.68)-.04,16773062)}}}if(n.base==="solid"||n.base==="slope")for(let E of[i[0],i.at(-1)]){let R=[-1,1].map(L=>it(E,L*(Q(n,L)+.7))),A=[-1,1].map(L=>it(E,L*(Q(n,L)+.7+(n.base==="slope"?(E.y-E.ground)*1.25:0))));e.quad([R[0].x,E.y,R[0].z],[R[1].x,E.y,R[1].z],[A[1].x,G(t,A[1].x,A[1].z)-.35,A[1].z],[A[0].x,G(t,A[0].x,A[0].z)-.35,A[0].z],10000265)}(n.kind==="road"||f)&&$h(t,e,n,i,x,l,h);for(let E of ei(n,i,x)){let R=E.divider;e.box(R.x,R.y+.1,R.z,5.6,.07,.19,R.angle,16774349),e.box(E.x+2.25*Math.cos(E.angle),E.y+.13,E.z+2.25*Math.sin(E.angle),.32,.18,1.55,E.angle,16172642)}for(let{node:E,link:R,dir:A,d:L,zebra:k}of g){let P=tt(i,L);if(E.links.some(U=>U.route.kind==="road"&&U.route.signals&&Qi(U.route,U.at,h.get(U.route).at(-1).length))){let U=n.traffic==="left"?A:-A;ia(e,it(P,U*(n.w/2+1.23)),A)}let D=(U,I,z,V,j,J)=>{let W=(Y,H)=>[I.x+Y*Math.cos(J)-H*Math.sin(J),I.y+.18,I.z+Y*Math.sin(J)+H*Math.cos(J)];e.paint(n,U,W(-j/2,z-V/2),W(-j/2,z+V/2),W(j/2,z+V/2),W(j/2,z-V/2),15658718)};if(k)if(n.textures?.crosswalk)D("crosswalk",P,0,c*.86,2.4,P.angle);else{let U=Math.max(4,Math.round(c*.7));for(let I=0;I<U;I++)D("crosswalk",P,((I+.5)/U-.5)*c*.88,c*.43/U,2.1,P.angle)}if(n.arrows||n.textures?.sign){let U=L+A*4.5;if(U<2||U>i.at(-1).length-2)continue;let I=tt(i,U),z=I.angle+(A>0?Math.PI:0),{forward:V,back:j,count:J}=en(n);for(let W=0;W<(A>0?j:V);W++){let Y=it(I,xo(n,-A,W));if(n.textures?.sign)D("sign",Y,0,Math.min(2.6,c/J*.85),3.8,z);else{D("sign",Y,0,.32,2.9,z);for(let H of[-1,1]){let q=it({...Y,angle:z},H*.39);D("sign",{...q,x:q.x+Math.cos(z),z:q.z+Math.sin(z)},0,.3,1.26,z-H*.78)}}}}}for(let E of x)if(E.links[0].route===n){if(E.kind==="crossing"){let R=E.links.find(L=>L.route.kind==="road"),A=tt(h.get(R.route),R.at).angle;for(let L of[-1,1]){let k=(Q(R.route,L)+1.4)*L,P=-L*(E.radius+2),D=E.x+P*Math.cos(A)-k*Math.sin(A),U=E.z+P*Math.sin(A)+k*Math.cos(A);e.box(D,E.y-1,U,.23,4.6,.23,A,3686467);for(let I of[-1,1]){let z=(V,j)=>[D-V*Math.sin(A),E.y+3+j+I*V*.75,U+V*Math.cos(A)];e.quad(z(-.76,-.105),z(.76,-.105),z(.76,.105),z(-.76,.105),I===1?16381676:14897985)}}}else if(E.kind!=="switch"&&E.kind!=="railcross"){let R=oi(h,E),A=[E.x,E.y+.018,E.z],L=(k,P=0)=>[k.x,k.y+P,k.z];for(let{asphalt:k,curb:P}of R)for(let D=1;D<k.length;D++){let U=k[D-1],I=k[D];if(E.continuation&&R.length===2){if(k===R[0].asphalt){let z=R[1].asphalt,V=k.length-D;e.paint(n,"surface",L(U),L(z[V]),L(z[V-1]),L(I),5397344,(D-1)/8,D/8)}}else e.tri(A,L(I,.012),L(U,.012),5397344);e.quad(L(U),L(I),L(P[D],.18),L(P[D-1],.18),12171436)}}}}var wr=new Map;function tu(r,t,e){let n=new Map;for(let i of e.objects)if(i.kind==="tree"){let s=i.palm?8+ +(i.style>.5):i.style<.79?Math.floor(i.style/.79*6):i.style<.9?6:7;n.has(s)||n.set(s,[]),n.get(s).push(i)}for(let[i,s]of n){if(!wr.has(i)){let a=new $i("forest");Vh(a,{kind:"tree",x:0,z:0,w:10,d:10,h:20,angle:0,palm:i>=8,style:[.045,.18,.3,.44,.56,.73,.85,.96,.14,.94][i]},0),wr.set(i,a.mesh())}let h=wr.get(i),o=new xn(h.geometry,h.material,s.length);o.name="forest",o.castShadow=o.receiveShadow=!0;let l=new _t,c=new F;s.forEach((a,f)=>{l.makeRotationY(-a.angle).scale(c.set(a.w/10,a.h/20,a.w/10)),l.setPosition(a.x,G(e,a.x,a.z),a.z),o.setMatrixAt(f,l)}),r.add(o),t.set(o,s.map((a,f)=>({entity:a,end:f+1})))}}function eu(r){let t=r.children.filter(p=>p instanceof xn&&p.name==="forest"),e=t.reduce((p,d)=>p+d.geometry.getAttribute("position").count*d.count,0);if(!e)return;let n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3),h=0,o=new _t,l=new st,c=new F;for(let p of t){let d=p.geometry.attributes;for(let m=0;m<p.count;m++){p.getMatrixAt(m,o),l.getNormalMatrix(o),s.set(d.color.array,h);for(let x=0;x<d.position.count;x++)c.fromBufferAttribute(d.position,x).applyMatrix4(o).toArray(n,h),c.fromBufferAttribute(d.normal,x).applyNormalMatrix(l).toArray(i,h)}r.remove(p)}let a=new Ve;a.setAttribute("position",new Lt(n,3)),a.setAttribute("normal",new Lt(i,3)),a.setAttribute("color",new Lt(s,3));let f=new Ae(a,t[0].material);f.name="forest",r.add(f)}function Rr(r,t=!1){$o(r);let e=[],n=new Bn,i=new Map,s=new Map,h=Object.fromEntries(Object.keys(ea).map(u=>[u,new $i(u)]));for(let u of r.routes)u.kind!=="river"&&u.kind!=="foot"&&u.kind!=="bike"&&s.set(u,wt(r,u));let{junctions:o,clearances:l}=xe(s,r.settings.size/1e3);fo(r,s,o);let c=mo(s,o),a=qr(s,o),f=ai(s,a),p=new Map,d=$n(r,s,p),m=new Map;for(let u of r.objects)u.kind==="station"&&m.set(u,Wh(r,u,s));Xh(d,m),Oh(d,h.terrain,h.water,r,m);let x=Ke(r,s,a,d,p);for(let u of r.routes){if(u.kind==="river")continue;if(u.kind==="foot"||u.kind==="bike"){let M=p.get(u);if(Jh(h.paths,d,u,M),Zh(h.paths,u,M),u.lamps||u.signals){let b=M.at(-1).length;for(let w=Math.min(12,b/2);w<b;w+=25)u.lamps&&Qi(u,w,b)&&na(h.paths,u,it(tt(M,w),u.w*.5+.35),e);if(u.signals){let w=-20;for(let v of M)v.length-w<14||!Qi(u,v.length,b)||(o.some(S=>X(S,v)<S.radius+2)||r.routes.some(S=>S.kind==="road"&&Math.abs(Je(S,v))<1.6))&&(ia(h.paths,it(v,u.w*.5+.35),1),w=v.length)}}h.paths.end(u);continue}let y=h[ta(u)],_=s.get(u);if((u.kind==="road"||u.kind==="rail")&&(u.left||u.right)){for(let M of f)if(M.route===u)for(let b=1;b<M.points.length;b++){let w=(E,R,A=.18)=>{let L=M.inner[E],k=M.outer[E];return[N(L.x,k.x,R),L.y+A,N(L.z,k.z,R)]},v=b-1,S=b,T=E=>{let R=w(E,1);return R[1]=Math.min(M.outer[E].y-.12,G(d,R[0],R[2])-.12),R},C=(E,R,A,L)=>h.paths.quad(w(v,E,A),w(S,E,A),w(S,R,A),w(v,R,A),L);h.paths.quad(w(v,1),w(S,1),T(S),T(v),10065806),C(0,1,.18,M.kind==="bike"?10835271:13223351),C(.94,1,.2,16313299),M.kind==="bike"&&b%3&&C(1.43/3,1.57/3,.22,16772574)}Kh(h.paths,u,_,a),h.paths.end(u)}Qh(e,d,y,u,_,a,s,l.get(u),c.get(u)),y.end(u)}for(let u of r.shapes??[])if(u.shape==="grassland"||u.shape==="park"||u.shape==="court"){let y=u.shape==="court"?h.paths:h.forest,_=Pt(u.seed??1),M=us(r);ci(d,u,(b,w)=>{if(!(d.heights[w]<.5||M.some(v=>Le(b,v)))){if(u.shape==="court"){if(!ot(r,b.x+B,b.z+B))return;let v=[[0,0],[0,B],[B,B],[B,0]].map(([T,C])=>({x:b.x+T,z:b.z+C}));if(!v.every(T=>Le(T,u)))return;let S=T=>{let C=v[T];return[C.x,G(d,C.x,C.z)+.058,C.z]};y.tri(S(0),S(1),S(3),12630700),y.tri(S(3),S(1),S(2),12630700);return}for(let v=0;v<6;v++){let S=b.x+(_()-.5)*B,T=b.z+(_()-.5)*B;if(_()>(u.cover??75)*.01||!Le({x:S,z:T},u)||M.some(R=>Le({x:S,z:T},R))||!ot(r,S,T))continue;let C=G(d,S,T);if(C<=.2)continue;let E=.2+_()*.42;y.tri([S-.25,C-.06,T],[S+.25,C-.06,T],[S+.12,C+E,T],_()<.12?16768417:7378760)}}}),y.end(u)}let g=r.objects.some(u=>Mt(u.kind))?fi(d):void 0;for(let u of r.objects){if(g&&Mt(u.kind)){let b=h.forest;g(u,(w,v,S,T)=>b.tri(w,v,S,T)),b.end(u);continue}let y=x.frontages.get(u);if(u.kind==="stop"&&(y?y.y-G(d,u.x,u.z)>1.95:(u.offset??0)>1.5)){let b=h.road,w=y?y.y-1:G(r,u.x,u.z)+(u.offset??0),v=Math.max(2,Math.ceil(u.w/18));for(let S=0;S<v;S++)for(let T of[-1,1]){let C=(S/(v-1)-.5)*u.w*.8,E=T*u.d*.31,R=u.x+C*Math.cos(u.angle)-E*Math.sin(u.angle),A=u.z+C*Math.sin(u.angle)+E*Math.cos(u.angle),L=Math.min(w-.1,G(r,R,A)-.35);b.box(R,L,A,1.5,w-L,1.5,u.angle,11120297)}b.box(u.x,w-1.6,u.z,u.w,1.6,u.d,u.angle,12105904),b.end(u)}let _=h[ta(u)],M=G(r,u.x,u.z)+(u.offset??0);if(u.kind!=="tree"){if(u.kind==="parking"){Yh(_,d,u,y),_.end(u);continue}{let b=x.doors.get(u),w=u.kind==="lamp"||se(u)||u.kind==="bench"||u.kind==="signpost"?G(d,u.x,u.z)+(u.offset??0):M;if(u.kind==="lamp"&&e.push({x:u.x-Math.sin(u.angle)*2*u.d,y:w+u.h*.96,z:u.z+Math.cos(u.angle)*2*u.d,angle:u.angle,id:u.id??"",layer:"buildings"}),u.kind==="station"){let v=m.get(u);if(b){let S=v[0].floor-b.door.y;b.door.y=v[0].floor,b.step.y+=S*(b.link?1-1/Math.max(1,b.length):1),b.link&&b.face==="back"&&delete v[0].exit}qh(_,v)}else u.kind==="stop"&&y?(Tr(_,u,y.y-1,b),jh(_,d,u,y)):Tr(_,u,w,b);b&&!y&&Hh(d,_,h.paths,u,b),h.paths.end(u)}_.end(u)}}for(let u of Object.values(h)){for(let[_,M]of u.textures){if(!M.pos.length)continue;let b=M.mesh();b.userData.paint=_,n.add(b),i.set(b,M.ranges)}if(!u.pos.length)continue;let y=u.mesh(u.name==="forest");y.name==="forest"&&(y.userData.planting=!0),n.add(y),i.set(y,u.ranges)}return tu(n,i,d),t&&eu(n),{root:n,ownership:i,tracks:s,paths:p,junctions:o,access:x,graded:d,lights:e,stations:m}}var sa={resident:"Bewohner",staff:"Angestellte",vendor:"Verkauf",quest:"Questgeber",visitor:"Besuch"},nu=r=>xt(r)&&(r.role==="home"||r.role==="npc"),iu=r=>xt(r)&&r.role!=="decor";var ts=2,es=class{constructor(t,e,n=[],i=Ke(t,e,n)){this.access=i;this.offset=rt(t).min,this.north=rt(t).north;let s=this.cols=500*rt(t).cols+1;this.rows=500*rt(t).rows+1,this.count=s*this.rows,this.steps=[1,-1,s,-s,s+1,s-1,-s+1,-s-1],this.floor=new Float32Array(this.count),this.cost=new Float32Array(this.count),this.stairs=new Uint8Array(this.count),this.components=new Int32Array(this.count);for(let l=0;l<this.count;l++){let c=this.floor[l]=G(t,this.xCoord(l%this.cols),this.zCoord(Math.floor(l/this.cols)));this.cost[l]=0}let h=(l,c,a)=>{let f=this.xCell(l.x-c),p=this.xCell(l.x+c),d=this.zCell(l.z-c),m=this.zCell(l.z+c);for(let x=d;x<=m;x++)for(let g=f;g<=p;g++)a(x*this.cols+g,this.xCoord(g),this.zCoord(x))},o=new Set;for(let{a:l,b:c,width:a,stairs:f,crossing:p,route:d}of i.spans){let m=c.x-l.x,x=c.z-l.z,g=Math.hypot(m,x);if(!g)continue;let u=Math.max(1.7,a*.5),y=d.kind==="foot"&&d.stairs!=="manual"&&Math.abs(c.y-l.y)>g*.17/.25;h(l,g+u,(_,M,b)=>{let w=((M-l.x)*m+(b-l.z)*x)/(g*g),v=O(w);if(Math.hypot(M-l.x-v*m,b-l.z-v*x)>u||w!==v&&o.has(_))return;if(y){w===v&&(o.add(_),this.cost[_]=0);return}let S=N(l.y,c.y,v);this.cost[_]&&(w<0||w>1||this.floor[_]>S+.6)||(this.stairs[_]=f?1:0,this.floor[_]=S,this.cost[_]=p?1.15:1)})}for(let l of t.objects)this.items.set(l.id,l),!(!xt(l)||["plaza","parking","stop"].includes(l.kind))&&h(l,Math.hypot(l.w,l.d)*.5+2,(c,a,f)=>{kt(l,{x:a,z:f},.9)&&(this.cost[c]=0)})}access;north;rows;zCell=t=>O(Math.round((t-this.north)/ts),0,this.rows-1);zCoord=t=>t*ts+this.north;cols;count;offset;steps;xCell=t=>O(Math.round((t-this.offset)/ts),0,this.cols-1);xCoord=t=>t*ts+this.offset;floor;cost;items=new Map;trips=new Map;stairs;point(t){return{x:this.xCoord(t%this.cols),z:this.zCoord(Math.floor(t/this.cols)),y:this.floor[t]}}entrance(t){let e=this.access.doors.get(t)?.link;if(!e)return-1;let{x:n,z:i}=e,s=-1,h=2.4;for(let o=this.zCell(i-3);o<=this.zCell(i+3);o++)for(let l=this.xCell(n-3);l<=this.xCell(n+3);l++){let c=o*this.cols+l,a=Math.hypot(this.xCoord(l)-n,this.zCoord(o)-i);this.cost[c]&&a<h&&Math.abs(e.y-this.floor[c])<1.8&&(h=a,s=c)}return s}components;componentCount=0;labels=new Map;component(t){if(this.labels.has(t))return this.labels.get(t);let e=this.entrance(t);if(e>=0&&!this.components[e]){let i=++this.componentCount,s=[e];for(this.components[e]=i;s.length;){let h=s.pop();for(let o of this.steps){let l=h+o;!this.components[l]&&this.stepDistance(h,l)&&(this.components[l]=i,s.push(l))}}}let n=e<0?0:this.components[e];return this.labels.set(t,n),n}connected(t,e){return!!this.component(t)&&this.component(t)===this.component(e)}stepDistance(t,e){if(!this.cost[e]||Math.abs(t%this.cols-e%this.cols)>1)return 0;let n=Math.abs(t-e)!==this.cols&&Math.abs(t-e)!==1;if(n&&(!this.cost[t-t%this.cols+e%this.cols]||!this.cost[e-e%this.cols+t%this.cols]))return 0;let i=n?Math.SQRT2:1;return Math.abs(this.floor[t]-this.floor[e])>(this.stairs[t]&&this.stairs[e]?2.3:1.55)*i?0:i}trip(t){let e=t.home+"/"+t.goal,n=this.trips.get(e);if(n)return n;let i=this.items.get(t.home),s=this.items.get(t.goal),h=i&&nu(i)?this.entrance(i):-1,o=s&&iu(s)?this.entrance(s):-1,l=i&&this.access.doors.get(i),c=s&&this.access.doors.get(s),a=h>=0&&o>=0&&i!==s?this.route(h,o):[];if(a.length&&l?.link&&c?.link){a.unshift(l.step,...l.approach??[],l.link),a.push(c.link,...(c.approach??[]).slice().reverse(),c.step);for(let d=a.length-1;d>0;d--)X(a[d],a[d-1])<.001&&Math.abs(a[d].y-a[d-1].y)<.001&&a.splice(d,1)}let f=0;for(let d=1;d<a.length;d++)f+=Math.hypot(X(a[d],a[d-1]),a[d].y-a[d-1].y);let p={home:h>=0?l?.step:void 0,goal:o>=0?c?.step:void 0,path:a,length:f,issue:i?h<0?"Gehweg am Haus fehlt":s?o<0?"Gehweg am Ziel fehlt":i===s?"Anderes Ziel w\xE4hlen":a.length?"":"Gehwege getrennt":"Ziel zuweisen":"Zuhause zuweisen"};return this.trips.size>=256&&this.trips.clear(),this.trips.set(e,p),p}route(t,e){let n=new Float32Array(this.count).fill(1/0),i=new Int32Array(this.count),s=new Uint8Array(this.count),h=[],o=(c,a)=>{let f=h.length;for(;f;){let p=f-1>>1;if(h[p][1]<=a)break;h[f]=h[p],f=p}h[f]=[c,a]},l=()=>{let[c]=h[0],a=h.pop();if(h.length){let f=0;for(;f*2+1<h.length;){let p=f*2+1;if(p+1<h.length&&h[p+1][1]<h[p][1]&&p++,h[p][1]>=a[1])break;h[f]=h[p],f=p}h[f]=a}return c};for(n[t]=0,o(t,0);h.length;){let c=l();if(!s[c]){if(s[c]=1,c===e){let a=[this.point(e)];for(let f=e;f!==t;)f=i[f],a.push(this.point(f));return a.reverse()}for(let a of this.steps){let f=c+a,p=this.stepDistance(c,f);if(!p||s[f])continue;let d=Math.abs(this.floor[c]-this.floor[f]),m=n[c]+p*(this.cost[c]+this.cost[f])*.5+d*.6;m>=n[f]||(i[f]=c,n[f]=m,o(f,m+Math.hypot(f%this.cols-e%this.cols,Math.floor(f/this.cols)-Math.floor(e/this.cols))))}}}return[]}};vr();function ns(r,t,e=0,n=r.geometry.getAttribute("position").count,i){let s=r.geometry.getAttribute("position"),h=r.userData.original??r.geometry.getAttribute("color"),o=new Uint8Array((n-e)*16),l=new DataView(o.buffer),c=new F;for(let d=e;d<n;d++){let m=(d-e)*16;c.set(s.getX(d),s.getY(d),s.getZ(d)),i&&c.applyMatrix4(i),l.setFloat32(m,c.x*t,!0),l.setFloat32(m+4,c.z*t,!0),l.setFloat32(m+8,c.y*t,!0),o[m+12]=Math.round(h.getX(d)*255),o[m+13]=Math.round(h.getY(d)*255),o[m+14]=Math.round(h.getZ(d)*255),o[m+15]=255}let a="";for(let d=0;d<o.length;d+=16384)a+=String.fromCharCode(...o.subarray(d,d+16384));let f=r.geometry.getAttribute("uv"),p=f?Array.from({length:n-e},(d,m)=>({X:f.getX(e+m),Y:f.getY(e+m)})):void 0;return{Layer:r.name,Buffer:btoa(a),MaterialKey:r.userData.paint??r.name,UVs:p}}function Cr(r,t){let e=r.settings.size/10,n=(g,u,y)=>({X:g*e,Y:u*e,Z:y*e}),i=[],s=new Map(r.routes.map((g,u)=>[g,u])),h=(g,u,y,_,M,b,w,v=[0,0,0],S=[],T=0)=>{let C=(Math.imul(Math.round(u*1e3),2654435761)^Math.imul(Math.round(y*1e3),1597334677)^Math.round(T*99991)^r.settings.seed)>>>1,E=w>=0?b==="Base"||b==="Entrance"||b==="Doorstep"||b==="WalkConnection"||b==="Roof"?r.objects[w]:r.routes[w]:void 0,R=E&&"x"in E?E:void 0;return{ObjectId:E?.id??"",Label:R?.label??"",Usage:R?.role??"",Architecture:R?.architecture??"",Roof:R?.roof??"auto",Slot:g,SocketName:b,OwnerIndex:w,Seed:C,Position:n(u,y,_),Yaw:M*180/Math.PI,Size:n(v[0],v[1],v[2]),Links:S}};for(let[g,u]of r.objects.entries()){if(Mt(u.kind))continue;let y=G(["tree","lamp","bench","signpost","parking","house","shop","tower"].includes(u.kind)?t.graded:r,u.x,u.z)+(u.offset??0);i.push(h(u.palm?"palm":u.kind,u.x,u.z,y,u.angle,"Base",g,[u.w,u.d,u.h],[],u.style));let _=t.access.doors.get(u);if(!_)continue;let{door:M,step:b,link:w,angle:v}=_;i.push(h("doorstep",b.x,b.z,b.y,v,"Doorstep",g)),w&&i.push(h("walkConnection",w.x,w.z,w.y,v,"WalkConnection",g,[],[s.get(_.route)])),i.push(h("entrance",M.x,M.z,M.y,v,"Entrance",g)),i.push(h("roof",u.x,u.z,y+u.h,u.angle,"Roof",g))}for(let g of t.junctions)i.push({...h(g.kind,g.x,g.z,g.y,g.angle,"Junction",-1,[0,0,0],g.links.map(u=>s.get(u.route))),Distances:g.links.map(u=>u.at*e)});let o=r.routes.map((g,u)=>{let y=g.kind==="river"?g.points.map((_,M)=>{let b=g.points[Math.max(M-1,0)],w=g.points[Math.min(M+1,g.points.length-1)];return{x:_.x,z:_.z,y:0,ground:G(r,_.x,_.z),angle:Math.atan2(w.z-b.z,w.x-b.x),length:0}}):t.tracks.get(g)??t.paths.get(g)??qe(r,g).profile;for(let _ of["Start","End"]){let M=_==="Start"?y[0]:y.at(-1);i.push(h(g.kind+"End",M.x,M.z,M.y,M.angle+(_==="Start"?Math.PI:0),_,u))}if(g.kind==="road"||g.kind==="rail"){for(let M of ei(g,y,t.junctions))i.push(h("parkingBay",M.x,M.z,M.y+.18,M.angle,"Parking",u));let _=(g.kind==="road"?2800:4200)/e;if(g.kind==="rail")for(let M=_/2;M<y.at(-1).length;M+=_){if(t.junctions.some(w=>w.links.some(v=>v.route===g&&Math.abs(v.at-M)<w.radius+3)))continue;let b=it(tt(y,M),Q(g,1)+.45);i.push(h("catenary",b.x,b.z,b.y+.2,b.angle,"Side",u))}}if(g.lamps&&g.id)for(let _ of t.lights){if(_.id!==g.id)continue;let M=_.angle-Math.PI;i.push(h("streetlight",_.x-2.16*Math.sin(M),_.z+2.16*Math.cos(M),_.y-6.58,M,"Side",u))}return{RouteId:g.id??"",...g.yard?{StationOwner:g.yard}:{},...g.accessFor?{AccessFor:g.accessFor}:{},...g.harbor?{HarborPart:g.harbor,DeckHeightCm:(g.deck??0)*e}:{},Region:g.region??r.settings.country??"de",Traffic:g.traffic??"right",Limit:g.limit??(g.kind==="rail"?80:50),...g.kind==="rail"?{TrainCars:g.cars??3,Stations:ys(r,g).map(({o:_,f:M,lane:b})=>({ObjectId:_.id,Label:_.label??"",Track:b+1,DistanceCm:M*y.at(-1).length*e,DwellSeconds:_.dwell??8}))}:{},Marking:g.line??"dash",Crosswalk:g.crosswalk!==!1,Arrows:g.arrows!==!1,Lamps:!!g.lamps,Signals:!!g.signals,FixtureRange:[g.lightFrom??0,g.lightTo??100],...g.trail?{Trail:g.trail,TrailSeed:g.seed}:{},...g.kind==="tunnel"?{Interior:g.interior??"road",BoreTracks:g.interior==="rail"?Kt(g):0,Ways:g.tunnelWays??"none",OpenSections:!!g.openCuts}:{},Kind:g.kind,Width:g.w*e,PointWidths:g.kind==="river"?g.points.map(_=>(_.width??g.w)*e):[],Depth:(g.depth??0)*e,Shore:g.shore??"natural",BeachWidth:(g.beach??12)*e,BankWidth:(g.bank??0)*e,ForwardLines:g.kind==="road"?en(g).forward:0,Lines:g.kind==="rail"?g.tracks??1:g.kind==="road"?g.lanes??2:1,Support:g.base??"auto",Branch:!!g.branch,Left:g.left??"none",Right:g.right??"none",Parking:g.parking??"none",ParkingAngle:g.parkAngle??45,Points:y.map(_=>n(_.x,_.z,_.y))}}),l=r.people?.length?new es(r,t.tracks,t.junctions,t.access):void 0,c=g=>n(g.x,g.z,g.y),a=(r.people??[]).map(g=>{let u=l.trip(g);return{CharacterId:g.id,Label:g.name,Role:g.role,Avatar:g.avatar,HomeId:g.home,GoalId:g.goal,HeightCm:g.cm,SpeedCm:g.speed,StartHour:g.start,EndHour:g.end,Enabled:g.enabled,HasSpawn:!!u.home,HasGoal:!!u.goal&&!!u.path.length,Spawn:u.home?c(u.home):void 0,Destination:u.goal?c(u.goal):void 0,PreviewPath:u.path.map(c)}}),f=t.root.children.filter(g=>g.userData.planting||!["buildings","forest"].includes(g.name)).map(g=>ns(g,e)),p=[],d=[];for(let g of t.root.children){if(g.name!=="buildings")continue;let u=0;for(let{end:y,entity:_}of t.ownership.get(g)??[]){let{id:M,kind:b}=_;M&&y>u&&(["station","parking","bench","lamp","signpost","stop"].includes(b)?p.push({...ns(g,e,u*3,y*3),Layer:b,MaterialKey:b,OwnerId:M}):["house","shop","tower","konbini","fuel","plaza"].includes(b)&&d.push({mesh:g,start:u,end:y,id:M,kind:b})),u=y}}let m=965e3-[...f,...p].reduce((g,u)=>g+u.Buffer.length/64,0);for(let{mesh:g,start:u,end:y,id:_,kind:M}of d)y-u>m||(m-=y-u,p.push({...ns(g,e,u*3,y*3),Layer:M,MaterialKey:M,OwnerId:_}));let x=new _t;for(let g of t.root.children){let u=g;if(g.name!=="forest"||!u.isInstancedMesh)continue;let y=t.ownership.get(u),_=u.geometry.getAttribute("position").count;if(!(!y||_/3>m)){for(let{entity:M,end:b}of y)if(!(M.kind!=="tree"||!M.palm||!M.id)){if(_/3>m)break;u.getMatrixAt(b-1,x),p.push({...ns(u,e,0,_,x),Layer:"palm",MaterialKey:"forest",OwnerId:M.id}),m-=_/3}}}return{Format:"levelbox-ue-1",MapName:r.name,Hour:r.hour??14,Tiles:{...rt(r),left:r.tiles?.left??0,right:r.tiles?.right??0,top:r.tiles?.top??0,bottom:r.tiles?.bottom??0,plots:r.tiles?.plots},Lights:Qo(r,t.lights),Characters:a,Images:r.images??{},Quests:(r.quests??[]).map(g=>({QuestId:g.id,Label:g.name,Steps:g.steps,Objectives:g.notes??[],Description:g.description??""})),Seed:r.settings.seed,Routes:o,Sockets:i,Surfaces:[...f,...p]}}function Pr(r){try{if(r.length>32e6)throw Error();let t=JSON.parse(r),e=t.settings;String(t.format)==="mapform-1"&&(t.format="levelbox-1");let n=(u,y,_)=>Number.isFinite(u)&&u===O(u,y,_);if(t.tiles!==void 0){if(!t.tiles)throw Error();let{left:u,right:y,top:_=0,bottom:M=0,plots:b}=t.tiles;if(t.tiles.settings!==void 0){if(!t.tiles.settings||typeof t.tiles.settings!="object"||Array.isArray(t.tiles.settings))throw Error();for(let[w,v]of Object.entries(t.tiles.settings))if(!/^-?\d+,-?\d+$/.test(w)||!v||typeof v!="object"||v.seed!==void 0&&!n(v.seed,0,999999)||v.land!==void 0&&!["coast","mountains","valley","flat"].includes(v.land)||[v.density,v.relief,v.water].some(S=>S!==void 0&&!n(S,0,100))||[v.trees,v.houses,v.roads].some(S=>S!==void 0&&typeof S!="boolean"))throw Error()}if(![u,y,_,M].every(w=>Number.isInteger(w)&&w>=0)||(1+u+y)*(1+_+M)>25||rt(t).count>9||b&&(!Array.isArray(b)||!b.some(([w,v])=>!w&&!v)||new Set(b.map(w=>w.join(","))).size!==b.length||!b.every(w=>Array.isArray(w)&&w.length===2&&w.every(Number.isInteger)&&n(w[0],-u,y)&&n(w[1],-_,M))))throw Error()}if(t.hour!==void 0&&!n(t.hour,0,24))throw Error();let{min:i,max:s,nx:h,north:o,south:l,nz:c}=rt(t),a=({x:u,z:y})=>n(u,i-1,s+1)&&n(y,o-1,l+1),f=({w:u})=>n(u,1,100);if(t.format!=="levelbox-1"||typeof t.name!="string"||t.name.length>64||!["flat","coast","valley","mountains"].includes(e.land)||![500,1e3,2e3,4e3].includes(e.size)||typeof e.town!="boolean"||![e.relief,e.density,e.water].every(u=>n(u,0,100))||!n(e.seed,0,999999)||t.heights.length!==(c+1)*(h+1)||!t.heights.every(u=>n(u,-36,390))||e.maxSlope!==void 0&&!n(e.maxSlope,5,50)||t.ground!==void 0&&(t.ground.length!==t.heights.length||!t.ground.every(u=>n(u,-36,390)))||t.routes.some(u=>u.kind==="river")!==!!t.ground||t.routes.length>1e3||t.objects.length>15e3||!t.objects.every(u=>(u.dwell===void 0||u.kind==="station"&&n(u.dwell,0,120)||u.kind==="stop"&&n(u.dwell,4,30))&&(u.taxi===void 0||u.kind==="stop"&&typeof u.taxi=="boolean")&&(u.face===void 0||typeof u.face=="string"&&Object.hasOwn(ao,u.face))&&(u.doorOffset===void 0||n(u.doorOffset,-75,75))&&a(u)&&n(u.w,.1,Mt(u.kind)?320:100)&&n(u.h,.1,200)&&n(u.d,.1,Mt(u.kind)?320:100)&&(u.assetScale===void 0||n(u.assetScale,.1,8))&&(u.yawOffset===void 0||n(u.yawOffset,-7,7))&&(u.crop===void 0||typeof u.crop=="string"&&Object.hasOwn(ro,u.crop))&&(u.meadow===void 0||typeof u.meadow=="string"&&Object.hasOwn(oo,u.meadow))&&(u.cover===void 0||n(u.cover,0,100))&&(u.rowGap===void 0||n(u.rowGap,2,12))&&n(u.angle,-50,50)&&(u.palm===void 0||u.kind==="tree"&&typeof u.palm=="boolean")&&n(u.style,0,1)&&(u.offset===void 0||n(u.offset,-500,500))&&["house","tower","shop","plaza","stop","station","tree","field","meadow","hedge","parking","fuel","konbini","bench","signpost","lamp","rock"].includes(u.kind)&&!("points"in u))||!t.routes.every(u=>["road","pier","tunnel","rail","foot","bike","river"].includes(u.kind)&&[u.left,u.right].every(y=>y===void 0||(u.kind==="road"||u.kind==="rail")&&typeof y=="string"&&Object.hasOwn(ms,y))&&(u.railings===void 0||u.kind==="foot"&&["none","left","right","both"].includes(u.railings))&&(u.stairs===void 0||u.kind==="foot"&&typeof u.stairs=="string"&&Object.hasOwn(so,u.stairs))&&(u.grade===void 0||n(u.grade,1,100))&&(u.lift===void 0||n(u.lift,0,20))&&(u.base===void 0||typeof u.base=="string"&&Object.hasOwn(no,u.base))&&(u.parking===void 0||typeof u.parking=="string"&&Object.hasOwn(io,u.parking))&&(u.parkAngle===void 0||[30,45,60,90].includes(u.parkAngle))&&(u.cars===void 0||u.kind==="rail"&&[1,2,3,4,5,6].includes(u.cars))&&(u.tracks===void 0||[1,2,3,4].includes(u.tracks))&&(u.branch===void 0||typeof u.branch=="boolean")&&(u.spacing===void 0||n(u.spacing,5,100))&&[u.startHeight,u.endHeight].every(y=>y===void 0||n(y,0,60))&&(u.kind==="river"?!!u.knots&&n(u.w,$e,En)&&n(u.bank??18,6,64)&&n(u.beach??0,0,80)&&["natural","sand","rock","meadow"].includes(u.shore??"natural")&&n(u.depth??12,2,34)&&u.points.every(y=>y.width===void 0||n(y.width,$e,En)):f(u))&&u.points.length>=2&&u.points.every(a)))throw Error();let p=0;for(let u of t.routes)for(let y=1;y<u.points.length;y++){let _=u.points[y],M=u.points[y-1];p+=1+Math.hypot(_.x-M.x,_.z-M.z)/4}if(p>5e4)throw Error();let d=u=>typeof u=="string"&&/^[a-zA-Z0-9]{1,48}$/.test(u);if(!n(e.datum??12,3,80)||!n(e.coastWidth??52,4,150)||!n(e.cliffs??18,0,100)||t.maskedTrees&&(!Array.isArray(t.maskedTrees)||t.maskedTrees.length>15e3||t.maskedTrees.some(u=>u.kind!=="tree"||u.zone!==void 0&&!d(u.zone)||!a(u)||!n(u.w,.1,100)||!n(u.d,.1,100)||!n(u.h,.1,200)||!Number.isFinite(u.style)||!Number.isFinite(u.angle)))||t.shapes&&(!Array.isArray(t.shapes)||t.shapes.length>120||!t.shapes.every(u=>u.id&&d(u.id)&&u.kind==="foot"&&["beach","ridge","park","court","pond","district","woods","grassland","clearing"].includes(u.shape??"")&&(u.palms===void 0||u.shape==="beach"&&typeof u.palms=="boolean")&&n(u.w,1,350)&&n(u.rise??70,0,460)&&n(u.cover??75,0,100)&&Array.isArray(u.points)&&u.points.length>=2&&u.points.length<=66e3&&u.points.every(a)&&Array.isArray(u.knots)&&u.knots.length>=(u.shape==="ridge"||u.shape==="beach"?2:3)&&u.knots.length<=512&&(u.shape!=="beach"||[...u.knots,...u.points].every(y=>n(y.width??0,.1,180)&&n(y.shelf??0,.1,180)&&n(y.drop??0,.01,35)))&&u.knots.every(y=>a(y)&&n(y.peak??0,0,460)&&[y.incoming,y.outgoing].every(_=>_===void 0||n(_.x,-1e3,1e3)&&n(_.z,-1e3,1e3)))))||t.landDelta&&(!Array.isArray(t.landDelta)||t.landDelta.length>t.heights.length||t.landDelta.some(([u,y])=>!Number.isInteger(u)||u<0||u>=t.heights.length||!n(y,-427,427))))throw Error();let m=u=>typeof u=="string"&&u.length<=60;if(t.busLines!==void 0){let u=new Set(t.objects.filter(co).map(y=>y.id));if(!Array.isArray(t.busLines)||t.busLines.length>8||new Set(t.busLines.map(y=>y.id)).size!==t.busLines.length||!t.busLines.every(y=>d(y.id)&&m(y.name)&&y.name.trim()&&(y.enabled===void 0||typeof y.enabled=="boolean")&&Array.isArray(y.stops)&&y.stops.length>=2&&y.stops.length<=40&&new Set(y.stops).size===y.stops.length&&y.stops.every(_=>d(_)&&u.has(_))))throw Error()}let x=new Set;for(let u of[...t.routes,...t.objects,...t.shapes??[]]){if(u.id){if(!d(u.id)||x.has(u.id))throw Error();x.add(u.id)}if("zone"in u&&u.zone!==void 0&&!d(u.zone)||"generatedPlot"in u&&u.generatedPlot!==void 0&&(!Array.isArray(u.generatedPlot)||u.generatedPlot.length!==2||!u.generatedPlot.every(Number.isInteger))||u.architecture&&!Object.hasOwn(ps,u.architecture))throw Error()}for(let u of t.objects)if(u.extra!==void 0&&(u.kind!=="station"||![0,1,2,3].includes(u.extra))||u.lines!==void 0&&(u.kind!=="station"||!Array.isArray(u.lines)||u.lines.length>6||!u.lines.every(d)||new Set(u.lines).size!==u.lines.length)||u.parent!==void 0&&!d(u.parent)||u.attached!==void 0&&!d(u.attached)||u.label!==void 0&&!m(u.label)||u.source&&!d(u.source)||u.role&&!Object.hasOwn(to,u.role))throw Error();for(let u of t.routes){if(u.boreTracks!==void 0&&(u.kind!=="tunnel"||![1,2,3,4].includes(u.boreTracks))||u.interior!==void 0&&(u.kind!=="tunnel"||!["rail","road"].includes(u.interior))||u.tunnelWays!==void 0&&!["none","foot","bike","both"].includes(u.tunnelWays)||u.shape||!n(u.lightFrom??0,0,100)||!n(u.lightTo??100,0,100)||u.trail&&!["hike","dirt"].includes(u.trail)||u.seed!==void 0&&!n(u.seed,0,4294967295))throw Error();let y=u.recipe;if(y&&(!u.trail||!u.group||!d(u.group)||!n(y.seed,0,999999)||!n(y.branches,0,6)||!Number.isInteger(y.branches)||!["hike","dirt"].includes(y.trail)||typeof y.benches!="boolean"||!n(y.w,1,16)||!Array.isArray(y.stops)||y.stops.length<2||y.stops.length>32||!y.stops.every(a))||u.yard!==void 0&&(u.kind!=="rail"||!d(u.yard)||!t.objects.some(_=>_.kind==="station"&&_.id===u.yard))||u.accessFor!==void 0&&(u.kind!=="foot"||!d(u.accessFor))||u.deck!==void 0&&(u.kind!=="pier"||!n(u.deck,0,400))||u.harbor!==void 0&&(u.kind!=="pier"||!["quay","pier","finger","breakwater"].includes(u.harbor)))throw Error()}if(t.reference&&(!a(t.reference)||!n(t.reference.cm,120,225)||!n(t.reference.yaw,0,360))||t.islands!==void 0&&!Array.isArray(t.islands))throw Error();for(let u of t.islands??[]){let{cells:y,knots:_,planted:M,cleared:b}=u;if(!Array.isArray(y)||y.length%3||y.length>t.heights.length*3||!Array.isArray(_)||_.length<3||_.length>512||!Array.isArray(M)||M.length>15e3||!M.every(a)||!Array.isArray(b)||b.length>15e3)throw Error();for(let w=0;w<y.length;w+=3)if(!Number.isInteger(y[w])||!n(y[w],0,t.heights.length-1)||!n(y[w+1],-36,390)||!n(y[w+2],-36,390))throw Error();for(let w of _){if(!a(w))throw Error();for(let v of[w.incoming,w.outgoing])if(v&&(!n(v.x,-1001,1001)||!n(v.z,-1001,1001)))throw Error()}for(let w of b)if(w.kind!=="tree"||"points"in w||!a(w)||!f(w)||!n(w.h,1,200)||!n(w.d,.1,100)||!n(w.angle,-50,50)||!Number.isFinite(w.style)||w.id!==void 0&&!d(w.id))throw Error()}let g=(t.islands??[]).map(u=>u.recipe);t.islandRecipe!==void 0&&g.push(t.islandRecipe);for(let u of g)if(!Number.isInteger(u.seed)||!n(u.seed,0,999999)||!n(u.variation,0,100)||!n(u.trees,0,100)||u.foliage!==void 0&&!["palm","mixed"].includes(u.foliage)||!n(u.peak,5,180)||!n(u.beach,4,50)||!Array.isArray(u.outline)||u.outline.length<3||u.outline.length>512||!u.outline.every(a))throw Error();if(t.people!==void 0){if(!Array.isArray(t.people)||t.people.length>128)throw Error();for(let u of t.people){if(!d(u.id)||x.has(u.id)||!m(u.name)||!u.name.trim()||typeof u.avatar!="string"||!/^[a-zA-Z][a-zA-Z0-9_]{0,47}$/.test(u.avatar)||typeof u.enabled!="boolean"||typeof u.role!="string"||!Object.hasOwn(sa,u.role)||![u.home,u.goal].every(y=>y===""||d(y))||!n(u.cm,120,225)||!n(u.speed,50,350)||![u.start,u.end].every(y=>Number.isInteger(y)&&n(y,0,23)))throw Error();x.add(u.id)}}if(t.quests&&!Array.isArray(t.quests))throw Error();for(let u of t.quests??[])if(!d(u.id)||!m(u.name)||!Array.isArray(u.steps)||!u.steps.every(d)||u.notes!==void 0&&(!Array.isArray(u.notes)||u.notes.length!==u.steps.length||u.notes.some(y=>typeof y!="string"||y.length>200))||u.description!==void 0&&(typeof u.description!="string"||u.description.length>500))throw Error();if(e.country&&!Object.hasOwn(ds,e.country)||e.styleSet&&!Object.hasOwn(ps,e.styleSet))throw Error();for(let[u,y]of Object.entries(t.images??{}))if(!d(u)||typeof y!="string"||!/^data:image\/(png|webp|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(y))throw Error();for(let u of[...t.routes,...Object.values(t.profiles??{})]){if(u.lanes!==void 0&&(!Number.isInteger(u.lanes)||!n(u.lanes,1,8))||u.forwardLanes!==void 0&&(!Number.isInteger(u.forwardLanes)||!n(u.forwardLanes,1,Math.max(1,(u.lanes??2)-1)))||u.region&&!Object.hasOwn(ds,u.region)||u.limit!==void 0&&!n(u.limit,1,200))throw Error();if(u.knots){if(!Array.isArray(u.knots)||u.knots.length<2||u.knots.length>5e3)throw Error();for(let y of u.knots){if(!a(y)||y.width!==void 0&&!n(y.width,$e,En))throw Error();for(let _ of[y.incoming,y.outgoing])if(_&&(!n(_.x,-1001,1001)||!n(_.z,-1001,1001)))throw Error()}}for(let[y,_]of Object.entries(u.textures??{}))if(!Object.hasOwn(eo,y)||!d(_)||!t.images?.[_])throw Error()}for(let[u,y]of Object.entries(t.profiles??{}))if(!m(u)||!n(y.w,1,100)||y.lanes===void 0||[y.left,y.right].some(_=>_!==void 0&&!Object.hasOwn(ms,_)))throw Error();if(t.routes.some(u=>u.points.every(y=>y.x===u.points[0].x&&y.z===u.points[0].z)))throw Error();return t}catch{throw Error("Ung\xFCltige oder zu gro\xDFe Level Box-Datei.")}}var Ct=require("node:fs"),ra=require("node:zlib");function oa(r,t){let{min:n,north:i,cols:s,rows:h}=rt(r),o=512*s,l=512*h,c=o*3+1,a=Buffer.alloc(c*l),f=(u,y,_,M,b)=>{if(u<0||y<0||u>=o||y>=l)return;let w=y*c+1+3*u;a[w]=Math.max(0,Math.min(_,255)),a[w+1]=Math.max(0,Math.min(M,255)),a[w+2]=Math.max(0,Math.min(b,255))};for(let u=0;u<l;u++)for(let y=0;y<o;y++){let _=1e3*y/512+n,M=1e3*u/512+i;if(!ot(r,_,M)){f(y,u,28,34,41);continue}let b=G(r,_,M),w=Math.max(-36,Math.min(42,(b-G(r,_-4,M-4))*5)),v=Math.min(1,b/90),S=Math.max(0,Math.min(1,(b-70)/80)),T=Math.floor(b/16)!==Math.floor(G(r,_-1,M-1)/16)?-16:0,C=w+T;b<=0?f(y,u,30,Math.max(70,132+b*2),Math.max(108,158+b*2)):b<2.1?f(y,u,200,192,145):f(y,u,98+60*v+45*S+C,138+9*v+48*S+C,95+25*v+65*S+C)}let p=u=>Math.round((u/r.settings.size/100-i/1e3)*512),d=u=>Math.round((u/r.settings.size/100-n/1e3)*512);if(r.objects.some(u=>Mt(u.kind))){let u=fi(r),y=([_,,M])=>[(_-n)*512/1e3,(M-i)*512/1e3];for(let _ of r.objects)Mt(_.kind)&&u(_,(M,b,w,v)=>{let[S,T]=y(M),[C,E]=y(b),[R,A]=y(w),L=C-S,k=E-T,P=R-S,D=A-T,U=L*D-k*P;if(!(Math.abs(U)<1e-5))for(let I=Math.ceil(Math.min(T,E,A));I<=Math.max(T,E,A);I++)for(let z=Math.ceil(Math.min(S,C,R));z<=Math.max(S,C,R);z++){let V=((z-S)*D-(I-T)*P)/U,j=(L*(I-T)-k*(z-S))/U;V>=0&&j>=0&&V+j<=1&&f(z,I,v>>16,v>>8&255,v&255)}})}let m=(u,y,_,M)=>{for(let b=-_;b<=_;b++)for(let w=-_;w<=_;w++)f(u+b,y+w,...M)};for(let u of t.Sockets)if(u.SocketName==="Base"){let y=u.Slot==="tree"||u.Slot==="palm";m(d(u.Position.X),p(u.Position.Y),y?1:2,y?[47,95,72]:[244,193,118])}for(let u of t.Routes)if(u.Kind!=="river")for(let y=1;y<u.Points.length;y++){let _=u.Points[y-1],M=u.Points[y],b=d(_.X),w=p(_.Y),v=d(M.X)-b,S=p(M.Y)-w,T=Math.max(1,Math.abs(v),Math.abs(S));for(let C=0;C<=T;C++)m(Math.round(b+C*v/T),Math.round(w+C*S/T),1,[239,241,222])}let x=u=>{let y=Buffer.alloc(4);return y.writeUInt32BE(u>>>0),y},g=(u,y)=>{let _=-1,M=Buffer.concat([Buffer.from(u),y]);for(let b of M){_^=b;for(let w=0;w<8;w++)_=_>>>1^(_&1?3988292384:0)}return Buffer.concat([x(y.length),M,x(~_)])};return Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),g("IHDR",Buffer.concat([x(o),x(l),Buffer.from([8,2,0,0,0])])),g("IDAT",(0,ra.deflateSync)(a)),g("IEND",Buffer.alloc(0))])}var Xt=process.argv[2],de={...An,...JSON.parse((0,Ct.readFileSync)(Xt+"/settings.json","utf8").replace(/^\uFEFF/,""))};if(!["coast","valley","mountains","flat"].includes(de.land)||![500,1e3,2e3,4e3].includes(de.size))throw Error("Invalid terrain or size");for(let r of["seed","relief","water","density","maxSlope"])if(!Number.isInteger(de[r])||de[r]<0||de[r]>(r==="seed"?999999:100))throw Error("Invalid "+r);Math.random=Pt(de.seed^19522);var lt=(0,Ct.existsSync)(Xt+"/source.json")?Pr((0,Ct.readFileSync)(Xt+"/source.json","utf8")):ho(de,"Level Box \xB7 "+de.land+" "+de.seed);if((0,Ct.existsSync)(Xt+"/edits.json")){let r=structuredClone(lt),t=JSON.parse((0,Ct.readFileSync)(Xt+"/edits.json","utf8"));for(let i of t){let s=lt.routes.find(c=>c.id===i.id);if(!s||!["river","road","rail","foot","bike","pier"].includes(s.kind))throw Error("Route nicht gefunden");let h=as(s),o=i.points;if(o.length<2||o.length>2048)throw Error("Ung\xFCltige Spline");let l=h.length===o.length;s.knots=o.map(({x:c,z:a},f)=>{if(!Number.isFinite(c)||!Number.isFinite(a)||c<rt(lt).min-.01||c>rt(lt).max+.01||a<rt(lt).north-.01||a>rt(lt).south+.01)throw Error("Kontrollpunkt au\xDFerhalb der Karte");if(f&&Math.hypot(c-o[f-1].x,a-o[f-1].z)<.02)throw Error("Doppelte Kontrollpunkte");let p=h[Math.round(f*(h.length-1)/(o.length-1))];return{x:c,z:a,...l?{incoming:p.incoming,outgoing:p.outgoing}:{},...s.kind==="river"?{width:p.width??s.w}:{}}}),l||(s.smooth=!0),Zt(s)}li(lt),lt.routes=lt.routes.filter(i=>!i.yard);let e=new Map(lt.routes.filter(i=>i.kind==="road"||i.kind==="rail").map(i=>[i,wt(lt,i)]));if(bo(lt,xe(e,lt.settings.size/1e3).junctions),ri(lt,r)<0)throw Error("Kein freier Bauplatz nach Spline-\xC4nderung");let n=Mo(lt,r);if(n)throw Error(n);Pr(JSON.stringify(lt))}if(process.argv.includes("--preview")){let r=lt.settings.size/10,t=lt.routes.map(i=>({Kind:i.kind,Points:i.points.map(s=>({X:s.x*r,Y:s.z*r}))})),e=lt.objects.filter(i=>!Mt(i.kind)).map(i=>({Slot:i.kind,SocketName:"Base",Position:{X:i.x*r,Y:i.z*r}}));(0,Ct.writeFileSync)(Xt+"/Map.levelbox.json",JSON.stringify(lt)),(0,Ct.writeFileSync)(Xt+"/Preview.png",oa(lt,{Routes:t,Sockets:e}));let n=lt.objects.filter(i=>i.kind==="tree").length;(0,Ct.writeFileSync)(Xt+"/Summary.json",JSON.stringify({trees:n,buildings:e.length-n,plots:lt.objects.length-e.length,routes:t.length})),process.exit(0)}var is=Rr(lt),pe=Cr(lt,is);pe.LevelBoxGenerator={version:2,settings:lt.settings};var Qt=lt.settings.size/10;for(let[r,t]of lt.routes.entries()){let e=pe.Routes[r],n=as(t);e.Controls=n.map(i=>{let s=e.Points[0],h=1/0;for(let o of e.Points){let l=Math.hypot(o.X-i.x*Qt,o.Y-i.z*Qt);l<h&&(h=l,s=o)}return{X:i.x*Qt,Y:i.z*Qt,Z:t.kind==="river"?0:s.Z}})}for(let r of pe.Sockets){if(r.SocketName!=="Base")continue;let t=lt.objects[r.OwnerIndex];if(!t||t.kind==="station"||Math.abs(t.offset??0)>.001)continue;if(t.kind==="lamp"){r.Size.X=.38*Qt*t.w,r.Size.Y=t.h*.225*Qt;continue}if(t.kind==="tree"){r.Position.Z=G(is.graded,t.x,t.z)*Qt-3;continue}if(!["house","shop","tower","station","stop","fuel","konbini"].includes(t.kind))continue;let e=1/0,n=-1/0,i=Math.min(32,Math.max(6,Math.ceil(Math.max(t.w,t.d)/2)));for(let o=0;o<=i;o++)for(let l=0;l<=i;l++){let c=t.w*(o/i-.5),a=t.d*(l/i-.5),f=G(is.graded,t.x+c*Math.cos(t.angle)-a*Math.sin(t.angle),t.z+a*Math.cos(t.angle)+c*Math.sin(t.angle))*Qt;e=Math.min(e,f),n=Math.max(n,f)}let s=Math.max(e,Math.min(n,G(is.graded,t.x,t.z)*Qt+32)),h=s+1-r.Position.Z;r.Position.Z=s+1,r.FoundationZ=e-Math.max(18,Qt*.4);for(let o of pe.Sockets)o.ObjectId===r.ObjectId&&["Entrance","Roof"].includes(o.SocketName)&&(o.Position.Z+=h)}var Ir={tiles:rt(lt).count,lights:pe.Lights.length,plots:lt.objects.filter(r=>Mt(r.kind)).length,trees:0,buildings:0,routes:lt.routes.length,triangles:0};for(let r of pe.Sockets)r.SocketName==="WalkConnection"&&(r.Size={X:0,Y:0,Z:0}),r.SocketName==="Base"&&Ir[r.Slot==="tree"||r.Slot==="palm"?"trees":"buildings"]++;for(let r of pe.Surfaces)Ir.triangles+=Buffer.from(r.Buffer,"base64").length/48;(0,Ct.writeFileSync)(Xt+"/Map.levelbox.json",JSON.stringify(lt));(0,Ct.writeFileSync)(Xt+"/Map.levelbox.ue.json",JSON.stringify(pe));(0,Ct.writeFileSync)(Xt+"/Preview.png",oa(lt,pe));(0,Ct.writeFileSync)(Xt+"/Summary.json",JSON.stringify(Ir));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
